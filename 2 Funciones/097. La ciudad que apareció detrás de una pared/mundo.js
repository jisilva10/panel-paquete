// ================= 1. EL MUNDO: Derinkuyu en corte. Suelo en y=1000; 40 unidades = 1 metro; el fondo (85 m) en y=4400 =================
const G0 = 1000, UM = 40;
const BIGOTE = `<path d="M3 -84.5 q5 -3 11 0 q-5 2.6 -11 0Z" fill="#2b1d14"/>`;
const BOINA = `<path d="M-14 -92 Q-14 -106 2 -106 Q16 -105 17 -94Z" fill="#6b5a45"/><path d="M12 -95 L25 -91 L13 -90Z" fill="#54452f"/>` + BIGOTE;
const PANUELO = (c) => `<path d="M-15 -76 Q-19 -105 0 -106 Q15 -105 14 -93 L10 -95 Q1 -99 -4 -90 Q-6 -82 -6 -74Z" fill="${c}"/>`;
const GORRO = (c) => `<path d="M-13 -92 Q-13 -108 1 -109 Q14 -107 14 -93Z" fill="${c}"/>`;
const YELMO = `<path d="M-14 -91 Q-13 -106 0 -122 Q14 -106 15 -91Z" fill="#8f9290"/><rect x="-15" y="-94" width="31" height="5" fill="#6b6e6c"/>`;
const vecinoO = (id) => ({ id, shirt: "#5d7a8c", pants: "#4a4036", skin: "#dba67c", hat: BOINA, stick: 26 });
const TON = ["#a8573a", "#7a6a3c", "#5f6f62", "#8a5a6a", "#b08040", "#54687a"];
const persona = (i, stick = 0) => ({ id: "p" + i, shirt: TON[i % 6], pants: TON[(i + 2) % 6], skin: ["#e0ad84", "#d09a70", "#e6b58c"][i % 3], hat: i % 2 ? PANUELO(TON[(i + 3) % 6]) : GORRO(TON[(i + 4) % 6]), stick });

