import re
s=open('construir.py',encoding='utf8').read()
a=s.index("FX = ["); b=s.index("dura = T['dura']")
s=s[:a]+"""FX = [('golpe-seco', W('rompe'), .7), ('papel-swish', W('cuarto'), .6), ('whoosh-grave', W('abajo') - .4, .45),
      ('carton-cae', W('cerraban') + .3, .7), ('whoosh-cine', W('cabian') - .6, .45), ('pop.wav', W('pared', 2), .5)]
"""+s[b:]
s=s.replace("'historia.mp3'","'suspenso.mp3'").replace("volume=0.32,","volume=0.20,volume=0:enable='between(t,{ini[7]-0.55},{ini[7]+0.02})',")
s=re.sub(r"CLIPS_AUDIO = \[.*\]","CLIPS_AUDIO = []",s)
open('construir.py','w',encoding='utf8').write(s)
