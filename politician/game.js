'use strict'
const $=id=>document.getElementById(id),T=THREE,V=T.Vector3,Q=T.Quaternion,pi=Math.PI
const candidates=[
 ['jowi','Jowi','Buruh harian dengan kemeja tambalan. Ia ingin membuktikan bahwa warga biasa bisa memimpin kota.','Dana awal Rp42 jt. Kerja lapangan hemat Rp1 jt; dana oligarki simulasi lebih besar (Rp23–33 jt).','#d9442d'],
 ['kang_didi','Kang Didi','Pengurus balai warga bersorban putih. Ia terbiasa mendengar keluhan dari kampung ke kampung.','Dana awal Rp42 jt. Bonus popularitas +1,5 poin game, risiko reputasi 25%; beberapa kegiatan didanai warga.','#128375'],
 ['wowi','Wowi','Ketua koperasi bertubuh besar dan mudah naik pitam. Ia berjanji membuka lapangan kerja baru.','Dana awal Rp60 jt, terbesar. Interaksi video bertambah 30%.','#4561ae']]
const tasks=[
 ['Pencitraan',2,3,'Alun-alun','Menyapa warga di depan kamera.',0],
 ['Pasang spanduk',3,4,'Simpang kota','Membentangkan slogan kampanye.',0],
 ['Bagi bansos',6,7,'Balai warga','Menyerahkan paket kebutuhan pokok.',1],
 ['Mobil nasional Esempe',9,10,'Pameran otomotif','Memperlihatkan prototipe mobil nasional Esempe.',0],
 ['ULTI: Masuk gorong-gorong',4,5,'Saluran timur','ULTI Jowi: bonus 6 poin dukungan game, cooldown 2 hari.',4],
 ['Bersihkan sampah',3,5,'Taman kota','Memungut sampah di taman.',3],
 ['Masuk ke kali',5,6,'Kali Sagara','Memeriksa pencemaran sungai.',2],
 ['Jadi petani',4,6,'Sawah utara','Berjalan ke sawah dan mencabut gulma bersama petani.',0]]
