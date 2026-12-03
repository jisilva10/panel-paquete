"""construir.py qwen [sin-subs] → index.html + mezcla.wav (voz, música que se aparta, efectos de papel y el audio real del clip de Kujau en TV).
031. Los diarios de Hitler que escribió un vendedor."""
import json, re, subprocess, sys, unicodedata, os
MOTOR = sys.argv[1]
SIN_SUBS = 'sin-subs' in sys.argv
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
letra = W('letra'); firmaIn = letra - 0.35; firmaOut = min(firmaIn + 3.3, ini(3) + 0.2)
# Efectos «normales» (7-14), de papel: (archivo, segundo, volumen)
FX = [('whoosh-grave', 0.0, .55), ('papel-despliega', 0.8, .6),
      ('carton-pone', W('nueve') - .05, .55),
      ('papel-aletea', W('stuttgart') - .3, .5),
      ('papel-despliega', firmaIn - .1, .55),
      ('golpe-seco', W('golpeo'), .7), ('golpe-seco', W('mesa'), .7),
      ('whoosh-cine', ini(5) - .45, .55),
      ('carton-pone', W('verdaderos') - .05, .55),
      ('riser', W('brillaba') - 1.2, .4),
      ('golpe-grave', W('existia') + .55, .6),
      ('pop.wav', W('efe') - .05, .55),
      ('carton-pone', W('presos') - .05, .55),
      ('papel-aletea', W('galeria') - .1, .5)]
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura)).replace('__SINSUBS__', 'true' if SIN_SUBS else 'false')
open('index.html', 'w', encoding='utf8').write(h)
if SIN_SUBS: print('index.html sin subtítulos (para la portada)'); raise SystemExit
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f'[1:a]aresample=48000,atrim=12:{12+dura},asetpts=N/SR/TB,volume=0.32,afade=t=out:st={dura-2}:d=2[m0]',
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
# Audio original del clip real, bajito (≈35 %): el estudio de TV de 1985 mientras Kujau firma.
CLIPS_AUDIO = [('material/pRd39N0sxTc.mp4', 224.3, firmaIn, firmaOut - firmaIn)]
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
print('listo', MOTOR, dura, 's ·', len(FX), 'efectos · firma', round(firmaIn, 2), round(firmaOut, 2))
