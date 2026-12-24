import {mission,status,circuit,melody,bit,logs} from './campaign.mjs'
const cyan='#72e6e6',gold='#ffaf57',light='#e2f3f4',slate='#849fae',line='#254150',ink='#06121b',fault='#ff7154'
const dir=['↑','→','↓','←']
export function terminal(key){
 const node=document.createElement('canvas'),w=1200,h=720
 node.width=w;node.height=h;node.id='console';node.hidden=true
 document.body.append(node)
 const ctx=node.getContext('2d')
 let region=[]
 node.onpointerdown=e=>{
  const b=node.getBoundingClientRect(),x=(e.clientX-b.x)*w/b.width,y=(e.clientY-b.y)*h/b.height
  const f=region.find(([l,t,r,d])=>x>=l&&x<=r&&y>=t&&y<=d)
  if(f)key(...f.slice(4))
 }
 function area(x,y,w,h,...a){region.push([x,y,x+w,y+h,...a])}
 function text(s,x,y,n=22,c=light,a='left',mono=false){
  ctx.font=(n>=32?'700 ':'500 ')+n+'px '+(mono?'Consolas,monospace':'"Segoe UI",Arial,sans-serif')
  ctx.fillStyle=c;ctx.textBaseline='middle';ctx.textAlign=a;ctx.fillText(s,x,y)
 }
 function rec(x,y,a,b,c=line){ctx.fillStyle=c;ctx.fillRect(x,y,a,b)}
 function stroke(x,y,X,Y,c=line,d=3){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=d;ctx.strokeStyle=c;ctx.stroke()}
 function ring(x,y,r,c,d=4,arc=1){ctx.beginPath();ctx.arc(x,y,r,-Math.PI/2,Math.PI*2*arc-Math.PI/2);ctx.strokeStyle=c;ctx.lineWidth=d;ctx.stroke()}
 const field=(a,b,c,d,active)=>{rec(a,b,c,d,active?cyan:line);rec(a+2,b+2,c-4,d-4,active?'#0c313a':ink)}
 function base(g,head,info){
  region=[]
  rec(0,0,w,h,'#051019');rec(0,0,w,5,cyan)
  for(let x=14;x<1200;x+=20)for(let y=170;y<580;y+=20)rec(x,y,1,1,'#21424a')
  text('VANGUARD   /   07     +     '+status(g).toUpperCase(),50,47,19,cyan,'left',true)
  text('ESC   ×',1140,47,22,light,'right',true);area(1020,4,180,84,'back')
  text(head,48,106,44);if(info)text(info,50,157,23,slate)
  rec(50,608,1100,2)
 }
 const btn=(x,y,label,id,width=94,c=cyan)=>{
  field(x,y,width,60,false);text(label,x+width/2,y+28,label.length<3?33:22,c,'center');area(x,y,width,60,id)
 }
 return (g,map,saved,auto,book)=>{
  const mode=map?'map':g.panel
  node.hidden=!mode
  if(!mode)return
  node.setAttribute('aria-label',(mode==='map'?'Sơ đồ tàu':mode)+' · '+mission(g))
  const n=g.records.filter(Boolean).length
  if(map&&book){
   base(g,'Hộp đen   /   '+n+' trên 3','Nhấn Q cạnh máy ghi có vòng sáng vàng để thu bản ghi.')
   logs.forEach(([x,y,story],i)=>{
    const on=g.records[i]
    text('0'+(i+1),55,231+i*96,30,on?cyan:gold,'left',true)
    text(on?story:['Dấu vết bên kén thứ hai','Sau van xả cuối cùng trên tầng 02','Trên một đoạn sàn bị cô lập giữa các khe nứt'][i],140,231+i*96,24,on?light:slate)
    rec(55,274+i*96,1090,1)
   })
   if(n===3)text('Đến buồng lái để đối chiếu cả ba bản ghi với đường bay.',55,548,23,gold)
   btn(50,632,'Sơ đồ    J','book',230);return
  }
  if(map){
   base(g,'Sơ đồ Vanguard-07',mission(g))
   const pts=[[90,355,'Kén 409',1,0],[247,355,'Ký ức',g.archive,44],[396,355,'Thang',g.archive,61],[542,224,'Lò nhiệt',g.heat,98],[542,438,'Nhà kính',g.green,97],[711,355,'Khoang hở',g.heat&&g.green,112],[865,355,'Ăng-ten',g.radar,159],[1012,355,'Tín hiệu',g.signal,179],[1121,355,'Buồng lái',g.finish,188]]
   const wire=(i,j)=>{let [x,y]=pts[i],[u,v]=pts[j],c=pts[j][3]?cyan:line;stroke(x,y,(x+u)/2,y,c);stroke((x+u)/2,y,(x+u)/2,v,c);stroke((x+u)/2,v,u,v,c)}
   for(const pair of [[0,1],[1,2],[2,3],[2,4],[4,5],[3,5],[5,6],[6,7],[7,8]])wire(...pair)
   let here=g.upper?3:g.x<33?0:g.x<53?1:g.x<65?2:g.x<109?4:g.x<150?5:g.x<164?6:g.x<183?7:8
   pts.forEach(([x,y,name,ok,pos],j)=>{
    const c=j===here?gold:ok?cyan:slate
    rec(x-11,y-11,22,22,ink);ring(x,y,10,c,4)
    if(j===here){ring(x,y,19,c,2);rec(x-4,y-4,8,8,c)}
    text(name,x,y-42,22,c,'center');text(pos+' m',x,y+39,17,slate,'center',true)
   })
   text('#'+g.id+'   /   '+Math.round(g.x)+' m   /   '+(g.upper?'TẦNG 02':'TẦNG 01')+(auto?'   /   TỰ CHẠY':''),50,540,20,gold,'left',true)
   text('A D  di chuyển     ·     Shift  chạy     ·     Space  nhảy     ·     E  dùng / giữ kéo     ·     Q  quét     ·     M  âm thanh',50,578,21,light)
   btn(50,632,'Đi tiếp    Tab','back',208)
   if(saved)btn(276,632,'Mốc đã lưu    C','restore',230)
   btn(528,632,'Từ đầu    R','reset',184)
   btn(734,632,'Tự chạy    V','demo',200)
   btn(950,632,'Hộp đen  '+n+'/3   J','book',212,gold);return
  }
  if(mode==='core'){
   base(g,'Mạch làm mát','Xoay từng khớp để dẫn dòng nhiệt từ cửa vào đến cửa ra.')
   const live=circuit(g.tiles)
   for(let i=0;i<9;i++){
    const x=476+i%3*124,y=258+Math.floor(i/3)*121,a=g.tiles[i],c=live.has(i)?gold:'#527a8c'
    field(x-58,y-57,116,114,i===g.cursor);area(x-58,y-57,116,114,'tile',i)
    for(let j=0;j<4;j++)if(a&bit[j]){
     const dx=[0,1,0,-1][j],dy=[-1,0,1,0][j]
     stroke(x,y,x+62*dx,y+61*dy,c,17);stroke(x,y,x+62*dx,y+61*dy,ink,4)
    }
    ring(x,y,14,c,5)
   }
   stroke(299,258,414,258,gold,11);stroke(786,500,901,500,cyan,11)
   text('IN   +',270,256,23,gold,'right',true);text('OUT',925,499,23,cyan,'left',true)
   text('W A S D   chọn khớp      /      E   xoay 90°',54,662,23)
  }
  if(mode==='flora'){
   base(g,'Chuỗi cộng hưởng',g.warn?'Sai nhịp. Nghe lại từ đầu.':g.play?'Ghi nhớ thứ tự sáu xung sáng.':'Dùng các phím mũi tên để lặp lại chuỗi vừa phát.')
   const step=Math.floor((g.play-.54)/.73),lit=g.play?(g.play-.54)% .73<.54?melody[step]:-1:g.flash>0?melody[g.notes-1]:-1
   for(let j=0;j<4;j++){
    const x=267+j*222,c=lit===j?gold:cyan
    field(x-95,248,190,170,j===lit)
    if(j===lit)rec(x-92,251,184,164,c)
    text(dir[j],x,321,70,j===lit?ink:c,'center');text(['W','D','S','A'][j],x,388,22,j===lit?ink:slate,'center',true);area(x-95,248,190,170,j)
   }
   for(let j=0;j<6;j++)rec(347+j*86,490,71,9,g.play?(step===j?gold:line):j<g.notes?cyan:line)
   text(g.play?'ĐANG PHÁT':g.notes+'   /   6',600,548,20,g.warn?fault:light,'center',true)
   btn(52,633,'Phát lại    E',4,208)
  }
  if(mode==='array'){
   base(g,'Khớp ăng-ten','Đưa cả bốn vạch lên đỉnh. Mỗi chốt kéo theo chốt kế bên phải.')
   for(let i=0;i<4;i++){
    const x=228+i*248,y=363,r=80,v=g.gears[i],c=!v?cyan:gold
    if(i!==3)stroke(x+r,y,x+248-r,y,line,10)
    ring(x,y,r,line,14);ring(x,y,r+18,i===g.cursor?light:line,2)
    for(let j=0;j<24;j++){let a=Math.PI*j/12;stroke(x+73*Math.cos(a),y+73*Math.sin(a),x+88*Math.cos(a),y+88*Math.sin(a),j===18?cyan:line,j===18?9:3)}
    stroke(x,y,x+72*Math.sin(v*Math.PI/2),y-72*Math.cos(v*Math.PI/2),c,11)
    ring(x,y,15,c,7);text('0'+(i+1),x,y+142,25,i===g.cursor?light:slate,'center',true);area(x-103,y-103,206,206,'gear',i)
   }
   text('A D   chọn     /     W S   xoay thuận hoặc ngược',50,662,22)
  }
  if(mode==='radio'){
   base(g,'Giải mã sóng mang',!g.scanMark?'Thiếu phổ mẫu. Trở về cột thu 168 m và nhấn Q.':g.warn?'Còn nhiễu. Điều chỉnh hai đường sóng trùng nhau.':'Khớp tín hiệu màu cam với phổ quét xanh rồi xác nhận.')
   for(let j=0;j<23;j++)stroke(51+j*50,213,51+j*50,470,line,1)
   for(let j=0;j<6;j++)stroke(51,215+j*50,1151,215+j*50,line,1)
   for(let j=g.scanMark?0:1;j<2;j++){
    ctx.beginPath();for(let p=0;p<=1100;p++){let u=p/1100;ctx.lineTo(51+p,340+Math.sin(u*(j?(g.freq-4280):45)*.65)*(j?g.amp:6)*13)}
    ctx.lineWidth=j?3:7;ctx.strokeStyle=j?gold:cyan;ctx.stroke()
   }
   text((g.freq/10).toFixed(1)+' MHz',55,536,39,gold,'left',true);text('A × '+g.amp,450,536,39,gold,'left',true)
   text(g.scanMark?'RX   432.5 MHz':'RX   —',1143,536,28,cyan,'right',true)
   text('A D   tần số     /     W S   biên độ',50,662,22);btn(903,632,'Khóa sóng    E',4,243)
  }
  if(mode!=='flora'&&mode!=='core')dir.forEach((v,i)=>btn(565+i*78,632,v,i,70))
  for(let j=0;j<720;j+=4)rec(0,j,w,1,'#03162327')
 }
}