// Each neighborhood offers a volunteer visit and a funded response.
tasks.push(
 ['Dengar keluhan',0,3,'Kampung Muara','Air bersih sulit didapat. Dengarkan warga yang mengantre di keran umum.',2],
 ['Kirim air bersih',5,7,'Kampung Muara','Sewa tangki air untuk mengisi tandon bersama.',0],
 ['Ronda bersama',0,3,'Kampung Jati','Lampu gang mati. Temani warga ronda malam ini.',0],
 ['Pasang lampu',4,6,'Kampung Jati','Beli lampu dan bayar teknisi untuk menerangi gang.',0],
 ['Bantu kelas baca',0,4,'Kampung Anyam','Anak-anak kekurangan buku. Bantu relawan mengajar dengan buku pinjaman.',0],
 ['Isi rak buku',3,5,'Kampung Anyam','Beli buku bekas layak baca untuk ruang belajar warga.',0]
)
tasks.push(['Makan gratis',6,7,'Dapur warga','Uji makan siang dengan dapur lokal.',0],['Sekolah gratis',7,8,'Balai belajar','Buka kelas tanpa pungutan.',0])
tasks.push(...skills)
// A report describes the problem. The player decides what to do.
const cases=[
 ['Air tak kunjung surut','Hujan reda sejak subuh, tapi air di Gang Timur masih setinggi lutut. Dari mulut saluran terdengar air tertahan.',{
  4:'Jowi menemukan sumbatan di tikungan saluran. Tim kota kini tahu bagian mana yang perlu dibersihkan.',
  5:'Sampah di mulut saluran terangkat. Aliran mulai lancar, tetapi gang masih tergenang.',
  2:'Keluarga yang terjebak mendapat bahan pokok. Penyebab banjir masih harus dicari.',
  6:'Bekas luapan di tepi kali membantu petugas melacak arah air.',
  9:'Pengungsi mendapat air bersih sementara sumur mereka terendam.'}],
 ['Harga beras melonjak','Harga beras naik dua kali dalam sepekan. Beberapa keluarga mulai mengurangi porsi makan.',{
  2:'Persediaan beras keluarga bertambah untuk beberapa hari.',14:'Dapur warga menyediakan makan siang bagi keluarga terdampak.',7:'Petani menjelaskan mengapa pasokan beras menipis.',8:'Keluhan warga membantu mendata keluarga yang paling terdesak.'}],
 ['Bengkel sepi pesanan','Tiga bengkel kehilangan pelanggan. Murid magang khawatir tak punya tempat bekerja setelah lulus.',{
  3:'Pemilik bengkel mendapat kesempatan menawarkan suku cadang lokal.',15:'Kelas tanpa biaya memberi mekanik muda kesempatan belajar.',0:'Pemilik bengkel menyampaikan kebutuhan mereka langsung kepada calon.'}],
 ['Panen terancam gagal','Sawah di ujung desa mengering padahal air di hulu melimpah. Petani curiga ada penyumbatan.',{
  7:'Petani menunjukkan petak sawah yang tak teraliri air.',4:'Jowi menemukan endapan lumpur di saluran irigasi bawah jalan.',6:'Penelusuran kali memperlihatkan lokasi aliran yang menyempit.',5:'Sampah di pintu irigasi terangkat.'}],
 ['Antrean di keran umum','Air sumur berubah keruh. Warga harus mengantre dua jam sebelum berangkat kerja.',{
  8:'Warga menandai sumur yang tercemar pada peta kampung.',9:'Tandon terisi dan antrean berkurang sementara.',6:'Pemeriksaan kali memberi petunjuk sumber pencemaran.',4:'Jowi menemukan aliran limbah di saluran dekat sumur. Air masih perlu diuji.'}],
 ['Gang gelap selepas magrib','Dua lampu jalan rusak. Pedagang yang pulang malam harus memutar jauh.',{
  10:'Warga pulang ditemani regu ronda. Lampu masih rusak.',11:'Gang kembali terang dan pedagang bisa melewati jalur biasa.',1:'Petunjuk jalur alternatif terpasang, tetapi gang tetap gelap.'}],
 ['Bangku kelas kosong','Buku pelajaran makin mahal. Sejumlah anak terpaksa belajar bergantian di rumah.',{
  12:'Relawan membuka sesi belajar bersama.',13:'Anak-anak kini bisa meminjam buku.',15:'Kelas gratis mengurangi beban keluarga.',2:'Bantuan meringankan pengeluaran keluarga, meski buku masih kurang.'}],
 ['Anak datang tanpa sarapan','Guru melaporkan murid sulit berkonsentrasi sampai siang karena belum makan.',{
  14:'Murid mendapat makanan sebelum pelajaran berikutnya.',2:'Paket pangan membantu keluarga menyiapkan sarapan.',8:'Orang tua menyampaikan kendala biaya makan sehari-hari.'}],
 ['Kali berbau menyengat','Sejak pasar dibuka, sampah menumpuk di bantaran dan ikan mulai mati.',{
  6:'Lokasi pencemaran berhasil dipetakan.',5:'Sampah di bantaran berkurang. Kualitas air belum pulih.',4:'Jowi menelusuri saluran pasar dan menemukan jalur limbah menuju kali.',9:'Warga memperoleh pasokan air sementara.'}],
 ['Janji tanpa bukti','Warga mempertanyakan janji para calon setelah banyak acara seremonial tanpa tindak lanjut.',{
  8:'Warga menyusun daftar janji yang harus ditagih.',20:'Rival diminta menjelaskan rekam jejaknya. Warga juga menunggu jawaban Wowi.',11:'Lampu yang sudah menyala memberi warga bukti kerja nyata.',13:'Rak buku terisi dan bisa diperiksa langsung oleh warga.'}]
]
const relevant=(i,id=topic)=>cases[id][2][i]!==undefined
const visitScenery=[1,1,0,2,1,1,3,3,2,0]
const visitPlaces=['Gang Timur','Pasar Sagara','Bengkel kota','Sawah utara','Kampung Muara','Kampung Jati','Kampung Anyam','Dapur warga','Kali Sagara','Alun-alun']
const taskPlace=i=>i===18?visitPlaces[topic]:tasks[i][3]
const reasonForDrain=()=>relevant(4)?cases[topic][1]:'Saluran Timur dilaporkan mampet. Pemeriksaan ini terpisah dari persoalan utama hari ini.'
const moods=['Tenang','Menangis','Sedih','Kecewa','Marah']
const stage=$('stage'),canvas=$('screen'),r=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true})
r.setPixelRatio(Math.min(devicePixelRatio,1.35));r.outputEncoding=T.sRGBEncoding
const world=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.04,80)
world.background=new T.Color(0x9bdbed);world.fog=new T.Fog(0xb3d0d4,8,31)
const sun=new T.DirectionalLight(0xffe3b2,.9);sun.position.set(4,7,5)
world.add(sun,new T.HemisphereLight(0xfff9ee,0xafbbc2,.84))
const group=(par=world)=>{const o=new T.Group();par.add(o);return o}
const mats=new Map()
function mesh(g,p,x,y,z,c){
 if(typeof c==='number'){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.82}));c=mats.get(c)}
 const o=new T.Mesh(g,c);o.position.set(x,y,z);p.add(o);return o
}
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,12,8)
function box(p,x,y,z,w,h,d,c){const o=mesh(cube,p,x,y,z,c);o.scale.set(w,h,d);return o}
function ball(p,x,y,z,w,h,d,c){const o=mesh(orb,p,x,y,z,c);o.scale.set(w,h,d);return o}
function cylinder(p,x,y,z,a,b,h,c,n=18){return mesh(new T.CylinderGeometry(a,b,h,n),p,x,y,z,c)}
const dark=0x162d38,red=0xc82923,cream=0xffefcb,green=0x107961,yellow=0xffb52d
function sign(p,x,y,z,w,h,label,bg='#143d41',ink='#fff1cd'){
 const el=document.createElement('canvas');el.width=768;el.height=160
 const ctx=el.getContext('2d'),map=new T.CanvasTexture(el);map.encoding=T.sRGBEncoding
 const o=mesh(new T.PlaneGeometry(w,h),p,x,y,z,new T.MeshBasicMaterial({map,side:T.DoubleSide}))
 o.write=(s,b=bg)=>{ctx.fillStyle=b;ctx.fillRect(0,0,768,160);ctx.fillStyle=ink;ctx.textAlign='center';ctx.font='900 96px sans-serif';ctx.fillText(s,384,116,720);map.needsUpdate=true}
 o.write(label);return o
}
let dusk
const scenery=new T.TextureLoader().load(locationAtlas,texture=>{
 const tile=document.createElement('canvas')
 tile.width=tile.height=640
 const ctx=tile.getContext('2d'),img=texture.image
 ctx.filter='brightness(42%) saturate(60%)'
 ctx.drawImage(img,img.width/2,0,img.width/2,img.height/2,0,0,640,640)
 ctx.fillStyle='rgba(16,35,63,.38)';ctx.fillRect(0,0,640,640)
 dusk=new T.CanvasTexture(tile)
 dusk.encoding=T.sRGBEncoding
})
scenery.encoding=T.sRGBEncoding
scenery.minFilter=T.LinearFilter
scenery.generateMipmaps=false
function photograph(id,close,night){
 if(!scenery.image)return
 const w=.492*Math.min(cam.aspect,1)*(close?.61:1)
 const h=.492*Math.min(1/cam.aspect,1)*(close?.61:1)
 scenery.repeat.set(w,h)
 scenery.offset.set((id%2)*.5+.25-w/2,(id<2?.5:0)+(close?.315:.25)-h/2)
 if(night&&dusk){
  dusk.repeat.set(w*2,h*2)
  dusk.offset.set(.5-w,(close?.63:.5)-h)
  world.background=dusk
 }else world.background=scenery
}
const groups=tasks.map(()=>group()),flags=[]
const banner=sign(groups[1],0,2.21,-.9,3.9,.78,'PILIH SAGARA')
for(const s of [-1,1])cylinder(groups[1],s*1.96,1.3,-.9,.03,.035,2.65,dark)
for(let i=8;i<14;i++){
 const g=groups[i]
 if(i<10){
  cylinder(g,-.84,.48,.16,.36,.36,.96,0x267596)
  cylinder(g,-.84,.98,.16,.38,.38,.06,dark)
  box(g,-.84,.21,.57,.06,.06,.16,cream)
  if(i===9)for(let j=0;j<3;j++)cylinder(g,.65+j*.29,.23,.26,.12,.135,.46,0x65c5e5)
 }else if(i<12){
  for(const side of [-1,1]){
   cylinder(g,side*1.44,1.25,-.46,.036,.05,2.5,dark)
   box(g,side*1.44,2.5,-.46,.4,.16,.28,i===11?0xffdf80:dark)
   if(i===11){const lamp=new T.PointLight(0xffca70,1.6,3);lamp.position.set(side*1.44,2.35,-.46);g.add(lamp)}
  }
 }else{
  box(g,0,.72,.54,1.65,.09,.56,0x885128)
  for(const side of [-1,1])box(g,side*.68,.35,.54,.09,.7,.44,0x67412b)
  for(let j=0;j<(i===12?1:12);j++)box(g,((j+1)%3-1)*.48,.8+.072*Math.floor(j/3),.54,.36,.067,.28,[cream,red,green][j%3])
 }
}
sign(groups[14],0,2,-1,2.7,.5,'DAPUR WARGA')
sign(groups[15],0,2,-1,2.7,.5,'SEKOLAH GRATIS')
for(const g of groups.slice(14,16)){
 box(g,0,.75,.6,1.9,.09,.5,cream)
 for(const x of [-.8,.8])box(g,x,.36,.6,.08,.72,.4,dark)
 for(let x=-2;x<=2;x++)if(g===groups[14])cylinder(g,x*.33,.85,.6,.145,.09,.11,green);else box(g,x*.33,.84,.6,.27,.08,.35,red)
}
const podium=groups[0]
box(podium,0,.61,.48,.81,1.22,.39,green);box(podium,0,1.24,.48,.93,.06,.49,dark)
sign(podium,0,.88,.683,.75,.19,'★ SAGARA ★','#e4462d')
cylinder(podium,.18,1.39,.44,.017,.017,.37,dark).rotation.x=-.54
ball(podium,.18,1.56,.346,.04,.046,.09,dark)
function parcel(p,x,y,z){const a=group(p);a.position.set(x,y,z);box(a,0,0,0,.45,.29,.32,0xdba45f);box(a,0,0,0,.066,.3,.327,cream);sign(a,0,0,.166,.38,.098,'BANSOS');return a}
for(let i=0;i<5;i++)parcel(groups[2],-.9-(i%2)*.46,.15+Math.floor(i/2)*.3,.12)
const gift=parcel(groups[2],0,1,.44)
const car=groups[3];car.position.set(-.83,0,-.94);car.rotation.y=.31
box(car,0,.55,0,2.85,.53,1.22,red);box(car,-.15,1,0,1.7,.55,1.1,0x254452);box(car,-.15,1.29,0,1.8,.07,1.17,red)
box(car,0,1,.56,.09,.5,.04,red);box(car,1.38,.66,0,.15,.15,1.18,cream)
for(let s of [-1,1]){cylinder(car,s*.9,.34,.6,.35,.35,.22,dark).rotation.x=pi/2;cylinder(car,s*.9,.34,.73,.19,.19,.04,cream).rotation.x=pi/2}
sign(car,-.17,.59,.616,1.02,.24,'ESEMPE','#971c18')
const manhole=groups[4]
const mask=box(manhole,0,-.31,0,6,.6,6,new T.MeshBasicMaterial({colorWrite:false}))
mask.renderOrder=-2
cylinder(manhole,0,.025,0,.68,.7,.05,0x53585a);cylinder(manhole,0,.056,0,.58,.58,.02,0x101619)
cylinder(manhole,-1.28,.08,0,.57,.57,.11,0x435057)
for(let s of [-1,1]){cylinder(manhole,s*.93,.29,.53,.035,.17,.56,0xfc6527);cylinder(manhole,s*.93,.29,.53,.094,.122,.12,cream)}
const litter=[]
for(let i=0;i<15;i++){const a=box(groups[5],Math.sin(i*6.9)*1.7,.06,.48+Math.cos(i)*.71,.13,.088,.26,i%2?cream:green);a.rotation.y=i;litter.push(a)}
cylinder(groups[5],-.8,.39,.08,.32,.23,.78,green);sign(groups[5],-.8,.45,.39,.46,.15,'PILAH')
box(groups[6],0,.31,0,4.7,.66,7,0x38594e)
const foam=Array.from({length:15},(_,i)=>box(groups[6],Math.sin(i*5)*2,.655,i*.29-2,.17+i%4*.13,.014,.061,0x819b88))
for(let s of [-1,1])box(groups[6],s*2.52,.39,0,.43,.8,7,0x877863)
const visitSign=sign(groups[18],0,2,-1,2.7,.36,'LOKASI LAPORAN','#143b42')
let visitTopic=-1
const teleportFx=group(world);teleportFx.visible=false
const teleportRing=new T.Mesh(new T.TorusGeometry(.65,.035,8,48),new T.MeshBasicMaterial({color:0x8affee,transparent:true,opacity:.9}));teleportRing.rotation.x=pi/2;teleportFx.add(teleportRing)
const teleportBeam=new T.Mesh(new T.CylinderGeometry(.62,.62,1.85,28,1,true),new T.MeshBasicMaterial({color:0x8defff,side:T.DoubleSide,transparent:true,opacity:.15,depthWrite:false}));teleportBeam.position.y=.93;teleportFx.add(teleportBeam)
const teleportSparks=Array.from({length:18},(_,i)=>{const m=new T.Mesh(new T.SphereGeometry(.039,6,6),new T.MeshBasicMaterial({color:i%2?0xfff1a0:0xa4ffff}));teleportFx.add(m);return m})
function teleportPhase(sec){return sec<.62?'charge':sec<1.34?'vanish':sec<2.3?'arrive':'done'}
function updateTeleport(enabled,sec){const phase=teleportPhase(sec);teleportFx.visible=enabled&&phase!=='done';if(!teleportFx.visible)return;const progress=phase==='charge'?sec/.62:phase==='vanish'?(sec-.62)/.72:(sec-1.34)/.96;const power=Math.sin(pi*Math.min(1,Math.max(0,progress)));teleportRing.scale.setScalar(.55+1.15*power);teleportRing.position.y=.06+.95*power;teleportRing.material.opacity=.6+.4*power;teleportBeam.material.opacity=.12+.31*power;teleportSparks.forEach((m,i)=>{const theta=i*2.4+sec*7;const rad=.35+.55*power;m.position.set(Math.cos(theta)*rad,.2+(i/teleportSparks.length+progress)%1*1.7,Math.sin(theta)*rad)})}
const animateProps=props()
const shadows=[0,1,2].map(()=>ball(world,0,.006,0,.41,.012,.23,new T.MeshBasicMaterial({color:0x092b32,transparent:true,opacity:.29})))
new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}).observe(stage)
const actors=new Map(),pending=new Map()
let sequence=0,arrivals=[],candidate=0,selected=0,state='home',started=0,angle=0,time=0,emotion=0
function load(name){
 if(actors.has(name))return Promise.resolve(actors.get(name))
 if(pending.has(name))return pending.get(name).promise
 const script=document.createElement('script')
 let ok,fail
 const promise=new Promise((yes,no)=>{ok=yes;fail=no})
 pending.set(name,{promise,ok,fail,script})
 script.src='assets/'+name+'.js'
 script.onerror=()=>{fail(Error(name));pending.delete(name);script.remove()}
 document.head.append(script)
 return promise
}
window.deliver=async(name,encoded)=>{
 const job=pending.get(name)
 try{
  const data=Uint8Array.from(atob(encoded),a=>a.charCodeAt(0))
  const bytes=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const g=await new Promise((ok,no)=>new GLTFLoader().parse(bytes,'',a=>ok(a.scene),no))
  g.updateMatrixWorld(true)
  const b=new T.Box3().setFromObject(g,true),center=b.getCenter(new V()),root=group(),rig={},faces=[]
  root.visible=false;root.add(g)
  g.position.sub(new V(center.x,b.min.y,center.z))
  root.scale.setScalar(({jowi:1.81,kang_didi:1.78,wowi:1.73}[name]||1.68)/(b.max.y-b.min.y))
  root.updateMatrixWorld(true)
  g.traverse(o=>{
   if(o.isBone)rig[o.name]={o,q:o.getWorldQuaternion(new Q()),rest:o.quaternion.clone()}
   if(o.isMesh)o.frustumCulled=false
   if(o.morphTargetDictionary)faces.push(o)
  })
  const tears=[]
  if(candidates.some(v=>v[0]===name)){
   g.traverse(m=>{
    if(m.isMesh&&m.material.name==='Eye'){
     const eye=new T.Box3().setFromObject(m,true),p=eye.getCenter(new V())
     for(const s of [-1,1]){
      const tear=ball(root,0,0,0,.003,.009,.004,new T.MeshStandardMaterial({color:0xc5eeff,transparent:true,opacity:.63,roughness:.16}))
      const worldPoint=new V(p.x+s*.036,p.y-.011,eye.max.z+.007)
      tear.position.copy(root.worldToLocal(worldPoint));rig.head.o.attach(tear);tear.visible=false
      tears.push({tear,origin:tear.position.clone()})
     }
    }
   })
  }
  const actor={root,rig,faces,tears,name};enhance(actor)
  actors.set(name,actor);job.ok(actor)
 }catch(e){job.fail(e)}finally{pending.delete(name);job.script.remove()}
}
function pose(a,m,active,phase,side=0,talk=false){
 const {root,rig,faces,tears}=a
 function rot(n,x,y=0,z=0){
  const b=rig[n];if(!b)return
  b.o.quaternion.copy(b.o.parent.getWorldQuaternion(new Q()).invert().multiply(new Q().setFromEuler(new T.Euler(x,y,z))).multiply(b.q))
 }
 const wave=Math.sin(phase*5),breathe=Math.sin(phase*2.4)
 const u=Math.min(1,phase/2.6),arc=Math.sin(pi*u)
 const bending=active&&([4,5,7].includes(selected)||selected===17&&role()===1)
 const bend=bending?.67*arc:active&&[6,12,13,14,15].includes(selected)?.29*arc:0
 root.rotation.y=0
 rot('spine_03',bend+(m===1?.18+.026*Math.sin(phase*19):m===2?.13:m===4?.14:.015)+.017*breathe,.052*Math.sin(phase*2)+(active&&selected===20?.31*arc:0),.025*Math.sin(phase*1.7))
 rot('head',m===1?.14+.12*Math.cos(phase*1.09):m===2?.26:m===4?.08+.14*wave:-.04+.04*breathe,m===3?.43*wave:side*.4+.1*Math.sin(phase),m===2?.17:0)
 for(const s of [-1,1]){
  const suffix=s>0?'_l':'_r'
  let shoulder=-.12+.07*breathe*s,fore=-.39+.11*wave,lateral=s*(a.name==='wowi'?.3:.1)
  if(m===1&&s===1){shoulder=-.82;fore=-2.46+.14*Math.cos(phase*2);lateral=-.19+.07*Math.sin(phase*2)}
  if(m===3){shoulder=-.36;fore=-1.28;lateral=s*.53}
  if(m===4&&s===-1){shoulder=-1.14+.46*wave;fore=-1.98+.63*wave;lateral=-.22}
  if(m===2){shoulder=.05;fore=-.05}
  if(talk&&s===1&&m===0){shoulder=-.45+.12*wave;fore=-1.35+.33*wave;lateral=.34}
  if(active){
   const mix=Math.min(1,arc*5)
   const [up,down,out]=gesture(s,u)
   shoulder+=(up-shoulder)*mix;fore+=(down-fore)*mix;lateral+=(out-lateral)*mix
  }
  const curl=m===4&&side===0?.93:talk?.19:.32
  for(const digit of ['middle','ring','pinky','index'])for(const joint of ['01','02','03']){
   const b=rig[digit+'_'+joint+suffix]
   if(b){b.o.quaternion.copy(b.rest);b.o.rotateX(curl*(selected===20&&digit==='index'?.05:.7))}
  }
  rot('upperarm'+suffix,shoulder,0,lateral);rot('lowerarm'+suffix,fore,0,lateral*.64)
  const step=active&&[4,6,10,18].includes(selected)?.27*s*arc*Math.sin(4*pi*u):0
  rot('thigh'+suffix,-bend*.42+step,0,s*.054);rot('calf'+suffix,bend*.34+Math.max(-step,0))
 }
 if(active&&selected===7&&!side)root.position.y=farmPose(rot,phase)
 for(const o of faces){
  const dict=o.morphTargetDictionary
  for(const [key,value] of Object.entries({blink:m===1?.52+.4*Math.cos(phase*2):(phase%3.3<.12?1:0),jawOpen:talk?.28+.22*Math.sin(phase*17):0,mouthFrown:m?.9:0,mouthSmile:m?0:.42,mouthPress:m===3?.7:0})){
   if(dict[key]!==undefined)o.morphTargetInfluences[dict[key]]=value
  }
 }
 for(const {tear,origin} of tears){tear.visible=m===1;tear.position.copy(origin);tear.position.y-=(phase*.62%1)*.054}
 root.rotation.y=side*.48
}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let queue=shuffle(extras.slice())
function changeCrowd(){
 const id=++sequence
 arrivals=[]
 for(const a of actors.values()){
  if(candidates.some(c=>c[0]===a.name))continue
  world.remove(a.root);a.root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}});actors.delete(a.name)
 }
 for(let i=0;i<2;i++){
  if(!queue.length)queue=shuffle(extras.slice())
  load(queue.pop()).then(a=>{if(id===sequence)arrivals.push(a)}).catch(e=>console.warn('Warga',e.message))
 }
}
function draw(){
 if(state==='review'&&drawPressScene()){teleportFx.visible=false;return}
 const active=state==='shoot',home=state==='home',t=active?Math.min(4,(performance.now()-started)/1000):time
 const winning=state==='end'&&winnerIndex!==null,vt=Math.max(0,(performance.now()-victoryStart)/1000)
 const shown=winning?winnerIndex:candidate,a=actors.get(candidates[shown][0])
 const elapsed=(performance.now()-started)/1000,sec=elapsed-farmDelay()
 const teleporting=active&&selected===18,warp=teleportPhase(sec);updateTeleport(teleporting,sec)
 animateProps(active,active?sec:time)
 const reply=active&&sec>=(emotion===1?10.6:5.6)&&arrivals.length>0
 const speak=active&&sec>=(emotion===1?3:2.6)&&!reply&&(emotion!==1||sec<10.6)
 if(active){
 const line=selected===7?['Gulma ini berebut air dan unsur hara dengan padi.','Kami juga perlu aliran air yang lancar, Pak.']:selected===4?['Dari atas, titik sumbatannya tidak kelihatan. Saya periksa langsung.',relevant(4)?'Sudah ketemu sumbernya? Kapan bisa ditangani?':'Lalu bagaimana dengan keluhan kami tadi?']:signature(selected)?[speech(),reasons[selected][1]]:selected===3?['Esempe harus membuka pekerjaan di Sagara.','Bengkel kecil bisa ikut memasok suku cadang?']:selected===14?['Dapur warga akan memasak makan siang gratis.','Bagaimana menjaga kualitas makanan setiap hari?']:selected===15?['Kelas ini gratis, tanpa uang pendaftaran.','Kalau seragam dan buku, siapa yang menanggung?']:['Hari ini saya turun langsung. '+tasks[selected][4],reasons[selected][1]]
 $('story').textContent=selected===7&&elapsed<6?(elapsed<2.2?'Menyusuri pematang menuju sawah.':elapsed<3.7?'Memilah gulma di sela padi.':'Gulma tercabut sampai ke akar.'):emotion===1?narrate(sec):reply?'Warga · '+line[1]:speak?candidates[candidate][1]+' · '+line[0]:selected===4?reasonForDrain():tasks[selected][4]
 }
 if(teleporting&&sec<2.3)$('story').textContent=warp==='charge'?'Kang Didi: Hup!':warp==='vanish'?'POOF! Kang Didi menghilang…':'BLINK! Kang Didi tiba di '+visitPlaces[topic]+'!';
  for(const actor of actors.values())actor.root.visible=false
 groups.forEach((o,i)=>o.visible=!home&&i===selected)
 if(teleporting&&sec<1.34)groups[18].visible=false;
 if(!home&&selected===18&&visitTopic!==topic){visitTopic=topic;visitSign.write(visitPlaces[topic].toUpperCase(),'#143b42')}
 const dip=selected===4&&active&&sec<2.6?1.12*Math.sin(sec*pi/2.6):0

 const night=!home&&(selected===10||selected===11)
 sun.intensity=night?.12:.9
 const sceneId=home?0:selected===18?(teleporting&&sec<1.34?0:visitScenery[topic]):selected>=16||selected===12||selected===13?3:[6,7].includes(selected)?2:[2,4,8,9,10,11,14,15].includes(selected)?1:0
 photograph(sceneId,active&&(angle===1||angle===0&&(reply||speak)),night)

 const xpos=!home&&selected===3?.71:0
 if(a){
  a.dress?.(home?-1:selected===17?role():-1)
  const stride=active&&sec<2.6&&[6,10,18].includes(selected)
  a.root.visible=!(teleporting&&warp==='vanish');a.root.position.set(xpos,-dip+(stride?.034*Math.abs(Math.sin(sec*4.83)):0),stride?-.6*(1-sec/2.6):0)
  pose(a,winning?0:home?(candidate===2?4:0):emotion,active&&sec<2.6,winning?vt:active?elapsed:time,0,winning?vt<victoryDuration:speak)
  if(winning&&vt<1.2)a.root.position.z=-.52*(1-vt/1.2)
  if(selected===7&&!home){if(active&&elapsed<6)a.root.position.z=-1.65*(1-Math.min(elapsed/2.2,1));fieldMotion(a,active?elapsed:0)}
 }
 for(let i=0;i<2;i++){
  const v=arrivals[i],s=i?1:-1
  const x=s*(selected===2&&!home?.85:home?.96:1.23),z=selected===2&&!home?.04:selected===3&&!home?-2:-.86
  if(v){v.root.visible=!teleporting||sec>=1.34;v.root.position.set(x,0,z);pose(v,0,false,time+i,-s,reply&&i===0)}
  shadows[i+1].visible=!!v&&(!teleporting||sec>=1.34);shadows[i+1].position.set(x,.006,z)
 }
 shadows[0].visible=!(teleporting&&warp==='vanish');shadows[0].position.set(xpos,.006,a?.root.position.z||0)
 if(active&&selected===5)litter.forEach((o,i)=>o.visible=t*6<i)
 if(selected===6)foam.forEach((o,i)=>o.position.x=2*Math.sin(i*5+t*.45))
 if(selected===2)gift.position.x=active?-.55*Math.min(t/2.6,1):0
 if(selected===1)banner.position.y=active?1.67+.54*Math.min(t/2.3,1):2.21
 const ratio=cam.aspect,close=active&&angle===1,wide=active&&angle===2
 const offset=home?.45*Math.sin(time*.48):wide?1.84:active?.55*Math.sin(t*1.55):.26
 const focus=home?1.16:close?1.48-dip:1.03-dip*.39
 const dist=(home?2.68:close?1.25:wide?4.9:selected===3?4.55:3.48)*Math.max(1,.79/ratio)
 cam.position.set(xpos+offset,home?1.55:close?1.63:wide?2.1:1.54,dist)
 cam.lookAt(close?xpos:xpos*.35,focus,0)
 if(active&&selected===7&&elapsed<6&&angle===0){
  const near=.81*(T.MathUtils.smoothstep(elapsed,1.8,3.6)-T.MathUtils.smoothstep(elapsed,3.65,5.15))
  cam.position.set(1.18,.96+ .4*(1-near),2.95-1.64*near)
  cam.lookAt(.13,.91-.49*near,.16)
 }else if(active&&angle===0&&(reply||speak)){
  const actor=reply?arrivals[0]:a
  const h=actor.root.position.clone();h.y=reply?1.51:1.62
  if(actor.rig.head)actor.rig.head.o.getWorldPosition(h)
  const zoom=emotion===1&&speak?Math.min(1,(sec-3)/4.8):0
  cam.position.set(h.x+(reply?.44:-.19),h.y+.07,h.z+(emotion===1&&speak?1.08-.39*zoom:signature(selected)?1.37:1.25))
  cam.lookAt(h.x,h.y-(emotion===1&&speak?.065-.045*zoom:.13),h.z)
 }else if(winning){
  const zoom=T.MathUtils.smoothstep(vt,1.1,3.4)
  cam.position.set(.26*(1-zoom),1.54+.11*zoom,3.48-1.85*zoom);cam.lookAt(0,1.03+.44*zoom,0)
 }else if(state==='office'){
  cam.position.set(xpos+.16,1.43,2.86);cam.lookAt(xpos,.99,0)
 }
 r.render(world,cam)
}
const startingFunds=[42,42,60];let capital=startingFunds[0],rivalBudget,neglect
const citizenActivities=[5,7,9,11,13];let citizenFree=new Set()
const startingCash=k=>startingFunds[k]
function rollCitizenActivities(random=Math.random){return new Set(citizenActivities.filter(()=>random()<.4))}
const perkBonus=k=>k===1?1.5:0
const reputationRisk=(k,random=Math.random)=>k===1&&random()<.25?-4:0
const eliteAmount=(k,random=Math.random)=>(k===0?23:15)+Math.floor(random()*11)
const feeFor=(id,k,free=citizenFree)=>k===1&&free.has(id)?0:Math.max(0,tasks[id][1]-(k===0&&id>=4&&id<16?1:0))
let day=1,money=capital,likes=0,posted=false,advertised=false,recording=false,views=0
let ratings=[],history=[],counts=[],lastMood=-1,topic=0,frames=[],replayStart=0
const fmt=v=>Math.round(v).toLocaleString('id-ID'),rp=v=>'Rp'+v+' jt'
let zones,stay,prior,block,enemy
const region=z=>zones[z].map(v=>100*v/zones[z].reduce((a,b)=>a+b))
const survey=()=>region(0).map((v,i)=>v*.55+region(1)[i]*.45)
$('info').onclick=()=>{
 $('numbers').innerText='Inie Soenda · '+description(population)+'\n\n'+['Desa · 55% pemilih','Kota · 45% pemilih'].map((n,z)=>n+'\n'+candidates.map((c,i)=>c[1]+'  '+region(z)[i].toFixed(1)+'%').join('    ')).join('\n\n')+'\n\nHari berturut di basis terakhir '+stay+' • Dana masuk '+rp(raised)+' • Belanja '+rp(capital+raised-money)+'\n'+history.map(e=>'Hari '+e.day+' · '+e.detail).join('\n')
 $('reportBox').showModal()
}
$('base').onchange=()=>select(selected)
const price=i=>feeFor(i,candidate)
const bill=()=>price(selected)+readPlan().cost+Number($('camera').checked)
const panel=s=>{
 stopVoice();$('caption').hidden=true
 if(s!=="review")clearHits()
 state=s
 for(const id of ['home','office','shoot','review','end'])$(id).hidden=id!==s
 $('stats').hidden=s==='home'
 document.body.className=s==='home'?'intro':s==='shoot'||s==='review'?'filming':''
 $('notice').textContent='';$('rec').hidden=true;$('player').hidden=true;$('filmbar').style.width='0'
 $('sceneTitle').hidden=s==='shoot'||s==='review'
 window.scrollTo(0,0)
}
function stats(){
 $('spirit').hidden=candidate!==2
 $('spirit').textContent='Patriotisme '+patriot+'/100 · Kesalahan '+errors.length+(errors.length?' · '+errors[0].reason:'')
 const pct=survey()
 $('reviewPoll').textContent='Survei • '+candidates.map((c,i)=>c[1]+' '+pct[i].toFixed(1)+'%').join('  ·  ')
 $('money').textContent=rp(money);$('day').textContent=day+'/12'
 $('pop').textContent=pct[candidate].toFixed(1)+'%';$('likes').textContent=fmt(likes)
 $('poll').innerHTML=candidates.map((c,i)=>'<b style="--color:'+c[4]+'">'+c[1]+' '+pct[i].toFixed(1)+'%</b>').join('')
 $('meter').innerHTML=pct.map((v,i)=>'<i style="width:'+v+'%;background:'+candidates[i][4]+'"></i>').join('')
}
async function pick(i){
 candidate=i
 const [id,name,bio,perk]=candidates[i]
 $('who').textContent=name;$('bio').textContent=bio;$('perk').textContent=perk
 $('run').disabled=true;$('run').textContent='Menyiapkan '+name+'…'
 Array.from($('choices').children).forEach((b,j)=>b.classList.toggle('selected',i===j))
 try{
  await load(id)
  if(i===candidate){$('run').disabled=false;$('run').textContent='Mulai kampanye · '+name}
 }catch(e){console.error(e);$('notice').textContent='Model gagal dimuat. Tekan nama calon untuk mencoba lagi.'}
}
const population={poverty:68.3}
function description(p){
 return 'World Bank · Indonesia 2024. '+p.poverty.toLocaleString('id-ID')+'% di bawah US$8,30 per orang per hari (PPP 2021), acuan negara berpendapatan menengah atas. Pengaruh pada isu harian adalah simulasi.'
}
function issue(menu){
 // Fictional agenda weights only. No voter intelligence or persuasion scores.
 const weights=menu.map(i=>1+([1,3,4,7].includes(i)?population.poverty/25:i===6?population.poverty/50:0))
 let n=Math.random()*weights.reduce((a,b)=>a+b)
 return menu[weights.findIndex(w=>(n-=w)<0)]??menu[0]
}
function home(){
 panel('home');$('place').textContent='INIE SOENDA · SAGARA';$('title').textContent='Rebut suara warga';$('kicker').textContent='Pemilihan wali kota'
 pick(candidate).then(()=>{const id=sequence;setTimeout(()=>{if(id===sequence)changeCrowd()},600)})
}
candidates.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c[1];b.onclick=()=>pick(i);$('choices').append(b)})
tasks.forEach((c,i)=>{
 if(i>=8&&i<14&&i%2===0){
  const h=document.createElement('strong')
  h.style.cssText='grid-column:1/-1;font-size:13px;margin-top:6px'
  h.textContent='Blusukan · '+tasks[i][3]
  $('actions').append(h)
 }
 const b=document.createElement('button');b.onclick=()=>select(i);$('actions').append(b)})
