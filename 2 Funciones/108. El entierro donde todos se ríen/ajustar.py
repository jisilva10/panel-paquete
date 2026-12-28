import json
T=json.load(open('tiempos-qwen.json',encoding='cp1252')) if False else json.load(open('tiempos-qwen.json'))
F={(0,5):2.0,(0,6):2.43,(1,10):9.52,(1,11):9.66,(2,11):15.23,(2,12):15.32,(2,13):15.45,(3,7):19.46,(5,7):26.75,(5,8):26.86,(6,11):32.99,(6,12):33.12,(7,4):36.77,(7,5):36.88,(7,10):38.44,(8,5):43.54,(8,6):43.64,(9,7):49.36,(9,8):49.5,(10,1):52.14,(10,2):52.36}
L=T['lineas']
for (i,j),a in F.items(): print(L[i]['palabras'][j]['p'],L[i]['palabras'][j]['a'],'->',a); L[i]['palabras'][j]['a']=a
for l in L:
    w=l['palabras']
    w[0]['a']=l['ini'] if abs(w[0]['a']-l['ini'])<.25 else w[0]['a']
    for a,b in zip(w,w[1:]): a['f']=max(a['a']+.05,min(a['f'],b['a']))
    for x in w: x['f']=max(x['f'],round(x['a']+.08,3))
    for a,b in zip(w,w[1:]): assert a['a']<b['a'],(a,b)
json.dump(T,open('tiempos-qwen.json','w'),ensure_ascii=True)
