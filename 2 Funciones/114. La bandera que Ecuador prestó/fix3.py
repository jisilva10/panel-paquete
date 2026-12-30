def r(f,ps):
    s=open(f,encoding='utf8').read()
    for a,b in ps:
        assert s.count(a)>=1,(f,a); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
r('mundo.js',[
('M.bandv = W("bandera", 5)','M.bandv = W("bandera", 4)'),
('  h += P([[-2350, 1000], [-1980, 640]','  h += `<g transform="translate(420 0)">` + P([[-2350, 1000], [-1980, 640]'),
('[-1890, 662], [-1940, 694]], "#f6f1e4", 1.2, 2, 40);','[-1890, 662], [-1940, 694]], "#f6f1e4", 1.2, 2, 40) + `</g>`;'),
('<g transform="translate(-1690 806)">','<g transform="translate(-1590 962)">'),
('P([[-56, -28], [56, -28], [56, 26], [-56, 26]]','P([[-54, -25], [54, -25], [54, 24], [-54, 24]]'),
('font-size="32" fill="#b23a2a">JAPÓN</text><path d="M0 26 V94" stroke="#6a4a30" stroke-width="7"/>','font-size="29" fill="#b23a2a">JAPÓN</text>'),
('[-1330, 860, 700], [-1470, 850, 420]','[-1255, 850, 840], [-1475, 846, 400]'),
('P([[-62, -30], [62, -30], [62, 30], [-62, 30]]','P([[-68, -32], [68, -32], [68, 30], [-68, 30]]'),
('font-size="17" fill="${INK}">TRIBUNAL 1898','font-size="14" fill="${INK}">TRIBUNAL 1898'),
('[330, 716, 300],','[326, 716, 280],'),
])
r('pintar.js',[('ficha(E.absuelto, 1768, 356,','ficha(E.absuelto, 1846, 458,')])
s=open('construir.py',encoding='utf8').read()
a=s.index('FX = ['); b=s.index("dura = T['dura']")
s=s[:a]+"""FX = [('papel-swish', 0.15, .6), ('whoosh-cine', ini[2] - .7, .5), ('papel-despliega', W('compra') + .05, .7),
      ('subdrop', ini[5] - .3, .45), ('whoosh-grave', W('sale') - .1, .5), ('golpe-seco', W('venta') - .05, .75)]
"""+s[b:]
s=s.replace("'historia.mp3')","'suspenso.mp3')").replace("CLIPS_AUDIO = [('material/remolino.mp4', 0, W('remolino') + .2, 2.6)]","CLIPS_AUDIO = []")
# musica al 20 % y silencio total antes de «la venta de la bandera»
s=s.replace("volume=0.32,","volume=0.20,volume=0:enable='between(t,{SIL0},{SIL1})',")
s=s.replace("dura = T['dura']\n","dura = T['dura']\nSIL1 = round(W('venta') - .16, 3); SIL0 = round(SIL1 - .75, 3)   # «la» suena justo antes de «venta»\n",1)
open('construir.py','w',encoding='utf8').write(s)
