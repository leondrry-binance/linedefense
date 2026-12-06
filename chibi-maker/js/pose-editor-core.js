/* Pure pose editing operations; shared by the editor and validation tests. */
(function(root){'use strict';
const PARTS=['farArm','farLeg','nearLeg','torso','nearArm','head'];
const JOINTS={aL:['Bahu jauh','Siku jauh','Tangan jauh'],aR:['Bahu dekat','Siku dekat','Tangan dekat'],lL:['Pinggul jauh','Lutut jauh','Kaki jauh'],lR:['Pinggul dekat','Lutut dekat','Kaki dekat']};
const SHAPES=[['headScale','Ukuran kepala',.5,1.5,.02,1],['headAngle','Putaran kepala',-60,60,1,0],['bodyWidth','Lebar badan',.3,1.3,.02,1],['bodyHeight','Tinggi badan',.4,1.2,.02,.72],['armWidth','Tebal lengan',10,40,1,22],['legWidth','Tebal kaki',12,48,1,29],['handScale','Ukuran tangan',.5,1.5,.05,1],['shoeL','Putar sepatu jauh',-90,90,1,0],['shoeR','Putar sepatu dekat',-90,90,1,0],['shoeScale','Ukuran sepatu',.8,2.2,.05,1.55]];
const TARGET_RE=/^[a-z]{2,12}$/;
function clone(x){return JSON.parse(JSON.stringify(x));}
function finite(x,min,max){return typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;}
function editor(){const o={layers:PARTS.slice(),headX:0,headY:0,bodyX:0,bodyY:0,profile:false};SHAPES.forEach(f=>o[f[0]]=f[5]);return o;}
function normalizedPose(p){let o={};for(const k in JOINTS){if(!Array.isArray(p[k])||p[k].length!==6||!p[k].every(v=>finite(v,-500,1000)))throw Error('Koordinat sendi tidak valid.');o[k]=p[k].slice();}o.editor=editor();if(p.editor){for(const f of SHAPES)if(p.editor[f[0]]!==undefined){if(!finite(p.editor[f[0]],f[2],f[3]))throw Error('Ukuran karakter di luar batas.');o.editor[f[0]]=p.editor[f[0]];}if(o.editor.shoeScale===1.3)o.editor.shoeScale=1.55;/* default lama 1.3 dinaikkan */for(const k of ['headX','headY','bodyX','bodyY'])if(p.editor[k]!==undefined){if(!finite(p.editor[k],-400,600))throw Error('Posisi bentuk tidak valid.');o.editor[k]=p.editor[k];}o.editor.profile=p.editor.profile!==false;if(p.editor.layers){if(!Array.isArray(p.editor.layers)||p.editor.layers.length!==6||new Set(p.editor.layers).size!==6||!p.editor.layers.every(k=>PARTS.includes(k)))throw Error('Urutan lapisan tidak valid.');o.editor.layers=p.editor.layers.slice();}}return o;}
function characterFromMaker(src,defaults,schema){const o=clone(defaults);src=src||{};for(const k of Object.keys(defaults)){if(src[k]===undefined)continue;if(typeof defaults[k]==='string'&&defaults[k][0]==='#'){if(!/^#[0-9a-f]{6}$/i.test(src[k]))throw Error('Warna karakter tidak valid.');o[k]=src[k];}else if(schema&&Array.isArray(schema[k])){if(!schema[k].includes(src[k]))throw Error('Pilihan karakter tidak valid: '+k);o[k]=src[k];}else if(src[k]===defaults[k])o[k]=src[k];}return o;}
function validateProject(d,defaults,schema){if(!d||d.format!=='digital-tools-pose-editor'||d.version!==1||!Array.isArray(d.frames)||!d.frames.length||d.frames.length>120)throw Error('Gunakan file proyek Studio Pose (maksimal 120 pose).');let o={format:d.format,version:1,title:String(d.title||'Pose manual').slice(0,80),character:clone(defaults),frames:[]};o.character=characterFromMaker(d.character,defaults,schema);o.frames=d.frames.map(f=>{if(!finite(f.duration,20,5000))throw Error('Durasi pose harus 20–5000 ms.');const o2={name:String(f.name||'Pose').slice(0,60),duration:f.duration,approved:f.approved===true,pose:normalizedPose(f.pose||{})};if(f.tween===true)o2.tween=true;const sg=validSeg(f.seg);if(sg)o2.seg=sg;return o2;});if(d.tweenLoop===true)o.tweenLoop=true;if([12,15,20,24,30].includes(d.tweenFps))o.tweenFps=d.tweenFps;if(finite(d.tweenSec,.1,6))o.tweenSec=d.tweenSec;if(Number.isInteger(d.tweenTotal)&&d.tweenTotal>=2&&d.tweenTotal<=120)o.tweenTotal=d.tweenTotal;if(d.applied!==undefined&&d.applied!==null)o.applied=normalizedApplied(d.applied);/* pose awal frame baru (1 Des 2026) */if(d.startPose&&typeof d.startPose==='object'){try{o.startPose=normalizedPose(d.startPose);}catch(e){}}if(['mine','approved','factory'].includes(d.startSrc))o.startSrc=d.startSrc;if(['approved','factory'].includes(d.seedSrc))o.seedSrc=d.seedSrc;return o;}
/* Pose yang di-approve untuk Chibi Maker: {target:{at,frames,prev}}; prev = versi sebelumnya (hingga 5 tingkat) untuk tombol Kembalikan. */
const APPLIED_KEEP=5;
function appliedEntry(e,depth){if(!e||typeof e!=='object'||!Array.isArray(e.frames)||!e.frames.length||e.frames.length>120)throw Error('Data pose terapan tidak valid.');return {at:String(e.at||'').slice(0,40),frames:e.frames.map(f=>{if(!finite(f.duration,20,5000))throw Error('Durasi pose terapan harus 20–5000 ms.');return {name:String(f.name||'Pose').slice(0,60),duration:f.duration,pose:normalizedPose(f.pose||{})};}),prev:depth<APPLIED_KEEP&&e.prev?appliedEntry(e.prev,depth+1):null};}
function normalizedApplied(a){if(typeof a!=='object'||Array.isArray(a))throw Error('Data pose terapan tidak valid.');const o={};for(const k of Object.keys(a).slice(0,40)){if(!TARGET_RE.test(k))throw Error('Nama gerakan terapan tidak valid.');if(a[k])o[k]=appliedEntry(a[k],0);}return o;}
function moveJoint(p,key,x,y,lock){if(!finite(x,-400,700)||!finite(y,-400,900))return;let [chain,idx]=key.split(':');idx=Number(idx);if(!JOINTS[chain]||![0,1,2].includes(idx))return;const a=p[chain],j=idx*2;
 /* Lutut/siku: hanya titik itu yang bergeser; pinggul/bahu dan sepatu/tangan TETAP di tempatnya
    (seperti kaki menapak tanah). Panjang paha & betis menyesuaikan, dibatasi 60–150% panjang awal bila kunci aktif. */
 if(idx===1){let nx=x,ny=y;if(lock){const L1=Math.hypot(a[2]-a[0],a[3]-a[1]),L2=Math.hypot(a[4]-a[2],a[5]-a[3]);for(let it=0;it<6;it++){let d=Math.hypot(nx-a[0],ny-a[1])||1,c=Math.max(.6*L1,Math.min(1.5*L1,d));nx=a[0]+(nx-a[0])*c/d;ny=a[1]+(ny-a[1])*c/d;d=Math.hypot(nx-a[4],ny-a[5])||1;c=Math.max(.6*L2,Math.min(1.5*L2,d));nx=a[4]+(nx-a[4])*c/d;ny=a[5]+(ny-a[5])*c/d;}}a[2]=nx;a[3]=ny;return;}
 if(!lock){a[j]=x;a[j+1]=y;return;}
 if(idx===0){const dx=x-a[0],dy=y-a[1];for(let k=0;k<6;k+=2){a[k]+=dx;a[k+1]+=dy;}return;}
 const L1=Math.hypot(a[2]-a[0],a[3]-a[1]),L2=Math.hypot(a[4]-a[2],a[5]-a[3]);if(L1<.01||L2<.01)return;
 if(idx===1){const ang=Math.atan2(y-a[1],x-a[0]),ex=a[0]+Math.cos(ang)*L1,ey=a[1]+Math.sin(ang)*L1;a[4]+=ex-a[2];a[5]+=ey-a[3];a[2]=ex;a[3]=ey;return;}
 let dx=x-a[0],dy=y-a[1],dist=Math.hypot(dx,dy);if(dist<.001){dx=a[4]-a[0];dy=a[5]-a[1];dist=Math.hypot(dx,dy)||1;}
 const reach=Math.max(Math.abs(L1-L2)+.001,Math.min(dist,L1+L2-.001));const theta=Math.atan2(dy,dx),c=Math.max(-1,Math.min(1,(L1*L1+reach*reach-L2*L2)/(2*L1*reach)));let cross=(a[4]-a[0])*(a[3]-a[1])-(a[5]-a[1])*(a[2]-a[0]);const bend=cross>=0?1:-1;const phi=theta+bend*Math.acos(c);a[2]=a[0]+L1*Math.cos(phi);a[3]=a[1]+L1*Math.sin(phi);a[4]=a[0]+reach*Math.cos(theta);a[5]=a[1]+reach*Math.sin(theta);
}
function rotateChain(p,chain,upper,lower){const a=p[chain];if(!a)return;const l1=Math.hypot(a[2]-a[0],a[3]-a[1]),l2=Math.hypot(a[4]-a[2],a[5]-a[3]);a[2]=a[0]+Math.cos(upper)*l1;a[3]=a[1]+Math.sin(upper)*l1;a[4]=a[2]+Math.cos(lower)*l2;a[5]=a[3]+Math.sin(lower)*l2;}
/* Ubah pose animasi Chibi Maker (dengan geser/miring badan) menjadi koordinat editor absolut. */
function fromAnimation(P){if(P.nl){/* pose referensi menghadap kiri -> cerminkan agar data editor selalu menghadap kanan */const m={};for(const k in P)m[k]=P[k];for(const k of ['aL','aR','lL','lR'])m[k]=P[k].map((v,i)=>i%2?v:240-v);for(const k of ['dx','tx','tl','hrot'])m[k]=-(P[k]||0);m.nl=0;P=m;}const q={},e=editor(),dx=P.dx||0,dy=P.dy||0,tx=P.tx||0,tl=(P.tl||0)*Math.PI/180,cs=Math.cos(tl),sn=Math.sin(tl);
 const up=(x,y)=>{const rx=120+(x-120)*cs-(y-238)*sn,ry=238+(x-120)*sn+(y-238)*cs;return [rx+tx+dx,ry+dy];};
 for(const k of ['aL','aR']){const a=P[k],o=[];for(let i=0;i<6;i+=2)o.push(...up(a[i],a[i+1]));q[k]=o;}
 const lock=P.lk!==0&&dy;for(const k of ['lL','lR']){const a=P[k].slice();if(lock){a[5]-=dy;a[3]-=dy/2;}q[k]=a.map((v,i)=>v+(i%2?dy:dx));}
 e.profile=!!P.profile;e.bodyX=Math.round((dx+tx)*10)/10;e.bodyY=Math.round(dy*10)/10;e.headX=e.bodyX;e.headY=e.bodyY;e.headAngle=Math.max(-60,Math.min(60,Math.round((P.hrot||0)+(P.tl||0))));e.bodyWidth=Math.max(.3,Math.min(1.3,Math.round((1-.3*(P.turn||0))*100)/100));
 q.editor=e;return q;}
/* ---------- Tweening otomatis: frame antara dua pose kunci ----------
   Pose kunci = frame tanpa `tween`. Kunci yang punya seg {n, ease} menghasilkan n frame tween menuju kunci berikutnya.
   Sendi diinterpolasi per ruas: pangkal (bahu/pinggul) linear, sudut ruas lewat jalur terpendek, panjang ruas linear
   (panjang tetap bila kedua kunci sama panjang). */
const EASES={linear:t=>t,in:t=>t*t,out:t=>1-(1-t)*(1-t),inout:t=>t<.5?2*t*t:1-2*(1-t)*(1-t)};
const r2=v=>Math.round(v*100)/100;
function angLerp(a,b,t){const d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*t;}
function chainLerp(A,B,t){const L=(a,i)=>Math.hypot(a[i+2]-a[i],a[i+3]-a[i+1]),an=(a,i)=>Math.atan2(a[i+3]-a[i+1],a[i+2]-a[i]);
 const x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t,l1=L(A,0)+(L(B,0)-L(A,0))*t,l2=L(A,2)+(L(B,2)-L(A,2))*t,u=angLerp(an(A,0),an(B,0),t),w=angLerp(an(A,2),an(B,2),t);
 const ex=x+Math.cos(u)*l1,ey=y+Math.sin(u)*l1;return [x,y,ex,ey,ex+Math.cos(w)*l2,ey+Math.sin(w)*l2].map(r2);}
function tweenPose(a,b,t){const o={};for(const k in JOINTS)o[k]=chainLerp(a[k],b[k],t);const e=clone(a.editor),ea=a.editor,eb=b.editor;
 for(const f of SHAPES)e[f[0]]=r2(ea[f[0]]+(eb[f[0]]-ea[f[0]])*t);for(const k of ['headX','headY','bodyX','bodyY'])e[k]=r2(ea[k]+(eb[k]-ea[k])*t);
 if(t>=.5){e.profile=eb.profile;e.layers=eb.layers.slice();}o.editor=e;return o;}
function validSeg(s){return s&&Number.isInteger(s.n)&&s.n>=1&&s.n<=118&&EASES[s.ease]?{n:s.n,ease:s.ease}:null;}
/* Sebar total frame merata ke semua segmen antar pose kunci (loop: segmen terakhir kembali ke kunci pertama). */
function distribute(frames,total,ease,loop){const keys=frames.filter(f=>!f.tween),K=keys.length,S=loop?K:K-1;if(K<2)return keys;
 const T=Math.max(0,Math.min(120,total)-K),base=Math.floor(T/S),rest=T%S;
 keys.forEach((k,i)=>{const n=i<S?Math.min(118,base+(i<rest?1:0)):0;if(n>0)k.seg={n,ease};else delete k.seg;});return rebuildTweens(keys,loop);}
function rebuildTweens(frames,loop){const keys=frames.filter(f=>!f.tween),out=[];
 keys.forEach((k,i)=>{out.push(k);const nx=keys[i+1]||(loop&&keys.length>1?keys[0]:null),seg=validSeg(k.seg);if(!nx||!seg)return;const ez=EASES[seg.ease];
  for(let j=1;j<=seg.n;j++)out.push({name:'Tween '+j+'/'+seg.n,duration:k.duration,approved:!!(k.approved&&nx.approved),tween:true,pose:tweenPose(k.pose,nx.pose,ez(j/(seg.n+1)))});});
 return out;}
root.PoseEditorCore={PARTS,JOINTS,SHAPES,EASES,clone,editor,normalizedPose,characterFromMaker,validateProject,normalizedApplied,fromAnimation,moveJoint,rotateChain,tweenPose,rebuildTweens,validSeg,distribute};
})(typeof window!=='undefined'?window:globalThis);
