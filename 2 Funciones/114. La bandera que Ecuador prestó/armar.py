import re
s=open('plantilla.html',encoding='utf8').read() if not __import__('os').path.exists('plantilla.orig') else open('plantilla.orig',encoding='utf8').read()
open('plantilla.orig','w',encoding='utf8').write(s)
a=s.index('// ================= 1. EL MUNDO (lo que cambia'); b=s.index('// ================= subtítulos: hasta 3')
s=s[:a]+open('mundo.js',encoding='utf8').read()+'\n'+s[b:]
a=s.index('// ================= 4. LO QUE SE MUEVE: pintar'); b=s.index('// ================= grano de papel')
s=s[:a]+open('pintar.js',encoding='utf8').read()+'\n'+s[b:]
s=s.replace('const FOTOS = { plataforma: "fotos/plataforma.jpg" };','const FOTOS = { barco: "fotos/barco.jpg" };')
a=s.index('["cam", "hole"'); b=s.index('window.__timelines = window.__timelines')
ids='cam garante amigo firma pluma cuenta anio japones chileno neutral tacha pJ pE msj cordero palanca cinta calM calA absuelto canillita diario libras lib manta m1 m2 oficial doblada barco fbCL fbEC fbJP humo oficialJ aguja paz olas espuma ballena'.split()
s=s[:a]+str(ids).replace("'",'"')+'.forEach((k) => (E[k] = $(k)));\nE.real = $("real-img"); E.ge = GENTE.map((_, i) => $("ge" + i)); E.pz = Array.from({ length: 26 }, (_, i) => $("pz" + i)); E.notas = M.notas.map((_, i) => $("c" + i));\n'+s[b:]
open('plantilla.html','w',encoding='utf8').write(s)
