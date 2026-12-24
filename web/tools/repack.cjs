const path=require('node:path')
const source=path.resolve(__dirname,'../../assets/source/web')
const {NodeIO}=require('@gltf-transform/core'),{dedup,prune,resample,weld,simplify,textureCompress,meshopt}=require('@gltf-transform/functions')
const {MeshoptEncoder,MeshoptDecoder,MeshoptSimplifier}=require('meshoptimizer'),sharp=require('sharp')
const {ALL_EXTENSIONS}=require('@gltf-transform/extensions')
const fs=require('fs')
async function run(){
 await Promise.all([MeshoptSimplifier.ready,MeshoptEncoder.ready,MeshoptDecoder.ready])
 const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder})
 for(const [file,name,r] of [[path.join(source,'clone.glb'),'suit',1],[path.join(source,'terrain','moon_rock_01.gltf'),'k_rock',.28],[path.join(source,'terrain','coastal_cliff_02.gltf'),'k_cliff',.016]]){
  const d=await io.read(file)
  if(r===1)await d.transform(prune({keepLeaves:true}),dedup(),resample({tolerance:.00001}))
  else await d.transform(weld(),simplify({simplifier:MeshoptSimplifier,ratio:r,error:.032}),textureCompress({encoder:sharp,resize:[768,768],targetFormat:'jpeg',quality:88}),prune())
  await d.transform(meshopt({encoder:MeshoptEncoder,level:'medium',quantizePosition:16,quantizeTexcoord:14}))
  let out=path.resolve(__dirname,'../assets',name+'.glb')
  await io.write(out,d)
  console.log(name,fs.statSync(out).size,d.getRoot().listMeshes().map(m=>m.listPrimitives().map(p=>p.getIndices().getCount()/3)))
 }
}
run()
