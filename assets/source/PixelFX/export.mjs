// Run with Node from the root of patch-gg/pixelfx at 5294518ce7c72e48b6100a744596e0acf57f2826.
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const {loadEffect,renderFrames,spriteSheet,save}=await import(pathToFileURL(resolve("tools/lib/fxlib.mjs")));
const palette=["#030d14","#062330","#0b444c","#14767e","#23b9c0","#54f3ee","#c4fff9","#ffffff"];
const output=process.argv[2];
for(const name of ["folio","hologram","glitch","scanner"]){
 let fx=await loadEffect("scifi/"+(name==="folio"?"scanner":name));
 if(name==="folio"){
  // An empty rectangle instead of the character. Stop before the off-page readout.
  const actor={x:-43,y:-73,w:86,h:73,mask:{w:86,h:73,data:new Uint8Array(86*73)}};
  const scan=fx.mod.draw;
  fx={...fx,meta:{...fx.meta,size:[100,87],origin:[50,80]},mod:{...fx.mod,draw(p,t,o){
   scan(p,t,{...o,actor});
  }}};
 }
 const options=name==="glitch"?{palette:["#111726","#432431","#ff6a32","#ffb481","#35ecf3","#c8ffff","#ffffff"]}:{palette,split:"#ff944a"};
 const r=renderFrames(fx,{actor:false,options});
 const sheet=spriteSheet(fx,r,name);
 save(resolve(output,name+".png"),sheet.png);
 console.log(name,r.n);
}
