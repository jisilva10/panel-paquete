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
_b = open(f'tiempos-{MOTOR}.json', 'rb').read()
try: T = json.loads(_b.decode('utf8'))
except UnicodeDecodeError: T = json.loads(_b.decode('cp1252'))  # voces.py lo escribe con la codificación de Windows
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
# 019 · la ola de melaza: efectos atados a palabras (hoja de papel que pasa = papel-swish)
HOJ = [[l for l in T['lineas']][1]['ini']-0.12, [l for l in T['lineas']][4]['ini']-0.12, [l for l in T['lineas']][6]['ini']-0.12, [l for l in T['lineas']][8]['ini']-0.12, [l for l in T['lineas']][9]['ini']-0.12]
FX = [('papel-despliega', 0.0, .6), ('subdrop', 0.15, .5), ('whoosh-grave', 0.3, .5), ('carton-pone', W('ocho') - .15, .55), ('pop.wav', W('agua') - .05, .6),
      *[('papel-swish', h - .35, .75) for h in HOJ], *[('papel-aletea', h + .05, .35) for h in HOJ],
      ('carton-pone', W('enero') - .05, .6), ('pop.wav', W('tanque') - .05, .45), ('pop.wav', W('melaza') + .1, .55),
      ('riser', W('reventó') - 1.4, .45), ('golpe-seco', W('reventó'), .85), ('metal', W('reventó') + .03, .7), ('metal', W('reventó') + .25, .45), ('whoosh-grave', W('reventó') + .1, .6), ('subdrop', W('reventó') + .05, .6),
      ('pop.wav', W('cincuenta'), .5), ('carton-cae', W('casas'), .6), ('carton-cae', W('caballos'), .55), ('metal', W('rieles'), .55), ('carton-pone', W('rieles') + .1, .5),
      ('golpe-grave', W('veintiuna'), .35),
      ('carton-pone', W('empresa') - .2, .5), ('pop.wav', W('bomba'), .55), ('pop.wav', W('anarquistas'), .45), ('pop.wav', W('anarquistas') + .15, .4), ('whoosh-corto', W('explotar') - .1, .45),
      ('papel-aletea', W('juicio') + .1, .45), ('pop.wav', W('años') - .05, .5), ('papel-despliega', W('otra') - .1, .6),
      ('pop.wav', W('goteaba'), .35), ('pop.wav', W('goteaba') + .35, .3), ('papel-swish', W('pintado'), .5), ('pop.wav', W('marrón') + .05, .5),
      ('carton-pone', W('nunca') - .1, .5), ('golpe-seco', W('agua', 2), .5), ('carton-pone', W('tesorero') - .2, .5), ('papel-swish', W('ingeniería') - .3, .45), ('pop.wav', W('ingeniería'), .4), ('pop.wav', W('ingeniería') + .12, .4),
      ('golpe-seco', W('pagó'), .75), ('pop.wav', W('seiscientos'), .45), ('pop.wav', W('seiscientos') + .18, .45), ('pop.wav', W('seiscientos') + .36, .45), ('pop.wav', W('seiscientos') + .54, .4),
      ('carton-pone', W('calor') - .2, .5), ('papel-aletea', W('olía'), .35)]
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
CLIPS_AUDIO = []  # 1919: no hay película del desastre, solo fotos (audio_real = no)
for (arch, desde, entra, largo) in CLIPS_AUDIO:
    if not os.path.exists(arch) or largo <= 0: continue
    k = sum(1 for x in ins if x == "-i")
    ins += ['-ss', str(desde), '-t', str(round(largo, 2)), '-i', arch]
    f.append(f'[{k}:a]aresample=48000,volume=0.55,adelay={int(entra*1000)}|{int(entra*1000)},afade=t=in:st={entra}:d=0.3,afade=t=out:st={entra+largo-0.4}:d=0.4[c{k}]'); mix.append(f'[c{k}]')
for i, (n, a, v) in enumerate(FX):
    k = sum(1 for x in ins if x == '-i')
    ins += ['-i', S + (n if '.' in n else n + '.mp3')]
    f.append(f'[{k}:a]aresample=48000,volume={v},adelay={int(max(0,a)*1000)}|{int(max(0,a)*1000)}[f{i}]'); mix.append(f'[f{i}]')
f.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,atrim=0:{dura},loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-ar', '48000', 'mezcla.wav'], check=True)
print('listo', MOTOR, dura, 's ·', len(FX), 'efectos')
