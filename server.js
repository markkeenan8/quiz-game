const {DatabaseSync}=require('node:sqlite'),fs=require('fs'),http=require('http')
const db=new DatabaseSync('quiz.db')
db.exec('CREATE TABLE IF NOT EXISTS players(id TEXT PRIMARY KEY,data TEXT)')
const play=require('./game')
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 if(req.url==='/'||req.url==='/art.webp'){
 res.setHeader('Content-Type',req.url==='/'?'text/html; charset=utf-8':'image/webp')
 return res.end(fs.readFileSync(req.url==='/'?'index.html':'art.webp'))
 }
 if(req.url!='/api'||req.headers['content-type']!=='application/json')return res.writeHead(404).end()
 try{
 let body=''
 for await(const b of req){body+=b;if(body.length>1024)throw Error()}
 const a=JSON.parse(body),cookie=req.headers.cookie?.match(/(?:^|; )guest=([a-f0-9-]{36})/)?.[1]
 const row=cookie&&db.prepare('SELECT data FROM players WHERE id=?').get(cookie)
 const id=row?cookie:crypto.randomUUID()
 if(!row)res.setHeader('Set-Cookie','guest='+id+'; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000')
 const s=row?JSON.parse(row.data):{history:{}}
 const v=play(s,a,new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/London'}))
 db.prepare('INSERT OR REPLACE INTO players VALUES (?,?)').run(id,JSON.stringify(s))
 res.end(JSON.stringify(v))
 }catch{res.writeHead(400).end()}
}).listen(3000,'0.0.0.0')
