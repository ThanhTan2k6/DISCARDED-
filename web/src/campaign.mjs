// Positions for the two decks share a local gravity frame.
export const UP=14
export const islands=[[110,117,0],[122,128,.8],[133,139,1.45],[144,149,.54],[154,195,0]]
export const vents=[86,91]
export const logs=[[9.2,0,'Kén 408 không hỏng. Ai đó đã mở khóa từ bên ngoài.'],[93.6,14,'Máy đếm chỉ ghi số kén rời tàu. Không có bộ đếm người đến.'],[146.4,.54,'Ăng-ten 382 đã nhận lại chính tín hiệu nó phát đi 17 năm trước.']]
export function salvage(g){
 for(let i=0;i<logs.length;i++){
  const [x,y]=logs[i]
  if(!g.records[i]&&Math.abs(g.x-x)<2.65&&Math.abs(g.base+g.y-y)<2.3){
   g.records[i]=true;g.event('memory');g.flash=1
  }
 }
}
export const hot=(g,i)=>!g.heat&&((g.time+i*1.8)%3.6)<1.54
export const melody=[0,2,1,3,2,0]
export const bit=[1,2,4,8],shift=(m,n)=>((m<<n)|(m>>(4-n)))&15
export const template=[10,10,12,6,10,9,3,10,10]
export const initial=[5,10,9,3,5,3,6,5,5]
export function circuit(a){
 const list=[0],live=new Set()
 while(list.length){
  const i=list.pop()
  if(live.has(i)||i===0&&!(a[0]&8))continue
  live.add(i)
  for(let d=0;d<4;d++){
   const j=i+[-3,1,3,-1][d]
   if(d===1&&i%3===2||d===3&&i%3===0)continue
   if(a[i]&bit[d]&&a[j]&bit[(d+2)%4])list.push(j)
  }
 }
 return live
}
export function fresh(){
 return {base:0,upper:false,ride:null,archive:false,arc:0,aux:0,heat:false,weight:69.5,hauling:false,latched:false,pressure:0,balanced:false,green:false,chip:false,radar:false,signal:false,scanMark:false,finish:0,
 panel:'',cursor:0,tiles:initial.slice(),notes:0,play:0,warn:0,gears:[3,2,1,2],freq:4313,amp:2,fails:0,retry:0,shield:0,flash:0,
 locks:[0,0,0,0,0,0],records:[false,false,false],dock:0,stamp:0,tag:''}
}
export const at=(g,x,d=1.62)=>Math.abs(g.x-x)<d
function ping(g,name='ignite'){g.reach=.43;g.flash=.9;g.event(name)}
function note(g,i){g.event('tone'+i);g.flash=.2}
export function status(g){
 return g.finish?'Kepler-B':g.ride?'Thang vận tải':g.upper?'Lò phản ứng':g.x>157?'Đài liên lạc':g.x>109?'Vành đai ngoài':g.x>65?'Vườn sinh quyển':g.x>49?'Trục nâng':g.x>38?'Kho ký ức':g.x>19?'Phòng máy':'Khoang phế thải'
}
export function mission(g){
 if(!g.power)return g.cell?'Cấp điện cho cửa cách ly cạnh đèn đỏ.':g.trap===3?'Dùng xe leo vách. Tìm lõi sáng trên bộ đồ bên kia.':'Đi về phía phải, vượt máy phát và tìm kén dự phòng.'
 if(!g.archive)return 'Bật trạm ký ức bên cửa kính ở mốc 44 m.'
 if(g.upper)return g.heat?'Lò đã ổn định. Trở về thang máy ở 61 m.':g.aux===2?'Vượt hai van xả và nối lại mạch nhiệt ở 98 m.':g.aux===1?'Mang lõi tới ổ cấp nguồn ở 80 m.':g.arc?'Thu hồi lõi nguồn ở nơi hồ quang đã tắt.':'Cắt nguồn hồ quang để tới lò phản ứng.'
 if(!g.heat&&!g.green&&g.x<65)return 'Lên lò bằng thang ở 61 m hoặc đi thẳng tới nhà kính.'
 if(!g.green)return !g.latched?'Giữ E để kéo bộ đồ thứ nhất tới đĩa cân bên trái.':!g.balanced?'Đứng yên ba giây trên đĩa bên phải.':'Lặp lại chuỗi tín hiệu của trạm nhà kính ở 97 m.'
 if(!g.heat)return 'Quay lại thang tại 61 m. Nhấn E để lên tầng lò.'
 if(!g.chip)return 'Đà chạy và trọng lực thấp giúp vượt khe. Lấy chip của kỹ thuật viên 382 ở mốc 136 m.'
 if(!g.radar)return 'Vượt các khe còn lại. Căn bốn chốt ăng-ten ở 159 m.'
 if(!g.scanMark)return 'Phát xung Q cạnh cột thu ở mốc 168 m để tìm sóng mang.'
 if(!g.signal)return 'Dùng trạm ở 179 m. Khớp tần số và biên độ hai đồ thị.'
 return g.finish?'Đã khóa tọa độ Kepler-B. Nhấn E để rời trạm.':'Tới buồng lái ở 188 m và xác nhận tọa độ.'
}
export function interact(g){
 if(g.ride||g.retry)return false
 if(g.finish){g.finish=0;g.reach=0;return true}
 if(at(g,61,1.8)&&g.ground){g.ride={t:0,x:g.x};g.vx=0;g.buffer=0;ping(g,'wake');return true}
 if(g.upper){
  if(g.arc&&g.aux===0&&at(g,73)){g.aux=1;ping(g,'take');return true}
  if(g.aux===1&&at(g,80)){g.aux=2;ping(g);return true}
  if(at(g,98,2.1)&&!g.heat){g.panel='core';g.cursor=0}
 }else{
  if(at(g,97,2)&&!g.green){g.panel='flora';g.notes=0;g.play=.001}
  if(at(g,136,2)&&!g.chip){g.chip=true;ping(g,'take');return true}
  if(at(g,159,2)&&!g.radar){if(!g.chip){g.warn=1;g.event('alarm');return false}g.panel='array';g.cursor=0}
  if(at(g,179,2)&&!g.signal){g.panel='radio'}
  if(at(g,188,2)&&g.signal){g.finish=.001;g.vx=0;ping(g,'memory');return true}
 }
 if(g.panel){g.vx=0;g.buffer=0;ping(g,'pulse');return true}
 return false
}
export function tune(g,k){
 if(!g.panel)return
 if(k==='back'){g.panel='';g.play=0;g.reach=.24;return}
 const i=g.cursor
 let ok=false
 if(g.panel==='core'){
  if(k===4){g.tiles[i]=shift(g.tiles[i],1);ok=circuit(g.tiles).has(8)&&!!(g.tiles[8]&2);if(ok)g.heat=true}
  else g.cursor=(Math.floor(i/3)+(k===0?2:k===2?1:0))%3*3+(i%3+(k===1?1:k===3?2:0))%3
 }
 if(g.panel==='flora'){
  if(k===4){g.play=.001;g.notes=0;return}
  if(g.play)return
  if(melody[g.notes]!==k){g.warn=.68;g.notes=0;g.play=.001;g.event('alarm');return}
  ok=++g.notes===melody.length
  if(ok)g.green=true
 }
 if(g.panel==='array'){
  if(k===1||k===3)g.cursor=(i+(k===1?1:3))%4
  else{
   const a=k===2?3:1
   g.gears[i]=(g.gears[i]+a)%4
   if(i<3)g.gears[i+1]=(g.gears[i+1]+a)%4
   ok=g.gears.every(n=>!n);if(ok)g.radar=true
  }
 }
 if(g.panel==='radio'){
  if(k===3||k===1)g.freq=Math.min(4340,Math.max(4300,g.freq+(k===1?1:-1)))
  if(k===0||k===2)g.amp=Math.min(9,Math.max(1,g.amp+(k===0?1:-1)))
  if(k===4){ok=g.freq===4325&&g.amp===6&&g.scanMark;if(ok)g.signal=true;else{g.warn=1.2;g.event('alarm');return}}
 }
 if(ok){g.panel='';g.vx=0;ping(g,'memory')}else note(g,k%4)
}
export function floorAt(x){
 for(const [l,r,y] of islands)if(x>=l&&x<=r)return y
 return -30
}
export function bounds(g){
 if(g.upper)return [55.5,g.locks[1]<.82?81.55:102.6]
 return [-2.57,g.door<.79?35.98:g.locks[0]<.82?47.25:g.locks[2]<.82?85.25:g.locks[3]<.82?105.25:g.locks[4]<.82?162.25:g.locks[5]<.82?182.25:191]
}
function fail(g,x){
 g.fails++;g.retry=.65;g.event('slam');g.safe=x;g.shield=.7;g.vx=0
}
export function tick(g,h){
 g.flash=Math.max(0,g.flash-h);g.warn=Math.max(0,g.warn-h);g.shield=Math.max(0,g.shield-h)
 for(const [i,o] of [g.archive,g.aux===2,g.balanced,g.green&&g.heat,g.radar,g.signal].entries())
 if(o)g.locks[i]=Math.min(1,g.locks[i]+h*.84)
 if(g.finish){g.finish+=h;g.reach=Math.max(0,g.reach-h);return true}
 if(g.retry){
  g.retry=Math.max(0,g.retry-h)
  if(!g.retry){g.x=g.safe;g.y=g.upper?0:Math.max(0,floorAt(g.x));g.vy=g.vx=g.buffer=0;g.ground=true;g.grab=null;g.event('wake')}
  return true
 }
 if(g.panel){
  g.reach=Math.max(0,g.reach-h)
  if(g.play){
   const j=Math.floor((g.play-.54)/.73);g.play+=h
   const n=Math.floor((g.play-.54)/.73)
   if(n>=melody.length)g.play=0
   else if(n>=0&&n!==j)note(g,melody[n])
  }
  return true
 }
 if(g.ride){
  g.reach=Math.max(0,g.reach-h)
  let o=g.ride;o.t=Math.min(1,o.t+h*.42)
  const k=o.t*o.t*(3-2*o.t)
  g.x=o.x+(61-o.x)*Math.min(1,k*6);g.y=g.vy=0;g.base=UP*(g.upper?1-k:k)
  if(o.t===1){g.ride=null;g.upper=!g.upper;g.pod=g.upper?67:11.55;g.buffer=0;g.event('land')}
  return true
 }
 return false
}
export function traverse(g,h,dir,use){
 if(g.dead)return
 if(g.upper){
  if(!g.arc&&g.x>=72.55){
   g.arc=1;g.dead=.001;g.vx=0;g.pod=67
   g.bodies.push({x:73,y:0,base:UP,age:0,id:g.id,lift:0,frozen:false,mass:78,support:false})
   g.event('collapse');g.event('alarm');return
  }
  for(let i=0;i<2;i++)if(hot(g,i)&&at(g,vents[i],.64)&&g.y<.88&&!g.shield)fail(g,i?88.5:83.64)
 }else if(g.x>62){
  if(g.hauling)g.weight=Math.min(77,Math.max(67,g.x+g.pull))
  if(!g.latched&&Math.abs(g.weight-77)<.44){g.weight=77;g.latched=true;g.hauling=false;ping(g,'latch')}
  if(g.latched&&!g.balanced){
   g.pressure=at(g,83,1)&&g.ground?Math.min(3,g.pressure+h):0
   if(g.pressure>=3){g.balanced=true;ping(g)}
  }
  if(g.y< -2.7)fail(g,g.x<119.5?114.5:g.x<131?124.8:g.x<142?136:g.x<152?146.5:155.6)
  if(g.x>=110&&g.x<156&&g.ground)g.dock=g.x
 }
}
export function haul(g,use){
 if(g.upper||g.latched||!use||!g.ground||g.x<65){g.hauling=false;return}
 if(!g.hauling&&at(g,g.weight,1.75)){g.pull=g.weight<g.x?-1.08:1.08;g.hauling=true}
}
