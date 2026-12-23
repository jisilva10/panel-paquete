m=open('mundo.js',encoding='utf8').read(); p=open('pintar.js',encoding='utf8').read()
def r(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:70]); return s.replace(a,b)
m=r(m,'[482, 846, 180]','[484, 872, 178]'); m=r(m,'[535, 430, 840]','[535, 500, 850]'); m=r(m,'[556, 846, 200]','[556, 868, 196]')
p=r(p,'miles(1000000 * eOut(pr(t, S[1] + 0.6, M.pesos + 0.3)))','miles(1000000 * eIO(pr(t, S[1] + 0.6, M.pesos + 0.1)))')
p=r(p,'tx(e$("cal1"),','e$("cal1").setAttribute("font-size", 25); tx(e$("cal1"),')
open('mundo.js','w',encoding='utf8').write(m); open('pintar.js','w',encoding='utf8').write(p)
