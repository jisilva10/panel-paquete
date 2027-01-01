"""construir.py qwen|ejemplo → index.html + mezcla.wav (voz, música que se aparta, efectos, audio real de los clips).
Plantilla «corte» (21/12/2026). Ejemplo: el lago Peigneur. En cada historia se cambian FX (efectos atados a palabras),
CLIPS_AUDIO (el audio original de los clips, si se usa) y la música/volumen según etiquetas.json.
Los fotogramas de cada clip van en clips/<nombre>/001.jpg, 002.jpg… (30 por segundo): este script los cuenta y se los pasa a la plantilla.
Con «ejemplo» usa tiempos-ejemplo.json y, si no hay voz, un silencio del mismo largo (sirve para probar la plantilla)."""
import json, re, subprocess, sys, unicodedata, os
MOTOR = sys.argv[1] if len(sys.argv) > 1 else 'qwen'
# Busca la carpeta .motor subiendo desde aquí (sirve en cualquier compu y a cualquier profundidad)
_d = os.path.abspath('.')
while not os.path.isdir(os.path.join(_d, '.motor')) and _d != os.path.dirname(_d): _d = os.path.dirname(_d)
# braam.mp3 ya no existe (JIS, 26/11/2026: «suena durísimo»). Nada de golpes de cine fuertes al final.
S = os.path.join(_d, '.motor', 'sonidos') + os.sep; MUS = os.path.join(_d, '.motor', 'musica', 'historia.mp3')
T = json.load(open(f'tiempos-{MOTOR}.json', encoding='utf8'))
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
PAL = [(norm(w['p']), w['a']) for l in T['lineas'] for w in l['palabras']]
def W(p, k=1):   # ojo: sin tildes, W('él') encuentra también «El» (01/01/2027)
    c = 0
    for n, a in PAL:
        if n == norm(p):
            c += 1
            if c == k: return a
    raise SystemExit(f'falta {p} #{k}')
ini = [l['ini'] for l in T['lineas']]   # cuándo empieza cada frase = cuándo la cámara llega a esa parada

# (archivo, segundo, volumen) · un whoosh suave en cada viaje de la cámara, y los golpes en sus palabras
FX = [('papel-despliega', 0.0, .6), ('whoosh-grave', W('hueco') + .2, .45),
      ('whoosh-corto', ini[1] - .7, .4), ('papel-despliega', ini[1] + .6, .65),
      ('whoosh-cine', W('baja', 1) - .2, .45), ('metal', W('baja', 2), .35), ('metal', W('baja', 3), .35),
      ('riser', W('rompe') - 1.4, .4), ('golpe-seco', W('rompe'), .8), ('subdrop', W('rompe') + .1, .6),
      ('whoosh-cine', ini[5] - .7, .5), ('papel-despliega', W('remolino') + .2, .6),
      ('carton-cae', W('plataforma', 2), .55), ('pop.wav', W('barcazas'), .4), ('pop.wav', W('barcazas') + .3, .35),
      ('carton-cae', W('pedazo'), .6), ('whoosh-corto', ini[7] - .7, .45), ('pop.wav', W('vivos'), .5),
      ('whoosh-corto', ini[8] - .7, .4), ('whoosh-corto', ini[9] - .7, .45), ('papel-aletea', ini[10] - .7, .45),
      ('whoosh-grave', ini[11] - .1, .4), ('pop.wav', W('nueve') + .1, .4), ('pop.wav', W('nueve') + .4, .35), ('pop.wav', W('nueve') + .7, .35)]
dura = T['dura']
clips = {d: len([f for f in os.listdir(os.path.join('clips', d)) if f.endswith('.jpg')])
         for d in sorted(os.listdir('clips')) if os.path.isdir(os.path.join('clips', d))} if os.path.isdir('clips') else {}
# Placa de la serie o texto del gancho (etiquetas.json: serie, episodio, texto_gancho): la dibuja apertura() en la plantilla
try: _e = json.load(open('etiquetas.json', encoding='utf8'))
except OSError: _e = {}
APERTURA = {k: _e.get(k) for k in ('serie', 'episodio', 'texto_gancho')}
h = (open('plantilla.html', encoding='utf8').read().replace('__TIEMPOS__', json.dumps(T, ensure_ascii=False))
     .replace('__APERTURA__', json.dumps(APERTURA, ensure_ascii=False)).replace('__CLIPS__', json.dumps(clips)).replace('__DURA__', str(dura)))
open('index.html', 'w', encoding='utf8').write(h)
voz = f'voz-{MOTOR}.wav'
if not os.path.exists(voz):
    if MOTOR != 'ejemplo': raise SystemExit(f'falta {voz}')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', str(dura), voz], check=True)
# La música sin el silencio de sus puntas y pegada consigo misma: suspenso.mp3 trae 3,5 s mudos al final y dejaba un hueco (31/12/2026)
_q = 'silenceremove=start_periods=1:start_threshold=-50dB'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', MUS, '-filter_complex',
                f'[0:a]{_q},areverse,{_q},areverse,aresample=48000,asplit=3[a][b][c];[a][b]acrossfade=d=1.5[ab];[ab][c]acrossfade=d=1.5[m]', '-map', '[m]', 'musica.wav'], check=True)
ins = ['-i', voz, '-stream_loop', '-1', '-i', 'musica.wav']
f = ['[0:a]aresample=48000,apad,pan=stereo|c0=c0|c1=c0,asplit=2[voz][llave]',
     f'[1:a]aresample=48000,atrim=12:{12+dura},asetpts=N/SR/TB,volume=0.32,afade=t=out:st={dura-2}:d=2[m0]',
     '[m0][llave]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]']
mix = ['[voz]', '[mus]']
# Audio original de los clips reales: (archivo, desde qué segundo del original, en qué segundo entra, cuánto dura). Si el archivo no está, se salta.
CLIPS_AUDIO = [('material/remolino.mp4', 0, W('remolino') + .2, 2.6)]
for (arch, desde, entra, largo) in CLIPS_AUDIO:
    if not os.path.exists(arch) or largo <= 0: continue
    k = sum(1 for x in ins if x == "-i")
    ins += ['-ss', str(desde), '-t', str(round(largo, 2)), '-i', arch]
    f.append(f'[{k}:a]aresample=48000,volume=0.35,adelay={int(entra*1000)}|{int(entra*1000)},afade=t=in:st={entra}:d=0.3,afade=t=out:st={entra+largo-0.4}:d=0.4[c{k}]'); mix.append(f'[c{k}]')
# cada efecto se corta a 2,5 s: papel-aletea.mp3 dura 54 s y seguía sonando hasta el final (29/12/2026)
for i, (n, a, v) in enumerate(FX):
    k = sum(1 for x in ins if x == '-i')
    ins += ['-i', S + (n if '.' in n else n + '.mp3')]
    f.append(f'[{k}:a]aresample=48000,atrim=0:2.5,afade=t=out:st=1.9:d=0.6,volume={v},adelay={int(max(0,a)*1000)}|{int(max(0,a)*1000)}[f{i}]'); mix.append(f'[f{i}]')
f.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,atrim=0:{dura},loudnorm=I=-14:TP=-1.5[out]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[out]', '-ar', '48000', 'mezcla.wav'], check=True)
print('listo', MOTOR, dura, 's · clips', clips)