// un cuarto excavado, con techo en arco; luz tibia adentro
function cuarto(x, y, w, h, o = {}) {
  const pts = [[x, y + h], [x, y + h * 0.3], [x + w * 0.1, y + h * 0.1], [x + w * 0.3, y], [x + w * 0.7, y], [x + w * 0.9, y + h * 0.1], [x + w, y + h * 0.3], [x + w, y + h]];
  const d = rough(pts, true, 3, 26); const lx = x + w * (o.lx ?? 0.5);
  return `<path d="${d}" fill="#6a4c34" stroke="${INK}" stroke-width="3"/><path d="${rough([[x + 7, y + h - 8], [x + 8, y + h * 0.36], [x + w * 0.32, y + 9], [x + w * 0.69, y + 9], [x + w - 8, y + h * 0.36], [x + w - 7, y + h - 8]], true, 2, 26)}" fill="#8a6645"/>` +
    `<path d="M${x + 5} ${y + h - 7} H${x + w - 5} V${y + h} H${x + 5}Z" fill="#4a3424"/><ellipse cx="${lx}" cy="${y + h * 0.42}" rx="${w * 0.46}" ry="${h * 0.5}" fill="url(#glow)"/>` +
    `<path d="M${lx - 9} ${y + h * 0.32} h18 l-4 8 h-10Z" fill="#b8703c" stroke="${INK}" stroke-width="1.5"/><path d="M${lx} ${y + h * 0.32 - 1} q-6 -8 0 -17 q6 9 0 17Z" fill="#ffd45e" stroke="#d9772f" stroke-width="1.5"/>`;
}
const anfora = (x, y, s = 1, c = "#b8703c") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -50 L8 -50 L6 -42 Q19 -32 13 -12 L6 0 L-6 0 L-13 -12 Q-19 -32 -6 -42Z" fill="${c}" stroke="${INK}" stroke-width="1.8"/><path d="M-13 -26 H13" stroke="${INK}" stroke-width="1.2"/><path d="M4 -40 Q14 -30 9 -12 L4 -2 L6 0 L13 -12 Q19 -32 6 -42Z" fill="#7a4526" opacity=".5"/></g>`;
const saco = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 0 Q-24 -24 -7 -34 L-11 -43 L11 -43 L7 -34 Q24 -24 18 0Z" fill="#d8c08e" stroke="${INK}" stroke-width="1.8"/><path d="M-7 -34 H7" stroke="${INK}" stroke-width="2.4"/></g>`;
function vaca(x, y, s, flip) { return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M-46 -24 L-46 0 L-36 0 L-34 -22 M26 -24 L26 0 L36 0 L38 -26 M-30 -24 L-28 0 L-20 0 L-20 -24 M12 -24 L12 0 L20 0 L22 -24" fill="#b98a5c"/><path d="M-52 -58 Q0 -70 42 -60 L44 -26 Q0 -16 -50 -24Z" fill="#efe2c8"/><path d="M-30 -62 Q-10 -64 -8 -46 Q-22 -36 -34 -46Z M12 -64 Q30 -62 34 -46 Q22 -40 14 -50Z" fill="#8a5a3a" stroke="none"/><path d="M-52 -56 Q-64 -44 -60 -22" fill="none"/><path d="M36 -62 L52 -80 L76 -72 L82 -52 L70 -42 L52 -44 L42 -50Z" fill="#efe2c8"/><path d="M52 -80 Q46 -94 54 -98 M64 -78 Q70 -92 64 -98" fill="none" stroke-width="4"/><path d="M50 -76 L36 -80 L42 -70Z" fill="#8a5a3a"/><ellipse cx="76" cy="-51" rx="10" ry="8" fill="#e3a58c"/><circle cx="64" cy="-65" r="3" fill="#1f1622"/></g>`; }
function cabra(x, y, s, flip) { return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M-22 -20 V0 M-14 -20 V0 M14 -20 V0 M22 -22 V0" stroke-width="5"/><path d="M-28 -40 Q0 -48 24 -42 L26 -18 Q0 -12 -26 -18Z" fill="#cfc6b2"/><path d="M20 -42 L30 -62 L48 -56 L46 -46 L30 -36Z" fill="#cfc6b2"/><path d="M30 -62 Q24 -76 14 -76 M36 -60 Q34 -74 26 -80" fill="none" stroke-width="3.4"/><path d="M42 -46 l2 12 l-7 -9Z" fill="#a89c84"/><circle cx="37" cy="-55" r="2.2" fill="#1f1622"/></g>`; }

function casa(x, w, col, techo, i) { // casa de piedra de la Capadocia; x = centro
  return P([[x - w / 2, G0], [x - w / 2, G0 - 170], [x + w / 2, G0 - 170], [x + w / 2, G0]], col, 2.5, 2, 40) + `<path d="M${x + w * 0.2} ${G0 - 168} H${x + w / 2 - 2} V${G0 - 2} H${x + w * 0.2}Z" fill="#8a7352" opacity=".28"/>` +
    P([[x - w / 2 - 14, G0 - 170], [x - w / 2 - 10, G0 - 192], [x + w / 2 + 10, G0 - 192], [x + w / 2 + 14, G0 - 170]], techo, 2.2, 1.5, 30) +
    [-0.28, 0.24].map((k) => `<path d="M${x + w * k - 17} ${G0 - 85} V${G0 - 122} Q${x + w * k} ${G0 - 142} ${x + w * k + 17} ${G0 - 122} V${G0 - 85}Z" fill="#54636a" stroke="${INK}" stroke-width="2"/>`).join("") +
    `<path d="M${x - 20} ${G0} V${G0 - 62} Q${x} ${G0 - 84} ${x + 20} ${G0 - 62} V${G0}Z" fill="#7a4e30" stroke="${INK}" stroke-width="2"/>`;
}
const CASAS = [[-330, 250], [30, 270], [430, 260], [1720, 280], [2090, 250], [2440, 260]];

// los niveles de la ciudad: [x, y, ancho, alto, qué hay]
const CTOS = [
  [470, 1700, 260, 140, "g2a"], [800, 1700, 300, 150, "g3v"], [1170, 1690, 330, 150, "g3s"], [1660, 1700, 250, 140, "g2"],
  [330, 2060, 270, 145, "g2s"], [1660, 2060, 270, 150, "g2a"],
  [430, 2400, 300, 150, "g3a"], [820, 2410, 260, 140, "aaa"], [1150, 2390, 340, 160, "g3v"], [1660, 2410, 250, 140, "g2s"],
  [300, 2740, 260, 140, "ss"], [660, 2740, 340, 160, "g3"], [1090, 2740, 390, 160, "g3a"], [1660, 2740, 280, 150, "g2v"],
  [420, 3080, 330, 150, "g3s"], [840, 3090, 260, 140, "aa"], [1180, 3070, 310, 160, "g2v"], [1660, 3080, 260, 150, "g2"],
  [340, 3420, 260, 140, "g2a"], [690, 3410, 330, 160, "g3"], [1110, 3420, 370, 150, "g3s"], [1660, 3420, 240, 140, "aa"],
  [480, 3760, 300, 150, "g2s"], [870, 3750, 270, 150, "g2a"], [1220, 3760, 260, 145, "g2"], [1660, 3750, 250, 145, "g2s"],
  [640, 4230, 330, 160, "g2a"], [1040, 4210, 420, 180, "g3"],
];
const ESCAL = [[1330, 1540, 1300, 1700], [760, 1545, 700, 1710], [1130, 1845, 1130, 2070], [420, 1835, 450, 2070], [1000, 2205, 960, 2420], [1450, 2205, 1420, 2400], [560, 2545, 520, 2750], [950, 2545, 900, 2750], [1300, 2545, 1300, 2750], [420, 2875, 480, 3090], [840, 2895, 900, 3100], [1350, 2895, 1350, 3080], [560, 3225, 520, 3430], [960, 3225, 940, 3420], [1330, 3225, 1300, 3430], [520, 3555, 560, 3770], [880, 3565, 930, 3760], [1350, 3565, 1350, 3770], [600, 3905, 740, 4240], [1330, 3900, 1330, 4220], [1000, 3895, 1130, 4225]];
let gi = 0;
const alma = (x, y, s, f) => `<g class="gente" data-x="${x}" data-y="${y}">${titere(persona(gi++), x, y, s, f)}</g>`;
function llena([x, y, w, h, q]) {
  let o = ""; const n = +(q.match(/\d/) || [0])[0]; const yb = y + h - 7;
  for (let i = 0; i < n; i++) o += alma(x + w * (0.2 + (0.6 * i) / Math.max(1, n - 1)), yb, 0.82 + 0.1 * ((gi * 7) % 3), i === n - 1);
  if (/a/.test(q)) (q === "aaa" ? [0.18, 0.36, 0.64, 0.82] : [0.09, 0.91]).forEach((k, i) => (o += anfora(x + w * k, yb, 0.95 + 0.15 * (i % 2))));
  if (/s/.test(q)) (q === "ss" ? [0.2, 0.38, 0.62, 0.8] : [0.08, 0.92]).forEach((k) => (o += saco(x + w * k, yb, 0.9)));
  if (/v/.test(q)) o += cabra(x + w * 0.88, yb, 0.72, true);
  return o;
}
function tunel(x0, y0, x1, y1, w = 62) { // escalera excavada
  const n = Math.max(3, Math.round((y1 - y0) / 26)); let st = "";
  for (let i = 0; i < n; i++) { const k = i / n, x = lerp(x0, x1, k), y = lerp(y0, y1, k); st += `M${f1(x - w * 0.34)} ${f1(y)}h${f1(w * 0.68)}`; }
  const m = (x0 + x1) / 2 + 18, my = (y0 + y1) / 2;
  return `<path d="M${x0} ${y0} Q${m} ${my} ${x1} ${y1}" fill="none" stroke="${INK}" stroke-width="${w + 6}"/><path d="M${x0} ${y0 - 6} Q${m} ${my} ${x1} ${y1 + 6}" fill="none" stroke="#6a4c34" stroke-width="${w}"/><path d="${st}" stroke="#b08a5e" stroke-width="5"/>`;
}

function build() {
  let h = `<rect x="-1800" y="-1500" width="5700" height="2600" fill="url(#sky)"/><circle cx="420" cy="420" r="74" fill="#f7ecc6"/>`;
  const nube = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + [[-60, 0, 38], [-20, -22, 46], [30, -14, 40], [66, 4, 30], [0, 6, 40]].map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#f8f2e1"/>`).join("") + `</g>`;
  h += nube(760, 330, 1.1) + nube(1500, 480, 0.9) + nube(1980, 260, 1.2) + nube(60, 600, 0.8) + nube(1130, 620, 0.6);
  // lejos: las chimeneas de piedra de la Capadocia
  h += `<path d="${rough([[-1800, 1000], [-1800, 830], [-600, 790], [300, 840], [1000, 770], [1700, 830], [2600, 780], [3900, 850], [3900, 1000]], true, 5, 60)}" fill="#cbbf9c"/>`;
  for (let i = 0; i < 26; i++) { const x = -700 + i * 135 + rn() * 50, a = 110 + rn() * 130, w = 30 + rn() * 22; h += `<path d="${rough([[x - w, 1000], [x - w * 0.5, 1000 - a * 0.7], [x - w * 0.35, 1000 - a], [x + w * 0.35, 1000 - a], [x + w * 0.5, 1000 - a * 0.7], [x + w, 1000]], true, 3, 30)}" fill="#dcc9a0" stroke="#a48c66" stroke-width="1.5"/><path d="${rough([[x - w * 0.6, 1000 - a], [x, 1000 - a - 34], [x + w * 0.6, 1000 - a]], true, 2, 20)}" fill="#a88e6c" stroke="#8a7352" stroke-width="1.5"/>`; }
  // la roca en capas
  h += `<path d="${rough([[-1800, 1000], [3900, 1000], [3900, 6400], [-1800, 6400]], true, 5, 70)}" fill="#dcbf8c"/>`;
  [[1560, "#d0ae79"], [2250, "#c39e69"], [2960, "#b58d5b"], [3650, "#a67d4f"], [4460, "#8a6641"], [5100, "#735338"]].forEach(([y, c]) => { const p = [[-1800, y]]; for (let x = -1500; x <= 3600; x += 300) p.push([x, y + (rn() - 0.5) * 110]); p.push([3900, y], [3900, 6400], [-1800, 6400]); h += `<path d="${rough(p, true, 7, 70)}" fill="${c}"/>`; });
  for (let i = 0; i < 60; i++) { const y = 1200 + i * 62, x = -700 + rn() * 3100; h += `<path d="${rough([[x, y], [x + 90 + rn() * 170, y - 10 + rn() * 20]], false, 6, 40)}" fill="none" stroke="#8a6a44" stroke-width="${f1(2 + rn() * 2)}" opacity=".45"/>`; }
  h += `<rect x="-1800" y="1000" width="5700" height="5400" fill="url(#dots)"/><path d="M-1800 1003 H3900" stroke="${INK}" stroke-width="3"/><path d="M-1800 1010 H3900" stroke="#9aa066" stroke-width="13"/>`;
  // regla de metros
  h += `<path d="M150 1000 V4400" stroke="${INK}" stroke-width="5"/>`; for (let m = 0; m <= 85; m += 5) h += `<path d="M150 ${G0 + m * UM} h${m % 10 ? 26 : 48}" stroke="${INK}" stroke-width="4"/>` + (m % 20 === 0 || m === 85 ? `<text x="${130}" y="${G0 + m * UM + 24}" text-anchor="end" font-family="Caveat" font-size="84" fill="${INK}">${m} m</text>` : "");
  // sótanos de los vecinos, cada uno con su túnel
  CASAS.forEach(([x, w], i) => { const yb = 1006; h += `<g class="sot">` + tunel(x + (x < 1000 ? 60 : -60), 1140, x < 1000 ? Math.max(520, x + 170) : Math.min(1770, x - 160), 1710, 46) + cuarto(x - w / 2 + 10, yb, w - 20, 140) + `</g>`; });
  // pozo de aire hasta el agua
  h += `<rect x="1556" y="960" width="60" height="3500" fill="#4a3628" stroke="${INK}" stroke-width="3"/><rect x="1562" y="4390" width="48" height="66" fill="#6f9aa3"/><path d="M1544 962 h84 v-26 h-84Z" fill="#b9a078" stroke="${INK}" stroke-width="2.5"/><path d="M1552 936 V880 H1620 V936" fill="none" stroke="#6a4a30" stroke-width="8"/><path d="M1586 884 V4380" stroke="#c9b48a" stroke-width="3" stroke-dasharray="12 7"/><g id="cubo"><path d="M-15 0 L-12 26 H12 L15 0Z" fill="#8a5a32" stroke="${INK}" stroke-width="2"/></g>`;
  // corredores y escaleras
  [[470, 1816, 1910], [330, 2182, 1930], [430, 2526, 1910], [300, 2862, 1940], [420, 3206, 1920], [340, 3545, 1900], [480, 3884, 1910], [640, 4365, 1586]].forEach(([a, y, z]) => (h += `<path d="M${a + 60} ${y - 20} H${z - 60}" stroke="${INK}" stroke-width="62"/><path d="M${a + 58} ${y - 20} H${z - 58}" stroke="#6a4c34" stroke-width="56"/>`));
  h += ESCAL.map((e) => tunel(...e)).join("") + tunel(1380, 1140, 1330, 1420) + CTOS.map((c) => cuarto(...c)).join("") + CTOS.map(llena).join("");
  // el nivel de los establos y la cocina
  h += cuarto(560, 1385, 440, 160, { lx: 0.3 }) + `<path d="M585 1538 q20 -26 60 -18 q40 -14 70 18Z" fill="#dcb95e" stroke="${INK}" stroke-width="1.6"/>` + vaca(720, 1538, 0.95) + cabra(890, 1538, 0.95, false) + cabra(950, 1538, 0.6, true);
  h += cuarto(1050, 1385, 400, 160, { lx: 0.75 }) + `<g transform="translate(1180 1538)"><path d="M-44 0 Q-34 -22 0 -22 Q34 -22 44 0Z" fill="#8f7556" stroke="${INK}" stroke-width="2"/><path id="luces" d="M-20 -20 Q-14 -40 -8 -28 Q0 -52 8 -28 Q14 -40 20 -20Z" fill="#f2a03a" stroke="#c9512a" stroke-width="2"/><path d="M-30 -62 H30 Q32 -30 14 -28 H-14 Q-32 -30 -30 -62Z" fill="#4a4440" stroke="${INK}" stroke-width="2"/><ellipse cx="0" cy="-62" rx="30" ry="7" fill="#c98a4a" stroke="${INK}" stroke-width="2"/><g id="gris"><circle cx="-6" cy="-84" r="9" fill="#f3ead6" opacity=".7"/><circle cx="6" cy="-106" r="13" fill="#f3ead6" opacity=".5"/></g></g>`;
  h += titere({ ...persona(1), id: "coc" }, 1265, 1538, 1.12, true) + `<path d="M1240 1487 L1192 1480" stroke="#7a4e30" stroke-width="5" stroke-linecap="round"/>` + anfora(1390, 1538, 1.1) + anfora(1425, 1538, 0.8, "#c98a4a") + [0, 1, 2].map((i) => `<ellipse cx="${1330 + i * 3}" cy="${1532 - i * 9}" rx="19" ry="6" fill="#e6c48a" stroke="${INK}" stroke-width="1.5"/>`).join("");
  // la puerta de piedra que rueda
  h += cuarto(700, 2050, 780, 160, { lx: 0.72 }) + `<path d="${rough([[960, 2050], [1040, 2050], [1040, 2210], [960, 2210]], true, 3, 24)}" fill="#c39e69" stroke="${INK}" stroke-width="3"/><path d="M968 2210 V2130 Q1000 2076 1032 2130 V2210Z" fill="#3a2a20" stroke="${INK}" stroke-width="2.5"/>`;
  h += titere({ id: "gua", shirt: "#a8573a", pants: "#5a4a3a", skin: "#d8a278", hat: GORRO("#54687a") + BIGOTE, stick: 0 }, 1235, 2203, 1.2, true) + alma(1330, 2203, 1.05, true) + alma(1410, 2203, 0.95, true) + anfora(1450, 2203, 0.8);
  h += `<g id="roca"><circle r="66" fill="#a89272" stroke="${INK}" stroke-width="4"/><path d="M-20 -62 A66 66 0 0 1 60 28 A80 80 0 0 0 -20 -62Z" fill="#cdb894"/><circle r="13" fill="#3a2a20"/><path d="M-46 -14 l14 -10 M20 36 l16 -8 M-24 34 l-8 -12 M30 -30 l10 8 M-10 -44 l12 4" stroke="${INK}" stroke-width="3"/></g>`;
  // el cuarto escondido, detrás de la pared
  h += `<g id="cuartoG">` + cuarto(1196, 1004, 260, 146, { lx: 0.62 }) + anfora(1425, 1143, 1) + anfora(1398, 1143, 0.75, "#c98a4a") + `</g><rect id="luz" x="1194" y="1000" width="266" height="154" fill="#2a1d15"/>`;
  h += `<g id="esc">` + [0, 1, 2].map((i) => `<g class="esc">${titere({ ...persona(i + 1), id: "es" + i }, 1262 + i * 52, 1143, [1, 0.8, 0.95][i], i === 2)}</g>`).join("") + `</g>`;
  // el túnel real, por un arco de la roca
  h += `<g id="clip"><clipPath id="arco"><path d="M1160 1345 V1235 Q1175 1185 1250 1180 H1440 Q1515 1185 1530 1235 V1345Z"/></clipPath><path d="M1150 1354 V1232 Q1166 1172 1250 1168 H1440 Q1524 1172 1540 1232 V1354Z" fill="#fbf7ee" stroke="${INK}" stroke-width="3"/><g clip-path="url(#arco)"><rect x="1160" y="1170" width="370" height="180" fill="#2a1d15"/><image id="clipImg" x="1150" y="1165" width="390" height="190" preserveAspectRatio="xMidYMid slice"/></g><text x="1345" y="1378" text-anchor="middle" font-family="Lilita" font-size="17" fill="${INK}" stroke="#f6eedb" stroke-width="5" paint-order="stroke">Video: Great Big Story · Capadocia</text></g>`;
  // la casa del vecino, abierta en corte
  CASAS.forEach(([x, w], i) => (h += casa(x, w, ["#e6d3aa", "#dcc79c", "#eadab6"][i % 3], ["#a8683f", "#96603f"][i % 2], i)));
  h += P([[760, 1000], [760, 720], [1200, 720], [1200, 1000]], "#e8d7b0", 3, 2, 40) + P([[776, 990], [776, 736], [1184, 736], [1184, 990]], "#f3e6c6", 2, 2, 40) + P([[738, 720], [748, 690], [1212, 690], [1222, 720]], "#a8683f", 2.5, 2, 30) + `<path d="M776 990 V736 H1184" fill="none" stroke="#c9b48a" stroke-width="9"/>`;
  h += `<rect x="830" y="780" width="88" height="96" rx="4" fill="#9db8c2" stroke="#7a4e30" stroke-width="8"/><path d="M874 782 V874 M832 828 H916" stroke="#7a4e30" stroke-width="5"/><path d="M800 990 V925 H930 V990 M800 925 H930" fill="none" stroke="#7a4e30" stroke-width="9"/><path d="M846 925 q-10 -26 14 -28 q26 2 16 28Z" fill="#b8703c" stroke="${INK}" stroke-width="2"/>` + `<path d="M786 990 H1174 V976 H960 Z" fill="#b8452e" opacity=".55"/>`;
  h += `<g id="cal"><rect x="1000" y="770" width="140" height="128" fill="#fffaf0" stroke="${INK}" stroke-width="3"/><rect x="1000" y="770" width="140" height="32" fill="#b23a2a" stroke="${INK}" stroke-width="3"/><text x="1070" y="795" text-anchor="middle" font-family="Lilita" font-size="22" fill="#fffaf0">TURQUÍA</text><text x="1070" y="868" text-anchor="middle" font-family="Rye" font-size="50" fill="${INK}">1963</text></g>`;
  h += P([[770, 1000], [1196, 1000], [1196, 1154], [770, 1154]], "#a08a6a", 3, 2, 30) + `<rect x="784" y="1014" width="398" height="130" fill="#c4ae88"/><ellipse cx="1000" cy="1062" rx="190" ry="76" fill="url(#glow)"/><path d="M1000 1014 v18" stroke="${INK}" stroke-width="2"/><circle cx="1000" cy="1038" r="8" fill="#ffe08a" stroke="${INK}" stroke-width="1.5"/><path d="M784 1138 H1182 V1146 H784Z" fill="#7d6a4e"/>`;
  h += `<path d="M880 1138 V1098 H966 V1138" fill="none" stroke="#7a4e30" stroke-width="6"/><path d="M876 1098 H970" stroke="#7a4e30" stroke-width="7"/>` + anfora(905, 1095, 0.5, "#8aa0a0") + anfora(938, 1095, 0.42, "#c98a4a") + saco(1010, 1140, 0.7);
  // la otra pared, con su grieta y sus ojos
  h += `<g id="ojos"><path d="M770 1052 l10 -14 l8 12 l12 -4 l-3 16 l5 14 l-14 2 l-6 14 l-12 -10Z" fill="#241812" stroke="${INK}" stroke-width="2"/><circle cx="779" cy="1062" r="4.4" fill="#fff4bf"/><circle cx="790" cy="1062" r="4.4" fill="#fff4bf"/><circle cx="780.5" cy="1062" r="1.9" fill="#1f1622"/><circle cx="791.5" cy="1062" r="1.9" fill="#1f1622"/></g>`;
  // la pared: ladrillos que caen
  h += `<path id="hoyo" d="${rough([[1176, 1146], [1172, 1050], [1184, 1030], [1204, 1036], [1206, 1146]], true, 3, 14)}" fill="#6a4c34" stroke="${INK}" stroke-width="2" opacity="0"/>`;
  h += `<g id="pared">`; for (let f = 0; f < 8; f++) for (let c = 0; c < 2; c++) h += `<g class="cascote" data-i="${f * 2 + c}"><rect x="${1172 + c * 17 - (f % 2) * 3}" y="${1014 + f * 16.5}" width="17" height="16" rx="2" fill="${["#b8845a", "#a87448", "#c49468"][(f + c) % 3]}" stroke="${INK}" stroke-width="1.6"/></g>`; h += `</g>`;
  h += `<g id="polvo">${[[0, 0, 26], [26, -22, 20], [-24, -18, 22], [8, -46, 18], [-10, 20, 24], [30, 18, 20]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#efe0c0" opacity=".8"/>`).join("")}</g>`;
  h += titere(vecinoO("man"), 1110, 1140, 1, false, "man") + `<g id="mazo"><path d="M0 0 L0 -58" stroke="#7a4e30" stroke-width="6" stroke-linecap="round"/><rect x="-17" y="-74" width="34" height="20" rx="3" fill="#7d8084" stroke="${INK}" stroke-width="2"/></g>`;
  h += titere(vecinoO("man2"), 846, 1140, 1, true, "man2");
  // vecina de la otra casa
  h += `<g id="vecino">` + titere({ id: "vec", shirt: "#b8452e", pants: "#4a4a5a", skin: "#e6b58c", hat: PANUELO("#e8c14e"), stick: 0 }, 1735, 1140, 1.1, true) + `</g>`;
  // los invasores, arriba
  h += `<g id="sold">` + [0, 1, 2, 3].map((i) => `<g class="so">${`<path d="M${1262 + i * 72} 1000 L${1262 + i * 72} 850 l-7 -4 l7 -22 l7 22 l-7 4" fill="#9a9a96" stroke="${INK}" stroke-width="4"/>`}${titere({ id: "so" + i, shirt: "#6d3a30", pants: "#40382f", skin: "#c99870", hat: YELMO, stick: 0 }, 1238 + i * 72, 1000, 1.05, i === 1)}</g>`).join("") + `</g>`;
  // notas a mano
  h += `<g id="cree"><rect x="1215" y="1022" width="100" height="40" fill="#fbf7ee" stroke="${INK}" stroke-width="2" transform="rotate(-3 1265 1042)"/><text x="1265" y="1037" text-anchor="middle" font-family="Caveat" font-size="14" fill="${INK}">esperaba</text><text x="1265" y="1056" text-anchor="middle" font-family="Rye" font-size="17" fill="#8a5a32">TIERRA</text></g>`;
  h += `<g id="hay"><rect x="1212" y="1020" width="106" height="44" fill="#ffd23f" stroke="${INK}" stroke-width="2" transform="rotate(2 1265 1042)"/><text x="1265" y="1036" text-anchor="middle" font-family="Caveat" font-size="14" fill="${INK}">encontró</text><text x="1265" y="1057" text-anchor="middle" font-family="Rye" font-size="18" fill="#b23a2a">UN CUARTO</text></g>`;
  h += nota("c0", 600, 1350, 700, 1440, "establo", 44) + nota("c1", 1030, 1362, 1150, 1440, "cocina", 40) + nota("c2", 1080, 2020, 1010, 2100, "se cierra por dentro", 30) + nota("c3", 1240, 1205, 1318, 1152, "shhh...", 40) + nota("c4", 1225, 800, 1300, 855, "siglos antes", 40);
  return h;
}

// ================= 2. LOS MOMENTOS =================
const M = {};
function momentos() {
  M.ciudad = W("ciudad"); M.rompe = W("rompe"); M.cuarto = W("cuarto"); M.tunel = W("tunel"); M.abajo = W("abajo", 1); M.cocinas = W("cocinas");
  M.cerraban = W("cerraban"); M.adentro = W("adentro"); M.m85 = W("85"); M.cabian = W("cabian"); M.no = W("no"); M.seis = W("seiscientas"); M.debajo = W("debajo"); M.pared2 = W("pared", 2);
  M.notas = [[M.abajo + 0.5, S[4] - 0.4], [M.cocinas - 0.2, S[4] - 0.3], [M.cerraban + 0.35, S[5] - 0.5], [S[6] + 0.4, S[7] - 0.3], [S[6] + 0.1, S[7] - 0.3]];
}
// ================= 3. LAS PARADAS =================
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
const TODO = [1040, 2560, 2280];
const CAMS = [
  (t) => L3(L3([1119, 1056, 112], [1152, 1082, 250], eIO(pr(t, 0.2, 1.7))), TODO, eIO(pr(t, M.ciudad - 1.5, M.ciudad + 0.35))),
  (t) => L3([1000, 930, 760], [1130, 1085, 400], eIO(pr(t, M.rompe - 1.3, M.rompe - 0.1))),
  (t) => [1236, 1090, 330],
  (t) => L3([1345, 1255, 480], L3([800, 1475, 620], [1130, 1475, 620], eIO(pr(t, M.cocinas - 0.75, M.cocinas))), eIO(pr(t, M.abajo - 0.45, M.abajo + 0.35))),
  (t) => L3([1070, 2140, 600], [1215, 2115, 250], eIO(pr(t, M.adentro - 0.7, M.adentro + 0.1))),
  (t) => L3(L3([1200, 2500, 900], [1190, 4230, 900], eIO(pr(t, S[5] - 0.3, M.m85 + 0.5))), TODO, eIO(pr(t, M.cabian - 0.7, M.cabian + 0.7))),
  (t) => [1345, 1040, 480],
  (t) => L3(L3([1100, 1080, 700], [1080, 1500, 2500], eIO(pr(t, M.no - 0.1, M.seis))), [1718, 1088, 270], eIO(pr(t, M.debajo - 0.4, M.debajo + 0.7))),
  (t) => L3([850, 1080, 330], [822, 1072, 215], eIO(pr(t, M.pared2 - 0.5, M.pared2 + 0.4))),
];
//@@PINTAR
// ================= 4. LO QUE SE MUEVE =================
const tr = (el, x, y, r = 0, s = 1, sy) => el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s} ${sy ?? s})`);
const op = (el, v) => el.setAttribute("opacity", f1(cl(v) * 100) / 100);
let E = {};
function pintar(t) {
  const [cx, cy, vw] = camara(t), s = 1080 / vw; let ox = 0, oy = 0; const sk = pr(t, M.rompe, M.rompe + 0.5); if (sk > 0 && sk < 1) { ox = Math.sin(t * 95) * 9 * (1 - sk); oy = Math.cos(t * 81) * 7 * (1 - sk); }
  E.cam.setAttribute("transform", `translate(${f1(540 - cx * s + ox)} ${f1(960 - cy * s + oy)}) scale(${s.toFixed(4)})`);
  const enGancho = t < S[1] - 0.2, roto = !enGancho && t >= M.rompe;
  // el mazo golpea la pared: dos toques y el que la rompe
  const g1 = pr(t, M.rompe - 1.1, M.rompe - 0.7), g2 = pr(t, M.rompe - 0.4, M.rompe); const sw = enGancho ? 38 + Math.sin(t * 7) * 9 : t < M.rompe - 1.1 ? -20 + Math.sin(t * 3) * 6 : t < M.rompe - 0.55 ? -60 + 115 * Math.sin(g1 * Math.PI) : t < M.rompe ? -75 + 130 * g2 * g2 : lerp(55, 10, pr(t, M.rompe, M.rompe + 0.4));
  const enC = t > S[8] - 1.6; const asoma = eIO(pr(t, S[2] - 0.2, S[2] + 0.7)); const mx = 1110 + asoma * 38; op(E.man, enC || (t > M.abajo - 0.3 && t < S[7] + 0.1) ? 0 : 1); op(E.man2, enC ? 1 : 0);
  tr(E.man, mx, 1140 + Math.sin(t * 4) * 1, enGancho ? Math.sin(t * 5) * 3 : asoma * 5 + Math.sin(t * 3) * 1.5); op(E.mazo, enC ? 0 : 1 - pr(t, S[2] - 0.3, S[2])); tr(E.mazo, 1132, 1094, sw, 0.8);
  E.cas.forEach((c, i) => { const f = i >> 1, r = roto ? pr(t, M.rompe + (i % 3) * 0.04, M.rompe + 0.6 + (i % 5) * 0.06) : 0; c.setAttribute("transform", f < 1 ? "" : `translate(${f1(r * (14 + (i * 37) % 58) * (i % 3 ? 1 : -0.7))} ${f1(r * r * (7.4 - f) * 16)}) rotate(${f1(r * (i % 2 ? 80 : -60))} 1189 ${1022 + f * 16.5})`); op(c, f < 1 ? 1 : 1 - pr(t, S[2] + 0.2, S[2] + 0.7) * (enGancho ? 0 : 1)); });
  op(E.hoyo, roto ? 1 : 0); const pk = pr(t, M.rompe, M.rompe + 1.1); tr(E.polvo, 1190, 1110, pk * 30, Math.max(0.01, 0.5 + 1.5 * eOut(pk))); op(E.polvo, pk > 0 && pk < 1 ? 0.8 * (1 - pk) : 0);
  op(E.luz, enGancho ? 1 - pr(t, M.ciudad - 1, M.ciudad - 0.3) : 1 - pr(t, M.cuarto - 0.25, M.cuarto + 0.1));
  // las dos versiones: esperaba / encontró
  const a1 = eBack(pr(t, S[2] + 0.1, S[2] + 0.4)), gi1 = pr(t, M.cuarto - 0.2, M.cuarto + 0.1), sale = 1 - pr(t, S[3] - 0.3, S[3]);
  const carta = (el, k, v) => { el.setAttribute("transform", `translate(1318 1078) scale(${f1(Math.max(0.01, k) * 100) / 100} 1) scale(.9) translate(-1265 -1042)`); op(el, v); };
  carta(E.cree, a1 * (1 - pr(gi1, 0, 0.5)), t > S[2] + 0.1 && gi1 < 0.5 ? 1 : 0); carta(E.hay, pr(gi1, 0.5, 1), gi1 >= 0.5 ? sale : 0);
  // el túnel real
  op(E.clip, pr(t, S[3] - 0.6, S[3] - 0.25) * (1 - pr(t, M.cocinas - 0.8, M.cocinas - 0.4))); if (t > S[2] + 0.5 && t < S[4]) { const fr = CUADROS.tunel || []; const im = fr[Math.min(fr.length - 1, Math.max(0, Math.floor((t - S[3] + 0.75) * 30)))]; if (im && E.clipImg.getAttribute("href") !== im.src) E.clipImg.setAttribute("href", im.src); }
  tr(E.luces, 0, 0, 0, 1, 1 + 0.12 * Math.sin(t * 17)); tr(E.gris, Math.sin(t * 3) * 4, -((t * 18) % 16)); tr(E.cubo, 1586, 2700 + Math.sin(t * 0.7) * 900);
  // la piedra rueda y tapa la entrada
  const rk = eIO(pr(t, M.cerraban - 0.7, M.cerraban + 0.35)); tr(E.roca, lerp(1135, 1000, rk), 2140, -rk * 135);
  E.gente.forEach((g, i) => g.setAttribute("transform", `translate(0 ${f1(-Math.abs(Math.sin(t * 4 + i * 1.7)) * 5)})`));
  // los invasores pasan por arriba y abajo nadie respira
  const inv = t > S[6] - 1 && t < S[7] + 0.1; op(E.sold, inv ? 1 : 0); [...E.sold.children].forEach((g, i) => g.setAttribute("transform", `translate(${f1(-60 + (t - S[6]) * 30)} ${f1(-Math.abs(Math.sin(t * 7 + i)) * 6)})`));
  op($("esc"), inv || (enGancho && t > M.ciudad - 0.9) ? 1 : 0); [...$("esc").children].forEach((g, i) => g.setAttribute("transform", `translate(${f1(Math.sin(t * 22 + i) * 0.7)} 0)`));
  // la grieta con ojos
  op(E.ojos, enC ? pr(t, M.pared2 - 0.35, M.pared2 - 0.1) : 0); tr(E.man2, 846 + 16 * eOut(pr(t, M.pared2, M.pared2 + 0.3)), 1140, Math.sin(t * 8) * 3 * (1 - pr(t, M.pared2, M.pared2 + 0.2)));
  E.vecino.setAttribute("transform", `translate(0 ${f1(-Math.abs(Math.sin(t * 6)) * 5)})`);
  // el contador: metros y después entradas
  const met = t > M.abajo - 0.3 && t < M.cabian + 0.1, ent = t > M.no + 0.1 && t < M.debajo - 0.1; op(E.tag, met ? pr(t, M.abajo - 0.3, M.abajo) * (1 - pr(t, M.cabian - 0.2, M.cabian + 0.1)) : ent ? pr(t, M.no + 0.1, M.no + 0.35) * (1 - pr(t, M.debajo - 0.4, M.debajo - 0.1)) : 0);
  const maxY = t > M.m85 ? 85 : Math.min(85, Math.max(0, Math.round((cy + 40 - G0) / UM))); E.tagN.textContent = ent ? "+" + Math.round(600 * eOut(pr(t, M.no + 0.2, M.seis + 0.2))) : maxY + " m"; E.tagP.textContent = ent ? "entradas" : "bajo la casa";
  E.notas.forEach((c, i) => { const [a, b] = M.notas[i]; op(c, pr(t, a, a + 0.3) * (1 - pr(t, b - 0.25, b))); });
  subs(t);
}

