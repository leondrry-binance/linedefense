# patch_pulang.py - Stage 2: setelah pesta dansa, karakter pulang lewat ruangan yang sama (jalur balik) sampai keluar gerbang; ending di gerbang. Idempoten.
import sys,shutil,os
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
raw=open(p,'rb').read();crlf=b'\r\n' in raw
s=raw.decode('utf-8').replace('\r\n','\n')
if 'PULANG_V1' in s: print('sudah terpasang'); sys.exit(0)
if 'RU.ballroom=L-9' not in s: print('GAGAL: bukan Stage 2'); sys.exit(1)
def rep(o,n):
    global s
    c=s.count(o)
    if c!=1: print('GAGAL: cocok',c,'kali:',o[:90]); sys.exit(1)
    s=s.replace(o,n)
# 1. kurva: putaran di ballroom + jalur balik (lajur digeser .8 m) + keluar gerbang
rep(" curve=new THREE.CatmullRomCurve3(P0.map(",
""" /*PULANG_V1*/{const F=P0.slice(0,P0.length-1).reverse(),O=[];for(let i=0;i<F.length;i++){const a=F[Math.max(0,i-1)],b=F[Math.min(F.length-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const m=Math.hypot(dx,dz)||1;dx/=m;dz/=m;O.push([F[i][0]-dz*.8,F[i][1]+dx*.8])}
  P0.push([4.5,-112],[7,-108]);for(const q of O)P0.push(q);P0.push([.8,12],[.8,24])}
 curve=new THREE.CatmullRomCurve3(P0.map(""")
rep(" RU.near=near;"," RU.near=near;RU.ballroom=near(0,-112);const near2=(x,z)=>{let b=1e9,bu=0;for(const s of SAMP){if(s[2]<RU.ballroom+10)continue;const d=(s[0]-x)*(s[0]-x)+(s[1]-z)*(s[1]-z);if(d<b){b=d;bu=s[2]}}return bu};RU.near2=near2;")
rep("RU.ballroom=L-9;","RU.ballroom=near(0,-112);RU.pg=near2(-20,-82);RU.pu=near2(20,-82);RU.pm=near2(0,-61);RU.pa=near2(0,-45);RU.gerbang=near2(.8,2);")
# 2. pintu: jendela buka tutup juga pada jalur balik
rep("for(const d of G.doors){const du=S.u-d.u;","for(const d of G.doors){const du=(S.u>RU.ballroom+8&&d.u2!=null)?S.u-d.u2:S.u-d.u;")
rep("G.stops=G.doors.slice(1).map(d=>({u:d.u+3.2,t:4.5,done:false}));",
"G.stops=G.doors.slice(1).map(d=>({u:d.u+3.2,t:4.5,done:false}));const dp2=[[0,-34],[-10,-43],[-20,-52],[-10,-61],[10,-61],[20,-70],[10,-79],[-10,-79],[-20,-88]];G.doors.forEach((d,i)=>{d.u2=RU.near2(dp2[i][0],dp2[i][1])});G.doors.slice(1).forEach(d=>G.stops.push({u:d.u2+3.2,t:3.2,done:false}));")
# 3. pesta selesai: tidak langsung tamat, harus keluar istana
rep(" else{await wait(.8)}\n endGame(kind)}",
""" else{await wait(.8)}
 if((kind==='viral'||kind==='tuntas')&&!S.pendEnd){S.pendEnd=kind;await say('arga','Tas... udah selesai. Yuk, keluar dari sini. Pelan-pelan aja.',{mood:'nervous'});await say('tasya','Iya, Ga. Jangan lari, jangan nengok ke belakang...',{mood:'scared'});S.panic=0;S.scan=false;focus(null);halt(false);toast('🚪 Sekarang cari jalan keluar dari istana','');return}
 endGame(kind)}""")
