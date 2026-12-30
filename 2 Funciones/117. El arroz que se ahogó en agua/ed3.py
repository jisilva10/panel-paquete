import json,re
s=open('mundo.js',encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
r('2935 - Math.max(0, t - S[9] + 1) * 16','2990 - Math.max(0, t - S[9] + 1) * 8 - 170 * eIO(pr(t, S[10] - 0.5, S[10] + 1.3))')
r('(t) => [canX(t) - 6, 905, 330]','(t) => [canX(Math.min(t, S[10] - 0.5)) - 6, 905, 330]')
r('h += golpe("g3"','h += `<rect x="3007.4" y="980" width="9.2" height="54" fill="#7a5636" stroke="${INK}" stroke-width="1.6"/>`;\n  h += golpe("g3"')
open('mundo.js','w',encoding='utf8').write(s)
c=open('construir.py',encoding='utf8').read()
a=c.index('FX = ['); b=c.index("dura = T['dura']")
c=c[:a]+'''FX = [('papel-despliega', 0.0, .55), ('whoosh-cine', ini[1] + .5, .45), ('papel-aletea', W('plagas') - .4, .5),
      ('whoosh-grave', W('tapado') - .05, .6), ('golpe-seco', W('perdidas'), .6), ('carton-cae', W('tres') - .1, .55)]
# silencio total antes del giro: desde que acaba «crece» hasta «Tapado»
SIL = (W('tapado') - .60, W('tapado') - .06)
'''+c[b:]
c=c.replace("'historia.mp3'","'suspenso.mp3'").replace("volume=0.32,afade","volume=0.20,afade")
c=c.replace("release=400[mus]'","release=400,volume=0:enable=\\'between(t,{SIL[0]},{SIL[1]})\\'[mus]'").replace("'[m0][llave]","f'[m0][llave]")
c=re.sub(r"CLIPS_AUDIO = \[.*\]","CLIPS_AUDIO = []",c)
open('construir.py','w',encoding='utf8').write(c)
e=json.load(open('etiquetas.json',encoding='utf8'))
e.update(tipo='noticia/tendencia',epoca='esta semana',tono='serio con respeto',novedad='el valle arrocero entero, en corte, está servido en el plato hondo de un niño: la cámara entra por el plato y al final sale de él')
json.dump(e,open('etiquetas.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
