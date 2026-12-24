import * as T from 'three'
import {floor,slabs,ridge,vents,beam,spout,lasers,hidden,doors,shelters,sites,beacons,gale,ease,clamp,smooth} from './salt.mjs'
const V=T.Vector3,pi=Math.PI,tau=pi*2,white=0xffe6bb,cyan=0x68faff,red=0xff3813,amber=0xffac45
function spriteMap(){
 const cv=document.createElement('canvas');cv.width=cv.height=128
 const c=cv.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64)
 for(const [s,a] of [[0,1],[.085,.78],[.24,.31],[.54,.07],[1,0]])g.addColorStop(s,'rgba(255,255,255,'+a+')')
 c.fillStyle=g;c.fillRect(0,0,128,128);return new T.CanvasTexture(cv)
}
function soleMap(){
 const cv=document.createElement('canvas');cv.width=96;cv.height=200
 const c=cv.getContext('2d')
 c.beginPath();c.moveTo(14,19);c.bezierCurveTo(38,-9,86,6,87,32);c.lineTo(83,103);c.lineTo(74,132)
 c.lineTo(81,173);c.bezierCurveTo(81,200,20,199,14,179);c.closePath();c.clip()
 c.fillStyle='rgba(255,255,255,.36)';c.fillRect(0,0,96,200)
 c.strokeStyle='white';c.lineWidth=7
 for(let j=0;j<16;j++){c.beginPath();c.moveTo(5,j*13);c.lineTo(48,j*13+9);c.lineTo(90,j*13);c.stroke()}
 const map=new T.CanvasTexture(cv);map.anisotropy=4;return map
}
function vista(scene,m){
 const maps=['shore','rift','gale','ark','vault'].map(k=>m['k_'+k])
 // The two active panoramas are at optical infinity. All the intervening depth layers are meshes.
 const u={photo:{value:maps[0]},next:{value:maps[0]},state:{value:new T.Vector4()},air:{value:new T.Vector3()}}
 scene.userData.horizon=u
 const mat=new T.ShaderMaterial({uniforms:u,depthWrite:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
 fragmentShader:`varying vec2 v;uniform vec4 state;uniform vec3 air;uniform sampler2D photo,next;
 void main(){
  float a=state.z*.5625;
  vec2 st=(v-.5)*vec2(min(1.,a),min(1.,1./a))*.922+.5;
  st+=vec2(.036*sin(state.x*.073),.009*state.w-.018);
  vec3 col=mix(texture2D(photo,st).rgb,texture2D(next,st).rgb,state.y);
  vec2 uv=(st-vec2(.777,.484))*vec2(1.778,1.);
  float d=length(uv);float glint=exp(-d*15.)*.84+exp(-abs(uv.y)*550.)*exp(-abs(uv.x)*3.)*.15;
  col+=vec3(2.3,.93,.35)*glint*air.x;
  col=mix(col,vec3(.55,.35,.166),air.y*.4);
  gl_FragColor=vec4(col*air.z,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
 const o=new T.Mesh(new T.PlaneGeometry(2,2),mat);o.frustumCulled=false;o.renderOrder=-100;scene.add(o)
 return (g,x,cam,storm)=>{
  const steps=[33,76,118,170];let i=steps.filter(t=>x>=t+6).length
  u.photo.value=maps[i];u.next.value=maps[Math.min(4,i+1)]
  u.state.value.set(x,i<4?ease(x,steps[i]-6,steps[i]+6):0,cam.aspect,cam.position.y-3.1)
  u.air.value.set(1-ease(x,26,38),storm,1.03-.32*ease(x,164,177))
 }
}
function saltTrack(a,b,height,mat,rand){
 const seg=Math.ceil((b-a)*7),n=34,geometry=new T.PlaneGeometry(b-a,9,seg,n)
 const {position:p,uv}=geometry.attributes
 for(let i=0;i<p.count;i++){
  const x=p.getX(i)+(b+a)/2,z=-p.getY(i)+1.05,edge=ease(Math.abs(z),1.08,3.4),noise=Math.sin(x*2.9+z*.8)*.1+Math.cos(x*1.74+z*.5)*.12+(.072+.064*Math.sin(x*14.91+z*5.3))
  const skew=0
  p.setXYZ(i,x+skew,height+ridge(x)+edge*noise+.02*Math.sin(x*7+z*3)-Math.max(0,z-3.47)**2*.64,z+.21*edge*Math.sin(x*2.2))
  uv.setXY(i,x*.29,(z+4+Math.max(0,z-3.4)**2*.39)*.29)
 }
 geometry.computeVertexNormals()
 const o=new T.Mesh(geometry,mat);o.receiveShadow=true;return o
}
export function buildSalt(scene,m){
 let seed=42121;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const sky=vista(scene,m),halo=spriteMap(),units=[],update=[],events=[]
 const base=new T.Group();scene.add(base)
 function group(x,y=0,z=0,parent=base){
  const o=new T.Group();o.position.set(x,y,z);parent.add(o);if(parent===base)units.push(o);return o
 }
 const put=(p,geo,mat,x,y,z)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);p.add(o);return o}
 const cache=new Map(),boxShape=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,12)
 function stuff(c,lit=false){
  const k=c+':'+lit
  if(!cache.has(k))cache.set(k,lit?new T.MeshBasicMaterial({color:c}):metal(new T.MeshStandardMaterial({color:c,metalness:.61})))
  return cache.get(k)
 }
 function block(p,x,y,z,w,h,d,c=0x273036,r=0,lit=false){
  const o=put(p,boxShape,stuff(c,lit),x,y,z);o.scale.set(w,h,d);o.rotation.z=r;o.castShadow=!lit;o.receiveShadow=true;return o
 }
 function pole(p,x,y,z,r,h,c,rZ=0){
  const o=put(p,cyl,stuff(c),x,y,z);o.scale.set(r,h,r);o.rotation.z=rZ;o.castShadow=true;return o
 }
 function glow(p,x,y,z,size,color,o=.92){
  const a=new T.Sprite(new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,color,transparent:true,opacity:o,depthWrite:false}))
  a.position.set(x,y,z);a.scale.set(size,size,1);p.add(a);return a
 }
 function lamp(p,x,y,z,c,d=.82){
  const a=block(p,x,y,z,.115,.085,.103,c,0,true),s=glow(p,x,y,z+.08,d,c)
  return (color,alpha=1)=>{s.material.color.set(color);s.material.opacity=alpha;a.material=stuff(color,true)}
 }
 function wire(p,pts,r,c){
  return put(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new V(...v))),22,r,6,false),stuff(c),0,0,0)
 }
 function placard(p,x,y,z,line,w=1){
  const cv=document.createElement('canvas');cv.width=384;cv.height=144;const c=cv.getContext('2d')
  c.fillStyle='#152128';c.fillRect(0,0,384,144);c.fillStyle='#ffd293';c.font='bold 97px Arial';c.textAlign='center';c.fillText(line,192,106,354)
  c.fillRect(0,0,8,144)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
  return put(p,new T.PlaneGeometry(w,w*.375),new T.MeshBasicMaterial({map}),x,y,z)
 }
 // Reuse scanned and PBR equipment, but keep the pristine templates for the ship.
 const patina=m.rusty_metal_04_Diffuse,norm=m.rusty_metal_04_nor_gl,rough=m.rusty_metal_04_Rough
 for(const tex of [patina,norm,rough]){tex.flipY=false;tex.needsUpdate=true}
 function metal(mat,k=.23){
  mat.normalMap=norm;mat.roughnessMap=rough;mat.normalScale.setScalar(k)
  mat.roughness=.91;mat.envMapIntensity=.39
  mat.onBeforeCompile=shader=>{
   shader.uniforms.wear={value:patina}
   shader.fragmentShader='uniform sampler2D wear;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 rust=texture2D(wear,vNormalMapUv).rgb;
    vec3 oxide=.4+3.6*rust;
    diffuseColor.rgb=mix(diffuseColor.rgb*oxide,vec3(.108,.042,.011),.27*smoothstep(.045,.23,rust.r-rust.b));`)
  }
  return mat
 }
 const template=new Map()
 function equipment(p,k,x,y,z,h,ry=0,rz=0){
  if(!template.has(k)){
   const root=m[k].scene.clone(true)
   root.traverse(o=>{
    if(!o.isMesh)return
    o.castShadow=true;o.receiveShadow=true
    const mat=o.material=o.material.clone()
    mat.envMapIntensity=.42
    mat.color.multiplyScalar(k==='gen'?.38:k==='cell'?.79:.67)
    if(mat.emissiveMap)mat.emissiveIntensity=.43
   })
   const b=new T.Box3().setFromObject(root),c=b.getCenter(new V());c.y=b.min.y
   root.position.sub(c);template.set(k,{root,height:b.max.y-b.min.y})
  }
  const a=template.get(k),v=group(x,y,z,p);v.scale.setScalar(h/a.height);v.rotation.set(0,ry,rz)
  v.add(a.root.clone());return v
 }
 const kit=m.foundry.scene.clone(true),kitMaterials=new Map()
 kit.traverse(o=>{
  if(!o.isMesh)return
  const mat=o.material
  if(!kitMaterials.has(mat)){
   const copy=mat.clone()
   if(['deck','frame','iron','zinc','paint','ochre','chrome'].includes(mat.name)){
    metal(copy,mat.name==='deck'?.55:.28);copy.color.multiplyScalar(1.21)
   }
   kitMaterials.set(mat,copy)
  }
  o.material=kitMaterials.get(mat)
 })
 function part(p,name,x,y,z,s=1,rot=0){
  const o=kit.getObjectByName(name).clone();o.position.set(x,y,z);o.rotation.z=rot;o.scale.setScalar(s)
  o.traverse(q=>{if(q.isMesh){q.castShadow=q.receiveShadow=true}})
  p.add(o);return o
 }
 const ground=new T.MeshStandardMaterial({map:m.k_cracks,normalMap:m.k_cracks_nor_gl,normalScale:new T.Vector2(.7,.7),metalness:.06,roughness:.67,envMapIntensity:.29})
 ground.onBeforeCompile=s=>{
  s.uniforms.salt={value:m.k_salt};s.uniforms.micro={value:m.k_salt_nor_gl}
  s.fragmentShader='uniform sampler2D salt;uniform sampler2D micro;\n'+s.fragmentShader.replace('#include <map_fragment>',`
  vec3 mud=texture2D(map,vMapUv).rgb;vec3 halite=texture2D(salt,vMapUv*.375).rgb;
  float veining=smoothstep(.049,.43,dot(mud,vec3(.42,.39,.19)));
  diffuseColor.rgb=(.11+.52*veining)*mix(vec3(.73,.67,.58),vec3(1.),veining)*(.48+halite*.93);`).replace('#include <normal_fragment_maps>',`
  vec3 n0=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
  n0.xy+=.7*(texture2D(micro,vNormalMapUv*1.75).xy*2.-1.);
  normal=normalize(tbn*vec3(n0.xy*.45,n0.z));`)
 }
 const pieces=[]
 for(const [a,b,y] of slabs){
  if(a>=158){
   const n=Math.ceil((b-a)/2),step=(b-a)/n
   for(let i=0;i<n;i++){
    const x=a+(i+.5)*step,o=group(x,y+ridge(x))
    const d=part(o,'env_floor_grate_01',0,0,0);d.scale.x=step/2
    if(i%3===0){block(o,0,-2.09,-.88,.47,3.93,.72);pole(o,.34,-2.16,-.98,.064,3.9,0xb2763b);lamp(o,0,-.31,1.53,amber)}
   }
  }else for(let x=a;x<b;x+=8){
   const r=Math.min(b,x+8),o=saltTrack(x,r,y,ground,rand)
   pieces.push({x:(x+r)/2,o});base.add(o)
  }
  for(const x of [a,b]){
   if(x<0||x>240)continue
   if(a<158){
    const side=x===a?1:-1
    const wall=new T.PlaneGeometry(10,6,32,21),p=wall.attributes.position,uv=wall.attributes.uv
    for(let j=0;j<p.count;j++){
     const z=p.getX(j)+.77,v=3-p.getY(j)
     p.setXYZ(j,x+side*(.16*Math.sin(v*2+z*.45)+.08*rand()-.061),floor(x)+.012-v-Math.max(0,z-3.41)**2*.67,z)
     uv.setXY(j,z*.32,v*.32)
    }
    wall.computeVertexNormals();const sideMat=ground.clone();sideMat.side=T.DoubleSide;sideMat.color.set(0x887365)
    const obj=new T.Mesh(wall,sideMat);obj.receiveShadow=true
    base.add(obj);pieces.push({x,o:obj})
   }
   const p=group(x,floor(x),-1.19)
   pole(p,0,.48,0,.034,1.3,0x414246)
   block(p,0,.82,0,.1,.44,.11,0xd86d24)
   lamp(p,0,1.12,0,amber,.91)
  }
 }
 // Repack the scanned meshes once into small static, spatially sorted instance batches.
 const batches=new Map()
 for(const [name,k] of [['k_rock',1],['k_cliff',0]]){
  let src=[];m[name].scene.traverse(o=>{if(o.isMesh)src.push(o)})
  const o=src[Math.min(src.length-1,k)],raw=o.geometry,geom=new T.BufferGeometry()
  for(let attr of ['position','normal','uv']){
   const a=raw.attributes[attr],arr=[]
   for(let j=0;j<a.count;j++){arr.push(a.getX(j),a.getY(j));if(a.itemSize===3)arr.push(a.getZ(j))}
   geom.setAttribute(attr,new T.Float32BufferAttribute(arr,a.itemSize))
  }
  geom.setIndex(raw.index);geom.computeBoundingBox();const size=geom.boundingBox.getSize(new V())
  geom.center();geom.scale(1/size.x,1/size.y,1/size.z)
  const mat=new T.MeshStandardMaterial({map:o.material.map,normalMap:o.material.normalMap,roughness:.77,envMapIntensity:.27})
  mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   float l=dot(diffuseColor.rgb,vec3(.3,.5,.2));float crust=smoothstep(-.12,.72,normalSalt.y);
   diffuseColor.rgb=mix(vec3(l)*vec3(.68,.6,.51),vec3(.051+l*1.37)*vec3(.92,.89,.84),crust);`).replace('void main() {','varying vec3 normalSalt; void main() {')
   s.vertexShader='varying vec3 normalSalt;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nnormalSalt = normal;')}
  batches.set(name,{geom,mat,by:new Map()})
 }
 const rock=(x,y,z,w,h,d,cliff=false,tilt=0)=>{
  const q=batches.get(cliff?'k_cliff':'k_rock').by,cell=Math.floor(x/9)
  if(!q.has(cell))q.set(cell,[])
  const node=new T.Object3D();node.position.set(x,y,z);node.rotation.set(.14*(rand()-.5),cliff?rand()*.55-.27:rand()*tau,tilt)
  node.scale.set(w,h,d);node.updateMatrix();q.get(cell).push(node.matrix)
 }
 for(const [l,r,y] of slabs)if(l<158){
  for(let x=l;x<r;x+=1.53){
   let w=1.54+rand()*.84,sx=Math.min(x+.68,r-.36),sy=floor(sx)
   rock(sx,sy-1.92-rand()*.24,2.05,w*1.62,3.64,3.52,false,rand()*.28)
   for(let j=0;j<7;j++){
    const a=sx+rand()*1.4-.7,k=.07+rand()**4*.56,z=rand()<.5?-(.93+rand()*2):1.25+rand()*1.8
    rock(a,sy+.034,z,k*1.3,k*(rand()+.47),k)
   }
  }
  for(let x=l;x<r;x+=6.2){
   if(x>4&&x<29||x>120&&x<158||x>42&&x<60)continue
   const h=.49+rand()**3*2.85
   rock(x,y+h*.25-.83,-4-rand()*5,7+rand()*5,h+1.3,3.5,true,.15-rand()*.32)
  }
 }
 for(let x of [-5,8,19,32,38,43,51,58,69,81,86,95,116,129,152,169,184,210,224]){
  if(x>0&&x<24||x>158)continue
  const h=x<40?3:2.7+rand()*4.1
  rock(x,h*.32-2,-10-rand()*6,6+rand()*7,h,6,true,rand()-.48)
  for(let k=0;k<4;k++)rock(x+k*1.67-3,-.79,-9-rand()*4,2.3+rand()*2,2+rand()*2.7,3+rand(),false,(rand()-.62)*.68)
 }
 for(const {geom,mat,by} of batches.values())for(const [i,b] of by){
  const a=new T.InstancedMesh(geom,mat,b.length)
  b.forEach((q,j)=>a.setMatrixAt(j,q));a.receiveShadow=true;a.castShadow=geom.index.count<4400
  base.add(a);pieces.push({x:i*9+4.5,o:a})
 }
 // Industrial field kit, survey poles and field recorders
 for(let x of [-3.48,19.5,39,75,121,131,151,172,201,228]){
  const p=group(x,Math.max(0,floor(x))-.32,-3.96)
  const cargo=equipment(p,'gen',0,0,0,1.24+rand()*.71,-.28,rand()*.26-.12)
  if(x<0||x===121||x===201){equipment(p,'cell',1.4,.11,.45,.81,.62,-.23);equipment(p,'gen',-1.8,.12,.59,1.56,1.63,.07)}
  cargo.rotation.y=rand()*.77
  if(x===-3.48||x===121||x===228){
   part(p,'env_rib_01',-1.71,-.18,-.77,.74,.21)
   for(let j=0;j<3;j++)pole(p,j*.2,1.89,-.34,.035,4.6-j*.74,0x535761)
   lamp(p,0,4.18,-.34,red)
   wire(p,[[0,4,-.32],[.79,2.04,0],[2.18,.19,-.56]],.034,0x171f28)
  }
 }
 for(const [i,x] of beacons.entries()){
  const p=group(x,floor(x)-.028,-.95)
  equipment(p,'gen',0,0,.06,.93,-.26)
  equipment(p,'cell',0,.81,0,.85,1.4)
  for(let s of [-1,1]){
   pole(p,s*.43,.74,0,.047,1.58,0xc8964c,s*.44)
   wire(p,[[0,2.96,0],[s*.56,1.53,-.07],[s*1.34,.03,.12],[s*2.12,-.31,.58]],.032,0x1c252b)
  }
  for(let k=0;k<4;k++)pole(p,.29*Math.cos(k*pi/2),1.94,.27*Math.sin(k*pi/2),.052,3.9-k*.22,0xa3a7a0)
  const rings=group(0,2.56,0,p)
  for(let k=0;k<3;k++){
   const a=put(rings,new T.TorusGeometry(.59+k*.14,.028,6,44),stuff(k===1?cyan:0xd08c39,k===1),0,0,0)
   a.rotation.x=.35+k*.64
  }
  placard(p,0,1.32,.53,'Q   /   0'+(i+1),1.08)
  const l=lamp(p,0,2.57,.17,cyan,2.6)
  update.push([x,g=>{rings.rotation.y=g.time*.81;rings.rotation.z=.42*Math.sin(g.time);l(g.scans[i]?cyan:amber,.71+.28*Math.sin(g.time*4))}])
 }
 for(const [i,x] of hidden.entries()){
  const p=group(x,floor(x),-.41)
  equipment(p,'cell',0,-.01,0,.48,.42,-.08)
  placard(p,.02,.16,.255,'Q   /   '+String.fromCharCode(65+i),.46)
  const l=lamp(p,0,.46,.15,amber)
  update.push([x,g=>{p.visible=!g.discs[i];l(white,g.pulse?1:.48+.24*Math.cos(g.time*5))}])
 }
 for(let x of shelters){
  const p=group(x,floor(x),-.56)
  part(p,'env_rib_01',-1.54,-.39,-.91,.66,-.07)
  equipment(p,'gen',-.76,0,-.83,.93,.25)
  equipment(p,'cell',.49,0,-.77,.71,-.14)
  for(let s of [-1,1]){
   pole(p,s*1.26,3.05,-.55,.075,1.2,0xaa7541,-s*.84)
   wire(p,[[s*1.69,3.39,.56],[s*1.32,3.04,.57],[0,2.86,.59]],.026,0x121c20)
  }
  for(let n=0;n<6;n++)block(p,-1.56+.62*n,3.66,0,.605,.086,2.5,0x524a43)
  block(p,0,3.51,0,3.68,.2,2.45,0x64615a)
  block(p,0,3.37,1.22,3.5,.045,.06,cyan,0,true)
  for(let side of [-1,1]){pole(p,side*1.7,1.75,-.56,.068,3.59,0x6c777c);glow(p,side*1.53,3.31,1,1,cyan)}
  const band=block(p,0,3.71,1.25,3.52,.1,.077,red,0,true)
  update.push([x,g=>band.scale.x=.04+3.47*gale(g.time)])
 }
 const gate=(i,x)=>{
  const y=floor(x),p=group(x,y,0),a=group(0,0,0,p)
  part(p,'env_rib_01',.11,-.75,-1.6,.96)
  block(p,0,4.26,0,1.06,.62,3.47,0x282d31)
  pole(p,-.22,2.31,-1.63,.093,5.34,0x9c9a88)
  equipment(a,'door',0,-.07,0,4.34,0)
  for(let s of [-1,1]){
   pole(p,0,2.12,s*1.65,.087,4.51,0x52524d)
   pole(p,.17,2.12,s*1.65,.047,4.51,0xb1884d)
   for(let n=0;n<7;n++)block(p,.06,.29+n*.61,s*1.65,.45,.11,.2,0x34373c)
   wire(p,[[-.1,3.9,s*1.56],[-.76,4.1,s*1.43],[-1.03,3.58,s*1.26],[-.15,3.31,s*1.53]],.043,0xb88644)
  }
  for(let n=0;n<9;n++)block(a,0,.32+n*.43,2.005,.27,.27,.055,n%2?0xc28c38:0x202227,.37)
  const lit=lamp(p,0,3.99,1.8,red,1.44)
  const u=group(sites[i],floor(sites[i]),-1.05)
  equipment(u,'gen',-.2,-.036,-.46,.98,.36)
  pole(u,0,.998,-.35,.051,.44,0x59544e)
  equipment(u,'monitor',0,.84,-.33,1.05,0)
  wire(u,[[.6,1.34,0],[1.1,.81,-.06],[1.41,.12,-.44],[2,.08,-.52],[3.92,.08,-.47]],.042,0x272927)
  equipment(u,'cell',1.13,floor(sites[i]+1.13)-floor(sites[i])-.021,-.17,.59,.63)
  placard(u,0,1.31,.23,'E  /  0'+(i+1),1.02)
  const led=lamp(u,0,1.78,0,cyan,1.1)
  update.push([x,g=>{a.position.y=smooth(g.gates[i])*4.48;lit(g.done[i]?cyan:red);led(g.done[i]?cyan:amber)}])
 }
 doors.forEach((x,i)=>gate(i,x))
 // Structural layers of the derelict with an unobstructed engine at its center.
 for(let x=166;x<247;x+=9.2){
  const p=group(x,0,-3.12)
  part(p,'env_rib_01',0,-.73,-1,1.36)
  equipment(p,'gen',0,-.11,-.35,1.61,.42);equipment(p,'cell',1.51,-.08,-.41,1.13,-.2)
  block(p,4.6,6.57,0,9.25,1.17,1.78)
  for(let j=0;j<4;j++)pole(p,4.6,5.36+j*.19,0,.091,9.21,j===0?0xb9723b:0x595356,pi/2)
  for(let j=0;j<3;j++){
   const y=3.56+rand()*1.3
   wire(p,[[0,5.71,.09],[2.3,y,.67],[6.3,y-.31,.64],[9.2,5.9,0]],.03+rand()*.03,0x151c24)
  }
  block(p,0,4.9,.84,2.5,.16,.35,0x485561)
  block(p,0,4.79,1.07,2.12,.045,.088,cyan,0,true);glow(p,0,4.72,1.17,3.48,cyan)
  pole(p,4.6,.83,1.19,.038,9.25,0x586166,pi/2)
  for(let j=0;j<5;j++)pole(p,j*1.84,.41,1.19,.044,.86,0x626562)
 }
 for(const [i,x] of vents.entries()){
  const p=group(x,floor(x),0)
  block(p,0,.05,0,1.19,.17,2.76,0x8b3817)
  for(let k=0;k<10;k++)block(p,.11*k-.5,.13,0,.043,.06,2.5)
  const l=lamp(p,0,.16,1.43,amber)
  for(const side of [-1,1]){
   pole(p,side*.53,.138,0,.049,2.67,0x8d7362).rotation.x=Math.PI/2
   for(let j=0;j<6;j++)pole(p,side*.53,.164,-1.19+j*.47,.058,.09,0x595951)
  }
  const mist=Array.from({length:13},()=>glow(p,0,0,0,1,0xffefdb,.24))
  const jets=Array.from({length:10},(_,j)=>glow(p,0,0,j%2?.11:-.3,1.14,j<4?0xffd394:0xff5423))
  update.push([x,g=>{
   const t=spout(g.time,i),on=t<1.65
   l(on?red:t>2.91?amber:cyan)
   mist.forEach((o,j)=>{
    const age=(t*.91+j*.212)%1,r=age*age
    o.visible=t<2.33
    o.position.set((r+.13)*Math.sin(t*3+j*5)*.82-r*.56,.24+age*2.55,.79*Math.cos(j*2.2))
    o.scale.set(1+age*1.79,1.32+age*2,1);o.material.opacity=(1-age)*.38*(1-ease(t,1.56,2.33))
   })
   jets.forEach((o,j)=>{o.visible=on||t>2.91;let v=(t*2+.1*j)%1;o.position.y=.26+v*(on?1.7:.19);o.position.x=.38*Math.sin(67*i+t*5+j*161);o.material.opacity=(1-v)*(on?.93:.31)})
  }])
 }
 for(const [i,x] of lasers.entries()){
  const p=group(x,floor(x))
  pole(p,0,1.88,-1.23,.094,4.29,0x655965)
  const a=group(0,0,0,p)
  block(a,0,0,0,.054,.059,2.98,red,0,true)
  for(let j=0;j<7;j++)glow(a,0,0,-1.3+.43*j,.45,red)
  update.push([x,g=>a.position.y=beam(g.time,i)])
 }
 const coil=group(221,1.37,-.23)
 for(let j=0;j<10;j++){
  const o=put(coil,new T.TorusGeometry(.49,.048,8,40),stuff(j%3?0xca8144:cyan,j%3===0),0,0,(j-4.5)*.106)
 }
 glow(coil,0,0,.5,2,cyan)
 const sender=group(234,0,-1)
 equipment(sender,'gen',0,0,0,1.45,0);equipment(sender,'monitor',0,1.18,-.19,1.25,0)
 for(let j=0;j<3;j++)put(sender,new T.TorusGeometry(1.38+j*.21,.036,8,56),stuff(j===1?cyan:0xc3834f,j===1),0,2.11,-.35*j)
 placard(sender,0,1.76,.45,'E  /  TX',1.22)
 const accent=new T.PointLight(cyan,4,6),practical=new T.PointLight(amber,0,5.1);scene.add(accent,practical)
 const sources=[...beacons,...sites,...hidden,...vents,...lasers,...shelters,221,234]
 const kicker=new T.DirectionalLight(0xffdbb2,.63)
 kicker.position.set(-4,4,4);scene.add(kicker)
 const hemi=new T.HemisphereLight(0xe0f3ff,0xa58d78,1.38),sun=new T.DirectionalLight(0xffd7a4,4.22)
 scene.add(hemi,sun,sun.target);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-12,right:12,top:9,bottom:-9,near:.5,far:64})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1536,1024)
 sun.shadow.bias=-.00034;sun.shadow.normalBias=.031;sun.shadow.autoUpdate=false
 const pad=new T.Mesh(new T.PlaneGeometry(2.51,1.41),new T.MeshBasicMaterial({color:0x17130e,map:halo,transparent:true,opacity:.91,depthWrite:false}))
 pad.rotation.x=-pi/2;scene.add(pad)
 const wave=new T.Mesh(new T.SphereGeometry(1,40,24),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{a:{value:0}},vertexShader:'varying float r; void main(){vec4 p=modelViewMatrix*vec4(position,1.);r=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}',fragmentShader:'varying float r;uniform float a;void main(){gl_FragColor=vec4(.13,.94,1.,(.04+pow(1.-r,6.))*a);}'}));scene.add(wave)
 // Soft occlusion under the wheelbase, cable reels and beacons at ground level.
 for(const x of [...sites,...hidden,...beacons,...shelters,234]){
  const p=group(x,floor(x)+.032,hidden.includes(x)?-.41:-.94)
  const o=new T.Mesh(new T.PlaneGeometry(hidden.includes(x)?1.1:3.61,hidden.includes(x)?.82:2.46),pad.material.clone())
  o.rotation.x=-pi/2;o.material.opacity=.92;p.rotation.z=Math.atan((floor(x+.18)-floor(x-.18))/.36)
  p.add(o)
  if(hidden.includes(x))update.push([x,g=>{o.visible=!g.discs[hidden.indexOf(x)]}])
 }
 const sole=soleMap(),shoe=new T.PlaneGeometry(.156,.315)
 const marks=Array.from({length:30},()=>{const o=put(scene,shoe,new T.MeshBasicMaterial({color:0x615345,transparent:true,opacity:.5,map:sole,depthWrite:false}),0,0,0);o.rotation.x=-pi/2;o.visible=false;return o})
 let foot=0,prev=0,shadowX=-100,cast=0
 // Salt powder is emitted from the trailing boot and quickly resettles.
 const grains=new T.BufferGeometry(),dust=new Float32Array(120*3).fill(-90),vel=new Float32Array(120*3),life=new Float32Array(120)
 const da=new T.BufferAttribute(dust,3).setUsage(T.DynamicDrawUsage);grains.setAttribute('position',da)
 const powder=new T.Points(grains,new T.PointsMaterial({color:0xf9e6ca,size:.065,transparent:true,map:halo,opacity:.82,depthWrite:false}))
 powder.frustumCulled=false;scene.add(powder)
 let next=0,lastHit=0
 function scatter(g,n){
  for(let j=0;j<n;j++){
   const id=next++%life.length,k=id*3
   life[id]=.4+rand()*.34
   dust[k]=g.x-.17*g.face+rand()*.12;dust[k+1]=g.y+.031;dust[k+2]=(rand()-.5)*.31
   vel[k]=-.23*g.vx+rand()-.5;vel[k+1]=.29+rand()*(n>20?1.78:1.06);vel[k+2]=rand()*1.22-.61
  }
 }
 const specks=new T.BufferGeometry(),pos=[]
 for(let j=0;j<1450;j++)pos.push(rand()*30-15,rand()*12-3,rand()*13-9)
 const attr=new T.Float32BufferAttribute(pos,3);specks.setAttribute('position',attr)
 const drift=new T.Points(specks,new T.PointsMaterial({color:0xfff7db,transparent:true,size:.061,opacity:.8,map:halo,depthWrite:false,blending:T.AdditiveBlending}))
 scene.add(drift)
 scene.fog=new T.FogExp2(0xd2b39d,.022)
 const day=new T.Color(0xffd7a4),night=new T.Color(0x92ceea),mist=new T.Color(0xe4c3a8),inside=new T.Color(0x294039)
 return (g,x,cam,h,quality)=>{
  if(g.time<cast){cast=-1;prev=0;for(const a of marks)a.visible=false}
  const t=g.time,nightfall=ease(x,163,176),storm=ease(x,73,84)*(1-ease(x,110,119))*gale(t)
  sky(g,x,cam,storm)
  for(let a of units)a.visible=Math.abs(x-a.position.x)<(a.position.z< -2?24:16)
  for(let q of pieces)q.o.visible=Math.abs(q.x-x)<(quality<.8?19:24)
  for(const [u,f] of update)if(Math.abs(u-x)<22)f(g)
  coil.visible=!g.complete&&Math.abs(g.coil?g.x-x:221-x)<16
  coil.rotation.set(.45,t*1.4,.2)
  if(g.coil){coil.scale.setScalar(.34);coil.position.set(g.x+.44*g.face,g.y+.81,.34)}
  else{coil.scale.setScalar(1);coil.position.set(221,1.44+Math.sin(t*2)*.17,-.23)}
  accent.position.set(g.x+.67,g.y+1.73,1.42);accent.intensity=nightfall*1.62+g.flash*2
  let lampX=sources.reduce((a,b)=>Math.abs(g.x-a)<Math.abs(g.x-b)?a:b)
  let vent=vents.indexOf(lampX),laser=lasers.indexOf(lampX),rec=hidden.indexOf(lampX)
  let energy=vent>=0?(spout(t,vent)<1.65?7.7:.4):laser>=0?1.73:rec>=0?(g.discs[rec]?0:.49):3.1
  practical.color.set(vent>=0||laser>=0?0xff4a19:rec>=0?amber:cyan)
  practical.position.set(lampX,floor(lampX)+(vent>=0?.94:laser>=0?beam(t,laser):rec>=0?.47:2.41),vent>=0||laser>=0?.53:-.28)
  practical.intensity=energy*(1-ease(Math.abs(g.x-lampX),3.1,5.08))*(.91+.09*Math.cos(t*7.2))
  kicker.intensity=.68-nightfall*.38;kicker.color.copy(day).lerp(night,nightfall)
  sun.position.set(x+14,10.6,-10.5);sun.target.position.set(x,.43,0)
  sun.color.copy(day).lerp(night,nightfall);sun.intensity=4.83-nightfall*1.84-storm*2.3;hemi.intensity=1.3-nightfall*.86
  scene.fog.color.copy(mist).lerp(inside,nightfall);scene.fog.density=.017+storm*.026+nightfall*.009
  if(Math.abs(shadowX-x)>.19||t-cast>(quality>.83?.043:.12)){
   sun.shadow.needsUpdate=true;cast=t;shadowX=x
  }
  const y=floor(g.x)
  pad.position.set(g.x,y+.026,0);pad.material.opacity=.92-clamp(g.y-y,0,1.6)*.38
  if(g.ground&&g.dist-prev>.74&&g.x<158){
   const a=marks[foot++%marks.length],u=g.x-.1*g.face
   a.visible=true;a.position.set(u,floor(u)+.02,foot%2?.129:-.129)
   a.rotation.set(-pi/2,Math.atan((ridge(u+.12)-ridge(u-.12))/.24),-g.face*1.51+(foot%2?.088:-.088),'YXZ')
   a.userData.t=t;prev=g.dist;scatter(g,14)
  }
  for(const a of marks)if(a.visible){a.material.opacity=Math.max(0,.84-(t-a.userData.t)*.08);if(a.material.opacity===0)a.visible=false}
  if(g.impact>lastHit&&g.x<158)scatter(g,49)
  lastHit=g.impact
  let active=false
  for(let j=0;j<life.length;j++)if(life[j]>0){
   const k=3*j
   active=true;life[j]-=h;vel[k+1]-=5.7*h
   dust[k]+=h*vel[k];dust[k+1]+=h*vel[k+1];dust[k+2]+=h*vel[k+2]
   if(life[j]<=0)dust[k+1]=-90
  }
  powder.visible=active;da.needsUpdate=active
  wave.visible=!!g.pulse
  if(g.pulse){wave.position.set(g.origin,floor(g.origin)+.83,0);wave.scale.setScalar(.18+g.pulse*7);wave.material.uniforms.a.value=1-g.pulse/1.25}
  drift.position.x=x;drift.material.opacity=.49+.5*storm;drift.material.size=.067+storm*.18
  specks.setDrawRange(0,Math.floor(340+storm*1110))
  for(let i=0;i<specks.drawRange.count;i++){
   pos[i*3]-=h*(1+storm*13)*(1+i%7*.14);if(pos[i*3]<-15)pos[i*3]+=30
   pos[i*3+1]+=h*.26*Math.sin(t*1.2+i*17)
  }
  attr.array.set(pos);attr.needsUpdate=true
 }
}
