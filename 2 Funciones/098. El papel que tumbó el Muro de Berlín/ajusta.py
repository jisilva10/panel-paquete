"""Recorta silencios largos y agrega las pausas pedidas; voz, tiempos y boca juntos (bloques de 1/30 s)."""
import json,wave,sys,re,unicodedata,shutil,os
import numpy as np
MAXS=float(sys.argv[1]) if len(sys.argv)>1 else .2
for a in ('voz-qwen.wav','tiempos-qwen.json'):
    o='material/orig-'+a
    if not os.path.exists(o): shutil.copy(a,o)
T=json.load(open('material/orig-tiempos-qwen.json',encoding='utf8'))
w=wave.open('material/orig-voz-qwen.wav'); SR=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
H=SR//30; n=len(x)//H; r=np.sqrt((x[:n*H].reshape(n,H)**2).mean(1)); q=r<max(.004,.05*np.percentile(r,95))
norm=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
P=[(norm(p['p']),p['a']) for l in T['lineas'] for p in l['palabras']]
# palabras que se quitan (línea, desde, hasta incluida): se corta en el punto más callado cerca del borde
QUITA=[(1,0,2),(1,-7,-1),(4,5,7),(6,7,10),(7,4,7),(9,0,1),(10,3,5)]; SIN=[13]
e=np.convolve(r,np.ones(3)/3,'same')
def borde(t,d=.16):
    a,b=max(0,int((t-d)*30)),min(n,int((t+d)*30)+1); return a+int(np.argmin(e[a:b]))
fuera=np.zeros(n+2,bool)
for li,a,b in QUITA:
    ps=T['lineas'][li]['palabras'];N=len(ps);a%=N;b%=N
    f0=borde(ps[a]['a']) if a else int(T['lineas'][li]['ini']*30); f1=borde(ps[b+1]['a']) if b+1<N else int(T['lineas'][li]['fin']*30)+1
    print('quita',' '.join(p['p'] for p in ps[a:b+1]),round(f0/30,2),round(f1/30,2),'nivel',round(e[f0],4),round(e[min(f1,n-1)],4)); fuera[f0:f1]=True
    T['lineas'][li]['palabras']=ps[:a]+ps[b+1:]
for li in SIN: fuera[int((T['lineas'][li-1]['fin'])*30)+3:]=True
T['lineas']=[l for i,l in enumerate(T['lineas']) if i not in SIN]
T['lineas'][1]['palabras'][-1]['p']='nota.'; T['lineas'][10]['palabras'][2]['p']='media.'
for l in T['lineas']: l['texto']=' '.join(p['p'] for p in l['palabras']); l['ini']=min(l['ini'],l['palabras'][0]['a']) if l is not T['lineas'][1] and l is not T['lineas'][9] else l['palabras'][0]['a']; l['fin']=max(p['f'] for p in l['palabras'])
# pausa mínima (s) en el silencio más cercano a cada palabra: el «todo calla» y la entrada a la tele
quiere=[]
for pal,s in (('inmediato',.55),('abran',.55)):
    a=[a for m,a in P if m==pal][0]; quiere.append((a,s))
quiere.append((T['lineas'][5]['ini'],.62))
sil=[];i=0
while i<n:
    j=i
    while j<n and q[j]==q[i]: j+=1
    if q[i]: sil.append([i,j])
    i=j
tam={}
for i,j in sil: tam[i]=min(j-i,round(MAXS*30))
for a,s in quiere:
    c=[z for z in sil if z[1]-z[0]>=2 and z[0]/30<a+.25]; z=min(c,key=lambda z:abs(z[1]/30-a) if z[1]/30<=a+.3 else 9)
    tam[z[0]]=round(s*30); print('pausa',s,'en',round(z[0]/30,2),'para',round(a,2))
orden=[];sd=dict((i,j) for i,j in sil);i=0
while i<n:
    if i in sd:
        j=sd[i];k=tam[i];L=j-i
        if k<=L: a=k//2; orden+=list(range(i,i+a))+list(range(j-(k-a),j))
        else: a=L//2; orden+=list(range(i,i+a))+[-1]*(k-L)+list(range(i+a,j))
        i=j
    else: orden.append(i);i+=1
orden=[o for o in orden if o<0 or not fuera[o]]
nuevo=np.concatenate([x[o*H:(o+1)*H] if o>=0 else np.zeros(H) for o in orden])
pos={};
for k,o in enumerate(orden):
    if o>=0: pos[o]=k
keys=np.array(sorted(pos)); vals=np.array([pos[k] for k in keys])
m=lambda t:round(float(np.interp(t*30,keys,vals)/30),3)
for l in T['lineas']:
    l['ini']=m(l['ini']);l['fin']=m(l['fin'])
    for p in l['palabras']: p['a']=m(p['a']);p['f']=max(m(p['f']),p['a']+.05)
T['boca']=[T['boca'][o] if 0<=o<len(T['boca']) else 0 for o in orden]
T['dura']=round(len(nuevo)/SR+.7,3)
o=wave.open('voz-qwen.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.clip(nuevo,-1,1)*32767).astype(np.int16).tobytes());o.close()
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False)
print('antes',round(len(x)/SR,1),'ahora',T['dura'])
for l in T['lineas']: print(l['ini'],l['fin'],' '.join(f"{p['p']}@{p['a']}" for p in l['palabras']))
