import {names,titles,beacons,mix,tunings,phase,windowAt,mirrors,targets,pathOf,caps,objective,zone} from './salt.mjs'
const sky='#83e7ec',muted='#9fb4be',gold='#ffc17f',ink='#071719',white='#e9f2ee',thin='#274046',red='#ff8063'
const help=[
'Mỗi lần nhấn đổi trạng thái của ô được chọn và bốn ô kề cạnh. Bật sáng toàn bộ lưới.',
'Chia đều 8 lít vào hai bình lớn. Chọn bình nguồn rồi bình đích. Dòng chảy dừng khi cạn hoặc đầy.',
'Ghép ba dải âm về cùng tần số với bản ghi. Mỗi núm cũng tác động lên dải kế bên.',
'Xoay gương để tia sáng đi qua cả bốn cảm biến hình tròn rồi ra cổng bên phải.',
'Nhấn E khi kim màu trắng chạm vùng màu cam. Trượt nhịp sẽ làm tuột một khóa.'
]
const hint=[
'Chốt từng hàng từ trên xuống. Ô tối ở hàng trên cần được bật bằng ô ngay dưới nó.',
'Thử rót 8 → 5 → 3. Trả 3 lít về bình lớn, rồi chuyển 2 lít còn lại sang bình nhỏ.',
'Chỉnh từ trái sang phải. Mỗi nấc là 50 Hz. Vượt 550 Hz sẽ quay về 0 Hz.',
'Cho tia đi lên ở gương đầu tiên, vòng theo cạnh trên rồi đi xuống cột thứ sáu.',
'Quan sát một vòng trước khi nhấn. Khóa thứ ba quay nhanh hơn hai khóa đầu.'
]
const journals=['Dưới lớp muối có dấu bánh xe. Một vệt duy nhất chạy về phía tàu.','Biển tên Atlas còn nguyên. Mã phóng trùng ngày Vanguard rời quỹ đạo.','Khoang cứu sinh trống. Mọi dây an toàn đều được gài từ bên ngoài.','Hộp dẫn đường có hai lớp tọa độ, một lớp bị ghi đè sau khi cất cánh.','Chìa khóa ghi đè mang chữ ký của chính hoa tiêu.']
export function kpad(tap){
 const cv=document.createElement('canvas');cv.width=1280;cv.height=760;cv.id='instruments';cv.hidden=true;cv.setAttribute('role','img');document.body.append(cv)
 const p=cv.getContext('2d')
 let hits=[]
 const area=(x,y,w,h,k,i)=>hits.push([x,y,x+w,y+h,k,i])
 cv.onpointerdown=e=>{
  const a=cv.getBoundingClientRect(),x=(e.clientX-a.left)*1280/a.width,y=(e.clientY-a.top)*760/a.height
  const r=hits.find(q=>q[0]<=x&&x<q[2]&&q[1]<=y&&y<q[3]);if(r)tap(r[4],r[5])
 }
 function txt(s,x,y,n=22,c=white,a='left',w=1120,m=false){
  p.fillStyle=c;p.font=(n>=32?'600 ':'500 ')+n+'px '+(m?'Consolas,monospace':'"Segoe UI",Arial,sans-serif')
  p.textAlign=a;p.textBaseline='middle';p.fillText(s,x,y,w)
 }
 const rec=(x,y,w,h,c=thin)=>{p.fillStyle=c;p.fillRect(x,y,w,h)}
 function circle(x,y,r,c,d=4,a=-Math.PI/2,b=Math.PI*1.5){p.beginPath();p.arc(x,y,r,a,b);p.strokeStyle=c;p.lineWidth=d;p.stroke()}
 const line=(x,y,a,b,c,d=3)=>{p.beginPath();p.moveTo(x,y);p.lineTo(a,b);p.strokeStyle=c;p.lineWidth=d;p.stroke()}
 function btn(x,y,w,s,k,c=sky){
  rec(x,y,w,54,thin);rec(x+1,y+1,w-2,52,'#102328');txt(s,x+w/2,y+26,21,c,'center',w-10);area(x,y,w,54,k)
 }
 function arrows(x,y){['↑','→','↓','←'].forEach((s,i)=>btn(x+68*i,y,60,s,i))}
 function base(title,sub,g){
  hits=[];rec(0,0,1280,760,'#061419');rec(0,0,1280,4,g.warn?red:gold)
  for(let x=12;x<1280;x+=23)for(let y=176;y<640;y+=23)rec(x,y,1.3,1.3,'#244049')
  txt('ATLAS    /    K–B       +       '+names[zone(g.x)].toUpperCase(),54,47,20,sky,'left',900,true)
  txt('ESC    ×',1222,47,23,white,'right');area(1100,6,180,81,'back')
  txt(title,51,106,45);txt(sub,54,161,23,g.warn?red:g.hint?gold:muted,'left',1175)
  rec(52,652,1176,2);cv.setAttribute('aria-label',title+' · '+sub)
 }
 let prev=''
 return (g,mode,quality,demo)=>{
  const k=mode||g.panel||(g.film>=2.3?'final':0)
  cv.hidden=!k
  if(!k){prev='';return}
  const state=[k,g.cursor,g.src,g.mask,g.jugs,g.tape,g.turn,g.hint,g.warn>0,g.n,quality,g.history.length,g.stamp,demo].join(':')
  if(k!==5&&state===prev)return
  prev=state
  if(k==='chart'){
   base('Kepler-B   /   Biển muối',objective(g),g)
   const x=u=>88+u*4.63,spot=zone(g.x)
   for(let j=0;j<5;j++){
    const px=169+j*235,col=j===spot?gold:g.done[j]?sky:muted
    txt('0'+(j+1),px,240,19,col,'center',144,true);txt(names[j],px,275,25,col,'center',224)
    txt(g.done[j]?'Đã mở':titles[j],px,325,18,g.done[j]?sky:muted,'center',216)
   }
   rec(80,398,1116,4);rec(80,398,Math.max(1,x(g.x)-80),4,gold)
   for(const [i,v] of [24,70,126,164,208].entries()){
    let px=x(v);rec(px-7,392,14,16,g.done[i]?sky:muted);txt(v+' m',px,439,21,muted,'center',123,true)
   }
   const u=x(g.x);circle(u,400,16,gold,4);txt(Math.round(g.x)+' m',u,363,19,gold,'center',160,true)
   txt('Phổ đã thu',56,507,22)
   for(let j=0;j<3;j++)txt('0'+(j+1)+'   '+(g.scans[j]?tunings[j]*50+' Hz':beacons[j]+' m'),242+206*j,507,21,g.scans[j]?sky:muted,'left',200,true)
   txt('Dữ liệu   '+g.discs.filter(Boolean).length+' / 5',1222,507,21,gold,'right')
   txt('A D    di chuyển      ·      Shift    chạy      ·      Space    nhảy      ·      Q    quét      ·      E    dùng      ·      Z    nhìn gần      ·      C    mốc lưu',54,570,19,white)
   txt('V    chơi mẫu      ·      M    âm thanh      ·      B    FPS      ·      F    toàn màn hình      ·      U    hoàn tác trong câu đố',54,609,20,muted)
   btn(54,679,170,'Tiếp tục','back');btn(239,679,193,'Nhật ký   J','book')
   btn(448,679,286,'Hình ảnh   '+quality,'quality');btn(750,679,194,'Chơi mẫu   V','demo')
   btn(960,679,264,'Chọn chương','menu',gold)
   return
  }
  if(k==='journal'){
   base('Nhật ký khảo sát','Dùng Q bên hộp phát sáng màu hổ phách để khôi phục bản ghi.',g)
   const clues=['Dọc bờ nước, trước trụ thứ nhất','Gờ muối cuối cùng trong khe nứt','Khoảng trống giữa hai mái trú cuối','Trên gờ cao dưới mũi Atlas','Giữa hai trạm laser']
   journals.forEach((s,i)=>{
    const y=239+i*78;txt('0'+(i+1),55,y,25,g.discs[i]?sky:gold,'left',90,true)
    txt(g.discs[i]?s:clues[i],145,y,23,g.discs[i]?white:muted,'left',1076);rec(54,y+39,1172,1)
   })
   btn(54,679,230,'Sơ đồ    Tab','chart');btn(300,679,190,'Trở lại','back');return
  }
  if(k==='final'){
   base('Nhật ký hoa tiêu   /   Atlas','Cuộn cảm đã được lắp vào Vanguard-07. Đã mở đường bay tiếp theo.',g)
   txt('“Chúng tôi chưa bao giờ rời đi.”',638,266,46,gold,'center')
   txt('Mọi tàu di cư rời Trái Đất đều bị đổi hướng ngay sau khi phóng.',640,356,28,white,'center')
   txt('Điểm đến được ghi trên bản đồ. Đường bay thực tế dẫn ngược về nhà.',640,406,28,white,'center')
   const sum=g.discs.filter(Boolean).length
   txt(sum===5?'Bản ghi cuối   /   Người duyệt đường bay mang mã nhân bản 409.':'Còn '+(5-sum)+' bản ghi trên mặt đất. Có thể quay lại tìm.',640,512,24,sky,'center')
   txt('THÁP  3 / 3      +      TRẠM  5 / 5      +      DỮ LIỆU  '+sum+' / 5      +      HỒI PHỤC  '+g.deaths,640,593,20,muted,'center',1140,true)
   btn(54,679,279,'Khám phá tiếp    E','back');btn(350,679,230,'Nhật ký   J','book');btn(948,679,278,'Về Vanguard-07','ship',gold);return
  }
  const i=g.cursor
  base(titles[k-1],g.hint?hint[k-1]:help[k-1],g)
  if(k===1){
   for(let j=0;j<16;j++){
    const x=459+j%4*93,y=228+Math.floor(j/4)*93,lit=g.mask&(1<<j)
    rec(x-3,y-3,88,88,i===j?gold:thin);rec(x,y,82,82,lit?'#17656b':'#0c2027')
    circle(x+41,y+41,17,lit?sky:thin,4);if(lit)rec(x+36,y+36,10,10,sky)
    area(x,y,85,85,'choose',j)
   }
   txt('BẬT',245,342,20,muted,'center');txt(g.mask.toString(2).split('1').length-1+' / 16',245,396,38,sky,'center')
   txt('LƯỢT',1025,342,20,muted,'center');txt(g.history.length,1025,396,38,gold,'center')
  }else if(k===2){
   for(let j=0;j<3;j++){
    let x=263+j*296,h=caps[j]*37,col=g.src===j?gold:i===j?sky:muted
    rec(x-3,536-h-3,178,h+6,col);rec(x,536-h,172,h,ink)
    rec(x,536-g.jugs[j]*37,172,g.jugs[j]*37,g.src===j?'#9c6434':'#1a6b76')
    for(let t=1;t<caps[j];t++)rec(x,536-t*37,22,2,col)
    txt(g.jugs[j]+' / '+caps[j],x+86,575,30,col,'center')
    txt(g.src===j?'NGUỒN':['4 L','4 L','0 L'][j],x+86,511-h,20,col,'center')
    area(x-14,210,200,404,'choose',j)
   }
   txt(g.src<0?'Chọn bình nguồn':'Chọn bình đích',644,622,20,gold,'center')
  }else if(k===3){
   const a=mix(g.tape)
   for(let j=0;j<3;j++){
    const x=65+j*389,c=a[j]===tunings[j]?sky:gold
    rec(x,222,370,314,i===j?gold:thin);rec(x+2,224,366,310,ink)
    txt('0'+(j+1)+'     /     '+tunings[j]*50+' Hz',x+185,261,22,sky,'center',305,true)
    for(const n of [0,1]){
     p.beginPath();for(let q=0;q<=330;q++)p.lineTo(x+20+q,356+Math.sin(q/330*Math.PI*(n?a[j]:tunings[j]))*47)
     p.lineWidth=n?3:6;p.strokeStyle=n?gold:'#347982';p.stroke()
    }
    txt(a[j]*50+' Hz',x+185,458,33,c,'center')
    txt('NẤC    '+g.tape[j],x+185,507,18,muted,'center',240,true)
    area(x,221,370,318,'pick',j)
   }
   txt('A D    chọn kênh     /     W S    chỉnh nấc     /     E    khôi phục',640,592,21,muted,'center')
  }else if(k===4){
   const {path,hits:lit}=pathOf(g.turn),x=u=>391+83*u,y=v=>251+83*v
   for(let j=0;j<35;j++){
    const a=x(j%7),b=y(Math.floor(j/7));rec(a-40,b-40,80,80,i===j?'#4f402d':'#0e242c')
    area(a-41,b-41,82,82,'choose',j)
   }
   for(let j=1;j<path.length;j++)line(x(path[j-1][0]),y(path[j-1][1]),x(path[j][0]),y(path[j][1]),gold,4)
   targets.forEach(([u,v],j)=>{circle(x(u),y(v),16,lit.has(j)?sky:muted,5)})
   mirrors.forEach(([u,v],j)=>{const d=g.turn[j]?22:-22;line(x(u)-22,y(v)-d,x(u)+22,y(v)+d,white,6)})
   txt('IN',274,y(2),24,gold,'right');txt('OUT',1007,y(4),24,sky)
   txt(lit.size+' / 4',1082,y(2),30,sky)
  }else{
   for(let j=0;j<3;j++){
    const x=278+j*360,y=408,a=phase(g.clock,j)*Math.PI*2-Math.PI*1.5,s=[.092,.078,.07][j]*Math.PI*2
    circle(x,y,121,thin,15);circle(x,y,121,j<g.n?sky:gold,15,-Math.PI/2-s,-Math.PI/2+s)
    if(j===g.n)line(x+Math.cos(a)*55,y+Math.sin(a)*55,x+Math.cos(a)*146,y+Math.sin(a)*146,white,6)
    txt(j<g.n?'✓':'0'+(j+1),x,y,43,j===g.n?white:j<g.n?sky:muted,'center')
    area(x-147,y-147,294,294,4)
   }
   txt(windowAt(g.clock,g.n)?'NHẤN E':'Chờ kim vào vùng cam',640,600,24,gold,'center')
  }
  btn(53,679,174,g.hint?'Quy tắc':'Gợi ý   H','hint',gold)
  if(k<5)btn(242,679,190,'Hoàn tác   U','undo')
  if(k===3)arrows(670,679)
  btn(947,679,279,['','Bật / tắt    E','Chọn bình    E','Khôi phục    E','Xoay gương    E','Tách khóa    E'][k],4)
 }
}
