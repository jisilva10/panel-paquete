"""construir.py qwen|edge  (ejemplo: la guerra de los emús; los clips de audio salen de material/movietone.mp4, cámbialos por los de cada historia)
construir.py edge|qwen → index.html + mezcla.wav (voz, música que se aparta, efectos, audio del noticiero)."""
import json, re, subprocess, sys, unicodedata
MOTOR = sys.argv[1]
import os
# Busca la carpeta .motor subiendo desde aquí (sirve en cualquier compu y a cualquier profundidad)
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
# braam.mp3 ya no existe (JIS, 26/11/2026: «suena durísimo»; salía al final de 001, 004, 005 y 006). Nada de golpes de cine fuertes al final.
S = os.path.join(_d, '.motor', 'sonidos') + os.sep; MUS = os.path.join(_d, '.motor', 'musica', 'historia.mp3')
T = json.load(open(f'tiempos-{MOTOR}.json'))
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
PAL = [(norm(w['p']), w['a']) for l in T['lineas'] for w in l['palabras']]
def W(p, k=1):
    c = 0
    for n, a in PAL:
        if n == norm(p):
            c += 1
            if c == k: return a
    raise SystemExit(f'falta {p} #{k}')
lin = lambda q: [l for l in T['lineas'] if l['quien'] == q][0]
clip1 = W('camion') - 0.1; clip2 = max(clip1 + 2.4, W('escalera') - 0.2); clipOut = min(clip2 + 3.0, W('cuatro') - 0.1)
tiara = W('vitrinas') - 0.4; collar = max(tiara + 2.0, W('ocho') - 0.1); vitOut = W('escapan') - 0.3
# (archivo, segundo, volumen) · 14 efectos (normales 7-14)
FX = [('papel-despliega', 0.0, .6), ('whoosh-corto', W('domingo') - .4, .5), ('papel-despliega', clip1 - .2, .6),
      ('carton-pone', W('cuatro') - .1, .6), ('metal', W('cortan'), .55), ('metal', W('cortan') + .3, .45),
      ('papel-aletea', W('vitrinas') - .8, .55), ('golpe-seco', W('vitrinas'), .6), ('pop.wav', W('ochenta') - .05, .5),
      ('whoosh-cine', W('escapan') - .3, .55), ('carton-cae', W('cae') + .05, .7), ('pop.wav', W('emperatriz') - .15, .45),
      ('whoosh-corto', W('camaras') - .4, .5), ('papel-aletea', W('contrasena') - .1, .55)]
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura))
open('index.html', 'w', encoding='utf8').write(h)
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f'[1:a]aresample=48000,atrim=12:{12+dura},asetpts=N/SR/TB,volume=0.32,afade=t=out:st={dura-2}:d=2[m0]',
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
# Audio original de los clips reales: (archivo, desde qué segundo del original, en qué segundo entra, cuánto dura).
# Ejemplo de los emús: el noticiero de 1932 en material/movietone.mp4. Si el archivo no está, se salta.
CLIPS_AUDIO = [('material/_TdntWRlBrg.mp4', 4.5, clip1, clip2 - clip1), ('material/_TdntWRlBrg.mp4', 14.3, clip2, clipOut - clip2)]  # France 24 trae la voz del periodista: sus clips van sin audio
for (arch, desde, entra, largo) in CLIPS_AUDIO:
    if not os.path.exists(arch) or largo <= 0: continue
    k = sum(1 for x in ins if x == "-i")
    ins += ['-ss', str(desde), '-t', str(round(largo, 2)), '-i', arch]
    f.append(f'[{k}:a]aresample=48000,volume=0.35,adelay={int(entra*1000)}|{int(entra*1000)},afade=t=in:st={entra}:d=0.3,afade=t=out:st={entra+largo-0.4}:d=0.4[c{k}]'); mix.append(f'[c{k}]')
for i, (n, a, v) in enumerate(FX):
    k = sum(1 for x in ins if x == '-i')
    ins += ['-i', S + (n if '.' in n else n + '.mp3')]
    f.append(f'[{k}:a]aresample=48000,volume={v},adelay={int(max(0,a)*1000)}|{int(max(0,a)*1000)}[f{i}]'); mix.append(f'[f{i}]')
f.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,atrim=0:{dura},loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-ar', '48000', 'mezcla.wav'], check=True)
print('listo', MOTOR, dura, 's · clips', round(clip1, 2), round(clip2, 2), round(clipOut, 2), round(tiara, 2), round(collar, 2), round(vitOut, 2), '· efectos', len(FX))