$('role').onchange=$('rival').onchange=()=>select(selected)
let previousAgenda=-1,previousMood=0
function cancelSkillChoice(){
 if(state!=='office'||!signature(selected))return
 const priorChoice=previousAgenda
 $('mood').selectedIndex=previousMood
 select(priorChoice)
 if(priorChoice<0)$('list').open=true
}
$('cancelSkill').onclick=cancelSkillChoice
function select(i){
 if(!allowed(i))return
 if(signature(i)&&!signature(selected)){previousAgenda=selected;previousMood=$('mood').selectedIndex}
 if(!signature(i)&&signature(selected))$('mood').selectedIndex=previousMood
 $('cancelSkill').hidden=!signature(i)
 $('talents').open=false
 $('disguise').hidden=i!==17;$('opponent').hidden=i!==20
 $('power').textContent='★ Skill '+candidates[candidate][1]+(signature(i)?' · '+tasks[i][0]:'')
 $('mood').disabled=signature(i)
 if(signature(i))$('mood').selectedIndex=tasks[i][5]
 
 $('list').open=false
 $('chosen').textContent=i<0?'Pilih agenda hari ini':'Agenda · '+label(i)
 $('config').textContent=moods[$('mood').selectedIndex]+' · Kamera '+($('camera').checked?'ON':'OFF')
 const z=$('base').selectedIndex
 $('alert').textContent='Hari '+(prior===z?stay+1:1)+' di basis'+(block<0?' · Dukungan tumbuh sampai hari 4':' · '+candidates[enemy][1]+' menggelar acara tandingan di '+(block?'kota':'desa')+'. Ikuti isu warga agar tidak kehilangan perhatian.')
 selected=i;emotion=$('mood').selectedIndex
 banner.write('PILIH '+candidates[candidate][1].toUpperCase()+' ★',candidates[candidate][4])
 $('place').textContent=i<0?'KOTA SAGARA':taskPlace(i).toUpperCase()
 draw()
 Array.from($('actions').querySelectorAll('button')).forEach((b,j)=>{
  b.innerHTML=tasks[j][0]+'<small>'+(price(j)?rp(price(j)):candidate===1&&citizenFree.has(j)?'Gratis · Patungan warga':'Gratis')+' · '+(counts[j]?'Sudah '+counts[j]+'×':'Baru')+'</small>'
  b.classList.toggle('selected',i===j);b.disabled=price(j)>money;b.hidden=signature(j)
 })
 if(i<0){
  $('act').disabled=true;$('act').textContent='Pilih agenda atau skill'
  $('effect').textContent='Tentukan sendiri tanggapanmu terhadap laporan warga.'
  return
 }
 if(readPlan().mode&&readPlan().mode!==3)$('pressLabel').textContent=channels[readPlan().mode]+' → '+who(readPlan().target)+' · COMBO x'+chainSize(i,$('camera').checked)
 else if(readPlan().mode===3)previewPress()
 $('act').disabled=bill()>money
 $('act').textContent=bill()>money?'Dana kurang':'Jalankan aksi · '+(bill()?rp(bill()):'Gratis')
 $('effect').textContent=(i>=8?taskPlace(i)+' · ':'')+(i===4?'Jowi ingin mencari letak sumbatan yang tidak terlihat dari jalan. '+(relevant(4)?'':'Ini laporan terpisah dari Saluran Timur.'):tasks[i][4])+(counts[i]?' Warga mulai bosan.':'')+(emotion&&emotion===lastMood?' Akting berulang kurang meyakinkan.':'')
}
function office(){
 funded=null;citizenFree=rollCitizenActivities();$('funding').hidden=money>1;$('receipt').hidden=true
 $('candidatePerk').textContent=candidate===1?'Patungan warga hari ini: '+([...citizenFree].map(id=>tasks[id][0]).join(', ')||'belum ada kegiatan gratis')+'.':candidate===0?'Dana oligarki simulasi: Rp23–33 jt.':'Dana awal Rp60 jt.'
 $('fundingNote').textContent='Patungan warga tersedia saat dana menipis. Dana oligarki berisiko terungkap 60% dan mengurangi 9 poin dukungan game.'
 $('oligarch').textContent='Oligarki · '+(candidate===0?'Rp23–33 jt':'Rp15–25 jt')
 panel('office');stats()
 enemy=(candidate+1+day%2)%3;block=day%3===0?Math.floor(Math.random()*2):-1
 skillMenu();pressMorning()
 const menu=cases.map((_,id)=>id).filter(id=>id!==history.at(-1)?.topic)
 topic=issue(menu)
 $('kicker').textContent='Laporan warga · Hari '+day;$('title').textContent=cases[topic][0];$('problem').textContent=cases[topic][1]+(neglect?' ⚠ Abaikan lagi dan warga akan protes.':'')+(day>=10?' • Tiga hari terakhir, lawan tampil maksimal.':'')
 $('budget').textContent='Survei hari '+day
 $('camera').checked=false;$('mood').selectedIndex=0
 selected=-1;previousAgenda=-1;previousMood=0
 litter.forEach(o=>o.visible=true)
 select(-1)
}
function start(){
 raised=0;receipts=[];complaint=null;mutedCount=0;neglect=0;capital=startingCash(candidate);rivalBudget=startingFunds.slice();pressCash=[12,12,12]

 patriot=0;errors=[];lastUse.clear();zones=[[32,32,32],[32,32,32]];stay=0;prior=-1;$('base').selectedIndex=0
 day=1;money=capital;likes=0;ratings=[32,32,32];history=[];counts=tasks.map(()=>0);lastMood=-1
 office()
}
function shoot(){
 if(state!=='office'||selected<0||!allowed(selected)||bill()>money)return
 pressPlan=readPlan();money-=bill();recording=$('camera').checked;frames=[];posted=advertised=false
 unlock();spoken=-1;storyboard=sceneText();beat=0
 panel('shoot');stats();started=performance.now();angle=0
 $('rec').hidden=!recording;$('shootName').textContent=label(selected)
 $('story').textContent=moods[emotion]+' · '+tasks[selected][4]
 $('angle').textContent='Kamera utama · Ganti sudut'
}
const reasons=[
 ['Mau menyapa kami di alun-alun.','Semoga masih mau menyapa setelah kamera mati.'],
 ['Spanduknya bikin saya ingat siapa yang mau saya pilih.','Spanduknya sudah banyak. Kapan bisa ngobrol langsung?'],
 ['Paket sembakonya membantu tetangga saya.','Saya ingin pembagian sembakonya merata.'],
 ['Esempe bisa membuka pekerjaan untuk anak saya.','Saya masih menunggu kabar harga mobilnya.'],
 ['Mau turun sendiri melihat saluran yang mampet.','Saya tunggu sampai gang kami bebas banjir.'],
 ['Senang melihat calon saya ikut memungut sampah.','Taman sudah bersih. Besok siapa yang merawatnya?'],
 ['Akhirnya ada yang mau mengecek air kali kami.','Saya tunggu tindak lanjut soal limbah di kali.'],
 ['Mau merasakan susahnya bekerja di sawah.','Semoga setelah ini ikut memikirkan harga pupuk.']
]
reasons.push(
 ['Mau antre dan mendengar cerita kami soal air.','Keluhan sudah dicatat. Kapan air bisa mengalir?'],
 ['Akhirnya tandon terisi lagi.','Air kiriman membantu, tapi kami masih perlu pipa.'],
 ['Ada yang mau menemani kami ronda.','Ronda membantu, tapi gang ini masih gelap.'],
 ['Jalan pulang saya sekarang terang.','Semoga lampunya juga dirawat.'],
 ['Anak saya jadi berani membaca keras-keras.','Relawan sudah datang. Kami masih kurang buku.'],
 ['Sekarang anak-anak bisa bergantian meminjam buku.','Semoga kelas bacanya tetap berjalan.']
)
reasons.push(['Anak saya bisa makan sebelum belajar.','Siapa yang memeriksa mutu makanannya?'],['Biaya sekolah akhirnya lebih ringan.','Bagaimana dengan ongkos dan seragam?'])
reasons.push(...extraComments)
function citizenVoices(actions){
 const weights=survey()
 const names=new Set()
 for(const a of arrivals){
  const id=a.name.replace(/^wj3_/,'')
  names.add(id.startsWith('mbah_')?'Mbah Karto':id[0].toUpperCase()+id.split('_')[0].slice(1))
 }
 names.add('Warga pasar');names.add('Warga kampung')
 return [...names].slice(0,2).map((name,k)=>{
  // Sample two perspectives without changing the campaign score.
  let roll=Math.random()*weights.reduce((a,b)=>a+b,0)
  const i=weights.findIndex(w=>(roll-=w)<0)
  weights[i]=0
  const action=actions[i]
  let comment=reasons[action][(day+k+action)%2]
  if(i===candidate&&emotion&&lastMood===emotion)comment='Kemarin juga begitu. Saya mulai ragu ekspresinya tulus.'
  else if(i===candidate&&counts[action]>1)comment='Saya masih mendukung, tapi ingin lihat kegiatan lain juga.'
  else if(relevant(action))comment=cases[topic][2][action]
  return {name,support:candidates[i][1],comment}
 })
}
function settle(){
 if(state!=='shoot')return
 const [name,cost,base,place,story,match]=tasks[selected]
 let gain=base/(1+.52*counts[selected])+(relevant(selected)?2:0) +perkBonus(candidate)
 if(emotion)gain+=emotion===lastMood?-2:emotion===match?2:Math.random()<.38?-1:1
 const event=signature(selected)?challenge():null
 if(event)gain+=event.bonus
 const z=$('base').selectedIndex
 stay=prior===z?stay+1:1;prior=z
 const passive=.6*Math.min(stay,4)
 neglect=relevant(selected)?0:neglect+1

 const reputation=reputationRisk(candidate),incident=candidate===2?wowiDay():reputation?'Citra karakter terungkap: -4 poin dukungan game':null
 if(reputation)for(const row of zones)row[candidate]=Math.max(4,row[candidate]+reputation)
 const response=selected===18?'Kang Didi datang ke '+visitPlaces[topic]+'. Warga menyambut kedatangannya, tetapi masalah belum terselesaikan.':cases[topic][2][selected]||(selected===4?'Sumbatan di Saluran Timur ditemukan, tetapi keluhan utama belum ditangani.':'Warga masih menunggu tanggapan atas laporan mereka.')
 const detail=cases[topic][0]+' — '+response+' · '+(incident?incident+' · ':'')+(event?event.note+' · ':'')+(z?'Kota':'Desa')+' +'+passive.toFixed(1)+' pasif'+(block>=0?' · Acara tandingan '+(block?'kota':'desa'):'')
 for(let k=0;k<2;k++){
  const local=selected===17?([ -1,0,1,-1 ][role()]):[7,8,9,12,13,14].includes(selected)?0:[1,3,4,5,10,11].includes(selected)?1:-1
  zones[k][candidate]+=gain*(local<0?1:k===local?1.35:.65)*(k===block&&!relevant(selected)&&!(selected===17&&role()===0)?.52:1)+(k===z?passive:0)
 }
 const opponents=[],actions=[]
 actions[candidate]=selected
 candidates.forEach((c,i)=>{
  if(i===candidate)return
  const available=pools(i).filter(action=>!signature(action)||!history.slice(-2).some(e=>e.actions[i]===action))
  const fee=id=>feeFor(id,i)
  const choices=available.filter(id=>fee(id)<=rivalBudget[i])
  const repeat=id=>history.filter(e=>e.actions[i]===id).length
  const scores=choices.map(id=>{
   const reserve=rivalBudget[i]<(13-day)*3.5&&day<10
   const fit=relevant(id)?5:0
   const reach=tasks[id][2]/(1+.52*repeat(id))
   return fit+reach-fee(id)*(reserve?1.1:.46)+Math.random()*(day>=10?1:4)
  })
  const j=choices[scores.indexOf(Math.max(...scores))]
  rivalBudget[i]-=fee(j)
  const points=tasks[j][2]/(1+.52*repeat(j))+(relevant(j)?2:0)+Math.random()+(day>=10?1:0)+perkBonus(i)+reputationRisk(i)
  actions[i]=j
  zones.forEach((row,k)=>row[i]+=points+(k===(i+day)%2?1.6:0)+(enemy===i&&block===k?2:0));opponents.push(c[1]+' · '+tasks[j][0])
 })
 const reports=pressRound(actions)
 for(const row of zones)row[candidate]=Math.max(4,row[candidate])
 const voices=citizenVoices(actions)
 if(event?.reaction)voices[0].comment=event.reaction
 if([4,16,17,18].includes(selected)){const first=counts[selected]===0;voices[0]={...voices[0],support:candidates[candidate][1],comment:first?'Wah, senang melihat '+candidates[candidate][1]+' hadir!':'Saya sudah sering melihat aksi itu.'};voices[1]={...voices[1],comment:'Sambutan di adegan game belum membuktikan masalah warga selesai.'}}
 counts[selected]++;lastMood=emotion
 history.push({funded,id:selected,actions,topic,reports,detail:(funded?funded.note+' · ':'')+detail+(reports.length?" · "+reports.join(" / "):""),day,name:label(selected),mood:moods[emotion],cost:price(selected)+Number(recording)+pressPlan.cost,opponents,voices,views:0})
 $('voices').innerHTML='<strong>Suara warga</strong>'+voices.map(v=>'<div style="margin-top:6px"><b>'+v.name+' · Pendukung '+v.support+'</b><br>“'+v.comment+'”</div>').join('')
 panel('review');stats();publicReaction(actions);showHit()
 if(reports.some(s=>s.includes('Jowi (dialog fiktif)'))||candidate===0&&complaint){
  if(candidate===0&&complaint){$('objection').textContent+='\nJowi: “'+jowiReply+'”';history.at(-1).detail+=' · Jowi: “'+jowiReply+'”'}
  if(!pressScene)speakLocal(jowiReply)
 }
 $('result').textContent='Hari '+day+' · '+name+' · '+(gain>=0?'+':'')+gain.toFixed(1)+' aktif · '+detail
 $('mediaTitle').textContent=recording?'Studio Sagara':'Kabar lawan'
 $('post').hidden=$('replay').hidden=$('ad').hidden=!recording
 $('post').textContent='Unggah · Rp1 jt';$('post').disabled=money<1
 $('ad').textContent='Iklankan · Rp3 jt';$('ad').disabled=true
 $('metrics').textContent=opponents.join('  /  ')+(recording?' • Video tersimpan lokal sampai hari berikutnya.':'')
 $('next').textContent=day===12?'Hitung suara':'Lanjut ke hari '+(day+1)
}
function publish(ad){
 if(state!=='review'||!recording||!frames.length||(!ad&&posted)||(ad&&(!posted||advertised))||money<(ad?3:1))return
 const pay=ad?3:1
 money-=pay;updateChoices()
 const reach=Math.round((ad?3600:1600)*(1+Math.random()*.5)*(emotion?1.25:1))
 const interactions=Math.round(reach*(.05+.04*Math.random())*(candidate===2?1.3:1)*(selected===19?1.4:1))
 if(!ad){posted=true;views=0}else advertised=true
 views+=reach;likes+=interactions;zones.forEach(row=>row[candidate]+=interactions/104)
 const entry=history.at(-1);entry.cost+=pay;entry.views=views
 $('post').disabled=true;$('post').textContent='✓ Diunggah'
 $('ad').disabled=advertised||money<3
 if(advertised)$('ad').textContent='✓ Iklan selesai'
 $('metrics').textContent='@'+candidates[candidate][1]+' · '+fmt(views)+' tayangan · +'+fmt(interactions)+' interaksi baru'

 stats()
}
const jowiReply='Yo, nggak tahu, kok nanya saya?'
const victorySpeechLines=[jowiReply+' Terima kasih, warga Sagara.','Terima kasih, warga Sagara. Pemilihan selesai, mari mulai bekerja.','Terima kasih, warga Sagara. Mari kita mulai babak baru.']
let winnerIndex=null,victoryStart=0,victoryDuration=6
function speakLocal(line){
 if(!sound||!speechEngine)return false
 const voice=speechEngine.getVoices().find(v=>/^id(?:[-_]|$)/i.test(v.lang)&&v.localService)
 if(!voice)return false
 stopVoice();const u=new SpeechSynthesisUtterance(line);u.lang='id-ID';u.voice=voice;u.rate=.95;speechEngine.speak(u);return true
}
function playVictory(){
 if(state!=='end'||winnerIndex===null)return
 victoryStart=performance.now();const line=victorySpeechLines[winnerIndex]
 $('victoryLine').textContent=who(winnerIndex)+': “'+line+'”'
 $('victoryStatus').textContent=!sound?'Aktifkan suara untuk mendengar.':speakLocal(line)?'Narasi karakter fiktif.':'Suara Indonesia lokal belum tersedia di perangkat ini.'
}
function election(){
 panel('end')
 const counts=survey().map(v=>v*(.965+Math.random()*.07)),total=counts.reduce((a,b)=>a+b)
 const result=counts.map((n,i)=>({i,v:Math.round(n/total*100000)})).sort((a,b)=>b.v-a.v)
 result[0].v+=100000-result.reduce((n,a)=>n+a.v,0)
 $('title').textContent=candidates[result[0].i][1]+' terpilih'
 $('kicker').textContent='Hasil resmi · 100.000 suara'
 $('place').textContent='INIE SOENDA · SAGARA'
 $('outcome').textContent=result[0].i===candidate?'Kamu menang!':'Belum terpilih'
 $('tally').innerHTML=result.map(({i,v})=>'<p class=row><b>'+candidates[i][1]+'</b>'+fmt(v)+' suara</p><div class=bar><i style="background:'+candidates[i][4]+';width:'+v/1000+'%"></i></div>').join('')
 $('report').textContent='Dana masuk '+rp(raised)+' · Biaya '+rp(capital+raised-money)+' · '+history.filter(e=>e.views).length+' unggahan · '+fmt(likes)+' interaksi. Popularitas di atas adalah survei terakhir.'
 $('feed').innerHTML=history.map(e=>'<p>Hari '+e.day+' · '+e.name+' · '+e.mood+' · '+rp(e.cost)+'<br>'+fmt(e.views)+' tayangan<br>'+e.detail+'<br>'+e.opponents.join(' / ')+'</p>'+e.voices.map(v=>'<p>'+v.name+' · Pendukung '+v.support+'<br>“'+v.comment+'”</p>').join('')).join('')
 emotion=0;selected=0;frames=[];winnerIndex=result[0].i;const expected=winnerIndex
 victoryStart=performance.now();$('victoryLine').textContent='Menyiapkan adegan pemenang…';$('victoryStatus').textContent='';$('victoryReplay').disabled=true
 load(candidates[expected][0]).then(()=>{if(state==='end'&&winnerIndex===expected){$('victoryReplay').disabled=false;playVictory()}}).catch(()=>{if(state==='end'){$('victoryLine').textContent=who(expected)+': '+victorySpeechLines[expected];$('victoryStatus').textContent='Model tidak dapat dimuat.';$('victoryReplay').disabled=false}})
}
$('guide').onclick=()=>{$('help').hidden=false}
$('close').onclick=()=>{$('help').hidden=true}
$('run').onclick=start;$('again').onclick=()=>{winnerIndex=null;home()};$('victoryReplay').onclick=playVictory
$('camera').onchange=$('mood').onchange=()=>select(selected)
$('act').onclick=shoot;$('vote').onclick=()=>{if(confirm('Akhiri kampanye dan hitung suara sekarang?'))election()}
$('post').onclick=()=>publish(false);$('ad').onclick=()=>publish(true)
$('angle').onclick=()=>{angle=(angle+1)%3;$('angle').textContent=['Kamera utama','Jarak dekat','Sudut lebar'][angle]+' · Ganti sudut'}
$('next').onclick=()=>{if(state!=='review')return;respond('ignore');if(day===12)return election();day++;frames=[];changeCrowd();office()}
$('replay').onclick=()=>{spoken=-1;beat=0;replayStart=performance.now();$('player').hidden=false}
let last=0
function frame(now){
 requestAnimationFrame(frame)
 if(now-last<40||!$('help').hidden||document.hidden){if(state==='shoot'&&(!$('help').hidden||document.hidden))started+=now-last; if(!$('help').hidden||document.hidden)last=now;return}
 last=now;time=now/1000
 if(state==='review'&&!$('player').hidden){
  const index=Math.floor((now-replayStart)/100)
  if(index<frames.length){
   if(emotion===1){$('caption').hidden=false;$('caption').textContent=narrate(Math.max(0,index/10-farmDelay()))}
   $('player').getContext('2d').drawImage(frames[index],0,0);return}
  $('caption').hidden=true;stopVoice();$('player').hidden=true
 }
 draw()
 if(state==='shoot'){
  const t=now-started;$('filmbar').style.width=Math.min(100,100*t/filmLength())+'%'
  if(recording&&t>=frames.length*100&&frames.length<filmLength()/100){
   const c=document.createElement('canvas');c.width=320;c.height=Math.round(320/cam.aspect)
   c.getContext('2d').drawImage(canvas,0,0,c.width,c.height)
   if(!frames.length){$('player').width=c.width;$('player').height=c.height}
   do{frames.push(c)}while(frames.length*100<=t&&frames.length<filmLength()/100)
  }
  if(t>=filmLength())settle()
 }
}

