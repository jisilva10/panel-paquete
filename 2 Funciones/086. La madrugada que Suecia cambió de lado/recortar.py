"""Recorta las pausas internas largas (> MAX s) a MAX, corriendo los tiempos y la boca."""
import json, wave, numpy as np, shutil, os
MAX = 0.24
if not os.path.exists('voz-qwen.orig.wav'):
    shutil.copy('voz-qwen.wav', 'voz-qwen.orig.wav'); shutil.copy('tiempos-qwen.json', 'tiempos-qwen.orig.json')
T = json.load(open('tiempos-qwen.orig.json'))
w = wave.open('voz-qwen.orig.wav'); sr = w.getframerate(); ch = w.getnchannels(); sw = w.getsampwidth()
a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, ch); w.close()
cortes = []  # (desde, hasta) en segundos del original
for l in T['lineas']:
    ws = l['palabras']
    for i in range(len(ws) - 1):
        g = ws[i + 1]['a'] - ws[i]['f']
        if g > MAX + 0.06 and not ws[i]['p'].startswith('desastre'):
            mid = ws[i]['f'] + 0.12
            cortes.append((mid, mid + (g - MAX)))
def mover(t):
    d = 0
    for (x, y) in cortes:
        if t >= y: d += y - x
        elif t > x: d += t - x
    return t - d
keep = np.ones(len(a), bool)
for (x, y) in cortes: keep[int(x * sr):int(y * sr)] = False
a2 = a[keep]
o = wave.open('voz-qwen.wav', 'wb'); o.setnchannels(ch); o.setsampwidth(sw); o.setframerate(sr); o.writeframes(a2.tobytes()); o.close()
for l in T['lineas']:
    l['ini'] = mover(l['ini']); l['fin'] = mover(l['fin'])
    for p in l['palabras']: p['a'] = mover(p['a']); p['f'] = mover(p['f'])
fps = T['fps']; b = T['boca']
T['boca'] = [b[min(len(b) - 1, int(round(k / fps * 1)))] for k in range(0)]  # placeholder
nb = []
quitados = 0
for k in range(len(b)):
    t = k / fps
    if any(x <= t < y for (x, y) in cortes): continue
    nb.append(b[k])
T['boca'] = nb
T['dura'] = round(T['dura'] - sum(y - x for x, y in cortes), 2)
json.dump(T, open('tiempos-qwen.json', 'w'), ensure_ascii=False)
print('cortes', [(round(x, 2), round(y - x, 2)) for x, y in cortes], 'dura', T['dura'], 'wav', round(len(a2) / sr, 2))
