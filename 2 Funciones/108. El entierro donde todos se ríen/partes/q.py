import sys
h=sys.argv[1]
s=open('partes/q.txt',encoding='utf8').read().replace('@@HORA@@',h).replace('@@GUION@@',open('guion.txt',encoding='utf8').read().strip())
open('que-se-hizo.txt','w',encoding='utf8').write(s)
