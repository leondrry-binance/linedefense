exec(open('/tmp/swfsrc/sr2.py').read().split("if __name__")[0])
fr=[0,2,3,6,8]
json.dump(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-170 -400 320 460" width="240" height="345">%s</svg>'%pose_svg(poses[i],False) for i in fr],open('/tmp/w/hero_run.json','w'))
