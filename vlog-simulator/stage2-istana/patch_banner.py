# patch_banner.py - turunkan banner judul+timer pilihan supaya tidak menimpa panel skor. Idempoten. Stage 1 dan 2.
import sys,shutil,os
p=sys.argv[1]
raw=open(p,'rb').read();s=raw.decode('utf-8')
o="top:max(54px,calc(env(safe-area-inset-top) + 50px));transform:translateX(-50%);width:min(88vw,420px)"
n="top:max(90px,calc(env(safe-area-inset-top) + 86px));transform:translateX(-50%);width:min(88vw,420px)"
if n in s: print('sudah terpasang');sys.exit(0)
if s.count(o)!=1: print('GAGAL: cocok',s.count(o));sys.exit(1)
bk=p+'.bak_banner'
if not os.path.exists(bk): shutil.copyfile(p,bk)
open(p,'wb').write(s.replace(o,n).encode('utf-8'));print('OK')
