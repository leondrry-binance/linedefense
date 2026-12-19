# patch_hidden.py - hantu tersembunyi v3: kursi bergerak sendiri, kuntilanak di atas pohon; pilihan LARI saat terlalu takut; tombol SELESAI VLOG. Stage 1 dan 2. Idempoten.
import sys,shutil,os
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
blk=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'spk_v3.js'),encoding='utf-8').read()
raw=open(p,'rb').read();crlf=b'\r\n' in raw
s=raw.decode('utf-8').replace('\r\n','\n')
if 'HANTU_V3' in s: print('sudah terpasang'); sys.exit(0)
i=s.find('/*HANTU_SEMBUNYI*/');j=s.find('function toggleView(){')
if i<0 or j<i: print('GAGAL: blok hantu tidak ketemu'); sys.exit(1)
s=s[:i]+blk.rstrip('\n')+'\n'+s[j:]
def rep(o,n):
    global s
    c=s.count(o)
    if c!=1: print('GAGAL: cocok',c,'kali:',o[:80]); sys.exit(1)
    s=s.replace(o,n)
rep("if(!S.ev&&!S.over){if(S.mental.arga<=0)S.shockQ='arga';else if(S.mental.tasya<=0)S.shockQ='tasya'}","if(!S.ev&&!S.over){if(S.mental.arga<=0)S.shockQ='arga';else if(S.mental.tasya<=0)S.shockQ='tasya'}\n if(!S.ev&&!S.over&&!S.halt&&!S.shockQ&&S.mentalMin<22&&S.u>30&&S.time-(S.lastFlee||-99)>70)fleeEvent();")
rep("$('bFill').style.width=Math.max(0,(1-c.t/c.limit)*100)+'%';","$('bFill').style.width=Math.max(0,(1-c.t/c.limit)*100)+'%';$('bTitle').textContent=(c.meta.title||'')+'  ⏱ '+Math.max(0,Math.ceil(c.limit-c.t))+' dtk';")
rep('<div>⭐<b id="scS">0</b></div></div>','<div>⭐<b id="scS">0</b></div><button id="bEnd" title="Selesai vlog">⏹</button></div>')
rep('#topR{','#sc button{background:transparent;border:1px solid rgba(255,255,255,.25);color:#e8e6df;border-radius:8px;padding:0 7px;font-size:12px}#topR{')
rep("$('bView').onclick=toggleView;","$('bView').onclick=toggleView;$('bEnd').onclick=()=>{if(S.over)return;if(S.endArm){S.endArm=0;endGame('selesai')}else{S.endArm=1;$('bEnd').textContent='YAKIN?';setTimeout(()=>{S.endArm=0;$('bEnd').textContent='⏹'},3000)}};")
rep("||['SELESAI','']","||(kind==='selesai'?['VLOG DIAKHIRI','Kalian memutuskan menyudahi vlog malam ini. Video diunggah apa adanya, dengan rekaman yang sudah didapat.']:['SELESAI',''])")
shutil.copy(p,p+'.bak_hidden')
if crlf: s=s.replace('\n','\r\n')
open(p,'wb').write(s.encode('utf-8'));print('OK')
