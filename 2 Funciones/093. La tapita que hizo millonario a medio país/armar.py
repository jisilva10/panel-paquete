import re
b=open('../../.motor/base/plantilla.html',encoding='utf8').read()
i=lambda s:b.index(s)
a=b[:i('// ================= títeres de papel')]; sub=b[i('// ================= subtítulos'):i('// ================= 4. LO QUE SE MUEVE')]; g=b[i('// ================= grano de papel'):]
g=re.sub(r'\["cam", "hole".*?\nE\.bg.*?\nE\.wa.*?\n','',g,flags=re.S)
a=re.sub(r'Ejemplo: el lago Peigneur[^\n]*','Historia: 093, la tapita 349 (Filipinas, 1992).',a)
open('plantilla.html','w',encoding='utf8').write(a+open('mundo.js',encoding='utf8').read()+'\n'+sub+open('pintar.js',encoding='utf8').read()+'\n'+g)
