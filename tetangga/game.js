const el=id=>document.getElementById(id),audio=new Audio(),key='tetangga-save-1'
let state,muted=false,narratorMuted=false
let quality=matchMedia('(pointer:coarse)').matches||innerWidth<700?'low':'medium'
try{let saved=JSON.parse(localStorage.getItem('tetangga-settings-1')||'{}');if(['low','medium','high'].includes(saved.quality))quality=saved.quality;muted=!!saved.muted;narratorMuted=!!saved.narratorMuted}catch{}
function storeSettings(){try{localStorage.setItem('tetangga-settings-1',JSON.stringify({quality,muted,narratorMuted}))}catch{}}
el('quality').value=quality
el('quality').onchange=()=>{quality=el('quality').value;storeSettings();if(typeof resize==='function')resize()}
el('sound').textContent=muted?'Suara OFF':'Suara ON'
el('narrator').textContent=narratorMuted?'Narasi OFF':'Narasi ON'
const chapters=['Gang Melati · 21.00','Teras rumah 13 · 22.00','Pos ronda · 08.00','Gang Melati · 16.00','Rumah 13 · 23.12','Ruang belakang · 23.20','Gang Melati · 05.00']
const nodes={
start:[0,[101,102,103],'Suara ketukan terdengar lagi. Apa yang kamu lakukan?',[
['Tanya Bu Siti','siti','Kepercayaan +1',1],['Periksa pagar','song','Petunjuk +1',0,1]]],
song:[0,[],'Di pagar kamu menemukan pita merah basah dan goresan kecil di dekat engsel.',[['Temui Bu Siti','siti']]],
siti:[0,[105,106,107],'Siti meminta bantuan mencari Nara.',[['Catat keterangan dan temui Pak Haryono','chief','Petunjuk +1',0,1],['Temui Pak Harun sekarang','house','Kepercayaan +1',1]]],
chief:[0,[108,109],'Catatan pemadaman listrik memberi waktu yang tepat untuk menyelidiki.',[['Temui Pak Harun','house']]],
house:[1,[110,111,112,113],'Pak Harun tampak gugup. Ketukan terdengar dari belakang rumah.',[['Percaya dan minta bantuannya','day','Kepercayaan +1',1],['Catat arah ketukan','day','Petunjuk +1',0,1]]],
day:[2,[201,202,203],'Kamu punya dua kesempatan sebelum malam. Siapa yang ingin kamu temui?',[]],
grave:[4,[207,208],'Pilih caramu mendekati suara itu.',[['Panggil Nara bersama Siti','warn'],['Paksa masuk tanpa memberi tahu siapa pun','lost']]],
warn:[4,[209,210,211],'Ketukan datang dari balik lemari. Harun datang membawa kunci.',[['Cari pintu tersembunyi','tree']]],
tree:[5,[301,302],'Kamu harus memutuskan langkah terakhir.',[['Minta kunci dan buka pintu bersama','check'],['Tuduh Harun dan paksa buka','self']]],
ring:[5,[303,304,305,306,307],'Siti memeluk Nara. Pak Harun memanggil bantuan medis.',[['Kembali ke gang','debt']]],
debt:[6,[308,309,310,311,312,313,314],'Fajar menyingsing. Warga memperbaiki pintu dan lampu gang.',null,'Nara pulang'],
lost:[4,[],'Lemari bergeser dan menutup jalan. Gatot memanggil warga. Setelah bantuan datang, suara ketukan sudah berhenti. Pencarian berlanjut esok hari.',null,'Kesempatan terlewat'],
self:[5,[],'Harun mundur ketakutan dan pergi membawa kunci. Kalian terpaksa menunggu bantuan. Nara akhirnya ditemukan, tetapi hubungan warga dan Harun memburuk.',null,'Prasangka'],
safe:[5,[],'Kunci cocok dan pintu terbuka. Nara berlari ke pelukan Siti. Kalian mendengarkan penjelasan Harun dan memanggil bantuan.',null,'Bersama menyelamatkan'],
doubt:[5,[],'Kamu masih ragu tentang lokasi pintu dan Harun ragu menyerahkan kunci. Gatot menyarankan kalian memeriksa lorong sekali lagi.',[['Periksa senter dan minta bantuan','ring'],['Paksa pintu','self']]]}
const visits=[
['Pak Haryono',[204,205,206],'Haryono menunjukkan sketsa bangunan lama dan tempat kunci.',0,1],
['Gatot',[],'Kamu dan Gatot memperbaiki senter untuk memeriksa lorong gelap.',1,0],
['Siti',[],'Siti menunjukkan pita Nara dan memberi tahu lagu yang membuat anaknya tenang.',0,1]]
function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(!el('veil').classList.contains('busy'))fn()};el('opts').append(b)}
let narration=null
function play(id){
 if(!window.speechSynthesis)return
 speechSynthesis.cancel()
 if(!id||muted||narratorMuted)return
 let u=new SpeechSynthesisUtterance(lines[id][1]);u.lang='id-ID';u.rate=.92
 let voices=speechSynthesis.getVoices(),v=voices.find(v=>v.lang.toLowerCase().startsWith('id'))
 if(v)u.voice=v;narration=u;speechSynthesis.speak(u)
}
el('sound').onclick=()=>{muted=!muted;el('sound').textContent=muted?'Suara OFF':'Suara ON';storeSettings();if(ambience)ambience.gain.gain.value=muted?0:.025;if(muted)window.speechSynthesis?.cancel();else if(typeof shot!=='undefined')play(shot)}
el('narrator').onclick=()=>{narratorMuted=!narratorMuted;el('narrator').textContent=narratorMuted?'Narasi OFF':'Narasi ON';storeSettings();if(narratorMuted)window.speechSynthesis?.cancel();else if(typeof shot!=='undefined')play(shot)}
function persist(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function go(n,msg='',g=0,p=0){state.g+=g;state.p+=p;state.n=n==='check'?(state.g>=1&&state.p>=1?'safe':'doubt'):n;state.i=0;state.msg=msg;render()}
let engine
let ambience
function initAmbient(){
 if(ambience)return
 try{const c=new AudioContext(),gain=c.createGain(),o=c.createOscillator(),l=c.createOscillator(),g=c.createGain()
 gain.gain.value=muted?0:.025;o.type='sine';o.frequency.value=58;l.frequency.value=.11;g.gain.value=.01;l.connect(g);g.connect(gain.gain);o.connect(gain);gain.connect(c.destination);o.start();l.start();ambience={c,gain}
 }catch{}
}
function openEngine(){
 initAmbient()
 const cover=el('cover'),mask=el('veil')
 mask.textContent='Memasuki kampung…';mask.classList.add('busy')
 const files=['dialog.js','three.js','gltfloader.js','scene.js?v=tm2']
 engine=Promise.all(files.map(src=>new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.async=false;script.src=src;script.onload=resolve;script.onerror=reject;document.head.append(script)
 }))).then(()=>{
  renderer.domElement.onclick=()=>{const b=el('opts').firstElementChild;if(b?.textContent.startsWith('Lanjut '))b.click()}
  cover.remove();render()
 }).catch(()=>{mask.textContent='Koneksi terputus · Ketuk untuk mencoba lagi';mask.onclick=()=>location.reload()})
}
function render(){
 if(!engine){persist();openEngine();return}
persist()
const {n,i,v,g,p}=state,visit=n.startsWith('v')?visits[+n[1]]:null
let [ch,seq,body,choices,end]=visit?[3,visit[1],visit[2],[[v.length===2?'Berangkat ke rumah 13':'Pilih kegiatan sore',v.length===2?'grave':'day']]]:nodes[n]


const id=seq[i],speaker=id?lines[id][0]:visit?['mbah','gatot','siti'][+n[1]]:'narator'
el('where').textContent=n==='day'&&v.length&&!id?chapters[3]:visit&&v.length===1?chapters[2]:chapters[ch]
el('stats').textContent='Kepercayaan Gatot '+g+'  ·  Petunjuk '+p
el('title').textContent=id?'':end||''
el('who').textContent=!id&&end?(n==='debt'?'Akhir cerita':'Akhir alternatif'):({narator:'Gang Melati',lagu:'Tembang bukit',mbah:'Mbah Karto',pocong:'Penunggu',harun:'Juragan Harun',haryono:'Pak Haryono'})[speaker]||speaker
el('story').textContent=id?lines[id][1]:body
el('note').textContent=i===0?state.msg:''
el('opts').replaceChildren();show(ch,speaker,id,n)
if(id)return button('Lanjut  ›',()=>{state.i++;render()})
if(end)return button('Main lagi',start)
if(n==='day'){el('story').textContent=v.length?'Sore tiba. Satu kegiatan lagi sebelum kembali ke rumah nomor 13.':body;visits.forEach(([name,, ,dg,dp],j)=>{if(!v.includes(j))button('Temui '+name,()=>{v.push(j);go('v'+j,dg?'Gatot +1':'Petunjuk +1',dg,dp)})});return}
if(n==='tree')el('note').textContent='Kepercayaan dan petunjuk membantu membuka jalan dengan aman.'
choices.forEach(([label,...args])=>button(label,()=>go(...args)))}
function start(){state={g:0,p:0,v:[]};go('start')}
el('where').textContent='Gang Melati'
el('who').textContent='Misteri   /   Cerita interaktif'
el('title').innerHTML='Tetangga<br>Misterius'
el('story').textContent='Ketukan terdengar setiap malam dari rumah nomor 13. Nara menghilang. Temukan kebenaran sebelum waktu habis.'
try{let old=JSON.parse(localStorage.getItem(key));if(old)button('Lanjutkan cerita',()=>{state=old;render()})}catch{}
button('Mulai cerita',start)