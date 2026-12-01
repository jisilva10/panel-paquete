"""construir.py qwen → index.html + mezcla.wav (voz, música chistosa que se aparta, efectos de papel, audio del noticiero de 1947).
022. El falsificador que pintó para salvarse."""
import json, re, subprocess, sys, unicodedata, os
MOTOR = sys.argv[1]
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
# Nada de «braam» (JIS, 26/11/2026). Prueba de este video: música «chistosa».
S = os.path.join(_d, '.motor', 'sonidos') + os.sep; MUS = os.path.join(_d, '.motor', 'musica', 'chistosa.mp3')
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
tvIn = W('termina') - 0.1; tvOut = max(tvIn + 2.9, W('nazis') + 0.2)
visorIn = W('condenan') - 0.3; visorOut = max(visorIn + 2.0, W('muere') - 0.25)
FX = [('papel-despliega', 0.0, .7), ('golpe-seco', 0.32, .6), ('pop.wav', W('muerte') - .1, .5), ('papel-swish', W('pintando'), .6),
      ('whoosh-corto', W('holanda') - .35, .6), ('carton-pone', W('holanda') + .1, .6), ('pop.wav', W('criticos'), .4), ('pop.wav', W('desprecian') - .1, .5),
      ('whoosh-corto', W('venga') - .3, .5), ('papel-despliega', W('vermeer') - .15, .6), ('pop.wav', W('trescientos') - .1, .5),
      ('whoosh-corto', W('hornea') - .3, .5), ('metal', W('hornea') + .35, .45), ('papel-swish', W('viejos') - .2, .5), ('carton-pone', W('experto') - .3, .5), ('pop.wav', W('obra') - .05, .55),
      ('carton-pone', W('museo') - .1, .5), ('pop.wav', W('compra') + .1, .5),
      ('whoosh-grave', W('guerra') - .4, .5), ('pop.wav', W('guerra') - .1, .45), ('papel-despliega', W('goring') - .2, .6), ('papel-swish', W('falsos') - .2, .5), ('pop.wav', W('hitler') - .3, .45),
      ('pop.wav', W('ciento') - .1, .4), ('pop.wav', W('ciento') + .25, .4), ('pop.wav', W('siete') - .1, .4), ('pop.wav', W('verdad') - .1, .5),
      ('whoosh-cine', tvIn - .15, .55), ('carton-pone', tvOut - .1, .6), ('pop.wav', W('nazis') - .15, .45), ('golpe-grave', W('muerte', 2) - .1, .6),
      ('pop.wav', W('falso') - .05, .5), ('papel-aletea', W('nadie') - .1, .45),
      ('whoosh-corto', W('pinta') - .35, .5), ('papel-despliega', W('pinta') - .1, .55),
      ('pop.wav', W('traidor') - .1, .45), ('pop.wav', W('heroe'), .55), ('papel-aletea', W('heroe') + .2, .6), ('carton-cae', W('goring', 2) + .3, .55),
      ('whoosh-cine', visorIn - .1, .55), ('whoosh-corto', visorOut, .5), ('pop.wav', visorOut + .1, .5), ('whoosh-grave', W('muere'), .45), ('pop.wav', W('carcel') - .1, .4),
      ('carton-pone', W('encuesta') - .3, .55), ('carton-pone', W('segundo') - .2, .5), ('pop.wav', W('popular') - .15, .55), ('carton-pone', W('primer') - .2, .45)]
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura))
open('index.html', 'w', encoding='utf8').write(h)
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f'[1:a]aresample=48000,atrim=0:{dura},asetpts=N/SR/TB,volume=0.32,afade=t=out:st={dura-2}:d=2[m0]',
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
# Audio original del noticiero (Polygoon, 1947), bajito (≈35 %)
CLIPS_AUDIO = [('material/proceso.webm', 20.5, tvIn, tvOut - tvIn), ('material/proceso.webm', 93.6, visorIn, visorOut - visorIn + .3)]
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
print('listo', MOTOR, dura, 's · efectos', len(FX), '· tv', round(tvIn, 2), round(tvOut, 2), '· visor', round(visorIn, 2), round(visorOut, 2))