// Sagara: original pentatonic score. Schedule only a short buffer ahead.
let sound=true,ac,bus,beat=0,when=0,spoken=-1,storyboard=[]
const speechEngine=window.speechSynthesis
function ring(f,at,duration,volume,type='sine',slide=1){
 const osc=ac.createOscillator(),env=ac.createGain()
 osc.type=type;osc.frequency.setValueAtTime(f,at)
 osc.frequency.exponentialRampToValueAtTime(f*slide,at+duration)
 env.gain.setValueAtTime(.0001,at)
 env.gain.exponentialRampToValueAtTime(volume,at+.014)
 env.gain.exponentialRampToValueAtTime(.0001,at+duration)
 osc.connect(env).connect(bus);osc.start(at);osc.stop(at+duration+.03)
}
function score(){
 if(!sound||!ac||ac.state!=='running'||document.hidden)return
 const sad=emotion===1&&(state==='shoot'||!$('player').hidden)
 const scale=[196,220,261.63,293.66,329.63,392,440,523.25]
 const melody=sad?[5,4,3,-1,2,3,1,-1,3,2,1,-1,0,-1,-1,-1]:
 [2,3,5,-1,4,3,2,1,0,-1,2,3,1,2,0,-1,3,4,5,7,6,-1,5,3,4,2,3,1,2,-1,0,-1]
 when=Math.max(when,ac.currentTime+.025)
 while(when<ac.currentTime+.22){
  const f=scale[melody[beat%melody.length]]
  if(f){
   // Paired metallophone tones and a soft bamboo-flute-like phrase.
   ring(f,when,1.55,.12);ring(f+2,when,1.12,.054)
   ring(f*3.87,when,.19,.027)
   if(beat%4===0)ring(f*2,when+.03,1.6,.04,'triangle',.992)
  }
  if(beat%8===0){ring(98,when,3,.19);ring(149,when,2.4,.07)}
  if(!sad&&[0,3,5,6].includes(beat%8))ring(beat%2?295:164,when,.19,.18,'sine',.46)
  when+=sad?.48:.316;beat++
 }
}
function unlock(){
 if(!sound||document.hidden)return
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 if(!ac){
  ac=new Audio();bus=ac.createGain();bus.connect(ac.destination);bus.gain.value=.48
  setInterval(score,85)
 }
 if(ac.state!=='running')ac.resume().then(score).catch(()=>{})
 else score()
}
function stopVoice(){if(speechEngine)speechEngine.cancel()}
$('sound').onclick=()=>{
 sound=!sound
 $('sound').textContent=sound?'♫ ON':'♫ OFF'
 if(!sound){stopVoice();ac?.suspend()}else {unlock();if(state==='end'&&winnerIndex!==null)playVictory()}
}
document.addEventListener('pointerdown',e=>{if(e.target!==$('sound'))unlock()},{passive:true})
document.addEventListener('keydown',unlock)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopVoice();ac?.suspend()}else unlock()
})
function sceneText(){
 const scenes=[
 ['Seusai acara, seorang ibu menitipkan surat.','“Anak saya terpaksa berhenti sekolah.”','Dulu ibu saya juga bingung membayar sekolah.','Kalau terpilih, ingat surat itu, Pak.'],
 ['Seorang petani menunjukkan padi yang mengering.','Ayah saya pernah kehilangan satu musim panen.','Saya ingat beliau pulang dengan tangan kosong.','Kami butuh air sebelum musim tanam, Pak.'],
 ['Seorang anak membagi nasinya untuk adiknya.','Saya ingat ibu selalu bilang sudah kenyang.','Ternyata beliau menyisihkan nasi untuk kami.','Bisakah dapur ini tetap buka setelah pemilu?'],
 ['Di depan wartawan, suara Jowi mulai bergetar.','Dulu saya kerja harian untuk menghidupi ibu.','Sekarang orang bilang semua ini sandiwara.','Kami dengar, Pak. Sekarang tunjukkan hasilnya.'],
 ['Seorang warga membawa foto rumahnya yang terendam.','Malam itu saya berjanji akan kembali.','Maaf, sampai hari ini air masih masuk rumah.','Besok turun lagi bersama kami, Pak?']
 ]
 const i=selected===16?(counts[16]?4:3):[2,14].includes(selected)?2:selected===7?1:[6,8,9].includes(selected)?4:[12,13,15].includes(selected)?0:[0,1,4][day%3]
 return scenes[i]
}
function narrate(seconds){
 const i=seconds<3?0:seconds<6.7?1:seconds<10.6?2:3
 const line=storyboard[i]
 if(i!==spoken){
  spoken=i
  const voice=sound&&speechEngine?.getVoices().find(v=>/^id[-_]/i.test(v.lang)&&v.localService)
  if(voice){
   stopVoice()
   const u=new SpeechSynthesisUtterance(line)
   u.lang='id-ID';u.voice=voice;u.rate=1.08;u.pitch=i===3?1.08:.94
   speechEngine.speak(u)
  }
 }
 return (i===0?'Narator':i===3?'Warga':candidates[candidate][1])+' · '+line
}
const filmLength=()=>farmDelay()*1000+(emotion===1?14500:8800)


