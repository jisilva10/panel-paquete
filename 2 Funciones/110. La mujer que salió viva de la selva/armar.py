import re, json
B=open('../../.motor/base/plantilla.html',encoding='utf8').read()
m=open('mundo.js',encoding='utf8').read(); p=open('pintar.js',encoding='utf8').read()
a=B.index('// ================= 1. EL MUNDO'); b=B.index('const ANTES = 0.75'); h=B[:a]+m+B[b:]
a=h.index('let E = {};\nfunction pintar'); b=h.index('// ================= grano de papel'); h=h[:a]+p+'\n'+h[b:]
a=h.index('["cam", "hole"'); b=h.index('window.__timelines = window'); 
h=h[:a]+'''["cam", "noche", "hojaI", "hojaD", "isaR", "carg", "silla", "grp1", "can1", "pil", "somb", "burb", "grp2", "grp3", "isaS", "sol0", "sol1", "can2", "barco", "rem1", "rem2", "jean", "cobija", "isaF", "k0", "k1", "k2", "k3", "k4"].forEach((k) => (E[k] = $(k)));
E.cg = Array.from({ length: 31 }, (_, i) => $("cg" + i)); E.g2 = FILA.map((_, i) => $("g2" + i)); E.g3 = FILA.map((_, i) => $("g3" + i)); E.bu = [0, 1, 2, 3, 4].map((i) => $("bu" + i)); E.notas = M.notas.map((_, i) => $("c" + i));
["hd", "hg", "su"].forEach((k) => (E[k] = [...E.isaS.querySelectorAll("." + k)]));
'''+h[b:]
h=re.sub(r'const FOTOS = \{.*?\};','const FOTOS = { isabel: "fotos/isabel.jpg" };',h)
h=h.replace('x1="0" y1="-1500" x2="0" y2="1000"','x1="0" y1="-900" x2="0" y2="720"')
# prueba: subtítulos en caja de papel, la palabra que suena con resaltador amarillo
h=h.replace('<g id="cam"><g id="world"></g></g>','<g id="cam"><g id="world"></g></g>\n          <rect id="noche" width="1080" height="1920" fill="#152238" opacity="0"/>')
h=h.replace('<text id="sub" x="540" y="1600" text-anchor="middle" font-family="Lilita" font-size="84" stroke="#1f1622" stroke-width="16" stroke-linejoin="round" paint-order="stroke"></text>',
 '<g id="subg" opacity="0"><path id="subs2" d="" fill="#1f1622" opacity=".28"/><path id="subc" d="" fill="#f5efe2" stroke="#1f1622" stroke-width="5" stroke-linejoin="round"/><rect id="subr" y="1528" height="92" rx="10" fill="#ffd23f"/><text id="sub" x="540" y="1600" text-anchor="middle" font-family="Lilita" font-size="84" fill="#1f1622"></text></g>')
a=h.index('  if (!gr) return;\n  const fit'); b=h.index('// ================= 4. LO QUE SE MUEVE')
h=h[:a]+'''  const SG = $("subg"); SG.setAttribute("opacity", gr ? 1 : 0); if (!gr) return;
  const an = SUB.getComputedTextLength(), fit = Math.min(1, 900 / Math.max(1, an)), pop = eBack(pr(t, gr.a, gr.a + 0.16)), sc = fit * (0.86 + 0.14 * pop);
  SG.setAttribute("transform", `translate(540 1574) rotate(-1) scale(${sc.toFixed(3)}) translate(-540 -1574)`);
  const x0 = 540 - an / 2 - 36, x1 = 540 + an / 2 + 36, d = `M${f1(x0)} 1512L${f1(x0 + an * 0.4)} 1507L${f1(x1)} 1513L${f1(x1 - 5)} 1570L${f1(x1 + 3)} 1638L${f1(x0 + an * 0.6)} 1642L${f1(x0 - 3)} 1636L${f1(x0 + 5)} 1580Z`;
  $("subc").setAttribute("d", d); $("subs2").setAttribute("d", d); $("subs2").setAttribute("transform", "translate(7 10)");
  let k = -1; gr.ws.forEach((w, i) => { if (t >= w.a && t < (w.f ?? w.a + 0.3) + 0.06) k = i; }); const R = $("subr");
  if (k < 0) R.setAttribute("opacity", 0); else { let x = 540 - an / 2; for (let i = 0; i < k; i++) x += spans[i].getComputedTextLength(); const e = k ? 18 : 0; R.setAttribute("x", f1(x + e - 8)); R.setAttribute("width", f1(spans[k].getComputedTextLength() - e + 16)); R.setAttribute("opacity", 1); }
}

'''+h[b:]
open('plantilla.html','w',encoding='utf8').write(h)
# tiempos: el año, que Whisper juntó, y el nombre como se escribe
T=json.load(open('tiempos-qwen.json',encoding='utf8')); w=T['lineas'][1]['palabras']
for x,(i,f) in zip(w[:5],[(3.48,3.68),(3.68,4.24),(4.24,4.66),(4.66,4.74),(4.74,5.15)]): x['a'],x['f']=i,f
for l in T['lineas']:
    for x in l['palabras']: x['p']=x['p'].replace('Godín','Godin')
json.dump(T,open('tiempos-qwen.json','w',encoding='utf8'),ensure_ascii=False)
