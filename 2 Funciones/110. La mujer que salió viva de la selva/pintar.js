let E = {};
const num = (id, v) => { const n = $(id + "-n"); if (n.textContent !== String(v)) n.textContent = v; };
const POR = Array.from({ length: 31 }, (_, i) => 1790 - i * 31 + (i % 2) * 8);
function pintar(t) {
  const [cx, cy, vw] = window.CAMFIJA || camara(t); const s = 1080 / vw;
  E.cam.setAttribute("transform", `translate(${f1(540 - cx * s)} ${f1(960 - cy * s)}) scale(${s.toFixed(4)})`);
  // la ventana del retrato se abre
  const ab = eIO(pr(t, S[1] - 0.2, S[1] + 0.7)); E.hojaI.setAttribute("transform", `translate(240 0) scale(${f1((1 - ab * 1.55) * 100) / 100} 1)`); E.hojaD.setAttribute("transform", `translate(380 0) scale(${f1((1 - ab * 1.55) * 100) / 100} 1)`); ponerFoto("foto1", "isabel");
  tr(E.isaR, 604, 1 + Math.sin(t * 2) * 0.8, Math.sin(t * 1.6) * 1.2); op(E.isaR, t < S[3] - 0.2 ? 1 : 1 - pr(t, S[3] - 0.2, S[3] + 0.1));
  // los 31 cargadores bajan… y se van
  const vis = t > S[2] && t < S[4] + 1, baja = 75 * (1 - eOut(pr(t, S[3] - 0.7, M.selva + 0.2))), sube = pr(t, M.van - 0.55, M.van + 1.6) ** 1.4 * 1500; op(E.carg, vis ? 1 : 0); op(E.grp1, t > S[2] && t < S[4] + 1 ? 1 : 0);
  if (vis) { E.cg.forEach((g, i) => { const x = POR[i] - baja - sube * (0.85 + (i % 5) * 0.07), y = x < 700 ? 0 : G(x); tr(g, x, y + (baja > 2 || sube > 0 ? paso(t + i * 0.37, 11) : 0), 0, 1); g.firstElementChild.setAttribute("transform", `scale(${sube > 0 ? -0.74 : 0.74} .74)`); }); const xs = 1752 - baja; const suelta = eIO(pr(t, M.van - 0.6, M.van - 0.2)); tr(E.silla, xs, G(xs) + (baja > 2 ? paso(t, 11) : 0) + suelta * 22, 0, 0.9); }
  // la canoa, el sombrero y el piloto
  const x4 = canX(Math.max(t, S[4] - 1)), y4 = AG - 4 + Math.sin(t * 2.4) * 2; tr(E.can1, x4, y4, Math.sin(t * 2) * 1.2 + 4 * Math.sin(pr(t, M.ahoga - 0.2, M.ahoga + 0.9) * Math.PI)); op(E.can1, t > S[3] && t < S[5] + 0.7 ? 1 : 0);
  const inc = eIO(pr(t, M.ahoga - 1.2, M.ahoga - 0.3)), cae = eIO(pr(t, M.ahoga - 0.25, M.ahoga + 0.9)); tr(E.pil, 152 + inc * 14 + cae * 62, 0 + cae * 78 - Math.sin(cae * Math.PI) * 26, inc * 26 + cae * 92); op(E.pil, 1 - pr(t, M.ahoga + 0.7, M.ahoga + 1.3));
  tr(E.somb, canX(S[4]) + 292 + (t - S[4]) * 16, AG - 2 + Math.sin(t * 2.6) * 2.4, Math.sin(t * 2) * 7); op(E.somb, t > S[3] && t < S[5] + 0.7 ? 1 : 0);
  op(E.burb, pr(t, M.ahoga + 0.5, M.ahoga + 0.8) * (1 - pr(t, S[5], S[5] + 0.4))); E.bu.forEach((b, i) => { const u = (t * 0.9 + i * 0.23) % 1; b.setAttribute("cx", f1(canX(M.ahoga) + 232 + i * 7 + Math.sin(t * 4 + i) * 3)); b.setAttribute("cy", f1(AG + 66 - u * 62)); });
  // el rancho: veinticinco días mirando el río
  op(E.grp2, t > S[4] ? 1 - pr(t, S[6] - 0.7, S[6] - 0.35) : 0); E.g2.forEach((g, i) => { const bx = 2856 + i * 33 + (i > 2 ? 26 : 0); tr(g, bx, J + Math.sin(t * 1.8 + i) * 1, Math.sin(t * 1.3 + i * 0.8) * 1.6 + 7 * pr(t, M.nadie, M.nadie + 0.5)); });
  op(E.k1, pr(t, S[5] - 0.2, S[5] + 0.2) * (1 - pr(t, S[6], S[6] + 0.4))); num("k1", Math.max(1, Math.round(25 * pr(t, S[5], M.dias + 0.55))));
  // ocho en fila; caen siete
  op(E.grp3, t < S[10] ? pr(t, S[6] - 0.7, S[6] - 0.35) : 0); E.g3.forEach((g, i) => { const x = FX0 + PASO * i, k = eIO(pr(t, S[6] - 0.9, M.ocho)), c = eIO(pr(t, M.mueren - 0.35 + i * 0.09, M.mueren + 0.25 + i * 0.09)); tr(g, x - 260 * (1 - k), J + (k < 1 ? paso(t + i * 0.4, 9) : 0) - c * 11, -88 * c + (k < 1 ? Math.sin(t * 9 + i) * 3 : 0)); });
  // Isabel en la selva
  const [ix, ig, an] = isaSel(t), hook = t < S[1] + 0.6; op(E.isaS, hook ? 1 : t < S[10] + 0.9 ? pr(t, S[6] - 0.7, S[6] - 0.35) : 0);
  const re = t > S[7] - 0.2 && t < M.lev - 0.2 ? Math.sin(t * 2.6) * 0.8 : 0; tr(E.isaS, ix, J + (an ? paso(t, 8) : 0) - 11 * Math.min(1, -ig / 88), ig + (an ? Math.sin(t * 8) * 3 : 0) + re);
  const gris = hook ? 1 : eIO(pr(t, M.sola, M.pelo + 0.1)); if (t < S[9] - 0.3 && !hook) E.hg.forEach((e) => op(e, 0)); else E.hg.forEach((e) => op(e, gris)); E.hd.forEach((e) => op(e, 1 - (hook ? 1 : t < S[9] - 0.3 ? 0 : gris)));
  const puesta = hook || t > M.amarra - 0.1; E.su.forEach((e) => op(e, puesta ? 1 : 0));
  [E.sol0, E.sol1].forEach((e, i) => { const a = M.corta + 0.05 + i * 0.12, k = eIO(pr(t, a, M.suelas + 0.45 + i * 0.12)); tr(e, lerp(ISX - 128 + i * 8, ISX - 8 + i * 17, k), lerp(J - 10 - i * 12, J, k) - Math.sin(k * Math.PI) * 42, lerp(90, 0, k) + k * 0, 0.86); op(e, t > a && !(t > M.amarra - 0.05) && !hook ? 1 : 0); });
  op(E.k2, pr(t, S[7] - 0.1, S[7] + 0.3) * (1 - pr(t, S[8] - 0.5, S[8] - 0.2))); num("k2", t < S[7] + 1.3 ? 1 : 2);
  E.k3.setAttribute("transform", `translate(${f1(ix + 60)} ${J - 330})`); op(E.k3, pr(t, S[9] - 0.3, S[9] + 0.1) * (1 - pr(t, M.pelo - 0.9, M.pelo - 0.5))); num("k3", Math.max(1, Math.round(8 * pr(t, S[9] - 0.1, M.sola + 0.35))));
  tr(E.can2, lerp(4960, 4810, eOut(pr(t, M.dosi - 1.6, M.dosi + 0.2))), AG - 2 + Math.sin(t * 2.2) * 2, Math.sin(t * 1.8)); op(E.can2, t > S[8] && t < S[11] ? 1 : 0);
  // él: espera, tiene barco… y se acuesta
  const ka = eIO(pr(t, M.barco + 0.5, M.el + 0.1)), kc = eIO(pr(t, M.el - 0.15, M.el + 0.55)); tr(E.jean, lerp(6070, 6322, ka), J - kc * 54 + (ka > 0 && ka < 1 ? paso(t, 11) : 0), kc * 88 + Math.sin(t * 1.7) * 1.2 * (1 - kc)); E.jean.firstElementChild && E.jean.setAttribute("transform", E.jean.getAttribute("transform") + (ka > 0.02 && kc < 0.02 ? "" : " scale(-1 1)")); op(E.cobija, pr(t, M.el + 0.4, M.el + 0.6));
  op(E.barco, 1); tr(E.barco, 5770, AG - 8 + Math.sin(t * 1.6) * 3, Math.sin(t * 1.3) * 0.8); E.rem1.setAttribute("transform", `translate(${f1(Math.sin(t * 3) * 9)} ${f1(Math.cos(t * 3) * 5)})`); E.rem2.setAttribute("transform", `translate(${f1(Math.sin(t * 3 + 0.6) * 9)} ${f1(Math.cos(t * 3 + 0.6) * 5)})`);
  op(E.k4, pr(t, M.esposo + 0.6, M.esposo + 1) * (1 - pr(t, S[11] - 0.4, S[11]))); num("k4", Math.max(1, Math.round(20 * pr(t, M.esposo + 0.8, M.veinte + 0.5))));
  const kf = eOut(pr(t, S[12] - 0.3, S[12] + 0.9)); op(E.isaF, t > S[12] - 0.4 ? 1 : 0); tr(E.isaF, lerp(6150, 6278, kf), J + (kf < 1 ? paso(t, 10) : 0), kf < 1 ? Math.sin(t * 9) * 3 : Math.sin(t * 2) * 1.2);
  op(E.k0, pr(t, S[1] - 0.2, S[1] + 0.2)); num("k0", Math.round(lerp(1700, 1769, eOut(pr(t, S[1], M.deja - 1.2)))));
  // la noche de la selva
  op(E.noche, 0.34 * eIO(pr(t, M.siete, S[7] + 0.6)) * (1 - eIO(pr(t, M.lev - 0.1, M.lev + 0.7))));
  E.notas.forEach((c, i) => { const [a, b] = M.notas[i]; op(c, pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))); });
  subs(t);
}
