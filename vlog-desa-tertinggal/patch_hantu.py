# patch_hantu.py - hantu/penampakan tersembunyi di sekitar jalan; bonus kalau kamera diarahkan saat LIVE nyala. Idempoten.
import sys,shutil
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
s=open(p,encoding='utf-8').read()
if 'function spookUpdate(' in s: print('sudah terpasang'); sys.exit(0)
R=[]
def rep(old,new):
    n=s.count(old)
    if n!=1: print('GAGAL: cocok',n,'kali:',old[:80]); sys.exit(1)
    R.append((old,new))
JS=r"""
/*HANTU_SEMBUNYI*/
const SPK_T=[{k:'kunti',cam:1,pts:200,life:15,op:.8,l:'Kuntilanak di kejauhan'},{k:'anak',cam:1,pts:150,life:14,op:.85,l:'Anak di tepi jalan'},{k:'bayang',cam:0,pts:250,life:9,op:.6,mv:2.3,l:'Bayangan berlari'},{k:'pocong',cam:0,pts:120,life:15,op:.5,l:'Pocong berdiri diam'}];
function spookEnd(sp,fast){if(!sp.cur)return;ghostHide(sp.cur.g,fast);sp.cur=null;sp.t=rr(20,34)}
function spookUpdate(dt){
 const sp=S.spk=S.spk||{t:16,n:0,f:0,cur:null};if(S.over){if(sp.cur)spookEnd(sp,true);return}
 if(sp.cur&&(S.ev||S.halt))spookEnd(sp,true);
 if(sp.cur){const c=sp.cur,g=c.g;c.age+=dt;if(c.mv){g.position.x+=c.mv.x*dt;g.position.z+=c.mv.z*dt}
  const v=new THREE.Vector3(g.position.x,g.position.y+1.2,g.position.z).project(camera);const d=Math.hypot(g.position.x-camera.position.x,g.position.z-camera.position.z);
  const inF=v.z<1&&Math.abs(v.x)<.55&&Math.abs(v.y)<.65&&d<32;
  if(inF){if(S.live){c.dw+=dt;if(c.dw>.8){S.spkScore=(S.spkScore||0)+c.T.pts;sp.f++;S.viewBoost+=30;toast('👻 PENAMPAKAN TERREKAM! +'+c.T.pts,'good');superChat('PENAMPAKAN TERREKAM! '+c.T.l,12);A.on&&(SFX.notif(),SFX.whisper(0,2));flash('#fff',.35,.4);chatBurst(CH.hot,3);spookEnd(sp,true)}}
   else if(!c.T.cam&&!c.hint){c.hint=1;toast('📱 Ada sesuatu di sana... nyalakan LIVE untuk merekam!','')}}
  else c.dw=Math.max(0,c.dw-dt);
  if(sp.cur&&c.age>c.T.life)spookEnd(sp,false);return}
 if(!S.ev&&!S.halt&&S.spd>.5&&S.panic<=0&&S.u>22&&S.u<L-35&&Math.abs(S.u-408)>22){sp.t-=dt;if(sp.t<=0){
  const T=pick(SPK_T),side=Math.random()<.5?-1:1,off=side*rr(.75,1.9),yw=S.cam.yaw+off,dist=rr(9,17);
  const x=S.cam.x-Math.sin(yw)*dist,z=S.cam.z-Math.cos(yw)*dist,y=gh(x,z)+.12;
  const key='spk_'+T.k;if(!G.ghosts[key])G.ghosts[key]=mkGhost(T.k);const g=G.ghosts[key];
  ghostShow(g,x,y,z,Math.atan2(S.cam.x-x,S.cam.z-z),!!T.cam,T.op);
  const c={g,T,age:0,dw:0,hint:0};if(T.mv){const sp2=Math.random()<.5?-1:1;c.mv={x:Math.cos(yw)*T.mv*sp2,z:-Math.sin(yw)*T.mv*sp2}}
  sp.cur=c;sp.n++;if(Math.random()<.5&&A.on)(Math.random()<.5?SFX.rustle:SFX.thump)(-side*.8,.5)}}}
"""
rep("function toggleView(){",JS.replace('\\','\\\\') if False else JS+"function toggleView(){")
rep(" if(!S.ev&&!S.over&&!S.halt&&S.time>=S.nextAmb)runAmbient();"," if(!S.ev&&!S.over&&!S.halt&&S.time>=S.nextAmb)runAmbient();\n spookUpdate(dt);")
rep("(S.score||0)+(S.viewMax","(S.score||0)+(S.spkScore||0)+(S.viewMax")
rep('<div class="tot">SKOR','<div>👻 Penampakan terekam: ${(S.spk&&S.spk.f)||0}/${(S.spk&&S.spk.n)||0}</div><div class="tot">SKOR')
for o,n in R: s=s.replace(o,n)
shutil.copy(p,p+'.bak_hantu')
open(p,'w',encoding='utf-8').write(s)
print('OK',len(R),'penggantian')
