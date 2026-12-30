import json,re,subprocess,shutil,os
F=1.035
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','voz-qwen.wav','-filter:a',f'atempo={F}','-ar','24000','v2.wav'],check=True); os.replace('v2.wav','voz-qwen.wav')
T=json.load(open('tiempos-qwen.json',encoding='utf8')); n=lambda x:round(x/F,3)
for l in T['lineas']:
    l['ini'],l['fin']=n(l['ini']),n(l['fin'])
    for w in l['palabras']: w['a'],w['f']=n(w['a']),n(w['f'])
b=T['boca']; T['dura']=round(T['dura']/F,2); T['boca']=[b[min(len(b)-1,round(k*F))] for k in range(int(T['dura']*30)+2)]
o=subprocess.run(['ffmpeg','-nostdin','-hide_banner','-i','voz-qwen.wav','-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
E=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
ws=[w for l in T['lineas'] for w in l['palabras']]
for i,w in enumerate(ws):
    if i and re.search(r'[.,]\*?$',ws[i-1]['p']):
        e=min(E,key=lambda x:abs(x-w['a']))
        if abs(e-w['a'])<.42 and e>ws[i-1]['a'] and (i+1==len(ws) or e<ws[i+1]['f']):
            w['a']=round(e-.02,3); ws[i-1]['f']=min(ws[i-1]['f'],w['a']-.02)
            if i+1<len(ws) and ws[i+1]['a']<w['a']+.08: ws[i+1]['a']=round((w['a']+ws[i+1]['f'])/2,3)
        w['f']=max(w['f'],w['a']+.08)
for l in T['lineas']: l['ini']=l['palabras'][0]['a']
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False)
print(T['dura'],[ (l['ini'],l['fin']) for l in T['lineas']]); print(all(ws[i]['a']<=ws[i+1]['a'] for i in range(len(ws)-1)))
