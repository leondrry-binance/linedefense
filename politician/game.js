'use strict'
const $=id=>document.getElementById(id),T=THREE,V=T.Vector3,Q=T.Quaternion,pi=Math.PI
const candidates=[
 ['jowi','Jowi','Buruh harian dengan kemeja tambalan. Dalam kisah Sagara, gaya sederhana membuatnya dikenal warga sejak awal.','Popularitas awal 36%. Dana Rp48 jt, tengah. Kerja lapangan hemat Rp1 jt; dana oligarki simulasi Rp18–28 jt. Seimbang di desa dan kota.','#d9442d'],
 ['kang_didi','Kang Didi','Pengurus balai warga bersorban putih. Ia dikenal dekat dengan warga dan komunitas kampung dalam cerita Sagara.','Popularitas awal 35%. Dana Rp36 jt, terkecil. Bonus popularitas +0,8 poin game per aksi, risiko reputasi 25%. Tiap hari minimal 2 kegiatan gratis dibantu warga (balai, truk, dapur umum), lebih banyak kalau militan kuat. Kuat di desa · Militan tinggi, netizen rendah.','#128375'],
 ['wowi','Wowo','Ketua koperasi bertubuh besar dan mudah naik pitam. Di dunia fiktif Sagara, riwayat kedekatan dengan oligarki dan mafia fiktif membuat sebagian warga meragukannya.','Popularitas awal 29%, terendah. Dana Rp60 jt, terbesar. Interaksi video bertambah 30%. Kuat di kota · Netizen tinggi, militan rendah.','#4561ae']]
