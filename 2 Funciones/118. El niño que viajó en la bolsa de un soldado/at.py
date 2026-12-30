import json,sys
T=json.load(open('tiempos-%s.json'%sys.argv[1],encoding='utf8'));o=[]
for l in T['lineas']:
    d=l['fin']-l['ini'];o+=[l['ini']+.3*d,l['ini']+.92*d]
print(','.join('%.2f'%x for x in [0.1]+o+[T['dura']-.2]))
