import json,re
t=0;L=[];boca=[]
for l in open('guion.txt',encoding='utf8'):
    m=re.match(r'^NARRADOR \[(.+?)\]: (.+)$',l.strip())
    if not m: continue
    ini=t;ps=[]
    for w in m[2].replace('*','').split():
        d=.09+.052*len(w);ps.append(dict(p=w,a=round(t,3),f=round(t+d,3)));t+=d+(.35 if w.endswith('...') else .12 if w[-1] in '.,?' else 0)
    L.append(dict(quien='NARRADOR',emo=m[1],texto=m[2],ini=round(ini,3),fin=round(t,3),palabras=ps)); t+=.3
import math
n=int((t+1.2)*30);json.dump(dict(fps=30,dura=round(t+.9,3),lineas=L,boca=[round(abs(math.sin(i*.7)),2) for i in range(n)]),open('tiempos-prueba.json','w',encoding='utf8'),ensure_ascii=False);print(t,[l['ini'] for l in L])
