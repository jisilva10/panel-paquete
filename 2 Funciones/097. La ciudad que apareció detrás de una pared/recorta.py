# de la voz original: quita frases enteras (Turquía 1963, invasiones, síguenos) y acorta silencios a 0,2 s; voz, tiempos y boca juntos
import json,wave,numpy as np
w=wave.open('voz-orig.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); T=json.load(open('tiempos-orig.json',encoding='utf8'))
B=sr//30; n=len(x)//B; X=x[:n*B].reshape(n,B); r=np.sqrt(np.mean(X.astype(float)**2,1)); q=r<max(60,.03*np.percentile(r,95))
L=T['lineas']; fuera=np.zeros(n,bool); F=lambda t:int(round(t*30))
# «Turquía, 1963.»: el corte cae en el silencio más largo antes de «Un vecino»
un=L[1]['palabras'][2]['a']; a,b=F(un-1.0),F(un+.35); runs=[];i=a
while i<b:
    j=i
    while j<b and q[j]==q[i]: j+=1
    if q[i]: runs.append((j-i,i,j))
    i=j
c=max(runs); print('silencio antes de Un:',c); fuera[F(L[1]['ini']):c[2]-1]=True
fuera[F(L[6]['ini']):F(L[7]['ini'])]=True; fuera[F(L[8]['ini'])-4:]=True
no=[p for p in L[7]['palabras'] if p['p']=='No.'][0]['a']
i=0
while i<n:
    j=i
    while j<n and q[j]==q[i] and fuera[j]==fuera[i]: j+=1
    tope=14 if abs((i+j)/60-no)<.6 else 3
    if q[i] and not fuera[i] and j-i>tope: k=j-i-tope; c0=i+(tope+1)//2; fuera[c0:c0+k]=True
    i=j
cum=np.concatenate([[0],np.cumsum(fuera)])/30; g=lambda t: round(float(t-cum[min(n,max(0,int(t*30)))]),3)
y=X[~fuera].ravel(); dura=round(len(y)/sr+.75,3)
o=wave.open('voz-qwen.wav','w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
L[1]['palabras']=L[1]['palabras'][2:]; L[1]['ini']=un; L[1]['texto']='Un vecino arregla su casa y la *rompe*.'
L=[L[k] for k in (0,1,2,3,4,5,7)]
for l in L:
    l['ini']=g(l['ini']); l['fin']=g(l['fin'])
    for p in l['palabras']: p['a']=g(p['a']); p['f']=max(g(p['f']),p['a']+.05)
T['lineas']=L; T['boca']=[v for i,v in enumerate(T['boca']) if i>=n or not fuera[i]]; T['dura']=dura
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False); print('dura',dura,[l['ini'] for l in L])
