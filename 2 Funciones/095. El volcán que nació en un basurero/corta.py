import json,wave,numpy as np
w=wave.open('voz-qwen.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).copy(); T=json.load(open('tiempos-qwen.json',encoding='utf8'))
B=sr//30; r=lambda a,b:[int(np.sqrt(np.mean(x[i*B:(i+1)*B].astype(float)**2))) for i in range(int(a*30),int(b*30))]
E=r(50.6,53.2); print(E)
i0=int(50.6*30)
def silencio(a,b):   # el tramo mas callado de 3 cuadros
    c=range(int(a*30),int(b*30)); return min(c,key=lambda i:sum(E[i-i0:i-i0+3]))+1
a=silencio(51.05,51.6); b=silencio(52.35,52.85); print('corto',a/30,b/30,E[a-i0],E[b-i0])
d=(b-a)/30; f=int(.008*sr); y1=x[:a*B].astype(float); y2=x[b*B:].astype(float); y1[-f:]*=np.linspace(1,0,f); y2[:f]*=np.linspace(0,1,f)
T['lineas'][10]['palabras']=[p for p in T['lineas'][10]['palabras'] if p['p'] not in('el','Doctor','Atl...')]
T['lineas'][10]['texto']="Pero le gana un pintor... por unos pocos *pesos*."
for p in T['lineas'][10]['palabras']:
    if p['p']=='pintor,': p['p']='pintor...'; p['f']=min(p.get('f',99),a/30)
mv=lambda t: round(t-d,3) if t>=b/30-.12 else t
for l in T['lineas']:
    l['ini']=mv(l['ini']); l['fin']=mv(l['fin'])
    for p in l['palabras']: p['a']=max(mv(p['a']),0); p['f']=mv(p['f']) if 'f' in p else None
    for p in l['palabras']:
        if p['f'] is None: del p['f']
T['boca']=T['boca'][:a]+T['boca'][b:]
fin=T['lineas'][-1]['fin']; T['dura']=round(min(T['dura']-d,fin+.75),2)
y=np.concatenate([y1,y2])[:int(T['dura']*sr)].astype(np.int16)
o=wave.open('voz-qwen.wav','w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False); print(T['dura'],fin)
