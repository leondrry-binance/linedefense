import sys,zlib,struct,collections
d=open(sys.argv[1],'rb').read()
sig=d[:3]; ver=d[3]; 
if sig==b'CWS': body=zlib.decompress(d[8:])
elif sig==b'FWS': body=d[8:]
else: print('sig',sig); sys.exit()
nb=body[0]>>3; rl=(5+4*nb+7)//8
fr=struct.unpack('<HH',body[rl:rl+4]); print('ver',ver,'rate',fr[0]/256,'frames',fr[1],'len',len(body))
p=rl+4; cnt=collections.Counter(); tags=[]
while p<len(body):
    h=struct.unpack('<H',body[p:p+2])[0];p+=2;t=h>>6;l=h&63
    if l==63: l=struct.unpack('<I',body[p:p+4])[0];p+=4
    tags.append((t,body[p:p+l]));cnt[t]+=1;p+=l
    if t==0:break
print(sorted(cnt.items()))
def inner(b):
    q=4; out=[]
    while q<len(b):
        h=struct.unpack('<H',b[q:q+2])[0];q+=2;t=h>>6;l=h&63
        if l==63: l=struct.unpack('<I',b[q:q+4])[0];q+=4
        out.append((t,b[q:q+l]));q+=l
    return out
for t,b in tags:
    if t==39:
        sid,fc=struct.unpack('<HH',b[:4]); it=inner(b)
        c=collections.Counter(x[0] for x in it); print('sprite',sid,'frames',fc,dict(c))
class R:
    def __init__(s,b,p=0): s.b=b;s.p=p;s.bit=0
    def ub(s,n):
        v=0
        for _ in range(n):
            byte=s.b[s.p]; v=(v<<1)|((byte>>(7-s.bit))&1); s.bit+=1
            if s.bit==8: s.bit=0;s.p+=1
        return v
    def sb(s,n):
        v=s.ub(n)
        return v-(1<<n) if n and v>>(n-1) else v
    def al(s):
        if s.bit: s.bit=0;s.p+=1
def matrix(r):
    sx=sy=1.0;r0=r1=0.0
    if r.ub(1): n=r.ub(5); sx=r.sb(n)/65536; sy=r.sb(n)/65536
    if r.ub(1): n=r.ub(5); r0=r.sb(n)/65536; r1=r.sb(n)/65536
    n=r.ub(5); tx=r.sb(n)/20; ty=r.sb(n)/20; r.al()
    return [sx,r0,r1,sy,tx,ty]   # a b c d tx ty
def frames(b):
    sid,fc=struct.unpack('<HH',b[:4]); fr=[{}]; 
    for t,pb in inner(b):
        if t==1: fr.append(dict(fr[-1]) if False else {})
        elif t==26:
            fl=pb[0]; dep=struct.unpack('<H',pb[1:3])[0]; q=3; ch=None;M=None
            if fl&2: ch=struct.unpack('<H',pb[q:q+2])[0];q+=2
            if fl&4: r=R(pb,q); M=matrix(r); q=r.p
            fr[-1][dep]=(ch,M,fl&1)
    return fr[:-1] if not fr[-1] else fr
import json
for t,b in tags:
    if t==39 and struct.unpack('<H',b[:2])[0]==17:
        F=frames(b); out=[]
        for i,f in enumerate(F):
            out.append({str(k):[v[0],[round(x,4) for x in v[1]] if v[1] else None,v[2]] for k,v in sorted(f.items())})
        json.dump(out,open('sp17.json','w'))
        print(len(F)); 
        for i in (0,1,6): print(i,{k:v for k,v in out[i].items()})