const tasks=[
 ['Pencitraan',2,3,'Alun-alun','Menyapa warga di depan kamera.',0],
 ['Pasang spanduk',3,4,'Simpang kota','Membentangkan slogan kampanye.',0],
 ['Bagi bansos',6,7,'Balai warga','Menyerahkan paket kebutuhan pokok.',1],
 ['Mobil nasional Esempe',9,10,'Pameran otomotif','Memperlihatkan prototipe mobil nasional Esempe.',0],
 ['Gorong-gorong',0,5,'Saluran timur','ULTI Jowi: bonus 6 poin dukungan game, cooldown 2 hari.',4],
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
 tasks.push(['Bagi kaus',3,3,'Balai warga','Membagikan kaus Sagara kepada warga. Kegiatan seremonial ini tidak otomatis menyelesaikan laporan warga.',0],['Pemulihan',0,0,'Pos kesehatan','Kandidat beristirahat setelah insiden kartun. Tidak ada aktivitas kampanye hari ini.',0])
// Skill pendukung (id 23+): dijalankan bersamaan dengan agenda dalam satu klip, tanpa adegan sendiri. Bonus besar bila cocok dengan laporan warga hari ini.
tasks.push(['Kerja bakti',1,0,'Lokasi laporan','Mengajak warga bergotong royong sambil menjalankan agenda: air, irigasi dan sungai.',0],['Warung buruh',0,0,'Warung buruh','Menyerap keluhan harga dan upah sambil menjalankan agenda.',0],['Ronda & doa',0,0,'Pos ronda','Menggerakkan warga ronda dan doa bersama sambil menjalankan agenda.',0],['Pengajian anak',1,0,'Balai warga','Mengajak orang tua memperhatikan sekolah dan makan anak sambil menjalankan agenda.',0],['Orasi',2,0,'Mimbar koperasi','Berorasi tentang harga, pasokan dan usaha kecil sambil menjalankan agenda.',4],['Gebrak meja',1,0,'Balai warga','Menagih janji dan pencemar dengan lantang sambil menjalankan agenda.',4])
const isBuff=i=>i>=23
const buffKits=[[23,24],[25,26],[27,28]],buffTopics={23:[0,3,8],24:[1,2,9],25:[5,4,7],26:[6,7,1],27:[1,2,3],28:[9,0,8]}
let chosenBuff=-1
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
  8:'Warga menyusun daftar janji yang harus ditagih.',20:'Rival diminta menjelaskan rekam jejaknya. Warga juga menunggu jawaban Wowo.',11:'Lampu yang sudah menyala memberi warga bukti kerja nyata.',13:'Rak buku terisi dan bisa diperiksa langsung oleh warga.'}]
]
const relevant=(i,id=topic)=>cases[id][2][i]!==undefined
const visitScenery=[1,1,0,2,1,1,3,3,2,0]
const visitPlaces=['Gang Timur','Pasar Sagara','Bengkel kota','Sawah utara','Kampung Muara','Kampung Jati','Kampung Anyam','Dapur warga','Kali Sagara','Alun-alun']
const taskPlace=i=>i===18?visitPlaces[topic]:tasks[i][3]
const reasonForDrain=()=>relevant(4)?cases[topic][1]:'Saluran Timur dilaporkan mampet. Pemeriksaan ini terpisah dari persoalan utama hari ini.'
const moods=['Tenang','Menangis','Sedih','Kecewa','Marah']
const DANCE_BPM=132,DANCE_PULSE=pi*DANCE_BPM/60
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
let dusk,scenery,photoRequested=false
function loadScenery(){
 if(photoRequested)return;photoRequested=true
 const script=document.createElement('script');script.src='assets/sagara.js';script.async=true
 script.onerror=()=>{photoRequested=false;script.remove()}
 script.onload=()=>{
 scenery=new T.TextureLoader().load(locationAtlas,texture=>{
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
 script.remove()
 }
 document.head.append(script)
}
function photograph(id,close,night){
 if(!scenery?.image)return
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
const studio=group();studio.visible=false
box(studio,0,-.03,-.4,7,.06,6,0x2b3a3d);box(studio,0,1.6,-1.4,7,3.6,.1,0x1b4a52)
box(studio,-1.5,1.9,-1.32,.3,.5,.04,0xc9a24f);box(studio,1.5,1.9,-1.32,.3,.5,.04,0xb04a3a);box(studio,0,2.7,-1.32,1.2,.08,.04,0x4fa89a)
box(studio,0,.37,.46,2.1,.74,.5,0x8a5a36);box(studio,0,.76,.46,2.2,.04,.56,0x5b3a22)
for(const s of [-1,1]){cylinder(studio,s*.27,.9,.46,.011,.011,.32,0x222222);ball(studio,s*.27,1.08,.46,.04,.055,.04,0x111111);cylinder(studio,s*.27,.77,.46,.07,.07,.02,0x222222)}
let podSpeaker=-1,podStart=0,podCamX=0,podLastT=0
function preloadHosts(){load('host_pria').catch(()=>{});load('host_wanita').catch(()=>{})}
let hostsDressed=false
function dressHosts(A,B){
 // Rapikan model (ukuran dari profil wajah): rambut, alis, dalam mulut gelap, kerah halus.
 const W=new V()
 for(const o of [A,B]){o.root.position.set(0,0,0);o.root.rotation.set(0,0,0)}
 world.updateMatrixWorld(true)
 const put=(bone,mesh,x,y,z)=>{mesh.position.set(x,y,z);world.add(mesh);world.updateMatrixWorld(true);bone.attach(mesh)}
 const dark=new T.MeshBasicMaterial({color:0x1c1612,side:T.DoubleSide}),mouthMat=new T.MeshBasicMaterial({color:0x2a0d0d})
 const spec=[[A,{front:.036,mouthY:1.487,mouthZ:.034,eyeY:1.556,browZ:.037,top:1.56,cz:-.067}],[B,{front:.07,mouthY:1.485,mouthZ:.072,eyeY:1.56,browZ:.07,top:1.565,cz:-.03}]]
 for(const [o,s] of spec){
  o.root.traverse(m=>{if(m.name==='Eyebrows'||m.name==='Hair'||m.name==='Peci'||m.name==='Hijab'||m.name==='HijabDrape')m.visible=false})
  const head=o.rig.head.o
  for(const sd of [-1,1]){
   const br=new T.Mesh(new T.BoxGeometry(.034,.0072,.008),dark);br.rotation.z=sd*.09;put(head,br,sd*.03,s.eyeY+.021,s.browZ+.002)
  }
  const mouth=new T.Mesh(new T.SphereGeometry(1,14,10),mouthMat);mouth.scale.set(.025,.019,.014);put(head,mouth,0,s.mouthY-.003,s.mouthZ-.011)
 }
 // Rambut Bang Roni: tutup rambut miring ke belakang, garis rambut di dahi dan menyambung ke pelipis.
 const hm=new T.MeshBasicMaterial({color:0x070504}),cap=new T.Mesh(new T.SphereGeometry(1,30,20,0,Math.PI*2,0,1.85),hm)
 cap.scale.set(.083,.11,.108);cap.rotation.x=-.7;put(A.rig.head.o,cap,0,1.567,-.066)
 // Rambut Mbak Sinta: rambut pendek gelap.
 const wh=new T.Mesh(new T.SphereGeometry(1,28,20),hm);wh.scale.set(.106,.116,.11);put(B.rig.head.o,wh,0,1.58,-.045)
 // Kerah halus menutup tepi baju yang bergerigi.
 for(const o of [A,B]){let top=null;o.root.traverse(m=>{if(m.name==='Top')top=m.material})
  if(!top)continue
  const ring=new T.Mesh(new T.TorusGeometry(.068,.013,10,28),top);ring.rotation.x=Math.PI/2;ring.scale.set(1,1.05,1)
  const n=o.rig.neck_01.o.getWorldPosition(new V());put(o.rig.neck_01.o,ring,0,n.y-.028,n.z+.01)}
 // Bahu Mbak Sinta ditutup.
 {let top=null;B.root.traverse(m=>{if(m.name==='Top')top=m.material})
 for(const k of ['_l','_r']){const bone=B.rig['upperarm'+k]?.o;if(!bone||!top)continue
  const sp=new T.Mesh(new T.SphereGeometry(1,16,12),top);bone.getWorldPosition(W);sp.scale.set(.062,.066,.066);put(bone,sp,W.x,W.y,W.z)}}
 hostsDressed=true
}
function drawPodcast(){
 const A=actors.get('host_pria'),B=actors.get('host_wanita')
 $('podcast').classList.toggle('three',!!(A&&B));if(!A||!B)return false
 if(!hostsDressed)dressHosts(A,B)
 for(const a of actors.values())a.root.visible=false
 groups.forEach(o=>o.visible=false);for(const s of shadows)s.visible=false
 securityFx.visible=false;riskFx.visible=false;teleportFx.visible=false
 world.background=new T.Color(0x143a40);studio.visible=true
 const t=(performance.now()-podStart)/1000,k=podSpeaker
 A.root.visible=B.root.visible=true;A.root.position.set(-.46,-.27,0);B.root.position.set(.46,-.27,0)
 pose(A,0,false,t,1,k===0);pose(B,0,false,t+.7,-1,k===1)
 A.root.rotation.y=.28;B.root.rotation.y=-.28
 const goal=k===0?-.46:k===1?.46:0,now=performance.now(),dt=Math.min(.25,(now-(podLastT||now))/1000);podLastT=now;podCamX+=(goal-podCamX)*(1-Math.exp(-dt*7))
 const close=k>=0,dist=(close?1.05:2.6)*Math.max(1,.79/cam.aspect)
 cam.position.set(podCamX,close?1.42:1.25,dist);cam.lookAt(podCamX,close?1.28:.86,0);r.render(world,cam);return true
}
const groups=tasks.map(()=>group()),flags=[]
const banner=sign(groups[1],0,2.21,-.9,3.9,.78,'PILIH SAGARA')
for(const s of [-1,1])cylinder(groups[1],s*1.96,1.3,-.9,.03,.035,2.65,dark)
for(let i=8;i<14;i++){
 const g=groups[i]
 if(i<10){
  cylinder(g,.7,.48,-1.3,.36,.36,.96,0x267596)
  cylinder(g,.7,.98,-1.3,.38,.38,.06,dark)
  box(g,.7,.21,-.89,.06,.06,.16,cream)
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
 function foldedShirt(parent,x,y,z){const o=group(parent);o.position.set(x,y,z);box(o,0,0,0,.30,.055,.27,0x368579);for(const side of [-1,1])box(o,side*.165,.002,-.052,.09,.045,.13,0x368579);box(o,0,.033,-.076,.13,.014,.035,cream);return o}
 const shirtGift=foldedShirt(groups[21],0,1,.44);for(let i=0;i<5;i++)foldedShirt(groups[21],-1.05,.12+i*.065,-.18)
// Handheld objects use a small shared geometry set; no extra model downloads.
const activityItems=new Map()
function handItem(id,w,h,d,c){const o=group(groups[id]);box(o,0,0,0,w,h,d,c);o.visible=false;activityItems.set(id,{o,w,h,d});return o}
const handBanner=handItem(1,.44,.25,.025,0x1c7c68);sign(handBanner,0,0,.018,.42,.22,'SAGARA')
const waterJug=handItem(9,.19,.25,.16,0x70bde3);cylinder(waterJug,0,.145,0,.045,.045,.055,cream)
const torchItem=handItem(10,.055,.16,.055,dark);ball(torchItem,0,.086,0,.043,.035,.043,yellow)
const bulbItem=handItem(11,.085,.12,.085,cream);ball(bulbItem,0,.05,0,.065,.07,.065,0xffe49d)
for(const id of [12,13,15]){const b=handItem(id,.30,.045,.21,id===13?0x286777:0xa04431);box(b,0,0,.104,.28,.032,.015,cream)}
const mealBox=handItem(14,.28,.10,.23,cream);box(mealBox,0,.053,0,.285,.018,.23,0x9a5036)
// Two-bone reach: put the elbow on a comfortable bend plane and the wrist on the parcel edge.
function aimJoint(joint,child,goal,blend){
 const origin=joint.getWorldPosition(new V()),current=child.getWorldPosition(new V()).sub(origin),desired=goal.clone().sub(origin)
 if(current.lengthSq()<1e-8||desired.lengthSq()<1e-8)return
 const delta=new Q().setFromUnitVectors(current.normalize(),desired.normalize())
 const parent=joint.parent.getWorldQuaternion(new Q()),worldQ=joint.getWorldQuaternion(new Q())
 const local=parent.invert().multiply(delta.multiply(worldQ))
 joint.quaternion.slerp(local,blend);joint.updateWorldMatrix(true,true)
}
function reachParcel(actor,suffix,target,weight){return solveLimb(actor,'upperarm'+suffix,'lowerarm'+suffix,'hand'+suffix,target,weight)}
function solveLimb(actor,upperName,lowerName,endName,target,weight,knee=false){
 const u=actor?.rig[upperName]?.o,l=actor?.rig[lowerName]?.o,w=actor?.rig[endName]?.o
 if(!u||!l||!w||weight<=0)return
 const shoulder=u.getWorldPosition(new V()),elbow=l.getWorldPosition(new V()),wrist=w.getWorldPosition(new V())
 const upper=elbow.distanceTo(shoulder),lower=wrist.distanceTo(elbow)
 if(upper<.01||lower<.01)return
 const toward=target.clone().sub(shoulder),d=T.MathUtils.clamp(toward.length(),Math.abs(upper-lower)+.002,upper+lower-.004)
 if(toward.lengthSq()<1e-8)return
 toward.normalize()
 const along=(upper*upper-lower*lower+d*d)/(2*d),bend=Math.sqrt(Math.max(0,upper*upper-along*along))
 let down=knee?new V(0,0,1):elbow.clone().sub(shoulder);down.addScaledVector(toward,-down.dot(toward))
 if(down.lengthSq()<.002){down.set(0,-1,0);down.addScaledVector(toward,-down.dot(toward))}
 if(down.lengthSq()<.001)down.set(0,0,1)
 const elbowGoal=shoulder.clone().addScaledVector(toward,along).addScaledVector(down.normalize(),bend)
 const wristGoal=shoulder.clone().addScaledVector(toward,d)
 aimJoint(u,l,elbowGoal,weight);aimJoint(l,w,wristGoal,weight)
}
function parcelHandoff(donor,receiver,sec,active){
 const isShirt=selected===21,item=isShirt?shirtGift:gift;item.rotation.y=0;item.position.set(0,1,.44)
 if(!active||!donor||!receiver)return
 // Face each other in a three-quarter side view; the viewer can see both pairs of hands.
 donor.root.rotation.y=-1.0;receiver.root.rotation.y=1.12
 receiver.root.position.set(-.86,0,.13)
 donor.root.updateWorldMatrix(true,true);receiver.root.updateWorldMatrix(true,true)
 const arrive=T.MathUtils.smoothstep(sec,.2,1.2),transfer=T.MathUtils.smoothstep(sec,1.1,2.12)
 const donorReach=1-T.MathUtils.smoothstep(sec,1.82,2.55)
 const receiveReach=T.MathUtils.smoothstep(sec,.52,1.35)
 const ds=donor.rig.upperarm_l?.o.getWorldPosition(new V()),rs=receiver.rig.upperarm_l?.o.getWorldPosition(new V())
 const height=T.MathUtils.clamp(((ds?.y??1.3)+(rs?.y??1.3))/2-.26,.78,1.11)
 item.rotation.y=pi/2;item.position.set(-.22-.41*transfer,height,.32)
 item.updateWorldMatrix(true,true)
 const hold=(actor,side,weight)=>{
  for(const suffix of ['_l','_r']){
   const z=(suffix==='_l'?1:-1)*(isShirt?.125:.155)*side
   const aim=new V(item.position.x+(isShirt?.09:.11)*side,item.position.y+.015,item.position.z+z)
   reachParcel(actor,suffix,aim,weight)
  }
 }
 hold(donor,1,donorReach);hold(receiver,-1,receiveReach)
 if(active&&state==='shoot'&&sec<2.6)$('story').textContent=sec<1.25?isShirt?'Calon mengulurkan kaus dengan kedua tangan.':'Calon mengulurkan paket sembako dengan kedua tangan.':sec<2.12?isShirt?'Warga menyambut dan menerima kaus.':'Warga menyambut dan menerima paket.':isShirt?'Kaus telah diserahkan kepada warga.':'Paket telah diserahkan kepada warga.'
}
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
const securityFx=group(world);securityFx.visible=false
 const securityBurst=sign(securityFx,0,1.9,.65,.62,.27,'DUK!','#ed9a22');const stars=Array.from({length:6},(_,i)=>ball(securityFx,0,0,0,.045,.045,.045,0xffce58));
 const scooter=group(securityFx);box(scooter,0,.35,0,.35,.18,.83,0x527591);box(scooter,0,.61,-.05,.27,.095,.36,dark);box(scooter,0,.59,.40,.14,.46,.13,0x527591);box(scooter,0,.82,.42,.54,.045,.055,dark);for(const z of [-.38,.38]){const wheel=cylinder(scooter,0,.19,z,.19,.19,.10,dark);wheel.rotation.z=pi/2};scooter.rotation.y=.30;
 // Low-poly comic extras share existing primitives: no asset download.
 const comicOther=group(securityFx),comicRider=group(securityFx),otherScooter=scooter.clone(true);securityFx.add(otherScooter);
 function comicFigure(p){const head=ball(p,0,1.45,0,.19,.23,.19,0x46525b),body=box(p,0,1.03,0,.32,.48,.20,0x46525b),legs=[],arms=[];
 for(const side of [-1,1]){const leg=group(p);leg.position.set(side*.095,.78,0);box(leg,0,-.34,0,.14,.63,.15,0x46525b);box(leg,0,-.67,.05,.16,.13,.26,0x46525b);legs.push(leg);const arm=group(p);arm.position.set(side*.22,1.20,0);box(arm,0,-.24,0,.13,.47,.14,0x46525b);arms.push(arm)}return {head,body,legs,arms}}
 const comicWalkerRig=comicFigure(comicOther),comicRiderRig=comicFigure(comicRider);comicRider.scale.setScalar(.88);
 for(const leg of comicRiderRig.legs)leg.rotation.x=-.8;for(const arm of comicRiderRig.arms)arm.rotation.x=-.9;
 otherScooter.traverse(o=>{if(o.isMesh&&o.material.color?.getHex()===0x527591){o.material=o.material.clone();o.material.color.setHex(0x37464e)}});
 // Reuse a resident's full rigged mesh as a temporary, anonymous silhouette.
 const mysteryMat=new T.MeshStandardMaterial({color:0x101014,roughness:.96,metalness:0,skinning:true,morphTargets:true,morphNormals:true,side:T.DoubleSide})
 const riskFx=group(world);riskFx.visible=false;
 const riskTile=group(riskFx);box(riskTile,0,0,0,.64,.90,.07,0x263a48);const riskFace=sign(riskTile,0,0,.045,.54,.74,'?','#244c5d');sign(riskTile,0,0,-.045,.54,.74,'?','#244c5d').rotation.y=pi;
 const animateProps=props()
const shadows=[0,1,2].map(()=>ball(world,0,.006,0,.41,.012,.23,new T.MeshBasicMaterial({color:0x092b32,transparent:true,opacity:.29})))
new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}).observe(stage)
const actors=new Map(),pending=new Map()
let sequence=0,arrivals=[],candidate=0,selected=0,state='home',started=0,angle=0,time=0,emotion=0
const loadQueue=[];let assetBusy=false
function pumpAssets(){
 if(assetBusy||!loadQueue.length)return
 const job=loadQueue.shift(),{name,script,fail,promise}=job;assetBusy=true
 script.src='assets/'+name+'.js'
 script.onerror=()=>{pending.delete(name);script.remove();fail(Error(name))}
 const next=()=>{assetBusy=false;setTimeout(pumpAssets,100)}
 promise.then(next,next)
 document.head.append(script)
}
function load(name){
 if(actors.has(name))return Promise.resolve(actors.get(name))
 if(pending.has(name)){
  const job=pending.get(name),i=loadQueue.indexOf(job)
  if(i>=0&&candidates.some(c=>c[0]===name)){loadQueue.splice(i,1);loadQueue.unshift(job)}
  return job.promise
 }
 const script=document.createElement('script')
 let ok,fail
 const promise=new Promise((yes,no)=>{ok=yes;fail=no})
 const job={name,promise,ok,fail,script};pending.set(name,job)
 if(candidates.some(c=>c[0]===name))loadQueue.unshift(job);else loadQueue.push(job)
 pumpAssets();return promise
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
  const actor={root,rig,faces,tears,name,feet:{}};for(const k of ['_l','_r'])if(rig['foot'+k])actor.feet[k]=rig['foot'+k].o.getWorldPosition(new V());actor.gait=makeGait(actor);enhance(actor)
  actors.set(name,actor);job.ok(actor)
 }catch(e){job.fail(e)}finally{pending.delete(name);job.script.remove()}
}

// Pemberitahuan besar di tengah panggung saat popularitas berubah. Tampilan saja: hitungan dan aturan counter tidak diubah.
function buildDayNotices(){
 const mine=r=>r.att&&r.att.target===candidate
 const big=ledger.filter(r=>Math.abs(r.p)>=1||mine(r)&&(Math.abs(r.p)>=.05||r.att.mode!==3)),small=ledger.filter(r=>!big.includes(r)&&Math.abs(r.p)>=.05)
 const rows=big.sort((a,b)=>Math.abs(b.p)-Math.abs(a.p))
 if(small.length)rows.push({label:'Perubahan kecil digabung',icon:'•',p:small.reduce((a,r)=>a+r.p,0),s:[0,1].map(z=>small.reduce((a,r)=>a+r.s[z],0))})
 let p=dayStartPop,s=[...ledgerStart.s]
 notices=rows.filter(r=>Math.abs(r.p)>=.05||mine(r)).map(r=>{const n={...r,p0:p,p1:p+r.p,s0:[...s],s1:[s[0]+r.s[0],s[1]+r.s[1]]};p=n.p1;s=n.s1;return n})
}
function counterInfo(n){
 const a=n.att;if(!a||a.target!==candidate)return null
 if(a.resolved&&!a.offer)return null
 if(!offers.includes(a))return null
 return {a,label:'Sanggah · '+Math.round(counterChance(a,lastActions[a.target])*100)+'% · Rp2 jt'}
}
function showNotices(){
 if(noticeNow||pressScene||hitQueue.length||podNow)return
 if(podQueue.length){showPodcast();return}
 if(!notices.length)return
 const n=notices.shift();noticeNow=n
 const up=n.p>0.0499,down=n.p<-0.0499,ci=counterInfo(n),box=$('popNotice'),el=$('hit')
 const fmtp=v=>v.toFixed(1).replace('.',',')+'%',fmts=v=>(v>0?'+':v<0?'−':'')+Math.abs(Math.round(v)).toLocaleString('id-ID')
 const d0=n.s1[0]-n.s0[0],d1=n.s1[1]-n.s0[1],a=n.att
 const who2=a?who(a.from)+' → '+who(a.target):who(candidate)
 const word=up?'NAIK!':down?'TURUN!':'STABIL!'
 el.hidden=false;el.className=down?'reverse hold':up?'green hold':'hold'
 $('hitNames').textContent=n.icon+' '+who2
 $('art').innerHTML=hitArt({pop:{word:up?'NAIK!':'TURUN!',arrow:up?'▲':'▼',value:Math.abs(n.p)<.05?'0%':fmtp(Math.abs(n.p))}})
 el.setAttribute('aria-label','Popularitas '+(up?'naik ':down?'turun ':'tetap ')+fmtp(Math.abs(n.p)))
 const draw=k=>{$('hitReason').textContent=fmtp(n.p0)+' '+(up?'▲':down?'▼':'→')+' '+fmtp(n.p0+(n.p1-n.p0)*k)+'\n'+n.label+' · Desa '+fmts(d0)+' · Kota '+fmts(d1)+(n.heldN>=.05?'\n📱 Netizen menahan '+fmtp(n.heldN):'')}
 el.style.animation='none';void el.offsetWidth;el.style.animation=''
 $('nWhy').textContent=ci?.why||''
 const nb=$('nBtns');nb.replaceChildren()
 if(ci?.a){
  const y=document.createElement('button');y.textContent=ci.label;y.className='green';y.disabled=money<2;y.onclick=e=>{e.stopPropagation();hideNotice();doCounter(ci.a)}
  const k=document.createElement('button');k.textContent='Lewati';k.onclick=e=>{e.stopPropagation();hideNotice();setTimeout(showNotices,150)}
  nb.append(y,k)
 }
 nb.hidden=!ci?.a;$('nHint').hidden=!!ci?.a;$('nWhy').hidden=!ci?.why
 box.hidden=false;box.dataset.wait=ci?.a?'1':''
 const t0=performance.now(),dur=Math.abs(n.p)<.05?0:900
 clearInterval(noticeTimer);clearTimeout(noticeAuto)
 draw(dur?0:1)
 if(dur)noticeTimer=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/dur);draw(k*(2-k));if(k>=1)clearInterval(noticeTimer)},40)
 if(!ci?.a)noticeAuto=setTimeout(()=>{if(noticeNow===n){hideNotice();showNotices()}},3600)
 const pop=$('pop');pop.style.setProperty('--fc',up?'#43d17a':'#ff6b60');pop.classList.remove('flash');void pop.offsetWidth;if(up||down)pop.classList.add('flash')
 if(sound&&ac?.state==='running'){ring(140,ac.currentTime,.26,.28,'triangle',.35);ring(up?420:290,ac.currentTime+.055,.25,.13,'triangle',up?1.55:.43)}
}
function hideNotice(){clearInterval(noticeTimer);clearTimeout(noticeAuto);noticeNow=null;const b=$('popNotice');if(b)b.hidden=true;const e=$('hit');if(e&&e.classList.contains('hold')){e.hidden=true;e.className=''}}
$('popNotice').onclick=()=>{if(!noticeNow||$('popNotice').dataset.wait)return;hideNotice();setTimeout(showNotices,120)}
// Komentar warga singkat setelah tiap aksi. Hanya tampilan: tidak mengubah angka dan tidak memakai acak, jadi balancing tetap.
const villagers=['Bu Rini','Pak Joko','Mang Ujang','Teh Neng','Mbah Karto','Kang Asep']
function villageComments(gain,bad,reports){
 const fits=relevant(selected)||chosenBuff>=0&&buffTopics[chosenBuff].includes(topic),text=reports.join(' ')
 const pools=[]
 pools.push(fits?['Nah, ini yang kami butuh.','Akhirnya ada yang dengar, Pak.','Cocok, Pak. Lanjutkan.']:['Baik sih, tapi bukan itu keluhan kami.','Janji doang, masalahnya masih ada.','Kami tunggu kerja nyata ya.'])
 pools.push(gain>=4?['Wah, mantap sekali!','Warga senang, Pak.','Ini baru calon pemimpin.']:gain<1.5?['Biasa saja, Pak.','Kurang terasa di kampung.','Hmm, begitu doang?']:['Lumayan, Pak.','Ya, kami lihat dulu.','Semoga bukan sekali ini saja.'])
 if(/Sabotase/.test(text))pools.push(['Katanya ada yang main kotor.','Kasihan, sehari tidak bisa turun ke warga.'])
 else if(/Buzzer/.test(text))pools.push(['Di medsos lagi ramai, jangan asal percaya.','Banyak akun aneh bicara soal ini.'])
 else if(/Kritik/.test(text))pools.push(['Kritiknya betul juga ya.','Coba dijawab dulu, Pak.'])
 else if(bad)pools.push(['Aduh, kok jadi begini.','Ketahuan juga akhirnya.'])
 else pools.push(['Kami dukung, Pak.','Semangat terus, Pak.'])
 return pools.map((p,k)=>villagers[(day+selected+k*2)%villagers.length]+': “'+p[(day*3+selected+k)%p.length]+'”')
}
const IDLE_SPREAD=-.09
let winDance=false,speakerNow=-1,victoryMusic=false,victoryToken=0
function pose(a,m,active,phase,side=0,talk=false){
 const {root,rig,faces,tears}=a
 function rot(n,x,y=0,z=0){
  const b=rig[n];if(!b)return
  b.o.quaternion.copy(b.o.parent.getWorldQuaternion(new Q()).invert().multiply(new Q().setFromEuler(new T.Euler(x,y,z))).multiply(b.q))
 }
 const wave=Math.sin(phase*5),breathe=Math.sin(phase*2.4)
 const u=Math.min(1,phase/2.6),arc=Math.sin(pi*u),dance=a.name==='wowi'&&(state==='shoot'&&selected===20&&side===0||winDance)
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
   const mix=.82*T.MathUtils.smoothstep(arc,0,.7)
   const [up,down,out]=gesture(s,u)
   shoulder+=(T.MathUtils.clamp(up,-1.75,.38)-shoulder)*mix;fore+=(T.MathUtils.clamp(down,-2.1,-.18)-fore)*mix;lateral+=(T.MathUtils.clamp(out,-.74,.74)-lateral)*mix
  }
  const curl=dance?.98:m===4&&side===0?.83:talk?.18+.045*Math.sin(phase*3+s):.27+.035*Math.sin(phase*2.2+s)
  for(const digit of ['middle','ring','pinky','index'])for(const joint of ['01','02','03']){
   const b=rig[digit+'_'+joint+suffix]
   if(b){b.o.quaternion.copy(b.rest);const variation=({index:.72,middle:.90,ring:1,pinky:1.1}[digit])*(joint==='01'?1:joint==='02'?.72:.48);b.o.rotateX(curl*variation*(selected===20&&digit==='index'?.12:1))}
  }
  if(dance){const rhythm=Math.sin(phase*DANCE_PULSE+s*pi/2);shoulder=-.50-.26*rhythm;fore=-1.62-.20*rhythm;lateral=s*(.17+.07*rhythm)}
   rot('upperarm'+suffix,shoulder,0,lateral);rot('lowerarm'+suffix,fore,0,lateral*.64)
   const wrist=rig['hand'+suffix];if(wrist){wrist.o.quaternion.copy(wrist.rest);wrist.o.rotateX(.045*Math.sin(phase*3.1+s))}
  const step=active&&[4,6,10,18].includes(selected)?.27*s*arc*Math.sin(4*pi*u):0
  rot('thigh'+suffix,dance?-.09-.09*Math.sin(phase*DANCE_PULSE+s*pi/2):-bend*.42+step,0,s*IDLE_SPREAD);rot('calf'+suffix,dance?.16+.10*Math.sin(phase*DANCE_PULSE+s*pi/2):bend*.34+Math.max(-step,0));rot('foot'+suffix,0)
 }
 if(active&&selected===7&&!side)root.position.y=farmPose(rot,phase)
 for(const o of faces){
  const dict=o.morphTargetDictionary
  for(const [key,value] of Object.entries({blink:m===1?.52+.4*Math.cos(phase*2):(phase%3.3<.12?1:0),jawOpen:talk?.28+.22*Math.sin(phase*17):0,mouthFrown:m?.9:0,mouthSmile:m?0:.42,mouthPress:m===3?.7:0})){
   if(dict[key]!==undefined)o.morphTargetInfluences[dict[key]]=value
  }
 }
 for(const {tear,origin} of tears){tear.visible=m===1;tear.position.copy(origin);tear.position.y-=(phase*.62%1)*.054}
 if(dance){const sway=Math.sin(phase*DANCE_PULSE/2);rot('spine_03',.02,.08*sway,.065*sway);rot('head',.025,.10*sway,-.045*sway);root.position.x=.075*sway;root.position.y=.024*Math.sin(phase*DANCE_PULSE)**2;root.rotation.y=.10*sway}else root.rotation.y=side*.48
}
// SOP gerak humanoid 3D (assets/human-gait.js): kaki melangkah bergantian dengan IK dua tulang, kaki tumpu tidak meluncur,
// lutut menekuk ke depan, tangan berayun berlawanan kaki, dan fase langkah mengikuti jarak sebenarnya.
const GAIT_CYCLE=1.069 // jarak satu siklus langkah (m) dari panjang langkah SOP: 2*0,31 / 0,58
function makeGait(actor){
 const {rig}=actor,leg=['pelvis','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'],arm=['upperarm_l','lowerarm_l','hand_l','upperarm_r','lowerarm_r','hand_r']
 if(leg.slice(1).some(n=>!rig[n]))return null
 const build=names=>{
  const bones={};for(const n of names)if(rig[n])bones[n]={o:rig[n].o,rest:rig[n].rest.clone()}
  const model={g:{position:{y:0}},inner:{position:{y:0}},baseY:0,bones}
  bindHumanGait(T,model,actor.root);return model
 }
 return {legs:build(leg),full:build(leg.concat(arm))}
}
const gaitEase=u=>u*u*(3-2*u)
function walkingMotion(actor,seconds,distance=1.05,duration=2.2,swing=true){
 const kit=actor.gait
 const u=T.MathUtils.clamp(seconds/duration,0,1),travelled=distance*gaitEase(u)
 actor.root.position.z=-distance+travelled
 if(!kit)return
 const model=swing?kit.full:kit.legs,now=performance.now(),dt=Math.min(.1,Math.max(.001,(now-(actor.gaitClock||now-40))/1000));actor.gaitClock=now
 const phase=2*pi*travelled/(GAIT_CYCLE*actor.root.scale.x)
 applyHumanGait(T,model,phase,seconds>0&&seconds<duration,false,dt)
 actor.root.position.y+=model.g.position.y*actor.root.scale.x
 actor.root.updateWorldMatrix(true,true)
}
function carriedActivity(actor,sec,active){
 for(const [id,item] of activityItems)item.o.visible=active&&id===selected
 if(!active||!actor)return
 const item=activityItems.get(selected),id=selected
 if(!item)return
 const {o,w,h,d}=item
 const hold=T.MathUtils.smoothstep(sec,0,.46),place=T.MathUtils.smoothstep(sec,1.22,2.30),release=1-T.MathUtils.smoothstep(sec,2.05,2.6)
 const root=actor.root.position
 const sh=actor.rig.upperarm_l?.o.getWorldPosition(new V())
 const height=T.MathUtils.clamp((sh?.y??1.3)-.27,.80,1.18)
 const isTable=[12,13,14,15].includes(id)
 const x=root.x+(id===10?.20:id===11?.12:0),z=root.z+.31
 let pos=new V(x,height,z)
 if(isTable)pos.lerp(new V(.20,.81+h/2,.54),place)
 else if(id===1)pos.y+=.13*Math.sin(Math.PI*hold)
 else if(id===9)pos.lerp(new V(.20,.62,.53),place)
 else if(id===11)pos.y+=.16*Math.sin(pi*Math.min(1,sec/2.6))
 const two=[1,9,12,13,14,15].includes(id)
 const weight=two?(isTable||id===9?release:hold):hold
 o.position.copy(pos);o.rotation.set(id===10?-.4:0,0,0)
 for(const suffix of two?['_l','_r']:['_l']){
  const side=suffix==='_l'?1:-1
  const goal=pos.clone().add(new V(two?side*(w*.45+.025):.02,-h*.12,0))
  reachParcel(actor,suffix,goal,weight)
 }
 if(!two){const wrist=actor.rig.hand_l?.o.getWorldPosition(new V());if(wrist)o.position.copy(wrist).add(new V(0,-.035,.04))}
}
function collectLitter(actor,sec,active){
 if(!active||!actor||selected!==5)return
 const piece=litter[0],root=actor.root
 const crouch=T.MathUtils.smoothstep(sec,0,.72)-T.MathUtils.smoothstep(sec,1.03,1.72)
 root.position.y-=.22*crouch
 actor.root.updateWorldMatrix(true,true)
 const lift=T.MathUtils.smoothstep(sec,.80,1.60),drop=T.MathUtils.smoothstep(sec,1.68,2.5)
 const target=new V(.20,.10+.75*lift,.38).lerp(new V(-.46,.83,.26),drop)
 reachParcel(actor,'_l',target,1-T.MathUtils.smoothstep(sec,2.35,2.6))
 const hand=actor.rig.hand_l?.o.getWorldPosition(new V())
 if(sec<.8)piece.position.set(.20,.07,.38)
 else if(sec<2.35&&hand)piece.position.copy(hand).add(new V(0,-.04,.045))
 else piece.position.set(-.80,.82,.08)
 piece.visible=sec<2.48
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
 securityFx.visible=false;riskFx.visible=false;studio.visible=false
 if(podNow&&drawPodcast()){return}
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
 if(candidate===1)line[0]=sunda(line[0])
 if(candidate===2&&emotion===4){if(!line[0].startsWith(wowiShout))line[0]=wowiShout+' '+line[0];if(speak&&spoken!==0){spoken=0;speakLocal(wowiShout)}}
 $('story').textContent=selected===7&&elapsed<6?(elapsed<2.2?'Menyusuri pematang menuju sawah.':elapsed<3.7?'Memilah gulma di sela padi.':'Gulma tercabut sampai ke akar.'):emotion===1?narrate(sec):reply?'Warga · '+line[1]:speak?candidates[candidate][1]+' · '+line[0]:selected===4?reasonForDrain():tasks[selected][4]
 }
 if(active&&selected===20&&sec<2.6)$('story').textContent='Wowo berjoget santai dengan kepalan tangan bergantian.';
 if(active&&selected===20&&candidate===2&&sound){$('caption').hidden=false;$('caption').textContent='♪ '+danceLine(elapsed)+' ♪'}
 if(teleporting&&sec<2.3)$('story').textContent=warp==='charge'?'Kang Didi: Hup!':warp==='vanish'?'POOF! Kang Didi menghilang…':'BLINK! Kang Didi tiba di '+visitPlaces[topic]+'!';
  for(const actor of actors.values())actor.root.visible=false
 groups.forEach((o,i)=>o.visible=!home&&i===selected)
 if(teleporting&&sec<1.34)groups[18].visible=false;
 if(!home&&selected===18&&visitTopic!==topic){visitTopic=topic;visitSign.write(visitPlaces[topic].toUpperCase(),'#143b42')}
 const dip=selected===4&&active&&sec<2.6?1.12*Math.sin(sec*pi/2.6):0

 const night=!home&&(selected===10||selected===11)
 sun.intensity=night?.12:.9
 const sceneId=home?0:selected===18?(teleporting&&sec<1.34?0:visitScenery[topic]):selected===21?1:selected>=16||selected===12||selected===13?3:[6,7].includes(selected)?2:[2,4,8,9,10,11,14,15].includes(selected)?1:0
 photograph(sceneId,active&&(angle===1||angle===0&&(reply||speak)),night)

 const xpos=!home&&selected===3?.71:0
 if(a){
  a.dress?.(home?-1:selected===17||state==='shoot'&&comboActions.includes(17)?role():-1)
  const stride=false
  a.root.visible=!(teleporting&&warp==='vanish');a.root.position.set(xpos,-dip+(stride?.034*Math.abs(Math.sin(sec*4.83)):0),stride?-.6*(1-sec/2.6):0)
  winDance=winning&&winnerIndex===2
  pose(a,winning?0:home?(candidate===2?4:0):emotion,active&&sec<2.6,winning?vt:active?elapsed:time,0,winning?(winnerIndex!==2&&victoryMusic)||speakerNow===winnerIndex&&!winDance:speak)
  if(winning&&vt<1.2)a.root.position.z=-.52*(1-vt/1.2)
  if(winning){
   groups[0].visible=false
   const others=[0,1,2].filter(i=>i!==winnerIndex)
   others.forEach((i,k)=>{
    const l=actors.get(candidates[i][0]);if(!l)return
    const sd=k?1:-1,x=sd*1.0
    l.root.visible=true;l.root.position.set(x,0,-.1);winDance=false
    pose(l,speakerNow===i&&i===2?4:2,false,vt+k*1.7,-sd,speakerNow===i)
    l.root.position.x=x
   })
  }
  if(selected===7&&!home){if(active&&elapsed<=2.45)walkingMotion(a,elapsed,1.65,2.2);else a.root.position.z=0;fieldMotion(a,active?elapsed:0)}
   if(active&&[6,8,10].includes(selected)&&sec<=2.45)walkingMotion(a,sec,1.05,2.2,selected!==10)
 }
 for(let i=0;i<2;i++){
  const v=arrivals[i],s=i?1:-1
  const x=s*([2,21].includes(selected)&&!home?.85:home?.96:1.23),z=[2,21].includes(selected)&&!home?.04:selected===3&&!home?-2:-.86
  if(v){v.root.visible=!teleporting||sec>=1.34;v.root.position.set(x,0,z);pose(v,0,false,time+i,-s,reply&&i===0)}
  shadows[i+1].visible=!!v&&(!teleporting||sec>=1.34);shadows[i+1].position.set(x,.006,z)
 }
 shadows[0].visible=!(teleporting&&warp==='vanish');shadows[0].position.set(xpos,.006,a?.root.position.z||0)
 if(selected===5)collectLitter(a,Math.max(0,sec),active)
 carriedActivity(a,Math.max(0,sec),active)
 if(selected===6)foam.forEach((o,i)=>o.position.x=2*Math.sin(i*5+t*.45))
 if([2,21].includes(selected)){parcelHandoff(a,arrivals[0],active?Math.max(0,elapsed):2.7,active||state==='review');if(arrivals[0])shadows[1].position.set(arrivals[0].root.position.x,.006,arrivals[0].root.position.z)}
 if(selected===1)banner.position.y=2.21
 const ratio=cam.aspect,close=active&&angle===1,wide=active&&angle===2
 const offset=home?.45*Math.sin(time*.48):wide?1.84:active?.55*Math.sin(t*1.55):.26
 const focus=home?1.16:close?1.48-dip:1.03-dip*.39
 const dist=(home?2.68:close?1.25:wide?4.9:selected===3?4.55:3.48)*Math.max(1,.79/ratio)
 cam.position.set(xpos+offset,home?1.55:close?1.63:wide?2.1:1.54,dist)
 cam.lookAt(close?xpos:xpos*.35,focus,0)
 if(active&&[2,21].includes(selected)&&elapsed<2.7&&angle===0){cam.position.set(-.43,1.34,3.12*Math.max(1,.79/cam.aspect));cam.lookAt(-.42,1.04,.13)}
  else if(active&&selected===7&&elapsed<6&&angle===0){
  const near=.81*(T.MathUtils.smoothstep(elapsed,1.8,3.6)-T.MathUtils.smoothstep(elapsed,3.65,5.15))
  cam.position.set(1.18,.96+ .4*(1-near),2.95-1.64*near)
  cam.lookAt(.13,.91-.49*near,.16)
 }else if(active&&angle===0&&(reply||speak)){
  const actor=reply?arrivals[0]:a
  if(!actor){r.render(world,cam);return}
   const h=actor.root.position.clone();h.y=reply?1.51:1.62
  if(actor.rig.head)actor.rig.head.o.getWorldPosition(h)
  const zoom=emotion===1&&speak?Math.min(1,(sec-3)/4.8):0
  cam.position.set(h.x+(reply?.44:-.19),h.y+.07,h.z+(emotion===1&&speak?1.08-.39*zoom:signature(selected)?1.37:1.25))
  cam.lookAt(h.x,h.y-(emotion===1&&speak?.065-.045*zoom:.13),h.z)
 }else if(winning){
  const zoom=T.MathUtils.smoothstep(vt,.6,3.2),wide=Math.max(1,.79/ratio)
  cam.position.set(.2*(1-zoom),1.35+.05*zoom,(5.3-.5*zoom)*wide);cam.lookAt(0,.84+.04*zoom,0)
 }else if(state==='office'){
  cam.position.set(xpos+.16,1.43,2.86);cam.lookAt(xpos,.99,0)
 }
 r.render(world,cam)
}
const startingPopularity=[36,35,29],startingFunds=[48,36,60];let capital=startingFunds[0],rivalBudget,neglect
const citizenActivities=[5,7,9,11,13,14,2],helpText={5:'gerobak warga',7:'sawah dipinjam',9:'truk tangki warga',11:'lampu patungan',13:'rak balai desa',14:'dapur umum',2:'dapur umum'};let citizenFree=new Set()
const startingCash=k=>startingFunds[k]
function rollCitizenActivities(random=Math.random){
 // Minimal 2 kegiatan gratis tiap hari, +1 untuk tiap 5 poin militan.
 const n=Math.min(citizenActivities.length,2+Math.floor(militan[1]/5)),pool=citizenActivities.slice(),out=new Set()
 while(out.size<n&&pool.length)out.add(pool.splice(Math.floor(random()*pool.length),1)[0])
 return out
}
const perkBonus=k=>MILTUNE.perk[k]
const reputationRisk=(k,random=Math.random)=>k===1&&random()<.25?-4:0
// Sumbangan warga: kisaran Rp2-6 jt dikali kekuatan militan dan dukungan desa; minta berulang dalam 3 hari membuat warga jenuh.
const askDays=[[],[],[]]
const recentAsks=i=>askDays[i].filter(d=>d>=day-3&&d<day).length
const askScale=i=>T.MathUtils.clamp((.6+.4*militan[i]/6)*(region(0)[i]/33),.5,2)
const askRange=i=>{const f=askScale(i)/(1+.45*recentAsks(i));return [Math.max(1,Math.round(2*f)),Math.max(1,Math.round(6*f))]}
// Dana oligarki: bisa diminta kapan saja. Popularitas selalu turun, lebih besar di desa; bila terungkap (60%, naik tiap kali diulang) jauh lebih parah dan militan berkurang.
const eliteDays=[[],[],[]]
const eliteScale=i=>1+.25*eliteDays[i].length,eliteLeak=i=>Math.min(.9,.6+.1*eliteDays[i].length)
const eliteHit=(i,leaked)=>[(leaked?12:4)*eliteScale(i),(leaked?6:2)*eliteScale(i)]
function takeElite(i){const leaked=Math.random()<eliteLeak(i),[d,k]=eliteHit(i,leaked);zones[0][i]=Math.max(4,zones[0][i]-d);zones[1][i]=Math.max(4,zones[1][i]-k);if(leaked)addMil(i,-2);eliteDays[i].push(day);return leaked}
const eliteAmount=(k,random=Math.random)=>(k===0?18:15)+Math.floor(random()*11)
const feeFor=(id,k,free=citizenFree)=>k===1&&free.has(id)?0:Math.max(0,tasks[id][1]-(k===0&&id>=4&&id<16?1:0))
let day=1,money=capital,likes=0,posted=false,advertised=false,recording=false,views=0
let ratings=[],history=[],counts=[],lastMood=-1,topic=0,frames=[],replayStart=0
const fmt=v=>Math.round(v).toLocaleString('id-ID'),rp=v=>'Rp'+v+' jt'
let zones,stay,prior,block,enemy,mediaBuzz=[0,0,0]
// Pemilih fiktif Sagara: 100.000 (Desa 55%, Kota 45%). Jumlah pendukung = persen dukungan wilayah x pemilih wilayah.
const VOTERS=[55000,45000],zoneName=['Desa','Kota'],nf=n=>Math.round(n).toLocaleString('id-ID'),supporters=(z,i)=>region(z)[i]/100*VOTERS[z],passiveNext=z=>.5*Math.min(prior===z?stay+1:1,4)
// Catatan perubahan popularitas dan pendukung pemain per penyebab. Selisih diambil dari nilai yang dipakai game, jadi total rincian = total.
let ledgerStart=null,ledger=[],ledgerSnap=null,ledgerLive=false,notices=[],noticeNow=null,dayStartPop=null,noticeTimer=0,noticeAuto=0
const snapNow=()=>({p:survey()[candidate],s:[0,1].map(z=>supporters(z,candidate))})
function mark(label,icon,att){if(!ledgerSnap)return;const n=snapNow(),row={label,icon,att,heldN:heldNet,p:n.p-ledgerSnap.p,s:[n.s[0]-ledgerSnap.s[0],n.s[1]-ledgerSnap.s[1]]};heldNet=0;ledger.push(row);const was=ledgerSnap;ledgerSnap=n;if(ledgerLive){renderLedger();if(Math.abs(row.p)>=.05||att&&att.target===candidate){notices.push({...row,p0:was.p,p1:n.p,s0:was.s,s1:n.s});showNotices()}}}
const fixSum=(raw,step)=>{const r=raw.map(v=>Math.round(v/step)),total=Math.round(raw.reduce((a,b)=>a+b,0)/step);let k=0;raw.forEach((v,i)=>{if(Math.abs(v)>Math.abs(raw[k]))k=i});r[k]+=total-r.reduce((a,b)=>a+b,0);return r.map(v=>v*step)}
const arrow=v=>v>0?'▲':v<0?'▼':'•',tone=v=>v>0?'#1c7a3d':v<0?'#b3261e':'#555'
const signed=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toLocaleString('id-ID',{minimumFractionDigits:0})
const pct=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1).replace('.',',')+'%'
function renderLedger(){
 const box=$('change');if(!ledgerSnap){box.hidden=true;return}
 // Baris yang tampil nol setelah pembulatan digabung ke 'Lain-lain' agar jumlah rincian tetap sama dengan total.
 let rows=ledger.filter(r=>Math.abs(r.p)>=.05||Math.abs(r.s[0])>=.5||Math.abs(r.s[1])>=.5),rest=ledger.filter(r=>!rows.includes(r))
 if(rest.length)rows.push({label:'Lain-lain',icon:'•',p:rest.reduce((a,r)=>a+r.p,0),s:[0,1].map(z=>rest.reduce((a,r)=>a+r.s[z],0))})
 const P=fixSum(rows.map(r=>r.p),.1),D=fixSum(rows.map(r=>r.s[0]),1),K=fixSum(rows.map(r=>r.s[1]),1)
 rows=rows.map((r,i)=>({...r,p:P[i],s:[D[i],K[i]]})).filter(r=>r.p||r.s[0]||r.s[1])
 const tp=+(P.reduce((a,b)=>a+b,0)).toFixed(1),td=D.reduce((a,b)=>a+b,0),tk=K.reduce((a,b)=>a+b,0)
 const span=(v,t)=>'<span style="white-space:nowrap;color:'+tone(v)+';font-weight:700">'+arrow(v)+' '+t+'</span>'
 const line=r=>(r.p?span(r.p,'Popularitas '+pct(r.p))+' · ':'')+span(r.s[0],'Desa '+signed(r.s[0]))+' · '+span(r.s[1],'Kota '+signed(r.s[1]))+(r.heldN>=.05?'<br>📱 Netizen menahan '+r.heldN.toFixed(1).replace('.',',')+'%':'')
 box.hidden=false
 box.innerHTML='<b>Perubahan hari ini</b><div style="font-size:16px;margin:4px 0">'+span(tp,'Popularitas '+pct(tp)+' (kini '+survey()[candidate].toFixed(1).replace('.',',')+'%)')+'</div><div>'+span(td,'Desa '+signed(td))+' · '+span(tk,'Kota '+signed(tk))+' pendukung</div>'+
  (rows.length?'<div style="margin-top:6px;font-size:13px">'+rows.map(r=>'<div style="border-top:1px solid #0002;padding:4px 0">'+r.icon+' '+r.label+'<br>'+line(r)+'</div>').join('')+'</div>':'<div class=note>Tidak ada perubahan.</div>')
}
// Militan = pendukung setia di lapangan (offline), bagian dari pendukung basis. 1 poin = 1.000 pemilih. Menahan sebagian kerugian buzzer/kritik.
const MILTUNE={pod:2.2,start:[4,6,2],gain:1,ai:1,nCap:.35,nDiv:150,mCap:.25,sabBase:.7,sabDrop:.25,sabFull:12,postDiv:104,zoneBias:[0,4,-4],zoneBiasW:[0,-4.9,4.9],netBias:[0,-8,8],milFactor:.05,baseMil:.35,baseNet:.35,startMil:[4,6,2],aiPts:0,perk:[.3,.8,1.05]},MIL_CAP=18,absenceUntil=[0,0,0]
let militan=MILTUNE.start.slice(),heldNet=0
// Netizen kuat = lebih kebal buzzer (kerusakan mengecil, tak pernah nol). Militan kuat = peluang Sabotase (lawan absen) terhadapmu turun, dari 70% sampai sekitar 45%. Kritik tetap lewat counter.
const shieldBuzz=i=>Math.min(MILTUNE.nCap,netizen(i)/MILTUNE.nDiv)
const sabChance=i=>MILTUNE.sabBase-MILTUNE.sabDrop*Math.min(1,militan[i]/MILTUNE.sabFull)
const milF=i=>T.MathUtils.clamp(1+(region(0)[i]-region(1)[i])*MILTUNE.milFactor,.6,1.5)
const addMil=(i,d)=>{militan[i]=T.MathUtils.clamp(militan[i]+d*(d>0?MILTUNE.gain*milF(i):1),0,MIL_CAP)}
const milCount=i=>Math.round(Math.min(militan[i],survey()[i]*.6)*1000)
const isAbsent=i=>absenceUntil[i]===day
function addMediaBuzz(i,delta){mediaBuzz[i]=T.MathUtils.clamp(mediaBuzz[i]+delta,-16,16)}
function decayMediaBuzz(){mediaBuzz=mediaBuzz.map(v=>Math.abs(v*.5)<.1?0:v*.5)}
const normalize=row=>row.map(v=>100*v/row.reduce((a,b)=>a+b,0))
const baseRegion=z=>normalize(zones[z])
const loyaltySurvey=()=>baseRegion(0).map((v,i)=>v*.55+baseRegion(1)[i]*.45)
const region=z=>normalize(zones[z].map((v,i)=>Math.max(4,v+mediaBuzz[i])))
const survey=()=>region(0).map((v,i)=>v*.55+region(1)[i]*.45)
$('info').onclick=()=>{
 $('numbers').innerText='Inie Soenda · '+description(population)+'\n\n'+['Desa · 55.000 pemilih','Kota · 45.000 pemilih'].map((n,z)=>n+'\n'+candidates.map((c,i)=>c[1]+'  '+region(z)[i].toFixed(1)+'% · '+nf(supporters(z,i))).join('    ')).join('\n\n')+'\n\nHari berturut di basis terakhir '+stay+' • Dana masuk '+rp(raised)+' • Belanja '+rp(capital+raised-money)+'\n'+history.map(e=>'Hari '+e.day+' · '+e.detail).join('\n')
 $('reportBox').showModal()
}
$('base').onchange=()=>select(selected)
const price=i=>feeFor(i,candidate)
const bill=()=>[chosenAgenda,chosenSkill,chosenBuff].filter(i=>i>=0).reduce((sum,i)=>sum+price(i),0)+readPlan().cost+Number($('camera').checked)
const panel=s=>{
 stopVoice();$('caption').hidden=true
 if(s!=="review")clearHits()
 state=s
 for(const id of ['home','office','shoot','review','end'])$(id).hidden=id!==s
 $('stats').hidden=s==='home';$('loyaltyBar').hidden=s==='home';$('dayBadge').hidden=s==='home'
 document.body.className=s==='home'?'intro':s==='shoot'||s==='review'?'filming':''
 $('notice').textContent='';$('rec').hidden=true;$('player').hidden=true;$('filmbar').style.width='0'
 $('sceneTitle').hidden=s==='shoot'||s==='review'
 window.scrollTo(0,0)
}
function stats(){
 $('spirit').hidden=true
 const pct=survey(),loyal=loyaltySurvey()
 $('loyaltyBar').innerHTML='<table><tr><th>Calon</th><th>Basis</th><th>📱 Netizen</th><th>✊ Militan</th></tr>'+candidates.map((c,k)=>'<tr><td>'+(k===candidate?'▶ ':'')+c[1]+'</td><td>'+['⚖ Seimbang','🌾 Desa','🏙 Kota'][k]+'</td><td>'+netizen(k)+'</td><td>'+nf(milCount(k))+'</td></tr>').join('')+'</table><p>Tahan buzzer '+Math.round(shieldBuzz(candidate)*100)+'% · Sabotase lawan −'+Math.round((MILTUNE.sabBase-sabChance(candidate))*100)+'%'+(candidate===2?'<br>Patriotisme '+patriot+'/100 · Kesalahan '+errors.length+(errors.length?' · '+errors[0].reason:''):'')+'</p>'
 $('reviewPoll').textContent='Survei • '+candidates.map((c,i)=>c[1]+' '+pct[i].toFixed(1)+'%').join('  ·  ')
 $('money').textContent=rp(money);$('day').textContent=day+'/12';$('mil').textContent=nf(milCount(candidate))
 if(ledgerLive&&ledgerSnap&&Math.abs(pct[candidate]-ledgerSnap.p)>=.05)mark('Perubahan lain','•')
 $('pop').textContent=pct[candidate].toFixed(1)+'%';$('likes').textContent=fmt(likes)
 {const d=dayStartPop===null?0:pct[candidate]-dayStartPop,e=$('popD');e.textContent=Math.abs(d)<.05?'':(d>0?'▲ +':'▼ −')+Math.abs(d).toFixed(1).replace('.',',');e.style.color=d>0?'#7be39a':'#ff8f86'}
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
   setTimeout(loadScenery,350)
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
let chosenAgenda=-1,chosenSkill=-1,previousMood=0,comboActions=[],comboSkillGain=0,comboSkillEvent=null,comboCost=0,comboTags=[],frameOffset=0
function plannedTags(mode=readPlan().mode,video=$('camera').checked){
 const tags=[];if(chosenSkill>=0)tags.push('Skill');if(chosenAgenda>=0)tags.push('Agenda');if(mode===1||mode===2)tags.push('Kritik');if(video)tags.push('Kameramen');if(mode===2||mode===3)tags.push('Buzzer');if(mode===4)tags.push('Sabotase');if(mode===5)tags.push('Insiden');if(mode===6)tags.push('Counter');if(chosenBuff>=0)tags.push('Skill pendukung');return tags
}
function cancelSkillChoice(){
 if(state!=='office'||chosenSkill<0)return
 chosenSkill=-1;selected=chosenAgenda;$('mood').selectedIndex=previousMood
 select(chosenAgenda);if(chosenAgenda<0)$('list').open=true
}
$('cancelSkill').onclick=cancelSkillChoice
function select(i){
 if(!allowed(i))return
 if(selected>=0&&!signature(selected))previousMood=$('mood').selectedIndex
 if(i>=0){if(signature(i))chosenSkill=i;else chosenAgenda=i}
 $('cancelSkill').hidden=chosenSkill<0
 $('talents').open=false
 $('disguise').hidden=chosenSkill!==17;$('opponent').hidden=chosenSkill!==20
 $('power').textContent='★ Skill '+candidates[candidate][1]+(chosenSkill>=0?' · '+label(chosenSkill):'')
 $('mood').disabled=signature(i)||isAbsent(candidate)
 if(signature(i))$('mood').selectedIndex=tasks[i][5]
 else $('mood').selectedIndex=previousMood
 $('list').open=false
 $('chosen').textContent=chosenAgenda<0?'Pilih agenda hari ini':'Agenda · '+label(chosenAgenda)
 $('config').textContent=moods[$('mood').selectedIndex]+' · Kamera '+($('camera').checked?'ON':'OFF')
 const z=$('base').selectedIndex
 $('alert').textContent=zoneName[z]+': '+nf(supporters(z,candidate))+' pendukung (+'+nf(passiveNext(z)/100*VOTERS[z])+'/hari, '+(z?'+netizen':'+militan')+') · Hari '+(prior===z?stay+1:1)+' di basis'+(block<0?' · tumbuh sampai hari 4':' · '+candidates[enemy][1]+' gelar acara tandingan di '+(block?'kota':'desa'))
 selected=i;emotion=$('mood').selectedIndex
 banner.write('PILIH '+candidates[candidate][1].toUpperCase()+' ★',candidates[candidate][4])
 $('place').textContent=i<0?'KOTA SAGARA':taskPlace(i).toUpperCase()
 draw()
 Array.from($('actions').querySelectorAll('button')).forEach((b,j)=>{
  b.innerHTML=tasks[j][0]+'<small>'+(price(j)?rp(price(j)):candidate===1&&citizenFree.has(j)?'🤝 Gratis dibantu warga':'Gratis')+' · '+(counts[j]?'Sudah '+counts[j]+'x':'Baru')+'</small>'
  b.classList.toggle('selected',chosenAgenda===j);b.disabled=price(j)>money||!allowed(j);b.hidden=signature(j)||j===22||isBuff(j)
 })
 for(const b of $('special').querySelectorAll('button')){const on=Number(b.dataset.skill)===chosenSkill;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));b.style.outline=on?'2px solid #128375':''}
 const tags=plannedTags()
 $('comboPlan').hidden=tags.length<2;$('comboPlan').textContent='COMBO x'+tags.length+' · '+tags.join(' + ')+(tags.length>=2?' · Bonus warga/media mungkin muncul setelah aksi.':'')
 if(chosenAgenda<0&&chosenSkill<0){
  $('act').disabled=true;$('act').textContent=chosenBuff>=0?'Pilih satu agenda dulu':'Pilih agenda atau skill'
  $('effect').textContent='Tentukan sendiri tanggapanmu terhadap laporan warga.'
  return
 }
 if(readPlan().mode&&readPlan().mode!==3)$('pressLabel').textContent=channels[readPlan().mode]+' → '+who(readPlan().target)+' · COMBO x'+tags.length
 else if(readPlan().mode===3)previewPress()
 const needAgenda=chosenBuff>=0&&chosenAgenda<0
 $('act').disabled=bill()>money||needAgenda||chosenSkill>=0&&!allowed(chosenSkill)
 $('act').textContent=bill()>money?'Dana kurang':needAgenda?'Pilih satu agenda dulu':'Jalankan aksi · '+(bill()?rp(bill()):'Gratis')
 $('effect').textContent=[chosenSkill,chosenAgenda,chosenBuff].filter(j=>j>=0).map(j=>label(j)+' — '+tasks[j][4]).join(' / ')
}
function office(){
 $('sanggah').hidden=true
 if(day>1)decayMediaBuzz();funded=null;citizenFree=rollCitizenActivities();$('funding').hidden=isAbsent(candidate);fundingPreview();$('receipt').hidden=true
 $('candidatePerk').textContent=candidate===1?'🤝 Dibantu warga hari ini: '+[...citizenFree].map(id=>tasks[id][0]+' ('+helpText[id]+')').join(', ')+'.':''
  panel('office');stats()
 enemy=(candidate+1+day%2)%3;block=day%3===0?Math.floor(Math.random()*2):-1
 chosenBuff=-1;skillMenu();pressMorning()
 const menu=cases.map((_,id)=>id).filter(id=>id!==history.at(-1)?.topic)
 topic=issue(menu)
 $('kicker').textContent='Laporan warga';$('title').textContent=cases[topic][0];$('problem').textContent=cases[topic][1]+(neglect?' ⚠ Abaikan lagi dan warga akan protes.':'')+(day>=10?' • Tiga hari terakhir, lawan tampil maksimal.':'')
 $('budget').textContent='Survei hari '+day
 $('camera').checked=false;$('mood').selectedIndex=0
 selected=-1;chosenAgenda=-1;chosenSkill=-1;chosenBuff=-1;previousMood=0;comboActions=[];comboTags=[]
 $('recoveryNotice').hidden=!isAbsent(candidate);$('camera').disabled=isAbsent(candidate);$('channel').disabled=isAbsent(candidate);$('mood').disabled=isAbsent(candidate)
 litter.forEach(o=>o.visible=true)
 select(isAbsent(candidate)?22:-1)
}
function start(){
 raised=0;receipts=[];complaint=null;mutedCount=0;neglect=0;capital=startingCash(candidate);rivalBudget=startingFunds.slice();pressCash=[20,20,20];podLast=[-9,-9,-9];podQueue=[];podNow=null;podTimers.forEach(clearTimeout);podTimers=[];attacks=[];attackSerial=0;ignored=[0,0,0]

 patriot=0;errors=[];lastUse.clear();zones=[startingPopularity.map((v,i)=>v+MILTUNE.zoneBias[i]),startingPopularity.map((v,i)=>v+MILTUNE.zoneBiasW[i])];mediaBuzz=[0,0,0];absenceUntil.fill(0);stay=0;prior=-1;ledgerSnap=null;ledgerLive=false;notices=[];noticeNow=null;dayStartPop=null;militan=MILTUNE.start.slice();heldNet=0;askDays[0]=[];askDays[1]=[];askDays[2]=[];eliteDays[0]=[];eliteDays[1]=[];eliteDays[2]=[];$('base').selectedIndex=0
 day=1;money=capital;likes=0;ratings=startingPopularity.slice();history=[];counts=tasks.map(()=>0);lastMood=-1
 office()
}
function beginActionClip(id){
 selected=id;emotion=signature(id)?tasks[id][5]:previousMood
 $('mood').selectedIndex=emotion
 spoken=-1;storyboard=sceneText();beat=0;frameOffset=frames.length
 panel('shoot');stats();started=performance.now();angle=0
 $('place').textContent=taskPlace(id).toUpperCase()
 $('rec').hidden=!recording;$('shootName').textContent=label(id)+(comboActions.length===2?' · '+(id===comboActions[0]?'1/2':'2/2'):'')
 $('story').textContent=moods[emotion]+' · '+tasks[id][4];$('angle').textContent='Kamera utama · Ganti sudut'
}
function shoot(){
 if(state!=='office'||chosenAgenda<0&&chosenSkill<0||chosenBuff>=0&&chosenAgenda<0||chosenSkill>=0&&!allowed(chosenSkill)||chosenBuff>=0&&!allowed(chosenBuff)||bill()>money)return
 pressPlan=readPlan();comboCost=bill();money-=comboCost;recording=$('camera').checked;frames=[];posted=advertised=false
 comboActions=[chosenSkill,chosenAgenda].filter(i=>i>=0);comboSkillGain=0;comboSkillEvent=null;comboTags=plannedTags(pressPlan.mode,recording)
 unlock();beginActionClip(comboActions[0])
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
 reasons.push(['Terima kasih untuk kaus Sagara.','Kausnya sudah diterima. Bagaimana masalah warga hari ini?'],['Semoga segera pulih.','Hari ini kandidat beristirahat.'])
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
 if(comboActions.length===2&&selected===comboActions[0]){
  comboSkillGain=tasks[selected][2]/(1+.52*counts[selected])+(relevant(selected)?2:0)
  comboSkillEvent=challenge();comboSkillGain+=comboSkillEvent.bonus;counts[selected]++
  beginActionClip(comboActions[1]);return
 }
 if(ledgerLive&&ledgerSnap&&Math.abs(survey()[candidate]-ledgerSnap.p)>=.05)mark('Perubahan lain','•')
 ledger=[];ledgerSnap=snapNow();ledgerLive=false;notices=[];noticeNow=null;dayStartPop=ledgerSnap.p;ledgerStart=ledgerSnap
 const [name,cost,base,place,story,match]=tasks[selected]
 let gain=selected===22?0:base/(1+.52*counts[selected])+(relevant(selected)?2:0) +perkBonus(candidate)
 if(emotion)gain+=emotion===lastMood?-2:emotion===match?2:Math.random()<.38?-1:1
 const event=signature(selected)?challenge():null
 if(event)gain+=event.bonus;gain+=comboSkillGain
 let buffNote=''
 if(chosenBuff>=0){const fit=buffTopics[chosenBuff].includes(topic);gain+=fit?1.5:.3;buffNote=tasks[chosenBuff][0]+(fit?' cocok (+1,5)':' kurang cocok (+0,3)');lastUse.set(chosenBuff,day)}
 if(comboActions.includes(17)&&selected===7&&role()===1){gain+=2;buffNote+=(buffNote?' · ':'')+'Kostum petani cocok (+2)'}
 const z=$('base').selectedIndex
 stay=prior===z?stay+1:1;prior=z
 const passive=selected===22?0:.5*Math.min(stay,4)
 neglect=selected===22?neglect:comboActions.some(id=>relevant(id))||relevant(selected)||chosenBuff>=0&&buffTopics[chosenBuff].includes(topic)?0:neglect+1
 if(selected!==22){
  if(z===0)addMil(candidate,MILTUNE.baseMil);else addMediaBuzz(candidate,MILTUNE.baseNet)
  const buffFit=chosenBuff>=0&&buffTopics[chosenBuff].includes(topic)
  addMil(candidate,(relevant(selected)&&!imageOnly(selected)?.7:0)+(chosenBuff>=0?buffFit?.5:.1:0)+.15*Math.min(stay,4)-(neglect>=2?.8:0)-(imageOnly(selected)&&counts[selected]>=3?.5:0))
 }

 const reputation=selected===22?0:reputationRisk(candidate),incident=selected===22?'':candidate===2?wowiDay():reputation?'Citra karakter terungkap: -4 poin dukungan game':null
 if(reputation)for(const row of zones)row[candidate]=Math.max(4,row[candidate]+reputation)
 mark('Citra karakter','⚠')
 const response=selected===22?'Kandidat sedang pemulihan; laporan warga masih dicatat.':selected===18?'Kang Didi datang ke '+visitPlaces[topic]+'. Warga menyambut kedatangannya, tetapi masalah belum terselesaikan.':cases[topic][2][selected]||(selected===4?'Sumbatan di Saluran Timur ditemukan, tetapi keluhan utama belum ditangani.':'Warga masih menunggu tanggapan atas laporan mereka.')
 const detail=cases[topic][0]+' — '+response+' · '+(incident?incident+' · ':'')+(event?event.note+' · ':'')+(comboSkillEvent?'Skill '+label(comboActions[0])+': '+comboSkillEvent.note+' · ':'')+(buffNote?buffNote+' · ':'')+zoneName[z]+' +'+nf(passive/100*VOTERS[z])+' pendukung dari tim relawan'+(block>=0?' · Acara tandingan '+(block?'kota':'desa'):'')
 for(let k=0;k<2;k++){
  const local=selected===17?([ -1,0,1,-1 ][role()]):[7,8,9,12,13,14].includes(selected)?0:[1,3,4,5,10,11].includes(selected)?1:-1
  zones[k][candidate]+=gain*(local<0?1:k===local?1.35:.65)*(k===block&&!relevant(selected)&&!(selected===17&&role()===0)?.52:1)+(k===z?passive:0)
 }
 mark(comboActions.length>1||chosenBuff>=0?'Combo skill + agenda':'Aksi '+tasks[selected][0]+(selected===22||relevant(selected)?'':' (tak cocok isu)'),comboActions.length>1||chosenBuff>=0?'🔥':'🎬')
 const opponents=[],actions=[]
 actions[candidate]=selected
 candidates.forEach((c,i)=>{
  if(i===candidate)return
  if(rivalBudget[i]<8&&!recentAsks(i)){const [lo,hi]=askRange(i);rivalBudget[i]+=Math.round(lo+Math.random()*(hi-lo));askDays[i].push(day)}
  else if(rivalBudget[i]<4&&day>=3&&Math.random()<.5){rivalBudget[i]+=eliteAmount(i);takeElite(i)}
  if(isAbsent(i)){actions[i]=22;opponents.push(c[1]+' · Pemulihan');return}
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
  addMil(i,((relevant(j)&&!imageOnly(j)?.7:0)+.3)*MILTUNE.ai)
  if((i===1?0:i===2?1:day%2)===0)addMil(i,MILTUNE.baseMil*MILTUNE.ai);else addMediaBuzz(i,MILTUNE.baseNet*MILTUNE.ai)
  zones.forEach((row,k)=>row[i]+=points+MILTUNE.aiPts+(k===(i+day)%2?1.6:0)+(enemy===i&&block===k?2:0));opponents.push(c[1]+' · '+tasks[j][0])
 })
 lastActions=actions;mark('Kampanye lawan','📣')
 const reports=pressRound(actions)
 for(const row of zones)row[candidate]=Math.max(4,row[candidate])
 mark('Lain-lain','•');ledgerLive=true;renderLedger();buildDayNotices()
 const voices=citizenVoices(actions)
 if(event?.reaction||comboSkillEvent?.reaction)voices[0].comment=event?.reaction||comboSkillEvent?.reaction
 if([4,16,17,18].includes(selected)){const first=counts[selected]===0;voices[0]={...voices[0],support:candidates[candidate][1],comment:first?'Wah, senang melihat '+candidates[candidate][1]+' hadir!':'Saya sudah sering melihat aksi itu.'};voices[1]={...voices[1],comment:'Sambutan di adegan game belum membuktikan masalah warga selesai.'}}
 counts[selected]++;lastMood=emotion
 history.push({funded,id:selected,actions,topic,reports,detail:(funded?funded.note+' · ':'')+detail+(reports.length?" · "+reports.join(" / "):""),day,name:comboActions.map(label).concat(chosenBuff>=0?[tasks[chosenBuff][0]]:[]).join(' + '),skillId:chosenSkill,agendaId:chosenAgenda,combo:comboTags.slice(),mood:moods[emotion],cost:comboCost,opponents,voices,views:0})
 $('voices').innerHTML='<strong>Suara warga</strong>'+voices.map(v=>'<div style="margin-top:6px"><b>'+v.name+' · Pendukung '+v.support+'</b><br>“'+v.comment+'”</div>').join('')+'<div class=note style="margin-top:8px">'+villageComments(gain,!!incident,reports).map(t=>'💬 '+t).join('<br>')+'</div>'
 panel('review');stats();publicReaction(actions);showHit();showOffers()
 if(reports.some(s=>s.includes('Jowi (dialog fiktif)'))||candidate===0&&complaint){
  if(candidate===0&&complaint){$('objection').textContent+='\nJowi: “'+jowiReply+'”';history.at(-1).detail+=' · Jowi: “'+jowiReply+'”'}
  if(!pressScene)speakLocal(jowiReply)
 }
 $('result').style.whiteSpace='pre-line'
 $('result').textContent=['📅 Hari '+day+' · '+comboActions.map(label).join(' + ')+(chosenBuff>=0?' + '+tasks[chosenBuff][0]:''),'📈 '+(gain>=0?'+':'−')+Math.abs(gain).toFixed(1).replace('.',',')+' poin aktif · 🏠 '+zoneName[z]+' +'+nf(passive/100*VOTERS[z])+' pendukung dari tim relawan','📋 '+cases[topic][0]+': '+response,incident?'⚠ '+incident:'',event?'⭐ '+event.note:'',comboSkillEvent?'🎭 '+comboSkillEvent.note:'',buffNote?'🧩 '+buffNote:'',funded?'💰 '+funded.note:''].filter(Boolean).join('\n')
 $('mediaTitle').textContent=recording?'Studio Sagara':'Kabar lawan'
 $('post').hidden=$('replay').hidden=$('ad').hidden=!recording
 $('post').textContent='Unggah · Gratis';$('post').disabled=false
 $('ad').textContent='Iklankan · Rp3 jt';$('ad').disabled=true
 $('metrics').textContent=opponents.join('  /  ')+(recording?' • Video tersimpan lokal sampai hari berikutnya.':'')
 $('next').textContent=day===12?'Hitung suara':'Lanjut ke hari '+(day+1)
}
function publish(ad){
 if(state!=='review'||!recording||!frames.length||(!ad&&posted)||(ad&&(!posted||advertised))||money<(ad?3:0))return
 const pay=ad?3:0
 money-=pay;updateChoices()
 const reach=Math.round((ad?3600:1600)*(1+Math.random()*.5)*(emotion?1.25:1))
 const interactions=Math.round(reach*(.05+.04*Math.random())*(candidate===2?1.3:1)*(selected===19?1.4:1))
 if(!ad){posted=true;views=0}else advertised=true
 views+=reach;likes+=interactions;addMediaBuzz(candidate,interactions/MILTUNE.postDiv)
 mark(ad?'Iklan video: interaksi naik':'Video diunggah: interaksi naik','📹')
 const entry=history.at(-1);entry.cost+=pay;entry.views=views
 $('post').disabled=true;$('post').textContent='✓ Diunggah'
 $('ad').disabled=advertised||money<3
 if(advertised)$('ad').textContent='✓ Iklan selesai'
 $('metrics').textContent='@'+candidates[candidate][1]+' · '+fmt(views)+' tayangan · +'+fmt(interactions)+' interaksi baru'

 stats()
}
const jowiReply='Yo, nggak tahu, kok nanya saya?'
const didiReply='Aing teh teu nyaho, kunaon nanya ka abdi?'
// Gaya bicara Kang Didi: Indonesia santai bercampur Sunda. "Aing" hanya untuk momen santai atau emosi; ke warga memakai abdi.
const sundaMap=[[/\bSaya\b/g,'Abdi'],[/\bsaya\b/g,'abdi'],[/\bTidak tahu\b/g,'Teu nyaho'],[/\bBagaimana\b/g,'Kumaha'],[/\bbagaimana\b/g,'kumaha'],[/\bMengapa\b/g,'Naha'],[/\bmengapa\b/g,'naha'],[/\bKenapa\b/g,'Naha'],[/\bkenapa\b/g,'naha'],[/\bTerima kasih\b/g,'Hatur nuhun'],[/\bSemoga\b/g,'Mugi-mugi'],[/\bAyo\b/g,'Hayu'],[/\bsudah\b/g,'geus'],[/\bbelum\b/g,'can'],[/\bSalam\b/g,'Sampurasun'],[/\bkami\b/g,'urang'],[/\bKami\b/g,'Urang']]
const sunda=t=>sundaMap.reduce((s,[a,b])=>s.replace(a,b),t)
const speakerLine=(i,t)=>i===1?sunda(t):t
const victorySpeechLines=['Terima kasih, warga Sagara. Mari kita bekerja bersama.','Sampurasun, warga Sagara! Hatur nuhun. Pemilihan geus réngsé, hayu urang mimiti digawé.','Terima kasih, warga Sagara. Mari kita mulai babak baru.']
let winnerIndex=null,victoryStart=0,victoryDuration=6
const clipPlayers={}
function playClip(name,then){
 const a=clipPlayers[name]||(clipPlayers[name]=new Audio(voiceClips[name]))
 a.onended=then||null;try{a.currentTime=0}catch(e){}
 const p=a.play();if(p&&p.catch)p.catch(()=>{if(then)then()})
}
function speakText(line){
 if(!sound||!speechEngine)return false
 const voice=speechEngine.getVoices().find(v=>/^id(?:[-_]|$)/i.test(v.lang)&&v.localService)
 if(!voice)return false
 const u=new SpeechSynthesisUtterance(line);u.lang='id-ID';u.voice=voice;u.rate=.95;speechEngine.speak(u);return true
}
// Dua kalimat khas memakai klip suara Gemini: Wowo marah berteriak, Jowi tenang. Sisa kalimat dibacakan suara lokal.
function speakLocal(line){
 if(!sound)return false
 const m=line.startsWith(wowiShout)?['wowi',wowiShout]:line.startsWith(jowiReply)?['jowi',jowiReply]:line.startsWith(didiReply)?['didi',didiReply]:null
 if(m&&typeof voiceClips!=='undefined'){stopVoice();const rest=line.slice(m[1].length).trim();playClip(m[0],()=>{if(rest)speakText(rest)});return true}
 stopVoice();return speakText(line)
}
const loseLines={0:['jowi_kalah','Saya akan kembali. Sebagai warga biasa.'],1:['didi_kalah','Teu nanaon. Aing teh balik deui ka lembur, jadi urang biasa wae.'],2:['wowi','Hey, antek-antek asing!']}
function victorySteps(w){
 const first=w===2?['wowo_menang',victorySpeechLines[2]]:[null,victorySpeechLines[w]]
 return [[w,first[0],first[1]],...[0,1,2].filter(i=>i!==w).map(i=>[i,loseLines[i][0],loseLines[i][1]])]
}
function playVictory(){
 if(state!=='end'||winnerIndex===null)return
 victoryStart=performance.now();victoryMusic=false;speakerNow=-1;stopVoice()
 const token=++victoryToken,steps=victorySteps(winnerIndex),w=winnerIndex
 $('victoryStatus').textContent=!sound?'Aktifkan suara untuk mendengar.':'Narasi karakter fiktif.'
 const run=k=>{
  if(token!==victoryToken||state!=='end')return
  if(k>=steps.length){speakerNow=-1;return}
  const [who_,clip,text]=steps[k],next=()=>{if(token!==victoryToken)return;if(k===0){victoryMusic=true;beat=0;when=0};speakerNow=-1;setTimeout(()=>run(k+1),450)}
  speakerNow=who_
  $('victoryLine').textContent=(k===0?who(who_):who(who_)+' (kalah)')+': “'+text+'”'
  if(!sound){setTimeout(next,Math.max(2200,text.length*85));return}
  if(clip&&typeof voiceClips!=='undefined'&&voiceClips[clip]){playClip(clip,next);return}
  if(speakText(text)){setTimeout(next,Math.max(2600,text.length*85));return}
  setTimeout(next,Math.max(2600,text.length*85))
 }
 run(0)
}
function election(){
 panel('end')
 const durable=loyaltySurvey(),counts=survey().map((v,i)=>(v*.2+durable[i]*.8)*(.965+Math.random()*.07)),total=counts.reduce((a,b)=>a+b)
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
 Promise.all([load(candidates[expected][0]),...[0,1,2].filter(i=>i!==expected).map(i=>load(candidates[i][0]).catch(()=>null))]).then(()=>{if(state==='end'&&winnerIndex===expected){$('victoryReplay').disabled=false;playVictory()}}).catch(()=>{if(state==='end'){$('victoryLine').textContent=who(expected)+': '+victorySpeechLines[expected];$('victoryStatus').textContent='Model tidak dapat dimuat.';$('victoryReplay').disabled=false}})
}
$('guide').onclick=()=>{$('help').hidden=false}
$('close').onclick=()=>{$('help').hidden=true}
$('run').onclick=start;$('again').onclick=()=>{winnerIndex=null;victoryToken++;victoryMusic=false;speakerNow=-1;stopVoice();home()};$('victoryReplay').onclick=playVictory
$('camera').onchange=$('mood').onchange=()=>select(selected)
$('act').onclick=shoot;$('vote').onclick=()=>{if(confirm('Akhiri kampanye dan hitung suara sekarang?'))election()}
$('post').onclick=()=>publish(false);$('ad').onclick=()=>publish(true)
$('angle').onclick=()=>{angle=(angle+1)%3;$('angle').textContent=['Kamera utama','Jarak dekat','Sudut lebar'][angle]+' · Ganti sudut'}
$('next').onclick=()=>{if(state!=='review')return;notices=[];hideNotice();respond('ignore');offers=[];for(const a of attacks)if(a.offer){a.offer=false;a.resolved=true};$('sanggah').hidden=true;if(day===12)return election();day++;frames=[];changeCrowd();office()}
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
   else if(selected===20&&candidate===2&&sound){$('caption').hidden=false;$('caption').textContent='♪ '+danceLine(index/10)+' ♪'}
   $('player').getContext('2d').drawImage(frames[index],0,0);return}
  $('caption').hidden=true;stopVoice();$('player').hidden=true
 }
 draw()
 if(state==='shoot'){
  const t=now-started;$('filmbar').style.width=Math.min(100,100*t/filmLength())+'%'
  if(recording&&t>=(frames.length-frameOffset)*100&&frames.length-frameOffset<filmLength()/100){
   const c=document.createElement('canvas');c.width=320;c.height=Math.round(320/cam.aspect)
   c.getContext('2d').drawImage(canvas,0,0,c.width,c.height)
   if(!frames.length){$('player').width=c.width;$('player').height=c.height}
   do{frames.push(c)}while((frames.length-frameOffset)*100<=t&&frames.length-frameOffset<filmLength()/100)
  }
  if(t>=filmLength())settle()
 }
}

