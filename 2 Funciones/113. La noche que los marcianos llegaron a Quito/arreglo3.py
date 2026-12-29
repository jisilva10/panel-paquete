m=open('mundo.js',encoding='utf8').read(); p=open('pintar.js',encoding='utf8').read()
a='h += Z(1715, 92, 420, 62, "#1f2a38", 2.4) + `<text x="1925" y="137" text-anchor="middle" font-family="Rye" font-size="44" fill="#ffe7a0">EL COMERCIO</text>`;'
assert a in m; m=m.replace(a,'h += `<g id="letr">` + '+a[5:-1]+' + `</g>`;')
assert '[740, 900, 210]' in m; m=m.replace('[740, 900, 210]','[742, 895, 335]')
p=p.replace('  // la gente de la radio\n','  op($("letr"), pr(t, 2.85, 3.05));   // el texto del gancho va encima: el letrero espera\n  // la gente de la radio\n',1)
open('mundo.js','w',encoding='utf8').write(m); open('pintar.js','w',encoding='utf8').write(p)
