"""construir.py qwen [sin-subs] → index.html + mezcla.wav (voz, música épica baja que se aparta, 6 efectos; sin audio real).
074. La escuela que cerró por un ataque de risa."""
import json, os, re, subprocess, sys, unicodedata
MOTOR = sys.argv[1]
SIN_SUBS = 'sin-subs' in sys.argv
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
S = os.path.join(_d, '.motor', 'sonidos') + os.sep; MUS = os.path.join(_d, '.motor', 'musica', 'epica.mp3')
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
# efectos: pocos (≤6)
FX = [('whoosh-cine', W('tanganica') - 0.25, .5), ('whoosh-cine', W('internado') - 0.25, .45),
      ('carton-pone', W('cierran') - 0.05, .75), ('pop.wav', W('doscientas') - 0.1, .55),
      ('golpe-grave', W('histeria') - 0.02, .55), ('carton-pone', W('chiste') - 0.05, .7)]
dura = T['dura']
h = open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False)).replace('__DURA__', str(dura)).replace('__SINSUBS__', 'true' if SIN_SUBS else 'false')
open('index.html', 'w', encoding='utf8').write(h)
if SIN_SUBS: print('index sin subtítulos'); sys.exit()
ins = ['-i', f'voz-{MOTOR}.wav', '-stream_loop', '-1', '-i', MUS]
f = ['[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f'[1:a]aresample=48000,atrim=0:{dura},asetpts=N/SR/TB,volume=0.20,afade=t=in:st=0:d=0.6,afade=t=out:st={dura-2}:d=2[m0]',
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
for i, (n, a, v) in enumerate(FX):
    k = sum(1 for x in ins if x == '-i')
    ins += ['-i', S + (n if '.' in n else n + '.mp3')]
    f.append(f'[{k}:a]aresample=48000,volume={v},adelay={int(max(0,a)*1000)}|{int(max(0,a)*1000)}[f{i}]'); mix.append(f'[f{i}]')
LUFS = float(os.environ.get('LUFS', '-12.8'))
f.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,atrim=0:{dura},loudnorm=I={LUFS}:TP=-1.5[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-ar', '48000', 'mezcla.wav'], check=True)
print('listo', MOTOR, dura, 's')
