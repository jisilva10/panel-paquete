const TX = [1078, 1132, 1186, 1240, 1294, 1348, 1402, 1456, 1510, 1560];
let E = {};
function pintar(t) {
  const [cx, cy, vw] = camara(t); const s = 1080 / vw;
  E.cam.setAttribute("transform", `translate(${f1(540 - cx * s)} ${f1(960 - cy * s)}) scale(${s.toFixed(4)})`);
  const v = boca(t, "NARRADOR"), hooked = t < S[1] + 0.35;
  // relojes que corren
  const mn = minutos(t); for (let i = 0; i < 3; i++) { E.rh[i].setAttribute("transform", `rotate(${f1(270 + mn * 0.5)})`); E.rm[i].setAttribute("transform", `rotate(${f1(mn * 6)})`); }
  // fuego y humo
  FL.forEach((f, i) => { const k = fuego(t, f[3]); op(E.fg[i], k > 0.02 ? 1 : 0); if (k > 0.02) { const a = 0.86 + 0.16 * Math.sin(t * 11 + i * 2.1) + 0.07 * Math.sin(t * 23 + i); E.fg[i].setAttribute("transform", `translate(${f[0]} ${f[1]}) skewX(${f1(5 * Math.sin(t * 7 + i * 1.7))}) scale(${(k * (0.95 + 0.06 * Math.sin(t * 13 + i))).toFixed(3)} ${(k * a).toFixed(3)}) translate(${-f[0]} ${-f[1]})`); } });
  const fh = Math.max(antes(t), pr(t, S[8], S[8] + 2)) * (1 - 0.35 * pr(t, S[10], S[10] + 1));
  E.hum.forEach((e, i) => { const c = (t * 0.22 + i / 16) % 1; e.setAttribute("transform", `translate(${f1(1700 + (i * 137) % 460 + c * 90 + Math.sin(t + i) * 12)} ${f1(170 - c * 620)}) scale(${(0.6 + c * 1.7).toFixed(2)})`); op(e, fh * 0.6 * Math.min(1, c * 5) * (1 - c)); });
  op(E.humr, fuego(t, 3) * 0.9);
  op($("letr"), pr(t, 2.85, 3.05));   // el texto del gancho va encima: el letrero espera
  // la gente de la radio
  const mv = (el, x, y, k, r = 0) => tr(el, x, y - Math.abs(Math.sin(t * k)) * 3, r);
  mv(E.locu, 1764, 597, hooked || t > S[9] - 0.8 ? 7 : 2.4, Math.sin(t * (hooked || t > S[9] - 0.8 ? 6 : 2)) * 2.2); E.mloc.forEach((m) => m.setAttribute("ry", f1(0.9 + 5.2 * v)));
  const lej = t < S[11] - 0.4; op(E.paez, lej ? 1 : 0); tr(E.paez, 1956, 597 - Math.abs(Math.sin(t * 3)) * 3, Math.sin(t * 2.6) * 2 - 5 * Math.sin(Math.PI * pr(t, M.vivo, M.vivo + 0.6))); E.mpz.forEach((m) => m.setAttribute("ry", f1(0.9 + (t > S[4] - 1 && t < S[5] ? 4.6 * v : 0))));
  tr(E.mini, 2060, 597 - Math.abs(Math.sin(t * 2.7 + 1)) * 3 - 14 * Math.sin(Math.PI * pr(t, M.min, M.min + 0.5)), Math.sin(t * 2.2) * 2);
  const du = t > S[1] && t < S[6] - 0.9 ? 1 : 0; [0, 1].forEach((i) => { op(E.duo[i], du); const canta = t < M.cortan; tr(E.duo[i], [2142, 2204][i], 597 - (canta ? Math.abs(Math.sin(t * 4 + i)) * 4 : 0), canta ? Math.sin(t * 4 + i) * 4 : 0); }); E.mduo.forEach((m) => m.setAttribute("ry", f1(t < M.cortan ? 1.5 + 2.6 * Math.abs(Math.sin(t * 6)) : 0.9)));
  // la casa que oye
  const cree = t > S[9]; E.fam.forEach((g, i) => { const [x, ph] = [[622, 0], [862, 1.3], [928, 2.1]][i]; tr(g, x, 992 - Math.abs(Math.sin(t * (cree ? 1.6 : 2.6) + ph)) * 3, Math.sin(t * 1.5 + ph) * 2.4); });
  E.ond.forEach((e, i) => op(e, 0.25 + 0.75 * Math.max(0, Math.sin(t * 6 - i * 1.1)))); E.aguja.setAttribute("transform", `translate(${f1(8 * Math.sin(t * 0.9))} 0)`);
  // lo que inventa la radio, en verde
  const kf = pr(t, M.mar - 0.5, M.mar + 0.3) * (1 - pr(t, S[4] - 0.2, S[4] + 0.4)); op(E.fic, kf);
  [[-1250, 0, 1.2], [-930, 0.25, 0.8], [-1130, 0.4, 0.6]].forEach(([x, d, sc], i) => { const k = eOut(pr(t, M.mar - 0.1 + d, M.mar + 1.5 + d)); const y1 = [918, 660, 560][i]; tr(E.pl[i], x + (1 - k) * 160, lerp(y1 - 520, y1, k) + (i ? Math.sin(t * 2.4 + i) * 9 : 0), (1 - k) * 12 + (i ? Math.sin(t * 2 + i) * 3 : 0), sc); });
  E.mars.setAttribute("transform", `translate(0 ${f1(-Math.abs(Math.sin(t * 5)) * 7)})`); op(E.mars, pr(t, M.mar + 1.2, M.mar + 1.5));
  const kd = pr(t, M.desint, M.desint + 0.25), fr = kd * (1 - pr(t, M.desint + 0.55, M.desint + 0.8)); op(E.rayo, fr * 0.9); op(E.rayo2, fr);
  op(E.pzv, pr(t, M.mar + 0.6, M.mar + 1) * (1 - pr(t, M.desint + 0.18, M.desint + 0.4))); tr(E.pzv, -872 + (kd ? Math.sin(t * 90) * 5 : 0), 994 - Math.abs(Math.sin(t * 5)) * 5, Math.sin(t * 4) * 3); E.mpv.forEach((m) => m.setAttribute("ry", f1(0.9 + 4.6 * v)));
  E.polvo.forEach((e, i) => { const k = pr(t, M.desint + 0.2, M.desint + 1.7), a = i * 2.4, r = 30 + (i % 5) * 28; tr(e, -872 + Math.cos(a) * r * eOut(k) * 1.6, 920 + Math.sin(a) * r * eOut(k) + 60 * k * k - 20, t * 160 + i * 40, 1 - k * 0.5); op(e, k > 0 && k < 1 ? 1 - k : 0); });
  // los que huyen
  HU.forEach((i) => { const x = [1420, 1520, 1610, 1330, 1250][i] - Math.max(0, t - (S[5] - 0.6)) * 58; op(E.hu[i], t > S[5] - 1 && t < S[7] - 0.8 ? 1 : 0); tr(E.hu[i], x, 996 - Math.abs(Math.sin(t * 9 + i * 1.2)) * 11, Math.sin(t * 9 + i) * 4); });
  // la multitud
  op(E.turba, hooked || t > S[7] - 0.9 ? 1 : 0); const av = eIO(pr(t, S[7] - 0.7, M.gas)); TU.forEach((i) => tr(E.tu[i], TX[i] - (hooked ? 0 : (1 - av) * 90), 996 - Math.abs(Math.sin(t * 6 + i * 1.7)) * 9, Math.sin(t * 5 + i * 1.3) * 4));
  E.pied.forEach((e, i) => { const k = pr(t, M.piedras - 0.1 + i * 0.22, M.piedras + 0.75 + i * 0.22); tr(e, lerp(1380 + i * 30, 1604, k), lerp(905, [860, 720, 520, 690, 880][i], k) - Math.sin(k * Math.PI) * 90, k * 500, 1.5); op(e, k > 0 && k < 1 ? 1 : 0); });
  // la página real en la ventana de al lado
  { const im = IMG.pag; if (im && im.complete && im.naturalWidth && !E.fotoV.getAttribute("href")) E.fotoV.setAttribute("href", im.src); }
  const ka = eIO(pr(t, S[10] - 0.35, S[10] + 0.45)); E.post0.setAttribute("transform", `translate(2350 570) scale(${(1 - ka * 0.97).toFixed(3)} 1)`); E.post1.setAttribute("transform", `translate(2700 570) scale(${(1 - ka * 0.97).toFixed(3)} 1)`);
  // el reportero por los techos y ante el juez
  const xp = pxT(t); op(E.paezt, t > S[11] - 0.9 && t < M.meses + 0.1 ? 1 : 0); tr(E.paezt, xp, techo(xp) - Math.abs(Math.sin(t * 10)) * 16, 8 + Math.sin(t * 10) * 5);
  op(E.paezj, pr(t, M.meses + 0.12, M.meses + 0.16)); const sal = Math.abs(Math.sin(Math.PI * pr(t, M.libre, M.libre + 0.9) * 2)) * 16; tr(E.paezj, 3170, 688 - sal, Math.sin(t * 2.4) * 2); tr(E.juez, 3390, 672, Math.sin(t * 2) * 2); tr(E.mazo, 3344, 622, -34 * Math.sin(Math.PI * pr(t, M.libre - 0.35, M.libre + 0.15)));
  // los soldados, solos en el campo con la vaca
  const ks = t > S[10] ? 1 : 0; op(E.camion, ks); tr(E.camion, -1530, 994); SO.forEach((i) => { op(E.so[i], ks); tr(E.so[i], [-1330, -1265, -1200, -1140, -1395][i], 996 - Math.abs(Math.sin(t * 2.4 + i)) * 3, Math.sin(t * 1.8 + i * 1.4) * 4); });
  E.vaca.setAttribute("transform", `translate(-985 994) scale(${t > S[10] ? -1 : 1} 1) rotate(${f1(Math.sin(t * 2) * 1.2)})`); op(E.vaca, t > M.mar - 1 && t < S[5] ? 0 : 1);
  E.notas.forEach((c, i) => { const [a, b] = M.notas[i]; op(c, pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))); });
  subs(t);
}
