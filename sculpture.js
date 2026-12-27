const sky=document.querySelector('#sky'),galaxy=document.querySelector('figure canvas')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let play=!motion.matches,time=0,angle=0,tilt=.43,last=0,drag=false
const pause=document.querySelector('#pause')
function label(){pause.textContent=play?'Ⅱ Pause motion':'▷ Play motion'}
pause.onclick=()=>{play=!play;label();render()}
label()
const rnd=Math.random
function glow(color){
 const img=document.createElement('canvas');img.width=img.height=96
 const c=img.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48)
 for(const [r,a] of [[0,1],[.09,.87],[.26,.35],[.6,.08],[1,0]])g.addColorStop(r,'rgba('+color+','+a+')')
 c.fillStyle=g;c.fillRect(0,0,96,96);return img
}
const dust=['119,144,255','177,113,255','255,187,139','237,247,255'].map(glow)
const points=Array.from({length:12000},(_,i)=>{
 const r=Math.pow(rnd(),1.22),a=(i%4)*Math.PI/2+5*r+(rnd()+rnd()-1)*1.1
 return [Math.cos(a)*r,Math.sin(a)*r,(rnd()+rnd()-1)*(.12-.08*r),rnd()<.17?3:r<.23?2:i%2,rnd()**4]
})
const stars=Array.from({length:650},()=>[rnd(),rnd(),rnd()])
function resize(){
 for(const el of [sky,galaxy]){
 const d=Math.min(devicePixelRatio,1.5)
 el.width=el.clientWidth*d;el.height=el.clientHeight*d
 }
 render()
}
function render(){
 const b=sky.getContext('2d'),w=sky.width,h=sky.height
 b.clearRect(0,0,w,h)
 for(const [x,y,z] of stars){
 const depth=1/(2.3-((z+time*.009)%1)*1.55)
 const sx=w*(.5+(x-.5)*depth*2),sy=(h*(1.5+(y-.5)*depth*2)-(play?scrollY*.1*depth:0)+h*5)%h
 b.fillStyle='rgba(190,207,255,'+(.52*depth)+')';b.fillRect(sx,sy,depth*1.8,depth*1.8)
 }
 if(play)for(let i=0;i<3;i++){
 const t=(time*.18+i*.33)%1,x=w*(.98-i*.28)-t*h*1.2,y=h*(t*1.8-.3)
 const g=b.createLinearGradient(x,y,x+95,y-142)
 g.addColorStop(0,'#d9eaff');g.addColorStop(1,'#537aff00')
 b.strokeStyle=g;b.beginPath();b.moveTo(x,y);b.lineTo(x+95,y-142);b.stroke();b.drawImage(dust[0],x-10,y-10,20,20)
 }
 if(galaxy.getBoundingClientRect().bottom<0)return
 const c=galaxy.getContext('2d'),s=galaxy.width
 c.clearRect(0,0,s,s);c.save();c.translate(s*.5,s*.5);c.rotate(-.43);c.scale(s*.46,s*.46)
 c.globalCompositeOperation='lighter'
 const co=Math.cos(angle),si=Math.sin(angle)
 for(const [x,y,z,col,v] of points){
 const X=x*co-y*si,Y=x*si+y*co,k=1/(1-.28*Y),size=(.009+v*.036)*k
 c.globalAlpha=.34+v*.6;c.drawImage(dust[col],X*k-size/2,(Y*tilt+z)*k-size/2,size,size)
 }
 c.globalAlpha=.8;c.scale(1,.62);c.drawImage(dust[2],-.47,-.47,.94,.94);c.drawImage(dust[3],-.2,-.2,.4,.4);c.restore()
}
galaxy.onpointerdown=e=>{drag=true;galaxy.setPointerCapture(e.pointerId)}
galaxy.onlostpointercapture=()=>drag=false
galaxy.onpointermove=e=>{if(drag){angle+=e.movementX*.012;tilt=Math.max(.2,Math.min(.87,tilt+e.movementY*.004));render()}}
function frame(t){
 if(play&&t-last>40){const dt=Math.min(80,t-last)/1000;last=t;time+=dt;if(!drag)angle+=dt*.09;render()}
 requestAnimationFrame(frame)
}
addEventListener('resize',resize);resize();frame(0)
document.addEventListener('pointermove',e=>{
 if(!play||e.pointerType!=='mouse')return
 const a=e.target.closest('article,form,details')
 if(!a)return
 const r=a.getBoundingClientRect()
 a.style.transform='perspective(900px) rotateX('+(0.5-(e.clientY-r.top)/r.height)*7+'deg) rotateY('+((e.clientX-r.left)/r.width-.5)*8+'deg)'
 a.onpointerleave=()=>a.style.transform=''
})
const form=document.querySelector('form')
form.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(form)
 const body=[...data].filter(([k,v])=>v.trim()).map(([k,v])=>k+': '+v.trim()).join('\n')
 const draft=form.querySelector('#draft'),box=draft.querySelector('textarea'),copy=draft.querySelector('button')
 box.value=body
 draft.hidden=false
 draft.querySelector('a').href='mailto:banshikachowdhuryb@gmail.com?subject=Portfolio%20inquiry&body='+encodeURIComponent(body)
 copy.textContent='Copy draft'
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(body);copy.textContent='Copied'}
  catch{box.select();copy.textContent='Use your device’s copy command'}
 }
 draft.scrollIntoView({block:'nearest'})
}
form.oninput=()=>document.querySelector('#draft').hidden=true
