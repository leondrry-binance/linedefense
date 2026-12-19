# patch_hud2.py - panel skor jadi satu baris ringkas di bagian atas (bukan kotak besar di tengah). Idempoten, CRLF dipertahankan.
import sys,shutil
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
raw=open(p,'rb').read();crlf=b'\r\n' in raw
s=raw.decode('utf-8').replace('\r\n','\n')
if 'HUD2_RINGKAS' in s: print('sudah terpasang'); sys.exit(0)
o='<div id="sc"><div>📷 Rekaman <b id="scR">0/0</b></div><div>👻 Hantu <b id="scG">0/0</b></div><div>⭐ Poin <b id="scS">0</b></div></div>'
n='<div id="sc"><div>📷<b id="scR">0/0</b></div><div>👻<b id="scG">0/0</b></div><div>⭐<b id="scS">0</b></div></div>'
css='/*HUD2_RINGKAS*/#sc{top:calc(max(8px,env(safe-area-inset-top)) + 40px)!important;right:max(14px,env(safe-area-inset-right))!important;flex-direction:row!important;gap:12px!important;padding:4px 11px!important;font-size:13px!important;border-radius:14px!important}#sc b{margin-left:4px!important;font-size:14px!important}#rec{top:84px!important}@media (max-height:480px){#sc{top:44px!important;font-size:12px!important}#rec{top:78px!important}}'
for t in (o,'#topR{'):
    if s.count(t)!=1: print('GAGAL: cocok',s.count(t),'kali:',t[:50]); sys.exit(1)
s=s.replace(o,n).replace('#topR{',css+'#topR{',1)
shutil.copy(p,p+'.bak_hud2')
if crlf: s=s.replace('\n','\r\n')
open(p,'wb').write(s.encode('utf-8'));print('OK')
