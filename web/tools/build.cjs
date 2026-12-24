const fs=require('fs'),path=require('path')
const esbuild=require('esbuild')
require('./check-assets.cjs')
process.chdir(__dirname+'/..')
fs.mkdirSync('build',{recursive:true})
const html=fs.readFileSync('src/page.html','utf8')
const js=esbuild.buildSync({absWorkingDir:process.cwd(),entryPoints:['./src/main.js'],bundle:true,write:false,minify:true,target:'es2021',legalComments:'inline'}).outputFiles[0].text
let bag={}
for(const f of fs.readdirSync('assets')){
 if(f==='clone.glb'||!(/\.(glb|jpg)$/.test(f)))continue
 let m=f.endsWith('.glb')?'model/gltf-binary':'image/jpeg'
 bag[f]='data:'+m+';base64,'+fs.readFileSync('assets/'+f).toString('base64')
}
let app=html.replace('/*ASSETS*/',()=>JSON.stringify(bag)).replace('/*CODE*/',()=>js.replaceAll('</script','<\\/script'))
app+='\n<!-- '+fs.readFileSync('CREDITS.txt','utf8').replaceAll('--','−−')+' -->'
fs.writeFileSync('build/DISCARDED.html',app)
console.log('DISCARDED',app.length)
