m=open('mundo.js',encoding='utf8').read(); p=open('pintar.js',encoding='utf8').read()
def r(s,a,b):
    assert a in s, a[:70]; return s.replace(a,b)
m=r(m,'[1885, 560, 900]','[1885, 480, 900]'); m=r(m,'1150, 640, 945, 905','800, 400, 768, 868')
m=r(m,'translate(-738 994)','translate(-696 994)'); m=r(m,'-850, 994, 1.5, true, "pzv"','-872, 994, 1.5, true, "pzv"'); m=m.replace('L-872 905','L-894 905'); p=p.replace('-850','-872')
m=r(m,'L3([-930, 870, 600], [-945, 862, 690]','L3([-915, 870, 620], [-930, 862, 700]'); m=r(m,'[-1160, 880, 420]','[-1170, 880, 520]')
m=r(m,'vaca(-1010','vaca(-985'); p=r(p,'translate(-1010 994) scale','translate(-985 994) scale'); p=p.replace('ka * 0.93','ka * 0.97')
open('mundo.js','w',encoding='utf8').write(m); open('pintar.js','w',encoding='utf8').write(p)
