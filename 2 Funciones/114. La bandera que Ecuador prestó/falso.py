import json,re
L=[];t=0.0;B=[]
for l in open('guion.txt',encoding='utf8'):
    m=re.match(r'^([A-Z]+) \[(\w+)\]: (.+)$',l.strip())
    if not m: continue
    ini=t;ps=[]
    for w in m[3].replace('*','').split():
        d=.12+.055*len(w); ps.append(dict(p=w,a=round(t,2),f=round(t+d,2))); t+=d+(.3 if w.endswith(('...','.')) else 0.02)
    L.append(dict(quien=m[1],ini=round(ini,2),fin=round(t,2),palabras=ps)); t+=.35
json.dump(dict(dura=round(t,2),fps=30,lineas=L,boca=[0]*int(t*30+5)),open('tiempos-falso.json','w',encoding='utf8'),ensure_ascii=False); print(t)