// Sagara's fictional press round. Only completed days can substantiate a claim.
const channels=['Tanpa kritik','Kritik terbuka','Buzzer Sagara','Buzzer dukung diri']
const pressCost=[0,1,4,4]
const claims=['Mengulang agenda','Mengabaikan isu warga','Sibuk pencitraan']
const who=i=>candidates[i][1]
let incoming=[],pressPlan,pressCash
function proof(target,issue){
 const recent=history.slice(-3)
 const ids=recent.map(e=>e.actions[target])
 const repeat=ids.find((a,i)=>ids.indexOf(a)!==i)
 const misses=recent.filter(e=>!(target===candidate&&e.followedUp)&&!relevant(e.actions[target],e.topic))
 const publicity=recent.filter(e=>imageOnly(e.actions[target])||(target===candidate&&e.funded?.kind==='citizen'))
 return [
  repeat!==undefined?tasks[repeat][0]+' dilakukan berulang':'',
  misses.length>=2?misses.length+' agenda melewatkan isu warga':'',
  publicity.length>=2?publicity.length+' agenda pencitraan':''
 ][issue]
}
function readPlan(){
 const mode=+$('channel').value,target=+$('criticTarget').value,issue=+$('claim').value
 return {from:candidate,target:mode===3?candidate:target,issue,mode,cost:pressCost[mode]}
}
function previewPress(){
 const p=readPlan(),self=p.mode===3
 $('pressLabel').textContent=p.mode?channels[p.mode]+' → '+who(p.target)+' · '+rp(p.cost):'Kritik & buzzer'
 $('criticTarget').hidden=self;$('claim').hidden=self;$('critiqueNote').hidden=self
 $('proof').textContent=self?'Dukungan diri sendiri: bonus atau pengurangan poin game.':proof(p.target,p.issue)||'Belum ada bukti dalam 3 hari terakhir. Kritik bisa berbalik.'
 $('supportNote').hidden=!self
 $('pressOptions').hidden=!p.mode
}
function pressMorning(){
 $('press').open=false
 $('channel').value='0'
 $('criticTarget').innerHTML=candidates.map((c,i)=>i===candidate?'':'<option value="'+i+'">'+c[1]+'</option>').join('')
 $('claim').selectedIndex=0
 incoming=[]
 if(day>1){
  const rank=survey()
  for(const from of [enemy,3-candidate-enemy]){
   if(pressCash[from]<1||Math.random()>(day%3===0?.86:.53))continue
   const options=candidates.map((_,i)=>i).filter(i=>i!==from)
   const score=i=>rank[i]+(claims.some((_,j)=>proof(i,j))?13:0)+Math.random()*12
   const target=score(options[0])>=score(options[1])?options[0]:options[1]
   const issue=claims.findIndex((_,i)=>proof(target,i))
   if(issue<0&&Math.random()<.7)continue
   const mode=pressCash[from]>=4&&Math.random()<.45?2:1
   incoming.push({from,target,mode,issue:issue<0?1:issue})
  }
 }
 $('warning').hidden=!incoming.length
 $('warning').textContent=incoming.map(a=>who(a.from)+' → '+who(a.target)+' · '+channels[a.mode]+' · '+claims[a.issue]).join(' / ')+(incoming.some(a=>a.target===candidate)?' — Ikuti isu hari ini untuk meredam kritik.':'')
 previewPress()
}

