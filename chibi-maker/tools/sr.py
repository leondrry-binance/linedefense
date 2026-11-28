import sys,struct,zlib,collections,json,math
exec(open('/tmp/swfsrc/p.py').read().split("import json\nfor t,b in tags")[0].replace("print(","(lambda *a:None)("))
def rect(r):
    n=r.ub(5)
    for _ in range(4): r.sb(n)
    r.al()
def u8(b,p): return b[p],p+1
def rgb(b,p,a):
    if a: return '#%02x%02x%02x'%(b[p],b[p+1],b[p+2]),b[p+3]/255,p+4
    return '#%02x%02x%02x'%(b[p],b[p+1],b[p+2]),1,p+3
def fills(b,p,v):
    n,p=u8(b,p)
    if n==255: n=struct.unpack('<H',b[p:p+2])[0];p+=2
    out=[]
    for _ in range(n):
        t,p=u8(b,p)
        if t==0: c,a,p=rgb(b,p,v>=3); out.append((c,a))
        elif t in(0x10,0x12,0x13):
            r=R(b,p); matrix(r); p=r.p
            if v>=8 and False: pass
            ng,p=u8(b,p); k=ng&15; cols=[]
            for _ in range(k):
                ratio,p=u8(b,p); c,a,p=rgb(b,p,v>=3); cols.append((c,a))
            if t==0x13: p+=2
            out.append(cols[len(cols)//2])
        else:
            p+=2; r=R(b,p); matrix(r); p=r.p; out.append(('#888',1))
    return out,p
def one_fill(b,p,v):
    t=b[p];p+=1
    if t==0: c,a,p=rgb(b,p,v>=3); return (c,a),p
    if t in(0x10,0x12,0x13):
        r=R(b,p); matrix(r); p=r.p
        ng=b[p];p+=1;k=ng&15;cols=[]
        for _ in range(k):
            p+=1; c,a,p=rgb(b,p,v>=3); cols.append((c,a))
        if t==0x13: p+=2
        return cols[len(cols)//2],p
    p+=2; r=R(b,p); matrix(r); return ('#888',1),r.p
def lines(b,p,v):
    n,p=u8(b,p)
    if n==255: n=struct.unpack('<H',b[p:p+2])[0];p+=2
    out=[]
    for _ in range(n):
        w=struct.unpack('<H',b[p:p+2])[0]/20;p+=2
        if v>=4:
            b0=b[p];p+=2
            if ((b0>>4)&3)==2: p+=2
            if (b0>>3)&1: (c,a),p=one_fill(b,p,v); out.append((c,w,a))
            else: c,a,p=rgb(b,p,True); out.append((c,w,a))
        else:
            c,a,p=rgb(b,p,v>=3); out.append((c,w,a))
    return out,p
def shape(b,v):
    sid=struct.unpack('<H',b[:2])[0]; r=R(b,2); rect(r)
    if v>=4: rect(r); r.p+=1
    p=r.p
    fs,p=fills(b,p,v); ls,p=lines(b,p,v)
    r=R(b,p); nf=r.ub(4); nl=r.ub(4)
    x=y=0.0; f0=f1=l=0; grp=0; fillsets=[fs]; linesets=[ls]
    per=collections.defaultdict(list); sp=collections.defaultdict(list)
    cur=None
    def seg_add(seg):
        if f1: per[(grp,f1)].append(seg)
        if f0: per[(grp,f0)].append(rev(seg))
        if l: sp[(grp,l)].append(seg)
    while True:
        if r.ub(1)==0:
            fl=r.ub(5)
            if fl==0: break
            if fl&1:
                n=r.ub(5); x=r.sb(n)/20; y=r.sb(n)/20
            if fl&2: f0=r.ub(nf)
            if fl&4: f1=r.ub(nf)
            if fl&8: l=r.ub(nl)
            if fl&16:
                r.al(); fs2,p=fills(b,r.p,v); ls2,p=lines(b,p,v); r.p=p; r.bit=0
                nf=r.ub(4); nl=r.ub(4); grp+=1; fillsets.append(fs2); linesets.append(ls2); f0=f1=l=0
            cur=None
            continue
        if r.ub(1):  # straight
            n=r.ub(4)+2
            if r.ub(1): dx=r.sb(n)/20; dy=r.sb(n)/20
            elif r.ub(1): dx=0; dy=r.sb(n)/20
            else: dx=r.sb(n)/20; dy=0
            seg=[(x,y),[('L',(x+dx,y+dy))]]; x+=dx;y+=dy
        else:
            n=r.ub(4)+2
            cx=x+r.sb(n)/20; cy=y+r.sb(n)/20; ax=cx+r.sb(n)/20; ay=cy+r.sb(n)/20
            seg=[(x,y),[('Q',(cx,cy),(ax,ay))]]; x,y=ax,ay
        seg_add(seg)
    return sid,per,sp,fillsets,linesets
def rev(seg):
    st,cmds=seg; pts=[st]+[c[-1] for c in cmds]; out=[]
    for i in range(len(cmds)-1,-1,-1):
        c=cmds[i]; out.append(('L',pts[i]) if c[0]=='L' else ('Q',c[1],pts[i]))
    return [pts[-1],out]
def fmt(p): return '%.2f %.2f'%p
def chains(segs):
    by=collections.defaultdict(list)
    for s in segs: by[(round(s[0][0],1),round(s[0][1],1))].append(s)
    used=set();paths=[]
    for s in segs:
        if id(s) in used: continue
        used.add(id(s)); d='M'+fmt(s[0]); cur=s
        while True:
            for c in cur[1]: d+=('L'+fmt(c[1])) if c[0]=='L' else ('Q'+fmt(c[1])+' '+fmt(c[2]))
            end=cur[1][-1][-1]; nxt=None
            for cand in by[(round(end[0],1),round(end[1],1))]:
                if id(cand) not in used: nxt=cand;break
            if nxt is None: break
            used.add(id(nxt)); cur=nxt
        paths.append(d+'Z')
    return paths
def shape_svg(sh):
    sid,per,sp,fsets,lsets=sh; o=''; pts=[]
    for (g,k),sg in per.items():
        c,a=fsets[g][k-1] if k-1<len(fsets[g]) else ('#888',1)
        o+='<path d="%s" fill="%s" fill-opacity="%s" fill-rule="evenodd"/>'%(' '.join(chains(sg)),c,a)
        for s in sg: pts+= [s[0]]+[cm[-1] for cm in s[1]]
    for (g,k),sg in sp.items():
        c,w,a=lsets[g][k-1] if k-1<len(lsets[g]) else ('#000',1,1)
        d=''.join('M'+fmt(s[0])+''.join(('L'+fmt(c_[1])) if c_[0]=='L' else ('Q'+fmt(c_[1])+' '+fmt(c_[2])) for c_ in s[1]) for s in sg)
        o+='<path d="%s" fill="none" stroke="%s" stroke-opacity="%s" stroke-width="%s"/>'%(d,c,a,max(w,0.5))
    bb=None
    if pts: xs=[p[0] for p in pts];ys=[p[1] for p in pts]; bb=(min(xs),min(ys),max(xs),max(ys))
    return o,bb
SH={}
for t,b in tags:
    if t in(2,22,32,83):
        try:
            sh=shape(b,{2:1,22:2,32:3,83:4}[t]); SH[sh[0]]=shape_svg(sh)
        except Exception as e: print('shape err',t,e)
print('shapes',{k:(v[1] and [round(x) for x in v[1]]) for k,v in SH.items()})
