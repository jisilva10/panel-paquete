// ================= 4. LO QUE SE MUEVE: pintar un fotograma =================
const tr = (el, x, y, r = 0, s = 1, sy) => el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s} ${sy ?? s})`);
const op = (el, v) => el.setAttribute("opacity", f1(cl(v) * 100) / 100);
const mueve = (el, x, y, r = 0) => el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})`);
let E = {};
const sale = (t, a, b) => eBack(pr(t, a, a + 0.5)) * (1 - eIO(pr(t, b - 0.35, b)));
const ficha = (el, x, y, t, a, b, r = -2) => { const k = sale(t, a, b); op(el, k > 0.01 ? 1 : 0); tr(el, x, y, r, Math.max(0.001, k)); };
const MESES = [["NOV", 1894], ["DIC", 1894], ["ENE", 1895], ["FEB", 1895], ["MAR", 1895], ["ABR", 1895]];
function pintar(t) {
  const [cx, cy, vw] = camara(t); const s = 1080 / vw;
  E.cam.setAttribute("transform", `translate(${f1(540 - cx * s)} ${f1(960 - cy * s)}) scale(${s.toFixed(4)})`);
  // la sala del garante: firma, y le llega la cuenta. Al final esconde la pluma
  const fin = t >= S[13] - 0.75, fk = fin ? 1 : pr(t, 0.1, 1.5); E.firma.setAttribute("stroke-dashoffset", f1(70 * (1 - fk)));
  mueve(E.garante, 268, 796 - Math.abs(Math.sin(t * 2.6)) * 2, fin ? Math.sin(t * 9) * 3.2 * pr(t, M.sigue, M.sigue + 0.3) : Math.sin(t * 2) * 1.2);
  mueve(E.amigo, 392 - (fin ? 0 : 0), 796 - Math.abs(Math.sin(t * 3.4)) * 3, Math.sin(t * 2.4) * 2);
  if (fin) { const g = eIO(pr(t, M.sigue + 0.5, M.sigue + 1.3)); mueve(E.pluma, lerp(334, 262, g), lerp(730, 752, g), -60 * g); }
  else mueve(E.pluma, 309 + 40 * fk + Math.sin(t * 26) * 2 * (fk < 1 ? 1 : 0), 735 + Math.sin(t * 31) * 3 * (fk < 1 ? 1 : 0), 0);
  { const k = eBack(pr(t, M.pagas - 0.15, M.pagas + 0.35)); op(E.cuenta, !fin && k > 0.01 ? 1 : 0); tr(E.cuenta, 326, 664, 5 + Math.sin(t * 6) * 2, Math.max(0.001, k)); }
  // la bandera del malecón
  ondea("bG", "ec", t, 205, 128); E.anio.textContent = Math.round(lerp(1880, 1894, eOut(pr(t, S[1] + 0.3, W("cuatro") + 0.2))));
  // Valparaíso
  ponerReal();
  mueve(E.japones, 3062, 900 - Math.abs(Math.sin(t * 3)) * 3, Math.sin(t * 2.2) * 2);
  mueve(E.chileno, 3190, 900 - Math.abs(Math.sin(t * 2.4)) * 2, t > M.puede - 0.1 && t < S[4] ? Math.sin(t * 12) * 3 : Math.sin(t * 1.9) * 1.2);
  ficha(E.neutral, 3150, 736, t, M.neutral - 0.1, S[4] + 0.6);
  E.tacha.setAttribute("stroke-dashoffset", f1(150 * (1 - eOut(pr(t, M.papeles, M.papeles + 0.5))))); op(E.tacha, t > M.papeles ? 1 : 0); op(E.pJ, 1 - 0.55 * pr(t, M.papeles, M.papeles + 0.5));
  { const k = eBack(pr(t, M.compra + 0.1, M.compra + 0.6)); op(E.pE, k > 0.01 ? 1 : 0); E.pE.setAttribute("transform", `translate(0 62) scale(${Math.max(0.001, k).toFixed(3)}) translate(0 -62)`); }
  // el mensaje por el cable
  const mx = msjX(t); mueve(E.msj, mx, cabY(mx) - 6, Math.sin(t * 7) * 5); op(E.msj, pr(t, S[5] - 0.6, S[5] - 0.2) * (1 - pr(t, S[6] - 0.4, S[6] - 0.2)));
  // Quito
  const ido = eIO(pr(t, M.renuncia + 0.3, M.renuncia + 1.5)) * (1 - eIO(pr(t, M.tres + 0.5, M.tres + 1.4)));
  mueve(E.cordero, 1752 - ido * 190, 510 - Math.abs(Math.sin(t * (ido > 0 && ido < 1 ? 9 : 1.8))) * (ido > 0 && ido < 1 ? 6 : 1.6), t > S[6] && t < M.embrollo + 1 ? Math.sin(t * 5) * 1.8 : Math.sin(t * 1.7)); op(E.cordero, 1 - pr(ido, 0.75, 0.98));
  E.palanca.setAttribute("transform", `rotate(${t > S[6] - 0.8 && t < S[7] ? f1(-7 * Math.abs(Math.sin(t * 16))) : 0} 1848 430)`);
  op(E.cinta, pr(t, M.embrollo - 0.25, M.embrollo + 0.1) * (1 - pr(t, S[8] - 0.4, S[8])));
  let cm = MESES[0]; if (t > S[11] - 0.8) cm = MESES[Math.min(5, Math.floor(6 * pr(t, S[11] - 0.4, W("abril") + 0.4)))]; let ca = cm[1], cn = cm[0]; if (t > M.tres) { ca = Math.round(lerp(1895, 1898, pr(t, M.tres, M.tres + 0.8))); cn = "AÑO"; }
  E.calM.textContent = cn; E.calA.textContent = ca; ficha(E.absuelto, 1846, 458, t, W("tribunal") - 0.2, S[12] + 0.6);
  // Guayaquil: el canillita, el diario, las libras, la gente
  mueve(E.canillita, 726, 800 - Math.abs(Math.sin(t * 6)) * 5, Math.sin(t * 5) * 3);
  ficha(E.diario, 834, 690, t, M.prensa - 0.3, S[10] + 0.4, 3); ficha(E.libras, 790, 530, t, M.propina - 0.25, S[10] + 0.5, -3);
  E.lib.textContent = "£ " + String(Math.round(40 * eOut(pr(t, M.propina, W("libras") + 0.1))) * 100).replace(/(\d)(\d{3})$/, "$1.$2");
  const furia = pr(t, S[10] - 0.5, S[10] + 0.3); E.ge.forEach((g, i) => mueve(g, GENTE[i][0], 800 - Math.abs(Math.sin(t * (3 + 4 * furia) + i * 1.1)) * (2 + 10 * furia), Math.sin(t * (2 + 4 * furia) + i) * (1.5 + 2.5 * furia)));
  const mk = eOut(pr(t, M.venta - 0.12, M.venta + 0.3)); op(E.manta, mk > 0.01 ? 1 : 0); E.manta.setAttribute("transform", `translate(0 ${f1(552)}) scale(1 ${Math.max(0.001, mk).toFixed(3)}) translate(0 -552)`); op(E.m1, pr(t, M.venta - 0.02, M.venta + 0.15)); op(E.m2, pr(t, M.bandv - 0.1, M.bandv + 0.1));
  // Galápagos: el oficial se asoma con la bandera doblada
  const as = eIO(pr(t, M.escondidas - 0.4, M.escondidas + 0.3)) * (0.75 + 0.25 * Math.cos(t * 2.4)), ox = -506 + 44 * as; mueve(E.oficial, ox, 930, -4 + 8 * as); mueve(E.doblada, ox + 24, 880, 4 * Math.sin(t * 3));
  // el barco y sus banderas (la chilena baja, sube la ecuatoriana; en Japón baja la ecuatoriana y sube la japonesa)
  const bx = barcoX(t), by = MAR - 4 + Math.sin(t * 1.9) * 3; mueve(E.barco, bx, by, Math.sin(t * 1.5) * 0.7);
  const u1 = eIO(pr(t, M.sale - 0.2, W("bandera", 3) - 0.1)), u2 = eIO(pr(t, W("bandera", 3) - 0.1, M.puesta)), d1 = eIO(pr(t, S[12] + 0.6, M.tarde - 0.8)), d2 = eIO(pr(t, M.tarde - 0.8, M.tarde + 0.3));
  const iza = (g, id, tipo, k) => { op(g, k > 0.02 ? 1 : 0); if (k > 0.02) { g.setAttribute("transform", `translate(${f1(lerp(294, 300, k))} ${f1(lerp(-62, -186, k))})`); ondea(id, tipo, t, 150 * lerp(0.75, 1, k), 96); } };
  iza(E.fbCL, "bCL", "cl", 1 - u1); iza(E.fbEC, "bEC", "ec", u2 * (1 - d1)); iza(E.fbJP, "bJP", "jp", d2);
  let hu = ""; const an = t > M.sale && t < M.tarde ? 1 : 0.45; for (let c = 0; c < 2; c++) for (let j = 0; j < 9; j++) { const a = (t * 0.55 + j / 9 + c * 0.05) % 1; hu += `<circle cx="${f1(bx + (c ? 36 : -52) + a * 190 * an + Math.sin(j * 3 + t) * 6)}" cy="${f1(by - 100 - a * 100)}" r="${f1(9 + a * 26)}" fill="#8d8a84" opacity="${f1(0.55 * (1 - a) * 100) / 100}"/>`; } E.humo.innerHTML = hu;
  // Japón
  mueve(E.oficialJ, -1590, 900 - Math.abs(Math.sin(t * 2.2)) * 2, Math.sin(t * 3) * 1.6); E.aguja.setAttribute("transform", `rotate(${f1(t * 300 % 360)})`);
  ficha(E.paz, -1470, 742, t, M.tarde - 0.2, S[13] + 0.6);
  // el mar: olas, ballena, peces
  let o = `M${f1(cx - 2600)} ${MAR}`, es = ""; for (let j = 0; j <= 130; j++) { const x = Math.round((cx - 2600) / 40) * 40 + j * 40, y = MAR + 5 * Math.sin(x * 0.021 + t * 2) + 3 * Math.sin(x * 0.047 - t * 3); o += `L${x} ${f1(y)}`; es += `${j ? "L" : "M"}${x} ${f1(y)}`; }
  E.olas.setAttribute("d", o + `` + `L${Math.round((cx - 2600) / 40) * 40 + 5200} ${f1(bed(Math.round((cx - 2600) / 40) * 40 + 5200))}` + Array.from({ length: 87 }, (_, j) => { const x = Math.round((cx - 2600) / 40) * 40 + 5200 - (j + 1) * 60; return `L${x} ${f1(bed(x))}`; }).join("") + "Z"); E.espuma.setAttribute("d", es);
  mueve(E.ballena, 2250 - t * 6, 1340 + Math.sin(t * 1.1) * 14, Math.sin(t * 1.1) * 3);
  E.pz.forEach((g, i) => { const d = i % 2 ? -1 : 1; mueve(g, -2100 + i * 215 + d * ((t * (16 + i % 5 * 5)) % 200), 1130 + ((i * 137) % 470) + Math.sin(t * 2 + i) * 8); });
  E.notas.forEach((c, i) => { const [a, b] = M.notas[i]; op(c, pr(t, a, a + 0.35) * (1 - pr(t, b - 0.3, b))); });
  E.notas[0].setAttribute("transform", `translate(${f1(mx)} ${f1(cabY(cl(mx, 1600, 2860)))})`);
  subs(t);
}
function ponerReal() { const im = IMG.barco, e = E.real; if (im && im.complete && im.naturalWidth > 0 && !e.getAttribute("href")) e.setAttribute("href", im.src); }
