"""Blender 5.3, run from repository root with -- <working folder> <Unity Assets>."""
import bpy, bmesh, os, sys, math, json, struct
from mathutils import Vector, Matrix
from pathlib import Path
from math import sin, cos, pi
work, assets = map(Path,sys.argv[sys.argv.index('--')+1:][:2])
src=Path('assets/source/web').resolve()
models=assets/'Models/Recovery'
textures=assets/'Textures/Recovery'
for d in (work,models,textures): d.mkdir(parents=True,exist_ok=True)

def source(name, channels):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    path=src/(name+'.glb')
    data=path.read_bytes()
    length=struct.unpack_from('<I',data,12)[0]
    root=json.loads(data[20:20+length])
    for prefix,ids in channels.items():
        for suffix,i in zip(('base','orm','normal','light'),ids):
            if i is None:continue
            im=root['images'][i]
            block=root['bufferViews'][im['bufferView']]
            start=28+length+block.get('byteOffset',0)
            ext='png' if im['mimeType']=='image/png' else 'jpg'
            (textures/(prefix+'_'+suffix+'.'+ext)).write_bytes(data[start:start+block['byteLength']])
    bpy.ops.import_scene.gltf(filepath=str(path))
    return bpy.context.scene

def emit(name,objects):
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects:obj.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    bpy.ops.export_scene.fbx(filepath=str(models/(name+'.fbx')), use_selection=True,
        object_types={'MESH'},axis_forward='-Z',axis_up='Y',apply_scale_options='FBX_SCALE_ALL',
        add_leaf_bones=False, bake_anim=False, bake_space_transform=True, use_mesh_modifiers=True,
        path_mode='STRIP',use_custom_props=False)
    for o in objects:bpy.data.objects.remove(o,do_unlink=True)

def mat(name):
    return bpy.data.materials.get(name) or bpy.data.materials.new(name)

def static(name,mesh,label):
    mesh.materials.clear()
    mesh.materials.append(mat(label))
    o=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(o)
    return o

for glb,prefix,ids in [('env_cryopod','cryo',[0,1,2]),('env_wall','wall',[0,1,2]),('env_panels','panel',[0,1,3,2]),('prop_generator','generator',[0,1,3,2])]:
    sc=source('models/'+glb,{prefix:ids})
    obs=[o for o in sc.objects if o.type=='MESH']
    pts=[o.matrix_world@v.co for o in obs for v in o.data.vertices]
    lo=[min(v[i] for v in pts) for i in range(3)]
    hi=[max(v[i] for v in pts) for i in range(3)]
    origin=Vector(((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]))
    out=[]
    for i,o in enumerate(obs):
        mesh=o.data.copy()
        mesh.transform(Matrix.Translation(-origin)@o.matrix_world)
        out.append(static(prefix+str(i),mesh,prefix))
    emit('env_'+prefix+'_01',out)

sc=source('clone',{'eva':[0,1,2],'fibre':[None,4,5]})
rig=next(o for o in sc.objects if o.type=='ARMATURE')
rig.data.pose_position='REST'
bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get()
bones={b.name.split('.')[0]:rig.matrix_world@b.head_local for b in rig.data.bones}
lateral=(bones['L_Arm']-bones['R_Arm']).normalized()
up=Vector((0,0,1))
front=lateral.cross(up).normalized()
origin=bones['Center']
def canon(p):
    p=p-origin
    return Vector((p.dot(lateral), p.dot(front), p.z))
def rest(b):return canon(bones[b])
base=[]
for name in ('Object_102','Object_103','Object_109'):
    o=sc.objects[name]
    mesh=bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    mesh.transform(o.matrix_world)
    base.append((mesh,'fibre' if name=='Object_109' else 'eva'))

