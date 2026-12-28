"""El nicho Ecuador (JIS): 4 de los 5 videos del día son de Ecuador y 1 es abierto (28/12/2026; antes, 2 de 3).
Los temas y el registro de los usados viven en «1 Historias/ecuador.md». Este script reparte los cupos, rota las
categorías, marca lo usado y mide Ecuador contra lo demás. No toca ninguna palanca (ni el gancho).

  python .motor/ecuador.py --dia AAAA-MM-DD --video K      → qué le toca a ese video y los temas libres de su categoría
  python .motor/ecuador.py --usar ID --dia D --video K     → marca el tema como usado (apenas se elige)
  python .motor/ecuador.py --soltar ID                     → lo deja libre otra vez (no se pudo verificar o no se hizo)
  python .motor/ecuador.py --agregar CAT "**Título** · …"  → agrega un tema y dice su ID (p. ej. una noticia de hoy)
  python .motor/ecuador.py --estado                        → cuántos libres y usados hay por categoría
  python .motor/ecuador.py --medir [--guardar]             → vistas y % visto, Ecuador contra lo demás («3 Publicado/ecuador.md»)
"""
import datetime, json, os, re, statistics, sys, urllib.request
try: sys.stdout.reconfigure(encoding='utf-8', errors='replace')
except Exception: pass

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BANCO = os.path.join(RAIZ, '1 Historias', 'ecuador.md')
FUN = os.path.join(RAIZ, '2 Funciones')
DESDE = '2026-12-29'      # primer día con la regla (los anteriores ya estaban hechos)
CINCO = '2026-12-31'      # desde este día la rutina hace 5 videos (JIS, 28/12/2026); antes, 3
SOLO_IG_YT = (4, 5)       # estos no van a TikTok: solo admite 5 borradores pendientes en 24 h
CUPO_MUNDO = None         # None = el cupo que no es de Ecuador rota; un número = siempre ese video
MIN_LIBRES = 5
MIN_EC, MIN_MUNDO = 12, 6  # videos con 48 h antes de sacar una conclusión
# El orden manda solo cuando dos categorías llevan lo mismo sin salir
CATS = {'NOT': 'noticias actuales', 'COM': 'comidas', 'LEY': 'leyendas y misterios', 'MAR': 'marcas y tiendas',
        'FIE': 'fiestas y costumbres', 'POL': 'política con historia', 'PER': 'personas', 'LUG': 'lugares',
        'JER': 'jerga y curiosidades', 'HIS': 'historia', 'ANT': 'cosas antiguas'}
LINEA = re.compile(r'^- \[( |x)\] (([A-Z]{3})-(\d+)) · (.*?)(?: → (\d{4}-\d\d-\d\d) video (\d))?\s*$')


def temas():
    out = []
    for l in open(BANCO, encoding='utf8'):
        m = LINEA.match(l)
        if m: out.append(dict(usado=m[1] == 'x', id=m[2], cat=m[3], n=int(m[4]), texto=m[5], dia=m[6], video=m[7] and int(m[7])))
    return out


def cupos(dia):
    return tuple(range(1, 6 if dia >= CINCO else 4))


def cupo_mundo(dia):
    return CUPO_MUNDO or datetime.date.fromisoformat(dia).toordinal() % len(cupos(dia)) + 1


def cupos_ec(dia):
    return [k for k in cupos(dia) if k != cupo_mundo(dia)]


def reparto(dia, k):
    """(nicho, categoría) del video k de ese día. Solo mira días anteriores: varias sesiones a la vez no toman la misma."""
    if dia < DESDE or k == cupo_mundo(dia): return 'mundo', None
    ts = temas()
    ult = {c: max([t['dia'] for t in ts if t['cat'] == c and t['dia'] and t['dia'] < dia], default='') for c in CATS}
    libres = {t['cat'] for t in ts if not t['usado'] or t['dia'] == dia}
    orden = sorted([c for c in CATS if c in libres or c == 'NOT'], key=lambda c: ult[c])   # sorted respeta el orden de CATS
    return 'ecuador', orden[cupos_ec(dia).index(k)]


def informe(dia, k):
    nicho, cat = reparto(dia, k)
    if nicho == 'mundo':
        if dia < DESDE: return [f'  Ese día es anterior a la regla de Ecuador ({DESDE}): como siempre.']
        return ['  **nicho=mundo**: el video abierto: del 01/01/2027 hasta el episodio 10, la serie «Latinoamérica increíble»; antes y después, la mejor historia de cualquier tema (si sale una de Ecuador, corrige nicho y categoria_ec).']
    ts = temas()
    o = [f'  **nicho=ecuador · categoria_ec={CATS[cat]}** ({cat})']
    ya = [t for t in ts if t['dia'] == dia and t['video'] == k]
    if ya: return o + [f"  Ya elegido para este video: {t['id']} · {t['texto']}" for t in ya]
    libres = [t for t in ts if t['cat'] == cat and not t['usado']]
    o += [f"  - {t['id']} · {t['texto']}" for t in libres]
    if len(libres) < MIN_LIBRES: o.append(f'  ⚠️ quedan {len(libres)} libres en {cat}: agrega 5 temas nuevos con --agregar antes de seguir')
    o.append('  Otra categoría solo por una noticia fuerte de hoy o una fecha (31/12, carnaval…), y nunca la de otro video de Ecuador del día.')
    o.append('  Al elegir: ya_hecho.py, dos fuentes, y después --usar ID --dia D --video K.')
    return o


