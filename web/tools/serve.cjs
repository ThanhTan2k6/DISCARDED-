const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
http.createServer((req,res)=>{
 const file=path.resolve(__dirname,'../build/DISCARDED.html')
 if(req.url.split('?')[0]!=='/'||!fs.existsSync(file)){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Cache-Control':'no-store','Content-Type':'text/html; charset=utf-8','Content-Length':fs.statSync(file).size})
 fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)
}).listen(57409,'127.0.0.1',()=>console.log('http://127.0.0.1:57409/'))
