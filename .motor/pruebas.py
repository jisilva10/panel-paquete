"""Las dos pruebas que decidió JIS y empiezan el 01/01/2027. Se miden aparte de Ecuador contra lo demás (ecuador.py).
  SERIE   · «Latinoamérica increíble»: el video abierto del día (1 de 5) hasta el episodio 10, con «#N» en título y
            portada y siempre la misma placa de apertura.
  GANCHOS · de los 4 videos de Ecuador, 2 abren con «desenlace primero» y 2 con «frase identificable»; se alternan.

  python .motor/pruebas.py --dia AAAA-MM-DD --video K              → qué le toca a ese video
  python .motor/pruebas.py --revisar "2 Funciones/NNN. Título"     → ¿cumple? (antes de programar; falla = no se programa)
  python .motor/pruebas.py --anotar "NNN. Título" campo=valor …    → número leído a mano: seguidores_ig, seguidores_yt,
                                                                      vistos_yt (%), retencion3s_ig (%)
  python .motor/pruebas.py --medir [--guardar]                     → «3 Publicado/pruebas-enero.md»
"""
import csv, datetime, json, os, re, sys
import ecuador
try: sys.stdout.reconfigure(encoding='utf-8', errors='replace')
except Exception: pass

RAIZ, FUN = ecuador.RAIZ, ecuador.FUN
MANO = os.path.join(RAIZ, '3 Publicado', 'numeros-a-mano.csv')
DESDE = '2027-01-01'
SERIE = 'Latinoamérica increíble'
EPISODIOS = 10             # después, el video abierto queda libre para cualquier tema (JIS, 28/12/2026)
SERIE_SIN_EPISODIO = []    # días (AAAA-MM-DD) en que la serie no se hizo: así el #N no deja huecos
DESENLACE, FRASE = 'desenlace primero', 'frase identificable'
GANCHO_FIJO = None         # al terminar la prueba: el que ganó (DESENLACE o FRASE) y queda para los de Ecuador
META = 10                  # videos por grupo
MANUALES = ('seguidores_ig', 'seguidores_yt', 'vistos_yt', 'retencion3s_ig')


def episodio(dia):
    d = datetime.date.fromisoformat(dia)
    return (d - datetime.date.fromisoformat(DESDE)).days + 1 - sum(1 for x in SERIE_SIN_EPISODIO if DESDE <= x < dia)


def reparto(dia, k):
    """Lo que esta prueba fija en el video k: {} antes del 01/01; si no, serie+episodio o el gancho."""
    if dia < DESDE: return {}
    if k == ecuador.cupo_mundo(dia):
        if episodio(dia) > EPISODIOS: return {}
        return dict(serie=SERIE, episodio=episodio(dia), region='latinoamérica', tipo='latinoamérica')
    if GANCHO_FIJO: return dict(gancho=GANCHO_FIJO, arranque='ya en movimiento')
    i = ecuador.cupos_ec(dia).index(k)
    par = (datetime.date.fromisoformat(dia).toordinal() + i) % 2      # el turno cambia cada día
    return dict(gancho=(DESENLACE, FRASE)[par], arranque='ya en movimiento')


def vetadas(dia, palanca):
    """Opciones que el laboratorio no puede proponer ese día (los ganchos de la prueba no se gastan en otros videos)."""
    if palanca == 'gancho': return {DESENLACE, FRASE} | ({'pregunta'} if dia >= DESDE else set())
    if palanca == 'primera_palabra' and dia >= DESDE: return {'pregunta'}
    return set()


def informe(dia, k):
    r = reparto(dia, k)
    if not r and dia >= DESDE: return [f'  La serie ya completó sus {EPISODIOS} episodios: este video es abierto (cualquier tema). Nunca abrir con pregunta directa ni con una afirmación exagerada.']
    if not r: return [f'  Empiezan con los videos del {DESDE}: nada que hacer en este.']
    o = []
    if 'serie' in r:
        o += [f'  **SERIE «{SERIE}» · episodio #{r["episodio"]}** (historia real e increíble de Latinoamérica, de un país que no sea Ecuador).',
              f'  - Título (primera línea de texto.txt): «… · {SERIE} #{r["episodio"]}», máx. 100 caracteres. Portada: PORTADA_SERIE={r["episodio"]} antes de portada.py.',
              '  - Placa de apertura: la pone sola la plantilla con `serie` y `episodio` de etiquetas.json. No se cambia ni se prueba.']
    else:
        o.append(f'  **GANCHO «{r["gancho"]}»** (lo fija la prueba; no se cambia).')
        if r['gancho'] == DESENLACE:
            o += ['  - Abre en el momento más sorprendente, ya en marcha desde el primer cuadro; después se cuenta cómo se llegó ahí.',
                  '  - `texto_gancho` en etiquetas.json: 3 a 7 palabras; la plantilla lo pone en el tercio superior. La frase hablada, de menos de 10 palabras.']
        else:
            o += ['  - Una frase de menos de 10 palabras que une la historia con algo cotidiano de quien mira (idea: «Si alguna vez mentiste para faltar al trabajo…»; no copiarla).',
                  '  - Sin `texto_gancho`: ese texto es parte del otro gancho.']
    return o + ['  - Nunca abrir con pregunta directa ni con una afirmación exagerada.', '  - Antes de programar: `python .motor\\pruebas.py --revisar "2 Funciones\\NNN. Título"`.']


