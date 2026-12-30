let E = {};
const FONDO = ["#sol"];
function pintar(t) {
  const [cx, cy, vw] = camara(t); const s = 1080 / vw;
  E.cam.setAttribute("transform", `translate(${f1(540 - cx * s)} ${f1(960 - cy * s)}) scale(${s.toFixed(5)})`);
  op(E.atmo, 1 - pr(vw, 2800, 4300));
  // la mesa
  const hoja = Math.sin(t * 2.4);
  tr(E.nino, 0, Math.sin(t * 1.9) * 0.5, -1.5 + hoja * 1.2); tr(E.abu, -84, -14 + Math.sin(t * 1.6 + 1) * 0.5, Math.sin(t * 1.3) * 1.4);
  tr(E.cuch, 0, -2.5 * Math.abs(Math.sin(t * 3)), hoja * 1.8);
  // sol, mar, termómetro
  const ca = eIO(pr(t, M.calor - 0.3, M.calienta + 0.8)), fr = ca * (1 - pr(t, S[4], S[4] + 1));
  tr(E.sol, 330, 470, t * 9, 1 + 0.14 * ca + 0.02 * Math.sin(t * 5)); op(E.tibio, 0.15 + 0.85 * ca); op(E.vapor, fr); E.vapor.childNodes.forEach((p, i) => p.setAttribute("stroke-dashoffset", f1(t * 60 + i * 20)));
  const mh = lerp(130, 470, ca); E.merc.setAttribute("y", f1(1110 - mh)); E.merc.setAttribute("height", f1(mh + 10));
  let o = ""; for (let x = -330; x <= 890; x += 30) o += `${o ? "L" : "M"}${x} ${f1(MAR + Math.sin(x * 0.03 + t * 2.4) * 5)}`; E.ola.setAttribute("d", o);
  [[180, 1130, 26], [430, 1240, -20], [40, 1240, 16]].forEach(([x, y, v], i) => tr(E.pez[i], x + Math.sin(t * 0.5 + i) * v * 2, y + 60 * ca + Math.sin(t * 1.7 + i) * 6, 0, 1.15));
  // carteles de los golpes: caen en su palabra
  [["g1", M.calor], ["g2", M.lluvia], ["g3", M.tres]].forEach(([k, a]) => { const q = pr(t, a - 0.35, a + 0.25); tr(E[k], 0, 0, (1 - eBack(q)) * -80); op(E[k], q > 0 ? 1 : 0); });
  // arrozal A
  const pg = eIO(pr(t, M.plagas - 0.2, M.plagas + 1.2)); op(E.aSano, 1 - pg); op(E.aMalo, pg);
  tr(E.rana, 1347, 1019 - Math.abs(Math.sin(Math.min(1, pr(t, M.vive, M.vive + 0.5)) * Math.PI)) * 16, 0, 1.1); op(E.rana, 1 - pr(t, S[3] + 0.5, S[3] + 1));
  PLAGA.forEach(([x, y, sc], i) => { const k = eOut(pr(t, M.plagas - 0.5 + i * 0.05, M.plagas + 0.6 + i * 0.05)); tr(E.pl[i], lerp(900 - i * 12, x, k) + Math.sin(t * 3.1 + i * 2) * 13, lerp(640, y, k) + Math.cos(t * 4.3 + i) * 9, Math.sin(t * 9 + i) * 14, sc * 1.25); op(E.pl[i], k * (1 - pr(t, S[5], S[5] + 0.8))); });
  tr(E.jose, 1462, 1032 + Math.sin(t * 1.7) * 1, Math.sin(t * 1.4) * 1.6);
  E.sa.forEach((g, i) => { const k = i > 4 ? eIO(pr(t, M.mitad - 0.45 + (8 - i) * 0.13, M.mitad + 0.35 + (8 - i) * 0.13)) : 0; tr(g, k * 40, -k * 46); op(g, 1 - k); });
  // lluvia
  op(E.lluvia, Math.max(1 - pr(t, S[2] - 0.2, S[2] + 0.6), pr(t, S[5] - 0.6, S[5] + 0.5))); E.gota.forEach((g, i) => g.setAttribute("stroke-dashoffset", f1(-t * (720 + i * 140))));
  // río y agua del arrozal B
  const R = nivelR(t), B = nivelB(t);
  E.rio.setAttribute("d", `M1735 ${f1(R)}Q1890 ${f1(R + Math.sin(t * 2) * 4 - 3)} 2060 ${f1(R)}L2030 1145L1770 1145Z`);
  op(E.derrame, pr(945 - R, 0, 8)); E.derrL.setAttribute("stroke-dashoffset", f1(-t * 190));
  const xi = 2122 - (SUELO - B) * 0.2, xd = 3700 + (SUELO - B) * 0.87, w = `M${f1(xi)} ${f1(B)}L${f1(xd)} ${f1(B)}`;
  const da = `${w}L3702 1034L2120 1034Z`; E.aguaB.setAttribute("d", da); E.aguaF.setAttribute("d", da); E.aguaT.setAttribute("d", w); E.aguaT.setAttribute("stroke-dashoffset", f1(t * 14));
  const mu = eIO(pr(t, M.morir - 0.7, M.morir + 0.5)); op(E.bSano, 1 - mu); op(E.bMuerto, mu);
  const dd = Math.round(1 + 6 * pr(t, M.tapado, M.semana + 0.35)); if (E.dia.textContent !== String(dd)) E.dia.textContent = dd;
  // la familia, el del portal y la canoa
  tr(E.fam1, 2640, 1034 + Math.sin(t * 1.5) * 1.2, Math.sin(t * 1.2) * 1.5 + 2 * pr(t, M.cosecha - 0.5, M.cosecha + 0.3)); tr(E.fam2, 2722, 1034 + Math.sin(t * 1.5 + 1) * 1.2, Math.sin(t * 1.1 + 2) * 1.5 - 3 * pr(t, M.cosecha - 0.5, M.cosecha + 0.3));
  op(E.p3, t > M.tres - 0.35 ? 1 : 0); op(E.canoa, 1 - pr(t, S[10] + 1.3, S[10] + 1.5)); op(E.don, t < S[8] - 1 ? 1 : pr(t, S[10] - 0.7, S[10] - 0.2));
  tr(E.don, 3140, 850, Math.sin(t * 1.3) * 1.6); tr(E.canoa, canX(t), HONDO + 2 + Math.sin(t * 1.9) * 2.2, Math.sin(t * 1.4) * 1.6);
  // la ventana se abre a la foto real y el contador corre
  const v = eIO(pr(t, S[8] - 0.4, S[8] + 0.6)); E.hojaL.setAttribute("transform", `translate(3312 0) scale(${f1((1 - v) * 100) / 100 + 0.001} 1) translate(-3312 0)`); E.hojaR.setAttribute("transform", `translate(3548 0) scale(${f1((1 - v) * 100) / 100 + 0.001} 1) translate(-3548 0)`); op(E.hojaL, v > 0.98 ? 0 : 1); op(E.hojaR, v > 0.98 ? 0 : 1);
  { const im = IMG.arrozal, ok = im && im.complete && im.naturalWidth > 0; if (ok && !E.venImg.getAttribute("href")) E.venImg.setAttribute("href", im.src); op(E.venVacio, ok ? 0 : 1); }
  const n = String(Math.round(45000 * eOut(pr(t, M.contaba, M.perdidas - 0.1)) / 100) * 100).padStart(5, "0"); E.dg.forEach((d, i) => { if (d.textContent !== n[i]) d.textContent = n[i]; });
  E.notas.forEach((c, i) => { const [a, b] = M.notas[i]; op(c, pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))); });
  subs(t);
}
