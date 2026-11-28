exec(open('/tmp/swfsrc/all.py').read())
import sys
# argv: swf, then pairs name:sprite  ; calibrate from sprite given by env STAND
def J_of(sid): 
    P=poses_of(sid); return P,[joints(p) for p in P]
def d(a,b): return math.hypot(a[0]-b[0],a[1]-b[1])
def ang_of(M): return math.degrees(math.atan2(M[1],M[0]))
def partM(P,name):
    for c,M in P.values():
        n=nm(c)
        if n==name or (name=='HL.Arm' and n=='HL.Arm PUNCH'): return M
STAND=int(sys.argv[2]); spec=[x.split(':') for x in sys.argv[3:]]
Ps,Js=J_of(STAND)
SPd={'aL':[64,116,58,126,58,134],'aR':[112,116,118,126,118,134],'lL':[76,140,74,150,72,158],'lR':[100,140,102,150,102,158]}
msh=lambda j:((j['L_sh'][0]+j['R_sh'][0])/2,(j['L_sh'][1]+j['R_sh'][1])/2)
mhp=lambda j:((j['L_hip'][0]+j['R_hip'][0])/2,(j['L_hip'][1]+j['R_hip'][1])/2)
n=len(Js)
s=24.0/(sum(d(msh(j),mhp(j)) for j in Js)/n)
segs={'aL':('L_sh','L_el','L_ha'),'aR':('R_sh','R_el','R_ha'),'lL':('L_hip','L_kn','L_ft'),'lR':('R_hip','R_kn','R_ft')}
ratio={}
for q,(a,b,c) in segs.items():
    l1=sum(d(j[a],j[b]) for j in Js)/n*s; l2=sum(d(j[b],j[c]) for j in Js)/n*s
    ratio[q]=(math.hypot(SPd[q][2]-SPd[q][0],SPd[q][3]-SPd[q][1])/l1, math.hypot(SPd[q][4]-SPd[q][2],SPd[q][5]-SPd[q][3])/l2)
rest_px=sum(j['pelvis'][0] for j in Js)/n; rest_py=sum(j['pelvis'][1] for j in Js)/n
rest_b=sum(ang_of(partM(p,'H Body')) for p in Ps)/n; rest_h=sum(ang_of(partM(p,'head')) for p in Ps)/n
def pose(P):
    j=joints(P); o={}
    for q,(a,b,c) in segs.items():
        A=SPd[q][:2]; r1,r2=ratio[q]
        e=(A[0]+(j[b][0]-j[a][0])*s*r1, A[1]+(j[b][1]-j[a][1])*s*r1)
        h=(e[0]+(j[c][0]-j[b][0])*s*r2, e[1]+(j[c][1]-j[b][1])*s*r2)
        o[q]=[round(v,1) for v in (A[0],A[1],e[0],e[1],h[0],h[1])]
    o['dy']=round((j['pelvis'][1]-rest_py)*s*1.88,1); o['dx']=round((j['pelvis'][0]-rest_px)*s*1.88,1)
    tb=ang_of(partM(P,'H Body'))-rest_b; th=ang_of(partM(P,'head'))-rest_h
    o['tl']=round(max(-14,min(14,tb)),1); o['hrot']=round(max(-14,min(14,th-tb)),1)
    return o
out={}
for nme,sid in spec:
    P=poses_of(int(sid)); out[nme]=[pose(p) for p in P]
    # ankle swing amplitude (hero) vs rig
    L=[ (math.degrees(math.atan2(j['L_kn'][0]-j['L_hip'][0],j['L_kn'][1]-j['L_hip'][1]))) for j in [joints(p) for p in P]]
    print(nme,sid,len(P),'thigh L angle range hero',round(min(L)),round(max(L)))
json.dump(out,open('keys_%s.json'%sys.argv[1].split('/')[-1][:-4],'w'))
print('s',round(s,3),'ratio',{k:[round(x,2) for x in v] for k,v in ratio.items()})
