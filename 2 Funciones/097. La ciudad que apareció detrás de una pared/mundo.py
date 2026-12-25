# arma plantilla.html: cabeza y utilidades de la plantilla «corte» + el mundo de esta historia
import re
b=open('../../.motor/base/plantilla.html',encoding='utf8').read()
i1=b.index('// ================= 1. EL MUNDO'); i2=b.index('const ANTES = 0.75'); i3=b.index('// ================= 4. LO QUE SE MUEVE'); i4=b.index('// ================= grano de papel')
cab=b[:i1]; medio=b[i2:i3]; cola=b[i4:]
cab=cab.replace('const FOTOS = { plataforma: "fotos/plataforma.jpg" };','const FOTOS = {};')
cab=cab.replace('<text id="sub"','<g id="tag" opacity="0"><path d="M400 -10 L430 205 M680 -10 L650 205" stroke="#3a2a20" stroke-width="4"/><path d="M386 200 L694 194 L700 330 L380 336Z" fill="#fbf7ee" stroke="#3a2a20" stroke-width="4"/><text id="tagN" x="540" y="288" text-anchor="middle" font-family="Rye" font-size="76" fill="#b23a2a"></text><text id="tagP" x="540" y="322" text-anchor="middle" font-family="Caveat" font-size="34" fill="#3a2a20"></text></g>\n          <text id="sub"',1)
cab=re.sub(r'(id="sky".*?y1=")-1500(" x2="0" y2=")1000','\\g<1>-300\\g<2>1000',cab)
mundo=open('mundo.js',encoding='utf8').read(); a,p=mundo.split('//@@PINTAR')
cola=re.sub(r'\["cam", "hole".*?\n.*?\n.*?\n','["cam","tag","tagN","tagP","pared","hoyo","luz","clip","clipImg","roca","sold","luces","gris","ojos","mazo","man","man2","polvo","cree","hay","cal","cubo","vecino","cuartoG"].forEach((k) => (E[k] = $(k))); E.notas = M.notas.map((_, i) => $("c" + i)); E.cas=[...document.querySelectorAll(".cascote")]; E.gente=[...document.querySelectorAll(".gente")]; E.sot=[...document.querySelectorAll(".sot")];\n',cola,count=1)
open('plantilla.html','w',encoding='utf8').write(cab+a+medio+p+cola)
