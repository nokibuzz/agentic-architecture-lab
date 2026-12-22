const http=require('node:http'),fs=require('node:fs')
const files=['index.html','app.js','lab.js','challenge.js','course.js','style.css']
http.createServer((req,res)=>{
 const file=req.url==='/'?'index.html':req.url.slice(1)
 if(!files.includes(file)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({'html':'text/html','css':'text/css','js':'text/javascript'})[file.split('.')[1]]+'; charset=utf-8')
 fs.createReadStream(__dirname+'/'+file).pipe(res)
}).listen(4174,'127.0.0.1',()=>console.log('http://127.0.0.1:4174'))
