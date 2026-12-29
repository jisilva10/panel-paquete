import json,wave,numpy as np
m=open('mundo.js',encoding='utf8').read(); p=open('pintar.js',encoding='utf8').read()
def r(s,a,b):
    assert a in s,a; return s.replace(a,b)
m=r(m,'[-985, 860, 760]','[-945, 860, 780]'); m=r(m,'L3([-915, 870, 620], [-930, 862, 700]','L3([-895, 868, 680], [-900, 862, 730]')
p=r(p,'t < M.meses + 0.5 ? 1 : 0','t < M.meses + 0.1 ? 1 : 0'); p=r(p,'op(E.paezj, t > M.meses - 0.3 ? 1 : 0)','op(E.paezj, pr(t, M.meses + 0.3, M.meses + 0.5))')
open('mundo.js','w',encoding='utf8').write(m); open('pintar.js','w',encoding='utf8').write(p)
w=wave.open('voz-qwen.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(9**9),np.int16); w.close()
T=json.load(open('tiempos-qwen.json',encoding='utf8')); f=T['fps']; L=T['lineas']
n=sr//100; env=np.array([np.abs(x[i*n:(i+1)*n].astype(float)).max() for i in range(len(x)//n)])/32768
def hueco(a,b):
    q=env[int(a*100):int(b*100)]<.012; best=(0,0); i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if j-i>best[1]-best[0]: best=(i,j)
            i=j
        else: i+=1
    return a+best[0]/100,a+best[1]/100
for i in range(1,14): a=hueco(L[i]['ini']-.6,L[i]['ini']+.9); print(i,L[i]['ini'],[round(z,2) for z in a])
g=hueco(L[8]['fin']-.4,L[9]['ini']+.4); mid=(g[0]+g[1])/2; D=.62-(g[1]-g[0]); print('giro',g,D)
y=np.concatenate([x[:int(mid*sr)],np.zeros(int(D*sr),np.int16),x[int(mid*sr):]])
with wave.open('voz-qwen.wav','w') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes())
sh=lambda t: round(t+D,3) if t>=mid else t
for l in L:
    l['ini']=sh(l['ini']); l['fin']=sh(l['fin'])
    for q in l['palabras']:
        q['a']=sh(q['a'])
        if 'f' in q: q['f']=sh(q['f'])
b=T['boca']; k=round(mid*f); T['boca']=b[:k]+[0]*round(D*f)+b[k:]; T['dura']=round(len(y)/sr,2)
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False)
s=open('construir.py',encoding='utf8').read(); i=s.index('SIL = ('); j=s.index('\n',i)
s=s[:i]+f"SIL = ({g[0]+.02:.2f}, {g[1]+D-.02:.2f})   # todo calla antes de «El locutor pide auxilio»"+s[j:]; open('construir.py','w',encoding='utf8').write(s); print(T['dura'],L[9]['ini'])
