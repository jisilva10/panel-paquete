// ================= 4. LO QUE SE MUEVE =================
const tr = (el, x, y, r = 0, s = 1, sy) => el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${(+s).toFixed(3)} ${(+(sy ?? s)).toFixed(3)})`);
const op = (el, v) => el.setAttribute("opacity", f1(cl(v) * 100) / 100);
const C = {}; const e$ = (id) => (C[id] ||= $(id));
const chx = (y) => { for (let i = 0; i < CH.length - 1; i++) if (y >= CH[i][1] && y <= CH[i + 1][1]) return lerp(CH[i][0], CH[i + 1][0], (y - CH[i][1]) / (CH[i + 1][1] - CH[i][1])); return HX; };
function pintar(t) {
  const [cx, cy, vw] = camara(t); const s = 1080 / vw; let ox = 0, oy = 0;
  const sk = pr(t, M.truena - 0.1, M.humo + 0.5); if (sk > 0 && sk < 1) { ox = Math.sin(t * 95) * 9 * (1 - sk); oy = Math.cos(t * 81) * 8 * (1 - sk); }
  e$("cam").setAttribute("transform", `translate(${f1(540 - cx * s + ox)} ${f1(960 - cy * s + oy)}) scale(${s.toFixed(4)})`);
  const H = alto(t), B = 1.14 * H, top = G - H, g0 = t < S[1] - 0.05;
  // el magma: burbujea y sube por la chimenea
  const lv = t < S[4] ? 2150 : t < S[5] ? lerp(2150, 1560, eIO(pr(t, S[4] + 1, S[5]))) : lerp(1560, 1010, eIO(pr(t, S[5] - 0.3, M.humo)));
  e$("lvr").setAttribute("y", f1(lv)); tr(e$("gota"), chx(lv + 10), lv + 4 + Math.sin(t * 7) * 4, Math.sin(t * 3) * 8, 1 + 0.1 * Math.sin(t * 9)); op(e$("gota"), lv < 2080 && t < M.humo - 0.2 ? 1 : 0);
  for (let i = 0; i < 18; i++) { const k = (t * (0.16 + (i % 4) * 0.03) + i * 0.137) % 1; tr(e$("bu" + i), 1860 + ((i * 331) % 1090) + Math.sin(t * 1.6 + i) * 18, 2830 - k * 640, 0, 0.4 + k * 0.8); op(e$("bu" + i), Math.sin(k * Math.PI)); }
  C.ola ||= [...document.querySelectorAll(".ola")]; C.ola.forEach((o, i) => o.setAttribute("stroke-dashoffset", f1((i % 2 ? 1 : -1) * t * 60)));
  // la mina imaginada
  op(e$("mina"), pr(t, M.mina - 0.55, M.mina - 0.05) * (1 - pr(t, S[2] - 0.2, S[2] + 0.4)));
  // la basura cae y se pierde por la chimenea
  const tira = g0 || (t > S[2] - 0.4 && t < S[3] - 0.1);
  for (let i = 0; i < NB; i++) { const k = (t * 0.62 + i / NB) % 1, y = 930 + 620 * k * k, x = k < 0.35 ? lerp(2352, HX, eOut(k / 0.35)) : y < 1060 ? HX : chx(y); tr(e$("ba" + i), x + Math.sin(i * 3) * 6, y, t * 190 + i * 60, 0.95); op(e$("ba" + i), tira ? Math.min(1, k * 12, (1 - k) * 4) : 0); }
  C.ato ||= [...document.querySelectorAll(".ato")]; C.ato.forEach((o) => op(o, t < S[5] ? 1 : 0));
  for (let i = 0; i < 7; i++) { const k = (t * 0.9 + i / 7) % 1, on = pr(t, M.calor + 0.9, M.calor + 1.3) * (t < S[4] + 0.6 ? 1 : 0), y = 1080 + 420 * k * k; tr(e$("pi" + i), chx(y) + Math.sin(i * 5 + k * 14) * 14, y, t * 260 + i * 50); op(e$("pi" + i), on * Math.min(1, (1 - k) * 4)); }
  for (let i = 0; i < 8; i++) { const k = (t * 0.45 + i / 8) % 1, on = t > S[3] - 0.3 && t < S[4] ? 1 : 0; tr(e$("va" + i), HX - 48 + (i % 4) * 32, 1000 - k * 96, 0, 0.8 + k * 0.4); op(e$("va" + i), on * Math.sin(k * Math.PI) * 0.9); }
  // Dionisio
  const en1 = tira, en2 = !en1 && t < S[3] - 0.1; op(e$("d1"), en1 ? 1 : 0); op(e$("d2"), en2 ? 1 : 0); tr(e$("d1"), 2302, G, 2 + Math.sin(t * 5.4) * 3.4); tr(e$("d2"), 2302, G, Math.sin(t * 2.2) * 1.6);
  const cor = eIO(pr(t, M.humo - 0.4, S[6] - 0.1)); tr(e$("d3"), 2590 + cor * 150, G - Math.abs(Math.sin(t * 11)) * (t > M.truena - 0.2 ? 12 : 2), Math.sin(t * 17) * (t > M.truena - 0.2 ? 3 : 0.8)); op(e$("d3"), t > S[4] + 1 && t < S[6] - 0.15 ? 1 : 0);
  tr(e$("d4"), 2698, G, Math.sin(t * 6) * 2.4); op(e$("d4"), t >= S[6] - 0.15 && t < S[7] + 1.5 ? 1 : 0);
  [0, 1, 2].forEach((i) => { const on = t > S[3] - 0.1 && t < S[4] + 1; tr(e$("n" + i), [2318, 2484, 2552][i], G - Math.abs(Math.sin(t * 4.6 + i * 1.3)) * 9, Math.sin(t * 3 + i * 2) * 3); op(e$("n" + i), on ? 1 : 0); });
  // la tierra se hincha y nace el cerro
  const hin = eOut(pr(t, M.hincha - 0.25, M.humo)) * 62, HH = Math.max(H, t < M.humo - 0.2 ? hin : Math.max(hin, 0) * (1 - pr(t, S[6] - 0.9, S[6]))), BB = Math.max(B, 1.5 * HH + (HH > 1 ? 40 : 0)), cr = Math.min(64, 14 + HH * 0.13);
  if (HH > 2) {
    const y = G - HH; const izq = [[HX - BB, G + 6], [HX - BB * 0.72, G - HH * 0.2], [HX - BB * 0.42, G - HH * 0.52], [HX - cr * 1.2, y]], der = [[HX + cr * 1.2, y], [HX + BB * 0.42, G - HH * 0.52], [HX + BB * 0.72, G - HH * 0.2], [HX + BB, G + 6]], pt = (a) => a.map((p) => p.map(f1).join(" ")).join("L");
    e$("cono").setAttribute("d", `M${pt(izq)}Q${HX} ${f1(y + cr * 0.75)} ${pt(der)}Z`);
    let d = ""; for (let i = 1; i < 9; i++) { const k = i / 9, x0 = lerp(-BB, BB, k), xt = lerp(-cr, cr, k); d += `M${f1(HX + xt * 1.5)} ${f1(y + HH * (0.14 + 0.05 * (i % 3)))}L${f1(HX + x0 * 0.86)} ${f1(G - HH * (0.06 + 0.05 * (i % 2)))}`; } e$("conoL").setAttribute("d", d);
    const w = 9 + HH * 0.035; e$("conoC").setAttribute("d", t > M.humo - 0.3 ? `M${f1(HX - cr * 0.9)} ${f1(y + 4)}Q${f1(HX - w)} ${f1(y + cr * 0.8)} ${f1(HX - w)} ${f1(y + cr * 1.6)}L${HX - 33} ${G + 62}L${HX + 33} ${G + 62}L${f1(HX + w)} ${f1(y + cr * 1.6)}Q${f1(HX + w)} ${f1(y + cr * 0.8)} ${f1(HX + cr * 0.9)} ${f1(y + 4)}Q${HX} ${f1(y + cr * 0.6)} ${f1(HX - cr * 0.9)} ${f1(y + 4)}Z` : ""); e$("conoD").setAttribute("d", t > M.humo - 0.3 ? `M${f1(HX - w * 0.4)} ${f1(y + cr * 0.9)}L${HX - 15} ${G + 62}L${HX + 15} ${G + 62}L${f1(HX + w * 0.4)} ${f1(y + cr * 0.9)}Z` : "");
  } else ["cono", "conoL", "conoC", "conoD"].forEach((k) => e$(k).setAttribute("d", ""));
  op(e$("grietas"), pr(t, M.truena - 0.15, M.truena + 0.15) * (H < 60 ? 1 : 0)); op(e$("buey"), 1 - pr(t, M.truena, M.truena + 0.5)); tr(e$("buey"), 2852 + pr(t, M.truena - 0.1, M.truena + 0.6) * 160, G, Math.sin(t * 1.5) * 0.6); op(e$("milpa"), 1 - pr(t, S[7] + 1.5, S[7] + 3));
  // el humo sube y se abre; las bombas saltan
  const gr = 0.34 + H / 520, vida = pr(t, M.humo - 0.25, M.humo + 0.4);
  for (let i = 0; i < NH; i++) { const k = (t * 0.24 + i / NH) % 1, nace = t - k / 0.24; const y = top - k * (420 + 900 * gr), x = HX + Math.sin(i * 2.4 + t * 0.4) * (20 + 150 * k) * gr + k * k * 170 * gr; tr(e$("hu" + i), x, y, i * 40 + t * 8, gr * (0.45 + 1.7 * k)); op(e$("hu" + i), nace > M.humo - 0.3 ? vida * Math.min(1, k * 9, (1 - k) * 3) * 0.95 : 0); }
  for (let i = 0; i < NBO; i++) { const k = (t * 0.55 + i / NBO) % 1, a = Math.sin(i * 7.3) * 1.1, z = 0.5 + H / 420; tr(e$("bo" + i), HX + a * 300 * k * z, top - (520 * k - 620 * k * k) * z, 0, 0.5 + H / 500); op(e$("bo" + i), t > S[6] - 0.3 ? Math.min(1, k * 14, (1 - k) * 6) : 0); }
  // la lava avanza y se traga San Juan
  const fx = frente(t); if (t > S[7] - 0.4) {
    const p = [], xe = HX - 0.55 * B; for (let x = fx; x <= xe; x += 16) p.push([x, G + 4 - (G + 4 - lavaY(x)) * Math.sqrt(cl((x - fx) / 90)) * lerp(1, 0.7, cl((x - 1700) / 500))]);
    if (p.length > 3) { const d = sm(p, false); e$("lava").setAttribute("d", d + `L${f1(xe)} ${G + 6}L${f1(fx)} ${G + 6}Z`); let r = "", a = ""; for (let j = 0; j < 46; j++) { const x = Math.ceil(fx / 41) * 41 + j * 41 + 20; if (x > xe - 20) break; const u = cl((x - fx) / 90), y0 = lavaY(x) * u + G * (1 - u), v = ((x * 7) % 5) * 9; const z = `M${x} ${f1(lerp(y0, G, 0.25))}l${-8 + (v % 17)} ${f1((G - y0) * 0.24)}l${10 - (v % 13)} ${f1((G - y0) * 0.26)}`; if (x - fx < 420 || (x * 3) % 5 < 2) r += z; if (x - fx < 260) a += z; } r += `M${f1(fx + 4)} ${G}Q${f1(fx + 8)} ${G - 60} ${f1(fx + 50)} ${G - 96}`; e$("lavaR").setAttribute("d", r); e$("lavaA").setAttribute("d", a); }
  } else ["lava", "lavaR", "lavaA"].forEach((k) => e$(k).setAttribute("d", ""));
  op(e$("lavaR"), 0.75 + 0.25 * Math.sin(t * 5));
  GENTE.forEach(([x], i) => { const d = Math.max(0, t - (S[7] - 0.8)); tr(e$("ge" + i), x + 270 - d * 330 - i * d * 4, G - Math.abs(Math.sin(t * 7 + i * 1.1)) * 10, Math.sin(t * 7 + i) * 3.4); op(e$("ge" + i), t > S[6] && d < 7 ? 1 : 0); });
  verClip("v2", "lava", t, S[7] - 0.1); verClip("v3", "iglesia", t, M.deja - 0.2);
  // el letrero: un martillazo
  const kl = eBack(pr(t, M.clava - 0.2, M.clava + 0.15)); e$("letr").setAttribute("transform", `rotate(${f1((1 - kl) * -14 + Math.sin(t * 2) * 0.5)} 3139 780)`); tr(e$("d5"), 3322, G, Math.sin(t * 2.6) * 2 - 7 * Math.sin(pr(t, M.clava - 0.35, M.clava + 0.2) * Math.PI));
  // Ripley
  const pide = t > S[10]; op(e$("r1"), pide ? 0 : 1); op(e$("r2"), pide ? 1 : 0); ["r1", "r2"].forEach((k) => tr(e$(k), 5560, G - 8 - Math.abs(Math.sin(t * 3)) * 3, Math.sin(t * 2.4) * 2.2)); op(e$("tubo"), pide ? 0 : 1); tr(e$("tel"), 0, t > S[9] + 1.6 && t < S[10] ? Math.sin(t * 40) * 1.4 : 0);
  // el pintor compra; después se cruza de brazos y dice que no
  const no = t > M.pintor - 0.6; op(e$("a1"), no ? 0 : 1); op(e$("a2"), no ? 1 : 0); tr(e$("a1"), 4048, G - 14, Math.sin(t * 2.6) * 2); tr(e$("a2"), 4048 + Math.sin(t * 9) * (t < M.precio + 0.6 ? 3.5 : 0), G - 14, Math.sin(t * 9) * (t < M.precio + 0.6 ? 2 : 0.4));
  tr(e$("d6"), 3905, G - 14 - Math.abs(Math.sin(t * 5)) * (t > M.pesos - 0.6 ? 8 : 1), Math.sin(t * 2.2) * 2);
  for (let i = 0; i < 7; i++) { const a = M.pesos - 1.1 + i * 0.13, k = pr(t, a, a + 0.55); tr(e$("mo" + i), lerp(4004, 3947 + (i % 3) * 3, k), lerp(908, 906 - i * 3, k) - Math.sin(k * Math.PI) * 60, k * 360); op(e$("mo" + i), k > 0 && t < S[11] + 1.4 ? 1 : 0); }
  tr(e$("barco"), 4740 + Math.sin(t * 0.5) * 50, G + Math.sin(t * 2) * 3, Math.sin(t * 1.6) * 3);
  M.notas.forEach(([a, b], i) => op(e$("c" + i), pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))));
  subs(t);
}
