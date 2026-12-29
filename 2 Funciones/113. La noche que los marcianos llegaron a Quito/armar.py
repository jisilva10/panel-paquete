import re
L=open('../../.motor/base/plantilla.html',encoding='utf8').read()
i=L.index('// Mundo del ejemplo'); j=L.index('const ANTES = 0.75'); L=L[:i]+open('mundo.js',encoding='utf8').read()+L[j:]
i=L.index('let E = {};\nfunction pintar'); j=L.index('// ================= grano de papel'); L=L[:i]+open('pintar.js',encoding='utf8').read()+'\n'+L[j:]
i=L.index('["cam", "hole"'); j=L.index('window.__timelines = window'); 
L=L[:i]+'''["cam", "locu", "paez", "mini", "fic", "mars", "rayo", "rayo2", "pzv", "turba", "fotoV", "post0", "post1", "paezt", "paezj", "juez", "mazo", "camion", "vaca", "humr", "aguja"].forEach((k) => (E[k] = $(k)));
const varios = (p, n) => [...Array(n)].map((_, i) => $(p + i)), hijos = (id) => [...$(id).children], bo = (id) => [...document.querySelectorAll(".mo-" + id)];
E.rh = varios("rh", 3); E.rm = varios("rm", 3); E.fg = varios("fg", FL.length); E.hum = hijos("hum"); E.duo = varios("duo", 2); E.fam = varios("fam", 3); E.ond = hijos("ond"); E.pl = varios("pl", 3); E.polvo = hijos("polvo"); E.hu = varios("hu", HU.length); E.tu = varios("tu", TU.length); E.pied = hijos("pied"); E.so = varios("sol", SO.length); E.notas = M.notas.map((_, i) => $("c" + i));
E.mloc = bo("loc"); E.mpz = bo("pz"); E.mpv = bo("pv"); E.mduo = [...bo("d1"), ...bo("d2")];
'''+L[j:]
L=L.replace('const FOTOS = { plataforma: "fotos/plataforma.jpg" };','const FOTOS = { pag: "fotos/pag.jpg" };')
L=L.replace('<pattern id="dots"','<linearGradient id="noche" gradientUnits="userSpaceOnUse" x1="0" y1="-900" x2="0" y2="1000"><stop offset="0" stop-color="#22304a"/><stop offset=".6" stop-color="#3f566c"/><stop offset="1" stop-color="#93978a"/></linearGradient><pattern id="dots"',1).replace('#d3dccf','#3f566c')
open('plantilla.html','w',encoding='utf8').write(L)
