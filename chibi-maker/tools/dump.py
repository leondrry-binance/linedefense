sys_argv=None
exec(open('/tmp/swfsrc/all.py').read())
want={'idle':(32,[0,3,6,9,12]),'walk':(17,[0,2,4,6,8]),'run':(22,[0,2,4,6,8,10]),'punch':(20,[0,2,4,6,7]),'upper':(30,[0,4,8,10,12,16,18]),'smash':(28,[0,1,3,5,7])}
out={}
for k,(s,fr) in want.items():
    P=poses_of(s); out[k]=[ '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-166 -472 333 514">'+pose_svg(P[min(i,len(P)-1)],False)+'</svg>' for i in fr]
json.dump(out,open('/tmp/w/swfcmp.json','w'))