// Sagara: original pentatonic score. Schedule only a short buffer ahead.
let sound=true,ac,bus,beat=0,when=0,spoken=-1,storyboard=[],danceMusic=false,danceNoiseBuffer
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
// Lagu orisinal "Joget Geser" untuk skill Alihkan isu Wowo. Riang, tempo 128, tanya-jawab ala lagu joget kampanye,
// tetapi melodi, lirik, ritme dan suaranya dibuat sendiri dari nada pentatonik. Tidak ada rekaman, sampel atau melodi lagu lain.
function danceNoise(at,seconds,volume,cutoff,type='highpass',q=.7){
 if(!danceNoiseBuffer){danceNoiseBuffer=ac.createBuffer(1,Math.ceil(ac.sampleRate*.2),ac.sampleRate);const data=danceNoiseBuffer.getChannelData(0);let seed=907;for(let i=0;i<data.length;i++){seed=(seed*1664525+1013904223)>>>0;data[i]=(seed/4294967296)*2-1}}
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),env=ac.createGain()
 src.buffer=danceNoiseBuffer;src.loop=true;filter.type=type;filter.frequency.value=cutoff;filter.Q.value=q
 env.gain.setValueAtTime(volume,at);env.gain.exponentialRampToValueAtTime(.0001,at+seconds)
 src.connect(filter).connect(env).connect(bus);src.start(at);src.stop(at+seconds+.01)
}
// Teriakan kelompok "Hei!" dengan dua formant, tanpa rekaman suara.
function danceShout(at,f=1,volume=.1){
 for(const [freq,q,gain] of [[640*f,5,1],[1180*f,6,.7],[2500*f,8,.3]]){
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),env=ac.createGain()
  src.buffer=danceNoiseBuffer;src.loop=true;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=q
  env.gain.setValueAtTime(.0001,at);env.gain.exponentialRampToValueAtTime(volume*gain,at+.02);env.gain.exponentialRampToValueAtTime(.0001,at+.2)
  src.connect(filter).connect(env).connect(bus);src.start(at);src.stop(at+.24)
 }
 ring(300*f,at,.18,volume*.5,'sawtooth',1.25)
}
const danceLyrics=()=>['Hei hei hei, sini semua!','Siap, siap, kita goyang!','Ayo geser, geser isunya!','Goyang dulu, jangan panik!','Itu salahnya '+targetName()+', hei!','Joget, joget, Sagara!','Geser lagi, geser lagi!','Warga ikut, tepuk tangan!','Bukan Wowo, itu '+targetName()+', hei!','Sagara joget bersama!','Yeay! Isunya sudah bergeser!']
const DANCE_STEPS=88,danceStepSeconds=30/DANCE_BPM,danceLoopSeconds=DANCE_STEPS*danceStepSeconds
const danceLine=sec=>danceLyrics()[Math.floor(Math.max(0,sec)/(8*danceStepSeconds))%11]
// Versi 20 detik: intro tepuk dan teriakan, tema A, tema B satu oktaf lebih tinggi, lalu penutup. Semua nada dibuat dari pentatonik A minor.
function danceBeatStep(at,index){
 const R=(f,t,d,v,ty,sl)=>ring(f,t,d,v*1.35,ty,sl),N=(t,d,v,c,ty,q)=>danceNoise(t,d,v*1.35,c,ty,q)
 const k=index%DANCE_STEPS,bar=Math.floor(k/8),s=k%8
 const A5=880,G5=783.99,E5=659.25,D5=587.33,C5=523.25,C6=1046.5,D6=1174.66
 const themeA=[E5,0,E5,G5,0,E5,D5,0, C5,0,D5,E5,0,D5,C5,0, E5,0,E5,G5,0,A5,G5,0, E5,D5,C5,D5,E5,0,0,0]
 const themeB=[A5,0,A5,C6,0,A5,G5,0, E5,0,G5,A5,0,G5,E5,0, A5,0,A5,C6,0,D6,C6,0, A5,G5,E5,G5,A5,0,0,0]
 const intro=bar<2,partA=bar>=2&&bar<6,partB=bar>=6&&bar<10,outro=bar===10
 const hook=partA?themeA[k-16]:partB?themeB[k-48]:0
 const root=[55,55,55,43.65*2,49*2,55,55,43.65*2,49*2,55,55][bar]===undefined?55:[55,55,55,87.3,98,55,55,87.3,98,55,55][bar]/ (bar>=3&&bar<=4||bar>=7&&bar<=8?2:1),fifth=root*1.5
 // Kick empat-empat lebih tebal, sub-bass sinus.
 if(s%2===0||(partB&&s===7)){R(125,at,.24,.72,'sine',.28);R(62,at,.3,.35,'sine',.7);R(900,at,.03,.04,'triangle',.5)}
 // Tepuk tangan massa di hitungan 2 dan 4 (dua lapis agak meleset), snare berisi.
 if(s===2||s===6){N(at,.14,.2,1500,'bandpass',1.2);N(at+.018,.12,.15,1900,'bandpass',1.4);R(190,at,.11,.1,'triangle',.7);N(at,.1,.08,3000,'highpass')}
 // Kendang tung-dut dan 16 hi-hat.
 if(s===3||s===7)R(210,at,.14,.17,'sine',.58)
 if(s===5)R(440,at,.08,.09,'triangle',.8)
 N(at,.05,s%2?.09:.04,6400,'highpass');N(at+danceStepSeconds/2,.035,.035,7400,'highpass')
 if(s%2===1)N(at,.09,.04,5200,'highpass')
 // Bas 3+3+2, ditebalkan dengan sub.
 if(!intro||bar===1)if([0,3,6].includes(s)){const f=s===3?fifth:root;R(f,at+.008,.22,.24,'triangle');R(f/2,at+.008,.26,.26,'sine');R(f*2,at+.008,.12,.06,'sine')}
 // Melodi utama: tiga sawtooth sedikit tidak selaras agar terdengar lebar, plus sorak oktaf.
 if(hook){
  R(hook,at+.006,.18,.08,'sawtooth',.992);R(hook*1.007,at+.006,.18,.07,'sawtooth',.99);R(hook*.993,at+.006,.18,.07,'sawtooth',.994)
  R(hook*2.003,at+.006,.12,.03,'square',.998);R(hook*.5,at+.006,.2,.05,'triangle')
 }
 // Tabuhan akor pendek di bagian tema.
 if((partA||partB)&&[0,3,6].includes(s)){const c=root*8;R(c,at,.1,.035,'square');R(c*1.5,at,.1,.03,'square');R(c*1.19,at,.1,.03,'square')}
 // Sahut-sahutan massa: "Hei!" tiap awal baris, jawaban lebih rendah di tengah baris.
 if(s===0&&bar>=1)danceShout(at,bar%2?1.12:1,.17)
 if(s===4&&(partA||partB)&&bar%2===1)danceShout(at,.86,.13)
 if(s===3&&partB)danceShout(at,1.3,.08)
 // Isian drum: gulungan snare di bar 1 dan penutup, tom di akhir tema.
 if(bar===1||outro){const v=.05+.03*s;N(at,.07,v,2400,'bandpass',1);R(260-s*10,at,.09,.06+s*.01,'triangle',.6)}
 if((bar===5||bar===9)&&s>=5){R(220-(s-5)*40,at,.2,.2,'sine',.45)}
 if(k===0)R(180,at,1.2,.07,'sawtooth',5)
 if(outro&&s===7){R(98,at,.6,.4,'sine',.4);N(at,.4,.15,800,'lowpass')}
}
function score(){
 if(!sound||!ac||ac.state!=='running'||document.hidden)return
 const dancing=(state==='shoot'||state==='review'&&!$('player').hidden)&&selected===20&&candidate===2||state==='end'&&winnerIndex===2&&victoryMusic
 if(dancing!==danceMusic){danceMusic=dancing;beat=0;when=ac.currentTime+.02}
 if(dancing){when=Math.max(when,ac.currentTime+.02);while(when<ac.currentTime+.22){danceBeatStep(when,beat++);when+=danceStepSeconds}return}
 if(state==='end'&&victoryMusic&&(winnerIndex===0||winnerIndex===1)){
  // Perayaan: Jowi tenang dan ringan; Kang Didi bernuansa Sunda (gamelan degung orisinal + suling).
  const jo=winnerIndex===0,sc=jo?[261.63,293.66,329.63,392,440,523.25]:[293.66,329.63,392,440,587.33,659.25]
  const mel=jo?[0,2,4,2,3,1,2,-1,0,2,4,5,4,2,3,-1]:[0,1,2,1,3,2,1,-1,4,3,2,1,0,1,2,-1,2,3,4,5,4,3,1,-1]
  when=Math.max(when,ac.currentTime+.025)
  while(when<ac.currentTime+.22){
   const n=mel[beat%mel.length],f=n>=0?sc[n]:0
   if(f){ring(f,when,jo?1.4:1.1,jo?.1:.12);ring(f*2.01,when,.5,.03);if(!jo)ring(f*2,when+.02,.6,.05,'triangle',.99)}
   if(beat%4===0)ring(jo?130.8:98,when,1.8,.14)
   if(!jo&&[2,6].includes(beat%8))ring(196,when,.16,.16,'sine',.5)
   when+=jo?.42:.34;beat++
  }
  return
 }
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
 // Peramban HP hanya membuka audio di dalam ketukan pertama: nyalakan, putar buffer senyap, lalu mulai skor.
 const kick=()=>{
  try{const silent=ac.createBufferSource();silent.buffer=ac.createBuffer(1,1,22050);silent.connect(ac.destination);silent.start(0)}catch(e){}
  score()
 }
 if(ac.state!=='running')ac.resume().then(kick).catch(()=>{});else kick()
}
function stopVoice(){if(speechEngine)speechEngine.cancel();for(const a of Object.values(clipPlayers)){a.onended=null;a.pause()}}
$('sound').onclick=()=>{
 sound=!sound
 $('sound').textContent=sound?'♫ ON':'♫ OFF'
 if(!sound){stopVoice();ac?.suspend()}else {unlock();if(state==='end'&&winnerIndex!==null)playVictory()}
}
document.addEventListener('pointerdown',e=>{if(e.target!==$('sound'))unlock()},{passive:true})
document.addEventListener('touchend',e=>{if(e.target!==$('sound'))unlock()},{passive:true})
document.addEventListener('click',e=>{if(e.target!==$('sound'))unlock()})
document.addEventListener('keydown',unlock)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopVoice();ac?.suspend()}else unlock()
})
function sceneText(){
 if(selected===16)return ['Laporan warga: '+cases[topic][0]+'.',cases[topic][1],'Jowi terlihat sedih mendengar laporan itu.','Warga: kami masih menunggu tindak lanjut.'];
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
 const line=candidate===1&&i!==0&&i!==3?sunda(storyboard[i]):storyboard[i]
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
const filmLength=()=>selected===22?2600:farmDelay()*1000+(emotion===1?14500:8800)


// Sagara's fictional press round. Only completed days can substantiate a claim.
const channels=['Tanpa kritik','Kritik terbuka','Buzzer Sagara','Buzzer dukung diri','(dicabut)','Sabotase','Counter narasi']
const pressCost=[0,1,4,4,3,5,2]
let offers=[]
const netizen=i=>Math.round(T.MathUtils.clamp(region(0)[i]*.45+region(1)[i]*1.05+MILTUNE.netBias[i]+mediaBuzz[i]*2.5+(i===candidate?Math.min(15,likes/300):0),0,100))
// Serangan kritik/buzzer yang masih bisa di-counter. Kritik terbuka tidak berhasil atau gagal sebelum di-counter atau kedaluwarsa (2 hari); buzzer langsung kena dan baru gagal bila narasinya di-counter.
let podLast=[-9,-9,-9],podQueue=[],podNow=null,podTimers=[]
let attacks=[],attackSerial=0,ignored=[0,0,0],lastActions=[]
const counterable=i=>attacks.filter(a=>!a.resolved&&a.mode!==4&&a.target===i&&a.launched<day)
const attackName=a=>who(a.from)+' · '+channels[a.mode]+' · '+claims[a.issue]+' (hari '+a.launched+')'
const attackShort=a=>channels[a.mode]+' · '+claims[a.issue]+' (hari '+a.launched+')'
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
 const mode=+$('channel').value,issue=+$('claim').value
 if(mode===6){const id=+$('counterPick').value,a=attacks.find(x=>x.id===id);return {from:candidate,target:a?a.from:candidate,issue:a?a.issue:0,mode,cost:pressCost[6],counterId:id}}
 const target=+$('criticTarget').value
 return {from:candidate,target:mode===3?candidate:target,issue,mode,cost:pressCost[mode]}
}
function previewPress(){
 const p=readPlan(),self=p.mode===3,counter=p.mode===6,card=p.mode===5
 $('pressLabel').textContent=p.mode?channels[p.mode]+' → '+who(p.target)+' · '+rp(p.cost):'Kritik, buzzer & counter'
 $('criticTarget').hidden=self||counter;$('claim').hidden=self||card||counter;$('critiqueNote').hidden=self||card||counter;$('counterPick').hidden=!counter;$('counterNote').hidden=!counter
 $('proof').textContent=counter?(attacks.find(a=>a.id===p.counterId)?(()=>{const a=attacks.find(x=>x.id===p.counterId);return 'Peluang counter '+Math.round(counterChance(a,undefined)*100)+'% ('+Math.round(counterChance(a,topicRelevant())*100)+'% kalau agenda cocok isu). Tanpa counter, serangan berbukti makin parah.'})():'Tidak ada serangan yang bisa di-counter.'):card?'Kartu acak fiktif, tanpa kaitan dengan kejadian dunia nyata.':self?'Dukungan diri sendiri: bonus atau pengurangan poin game.':proof(p.target,p.issue)||'Belum ada bukti dalam 3 hari terakhir. Kritik bisa berbalik.'
 $('supportNote').hidden=!self;$('sabotageNote').hidden=!card;$('sabotageNote').textContent='Sabotase: lawan absen 1 hari. Peluang 70%, turun sampai 45% kalau militan lawan kuat. Gagal: kamu kehilangan 6 poin. Biaya Rp5 jt.'
 $('pressOptions').hidden=!p.mode
}
function pressMorning(){
 $('press').open=false
 $('channel').value='0'
 $('criticTarget').innerHTML=candidates.map((c,i)=>i===candidate?'':'<option value="'+i+'">'+c[1]+'</option>').join('')
 $('claim').selectedIndex=0
 incoming=[]
 const owed=counterable(candidate)
 $('counterPick').innerHTML=owed.map(a=>'<option value="'+a.id+'">'+attackName(a)+'</option>').join('')
 $('channel').querySelector('option[value="6"]').disabled=!owed.length
 if(day>1){
  const rank=survey()
  for(const from of [enemy,3-candidate-enemy]){
   if(isAbsent(from)||pressCash[from]<1||Math.random()>(day%3===0?.97:.9))continue
   const options=candidates.map((_,i)=>i).filter(i=>i!==from)
    if(day>=4&&pressCash[from]>=pressCost[5]&&Math.random()<.07){incoming.push({from,target:options[Math.random()<.5?0:1],mode:5,issue:0});continue}
   const score=i=>rank[i]+(claims.some((_,j)=>proof(i,j))?13:0)+Math.random()*12
   const target=score(options[0])>=score(options[1])?options[0]:options[1]
   if(attacks.some(a=>!a.resolved&&a.from===from&&a.target===target))continue
   const issue=claims.findIndex((_,i)=>proof(target,i))
   if(issue<0&&Math.random()<.25)continue
   const mode=pressCash[from]>=4&&Math.random()<.28?2:1
   incoming.push({from,target,mode,issue:issue<0?1:issue})
  }
 }
 const wait=owed.length?'Tunggu counter-mu: '+owed.map(attackName).join(' / ')+' — hangus setelah 2 hari.':''
 $('warning').hidden=!incoming.length&&!wait
 const icon=m=>m===1?'🗣':m===2?'📢':'🚨'
 $('warning').textContent=[incoming.length?'Hari ini:\n'+incoming.map(a=>icon(a.mode)+' '+who(a.from)+' → '+who(a.target)+' · '+channels[a.mode]+' · '+(a.mode>=5?'lawan absen 1 hari':claims[a.issue])).join('\n')+(incoming.some(a=>a.target===candidate&&a.mode===1)?'\n↳ Kritik: hasil menunggu counter-mu.':''):'',owed.length?'⏳ Tunggu counter-mu (hangus 2 hari):\n'+owed.map(a=>'• '+attackName(a)).join('\n'):''].filter(Boolean).join('\n')
 previewPress()
}

