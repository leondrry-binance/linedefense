# patch_pilih.py - pilihan Stage 1 / Stage 2 di layar depan (sebelum mulai main). Untuk kedua game. Idempoten, CRLF dipertahankan.
import sys,shutil
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
raw=open(p,'rb').read();crlf=b'\r\n' in raw
s=raw.decode('utf-8').replace('\r\n','\n')
if 'PILIH_STAGE' in s: print('sudah terpasang'); sys.exit(0)
istana='Istana Terlantar' in s.split('</title>')[0]
anchor='<div class="row"><button class="big alt" id="qLow">'
if s.count(anchor)!=1: print('GAGAL: cocok',s.count(anchor),'kali'); sys.exit(1)
cur='style="outline:2px solid #ffd36a"'
b1=('<button class="big" '+cur+'>✓ STAGE 1 • DESA</button>') if not istana else '<button class="big alt" onclick="location.href=\'/vlog_desa\'">STAGE 1 • DESA</button>'
b2=('<button class="big" '+cur+'>✓ STAGE 2 • ISTANA</button>') if istana else '<button class="big alt" onclick="location.href=\'/vlog_istana\'">STAGE 2 • ISTANA</button>'
row='<div class="row" id="PILIH_STAGE" style="margin-bottom:10px">'+b1+b2+'</div>\n '
s=s.replace(anchor,row+anchor)
shutil.copy(p,p+'.bak_pilih')
if crlf: s=s.replace('\n','\r\n')
open(p,'wb').write(s.encode('utf-8'));print('OK')
