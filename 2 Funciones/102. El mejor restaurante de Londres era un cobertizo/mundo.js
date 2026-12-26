// ================= títeres de frente (cara grande) =================
const cap = (x0, y0, x1, y1, w, fill) => { const a = Math.atan2(y1 - y0, x1 - x0), sx = Math.sin(a) * w / 2, cx = Math.cos(a) * w / 2; return `<path d="M${f1(x0 - sx)} ${f1(y0 + cx)}L${f1(x1 - sx)} ${f1(y1 + cx)}A${w / 2} ${w / 2} 0 0 0 ${f1(x1 + sx)} ${f1(y1 - cx)}L${f1(x0 + sx)} ${f1(y0 - cx)}A${w / 2} ${w / 2} 0 0 0 ${f1(x0 - sx)} ${f1(y0 + cx)}Z" fill="${fill}"/>`; };
function frente(o) {
  const s = o.skin || "#efc4a4", sh = o.shirt, pa = o.pants || "#39404e", aL = o.aL || [-27, -52], aR = o.aR || [27, -52];
  let h = o.stick === 0 ? "" : `<rect x="-4" y="-6" width="8" height="${o.stick ?? 40}" rx="3" fill="#8a5a32"/>`;
  if (o.back) h += o.back;
  if (!o.busto) h += `<path d="M-15 -48L-14 -3L-2 -3L0 -40L2 -3L14 -3L15 -48Z" fill="${pa}"/><path d="M-17 -4h16v6h-18Z M1 -4h16l2 6h-18Z" fill="#33251d"/>`;
  h += cap(-17, -82, aL[0], aL[1], 11, sh) + `<circle cx="${aL[0]}" cy="${aL[1]}" r="6" fill="${s}"/>`;
  h += `<path d="M-19 -44Q-22 -72 -16 -88Q0 -96 16 -88Q22 -72 19 -44Z" fill="${sh}"/>`;
  if (o.ropa) h += o.ropa;
  h += cap(17, -82, aR[0], aR[1], 11, sh) + `<circle cx="${aR[0]}" cy="${aR[1]}" r="6" fill="${s}"/>`;
  h += o.cuello ? `<path d="M-11 -99Q0 -94 11 -99L12 -87Q0 -81 -12 -87Z" fill="${o.cuello}"/>` : `<rect x="-7" y="-98" width="14" height="13" rx="4" fill="${s}"/>`;
  h += `<ellipse cx="-24" cy="-117" rx="5" ry="7" fill="${s}"/><ellipse cx="24" cy="-117" rx="5" ry="7" fill="${s}"/><path d="M-24 -122Q-25 -146 0 -146Q25 -146 24 -122Q24 -93 0 -93Q-24 -93 -24 -122Z" fill="${s}"/>`;
  h += `<ellipse cx="-14" cy="-107" rx="5" ry="3.4" fill="#e58f78" opacity=".45" style="stroke:none"/><ellipse cx="14" cy="-107" rx="5" ry="3.4" fill="#e58f78" opacity=".45" style="stroke:none"/>`;
  if (!o.venda) {
    h += `<ellipse cx="-9" cy="-118" rx="6.2" ry="6.8" fill="#fff"/><ellipse cx="9" cy="-118" rx="6.2" ry="6.8" fill="#fff"/><g class="pu-${o.id}"><circle cx="-9" cy="-118" r="3.2" fill="${o.ojo || "#2b1d14"}"/><circle cx="9" cy="-118" r="3.2" fill="${o.ojo || "#2b1d14"}"/></g>`;
    h += `<g class="lid-${o.id}" opacity="0"><ellipse cx="-9" cy="-118" rx="6.6" ry="7.2" fill="${s}"/><ellipse cx="9" cy="-118" rx="6.6" ry="7.2" fill="${s}"/></g>`;
    const b = o.ceja || 0; h += `<path d="M-16 ${-129 + b}Q-9 -133 -3 ${-129 - b}L-3 ${-126.5 - b}Q-9 -130 -16 ${-126.5 + b}Z M16 ${-129 + b}Q9 -133 3 ${-129 - b}L3 ${-126.5 - b}Q9 -130 16 ${-126.5 + b}Z" fill="${o.pelo || "#5a3a22"}"/>`;
    if (o.lentes) h += `<path d="M-17 -125h15v14h-15Z M2 -125h15v14h-15Z M-2 -120h4v2h-4Z" fill="#fff" fill-opacity=".08" style="stroke-width:2.6px"/>`;
  }
  h += `<path d="M-2 -113Q-5 -106 0 -105Q5 -105 3 -108Q0 -108 1 -113Z" fill="#d99b7c" opacity=".8" style="stroke:none"/>`;
  h += o.serio ? `<ellipse class="mo mo-${o.id}" cx="0" cy="-99.5" rx="5" ry="1.3" fill="#7a2b2b"/>` : `<path class="mo mo-${o.id}" d="M-9 -102Q0 -99 9 -102Q6 -94 0 -94Q-6 -94 -9 -102Z" fill="#7a2b2b"/>`;
  if (o.hair) h += o.hair;
  if (o.venda) h += `<path d="M-26 -127Q0 -122 26 -127L26 -111Q0 -105 -26 -111Z" fill="${o.venda}"/><path d="M-24 -119Q0 -114 24 -119" fill="${o.venda}"/>`;
  if (o.hat) h += o.hat;
  return h;
}
const tit = (o, x, y, sc, id, flip) => { const b = frente(o); return `<g ${id ? `id="${id}"` : ""} transform="translate(${x} ${y})"><g transform="scale(${sc * (flip ? -1 : 1)} ${sc})"><g class="shd" transform="translate(3 4)">${b}</g><g class="brd">${b}</g><g class="top">${b}</g></g></g>`; };
const PLATINO = `<path d="M-25 -119Q-31 -150 -8 -153Q8 -160 20 -149Q31 -143 25 -119L22 -126Q21 -135 14 -137L10 -132L6 -138L1 -132L-4 -138L-9 -132L-14 -137Q-21 -133 -22 -126Z" fill="#f1e7c2"/>`;
const BOINA = `<path d="M-27 -134Q-34 -156 -4 -161Q32 -163 30 -140Q28 -133 22 -135Q0 -142 -20 -132Q-26 -130 -27 -134Z" fill="#2f5f4a"/><path d="M-2 -161l3 -6l4 6Z" fill="#2f5f4a"/>`;
const butler = (id, x, y, sc, ex = {}) => tit({ id, shirt: "#2f3f63", cuello: "#3a4c76", pants: "#2b2b33", skin: "#f5d0b8", ojo: "#4d7391", pelo: "#cdbb84", hair: PLATINO, ...ex }, x, y, sc, id);
const PELOS = {
  corto: (c) => `<path d="M-25 -118Q-30 -150 0 -152Q30 -150 25 -118L21 -128Q12 -138 0 -137Q-12 -138 -21 -128Z" fill="${c}"/>`,
  lado: (c) => `<path d="M-25 -118Q-30 -152 2 -153Q30 -150 25 -118L22 -127Q6 -130 -8 -140Q-14 -130 -22 -127Z" fill="${c}"/>`,
  largo: (c) => `<path d="M-25 -112Q-31 -152 0 -153Q31 -152 25 -112L22 -126Q14 -138 0 -141Q-14 -138 -22 -126Z" fill="${c}"/>`,
  calvo: (c) => `<path d="M-25 -112Q-29 -126 -23 -134L-20 -124Z M25 -112Q29 -126 23 -134L20 -124Z" fill="${c}"/>`,
};
const MELENAF = (c) => `<path d="M-26 -120Q-36 -90 -30 -72Q0 -64 30 -72Q36 -90 26 -120Q0 -150 -26 -120Z" fill="${c}"/>`;
const gente = (id, k, ex = {}) => { const pel = ["#6b4326", "#2a211d", "#b9772f", "#8d8d88", "#e0be72", "#7b2f1d"][k % 6], tipo = ["corto", "largo", "lado", "calvo", "largo", "corto"][(k * 5 + 1) % 6]; return { id, shirt: ["#b8452e", "#4f7f63", "#c98f2c", "#5b6fa0", "#8a4d78", "#3f7f8c", "#a8643a"][k % 7], skin: ["#efc4a4", "#c98d62", "#8a5a3c", "#f3d2b8", "#b87a50"][(k * 3) % 5], pelo: pel, hair: PELOS[tipo](pel), back: tipo === "largo" ? MELENAF(pel) : "", stick: 0, ...ex }; };

