import re
b=open('../../.motor/base/plantilla.html',encoding='utf8').read()
def cambia(b,a,z,n):
    i=b.index(a);j=b.index(z,i);return b[:i]+n+b[j:]
b=cambia(b,'// ================= 1. EL MUNDO','const ANTES',open('mundo.js',encoding='utf8').read())
b=cambia(b,'// ================= 4. LO QUE SE MUEVE','// ================= grano',open('pintar.js',encoding='utf8').read())
b=cambia(b,'["cam", "hole"','window.__timelines =','''document.querySelectorAll("#cam, #world [id]").forEach((e) => (E[e.id] = e));
const serie = (p, n) => Array.from({ length: n }, (_, i) => $(p + i));
E.bl = serie("bl", 4); E.rs = serie("rs", 9); E.ll = serie("ll", 4); E.ag = serie("ag", 3); E.vv = serie("vv", 3); E.mw = serie("mw", 2); E.ru = serie("ru", 5); E.es = serie("es", 5); E.notas = serie("c", M.notas.length);
''')
b=b.replace('const FOTOS = { plataforma: "fotos/plataforma.jpg" };','const FOTOS = {};')
b=re.sub(r'   Ejemplo: el lago Peigneur.*?\n','   Esta historia: The Shed at Dulwich (102).\n',b)
# vuelos largos: la cámara se abre a mitad de camino
v='const pv = CAMS[i - 1](t);';assert v in b
b=b.replace('return L3(pv, cur, k);','const lejos = Math.hypot(cur[0] - pv[0], cur[1] - pv[1]) / Math.max(cur[2], pv[2]); const r = L3(pv, cur, k); r[2] *= 1 + Math.min(1.1, Math.max(0, lejos - 0.8) * 0.45) * Math.sin(Math.PI * k); return r;')
open('plantilla.html','w',encoding='utf8').write(b)