def cambiar(id_, hacer):
    ls = open(BANCO, encoding='utf8').read().split('\n')
    for i, l in enumerate(ls):
        m = LINEA.match(l)
        if m and m[2] == id_:
            ls[i] = hacer(m)
            open(BANCO, 'w', encoding='utf8', newline='\n').write('\n'.join(ls))
            print(ls[i]); return
    sys.exit(f'No existe {id_} en 1 Historias/ecuador.md')


def usar(id_, dia, k):
    datetime.date.fromisoformat(dia)
    if k not in cupos(dia): sys.exit(f'--video tiene que ser de 1 a {len(cupos(dia))}')
    def hacer(m):
        if m[1] == 'x' and (m[6], m[7]) != (dia, str(k)): sys.exit(f'{id_} ya se usó: {m[6]} video {m[7]}. Elige otro.')
        return f'- [x] {m[2]} · {m[5]} → {dia} video {k}'
    otro = [t for t in temas() if t['dia'] == dia and t['video'] != k and t['cat'] == id_[:3]]
    if otro: sys.exit(f"Otro video de Ecuador de ese día ya es de la misma categoría ({otro[0]['id']}). Elige otra.")
    cambiar(id_, hacer)


def agregar(cat, texto):
    if cat not in CATS: sys.exit('Categorías: ' + ', '.join(CATS))
    texto = ' '.join(texto.split())
    n = max([t['n'] for t in temas() if t['cat'] == cat and t['n'] < 90 or t['cat'] == cat and t['n'] > 99], default=0) + 1
    if n == 90: n = 100      # 90-99: los contados antes de la prueba
    ls = open(BANCO, encoding='utf8').read().split('\n')
    ini = next(i for i, l in enumerate(ls) if l.startswith(f'## {cat} · '))
    fin = next((i for i in range(ini + 1, len(ls)) if ls[i].startswith('## ')), len(ls))
    while not ls[fin - 1].strip(): fin -= 1
    ls.insert(fin, f'- [ ] {cat}-{n:02d} · {texto}')
    open(BANCO, 'w', encoding='utf8', newline='\n').write('\n'.join(ls))
    print(ls[fin])


def estado():
    ts = temas()
    for c, nombre in CATS.items():
        l = [t for t in ts if t['cat'] == c]
        u = [t for t in l if t['usado']]
        print(f"{c} {nombre}: {len(l) - len(u)} libres · {len(u)} usados · último {max([t['dia'] for t in u if t['dia']], default='nunca')}")
    print(f"Total: {sum(not t['usado'] for t in ts)} libres")


# ── medir ─────────────────────────────────────────────────────────────────────
def leer(f, d=''):
    try: return open(os.path.join(RAIZ, 'panel', '.secretos', f), encoding='utf8').read().strip()
    except OSError: return d


def panel():
    url = leer('url.txt', 'https://funciones-panel.vercel.app').rstrip('/')
    req = urllib.request.Request(url + '/api/resumen', headers={'Authorization': 'Bearer ' + leer('mac.txt')})
    with urllib.request.urlopen(req, timeout=60) as r: return json.load(r).get('piezas', [])


def med(xs):
    xs = [x for x in xs if x is not None]
    return (statistics.median(xs) if xs else None), len(xs)


CAMPOS = [('Vistas TikTok', lambda p: (p.get('tiktok') or {}).get('vistas')),
          ('Vistas Instagram', lambda p: (p.get('instagram') or {}).get('vistas')),
          ('Vistas YouTube', lambda p: (p.get('youtube') or {}).get('vistas')),
          ('% visto (Instagram)', lambda p: p['retencion'] * 100 if p.get('retencion') else None)]


def celda(nombre, xs):
    m, n = med(xs)
    if m is None: return '—'
    return (f'{m:.1f} %' if nombre.startswith('%') else f'{m:,.0f}'.replace(',', '.')) + f' ({n})'


def tabla(titulo, grupos):
    o = ['', f'## {titulo}', '', '| Grupo | Videos | ' + ' | '.join(c for c, _ in CAMPOS) + ' |', '|---' * (len(CAMPOS) + 2) + '|']
    for g, ps in grupos:
        o.append(f'| {g} | {len(ps)} | ' + ' | '.join(celda(c, [f(p) for p in ps]) for c, f in CAMPOS) + ' |')
    return o


