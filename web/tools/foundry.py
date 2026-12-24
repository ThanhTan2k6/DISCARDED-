"""Reusable modular shells. One unit is one meter, Y up on glTF export."""
import bpy, math, pathlib
from mathutils import Vector
root=pathlib.Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
ctx=bpy.context
mats={}
for k,h,rough,metal in [('frame','374655',.42,.76),('iron','1f2b33',.34,.81),('chrome','98a8ab',.24,.88),('paint','ae502c',.55,.5),('zinc','979d95',.5,.69),('belt','161b20',.67,.23),('deck','697881',.44,.74),('hot','ff391c',.35,.1),('bulb','bffaff',.41,.1),('ochre','e2a042',.44,.43)]:
 m=bpy.data.materials.new(k);m.use_nodes=True
 color=[(int(h[i:i+2],16)/255)**2.2 for i in range(0,6,2)]+[1]
 s=m.node_tree.nodes.get('Principled BSDF')
 s.inputs['Base Color'].default_value=color;s.inputs['Roughness'].default_value=rough;s.inputs['Metallic'].default_value=metal
 if k in ('bulb','hot'):
  s.inputs['Emission Color'].default_value=color;s.inputs['Emission Strength'].default_value=4
 m.diffuse_color=color;mats[k]=m
acc=[];groups=[]
def finish(o,c,b):
 o.data.materials.append(mats[c])
 if b:
  mod=o.modifiers.new('Rolled edges','BEVEL');mod.width=b;mod.segments=2;mod.harden_normals=True
  bpy.ops.object.modifier_apply(modifier=mod.name)
 acc.append(o)
def block(c,x,y,z,w,h,d,b=.01,tilt=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=(x,-z,y))
 o=ctx.object;o.dimensions=(w,d,h)
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.rotation_euler.y=tilt
 finish(o,c,min(b,w*.43,h*.43,d*.43))
def pin(c,x,y,z,r,h,face=True):
 bpy.ops.mesh.primitive_cylinder_add(vertices=12,radius=r,depth=h,location=(x,-z,y),rotation=(math.pi/2 if face else 0,0,0))
 finish(ctx.object,c,min(.008,r*.1))
def collect(name):
 bpy.ops.object.select_all(action='DESELECT')
 for o in acc:o.select_set(True)
 ctx.view_layer.objects.active=acc[0]
 bpy.ops.object.join()
 o=ctx.object;o.name=name
 bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.uv.cube_project(cube_size=1.5,scale_to_bounds=False)
 bpy.ops.object.mode_set(mode='OBJECT')
 groups.append(o);acc.clear()
# 2 m catwalk with an exposed service channel and replaceable treadplates.
block('iron',0,-.31,0,1.989,.414,2.79,.032)
for i in range(4):
 x=-.75+.5*i
 block('deck',x,-.055,0,.492,.11,2.8,.013)
 block('frame',x,-.37,1.412,.462,.36,.072,.035)
 block('iron',x,-.355,1.45,.34,.217,.054,.023)
 for j in range(4):block('belt',x-.112+j*.075,-.349,1.48,.035,.141,.018,.003,.34)
for y in [-.12,-.58]:
 block('chrome',0,y,1.45,1.99,.052,.074,.008)
for x in [-.85,.85]:
 block('frame',x,-.75,1.28,.16,.57,.34,.017)
 pin('zinc',x,-.685,1.46,.052,.041)
for x in [-.9,-.4,.4,.9]:pin('chrome',x,-.127,1.492,.019,.021)
collect('env_floor_grate_01')
# Hydraulic press, centred on its lower face
block('frame',0,.6,0,4.73,1.04,2.84,.089)
block('iron',0,.087,0,4.88,.174,2.97,.026)
for x in [-2.12,0,2.12]:
 block('iron',x,.711,0,.34,1.08,3.01,.025)
 for y in [.38,.95]:pin('chrome',x,y,1.525,.072,.095)
for x in [-1.08,1.08]:
 block('paint',x,.576,1.415,1.68,.79,.135,.04)
 block('belt',x,.554,1.49,1.49,.471,.078,.03)
 for n in range(6):block('ochre',x-.569+n*.23,.545,1.55,.122,.436,.022,.005,-.41)
 for z in [-.8,.8]:
  pin('iron',x,1.23,z,.52,.468,False)
  pin('zinc',x,1.49,z,.392,.08,False)
  pin('chrome',x,4,z,.24,5.24,False)
 block('hot',x,.994,1.48,1.2,.043,.051)
collect('mch_piston_07')
# Salvage dolly
block('iron',0,.47,0,1.32,.87,1.14,.06)
for side in [-1,1]:
 block('paint',side*.552,.56,0,.151,.89,1.27,.022)
 pin('belt',side*.455,.122,.51,.13,.27)
 pin('chrome',side*.455,.123,.651,.068,.051)
 for y in [.38,.78]:pin('chrome',side*.552,y,.663,.025,.05)
block('deck',0,.976,0,1.43,.124,1.312,.02)
for y in [.267,.767]:block('ochre',0,y,.58,.837,.06,.047)
for i in range(8):block('frame',-.35+.1*i,.519,.594,.076,.346,.055)
for x in [-.16,.16]:block('bulb',x,.866,.573,.11,.035,.048)
collect('prop_salvage_dolly')
# Ribs and cable cleats
block('iron',0,3.7,0,.58,7.4,.97,.05)
for s in [-1,1]:
 block('frame',s*.327,3.8,0,.115,7.5,1.11,.02)
 pin('chrome',s*.157,3.55,.535,.079,7.1,False)
for y in [.3,2.22,5.54,7.11]:
 block('frame',0,y,0,.84,.266,1.27,.021)
 for x in [-.273,.273]:pin('chrome',x,y,.643,.047,.035)
block('zinc',0,3.88,.598,.49,2.25,.197,.035)
block('belt',0,3.87,.718,.271,1.861,.094,.023)
block('bulb',0,3.87,.78,.069,1.623,.043,.01)
collect('env_rib_01')
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=str(root/'assets'/'foundry.glb'),export_format='GLB',use_selection=True,export_yup=True)
for o,v in zip(groups,[(0,0,0),(0,0,3.24),(-2.7,0,0),(3.6,1.1,0)]):o.location=v
for x in [-4,-2,2,4]:
 t=groups[0].copy();ctx.collection.objects.link(t);t.location.x=x
for loc,col,energy in [((-2,-3,6),(.47,.75,1),1300),((3,2,3),(1,.35,.16),880)]:
 bpy.ops.object.light_add(type='AREA',location=loc)
 o=ctx.object;o.data.energy=energy;o.data.color=col;o.data.shape='DISK';o.data.size=4
 o.rotation_euler=(Vector((0,0,1))-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(6,-14,4.7))
cam=ctx.object;cam.rotation_euler=(Vector((0,0,2.8))-cam.location).to_track_quat('-Z','Y').to_euler();ctx.scene.camera=cam
bpy.ops.wm.save_as_mainfile(filepath=str(root.parent/'assets'/'source'/'web'/'Vanguard-07.blend'))
