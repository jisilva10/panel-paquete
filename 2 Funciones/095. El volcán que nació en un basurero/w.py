import json,sys
T=json.load(open(sys.argv[1],encoding='utf8'))
for i,l in enumerate(T['lineas']): print(i,l['ini'],l['fin'],' '.join(f"{w['p']}{w['a']}" for w in l['palabras']))
