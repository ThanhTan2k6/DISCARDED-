import {tune,status} from './campaign.mjs'
import {terminal} from './pad.js'
import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {Life,clamp,smooth} from './physics.mjs'
import {audio} from './sound.js'
import {createRig} from './rig.js'
import {construct} from './vanguard.js'
import {lens} from './lens.js'
import {pilot} from './tour.js'

export function beginShip(renderer,media,enter){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.085,540)
 let level=.95
 function resize(){
  const w=innerWidth,h=Math.min(innerHeight,Math.round(w*.681))
  renderer.setPixelRatio(Math.min(devicePixelRatio*level,Math.sqrt(1750000/(w*h))*level))
  renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()
 }
 resize()
 scene.fog=new T.FogExp2(0x385775,.023)
 const gen=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
 scene.environment=gen.fromScene(room,.035).texture
 room.dispose();gen.dispose()

 const world=construct(scene,media),render=lens(renderer,scene,cam)
 let map=false,lastSave='',saved=null,autoSave=true
 const slot='vanguard07.signal.2'
 try{saved=JSON.parse(localStorage.getItem(slot)||'null');if(!saved?.records)saved=null}catch{}
 let book=false
 const pad=terminal((cmd,k)=>{
  if(cmd==='book'){book=!book;return}
  if(cmd==='back'&&book){book=false;return}
  if(cmd==='back')return key(map?'Tab':'Escape',true)
  if(typeof cmd==='string'&&['restore','reset','demo'].includes(cmd))return key({restore:'KeyC',reset:'KeyR',demo:'KeyV'}[cmd],true)
  if(!game.panel)return
  demo=false
  if(cmd==='tile'||cmd==='gear'){game.cursor=k;tune(game,4)}else tune(game,cmd)
 })
 let demo=false,readout=''
 renderer.domElement.setAttribute('role','img')
 let player=createRig(scene,media.clone),bodies=[],impact=0,fade=0,keys={},paused=false
 let xCam=-.2,yCam=2.5,dist=6.9,focus=0,look=1,game
 function fire(s){
  if(s==='collapse'){
   const b=game.bodies.at(-1)
   player.drop(b.x,b.y,1);bodies.push(player);player=null
  }
  if(s==='birth'&&!player)player=createRig(scene,media.clone)
  if(s==='land'||s==='slam')impact=s==='slam'?.23:game.impact*.074
  if(s==='memory'||s==='pulse'||s==='ignite')fade=1
  if(s==='birth'||s==='slam'||s==='ignite'||s==='grip')world.emit(s,game?.x||0,(game?.base||0)+(game?.y||0))
  audio(s,game?.x-xCam||0)
 }
 let ballast
 for(const [x,sign,y=0] of [[9.17,-1],[32,1],[69.5,1],[136,-1,1.45]]){
  const body=createRig(scene,media.clone)
  body.drop(x,y,sign);if(x===69.5)ballast=body
  for(let j=0;j<340;j++)body.solve(1/120)
  body.pose()
 }
 function reset(state=null){
  map=book=paused=false;lastSave='';audio('resume')
  document.querySelector('#console').hidden=true
  for(const o of bodies)o.remove()
  bodies=[];if(player)player.remove()
  player=createRig(scene,media.clone);game=null
  game=new Life(fire)
  if(state){
   Object.assign(game,state,{panel:'',ride:null,hauling:false,play:0,vx:0,vy:0,buffer:0,reach:0,finish:0})
   for(const b of game.bodies){
    const o=createRig(scene,media.clone);o.drop(b.x,b.y,1)
    for(let j=0;j<340;j++)o.solve(1/120)
    o.pose();o.lift(b.lift+(b.base||0));bodies.push(o)
   }
  }
  xCam=game.x-.25;yCam=game.base+2.5;dist=6.9;focus=game.base;look=1;keys={};paused=false
  document.querySelector('#pause').hidden=true
 }
 game=new Life(fire)
 function checkpoint(){
  const g=game
  if(!autoSave||g.dead||g.retry||g.ride||g.panel||!g.ground||g.hauling||g.grab||g.finish||g.trap<3&&!g.records[0]||g.trap===1||g.upper&&g.x>84&&g.x<94)return
  const mark=[...g.records,g.id,g.upper,g.arc,g.aux,g.archive,g.cell,g.heat,g.latched,g.balanced,g.green,g.chip,g.radar,g.scanMark,g.signal,g.x>110&&g.x<157?Math.floor(g.x/6):0].join('-')
  if(mark===lastSave)return
  lastSave=mark
  try{const s=JSON.stringify(g);saved=JSON.parse(s);localStorage.setItem(slot,s)}catch{}
 }
 function key(code,down){
  if(down){
   audio('start')
   if(game.finish&&code==='Escape'){game.finish=0;game.reach=0;demo=false;return}
   if(code==='KeyR'||code==='KeyC'&&saved){demo=false;autoSave=true;reset(code==='KeyC'?saved:null);return}
   if(code==='KeyV'){demo=!demo;autoSave=!demo;if(demo)reset();else{map=book=false;keys={}}return}
   if(code==='KeyJ'||book&&code==='Escape'){
    if(!map){map=true;paused=false;document.querySelector('#pause').hidden=true;audio('pause');keys={}}
    book=!book;return
   }
   if(code==='Tab'||code==='KeyH'||map&&code==='Escape'){
    book=false
    map=!map;keys={};paused=false;document.querySelector('#pause').hidden=true
    audio(map?'pause':'resume');return
   }
   if(map)return
   if(game.panel){
    const cmd={Escape:'back',KeyQ:'back',KeyW:0,ArrowUp:0,KeyD:1,ArrowRight:1,KeyS:2,ArrowDown:2,KeyA:3,ArrowLeft:3,Space:4,KeyE:4}[code]
    if(cmd!==undefined){demo=false;tune(game,cmd);keys={}}
    return
   }
   if(code==='Escape'||code==='KeyP'){paused=!paused;document.querySelector('#pause').hidden=!paused;keys={};audio(paused?'pause':'start');return}

   if(code==='KeyM')audio('mute')
   if(paused)return

   if(!['KeyF','KeyM'].includes(code)){demo=false;autoSave=true}
   if(code==='Space'||code==='KeyW'||code==='ArrowUp')game.jump()
   if(code==='KeyE'){if(game.finish){enter('salt',true);return}game.interact();if(game.panel){keys={};return}}
   if(code==='KeyQ')game.scan()
   if(code==='KeyF')document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})
  }
  keys[code]=down
 }
 document.querySelector('#pause').onclick=()=>key('Escape',true)
 let last=0,accum=0,nFrames=0,seconds=0
 function frame(now){
  const raw=Math.max(0,(now-last)/1000);last=now

  if(document.hidden||paused)return
  if(map){pad(game,map,saved,demo,book);return}
  const dt=Math.min(.235,raw)
  if(raw>.002&&game.time>.56){seconds+=Math.min(.44,raw);nFrames++}
  if(nFrames>=42||nFrames>=5&&seconds>.84){
   const fps=nFrames/seconds,old=level
   if(fps<35)level=Math.max(.68,level-(fps<17?.16:.07))
   else if(fps>53)level=Math.min(1,level+.03)
   if(Math.abs(old-level)>.001)resize()
   seconds=nFrames=0
  }
  const dir=Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))
  accum+=dt
  while(accum>=1/120){
   if(demo)game.step(1/120,...pilot(game))
   else game.step(1/120,dir,keys.ShiftLeft||keys.ShiftRight,keys.KeyE)
   for(const b of bodies)b.solve(1/120)
   accum-=1/120
  }
  checkpoint()
  if(player){player.lift(0);player.live(game,dt);player.lift(game.base)}
  ballast.offset(game.weight-69.5,0)
  pad(game,map,saved,demo)
  bodies.forEach((o,i)=>{o.pose();o.lift(game.bodies[i].lift+(game.bodies[i].base||0))})
  const g=game,x=g.x,t=g.time,pan=(v,k)=>1-Math.exp(-dt*k)
  look+=(g.face-look)*pan(0,3.1)
  const sighting=Math.exp(-(((x-7.9)/2.04)**2)),hall=clamp((x-36)/6,0,1)
  const trap=Math.exp(-(((x-16)/3.8)**2)),zoom=1-Math.exp(-1.04*t)
  const follow=g.dead?g.x-Math.max(0,g.dead-.79)*3.5:g.x+look*(1.33+sighting*.6)
  xCam+=(Math.min(190,g.ride?61:follow)-xCam)*pan(0,g.dead?2.4:3.8-sighting*1.23)
  yCam+=(g.base+2.01+clamp(g.y,0,2.36)*.56+hall*.54-yCam)*pan(0,3.5)
  const eva=smooth(clamp((x-107)/7,0,1))*smooth(clamp((162-x)/7,0,1))
  dist+=(6.6+zoom*2.18+trap*1.27+hall*2.35+eva*2.95-sighting*1.28+(g.finish?2.76:g.log?1.5:0)-dist)*pan(0,2.2)
  focus+=(g.base+1.58+clamp(g.y,0,2.36)*.62+hall*1.04+(g.finish?1.1:g.log?.82:0)-focus)*pan(0,4)
  impact*=Math.exp(-dt*9);fade*=Math.exp(-dt*2.5)
  cam.position.set(xCam+.48+impact*Math.cos(84*t),yCam+.58+impact*Math.sin(72*t),dist)
  cam.lookAt(xCam,focus+impact*Math.cos(103*t)*.43,-.19)
  world.tick(g,dt,xCam)
  const desc='Vanguard-07 · '+(demo?'Chạy thử · ':'')+'Clone '+g.id+' · '+Math.floor(g.x)+' m · '+(g.dead?'Đang tái tạo':g.x>49?status(g)+(g.panel?' / '+g.panel:''):g.log?'Ký ức quỹ đạo':g.power?'Đã cấp điện':g.cell?'Đang mang pin':g.grab?'Đang bám gờ':g.trap===3?'Đã khóa máy ép':g.trap?'Máy ép hoạt động':'Khoang phế thải')
  if(desc!==readout){renderer.domElement.setAttribute('aria-label',desc);readout=desc}
  render(game,Math.max(fade,g.retry),level)
 }
 return {key,frame,resize,blur(){keys={}},open(resume){resize();keys={};last=performance.now();paused=map=book=false;document.querySelector('#pause').hidden=true;demo=false;autoSave=true;if(resume&&saved)reset(saved);else reset();audio('resume')},close(){document.querySelector('#console').hidden=true;keys={};document.querySelector('#pause').hidden=true}}
}