# ── revisar ───────────────────────────────────────────────────────────────────
def palabras(s): return re.findall(r'[^\W_]+', s)


def primera_frase(guion):
    for l in guion.splitlines():
        if not l.strip() or l.lstrip().startswith('#'): continue
        t = re.sub(r'^[^:\[]*(\[[^\]]*\])?\s*:\s*', '', l.strip()).replace('*', '')
        # «...» es una pausa dentro de la frase, no su final
        return re.split(r'(?<=[.!?])\s+', t.replace('...', ',').replace('…', ',').strip(' ,'))[0]
    return ''


def leer(p):
    try: return open(p, encoding='utf8').read()
    except OSError: return ''


def revisar(carpeta):
    e = json.loads(leer(os.path.join(carpeta, 'etiquetas.json')) or '{}')
    dia, mal = e.get('dia') or '', []
    if dia < DESDE: return mal
    f = primera_frase(leer(os.path.join(carpeta, 'guion.txt')))
    if not f: mal.append('guion.txt no tiene la primera frase')
    if '¿' in f or '?' in f: mal.append(f'abre con pregunta: «{f}»')
    if e.get('nicho') == 'ecuador':
        n = len(palabras(f))
        if e.get('gancho') not in (DESENLACE, FRASE): mal.append(f"gancho={e.get('gancho')!r}: tiene que ser «{DESENLACE}» o «{FRASE}»")
        if n >= 10: mal.append(f'la primera frase tiene {n} palabras (menos de 10): «{f}»')
        n = len(palabras(e.get('texto_gancho') or ''))
        if e.get('gancho') == DESENLACE and not 3 <= n <= 7: mal.append(f'texto_gancho tiene {n} palabras (de 3 a 7)')
        if e.get('gancho') == FRASE and n: mal.append('texto_gancho va vacío en «frase identificable»')
    elif e.get('serie') or episodio(dia) <= EPISODIOS:
        num = e.get('episodio')
        if e.get('serie') != SERIE or not num: mal.append(f'faltan serie=«{SERIE}» y episodio en etiquetas.json')
        t = (leer(os.path.join(carpeta, 'texto.txt')).strip().splitlines() or [''])[0]
        if SERIE not in t or not re.search(rf'#{num}(?!\d)', t): mal.append(f'el título (primera línea de texto.txt) no dice «{SERIE} #{num}»')
        if len(t) > 100: mal.append(f'el título tiene {len(t)} caracteres (máx. 100: YouTube corta el #N)')
        if e.get('region') != 'latinoamérica': mal.append('la serie es de Latinoamérica: revisa region')
    pel = leer(os.path.join(carpeta, 'plantilla.html'))
    if pel and 'function apertura(' not in pel: mal.append('la plantilla es vieja: le falta apertura() (la placa y el texto del gancho)')
    return mal


# ── números a mano ────────────────────────────────────────────────────────────
def a_mano():
    try: return {f['video']: f for f in csv.DictReader(open(MANO, encoding='utf8'))}
    except OSError: return {}


def anotar(video, pares):
    if not os.path.isdir(os.path.join(FUN, video)): sys.exit(f'No existe «2 Funciones/{video}»')
    m = a_mano(); f = m.setdefault(video, {'video': video})
    for p in pares:
        c, _, v = p.partition('=')
        if c not in MANUALES: sys.exit(f'Campo desconocido {c}: ' + ', '.join(MANUALES))
        x = float(v.replace('%', '').replace(',', '.'))
        if c in ('vistos_yt', 'retencion3s_ig') and not 0 <= x <= 100: sys.exit(f'{c} es un porcentaje (0-100)')
        f[c] = f'{x:g}'
    f['leido'] = datetime.date.today().isoformat()
    with open(MANO, 'w', encoding='utf8', newline='') as s:
        w = csv.DictWriter(s, ['video', *MANUALES, 'leido']); w.writeheader(); w.writerows(m[k] for k in sorted(m))
    print('anotado:', f)


