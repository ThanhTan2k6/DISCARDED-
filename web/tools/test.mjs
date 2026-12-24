import {Life} from '../src/physics.mjs'
import {pilot} from '../src/tour.js'
import assert from 'node:assert/strict'
let events=[]
let g=new Life(n=>events.push(n)),h=1/120
const go=(s,dir=0,hurry=false,use=false)=>{for(let i=0;i<s/h;i++)g.step(h,dir,hurry,use)}
const to=x=>{for(let i=0;i<1200&&g.x<x;i++)g.step(h,1);if(g.x<x)throw Error('Blocked going to '+x+' '+JSON.stringify(g))}
go(1);assert(g.ground);to(4.6);g.jump();to(9);to(15.5);go(3)
assert(g.ground&&g.id===410&&g.bodies.length===1&&g.bodies[0].frozen&&g.trap===3)
assert.equal(g.bodies[0].lift,.59)
assert(g.support(g.bodies[0].x)>g.terrain(g.bodies[0].x))
assert.equal(g.reserve,2)
to(18.4);g.jump();to(24.15);go(.22,1);assert(g.cart>24.9)
g.jump();to(25.6);go(.46,1);g.jump();go(1.25,1);to(31.8);go(.4);g.interact();assert.equal(g.cell,1);to(35.1);g.interact();assert.equal(g.cell,2);go(1.8);to(43.9);g.interact();assert(g.log);console.log('PASS',g.x,events.filter(n=>n!=='step'))
for(let t=0;t<2120;t++){if(t%78===0)g.jump();g.step(h,-1)}
assert(g.x<0&&g.trap===3&&g.bodies.length===1&&g.power)
g=new Life()
for(let i=0;i<4000&&!g.log;i++)g.step(h,...pilot(g))
assert(g.log&&g.door===1&&g.id===410)
console.log('PASS return route and autopilot',g.time.toFixed(2),'s')
g=new Life()
for(let i=0;i<3500&&g.cart<23.1;i++)g.step(h,...pilot(g))
const pushed=g.cart;go(.72,-1,false,true)
assert(pushed>=23.1&&g.cart<pushed-.5)
g=new Life();g.scan();go(2);assert(!g.pulse)
to(4.6);go(.5,1);assert(g.x<5.1);g.jump();to(8)
assert(g.x>6.55)
g=new Life();g.x=35;g.y=0;g.interact();go(2,1,true)
assert(!g.power&&g.x<36.7&&!g.door)
console.log('PASS cart pull, pulse, blocked step, jump recovery and locked gate')
let seed=409
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
for(let i=0;i<160;i++){
 g=new Life()
 for(let t=0;t<i*18;t++)g.step(h,...pilot(g))
 let dir=1,sprint=false,drag=false
 for(let j=0;j<12500;j++){
  if(j%74===0){dir=rand()<.5?1:-1;sprint=rand()<.4;drag=rand()<.2;if(rand()<.7)g.jump()}
  g.step(h,dir,sprint,drag)
  assert(g.y>=-1.1&&g.y<=4&&g.x>=-2.58&&g.x<=(g.archive?85.25:47.26)&&g.bodies.length<=1)
 }
}
console.log('PASS 2,000,000 seeded physics steps within bounds')
