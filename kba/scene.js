const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(41,1,.04,60),renderer=new T.WebGLRenderer({antialias:true}),main=document.querySelector('main')
main.prepend(renderer.domElement);renderer.outputEncoding=T.sRGBEncoding
function resize(){let x=main.clientWidth,y=main.clientHeight;renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));renderer.setSize(x,y,false);cam.aspect=x/y;cam.updateProjectionMatrix()}
resize();window.onresize=resize
scene.background=new T.Color(0x224449);scene.fog=new T.FogExp2(0x224449,.11)
const sky=new T.HemisphereLight(0xc9eeff,0x826958,1.1),lamp=new T.PointLight(0xffac57,2.5,6),rim=new T.DirectionalLight(0xa7edff,1.8)
lamp.position.set(-1.6,2,1.2);rim.position.set(3,4,-4);scene.add(lamp,sky,rim)
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,12,9),hut=new T.Group(),grave=new T.Group()
scene.add(hut,grave)
function part(parent,color,x,y,z,u,v,d,geo=cube,glow=false){
let o=new T.Mesh(geo,glow?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color}));o.position.set(x,y,z);o.scale.set(u,v,d);parent.add(o);return o}
part(scene,0x273932,0,-.1,-5,40,.2,35)
part(scene,0x645749,0,.002,-6,2.5,.004,22)
part(scene,0xffe6aa,1.15,3.45,-6,.48,.48,.48,orb,true).material.fog=false
for(let j=0;j<36;j++){
let x=(j%2?1:-1)*(1.9+Math.random()*5),z=1-Math.random()*16
part(scene,0x251d1b,x,2,z,.24,5,.24).rotation.z=Math.sin(j)*.14
part(scene,0x102f24,x,4,z,1.9,1.5,1.8,orb)
part(scene,0x355640,x,.17,z,.6,.35,.6,orb)}
for(let j=0;j<8;j++){
let x=(j%2?1:-1)*1.35,z=-j*1.45-1
part(scene,0x271c12,x,.71,z,.09,1.42,.09)
part(scene,0xffbf69,x,1.47,z,.21,.36,.21,cube,true)
part(scene,0x251810,x,1.68,z,.34,.08,.34)
part(grave,0x686966,x*.66,.33,z,.32,.66,.18).rotation.z=.09*Math.cos(j)}
part(hut,0x713d28,0,1.45,-3,8,3,.5)
for(let x of [-2.3,0,2.3]){
part(hut,0x201910,x,1,-2.7,1.5,2.3,.2)
for(let k=-2;k<=2;k++)part(hut,0xffab51,x+k*.25,1.6,-2.57,.21,.73,.04,cube,true)}
part(hut,0x281a18,0,3,-3,9,.25,3).rotation.x=-.28
part(grave,0x33241e,-.88,2,-2,.76,4,.76)
for(let j=0;j<18;j++){let x=j*.2-1.7;part(grave,0x3d3021,x,3.5,-2,.03,1.5+Math.sin(j),.03);part(grave,0x213c2c,x,4,-2,1,.8,1,orb)}
const ring=part(grave,0xffcb43,.38,.18,.4,1,1,1,new T.TorusGeometry(.085,.017,8,32),true)
let models={},current=-1,focus=1.32,dist=2.5,cut=0
window.deliver=async(name,data)=>{
const bytes=await new Response(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
new GLTFLoader().parse(bytes,'',({scene:g})=>{
let root=new T.Group(),box=new T.Box3().setFromObject(g,true),mid=box.getCenter(new T.Vector3()),bones=[]
g.position.sub(new T.Vector3(mid.x,box.min.y,mid.z));root.add(g);root.scale.setScalar(1.78/(box.max.y-box.min.y))
g.traverse(o=>{if(o.isMesh){o.frustumCulled=false;if(o.material.name==='Top' && /malam/.test(name))o.material.color.setHex(name.startsWith('erwin')?0x073437:0x38101b)}
if(o.isBone&&['head','spine_03','lowerarm_l','jaw'].includes(o.name))bones.push([o,o.quaternion.clone()])})
let i=cast.indexOf(name);models[i]={root,bones};root.visible=i===current;scene.add(root)
})}
function show(ch,who,id){
let morning=[2,3,6].includes(ch)
hut.visible=[1,2,3,6].includes(ch);grave.visible=[4,5].includes(ch);ring.visible=ch===5
sky.intensity=morning?2:1;scene.background.setHex(morning?0xd5b486:0x214048);scene.fog.color.copy(scene.background)
current=({erwin:morning?7:0,gatot:morning?8:1,siti:2,harun:3,haryono:4,mbah:5,pocong:6,lagu:0,narator:ch===6?1:0})[who]
for(let i in models)if(models[i].root)models[i].root.visible=+i===current
if(!models[current]){models[current]={};let s=document.createElement('script');s.src=cast[current]+'.js';document.head.append(s)}
focus=id&&who!=='narator'?1.38:1.13;dist=id&&who!=='narator'?1.72:2.85;cut=performance.now()
}
function tick(now){
let t=now/1000,m=models[current],dt=(now-cut)/1000
if(m?.root){m.root.rotation.y=.15*Math.sin(t*.64)+(current%2?.17:-.17);m.root.position.y=current===6?.09*Math.abs(Math.sin(t*4)):0
for(let [b,q] of m.bones){b.quaternion.copy(q);if(b.name==='head')b.rotateY(.11*Math.sin(t*1.4));else if(b.name==='jaw')b.rotateX(audio.paused?0:.1*Math.abs(Math.sin(14*t)));else b.rotateX(b.name==='lowerarm_l'?-.38+.18*Math.sin(t*2):.021*Math.sin(t*2))}}
cam.position.set(.21*Math.sin(t*.32),1.55,dist+.35*Math.exp(-dt*1.6));cam.lookAt(0,focus-.17,0);lamp.intensity=2.45+.13*Math.sin(t*8);ring.rotation.y=t;renderer.render(scene,cam);requestAnimationFrame(tick)}
requestAnimationFrame(tick)