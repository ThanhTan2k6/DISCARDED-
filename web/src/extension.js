import * as T from 'three'
import {islands,UP,hot,vents,logs} from './campaign.mjs'
import {smooth,clamp} from './physics.mjs'
const pi=Math.PI,cyan=0x66e5f2,gold=0xff9734,red=0xff3e19,green=0x95ffa2,dark=0x18232a,rust=0x9f4b22,steel=0x4e5a61
const range=(p,a,b)=>smooth(clamp((p-a)/(b-a),0,1))
function vista(scene,m){
 const u={ship:{value:m.ship},core:{value:m.core},grove:{value:m.grove},ice:{value:m.array},state:{value:new T.Vector4()},end:{value:0}}
 const mat=new T.ShaderMaterial({uniforms:u,depthWrite:false,transparent:true,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.99995,1.);}',
 fragmentShader:`varying vec2 v; uniform sampler2D ship,core,grove,ice;uniform vec4 state;uniform float end;
 void main(){
  float x=state.x;float a=state.z*0.5625;
  vec2 b=(v-.5)*vec2(min(1.,a),min(1.,1./a));
  vec2 uv=.5+.79*b+vec2(.091*sin((x-22.)*.042),.02+.009*state.w);
  vec3 c=texture2D(ship,uv).rgb*.94;
  if(x>46.){vec2 st=.5+.74*b+vec2(.12*sin((x-80.)*.068),.01+.009*state.w);
  vec3 jungle=texture2D(grove,st).rgb*.68;
  vec3 reactor=texture2D(core,st).rgb*.77;
  c=mix(c,mix(jungle,reactor,smoothstep(.12,.88,state.y)),smoothstep(46.,62.,x));}
  if(x>99.){
   vec2 st=.5+.78*b+vec2(.095*sin((x-144.)*.038),.01+.009*state.w);
   c=mix(c,texture2D(ice,st).rgb*.99,smoothstep(99.,114.,x));
  }
  gl_FragColor=vec4(c,1.-smoothstep(7.,15.,x)+smoothstep(32.,40.,x));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
 const p=new T.Mesh(new T.PlaneGeometry(2,2),mat);p.frustumCulled=false;p.renderOrder=-100;scene.add(p)
 return (g,x)=>{u.state.value.set(x,g.base/UP,innerWidth/Math.min(innerHeight,innerWidth*.681),clamp(g.y,-2,4));p.visible=x<15||x>32}
}
export function extension(scene,m,api){
 const {box,bar,rod,asset,label,manufactured,group,glow,cable,deck,rnd,halo}=api
 const sky=vista(scene,m),coords=[],screens=[],shutters=[]
 function runway(start,end,y){
  const n=Math.ceil((end-start)/2),d=(end-start)/n
  for(let j=0;j<n;j++){
   let x=start+d*(j+.5);deck(x,y,d/2)
   box(x,y-.96,.1,d,.38,1.94,dark)
   box(x,y-.79,1.12,d*.9,.044,.09,steel)
   for(const s of [-1,1])box(x+s*.48,y-.82,.7,.12,1.25,.14,steel,s*.86)
   if(!(j%3)){
    bar(x,y-.27,1.54,.42,.043,.06,0xffc481)
    glow(x,y-.3,1.61,.9,gold,scene,.4)
   }
   if(!(j%4)){
    box(x,y-2.86,-.66,.51,3.52,.85,dark)
    rod(x-.33,y-2.7,-.92,.086,3.35,rust)
    box(x,y-1.67,-.92,.26,3.4,.61,steel,.72)
   }
  }
  const cx=(end+start)/2
  for(let j=0;j<3;j++)rod(cx,y-1.22-.16*j,-.5,.086,end-start,[steel,rust,dark][j],pi/2)
 }
 runway(48,59,0);runway(63,110,0);runway(53,59,UP);runway(63,105,UP)
 for(const [l,r,y] of islands)runway(l,r,y)
 function ribs(a,b,y,d,c){
  for(let x=a;x<=b;x+=d){
   manufactured('env_rib_01',x,y-.55,-3.8)
   box(x,y+5.85,-1.2,1.34,.7,6.72,dark)
   for(let k of [-1,1]){rod(x+.53*k,y+2.7,-3.06,.095,7.42,k===1?rust:dark);box(x+k*1.23,y+4.6,-3.29,.27,3.68,.47,steel,-k*.71)}
   let s=Math.min(x+d,b)
   if(s-x>.5){
    box((s+x)/2,y+5.9,-3.12,s-x,1.25,.69,dark)
    for(let j=0;j<3;j++)rod((s+x)/2,y+5.51+.19*j,-2.3,.11,s-x,j===2?rust:steel,pi/2)
    cable([[x,y+5.8,-1],[x+(s-x)*.21,y+5.02,-1.25],[x+(s-x)*.73,y+4.44+rnd(),-1.38],[s,y+5.91,-1]],.051)
    rod((x+s)/2,y+.98,-1.38,.044,s-x,steel,pi/2)
    for(let i=x;i<s;i+=2.23)rod(i,y+.46,-1.38,.044,1,dark)
   }
   box(x,y+4.88,-1.28,2.36,.26,.62,dark)
   bar(x,y+4.72,-.98,1.82,.05,.16,c);glow(x,y+4.53,-.62,3.4,c)
   if(x!==a)asset('gen',x,y,-2.21,.96)
  }
 }
 ribs(50,58,0,8,cyan);ribs(65.5,110,0,8.6,green);ribs(64,105,UP,8.2,gold);ribs(157,195,0,8.6,cyan)
 for(let x of [110,117,122,128,133,139,144,149,154]){
  const h=islands.find(i=>i[0]===x||i[1]===x)[2]
  rod(x,h+.68,-1.06,.052,1.8,steel)
  bar(x,h+1.62,-1.05,.086,.25,.087,gold);glow(x,h+1.72,-1,1.2,gold)
  box(x,h-.18,1.44,.21,.35,.3,rust)
 }
 for(let [i,[x,y]] of [[48,0],[82.3,UP],[86,0],[106,0],[163,0],[183,0]].entries()){
  let door=group(x,y,0);shutters.push(door)
  asset('door',0,0,0,4.8,0,door)
  box(0,2.2,0,.55,4.4,2.8,steel,0,door)
  for(let j=0;j<6;j++){box(0,.37+j*.74,1.46,.43,.6,.16,dark,0,door);box(0,.37+j*.74,1.55,.15,.35,.043,rust,.41,door)}
  box(x,y+5.57,0,1.74,1.8,3.78,dark);asset('panels',x,y,-2.01,5.33,pi/2)
  coords.push(bar(x,y+4.54,1.83,1.16,.091,.088,red,0,group()))
 }
 // Lift cage and moving car
 const lift=group(61,0,0)
 for(let i=0;i<2;i++)manufactured('env_floor_grate_01',i*2-1,0,0,lift)
 for(let s of [-1,1]){
  box(61+s*2,8,-2.34,.38,28,.48,steel)
  for(let i=0;i<4;i++)rod(61+s*(2.2-i*.17),7,-2.83,.078,28,i===0?rust:dark)
  box(s*1.84,2.09,-1.39,.22,4.7,.41,dark,0,lift)
  bar(s*1.84,2.04,-1.159,.05,3.55,.06,gold,0,lift)
 }
 for(let j=-2;j<=8;j++){box(61,j*2.45,-3.83,4.56,.13,.33,steel);box(61,j*2.45+1,-4.2,.25,5,.3,dark,j%2?1.05:-1.05)}
 box(0,4.43,-.12,4.17,.34,3.03,dark,0,lift)
 bar(0,4.25,.64,2.91,.05,.18,gold,0,lift)
 for(let [x,y,t] of [[54,0,'02    /    TRANSIT'],[64,UP,'03    /    FUSION'],[70.6,0,'04    /    BIOSPHERE'],[112,0,'05    /    EVA'],[166,0,'06    /    UPLINK']]){
  box(x,y+3.88,-2.09,3.7,.83,.2,dark)
  for(let s of [-1,1])rod(x+s*1.52,y+1.95,-2.21,.048,3.9,steel)
  label(x,y+3.88,-1.98,3.59,.75,t,'#f6c491',108,'#0f1719')
 }
 asset('pod',67,UP+.37,-2,3.57,-pi/2)
 box(67,UP+.18,-2,2.1,.38,2.07,steel)
 bar(67,UP+.33,-.93,1.62,.045,.064,cyan)
 label(66,UP+1.8,-.8,.94,.4,'411','#ffb660',173,'#151622')
 const aux=asset('cell',73,UP+.4,.47,.48)
 const cellLight=glow(73,UP+.61,.8,1.7,cyan,scene,.95)
 asset('gen',80,UP,-1.16,1.43)
 const arc=group(73,UP,0)
 for(let k=0;k<3;k++){
  let pts=Array.from({length:27},(_,i)=>new T.Vector3((rnd()-.5)*.47,i*.16,(rnd()-.5)*.57))
  let wire=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.029,4,false),new T.MeshBasicMaterial({color:0xbfecff}))
  arc.add(wire)
 }
 for(let i=0;i<4;i++)glow(0,.6+i,0,2.2,0x6699ff,arc)
 box(73,UP+4.42,-.32,2.28,.52,2.32,dark)
 const fires=vents.map(x=>{
  let jet=group(x,UP,0)
  box(x,UP+.04,0,1.22,.085,2.53,rust)
  for(let j=0;j<10;j++){box(x-.5+j*.11,UP+.092,.15,.035,.026,2,dark);glow((rnd()-.5)*.69,.31+j*.19,rnd()-.5,1.61,j<4?0xffd866:0xff4917,jet,.81)}
  return jet
 })
 const plates=[77,83].map(x=>{
  box(x,.026,0,1.96,.05,2.78,steel)
  return bar(x,.06,1.28,1.96,.084,.21,gold,0,group())
 })
 // Overgrowth suspended on the trusses; 3D leaf clusters catch raking sun.
 const leaves=new T.InstancedMesh(new T.SphereGeometry(1,5,3),new T.MeshStandardMaterial({roughness:.6,metalness:.06}),1560)
 scene.add(leaves);const tmp=new T.Object3D()
 for(let i=0;i<65;i++){
  const x=64+rnd()*44,y=4.95+rnd()*.8,z=-2.6-rnd()*1.04,length=.74+3.25*rnd()
  cable([[x,y,z],[x+.32,y-length*.46,z+.14],[x,y-length,z]],.016,0x3d5332)
  for(let j=0;j<24;j++){
   let k=j/24
   tmp.position.set(x+Math.sin(pi*k)*.32+(j%2?.12:-.12),y-length*k,z+.1)
   tmp.rotation.set(rnd()*2,rnd()*3,(j%2?.87:-.87)+rnd()*.5)
   tmp.scale.set(.065+rnd()*.072,.15+rnd()*.18,.024)
   tmp.updateMatrix();leaves.setMatrixAt(i*24+j,tmp.matrix);leaves.setColorAt(i*24+j,new T.Color().setHSL(.15+rnd()*.16,.48,.125+rnd()*.15))
  }
 }
 // Low gravity fracture, salvage and radio assembly.
 const chip=asset('cell',136,1.98,.34,.36),chipBeam=glow(136,2,.58,1.63,cyan)
 box(136,2.99,-2.02,1.42,.51,.055,dark)
 rod(136,2.21,-2.09,.051,1.52,steel)
 label(136,2.99,-1.99,1.36,.46,'#382','#b5ffff',178,'#0b171c')
 for(let x of [114,125,137,146,155,170,184]){
  const y=x<157?-1.72:0
  box(x,y-.84,-5.22,1.13,7.95,1.23,dark)
  for(let j=0;j<7;j++)box(x,y-3+j*.94,-4.55,1.4,.23,.28,steel)
  for(let j=0;j<3;j++){let h=5+rnd()*5;rod(x+.23*j,y+h/2,-5.1,.067,h,steel);glow(x+.23*j,y+h,-5.1,.81,red)}
 }
 const dish=group(168,3.51,-3.27)
 rod(168,1.71,-3.4,.21,4.2,dark)
 for(let i=0;i<12;i++){
  const rim=group(0,0,0,dish);rim.rotation.y=pi*i/6
  rodArm(rim)
 }
 function rodArm(p){
  box(1,.48,0,.079,2.26,.08,steel,-1.09,p)
  bar(1.97,.99,0,.078,.064,.42,cyan,0,p)
 }
 const bowl=new T.Mesh(new T.SphereGeometry(2.49,32,12,0,2*pi,pi-.94,.94),new T.MeshStandardMaterial({side:T.DoubleSide,metalness:.63,roughness:.33,color:0x9bb2bf,wireframe:true}))
 bowl.position.y=2.49;dish.add(bowl);dish.rotation.z=-.66
 for(const [x,y,title,code] of [[61,0,'LIFT','lift'],[77,0,'01   /   78 KG','weight'],[83,0,'02   /   3 SEC','time'],[98,UP,'THERMAL','heat'],[97,0,'ECHO','green'],[104,0,'AIRLOCK','both'],[159,0,'PHASE','radar'],[168,0,'RECEIVER','scan'],[179,0,'FREQUENCY','radio'],[188,0,'KEPLER-B','end']]){
  let node=code==='lift'?lift:group(x,y,0)
  const sm=['weight','time','both','scan'].includes(code)
  if(!sm&&code!=='lift'){
   asset('monitor',0,0,-1.84,1.93,0,node)
   box(0,.31,-1.79,1.48,.6,1,steel,0,node)
   box(0,.13,-1.79,1.8,.26,1.26,dark,0,node)
  }
  for(let s of [-1,1])box(.76*s,1.45,-1.58,.081,2.9,.48,steel,0,node)
  const cv=document.createElement('canvas');cv.width=768;cv.height=256
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  const w=sm?2.06:3.09,H=w/3
  const face=new T.Mesh(new T.PlaneGeometry(w,H),new T.MeshBasicMaterial({map:tex}))
  face.position.set(0,sm?2.35:2.97,-1.11);node.add(face)
  box(0,face.position.y,-1.26,w+.14,H+.16,.23,steel,0,node)
  screens.push({tex,cv,code,title,last:''})
 }
 // Stage light shafts and suspended motes
 const beams=[]
 for(const [x,y,c] of [[2,0,0xffb872],[11,0,cyan],[23,0,cyan],[40,0,gold],[51,0,cyan],[64,UP,gold],[78,UP,gold],[93,UP,gold],[68,0,green],[82,0,green],[96,0,green],[114,0,cyan],[161,0,cyan],[176,0,cyan],[187,0,cyan]]){
  const mat=new T.ShaderMaterial({uniforms:{hue:{value:new T.Color(c)},t:{value:0}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform vec3 hue;uniform float t;void main(){float x=(v.x-.5)/(.96-v.y*.64);float f=exp(-x*x*16.)*(.55+.23*sin(x*18.+t)+.15*sin(x*74.));gl_FragColor=vec4(hue,.27*f*smoothstep(0.,.4,v.y)*v.y*(1.-smoothstep(.73,1.,v.y)));}`})
  const beam=new T.Mesh(new T.PlaneGeometry(6,9.1),mat);beam.position.set(x,3.08+y,.96);beam.rotation.z=-.42;scene.add(beam);beams.push(mat)
 }
 const embers=new T.BufferGeometry(),p=[]
 for(let i=0;i<710;i++)p.push(rnd()*50+56,rnd()*11-2,rnd()*9-7)
 embers.setAttribute('position',new T.Float32BufferAttribute(p,3))
 const fireflies=new T.Points(embers,new T.PointsMaterial({size:.094,color:gold,transparent:true,map:halo,depthWrite:false,blending:T.AdditiveBlending}))
 scene.add(fireflies)
 const readers=logs.map(([x,y],i)=>{
  box(x,y+.77,-.98,.26,1.58,.17,dark)
  box(x,y+1.47,-.88,.65,.72,.27,steel)
  box(x,y+1.47,-.71,.53,.61,.12,dark)
  const lens=new T.Mesh(new T.TorusGeometry(.174,.022,8,36),new T.MeshBasicMaterial({color:gold}))
  lens.position.set(x,y+1.47,-.63);scene.add(lens)
  label(x,y+1.47,-.603,.41,.26,'Q','#ffffff',173)
  const light=glow(x,y+1.47,-.56,1.16,gold)
  return {lens,light}
 })
 const globe=group(188,4.62,-2.53)
 globe.add(new T.Mesh(new T.SphereGeometry(1.02,36,20),new T.MeshBasicMaterial({color:gold,wireframe:true,transparent:true,opacity:.74})))
 for(let i=0;i<3;i++){
  const t=new T.Mesh(new T.TorusGeometry(1.4+i*.23,.012,6,76),new T.MeshBasicMaterial({color:cyan}));t.rotation.x=1.24;t.rotation.y=.44;globe.add(t)
 }
 const ring=glow(188,4.62,-2.5,7,0xffa455)
 const verdict=document.createElement('canvas');verdict.width=1280;verdict.height=340
 const display=new T.CanvasTexture(verdict);display.colorSpace=T.SRGBColorSpace
 const report=new T.Mesh(new T.PlaneGeometry(7.8,2.07),new T.MeshBasicMaterial({map:display,transparent:true,depthWrite:false}))
 scene.add(report);report.position.set(188,5.32,1.9)
 let ending=''
 return (g,x)=>{
  const t=g.time,b=g.base
  readers.forEach(({light,lens},i)=>{
   const c=g.records[i]?cyan:gold
   lens.material.color.set(c);light.material.color.set(c)
   light.material.opacity=g.records[i]?.25:.57+.32*Math.sin(t*4)
  })
  const count=g.records.filter(Boolean).length
  report.visible=g.finish>3.1
  if(report.visible){
   report.material.opacity=range(g.finish,3.1,4.2)
   const current=count+'|'+g.id+'|'+g.fails
   if(ending!==current){
    ending=current
    const p=verdict.getContext('2d')
    p.fillStyle='#051018ef';p.fillRect(0,0,1280,340);p.fillStyle='#78f6ed';p.fillRect(0,0,1280,7);p.textAlign='center'
    p.font='bold 29px Arial';p.fillText('V A N G U A R D    /    0 7        ·        '+g.id+'        ·        HỘP ĐEN    '+count+' / 3',640,67)
    p.fillStyle='#feebc8';p.font='bold 59px Segoe UI';p.fillText(count===3?'Tín hiệu quay về':'Đã khóa tọa độ Kepler-B',640,151)
    p.fillStyle='#e3f2f4';p.font='34px Segoe UI'
    p.fillText(count===3?'Cả ba bản ghi trùng khớp. Tín hiệu dẫn đường phát ra từ chính con tàu.':'Đã khôi phục liên lạc. Còn '+(3-count)+' bản ghi chưa giải mã.',640,216,1180)
    p.fillStyle='#88d8e0';p.font='28px Segoe UI';p.fillText('E  /  Bay tới Kepler-B                J  /  Hộp đen                Esc  /  Ở lại tàu',640,297);display.needsUpdate=true
   }
  }
  sky(g,x);lift.position.y=b
  for(let i=0;i<6;i++){shutters[i].position.y=(i===1?UP:0)+smooth(g.locks[i])*4.75;coords[i].material.color.set(g.locks[i]>.02?cyan:red)}
  arc.visible=!g.arc;arc.rotation.y=t*21;arc.scale.x=.8+.45*Math.sin(115*t)
  aux.visible=g.arc>0&&g.aux!==1||g.aux===1&&g.upper
  aux.position.set(g.aux===2?80:g.aux?g.x+.46*g.face:73,UP+(g.aux===2?1.52:g.aux?.89+g.y:.51),.46)
  cellLight.visible=aux.visible;cellLight.position.copy(aux.position);cellLight.position.z=.83
  aux.rotation.y=t;chip.visible=chipBeam.visible=!g.chip;chip.rotation.y=t
  fires.forEach((o,i)=>{o.visible=!g.heat;o.scale.y=hot(g,i)?.88+.16*Math.sin(t*35):.035})
  plates[0].material.color.set(g.latched?cyan:gold);plates[1].material.color.set(g.balanced?cyan:g.pressure?green:gold)
  dish.rotation.y=Math.sin(t*.55)*.42;dish.rotation.z=-.69+.06*Math.sin(t*.32)
  for(let m of beams)m.uniforms.t.value=t*.49
  fireflies.position.y=b+Math.sin(t*.66)*1.12;fireflies.position.x=Math.cos(t*.58)*1.49;fireflies.material.color.set(b>7?gold:0xe2fc9b)
  globe.visible=ring.visible=!!g.finish&&g.finish<3.9;globe.rotation.y=t*.31;globe.scale.setScalar(Math.min(1,g.finish)*(1-range(g.finish,2.95,3.9)))
  for(const s of screens){
   const k=s.code
   const a={lift:g.ride?'↕':g.upper?'E    ↓   01':'E    ↑   02',weight:g.latched?'78 KG':'E    +    ↔',time:g.balanced?'OK':g.pressure.toFixed(1)+'  S',heat:g.heat?'ONLINE':'E    /   03',green:g.green?'ONLINE':'E    /   04',both:(g.heat?'●':'○')+'  +  '+(g.green?'●':'○'),radar:g.radar?'ONLINE':g.chip?'E    /   05':'#382',scan:g.scanMark?'432.5':'Q   )))',radio:g.signal?'ONLINE':'E    /   06',end:g.finish?'100 AU':'E    /   07'}[k]
   if(s.last===a)continue
   s.last=a;const ctx=s.cv.getContext('2d')
   ctx.fillStyle='#061119';ctx.fillRect(0,0,768,256)
   ctx.fillStyle='#7cd7e3';ctx.textAlign='center';ctx.font='bold 60px Arial';ctx.fillText(s.title,384,81)
   ctx.fillStyle=['ONLINE','OK','78 KG','432.5','100 AU'].includes(a)?'#96ffb1':'#ffc071';ctx.font='bold 106px Arial';ctx.fillText(a,384,211)
   ctx.fillStyle='#10273833';for(let i=0;i<256;i+=6)ctx.fillRect(0,i,768,2);s.tex.needsUpdate=true
  }
 }
}