// ================= 1. EL MUNDO =================
const TX = 1740, TW = 560, FH = 210, B0 = 2260, SX = 1650;   // la torre del ranking, y el eje del montacargas
const COCINAS = ["SOPA FRÍA", "PAN DE AYER", "HOT DOGS", "TODO FRITO", "PIZZA", "KEBAB", "CAFÉ", "CURRY", "RAMEN", "TACOS", "PASTA", "SUSHI", "TAPAS", "OSTRAS", "TRUFAS", "ALTA COCINA"];
const estrella = (x, y, r, c = "#ffd23f") => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; d += `${i ? "L" : "M"}${f1(x + Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`; } return `<path d="${d}Z" fill="${c}" stroke="${INK}" stroke-width="${f1(r * 0.12)}" stroke-linejoin="round"/>`; };
const estrellas = (n, r, y = 0) => Array.from({ length: n }, (_, i) => estrella((i - (n - 1) / 2) * r * 2.15, y, r)).join("");
function nube(x, y, s) { const b = [[-60, 0, 38], [-20, -22, 46], [30, -14, 40], [66, 4, 30], [0, 6, 40]]; return `<g transform="translate(${x} ${y}) scale(${s})">` + b.map(([a, c, r]) => `<ellipse cx="${a + 4}" cy="${c + 10}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#cfd3c6"/>`).join("") + b.map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#f8f2e1"/>`).join("") + `</g>`; }
const seto = (x, y, w, hh, c1, c2) => { let h = ""; for (let i = 0; i < w / 34; i++) h += `<circle cx="${f1(x + i * 34 + rn() * 14)}" cy="${f1(y - hh + rn() * 24)}" r="${f1(30 + rn() * 14)}" fill="${c1}"/>`; h += `<rect x="${x - 10}" y="${y - hh}" width="${w + 20}" height="${hh}" fill="${c1}"/>`; for (let i = 0; i < w / 16; i++) h += `<circle cx="${f1(x + rn() * w)}" cy="${f1(y - rn() * hh * 1.05)}" r="${f1(6 + rn() * 10)}" fill="${c2}" opacity=".55"/>`; return h; };
const caja = (x, y, w, hh, c, sw = 2) => P([[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]], c, sw, 1.4, 30);
const txt = (x, y, s, t, c = INK, f = "Lilita", ex = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${f}" font-size="${s}" fill="${c}" ${ex}>${t}</text>`;
// tarjeta de dos caras: lo que ven / lo que es
const tarjeta = (id, x, y, w, arriba, abajo, col, fs = 0.13) => `<g id="${id}" opacity="0"><g transform="translate(${x} ${y})"><path d="M${-w * 0.3} ${-w * 0.2}L0 ${-w * 0.36}L${w * 0.3} ${-w * 0.2}" fill="none" stroke="${INK}" stroke-width="1.4"/><rect x="${-w / 2 + 2}" y="${-w * 0.2 + 3}" width="${w}" height="${w * 0.42}" rx="3" fill="#2a1a0e" opacity=".25"/><rect x="${-w / 2}" y="${-w * 0.2}" width="${w}" height="${w * 0.42}" rx="3" fill="#fbf7ee" stroke="${INK}" stroke-width="1.6"/><path d="M${-w / 2 + 1} ${-w * 0.2 + 1}h${w - 2}v${w * 0.15}h${-w + 2}Z" fill="${col}"/>${txt(0, f1(-w * 0.085), f1(w * 0.105), arriba, "#fff8ea")}${txt(0, f1(w * 0.13), f1(w * fs), abajo, INK, "Rye")}</g></g>`;

function mesa(x, y, w) { return `<g transform="translate(${x} ${y})"><path d="M-6 -60h12v58h-12Z M-34 -4h68v5h-68Z" fill="#5b4636" stroke="${INK}" stroke-width="1.5"/><path d="M${-w / 2} -70Q0 -76 ${w / 2} -70L${w / 2 + 8} -38Q${w / 4} -30 0 -38Q${-w / 4} -30 ${-w / 2 - 8} -38Z" fill="#fbf7ee" stroke="${INK}" stroke-width="1.8"/><path d="M${w / 5} -70L${w / 4} -36Q${w / 3} -32 ${w / 2 + 8} -38L${w / 2} -70Z" fill="#cfc6b2" opacity=".6"/><ellipse cx="0" cy="-70" rx="${w / 2}" ry="7" fill="#fffdf6" stroke="${INK}" stroke-width="1.6"/></g>`; }
const vela = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-5" y="-16" width="10" height="16" rx="2" fill="#f6eedb" stroke="${INK}" stroke-width="1.2"/><circle cx="0" cy="-24" r="16" fill="url(#glow)"/><path d="M0 -30Q5 -22 0 -18Q-5 -22 0 -30Z" fill="#f5a623" stroke="${INK}" stroke-width=".8"/></g>`;
const plato = (x, y, r, dentro = "") => `<g transform="translate(${x} ${y})"><ellipse cx="2" cy="4" rx="${r}" ry="${r * 0.2}" fill="#2a1a0e" opacity=".25"/><ellipse rx="${r}" ry="${r * 0.2}" fill="#fffdf6" stroke="${INK}" stroke-width="1.5"/><ellipse cy="-1" rx="${r * 0.68}" ry="${r * 0.12}" fill="#e9e2d0"/>${dentro}</g>`;
const silla = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-20 0L-18 -44L16 -44L20 0 M-18 -44L-26 -100L-20 -100L-12 -44" fill="none" stroke="#7a5a3a" stroke-width="6" stroke-linejoin="round"/><path d="M-24 -90h10 M-22 -76h10 M-20 -62h9" stroke="#7a5a3a" stroke-width="4"/></g>`;

function build() {
  let h = "";
  // cielo, nubes, Londres a lo lejos
  h += `<rect x="-2600" y="-3200" width="7200" height="4300" fill="url(#sky)"/><circle cx="1100" cy="-1240" r="80" fill="#f7ecc6" opacity=".9"/>`;
  h += [[-300, 120, 1.1], [420, 260, .9], [1050, 40, 1.1], [1300, 330, .7], [1350, -420, 1.2], [2520, -300, 1.3], [1380, -900, 1.1], [2560, -1050, 1.4], [1250, -1500, 1.3], [2200, -1720, 1.2], [2650, 300, 1.1]].map((n) => nube(...n)).join("");
  { let d = ""; for (let i = 0; i < 60; i++) { const x = -1900 + i * 100, hh = 70 + rn() * 120; d += `<path d="M${f1(x)} 1000v${f1(-hh)}l34 -26l34 26h30v${f1(hh)}Z" fill="#b3bfae"/>`; } h += d; }
  h += `<g fill="#a9b7a6"><path d="M150 1000V500h54V1000Z M144 500h66l-14 -34h-38Z M166 466l11 -62l11 62Z"/><circle cx="177" cy="530" r="19" fill="#d8dccb"/><path d="M177 530v-13M177 530l9 5" stroke="#8a9888" stroke-width="3"/></g>`;
  h += `<g transform="translate(-900 800)" fill="none" stroke="#a9b7a6" stroke-width="7"><circle r="150"/><path d="M-150 0H150M0 -150V150M-106 -106L106 106M106 -106L-106 106" stroke-width="3"/><path d="M0 0L-70 200M0 0L70 200"/></g>`;
  h += seto(-420, 1000, 1080, 190, "#6f8a5c", "#93a873") + seto(1290, 1000, 280, 130, "#7d9568", "#9fb27e");
  // la casa de ladrillo y el callejón por donde entran
  h += caja(-1250, 420, 800, 582, "#b0694a", 2.4); { let d = ""; for (let y = 440; y < 1000; y += 22) d += `M-1248 ${y}H-452`; h += `<path d="${d}" stroke="#8d4f36" stroke-width="1.6" opacity=".6"/>`; }
  h += P([[-1290, 420], [-850, 230], [-410, 420]], "#5b4a4a", 2.4, 2, 40) + [[-1120, 520], [-900, 520], [-680, 520], [-1120, 760], [-900, 760]].map(([x, y]) => caja(x - 50, y, 100, 120, "#f4efe2") + caja(x - 42, y + 8, 84, 104, "#7f9aa3", 1.4) + `<path d="M${x} ${y + 8}v104M${x - 42} ${y + 60}h84" stroke="#f4efe2" stroke-width="5"/>`).join("");
  h += caja(-640, 780, 110, 220, "#2f5f6b") + `<circle cx="-548" cy="895" r="6" fill="#e0b84a" stroke="${INK}"/>` + txt(-585, 830, 26, "Nº 15", "#f4efe2");
  // cerca de madera
  { let d = ""; for (let i = 0; i < 32; i++) d += `<path d="M${-430 + i * 33} 1000V${f1(858 + rn() * 5)}h29V1000Z" fill="${i % 3 ? "#c79a62" : "#bb8d56"}" stroke="${INK}" stroke-width="1.2"/>`; h += d + `<rect x="-430" y="885" width="1056" height="9" fill="#a67a48" stroke="${INK}" stroke-width="1"/>`; }
  // la tierra en corte
  h += `<path d="${rough([[-2600, 1000], [4600, 1000], [4600, 4200], [-2600, 4200]], true, 3, 60)}" fill="#c9a66b"/><path d="${rough([[-2600, 1260], [-600, 1300], [700, 1240], [1800, 1320], [4600, 1270], [4600, 4200], [-2600, 4200]], true, 6, 60)}" fill="#b99558"/><path d="${rough([[-2600, 1700], [0, 1660], [1600, 1760], [4600, 1690], [4600, 4200], [-2600, 4200]], true, 6, 60)}" fill="#a8854f"/><path d="${rough([[-2600, 2180], [600, 2220], [2000, 2150], [4600, 2210], [4600, 4200], [-2600, 4200]], true, 6, 60)}" fill="#8f6f45"/>`;
  h += `<rect x="-2600" y="1000" width="7200" height="3200" fill="url(#dots)"/>`; for (let i = 0; i < 90; i++) h += `<ellipse cx="${f1(-1300 + rn() * 4200)}" cy="${f1(1080 + rn() * 1500)}" rx="${f1(8 + rn() * 14)}" ry="${f1(6 + rn() * 8)}" fill="#d9c49a" stroke="${INK}" stroke-width="1" opacity=".65"/>`;
  h += `<path d="M-1400 1150H1500" stroke="#7f8b8a" stroke-width="16"/><path d="M-1400 1146H1500" stroke="#a9b5b2" stroke-width="4"/>`;
  h += `<rect x="-2600" y="1000" width="7200" height="26" fill="#6e5236"/><path d="${rough([[-2600, 1000], [4600, 1000]], false, 3, 40)}" stroke="#7f8a55" stroke-width="13" fill="none"/>`;
  h += [-300, -210, -120, -30, 60, 150, 240].map((x) => P([[x, 996], [x + 78, 996], [x + 74, 1008], [x + 4, 1008]], "#d5cab0", 1.4, 1.5, 20)).join("");
  // enterrado en el jardín: una tetera, una ánfora romana, un hueso y un topo que también espera mesa
  h += `<g transform="translate(-190 1236) rotate(-14)"><path d="M-34 -10Q-38 26 0 28Q38 26 34 -10Q0 -30 -34 -10Z" fill="#e6ecec" stroke="${INK}" stroke-width="2"/><path d="M33 -4q26 -4 30 -22M-34 -4q-26 0 -20 20q6 8 22 4" fill="none" stroke="${INK}" stroke-width="6"/><path d="M-20 4q20 12 40 0" stroke="#5b6fa0" stroke-width="4" fill="none"/><circle cy="-26" r="5" fill="#5b6fa0" stroke="${INK}" stroke-width="1.6"/></g>`;
  h += `<g transform="translate(610 1230) rotate(24)"><path d="M-13 -62h26l-4 20Q40 -20 26 26Q14 56 0 64Q-14 56 -26 26Q-40 -20 -9 -42Z" fill="#c9794a" stroke="${INK}" stroke-width="2.4"/><path d="M-12 -54q-28 4 -20 32M12 -54q28 4 20 32" fill="none" stroke="${INK}" stroke-width="5"/><path d="M-30 0h60" stroke="#8c4a28" stroke-width="5"/></g>`;
  h += `<g transform="translate(330 1330) rotate(-20)"><path d="M-36 -7Q-50 -22 -56 -8Q-66 4 -50 8Q-46 20 -36 7L36 7Q46 20 50 8Q66 4 56 -8Q50 -22 36 -7Z" fill="#f4efe2" stroke="${INK}" stroke-width="2"/></g>`;
  h += `<g transform="translate(120 1226)"><path d="M-86 46Q-104 -40 -10 -54Q88 -56 92 46Z" fill="#5b442f" stroke="${INK}" stroke-width="2.4"/><path d="M-42 44Q-50 -26 -6 -30Q38 -26 32 44Z" fill="#4b4550" stroke="${INK}" stroke-width="2"/><ellipse cx="-6" cy="4" rx="15" ry="10" fill="#d9b5a8" stroke="${INK}" stroke-width="1.6"/><circle cx="-6" cy="-2" r="4.6" fill="#c0302a"/><circle cx="-18" cy="-12" r="2.6" fill="#fff"/><circle cx="6" cy="-12" r="2.6" fill="#fff"/><path d="M-24 18L-6 40L12 18Z" fill="#fbf7ee" stroke="${INK}" stroke-width="1.6"/><path d="M58 44V6M52 6v12q6 6 12 0V6M-64 44V14M-64 14q8 -2 6 12" stroke="#d9dcd8" stroke-width="3.4" fill="none"/></g>`;
  // ── LA TORRE: el ranking de Londres, un restaurante por piso (abajo, el último; arriba, el número 1) ──
  h += `<rect x="${SX - 94}" y="1000" width="188" height="${B0 - 995}" fill="#4a382b" stroke="${INK}" stroke-width="2.4"/>`;
  h += caja(TX, B0 - 16 * FH, TW, 16 * FH, "#e6dcc3", 3);
  for (let i = 0; i < 16; i++) {
    const y = B0 - (i + 1) * FH, k = i / 15, bajo = i < 6;
    const muro = ["#6d5a49", "#74604c", "#7b654c", "#806b50", "#8a7252", "#937a56", "#cdb993", "#d9b98a", "#d7a98c", "#c9b78a", "#b9c3a0", "#a9c0bd", "#c7a9b0", "#a3b4cc", "#d8c27c", "#e2c66a"][i];
    h += caja(TX + 8, y + 8, TW - 16, FH - 14, muro, 2) + `<rect x="${TX + 10}" y="${y + FH - 34}" width="${TW - 20}" height="26" fill="${bajo ? "#4d3b2d" : "#8a5f3c"}"/>`;
    for (let q = 0; q < 9; q++) h += `<path d="M${TX + 24 + q * 62} ${y + 10}v${FH - 46}" stroke="#2a1a0e" stroke-width="1.2" opacity=".13"/>`;
    h += `<path d="M${TX + 280} ${y + 8}v24" stroke="${INK}" stroke-width="2"/><path d="M${TX + 258} ${y + 46}Q${TX + 280} ${y + 18} ${TX + 302} ${y + 46}Z" fill="${bajo ? "#6b6256" : "#b8452e"}" stroke="${INK}" stroke-width="1.6"/><circle cx="${TX + 280}" cy="${y + 58}" r="${bajo ? 40 : 60}" fill="url(#glow)"/>`;
    h += caja(TX + 26, y + 26, 168, 40, bajo ? "#8f7d62" : "#fbf7ee", 1.6) + txt(TX + 110, y + 54, 23, COCINAS[i], bajo ? "#33261c" : "#8c2f20", "Rye", 'textLength="' + Math.min(150, COCINAS[i].length * 16) + '"');
    h += `<g transform="translate(${TX + 450} ${y + 46})">${estrellas(bajo ? 1 : i < 10 ? 3 : i < 14 ? 4 : 5, 11)}</g>`;
    [[150, i * 3 + 1], [410, i * 3 + 2]].forEach(([x, g], j) => { h += tit({ ...gente("", g, { serio: bajo, ceja: bajo ? -2.5 : 0 }) }, TX + x + (j ? 14 : -14), y + FH - 22, 0.8) + mesa(TX + x + (j ? -78 : 78), y + FH - 10, 96) + (bajo ? "" : plato(TX + x + (j ? -78 : 78), y + FH - 82, 22, `<path d="M-10 -2Q0 -16 10 -2Z" fill="${["#c0562f", "#7f9a4c", "#d9a441"][g % 3]}" stroke="${INK}" stroke-width="1"/>`)); });
    if (i === 0) h += `<path d="M${TX + 10} ${y + 10}L${TX + 90} ${y + 10}M${TX + 10} ${y + 10}L${TX + 10} ${y + 90}M${TX + 10} ${y + 10}L${TX + 62} ${y + 62}M${TX + 50} ${y + 10}Q${TX + 44} ${y + 44} ${TX + 10} ${y + 50}M${TX + 80} ${y + 10}Q${TX + 70} ${y + 70} ${TX + 10} ${y + 80}" stroke="#e9e2d0" stroke-width="1.6" fill="none"/>`;
  }
  const RY = B0 - 16 * FH; // techo de la torre
  h += P([[TX - 14, RY - 26], [TX + TW + 14, RY - 26], [TX + TW + 14, RY + 4], [TX - 14, RY + 4]], "#8c2f20", 2.4) + caja(TX + 110, RY - 150, 340, 92, "#fbf7ee", 2.4) + `<path d="M${TX + 150} ${RY - 58}v32M${TX + 410} ${RY - 58}v32" stroke="${INK}" stroke-width="5"/>` + txt(TX + 280, RY - 106, 30, "RESTAURANTES", "#8c2f20", "Rye") + txt(TX + 280, RY - 72, 28, "DE LONDRES", INK, "Rye");
  // el montacargas: rieles, polea y cuerda
  { let d = ""; for (let y = RY - 260; y < 1000; y += 90) d += `M${SX - 92} ${y}L${SX + 92} ${y + 90}M${SX + 92} ${y}L${SX - 92} ${y + 90}`; h += `<path d="${d}" stroke="#8a7458" stroke-width="3" opacity=".55"/><path d="M${SX - 92} ${B0}V${RY - 260}H${SX + 92}V${B0}" fill="none" stroke="#6a4f38" stroke-width="9"/>`; }
  h += `<circle cx="${SX}" cy="${RY - 250}" r="26" fill="#c9a24a" stroke="${INK}" stroke-width="3"/><circle cx="${SX}" cy="${RY - 250}" r="7" fill="${INK}"/><line id="soga" x1="${SX}" y1="${RY - 240}" x2="${SX}" y2="0" stroke="${INK}" stroke-width="4"/>`;
  h += `<g id="lift"><path d="M-70 -92L0 -152L70 -92" fill="none" stroke="${INK}" stroke-width="3"/>` + caja(-78, -96, 156, 96, "#6f97a0", 2.4) + [-52, -26, 0, 26, 52].map((x) => `<path d="M${x} -94v92" stroke="#4b7280" stroke-width="1.6"/>`).join("") + P([[-90, -92], [-4, -134], [4, -134], [90, -92]], "#4a5560", 2.4, 1.4, 24) + caja(-20, -66, 40, 64, "#fbf7ee", 1.6) + `<path d="M0 -66v64M-20 -34h40" stroke="${INK}" stroke-width="1.6"/>` + txt(0, -76, 17, "THE SHED", "#fbf7ee", "Rye") + `<g id="corona" opacity="0" transform="translate(0 -146)"><path d="M-40 0L-46 -44L-20 -22L0 -56L20 -22L46 -44L40 0Z" fill="#ffd23f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`
    + `<g transform="translate(0 34)"><rect x="-88" y="-28" width="176" height="58" rx="6" fill="#1f1622" stroke="#fff8ea" stroke-width="4"/><text id="rank" x="0" y="15" text-anchor="middle" font-family="Lilita" font-size="42" fill="#ffd23f">18.149</text></g></g>`;
  h += `<g id="confeti" opacity="0">${Array.from({ length: 46 }, (_, i) => `<rect class="cf" x="-7" y="-5" width="14" height="10" fill="${["#ffd23f", "#b8452e", "#4f7f63", "#5b6fa0", "#fff8ea"][i % 5]}" stroke="${INK}" stroke-width=".8"/>`).join("")}</g>`;
  // la noche cae sobre todo lo de atrás
  h += `<rect id="noche" x="-2600" y="-3200" width="7200" height="7400" fill="#46568c" opacity="0" style="mix-blend-mode:multiply"/><g id="luna" opacity="0"><circle cx="330" cy="330" r="46" fill="#fbf3d2"/><circle cx="348" cy="318" r="40" fill="#8f9fb4" opacity=".55"/></g>`;
  // casita rosada de las gallinas
  h += `<g transform="translate(-372 1000)">` + caja(-58, -96, 116, 96, "#d98a93") + P([[-72, -92], [0, -142], [72, -92]], "#e6d3a8", 2, 1.4, 24) + caja(-24, -62, 48, 62, "#4a2f30", 1.6) + `<g id="gallina"><path d="M-16 -8Q-24 -30 -4 -30Q2 -44 12 -42Q20 -40 18 -26Q18 -6 0 -4Q-12 -4 -16 -8Z" fill="#b0693a" stroke="${INK}" stroke-width="1.5"/><path d="M18 -34l9 3l-8 4Z" fill="#e8a52c"/><path d="M8 -43q2 -8 5 -1q4 -6 5 2Z" fill="#c0302a"/><circle cx="14" cy="-35" r="1.8" fill="${INK}"/><path d="M-4 -4v5M4 -4v5" stroke="#c98a2c" stroke-width="2"/></g></g>`;
  // ── EL COBERTIZO EN CORTE ──
  h += caja(612, 992, 700, 16, "#7a5a3a", 2) + caja(620, 640, 684, 352, "#ead9b4", 2);
  h += caja(628, 646, 326, 346, "#efe0bd", 1.4) + caja(966, 646, 332, 346, "#e9d3a0", 1.4);
  { let d = ""; for (let x = 660; x < 950; x += 34) d += `M${x} 650V985`; for (let y = 676; y < 890; y += 26) d += `M968 ${y}H1296`; h += `<path d="${d}" stroke="#a98f62" stroke-width="1.3" opacity=".45"/>`; }
  h += `<rect x="620" y="974" width="684" height="18" fill="#a5764a" stroke="${INK}" stroke-width="1.6"/>`;
  h += caja(604, 636, 20, 360, "#6f97a0", 2) + caja(950, 640, 18, 352, "#6f97a0", 1.6) + caja(1300, 636, 20, 360, "#6f97a0", 2) + P([[572, 642], [960, 548], [1348, 642], [1348, 622], [960, 524], [572, 622]], "#4a5560", 2.6, 2, 40) + P([[620, 636], [960, 552], [1304, 636]], "#7fa5ad", 2, 1.4, 30);
  // cuarto: cama, escritorio, foco
  h += `<path d="M640 974V880h14v34h96v60Z" fill="#7a5a3a" stroke="${INK}" stroke-width="1.8"/>` + P([[652, 916], [752, 922], [752, 952], [652, 952]], "#b8452e", 1.8, 1.4, 20) + `<path d="M654 918q14 -20 34 -6l0 14l-34 -2Z" fill="#fbf7ee" stroke="${INK}" stroke-width="1.4"/>`;
  h += `<path d="M850 906H944V916H850Z M858 916v58h7v-58Z M930 916v58h7v-58Z" fill="#8a5f3c" stroke="${INK}" stroke-width="1.6"/>`;
  h += `<path d="M880 650v22" stroke="${INK}" stroke-width="1.6"/><path d="M864 690Q880 660 896 690Z" fill="#4f7f63" stroke="${INK}" stroke-width="1.5"/><circle cx="880" cy="700" r="52" fill="url(#glow)"/>`;
  // la ventana con lo real
  h += `<g id="vent" transform="translate(738 697)"><rect x="-88" y="-53" width="176" height="106" fill="#fbf7ee" stroke="${INK}" stroke-width="2"/><rect x="-80" y="-45" width="160" height="90" fill="#a9c0bd"/><rect id="real-vacio" x="-80" y="-45" width="160" height="90" fill="#8fb0b2"/><image id="real-img" x="-80" y="-45" width="160" height="90" preserveAspectRatio="xMidYMid slice"/><g id="pd1"><rect x="-80" y="-45" width="80" height="90" fill="#6f97a0" stroke="${INK}" stroke-width="1.6"/><path d="M-72 -28h64M-72 -12h64M-72 4h64M-72 20h64" stroke="#4b7280" stroke-width="3"/></g><g id="pd2"><rect x="0" y="-45" width="80" height="90" fill="#6f97a0" stroke="${INK}" stroke-width="1.6"/><path d="M8 -28h64M8 -12h64M8 4h64M8 20h64" stroke="#4b7280" stroke-width="3"/></g><rect x="-92" y="50" width="184" height="16" fill="#fbf7ee" stroke="${INK}" stroke-width="1.4"/><g id="fte">${txt(0, 61.5, 9.5, "Video: VICE (2017) · su cobertizo de verdad")}</g></g>`;
  // cocina: mesón, dos microondas, bandejas de una libra
  h += `<path d="M984 730h296v9h-296Z" fill="#8a5f3c" stroke="${INK}" stroke-width="1.4"/>` + [1004, 1034, 1064].map((x) => `<path d="M${x} 730v-20h20v20Z" fill="#fbf7ee" stroke="${INK}" stroke-width="1.3"/><path d="M${x + 20} 726q9 -5 0 -11" fill="none" stroke="${INK}" stroke-width="1.6"/>`).join("") + [1130, 1160, 1190, 1220].map((x) => `<ellipse cx="${x}" cy="712" rx="17" ry="17" fill="#fbf7ee" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="712" r="10" fill="none" stroke="#5b6fa0" stroke-width="1.6"/>`).join("");
  h += caja(976, 898, 316, 76, "#c98f5a") + `<rect x="970" y="888" width="326" height="12" fill="#efe6d2" stroke="${INK}" stroke-width="1.8"/><path d="M1080 900v72M1186 900v72" stroke="${INK}" stroke-width="1.4"/><circle cx="1132" cy="936" r="25" fill="#cfd8d8" stroke="${INK}" stroke-width="2"/><circle cx="1132" cy="936" r="15" fill="#6f97a0" stroke="${INK}" stroke-width="1.4"/>`;
  const micro = (x, n) => `<g transform="translate(${x} 888)"><rect x="-48" y="-58" width="96" height="58" rx="4" fill="#d9dcd8" stroke="${INK}" stroke-width="2"/><rect id="mw${n}" x="-41" y="-51" width="60" height="44" rx="3" fill="#3a3f45" stroke="${INK}" stroke-width="1.4"/><g transform="translate(-11 -14)"><path d="M-20 0h40l-5 7h-30Z" fill="#1f1f22"/><path d="M-17 0q17 -12 34 0Z" fill="#d9a441"/></g><rect x="24" y="-50" width="19" height="11" fill="#1f2b22"/>${txt(33.5, -41.5, 8, "1:00", "#7ff09a")}<circle cx="33.5" cy="-27" r="4.6" fill="#8a8f8c" stroke="${INK}"/><circle cx="33.5" cy="-13" r="4.6" fill="#8a8f8c" stroke="${INK}"/></g>`;
  h += micro(1030, 0) + micro(1136, 1);
  h += `<g id="bandejas" opacity="0">${[0, 1, 2, 3, 4].map((i) => `<path d="M1206 ${880 - i * 13}h66l-5 11h-56Z" fill="#26262a" stroke="${INK}" stroke-width="1.2"/><path d="M1210 ${880 - i * 13}h58" stroke="#e8b85a" stroke-width="3"/>`).join("")}<g transform="translate(1239 806) rotate(-6)"><path d="M-31 0L-17 -19H31V19H-17Z" fill="#ffd23f" stroke="${INK}" stroke-width="1.8"/><circle cx="-19" cy="0" r="3" fill="${INK}"/>${txt(9, 10, 28, "£1")}</g></g>`;
  h += `<g id="ding" opacity="0" transform="translate(1086 792)">${txt(0, 0, 36, "¡DING!", "#ffd23f", "Bagel", `stroke="${INK}" stroke-width="8" paint-order="stroke" stroke-linejoin="round"`)}</g>`;
  // cartel del techo
  h += `<g id="rot"><path d="M890 560v-40M1030 560v-40" stroke="${INK}" stroke-width="6"/>` + caja(800, 430, 320, 94, "#fbf7ee", 2.6) + `<g id="rotA">${txt(960, 474, 44, "Nº 1", "#8c2f20", "Rye")}${txt(960, 508, 26, "DE LONDRES", INK, "Rye")}<g transform="translate(960 408)">${estrellas(5, 19)}</g></g><g id="rotB" opacity="0">${txt(960, 480, 40, "THE SHED", "#8c2f20", "Rye")}${txt(960, 508, 19, "(el cobertizo)", INK, "Caveat")}</g></g>`;
  // en el escritorio: la laptop y la campana de plata sobre un plato vacío
  h += `<g id="laptop"><path d="M876 904l6 -38h46l6 38Z" fill="#3a3f45" stroke="${INK}" stroke-width="1.5"/><path d="M886 899l4 -28h30l4 28Z" fill="#cfe0e2"/><path d="M892 880h26M891 887h20" stroke="#4f7f63" stroke-width="2.4"/></g>`;
  h += `<g id="servicio">${plato(897, 902, 38)}<g id="mosca" opacity="0"><path d="M-3 0q-6 -7 -1 -6q4 0 3 5Z M3 0q6 -7 1 -6q-4 0 -3 5Z" fill="#dfe6e6" stroke="${INK}" stroke-width=".7"/><ellipse rx="4" ry="2.6" fill="${INK}"/></g><g id="campana"><path d="M867 899Q867 862 897 862Q927 862 927 899Z" fill="#c9cfcf" stroke="${INK}" stroke-width="1.8"/><path d="M876 893Q877 872 891 868" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="897" cy="858" r="4.6" fill="#c9cfcf" stroke="${INK}" stroke-width="1.6"/></g></g>`;
  { const g = []; [[-430, 14], [14, 604]].forEach(([a, b], q) => { for (let i = q; i <= 11; i++) g.push([lerp(a, b, i / 11), 738 + Math.sin(i / 11 * Math.PI) * 46]); }); h += `<path d="M-430 1000V732M14 1000V732" stroke="#6a4f38" stroke-width="8"/><path d="${sm(g, false)}" fill="none" stroke="${INK}" stroke-width="2"/>` + g.map(([x, y], i) => `<circle cx="${f1(x)}" cy="${f1(y + 9)}" r="7" fill="${["#ffd23f", "#ffb03f", "#fff0a8"][i % 3]}" stroke="${INK}" stroke-width="1.2"/>`).join("") + `<g id="luces" opacity="0">${g.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y + 9)}" r="50" fill="url(#glow)"/>`).join("")}</g>`; }
  // mesas del jardín (vacías hasta la noche)
  h += silla(-226, 1000, 1) + silla(-54, 1000, -1) + silla(78, 1000, 1) + silla(256, 1000, -1);
  h += `<g id="clientes" opacity="0">${tit(gente("c1", 4, { ropa: "", aR: [26, -66] }), -196, 1000, 1.18, "cA")}${tit(gente("c2", 2, { aL: [-26, -66], lentes: 1 }), -76, 1000, 1.18, "cB")}${tit(gente("c3", 6, { aR: [26, -66] }), 108, 1000, 1.18, "cC")}${tit(gente("c4", 1, { aL: [-26, -66] }), 226, 1000, 1.18, "cD")}</g>`;
  h += mesa(-136, 1000, 118) + mesa(167, 1000, 118) + vela(-136, 926) + vela(167, 926);
  h += `<g id="comida" opacity="0">${[-168, -106, 136, 198].map((x) => plato(x, 928, 21, `<path d="M-13 -2Q-8 -13 0 -12Q9 -13 13 -2Z" fill="#e2a63c" stroke="${INK}" stroke-width="1"/><path d="M-2 -12q-5 -8 1 -9q6 1 1 9Z" fill="#5f8a45"/>`)).join("")}</g>`;
  h += `<g id="vacias" opacity="0">${[[-136, 878], [167, 878]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(-4)"><rect x="-56" y="-19" width="112" height="36" rx="4" fill="#fbf7ee" stroke="${INK}" stroke-width="1.8"/>${txt(0, 8, 21, "RESERVADA", "#b23a2a", "Lilita")}</g>`).join("")}</g>`;
  h += `<g id="mesa3" opacity="0">${silla(366, 1000, 1)}${silla(546, 1000, -1)}${mesa(456, 1000, 118)}${vela(456, 926)}<g id="res3" transform="translate(456 878) rotate(3)"><rect x="-56" y="-19" width="112" height="36" rx="4" fill="#fbf7ee" stroke="${INK}" stroke-width="1.8"/>${txt(0, 8, 21, "RESERVADA", "#b23a2a", "Lilita")}</g></g>`;
  // el foto-estudio: espuma y pie
  h += `<g id="estudio"><path d="M318 884H590V896H318Z M334 896l-8 104h9l10 -104Z M574 896l8 104h-9l-10 -104Z" fill="#8a5f3c" stroke="${INK}" stroke-width="1.8"/>`;
  h += plato(530, 880, 44, `<path d="M-24 -3Q-31 -14 -17 -16Q-16 -28 -2 -24Q3 -36 13 -26Q27 -26 22 -13Q31 -5 22 -2Q0 4 -24 -3Z" fill="#fffefa" stroke="${INK}" stroke-width="1.4"/><path d="M-14 -11Q-4 -20 4 -11M2 -20Q10 -26 14 -17" fill="none" stroke="#b9c3c4" stroke-width="1.8"/><path d="M-3 -26q-8 -9 1 -12q9 3 2 12Z M6 -28q3 -10 10 -5q0 7 -8 8Z" fill="#5f8a45" stroke="${INK}" stroke-width=".9"/><circle cx="-27" cy="0" r="3" fill="#c0302a"/><circle cx="29" cy="1" r="2.6" fill="#c0302a"/><circle cx="33" cy="-2" r="2" fill="#c0302a"/>`);
  h += `<g id="lata" opacity="0"><rect x="-17" y="-66" width="34" height="66" rx="4" fill="#5b8fc0" stroke="${INK}" stroke-width="1.8"/><rect x="-17" y="-48" width="34" height="28" fill="#fbf7ee" stroke="${INK}" stroke-width="1.2"/>${txt(0, -36, 8.6, "ESPUMA DE", "#8c2f20", "Lilita", 'textLength="30" lengthAdjust="spacingAndGlyphs"')}${txt(0, -26, 9.4, "AFEITAR", "#8c2f20", "Lilita", 'textLength="29" lengthAdjust="spacingAndGlyphs"')}<path d="M-9 -66v-9h18v9Z" fill="#d9dcd8" stroke="${INK}" stroke-width="1.5"/><path d="M-5 -75v-7h13v4h-6v3Z" fill="#c0302a" stroke="${INK}" stroke-width="1.3"/></g>`;
  h += plato(392, 881, 50) + `<g id="butS" opacity="0">${silla(232, 1000, 1)}${butler("butP", 236, 958, 1.12, { stick: 0, busto: 1, aR: [24, -58] })}<path d="M228 906Q300 900 352 872L360 886Q306 926 232 934Z" fill="#2b2b33" stroke="${INK}" stroke-width="1.6"/></g>`;
  h += `<g id="pie"><path d="M340 868Q356 860 372 866Q398 872 412 858Q418 838 430 840Q441 842 438 862Q436 882 414 884Q380 888 352 882Q338 880 340 868Z" fill="#f0bd9b" stroke="${INK}" stroke-width="1.7"/><path d="M414 852Q420 834 424 832 M431 842q8 -9 1 -12q-9 0 -7 10" fill="#f0bd9b" stroke="${INK}" stroke-width="1.4"/><circle cx="438" cy="845" r="4.4" fill="#f0bd9b" stroke="${INK}" stroke-width="1.2"/><circle cx="442" cy="853" r="3.9" fill="#f0bd9b" stroke="${INK}" stroke-width="1.2"/><circle cx="443" cy="861" r="3.5" fill="#f0bd9b" stroke="${INK}" stroke-width="1.2"/><path d="M362 866Q364 851 384 853Q404 853 404 866Q392 873 380 870Q368 874 362 866Z" fill="#fffefa" stroke="${INK}" stroke-width="1.4"/><circle cx="383" cy="859" r="7.6" fill="#f2a922" stroke="${INK}" stroke-width="1.2"/><path d="M350 880q-9 -9 1 -11q7 2 3 10Z M421 885q9 -7 12 0q-4 6 -12 2Z" fill="#5f8a45" stroke="${INK}" stroke-width=".9"/></g></g>`;
  h += tarjeta("t1", 530, 806, 118, "LO QUE VEN", "CREMA", "#5b7480", .15) + tarjeta("t2", 530, 806, 118, "LO QUE ES", "ESPUMA", "#b23a2a", .15) + tarjeta("t3", 392, 798, 118, "LO QUE VEN", "JAMÓN", "#5b7480", .15) + tarjeta("t4", 392, 798, 118, "LO QUE ES", "SU PIE", "#b23a2a", .15);
  // Butler en su cuarto (tres versiones: normal, al teléfono, con boina)
  h += `<g id="butM">${butler("bA", 800, 982, 1.32, { aR: [34, -62] })}</g>`;
  h += `<g id="butT" opacity="0">${butler("bT", 800, 982, 1.32, { aR: [31, -112], aL: [-30, -60], serio: 1, ceja: -2 })}<g transform="translate(842 832) rotate(14)"><rect x="-8" y="-25" width="16" height="40" rx="3" fill="#26262a" stroke="${INK}" stroke-width="1.6"/><rect x="-5" y="-21" width="10" height="11" fill="#9fc3a4"/><path d="M4 -25v-9" stroke="${INK}" stroke-width="3"/></g></g>`;
  h += `<g id="butN" opacity="0">${butler("bN", 800, 982, 1.32, { hat: BOINA, aL: [-34, -70], aR: [34, -70] })}</g>`;
  // la idea: un restaurante de mentira
  h += `<g id="idea" opacity="0"><circle cx="838" cy="768" r="5" fill="#fffaf0" stroke="${INK}" stroke-width="1.5"/><circle cx="848" cy="752" r="8" fill="#fffaf0" stroke="${INK}" stroke-width="1.6"/><path d="M826 736Q806 726 818 706Q812 680 842 680Q862 660 888 674Q920 664 930 690Q950 704 934 724Q930 744 902 740Q880 752 862 740Q842 748 826 736Z" fill="#fffaf0" stroke="${INK}" stroke-width="2"/><path d="M846 730V702H914V730Z" fill="#d9c49a" stroke="${INK}" stroke-width="1.5"/><path d="M840 704L848 688H912L920 704Z" fill="#b8452e" stroke="${INK}" stroke-width="1.5"/><path d="M862 688l-4 16M880 688v16M898 688l4 16" stroke="#fffaf0" stroke-width="5"/>${txt(880, 721, 10.5, "RESTAURANTE")}<g id="falso" opacity="0" transform="translate(880 712) rotate(-13)"><rect x="-40" y="-15" width="80" height="28" fill="#fffaf0" fill-opacity=".85" stroke="#c0302a" stroke-width="3.4"/>${txt(0, 8, 23, "¿FALSO?", "#c0302a")}</g></g>`;
  // reseñas falsas y billetes de diez libras
  h += `<g id="billetes">${[0, 1, 2, 3].map((i) => `<g id="bl${i}" opacity="0"><rect x="-29" y="-15" width="58" height="30" rx="2" fill="#e0a27a" stroke="${INK}" stroke-width="1.5"/><circle cx="14" cy="0" r="9" fill="#f3d2b0" stroke="${INK}" stroke-width="1"/>${txt(-10, 8, 21, "£10")}</g>`).join("")}</g>`;
  // los amigos que escriben reseñas y sus estrellas
  h += `<g id="amigos">${[[1372, 0], [1448, 3], [1524, 5]].map(([x, k], i) => tit(gente("am" + i, k, { stick: 40, aL: [-6, -66], aR: [9, -64] }), x, 1000, 1.05, "ag" + i) + `<g transform="translate(${x + 2} 924)"><rect x="-10" y="-15" width="20" height="30" rx="3" fill="#26262a" stroke="${INK}" stroke-width="1.4"/><circle cy="-8" r="2.4" fill="#cfe0e2"/></g>`).join("")}</g>`;
  h += `<g id="resenas">${Array.from({ length: 9 }, (_, i) => `<g id="rs${i}" opacity="0"><rect x="-48" y="-14" width="96" height="28" rx="7" fill="#fffaf0" stroke="${INK}" stroke-width="1.6"/>${estrellas(5, 7.4)}</g>`).join("")}</g>`;
  // llamadas
  h += `<g id="llam">${[[700, 850], [676, 800], [900, 790], [912, 850]].map(([x, y], i) => `<g id="ll${i}" opacity="0"><path d="M${x - 30} ${y - 16}h60v30h-${i < 2 ? 14 : 38}l${i < 2 ? 6 : -10} 12l-${i < 2 ? 22 : 4} -12h-${i < 2 ? 30 : 8}Z" fill="#fffaf0" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>${txt(x, y + 5, 14, ["¿mesa?", "¿para 4?", "¿Navidad?", "¡por favor!"][i])}</g>`).join("")}</g>`;
  h += `<g id="lleno" opacity="0" transform="translate(800 700)"><path d="M-40 -28L0 -46L40 -28" fill="none" stroke="${INK}" stroke-width="2"/><rect x="-66" y="-28" width="132" height="54" rx="5" fill="#b23a2a" stroke="#fff8ea" stroke-width="4"/>${txt(0, 14, 42, "LLENO", "#fff8ea")}</g>`;
  // la noche de verdad: guirnalda, clientes vendados en fila, DJ y cocinero
  h += `<g id="fila" opacity="0">${butler("bF", 0, 0, 1.25, { hat: BOINA, aL: [-40, -62], aR: [33, -72] })}${[0, 1, 2].map((i) => tit(gente("v" + i, [4, 2, 1][i], { venda: ["#fffaf0", "#e8a0a8", "#e6cf8a"][i], aL: [-34, -58], aR: [36, -62] }), -100 - i * 92, 0, 1.18, "vv" + i)).join("")}</g>`;
  h += `<g id="dj" opacity="0">${tit(gente("dj", 1, { hat: `<path d="M-28 -118Q-32 -158 0 -158Q32 -158 28 -118" fill="none" style="stroke-width:6px;stroke:#26262a"/><rect x="-33" y="-128" width="11" height="24" rx="5" fill="#c0302a"/><rect x="22" y="-128" width="11" height="24" rx="5" fill="#c0302a"/>`, back: "", hair: PELOS.corto("#2a211d"), shirt: "#8a4d78", aL: [-22, -64], aR: [22, -64], stick: 0 }), 1436, 1000, 1.3, "djp")}<path d="M1362 916H1512V930H1362Z M1370 930h134v70h-134Z" fill="#33363f" stroke="${INK}" stroke-width="2"/>${txt(1437, 974, 34, "DJ", "#ffd23f", "Bagel")}<g id="disc1"><ellipse cx="1398" cy="913" rx="26" ry="8" fill="#1f1622" stroke="#fff8ea" stroke-width="2"/></g><ellipse cx="1476" cy="913" rx="26" ry="8" fill="#1f1622" stroke="#fff8ea" stroke-width="2"/><rect x="1426" y="905" width="22" height="9" fill="#ffd23f" stroke="${INK}"/><rect x="1326" y="900" width="32" height="100" rx="3" fill="#26262a" stroke="${INK}" stroke-width="2"/><circle cx="1342" cy="926" r="10" fill="#8a8f8c" stroke="${INK}"/><circle cx="1342" cy="966" r="12" fill="#8a8f8c" stroke="${INK}"/></g>`;
  h += `<g id="ruido">${[["clin", 1350, 800], ["bla bla", 1500, 770], ["¡salud!", 1400, 730], ["clan", 1510, 830], ["ja ja", 1340, 745]].map(([t, x, y], i) => `<g id="ru${i}" opacity="0">${txt(x, y, 30, t, "#fff8ea", "Caveat", `stroke="${INK}" stroke-width="7" paint-order="stroke" stroke-linejoin="round"`)}</g>`).join("")}</g>`;
  // la clienta que quiere volver
  h += `<g id="clienta" opacity="0"><g id="cla">${tit(gente("cl", 4, { aR: [28, -96], aL: [-28, -60], stick: 40, ropa: `<path d="M-15 -92Q0 -80 15 -92L17 -78Q0 -68 -17 -78Z" fill="#e08a9a"/>`, back: MELENAF("#c98a3f"), hair: PELOS.largo("#c98a3f"), shirt: "#4f7f63", pelo: "#8a5a26" }), 440, 1000, 1.36, "clp")}</g>${butler("bC", 556, 1000, 1.3, { hat: BOINA, serio: 1, ceja: -3, aL: [-30, -56] })}<g id="globo" opacity="0"><path d="M352 712h170v66h-60l-14 22l-8 -22h-88Z" fill="#fffaf0" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>${txt(437, 741, 22, "¿Ya es más fácil")}${txt(437, 765, 22, "reservar?")}</g></g>`;
  // cierre: las cinco estrellas de cartón que se caen
  h += `<g id="cinco" opacity="0">${[0, 1, 2, 3, 4].map((i) => `<g id="es${i}">${estrella(0, 0, 21)}</g>`).join("")}</g>`;
  h += nota("c0", 1488, 2052, 1590, 2128, "el último de Londres", 27);
  return h;
}

// ================= 2. LOS MOMENTOS =================
const M = {};
function momentos() {
  Object.assign(M, { cob: W("cobertizo", 1), nunca: W("nunca"), butler: W("butler"), libras: W("libras"), rest: W("restaurante", 2), falso: W("falso"), espuma: W("espuma"), esto: W("esto"), propio: W("propio") - 0.4, puesto: W("puesto"), sube: W("cobertizo", 2), siempre: W("siempre"), lleno: W("lleno"), seis: W("seis"), uno: W("uno"), abrir: W("abrirlo"), da: W("da"), ruido: W("ruido"), oiga: W("oiga"), clienta: W("clienta"), facil: W("facil"), cinco: S[12] + 0.1, locura: W("locura") });
  M.notas = [[M.puesto - 0.2, S[5] - 0.5]];
}
const tramo = (t, ps) => { if (t <= ps[0][0]) return ps[0][1]; for (let i = 1; i < ps.length; i++) if (t < ps[i][0]) { const [a, u, ] = ps[i - 1], [b, v] = ps[i]; return lerp(u, v, eIO(pr(t, a, b))); } return ps[ps.length - 1][1]; };
const TOPE = B0 - 16 * FH - 44;
const liftY = (t) => tramo(t, [[S[5] - 0.1, B0 - 74], [M.sube + 0.1, 960], [S[6] + 0.3, 360], [S[7] - 0.8, 60], [M.seis, -420], [M.uno - 0.9, -800], [M.uno - 0.15, -800], [M.uno + 0.2, TOPE]]);
const RK = () => [[S[5] - 0.1, 18149], [M.sube, 10000], [S[6] + 0.3, 1456], [S[7] - 0.8, 156], [M.seis, 30], [M.uno - 0.9, 2], [M.uno - 0.15, 2], [M.uno, 1]];
const rango = (t) => { const r = RK(); if (t < S[4] - 1) return 18149; const L = r.map(([a, n]) => [a, Math.log(n)]); if (t <= L[0][0]) return 18149; for (let i = 1; i < L.length; i++) if (t < L[i][0]) return Math.max(1, Math.round(Math.exp(lerp(L[i - 1][1], L[i][1], pr(t, L[i - 1][0], L[i][0]))))); return 1; };
const filaX = (t) => lerp(-560, -150, pr(t, S[9] - 0.6, M.da + 0.6));

// ================= 3. LAS PARADAS =================
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
const CARA = [800, 852, 250];
const CAMS = [
  (t) => L3(L3([802, 836, 175], [940, 790, 900], eIO(pr(t, 0.25, M.cob))), [860, 872, 260], eIO(pr(t, M.nunca - 0.5, M.nunca + 0.55))),
  (t) => L3([744, 736, 215], CARA, eIO(pr(t, S[1] + 3.0, S[1] + 4.0))),
  (t) => L3([806, 836, 215], [842, 800, 255], eIO(pr(t, S[2] + 0.2, M.rest))),
  (t) => L3(L3([530, 852, 200], [392, 852, 190], eIO(pr(t, M.esto - 0.55, M.esto + 0.25))), [352, 858, 370], eIO(pr(t, M.propio - 0.45, M.propio + 0.3))),
  (t) => L3([SX + 40, 2150, 560], [SX - 10, 2170, 330], eIO(pr(t, M.puesto - 0.3, M.puesto + 1.2))),
  (t) => L3([1448, 900, 330], [SX + 60, liftY(t) - 10, 640], eIO(pr(t, M.sube - 0.7, M.sube + 0.3))),
  (t) => L3([800, 838, 240], [330, 850, 940], eIO(pr(t, M.siempre - 0.45, M.lleno - 0.05))),
  (t) => L3([SX + 110, liftY(t) - 40, 700], [SX + 110, liftY(t) - 70, 780], eIO(pr(t, M.uno, M.uno + 0.8))),
  (t) => L3([800, 838, 225], [225, 850, 900], eIO(pr(t, M.abrir - 0.35, M.abrir + 0.75))),
  (t) => L3([filaX(t) - 90, 880, 430], [1130, 860, 370], eIO(pr(t, M.da - 0.2, M.da + 0.95))),
  (t) => L3([1436, 868, 260], [1262, 850, 560], eIO(pr(t, M.ruido + 0.2, M.oiga))),
  (t) => L3([10, 870, 640], [470, 826, 290], eIO(pr(t, M.clienta - 1.0, M.clienta + 0.15))),
  (t) => L3([802, 836, 250], [802, 828, 200], eIO(pr(t, S[12], FIN))),
];
