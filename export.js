const fs=require('fs')
const file=fs.readFileSync('index.html','utf8')
.replace('art.webp','data:image/webp;base64,'+fs.readFileSync('art.webp').toString('base64'))
.replace(/async function api.*\n/,()=>fs.readFileSync('game.js','utf8').split('module.exports')[0]+`
offline=true
async function api(a){
 const state=JSON.parse(localStorage.kop||'{"history":{}}')
 const view=play(state,a,day())
 localStorage.kop=JSON.stringify(state)
 return view
}
`)
fs.writeFileSync(process.argv[2]||'KopIQ.html',file)