# ── medir ─────────────────────────────────────────────────────────────────────
def prom(xs):
    xs = [x for x in xs if x is not None]
    return sum(xs) / len(xs) if xs else None


def num(x, d=1): return '—' if x is None else f'{x:,.{d}f}'.replace(',', ' ').replace('.', ',').replace(' ', '.')


def filas(piezas, ahora):
    por, mano, out = {p['pieza']: p for p in piezas if p.get('fecha')}, a_mano(), []
    for n in sorted(os.listdir(FUN)):
        e = json.loads(leer(os.path.join(FUN, n, 'etiquetas.json')) or '{}')
        p = por.get(n)
        if (e.get('dia') or '') < DESDE or not p: continue
        if (ahora - datetime.datetime.fromisoformat(p['fecha'].replace('Z', '+00:00'))).total_seconds() <= 48 * 3600: continue
        x = {c: float(v) for c, v in (mano.get(n) or {}).items() if c in MANUALES and v}
        ig, yt = p.get('instagram') or {}, p.get('youtube') or {}
        # Lo que el panel sepa leer solo manda sobre lo escrito a mano
        for c, v in (('seguidores_ig', ig.get('seguidores')), ('seguidores_yt', yt.get('seguidores')), ('retencion3s_ig', ig.get('retencion3s'))):
            if v is not None: x[c] = float(v)
        x['seguidores'] = x['seguidores_ig'] + x['seguidores_yt'] if 'seguidores_ig' in x and 'seguidores_yt' in x else None
        out.append(dict(n=n, dia=e['dia'], e=e, x=x, v={r: (p.get(r) or {}).get('vistas') for r in ('instagram', 'youtube', 'tiktok')}))
    return sorted(out, key=lambda f: (f['dia'], f['n']))


def medir_serie(fs):
    ser = [f for f in fs if f['e'].get('serie') == SERIE][:META]
    dias = {f['dia'] for f in ser}
    no = [f for f in fs if f['dia'] in dias and f['e'].get('serie') != SERIE]
    o = [f'## Serie «{SERIE}» contra los no-serie de los mismos días', '',
         'Promedio por video. Los no-serie de esos días son los de Ecuador (4 al día): se usan todos, y por ser promedio por video se comparan con los 10 episodios.', '',
         '| Grupo | Videos | Seguidores IG + YT por video | Vistas IG | Vistas YT | Vistas TikTok |', '|---|---|---|---|---|---|']
    for g, l in (('Serie', ser), ('No serie', no)):
        s = [f['x']['seguidores'] for f in l]
        o.append(f"| {g} | {len(l)} | {num(prom(s), 2)} ({sum(x is not None for x in s)} con dato) | " + ' | '.join(num(prom([f['v'][r] for f in l]), 0) for r in ('instagram', 'youtube', 'tiktok')) + ' |')
    a, b = [f['x']['seguidores'] for f in ser], [f['x']['seguidores'] for f in no]
    o.append('')
    if len(ser) < META: o.append(f'**Sin conclusión**: {len(ser)} de {META} episodios con 48 h.')
    elif None in a or None in b or not b: o.append('**Sin conclusión**: faltan seguidores por video (lista abajo).')
    else:
        pa, pb = prom(a), prom(b)
        ok = pa > 0 and pa >= 1.5 * pb
        o.append(f"**{'ÉXITO' if ok else 'NO LLEGA'}**: {num(pa, 2)} contra {num(pb, 2)} seguidores por video" + (f' ({num(pa / pb, 2)} veces; meta 1,5).' if pb else ' (los no-serie no ganaron ninguno).'))
        if sum(a) + sum(b) < 30: o.append(f'⚠️ Son solo {num(sum(a) + sum(b), 0)} seguidores en total: con tan pocos, 1,5 veces puede salir por azar. Decirlo así a JIS.')
    return o, ser + no


