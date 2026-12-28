import re
p='partes/mundo.js'; s=open(p,encoding='utf8').read(); q='partes/pintar.js'; z=open(q,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:60]; s=s.replace(a,b)
def rz(a,b):
    global z
    assert a in z,a[:60]; z=z.replace(a,b)
r('* 1.4)} ${f1(y + Math.cos(a) * 1.4)}L','* 2.7)} ${f1(y + Math.cos(a) * 2.7)}L'); r('* 1.4)} ${f1(y - Math.cos(a) * 1.4)}Z','* 2.7)} ${f1(y - Math.cos(a) * 2.7)}Z')
r('(i - (n - 1) / 2) * 0.24','(i - (n - 1) / 2) * 0.36'); r('Math.PI / 2, 6, 14) + paja(12','Math.PI / 2, 4, 15) + paja(12'); r('Math.PI / 2, 6, 14) + paja(-35','Math.PI / 2, 4, 15) + paja(-35'); r('0.8, 6, 15)','0.8, 4, 16)'); r('0.2, 6, 15)','0.2, 4, 16)'); r('-Math.PI / 2, 9, 13)','-Math.PI / 2, 5, 13)')
r('const SOMB =','const RISOTA = `<path class="risa" d="M-6 -85 Q3 -82 12 -86 Q11 -74 3 -73.500 Q-5 -74 -6 -85Z" fill="#6b2323"/><path class="risa" d="M-4.500 -84.200 Q3 -81.500 10.700 -85 L10 -81.500 Q3 -78.800 -3.700 -81Z" fill="#fffaf0"/>`;\nconst SOMB =')
r('hat: ANTIFAZ, stick: 0','hat: RISOTA + ANTIFAZ, stick: 0')
rz('bocaRisa("lider", 3 + 4 * reir(t), 5.2);','{ const k = (0.62 + 0.42 * reir(t)).toFixed(3); E.risa.forEach((m) => m.setAttribute("transform", `translate(0 -85) scale(1 ${k}) translate(0 85)`)); bocaRisa("lider", 0.1, 0.1); }')
a=s.index('[[250, "gato"'); b=s.index(']]',a)+2; s=s[:a]+'[[92, "gato", "#7c5b86"], [198, "pajaro", "#a7683f"], [306, "viejo", "#8b7a3f"], [1098, "gato", "#59764f"]]'+s[b:]
r('stick: 0 }, x, 2094, 1.75, false)','stick: 0 }, x, 2106, 2.05, i === 3)'); r('translate(${x + 40} 2010)','translate(${x + 45} 2012)'); r('fuego("an" + i, 0, -76, 0.34)','fuego("an" + i, 0, -76, 0.4)')
rz('[250, 420, 560, 715, 835][i], 2094','[92, 198, 306, 1098][i], 2106')
# regla
r('M430 2130 V2750','M1476 2130 V2750'); r('translate(430 ${2205','translate(1476 ${2205'); r('(x > 330 && x < 560)','(x > 1430 && x < 1720)')
r('height="2900" fill="#c2a06c"','height="4200" fill="#c2a06c"'); r('height="2900" fill="url(#dots)"','height="4200" fill="url(#dots)"'); r('[3800, 3950], [-900, 3950]','[3800, 5200], [-900, 5200]'); r('capa(3560, "#7c5f3a")','capa(3560, "#7c5f3a") + capa(4050, "#6d5232")')
r('calen("y97", 1410, 1770, 0.86, "31 DE DICIEMBRE")','`<path d="M1235 1545 Q1385 1605 1530 1545" fill="none" stroke="${INK}" stroke-width="4"/>` + calen("y97", 1385, 1672, 0.9, "31 DIC")')
r('calen("y42", 1000','`<path d="M1000 2740 V2846" stroke="${INK}" stroke-width="4"/>` + calen("y42", 1000')
r('translate(1341 2085) scale(1.700)','translate(1341 2005) scale(1.700)')
r('W("que", 3)','W("que", 4)')
r('[500 + ox(t), 1955, 520]','[330 + ox(t) * 0.8, 1965, 580]')
r('[880, 3090, 1350]','[830, 3120, 1200]')
r('nota("n0", 545, 1838, 640, 1935','nota("n0", 485, 1803, 738, 1868')
# atardecer
r('nube(350, -260, 1.5) + nube(1350, -420, 1.3) + nube(2300, -200, 1.4) + nube(-250, 40, 1.1) + nube(2950, 60, 1)','[[200,-300],[640,-520],[1000,-180],[1480,-620],[1750,-250],[2300,-420],[2600,-100],[-200,-450],[1250,-900],[500,-1000],[2000,-950],[2700,-800],[100,60],[1290,120]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3.500 + (i % 3) * 1.500}" fill="#fff0c0"/>`).join("") + `<g opacity=".55">${nube(350, -260, 1.5)}${nube(1350, -420, 1.3)}${nube(2300, -200, 1.4)}</g>`')
r('height="56" fill="#71878c"','height="56" fill="${(i * 2 + f * 3 + Math.round(x)) % 4 === 0 ? "#f6cf76" : "#5f7480"}"')
rz('lerp(1705, 1738, baja), lerp(864, 928, baja)','lerp(1705, 1727, baja), lerp(864, 908, baja)'); rz('lerp(1900, 1868, baja), lerp(864, 928, baja)','lerp(1900, 1878, baja), lerp(864, 908, baja)')
open(p,'w',encoding='utf8').write(s); open(q,'w',encoding='utf8').write(z)
k='partes/reloj.js'; t=open(k,encoding='utf8').read(); t=t.replace('E.at = [0, 1, 2, 3, 4]','E.risa = [...document.querySelectorAll(".risa")]; E.at = [0, 1, 2, 3]'); open(k,'w',encoding='utf8').write(t)
k='partes/armar.py'; t=open(k,encoding='utf8').read(); t=t.replace('#86a3b5','#3d4f74').replace('#c8d3c8','#8583a0').replace('#f3dcae','#f0bd8c'); open(k,'w',encoding='utf8').write(t)
