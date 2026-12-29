import json,wave,numpy as np
A,B=18.40,20.88; D=B-A
w=wave.open('voz-qwen.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(9**9),np.int16); w.close()
y=np.concatenate([x[:int(A*sr)],x[int(B*sr):]])
with wave.open('voz-qwen.wav','w') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes())
T=json.load(open('tiempos-qwen.json',encoding='utf8')); f=T['fps']
for i,l in enumerate(T['lineas']):
    if i>3:
        l['ini']=round(l['ini']-D,3); l['fin']=round(l['fin']-D,3)
        for p in l['palabras']:
            p['a']=round(p['a']-D,3)
            if 'f' in p: p['f']=round(p['f']-D,3)
l=T['lineas'][3]; l['fin']=18.3
for p,(a,b) in zip(l['palabras'],[(14.04,14.35),(14.35,15.3),(15.55,15.68),(15.68,16.42),(16.65,16.78),(16.78,16.92),(16.92,17.82),(17.82,17.94),(17.94,18.28)]): p['a'],p['f']=a,b
b=T['boca']; T['boca']=b[:round(A*f)]+b[round(B*f):]; T['dura']=round(len(y)/sr,2)
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False); print(T['dura'],T['lineas'][3],T['lineas'][4]['ini'])
