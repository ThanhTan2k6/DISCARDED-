const fs=require('node:fs'),path=require('node:path')
const esbuild=require('esbuild')
require('./check-assets.cjs')
const root=path.resolve(__dirname,'..'),out=process.argv[2]?path.resolve(process.argv[2]):path.resolve(root,'build/web')
const read=f=>fs.readFileSync(path.join(root,f),'utf8')
const write=(f,data)=>fs.writeFileSync(path.join(out,f),data)
const assets=fs.readdirSync(path.join(root,'assets')).filter(f=>f!=='clone.glb'&&/\.(glb|jpg)$/.test(f))
const bag={}
fs.mkdirSync(path.join(out,'media'),{recursive:true})
for(const name of assets){
 const bytes=fs.readFileSync(path.join(root,'assets',name))
 const id=require('node:crypto').createHash('sha256').update(bytes).digest('hex').slice(0,10)
 bag[name]='media/'+id+'-'+name
 write(bag[name],bytes)
}
const main=read('src/main.js')
const js=esbuild.buildSync({absWorkingDir:root,stdin:{contents:main,resolveDir:path.join(root,'src'),sourcefile:'main.js'},bundle:true,write:false,minify:true,target:'es2021',legalComments:'inline'}).outputFiles[0].text
const html=read('src/page.html')
 .replace('<head>','<head><meta name="robots" content="noindex,nofollow,noarchive"><meta name="referrer" content="no-referrer"><meta name="description" content="DISCARDED · v0.3 · Vanguard-07 &amp; Kepler-B. Dùng A/D để di chuyển, Space để nhảy, E để tương tác, Q để quét.">')
 .replace('/*ASSETS*/',()=>JSON.stringify(bag))
 .replace('<script>/*CODE*/</script>','<script src="game.js"></script>')
write('index.html',html)
write('game.js',js)
write('CREDITS.txt',read('CREDITS.txt'))
for(const [key,f] of Object.entries(bag))if(!fs.readFileSync(path.join(out,f)).equals(fs.readFileSync(path.join(root,'assets',key))))throw Error(f)
if(/127\.0\.0\.1|localhost:|[A-Z]:\\Users\\/i.test(js+html))throw Error("Local dependency")
console.log('WebGL files verified:', assets.length, 'assets + index + game + credits')
