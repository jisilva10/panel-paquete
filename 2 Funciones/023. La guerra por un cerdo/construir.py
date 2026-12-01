"""construir.py qwen → index.html + mezcla.wav (voz, música «historia» que se aparta, efectos de papel).
023. La guerra por un cerdo · audio real: no (el clip de la bandera solo trae la música de fondo del youtuber)."""
import json, re, subprocess, sys, unicodedata, os
MOTOR = sys.argv[1]
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
S = os.path.join(_d, '.motor', 'sonidos') + os.sep; MUS = os.path.join(_d, '.motor', 'musica', 'historia.mp3')
raw = open(f'tiempos-{MOTOR}.json', 'rb').read()
try: T = json.loads(raw.decode('utf8'))
except UnicodeDecodeError: T = json.loads(raw.decode('cp1252'))
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
PAL = [(norm(w['p']), w['a']) for l in T['lineas'] for w in l['palabras']]
def W(p, k=1):
    c = 0
    for n, a in PAL:
        if n == norm(p):
            c += 1
            if c == k: return a
    raise SystemExit(f'falta {p} #{k}')
ini = lambda k: T['lineas'][k - 1]['ini']
clipIn = W('compartiendo') - .15; clipOut = min(clipIn + 3.4, max(clipIn + 2.2, W('whisky') - .5))
# (archivo, segundo, volumen) — muchos efectos (15 o más)
FX = [('whoosh-grave', 0.0, .55), ('golpe-seco', 0.36, .75), ('carton-pone', W('estados') - .15, .6), ('carton-pone', W('inglaterra') - .15, .6),
      ('golpe-grave', W('guerra') - .05, .55),
      ('whoosh-corto', ini(2) - .25, .55), ('papel-despliega', ini(2) - .1, .65), ('pop.wav', W('vives') - .1, .5), ('papel-aletea', W('pelean') - .1, .6),
      ('whoosh-corto', ini(3) - .3, .55), ('carton-pone', ini(3) - .05, .6), ('pop.wav', W('huerta') - .2, .4), ('pop.wav', W('huerta'), .4),
      ('golpe-seco', W('disparas') - .02, .9), ('subdrop', W('disparas') + .05, .45),
      ('whoosh-corto', ini(4) - .25, .55), ('carton-pone', W('compania') - .2, .6), ('papel-swish', W('diez') - .1, .6), ('golpe-grave', W('cien') - .05, .6),
      ('metal', W('arrestarte') + .1, .6), ('carton-pone', W('arrestarte') + .1, .5),
      ('whoosh-corto', W('pais') - .3, .55), ('pop.wav', W('soldados', 1) - .2, .45), ('pop.wav', W('soldados', 1), .45), ('pop.wav', W('soldados', 1) + .2, .4),
      ('whoosh-grave', W('barcos') - .3, .6), ('papel-aletea', W('barcos') + .2, .5), ('riser', W('hombres') - 1.2, .35),
      ('pop.wav', W('sube'), .45), ('pop.wav', W('sube') + .25, .45), ('pop.wav', W('sube') + .5, .4),
      ('metal', W('canones') - .1, .5), ('metal', W('canones') + .15, .45), ('golpe-seco', W('canones') + .3, .6),
      ('whoosh-corto', W('almirante') - .3, .5), ('carton-pone', W('almirante') - .1, .6), ('golpe-grave', W('niega') - .05, .6), ('pop.wav', W('cerdo', 3) - .35, .5),
      ('whoosh-corto', W('quedan') - .3, .55), ('carton-pone', W('quedan') - .1, .55), ('golpe-seco', W('doce') - .05, .55),
      ('whoosh-cine', clipIn - .1, .5), ('papel-aletea', clipIn + .4, .45), ('whoosh-corto', clipOut - .3, .5),
      ('metal', W('whisky') + .02, .45), ('pop.wav', W('whisky') + .05, .5),
      ('whoosh-corto', ini(9) - .25, .55), ('carton-pone', W('emperador') - .2, .6), ('golpe-seco', W('alemania') + .1, .55),
      ('papel-aletea', W('isla', 3) - .1, .55), ('papel-despliega', W('isla', 3) + .5, .5),
      ('whoosh-grave', ini(10) - .2, .45), ('carton-pone', W('victima') - .3, .6), ('pop.wav', W('cerdo', 4) - .3, .45)]
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura))
open('index.html', 'w', encoding='utf8').write(h)
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f'[1:a]aresample=48000,atrim=12:{12+dura},asetpts=N/SR/TB,volume=0.32,afade=t=out:st={dura-2}:d=2[m0]',
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
for i, (n, a, v) in enumerate(FX):
    k = sum(1 for x in ins if x == '-i')
    ins += ['-i', S + (n if '.' in n else n + '.mp3')]
    f.append(f'[{k}:a]aresample=48000,volume={v},adelay={int(max(0,a)*1000)}|{int(max(0,a)*1000)}[f{i}]'); mix.append(f'[f{i}]')
f.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,atrim=0:{dura},loudnorm=I=-14:TP=-1.5,volume=1.1dB,alimiter=limit=0.84:level=false[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-ar', '48000', 'mezcla.wav'], check=True)
print('listo', MOTOR, dura, 's · efectos', len(FX), '· catalejo', round(clipIn, 2), round(clipOut, 2))
