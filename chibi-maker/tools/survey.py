exec(open('/tmp/swfsrc/all.py').read())
for sid in sorted(SPR):
    n=len(frames(SPR[sid]))
    if n>1 and n<100:
        P=poses_of(sid); J=[joints(p) for p in P]
        print('sprite',sid,'frames',n,'joints ok',sum(1 for j in J if j),'/',n,'parts',sorted(set(nm(c) or '?' for c,M in P[0].values())))
