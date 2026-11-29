"""construir.py qwen → index.html + mezcla.wav (voz, música «historia» al 32 % que se aparta, efectos de papel, audio bajito de los clips de ANN).
020. El dedo que costó millones."""
import json, re, subprocess, sys, unicodedata, os
MOTOR = sys.argv[1]
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
# Nada de «braam» ni golpes de cine fuertes al final (JIS, 26/11/2026).
S = os.path.join(_d, '.motor', 'sonidos') + os.sep; MUS = os.path.join(_d, '.motor', 'musica', 'historia.mp3')
_raw = open(f'tiempos-{MOTOR}.json', 'rb').read()
try: T = json.loads(_raw.decode('utf8'))
except UnicodeDecodeError: T = json.loads(_raw.decode('cp1252'))  # voces.py lo escribe sin encoding en Windows
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
PAL = [(norm(w['p']), w['a']) for l in T['lineas'] for w in l['palabras']]
def W(p, k=1):
    c = 0
    for n, a in PAL:
        if n == norm(p):
            c += 1
            if c == k: return a
    raise SystemExit(f'falta {p} #{k}')
Lini = lambda i: T['lineas'][i]['ini']
dentroIn = W('escribe') - 0.15
canc = W('cancelarla')
# (archivo, segundo, volumen)
FX = [('papel-despliega', 0.0, .6), ('pop.wav', W('accion', 1) - .05, .45), ('golpe-seco', W('dedo'), .7), ('pop.wav', W('dedo') + .02, .5),
      ('whoosh-corto', W('venta') - .1, .45), ('pop.wav', W('cuarenta') - .05, .45), ('pop.wav', W('cuarenta') + .2, .4), ('pop.wav', W('cuarenta') + .4, .35),
      ('carton-pone', W('cuarenta') + .25, .7),
      ('whoosh-corto', Lini(1) + .1, .5), ('carton-pone', W('tokio') - .1, .6), ('pop.wav', W('nueva') - .1, .5), ('papel-despliega', W('bolsa', 1) - .2, .65),
      ('whoosh-corto', Lini(2) + .5, .45), ('whoosh-cine', dentroIn, .6), ('papel-swish', W('reves') - .05, .7), ('carton-pone', W('reves') + .35, .7),
      ('whoosh-grave', Lini(4) - .3, .5), ('carton-pone', W('catorce') - .15, .6), ('carton-pone', W('catorce') + .5, .6), ('golpe-seco', W('acepto'), .75),
      ('papel-swish', canc - .3, .55), ('papel-swish', canc + .12, .5), ('papel-swish', canc + .54, .5), ('subdrop', W('sistema') - .1, .5), ('metal', W('falla'), .6), ('golpe-grave', W('falla') + .02, .5),
      ('whoosh-corto', Lini(6) - .1, .5), ('papel-aletea', W('pierden') - .1, .6), ('carton-pone', W('cuarenta', 2), .65), ('carton-pone', W('trescientos'), .6),
      ('whoosh-corto', Lini(7) + .3, .5), ('pop.wav', W('joven') - .1, .5), ('papel-aletea', W('gano') - .1, .6), ('carton-pone', W('dos', 3), .65),
      ('whoosh-corto', Lini(8) + .3, .5), ('carton-pone', W('tribunal') - .2, .6), ('golpe-seco', W('dijo') - .05, .6), ('metal', W('culpa'), .4), ('carton-pone', W('bolsa', 4) + .1, .6),
      ('pop.wav', W('dedo', 2) - .15, .5), ('pop.wav', W('bolsa', 5) - .15, .5)]
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura))
open('index.html', 'w', encoding='utf8').write(h)
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f'[1:a]aresample=48000,atrim=12:{12+dura},asetpts=N/SR/TB,volume=0.32,afade=t=out:st={dura-2}:d=2[m0]',
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
# Audio original de los clips de ANN, bajito (≈35 %): (archivo, desde, entra, largo)
ANN = 'material/yyiMYhRrgDk.mp4'
CLIPS_AUDIO = [(ANN, 10.9, W('sistema') - .1, Lini(6) + .5 - (W('sistema') - .1)), (ANN, 31.0, Lini(6), 2.4), (ANN, 41.6, W('tribunal') - .1, 2.2)]
for (arch, desde, entra, largo) in CLIPS_AUDIO:
    if not os.path.exists(arch) or largo <= 0: continue
    k = sum(1 for x in ins if x == '-i')
    ins += ['-ss', str(desde), '-t', str(round(largo, 2)), '-i', arch]
    f.append(f'[{k}:a]aresample=48000,volume=0.35,adelay={int(entra*1000)}|{int(entra*1000)},afade=t=in:st={entra}:d=0.3,afade=t=out:st={entra+largo-0.4}:d=0.4[c{k}]'); mix.append(f'[c{k}]')
for i, (n, a, v) in enumerate(FX):
    k = sum(1 for x in ins if x == '-i')
    ins += ['-i', S + (n if '.' in n else n + '.mp3')]
    f.append(f'[{k}:a]aresample=48000,volume={v},adelay={int(max(0,a)*1000)}|{int(max(0,a)*1000)}[f{i}]'); mix.append(f'[f{i}]')
f.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,atrim=0:{dura},loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-ar', '48000', 'mezcla.wav'], check=True)
print('listo', MOTOR, dura, 's ·', len(FX), 'efectos')
