const fs=require('fs'),sharp=require('sharp')
process.chdir(__dirname+'/../assets')
async function download(url,file){
 if(fs.existsSync(file))return
 const r=await fetch(url)
 if(!r.ok)throw Error(url+' '+r.status)
 fs.writeFileSync(file,Buffer.from(await r.arrayBuffer()))
}
async function compact(key,name){
 const path='../../assets/source/web/models/'+key,raw=fs.readFileSync(path+'.glb')
 const len=raw.readUInt32LE(12),g=JSON.parse(raw.toString('utf8',20,20+len)),bin=raw.subarray(len+28)
 let chunks=[],offset=0
 const pictures=new Map(g.images.map((img,index)=>[img.bufferView,index]))
 if(name==='clone'){
  const noise=g.nodes.find(o=>o.name==='Object_113')
  delete noise.mesh
 }
 const normals=new Set(g.materials.filter(m=>m.normalTexture).map(m=>g.textures[m.normalTexture.index].source))
 for(let [i,b] of g.bufferViews.entries()){
  let data=bin.subarray(b.byteOffset||0,(b.byteOffset||0)+b.byteLength)
  if(pictures.has(i)){
   let n=pictures.get(i),size=name==='clone'?1024:['pod','panels','wall'].includes(name)?1024:768
   if(normals.has(n))size=768
   data=await sharp(data).resize(size,size,{fit:'inside',withoutEnlargement:true}).jpeg({quality:89,chromaSubsampling:'4:4:4'}).toBuffer()
   g.images[n].mimeType='image/jpeg'
  }
  b.byteOffset=offset;b.byteLength=data.length
  const pad=(4-data.length%4)%4;chunks.push(data,Buffer.alloc(pad));offset+=data.length+pad
 }
 g.buffers[0].byteLength=offset
 const txt=Buffer.from(JSON.stringify(g)),head=Buffer.alloc(20),sz=Math.ceil(txt.length/4)*4
 head.write('glTF');head.writeUInt32LE(2,4);head.writeUInt32LE(28+sz+offset,8);head.writeUInt32LE(sz,12);head.write('JSON',16)
 const tail=Buffer.alloc(8);tail.writeUInt32LE(offset,0);tail.write('BIN',4)
 fs.writeFileSync(name==='clone'?'../../assets/source/web/clone.glb':name+'.glb',Buffer.concat([head,txt,Buffer.alloc(sz-txt.length,32),tail,...chunks]))
 console.log('Packed',name)
}
;(async()=>{
 const names={
   "clone": "chr_clone_worker",
   "pod": "env_cryopod",
   "wall": "env_wall",
   "panels": "env_panels",
   "door": "prop_blast_door",
   "cell": "item_power_cell",
   "gen": "prop_generator",
   "monitor": "prop_hologram_terminal"
 }
 for(const [n,k] of Object.entries(names))await compact(k,n)
 for(const [k,n] of Object.entries({'land_ocean_ice_2048':'earth','cloud_combined_2048':'cloud'}))
 await download('https://assets.science.nasa.gov/content/dam/science/esd/eo/content-feature/bluemarble/images/'+k+'.jpg',n+'.jpg')
 for(let k of ['metal_grate_rusty','rusty_metal_04']){
  const missing=['Diffuse','nor_gl','Rough'].filter(field=>!fs.existsSync(k+'_'+field+'.jpg'))
  if(!missing.length)continue
  const d=await fetch('https://api.polyhaven.com/files/'+k).then(r=>r.json())
  for(const field of missing)await download(d[field]['1k'].jpg.url,k+'_'+field+'.jpg')
 }
 // CREDITS.txt covers both chapters and is maintained with the source assets.
})()
