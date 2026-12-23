import json,os,sys
n=sys.argv[1]; T=json.load(open(f'tiempos-{n}.json',encoding='utf8')); c={d:len(os.listdir('clips/'+d)) for d in sorted(os.listdir('clips'))}
open('index.html','w',encoding='utf8').write(open('plantilla.html',encoding='utf8').read().replace('__TIEMPOS__',json.dumps(T,ensure_ascii=False)).replace('__CLIPS__',json.dumps(c)).replace('__DURA__',str(T['dura'])))
