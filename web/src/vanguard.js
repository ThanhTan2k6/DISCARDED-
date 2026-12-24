import * as T from 'three'
import {orbit} from './orbit.js'
import {extension} from './extension.js'
import {clamp,smooth} from './physics.mjs'
const pi=Math.PI,V=T.Vector3
function tex(w,h,paint){
 const el=document.createElement('canvas');el.width=w;el.height=h;paint(el.getContext('2d'),w,h)
 const t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export function construct(scene,m){
 const sky=orbit(scene,m)
 let seed=420;const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const group=(x=0,y=0,z=0,p=scene)=>{let g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
 const batches=new Map(),dark=0x202d37,chrome=0x82929d,rust=0xb15032,orange=0xff821d,cyan=0x5bdfff,red=0xff290e
 const basic=new T.MeshBasicMaterial(),steel=new T.MeshStandardMaterial({roughness:.58,metalness:.56,envMapIntensity:.21})
 const cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,10)
 const tmp=new T.Object3D()
 function put(key,shape,mat,x,y,z,w,h,d,c,r=0,p=scene){
  if(p!==scene){
   const color=mat.clone();color.color.set(c)
   const piece=new T.Mesh(shape,color);piece.position.set(x,y,z);piece.rotation.z=r;piece.scale.set(w,h,d);p.add(piece);return piece
  }
  let arr=batches.get(key)
  if(!arr)batches.set(key,arr={shape,mat,list:[]})
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(0,0,r);tmp.updateMatrix()
  arr.list.push([tmp.matrix.clone(),new T.Color(c)])
 }
 const box=(x,y,z,w,h,d,c=dark,r=0,p=scene)=>put('steel',cube,steel,x,y,z,w,h,d,c,r,p)
 const bar=(x,y,z,w,h,d,c=cyan,r=0,p=scene)=>put('light',cube,basic,x,y,z,w,h,d,c,r,p)
 const rod=(x,y,z,r,h,c=dark,a=0)=>put('pipe',cyl,steel,x,y,z,r,h,r,c,a)
 const loaded=new Map()
 function asset(k,x,y,z,h,rot=0,parent=scene){
  if(!loaded.has(k)){
   const root=m[k].scene
   root.traverse(o=>{if(o.isMesh){
    o.material.envMapIntensity=.14;o.receiveShadow=true;o.castShadow=k==='pod'||k==='gen'
    if(!o.material.userData.patina){o.material.userData.patina=true;o.material.color.multiplyScalar(k==='gen'?.16:k==='pod'?.25:.71)}
    if(o.material.emissiveMap)o.material.emissiveIntensity=.32
   }})
   const b=new T.Box3().setFromObject(root)
   const c=b.getCenter(new V());c.y=b.min.y
   root.position.sub(c)
   loaded.set(k,{root,height:b.max.y-b.min.y})
  }
  const a=loaded.get(k)
  const g=group(x,y,z,parent);g.scale.setScalar(h/a.height);g.rotation.y=rot;g.add(a.root.clone());return g
 }
 const kit=m.foundry.scene
 kit.traverse(o=>{if(o.isMesh){
  o.receiveShadow=true;o.castShadow=true
  const a=o.material,k=a.name
  if(['deck','frame','iron','zinc','paint','ochre'].includes(k)){
   const p=k==='deck'?'metal_grate_rusty_':'rusty_metal_04_'
   a.map=m[p+'Diffuse'];a.normalMap=m[p+'nor_gl'];a.roughnessMap=m[p+'Rough']
   for(let b of [a.map,a.normalMap,a.roughnessMap]){b.flipY=false;b.needsUpdate=true}
   a.normalScale.setScalar(.53)
   if(!a.userData.done){a.userData.done=true;a.color.multiplyScalar(k==='deck'?4.65:3.82)}
  }
  a.envMapIntensity=.4
 }})
 function manufactured(k,x,y,z,parent=scene){
  const obj=kit.getObjectByName(k).clone()
  obj.position.set(x,y,z);parent.add(obj);return obj
 }
 function deck(x,y,scale=1){
  const a=manufactured('env_floor_grate_01',x,y,0);a.scale.x=scale;return a
 }
 const halo=tex(128,128,(g)=>{const f=g.createRadialGradient(64,64,0,64,64,64)
 for(const [s,v] of [[0,1],[.09,.64],[.28,.21],[.57,.056],[1,0]])f.addColorStop(s,'rgba(255,255,255,'+v+')')
 g.fillStyle=f;g.fillRect(0,0,128,128)})
 const glow=(x,y,z,d,c,p=scene,intensity=.69)=>{
  const a=new T.Sprite(new T.SpriteMaterial({map:halo,color:c,transparent:true,opacity:intensity,depthWrite:false,blending:T.AdditiveBlending,fog:false}));a.position.set(x,y,z);a.scale.set(d,d,1);p.add(a);return a
 }
 function label(x,y,z,w,h,words,tint='#dae0d9',size=110,bg=null){
  const map=tex(1024,256,(g)=>{
   if(bg){g.fillStyle=bg;g.fillRect(0,0,1024,256)}
   g.font='900 '+size+'px "Arial",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=tint
   g.fillText(words,512,136,996)
   g.globalCompositeOperation='destination-out'
   for(let j=0;j<4500;j++){g.fillStyle='rgba(0,0,0,'+rnd()*.7+')';g.fillRect(rnd()*1024,rnd()*256,1+rnd()*3,rnd()*7)}
  })
  const a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.87}));a.position.set(x,y,z);scene.add(a);return a
 }
 function cable(points,r,c=dark){
  const path=new T.CatmullRomCurve3(points.map(v=>new V(...v)))
  const a=new T.Mesh(new T.TubeGeometry(path,24,r,6,false),new T.MeshStandardMaterial({color:c,roughness:.67,metalness:.22,envMapIntensity:.24}))
  scene.add(a)
 }
 // Continuous lower gantries, structural layers and large viewport portals.
 for(let x=-6;x<=14;x+=2)deck(x,0)
 for(let x=21;x<49;x+=2)deck(x,0)
 for(let y of [-1.31,-1.63,-1.94]){
  rod(4,y,.36,.13,22,y===-1.63?rust:dark,pi/2)
  rod(35,y,.36,.13,30,dark,pi/2)
 }
 for(let i=-3;i<25;i++){
  const x=i*2
  if(x>=16&&x<=20)continue
  box(x,-2.19,.05,1.32,3.49,1.62,0x111b25,.52)
  box(x,-2.14,-1.19,.29,4.16,.36,dark)
  box(x,-.83,1.04,1.94,.079,.06,chrome)
  if(i%2===0){bar(x,-.676,1.406,.68,.034,.034,x>13&&x<21?red:0xe49551);glow(x,-.677,1.425,.73,orange)}
 }
 for(let x of [-5.4,1.27,7.94,13.1,20.9,26.25,30.04,37.25,47.7]){
  const a=manufactured('env_rib_01',x,-.35,-3.52)
  a.scale.y=1.21
  box(x,5.73,-3.34,2.83,.32,1.46,dark,.92)
  box(x,6.49,-.12,.88,.94,7.36,0x16242c)
  box(x,6.24,1.76,.43,2.53,.47,0x172631,-.69)
  box(x-.82,5.31,1.77,.88,.18,.56,0x39434a)
  for(const s of [-1,1]){
   rod(x+s*.48,3.41,-3.16,.068,8.31,s===1?rust:chrome)
   box(x+s*.51,1.12,-3,.058,3.1,.15,dark)
  }
 }
 for(let [a,b] of [[-8,14],[20,38],[38,51]]){
  let w=b-a,x=(a+b)*.5
  box(x,7.32,0,w,1.36,7,0x121c22)
  for(let i=0;i<5;i++)rod(x,6.07-i*.12,-2.81+i*.41,.165,w,i===1?rust:dark,pi/2)
  for(let j=a;j<b-2;j+=3.6){
   cable([[j,6.34,-1.81],[j+.72,4.6+rnd(),-1.78],[j+2.75,4.61+rnd(),-1.72],[j+3.1,6.19,-1.72]],.039,0x10151a)
   box(j+1,5.45,-1.22,1.68,.19,.35,0x18252d)
   bar(j+1,5.35,-1.22,1.45,.047,.234,0xb9e2fa)
   glow(j+1,5.25,-1.2,2.36,0x92d7ff)
  }
 }
 for(const x of [-8,-4,0,10,14,22,26,30,34,38,50]){
  const wall=asset('wall',x,-.24,-4.51,2.8)
  asset('wall',x,2.53,-4.52,2.8)
  asset('wall',x,5.31,-4.52,2.8)
  box(x,3,-5.22,4.2,9,.96,0x12202b)
  if(x!==0&&x!==34)asset('panels',x+.23,0,-3.42,3.9,pi/2)
 }
 // Window braces, side rails with interrupted runs, distant broken hulls.
 for(let x=-4;x<=48;x+=2.2){
  if((x>=14&&x<=20)||Math.abs(x)<1.45)continue
  rod(x,.53,-1.32,.042,1.12,0x7e9297)
  rod(x+1.1,1.09,-1.32,.036,2.21,chrome,pi/2)
  rod(x+1.1,.52,-1.32,.025,2.21,dark,pi/2)
  box(x+.94,.11,-1.33,1.9,.17,.08,0x494740)
 }
 for(let x of [1.6,39.05]){
  const z=-6.1
  box(x+3,-.25,z,8.8,.79,.81)
  for(let j=0;j<2;j++)box(x+1.41+j*4.12,2.73,z,.128,10.4,.21,0x243c49,.13)
 }
 for(let n=0;n<29;n++){
  const x=-23+rnd()*86,y=-10+rnd()*2.5,z=-10-rnd()*21
  box(x,y,z,1+rnd()*5,4+rnd()*7,1.6,0x101e29,rnd()-.42)
  for(let j=0;j<4;j++){rod(x+.43*j,y+4,z,.082,.6+rnd()*5,chrome);bar(x+.57*j,y+3,z+.9,.14,.23,.18,orange)}
 }
 for(let i=0;i<55;i++){
  const k=rnd(),x=16+k*28,y=-2+rnd()*7,z=-8-rnd()*16
  box(x,y,z,.28,.7,.38,0x2a404b,rnd()*pi)
  if(i%5===0)bar(x,y,z+.24,.132,.09,.06,cyan)
 }
 const horde=new T.InstancedMesh(new T.CapsuleGeometry(.27,.92,2,5),new T.MeshStandardMaterial({color:0x5e7487,envMapIntensity:.24}),1320)
 const lenses=new T.InstancedMesh(new T.BoxGeometry(.26,.07,.12),new T.MeshBasicMaterial({color:0x93edff}),1320)
 const matrix=new T.Matrix4().makeTranslation(0,.24,.24)
 for(let j=0;j<1320;j++){
  const x=rnd()*68-33
  tmp.position.set(x,2.32+Math.sin(.126*x)*3.4+(rnd()-.5)*rnd()*14,-7-rnd()*68)
  tmp.rotation.set(rnd()*4,rnd()*6,rnd()*3);tmp.scale.setScalar(.25+rnd()*.54);tmp.updateMatrix()
  horde.setMatrixAt(j,tmp.matrix);lenses.setMatrixAt(j,tmp.matrix.clone().multiply(matrix))
 }
 const shoal=group(59,0,-9);shoal.add(horde,lenses)
 // Pod carousel. Identification is printed on the shipping bay.
 const podLights=[],serial=[],ids=[]
 for(let x of [-3.42,0,11.55]){
  let active=x>=0
  const pod=asset('pod',x,.89,-1.99,3.57,-pi/2)
  box(x,4.53,-1.97,2.12,.29,1.93,0x475363)
  for(let s of [-1,1]){
   rod(x+s*1.09,2.65,-1.84,.105,5.5,chrome)
   box(x+s*1.09,1.54,-1.81,.37,.34,.47,rust)
   cable([[x+s*.98,4.2,-1.94],[x+s*1.5,3.58,-1.49],[x+s*1.12,.33,-1.79],[x+s*.58,.13,-2.05]],.055)
  }
  box(x,.451,-1.98,2.09,.887,1.85,0x1a222b)
  for(const j of [-1,1]){
   box(x+j*.89,.48,-1,.105,.728,.16,chrome)
   bar(x+j*.817,.487,-.894,.031,.52,.032,orange)
  }
  for(let i=0;i<3;i++)serial.push([x,i,bar(x+(i-1)*.31,.456,-1,.221,.088,.084,cyan,0,group())])
  bar(x,4.381,-.93,1.6,.055,.08,red)
  podLights.push(glow(x,4.344,-.865,2.38,red))
  label(x,4.9,-1.14,1.49,.52,active?(x?'S  /  02':'S  /  01'):'S  /  00','#deeadf',211,'#18242e')
  if(active){
   box(x-.87,1.56,-.96,.89,.42,.24,0x39444a)
   ids.push(label(x-.87,1.56,-.831,.84,.36,x?'410':'409','#ffba6b',213,'#070e14'))
  }
 }
 box(-2.15,2.03,-1.67,1.61,4.11,1.06,0x27333d)
 label(-2.18,2.85,-1.111,4.05,1.29,'07','#d2d3c9',248)
 label(-2.18,2.025,-1.11,1.38,.37,'V A N G U A R D','#d5dad9',95)
 label(-2.18,1.675,-1.11,1.28,.35,'///   DISCARDED    ///','#e79352',92)
 asset('gen',-2.32,0,-.68,1.12)
 const cart=manufactured('prop_salvage_dolly',22.2,0,0)
 asset('gen',5.82,0,0,.62)
 box(5.825,.29,.19,1.45,.58,.72,0x384754)
 for(let i=0;i<5;i++)box(5.29+i*.27,.3,.563,.126,.56,.046,0xcd9641,-.34)
 bar(5.82,.61,.37,1.42,.04,.08,0xffc074)
 for(let x of [7.8,12.6,22.98,30.55,34.36,38.6,46.82])asset('gen',x,.06,-2.39,1.08)
 // Salvage press, interlock, rails and recessed guide bed.
 const press=manufactured('mch_piston_07',17.5,3.64,0)
 box(17.5,6.88,0,6.2,2.13,3.36,dark)
 for(let x of [14.72,20.28]){
  rod(x,2.67,-1.82,.221,7.76,chrome)
  for(let i=0;i<8;i++)box(x,i*.86,-1.98,.94,.34,.69,dark)
  bar(x,1.86,-1.512,.076,2.76,.087,red)
 }
 const bridge=group(17.5,-1.03,0)
 for(let j=-1;j<=1;j++){const d=manufactured('env_floor_grate_01',1.658*j,0,0,bridge);d.scale.x=.829}
 const warning=bar(17.5,-.17,1.66,4.9,.055,.06,red,0,bridge)
 const danger=glow(17.52,.01,1.415,3.4,red)
 box(17.5,-2.34,-.91,4.92,2,.38)
 for(const x of [27,29])deck(x,2.36)
 box(28,.836,0,4,1.67,2.62,0x28343e)
 asset('wall',28,0,1.315,1.72)
 for(let y of [.46,.96,1.5,1.88])rod(28,y,1.39,.072,3.89,chrome,pi/2)
 for(let y of [.47,.96,1.45,1.94])box(30.048,y,.12,.105,.075,1.04,0xd29846)
 bar(26.03,2.36,.38,.134,.044,2.11,orange)
 for(let j=0;j<3;j++)bar(26.44,1.21+.21*j,1.49,.29,.059,.04,orange)
 const gate=group(36.7,0,0)
 asset('door',0,0,0,4.12,0,gate)
 box(0,1.94,0,.49,3.93,3.32,0x34404a,0,gate)
 for(let i=0;i<7;i++)box(0,.32+i*.53,1.72,.54,.45,.22,chrome,0,gate)
 box(36.7,5.46,0,1.4,2.9,3.54)
 const socket=group(35.36,0,-.97)
 box(0,.91,0,.63,1.82,.51,dark,0,socket)
 const link=bar(0,1.37,.261,.401,.456,.047,red,0,socket)
 const energy=asset('cell',32,.41,.46,.47)
 const beacon=glow(0,.61,.1,2.86,cyan,energy)
 const screen=asset('monitor',44,1.16,-1.03,1.2)
 screen.rotation.y=-.07
 const pad=tex(512,256,(g,w,h)=>{
  g.fillStyle='#000812';g.fillRect(0,0,w,h)
  g.lineWidth=2;g.strokeStyle='#7beaff'
  for(let i=0;i<6;i++){g.beginPath();g.arc(256,128,9+i*21,0,2*pi);g.stroke()}
  g.lineWidth=4
  for(let i=0;i<20;i++){let a=i*pi*.1;g.beginPath();g.moveTo(256+Math.cos(a)*97,128+Math.sin(a)*97);g.lineTo(256+Math.cos(a)*112,128+Math.sin(a)*112);g.stroke()}
  g.fillStyle='#5ed6f2';g.fillRect(50,123,417,3);g.fillRect(254,8,3,240)
 })
 const dial=new T.Mesh(new T.PlaneGeometry(1.29,.625),new T.MeshBasicMaterial({map:pad,transparent:true,opacity:.72,blending:T.AdditiveBlending}))
 dial.position.set(44,1.82,-.264);scene.add(dial)
 const projection=group(44,2.74,-.95)
 for(let j=0;j<3;j++){
  const v=new T.Mesh(new T.CylinderGeometry(1.09+j*.13,.12,1.94,48,1,true),new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
   vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 p;void main(){gl_FragColor=vec4(.09,.59,1.,.115*pow(1.-p.y,1.72)*(.79+.21*sin(p.x*929.)));}'}))
  projection.add(v)
 }
 const stepDeck=extension(scene,m,{box,bar,rod,asset,label,manufactured,group,glow,cable,deck,rnd,halo})
 for(let x of [32,34.3,35.6,38.6,46.82]){
  box(x,.02,-2.39,1.99,.22,1.94,0x222c3a)
  box(x,-.57,-2.39,.23,1.31,1.1,chrome)
 }
 box(44,.663,-1.22,.89,1.32,.74,0x485561)
 bar(44,1.31,-1.23,1.54,.076,.94,cyan)
 const holo=group(44,3.7,-.93)
 const globe=new T.Mesh(new T.SphereGeometry(1.29,48,36),new T.ShaderMaterial({uniforms:{earth:{value:m.earth}},
  vertexShader:'varying vec2 st;varying float rim;void main(){st=uv;rim=1.-abs((normalMatrix*normal).z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D earth; varying float rim;varying vec2 st;void main(){vec3 albedo=texture2D(earth,st).rgb;float a=smoothstep(.005,.092,albedo.g);gl_FragColor=vec4((vec3(.014,.31,.55)*(.12+a)+vec3(.06,.67,.96)*pow(rim,2.))*(.89+.11*cos(st.y*345.)),1.);}' }))
 const grid=new T.Mesh(new T.SphereGeometry(1.31,32,18),new T.MeshBasicMaterial({color:cyan,opacity:.16,wireframe:true,transparent:true}))
 holo.add(globe,grid)
 const orbitRing=new T.Mesh(new T.TorusGeometry(1.95,.009,4,128),new T.MeshBasicMaterial({color:cyan}))
 orbitRing.rotation.x=1.3;orbitRing.rotation.y=.2;holo.add(orbitRing)
 const ships=[]
 for(let i=0;i<10;i++){
  const ship=group(0,0,0,holo)
  bar(0,0,0,.235,.041,.063,cyan,0,ship)
  bar(-.04,0,0,.086,.065,.2,cyan,0,ship)
  bar(-.03,0,0,.056,.098,.061,cyan,0,ship)
  bar(-.28,0,0,.337,.013,.013,0x48a6cf,0,ship)
  ships.push(ship)
 }
 // Stray light, dust and time-dependent effects.
 const hemi=new T.HemisphereLight(0xacc9e3,0x433936,.34)
 const key=new T.DirectionalLight(0xb7defb,4.2)
 key.castShadow=true
 Object.assign(key.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:.5,far:43})
 key.shadow.camera.updateProjectionMatrix();key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.024;key.shadow.bias=-.00029
 const fill=new T.DirectionalLight(0xffdec3,.42)
 fill.position.set(3,4,8);scene.add(key,key.target,hemi,fill)
 const light=(color,i,r)=>{const a=new T.PointLight(color,i,r,1.8);scene.add(a);return a}
 const suit=light(0xe7f6ff,1.78,3.2),hazard=light(red,14,6.4),cold=light(0x7be6ff,14,6)
 const shadow=new T.Mesh(new T.PlaneGeometry(2.67,2.01),new T.MeshBasicMaterial({map:halo,transparent:true,color:0x05090d,opacity:.98,depthWrite:false}))
 shadow.rotation.x=-pi/2;scene.add(shadow)
 const wave=new T.Mesh(new T.SphereGeometry(1,54,32),new T.ShaderMaterial({
  uniforms:{power:{value:0}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  vertexShader:'varying float rim;varying vec2 st;void main(){vec4 pos=modelViewMatrix*vec4(position,1.);st=uv;rim=1.-abs(dot(normalize(normalMatrix*normal),normalize(-pos.xyz)));gl_Position=projectionMatrix*pos;}',
  fragmentShader:'varying float rim;varying vec2 st;uniform float power;void main(){float g=smoothstep(.96,1.,cos(st.y*200.));gl_FragColor=vec4(.13,.81,1.,power*(.024*g+pow(rim,6.)*.8));}'}));scene.add(wave)
 const echoes=[[5.82,.64,0xffb144],[11.55,.62,cyan],[17.5,.38,red],[22.2,.89,orange],[26,2.41,orange],[32,.41,cyan],[35.35,1.35,cyan],[44,1.84,cyan]].map(([x,y,c])=>({x,y,o:glow(x,y,1.43,1.8,c,scene,0),f:0}))
 const dustGeo=new T.BufferGeometry(),dust=[]
 for(let i=0;i<1950;i++)dust.push(rnd()*60-6,rnd()*10-2,rnd()*9-5)
 dustGeo.setAttribute('position',new T.Float32BufferAttribute(dust,3))
 const motes=new T.Points(dustGeo,new T.PointsMaterial({color:0xdde5ef,map:halo,transparent:true,size:.072,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));scene.add(motes)
 const vapor=Array.from({length:22},()=>glow(0,0,0,1.3,0xbadbf2,scene,0))
 let spawn=null
 function emit(kind,x,y){spawn={kind,x,y,age:0}}
 for(let {shape,mat,list} of batches.values()){
  const mesh=new T.InstancedMesh(shape,mat,list.length)
  list.forEach(([matrix,col],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,col)})
  mesh.castShadow=false;mesh.receiveShadow=mat===steel
  scene.add(mesh)
 }
 function tick(g,h,x){
  const t=g.time
  sky(x,t);stepDeck(g,x)
  shoal.visible=x<59;shoal.position.x=41-Math.max(0,x-46)*1.73
  shoal.rotation.z=Math.sin(t*.065)*.14;shoal.position.y=.37*Math.sin(t*.53)
  motes.position.y=Math.sin(t*.34)*.49;motes.position.x=.62*Math.cos(t*.24)
  cart.position.x=g.cart;bridge.position.y=-1.03+(g.bodies[0]?.lift||0)
  press.position.y=3.64-4.02*smooth(g.press)
  warning.material.color.set(g.trap===3?cyan:red)
  danger.material.color.set(g.trap===3?cyan:red)
  danger.position.y=bridge.position.y-.17
  danger.material.opacity=.61+.32*Math.sin(t*9)
  gate.position.y=smooth(g.door)*4.48
  link.material.color.set(g.power?cyan:red)
  for(let [a,j,o] of serial)o.material.color.set(a>=0&&g.reserve>j?cyan:0x261b14)
  ids[0].material.opacity=g.id===409?.98:.36
  ids[1].material.opacity=g.id===410?.98:g.pod?.59+.26*Math.sin(t*4):.19
  podLights.forEach((v,i)=>v.material.opacity=.43+.26*Math.sin(t*5+i))
  const cx=g.cell===2?35.36:g.cell?g.x+g.face*.41:32
  const cy=g.cell===2?1.09:g.cell?g.y+.88:.44
  energy.position.set(cx,cy,g.cell===2?-.58:.38)
  energy.rotation.y=t*.66
  beacon.material.opacity=.82+.17*Math.sin(t*6)
  holo.visible=g.log>0
  projection.visible=holo.visible
  if(g.log){
   holo.scale.setScalar(smooth(Math.min(1,g.log*.7))*(.995+.005*Math.sin(69*t)));globe.rotation.y=t*.3;grid.rotation.y=t*.3;holo.position.y=3.7+.12*Math.sin(t)
   ships.forEach((o,i)=>{
    const v=clamp(((g.log%11)-1.38-i*.38)/5.63,0,1)
    o.visible=v>0&&v<1
    o.position.set(1.14+3.18*v,.29+v*1.28+Math.sin(i*7)*.42,Math.cos(i*11)*.62)
    o.scale.setScalar(smooth(clamp(v*6,0,1))*Math.min(1,(1-v)*7));o.rotation.z=.38
   })
  }
  key.position.set(x+5,8+g.base,-6.4);key.target.position.set(x,.3+g.base,0)
  key.color.set(g.base>7?0xffb55b:x>60&&x<106?0xc1ffc7:x>110?0xccd4ff:0xffe5c8)
  key.intensity=x<10?5.8:4.2
  key.shadow.autoUpdate=false
  if(!key.shadow.map||Math.abs((key.userData.x||0)-x)>.19||t-(key.userData.t||0)>.25){
   key.userData.x=x;key.userData.t=t;key.shadow.needsUpdate=true
  }
  shadow.visible=!g.dead;shadow.position.set(g.x,g.base+g.support(g.x)+.01,0)
  suit.position.set(g.x+.36,g.y+g.base+2.02,1.27)
  const redX=x<6?0:x<13?11.55:x<27?17.5:35.35
  hazard.position.set(redX,redX===17.5?.34:2.24,-.69)
  hazard.intensity=(redX===17.5&&g.trap===3||redX>30&&g.power?0:1)*(11.5+6*Math.cos(t*4.22))
  cold.position.set(x>38?44:x>29?cx:g.x+1.33,x>38?2.1:x>29?cy+.59:3.58,x>29?.81:-1.91)
  cold.intensity=x>38&&g.log?4.7:x>29?2.9:9
  if(x>49){
   cold.position.set(x+1.26,g.base+3.6,.51);cold.intensity=6
   cold.color.set(g.base>6?0xff9d5b:x<106?0xaaf6ba:0x92c5ff)
   hazard.position.set(g.upper?g.x<82?73:g.x<89?86:91:g.x+2,g.base+.73,-.4)
   hazard.color.set(g.upper?g.x<82?cyan:orange:x<108?0x51ff94:0x448cff)
   hazard.intensity=g.upper?9:2
  }else{cold.color.set(0x7be6ff);hazard.color.set(red)}
  wave.visible=!!g.pulse
  if(g.pulse){wave.position.set(g.origin,1+g.base,.03);wave.scale.setScalar(.1+g.pulse*6.8);wave.material.uniforms.power.value=1-g.pulse/1.66}
  echoes[3].o.position.x=g.cart
  for(const e of echoes){
   if(g.pulse&&Math.abs(Math.abs(e.o.position.x-g.origin)-g.pulse*6.8)<.88)e.f=1
   e.f*=Math.exp(-h*1.35)
   e.o.material.opacity=e.f
  }
  if(spawn){
   spawn.age+=h
   for(let [i,o] of vapor.entries()){
    let a=spawn.age-i*.019
    const pulse=spawn.kind==='slam'
    o.position.set((pulse?17.5:spawn.x)+(i%2?1:-1)*(.26+a*(i%4+.6)),(pulse?.38:1.3)+a*(i%7-1)*.4, i%3*.49)
    o.scale.setScalar(.73+Math.max(0,a)*2.67);o.material.opacity=a<0?0:.14*Math.exp(-a*2.86)
   }
   if(spawn.age>2){spawn=null;vapor.forEach(o=>o.material.opacity=0)}
  }
 }
 return {tick,emit}
}
