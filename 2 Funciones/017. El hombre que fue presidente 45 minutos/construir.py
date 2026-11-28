"""construir.py qwen → index.html + mezcla.wav (voz, música que se aparta, efectos de papel).
017 · Lascuráin. Prueba «silencio»: todo calla 0,5 s antes de «renuncia» (el giro). La película de 1913 es muda: sin audio real."""
import json, re, subprocess, sys, unicodedata, os
MOTOR = sys.argv[1]
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
S = os.path.join(_d, '.motor', 'sonidos') + os.sep; MUS = os.path.join(_d, '.motor', 'musica', 'historia.mp3')
T = json.load(open(f'tiempos-{MOTOR}.json', encoding='cp1252'))  # voces.py lo escribe en cp1252 en Windows
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
PAL = [(norm(w['p']), w['a']) for l in T['lineas'] for w in l['palabras']]
def W(p, k=1):
    c = 0
    for n, a in PAL:
        if n == norm(p):
            c += 1
            if c == k: return a
    raise SystemExit(f'falta {p} #{k}')
R2 = W('renuncia', 2)
SIL = (R2 - 0.55, R2)          # el silencio antes del giro
# (archivo, segundo, volumen) · 13 efectos
FX = [('papel-despliega', 0.0, .7), ('pop.wav', W('minutos') + .05, .55), ('whoosh-corto', W('febrero') - .4, .55),
      ('golpe-grave', W('canonazos') - .05, .75), ('whoosh-cine', W('canonazos') - .4, .5),
      ('carton-pone', W('huerta') - .25, .6), ('metal', W('traiciona') - .05, .6), ('carton-pone', W('embajador') - .25, .55),
      ('papel-aletea', W('renuncia') - .1, .6), ('carton-pone', W('jura') - .1, .6),
      ('papel-swish', R2 + .02, .7), ('whoosh-grave', W('tres') - .3, .5), ('papel-despliega', W('asesinados') - .35, .6),
      ('pop.wav', W('minutos', 2) + .05, .5)]
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura))
open('index.html', 'w', encoding='utf8').write(h)
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f"[1:a]aresample=48000,atrim=12:{12+dura},asetpts=N/SR/TB,volume='if(between(t,{SIL[0]:.2f},{SIL[1]:.2f}),0,0.32)':eval=frame,afade=t=out:st={dura-2}:d=2[m0]",
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
for i, (n, a, v) in enumerate(FX):
    k = sum(1 for x in ins if x == '-i')
    ins += ['-i', S + (n if '.' in n else n + '.mp3')]
    f.append(f'[{k}:a]aresample=48000,volume={v},adelay={int(max(0,a)*1000)}|{int(max(0,a)*1000)}[f{i}]'); mix.append(f'[f{i}]')
f.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,atrim=0:{dura},loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-ar', '48000', 'mezcla.wav'], check=True)
print('listo', MOTOR, dura, 's · silencio', round(SIL[0], 2), round(SIL[1], 2))
