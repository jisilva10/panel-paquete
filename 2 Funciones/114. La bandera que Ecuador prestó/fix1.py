def r(f,ps):
    s=open(f,encoding='utf8').read()
    for a,b in ps:
        assert s.count(a)>=1,(f,a); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
r('mundo.js',[
('<g transform="translate(770 906)">','<g transform="translate(694 906)">'),
('P([[-118, -26], [118, -26], [118, 24], [-118, 24]]','P([[-108, -26], [108, -26], [108, 24], [-108, 24]]'),
('font-size="34" fill="${INK}">GUAYAQUIL','font-size="31" fill="${INK}">GUAYAQUIL'),
('P([[-74, -25], [74, -25], [74, 25], [-74, 25]]','P([[-94, -25], [94, -25], [94, 25], [-94, 25]]'),
('[0, 2700], [M.sale, 2700]','[0, 2620], [M.sale, 2620]'),
('[2850, 850, 760]','[2745, 850, 790]'),
('(t) => [3150, 822, 340]','(t) => [3128, 812, 275]'),
('2860)) - 90, 640]','2860)) - 200, 640]'),
('<path d="M1866 412 Q1850 330 1790 334" fill="none" stroke="#fbf7ee" stroke-width="12"/>',''),
('P([[1664, 312], [1846, 312], [1846, 354], [1664, 354]]','P([[1640, 316], [1824, 316], [1824, 354], [1640, 354]]'),
('<text x="1755" y="343" text-anchor="middle" font-family="Caveat" font-size="29"','<text x="1732" y="344" text-anchor="middle" font-family="Caveat" font-size="25"'),
('nota("c0", 2050, 1500, 2160, 1716, "cable submarino", 46)','nota("c0", -210, -190, -120, -8, "cable submarino", 46)'),
])
r('pintar.js',[
('tr(E.cuenta, 334, 676,','tr(E.cuenta, 326, 664,'),
('V1740H${f1(cx - 2600)}Z`','` + `L${Math.round((cx - 2600) / 40) * 40 + 5200} ${f1(bed(Math.round((cx - 2600) / 40) * 40 + 5200))}` + Array.from({ length: 87 }, (_, j) => { const x = Math.round((cx - 2600) / 40) * 40 + 5200 - (j + 1) * 60; return `L${x} ${f1(bed(x))}`; }).join("") + "Z"'),
('  subs(t);','  E.notas[0].setAttribute("transform", `translate(${f1(mx)} ${f1(cabY(cl(mx, 1600, 2860)))})`);\n  subs(t);'),
])
