exec(open('/tmp/swfsrc/sr2.py').read().split("if __name__")[0])
import math
J=[joints(P) for P in poses]
d=lambda a,b:math.hypot(a[0]-b[0],a[1]-b[1])
SPd={'aL':[64,116,58,126,58,134],'aR':[112,116,118,126,118,134],'lL':[76,140,74,150,72,158],'lR':[100,140,102,150,102,158]}
msh=lambda j:((j['L_sh'][0]+j['R_sh'][0])/2,(j['L_sh'][1]+j['R_sh'][1])/2)
mhp=lambda j:((j['L_hip'][0]+j['R_hip'][0])/2,(j['L_hip'][1]+j['R_hip'][1])/2)
s=24.0/(sum(d(msh(j),mhp(j)) for j in J)/len(J))
segs={'aL':('L_sh','L_el','L_ha'),'aR':('R_sh','R_el','R_ha'),'lL':('L_hip','L_kn','L_ft'),'lR':('R_hip','R_kn','R_ft')}
ratio={}
for q,(a,b,c) in segs.items():
    l1=sum(d(j[a],j[b]) for j in J)/len(J)*s; l2=sum(d(j[b],j[c]) for j in J)/len(J)*s
    ratio[q]=(math.hypot(SPd[q][2]-SPd[q][0],SPd[q][3]-SPd[q][1])/l1, math.hypot(SPd[q][4]-SPd[q][2],SPd[q][5]-SPd[q][3])/l2)
print('s',round(s,3),{k:[round(x,2) for x in v] for k,v in ratio.items()})
def pose(j):
    o={}
    for q,(a,b,c) in segs.items():
        A=SPd[q][:2]; r1,r2=ratio[q]
        e=(A[0]+(j[b][0]-j[a][0])*s*r1, A[1]+(j[b][1]-j[a][1])*s*r1)
        h=(e[0]+(j[c][0]-j[b][0])*s*r2, e[1]+(j[c][1]-j[b][1])*s*r2)
        o[q]=[round(v,1) for v in (A[0],A[1],e[0],e[1],h[0],h[1])]
    return o
py=[j['pelvis'][1] for j in J]; my=sum(py)/len(py)
px=[j['pelvis'][0] for j in J]; mx=sum(px)/len(px)
ang=lambda i:(lambda M:math.degrees(math.atan2(M[1],M[0])))([M for c,M in poses[i].values() if c==14][0])
hm=sum(ang(i) for i in range(12))/12
out=[]
for i in range(12):
    p=pose(J[i]); p['dy']=round((py[i]-my)*s*1.88,1); p['dx']=round((px[i]-mx)*s*1.88,1); p['hrot']=round(ang(i)-hm,1)
    out.append(p); print(i,p)
json.dump(out,open('swf_keys.json','w'))
