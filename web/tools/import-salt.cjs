const path=require('node:path'),sharp=require('sharp')
const textures=path.resolve(__dirname,'../../assets/source/web/terrain/textures')
const assets=path.resolve(__dirname,'../assets')

// The original Poly Haven 1K files are tracked in LFS, including the mesh buffers.
async function imp(k,name){
 for(const channel of ['diff','nor_gl']){
  const input=path.join(textures,k+'_'+channel+'_1k.jpg')
  const output=path.join(assets,'k_'+name+(channel==='nor_gl'?'_nor_gl':'')+'.jpg')
  await sharp(input).jpeg({quality:87,chromaSubsampling:'4:4:4'}).toFile(output)
 }
 console.log(k,'OK')
}
Promise.all([imp('snow_04','salt'),imp('mud_cracked_dry_03','cracks')])
