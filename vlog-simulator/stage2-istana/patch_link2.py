# patch_link2.py - tambah tombol 'LANJUT STAGE 2' di layar akhir Vlog Desa (Stage 1). Idempoten, CRLF dipertahankan.
import sys,shutil
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
raw=open(p,'rb').read();crlf=b'\r\n' in raw
s=raw.decode('utf-8').replace('\r\n','\n')
if '/vlog_istana' in s: print('sudah terpasang'); sys.exit(0)
o='<button class="big" onclick="location.reload()">MAIN LAGI</button>'
if s.count(o)!=1: print('GAGAL: cocok',s.count(o),'kali'); sys.exit(1)
s=s.replace(o,o+'<button class="big alt" onclick="location.href=\'/vlog_istana\'">LANJUT STAGE 2 ▶</button>')
shutil.copy(p,p+'.bak_stage2')
if crlf: s=s.replace('\n','\r\n')
open(p,'wb').write(s.encode('utf-8'));print('OK')
