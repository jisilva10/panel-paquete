// ================= 4. LO QUE SE MUEVE: pintar un fotograma =================
const tr = (el, x, y, r = 0, s = 1, sy) => el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s} ${sy ?? s})`);
const op = (el, v) => el.setAttribute("opacity", f1(cl(v) * 100) / 100);
const E = new Proxy({}, { get: (o, k) => (o[k] ||= $(k)) });
const PZ = {};
// gestos: g(id, {cab, bi, bd, mx, my, boca, cej, ojo})
function gesto(id, t, g) {
  const p = (PZ[id] ||= { c: $(id + "-c"), bi: $(id + "-bi"), bd: $(id + "-bd"), pu: [...$(id + "-c").querySelectorAll(".pu")], oj: [...$(id + "-c").querySelectorAll(".ojos")], bo: [...$(id + "-c").querySelectorAll(".bo")], cj: [...$(id + "-c").querySelectorAll(".cj")], f: id.length * 1.7 + id.charCodeAt(1) });
  tr(p.c, g.cx || 0, -4 + (g.cy || 0) + Math.sin(t * 2.1 + p.f) * 0.7, (g.cab || 0) + Math.sin(t * 1.4 + p.f) * 1.2);
  p.bi.setAttribute("transform", `rotate(${f1(g.bi ?? 10)})`); p.bd.setAttribute("transform", `rotate(${f1(g.bd ?? -10)})`);
  const bl = ((t + p.f) % 3.3) < 0.12 ? 0.12 : g.ojo ?? 1;
  p.oj.forEach((e) => e.setAttribute("transform", `translate(0 ${f1(-42 * (1 - bl))}) scale(1 ${bl})`));
  p.pu.forEach((e) => e.setAttribute("transform", `translate(${f1(g.mx || 0)} ${f1(g.my || 0)})`));
  p.bo.forEach((e) => { e.setAttribute("ry", f1(1.3 + 9 * (g.boca || 0))); e.setAttribute("rx", f1(8 - 2 * (g.boca || 0))); });
  p.cj.forEach((e, i) => e.setAttribute("transform", `translate(0 ${f1(g.cej || 0)}) rotate(${f1((i % 2 ? -1 : 1) * (g.enojo || 0))} ${i % 2 ? 12 : -12} -54)`));
}
const voz = (t) => T.boca[Math.min(T.boca.length - 1, Math.max(0, Math.round(t * T.fps)))] || 0;
const HORA = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.floor(m) % 60).padStart(2, "0")}`;
function contador(t) {
  if (t < M.tumbo - 0.2) return [String(Math.round(lerp(1961, 1989, eIO(pr(t, 0.3, M.tumbo - 0.6))))), "el Muro de Berlín"];
  if (t < S[1] - 0.3) return ["1989", "el Muro de Berlín"];
  const h = (a, b, x, y) => lerp(a * 60, b * 60, pr(t, x, y));
  const D = "9 de noviembre de 1989";
  if (t < S[4]) return [HORA(h(18, 18 + 53 / 60, S[1], S[3])), D];
  if (t < S[7]) return [HORA(h(18 + 53 / 60, 18 + 57 / 60, S[4], S[6])), D];
  if (t < S[8]) return [HORA(h(18 + 57 / 60, 21, S[7], S[8] - 0.4)), D];
  if (t < S[10]) return [HORA(h(21, 23 + 29 / 60, S[8], S[10] - 0.3)), D];
  if (t < S[11] - 0.3) return [t < M.abran ? "23:29" : "23:30", D];
  if (t < S[12] - 0.4) return [Math.round(20000 * eOut(pr(t, S[11] - 0.2, M.veinte + 0.6)) / 50) * 50 + "", "personas en una hora"];
  return null;
}
function pintar(t) {
  const [cx, cy, vw] = camara(t), s = 1080 / vw; let ox = 0, oy = 0;
  const em = pr(t, M.empuja, M.empuja + 0.9); if (em > 0 && em < 1) { ox = Math.sin(t * 60) * 7 * (1 - em); oy = Math.cos(t * 53) * 5 * (1 - em); }
  E.cam.setAttribute("transform", `translate(${f1(540 - cx * s + ox)} ${f1(960 - cy * s + oy)}) scale(${s.toFixed(4)})`);
  // contador de arriba
  const c = contador(t); op(E.reloj, c ? 1 : 0); if (c) { const n = c[0].length > 4 && !c[0].includes(":") ? c[0].replace(/(\d+)(\d{3})$/, "$1.$2") : c[0]; if (E.rnum.textContent !== n) E.rnum.textContent = n; if (E.rtxt.textContent !== c[1]) E.rtxt.textContent = c[1]; }
  // vigía de la torre
  gesto("vig", t, { cab: Math.sin(t * 1.6) * 7, mx: Math.sin(t * 2.2) * 3.2, bi: 14, bd: -120 + Math.sin(t * 3) * 6, cej: -2 });
  // Schabowski y su papel
  const hablaS = t > M.de - 0.05 && t < M.fin[4] + 0.1, busca = t > S[4] - 0.3 && t < M.de - 0.45, final = t > S[13] - 1;
  const conPapel = t < S[1] + 0.15 || t > M.nota + 0.2;
  const gS = { bi: 26, bd: conPapel ? -58 : -14, mx: conPapel ? 3 : -1, my: conPapel ? 3 : 0, cab: conPapel ? 6 : 0 };
  if (t > S[3] - 0.4 && t < S[4]) Object.assign(gS, { mx: -3, my: 0, cab: -7, cej: -5, bi: 26 + 30 * eIO(pr(t, S[3], S[3] + 0.5)) });
  if (busca) Object.assign(gS, { mx: Math.sin(t * 9) * 3.6, my: 3.4, cab: Math.sin(t * 5) * 8, bi: -24 + Math.sin(t * 11) * 14, cej: 1, enojo: 10 });
  if (t >= M.de - 0.45 && t < S[5] + 2) Object.assign(gS, { mx: 0, my: 0, cab: 0, cej: -7, bi: 26, boca: hablaS ? voz(t) : 0 });
  gesto("sch", t, gS);
  const kn = eIO(pr(t, M.nota - 0.5, M.nota + 0.25)), fuera = t >= S[1] + 0.2 && t < M.nota + 0.25;
  const vib = busca ? Math.sin(t * 13) * 5 : Math.sin(t * 1.9) * 1.2;
  tr(E.papel, fuera ? lerp(990, PAX, kn) : PAX, fuera ? lerp(-300, PAY, kn) : PAY + (busca ? Math.sin(t * 9) * 4 : 0), fuera ? lerp(24, 4, kn) : 4 + vib);
  op(E.papel, fuera && t < M.nota - 0.6 ? 0 : 1); op(E.mano, fuera ? 0 : 1); tr(E.mano, PAX - 50, PAY + 6 + (busca ? Math.sin(t * 9) * 4 : 0), 80);
  const bx = lerp(990, PAX + 44, kn) + 260 * eIO(pr(t, M.nota + 0.3, M.nota + 0.9)); tr(E.bnota, bx + 40, lerp(-300, PAY, kn) + 8); op(E.bnota, t > M.nota - 0.65 && t < M.nota + 1 ? 1 : 0);
  E.marca.setAttribute("stroke-dashoffset", f1(200 * (1 - (final ? eOut(pr(t, M.ult - 0.1, M.ult + 0.5)) : eOut(pr(t, M.mañana - 0.3, M.mañana + 0.3)) * (t < S[4] ? 1 : 0)))));
  // la ventana con lo real (siempre muestra un cuadro)
  { const fr = CUADROS.rueda || []; if (fr.length) { const im = fr[Math.min(fr.length - 1, Math.max(0, Math.floor((t - S[3]) * 30)))]; if (E["ven-img"].getAttribute("href") !== im.src) E["ven-img"].setAttribute("href", im.src); } }
  // periodistas
  for (let i = 0; i < 4; i++) { const pr2 = i === 2 && t > M.period - 0.4 && t < S[4] + 0.6; gesto("pe" + i, t, { mx: 3.4, my: -1, cab: 5, bd: pr2 ? lerp(-10, -168, eBack(pr(t, M.period - 0.4, M.period + 0.1))) : -10 + (t > M.de && i % 2 ? -110 * pr(t, M.de + 0.3, M.de + 0.7) : 0), bi: 10, boca: pr2 && t > M.desde - 0.1 ? voz(t) : t > M.inm + 0.3 && t < S[5] + 1 ? 0.7 : 0, cej: t > M.inm ? -5 : 0 }); }
  // la familia, los otros cuartos se prenden y salen
  const vf = pr(t, M.tele + 0.1, M.tele + 0.6), sal = eIO(pr(t, M.miles - 0.1, M.miles + 1.2));
  gesto("fa0", t, { mx: 3.6, bi: 10 + 140 * vf, bd: -10 - 155 * vf, boca: vf * 0.8, cej: -5 * vf, cab: 6 }); gesto("fa1", t, { mx: -3.6, bi: 10 + 155 * vf, bd: -10 - 145 * vf, boca: vf * 0.7, cej: -5 * vf, cab: -6 });
  const sj = -Math.abs(Math.sin(t * 9)) * 9 * vf; tr(E.fa0, 1172, -346 + sj, 0, 0.92); tr(E.fa1, 1428, -346 + sj * 0.8, 0, 0.96);
  for (let i = 0; i < 5; i++) { const k = pr(t, M.tele - 0.2 + i * 0.12, M.tele + 0.1 + i * 0.12); op($("lz" + i), 0.62 * (1 - k)); op($("tv" + i), k); }
  // el jefe de guardia: cena, se ahoga, llama, sale a la barrera, da la orden, se queda solo
  let jx = JX, jy = -14; const g = { bi: 10, bd: -10 };
  const ah = pr(t, M.ahoga - 0.1, M.ahoga + 0.15), enC = t < S[8] - 0.3;
  if (t < S[7] - 0.4) { const mas = Math.sin(t * 7); Object.assign(g, { mx: -3.4, cab: -5, bi: ah > 0 ? 150 : 128 + 8 * Math.sin(t * 3.4), bd: ah > 0 ? -150 : -30, boca: ah > 0 ? 0.9 : Math.max(0, mas) * 0.35, cej: ah > 0 ? -8 : 0, ojo: ah > 0 ? 1.25 : 1 }); if (ah > 0) { g.cab = Math.sin(t * 34) * 5; g.mx = 0; g.cy = Math.sin(t * 30) * 2; } }
  else if (enC) { jx = lerp(JX, 2815, eIO(pr(t, S[7] - 0.4, S[7] + 0.3))); Object.assign(g, { bi: 14 + Math.sin(t * 6) * 18, bd: -150, boca: t < M.nadie ? 0.25 + 0.6 * Math.abs(Math.sin(t * 9)) : 0.1, enojo: 14, cej: 1, mx: 2, cab: 6 }); }
  else if (t < S[12] - 0.5) { jx = 3455; jy = 10; const hab = t > M.abran - 0.05 && t < M.fin[10] + 0.1; Object.assign(g, { mx: -3, cej: -3, enojo: -10, cab: Math.sin(t * 2) * 4 }); if (t > S[10] - 0.5) Object.assign(g, { mx: t < M.abran - 0.6 ? Math.sin(t * 3.4) * 3.6 : 0, cej: t < M.abran - 0.5 ? 0 : -4, enojo: t < M.abran - 0.5 ? -14 : 8, boca: hab ? Math.max(0.35, voz(t)) : 0, bd: lerp(-10, -165, eBack(pr(t, M.abran - 0.1, M.abran + 0.25))), cab: 0 }); if (t > S[11] - 0.3) Object.assign(g, { bi: 12, bd: -12, mx: 3, enojo: -8, cej: -4 }); }
  else { jx = 3455; jy = 10; const tri = pr(t, M.trabajo - 0.2, M.trabajo + 0.3); Object.assign(g, { mx: lerp(3, 0, tri), my: 3 * tri, enojo: -16 * tri, cej: 0, cab: 8 * tri, cy: 3 * tri, bi: 10 + 38 * eIO(pr(t, M.cuidar - 0.3, M.cuidar + 0.2)), bd: -10 - 38 * eIO(pr(t, M.cuidar - 0.3, M.cuidar + 0.2)) }); }
  gesto("jag", t, g); tr(E.jag, jx, jy, 0, 1.08);
  const adentro = enC ? E.mesaJ : E.grit; if (E.jag.nextSibling !== adentro) adentro.parentNode.insertBefore(E.jag, adentro);
  { const cena = t < S[7] - 0.4, vuelo = pr(t, M.ahoga, M.ahoga + 0.8); tr(E.pan, lerp(JX - 98, JX - 150, vuelo), -186 + (ah > 0 ? -60 * Math.sin(vuelo * Math.PI) + 150 * vuelo * vuelo : Math.sin(t * 3.4) * 5), -200 * vuelo); op(E.pan, cena ? 1 : 0);
    op(E.miga, vuelo > 0 && vuelo < 1 ? 1 : 0); [...E.miga.children].forEach((m, i) => { m.setAttribute("cx", f1(JX + (i - 2) * 46 * vuelo)); m.setAttribute("cy", f1(-190 - Math.sin(vuelo * 3) * (30 + i * 9) + 60 * vuelo)); }); }
  const tel = t > S[7] - 0.2 && enC; tr(E.tubo, tel ? jx + 46 : 2900, tel ? -205 : -222, tel ? 0 : -90); 
  op(E.pulso, t > S[7] && t < S[8] - 0.4 ? 1 : 0); E.pulso.setAttribute("stroke-dashoffset", f1(-t * 420));
  { const enc = eBack(pr(t, M.nadie + 0.1, M.nadie + 0.5)); gesto("jef", t, { bi: 10 + 62 * enc, bd: -10 - 62 * enc, cej: -6 * enc, mx: Math.sin(t * 2) * 2, cab: 9 * enc, cy: 3 * enc }); }
  // la multitud
  const ab = eIO(pr(t, M.abran + 0.15, M.abran + 0.9)), corre = Math.max(0, t - (M.abran + 0.55)), llega = pr(t, M.miles + 0.2, M.front + 0.5);
  const emp = t > S[9] - 0.4 && t < M.abran ? 1 : 0;
  GENTE.forEach((q, i) => {
    const el = $("mu" + i); let x = q.x - 30, y = q.y;
    if (t < S[8] - 0.5) { x = lerp(1950 + (i * 31) % 260, q.x - 30, eIO(cl(llega * 1.5 - (i % 9) * 0.06))); y -= llega > 0 && llega < 1 ? Math.abs(Math.sin(t * 11 + i)) * 16 : 0; }
    else if (corre <= 0) { x += emp * (Math.sin(t * 5.2) * 7 + 9); y -= emp * Math.abs(Math.sin(t * 7 + i)) * 7; }
    else { const v = 300 + (i % 7) * 34; let d = x + corre * v; const F = 4900, I = 2900; if (t < S[12] - 0.5) d = I + (((d - I) % (F - I)) + (F - I)) % (F - I); x = d; y -= Math.abs(Math.sin(t * 9 + i)) * 18; }
    const h2 = `#${corre > 0 || emp ? "gr" : "ge"}${q.v}`; const u = $("muu" + i); if (u.getAttribute("href") !== h2) u.setAttribute("href", h2);
    tr(el, x, y, corre > 0 ? Math.sin(t * 9 + i) * 4 : 0, q.s); op(el, (t < M.miles - 0.1 ? 0 : 1) * (t > S[12] - 0.5 ? 1 - pr(t, S[12] - 0.5, S[12]) : 1));
  });
  // catorce guardias; al abrir se apartan
  G14.forEach(([x, y], i) => { const el = $("gg" + i); tr(el, x + 0, y - (t > S[9] ? Math.abs(Math.sin(t * 6 + i)) * 3 : 0) - 30 * ab, 0, 0.72); op(el, t < S[9] - 0.6 || t > S[11] - 0.5 ? (t < S[9] - 0.6 ? 0 : 1 - pr(t, S[11] - 0.5, S[11])) : pr(t, S[9] - 0.6, S[9] - 0.3)); });
  // el gritón del truco: pasa feliz con el pasaporte anulado
  { const v = t > S[8] - 0.6 && t < S[9] + 0.2; op(E.grit, v ? 1 : 0); const k = pr(t, S[8] + 1.2, S[8] + 2.0); tr(E.grit, lerp(3120, 3130, k), 26 - Math.abs(Math.sin(t * 6)) * 8, 0, 1.12); gesto("gri", t, { bi: 160 + Math.sin(t * 12) * 10, bd: -30, boca: t < M.anul ? 0.4 + 0.5 * Math.abs(Math.sin(t * 8)) : 0.25, enojo: t < S[8] + 1.6 ? 12 : -4, cej: -3, mx: 3 });
    const kp = eBack(pr(t, S[8] + 1.5, S[8] + 2.1)); tr(E.pasa, 3330, -270, 7 + Math.sin(t * 2) * 1.5, Math.max(0.001, kp * (t > S[9] - 0.3 ? 1 - pr(t, S[9] - 0.3, S[9]) : 1))); op(E.pasa, v && kp > 0.01 ? 1 : 0);
    const kz = pr(t, M.anul - 0.05, M.anul + 0.13); op(E.sello, kz > 0 ? 1 : 0); tr(E.sello, 0, 20, -14, lerp(2.2, 1, eOut(kz))); }
  // barrera
  E.barr.setAttribute("transform", `translate(3335 -150) rotate(${f1(emp * Math.sin(t * 5.2) * 2.4 + 78 * eBack(ab) )})`);
  // arriba del muro, el trabi, papelitos
  ARRIBA.forEach((a, i) => { const k = eBack(pr(t, M.abran + 0.9 + i * 0.13, M.abran + 1.5 + i * 0.13)); tr($("ar" + i), a.x, -MH - 12 + (1 - k) * 260 - Math.abs(Math.sin(t * 6 + i * 1.3)) * 12, Math.sin(t * 4 + i) * 4, 0.8); op($("ar" + i), k <= 0 ? 0 : 1 - pr(t, S[12] - 0.5, S[12])); });
  tr(E.trab, 2700 + Math.max(0, t - S[11] + 0.6) * 300, -30 - Math.abs(Math.sin(t * 13)) * 2, 0, 1.15); op(E.trab, t > S[11] - 0.8 && t < S[12] - 0.2 ? 1 : 0);
  { const u = t > M.abran + 0.5 && t < S[12]; op(E.conf, u ? 1 - pr(t, S[12] - 0.6, S[12]) : 0); if (u) [...E.conf.children].forEach((e, i) => { const y = ((i * 137 + t * (150 + (i % 5) * 26)) % 900) - 960; e.setAttribute("transform", `translate(${f1(3100 + (i * 277) % 1800 + Math.sin(t * 2 + i) * 30)} ${f1(y)}) rotate(${f1(t * 160 + i * 40)})`); }); }
  // al final las placas del lado del paso se inclinan y caen: ya no hay muro que cuidar
  for (let i = 0; i < 17; i++) { const el = $("pl" + i); if (!el) continue; const x = MX0 + i * 118 + 58; const k = i < 6 || (i > 6 && i < 14) ? eIO(pr(t, M.trabajo + 0.4 + (i % 6) * 0.12, M.trabajo + 1.4 + (i % 6) * 0.12)) : 0; const ya = t > S[13] - 0.2 ? 0 : k; el.setAttribute("transform", ya ? `translate(${x} 0) scale(1 ${f1((1 - ya * 0.97) * 1000) / 1000}) translate(${-x} 0)` : ""); }
  ["n0", "n1", "n2"].forEach((k, i) => { const [a, b] = M.notas[i]; op($(k), pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))); });
  subs(t);
}
