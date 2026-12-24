import {tune,template,melody} from './campaign.mjs'
function pilotNew(g){
 const x=g.x,stop=[0,false],go=[1,true],back=[-1,true]
 if(g.dead||g.ride||g.retry||g.finish)return stop
 if(g.panel){
  if(g.time<(g.nextNote||0)||g.play)return stop
  g.nextNote=g.time+(g.panel==='radio'?.16:.39)
  if(g.panel==='core')tune(g,g.tiles[g.cursor]!==template[g.cursor]?4:[1,1,2,2,3,3,1,1,0][g.cursor])
  else if(g.panel==='flora')tune(g,melody[g.notes])
  else if(g.panel==='array')tune(g,g.gears[g.cursor]?0:1)
  else tune(g,g.freq!==4325?1:g.amp!==6?0:4)
  return stop
 }
 function use(){if(g.ground&&Math.abs(g.vx)<.1)g.interact();return stop}
 if(!g.archive){if(x>43.46)return use();return [1,false]}
 if(!g.heat||g.upper){
  if(g.upper){
   if(g.heat){if(x>61.38)return back;return use()}
   if(g.arc&&!g.aux&&x>72.52)return use()
   if(g.aux===1&&x>79.57)return use()
   if(!g.heat&&x>97.45)return use()
   if([86,91].some(p=>x>p-1.76&&x<p-.46)&&g.ground)g.jump()
   return go
  }
  if(g.log&&g.log<3.4)return stop
  if(x>60.57)return use()
  return go
 }
 if(!g.latched&&x>68.12)return [1,false,true]
 if(!g.balanced&&x>82.59)return stop
 if(!g.green&&x>96.51)return use()
 if(x>=110&&x<155){
  if([117,128,139,149].some(a=>x>a-.82&&x<a)&&g.ground)g.jump()
  if(!g.chip&&x>135.26&&g.ground)return use()
 }
 if(x>158.51&&!g.radar)return use()
 if(x>167.19&&!g.scanMark){g.scan();return stop}
 if(x>178.51&&!g.signal)return use()
 if(x>187.44)return use()
 return go
}
// Playback uses ordinary inputs and leaves the player in control at every point.
export function pilot(g){
 const x=g.x
 if(g.x>40||g.archive)return pilotNew(g)
 if(g.dead||g.time<2.3)return [0,false]
 if(x>4.05&&x<5&&g.ground)g.jump()
 if(g.id===410&&x<11.7&&!g.ground)return [0,false]
 if(x>18.33&&x<20&&g.ground)g.jump()
 if(x>24.2&&x<26&&g.ground)g.jump()
 if(x>31.64&&!g.cell)g.interact()
 if(x>35.03&&g.cell===1)g.interact()
 if(x>35.48&&g.door<.93)return [0,false]

 return [1,false]
}