rep("if(S.u>L-2&&!S.ev&&!S.over&&S.evDone.ballroom)endGame('selamat');","if(S.u>L-2&&!S.ev&&!S.over&&S.evDone.gerbang)endGame(S.pendEnd||'selamat');")
rep("ballroom:b===2?'Buku tamu pesta':'Buku tamu pesta'}","ballroom:b===2?'Buku tamu pesta':'Buku tamu pesta',pulang_galeri:'Penunggu galeri',pulang_utama:'Bayangan kamar utama',pulang_makan:'Anak di meja makan',pulang_aula:'Tuan rumah di aula'}")
# 4. event jalan pulang
ev=""",
{name:'pulang_galeri',get u(){return RU.pg},async run(){await roomEv({intro:[['tasya','Ga, jalan pulangnya... lukisan-lukisan ini tadi nggak ada yang kosong bingkainya.','scared'],['arga','Jangan liat. Jalan aja, Tas.','nervous']],
 pre:async()=>{SFX.creak(.5,1.2);await wait(.7)},kind:'kunti',at:[-26,.12,-83],op:.85,title:'MEREKA IKUT PULANG',v:45,
 okL:[['arga','Guys, dia ngikutin dari belakang tadi! Kerekam jelas!','scared'],['tasya','Udah, udah, ayo cepet keluar.','scared']],
 safeL:[['arga','Nggak usah diliat. Terus jalan.','nervous'],['tasya','Ada yang napas di leherku...','scared']]})}},
{name:'pulang_utama',get u(){return RU.pu},async run(){await roomEv({intro:[['arga','Tadi pintu kamar ini kebuka lebar. Sekarang ketutup setengah...','nervous'],['tasya','Siapa yang nutup, Ga?','scared']],
 pre:async()=>{SFX.thump(.6,.9);S.shake=.5;await wait(.5)},kind:'bayang',at:[26,.12,-85],op:.8,title:'BAYANGAN DI KAMAR',v:40,
 okL:[['arga','Itu dia, lari ke pojok! Kamera nangkep!','scared'],['tasya','Udah, jangan dikejar.','scared']],
 safeL:[['arga','Biarin. Kita keluar.','nervous'],['tasya','Dingin banget di sini...','scared']]})}},
{name:'pulang_makan',get u(){return RU.pm},async run(){await roomEv({intro:[['tasya','Meja makannya... piringnya udah ditata lagi, Ga.','scared'],['arga','Tadi kosong. Jangan duduk, jangan sentuh.','nervous']],
 pre:async()=>{for(let i=0;i<3;i++){SFX.thump(-.6,.5);await wait(.4)}},kind:'anak',at:[0,.12,-66.3],op:.85,title:'ANAK DI MEJA MAKAN',v:40,
 okL:[['arga','Anak kecil di bawah meja! Kerekam, guys!','scared'],['tasya','Dia cuma pengen ikut...','nervous']],
 safeL:[['arga','Maaf ya, kita pulang dulu.','nervous'],['tasya','Dia ngeliatin kita terus...','scared']]})}},
{name:'pulang_aula',get u(){return RU.pa},async run(){await roomEv({intro:[['arga','Aula utama. Tinggal lewat pintu depan. Tinggal itu aja.','nervous'],['tasya','Pintunya... ada orang berdiri di sana.','scared']],
 pre:async()=>{SFX.bell&&SFX.bell(0);await wait(.8)},kind:'sosok',at:[0,.12,-47],op:.9,title:'TUAN RUMAH MENGANTAR',v:50,
 okL:[['arga','Dia... melambai. Kerekam semua. Makasih, Pak.','nervous'],['tasya','Dia ngucapin sampai jumpa.','calm']],
 safeL:[['arga','Permisi, Pak. Kami pamit.','nervous'],['tasya','Ayo, Ga, jangan noleh.','scared']]})}},
{name:'gerbang',get u(){return RU.gerbang},async run(){halt(true);S.scan=false;await wait(.8);
 await say('arga','Gerbangnya, Tas. Kita keluar.',{mood:'nervous'});
 const sg=ghostGet('sosok');ghostShow(sg,0,.12,-26,0,false,.6);focus({x:0,y:3,z:-33});await wait(1.4);
 await say('tasya','Jendela-jendela istananya... mati satu-satu.',{mood:'calm'});ghostHide(sg);focus(null);
 await say('arga',S.pendEnd?'Guys, makasih udah nonton sampai habis. Kita pulang dulu.':'Kita pulang. Cukup untuk malam ini.',{mood:'calm'});await wait(.8);halt(false)}}
];
async function finishGame("""
rep("\n];\nasync function finishGame(",ev)
out=s.replace('\n','\r\n') if crlf else s
bk=p+'.bak_pulang';shutil.copyfile(p,bk) if not os.path.exists(bk) else None
open(p,'wb').write(out.encode('utf-8'));print('OK',len(out))
