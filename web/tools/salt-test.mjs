import assert from 'node:assert/strict'
import {Salt,sites,slabs,hidden,beacons,floor,flow,tunings,mix,windowAt,pathOf,safe,vents,lasers} from '../src/salt.mjs'
import {fly} from '../src/flight.mjs'
const h=1/120
function at(x){let g=new Salt();g.x=x;g.y=floor(x);return g}
function run(g,n,dir=0){for(let i=0;i<n;i++)g.step(h,dir,true)}
const pilot=new Salt(),seen=new Set(),entered=new Set(),checkpoints=new Set()
let seq=0
for(let i=0;i<120*120&&!pilot.complete;i++){
 pilot.step(h,...fly(pilot))
 if(pilot.panel)entered.add(pilot.panel)
 checkpoints.add(pilot.safe)
 for(const [j,[a,b]] of slabs.entries())if(pilot.ground&&pilot.x>=a&&pilot.x<=b)seen.add(j)
 if(pilot.stamp!==seq){
  seq=pilot.stamp
  const s=pilot.snapshot(),copy=new Salt(()=>{},JSON.parse(s))
  assert.equal(copy.snapshot(),s);assert.equal(copy.x,pilot.safe)
  assert(Number.isFinite(copy.y)&&copy.y>-2)
  assert.deepEqual(copy.gates,copy.done.map(Number))
 }
}
assert(pilot.complete&&pilot.coil&&pilot.film)
assert.equal(pilot.deaths,0);assert(pilot.done.every(Boolean));assert(pilot.scans.every(Boolean))
assert.equal(entered.size,sites.length);assert.equal(seen.size,slabs.length);assert.equal(checkpoints.size,safe.length)
assert.deepEqual(mix(pilot.tape),tunings);assert.deepEqual(pilot.jugs,[4,4,0]);assert.equal(pilot.mask,65535)
assert.equal(pilot.n,3);assert(pathOf(pilot.turn).pass)
run(pilot,360);pilot.interact();assert.equal(pilot.film,0)
run(pilot,90,-1);assert(pilot.x<233)
for(const [j,x] of hidden.entries()){const g=at(x);g.scan();assert(g.discs[j]);assert.equal(g.discs.filter(Boolean).length,1)}
for(const [j,x] of beacons.entries()){const g=at(x);g.scan();assert(g.scans[j])}
for(let j=0;j<3;j++){
 const g=at(sites[j]);g.interact();assert(!g.panel)
}
for(let j=0;j<4;j++){
 const g=at(sites[j]);g.scans.fill(true);g.interact();assert.equal(g.panel,j+1)
 let field=['mask','jugs','tape','turn'][j],before=JSON.stringify(g[field])
 if(j===1){g.tune(4);g.cursor=1}
 g.tune(j===2?0:4);assert.notEqual(JSON.stringify(g[field]),before)
 g.tune('undo');assert.equal(JSON.stringify(g[field]),before)
 if(j===2){g.tune(4);assert(g.warn>0&&!g.done[j])}
 g.tune('hint');assert(g.hint)
 g.tune('back');assert.equal(g.panel,0)
}
const clock=at(208);clock.interact();assert.equal(clock.panel,5)
while(!windowAt(clock.clock,0))clock.step(h)
clock.tune(4);assert.equal(clock.n,1);clock.tune(4);assert.equal(clock.n,0);assert(clock.warn>0)
for(let i=0;i<3;i++)for(let j=0;j<3;j++)assert.equal(flow([5,2,1],i,j).reduce((a,b)=>a+b),8)
const gale=at(86);gale.time=3.4;gale.done.fill(true);gale.gates.fill(1);gale.safe=80
run(gale,154);assert(gale.reset>0);run(gale,111);assert.equal(gale.x,80);assert.equal(gale.loss,0)
for(let x of [vents[0],lasers[0],32]){
 let g=at(x);g.done.fill(true);g.gates.fill(1);g.safe=24;g.time=x===lasers[0]?1.3:0
 if(x===32){g.y=0;g.ground=false}
 run(g,100);assert.equal(g.deaths,1);run(g,145);assert.equal(g.x,24)
}
const blocked=at(22);run(blocked,180,1);assert(blocked.x<28)
assert.equal(at(234).complete,false)
console.log('Kepler-B passed', {meters:234,terminals:entered.size,platforms:seen.size,checkpoints:checkpoints.size,failures:pilot.deaths})