// Every hit is resolved once. Presentation never changes the survey.
let hitQueue=[],hitTimer,pressScene=null,pressSceneSerial=0
function clearHits(){
 clearTimeout(hitTimer);hitQueue=[];pressScene=null;pressSceneSerial++;$('hit').hidden=true;$('debateCaption').hidden=true
}
function attackLine(h){const t=(h.from===2?wowiShout+' ':'')+who(h.target)+(h.counter?', tuduhanmu perlu dijawab. Ini jawaban saya.':', saya keberatan.');return speakerLine(h.from,t)}
function attackReply(h){return h.target===0?jowiReply:h.target===1?didiReply:'Saya mendengar keberatan itu.'}
function startPressScene(h){
 const serial=++pressSceneSerial,sc={h,ready:false,start:performance.now(),phase:'loading'};pressScene=sc
 $('hit').hidden=true
 if(h.kind==='security'){
  const physical=h.kind==='security',affected=physical?h.target:h.fail?h.from:h.target;
  const valid=()=>state==='review'&&pressScene===sc&&serial===pressSceneSerial;
  $('debateCaption').hidden=false;$('debateCaption').textContent='Menyiapkan adegan '+who(affected)+'...';
  const finish=()=>{if(!valid())return;sc.phase='explain';$('debateCaption').textContent='Penjelasan: '+h.reason;speakLocal(h.reason);hitTimer=setTimeout(()=>{if(valid())showHitResult(h,sc)},2200)};
  const open=()=>{if(!valid()||sc.ready)return;clearTimeout(hitTimer);sc.ready=true;sc.phase=physical?'security':'risk';sc.start=performance.now();$('debateCaption').textContent=physical?'Insiden kartun dimulai.':'Kartu risiko fiktif dimainkan.';hitTimer=setTimeout(finish,physical?4800:3200)};
  hitTimer=setTimeout(open,12000);
  const waiting=[load(candidates[affected][0])];if(physical&&!findMysteryActor())waiting.push(load(extras[0]));
  Promise.allSettled(waiting).then(open);return
 }
 if(h.kind==='action'){sc.ready=true;sc.phase='explain';$('debateCaption').hidden=false;$('debateCaption').textContent='Penjelasan: '+h.reason;hitTimer=setTimeout(()=>showHitResult(h,sc),2200);return}
 $('debateCaption').hidden=false;$('debateCaption').textContent=who(h.from)+' → '+who(h.target)+' · Menyiapkan adegan.'
 const valid=()=>state==='review'&&pressScene===sc&&serial===pressSceneSerial
 const line=(phase,caption,voice,min,next)=>{
  if(!valid())return
  sc.phase=phase;sc.start=performance.now();$('debateCaption').textContent=caption
  const speaking=speakLocal(voice),deadline=performance.now()+Math.max(6500,min+3000)
  const wait=()=>{if(!valid())return;if(speaking&&speechEngine?.speaking&&performance.now()<deadline){hitTimer=setTimeout(wait,150);return}next()}
  hitTimer=setTimeout(wait,min)
 }
 const activate=()=>{
  if(!valid()||sc.ready)return
  clearTimeout(hitTimer);sc.ready=true
  line('attack',who(h.from)+' kepada '+who(h.target)+': "'+attackLine(h)+'"',attackLine(h),3000,()=>
   line('reply',who(h.target)+' menjawab: "'+attackReply(h)+'"',attackReply(h),3000,()=>
    line('explain','Penjelasan: '+h.reason,h.reason,2200,()=>showHitResult(h,sc))))
 }
 hitTimer=setTimeout(()=>{if(pressScene===sc&&!sc.ready)activate()},7500)
 Promise.allSettled([load(candidates[h.from][0]),load(candidates[h.target][0])]).then(()=>{if(!sc.ready)activate()})
}
function drawPressScene(){
 if(pressScene?.ready&&pressScene.h.kind==='security')return drawSecurityScene(pressScene)||drawRiskCard(pressScene)
 if(!pressScene?.ready||['action','card','sabotage'].includes(pressScene.h.kind))return false
 const {h,start}=pressScene,t=(performance.now()-start)/1000
 const attacker=actors.get(candidates[h.from][0]),target=actors.get(candidates[h.target][0]),reply=pressScene.phase==='reply',explaining=pressScene.phase==='explain'||pressScene.phase==='result'
  if(!attacker||!target)return false
 for(const a of actors.values())a.root.visible=false
 groups.forEach(o=>o.visible=false);sun.intensity=.9;photograph(0,false,false)
 attacker.root.visible=target.root.visible=true
 attacker.dress?.(-1);target.dress?.(-1)
 attacker.root.position.set(-.73,0,0);target.root.position.set(.73,0,0)
 pose(attacker,reply||explaining?0:4,false,t,1,!reply&&!explaining);pose(target,reply||explaining?0:3,false,t+.5,-1,reply)
 attacker.root.rotation.y=.8;target.root.rotation.y=-.8
 for(let i=0;i<shadows.length;i++){shadows[i].visible=i<2;if(i<2)shadows[i].position.set(i===0?-.73:.73,.006,0)}
 const intro=t<1.05||explaining,focus=reply?.73:-.73,dist=(intro?3.7:2.1)*Math.max(1,.79/cam.aspect)
 cam.position.set(intro?0:focus*.56,1.58,dist);cam.lookAt(intro?0:focus,1.28,0)
 r.render(world,cam);return true
}