# Pose the suit on its back. Preserve the mounting plane for the detachable battery.
parts={}
for n,(sourceMesh,material) in enumerate(base):
    mesh=sourceMesh.copy()
    mesh.free_normals_split() if hasattr(mesh,'free_normals_split') else None
    groups=[]
    for v in mesh.vertices:
        p=canon(v.co);x,d,h=p
        k=1 if x>0 else -1
        side='L' if x>0 else 'R'
        shoulder=rest(side+'_Arm')
        group='torso'
        if material=='fibre' and abs(x)>.212 and h>.305:
            joint=shoulder.x*k
            ang=(1.32 if k>0 else 1.41)*min(1,max(0,(k*x-joint+.045)/.108))
            r=k*x-joint
            z=h-shoulder.z
            x=k*(joint+r*cos(ang)+z*sin(ang))
            h=shoulder.z-r*sin(ang)+z*cos(ang)
            d-=min(1,max(0,r*3))*.093
            if r>.065:group=side+'_arm'
        if material=='fibre' and h<-.286 and abs(x)<.29:
            group=side+'_boot'
            x+=k*.068*(-h-.286)
        # Blender FBX -> Unity (-X,Z,Y). Place the helmet towards +X.
        z=max(-.123, d*(.44 if d<0 else .69))
        v.co=Vector((-(h-.018)*.927,x*.916,z))
        groups.append(group)
    mesh.update()
    for label in sorted(set(groups)):
        sub=mesh.copy()
        bm=bmesh.new()
        bm.from_mesh(sub)
        bmesh.ops.delete(bm,geom=[f for f in bm.faces if max(set(groups[v.index] for v in f.verts),key=lambda cat:sum(groups[v.index]==cat for v in f.verts))!=label],context='FACES')
        bm.to_mesh(sub)
        bm.free()
        if not len(sub.polygons):continue
        obj=static(label+'_'+str(n),sub,material)
        parts.setdefault(label,[]).append(obj)
emit('chr_eva_down_01',[obj for group in parts.values() for obj in group])
# Right gauntlet. Wrist is the origin, index finger points forwards.
mesh=base[2][0].copy()
bm=bmesh.new()
bm.from_mesh(mesh)
bmesh.ops.delete(bm,geom=[v for v in bm.verts if canon(v.co).x>-.31 or canon(v.co).z<.28],context='VERTS')
bm.to_mesh(mesh)
bm.free()
wrist=rest('R_Wrist')
for v in mesh.vertices:
    p=canon(v.co)-wrist
    reach=-p.x
    curl=max(0,reach-.065)
    v.co=(-p.y,reach-curl*curl*2.1,p.z-curl*curl*4)
mesh.update()
emit('chr_glove_01',[static('Gauntlet',mesh,'fibre')])

# Separate left/right leg cuts let the runtime alternate steps without a floating belt.
out=[]
for n,(sourceMesh,label) in enumerate(base):
    if n!=2:continue
    for side,word in ((-1,"right"),(1,"left")):
        m=sourceMesh.copy()
        bm=bmesh.new()
        bm.from_mesh(m)
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if canon(v.co).z>-.045 or canon(v.co).x*side<0],context='VERTS')
        bm.to_mesh(m)
        bm.free()
        if not len(m.polygons):continue
        for v in m.vertices:
            p=canon(v.co)
            height=(p.z+1.119)*.9
            bend=.48*max(0,(height-.28)/.69)**1.35
            v.co=(p.x,-p.y+bend,height)
        m.update()
        out.append(static(word+'_'+str(n),m,label))
emit('chr_eva_boots_01',out)

# 2.50 m clear medical bulkhead with composite liners and pressure hoses
bpy.ops.wm.read_factory_settings(use_empty=True)
import collections
batches=collections.defaultdict(list)
def plate(name,p,size,angle=0,r=.015):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p)
    ob=bpy.context.object
    ob.scale=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    ob.rotation_euler[1]=angle
    if r:
        mod=ob.modifiers.new('Machined edges','BEVEL')
        mod.segments=2
        mod.width=min(r,min(size)*.32)
        mod.harden_normals=True
        bpy.ops.object.modifier_apply(modifier=mod.name)
        ob.modifiers.new('Face weights','WEIGHTED_NORMAL')
        bpy.ops.object.modifier_apply(modifier='Face weights')
    batches[name].append(ob)
