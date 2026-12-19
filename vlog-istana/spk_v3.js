/*HANTU_SEMBUNYI*/ /*HANTU_V3*/
const SPK_T=[{k:'kunti',cam:1,pts:200,life:15,op:.8,l:'Kuntilanak di sudut gelap'},{k:'anak',cam:1,pts:150,life:14,op:.85,l:'Anak di lantai'},{k:'bayang',cam:0,pts:250,life:9,op:.6,mv:2.3,l:'Bayangan berlari'},{k:'pocong',cam:0,pts:120,life:15,op:.5,l:'Pocong berdiri diam'},
 {k:'kursi',fx:'kursi',pts:110,life:14,l:'Kursi bergerak sendiri'},{k:'pohon',fx:'pohon',pts:220,life:16,l:'Kuntilanak di atas pohon'}];
const SPK_L={kunti:['Guys... itu tadi apa?! Ada perempuan di pojok sana!','Tas, kamu liat? Rambut panjang, berdiri di situ!'],anak:['Eh, ada anak kecil di situ! Barusan ada kan?!','Ga... itu anak kecil... kok ngeliatin kita?'],bayang:['Barusan ada bayangan lari! Kalian liat nggak?!','Ada yang lari lewat, cepet banget!'],pocong:['Itu... itu pocong?! Berdiri diem di situ!','Ga... ada yang pake kain putih berdiri di sana!'],kursi:['Kursinya gerak sendiri! Barusan kalian liat kan?!','Ga, kursi itu geser sendiri... ke arah kita!'],pohon:['Ada perempuan di atas pohon!! Rambutnya panjang banget!','Ga... di dahan pohon itu ada yang duduk ngeliatin kita!']};
function spookSay(k,rec){if(DLG.cur||DLG.q.length>0)return;const L=SPK_L[k]||SPK_L.kunti;say(Math.random()<.5?'arga':'tasya',rec?pick(L):'Ga... di sana ada sesuatu. Nyalain LIVE, cepet!',{mood:'scared'})}
function spkTree(){const g=new THREE.Group();const bark=new THREE.MeshStandardMaterial({color:0x2a2018,roughness:1}),leaf=new THREE.MeshStandardMaterial({color:0x14200f,roughness:1,flatShading:true});
 const t=new THREE.Mesh(new THREE.CylinderGeometry(.22,.4,6,6),bark);t.position.y=3;g.add(t);
 for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.05,.12,2.2,5),bark);b.position.set(Math.cos(i*2.1)*.9,4+i*.5,Math.sin(i*2.1)*.9);b.rotation.z=Math.cos(i*2.1)*-1.1;b.rotation.x=Math.sin(i*2.1)*1.1;g.add(b)}
 const c=new THREE.Mesh(new THREE.IcosahedronGeometry(2.2,0),leaf);c.position.y=6.6;c.scale.set(1,.7,1);g.add(c);scene.add(g);return g}
function spkChair(){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:0x4a3524,roughness:.8});const bx_=(w,h,d,x,y,z)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);g.add(q)};
 bx_(.5,.07,.5,0,.5,0);bx_(.5,.6,.06,0,.82,-.22);for(const sx of[-1,1])for(const sz of[-1,1])bx_(.05,.5,.05,sx*.2,.25,sz*.2);scene.add(g);return g}
function spookEnd(sp,fast){if(!sp.cur)return;const c=sp.cur;const _e=document.getElementById('spT');if(_e)_e.style.display='none';if(c.g)ghostHide(c.g,fast);if(c.obj)scene.remove(c.obj);sp.cur=null;sp.t=rr(18,30)}
function spkTimer(left,tot,lab){let e=document.getElementById('spT');if(!e){e=document.createElement('div');e.id='spT';e.style.cssText='position:fixed;left:50%;top:92px;transform:translateX(-50%);z-index:30;background:rgba(0,0,0,.6);border:1px solid #f5a;color:#fff;font:700 13px sans-serif;padding:4px 10px;border-radius:12px;pointer-events:none;text-align:center';e.innerHTML='<div id="spTt"></div><div style="height:4px;background:#333;margin-top:3px"><div id="spTb" style="height:4px;background:#f5a"></div></div>';document.body.appendChild(e)}
 e.style.display=left>0?'block':'none';document.getElementById('spTt').textContent='\u23f1 '+(lab||'Penampakan')+' '+Math.ceil(left)+' dtk';document.getElementById('spTb').style.width=(100*left/tot)+'%'}