function drawRiskCard(sc){
 const h=sc.h,stage=sc.phase==='explain'||sc.phase==='result',t=stage?3.15:Math.min(3.15,(performance.now()-sc.start)/1000),reveal=T.MathUtils.smoothstep(t,1.15,2.05),affected=h.kind==='security'?h.target:h.fail?h.from:h.target,actor=actors.get(candidates[affected][0]);
 for(const a of actors.values())a.root.visible=false;groups.forEach(o=>o.visible=false);securityFx.visible=false;photoSecurity();riskFx.visible=true;
 riskTile.position.set(actor?.root?.visible?.42:.48,1.23+.12*Math.sin(t*4),.50);riskTile.rotation.set(.04*Math.sin(t*2),pi*(2*T.MathUtils.smoothstep(t,0,1.5)),.10*Math.sin(t*3));riskTile.scale.setScalar(.86+.14*reveal);
 const label=reveal<.6?'?':h.fail?'BALIK':'RISIKO';if(sc.cardLabel!==label){sc.cardLabel=label;riskFace.write(label,reveal<.6?'#244c5d':h.fail?'#ba7531':'#385d74')}
 if(actor){actor.root.visible=true;actor.dress?.(-1);actor.root.position.set(-.36,0,0);pose(actor,reveal>.6?3:0,false,t,0,false);actor.root.rotation.y=.18;actor.root.rotation.z=(h.fail?-.06:.05)*reveal}
 for(let i=0;i<shadows.length;i++)shadows[i].visible=i===0&&!!actor;shadows[0].position.set(-.36,.006,0);cam.position.set(.12,1.45,3.7*Math.max(1,.79/cam.aspect));cam.lookAt(.06,1.05,0);r.render(world,cam);return true
}
function findMysteryActor(){return arrivals.find(a=>a&&actors.get(a.name)===a&&extras.includes(a.name))||[...actors.values()].find(a=>extras.includes(a.name))}
function stageMysteryActor(other,riding,t){
 if(!other)return [];
 other.root.visible=true;other.root.position.copy(riding?comicRider.position:comicOther.position);other.root.rotation.set(0,0,0);other.dress?.(-1);pose(other,0,false,t,0,false);
 if(riding){other.root.rotation.y=otherScooter.rotation.y;other.root.updateWorldMatrix(true,true);otherScooter.updateWorldMatrix(true,true);for(const k of ['_l','_r']){const side=k==='_l'?1:-1;solveLimb(other,'thigh'+k,'calf'+k,'foot'+k,otherScooter.localToWorld(new V(side*.22,.2,.12)),1,true);reachParcel(other,k,otherScooter.localToWorld(new V(side*.23,.81,.38)),.9)}}
 else{walkingMotion(other,Math.min(1.48,Math.max(0,t-1.02)),.5,1.48);other.root.position.z=comicOther.position.z;other.root.position.x=comicOther.position.x;other.root.rotation.y=comicOther.rotation.y;other.root.updateWorldMatrix(true,true)}
 const saved=[];other.root.traverse(o=>{if(o.isMesh){saved.push([o,o.material]);o.material=Array.isArray(o.material)?o.material.map(()=>mysteryMat):mysteryMat}});return saved;
}
function securityTiming(t){const smooth=T.MathUtils.smoothstep;return {walk:smooth(t,0,1.48),shock:smooth(t,1.42,1.75),reaction:smooth(t,1.75,3.18),depart:smooth(t,2.1,3.05),flash:t>=1.48&&t<2.25}}
function drawSecurityScene(sc){
 const h=sc.h,actor=actors.get(candidates[h.target][0]);if(!actor)return false;
 const t=sc.phase==='result'?4.65:Math.min(4.65,(performance.now()-sc.start)/1000),{walk,shock,reaction,depart,flash}=securityTiming(t),bump=Math.sin(pi*shock),riding=h.variant==='scooter';
 for(const a of actors.values())a.root.visible=false;groups.forEach(o=>o.visible=false);photoSecurity();actor.root.visible=true;actor.dress?.(-1);
 securityFx.visible=true;scooter.visible=riding;otherScooter.visible=riding&&t>=1.02&&t<3.05;comicRider.visible=otherScooter.visible;comicOther.visible=!riding&&t>=1.02&&t<3.05;
 securityBurst.visible=flash;const burstLabel=h.fail?'WHOOSH!':'DUK!';if(sc.burstLabel!==burstLabel){sc.burstLabel=burstLabel;securityBurst.write(burstLabel,'#a4491f')}
 const lateral=h.fail?.34*reaction:-.31*reaction,lean=h.fail?.16*bump:-.34*reaction;
 actor.root.position.set(lateral,riding?-.24:(!h.fail?-.13*reaction:0),0);pose(actor,t<1.48?0:h.fail?3:2,false,t,0,false);
 if(riding){const z=-1.03+1.03*walk;actor.root.position.set(lateral,-.24,z);actor.root.rotation.y=.18;actor.root.rotation.z=lean;scooter.position.set(lateral,0,z);scooter.rotation.set(0,.18,lean);scooter.updateWorldMatrix(true,true);actor.root.updateWorldMatrix(true,true);
  for(const k of ['_l','_r']){const side=k==='_l'?1:-1;solveLimb(actor,'thigh'+k,'calf'+k,'foot'+k,scooter.localToWorld(new V(side*.22,.20,.12)),1,true);reachParcel(actor,k,scooter.localToWorld(new V(side*.23,.83,.38)),.9)}
  otherScooter.position.set(.51+.80*depart,0,-1.03+.85*shock+1.32*depart);otherScooter.rotation.set(0,.18,0);comicRider.position.copy(otherScooter.position);comicRider.position.y=-.20;comicRider.rotation.y=.18;
 }else{
  if(t<1.48){walkingMotion(actor,t,.88,1.48);actor.root.rotation.z=0}else{actor.root.position.set(lateral,!h.fail?-.13*reaction:0,0);actor.root.rotation.y=.12*bump;actor.root.rotation.z=lean;actor.root.updateWorldMatrix(true,true);if(h.fail&&h.variant==='block')for(const k of ['_l','_r'])reachParcel(actor,k,new V(k==='_l'?.18:-.18,1.35,.34),bump+.48*reaction)}
  comicOther.position.set(.44+1.02*depart,0,-1.15+.48*shock+.28*depart);comicOther.rotation.y=.18;for(let i=0;i<2;i++){comicWalkerRig.legs[i].rotation.x=.30*Math.sin(t*8+i*pi);comicWalkerRig.arms[i].rotation.x=-.28*Math.sin(t*8+i*pi)}
 }
 const z=actor.root.position.z;securityBurst.position.set(lateral+.22,1.87,z+.42);securityBurst.scale.setScalar(.8+.65*bump);stars.forEach((o,i)=>{const phi=i*pi/3+t;o.visible=t>=1.48&&t<2.75;o.position.set(lateral+.16+Math.cos(phi)*(.22+.35*bump+.12*reaction),1.45+Math.sin(phi)*(.25+.3*bump),z+.40)});
 if(sc.phase==='security'){const caption=t<1.02?(riding?'Kandidat melintas naik skuter.':'Kandidat berjalan seperti biasa.'):t<1.48?'Ada sosok lain di belakang...':t<2.25?(h.fail?'Awas! Kandidat berhasil menghindar.':'DUK! Insiden kartun mendadak.'):h.fail?'Kandidat selamat, insiden gagal.':'Kandidat perlu pemulihan.';if(sc.visualCaption!==caption){sc.visualCaption=caption;$('debateCaption').textContent=caption}}
 for(let i=0;i<shadows.length;i++)shadows[i].visible=i===0;shadows[0].position.set(lateral,.006,z);cam.position.set(2.0,1.72,4.1*Math.max(1,.79/cam.aspect));cam.lookAt(.18,.96,-.32);
 const other=(comicOther.visible||comicRider.visible)?findMysteryActor():null;
 const saved=other?stageMysteryActor(other,riding,t):[];
 if(saved.length){comicOther.visible=false;comicRider.visible=false}
 try{r.render(world,cam)}finally{for(const [mesh,material] of saved)mesh.material=material}
 return true
}
function photoSecurity(){sun.intensity=.9;photograph(0,false,false)}
// Inline display lettering. Outlines are shared across all sizes and devices.
const hitLetters={
  1:'M10 0H27V60H10Z',
  5:'M0 0H44V14H15V23H34L44 32V50L34 60H0V46H28V36H0Z',
  6:'M11 0H43V14H16V23H35L44 32V50L34 60H10L0 49V11ZM16 36V46H28V36Z',
  7:'M0 0H45V14L21 60H4L28 14H0Z',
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
 H:'M0 0H16V23H26V0H42V60H26V37H16V60H0Z',
 P:'M0 0H34L43 9V28L34 37H16V60H0ZM16 14V24H27V14Z',
 T:'M0 0H44V14H30V60H14V14H0Z',
 N:'M0 0H15L29 28V0H43V60H29L14 32V60H0Z',
 K:'M0 0H16V24L28 0H45L30 28L46 60H29L16 36V60H0Z',
 D:'M0 0H32L43 11V49L32 60H0ZM16 14V46H26V14Z',
 0:'M10 0H34L44 10V50L34 60H10L0 50V10ZM16 14V46H28V14Z',
 8:'M10 0H34L43 9V24L36 30L43 36V51L34 60H9L0 51V36L7 30L0 24V9ZM15 13V24H28V13ZM15 36V47H28V36Z',
 9:'M10 0H34L44 10V50L34 60H0L3 46H28V38H10L0 28V10ZM16 14V26H28V14Z',
 ',':'M2 42H18V58L9 68H0L8 58H2Z',
 '%':'M0 0H18V18H0ZM28 0H42L16 60H2ZM24 42H42V60H24Z',
 '▼':'M0 8H50L25 56Z',
 '▲':'M25 4L50 52H0Z',
 ' ':'',
 R:'M0 0H35L42 7V27L36 33L42 40V60H26V43L16 40V60H0ZM16 13V26H26V13Z',
 G:'M10 0H42L40 14H16V46H26V38H20V26H42V50L32 60H0V10Z',
 '×':'M0 14L10 4L25 19L40 4L50 14L35 29L50 44L40 54L25 39L10 54L0 44L15 29Z',
 2:'M0 0H36L43 7V29L17 41V46H44L41 60H0V33L26 21V14H0Z',
 3:'M0 0H44V23L36 30L43 36V51L34 60H0V46H27V36H9V23H27V14H0Z',
 4:'M12 0H30L17 31H29V19L44 12V31H50V45H44V60H28V45H0V29Z'
}
function hitArt({chain,fail,pop}){
 const defs=[]
 function stamp(id,str,x,y,w,h,fill){
  let dx=0
  const pieces=[...str].map(c=>{
   const piece='<path transform="translate('+dx+')" d="'+hitLetters[c]+'"/>'
   dx+=({4:50,'×':50,M:52,I:17,'!':20,A:48,C:40,L:40,E:40,',':22,'%':46,'▼':54,'▲':54,' ':20}[c]||42)+3
   return piece
  }).join('')
  defs.push('<g id="'+id+'" fill-rule="evenodd">'+pieces+'</g>')
  const use=(offset,color,border,size)=>`<use href="#${id}" y="${offset}" fill="${color}" stroke="${border}" stroke-width="${size}"/>`
  return `<g transform="translate(${x} ${y}) skewX(-13) scale(${w/(dx-3)} ${h/60})" stroke-linejoin="round">`+
    use(7,'#110b25','#110b25',10)+use(5,'var(--edge)','#110b25',7)+use(0,'none','#110b25',8)+use(0,'url(#'+fill+')','#fff8ec',1.2)+'</g>'
 }
 const logo=pop?stamp('chainLogo','POPULARITAS',46,79,330,56,'metal')+
  stamp('outcomeLogo',pop.word,pop.word==='NAIK!'?95:70,151,pop.word==='NAIK!'?200:262,65,'heat')+
  stamp('timesLogo',pop.arrow,394,126,50,52,'metal')+
  stamp('digitLogo',pop.value,590-Math.min(150,38*pop.value.length),56,Math.min(150,38*pop.value.length),156,'metal'):
  stamp('chainLogo','COMBO',118,79,274,56,'metal')+
  stamp('outcomeLogo',fail?'GAGAL!':'BERHASIL!',fail?109:75,151,fail?257:328,65,'heat')+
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
 el.hidden=true
 if(!h){pressScene=null;$('debateCaption').hidden=true;stopVoice();$('pressNews').hidden=!$('pressNews').textContent.trim();showNotices();return}
 startPressScene(h)
}
function showHitResult(h,sc){
 if(state!=='review'||pressScene!==sc)return
 sc.phase='result';sc.start=performance.now();stopVoice();$('debateCaption').hidden=true
 if(h.kind==='pending'){hitTimer=setTimeout(showHit,350);return}
 const el=$('hit');el.hidden=false;el.className=h.fail?'reverse':''
 $('hitNames').textContent=h.kind==='action'?who(h.from):(h.anon?'??? → ':who(h.from)+' → ')+who(h.target)
 $('art').innerHTML=hitArt(h)
 el.setAttribute('aria-label','Combo ×'+h.chain+(h.fail?' GAGAL':' BERHASIL'))
 $('hitReason').textContent=h.reason
 el.style.animation='none';void el.offsetWidth;el.style.animation=''
 if(sound&&ac?.state==='running'){
  ring(140,ac.currentTime,.26,.28,'triangle',.35)
  ring(h.fail?290:420,ac.currentTime+.055,.25,.13,'triangle',h.fail?.43:1.55)
 }
 hitTimer=setTimeout(showHit,2300)
}
function chainSize(id,video){return 2+Number(video)+Number(relevant(id))}
function securityCard(from,target,random=Math.random){const fail=isAbsent(target)||absenceUntil[target]===day+1||random()>=sabChance(target),variant=fail?(random()<.5?'block':'dodge'):(random()<.5?'stumble':'scooter');if(fail){for(const row of zones)row[from]=Math.max(4,row[from]-6)}else absenceUntil[target]=Math.max(absenceUntil[target],day+1);return {fail,variant}}

