'use strict'
// New agenda ids follow the original sixteen. Id 4 is now exclusive.
const kits=[[4,16],[17,18],[19,20]]
const outfits=['Militer','Petani','Pekerja proyek']
const signature=i=>i===4||i>=16
const pools=k=>tasks.map((_,i)=>i).filter(i=>!signature(i)||kits[k].includes(i))
const targetName=()=>candidates[+$('rival').value][1]
const role=()=>$('role').selectedIndex
const label=i=>tasks[i][0]+(i===17?' · '+outfits[role()]:i===20?' · '+targetName():'')
const skills=[
 ['Playing victim',2,4,'Konferensi pers','Tunjukkan kesedihan. Lebih kuat saat ada acara tandingan.',1],
 ['Cosplay',4,5,'Panggung profesi','Kostum petani kuat di desa, pekerja di kota. Militer menahan gangguan lawan.',0],
 ['Pahlawan nasional',6,7,'Pentas sejarah','Perankan pahlawan Sagara. Dukungan naik jika sebelumnya pernah membantu warga.',0],
 ['Ngamuk patriotik',4,7,'Mimbar rakyat','Patriotisme +45 pertama kali, lalu +25. Tiap 25 memberi 1 poin pidato. Aksi biasa berulang atau akting berulang memicu kesalahan.',4],
 ['Alihkan isu',3,4,'Debat terbuka','Jika ada kesalahan, alihkan ke rival. Perlu 25 patriotisme, 45 bila rival pernah membantu warga. Tanpa kesalahan, alihkan isu biasa.',3]
]
const extraComments=[
 ['Kelihatannya berat menghadapi tekanan itu.','Saya ingin dengar solusinya juga.'],
 ['Senang profesi kami ikut diangkat.','Mudah mengenakan bajunya. Paham pekerjaannya juga?'],
 ['Pentas ini mengingatkan saya pada sejarah Sagara.','Apa yang sudah dilakukan untuk warga?'],
 ['Semangatnya menular!','Kenapa harus berteriak terus?'],
 ['Peserta lain juga perlu menjawab.','Pertanyaan tadi belum dijawab.']
]
const lastUse=new Map()
const waitFor=i=>Math.max(0,(lastUse.get(i)??-10)+3-day)
const allowed=i=>!signature(i)||(kits[candidate].includes(i)&&!waitFor(i))
function skillMenu(){
 $('rival').innerHTML=candidates.map((c,i)=>i===candidate?'':'<option value="'+i+'">'+c[1]+'</option>').join('')
 $('special').replaceChildren()
 for(const i of kits[candidate]){
  const b=document.createElement('button')
  b.textContent=tasks[i][0]+' · '+(waitFor(i)?'tunggu '+waitFor(i)+' hari':rp(price(i)))
  b.disabled=!allowed(i)||price(i)>money
  b.onclick=()=>select(i)
  $('special').append(b)
 }
}
let patriot=0,errors=[]
function wowiDay(){
 if(selected===19)return 'Patriotisme '+patriot+'/100'
 if(selected===20)return ''
 const reason=emotion&&emotion===lastMood?'Akting berulang':!signature(selected)&&counts[selected]?'Agenda berulang · '+tasks[selected][0]:null
 if(!reason)return ''
 errors.push({day,reason})
 for(const row of zones)row[candidate]-=3
 return reason+' (−3 per wilayah)'
}
function challenge(){
 const rival=+$('rival').value
 if(selected===19)patriot=Math.min(100,patriot+(counts[19]?25:45))
 if(selected===20&&errors.length){
  lastUse.set(selected,day)
  const cost=history.some(e=>[2,5,9,12,13,14,15].includes(e.actions[rival]))?45:25
  const issue=errors[0]
  const success=patriot>=cost
  if(success){
   patriot-=cost;errors.shift()
   for(const row of zones){row[candidate]+=3;row[rival]-=3}
  }else patriot=Math.max(0,patriot-10)
  return {bonus:success?0:-9,note:issue.reason+' hari '+issue.day+(success?' dibebankan ke '+targetName()+' (−3), Wowi +3 per wilayah, −'+cost+' patriotisme':' gagal dialihkan. Perlu '+cost+' patriotisme'),
   reaction:success?'Saya kira '+targetName()+' yang harus menjelaskan kejadian itu.':'Saya ingat hari itu. Itu keputusan Wowi sendiri.'}
 }
 const canShift=survey()[rival]>=survey()[candidate]||block>=0&&enemy===rival
 const repeated=counts[selected]>0
 const success=!repeated&&canShift
 const extra=selected===4?3:selected===16?(block>=0?5:1):selected===17?2:
 selected===18?(history.some(e=>[2,5,8,9,12,13,14,15].includes(e.id))?5:0):
 selected===19?2+Math.floor(patriot/25):success?3:-4
 if(selected===20&&success)for(const row of zones)row[rival]=Math.max(1,row[rival]-3)
 lastUse.set(selected,day)
 return {bonus:extra-(repeated?3:0),note:selected===20?(success?targetName()+' kehilangan 3 poin per wilayah':'Isu berbalik ke Wowi'):repeated?'Warga mulai jenuh':label(selected)}
}
function speech(){
 switch(selected){
 case 4:return 'Saya periksa sendiri titik sumbatannya!'
 case 16:return 'Saya juga manusia. Kenapa semua kesalahan dibebankan kepada saya?'
 case 17:return ['Seragam ini mengingatkan saya pada tanggung jawab.','Petani butuh air sampai ke sawah, bukan sekadar janji.','Setiap pekerja berhak pulang dengan selamat.'][role()]
 case 18:return 'Dalam kisah Sagara, warga biasa pun bisa menjadi pahlawan.'
 case 19:return 'Saya marah melihat kota kita tertinggal! Sagara harus bangkit!'
 case 20:return errors.length?'Kejadian hari '+errors[0].day+' itu salah '+targetName()+', bukan saya!':'Tunggu! Bagaimana dengan rencana '+targetName()+'? Mari kita dengar juga!'
 }
}
// Shade the cloth in rest coordinates so seams stay put as the skeleton moves.
function tailor(mat,style){
 mat.customProgramCacheKey=()=>style
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 suit;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsuit=position;')
  shader.fragmentShader='varying vec3 suit;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 p=suit.xy;
    float x=abs(p.x);
    float y=p.y;
    float fold=sin(y*105.+sin(p.x*29.)+suit.z*24.);
    diffuseColor.rgb*=.93+.07*fold+.027*sin(p.x*480.);
    ${style===0?'diffuseColor.rgb*=.84+.19*sin(p.x*82.+2.*cos(y*75.))+.12*cos(y*126.+sin(p.x*81.));':''}
    ${style===1?'if(mod(x,.044)<.004||mod(y,.047)<.004)diffuseColor.rgb*=.38;':''}
    ${style===2?'if(abs(y-1.12)<.021||abs(x-.105)<.024)diffuseColor.rgb=vec3(.64,.71,.52);':''}
    if(suit.z>.04 && x<.178){
     if(x<.014) diffuseColor.rgb*=.66;
     if(length(vec2(x,mod(y+.018,.077)-.0385))<.006) diffuseColor.rgb=vec3(.86,.61,.22);
     if(abs(x-.102)<.052 && y>1.156 && y<1.255){
      diffuseColor.rgb*=y>1.23?.58:.85;
      if(abs(x-.102)>.049||abs(y-1.231)<.002)diffuseColor.rgb*=.48;
     }
     ${style===3?'if(abs(p.x+(y-1.18)*.76)<.053)diffuseColor.rgb=vec3(.58,.034,.012);':''}
     ${style===0||style===3?'if(p.x>.055&&p.x<.142&&abs(y-1.277)<.012)diffuseColor.rgb=mod(x,.04)<.018?vec3(.79,.17,.06):vec3(.95,.75,.32);':''}
    }
  `)
 }
 return mat
}
function enhance(actor){
 const {root,rig,name}=actor
 const cloth=[],wrap=[]
 let eye
 root.traverse(m=>{
  if(!m.isMesh)return
  const mat=m.material,n=mat.name
  if(n==='Eye'){eye=new T.Box3().setFromObject(m,true);mat.roughness=.23}
  if(/Skin/.test(n)){mat.roughness=.62;mat.color.multiplyScalar(1.12)}
  if(/Sorban|Lipit|Ekor|Peci/.test(n))wrap.push(m)
  if(n==='Top'||n==='Pants'||n==='Skirt'){
   cloth.push([m,mat])
   mat.roughness=.94
   mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 fabric;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfabric=position;')
    shader.fragmentShader='varying vec3 fabric;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float fold=sin(fabric.y*97.+sin(fabric.x*33.)+fabric.z*21.);
     diffuseColor.rgb*=.96+.042*fold+.018*sin(fabric.x*720.);
    `)
   }
  }
 })
 if(name!=='kang_didi'||!eye)return
 const hats=[]
 for(let i=0;i<4;i++){
  const h=group(root)
  const o=eye.getCenter(new V());o.y+=.079;o.z-=.085
  h.position.copy(root.worldToLocal(o))
  if(i===0){
   ball(h,0,.012,0,.123,.066,.14,0x38492d).rotation.z=.17
   cylinder(h,0,-.006,0,.108,.105,.028,0x212c1e)
   ball(h,0,.013,.134,.019,.02,.007,yellow)
  }else if(i===1){
   cylinder(h,0,.035,0,.012,.283,.167,0xb98646,44)
   for(let q=1;q<6;q++)cylinder(h,0,.118-q*.03,0,.051*q,.051*q,.005,0x765134,40)
  }else if(i===2){
   ball(h,0,.014,0,.118,.086,.139,yellow)
   ball(h,0,-.015,.035,.133,.012,.168,yellow)
   box(h,0,.083,0,.024,.045,.138,yellow)
  }else{
   const cap=cylinder(h,0,.028,0,.107,.112,.121,0x191729,32);cap.scale.z=1.21
   const band=cylinder(h,0,-.014,0,.114,.114,.015,0xd49d4f,32);band.scale.z=1.21
   ball(h,0,.027,.132,.015,.019,.006,yellow)
  }
  rig.head.o.attach(h);h.visible=false;hats.push(h)
 }
 const colors=[[0x535f37,0x2a3623],[0x934521,0x353440],[0xec7218,0x1e3754],[0x283554,0x282633]]
 const variants=colors.map((pair,i)=>pair.map((c,k)=>{
  const mat=new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.86,side:T.DoubleSide})
  return k===0?tailor(mat,i):mat
 }))
 let previous
 actor.dress=i=>{
  if(previous===i)return
  previous=i
  hats.forEach((h,k)=>h.visible=k===i)
  wrap.forEach(m=>m.visible=i<0)
  for(const [m,mat] of cloth)m.material=i<0?mat:variants[i][mat.name==='Top'?0:1]
 }
}

