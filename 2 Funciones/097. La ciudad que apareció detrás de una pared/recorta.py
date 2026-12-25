# acorta los silencios largos del medio, en bloques de 1/30 s (voz, tiempos y boca juntos)
# y abre 0,3 s antes de la frase 8 para el silencio total
import json,wave,numpy as np,shutil,os
if not os.path.exists('voz-orig.wav'): shutil.copy('voz-qwen.wav','voz-orig.wav'); shutil.copy('tiempos-qwen.json','tiempos-orig.json')
w=wave.open('voz-orig.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16); T=json.load(open('tiempos-orig.json',encoding='utf8'))
B=sr//30; n=len(x)//B; r=np.sqrt(np.mean(x[:n*B].reshape(n,B).astype(float)**2,1)); q=r<max(60,.03*np.percentile(r,95))
fuera=np.zeros(n,bool); i=0; fin=int(T['lineas'][-1]['fin']*30)
while i<n:
    j=i
    while j<n and q[j]==q[i]: j+=1
    if q[i] and j-i>=9 and i>0 and j<fin:
        k=min(5,j-i-7); c=(i+j)//2; fuera[c-k//2:c-k//2+k]=True
    i=j
cum=np.concatenate([[0],np.cumsum(fuera)])/30
m=lambda t: float(t-cum[min(n,max(0,int(t*30)))])
y=x[:n*B].reshape(n,B)[~fuera]; b=[v for i,v in enumerate(T['boca']) if i>=n or not fuera[i]]
EX=9; c=int((m(T['lineas'][6]['fin'])+m(T['lineas'][7]['ini']))/2*30); corte=c/30
y=np.concatenate([y[:c],np.zeros((EX,B),np.int16),y[c:]]).ravel(); b=b[:c]+[0]*EX+b[c:]
g=lambda t: round(m(t)+(EX/30 if m(t)>=corte else 0),3)
o=wave.open('voz-qwen.wav','w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.concatenate([y,x[n*B:]]).tobytes()); o.close()
for l in T['lineas']:
    l['ini']=g(l['ini']); l['fin']=g(l['fin'])
    for p in l['palabras']: p['a']=g(p['a']); p['f']=g(p['f'])
T['boca']=b; T['dura']=round(T['dura']-cum[-1]+EX/30,3)
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False); print('quitado',round(cum[-1],2),'dura',T['dura'],[l['ini'] for l in T['lineas']])