// Podcast: calon dengan netizen kuat dibela di podcast fiktif. Lawan bisa counter di video. Jeda 4 hari.
const POD_NETIZEN=55
const podLines={0:['Pak Jowi itu tenang dan kerjanya rapi.','Betul. Programnya jelas, tidak banyak janji.'],1:['Kang Didi turun langsung ke desa, warga merasa dibantu.','Orangnya apa adanya. Warga lembur percaya.'],2:['Wowo paham anak muda dan warga kota.','Idenya segar. Netizen banyak yang setuju.']}
function podcastRound(){
 if(day>=2&&[0,1,2].some(c=>netizen(c)>=50))preloadHosts()
 const ok=[0,1,2].filter(c=>day>=3&&day<12&&day>=podLast[c]+4&&!isAbsent(c)&&netizen(c)>=POD_NETIZEN)
 if(!ok.length||Math.random()>.55)return
 ok.sort((a,b)=>netizen(b)-netizen(a));const c=ok[0];podLast[c]=day
 let kept=MILTUNE.pod,note='',by=-1
 if(c===candidate||Math.random()<.35){
  const rivals=[0,1,2].filter(r=>r!==c&&r!==candidate&&!isAbsent(r)&&pressCash[r]>=pressCost[6])
  if(rivals.length&&Math.random()<(c===candidate?.4:1)){by=rivals[0];pressCash[by]-=pressCost[6];kept=MILTUNE.pod*.5;note=who(by)+' membalas di video. Kenaikan dipotong 50%.'}
 }
 for(const row of zones)row[c]+=kept
 addMediaBuzz(c,1.5)
 mark(c===candidate?'Podcast membelamu':'Podcast membela '+who(c),'🎙')
 podQueue.push({by:c,gain:kept,note,countered:!!note})
}
function podCounter(p){
 if(money<2||p.countered||p.by===candidate)return null
 money-=2;if(history.length)history.at(-1).cost+=2;p.countered=true
 const win=Math.random()<.75
 if(win)for(const row of zones)row[p.by]=Math.max(4,row[p.by]-p.gain*.6)
 stats();return win
}
function podHide(){podSpeaker=-1;podTimers.forEach(clearTimeout);podTimers=[];podNow=null;$('podcast').hidden=true}
function showPodcast(){
 const p=podQueue.shift();podNow=p
 const L=podLines[p.by],lines=[[0,'Selamat datang di Podcast Warung Sagara!'],[1,L[0]],[0,L[1]],[1,'Pendengar, tulis pendapatmu di kolom komentar!']]
 if(p.note)lines.push([0,'Eh, tunggu dulu! '+p.note])
 $('pcTitle').textContent='🎙 Podcast membela '+(p.by===candidate?'kamu':who(p.by))
 
 $('pcBtns').replaceChildren();$('podcast').hidden=false
 podStart=performance.now();podSpeaker=-1;preloadHosts()
 const talk=k=>{podSpeaker=k;$('pcA').classList.toggle('talk',k===0);$('pcB').classList.toggle('talk',k===1)}
 lines.forEach(([k,t],i)=>podTimers.push(setTimeout(()=>{if(podNow!==p)return;talk(k);$('pcLine').textContent=(k?'Mbak Sinta: ':'Bang Roni: ')+t;if(sound&&ac?.state==='running')ring(k?330:260,ac.currentTime,.12,.1,'triangle',1)},i*1900)))
 podTimers.push(setTimeout(()=>{
  if(podNow!==p)return;talk(-1)
  const fin=txt=>{$('pcLine').textContent=txt;$('pcBtns').replaceChildren();const b=document.createElement('button');b.textContent='Lanjut';b.onclick=()=>{podHide();setTimeout(showNotices,120)};$('pcBtns').append(b)}
  if(p.by===candidate){fin(p.note?'Podcast membelamu tayang. Kenaikan dipotong lawan.':'Podcast membelamu tayang. Popularitasmu naik.');return}
  $('pcLine').textContent=p.countered?'Podcast ini sudah dibalas.':who(p.by)+' dibela di podcast. Mau counter di video?'
  const nb=$('pcBtns');nb.replaceChildren()
  if(!p.countered){const y=document.createElement('button');y.className='green';y.textContent='Counter · Rp2 jt';y.disabled=money<2;y.onclick=()=>{const w=podCounter(p);fin(w?'Counter berhasil! Kenaikan '+who(p.by)+' dipotong 60%.':'Counter gagal. Video tetap beredar.')};const s=document.createElement('button');s.textContent='Lewati';s.onclick=()=>{podHide();setTimeout(showNotices,120)};nb.append(y,s)}
  else{const b=document.createElement('button');b.textContent='Lanjut';b.onclick=()=>{podHide();setTimeout(showNotices,120)};nb.append(b)}
 },lines.length*1900))
}
function doCounter(a){
 if(money<2||a.resolved&&!a.offer)return false
 money-=2;history.at(-1).cost+=2;a.offer=false
 const reports=[];runCounter(a,candidate,lastActions,reports)
 $('pressNews').textContent=($('pressNews').textContent+'\n\n'+reports.join('\n\n')).trim();$('pressNews').hidden=false
 history.at(-1).detail+=' · '+reports.join(' / ')
 offers=offers.filter(x=>x!==a);showOffers();stats();if(!pressScene)showHit()
 return true
}
function showOffers(){
 const box=$('sanggah');box.hidden=!offers.length
 if(!offers.length)return
 $('sanggahText').textContent=offers.map(attackName).join('\n')
 const btns=$('sanggahBtns');btns.replaceChildren()
 for(const a of offers){
  const b=document.createElement('button')
  b.textContent='Counter sekarang · '+Math.round(counterChance(a,lastActions[a.target])*100)+'%'+' · Rp2 jt'
  b.disabled=money<2
  b.onclick=()=>doCounter(a)
  btns.append(b)
 }
}
function runCounter(a,by,actions,reports){
 const win=Math.random()<counterChance(a,actions[a.target]);a.resolved=true;if(win)ignored[a.target]=0
 const before=survey()
 if(a.mode===2){if(win)applyAttack(a,true,1)}else applyAttack(a,win)
 const after=survey(),shown=by===candidate?Math.max(2,comboTags.length):a.chain
 const reason=win?(a.mode===2?'Narasi buzzer di-counter, serangan berbalik':a.real?'Counter berhasil meski ada bukti':'Counter berhasil, tuduhan tanpa bukti runtuh'):(a.mode===2?'Counter gagal, buzzer tetap kena':a.real?'Counter gagal, kritik berbukti terbukti':'Counter gagal, kritik tetap diterima warga')
 mark(by===candidate?'Counter-mu '+(win?'berhasil':'gagal'):a.from===candidate?who(by)+(win?' berhasil':' gagal')+' meng-counter seranganmu':'Counter antar rival '+(win?'berhasil':'gagal'),'🛡');hitQueue.push({counter:true,from:a.target,target:a.from,chain:shown,fail:!win,reason})
 reports.push(who(a.target)+' counter '+who(a.from)+' · '+attackShort(a)+' · '+(win?'COUNTER BERHASIL':'COUNTER GAGAL')+'\n'+reason+'\nSurvei (poin persentase) '+surveyChange(before,after,a.from,a.target))
}
const topicRelevant=()=>{const i=tasks.findIndex((_,j)=>relevant(j)&&j!==22&&!signature(j));return i}
function counterChance(a,counterAction){
 const rel=counterAction!==undefined&&relevant(counterAction)
 if(a.mode===2)return Math.min(.9,Math.max(.25,.5+(rel?.2:0)-(a.real?.15:0)))
 return a.real?.35+(rel?.25:0):.95
}
// Terapkan efek serangan. reverse=true: serangan gagal (atau buzzer dibatalkan) dan berbalik ke penyerang.
function applyAttack(a,reverse,scale=1){
 const loss=a.loss*scale,boost=a.boost*scale
 const victim=reverse?a.from:a.target,sh=a.mode===2&&!reverse?shieldBuzz(victim):0,pre=survey()[victim]
 if(a.mode===2){
  if(!reverse){addMediaBuzz(a.target,-loss*(1-sh));addMediaBuzz(a.from,boost)}
  else{addMediaBuzz(a.target,loss+boost);addMediaBuzz(a.from,-(boost+loss))}
 }else{
  const winner=reverse?a.target:a.from
  for(const row of zones){row[victim]-=Math.min(loss,Math.max(0,row[victim]-4));row[winner]+=boost}
 }
 // Catat berapa persen popularitas pemain yang ditahan netizen, untuk ditampilkan.
 const drop=pre-survey()[victim]
 if(victim===candidate&&sh>0&&drop>0)heldNet+=drop*sh/(1-sh)
}
const surveyChange=(before,after,x,y)=>[x,y].map(i=>who(i)+' '+(after[i]>=before[i]?'+':'')+(after[i]-before[i]).toFixed(2)).join(' / ')
function pressRound(actions){
 const reports=[]
 clearHits()
 if(comboTags.length>=2){if(Math.random()<.25){comboTags.push('Warga fiktif');const delta=Math.random()<.5?-1.5:1.5;for(const row of zones)row[candidate]=Math.max(4,row[candidate]+delta);mark('Opini warga fiktif','💬');reports.push('Opini warga fiktif '+(delta>0?'positif':'negatif')+'; loyalitas '+(delta>0?'+':'')+delta+' poin game, bertahan.')}if(Math.random()<.25){comboTags.push('Media fiktif');const delta=Math.random()<.5?-2:2;addMediaBuzz(candidate,delta);reports.push('Media fiktif '+(delta>0?'positif':'negatif')+'; popularitas sementara '+(delta>0?'+':'')+delta+' poin game.')}}
 const comboLabel='COMBO x'+comboTags.length+' · '+comboTags.join(' + ')
 const counters=[]
 if(pressPlan.mode===6)counters.push({by:candidate,id:pressPlan.counterId})
 for(const a of attacks)if(!a.resolved&&a.mode!==4&&a.launched<day&&a.target!==candidate&&!isAbsent(a.target)&&pressCash[a.target]>=pressCost[6]&&Math.random()<.6)counters.push({by:a.target,id:a.id})
 for(const c of counters){
  const a=attacks.find(x=>x.id===c.id);if(!a||a.resolved)continue
  if(c.by!==candidate){if(pressCash[c.by]<pressCost[6])continue;pressCash[c.by]-=pressCost[6]}
  runCounter(a,c.by,actions,reports)
 }
 for(const a of pressPlan.mode&&pressPlan.mode!==6?[pressPlan,...incoming]:incoming){
  const {from,target,mode,issue}=a
   if(mode===5){
     if(from!==candidate)pressCash[from]-=pressCost[5];const {fail,variant}=securityCard(from,target);const reason=fail?'Sabotase gagal: '+who(from)+' kehilangan 6 poin (peluang '+Math.round(sabChance(target)*100)+'% karena militan '+who(target)+')':who(target)+' absen satu hari (peluang '+Math.round(sabChance(target)*100)+'%)';const chain=from===candidate?Math.max(2,comboTags.length):2;hitQueue.push({kind:'security',from,target,chain,fail,variant,reason});mark(from===candidate?'Sabotasemu '+(fail?'gagal':'berhasil'):target===candidate?'Kena sabotase':'Sabotase antar rival','🚨');reports.push(who(from)+' → '+who(target)+' · Sabotase · '+(fail?'GAGAL':'BERHASIL')+' · '+reason);continue
    }
  if(mode===3){
   const before=survey()[from],fail=Math.random()<.28
   addMediaBuzz(from,fail?-5:5)
   const delta=survey()[from]-before
   mark(from===candidate?'Buzzer dukung dirimu '+(fail?'gagal':'berhasil'):'Buzzer dukung '+who(from),'📢')
   if(from===candidate&&comboTags.length>=2)hitQueue.push({kind:'action',from,target:from,chain:comboTags.length,fail,reason:'Buzzer dukung diri sendiri'})
    reports.push(who(from)+' · Buzzer dukung diri sendiri · '+(fail?'GAGAL':'BERHASIL')+'\nSurvei '+(delta>=0?'+':'')+delta.toFixed(2)+' poin persentase')
   continue
  }
  if(from!==candidate)pressCash[from]-=pressCost[mode]
  const evidence=proof(target,issue),real=!!evidence
  const chain=chainSize(actions[from],from===candidate&&recording)
  const loss=(mode===2?9:3)+chain-2,boost=mode===2?chain:chain-1
  const entry={id:++attackSerial,from,target,mode,issue,launched:day,chain,real,loss,boost,resolved:false}
  attacks.push(entry)
  const displayed=from===candidate?Math.max(2,comboTags.length):chain
  entry.fresh=true
  if(mode===2){
   // Buzzer selalu kena. Ia hanya gagal bila narasinya di-counter oleh yang diserang.
   const before=survey();applyAttack(entry,false);const after=survey()
   mark(from===candidate?'Buzzermu ke '+who(target):target===candidate?'Kena buzzer '+who(from):'Buzzer '+who(from)+' → '+who(target),'📢',entry)
   hitQueue.push({from,target,chain:displayed,fail:false,reason:'Buzzer langsung kena; gagal hanya bila narasinya di-counter'})
   reports.push(who(from)+' → '+who(target)+' · '+channels[mode]+' · COMBO ×'+chain+' · BERHASIL (buzzer pasti kena)\n'+claims[issue]+(evidence?' · '+evidence:' · tanpa bukti, tetap menyebar')+'\nSurvei (poin persentase) '+surveyChange(before,after,from,target)+'\nBisa di-counter '+who(target)+' sampai hari '+(day+2))
  }else{
   // Kritik terbuka: belum berhasil dan belum gagal sampai yang diserang membalas atau tenggat lewat.
   hitQueue.push({kind:'pending',from,target,chain:displayed,reason:'Kritik terbuka belum berhasil atau gagal — menunggu counter '+who(target)})
   mark(from===candidate?'Kritikmu menunggu jawaban '+who(target):target===candidate?'Kritik '+who(from)+' menunggu jawabanmu':'Kritik '+who(from)+' → '+who(target),'🗣',entry)
   reports.push(who(from)+' → '+who(target)+' · '+channels[mode]+' · COMBO ×'+chain+' · MENUNGGU COUNTER\n'+claims[issue]+(evidence?' · '+evidence:' · belum ada bukti')+'\nBelum berhasil dan belum gagal. '+who(target)+' bisa counter sampai hari '+(day+2)+'.')
  }
 }
 podcastRound()
 // Sanggahan langsung: lawan AI bisa menjawab begitu serangan muncul; pemain mendapat pilihan di layar hasil.
 offers=[]
 for(const a of attacks){
  if(!a.fresh||a.resolved)continue
  a.fresh=false
  if(a.target===candidate){if(a.mode!==4&&!isAbsent(candidate))offers.push(a);continue}
  if(!isAbsent(a.target)&&pressCash[a.target]>=pressCost[6]&&Math.random()<.5){pressCash[a.target]-=pressCost[6];runCounter(a,a.target,actions,reports)}
 }
 for(const a of attacks)if(a.offer&&!a.resolved)offers.push(a)
 // Kedaluwarsa tanpa counter = bahaya terbesar. Kritik berbukti jatuh penuh dan makin parah bila yang diserang terus tak menjawab; buzzer yang dibiarkan jadi viral.
 for(const a of attacks){
  if(a.resolved||!(day>=a.launched+2||day===12))continue
  a.resolved=true
  const shown=a.from===candidate?Math.max(2,comboTags.length):a.chain
  if(a.mode===2){
   const before=survey();ignored[a.target]++;applyAttack(a,false,.5+.25*Math.min(2,ignored[a.target]-1));const after=survey()
   mark(a.target===candidate?'Buzzer '+who(a.from)+' viral, tak di-counter':a.from===candidate?'Buzzermu viral':'Buzzer rival viral','📢')
   hitQueue.push({from:a.from,target:a.target,chain:shown,fail:false,reason:'Buzzer tak di-counter dan viral'})
   reports.push(who(a.from)+' → '+who(a.target)+' · Buzzer tidak di-counter · VIRAL\n'+claims[a.issue]+'\nSurvei (poin persentase) '+surveyChange(before,after,a.from,a.target))
   continue
  }
  if(!a.real){reports.push(who(a.from)+' → '+who(a.target)+' · '+claims[a.issue]+' tanpa bukti menguap tanpa hasil.');continue}
  ignored[a.target]++
  const scale=1.2+.4*Math.min(2,ignored[a.target]-1)
  const before=survey();applyAttack(a,false,scale);const after=survey()
  mark(a.target===candidate?'Kritik '+who(a.from)+' tak dijawab':a.from===candidate?'Kritikmu tak dijawab, kena':'Kritik antar rival','🗣')
  hitQueue.push({from:a.from,target:a.target,chain:shown,fail:false,reason:'Tidak ada counter — popularitas '+who(a.target)+' anjlok ×'+scale.toFixed(1)})
  reports.push(who(a.from)+' → '+who(a.target)+' · Kritik tidak di-counter · BERHASIL ×'+scale.toFixed(1)+'\n'+claims[a.issue]+'\nSurvei (poin persentase) '+surveyChange(before,after,a.from,a.target))
 }
 if(!pressPlan.mode&&comboTags.length>=2){hitQueue.unshift({kind:'action',from:candidate,target:candidate,chain:comboTags.length,fail:comboSkillGain<0,reason:'Aksi gabungan selesai'});reports.unshift(comboLabel)}else if(comboTags.length>=2)reports.unshift(comboLabel)
 $('pressNews').hidden=true
 const jowiCritic=([1,2].includes(pressPlan.mode)&&pressPlan.target===0)||incoming.some(a=>[1,2].includes(a.mode)&&a.target===0)
 if(jowiCritic)reports.push('Jowi (dialog fiktif): “'+jowiReply+'”')
 const didiCritic=([1,2].includes(pressPlan.mode)&&pressPlan.target===1)||incoming.some(a=>[1,2].includes(a.mode)&&a.target===1)
 if(didiCritic)reports.push('Kang Didi (dialog fiktif): “'+didiReply+'”')
 $('pressNews').textContent=reports.join('\n\n')
 return reports
}
for(const id of ['channel','criticTarget','claim','counterPick'])$(id).onchange=()=>{previewPress();select(selected)}