// Every hit is resolved once. Presentation never changes the survey.
let hitQueue=[],hitTimer,pressScene=null,pressSceneSerial=0
function clearHits(){
 clearTimeout(hitTimer);hitQueue=[];pressScene=null;pressSceneSerial++;$('hit').hidden=true;$('debateCaption').hidden=true
}
function attackLine(h){return who(h.target)+', saya keberatan.'}
function attackReply(h){return h.target===0?jowiReply:'Saya mendengar keberatan itu.'}
function startPressScene(h){
 const serial=++pressSceneSerial,sc={h,ready:false,start:performance.now(),spoken:-1};pressScene=sc
 $('debateCaption').hidden=false;$('debateCaption').textContent=who(h.from)+' → '+who(h.target)+' · Menyiapkan adegan…'
 const activate=()=>{
  if(state!=='review'||pressScene!==sc||serial!==pressSceneSerial)return
  clearTimeout(hitTimer);sc.ready=true;sc.start=performance.now();sc.spoken=0
  $('debateCaption').textContent=who(h.from)+' kepada '+who(h.target)+': “'+attackLine(h)+'”'
  speakLocal(attackLine(h));hitTimer=setTimeout(showHit,6700)
 }
 hitTimer=setTimeout(()=>{if(pressScene===sc&&!sc.ready)activate()},7500)
 Promise.allSettled([load(candidates[h.from][0]),load(candidates[h.target][0])]).then(()=>{if(!sc.ready)activate()})
}
function drawPressScene(){
 if(!pressScene?.ready)return false
 const {h,start}=pressScene,t=(performance.now()-start)/1000
 const attacker=actors.get(candidates[h.from][0]),target=actors.get(candidates[h.target][0]),reply=t>=3.6
 if(reply&&pressScene.spoken!==1){pressScene.spoken=1;$('debateCaption').textContent=who(h.target)+' menjawab: “'+attackReply(h)+'”';speakLocal(attackReply(h))}
 if(!attacker||!target)return false
 for(const a of actors.values())a.root.visible=false
 groups.forEach(o=>o.visible=false);sun.intensity=.9;photograph(0,false,false)
 attacker.root.visible=target.root.visible=true
 attacker.dress?.(-1);target.dress?.(-1)
 attacker.root.position.set(-.73,0,0);target.root.position.set(.73,0,0)
 pose(attacker,reply?0:4,false,t,1,!reply);pose(target,reply?0:3,false,t+.5,-1,reply)
 attacker.root.rotation.y=.8;target.root.rotation.y=-.8
 for(let i=0;i<shadows.length;i++){shadows[i].visible=i<2;if(i<2)shadows[i].position.set(i===0?-.73:.73,.006,0)}
 const intro=t<1.05,focus=reply?.73:-.73,dist=(intro?3.7:2.1)*Math.max(1,.79/cam.aspect)
 cam.position.set(intro?0:focus*.56,1.58,dist);cam.lookAt(intro?0:focus,1.28,0)
 r.render(world,cam);return true
}
// Inline display lettering. Outlines are shared across all sizes and devices.
const hitLetters={
 C:'M10 0H40V14H16V46H40V60H0V10Z',
 O:'M10 0H42V50L32 60H0V10ZM16 14V46H26V14Z',
 M:'M0 60V0H17L26 24L36 0H52V60H37V29L26 52L15 29V60Z',
 B:'M0 0H35L42 7V24L35 30L42 35V51L33 60H0ZM16 13V24H26V13ZM16 36V47H26V36Z',
 S:'M10 0H43L40 14H16V22L42 29V50L32 60H0L3 46H26V39L0 32V10Z',
 U:'M0 0H16V46H26V0H42V50L32 60H0Z',
 E:'M0 0H41L38 14H16V23H35V36H16V46H41L38 60H0Z',
 F:'M0 0H43L40 15H17V24H37L34 38H17V60H0Z',
 A:'M0 60L10 0H39L48 60H31L30 50H17L16 60ZM21 14L19 36H28L26 14Z',
 I:'M0 0H17V60H0Z',L:'M0 0H17V45H40L37 60H0Z',
 '!':'M1 0H20L16 40H3ZM2 45H17V60H2Z',
 '×':'M0 14L10 4L25 19L40 4L50 14L35 29L50 44L40 54L25 39L10 54L0 44L15 29Z',
 2:'M0 0H36L43 7V29L17 41V46H44L41 60H0V33L26 21V14H0Z',
 3:'M0 0H44V23L36 30L43 36V51L34 60H0V46H27V36H9V23H27V14H0Z',
 4:'M12 0H30L17 31H29V19L44 12V31H50V45H44V60H28V45H0V29Z'
}
function hitArt({chain,fail}){
 const defs=[]
 function stamp(id,str,x,y,w,h,fill){
  let dx=0
  const pieces=[...str].map(c=>{
   const piece='<path transform="translate('+dx+')" d="'+hitLetters[c]+'"/>'
   dx+=({4:50,'×':50,M:52,I:17,'!':20,A:48,C:40,L:40,E:40}[c]||42)+3
   return piece
  }).join('')
  defs.push('<g id="'+id+'" fill-rule="evenodd">'+pieces+'</g>')
  const use=(offset,color,border,size)=>`<use href="#${id}" y="${offset}" fill="${color}" stroke="${border}" stroke-width="${size}"/>`
  return `<g transform="translate(${x} ${y}) skewX(-13) scale(${w/(dx-3)} ${h/60})" stroke-linejoin="round">`+
    use(7,'#110b25','#110b25',10)+use(5,'var(--edge)','#110b25',7)+use(0,'none','#110b25',8)+use(0,'url(#'+fill+')','#fff8ec',1.2)+'</g>'
 }
 const logo=stamp('chainLogo','COMBO',118,79,274,56,'metal')+
  stamp('outcomeLogo',fail?'FAIL!':'SUCCESS!',fail?109:83,151,fail?257:312,65,'heat')+
  stamp('timesLogo','×',402,124,49,57,'metal')+
  stamp('digitLogo',String(chain),465,56,119,156,'metal')
 const rays=Array.from({length:22},(_,i)=>`<path transform="rotate(${i*137.51} 403 150)" d="M${495+i%5*13} 150l${48+i%4*19} -5 -22 6 10 3Z" fill="${i%2?'white':'var(--flare)'}"/>`).join('')
 return `<svg viewBox="0 0 620 302" aria-hidden="true">
 <defs>${defs.join('')}
 <linearGradient id="heat" x2="0" y2="1"><stop stop-color="white"/><stop offset=".28" stop-color="var(--pale)"/><stop offset=".51" stop-color="var(--flare)"/><stop offset=".52" stop-color="var(--mid)"/><stop offset=".91" stop-color="var(--bottom)"/><stop offset="1" stop-color="var(--pale)"/></linearGradient>
 <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#fff88c"/><stop offset=".4" stop-color="#ffef00"/><stop offset=".48" stop-color="#fff538"/><stop offset=".5" stop-color="#ffbf00"/><stop offset=".88" stop-color="#ffdf00"/><stop offset="1" stop-color="#fff65a"/></linearGradient>
 <pattern id="dot" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.3" fill="#fff" opacity=".3"/></pattern></defs>
 <g fill="var(--edge)"><path d="M0 98L264 103 128 62 375 89 341 25 423 76 490 2 486 78 611 46 548 116 620 119 545 174 596 204 470 210 492 276 367 226 128 262 200 227 0 242 80 179 23 166 112 148Z"/>
 <path fill="url(#dot)" d="M32 107L545 64 609 119 526 207 51 234Z"/></g>
 <path fill="#140e27" d="M28 126L157 102 63 91 564 83 535 148 606 143 469 235 74 231 114 206 4 209 147 152Z"/>
 <g class="sparks">${rays}</g>
 <path fill="var(--flare)" d="M4 143L174 127 81 148H119L23 163 69 143ZM613 217L408 231 530 234Z"/>
 ${logo}
 <path class="glint" fill="white" d="M488 21L494 51 525 56 494 61 488 95 482 61 450 56 482 51Z"/>
 </svg>`
}
function showHit(){
 const h=hitQueue.shift(),el=$('hit')
 if(!h){el.hidden=true;pressScene=null;$('debateCaption').hidden=true;stopVoice();return}
 el.hidden=false;el.className=h.fail?'reverse':''
 $('hitNames').textContent=who(h.from)+'  →  '+who(h.target)
 $('art').innerHTML=hitArt(h)
 el.setAttribute('aria-label','Combo ×'+h.chain+(h.fail?' FAIL':' SUCCESS'))
 $('hitReason').textContent=h.reason
 el.style.animation='none';void el.offsetWidth;el.style.animation=''
 if(sound&&ac?.state==='running'){
  ring(140,ac.currentTime,.26,.28,'triangle',.35)
  ring(h.fail?290:420,ac.currentTime+.055,.25,.13,'triangle',h.fail?.43:1.55)
 }
 startPressScene(h)
}
function chainSize(id,video){return 2+Number(video)+Number(relevant(id))}
function pressRound(actions){
 const reports=[]
 clearHits()
 for(const a of pressPlan.mode?[pressPlan,...incoming]:incoming){
  const {from,target,mode,issue}=a
  if(mode===3){
   const before=survey()[from],fail=Math.random()<.28
   for(const row of zones)row[from]=Math.max(4,row[from]+(fail?-3:3))
   const delta=survey()[from]-before
   reports.push(who(from)+' · Buzzer dukung diri sendiri · '+(fail?'FAIL':'SUCCESS')+'\nSurvei '+(delta>=0?'+':'')+delta.toFixed(2)+' poin persentase')
   continue
  }
  if(from!==candidate)pressCash[from]-=pressCost[mode]
  const evidence=proof(target,issue)
  const exposed=mode===2&&Math.random()<.28
  const rebuttal=!!evidence&&!exposed&&relevant(actions[target])
  const reversed=rebuttal&&Math.random()<.55
  const fail=!evidence||exposed||reversed
  const chain=chainSize(actions[from],from===candidate&&recording)
  const victim=fail?from:target,winner=fail?target:from
  const scale=rebuttal&&!reversed?.4:1
  const loss=((mode===2?6:3)+chain-2)*scale
  const boost=(chain-1)*scale
  const before=survey()
  for(const row of zones){
   row[victim]-=Math.min(loss,Math.max(0,row[victim]-4))
   row[winner]+=boost
  }
  const after=survey()
  const reason=exposed?'Buzzer terbongkar':!evidence?'Tanpa bukti':reversed?'Sanggahan '+who(target)+' berhasil':rebuttal?'Serangan diredam':'Kritik terbukti'
  const change=i=>who(i)+' '+(after[i]>=before[i]?'+':'')+(after[i]-before[i]).toFixed(2)
  hitQueue.push({from,target,chain,fail,reason})
  reports.push(who(from)+' → '+who(target)+' · '+channels[mode]+' · COMBO ×'+chain+' · '+(fail?'FAIL':'SUCCESS')+'\n'+claims[issue]+' — '+reason+(evidence?' · '+evidence:'')+'\nSurvei (poin persentase) '+change(from)+' / '+change(target))
 }
 $('pressNews').hidden=!reports.length
 const jowiCritic=(pressPlan.mode&&pressPlan.mode!==3&&pressPlan.target===0)||incoming.some(a=>a.target===0)
 if(jowiCritic)reports.push('Jowi (dialog fiktif): “'+jowiReply+'”')
 $('pressNews').textContent=reports.join('\n\n')
 return reports
}
for(const id of ['channel','criticTarget','claim'])$(id).onchange=()=>{previewPress();select(selected)}