def medir_ganchos(fs):
    g = {k: [f for f in fs if f['e'].get('nicho') == 'ecuador' and f['e'].get('gancho') == k][:META] for k in (DESENLACE, FRASE)}
    campos = (('vistos_yt', '«Vistos» de YouTube (vistos vs deslizados)'), ('retencion3s_ig', 'Siguen a los 3 s en Instagram'))
    o = ['', '## Ganchos: «desenlace primero» contra «frase identificable»', '', 'Solo videos de Ecuador. Promedio en %; la diferencia, en puntos.', '',
         '| Gancho | Videos | ' + ' | '.join(t for _, t in campos) + ' |', '|---|---|---|---|']
    for k, l in g.items():
        o.append(f'| {k} | {len(l)} | ' + ' | '.join(f"{num(prom([f['x'].get(c) for f in l]))} ({sum(c in f['x'] for f in l)} con dato)" for c, _ in campos) + ' |')
    o.append('')
    A, B = g[DESENLACE], g[FRASE]
    if min(len(A), len(B)) < META: o.append(f'**Sin conclusión**: {len(A)} y {len(B)} de {META} videos con 48 h.')
    elif any(c not in f['x'] for f in A + B for c, _ in campos): o.append('**Sin conclusión**: faltan números (lista abajo).')
    else:
        d = [prom([f['x'][c] for f in A]) - prom([f['x'][c] for f in B]) for c, _ in campos]
        gana = DESENLACE if max(d) >= 5 and min(d) > -5 else FRASE if min(d) <= -5 and max(d) < 5 else None
        o.append('Diferencia (desenlace − frase): ' + ' · '.join(f'{t}: {num(x)} puntos' for (_, t), x in zip(campos, d)))
        o.append(f"**GANA «{gana}»**: poner GANCHO_FIJO en .motor/pruebas.py y avisar a JIS." if gana else
                 '**SIN GANADOR**: ninguno saca 5 puntos, o cada red dice lo contrario. Se sigue alternando y se le cuenta a JIS.')
    return o, A + B


def medir(piezas, ahora=None):
    ahora = ahora or datetime.datetime.now(datetime.timezone.utc)
    fs = filas(piezas, ahora)
    s, us = medir_serie(fs)
    g, ug = medir_ganchos(fs)
    o = [f'# Pruebas de enero · {ahora.astimezone():%Y-%m-%d %H:%M}', '', f'Empiezan con los videos del {DESDE}. Solo cuentan los que ya tienen 48 h publicados. Aparte de Ecuador contra lo demás (`ecuador.md`).', ''] + s + g
    falta = {}
    for f in us:
        for c in ('seguidores_ig', 'seguidores_yt'):
            if c not in f['x']: falta.setdefault(f['n'], []).append(c)
    for f in ug:
        for c in ('vistos_yt', 'retencion3s_ig'):
            if c not in f['x']: falta.setdefault(f['n'], []).append(c)
    o += ['', '## Números que faltan', '',
          'No llegan solos: Instagram no entrega por su API los seguidores de un reel (se ven en la app, en las estadísticas del reel) y YouTube no entrega «Vistos vs deslizados» (YouTube Studio → video → Estadísticas); los suscriptores por video piden otro permiso. '
          'Son acumulados: basta leerlos todos **una vez, el mismo día**, cuando haya 10 y 10. Se escriben con `python .motor\\pruebas.py --anotar "NNN. Título" seguidores_ig=2 seguidores_yt=1 vistos_yt=71.5 retencion3s_ig=62`.', '']
    o += [f"- {n}: {', '.join(c)}" for n, c in sorted(falta.items())] or ['- Ninguno por ahora.']
    return '\n'.join(o) + '\n'


def main():
    a = sys.argv[1:]
    def arg(n):
        if n not in a or a.index(n) + 1 >= len(a): sys.exit(f'Falta el valor de {n}\n{__doc__}')
        return a[a.index(n) + 1]
    if '--revisar' in a:
        mal = revisar(arg('--revisar'))
        print('\n'.join('✗ ' + m for m in mal) or '✓ cumple las pruebas de enero')
        sys.exit(1 if mal else 0)
    elif '--anotar' in a: anotar(arg('--anotar'), a[a.index('--anotar') + 2:])
    elif '--medir' in a:
        t = medir(ecuador.panel()); print(t)
        if '--guardar' in a:
            open(os.path.join(RAIZ, '3 Publicado', 'pruebas-enero.md'), 'w', encoding='utf8').write(t); print('→ 3 Publicado/pruebas-enero.md')
    else: print('\n'.join(informe(arg('--dia'), int(arg('--video')))))


if __name__ == '__main__': main()
