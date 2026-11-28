exec(open('/tmp/swfsrc/sr.py').read())
import math,json
SPR={}
for t,b in tags:
    if t==39: SPR[struct.unpack('<H',b[:2])[0]]=b
def mstr(M): return 'matrix(%.5f %.5f %.5f %.5f %.3f %.3f)'%tuple(M)
def draw(cid):
    if cid in SH: return SH[cid][0]
    if cid in SPR:
        o=''
        for f in frames(SPR[cid])[:1]:
            for dep,(ch,M,mv) in sorted(f.items()):
                if ch is not None: o+='<g transform="%s">%s</g>'%(mstr(M or [1,0,0,1,0,0]),draw(ch))
        return o
    return ''
def mm(A,B): return [A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]]
def W(M,p): return (M[0]*p[0]+M[2]*p[1]+M[4],M[1]*p[0]+M[3]*p[1]+M[5])
def bbox_of(cid,M=None):
    M=M or [1,0,0,1,0,0]
    if cid in SH:
        bb=SH[cid][1]
        if not bb: return None
        pts=[W(M,(bb[0],bb[1])),W(M,(bb[2],bb[1])),W(M,(bb[0],bb[3])),W(M,(bb[2],bb[3]))]
        return [min(p[0] for p in pts),min(p[1] for p in pts),max(p[0] for p in pts),max(p[1] for p in pts)]
    if cid in SPR:
        bbs=[]
        for dep,(ch,M2,mv) in frames(SPR[cid])[0].items():
            if ch is not None:
                b=bbox_of(ch,mm(M,M2 or [1,0,0,1,0,0]))
                if b: bbs.append(b)
        if bbs: return [min(b[0] for b in bbs),min(b[1] for b in bbs),max(b[2] for b in bbs),max(b[3] for b in bbs)]
    return None
REF={'HL upp leg':(1,0,56,74),'HL.Feet':(0,1,66,36),'HL leg':(0,-2,54,48),'HR upp leg':(0,1,46,77),'HR feet':(0,0,64,40),'HR leg':(2,2,61,47),'HL Upp Hand':(-4,1,45,48),'HL.Arm':(1,1,54,43),'HL.Arm PUNCH':(1,4,56,45),'H Body':(1,0,73,83),'head':(-1,3,135,132),'HR Upp hand':(0,0,47,51),'HR.Arm':(0,0,56,46)}
def name_of(cid):
    b=bbox_of(cid)
    if not b: return None
    best=None
    for n,r in REF.items():
        e=sum(abs(x-y) for x,y in zip(b,r))
        if best is None or e<best[0]: best=(e,n)
    return best[1] if best[0]<10 else None
NM={}
def nm(c):
    if c not in NM: NM[c]=name_of(c)
    return NM[c]
def poses_of(sid):
    state={}; out=[]
    for f in frames(SPR[sid]):
        for dep,(ch,M,mv) in f.items():
            if ch is not None: state[dep]=[ch,M or [1,0,0,1,0,0]]
            elif dep in state and M: state[dep][1]=M
        out.append({k:(v[0],list(v[1])) for k,v in state.items()})
    return out
def joints(P):
    g={}
    for c,M in P.values():
        n=nm(c)
        if n: g['HL.Arm' if n=='HL.Arm PUNCH' else n]=M
    need=['head','H Body','HR Upp hand','HR.Arm','HL Upp Hand','HL.Arm','HR upp leg','HR leg','HR feet','HL upp leg','HL leg','HL.Feet']
    if not all(k in g for k in need): return None
    J={'head':W(g['head'],(67,70)),'neck':W(g['H Body'],(36,2)),'pelvis':W(g['H Body'],(36,80)),
     'R_sh':W(g['HR Upp hand'],(8,8)),'R_el':W(g['HR.Arm'],(44,7)),'R_ha':W(g['HR.Arm'],(4,25)),
     'L_sh':W(g['HL Upp Hand'],(28,7)),'L_el':W(g['HL.Arm'],(51,36)),'L_ha':W(g['HL.Arm'],(4,20)),
     'R_hip':W(g['HR upp leg'],(23,3)),'R_kn':W(g['HR upp leg'],(23,72)),'R_an':W(g['HR leg'],(30,44)),'R_ft':W(g['HR feet'],(32,20)),
     'L_hip':W(g['HL upp leg'],(28,3)),'L_kn':W(g['HL upp leg'],(28,70)),'L_an':W(g['HL leg'],(27,44)),'L_ft':W(g['HL.Feet'],(33,18))}
    J['_hm']=g['head']; return J
def overlay(J):
    o=''
    for ch,c in ((['R_sh','R_el','R_ha'],'#e00'),(['L_sh','L_el','L_ha'],'#00e'),(['R_hip','R_kn','R_an','R_ft'],'#e80'),(['L_hip','L_kn','L_an','L_ft'],'#0a0'),(['neck','pelvis'],'#a0a')):
        p=[J[k] for k in ch]
        o+='<polyline points="%s" fill="none" stroke="%s" stroke-width="4"/>'%(' '.join('%.1f,%.1f'%q for q in p),c)
    return o
def pose_svg(P,ov=True):
    o=''
    for dep,(c,M) in sorted(P.items()):
        if nm(c) or c in SPR: o+='<g transform="%s">%s</g>'%(mstr(M),draw(c))
    J=joints(P) if ov else None
    return o+(overlay(J) if J else '')
