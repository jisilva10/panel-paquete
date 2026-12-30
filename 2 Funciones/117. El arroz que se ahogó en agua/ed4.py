s=open('mundo.js',encoding='utf8').read()
for a,b in [('- 6, 905, 330]','- 38, 905, 330]'),('<rect x="3007.4" y="980"','<rect id="p3" x="3007.4" y="980"')]:
    assert s.count(a)==1,a; s=s.replace(a,b)
open('mundo.js','w',encoding='utf8').write(s)
p=open('pintar.js',encoding='utf8').read(); a='  tr(E.don, 3140, 850'; assert a in p
p=p.replace(a,'  op(E.p3, t > M.tres - 0.35 ? 1 : 0); op(E.canoa, 1 - pr(t, S[10] + 1.3, S[10] + 1.5)); op(E.don, t < S[8] - 1 ? 1 : pr(t, S[10] - 0.7, S[10] - 0.2));\n'+a)
open('pintar.js','w',encoding='utf8').write(p)
q=open('armar.py',encoding='utf8').read().replace('"g3","aSano"','"g3","p3","aSano"'); open('armar.py','w',encoding='utf8').write(q)
