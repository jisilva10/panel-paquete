# tiempos inventados para probar el dibujo sin la voz
import json,re
L=[];t=0
for l in open('guion.txt',encoding='utf8'):
    m=re.match(r'^([A-Z]+) \[(.+?)\]: (.+)$',l)
    if not m: continue
    ini=t;ws=[]
    for w in m[3].replace('*','').split():
        d=.09+.052*len(re.sub(r'\W','',w));ws.append(dict(p=w,a=round(t,3),f=round(t+d,3)));t+=d+(.6 if '...' in w else .2 if w[-1] in '.,?' else 0)
    L.append(dict(quien=m[1],emo=m[2],texto=m[3],ini=round(ini,3),fin=round(t,3),palabras=ws));t+=.3
json.dump(dict(fps=30,dura=round(t+1,2),lineas=L,boca=[0.4]*int(t*30+40)),open('tiempos-ejemplo.json','w',encoding='utf8'),ensure_ascii=False);print(t)