// A public complaint is separate from campaign attacks. Use completed days plus today's action.
let complaint=null,mutedCount=0
const imageOnly=id=>[0,1,16,17,18,19,20,21].includes(id)
function publicReaction(actions){
 const id=actions[candidate];if(id===22){$('protest').hidden=true;complaint=null;return}const recent=history.slice(-2).map(e=>e.id).concat(id)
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
 if(kind==='ignore'||kind==='mute'&&penalty)addMil(candidate,-1)
 for(const row of zones)row[candidate]=Math.max(4,row[candidate]-penalty)
 mark(kind==='ignore'?'Protes warga dibiarkan':kind==='mute'?(penalty?'Pembungkaman bocor':'Komentar disembunyikan'):'Tanggapan protes warga','🏘')
 const diff=(survey()[candidate]-before).toFixed(2)
 const result=summary+' · Survei '+diff+' poin persentase.'
 entry.detail+=' · Kritik warga “'+reason+'” '+result
 $('respond').hidden=true
 $('stakes').textContent=result
 $('post').disabled=posted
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
 const walk=Math.min(1,t/2.2),swing=Math.sin(walk*4*pi),squat=T.MathUtils.smoothstep(t,2.2,3.5)-T.MathUtils.smoothstep(t,3.85,5.6)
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
 if(state!=='office'||funded)return
 const citizen=kind==='citizen'
 const recent=recentAsks(candidate)
 const [lo,hi]=askRange(candidate)
 const amount=citizen?Math.max(1,Math.round(lo+Math.random()*(hi-lo))):eliteAmount(candidate)
 const before=survey()[candidate]
 let leaked=false
 if(citizen){for(const row of zones)row[candidate]=Math.max(4,row[candidate]+(recent?-2:1));askDays[candidate].push(day)}
 else leaked=takeElite(candidate)
 mark(citizen?(recent?'Warga jenuh diminta sumbangan':'Sumbangan warga'):leaked?'Dana oligarki terungkap':'Dana oligarki','💰')
 const note=(citizen?'Sumbangan warga':'Dana oligarki')+' +'+rp(amount)+' · '+(citizen?(recent?'Warga jenuh diminta lagi.':'Warga senang membantu.'):leaked?'Media mengungkap sponsor besar. Warga desa kecewa, militan berkurang.':'Belum tersorot media, tetapi warga desa kurang suka.')+' Survei '+(survey()[candidate]-before).toFixed(2)+' poin persentase.'
 funded={day,kind,amount,note,leaked}
 receipts.push(funded);money+=amount;raised+=amount
 $('funding').hidden=true;$('receipt').textContent=note;$('receipt').hidden=false
 stats();skillMenu();select(selected)
}
function fundingPreview(){
 const [lo,hi]=askRange(candidate),recent=recentAsks(candidate),low=money<=1
 $('fundingTitle').textContent=low?'💰 Dana menipis · pilih sumber':'💰 Dana tambahan · sekali per hari'
 if(low)$('funding').open=true
 $('donate').textContent='Warga\nRp'+lo+'–'+hi+' jt'
 const [d,k]=eliteHit(candidate,false),[d2]=eliteHit(candidate,true)
 $('oligarch').textContent='Oligarki\nRp'+(candidate===0?'18–28':'15–25')+' jt'
 $('fundingNote').textContent=(recent?'⚠ Warga jenuh: popularitas −2. ':'Warga: popularitas +1. ')+'Oligarki: Desa −'+Math.round(d)+', bocor '+Math.round(eliteLeak(candidate)*100)+'% (Desa −'+Math.round(d2)+'). Pilih satu per hari, tanpa memakai aksi.'
}
$('donate').onclick=()=>fund('citizen')
$('oligarch').onclick=()=>fund('elite')

home();requestAnimationFrame(frame)
