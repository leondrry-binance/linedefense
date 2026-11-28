exec(open('/tmp/swfsrc/sr.py').read())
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
F=frames(SPR[17]); state={}; poses=[]
for f in F:
    for dep,(ch,M,mv) in f.items():
        if ch is not None: state[dep]=[ch,M]
        elif dep in state and M: state[dep][1]=M
    poses.append({k:(v[0],list(v[1])) for k,v in state.items()})
NAMES={3:'HL upp leg',4:'HL.Feet',5:'HL leg',6:'HR upp leg',7:'HR feet',8:'HR leg',10:'HL Upp Hand',11:'HL.Arm',12:'H Body',14:'head',15:'HR Upp hand',16:'HR.Arm'}
def W(M,p): return (M[0]*p[0]+M[2]*p[1]+M[4],M[1]*p[0]+M[3]*p[1]+M[5])
def joints(P):
    g={NAMES[c]:M for c,M in P.values() if c in NAMES}; J={}
    J['head']=W(g['head'],(67,70)); J['neck']=W(g['H Body'],(36,2)); J['pelvis']=W(g['H Body'],(36,80))
    J['R_sh']=W(g['HR Upp hand'],(8,8)); J['R_el']=W(g['HR.Arm'],(44,7)); J['R_ha']=W(g['HR.Arm'],(4,25))
    J['L_sh']=W(g['HL Upp Hand'],(28,7)); J['L_el']=W(g['HL.Arm'],(51,36)); J['L_ha']=W(g['HL.Arm'],(4,20))
    J['R_hip']=W(g['HR upp leg'],(23,3)); J['R_kn']=W(g['HR upp leg'],(23,72)); J['R_an']=W(g['HR leg'],(30,44)); J['R_ft']=W(g['HR feet'],(32,20))
    J['L_hip']=W(g['HL upp leg'],(28,3)); J['L_kn']=W(g['HL upp leg'],(28,70)); J['L_an']=W(g['HL leg'],(27,44)); J['L_ft']=W(g['HL.Feet'],(33,18))
    return J
def overlay(J):
    o=''
    for ch,c in ((['R_sh','R_el','R_ha'],'#e00'),(['L_sh','L_el','L_ha'],'#00e'),(['R_hip','R_kn','R_an','R_ft'],'#e80'),(['L_hip','L_kn','L_an','L_ft'],'#0a0'),(['neck','pelvis'],'#a0a')):
        p=[J[k] for k in ch]
        o+='<polyline points="%s" fill="none" stroke="%s" stroke-width="4"/>'%(' '.join('%.1f,%.1f'%q for q in p),c)
        for q in p: o+='<circle cx="%.1f" cy="%.1f" r="4" fill="%s"/>'%(q[0],q[1],c)
    return o
def pose_svg(P,ov=True):
    o=''
    for dep,(c,M) in sorted(P.items()): o+='<g transform="%s">%s</g>'%(mstr(M),draw(c))
    return o+(overlay(joints(P)) if ov else '')
if __name__=='__main__':
    cw=190;ch=300;S=.6
    svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="100%%" height="100%%" fill="#e8e8e8"/>'%(cw*6,ch*2,cw*6,ch*2)
    for i,P in enumerate(poses):
        x=(i%6)*cw+110;y=(i//6)*ch+270
        svg+='<g transform="translate(%d %d) scale(%s)">%s</g><text x="%d" y="%d" font-size="12">f%d</text>'%(x,y,S,pose_svg(P),x-100,y-250,i)
    svg+='</svg>'; open('run_swf.svg','w').write(svg)
    json.dump([{k:[round(v[0],1),round(v[1],1)] for k,v in joints(P).items()} for P in poses],open('swf_joints.json','w'))
    print('ok',len(poses))
