const sky=document.querySelector('#sky'),ctx=sky.getContext('2d'),model=document.querySelector('#model'),pause=document.querySelector('#pause')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let play=!reduced.matches,angle=0,pitch=0,turn=0,drag=false,time=0,last=0,W,H,origin,diam
const {sin,cos,exp,abs,PI}=Math
let seed=413
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const nodes=[],edges=[],field=[]
// Sample facial contours in three dimensions, from chin to crown.
for(let j=0;j<=104;j++){
 const v=(j/104-.5)*3.09,y=sin(v),r=cos(v)
 for(let i=0;i<=128;i++){
  const a=(i/128-.5)*PI*1.32,x=sin(a)*r*.77*(1-.28*Math.max(0,y))
  const bump=(cx,cy,sx,sy)=>exp(-(((abs(x)-cx)/sx)**2+((y-cy)/sy)**2))
  const eye=bump(.29,-.068,.16,.044)
  const z=r*.84*cos(a)+Math.max(0,cos(a))*(
    .19*bump(0,.04,.092,.31)+.21*bump(0,.193,.105,.082)+.079*bump(.105,.22,.067,.039)
   -.15*bump(.28,-.07,.20,.118)+.088*bump(.29,-.202,.23,.065)+.083*bump(.39,.12,.218,.16)
   +.105*bump(0,.45,.29,.16)+.069*bump(.06,.418,.144,.035)+.077*bump(0,.494,.158,.042)
   -.05*bump(0,.454,.18,.014)+.167*bump(0,.718,.22,.13))
  const k=nodes.length
  nodes.push({x,y,z,eye,light:rand(),a})
  if(i&&j&&rand()<.16)edges.push([k,k-1],[k,k-129],[k-1,k-129])
  if(i>5&&j>4&&rand()<.022)edges.push([k,k-521])
 }
}
for(let i=0;i<280;i++)field.push({x:rand(),y:rand(),z:rand(),phase:rand()*6.28})
const links=[]
for(let i=0;i<field.length;i++)for(let j=0;j<i;j++){
 const p=field[i],q=field[j]
 if(Math.hypot(p.x-q.x,p.y-q.y,(p.z-q.z)*.22)<.105)links.push([p,q])
}
function resize(){
 W=innerWidth;H=innerHeight
 const d=Math.min(devicePixelRatio,1.6)
 sky.width=W*d;sky.height=H*d;ctx.setTransform(d,0,0,d,0,0)
 const box=model.getBoundingClientRect()
 origin=[box.x+box.width/2,box.y+scrollY+box.height/2];diam=Math.min(box.width*1.15,box.height)*.46
 render()
}
function stroke(p,q){ctx.moveTo(p.u,p.v);ctx.lineTo(q.u,q.v)}
function render(){
 const c=ctx
 c.clearRect(0,0,W,H)
 const progress=Math.min(1,scrollY/(H*.78)),fade=1-.77*progress
 const cx=origin[0]+(W*.5-origin[0])*progress,cy=origin[1]+(H*.5-origin[1])*progress
 const s=diam*(1-progress)+Math.min(H*.57,W*.55)*progress
 for(const p of field){
  const depth=1/(1.28-p.z*.52)
  p.u=W*(.5+(p.x-.5)*depth*1.35)+20*sin(p.phase+time*.24)+turn*p.z*32
  p.v=H*(.5+(p.y-.5)*depth*1.35)+23*cos(p.phase+time*.18)-p.z*progress*45
 }
 c.beginPath();for(const [p,q] of links)stroke(p,q)
 c.lineWidth=.65;c.strokeStyle='#45dace36';c.stroke()
 c.fillStyle='#78ffe995'
 for(const p of field)c.fillRect(p.u,p.v,1+p.z*1.8,1+p.z*1.8)
 for(let i=0;i<links.length;i+=9){
  const [p,q]=links[i],t=(time*.28+p.phase)%1
  c.fillRect(p.u+(q.u-p.u)*t,p.v+(q.v-p.v)*t,2,2)
 }
 c.save();c.translate(cx,cy)
 c.globalAlpha=fade
 const g=c.createRadialGradient(0,0,0,0,0,s*1.3)
 g.addColorStop(0,'#031819');g.addColorStop(.60,'#032121');g.addColorStop(1,'#03212100')
 c.fillStyle=g;c.fillRect(-s*1.3,-s*1.3,2.6*s,2.6*s)
 for(let j=0;j<2;j++){
  c.beginPath();c.setLineDash(j?[1,7]:[40,18,1,5]);c.arc(0,0,s*(1.04+j*.04),time*.08,time*.08+2*PI)
  c.strokeStyle='#65ffe966';c.stroke()
 }
 c.setLineDash([])
 const yaw=angle-.48+.19*sin(time*.48)+turn*.32+progress*1.7,tilt=pitch+.06*cos(time*.56)
 const a=sin(yaw),b=cos(yaw),l=sin(tilt),m=cos(tilt)
 for(const p of nodes){
  const z=p.z*b-p.x*a,depth=z*m+p.y*l,k=s/(1-depth*.16)
  p.u=(p.x*b+p.z*a)*k;p.v=(p.y*m-z*l)*k;p.d=depth
 }
 c.beginPath()
 for(const [i,j] of edges)if(nodes[i].d>.04)stroke(nodes[i],nodes[j])
 c.strokeStyle='#6cffe959';c.lineWidth=.65;c.stroke()
 for(const p of nodes){
  if(p.d<-.06)continue
  const pulse=Math.max(0,cos(p.y*7-time*2+p.x*2))**18
  c.globalAlpha=fade*Math.min(1,(.13+p.light*.73+pulse*.44+p.eye*1.8)*(.55+p.d*.7))
  c.fillStyle=p.eye>.29||p.light>.955?'#ecffff':p.x<-.18?'#64d8ff':'#62ffcf'
  const size=(.65+p.light*.8+p.eye*2+pulse*.36)*Math.min(1.3,s/175)
  c.fillRect(p.u,p.v,size,size)
 }
 c.restore()
}
function label(){pause.textContent=play?'Ⅱ Pause motion':'▷ Play motion'}
label();pause.onclick=()=>{play=!play;label();render()}
model.onpointerdown=e=>{drag=true;model.setPointerCapture(e.pointerId)}
model.onlostpointercapture=()=>drag=false
addEventListener('pointermove',e=>{
 if(drag){angle+=e.movementX*.01;pitch=Math.max(-.55,Math.min(.55,pitch+e.movementY*.006));render()}
 else if(play)turn=e.clientX/W-.5
})
function frame(t){
 if(play&&t-last>40){time+=Math.min(80,t-last)/1000;last=t;render()}
 requestAnimationFrame(frame)
}
addEventListener('resize',resize);addEventListener('scroll',()=>{if(!play)render()},{passive:true})
resize();frame(0)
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
