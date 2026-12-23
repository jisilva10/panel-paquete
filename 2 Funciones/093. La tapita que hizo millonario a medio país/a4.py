m=open('mundo.js',encoding='utf8').read(); p=open('pintar.js',encoding='utf8').read()
def r(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:70]); return s.replace(a,b)
m=r(m,'const ANTES = 0.75, DESPUES = 0.5;','const ANTES = 0.75, DESPUES = 0.5, SALE = { 4: 0.12, 7: 0.4, 11: 0.05 }, sale = (i) => SALE[i] ?? ANTES, llega = (i) => (SALE[i] ? 0.9 : DESPUES);   // tras «nueve», «ese número» y «nada» espera a que se lea')
m=r(m,'t >= S[j] - ANTES','t >= S[j] - sale(j)'); m=r(m,'eIO(pr(t, S[i] - ANTES, S[i] + DESPUES))','eIO(pr(t, S[i] - sale(i), S[i] + llega(i)))')
p=r(p,'M.och + 1.5','M.och + 1.0'); p=r(p,'M.d.forEach((a, i) => tx(e$("dg" + i), t >= a ?','M.d.forEach((a, i) => tx(e$("dg" + i), t >= a - 0.1 - i * 0.12 ?'); p=r(p,'S[4] - 0.2)','S[4] + 0.5)')
p=r(p,'M.nada - 0.05, M.nada + 0.3','M.nada - 0.25, M.nada + 0.1'); p=r(p,'M.nada - 0.55, M.nada)','M.nada - 0.75, M.nada - 0.2)')
open('mundo.js','w',encoding='utf8').write(m); open('pintar.js','w',encoding='utf8').write(p)
s=open('construir.py',encoding='utf8').read(); open('construir.py','w',encoding='utf8').write(r(s,"W('nada'), .75","W('nada') - .2, .75"))
