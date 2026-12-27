function sculpture(){
 const canvas=document.querySelector('canvas'), T=THREE
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(33,1,.1,100)
 camera.position.z=9
 const env=document.createElement('canvas');env.width=1024;env.height=512
 const c=env.getContext('2d'),g=c.createLinearGradient(0,0,0,512)
 ;['#fff','#cabaff','#2855ff','#131039','#ffffff','#ece4ff','#2449dc','#090425','#815cff','#fff'].forEach((v,i)=>g.addColorStop(i/9,v))
 c.fillStyle=g;c.fillRect(0,0,1024,512)
 for(const x of [40,440,710]){
 c.fillStyle='white';c.fillRect(x,90,85,220);c.fillStyle='#0e0243';c.fillRect(x+90,50,50,360)}
 const map=new T.CanvasTexture(env);map.mapping=T.EquirectangularReflectionMapping;map.colorSpace=T.SRGBColorSpace
 scene.environment=map
 const geo=new T.TorusKnotGeometry(1.14,.49,1080,64,2,3)
 const {position:p,normal:n}=geo.attributes
 for(let i=0;i<p.count;i++){
 const a=.015*Math.cos(Math.floor(i/65)*Math.PI/3)
 p.setXYZ(i,p.getX(i)+a*n.getX(i),p.getY(i)+a*n.getY(i),p.getZ(i)+a*n.getZ(i))}
 geo.computeVertexNormals()
 const shape=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xaacaff,metalness:1,roughness:.22}))
 scene.add(shape);shape.rotation.set(.4,-.35,.5)
 function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
 camera.aspect=canvas.clientWidth/canvas.clientHeight;camera.updateProjectionMatrix();draw()}
 function draw(){renderer.render(scene,camera)}
 new ResizeObserver(resize).observe(canvas);resize()
 let drag=false,last=0
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=true}
 canvas.onlostpointercapture=()=>drag=false
 canvas.onpointermove=e=>{if(drag){shape.rotation.y+=e.movementX*.01;shape.rotation.x+=e.movementY*.01;draw()}}
 const button=document.querySelector('#pause')
 let play=!matchMedia('(prefers-reduced-motion: reduce)').matches
 function update(){button.textContent=play?'Ⅱ  Pause':'▷  Play'}
 button.onclick=()=>{play=!play;update()};update()
 function frame(t){if(play&&!drag&&t-last>32){shape.rotation.y+=Math.min(t-last,60)*.00022;draw();last=t}requestAnimationFrame(frame)}
 frame(0)
}
try{sculpture()}catch{document.querySelector('figure').classList.add('fallback')}
