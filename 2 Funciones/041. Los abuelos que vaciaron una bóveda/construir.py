"""construir.py qwen → index.html + mezcla.wav (voz, música de suspenso que se aparta, efectos, audio de los clips)."""
import json, re, subprocess, sys, unicodedata, os
MOTOR = sys.argv[1]
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
# Nada de braam ni golpes de cine fuertes al final (JIS, 26/11/2026).
S = os.path.join(_d, '.motor', 'sonidos') + os.sep
MUS = os.path.join(_d, '.motor', 'musica', 'suspenso.mp3')   # PRUEBA de este video: música de suspenso
try: T = json.load(open(f'tiempos-{MOTOR}.json', encoding='utf-8'))
except UnicodeDecodeError: T = json.load(open(f'tiempos-{MOTOR}.json', encoding='cp1252'))
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
PAL = [(norm(w['p']), w['a']) for l in T['lineas'] for w in l['palabras']]
def W(p, k=1):
    c = 0
    for n, a in PAL:
        if n == norm(p):
            c += 1
            if c == k: return a
    raise SystemExit(f'falta {p} #{k}')
# (archivo, segundo, volumen) — 13 efectos (normales 7-14)
FX = [('papel-despliega', 0.0, .6),
      ('whoosh-grave', W('londres') - .3, .5),
      ('whoosh-cine', W('boveda') - .45, .6),
      ('metal', W('taladro') + .2, .45),
      ('golpe-seco', W('viene'), .55),
      ('metal', W('atornillados') - .05, .55),
      ('golpe-seco', W('rompe'), .8), ('metal', W('rompe') + .05, .6),
      ('carton-pone', W('bomba', 2) - .2, .6),
      ('pop.wav', W('sesenta') - .1, .5),
      ('golpe-grave', W('abren', 2) - .1, .5),
      ('whoosh-cine', W('error') - .45, .55),
      ('carton-cae', W('cayeron') - .1, .7),
      ('papel-aletea', W('nunca') + .1, .5)]
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura))
open('index.html', 'w', encoding='utf8').write(h)
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f'[1:a]aresample=48000,atrim=0:{dura},asetpts=N/SR/TB,volume=0.32,afade=t=out:st={dura-2}:d=2[m0]',
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
# audio original de los clips al ~35 % (bajito): (archivo, desde, entra, dura)
CLIPS_AUDIO = [('material/cctv.mp4', 79, W('ascensor') - .2, 2.8), ('material/cctv.mp4', 152.5, W('tres') + .5, 2.8),
               ('material/boveda.mp4', 48.2, W('regresan') - .3, 2.6), ('material/boveda.mp4', 27, W('cajas', 2) - .6, 2.8)]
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
print('listo', MOTOR, dura, 's · efectos', len(FX))
