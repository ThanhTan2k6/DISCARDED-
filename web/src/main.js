import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {createRig} from './rig.js'
import {beginShip} from './ship.js'
import {audio,weather} from './sound.js'
import {Salt,gale,zone,names,titles,clamp,ease,floor,objective,beacons,sites} from './salt.mjs'
import {fly} from './flight.mjs'
import {kpad} from './kpad.js'
import {buildSalt} from './saltworld.js'
import {lens} from './lens.js'

const $=s=>document.querySelector(s),cover=$('#cover'),dock=$('#dock'),feed=$('#feed'),stats=$('#stats'),travel=$('#travel')
const saved=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
const store=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const slot='discarded.kepler.03',shipSlot='vanguard07.signal.2'
let quality=Number(saved('discarded.quality'))||0
const options=['Tự động','Chi tiết cao','Ưu tiên mượt']
const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',alpha:false})
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.98
renderer.setClearColor(0x040810);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.domElement.setAttribute('role','img');document.body.prepend(renderer.domElement)
const tex=new T.TextureLoader(),loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const media={},requests=new Map()
async function resources(salt){
 const files=Object.entries(window.media).filter(([k])=>['suit.glb','foundry.glb','cell.glb','gen.glb','monitor.glb','door.glb'].includes(k)||k.startsWith('rusty_metal_04_')||k.startsWith('k_')===salt)
 let done=0
 await Promise.all(files.map(async([k,url])=>{
  if(!requests.has(k))requests.set(k,(async()=>{
   const name=k==='suit.glb'?'clone':k.split('.')[0]
   if(k.endsWith('.glb'))media[name]=await loader.loadAsync(url)
   else{
    const a=await tex.loadAsync(url)
    a.wrapS=a.wrapT=T.RepeatWrapping;a.anisotropy=4
    if(!k.includes('nor_gl')&&!k.includes('Rough'))a.colorSpace=T.SRGBColorSpace
    media[name]=a
   }
  })())
  await requests.get(k)
  $('#bar').style.width=92*++done/files.length+'%'
 }))
}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.085,540)
const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
scene.environment=pm.fromScene(room,.035).texture;room.dispose();pm.dispose()
let closeup=false,world,render,person,ship,chapter='salt',ready=false,busy=false,menu=true,demo=false,view='',keys={},last=0,acc=0,level=1
let g,clock=0,frames=0,fps=0,lastSaved=-1,fx=0,look=1,focus=1.95,cx=1,cy=2.5,dist=9,stamp='',count=0,qualityHold=0
function resize(){
 if(chapter==='ship'){ship?.resize();return}
 const w=innerWidth,h=Math.min(innerHeight,w*.6667)
 const budget=quality===1?3650000:quality===2?930000:2140000
 renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio,quality===1?1.8:quality===0?1.36:1),Math.sqrt(budget/(w*h)))*level)
 renderer.setSize(w,Math.round(h));cam.aspect=w/h;cam.updateProjectionMatrix()
}
function setQuality(change){
 if(change)quality=(quality+1)%3
 store('discarded.quality',quality)
 $('#details').textContent='Hình ảnh   ·   '+options[quality]
 level=quality===2?.85:1;resize();clock=0;frames=0
}
const pad=kpad((cmd,i)=>{
 audio('start')
 if(cmd==='menu')return showMenu()
 if(cmd==='ship')return enter('ship',true)
 if(cmd==='quality'){setQuality(true);return}
 if(cmd==='demo')return fresh(true)
 if(cmd==='book'||cmd==='chart'){view=cmd==='book'?'journal':'chart';return}
 if(cmd==='back'){if(view){view='';audio('resume')}else if(g.film)g.interact();else g.tune('back');return}
 take()
 if(cmd==='pick'){g.cursor=i;return}
 if(cmd==='choose'){g.cursor=i;g.tune(4)}else g.tune(cmd)
})
function emit(s){
 if(s==='slam')fx=.22
 if(s==='land')fx=.031*g.impact
 audio(s,g.x-cx)
}
function fresh(auto=false,resume=false){
 let data=resume?saved(slot):null
 stamp='';g=new Salt(emit,data)
 if(!data&&saved(shipSlot)?.id)g.id=saved(shipSlot).id
 demo=auto;lastSaved=g.stamp;view='';menu=false;keys={};acc=0;fx=0;look=1;cx=g.x+1;cy=2.66;dist=9.52;focus=1.96
 $('#instruments').hidden=true;cover.hidden=true;dock.hidden=false
 $('#pad').hidden=false;$('#pause').hidden=true;audio('resume')
 if(!demo)g.say(resume&&data?objective(g):'A D   di chuyển     ·     Shift   chạy     ·     Space   nhảy     ·     Z   nhìn gần     ·     Tab   bản đồ',5.6)
}
function take(){if(demo){demo=false;lastSaved=g.stamp}}
function showMenu(){
 if(busy)return
 stamp=''
 ship?.blur()
 if(chapter==='ship'){ship.close();chapter='salt';renderer.toneMappingExposure=.98;resize()}
 view='';menu=true;keys={};cover.hidden=false;dock.hidden=feed.hidden=$('#meter').hidden=$('#pause').hidden=$('#pad').hidden=$('#instruments').hidden=true
 renderer.domElement.setAttribute('aria-label','Kepler-B · Biển muối')
 $('#go').textContent=saved(slot)?'Tiếp tục Kepler-B':'Khám phá Kepler-B'
 $('#ship').textContent=saved(shipSlot)?'01　Tiếp tục Vanguard-07':'01　Vanguard-07'
 g=new Salt(emit);demo=false;cx=-1.55;cy=1.44;focus=1.48;dist=6.72;fx=0;weather(0)
}
async function enter(target,resume=false,auto=false){
 if(busy||!ready)return
 busy=true;keys={};audio('start');audio('memory')
 travel.classList.add('on')
 if(target==='ship'&&!ship){
  $('#tip').textContent='Vanguard-07   /   Đang nạp khoang tàu'
  $('#bar').style.width='2%';$('#boot').style.opacity=1;$('#boot').removeAttribute('aria-hidden')
  await resources(false)
 }else await new Promise(r=>setTimeout(r,490))
 $('#zoom').hidden=target==='ship';menu=false;chapter=target;cover.hidden=feed.hidden=$('#meter').hidden=$('#instruments').hidden=true
 dock.hidden=false;$('#pad').hidden=false
 if(target==='ship'){
  weather(0);renderer.toneMappingExposure=.93
  if(!ship){
   const kit=media.foundry.scene.clone(true)
   kit.traverse(q=>{if(q.isMesh)q.material=Array.isArray(q.material)?q.material.map(a=>a.clone()):q.material.clone()})
   ship=beginShip(renderer,{...media,foundry:{scene:kit}},enter)
  }
  ship.open(resume)
 }else{
  ship?.close();renderer.toneMappingExposure=.98;resize();fresh(auto,resume)
 }
 $('#boot').style.opacity=0;$('#boot').setAttribute('aria-hidden','true')
 last=performance.now();busy=false;requestAnimationFrame(()=>travel.classList.remove('on'))
}
function input(c,down){
 if(!ready||busy)return
 if(!down){keys[c]=false;if(chapter==='ship')ship.key(c,false);return}
 audio('start')
 if(c==='KeyB'){stats.hidden=!stats.hidden;return}
 if(c==='KeyK'||c==='Digit2'){enter('salt',true);return}
 if(c==='Digit1'){enter('ship',true);return}
 if(menu){
  if(c==='KeyV')enter('salt',false,true)
  else if(['Enter','Space','KeyD','KeyA','KeyC','KeyE','ArrowRight','ArrowLeft'].includes(c))enter('salt',true)
  else if(c==='KeyR')enter('salt')
  else if(c==='KeyG')setQuality(true)
  return
 }
 if(chapter==='ship'){ship.key(c,true);return}
 if(c==='KeyZ'&&!view&&!g.panel){closeup=!closeup;$('#zoom').textContent=closeup?'Z −':'Z';return}
 if(c==='KeyM'){audio('mute');return}
 if(c==='KeyF'){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{});return}
 if(c==='KeyG'){setQuality(true);g.say(options[quality]);return}
 if(c==='KeyC'){fresh(false,true);return}
 if(c==='KeyR'){fresh();return}
 if(c==='KeyV'){if(demo){take();view='';keys={}}else fresh(true);return}
 if(c==='Tab'||c==='KeyJ'||c==='KeyP'||c==='Escape'&&view){
  const v=c==='KeyJ'?'journal':'chart';view=(view===v||c==='Escape')?'':v;keys={}
  audio(view?'pause':'resume');return
 }
 if(view)return
 if(g.panel){
  const k={KeyH:'hint',KeyU:'undo',Backspace:'undo',KeyW:0,ArrowUp:0,KeyD:1,ArrowRight:1,KeyS:2,ArrowDown:2,KeyA:3,ArrowLeft:3,KeyE:4,Space:4,Enter:4,Escape:'back'}[c]
  if(k!==undefined){take();g.tune(k);keys={}}
  return
 }
 if(c==='Escape'){if(g.film)g.interact();else input('Tab',true);return}
 if(c==='KeyH'){input('Tab',true);return}
 if(!['ArrowLeft','ArrowRight','KeyA','KeyD','KeyQ','KeyE','Space','KeyW','ArrowUp','ShiftLeft','ShiftRight','Enter'].includes(c))return
 take()
 if(c==='KeyQ')g.scan()
 if(c==='KeyE'||c==='Enter'){g.interact();if(g.panel){keys={};return}}
 if(['Space','KeyW','ArrowUp'].includes(c))g.jump()
 keys[c]=true
}
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(['Space','Backspace','Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()
 if(!e.repeat)input(e.code,true)
})
addEventListener('keyup',e=>input(e.code,false))
for(const b of document.querySelectorAll('[data-k]')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);input(b.dataset.k,true)}
 b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>input(b.dataset.k,false)
}
$('#go').onclick=()=>enter('salt',true);$('#ship').onclick=()=>enter('ship',true)
$('#watch').onclick=()=>enter('salt',false,true);$('#details').onclick=()=>setQuality(true)
$('#zoom').onclick=()=>input('KeyZ',true);$('#help').onclick=()=>input('Tab',true);$('#home').onclick=showMenu
window.onblur=()=>{keys={};ship?.blur()}
document.onvisibilitychange=()=>{window.onblur();last=performance.now();audio(document.hidden||view?'pause':'resume')}
addEventListener('resize',resize)
function simulate(dt){
 const dir=Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))
 acc+=dt
 while(acc>=1/120){
  if(demo)g.step(1/120,...fly(g))
  else g.step(1/120,dir,keys.ShiftLeft||keys.ShiftRight)
  acc-=1/120
 }
 if(!demo&&g.stamp!==lastSaved&&!g.reset){
  store(slot,g.snapshot());lastSaved=g.stamp
 }
 const caption='Kepler-B · '+(demo?'Chạy thử · ':'')+names[zone(g.x)]+' · '+Math.round(g.x)+' m · '+(g.panel?titles[g.panel-1]:g.film?'Nhật ký hoa tiêu':g.reset?'Phục hồi':g.scans.filter(Boolean).length+' trụ')
 if(stamp!==caption){stamp=caption;renderer.domElement.setAttribute('aria-label',caption)}
 feed.hidden=!(g.ttl&&!g.panel&&!g.film)
 if(g.ttl&&feed.textContent!==g.msg)feed.textContent=g.msg
 $('#meter').hidden=g.loss<.025||!!g.panel
 if(g.loss>0)$('#meter i').style.width=g.loss*100+'%'
}
function draw(dt){
 if(view){pad(g,view,options[quality],demo);return}
 if(menu)g.time+=dt
 else simulate(dt)
 pad(g,view,options[quality],demo)
 const d=k=>1-Math.exp(-dt*k),x=g.x,t=g.time
 if(!menu){
  look+=(g.face-look)*d(4)
  const jumps=ease(x,25,32)*(1-ease(x,67,72))+ease(x,130,136)*(1-ease(x,161,166))+ease(x,172,177)*(1-ease(x,202,207))
  const detail=closeup?(1-jumps*.86)*(1-ease(Math.abs(g.vx),3.48,5.9)*.64):0
  const target=x+look*(g.film?.23:1.59+jumps*.67-detail*1.04)
  cx+=(target-cx)*d(g.reset?2:4.63)
  cy+=(2.65-detail*1.42+clamp(g.y,0,2.7)*.44+jumps*.89-cy)*d(3.32)
  focus+=(1.94-detail*.89+clamp(g.y,0,2.8)*.31+jumps*.19-focus)*d(3.34)
  dist+=(9.2-detail*5.42+jumps*3.25+(g.film?2.1:0)+Math.abs(g.vx)*.14-dist)*d(2.3)
 }
 fx*=Math.exp(-dt*8)
 cam.position.set(cx+.43+Math.sin(t*78)*fx,cy+Math.cos(t*85)*fx,dist)
 cam.lookAt(cx,focus,-.23)
 person.live(g,dt,menu?1:closeup?.63:0,floor)
 world(g,cx,cam,dt,level)
 const storm=ease(x,74,82)*(1-ease(x,111,120))*gale(t)
 if(!menu&&++count%8===0)weather(.06+.54*storm)
 renderer.toneMappingExposure=.98
 render(g,g.flash*.43,quality===2?.65:level)
}
function frame(now){
 requestAnimationFrame(frame)
 if(!ready||busy||document.hidden)return
 const budgetFrame=menu?1000/45:chapter==='salt'&&g.panel&&g.panel!==5?1000/40:0
 if(now-last<budgetFrame-.7)return
 const elapsed=(now-last)*.001,dt=Math.min(.2,Math.max(0,elapsed));last=now
 if(chapter==='ship')ship.frame(now);else draw(dt)
 if(view||dt<.002)return
 clock+=elapsed;frames++
 if(clock>=1.05){
  fps=Math.round(frames/clock);frames=0;clock=0
  if(!stats.hidden)stats.textContent=fps+' FPS   /   '+renderer.domElement.width+' × '+renderer.domElement.height+'   /   '+(chapter==='ship'?'Vanguard':options[quality])
  if(chapter==='salt'&&!quality&&!g.panel){
   const old=level
   if(fps<(menu?26:42)){level=Math.max(.61,level-.12);qualityHold=4}
   else if(fps>(menu?37:56)&&qualityHold--<=0)level=Math.min(1,level+.04)
   if(Math.abs(old-level)>.01)resize()
  }
 }
}
async function boot(){
 setQuality(false)
 await resources(true)
 world=buildSalt(scene,media);person=createRig(scene,media.clone);render=lens(renderer,scene,cam)
 showMenu();draw(0)
 $('#bar').style.width='100%';$('#boot').style.opacity=0;$('#boot').setAttribute('aria-hidden','true')
 ready=true;last=performance.now();requestAnimationFrame(frame)
}
boot()
