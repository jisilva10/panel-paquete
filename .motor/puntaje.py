"""El puntaje de cada video (lo usan ganadores.py y laboratorio.py: una sola fórmula).

Versión 2 (14/12/2026, mejora 1 de `3 Publicado/mejoras.md`):
  puntaje = promedio de 3 percentiles (0-1) + empuje
    1. vistas de TikTok
    2. vistas de Instagram
    3. «mirada IG» = mitad percentil de la retención % + mitad percentil del tiempo medio
       (la retención premia lo corto y el tiempo medio lo largo: juntos se compensan)
  + empuje = compartidos y guardados de IG / vistas × 10 (máx. 0,3)

Por qué se sacaron las vistas de YouTube: con 52 videos de 48 h, YouTube no se relaciona
con nada (con TikTok −0,03, con la retención 0,14): les da ~1.100 o ~0 a los videos sin importar
cómo están hechos. La retención de IG sí sigue al contenido (0,57 con vistas de IG, 0,34 con TikTok).
Las vistas de YouTube se siguen mostrando; solo no deciden qué gana.
Si un video no tiene una de las tres (p. ej. no salió en TikTok), se promedia con las que tiene.
"""
VERSION = 2


def puntuar(maduras):
    """Pone p['puntaje'] a cada pieza (dicts de /api/resumen) y lo devuelve."""
    def pct(vals, v):
        return sum(1 for x in vals if x <= v) / len(vals) if vals and v is not None else None

    def col(f):
        return sorted(x for x in (f(p) for p in maduras) if x is not None)

    vistas = lambda red: (lambda p: (p.get(red) or {}).get('vistas'))
    tiempo = lambda p: (p.get('instagram') or {}).get('tiempo')
    reten = lambda p: p.get('retencion')
    V_TT, V_IG, V_RET, V_TI = col(vistas('tiktok')), col(vistas('instagram')), col(reten), col(tiempo)

    for p in maduras:
        partes = [pct(V_TT, vistas('tiktok')(p)), pct(V_IG, vistas('instagram')(p))]
        mir = [x for x in (pct(V_RET, reten(p)), pct(V_TI, tiempo(p))) if x is not None]
        partes.append(sum(mir) / len(mir) if mir else None)
        partes = [x for x in partes if x is not None]
        ig = p.get('instagram') or {}
        empuje = ((ig.get('compartidos') or 0) + (ig.get('guardados') or 0)) / max(1, ig.get('vistas') or 1)
        p['puntaje'] = round((sum(partes) / len(partes) if partes else 0) + min(0.3, empuje * 10), 3)
    return maduras
