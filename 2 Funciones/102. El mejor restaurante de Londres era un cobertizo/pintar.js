// ================= 4. LO QUE SE MUEVE =================
const tr = (el, x, y, r = 0, s = 1, sy) => el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s} ${sy ?? s})`);
const op = (el, v) => el.setAttribute("opacity", f1(cl(v) * 100) / 100);
const ver = (t, a, b, f = 0.25) => pr(t, a, a + f) * (1 - pr(t, b - f, b));
let E = {}; const CLS = {};
const cls = (c) => (CLS[c] ||= [...document.querySelectorAll("." + c)]);
const mira = (id, dx, dy = 0) => cls("pu-" + id).forEach((g) => g.setAttribute("transform", `translate(${f1(dx)} ${f1(dy)})`));
const parpadea = (t, id, f = 0) => cls("lid-" + id).forEach((g) => g.setAttribute("opacity", (t + f) % 3.1 > 2.97 ? 1 : 0));
const meneo = (t, el, x, y, f = 0, a = 1.6) => tr(el, x, y + Math.abs(Math.sin(t * 2.6 + f)) * -2, Math.sin(t * 1.9 + f) * a);
function pintar(t) {
  let [cx, cy, vw] = camara(t);
  const s = 1080 / vw; let ox = 0, oy = 0; const sk = pr(t, M.uno, M.uno + 0.6); if (sk > 0 && sk < 1) { ox = Math.sin(t * 90) * 9 * (1 - sk); oy = Math.cos(t * 80) * 7 * (1 - sk); }
  E.cam.setAttribute("transform", `translate(${f1(540 - cx * s + ox)} ${f1(960 - cy * s + oy)}) scale(${s.toFixed(4)})`);
  const n = eIO(pr(t, S[8] - 0.4, S[8] + 1.1)); op(E.noche, n * 0.92); op(E.luna, n); op(E.luces, pr(t, M.abrir - 0.1, M.abrir + 0.25) * (0.86 + 0.14 * Math.sin(t * 9)));
  // Butler: normal → foto → teléfono → boina
  const enFoto = t > S[3] + 0.5 && t < S[4] + 0.2, tel = t >= S[4] + 0.2 && t < S[7] + 0.6, bo = t >= S[7] + 0.6 && t < S[12] - 5 ? 1 : t >= S[12] - 0.75 ? 1 : 0;
  const dentro = t < S[9] + 0.3 || t > S[11] + 3;
  op(E.butM, !enFoto && !tel && t < S[4] ? 1 : 0); op(E.butT, tel ? 1 : 0); op(E.butN, !tel && t >= S[7] && dentro ? 1 : 0);
  meneo(t, E.bA, 800, 982); tr(E.bT, 800, 982, Math.sin(t * 5.5) * (t > S[6] ? 3 : 1.2)); meneo(t, E.bN, 800, 982 - 18 * Math.sin(Math.PI * pr(t, M.abrir, M.abrir + 0.45)));
  ["bA", "bT", "bN", "butP", "bC", "bF"].forEach((k, i) => parpadea(t, k, i * 0.7));
  mira("bA", t < S[1] ? 1.6 * pr(t, M.cob, M.nunca) : t > S[2] ? 2 : 0, t > S[2] ? -2 : t < S[1] ? 1.5 * pr(t, M.cob, M.nunca) : 0); mira("bT", Math.sin(t * 2) * 1.5, 0); mira("butP", 2, 0.8); mira("bC", -2, 0);
  // gancho: Nº 1 en el techo, la campana y el plato vacío
  const r1 = t < S[1] + 0.4 || t >= M.uno; op(E.rotA, r1 ? 1 : 0); op(E.rotB, r1 ? 0 : 1);
  const cu = eBack(pr(t, M.nunca + 0.05, M.nunca + 0.6)) * (1 - pr(t, S[1] - 0.2, S[1] + 0.3)); tr(E.campana, 10 * cu, -46 * cu, 0); op(E.mosca, pr(t, M.nunca + 0.1, M.nunca + 0.3)); tr(E.mosca, 897 + Math.sin(t * 7) * 16, 884 + Math.cos(t * 9) * 8);
  op(E.servicio, t < S[1] + 0.6 ? 1 : 0); op(E.laptop, t < S[1] + 0.6 ? 0 : 1);
  // la ventana con el clip
  const v0 = S[1] - 0.15, v1 = S[1] + 3.5, vk = eIO(pr(t, v0, v0 + 0.5)) * (1 - eIO(pr(t, v1, v1 + 0.5))); E.pd1.setAttribute("transform", `translate(-80 0) scale(${Math.max(0.06, 1 - vk * 0.94).toFixed(3)} 1) translate(80 0)`); E.pd2.setAttribute("transform", `translate(80 0) scale(${Math.max(0.06, 1 - vk * 0.94).toFixed(3)} 1) translate(-80 0)`);
  op(E.fte, vk);
  ponerClip("real", "cobertizo", t, v0);
  E.bl.forEach((g, i) => { const k = eOut(pr(t, M.libras - 0.45 + i * 0.13, M.libras + 0.25 + i * 0.13)); tr(g, [714, 888, 708, 902][i], lerp(660, [838, 822, 884, 872][i], k), [-12, 10, 8, -9][i] + Math.sin(t * 3 + i) * 4); op(g, k * (1 - pr(t, S[2] - 0.2, S[2] + 0.2))); });
  const ki = eBack(pr(t, S[2] + 0.35, S[2] + 0.95)); E.idea.setAttribute("transform", `translate(838 768) scale(${Math.max(0.001, ki).toFixed(3)}) translate(-838 -768)`); op(E.idea, ki > 0.01 && t < S[3] + 0.1 ? 1 : 0);
  { const k = pr(t, M.falso - 0.35, M.falso - 0.15); E.falso.setAttribute("transform", `translate(880 712) rotate(-13) scale(${(2 - eOut(k)).toFixed(3)})`); op(E.falso, k); }
  // el estudio
  op(E.estudio, t < S[4] + 0.2 ? 1 : 0); op(E.res3, t < S[8] - 0.4 ? 1 : 0); op(E.mesa3, t >= S[4] + 0.2 && t < S[10] + 1 ? 1 : 0); op(E.butS, enFoto ? 1 : 0); meneo(t, E.butP, 236, 958, 0, 1);
  { const k = eOut(pr(t, M.espuma - 0.15, M.espuma + 0.25)); tr(E.lata, lerp(700, 586, k), 880, (1 - k) * 20); op(E.lata, k > 0 ? 1 : 0); }
  const flip = (a, b, t0, t1, t2) => { op(a, ver(t, t0, t1 + 0.1, 0.12)); op(b, ver(t, t1, t2, 0.12)); };
  flip(E.t1, E.t2, S[3] + 0.1, M.espuma, S[4] + 0.1); flip(E.t3, E.t4, M.esto - 0.6, M.propio, S[4] + 0.1);
  // el montacargas y su puesto
  const ly = liftY(t), bamb = t > S[5] ? Math.sin(t * 6) * 1.6 : Math.sin(t * 2) * 0.8; tr(E.lift, SX, ly, bamb); E.soga.setAttribute("y2", f1(ly - 150)); const nn = rango(t); const tx = (nn === 1 ? "Nº 1" : String(nn).replace(/\B(?=(\d{3})+$)/g, ".")); if (E.rank.textContent !== tx) E.rank.textContent = tx;
  { const k = eBack(pr(t, M.uno, M.uno + 0.4)); E.corona.setAttribute("transform", `translate(0 ${f1(-138 - (1 - k) * 90)})`); op(E.corona, k > 0 ? 1 : 0); }
  op(E.confeti, t > M.uno && t < S[8] + 0.6 ? 1 : 0); if (t > M.uno) cls("cf").forEach((c, i) => { const a = i * 2.4, q = t - M.uno, v = 260 + (i * 53) % 260; c.setAttribute("transform", `translate(${f1(SX + Math.cos(a) * v * eOut(pr(q, 0, 1.2)))} ${f1(TOPE - 120 + Math.sin(a) * v * 0.8 * eOut(pr(q, 0, 1.2)) - 90 + q * q * 60)}) rotate(${f1(q * 200 + i * 40)})`); });
  // amigos y reseñas
  op(E.amigos, t > S[3] && t < S[8] ? 1 : 0); E.ag.forEach((g, i) => { meneo(t, g, 1372 + i * 76, 1000, i * 1.4); parpadea(t, "am" + i, i); mira("am" + i, 0, 3); });
  E.rs.forEach((g, i) => { const a = S[5] - 0.2 + i * 0.36, k = pr(t, a, a + 1.0), x0 = 1372 + (i % 3) * 76, ty = liftY(Math.min(t, a + 1)) - 60; op(g, k > 0 && k < 1 ? Math.min(1, k * 6) : 0); tr(g, lerp(x0, SX, eIO(k)), lerp(822, ty, eIO(k)) - Math.sin(k * Math.PI) * 60, Math.sin(i * 3) * 10, 0.85 + 0.3 * Math.sin(k * Math.PI)); });
  // teléfono
  E.ll.forEach((g, i) => { const a = S[6] - 0.2 + i * 0.28; const k = eBack(pr(t, a, a + 0.25)); op(g, (k > 0 ? 1 : 0) * (1 - pr(t, S[7], S[7] + 0.4))); tr(g, Math.sin(t * 24 + i) * 0.9, 0); });
  { const k = eBack(pr(t, M.siempre - 0.35, M.siempre + 0.05)); tr(E.lleno, 800, 700 - (1 - k) * 40, Math.sin(t * 3) * 2); op(E.lleno, k > 0 && t < S[8] - 0.4 ? 1 : 0); }
  op(E.vacias, pr(t, S[6], S[6] + 0.1) * (t < S[8] - 0.4 ? 1 : 0));
  // la noche
  const fx = filaX(t); op(E.fila, t > S[8] + 0.2 && t < M.da + 1.2 ? 1 : 0); tr(E.fila, fx, 1000 - Math.abs(Math.sin(t * 6)) * 5); E.vv.forEach((g, i) => tr(g, -100 - i * 92, Math.abs(Math.sin(t * 6 + i)) * 4, Math.sin(t * 5 + i) * 3)); mira("bF", -2, 0);
  op(E.clientes, pr(t, M.da + 1.2, M.da + 1.3)); op(E.comida, pr(t, M.da + 1.2, M.da + 1.3)); [E.cA, E.cB, E.cC, E.cD].forEach((g, i) => { meneo(t, g, [-196, -76, 108, 226][i], 1000, i * 1.7, 2.4); parpadea(t, "c" + (i + 1), i * 0.8); mira("c" + (i + 1), i % 2 ? -2 : 2, 1); });
  op(E.bandejas, pr(t, S[8], S[8] + 0.2)); const mw = t > S[9]; E.mw.forEach((r, i) => r.setAttribute("fill", mw && Math.sin(t * 7 + i * 2) > -0.75 ? "#e8b84a" : "#3a3f45"));
  { const a = M.da + 1.5; const k = Math.max(ver(t, a, S[10] - 0.1, 0.12), ver(t, M.oiga - 0.1, S[11], 0.12)); tr(E.ding, 1086, 792, Math.sin(t * 30) * 4, 0.9 + 0.1 * k); op(E.ding, k); }
  op(E.dj, pr(t, S[8] + 0.2, S[8] + 0.3)); tr(E.djp, 1436, 1000 - Math.abs(Math.sin(t * 5.2)) * 7, Math.sin(t * 5.2) * 4); parpadea(t, "dj", 1);
  E.ru.forEach((g, i) => { const a = S[10] + 0.1 + i * 0.35; op(g, t > a && t < S[11] - 0.1 ? 1 : 0); tr(g, Math.sin(t * 3 + i) * 5, -((t - a) * 26) % 46); });
  op(E.clienta, t > S[10] + 1 ? 1 : 0); tr(E.clp, 440, 1000, Math.sin(t * 2.4) * 2.4); parpadea(t, "cl", 0.4); mira("cl", 2.4, 0); tr(E.bC, 556, 1000, Math.sin(t * 1.5) * 1); { const k = eBack(pr(t, M.clienta + 0.1, M.clienta + 0.45)); E.globo.setAttribute("transform", `translate(440 800) scale(${Math.max(0.001, k).toFixed(3)}) translate(-440 -800)`); op(E.globo, k > 0 ? 1 : 0); }
  // cinco estrellas de cartón: se caen de a una
  op(E.cinco, pr(t, S[12] - 0.6, S[12] - 0.5)); E.es.forEach((g, i) => { const a = M.cinco + 0.3 + [2, 0, 3, 1, 4][i] * 0.2, k = pr(t, a, a + 0.6); tr(g, 716 + i * 42, 738 + (i % 2) * -6 + k * k * 190, Math.sin(t * 2 + i) * 6 + k * 160); });
  cls("mo-cl").forEach((m) => m.setAttribute("transform", `translate(0 ${f1(-98 * (1 - (0.8 + 0.4 * Math.abs(Math.sin(t * 8)))))}) scale(1 ${(0.8 + 0.4 * Math.abs(Math.sin(t * 8))).toFixed(2)})`));
  E.gallina.setAttribute("transform", `translate(${f1(Math.sin(t * 1.3) * 6)} ${f1(-Math.abs(Math.sin(t * 5)) * 2)})`);
  E.notas.forEach((c, i) => { const [a, b] = M.notas[i]; op(c, pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))); });
  subs(t);
}