function spookUpdate(dt){
 const IND=typeof roomAt==='function';
 const sp=S.spk=S.spk||{t:14,n:0,f:0,cur:null};if(S.over){if(sp.cur)spookEnd(sp,true);return}
 if(sp.cur&&(S.ev||(S.halt&&!S.scan)))spookEnd(sp,true);
 if(sp.cur){const c=sp.cur,P=(c.obj||c.g).position;c.age+=dt;
  if(c.mv){P.x+=c.mv.x*dt;P.z+=c.mv.z*dt;const q=c.rm;if(q&&(P.x<q.x0+1||P.x>q.x1-1||P.z>q.z0-1||P.z<q.z1+1)){spookEnd(sp,false);return}}
  if(c.T.fx==='kursi'&&c.age>1.6){c.moving=true;const dx=S.cam.x-P.x,dz=S.cam.z-P.z,dd=Math.hypot(dx,dz);if(dd>2.6){P.x+=dx/dd*.5*dt;P.z+=dz/dd*.5*dt}c.obj.rotation.y+=angD(c.obj.rotation.y,Math.atan2(dx,dz))*Math.min(1,dt*1.5);if(!c.snd){c.snd=1;A.on&&SFX.wood&&SFX.wood(0)}}
  const v=new THREE.Vector3(P.x,P.y+(c.obj&&c.T.fx==='kursi'?.7:1.2),P.z).project(camera);const d=Math.hypot(P.x-camera.position.x,P.z-camera.position.z);
  const inF=v.z<1&&Math.abs(v.x)<.55&&Math.abs(v.y)<.65&&d<32&&(c.T.fx!=='kursi'||c.moving);
  if(inF){if(S.live){c.dw+=dt;if(c.dw>.8){S.spkScore=(S.spkScore||0)+c.T.pts;sp.f++;S.viewBoost+=30;toast('👻 PENAMPAKAN TERREKAM! +'+c.T.pts,'good');superChat('PENAMPAKAN TERREKAM! '+c.T.l,12);A.on&&(SFX.notif(),SFX.whisper(0,2));flash('#fff',.35,.4);chatBurst(CH.hot,3);spookSay(c.T.k,true);spookEnd(sp,true)}}
   else if(!c.T.cam&&!c.hint){c.hint=1;toast('📱 Ada sesuatu di sana... nyalakan LIVE untuk merekam!','');spookSay(c.T.k,false)}}
  else c.dw=Math.max(0,c.dw-dt);
  spkTimer(Math.max(0,c.T.life-c.age),c.T.life,c.T.l);if(sp.cur&&c.age>c.T.life)spookEnd(sp,false);return}
 // syarat muncul
 const walking=IND?(S.spd>.5||S.scan):(S.spd>.5);
 if(S.ev||S.halt||!walking||S.panic>0||S.u<(IND?5:22)||(!IND&&(S.u>L-35||Math.abs(S.u-408)<22)))return;
 let rm=null,pool=SPK_T;
 if(IND){rm=roomAt(S.cam.x,S.cam.z);if(rm.id==='terkunci')return;if(rm.id==='depan'){if(S.u<6)return;pool=SPK_T.filter(t=>t.fx==='pohon')}else pool=SPK_T.filter(t=>t.fx!=='pohon')}
 sp.t-=dt;if(sp.t<=0){
  const T=pick(pool);let pos=null;
  for(let k=0;k<60&&!pos;k++){const hd=S.cam.yaw-S.lookY;let tH=0;for(let q=0;q<10;q++){tH=rr(-1.45,1.45);if(Math.abs(tH-S.lookY)>1.0)break}const side=tH>=0?1:-1,yw=hd+tH,dist=T.fx==='pohon'?rr(9,16):rr(3.2,13);const x=S.cam.x-Math.sin(yw)*dist,z=S.cam.z-Math.cos(yw)*dist;
   if(!IND||T.fx==='pohon'){pos={x,z,yw,side}}else{const cx=Math.min(rm.x1-1.8,Math.max(rm.x0+1.8,x)),cz=Math.min(rm.z0-1.8,Math.max(rm.z1+1.8,z));if(Math.hypot(cx-S.cam.x,cz-S.cam.z)>=3.2)pos={x:cx,z:cz,yw,side}}}
  if(!pos){sp.t=1.5;return}
  const c={T,age:0,dw:0,hint:0,rm:IND?rm:null};
  if(T.fx==='kursi'){c.obj=spkChair();c.obj.position.set(pos.x,0,pos.z);c.obj.rotation.y=Math.random()*6.28}
  else if(T.fx==='pohon'){c.obj=spkTree();c.obj.position.set(pos.x,0,pos.z);const key='spk_kunti_p';if(!G.ghosts[key])G.ghosts[key]=mkGhost('kunti');c.g=G.ghosts[key];ghostShow(c.g,pos.x,3.7,pos.z,Math.atan2(S.cam.x-pos.x,S.cam.z-pos.z),true,.85);c.g.position.y=3.7;c.T=Object.assign({},T,{cam:1});c.T.fx='pohon'}
  else{const key='spk_'+T.k;if(!G.ghosts[key])G.ghosts[key]=mkGhost(T.k);const g=G.ghosts[key];ghostShow(g,pos.x,.12,pos.z,Math.atan2(S.cam.x-pos.x,S.cam.z-pos.z),!!T.cam,T.op);c.g=g;
   if(T.mv){const s2=Math.random()<.5?-1:1;c.mv={x:Math.cos(pos.yw)*T.mv*s2,z:-Math.sin(pos.yw)*T.mv*s2}}}
  sp.cur=c;sp.n++;if(Math.random()<.5&&A.on)(Math.random()<.5?SFX.rustle:SFX.thump)(-pos.side*.8,.5)}}
/* ---- takut berlebihan: pilihan lari keluar atau lanjut vlog ---- */
async function fleeEvent(){S.ev={name:'lari'};halt(true);try{await say('arga','Tas... aku udah nggak kuat. Kita keluar aja ya?',{mood:'scared'});await say('tasya','Iya, Ga. Aku juga takut banget.',{mood:'scared'});
 const r=await choose([{label:'🏃 LARI KELUAR DARI SINI!',ok:true,run:1},{label:'💪 BERTAHAN & LANJUT VLOG',ok:true}],12,{title:'TERLALU TAKUT',scare:.8});
 S.lastFlee=S.time;if(r.res==='ok'&&!r.o.run){heal('both',14);await say('arga','Oke... tarik napas. Kita lanjut pelan-pelan.',{mood:'nervous'});halt(false);S.ev=null;return}
 S.ev=null;return finishGame('kabur')}catch(e){console.error(e);S.ev=null;halt(false)}}
