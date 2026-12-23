import json,re
T={'fps':30,'lineas':[],'boca':[]};t=.15
for l in open('guion.txt',encoding='utf8'):
    m=re.match(r'^NARRADOR \[(.+?)\]: (.+)$',l)
    if not m: continue
    L={'quien':'NARRADOR','emo':m[1],'texto':m[2],'ini':round(t,2),'palabras':[]}
    for w in m[2].split():
        d=.09+.052*len(re.sub(r'\W','',w)); L['palabras'].append({'p':w,'a':round(t,2),'f':round(t+d,2)}); t+=d+(.4 if '...' in w else .2 if re.search(r'[.?!]\*?$|\.\*$',w) else .08 if ',' in w else 0)
    L['fin']=round(t,2); t+=.36; T['lineas'].append(L)
T['dura']=round(t+.6,2); T['boca']=[0]*int(t*30+40); json.dump(T,open('tiempos-est.json','w',encoding='utf8'),ensure_ascii=False); print(T['dura'],[l['ini'] for l in T['lineas']])
