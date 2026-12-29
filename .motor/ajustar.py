"""ajustar.py CARPETA MAX [t=largo ...] · recorta los silencios largos de la voz (voz-qwen.wav) a MAX segundos y mueve a la vez
los tiempos de las palabras y la boca. «t=largo» deja (o estira) en `largo` segundos el silencio que contiene el segundo t (del original).
Guarda el original en voz-orig.wav y tiempos-orig.json (siempre parte de ahí: se puede correr varias veces)."""
import json, os, shutil, sys, wave
import numpy as np
C, MAX = sys.argv[1], float(sys.argv[2]); ESP = [tuple(map(float, a.split('='))) for a in sys.argv[3:]]
p = lambda n: os.path.join(C, n)
for a, b in (('voz-qwen.wav', 'voz-orig.wav'), ('tiempos-qwen.json', 'tiempos-orig.json')):
    if not os.path.exists(p(b)): shutil.copy(p(a), p(b))
with wave.open(p('voz-orig.wav')) as w: sr, x = w.getframerate(), np.frombuffer(w.readframes(w.getnframes()), np.int16)
T = json.load(open(p('tiempos-orig.json'), encoding='utf8'))
n = int(sr * .01); env = np.array([np.abs(x[i:i + n].astype(float)).max() for i in range(0, len(x) - n, n)]) / 32768
sil, i = [], 0
while i < len(env):
    if env[i] < .012:
        j = i
        while j < len(env) and env[j] < .012: j += 1
        if j - i >= 12: sil.append((i / 100, j / 100))
        i = j
    else: i += 1
tr, mapa, pos, out = [], [(0, 0)], 0.0, 0.0
for a, b in sil:
    L = b - a; q = next((l for t, l in ESP if a <= t <= b), min(L, MAX)); fin = b >= len(env) / 100 - .02
    if fin: q = min(L, .5)
    if abs(q - L) < .01: continue
    m = a + min(L, q) / 2                       # se corta (o se rellena) en la mitad del silencio
    tr.append(x[int(pos * sr):int(m * sr)]); out += m - pos; mapa.append((m, out))
    if q > L: tr.append(np.zeros(int((q - L) * sr), np.int16)); out += q - L; pos = m
    else: pos = m + (L - q)
    mapa.append((pos, out))
tr.append(x[int(pos * sr):]); out += len(x) / sr - pos; mapa.append((len(x) / sr, out))
y = np.concatenate(tr); A, B = zip(*mapa); f = lambda t: round(float(np.interp(t, A, B)), 3)
with wave.open(p('voz-qwen.wav'), 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(y.tobytes())
for l in T['lineas']:
    l['ini'], l['fin'] = f(l['ini']), f(l['fin'])
    for w_ in l['palabras']:
        w_['a'] = f(w_['a'])
        if 'f' in w_: w_['f'] = f(w_['f'])
nd = round(len(y) / sr, 2); fps = T['fps']; inv = lambda t: float(np.interp(t, B, A)); bo = T['boca']
T['boca'] = [bo[min(len(bo) - 1, round(inv(k / fps) * fps))] for k in range(int(nd * fps) + 1)]
T['dura'] = nd; json.dump(T, open(p('tiempos-qwen.json'), 'w', encoding='utf8'), ensure_ascii=False)
print('dura', nd, '· silencios (original):', ' '.join(f'{a:.2f}-{b:.2f}' for a, b in sil))
