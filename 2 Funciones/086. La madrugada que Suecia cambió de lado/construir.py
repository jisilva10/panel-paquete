"""construir.py qwen [sinsubs] → index.html + mezcla.wav (voz, música de suspenso que se aparta, efectos, audio del clip de AP).
086. La madrugada que Suecia cambió de lado."""
import json, re, subprocess, sys, unicodedata, os
MOTOR = sys.argv[1]
SINSUBS = len(sys.argv) > 2 and sys.argv[2] == 'sinsubs'
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
S = os.path.join(_d, '.motor', 'sonidos') + os.sep; MUS = os.path.join(_d, '.motor', 'musica', 'suspenso.mp3')
T = json.load(open(f'tiempos-{MOTOR}.json'))
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
PAL = [(norm(w['p']), w['a'], w['f']) for l in T['lineas'] for w in l['palabras']]
def W(p, k=1, fin=False):
    c = 0
    for n, a, f in PAL:
        if n == norm(p):
            c += 1
            if c == k: return f if fin else a
    raise SystemExit(f'falta {p} #{k}')
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura)).replace('__SINSUBS__', 'true' if SINSUBS else 'false')
open('index_portada.html' if SINSUBS else 'index.html', 'w', encoding='utf8').write(h)
if SINSUBS: print('index_portada.html listo'); sys.exit()
clipIn = W('cinta') + 0.25
# silencio: todo calla 0,5 s antes de «Pero el lunes hubo menos choques» (giro 2)
sil_a = W('desastre', fin=True) + 0.02; sil_b = W('pero', 2) - 0.02
# (archivo, segundo, volumen) — 14 efectos
FX = [('papel-despliega', 0.0, .5), ('carton-pone', W('no') - .05, .7),
      ('whoosh-corto', W('suecia') - .1, .55), ('papel-swish', W('entonces') - .1, .6),
      ('golpe-seco', W('igual') - .02, .75), ('whoosh-corto', W('pintan') - .1, .55),
      ('papel-despliega', clipIn - .3, .6), ('whoosh-grave', W('domingo') - .1, .55),
      ('metal', W('cuatro') - .02, .6), ('papel-swish', W('cruzan') - .05, .55),
      ('metal', W('cinco', 2) - .02, .6), ('whoosh-corto', W('todos', 3) - .1, .5),
      ('carton-pone', W('menos') - .08, .7), ('golpe-grave', W('chocaban'), .7)]
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f"[1:a]aresample=48000,atrim=0:{dura},asetpts=N/SR/TB,volume=0.32,volume=enable='between(t,{sil_a:.2f},{sil_b:.2f})':volume=0,afade=t=out:st={dura-2}:d=2[m0]",
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
# audio original del clip de AP (bajito, ≈35 %)
CLIPS_AUDIO = [('material/ap.mp4', 80.6, clipIn, 4.15)]
for (arch, desde, entra, largo) in CLIPS_AUDIO:
    if not os.path.exists(arch): continue
    k = sum(1 for x in ins if x == '-i')
    ins += ['-ss', str(desde), '-t', str(round(largo, 2)), '-i', arch]
    f.append(f'[{k}:a]aresample=48000,volume=0.35,adelay={int(entra*1000)}|{int(entra*1000)},afade=t=in:st={entra}:d=0.3,afade=t=out:st={entra+largo-0.4}:d=0.4[c{k}]'); mix.append(f'[c{k}]')
for i, (n, a, v) in enumerate(FX):
    k = sum(1 for x in ins if x == '-i')
    ins += ['-i', S + (n if '.' in n else n + '.mp3')]
    f.append(f'[{k}:a]aresample=48000,volume={v},adelay={int(max(0,a)*1000)}|{int(max(0,a)*1000)}[f{i}]'); mix.append(f'[f{i}]')
f.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,atrim=0:{dura},loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-ar', '48000', 'mezcla.wav'], check=True)
print('listo', MOTOR, dura, 's · clip', round(clipIn, 2), '· silencio', round(sil_a, 2), round(sil_b, 2), '· efectos', len(FX))
