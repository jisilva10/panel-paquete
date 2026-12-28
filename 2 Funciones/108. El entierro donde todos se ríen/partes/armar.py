import os,re
R='../../.motor/base/plantilla.html'
s=open(R,encoding='utf8').read()
rd=lambda f:open('partes/'+f,encoding='utf8').read()
a=s.index('// ================= 1. EL MUNDO'); b=s.index('const ANTES = 0.75')
s=s[:a]+rd('mundo.js')+s[b:]
a=s.index('// ================= 4. LO QUE SE MUEVE'); b=s.index('// ================= grano de papel')
s=s[:a]+rd('pintar.js')+'\n'+s[b:]
a=s.index('$("world").innerHTML = build();'); b=s.index('window.__timelines = window.__timelines')
s=s[:a]+rd('reloj.js')+s[b:]
s=s.replace('const FOTOS = { plataforma: "fotos/plataforma.jpg" };','const FOTOS = { incendio: "fotos/incendio.jpg" };')
s=s.replace('<linearGradient id="wat"','''<linearGradient id="noche" gradientUnits="userSpaceOnUse" x1="0" y1="1330" x2="0" y2="2100"><stop offset="0" stop-color="#46556f"/><stop offset=".6" stop-color="#7d8290"/><stop offset="1" stop-color="#c9a27a"/></linearGradient>
            <linearGradient id="peste" gradientUnits="userSpaceOnUse" x1="0" y1="2750" x2="0" y2="3400"><stop offset="0" stop-color="#a99a7a"/><stop offset="1" stop-color="#ecd6a0"/></linearGradient>
            <linearGradient id="hoy" gradientUnits="userSpaceOnUse" x1="0" y1="-1300" x2="0" y2="1000"><stop offset="0" stop-color="#3d4f74"/><stop offset=".6" stop-color="#8583a0"/><stop offset="1" stop-color="#f0bd8c"/></linearGradient>
            <linearGradient id="ceniza" gradientUnits="userSpaceOnUse" x1="0" y1="2215" x2="0" y2="2600"><stop offset="0" stop-color="#8a7d72"/><stop offset="1" stop-color="#c08a5c"/></linearGradient>
            <linearGradient id="wat"''')
s=re.sub(r'   Ejemplo: el lago Peigneur.*\n','   Historia: 108, los años viejos de Guayaquil.\n',s)
open('plantilla.html','w',encoding='utf8').write(s)
s=open('plantilla.html',encoding='utf8').read()
o='T.lineas[g.li].fin + 0.2; });'; assert o in s
open('plantilla.html','w',encoding='utf8').write(s.replace(o,'T.lineas[g.li].fin + (g.li === 0 ? 0.03 : 0.2); });'))