def hose(name,points,r):
    c=bpy.data.curves.new('Hose','CURVE')
    c.dimensions='3D'
    c.bevel_depth=r
    c.bevel_resolution=2
    c.resolution_u=7
    s=c.splines.new('BEZIER')
    s.bezier_points.add(len(points)-1)
    for i,p in enumerate(points):
        a=s.bezier_points[i]
        a.co=p
        a.handle_left_type='AUTO'
        a.handle_right_type='AUTO'
    o=bpy.data.objects.new('Service line',c)
    bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.context.view_layer.objects.active=o
    bpy.ops.object.convert(target='MESH')
    batches[name].append(o)
def publish(name):
    result=[]
    for label,parts in batches.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in parts:o.select_set(True)
        bpy.context.view_layer.objects.active=parts[0]
        if len(parts)>1:bpy.ops.object.join()
        ob=bpy.context.object
        bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
        ob.name=label
        ob.data.materials.append(mat(label))
        result.append(ob)
    emit(name,result)
    batches.clear()
for side in (-1,1):
    for x,y,z,w,t,h,m in [(1.26,0,1.34,.35,.41,2.68,'carbon'),(1.31,-.188,1.11,.25,.135,1.32,'plate'),(1.19,-.2,2.05,.19,.1,.76,'plate'),(1.06,0,1.18,.09,.35,2.36,'steel'),(1.22,-.03,.16,.49,.57,.32,'steel'),(1.18,-.03,.44,.34,.51,.17,'carbon'),(1.17,-.26,2.02,.033,.03,.52,'ice'),(1.01,0,1.45,.016,.06,.96,'ice'),(1.31,-.269,1.6,.09,.016,.09,'amber')]:
        plate(m,(side*x,y,z),(w,t,h))
    for z in (.65,.73,.81,.89,1.25,1.33,1.41):
        plate('carbon',(side*1.31,-.256,z),(.174,.023,.026))
    for j in range(3):
        plate('ochre',(side*1.29,-.288,.15+.056*j),(.19,.015,.028),side*.28)
    for x,h in ((.965,2.497),(1.02,2.54)):
        plate('steel',(side*x,-.09,h),(.095,.305,.64),-side*.785)
    for n in range(3):
        x=1.49+n*.066
        hose('ochre' if n==1 else 'carbon',[(side*x,-.04,.57),(side*x,-.115,1.62),(side*(x+.15),-.222,2.57),(side*(x-.06),-.22,2.86),(side*.6,-.242,2.98+.064*n)],.032)
    for z in (.68,1.4,1.47,1.54,2.14):
        plate('steel',(side*1.55,-.15,z),(.25,.07,.036))
    for i in range(3):
        plate('amber',(side*(.84+.084*i),-.25,2.8),(.048,.029,.065),side*.31)
plate('carbon',(0,0,2.987),(2.88,.45,.27))
plate('steel',(0,-.08,2.835),(1.64,.265,.079))
plate('ice',(0,-.144,2.786),(1.28,.09,.022))
for j in range(16):
    plate('steel',((j-7.5)*.12,-.239,3),(.082,.036,.11),.22)
publish('env_pressure_frame_01')

# Service tray with a louvered area light and sagging insulated lines
for side in (-1,1):
    for i in range(5):
        x=side*(.51+i*.126)
        hose(['steel','carbon','ochre','carbon','steel'][i],[(x,-1.51,3.04),(x+.02,-.62,3-.035*i),(x-.02,.79,3.01-.027*i),(x,1.51,3.04)],.048)
    for y in (-1.46,1.46):
        plate('steel',(side*.82,y,2.764),(.84,.07,.085))
    for y in (-1.41,1.41,-.47,.47):
        plate('carbon',(side*1.19,y,3.03),(.11,.29,.25))
plate('carbon',(0,0,3.046),(.85,2.99,.225))
for y in (-1,0,1):
    plate('steel',(0,y,2.926),(.63,.84,.063))
    for side in (-1,1):plate('ice',(side*.172,y,2.889),(.088,.716,.035))
    for j in range(6):plate('carbon',(0,y+(j-2.5)*.125,2.873),(.53,.017,.025))
publish('env_tray_01')