def medir(piezas, ahora=None):
    ahora = ahora or datetime.datetime.now(datetime.timezone.utc)
    por = {p['pieza']: p for p in piezas if p.get('fecha')}
    hechos, listos, antes = [], [], []
    for n in sorted(os.listdir(FUN)):
        try: e = json.load(open(os.path.join(FUN, n, 'etiquetas.json'), encoding='utf8'))
        except (OSError, ValueError): continue
        nicho, dia, p = e.get('nicho') or 'mundo', e.get('dia') or '', por.get(n)
        maduro = p and (ahora - datetime.datetime.fromisoformat(p['fecha'].replace('Z', '+00:00'))).total_seconds() > 48 * 3600
        if dia >= DESDE:
            hechos.append((nicho, e))
            if maduro: listos.append((nicho, e, p))
        elif maduro: antes.append((nicho, e, p))
    de = lambda l, x: [p for n, _, p in l if n == x]
    ec, mu = de(listos, 'ecuador'), de(listos, 'mundo')
    o = [f'# Ecuador contra lo demás · {ahora.astimezone():%Y-%m-%d %H:%M}', '',
         f'Videos con día de salida desde el {DESDE} y 48 h o más publicados. Medianas; entre paréntesis, cuántos videos tienen ese dato.',
         'Las vistas son las acumuladas al leer el panel (no congeladas a las 48 h); por eso solo se comparan videos de las mismas fechas.',
         'El % visto es tiempo medio / duración en Instagram: TikTok y YouTube no lo entregan al panel.',
         f"Hechos: {sum(n == 'ecuador' for n, _ in hechos)} de Ecuador y {sum(n == 'mundo' for n, _ in hechos)} de lo demás; con 48 h: {len(ec)} y {len(mu)}."]
    o += tabla('Desde la prueba', [('Ecuador', ec), ('No Ecuador', mu)])
    o += ['', '## Lectura', '']
    n_ig = lambda ps: min(med([f(p) for p in ps])[1] for c, f in CAMPOS if 'Instagram' in c) if ps else 0
    if n_ig(ec) < MIN_EC or n_ig(mu) < MIN_MUNDO:
        o.append(f'Todavía sin conclusión: hacen falta {MIN_EC} de Ecuador y {MIN_MUNDO} de lo demás con números de Instagram (hay {n_ig(ec)} y {n_ig(mu)}).')
    else:
        for c, f in CAMPOS:
            (a, na), (b, nb) = med([f(p) for p in ec]), med([f(p) for p in mu])
            if na < MIN_EC or nb < MIN_MUNDO or not b: o.append(f'- {c}: sin datos suficientes ({na} y {nb}).'); continue
            d = (a / b - 1) * 100
            o.append(f"- {c}: Ecuador {d:+.0f} % → {'gana Ecuador' if d >= 20 else 'gana lo demás' if d <= -20 else 'parejo (menos de 20 %)'}.")
    o += tabla('Por categoría de Ecuador (con menos de 3 videos no dice nada)',
               [(c, l) for c in CATS.values() if (l := [p for n, e, p in listos if n == 'ecuador' and e.get('categoria_ec') == c])])
    ganchos = sorted({e.get('gancho') or '—' for _, e, _ in listos})
    o += tabla('Por gancho y nicho (para no confundir el efecto del gancho con el de Ecuador)',
               [(f"{g} · {'Ecuador' if x == 'ecuador' else 'no Ecuador'}", l) for g in ganchos for x in ('ecuador', 'mundo')
                if (l := [p for n, e, p in listos if n == x and (e.get('gancho') or '—') == g])])
    o += tabla('Referencia: antes de la prueba (otras fechas, no se compara con lo de arriba)',
               [('Ecuador', de(antes, 'ecuador')), ('No Ecuador', de(antes, 'mundo'))])
    return '\n'.join(o) + '\n'


def main():
    a = sys.argv[1:]
    def arg(n, i=1):
        if n not in a or a.index(n) + i >= len(a): sys.exit(f'Falta el valor de {n}\n{__doc__}')
        return a[a.index(n) + i]
    if '--usar' in a: usar(arg('--usar'), arg('--dia'), int(arg('--video')))
    elif '--soltar' in a: cambiar(arg('--soltar'), lambda m: f'- [ ] {m[2]} · {m[5]}')
    elif '--agregar' in a: agregar(arg('--agregar'), arg('--agregar', 2))
    elif '--estado' in a: estado()
    elif '--medir' in a:
        t = medir(panel())
        print(t)
        if '--guardar' in a:
            open(os.path.join(RAIZ, '3 Publicado', 'ecuador.md'), 'w', encoding='utf8').write(t)
            print('→ 3 Publicado/ecuador.md')
    else: print('\n'.join(informe(arg('--dia'), int(arg('--video')))))


if __name__ == '__main__': main()
