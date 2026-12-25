# tiempos provisionales para probar el dibujo sin voz
import re,json,sys
t=0;L=[]
for l in open('guion.txt',encoding='utf8'):
    m=re.match(r'^([A-Z]+) \[(\w+)\]: (.+)',l)
    if not m: continue
    x=m[3].replace('*','');ini=t;ps=[]
    for p in x.split():
        d=.09+.06*len(p); ps.append(dict(p=p,a=round(t,3),f=round(t+d,3))); t+=d+(.4 if p.endswith('...') else .2 if p[-1] in '.,?' else 0)
    L.append(dict(quien=m[1],emo=m[2],texto=m[3],ini=round(ini,3),fin=round(t,3),palabras=ps)); t+=.25
json.dump(dict(fps=30,dura=round(t+1,2),lineas=L,boca=[.5]*int(t*30+40)),open('tiempos-prov.json','w',encoding='utf8'),ensure_ascii=False); print(t)