// A public complaint is separate from campaign attacks. Use completed days plus today's action.
let complaint=null,mutedCount=0
const imageOnly=id=>[0,1,16,17,18,19,20].includes(id)
function publicReaction(actions){
 const id=actions[candidate],recent=history.slice(-2).map(e=>e.id).concat(id)
 const show=imageOnly(id)&&(funded?.kind==='citizen'||(!history.at(-1)?.followedUp&&(history.at(-1)?.funded?.kind==='citizen'||recent.length>=2&&recent.slice(-2).every(imageOnly))))
 const missed=!relevant(id)
 const active=show||neglect>=2||(missed&&imageOnly(id))||(missed&&[2,3,14,15].includes(id))
 $('protest').hidden=!active
 complaint=null
 if(!active)return
 const reason=show?'Sudah beberapa kali tampil, tapi mana kerja nyatanya?':
  'Kami meminta perhatian untuk masalah “'+cases[topic][0]+'”. Mengapa malah '+tasks[id][0].toLowerCase()+'?'
 const loss=show&&missed?7:show||neglect>=2?5:3
 const risk=Math.min(90,30+20*mutedCount)
 complaint={loss,risk,reason}
 $('objection').textContent='“'+reason+'”'
 $('respond').hidden=false
 $('ignore').textContent='Biarkan · −'+loss+' poin'
 $('mute').textContent='Bungkam · Rp2 jt'
 $('repair').textContent='Kirim tim · Rp3 jt'
 $('stakes').textContent='Tim menindaklanjuti keluhan (−1 poin). Menutup komentar di kanal simulasi bisa terbongkar ('+risk+'%, −'+(loss+4)+' poin). Poin berlaku di tiap wilayah. Lanjut tanpa memilih berarti membiarkan.'
 updateChoices()
}
function updateChoices(){
 $('repair').disabled=money<3
 $('mute').disabled=money<2
}
function respond(kind){
 if(state!=='review'||!complaint)return
 const {loss,risk,reason}=complaint
 const cost=kind==='repair'?3:kind==='mute'?2:0
 if(cost>money)return
 complaint=null
 const entry=history.at(-1)
 money-=cost;entry.cost+=cost
 let penalty=loss,summary='Kritik dibiarkan menyebar'
 if(kind==='repair'){
  penalty=1;neglect=0
  summary=['Tim membersihkan saluran','Paket pangan disalurkan','Tim mempertemukan bengkel dengan pemasok','Tim memeriksa irigasi','Tim mengisi tandon air','Teknisi memeriksa lampu gang','Buku dipinjamkan ke murid','Dapur sekolah dibuka','Tim membersihkan bantaran','Tim membuka laporan kerja untuk warga'][topic]
  entry.followedUp=true
 }else if(kind==='mute'){
  mutedCount++
  const leak=Math.random()*100<risk
  penalty=leak?loss+4:0
  summary=leak?'Tangkapan layar tersebar. Warga mengecam pembungkaman':'Komentar disembunyikan. Keluhan belum selesai'
 }
 const before=survey()[candidate]
 for(const row of zones)row[candidate]=Math.max(4,row[candidate]-penalty)
 const diff=(survey()[candidate]-before).toFixed(2)
 const result=summary+' · Survei '+diff+' poin persentase.'
 entry.detail+=' · Kritik warga “'+reason+'” '+result
 $('respond').hidden=true
 $('stakes').textContent=result
 $('post').disabled=posted||money<1
 $('ad').disabled=!posted||advertised||money<3
 stats()
}
for(const key of ['ignore','repair','mute'])$(key).onclick=()=>respond(key)


