// ================= 4. LO QUE SE MUEVE =================
const tr = (el, x, y, r = 0, s = 1, sy) => el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${(+s).toFixed(3)} ${(+(sy ?? s)).toFixed(3)})`);
const op = (el, v) => el.setAttribute("opacity", f1(cl(v) * 100) / 100);
const tx = (el, s) => { if (el.textContent !== s) el.textContent = s; };
const miles = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const C = {}; const e$ = (id) => (C[id] ||= $(id));
function pintar(t) {
  const [cx, cy, vw] = camara(t); const s = 1080 / vw;
  e$("cam").setAttribute("transform", `translate(${f1(540 - cx * s)} ${f1(960 - cy * s)}) scale(${s.toFixed(4)})`);
  // la familia: al principio Marily enseña su tapa; después la película vuelve al día del sorteo
  const g0 = t < S[1] - 0.1, fiesta = t >= M.ricos - 0.15, busca = t < M.tapa - 0.3;
  op(e$("mar1"), t >= M.pobre - 0.2 && g0 ? 0 : t >= S[1] - 0.1 && !fiesta ? 1 : g0 ? 0 : 0); op(e$("mar2"), t >= M.pobre - 0.2 && g0 ? 1 : 0); op(e$("mar3"), (g0 && t < M.pobre - 0.2) || fiesta ? 1 : 0);
  const salto = fiesta && t < S[5] + 1 ? Math.abs(Math.sin((t - M.ricos) * 9)) : 0;
  op(e$("isa1"), busca || g0 ? 1 : 0); op(e$("isa2"), busca || g0 ? 0 : 1);
  ["mar1", "mar2", "mar3"].forEach((k) => tr(e$(k), 462, 940 - salto * 16, Math.sin(t * 2.6) * 1.6)); tr(e$("isa1"), 530, 940, Math.sin(t * 2.2 + 1) * 1.6); tr(e$("isa2"), 530, 940 - salto * 20, Math.sin(t * 3) * 1.6);
  tr(e$("nene1"), 604, 940 - Math.abs(Math.sin(t * 5)) * (fiesta ? 16 : 3)); tr(e$("nene2"), 694, 940 - Math.abs(Math.sin(t * 4.4 + 1)) * (fiesta ? 16 : 3));
  const gira = Math.cos(eIO(pr(t, 0, 0.7)) * Math.PI * 2); tr(e$("tm"), 498, 940 - 98 * 1.16 - 4 - salto * 16, Math.sin(t * 2.6) * 6, Math.max(0.08, Math.abs(gira)), 1); op(e$("tm"), g0 ? 1 : 0);
  const kt = eBack(pr(t, M.tapa - 0.3, M.tapa + 0.15)); tr(e$("ti"), 568, 940 - 98 * 1.22 - 2 - salto * 20, Math.sin(t * 3) * 6, Math.max(0.01, kt)); op(e$("ti"), kt > 0.02 ? 1 : 0);
  // el premio corre hasta un millón; las monedas se van y las botellas llegan
  tx(e$("premio"), miles(1000000 * eIO(pr(t, S[1] + 0.6, M.pesos + 0.1))));
  for (let i = 0; i < 10; i++) { const k = g0 ? 1 : eBack(pr(t, M.gasta - 0.2 + i * 0.16, M.gasta + 0.2 + i * 0.16)); tr(e$("bo" + i), 656 + (i % 5) * 24, (i < 5 ? 894 : 940) - (1 - Math.min(1, k)) * 40, 0, Math.max(0.01, k)); op(e$("bo" + i), k > 0.02 ? 1 : 0); }
  C.mon ||= [...document.querySelectorAll(".mon")]; C.mon.forEach((m, i) => op(m, g0 ? 0 : t < M.gasta + (5 - i) * 0.25 ? 1 : 0));
  // la tele: el clip por la ventana del canal y los tres dígitos
  verClip("v1", "anuncio", t, S[3] - 0.4, S[4] + 0.5);
  M.d.forEach((a, i) => tx(e$("dg" + i), t >= a - 0.1 - i * 0.12 ? "349"[i] : String(Math.floor(t * 14 + i * 3) % 10)));
  tx(e$("tvn"), t >= M.d[2] || g0 ? "349" : ""); [...e$("ondas").children].forEach((o, i) => op(o, 0.25 + 0.75 * Math.max(0, Math.sin(t * 6 - i * 1.1))));
  for (let i = 0; i < 16; i++) { const a = M.ricos + (i % 8) * 0.09, k = (t - a) / 2.2; tr(e$("bi" + i), 330 + ((i * 67) % 430) + Math.sin(t * 3 + i) * 12, 700 + k * 230, Math.sin(t * 4 + i) * 35); op(e$("bi" + i), k > 0 && k < 1 ? Math.min(1, (1 - k) * 5) : 0); }
  // el barrio
  VEC.forEach(([x], i) => { const a = M.v[Math.min(i, 2)] - 0.1, j = t > a && t < S[7] ? Math.abs(Math.sin((t - a) * 8)) : 0; tr(e$("vec" + i), x + 112, 950 - j * 12, Math.sin(t * 2 + i) * 1.5); tr(e$("tv" + i), x + 146, 950 - 102 - j * 12, 0, Math.max(0.01, eBack(pr(t, a, a + 0.35)))); op(e$("tv" + i), t > a ? 1 : 0); });
  GENTE.forEach(([x, y], i) => { const a = M.v[2] - 0.25 + (i % 9) * 0.05, k = eBack(pr(t, a, a + 0.4)); tr(e$("ge" + i), x, y + (1 - k) * 60 - Math.abs(Math.sin(t * 7 + i)) * 8, 0, Math.max(0.01, k)); op(e$("ge" + i), k > 0.02 ? 1 : 0); });
  // la fábrica
  op(e$("caja"), pr(t, M.fab - 0.2, M.fab + 0.2)); e$("cal1").setAttribute("font-size", 25); tx(e$("cal1"), g0 || t > M.gas ? "25 MAY" : ["FEB", "MAR", "ABR", "MAY"][Math.floor(3.99 * pr(t, S[2], M.gas))]); verClip("v2", "tapa", t, S[6] - 0.3, S[7] - 0.1);
  [0, 1].forEach((i) => tr(e$("oro" + i), 2668 + i * 124, 706, Math.sin(t * 2 + i) * 5, 1 + 0.18 * Math.max(0, Math.sin(pr(t, M.dos + i * 0.25, M.dos + 0.5 + i * 0.25) * Math.PI))));
  for (let i = 0; i < 12; i++) tr(e$("ci" + i), 2190 + ((i * 62 + t * 150) % 744), 930);
  tr(e$("prensa"), 0, Math.abs(Math.sin(t * 9)) * 14); tr(e$("obr"), 2232, G, Math.sin(t * 3) * 1.5);
  const f = eIO(pr(t, M.fab + 0.3, M.och + 1.0)); tx(e$("cont"), miles(800000 * f)); for (let i = 0; i < 31; i++) op(e$("mo" + i), pr(f * 31, i, i + 0.6));
  for (let i = 0; i < 10; i++) { const k = (t * 1.5 + i / 10) % 1, on = t > M.fab && t < S[7] + 0.6; tr(e$("ca" + i), BASE.x + 320 + Math.sin(i * 5) * (14 + 150 * k * k), lerp(970, BASE.y + BASE.h - 20 - f * 330, k * k), t * 200 + i * 40); op(e$("ca" + i), on ? 1 : 0); }
  [0, 1, 2].forEach((i) => { const k = (t * 0.35 + i / 3) % 1; tr(e$("hu" + i), 40 * k, -130 * k); e$("hu" + i).setAttribute("opacity", f1((1 - k) * 90) / 100); });
  verClip("v3", "diario", t, S[7] - 0.4, S[8] - 0.1);
  verClip("v4", "gente", t, S[8] - 0.5, M.q + 0.6);
  tr(e$("jefe"), 3880, 998, Math.sin(t * 2.4) * 1.5); const kq = eBack(pr(t, M.q - 0.25, M.q + 0.15)); tr(e$("b500"), 3826, 898, -5 + Math.sin(t * 3) * 3, Math.max(0.01, kq * 0.82));
  // la calle: se prenden 32, uno tras otro; después, cinco velas
  const tarde = pr(t, S[9] - 0.5, S[9] + 0.6) * (1 - pr(t, S[10] - 0.6, S[10] + 0.4)); op(e$("tarde"), tarde * 0.5);
  CAM.forEach((c, i) => { const a = M.arden - 0.1 + ((i * 7) % 32) * 0.055, k = eOut(pr(t, a, a + 0.4)); tr(e$("fu" + i), -20, -40, 0, 0.9 * k + 0.05 * Math.sin(t * 13 + i), (0.9 + 0.16 * Math.sin(t * 11 + i * 2)) * Math.max(0.01, k)); op(e$("fu" + i), k); });
  C.hum ||= [...document.querySelectorAll(".hum")]; C.hum.forEach((h, i) => { const k = (t * 0.28 + i / 12) % 1; tr(h, 4300 + ((i * 181) % 700) + k * 60, 800 - k * 330, 0, 0.6 + k); op(h, 0.34 * Math.sin(k * Math.PI) * pr(t, M.arden + 0.3, M.arden + 1.6)); });
  VELAS.forEach((_, i) => { const k = pr(t, M.cinco - 0.5 + i * 0.16, M.cinco - 0.25 + i * 0.16); op(e$("ve" + i), k); tr(e$("ve" + i), 0, 0, Math.sin(t * 5 + i) * 1.5); });
  // la Corte
  tx(e$("cal2"), String(Math.round(lerp(1992, 2006, eIO(pr(t, S[10] - 0.1, M.anos + 0.7)))))); const mz = pr(t, M.nada - 0.75, M.nada - 0.2); tr(e$("mazo"), 5722, 900, -12 - 48 * Math.sin(Math.min(1, mz) * Math.PI)); tr(e$("juez"), 5655, 966, Math.sin(t * 1.8) * 1);
  const kz = eBack(pr(t, M.nada - 0.25, M.nada + 0.1)); tr(e$("cero"), 5662, 956, -4, Math.max(0.01, kz)); op(e$("cero"), kz > 0.02 ? 1 : 0);
  // Chile
  tr(e$("barco"), 6060 + Math.sin(t * 0.5) * 60, G + 2 + Math.sin(t * 2) * 3, Math.sin(t * 1.6) * 3); tx(e$("cal3"), "ABR");
  const kf = eIO(pr(t, M.fax - 2.2, M.fax + 0.1)); e$("fax").setAttribute("transform", `translate(${XC + 316} ${f1(894 + 80 * (1 - kf))})`); op(e$("fax"), kf > 0.03 ? 1 : 0); e$("fax").setAttribute("clip-path", "none");
  tr(e$("chi"), XC + 180, 998, Math.sin(t * 2) * 1.5);
  M.notas.forEach(([a, b], i) => op(e$("c" + i), pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))));
  subs(t);
}
