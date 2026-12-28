// ================= 4. LO QUE SE MUEVE: pintar un fotograma =================
const tr = (el, x, y, r = 0, s = 1, sy) => el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s} ${sy ?? s})`);
const op = (el, v) => el.setAttribute("opacity", f1(cl(v) * 100) / 100);
let E = {};
const gira = (el, r, x, y, dy = 0) => el.setAttribute("transform", `translate(0 ${f1(dy)}) rotate(${f1(r)} ${x} ${y})`);
const bocaRisa = (id, v, rx) => (E["mo" + id] ||= [...document.querySelectorAll(".mo-" + id)]).forEach((m) => { m.setAttribute("ry", f1(v)); if (rx) m.setAttribute("rx", rx); });
const texto = (el, v) => { v = String(v); if (el.textContent !== v) el.textContent = v; };
function pintar(t) {
  const [cx, cy, vw] = camara(t); const s = 1080 / vw;
  E.cam.setAttribute("transform", `translate(${f1(540 - cx * s)} ${f1(960 - cy * s)}) scale(${s.toFixed(4)})`);
  // fuegos
  FUEGOS.forEach((id, k) => E.ll[id].forEach((p, i) => p.setAttribute("transform", `skewX(${f1(Math.sin(t * 5.3 + i * 1.7 + k) * 9)}) scale(1 ${(1 + 0.17 * Math.sin(t * 8.1 + i * 2.3 + k * 1.3)).toFixed(3)})`)));
  // la procesión: camina y se ríe
  const o = ox(t), paso = (k) => -Math.abs(Math.sin(t * 4.2 + k)) * 6;
  tr(E.proc, o, 0); tr(E.atras, o * 0.7, 0);
  gira(E.p1, Math.sin(t * 4.2) * 2, 415, 2126, paso(0)); gira(E.p2, Math.sin(t * 4.2 + 1) * 2.2 - 1.5 * reir(t), 965, 2126, paso(0.4)); gira(E.camilla, Math.sin(t * 4.2) * 0.5, 690, 2010, paso(0.2) * 0.7);
  E.at.forEach((g, i) => gira(g, Math.sin(t * 4 + i * 1.4) * 3, [92, 198, 306, 1098][i], 2106, paso(i * 0.9)));
  { const k = (0.62 + 0.42 * reir(t)).toFixed(3); E.risa.forEach((m) => m.setAttribute("transform", `translate(0 -85) scale(1 ${k}) translate(0 85)`)); bocaRisa("lider", 0.1, 0.1); }
  { const k = eBack(pr(t, M.ano - 0.1, M.ano + 0.35)); E.cinta.setAttribute("transform", `translate(768 1957) scale(${Math.max(0.001, k).toFixed(3)}) translate(-768 -1957)`); op(E.cinta, k > 0.01 ? 1 : 0); }
  // el reloj llega a las doce y el muñeco arde
  const hr = eIO(pr(t, M.media - 0.6, M.media + 0.5)); E.ahora.setAttribute("transform", `rotate(${f1(-9 + 9 * hr)} 1170 1630)`); E.amin.setAttribute("transform", `rotate(${f1(-108 + 108 * hr)} 1170 1630)`);
  const fq = t < M.queman - 0.3 ? 0 : eBack(pr(t, M.queman - 0.2, M.queman + 0.5)); E.f97.setAttribute("transform", `scale(${Math.max(0.001, fq).toFixed(3)})`); op(E.muneco2, 1 - 0.0 * fq);
  op(E.petardos, t > M.queman - 0.1 ? 1 : 0); E.pet.forEach((p, i) => { const c = ((t - M.queman) * 0.9 + i * 0.27) % 1; p.style.opacity = f1(cl(1.5 - 1.6 * c) * 100) / 100; const [a, b] = [[1130, 1500], [1330, 1420], [1475, 1530], [960, 1470]][i]; p.setAttribute("transform", `translate(${a} ${b}) scale(${f1((0.3 + 0.9 * eOut(cl(c))) * 100) / 100})`); });
  // los calendarios corren
  texto(E.y97, Math.round(lerp(2026, 1897, eIO(pr(t, W("mil", 1) - 0.4, M.siete + 0.3))))); texto(E.y42, Math.round(lerp(1897, 1842, eIO(pr(t, M.mil2 - 0.4, M.dos + 0.3)))));
  // 1842
  gira(E.h1, Math.sin(t * 2.4) * 2.5, 330, 3440); gira(E.h2, Math.sin(t * 2.1 + 1) * 2.5, 800, 3440);
  { const c = ((t - S[4]) / 1.15 + 10) % 1, k = eOut(c); tr(E.ropa, lerp(415, 560, k), 3275 - Math.sin(k * Math.PI) * 90 + k * 60, k * 70, 1 - 0.45 * k); op(E.ropa, 1 - pr(c, 0.75, 1)); }
  // el historiador busca, niega; el diario se abre
  { const no = t > M.nadie - 0.2 && t < S[6] - 0.1 ? Math.sin(t * 9) * 2.6 : Math.sin(t * 1.8) * 1.2; gira(E.histo, no, 2360, 2860); }
  { const k = eBack(pr(t, M.diario - 0.8, M.diario)); E.diario.setAttribute("transform", `translate(0 ${f1(-14 * k)}) scale(${(0.86 + 0.14 * k).toFixed(3)})`); }
  // el italiano dibuja; el loro cabecea
  gira(E.festa, Math.sin(t * 1.9) * 1.6, 0, 0); E.festa.setAttribute("transform", `translate(1775 1868) rotate(${f1(Math.sin(t * 1.9) * 1.8)})`);
  E.lapiz.setAttribute("transform", `translate(${f1(Math.sin(t * 11) * 4)} ${f1(Math.cos(t * 7) * 2.5)})`); E.loro.setAttribute("transform", `translate(1862 1776) rotate(${f1(Math.sin(t * 3.1) * 6)})`);
  // la ventana quemada se abre
  { const k = eIO(pr(t, M.ciudad - 0.25, M.ciudad + 0.6)); const v = Math.max(0.1, 1 - 0.9 * k); E.hojaI.setAttribute("transform", `translate(${f1(150 * (1 - v))} 0) scale(${v.toFixed(3)} 1)`); E.hojaD.setAttribute("transform", `translate(${f1(-150 * (1 - v))} 0) scale(${v.toFixed(3)} 1)`); op(E.pie, k); }
  // hoy: los gigantes se mecen, la gente mira
  tr(E.gR, 330, 990, Math.sin(t * 1.7) * 1.2); tr(E.gT, 890, 990, Math.sin(t * 1.5 + 1) * 1.3); tr(E.gG, 1400, 990, Math.sin(t * 1.9 + 2) * 1.4); tr(E.brazo, 178, -390, 14 + Math.sin(t * 5) * 14);
  E.g.forEach((g, i) => gira(g, Math.sin(t * 3 + i) * 2.5, [95, 150, 560, 622, 1085, 1140, 1175][i], 994, -Math.abs(Math.sin(t * 5 + i)) * 4));
  // las viudas: lloran con el pañuelo en la boca… y lo bajan en «bigote»
  const llo = (k) => Math.sin(t * 6 + k) * 2.2, baja = eBack(pr(t, M.bigote - 0.12, M.bigote + 0.3));
  gira(E.v1, llo(0), 1690, 996); gira(E.v2, llo(1.5), 1915, 996); bocaRisa("v1", 1.2 + 1.8 * reir(t), 3.4); bocaRisa("v2", 1.2 + 1.8 * reir(t, 1), 3.4);
  tr(E.pa1, lerp(1705, 1727, baja), lerp(864, 908, baja), llo(0) * 1.5, 1.05); tr(E.pa2, lerp(1900, 1878, baja), lerp(864, 908, baja), llo(1) * 1.5, 1.05);
  E.lg.forEach((p, i) => { const c = (t * 1.1 + i * 0.5) % 1, z = i < 2; const x = z ? 1703 + (i % 2) * 6 : 1903 - (i % 2) * 6; p.setAttribute("transform", `translate(${f1(x + (z ? 1 : -1) * c * 26)} ${f1(848 - Math.sin(c * Math.PI) * 12 + c * 40)}) scale(.75)`); p.style.opacity = f1((1 - c) * 100) / 100; });
  E.notas.forEach((c, i) => { const [a, b] = M.notas[i]; op(c, pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))); });
  subs(t);
}
