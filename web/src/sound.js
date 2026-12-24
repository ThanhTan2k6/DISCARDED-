let ac,out,buf,muted=false,bed
function hit(hz,to,vol,duration,at=0,wave='sine',pan=0){
 const src=wave==='noise'?ac.createBufferSource():ac.createOscillator(),gain=ac.createGain(),st=ac.createStereoPanner(),start=ac.currentTime+at
 let channel=src
 if(wave==='noise'){
  src.buffer=buf;src.loop=true
  channel=ac.createBiquadFilter();channel.type='bandpass';channel.Q.value=.8;src.connect(channel)
 }else src.type=wave
 channel.frequency.setValueAtTime(hz,start)
 channel.frequency.exponentialRampToValueAtTime(to,start+duration)
 st.pan.value=Math.max(-.97,Math.min(pan/6,.97))
 gain.gain.setValueAtTime(.00001,start);gain.gain.exponentialRampToValueAtTime(vol,start+.011)
 gain.gain.exponentialRampToValueAtTime(.00001,start+duration)
 channel.connect(gain).connect(st).connect(out);src.start(start);src.stop(start+duration+.08)
}
export function audio(name,x=0){
 if(name==='start'&&!ac){
  ac=new AudioContext()
  out=ac.createGain();out.gain.value=.38;out.connect(ac.destination)
  buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
  const f=buf.getChannelData(0);for(let i=0;i<f.length;i++)f[i]=Math.random()*2-1
  for(let hz of [45,46.12,90,133.3,199.8]){
   const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=hz;g.gain.value=hz<50?.071:.014;o.connect(g).connect(out);o.start()
  }
  const air=ac.createBufferSource(),eq=ac.createBiquadFilter(),v=ac.createGain()
  air.buffer=buf;air.loop=true;eq.frequency.value=287;v.gain.value=.145
  air.connect(eq).connect(v).connect(out);air.start()
  audio('birth',0)
 }
 if(!ac)return
 if(name==='start'||name==='resume'){if(ac.state==='suspended')ac.resume().catch(()=>{});return}
 if(name==='pause'){ac.suspend();return}
 if(name==='mute'){muted=!muted;out.gain.setTargetAtTime(muted?0:.38,ac.currentTime,.03);return}
 const note=(hz,to,v,d,at=0,w='sine')=>hit(hz,to,v,d,at,w,x)
 if(name==='salt'){note(182,85,.13,.18);note(4600,880,.18,.23,0,'noise');note(2100,880,.077,.31,.06,'noise')}
 else if(name.startsWith('hz')){const hz=Number(name.slice(2));if(hz>0){note(hz,hz,.25,.79);note(hz*2,hz*2,.037,.48)}}
 else if(name.startsWith('tone')){
  const hz=[261.62,329.63,392,523.25][+name.slice(-1)]
  note(hz,hz,.24,.68);note(hz*2,hz*2,.071,.45,.04)
 }else if(name==='step'||name==='jump'||name==='land'||name==='grip'){
  let k=name==='land'?1.7:.78
  note(168+Math.random()*34,55,.34*k,.22);note(1150,210,.17*k,.31,0,'noise');note(986,784,.025,.25,.054)
 }else if(name==='pulse'){note(1120,300,.15,1.22);note(422,130,.18,1.5,.26)}
 else if(name==='birth'||name==='ignite'||name==='latch'){
  note(165,45,.44,1.1);note(5400,331,.48,1.68,.04,'noise');note(460,750,.04,.54,.12)
 }else if(name==='collapse'||name==='slam'){
  note(142,24,.71,1.58);note(2154,51,.77,1.47,0,'noise');note(379,243,.14,1.23,.023,'triangle')
 }else if(name==='memory'){
  for(let i=0;i<8;i++)note([220,330,440,554.36,660,830.6,880,987.7][i],110*(i+1),.12,5.6,.22*i)
  note(5400,1140,.22,.57,0,'noise')
 }else if(name==='alarm'){for(let i=0;i<3;i++)note(582,575,.21,.29,i*.16,'triangle')}
 else{note(415,821,.13,.29);note(805,780,.09,.57,.12)}
}
let airBand,airGain
export function weather(intensity){
 if(!ac)return
 if(!airGain){
  const wave=ac.createBufferSource();wave.buffer=buf;wave.loop=true
  airBand=ac.createBiquadFilter();airBand.type='bandpass';airBand.Q.value=.71
  airGain=ac.createGain();airGain.gain.value=0;wave.connect(airBand).connect(airGain).connect(out);wave.start()
 }
 airBand.frequency.setTargetAtTime(446+intensity*880,ac.currentTime,.21)
 airGain.gain.setTargetAtTime(intensity*.58,ac.currentTime,.25)
}
