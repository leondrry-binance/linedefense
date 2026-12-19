# patch_skor.py - skor rekaman bersih + Arga takut merekam saat mental rendah. Idempoten.
import sys,shutil,os
p=sys.argv[1] if len(sys.argv)>1 else 'index.html'
s=open(p,encoding='utf-8').read()
if 'function recLog(' in s: print('sudah terpasang'); sys.exit(0)
R=[]
def rep(old,new):
    n=s.count(old)
    if n!=1: print('GAGAL: cocok',n,'kali:',old[:70]); sys.exit(1)
    R.append((old,new))
rep("function hurt(who,a){","function hurt(who,a){if(a>=2&&S.ev&&S.ev.name!=='amb'&&S.ev.name!=='syok')S.evHit=true;")
rep("function win(b,v,t){if(b){S.bukti+=b;",
"""function recLog(b){const L={jendela:'Anak di jendela',panggil:'Suara memanggil',ayunan:'Anak di ayunan',bambu:'Pemburu cahaya',jembatan:'Kuntilanak jembatan',beringin:b===2?'Cerita Ratih':'Kuntilanak beringin',balai:'Buku Pak Lurah'};const n=S.ev?S.ev.name:'';const clean=!S.evHit;(S.recs=S.recs||[]).push({l:L[n]||'Rekaman',clean,b});S.score=(S.score||0)+(clean?200:80)*b;toast(clean?'📷 REKAMAN BERSIH! +'+200*b:'📷 Terekam, tapi kena luka +'+80*b,clean?'good':'')}
function win(b,v,t){if(b){recLog(b);S.bukti+=b;""")
rep("S.evDone[e.name]=true;S.ev=e;S.scare=0;","S.evDone[e.name]=true;S.ev=e;S.evHit=false;S.scare=0;")
rep("const sm=G.sumur,ra=ghostGet('anak');","S.evHit=false;const sm=G.sumur,ra=ghostGet('anak');")
rep(" opts.forEach((o,i)=>{const b=document.createElement('button');b.className='opt'+(o.cls?' '+o.cls:'');b.innerHTML=`<span class=\"n\">${i+1}</span><span class=\"l\">${o.label}</span><span class=\"chips\">${chipHtml(o)}</span>`;b.onclick=()=>pickOpt(i);box.appendChild(b)});",
""" let afraid=false;opts.forEach((o,i)=>{const b=document.createElement('button');b.className='opt'+(o.cls?' '+o.cls:'');if(o.reward&&S.mental.arga<38){afraid=true;o.dis=true;o.ok=false;b.className+=' dis';b.innerHTML=`<span class="n">${i+1}</span><span class="l">😨 TIDAK BERANI MEREKAM</span><span class="chips"></span>`;b.onclick=()=>toast('😨 Arga terlalu takut untuk merekam','')}else{b.innerHTML=`<span class="n">${i+1}</span><span class="l">${o.label}</span><span class="chips">${chipHtml(o)}</span>`;b.onclick=()=>pickOpt(i)}box.appendChild(b)});if(afraid)toast('😨 Arga terlalu takut merekam. Tenangkan diri dulu!','');""")
rep("setTxt('bk','📷 '+S.bukti);","setTxt('bk','📷 '+(S.recs?S.recs.filter(r=>r.clean).length:0)+'/'+(S.recs?S.recs.length:0));")
rep(" setTimeout(()=>$('end').classList.add('on'),1200)}",
""" const rc=S.recs||[];const tot=Math.round((S.score||0)+(S.viewMax||S.viewers)*2+(S.shocks===0?150:0)+(good?300:0));const rank=tot>=1500?'S':tot>=1000?'A':tot>=600?'B':'C';
 $('eL').innerHTML=(rc.length?rc.map(r=>`<div>${r.clean?'✓':'⚠'} ${r.l} <i>${r.clean?'bersih':'kena luka'}</i></div>`).join(''):'<div>Tidak ada rekaman</div>')+`<div class="tot">SKOR <b>${tot}</b> &nbsp; PERINGKAT <b>${rank}</b></div>`;
 setTimeout(()=>$('end').classList.add('on'),1200)}""")
rep('<div id="eS"></div>','<div id="eL"></div><div id="eS"></div>')
rep(".opt{pointer-events:auto;",".opt.dis{opacity:.5;border-color:#555!important;box-shadow:none!important;animation:none!important}#eL{font-size:14px;line-height:1.7;margin:6px 0;text-align:left;display:inline-block}#eL i{color:#9a9;font-style:normal;font-size:12px}#eL .tot{margin-top:6px;font-size:16px;color:#ffd36a}.opt{pointer-events:auto;")
for o,n in R: s=s.replace(o,n)
shutil.copy(p,p+'.bak_skor')
open(p,'w',encoding='utf-8').write(s)
print('OK',len(R),'penggantian')
