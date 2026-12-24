import assert from 'node:assert/strict'
import {Life} from '../src/physics.mjs'
import {tune,melody,bounds,hot} from '../src/campaign.mjs'
import {pilot} from '../src/tour.js'
const h=1/120
let g=new Life(),states={},seen=new Set()
const move=(d=0,t=1,run=false,hold=false)=>{for(let i=0;i<t/h;i++)g.step(h,d,run,hold)}
const load=k=>g=Object.assign(new Life(),JSON.parse(states[k]))
for(let i=0;i<120*160&&!g.finish;i++){
 g.step(h,...pilot(g))
 if(g.panel)seen.add(g.panel)
 if(g.x>57&&g.x<59&&!g.upper&&!g.heat)states.hub=JSON.stringify(g)
 if(g.x>83&&g.x<84&&g.upper&&!g.heat)states.vent=JSON.stringify(g)
 if(g.x>113&&g.x<114)states.gap=JSON.stringify(g)
 if(g.x>154&&g.x<155)states.back=JSON.stringify(g)
 if(g.panel&&!states[g.panel])states[g.panel]=JSON.stringify(g)
}
assert(g.finish&&g.heat&&g.green&&g.radar&&g.signal&&g.balanced&&g.chip)
assert(g.bodies.length===2&&g.reserve===1&&g.id===411)
assert.equal(seen.size,4)
console.log('PASS complete run',g.time,g.x,[...seen])
load('hub');move(1,3.1);assert(g.x>67)
move(1,6.3,false,true);assert(g.latched);move(1,4)
assert(!g.balanced&&g.x<=85.25)
move(-1,.74);move(0,2.2);assert(g.pressure>1&&!g.balanced);move(0,2)
assert(g.balanced)
move(1,4.45);move(0,.4);g.interact();assert.equal(g.panel,'flora')
move(0,6);tune(g,1);assert(!g.green&&g.play);move(0,6)
for(let n of melody)tune(g,n)
assert(g.green&&!g.heat);move(1,4);assert(g.x<=105.25)
move(-1,14.1);move(0,.6);g.interact();move(0,3);assert(g.upper&&g.green)
console.log('PASS greenhouse first, wrong sequence, interlock and return to lift')
load('gap');move(1,1.4);move(0,2);assert(g.fails===1&&g.ground&&g.x<117)
load('vent');g.time=3.6;move(1,.7,true);move(0,2);assert(g.fails&&g.ground)
load('radio');g.scanMark=false;g.freq=4325;g.amp=6;tune(g,4);assert(!g.signal)
tune(g,'back');assert(!g.panel)
console.log('PASS fall recovery, steam recovery, missing signal')
load('back');g.chip=false;g.x=155.9;g.y=0;g.vx=g.vy=0;g.ground=true
for(let i=0;i<120*10&&g.x>114;i++){
 if(g.ground&&[154,144,133,122].some(x=>g.x<x+1.15&&g.x>x))g.jump()
 g.step(h,-1,true)
}
assert(g.x<117&&g.fails===0,JSON.stringify([g.x,g.fails]));console.log('PASS reverse EVA')
g=new Life()
const hits=[false,false,false]
for(let i=0;i<120*150&&!g.finish;i++){
 if(!hits[0]&&g.x>=8){g.scan();hits[0]=true}
 if(!hits[1]&&g.upper&&g.x>=93){g.scan();hits[1]=true}
 if(!hits[2]&&g.x>145&&g.ground){g.scan();hits[2]=true}
 g.step(h,...pilot(g))
}
assert(g.finish&&g.records.every(Boolean)&&g.radar&&g.signal)
move(0,5);g.interact();assert(!g.finish);move(-1,2);assert(g.x<183)
console.log('PASS 3 logs with alternate discovery, unlock and cockpit exit')
