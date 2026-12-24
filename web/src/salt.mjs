export const clamp=(v,a,b)=>Math.min(b,Math.max(v,a))
export const smooth=v=>v*v*(3-2*v)
export const ease=(x,a,b)=>smooth(clamp((x-a)/(b-a),0,1))
export const beacons=[13,53,102],sites=[24,70,126,164,208],doors=sites.map(x=>x+4)
export const names=['Bờ muối','Khe nứt','Mắt bão','Xác tàu Atlas','Lõi động cơ']
export const titles=['Lưới tiếp điện','Hai bình ổn áp','Cuộn băng số 17','Đường truyền quang','Tháo khóa từ']
export const notes=['Khóa nguồn','Chia áp suất','Phục hồi tín hiệu','Chuyển hướng tia','Tách cuộn cảm']
export const zones=[0,35,78,116,172]
export const zone=x=>zones.reduce((z,v,i)=>x>=v?i:z,0)
export const shelters=[80,91,102,113]
export const slabs=[[-18,31,0],[34.4,40,.54],[43.8,48,1.13],[51.8,56,.54],[59.8,64,1.21],[67,136,0],[140,145,.66],[149,155,1.21],[158.7,179,0],[182.9,188,.56],[192,197,.92],[200.9,248,0]]
export const vents=[132.3,214.2,175.2,205.6],lasers=[187,196.2]
export const safe=[0,14,24,36,46,54,62,70,80,91,102,113,126,142,152,164,173.2,185.2,193.5,203,208,217,221,234]
export const tunings=[5,9,3],caps=[8,5,3]
export const loose=[0,3,5,6,8,13,15]
export const mirrors=[[1,2],[1,0],[5,0],[5,3],[3,3],[3,1],[6,1],[6,4],[0,4],[2,4],[4,2],[2,1],[0,0]]
export const targets=[[1,1],[4,0],[4,3],[6,3]]
export const hidden=[6,62,108,151,193.5]
export const keys=['A','B','C','D','E']
export function pathOf(turn){
 let x=-1,y=2,d=1,path=[[x,y]],hits=new Set()
 for(let i=0;i<64;i++){
  x+=[0,1,0,-1][d];y+=[-1,0,1,0][d];path.push([x,y])
  if(x<0||x>6||y<0||y>4)break
  const j=mirrors.findIndex(([u,v])=>x===u&&y===v)
  if(j>=0)d=turn[j]?3-d:d^1
  const s=targets.findIndex(([u,v])=>x===u&&y===v)
  if(s>=0)hits.add(s)
 }
 return {path,hits,pass:x===7&&y===4&&hits.size===4}
}
export function flip(mask,i){
 for(const j of [i,i-4,i+4,i%4!==0?i-1:-1,i%4!==3?i+1:-1])if(j>=0&&j<16)mask^=1<<j
 return mask
}
const initial=loose.reduce(flip,65535)
export const flow=(v,i,j)=>{
 let a=v.slice(),n=Math.min(v[i],caps[j]-v[j]);a[i]-=n;a[j]+=n;return a
}
export function ridge(x){
 return x<171?.09*Math.sin(x*.66)+.16*Math.sin(x*.19)+.021*Math.sin(x*1.7):0
}
export function floor(x){
 for(const [a,b,y] of slabs)if(x>=a&&x<=b)return y+ridge(x)
 return -18
}
export const spout=(t,i)=>((t+i*1.17)%3.62)
export const beam=(t,i)=>1.26+1.08*Math.cos(t*2.36+i*2.19)
export const gale=t=>ease(t%8,2.2,3.35)*(1-ease(t%8,6.5,7.93))
export const dry=x=>shelters.some(n=>Math.abs(n-x)<1.82)
export const phase=(t,n)=>((t*[.31,.43,.55][n]+[.37,.69,.2][n])%1)
export const windowAt=(t,n)=>Math.abs(phase(t,n)-.5)<[.092,.078,.07][n]
export function mix(a){return [a[0],(a[1]+a[0])%12,(a[2]+a[1])%12]}
const eq=(a,b)=>a.every((v,i)=>v===b[i])
export function objective(g){
 if(g.complete)return 'Đã lắp cuộn cảm. Nhật ký hoa tiêu đã mở trong hộp đen.'
 if(g.coil)return 'Đến đài truyền ở mốc 234 m, nhấn E để gửi cuộn cảm về Vanguard-07.'
 if(g.done[4])return 'Đến vòng sáng ở 221 m, nhấn E để lấy cuộn cảm.'
 const n=g.done.indexOf(false)
 if(n===2&&g.scans.includes(false))return 'Quét trụ bằng Q ở '+beacons[g.scans.indexOf(false)]+' m. Tìm chỗ trú có viền xanh khi bão nổi.'
 if(n===0&&!g.scans[0])return 'Đi về bên phải. Dùng Q cạnh trụ cộng hưởng đầu tiên ở mốc 13 m.'
 if(n===1&&!g.scans[1])return 'Giữ Shift lấy đà, nhảy sát mép bằng Space. Quét trụ 53 m bằng Q.'
 return ['Khởi động lại trạm 24 m. Dùng E để truy cập bảng điện.','Chia đều chất làm mát tại trạm 70 m để mở cửa chống bão.','Tới máy phát lại ở 126 m. Đối chiếu ba phổ âm của các trụ.','Dẫn tia qua bốn cảm biến và mở cửa xác tàu ở 164 m.','Vượt lưới laser. Nhấn E tại trạm 208 m để tách khóa từ.'][n]
}
export class Salt{
 constructor(event=()=>{},data=null){
  Object.assign(this,{event,id:411,x:0,y:floor(0),vx:0,vy:0,ground:true,dist:0,leg:0,impact:0,face:1,base:0,time:0,age:0,reach:0,buffer:0,coyote:0,pulse:0,origin:0,reset:0,loss:0,safe:0,flash:0,
   done:Array(5).fill(false),gates:Array(5).fill(0),scans:[false,false,false],discs:Array(5).fill(false),panel:0,cursor:0,mask:initial,jugs:[8,0,0],src:-1,tape:[0,0,0],turn:[1,1,0,1,0,1,0,0,1,1,0,1,0],n:0,clock:0,history:[],warn:0,
   coil:false,complete:false,film:0,deaths:0,steps:0,msg:'',ttl:0,stamp:0,delay:0,hint:false})
  if(data){
   for(const k of ['safe','done','scans','discs','coil','complete','deaths','age','id'])if(data[k]!=null)this[k]=data[k]
   this.x=this.safe;this.y=floor(this.x);this.gates=this.done.map(Number)
  }
 }
 snapshot(){let o={};for(const k of ['safe','done','scans','discs','coil','complete','deaths','age','id'])o[k]=this[k];return JSON.stringify(o)}
 say(s,ttl=2.7){this.msg=s;this.ttl=ttl}
 ping(s){this.event(s);this.flash=.55}
 scan(){
  if(this.pulse||this.reset||this.panel||this.film)return
  this.origin=this.x;this.pulse=.0001;this.event('pulse')
  let got=false
  for(const [a,b] of beacons.entries())if(Math.abs(this.x-b)<3.7){
   this.scans[a]=true;this.say('TRỤ 0'+(a+1)+'   /   '+[250,450,150][a]+' Hz   ·   Đã ghi phổ');got=true
  }
  for(const [i,x] of hidden.entries())if(Math.abs(this.x-x)<2.24&&!this.discs[i]){
   this.discs[i]=true;this.say('DỮ LIỆU '+keys[i]+'   /   '+this.discs.filter(Boolean).length+' trên 5     ·     J  Nhật ký');got=true
  }
  if(got){this.ping('memory');this.stamp++}
  else if(!this.scans.every(Boolean)){
   const dx=beacons[this.scans.indexOf(false)]-this.x
   this.say('Trụ chưa quét   ·   '+Math.round(Math.abs(dx))+' m về bên '+(dx<0?'trái':'phải'),1.8)
  }else this.say(objective(this),2.8)
 }
 jump(){if(!this.panel&&!this.reset&&!this.film)this.buffer=.155}
 interact(){
  if(!this.ground||this.panel||this.reset||this.delay>0)return
  const x=this.x
  if(this.film){this.film=0;this.delay=.31;return}
  if(Math.abs(x-221)<2.5&&this.done[4]&&!this.coil){
   this.coil=true;this.stamp++;this.reach=.54;this.ping('memory');this.say('Đã lấy cuộn cảm   ·   Trạm truyền ở 234 m');return
  }
  if(Math.abs(x-234)<2.7){
   if(this.coil){this.complete=true;this.film=.001;this.stamp++;this.ping('memory');this.vx=0}
   else this.say('Thiếu cuộn cảm ở 221 m')
   return
  }
  const i=sites.findIndex(u=>Math.abs(u-x)<2.54)
  if(i===-1){this.say(objective(this));return}
  if(this.done[i]){this.say('Trạm đã hoạt động');return}
  if(i<3&&!this.scans.slice(0,i+1).every(Boolean)){this.say(objective(this),4);this.event('alarm');return}
  this.panel=i+1;this.cursor=i===3?15:0;this.hint=false;this.src=-1;this.clock=0;this.ttl=0;this.warn=0
  this.event('wake');this.vx=this.buffer=0
 }
 solve(){
  const j=this.panel-1
  this.done[j]=true;this.panel=0;this.history=[];this.stamp++;this.delay=.26;this.ping('memory')
  this.say(['Cầu dẫn đã mở','Áp suất cân bằng   ·   Tìm mái trú khi gió dâng','Đã ghép cuộn băng   ·   Tín hiệu đến từ Atlas','Bốn cảm biến đã nhận tia','Đã tách khóa từ   ·   Cuộn cảm ở 221 m'][j])
 }
 tune(k){
  if(!this.panel)return
  if(k==='back'){this.panel=0;this.delay=.25;return}
  if(k==='hint'){this.hint=!this.hint;return}
  if(k==='undo'){
   const last=this.history.pop()
   if(last)Object.assign(this,last)
   this.src=-1;return
  }
  const p=this.panel,i=this.cursor
  const grid=(w,h)=>{this.cursor=(Math.floor(i/w)+(k===0?h-1:k===2?1:0))%h*w+(i%w+(k===1?1:k===3?w-1:0))%w}
  let ok=false
  if(p===1){
   if(k===4){this.history.push({mask:this.mask});this.mask=flip(this.mask,i);ok=this.mask===65535}else grid(4,4)
  }
  if(p===2){
   if(k===4){
    if(this.src<0){if(this.jugs[i])this.src=i;else this.warn=.56}
    else{const a=flow(this.jugs,this.src,i);if(!eq(a,this.jugs)){this.history.push({jugs:this.jugs});this.jugs=a}this.src=-1;ok=eq(a,[4,4,0])}
   }else grid(3,1)
  }
  if(p===3){
   if(k===3||k===1)grid(3,1)
   else if(k===4){ok=eq(mix(this.tape),tunings);if(!ok){this.warn=1;this.event('alarm')}}
   else{this.history.push({tape:this.tape.slice()});this.tape[i]=(this.tape[i]+(k===0?1:11))%12;this.event('hz'+(mix(this.tape)[i]*50))}
  }
  if(p===4){
   if(k===4){
    const z=mirrors.findIndex(([x,y])=>y*7+x===i)
    if(z>=0){this.history.push({turn:this.turn.slice()});this.turn[z]^=1;ok=pathOf(this.turn).pass}
    else this.warn=.36
   }else grid(7,5)
  }
  if(p===5&&k===4){
   if(windowAt(this.clock,this.n)){this.n++;this.clock=0;ok=this.n===3;this.ping('latch')}
   else{this.n=Math.max(0,this.n-1);this.clock=0;this.warn=.66;this.event('alarm')}
  }
  if(this.history.length>96)this.history.shift()
  if(ok)this.solve();else if(k===4||p!==3)this.event('tone'+(i%4))
 }
 fail(why){
  if(this.reset)return
  this.reset=.82;this.deaths++;this.say(why,2.1);this.event('slam')
 }
 step(h,d=0,run=false){
  this.time+=h;this.age+=this.complete?0:h;this.warn=Math.max(0,this.warn-h)
  this.ttl=Math.max(0,this.ttl-h);this.flash=Math.max(0,this.flash-h*1.75)
  this.delay=Math.max(0,this.delay-h);this.reach=Math.max(0,this.reach-h)
  if(this.film){this.film+=h;return}
  if(this.panel){this.clock+=h;return}
  if(this.pulse){this.pulse+=h;if(this.pulse>1.25)this.pulse=0}
  for(let j=0;j<5;j++)if(this.done[j])this.gates[j]=Math.min(1,this.gates[j]+h)
  if(this.reset){
   this.reset=Math.max(0,this.reset-h)
   if(!this.reset){this.x=this.safe;this.y=floor(this.x);this.vx=this.vy=this.buffer=this.loss=0;this.ground=true;this.event('wake')}
   return
  }
  this.impact=Math.max(0,this.impact-3*h)
  this.coyote=this.ground?.115:Math.max(0,this.coyote-h)
  this.buffer=Math.max(0,this.buffer-h)
  if(this.buffer&&this.coyote){this.vy=5.84;this.buffer=this.coyote=0;this.ground=false;this.event('jump')}
  if(d)this.face=d
  const x=this.x,storm=x>81&&x<112&&!dry(x),wind=storm?gale(this.time):0
  this.loss=clamp(this.loss+h*(storm?.13+wind*.71:-1.2),0,1)
  if(this.loss===1){this.fail('Bão muối   ·   Chạy giữa hai mái trú khi gió lắng');return}
  let a=h*(this.ground?(d?24:32):10),target=d*(run?5.9:3.45)-wind*1.4
  this.vx+=clamp(target-this.vx,-a,a)
  const j=this.gates.findIndex(o=>o<.83),max=j<0?238:doors[j]-.58
  let nx=clamp(x+this.vx*h,-4.4,max),old=floor(x),y=floor(nx)
  if(nx===x)this.vx=0
  if(y>old+.26&&this.y<y-.15){nx=x;this.vx=0;y=old}
  this.x=nx;this.vy-=10.4*h
  let ny=this.y+this.vy*h
  if(this.vy<=0&&((this.ground&&Math.abs(y-old)<.24)||(ny<=y&&this.y>y-.16))){
   if(!this.ground&&this.vy< -1.1){this.impact=Math.min(1,-this.vy/9);this.event('land')}
   ny=y;this.vy=0;this.ground=true
  }else this.ground=false
  this.y=ny
  if(ny< -3.3){this.fail('Khe nứt   ·   Lấy đà bằng Shift rồi nhảy sát mép');return}
  if(this.ground){
   const s=Math.abs(nx-x);this.dist+=s;this.leg+=s
   if(this.leg>.89){this.leg-=.89;this.event(nx<171?'salt':'step')}
   const k=safe.find(n=>Math.abs(nx-n)<.87)
   if(k!==undefined&&k!==this.safe){this.safe=k;this.stamp++}
  }
  for(let i=0;i<vents.length;i++)if(Math.abs(nx-vents[i])<.61&&spout(this.time,i)<1.65&&ny<floor(vents[i])+1.22)this.fail('Hơi nóng   ·   Chờ đèn hổ phách tắt')
  for(let i=0;i<lasers.length;i++)if(Math.abs(nx-lasers[i])<.25){
   let dy=floor(lasers[i])+beam(this.time,i)-ny
   if(dy>-.02&&dy<1.75)this.fail('Tia quét   ·   Đi dưới tia khi nó lên cao')
  }
 }
}
