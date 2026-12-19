# patch_hantu2.py - hantu tersembunyi: muncul lebih jauh di luar pandangan (harus menoleh), dan begitu tertangkap Arga/Tasya langsung bicara. Stage 1 dan 2. Idempoten.
import sys,shutil
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
raw=open(p,'rb').read();crlf=b'\r\n' in raw
s=raw.decode('utf-8').replace('\r\n','\n')
if 'function spookSay(' in s: print('sudah terpasang'); sys.exit(0)
R=[]
def rep(o,n):
    c=s.count(o)
    if c!=1: print('GAGAL: cocok',c,'kali:',o[:80]); sys.exit(1)
    R.append((o,n))
a='off=side*rr(.75,1.9)';b='off=side*rr(.7,2.2)'
if s.count(a)==1: rep(a,'off=side*rr(1.0,2.3)')
else: rep(b,'off=side*rr(1.0,2.4)')
rep("A.on&&(SFX.notif(),SFX.whisper(0,2));flash('#fff',.35,.4);chatBurst(CH.hot,3);spookEnd(sp,true)","A.on&&(SFX.notif(),SFX.whisper(0,2));flash('#fff',.35,.4);chatBurst(CH.hot,3);spookSay(c.T.k,true);spookEnd(sp,true)")
rep("c.hint=1;toast('📱 Ada sesuatu di sana... nyalakan LIVE untuk merekam!','')","c.hint=1;toast('📱 Ada sesuatu di sana... nyalakan LIVE untuk merekam!','');spookSay(c.T.k,false)")
rep("function spookEnd(","""const SPK_L={kunti:['Guys... itu tadi apa?! Ada perempuan di pojok sana!','Tas, kamu liat? Rambut panjang, berdiri di situ!'],anak:['Eh, ada anak kecil di situ! Barusan ada kan?!','Ga... itu anak kecil... kok ngeliatin kita?'],bayang:['Barusan ada bayangan lari! Kalian liat nggak?!','Ada yang lari lewat, cepet banget!'],pocong:['Itu... itu pocong?! Berdiri diem di situ!','Ga... ada yang pake kain putih berdiri di sana!']};
function spookSay(k,rec){if(DLG.cur||DLG.q.length>0)return;const L=SPK_L[k]||SPK_L.kunti;say(Math.random()<.5?'arga':'tasya',rec?pick(L):'Ga... di sana ada sesuatu. Nyalain LIVE, cepet!',{mood:'scared'})}
function spookEnd(""")
for o,n in R: s=s.replace(o,n)
shutil.copy(p,p+'.bak_hantu2')
if crlf: s=s.replace('\n','\r\n')
open(p,'wb').write(s.encode('utf-8'));print('OK',len(R))
