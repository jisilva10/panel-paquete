import re
b=open('../../.motor/base/plantilla.html',encoding='utf8').read()
i=b.index('// ================= 1. EL MUNDO'); j=b.index('// ================= subtítulos'); k=b.index('// ================= 4. LO QUE SE MUEVE'); g=b.index('// ================= grano de papel')
m1=open('mundo.js',encoding='utf8').read(); m2=open('mundo2.js',encoding='utf8').read()
m1=m1.replace('const SALE = { 8: 0.35 };','const ANTES = 0.75, DESPUES = 0.5;   // sale antes de la frase y llega con ella\nconst SALE = { 8: 0.35 };   // salida propia de una parada, si hace falta\nconst ANT = (j) => SALE[j] ?? ANTES;')
s=b[:i]+m1+'\n'+b[j:k]+m2+'\n'+b[g:]
s=re.sub(r'const FOTOS = \{.*?\};','const FOTOS = {};',s)
s=re.sub(r'\["cam", "hole".*?\n.*?\n.*?\n','',s,count=1)
s=re.sub(r'<linearGradient id="sky".*?</linearGradient>','<linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="-2300" x2="0" y2="0"><stop offset="0" stop-color="#2c3850"/><stop offset=".55" stop-color="#53637c"/><stop offset=".85" stop-color="#9a94960"/><stop offset="1" stop-color="#d2b08a"/></linearGradient>'.replace('#9a94960','#9a9496'),s)
s=s.replace('<text id="sub"','''<g id="reloj"><rect x="336" y="150" width="416" height="150" rx="16" fill="#2a1a0e" opacity=".3"/><rect x="330" y="142" width="420" height="150" rx="16" fill="#f5efe2" stroke="#3a2a20" stroke-width="4"/><text id="rnum" x="540" y="232" text-anchor="middle" font-family="Rye" font-size="80" fill="#1f1622">1961</text><text id="rtxt" x="540" y="273" text-anchor="middle" font-family="Caveat" font-size="35" fill="#b23a2a">el Muro de Berlín</text></g>
          <text id="sub"''',1)
i0=s.index('/* =====');i1=s.index('const T = __TIEMPOS__')
s=s[:i0]+'/* 098 · formato «corte»: un solo mundo, la cámara nunca corta, una frase = una parada */\n'+s[i1:]
open('plantilla.html','w',encoding='utf8').write(s)
