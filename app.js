const projects=[
['Mindscribe','2026 · React Native / Node.js','#9854fe','I designed a journaling app with my team so people can capture thoughts quickly, sync entries across devices and get reminders based on context.'],
['Clario','2025 · React / FastAPI / SQLite','#04acc9','Our four-person team built a study planner. I used cosine similarity to recommend books for difficult topics and helped build the React interface.'],
['AutoBot','2025 · Conversational AI','#5970fd','I designed the conversation flow, prompts and response layouts for a showroom chatbot that compares vehicles, prices and availability.'],
['Lumora','2025 · Telehealth / UI design','#bb68ed','I led interface design for a mental health platform that helps people connect with doctors from home, with privacy in mind.'],
['Crop production','2025 – 26 · Machine learning','#4eabff','During my internship I built a model to estimate yearly crop production using rainfall and other agricultural variables.']]
projects.forEach(([name,tag,color,description],i)=>{
 const el=document.createElement('article')
 if(i<2)el.className='wide'
 const art=[
 '<g transform="rotate(-12 150 80)"><rect x="98" y="18" width="104" height="119" rx="10" fill="url(#g0)"/><path d="M115 20V135M130 49H180M130 61H168M130 73H156"/><path d="M145 111L153 90 215 28Q229 20 229 41L167 103Z" fill="#22113b"/><path d="M153 90L167 103M203 41L216 54"/></g>',
 '<path d="M46 47Q95 29 150 59Q206 29 254 47V128Q195 114 150 140Q102 114 46 128Z" fill="url(#g1)"/><path d="M150 59V140M65 67Q95 58 131 77M65 85Q95 76 131 95M65 103Q95 94 131 113"/><rect x="172" y="17" width="71" height="74" rx="9" fill="#14274f"/><path d="M172 39H243M188 10V25M227 10V25M189 61L201 72 225 50"/>',
 '<path d="M28 112L38 86 79 76 117 50H180L214 75 259 82 277 103 270 114H28Z" fill="url(#g2)"/><path d="M90 75L120 55H176L202 75Z" fill="#241624"/><path d="M149 56V75M243 89L265 94"/><circle cx="78" cy="111" r="19" fill="#151222"/><circle cx="226" cy="111" r="19" fill="#151222"/><circle cx="78" cy="111" r="8"/><circle cx="226" cy="111" r="8"/><path d="M204 15H267V47H232L215 58V47H204Z" fill="#281626"/><path d="M218 31H253"/>',
 '<path d="M150 137C-6 37 111 -11 150 44C189 -11 306 37 150 137Z" fill="url(#g3)"/><path stroke-width="4" d="M42 80H120L135 54 154 106 172 70 181 80H258"/>',
 '<circle cx="207" cy="64" r="32" fill="url(#g4)"/><path d="M0 113Q78 63 175 110T320 110V160H0Z" fill="#32182f"/><path d="M0 151Q170 64 300 98M80 160Q168 93 300 112M178 160Q240 116 300 123"/><path d="M114 103V58Q67 69 61 22Q112 21 114 58Q120 13 168 15Q164 58 114 58" fill="url(#g4)"/>'
 ]
 el.innerHTML='<div class="art" style="--c:'+color+'"><svg aria-hidden="true" viewBox="0 0 300 155" fill="none" stroke="#fff" stroke-opacity=".86" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><defs><linearGradient id="g'+i+'" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="'+color+'"/><stop offset="1" stop-color="#17132d"/></linearGradient></defs>'+art[i]+'</svg></div><small>'+tag+'</small><h3>'+name+'</h3><p>'+description+'</p>'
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
