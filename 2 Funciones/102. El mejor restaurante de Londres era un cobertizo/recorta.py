"""recorta.py MAX "ini-fin,ini-fin": acorta silencios a MAX s (menos el del giro) y quita trozos; rehace tiempos y boca. Parte siempre del original."""
import json,sys,wave,shutil,os
import numpy as np
MAX=float(sys.argv[1]);QUITA=[tuple(map(float,x.split('-'))) for x in sys.argv[2].split(',')] if len(sys.argv)>2 and sys.argv[2] else []
for f in('voz-qwen.wav','tiempos-qwen.json'):
    if not os.path.exists('material/orig-'+f): shutil.copy(f,'material/orig-'+f)
w=wave.open('material/orig-voz-qwen.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
T=json.load(open('material/orig-tiempos-qwen.json',encoding='utf8'))
h=int(.01*sr);n=len(x)//h;r=np.sqrt((x[:n*h].reshape(n,h)**2).mean(1));q=r<max(.004,.06*np.percentile(r,95))
P=[p for l in T['lineas'] for p in l['palabras']]
giro=next(p['f'] for p in P if p['p'].startswith('meses'))
cor=list(QUITA);i=0
while i<n:
    j=i
    while j<n and q[j]==q[i]: j+=1
    a,b=i*.01,j*.01
    m=.62 if a-.3<giro<b+.3 else MAX
    if q[i] and b-a>m and j<n and not any(c<b and d>a for c,d in QUITA): cor.append((a+m/2,b-m/2))
    i=j
cor.sort();mk=np.ones(len(x),bool)
for a,b in cor: mk[int(a*sr):int(b*sr)]=False
y=x[mk];nuevo=lambda t:round(t-sum(max(0,min(t,b)-a) for a,b in cor),3)
for a,b in cor:                       # fundido cortito en cada unión
    k=int(nuevo(a)*sr);f=int(.006*sr);y=y.copy()
    if f<k<len(y)-f: y[k-f:k]*=np.linspace(1,0,f);y[k:k+f]*=np.linspace(0,1,f)
for l in T['lineas']:
    l['palabras']=[p for p in l['palabras'] if not any(a<=(p['a']+p['f'])/2<=b for a,b in QUITA)]
    for p in l['palabras']: p['a'],p['f']=nuevo(p['a']),max(nuevo(p['f']),nuevo(p['a'])+.05)
    l['ini'],l['fin']=nuevo(l['ini']),nuevo(l['fin'])
T['lineas']=[l for l in T['lineas'] if l['palabras']]
fps=T['fps'];hop=sr//fps;N=int(len(y)/sr*fps)+1
rm=np.array([np.sqrt((y[i*hop:(i+1)*hop]**2).mean()) if i*hop<len(y) else 0 for i in range(N)]);T['boca']=[round(float(v),2) for v in np.clip(rm/np.percentile(rm[rm>.01],90),0,1)]
T['dura']=round(len(y)/sr+.95,3)
with wave.open('voz-qwen.wav','wb') as o: o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((y*32767).astype(np.int16).tobytes())
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False)
print('dura',T['dura'],'cortes',len(cor));[print(l['ini'],l['fin'],' '.join(f"{p['p']}@{p['a']}" for p in l['palabras'])) for l in T['lineas']]
