const el=id=>document.getElementById(id),audio=new Audio(),key='kba-save-1'
let state,muted=false
const chapters=['Jalan bukit · 20.15','Rumah Harun · 22.00','Balai desa · 08.00','Kampung · 15.00','Makam bukit · 00.00','Beringin · 00.13','Rumah Harun · 06.10']
const nodes={
start:[0,[101,102,103,104],'Tembang itu berhenti. Gatot menarik lenganmu. Ada seseorang berlari dari balik kabut.',[
['Tunggu bersama Gatot','siti','Gatot +1',1],['Susuri sumber tembang','song','Petunjuk +1',0,1]]],
song:[0,[],'Di batang pohon terukir tiga nama. Di bawahnya ada satu ruang kosong. Gatot menyusul dengan wajah pucat.',[['Kembali ke jalan','siti']]],
siti:[0,[105,106,107],'Siti menyodorkan daftar warga yang hilang. Lampu rumah Harun menyala di ujung jalan.',[['Periksa daftar bersama Siti','chief','Petunjuk +1',0,1],['Ajak Gatot menyusun rencana','house','Gatot +1',1]]],
chief:[0,[108,109],'Pak Haryono melingkari tanggal hilangnya ketiga warga. Semuanya jatuh pada purnama.',[['Temui Harun','house']]],
house:[1,[110,111,112,113],'Gatot mundur selangkah. Harun masih menatap tangannya.',[['Berdiri di depan Gatot','day','Gatot +1',1],['Amati bekas cincin Harun','day','Petunjuk +1',0,1]]],
day:[2,[201,202,203],'Kamu hanya punya dua kesempatan sebelum berangkat ke makam. Dengan siapa kamu akan menghabiskan waktu?',[]],
grave:[4,[207,208],'Ada suara lompatan. Gatot mulai memutar kepalanya.',[['Ingatkan pesan Mbah','warn'],['Tengok ke belakang','lost']]],
warn:[4,[209,210,211],'Kalian berlari sampai napas habis. Akar yang sama kembali menghalangi jalan.',[['Cari jalan keluar','tree']]],
tree:[5,[301,302],'Sebuah cincin berkilau di antara akar. Gatot menjulurkan tangan.',[['Biarkan Gatot mengambilnya','ring'],['Tarik Gatot dan tunjukkan bukti','check'],['Ambil sendiri','self']]],
ring:[5,[303,304,305,306,307],'Cincin itu menyatu dengan jari Gatot. Kabut mulai terangkat.',[['Kembali ke kampung','debt']]],
debt:[6,[308,309,310,311,312,313,314],'Gatot menatap sesuatu di belakangmu. Di tanah basah, hanya ada satu pasang jejak kaki. Tiga malam lagi, penunggu akan datang.',null,'Tiga malam lagi'],
lost:[4,[210],'Saat kamu menoleh, Gatot sudah lenyap. Dari balik pohon, suaramu sendiri memanggil namanya.',null,'Suara kedua'],
self:[5,[305],'Gatot berhasil pulang. Di buku desa, namamu muncul pada baris keempat. Cincin itu terasa hangat.',null,'Pengganti'],
safe:[5,[],'Gatot percaya padamu. Kalian membiarkan cincin di tanah dan mengikuti simpul kain Siti sampai keluar dari kabut. Harun masih terikat perjanjiannya. Pencarian tiga warga berlanjut.',null,'Tak ada tumbal baru'],
doubt:[5,[],'Gatot menggeleng. “Kalau kita pergi sekarang, siapa yang menolong mereka?” Kamu belum cukup meyakinkannya.',[['Gatot meraih cincin','ring'],['Dahului Gatot','self']]]}
const visits=[
['Mbah Karto',[204,205,206],'Pesan Mbah kamu catat. Jangan menoleh, apa pun yang memanggil.',0,1],
['Gatot',[],'Kamu menemani Gatot memperbaiki senter. “Kalau aku mulai panik, tarik tanganku, Win.”',1,0],
['Siti',[],'Siti mengikat kain di sepanjang jalur pulang. Ia pernah melihat Harun meninggalkan cincin di sana.',0,1]]
function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(!el('veil').classList.contains('busy'))fn()};el('opts').append(b)}
function play(id){audio.pause();if(id){audio.src=id+'.mp3';if(!muted)audio.play().catch(()=>{})}else audio.removeAttribute('src')}
el('sound').onclick=()=>{muted=!muted;el('sound').textContent=muted?'Suara OFF':'Suara ON';if(muted)audio.pause();else if(audio.hasAttribute('src'))audio.play().catch(()=>{})}
function persist(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function go(n,msg='',g=0,p=0){state.g+=g;state.p+=p;state.n=n==='check'?(state.g>=2&&state.p>=2&&state.v.includes(2)?'safe':'doubt'):n;state.i=0;state.msg=msg;render()}
let engine
function openEngine(){
 const cover=el('cover'),mask=el('veil')
 mask.textContent='Memasuki kampung…';mask.classList.add('busy')
 const files=['dialog.js','three.js','gltfloader.js','scene.js?v=lite4']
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
let [ch,seq,body,choices,end]=visit?[3,visit[1],visit[2],[[v.length===2?'Berangkat ke makam':'Pilih kegiatan sore',v.length===2?'grave':'day']]]:nodes[n]
if(!v.includes(0)&&n==='grave')choices=[['Pegang bahu Gatot dan terus maju','warn'],choices[1]]
if(!v.includes(0)&&n==='warn')seq=[210,211]
const id=seq[i],speaker=id?lines[id][0]:visit?['mbah','gatot','siti'][+n[1]]:'narator'
el('where').textContent=n==='day'&&v.length&&!id?chapters[3]:visit&&v.length===1?chapters[2]:chapters[ch]
el('stats').textContent='Kepercayaan Gatot '+g+'  ·  Petunjuk '+p
el('title').textContent=id?'':end||''
el('who').textContent=!id&&end?(n==='debt'?'Akhir episode 3':'Akhir alternatif'):({narator:'Kisah KBA',lagu:'Tembang bukit',mbah:'Mbah Karto',pocong:'Penunggu',harun:'Juragan Harun',haryono:'Pak Haryono'})[speaker]||speaker
el('story').textContent=id?lines[id][1]:body
el('note').textContent=i===0?state.msg:''
el('opts').replaceChildren();show(ch,speaker,id,n)
if(id)return button('Lanjut  ›',()=>{state.i++;render()})
if(end)return button('Main lagi',start)
if(n==='day'){el('story').textContent=v.length?'Sore tiba. Satu kegiatan lagi sebelum ke makam.':body;visits.forEach(([name,, ,dg,dp],j)=>{if(!v.includes(j))button('Temui '+name,()=>{v.push(j);go('v'+j,dg?'Gatot +1':'Petunjuk +1',dg,dp)})});return}
if(n==='tree')el('note').textContent='Untuk meyakinkan Gatot, perlu 2 kepercayaan, 2 petunjuk dan jalur Siti.'
choices.forEach(([label,...args])=>button(label,()=>go(...args)))}
function start(){state={g:0,p:0,v:[]};go('start')}
el('where').textContent='Kampung Bukit Angker'
el('who').textContent='KBA   /   Cerita interaktif'
el('title').innerHTML='Misteri<br>Pesugihan'
el('story').textContent='Tiga warga hilang. Kamu adalah Erwin. Bisakah kamu membawa Gatot pulang sebelum penunggu memilih tumbal keempat?'
try{let old=JSON.parse(localStorage.getItem(key));if(old)button('Lanjutkan cerita',()=>{state=old;render()})}catch{}
button('Mulai cerita',start)