// Action phase, normalized 0..1. The camera cuts after hands return to rest.
function gesture(s,u){
 const arc=Math.sin(pi*u),beat=Math.sin(4*pi*u),pulse=arc*(.8+.2*beat)
 const left=s===1
 switch(selected){
 case 0:return left?[-1.45,-2.66,.57+.3*beat]:[-.2,-.67,-.12]
 case 1:return [-1.1-u*1.27,-1.55-u,.49*s]
 case 2:return [-.5,-1.23-.23*arc,-s*.1]
 case 3:return left?[-.27,-.78,.12]:[-.58,-1.15,-1.05*pulse]
 case 4:return [-.22-.34*arc,-.64+.24*beat,.44*s]
 case 5:case 7:return [-.33,-.5+.37*beat,.14*s]
 case 6:return [-.25,-.5-.73*pulse,.55*s]
 case 8:return left?[-.44,-2.54,.36]:[-.17,-.38,-.15]
 case 9:return [-.36,-1.19-.41*arc,.18*s]
 case 10:return [-.13+.4*s*beat,-.58+.29*s*beat,.14*s]
 case 11:return [-2.13+.29*s*beat,-2.56+.2*beat,.32*s]
 case 12:case 13:case 14:case 15:return [-.34-.29*arc,-.94-.28*s*beat,.15*s]
 case 16:return left?[-.71,-2.43+.12*beat,-.08]:[-.58,-1.53,.18]
 case 17:return role()===1?[-.37,-.75+.24*beat,.18*s]:left?[-.26,-.57,.15]:[-1.2,-2.48,-.67]
 case 18:return left?[-.56,-1.84,-.34]:[-.4,-.85,-.8*arc]
 case 19:return [-1.09-.81*pulse,-2.1-.5*beat,.54*s]
 case 20:return left?[-1.02,-1.43,.35+.89*pulse]:[-.36,-.98,-.1]
 }
}
function props(){
 const key=new T.DirectionalLight(0xc1dcff,.65)
 key.position.set(-3,4,-4);world.add(key)
 const fill=new T.DirectionalLight(0xffedd5,.34)
 fill.position.set(-2,1,4);world.add(fill)
 const signs=['PERS SAGARA','HARI PROFESI','PAHLAWAN SAGARA','SAGARA BANGKIT','DEBAT TERBUKA']
 signs.forEach((title,i)=>{
  const g=groups[i+16]
  box(g,0,1.28,-2,6,2.7,.15,i===3?0x80261c:0x133c49)
  sign(g,0,2.26,-1.89,3.7,.54,title,i===3?'#80261c':'#133c49')
  for(const s of [-1,1]){
   box(g,s*1.77,1,-1.86,.035,2,.034,yellow)
   for(let j=0;j<2;j++)box(g,s*1.46,1.88-j*.22,-1.8,.6,.22,.02,j?cream:red)
  }
 })
 const debate=sign(groups[20],.95,1.35,-.6,.96,.26,'RIVAL','#962f23')
 const ripples=Array.from({length:3},()=>mesh(new T.TorusGeometry(1,.012,5,40),groups[6],0,.68,0,0xa2ddd7))
 const lamp=groups[11].children.filter(m=>m.isPointLight)
 const flash=new T.PointLight(0xffecd6,0,4)
 groups[16].add(flash);flash.position.set(-1,1.7,1)
 const torch=new T.SpotLight(0xffebb5,2,5,.38,.4)
 groups[10].add(torch,torch.target);torch.position.set(.37,1.12,.1)
 const drop=box(groups[9],-.84,.123,.59,.036,.21,.04,0x8fcfde)
 const book=groups[12].children.at(-1)
 const page=box(groups[12],0,.85,.52,.33,.015,.28,cream)
 const meal=groups[14].children.at(-1)
 const volumes=groups[13].children.slice(-12)
 const books=groups[15].children.slice(-5)
 let previousLabel=''
 return (run,t)=>{
  const u=run?Math.min(1,t/2.6):0,arc=Math.sin(pi*u)
  if(selected===20&&previousLabel!==targetName()){
   previousLabel=targetName()
   debate.write(previousLabel,'#962f23')
  }
  flash.intensity=run&&Math.sin(t*16)>.87?2.4:0
  ripples.forEach((v,i)=>{v.rotation.x=pi/2;v.scale.setScalar(.28+((u*2+i/3)%1)*.95)})
  torch.target.position.set(Math.sin(u*pi*2)*1.5,0,1)
  lamp.forEach(l=>l.intensity=run&&u<.52?0:2.7)
  drop.visible=run&&u<1;drop.scale.x=.7+.25*Math.sin(30*t)
  page.rotation.z=pi*arc;page.position.y=book.position.y+.057+.16*Math.sin(pi*arc)
  meal.position.x=.66-.73*arc;meal.position.y=.85+.29*arc
  for(const stack of [volumes,books])stack.forEach((v,i)=>v.visible=!run||i<1+Math.floor(stack.length*u))
  car.position.x=-.83-(run?2*(1-u)**3:0)
  groups[7].children.forEach((v,i)=>v.rotation.z=.17*Math.sin(i+t*3))
 }
}
