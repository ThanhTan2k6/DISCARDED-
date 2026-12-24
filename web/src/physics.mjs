import {fresh,floorAt,interact,tick,traverse,bounds,haul,at,salvage} from './campaign.mjs'
export const clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),smooth=n=>n*n*(3-2*n)
export const gateX=36.7
export class Life{
 constructor(event=()=>{}){
  this.event=event;this.id=409;this.bodies=[];this.reserve=3;this.pod=0;this.cart=22.2
  this.trap=0;this.press=0;this.door=0;this.power=false;this.cell=0;this.log=0;this.pulse=0;this.time=0
  Object.assign(this,fresh());this.spawn()
 }
 spawn(){
  Object.assign(this,{x:this.pod,y:2.12,vx:0,vy:-.2,face:1,ground:false,grab:null,dead:0,coyote:0,buffer:0,release:0,impact:0,reach:0,drag:false,dist:0,leg:0})
  this.event('birth')
 }
 die(){
  if(this.dead||this.trap===3)return
  this.dead=.001;this.vx=0
  this.bodies.push({x:clamp(this.x,16.28,18.56),y:-1.01,age:0,id:this.id,lift:0,frozen:false,mass:78,support:false})
  this.event('collapse')
 }
 jump(){if(!this.dead)this.buffer=.155}
 scan(){if(!this.dead&&!this.pulse&&!this.ride){this.pulse=.001;this.origin=this.x;this.event('pulse');salvage(this);if(this.radar&&at(this,168,4.5)&&!this.upper){this.scanMark=true;this.event('memory')}}}
 interact(){
  if(this.dead||this.grab||this.reach>.18||this.panel)return
  if(this.x>50){interact(this);return}
  if(Math.abs(this.x-32)<1.48&&!this.cell&&this.y<.5){this.cell=1;this.event('take')}
  else if(this.cell===1&&Math.abs(this.x-35.35)<1.26){this.cell=2;this.power=true;this.event('ignite')}
  else if(Math.abs(this.x-44)<1.75&&this.power){this.log=this.log?0:.001;this.archive=true;this.event('memory')}
  else return
  this.reach=.57
 }
 terrain(x){
  if(x>=110)return floorAt(x)
  if(x>15&&x<20)return -1.03+(this.bodies[0]?.lift||0)
  if(x>=26&&x<=30)return 2.36
  if(x>5.1&&x<6.55)return .62
  return 0
 }
 support(x){
  let y=this.terrain(x)
  if(Math.abs(x-this.cart)<.93)y=Math.max(y,1.037)
  for(const b of this.bodies)if((b.base||0)===this.base&&b.support&&Math.abs(x-b.x)<1.05)y=Math.max(y,b.y+b.lift+.34*smooth(clamp((1.05-Math.abs(x-b.x))/.61,0,1)))
  return y
 }
 step(h,dir=0,sprint=false,use=false){
  this.time+=h
  if(tick(this,h))return
  if(this.x>53)this.log=0
  if(this.pulse){this.pulse+=h;if(this.pulse>1.66)this.pulse=0}
  if(this.log)this.log+=h
  if(this.power){if(this.door<1)this.door=Math.min(1,this.door+h*.63)}
  if(this.trap===1){
   this.press=Math.min(1,this.press+h*2.04)
   if(this.press>.65&&!this.dead)this.die()
   if(this.press===1){this.trap=2;this.event('slam')}
  }
  for(const b of this.bodies){
   b.age+=h
   b.lift=this.trap===3&&!b.base?.59*smooth(clamp((b.age-.85)*1.5,0,1)):0
   if(!b.frozen&&b.age>2.64){b.frozen=true;b.support=true}
   if(b.age>.72&&b.mass>=70&&this.trap===2){this.trap=3;this.event('latch')}
  }
  if(this.trap===3)this.press=Math.max(0,this.press-h*.95)
  if(this.dead){
   this.dead+=h
   if(this.dead>1.68&&this.reserve>0){this.reserve--;this.id++;this.spawn()}
   return
  }
  this.impact=Math.max(0,this.impact-h*2.98);this.reach=Math.max(0,this.reach-h)
  this.release=Math.max(0,this.release-h)
  this.buffer=Math.max(0,this.buffer-h)
  if(this.ground)this.coyote=.106;else this.coyote=Math.max(0,this.coyote-h)
  if(this.grab){
   let g=this.grab
   if(!g.t&&dir===-g.side){this.grab=null;this.release=.4;this.vx=dir*1.7;return}
   g.wait+=h
   if(g.t||this.buffer||dir===g.side&&g.wait>.17){
    g.t=Math.min(1,g.t+h*1.92)
    this.x=g.x+g.side*.84*smooth(clamp((g.t-.27)/.73,0,1))
    this.y=g.y+(g.top-g.y)*smooth(Math.min(1,g.t*1.4))+.1*Math.sin(Math.PI*g.t)
    if(g.t===1){this.ground=true;this.grab=null;this.buffer=0;this.impact=.14;this.event('land')}
   }
   return
  }
  const side=Math.sign(this.cart-this.x)
  haul(this,use)
  this.drag=use&&this.ground&&this.y<.1&&Math.abs(this.cart-this.x)<1.39
  if(this.buffer&&this.coyote>0&&!this.drag&&!this.hauling&&this.trap!==1){
   this.vy=5.98;this.ground=false;this.buffer=this.coyote=0;this.event('jump')
  }
  if(dir)this.face=this.drag?side:dir
  const target=dir*(this.drag||this.hauling?1.53:sprint?4.65:3.14)
  const acc=(this.ground?dir?23:32:10)*h
  this.vx+=clamp(target-this.vx,-acc,acc)
  let old=this.x,nx=clamp(this.x+h*this.vx,...bounds(this))
  if(old===nx)this.vx=0
  if(this.trap===1){nx=clamp(this.x+4.86*h,15.33,19.67);this.vx=4.86}
  if(this.drag){
   const prev=this.cart
   this.cart=clamp(this.cart+nx-this.x,20.98,25.21)
   nx=this.x+this.cart-prev
  }
  if(this.y<1.017&&Math.abs(nx-this.cart)<.93){
   if(this.ground&&this.y>=0&&dir===side&&!this.drag){
    const c=this.cart
    this.cart=clamp(this.cart+dir*h*1.57,20.98,25.21);this.vx=(this.cart-c)/h
   }
   nx=this.cart-side*.931
  }
  const dx=Math.sign(nx-old)
  const top=this.terrain(nx+dx*.235)
  if(dx&&top>this.y+.08&&top>this.terrain(old)+.1){
   const ladder=old>=30&&dx===-1
   if(!this.ground&&!this.release&&top-this.y<1.57&&top-this.y>.06&&(top<2||this.y>1.38||ladder)&&dir===dx&&this.vy<3.6&&!(old>15&&old<20)){
    this.grab={x:old,y:this.y,side:dx,top,t:0,wait:0};this.vx=this.vy=0;this.event('grip');return
   }
   nx=old;this.vx=0
  }
  this.x=nx
  if(this.x>10.48&&!this.pod){this.pod=11.55;this.event('wake')}
  if(!this.trap&&this.x>15.32){this.trap=1;this.event('alarm')}
  this.vy-=(nx>110&&nx<157?6:14.8)*h;let ny=this.y+h*this.vy
  let floor=this.support(nx)
  if(this.ground&&this.vy<=0&&Math.abs(floor-this.y)<.08)ny=floor
  if(ny<=floor&&this.y>=floor-.08&&this.vy<=0){
   if(!this.ground&&this.vy< -2){this.impact=clamp(-this.vy/10,0,1);this.event('land')}
   ny=floor;this.ground=true;this.vy=0
  }else this.ground=false
  this.y=ny
  traverse(this,h,dir,use)
  if(this.ground){
   const travel=Math.abs(nx-old)
   this.dist+=travel;this.leg+=travel
   if(this.leg>.865){this.leg-=.865;this.event('step')}
  }
 }
}
