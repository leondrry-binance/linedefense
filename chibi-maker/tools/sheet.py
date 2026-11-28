exec(open('/tmp/swfsrc/all.py').read())
sids=[s for s in sorted(SPR) if 1<len(frames(SPR[s]))<100]
cw=120;ch=185;S=.36;maxf=max(len(frames(SPR[s])) for s in sids)
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="100%%" height="100%%" fill="#e8e8e8"/>'%(cw*maxf,ch*len(sids),cw*maxf,ch*len(sids))
for r,s in enumerate(sids):
    svg+='<text x="4" y="%d" font-size="13" font-weight="bold">sprite %d (%d frame)</text>'%(r*ch+14,s,len(frames(SPR[s])))
    for i,P in enumerate(poses_of(s)):
        x=i*cw+60;y=r*ch+170
        svg+='<g transform="translate(%d %d) scale(%s)">%s</g><text x="%d" y="%d" font-size="10">f%d</text>'%(x,y,S,pose_svg(P,True),i*cw+4,r*ch+28,i)
svg+='</svg>'; open(sys.argv[2],'w').write(svg)
