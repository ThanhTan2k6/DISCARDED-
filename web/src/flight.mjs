import {slabs,sites,loose,mirrors,windowAt,vents,lasers,spout,beam,beacons,shelters,gale} from './salt.mjs'
export function fly(g){
 const still=[0,false],ahead=[1,true],x=g.x,t=g.time
 if(t<1.4||g.reset||g.film)return still
 if(g.panel){
  const p=g.panel
  if(p===5){if(windowAt(g.clock,g.n))g.tune(4);return still}
  if(g.tickAt>t)return still
  g.tickAt=t+(p===3?.24:.45)
  if(p===1){g.cursor=loose[g.history.length];g.tune(4)}
  if(p===2){
   const pair=[[0,1],[1,2],[2,0],[1,2],[0,1],[1,2],[2,0]][g.history.length]
   g.cursor=pair[g.src===-1?0:1];g.tune(4)
  }
  if(p===3){
   const wanted=[5,4,11]
   let i=wanted.findIndex((q,k)=>q!==g.tape[k])
   if(i===-1)g.tune(4);else{g.cursor=i;g.tune(i===2?2:0)}
  }
  if(p===4){
   const i=[0,0,1,0,1,0,1,1].findIndex((q,k)=>q!==g.turn[k])
   if(i!==-1){const [u,v]=mirrors[i];g.cursor=u+7*v;g.tune(4)}
  }
  return still
 }
 for(const [i,b] of beacons.entries())if(!g.scans[i]&&x>b-1&&x<b+1)g.scan()
 for(const [i,s] of [...sites,221,234].entries()){
  if(x>s-.64&&x<s+1&&!(i===5?g.coil:i===6?g.complete:g.done[i])){
   if(Math.abs(g.vx)<.1)g.interact();return still
  }
 }
 for(const [i,v] of vents.entries())if(g.ground&&x>=v-1.72&&x<v-1.12&&(spout(t,i)<1.65||spout(t,i)>2.78))return still
 for(const [i,v] of lasers.entries())if(x>=v-1.62&&x<v-.84&&beam(t+.31,i)<2.2)return still
 for(const s of shelters.slice(0,3))if(x>s-.6&&x<s+.44&&(g.loss>.025||gale(t+.85)>.22||gale(t)>.45))return still
 if(g.ground&&slabs.some(([a,b])=>b<238&&x>b-1.02&&x<=b))g.jump()
 return ahead
}
