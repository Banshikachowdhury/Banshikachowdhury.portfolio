const projects=[
['Mindscribe','2026 · React Native / Node.js','#9350ff','I designed a journaling app with my team so people can capture thoughts quickly, sync entries across devices and get reminders based on context.'],
['Clario','2025 · React / FastAPI / SQLite','#1676ff','Our four-person team built a study planner. I used cosine similarity to recommend books for difficult topics and helped build the React interface.'],
['AutoBot','2025 · Conversational AI','#f89334','I designed the conversation flow, prompts and response layouts for a showroom chatbot that compares vehicles, prices and availability.'],
['Lumora','2025 · Telehealth / UI design','#20bba0','I led interface design for a mental health platform that helps people connect with doctors from home, with privacy in mind.'],
['Crop production','2025 – 26 · Machine learning','#ee647e','During my internship I built a model to estimate yearly crop production using rainfall and other agricultural variables.']]
projects.forEach(([name,tag,color,description],i)=>{
 const el=document.createElement('article')
 if(i<2)el.className='wide'
 let lines=''
 for(let j=0;j<30;j++){
 const t=j/29
 if(i===1||i===4)lines+='<rect x="'+(12+j*9.5)+'" y="'+(125-(30+27*Math.sin(j*.36+i)+t*53))+'" width="5" height="'+(30+27*Math.sin(j*.36+i)+t*53)+'" rx="2" />'
 else if(i===2)lines+='<ellipse cx="150" cy="79" rx="'+(25+j*2)+'" ry="36" transform="rotate('+j*3+' 150 79)"/>'
 else lines+='<path d="M-25 '+(80+j)+' C60 '+(-90+t*260)+' 170 '+(300-t*330)+' 325 '+(40+j*2)+'"/>'
 }
 el.innerHTML='<div class="art" style="--c:'+color+'"><svg aria-hidden="true" viewBox="0 0 300 155" fill="'+([1,4].includes(i)?color:'none')+'" stroke="#fff" stroke-opacity=".53" stroke-width=".8">'+lines+'</svg></div><small>'+tag+'</small><h3>'+name+'</h3><p>'+description+'</p>'
 document.querySelector('#cards').append(el)
})
const user='Banshikachowdhury', descriptions={vital_score:'A heart disease risk classification project with patient and clinician views.',upskillcampus:'Agricultural data preparation and a random forest model for crop production.'}
function drawRepos(rows){
 const grid=document.querySelector('#repos')
 const items=rows.filter(r=>/^[\w.-]+$/.test(r.name)&&![user.toLowerCase(),user.toLowerCase()+'.portfolio'].includes(r.name.toLowerCase()))
 if(!items.length)return
 grid.replaceChildren()
 for(const r of items){
 const card=document.createElement('article')
 card.innerHTML='<small></small><h3><a></a></h3><p></p>'
 card.querySelector('small').textContent=r.language||'Repository'
 const a=card.querySelector('a')
 a.href='https://github.com/'+user+'/'+r.name
 a.textContent=r.name+' ↗'
 card.querySelector('p').textContent=r.description||descriptions[r.name]||'View project on GitHub'
 grid.append(card)
 }
}
drawRepos([{name:'vital_score',language:'JavaScript'},{name:'upskillcampus',language:'Python'}])
async function sync(){
 let rows=[]
 for(let page=1;;page++){
 const res=await fetch('https://api.github.com/users/'+user+'/repos?sort=pushed&per_page=100&page='+page)
 if(!res.ok)return
 const list=await res.json()
 rows=rows.concat(list)
 if(list.length<100)break
 }
 drawRepos(rows)
}
sync().catch(()=>{})
setInterval(()=>{if(!document.hidden)sync().catch(()=>{})},900000)
fetch('posts.json').then(r=>r.json()).then(rows=>{
 for(const row of rows){
 const a=document.createElement('a')
 a.href=row.url
 if(a.protocol!=='https:'||!/(^|\.)linkedin\.com$/.test(a.hostname))continue
 a.textContent=row.text+' ↗'
 document.querySelector('#posts').append(a)
 }
}).catch(()=>{})
