// SOP Human Gait v1.0 — Three.js rig, normalized +Z forward, Y up.
// Capture normalized rest geometry once; solve limbs in actor space rather than guessed local Euler axes.
function bindHumanGait(T,model,actor){
  const Q=T.Quaternion,V=T.Vector3;actor.updateWorldMatrix(true,true);
  const inverse=actor.getWorldQuaternion(new Q()).invert(), rig=model.bones;
  for(const b of Object.values(rig)){b.p=actor.worldToLocal(b.o.getWorldPosition(new V()));b.q=inverse.clone().multiply(b.o.getWorldQuaternion(new Q()))}
  model.gait={actor,blend:0,sprint:0};return model.gait;
}
function applyHumanGait(T,m,phase,moving,running,dt=1/60){
  if(!m||!m.gait)return;const Q=T.Quaternion,V=T.Vector3,rig=m.bones,gait=m.gait,actor=gait.actor;
  const k=1-Math.exp(-Math.max(.001,dt)*13);gait.blend+=(Number(!!moving)-gait.blend)*k;gait.sprint+=(Number(!!running&&!!moving)-gait.sprint)*k;
  const w=gait.blend<.002?0:gait.blend,run=gait.sprint,sw=Math.sin(phase),tw=Math.cos(phase),bob=.025*sw*sw*w;
  for(const b of Object.values(rig))b.o.quaternion.copy(b.rest);
  m.g.position.y=-.055*w+bob-.012*run;m.inner.position.y=m.baseY;actor.updateWorldMatrix(true,true);
  const aq=actor.getWorldQuaternion(new Q());
  function orient(n,rot){const b=rig[n];if(!b)return;b.o.quaternion.copy(b.o.parent.getWorldQuaternion(new Q()).invert().multiply(aq).multiply(rot).multiply(b.q));b.o.updateWorldMatrix(true,true)}
  function rotate(n,x,y=0,z=0){orient(n,new Q().setFromEuler(new T.Euler(x,y,z)))}
  function aim(n,child,dir){const a=rig[n],b=rig[child];if(!a||!b||dir.lengthSq()<1e-8)return;const rest=b.p.clone().sub(a.p).normalize();orient(n,new Q().setFromUnitVectors(rest,dir.clone().normalize()))}
  function at(n){return actor.worldToLocal(rig[n].o.getWorldPosition(new V()))}
  function solve(a,b,c,goal,pole){if(!rig[a]||!rig[b]||!rig[c])return;let hip=at(a),L=rig[a].p.distanceTo(rig[b].p),M=rig[b].p.distanceTo(rig[c].p),axis=goal.clone().sub(hip),len=axis.length();if(L<.01||M<.01||len<.001)return;axis.normalize();let d=T.MathUtils.clamp(len,Math.abs(L-M)+.004,L+M-.002);pole.addScaledVector(axis,-pole.dot(axis));if(pole.lengthSq()<1e-6)pole.set(0,0,1).addScaledVector(axis,-axis.z);pole.normalize();let along=(L*L-M*M+d*d)/(2*d),bend=Math.sqrt(Math.max(0,L*L-along*along));let upper=axis.clone().multiplyScalar(along).addScaledVector(pole,bend);aim(a,b,upper);aim(b,c,axis.multiplyScalar(d).sub(upper))}
  rotate('pelvis',0,.075*tw*w,.035*sw*w);rotate('spine_03',.04+.17*run,-.08*tw*w,-.025*sw*w);rotate('head',-.02+.018*Math.sin(phase*2),.035*tw*w,0);
  for(const suffix of ['_l','_r']){
    let a='thigh'+suffix,b='calf'+suffix,c='foot'+suffix;if(!rig[a]||!rig[b]||!rig[c])continue;
    let p=((phase/(2*Math.PI)+(suffix==='_r'?.5:0))%1+1)%1,support=.58-.10*run,u=T.MathUtils.clamp((p-support)/(1-support),0,1);
    const reach=(.31+.18*run)*w,forward=p<support?reach*(1-2*p/support):-reach*Math.cos(Math.PI*u),lift=(.12+.13*run)*w*Math.sin(Math.PI*u)**2;
    const foot=rig[c].p.clone().add(new V(0,lift,forward));const side=Math.sign(rig[c].p.x)||1;
    solve(a,b,c,foot,new V(side*.06,0,1));rotate(c,p>support?-.15*Math.sin(2*Math.PI*u)*w:0);
    const uarm='upperarm'+suffix,larm='lowerarm'+suffix,hand='hand'+suffix;
    if(rig[uarm]&&rig[larm]&&rig[hand]){
       const sx=Math.sign(rig[larm].p.x-rig[uarm].p.x)||side;
       const opposing=-Math.cos(2*Math.PI*p),foreSwing=opposing*(.26+.24*run)*w;
       aim(uarm,larm,new V(sx*.16,-1,foreSwing));
       aim(larm,hand,new V(sx*.10,-1,.12+foreSwing+.38*run));
    }
  }
}
