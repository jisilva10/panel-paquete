import re
h=open('plantilla.orig',encoding='utf8').read(); m=open('mundo.js',encoding='utf8').read(); p=open('pintar.js',encoding='utf8').read()
a=h.index('// ================= 1. EL MUNDO'); b=h.index('const ANTES = 0.75'); h=h[:a]+m+h[b:]
a=h.index('let E = {};\n'); b=h.index('// ================= grano de papel'); h=h[:a]+p+'\n'+h[b:]
h=h.replace('{ plataforma: "fotos/plataforma.jpg" }','{ arrozal: "fotos/arrozal.jpg" }')
a=h.index('["cam", "hole"'); b=h.index('window.__timelines = window')
h=h[:a]+'''["cam","atmo","nino","abu","cuch","sol","tibio","vapor","merc","ola","g1","g2","g3","p3","aSano","aMalo","rana","jose","lluvia","rio","derrame","derrL","aguaB","aguaF","aguaT","bSano","bMuerto","dia","fam1","fam2","don","canoa","hojaL","hojaR"].forEach((k) => (E[k] = $(k)));
E.pez = [0, 1, 2].map((i) => $("pez" + i)); E.pl = PLAGA.map((_, i) => $("pl" + i)); E.sa = SACOS.map((_, i) => $("sa" + i)); E.dg = [0, 1, 2, 3, 4].map((i) => $("d" + i)); E.gota = [...document.querySelectorAll(".gota")]; E.venImg = $("ven-img"); E.venVacio = $("ven-vacio"); E.notas = M.notas.map((_, i) => $("c" + i));
'''+h[b:]
h=h.replace('Ejemplo: el lago Peigneur (ya contado en el 064; es solo el ejemplo, no se publica).','117: el arroz y El Niño.')
h=h.replace('</defs>','''<linearGradient id="calor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4532e" stop-opacity=".92"/><stop offset=".55" stop-color="#df8a45" stop-opacity=".6"/><stop offset="1" stop-color="#df8a45" stop-opacity="0"/></linearGradient>
            <pattern id="cuadros" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 0h13v26h-13Z" fill="#c9573f" opacity=".3"/><path d="M0 0h26v13h-26Z" fill="#c9573f" opacity=".3"/></pattern>
            <pattern id="azul" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M0 0H34M0 0V34" stroke="#b98f58" stroke-width=".6" opacity=".5"/></pattern></defs>''')
h=h.replace('y1="-1500" x2="0" y2="1000"','y1="-900" x2="0" y2="1000"')
h=h.replace('</style>','.top .mo{stroke-width:.4px}.mo-nino{display:none}</style>')
open('plantilla.html','w',encoding='utf8').write(h)
