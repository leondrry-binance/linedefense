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
// SpeechSynthesis supplies approximate word boundaries, not phoneme timing or audio PCM.
// Gesture uses only non-controls; direct option taps remain ordinary buttons.
const gestureMain=document.querySelector('main'),optionBox=el('opts'),gestureHint=el('gestureHint')
let picked=null,gesture=null,gestureVersion=0,suppressClickUntil=0
const options=()=>[...optionBox.querySelectorAll('button:not(:disabled)')]
const interactive=e=>!!e.target.closest?.('button,a,input,select,textarea,label,[contenteditable],.settings')
const blocked=()=>el('veil').classList.contains('busy')||!!document.querySelector('dialog[open],[aria-modal="true"]')
function pickOption(btn){
 const b=options();picked=b.includes(btn)?btn:null
 optionBox.classList.toggle('multi',b.length>1)
 for(const v of b){v.classList.toggle('chosen',v===picked);if(b.length>1)v.setAttribute('aria-pressed',String(v===picked));else v.removeAttribute('aria-pressed')}
 gestureHint.textContent=b.length===1?'Ketuk layar untuk lanjut.':b.length>1?picked?'Dipilih: '+picked.textContent+' • Ketuk layar untuk konfirmasi.':'Geser kiri/kanan untuk memilih; ketuk layar untuk konfirmasi.':''
}
new MutationObserver(()=>{gestureVersion++;gesture=null;pickOption(null)}).observe(optionBox,{childList:true})
gestureMain.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||interactive(e)||blocked())return
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now(),version:gestureVersion}
 try{gestureMain.setPointerCapture(e.pointerId)}catch{}
})
gestureMain.addEventListener('pointerup',e=>{
 const p=gesture;if(!p||p.id!==e.pointerId)return;gesture=null
 if(p.version!==gestureVersion||blocked()||interactive(e))return
 const dx=e.clientX-p.x,dy=e.clientY-p.y,ax=Math.abs(dx),ay=Math.abs(dy),b=options()
 if(ax>=40&&ax>ay*1.35&&b.length>1){
  const prev=b.indexOf(picked),dir=dx>0?1:-1
  pickOption(b[prev<0?(dir>0?0:b.length-1):(prev+dir+b.length)%b.length])
  suppressClickUntil=performance.now()+500;e.preventDefault();return
 }
 if(ax<13&&ay<13&&performance.now()-p.time<650){
  const dest=b.length===1?b[0]:b.includes(picked)?picked:null
  if(dest){e.preventDefault();suppressClickUntil=performance.now()+500;dest.click()}
 }
})
for(const ev of ['pointercancel','lostpointercapture'])gestureMain.addEventListener(ev,()=>{gesture=null})
window.addEventListener('blur',()=>{gesture=null})
gestureMain.addEventListener('click',e=>{if(!interactive(e)&&performance.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation()}},true)

let narration=null,voiceCue=null
const closeMouths=()=>{if(typeof lipsClosed==='function')lipsClosed()}
function stopSpeech(){
 voiceCue=null;narration=null;closeMouths();window.speechSynthesis?.cancel()
}
function play(id){
 stopSpeech()
 if(!window.speechSynthesis||!id||muted||narratorMuted)return
 let u=new SpeechSynthesisUtterance(lines[id][1]);u.lang='id-ID';u.rate=.92
 let voices=speechSynthesis.getVoices(),v=voices.find(v=>v.lang.toLowerCase().startsWith('id'))
 if(v)u.voice=v
 const q={id,text:lines[id][1],speaker:lines[id][0],active:false,paused:false,started:0,wordAt:0,word:'',boundaries:false,charMs:79}
 narration=u;voiceCue=q
 u.onstart=()=>{if(voiceCue===q){q.active=true;q.paused=false;q.started=performance.now()}}
 u.onboundary=e=>{
  if(voiceCue!==q||!q.active||e.name==='sentence')return
  const now=performance.now(),i=Math.max(0,e.charIndex||0),word=q.text.slice(i).match(/^[A-Za-zÀ-ž0-9]+/u)?.[0]
  if(!word)return
  if(q.boundaries&&q.word.length){const dt=(now-q.wordAt)/q.word.length;if(dt>=25&&dt<=220)q.charMs=.65*q.charMs+.35*Math.max(42,Math.min(140,dt))}
  q.word=word;q.wordAt=now;q.boundaries=true
 }
 const stop=()=>{if(voiceCue===q){q.active=false;closeMouths()}}
 u.onend=stop;u.onerror=stop
 u.onpause=()=>{if(voiceCue===q){q.paused=true;q.pauseAt=performance.now();closeMouths()}}
 u.onresume=()=>{if(voiceCue===q){const d=performance.now()-(q.pauseAt||performance.now());q.started+=d;if(q.boundaries)q.wordAt+=d;q.paused=false}}
 speechSynthesis.speak(u)
}
function approximateOpening(now){
 const q=voiceCue,ss=window.speechSynthesis
 if(!q||!q.active||q.paused||!ss?.speaking||ss.paused||muted||narratorMuted||q.speaker==='narator')return 0
 let word=q.boundaries?q.word:q.text,elapsed=now-(q.boundaries?q.wordAt:q.started)
 if(!word||elapsed<0)return 0
 const per=q.charMs,at=elapsed/per,i=Math.floor(at)
 if(i>=word.length)return 0
 const c=word[i].toLowerCase(),weights={a:.92,i:.48,u:.62,e:.65,o:.82}
 const amount=weights[c]??(/[bmp\s.,?!;:]/.test(c)?0:.34)
 return amount*(.35+.65*Math.sin(Math.PI*(at-i)))
}
el('sound').onclick=()=>{muted=!muted;el('sound').textContent=muted?'Suara OFF':'Suara ON';storeSettings();if(ambience)ambience.gain.gain.value=muted?0:.025;if(muted)stopSpeech();else if(typeof shot!=='undefined')play(shot)}
el('narrator').onclick=()=>{narratorMuted=!narratorMuted;el('narrator').textContent=narratorMuted?'Narasi OFF':'Narasi ON';storeSettings();if(narratorMuted)stopSpeech();else if(typeof shot!=='undefined')play(shot)}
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
 const files=['dialog.js','three.js','gltfloader.js','scene.js?v=tm4']
 engine=Promise.all(files.map(src=>new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.async=false;script.src=src;script.onload=resolve;script.onerror=reject;document.head.append(script)
 }))).then(()=>{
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