# patch_hud.py - panel rekaman/hantu/poin yang lega di kanan atas (menggantikan 📷 kecil di bar atas). Idempoten.
import sys,shutil
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
raw=open(p,'rb').read();crlf=b'\r\n' in raw
s=raw.decode('utf-8').replace('\r\n','\n')
if 'id="sc"' in s: print('sudah terpasang'); sys.exit(0)
R=[]
def rep(o,n):
    c=s.count(o)
    if c!=1: print('GAGAL: cocok',c,'kali:',o[:80]); sys.exit(1)
    R.append((o,n))
rep('<span id="bk">📷 0</span></div>','<span id="bk" style="display:none">📷 0</span></div>\n <div id="sc"><div>📷 Rekaman <b id="scR">0/0</b></div><div>👻 Hantu <b id="scG">0/0</b></div><div>⭐ Poin <b id="scS">0</b></div></div>')
rep("setTxt('bk','📷 '+(S.recs?S.recs.filter(r=>r.clean).length:0)+'/'+(S.recs?S.recs.length:0));",
"setTxt('bk','📷 '+(S.recs?S.recs.filter(r=>r.clean).length:0)+'/'+(S.recs?S.recs.length:0));setTxt('scR',(S.recs?S.recs.filter(r=>r.clean).length:0)+'/'+(S.recs?S.recs.length:0)+' bersih');setTxt('scG',((S.spk&&S.spk.f)||0)+'/'+((S.spk&&S.spk.n)||0));setTxt('scS',Math.round((S.score||0)+(S.spkScore||0)));")
rep('#topR{','#sc{position:absolute;right:max(14px,env(safe-area-inset-right));top:calc(max(8px,env(safe-area-inset-top)) + 86px);display:flex;flex-direction:column;gap:3px;background:rgba(6,9,14,.72);border:1px solid rgba(255,255,255,.22);border-radius:12px;padding:8px 12px;font-size:14px;line-height:1.25;text-align:right;white-space:nowrap}#sc b{color:#ffd36a;margin-left:6px;font-size:15px}@media (max-height:480px){#sc{top:78px;font-size:12px;padding:5px 9px}}#topR{')
for o,n in R: s=s.replace(o,n)
shutil.copy(p,p+'.bak_hud')
if crlf: s=s.replace('\n','\r\n')
open(p,'wb').write(s.encode('utf-8'));print('OK',len(R),'penggantian')