// Paddy geometry is created only when the player visits the field.
let paddy
function tuft(p,x,z,n,height){
 const positions=[],colors=[]
 for(let i=0;i<n;i++){
  const a=2.4*i,h=height*(.63+.37*Math.sin(i*3.13+1.8)**2),dx=Math.cos(a)*h*.46,dz=Math.sin(a)*h*.46
  const w=.015*Math.cos(a),v=.015*Math.sin(a)
  positions.push(-v,0,w, v,0,-w, dx,h,dz)
  colors.push(.025,.065,.005,.055,.13,.018,.28,.44,.04)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 return mesh(g,p,x,0,z,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
}
function fieldMotion(a,t){
 if(!paddy){
  const g=groups[7],weed=tuft(g,.19,.49,36,.35)
  ball(weed,0,.018,0,.044,.035,.042,0x59412b)
  const grass=tuft(g,.57,.25,24,.37)
  for(let side of [-1,1])for(let j=0;j<13;j++){
   const copy=grass.clone()
   copy.position.set(side*(.59+.35*(j%3)),0,.83-.235*j)
   copy.rotation.y=j;copy.scale.y=.7+.48*Math.sin(j)**2
   g.add(copy)
  }
  paddy={weed,tip:new V()}
 }
 const {weed,tip}=paddy
 if(t<3.55)weed.position.set(.317,0,.36)
 else{
  const hand=a.rig.middle_01_l||a.rig.hand_l
  hand.o.getWorldPosition(tip)
  const rise=T.MathUtils.smoothstep(t,3.55,3.85)
  weed.position.set(.317,0,.36).lerp(tip,rise)
  weed.position.y-=.18*rise;weed.position.x-=.045*rise
 }
 weed.rotation.z=t<3.3?0:.34*Math.sin((t-3.3)*4)
}
function farmPose(rot,t){
 const walk=Math.min(1,t/2.2),swing=Math.sin(walk*8*pi),squat=T.MathUtils.smoothstep(t,2.2,3.5)-T.MathUtils.smoothstep(t,3.85,5.6)
 const lift=T.MathUtils.smoothstep(t,3.55,4.55)
 rot('spine_03',.08+1.33*squat,0,-.08*squat)
 rot('head',.09+.65*squat)
 for(const s of [-1,1]){
  const k=s===1?'_l':'_r'
  const leg=.39*s*swing
  rot('thigh'+k,leg-1.01*squat,0,s*.085)
  rot('calf'+k,Math.max(0,-leg)*.68+.92*squat)
  rot('foot'+k,0)
  rot('upperarm'+k,s*.31*swing-.16+.18*squat-.29*lift,0,s*.13)
  rot('lowerarm'+k,s*.26*swing-.34+.21*squat-.81*lift,0,s*.1)
 }
 return .028*Math.abs(swing)-.42*squat
}
const farmDelay=()=>selected===7?3.4:0

let raised=0,receipts=[],funded=null
function fund(kind){
 if(state!=='office'||money>1||funded)return
 const citizen=kind==='citizen'
 const count=receipts.filter(o=>o.kind===kind).length
 const amount=citizen?Math.max(1,Math.floor((2+Math.random()*6)*survey()[candidate]/33/(1+.45*count))):eliteAmount(candidate)
 const leaked=!citizen&&Math.random()<.6
 const change=citizen?(count?-2:1):leaked?-9:0
 const before=survey()[candidate]
 for(const row of zones)row[candidate]=Math.max(4,row[candidate]+change)
 const note=(citizen?'Patungan warga':'Dana oligarki')+' +'+rp(amount)+' · '+(citizen?(count?'Warga mulai jenuh dengan pencitraan.':'Aksi pencitraan menarik simpati.'):leaked?'Media mengungkap sponsor besar. Warga meragukan independensi calon.':'Belum tersorot media.')+' Survei '+(survey()[candidate]-before).toFixed(2)+' poin persentase.'
 funded={day,kind,amount,note,leaked}
 receipts.push(funded);money+=amount;raised+=amount
 $('funding').hidden=true;$('receipt').textContent=note;$('receipt').hidden=false
 stats();skillMenu();select(selected)
}
$('donate').onclick=()=>fund('citizen')
$('oligarch').onclick=()=>fund('elite')

home();requestAnimationFrame(frame)
