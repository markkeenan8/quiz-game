const bank=[
["Istanbul 2005","Name a Liverpool player who started the 2005 Champions League final.","Steven Gerrard|Jamie Carragher|Xabi Alonso","Jerzy Dudek|Luis García|Sami Hyypiä|John Arne Riise","Steve Finnan|Djimi Traoré|Harry Kewell|Milan Baroš"],
["Madrid 2019","Name a Liverpool player who started the 2019 Champions League final.","Mohamed Salah:mo salah|Sadio Mané|Virgil van Dijk:van dijk:vvd","Alisson Becker:alisson|Trent Alexander-Arnold:trent:taa|Jordan Henderson|Roberto Firmino","Joël Matip|Andy Robertson:andrew robertson|Fabinho|Georginio Wijnaldum:gini wijnaldum"],
["European nights","Name a club Liverpool beat in a European Cup or Champions League final through 2024.","AC Milan:milan|Tottenham Hotspur:spurs:tottenham","Real Madrid:madrid|AS Roma:roma","Borussia Mönchengladbach:gladbach:monchengladbach:borussia monchengladbach"],
["Premier League","Name a permanent Liverpool manager from the start of the Premier League through 2023/24.","Jürgen Klopp|Rafael Benítez:rafa benitez:rafa","Brendan Rodgers|Kenny Dalglish:king kenny|Gérard Houllier","Roy Hodgson|Roy Evans|Graeme Souness"],
["Anfield comeback","Name a Liverpool player who started the 4–0 win over Barcelona in 2019.","Divock Origi|Trent Alexander-Arnold:trent:taa|Virgil van Dijk:van dijk:vvd","Alisson Becker:alisson|Jordan Henderson|Sadio Mané|Andy Robertson:andrew robertson","Joël Matip|Fabinho|James Milner|Xherdan Shaqiri"],
["Cup classics","Name a Liverpool player who scored in the 2006 FA Cup final, including the shootout.","Steven Gerrard","Djibril Cissé","John Arne Riise|Dietmar Hamann:didi hamann"],
["European glory","Name a year Liverpool won the European Cup or Champions League through 2024.","2005:05|2019:19","1977:77|1984:84","1978:78|1981:81"],
["Paris 2022","Name a Liverpool starter in the 2022 Champions League final.","Mohamed Salah:mo salah|Sadio Mané|Virgil van Dijk:vvd:van dijk","Trent Alexander-Arnold:taa:trent|Alisson Becker:alisson|Jordan Henderson|Andy Robertson:andrew robertson","Luis Díaz|Ibrahima Konaté|Thiago Alcântara:thiago|Fabinho"],
["Six of the best","Name a city where Liverpool won a European Cup or Champions League final through 2024.","Istanbul|Madrid","Rome:roma|Paris","London:wembley"],
["Nine goals","Name a Liverpool player who scored in the 9–0 win over Bournemouth in 2022.","Roberto Firmino|Luis Díaz","Trent Alexander-Arnold:trent:taa|Virgil van Dijk:van dijk:vvd","Harvey Elliott|Fábio Carvalho"],
["Seven up","Name a Liverpool goalscorer in the 7–0 win over Manchester United in 2023.","Mohamed Salah:mo salah","Darwin Núñez:darwin|Cody Gakpo","Roberto Firmino:bobby"],
["Cardiff 2006","Name a Liverpool starter in the 2006 FA Cup final.","Steven Gerrard|Jamie Carragher|Xabi Alonso","Pepe Reina:jose reina|Peter Crouch|Djibril Cissé|John Arne Riise","Steve Finnan|Sami Hyypiä|Harry Kewell|Mohamed Sissoko:momo sissoko"],
["Dortmund 2001","Name a Liverpool player who scored in the 2001 UEFA Cup final against Alavés.","Steven Gerrard","Robbie Fowler|Gary McAllister","Markus Babbel"],
["Cup double","Name a Liverpool starter in the 2022 FA Cup final.","Mohamed Salah:mo salah|Sadio Mané|Virgil van Dijk:vvd:van dijk","Trent Alexander-Arnold:taa:trent|Alisson Becker:alisson|Jordan Henderson|Andy Robertson:andrew robertson","Luis Díaz|Ibrahima Konaté|Thiago Alcântara:thiago|Naby Keïta"]
]
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')
function play(s,a,day){
 const today=a.practice?'practice':day
 if(a.action==='start'&&(!s.game||s.game.day!==today||today==='practice'&&s.game.results.length===7)){
 if(today==='practice'&&s.game?.day===day)s.daily=s.game
 s.game=today===day&&s.daily?.day===day?s.daily:{day:today,timed:a.timed,seed:a.practice?Math.floor(Math.random()*bank.length):Math.floor(Date.parse(day)/86400000),results:[]}
 }
 const g=s.game
 const view={history:s.history,active:g?.day===day||s.daily?.day===day}
 if(!g||!a.action)return view
 const i=g.results.length,q=bank[(g.seed+i*5)%bank.length]
 let error=''
 if(i<7){
 if(!g.end&&['start','next'].includes(a.action))g.end=Date.now()+25000
 if(g.end&&a.index===i&&['guess','pass','timeout'].includes(a.action)){
 const expired=g.timed&&Date.now()>=g.end
 let result
 if(!expired&&a.action==='guess'){
 q.slice(2).forEach((list,j)=>list.split('|').forEach(entry=>{
 const [name,...aliases]=entry.split(':')
 if([name,...aliases,name.split(' ').pop()].map(norm).includes(norm(a.value)))result={name,x:j+1}
 }))
 if(!result)error='Not recognised. Try another answer.'
 }
 if(expired||a.action==='pass')result={name:expired?'Time up':'Passed',x:0}
 if(result){
 g.results.push({...result,topic:q[0],rare:q[4].split(/[|:]/)[0]})
 g.end=null
 if(i===6&&g.day!=='practice')s.history[g.day]=g.results.map(r=>r.x)
 }
 }
 }
 return {...view,...g,seed:undefined,question:g.end?q.slice(0,2):null,left:g.end-Date.now(),error}
}
module.exports=play
