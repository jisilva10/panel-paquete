// ================= 1. EL MUNDO: el Pacífico entero en un corte. De izquierda a derecha: Japón · Galápagos · Guayaquil · Quito · Valparaíso; abajo, el mar y el cable =================
const MAR = 1000;
const bed = (x) => 1740 + 46 * Math.sin(x * 0.0031) + 26 * Math.sin(x * 0.0083 + 1);
// el cable: sube al malecón en x=1430 y al muelle de Valparaíso en x=3040
const cabY = (x) => (x < 1560 ? lerp(MAR - 190, bed(1560) - 8, eIO(pr(x, 1430, 1560))) : x > 2900 ? lerp(bed(2900) - 8, MAR - 90, eIO(pr(x, 2900, 3040))) : bed(x) - 8 - 10 * Math.sin(x * 0.02));
function nube(x, y, s) { const b = [[-60, 0, 38], [-20, -22, 46], [30, -14, 40], [66, 4, 30], [0, 6, 40]]; return `<g transform="translate(${x} ${y}) scale(${s})">` + b.map(([a, c, r]) => `<ellipse cx="${a + 4}" cy="${c + 10}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#cfd3c6"/>`).join("") + b.map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#f8f2e1"/>`).join("") + `</g>`; }
const rect = (x, y, w, h, f, sw = 1.6) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], f, sw, 1.4, 30);
const letrero = (x, y, w, txt, fs, col = INK) => `<g transform="translate(${x} ${y})"><rect x="-4" y="0" width="8" height="70" fill="#6a4a30" stroke="${INK}" stroke-width="1.2"/>` + P([[-w / 2, -fs * 0.9], [w / 2, -fs * 0.9], [w / 2, fs * 0.75], [-w / 2, fs * 0.75]], "#efe3c4", 1.8, 1.2, 24) + `<text x="0" y="${f1(fs * 0.3)}" text-anchor="middle" font-family="Rye" font-size="${fs}" fill="${col}">${txt}</text></g>`;
const pez = (x, y, s, c, f) => `<g transform="translate(${x} ${y}) scale(${f ? -s : s} ${s})"><path d="M-20 0 Q0 -14 22 0 Q0 14 -20 0Z M-18 0 L-32 -10 L-30 10Z" fill="${c}" stroke="${INK}" stroke-width="1.3"/><circle cx="12" cy="-3" r="2" fill="#1f1622"/></g>`;
const alga = (x, h) => `<path d="M${x} ${f1(bed(x) + 6)}q-14 ${-h / 4} 0 ${-h / 2}q14 ${-h / 4} 0 ${-h / 2}M${x + 14} ${f1(bed(x) + 6)}q10 ${-h / 5} 0 ${-h / 2.6}" fill="none" stroke="#5f7d5a" stroke-width="6" stroke-linecap="round"/>`;
// ropa y pelo (nada con fill="none" dentro de un títere)
const BARBA = `<path d="M-13 -90 Q-14 -105 0 -105 Q13 -105 13 -95 Q6 -101 -2 -97 Q-8 -95 -9 -88Z" fill="#a9a398"/><path d="M-12 -90 L-7 -90 Q-5 -82 1 -80 L2 -74 Q-2 -64 -9 -66 Q-20 -72 -14 -82Z" fill="#f1ece0"/><path d="M12 -80 Q17 -78 17 -71 Q13 -64 6 -68 Q3 -72 4 -76 Q9 -75 12 -80Z" fill="#f1ece0"/><path d="M1 -86 Q7 -89 14 -85 Q10 -83 7 -84 Q3 -83 1 -86Z" fill="#f1ece0"/>`;
const BANDA = `<path d="M-13 -66 L-8 -71 L14 -44 L12 -38Z" fill="#ffd23f"/><path d="M-14 -62 L-13 -66 L12 -38 L9 -38Z" fill="#2f5ea8"/><path d="M-15 -57 L-14 -62 L9 -38 L4 -38Z" fill="#c8372d"/>`;
const PELO = (c) => `<path d="M-13 -86 Q-16 -105 0 -105 Q15 -105 13 -94 Q4 -99 -4 -95 Q-8 -92 -9 -85Z" fill="${c}"/>`;
const BIGOTE = (c) => `<path d="M0 -85 Q7 -89 14 -85 Q8 -83 0 -85Z" fill="${c}"/>`;
const COPA = `<path d="M-17 -97 L17 -97 L17 -93 L-17 -93Z" fill="#2b2530"/><path d="M-11 -97 L-12 -121 L12 -121 L11 -97Z" fill="#2b2530"/><path d="M-11.5 -103 L11.5 -103 L11 -97 L-11 -97Z" fill="#8c3a2e"/>`;
const PAJA = `<path d="M-20 -95 Q0 -91 20 -95 L18 -98 L-18 -98Z" fill="#ead9a6"/><path d="M-11 -97 Q-11 -109 0 -109 Q11 -109 11 -97Z" fill="#ead9a6"/><path d="M-11 -100 L11 -100 L11 -96 L-11 -96Z" fill="#2b2530"/>`;
const GORRO = `<path d="M-13 -94 Q-13 -106 2 -106 Q14 -105 14 -95Z" fill="#5a4a3a"/><path d="M10 -96 L23 -93 L12 -91Z" fill="#4a3b2e"/>`;
const MARINO = (c) => `<path d="M-14 -96 L15 -96 L17 -105 Q0 -110 -16 -105Z" fill="${c}"/><path d="M-13 -97 L15 -97 L22 -92 L8 -93 L-13 -93Z" fill="#1f1a22"/>`;
const PUNO = (s, c) => `<path d="M-10 -66 L-22 -96 L-16 -99 L-4 -68Z" fill="${c}"/><circle cx="-19" cy="-101" r="5" fill="${s}"/>`;
const FALDA = (c) => `<path d="M-13 -42 L13 -42 L19 -3 L-19 -3Z" fill="${c}"/>`;
const PANO = (c) => `<path d="M-14 -72 Q0 -78 14 -72 L17 -54 Q0 -48 -17 -54Z" fill="${c}"/>`;

// ---- banderas que ondean: franjas [desde, hasta, color]
const BAND = { ec: [[0, 0.5, "#ffd23f"], [0.5, 0.75, "#2f5ea8"], [0.75, 1, "#c8372d"]], cl: [[0, 0.5, "#faf6ea"], [0.5, 1, "#c8372d"]], jp: [[0, 1, "#faf6ea"]] };
const bandera = (id) => `<g id="${id}"><path id="${id}-0"/><path id="${id}-1"/><path id="${id}-2"/><path id="${id}-c"/><path id="${id}-o" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></g>`;
const BE = {};
function ondea(id, tipo, t, w, h, amp = 0.09) {
  const e = (BE[id] ||= [0, 1, 2, "c", "o"].map((k) => $(id + "-" + k)));
  const y = (u, v) => v * h + amp * h * (0.25 + u) * Math.sin(u * 5.2 - t * 5) + u * h * 0.05, x = (u) => u * w * (0.985 + 0.015 * Math.sin(t * 5));
  const tira = (u0, u1, v0, v1) => { let d = ""; for (let i = 0; i <= 12; i++) { const u = lerp(u0, u1, i / 12); d += `${i ? "L" : "M"}${f1(x(u))} ${f1(y(u, v0))}`; } for (let i = 12; i >= 0; i--) { const u = lerp(u0, u1, i / 12); d += `L${f1(x(u))} ${f1(y(u, v1))}`; } return d + "Z"; };
  const b = BAND[tipo]; for (let i = 0; i < 3; i++) { e[i].setAttribute("d", b[i] ? tira(0, 1, b[i][0], b[i][1]) : ""); if (b[i]) e[i].setAttribute("fill", b[i][2]); }
  let c = "", col = "#2f5ea8";
  if (tipo === "cl") { c = tira(0, 0.34, 0, 0.5); const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.07 : 0.17, a = -Math.PI / 2 + i * Math.PI / 5; p.push([x(0.17) + Math.cos(a) * r * h, y(0.17, 0.25) + Math.sin(a) * r * h]); } c += "M" + p.reverse().map((q) => `${f1(q[0])} ${f1(q[1])}`).join("L") + "Z"; }
  if (tipo === "jp") { col = "#c8372d"; for (let i = 0; i <= 24; i++) { const a = i * Math.PI / 12, u = 0.5 + Math.cos(a) * 0.3 * h / w; c += `${i ? "L" : "M"}${f1(x(u))} ${f1(y(u, 0.5 + Math.sin(a) * 0.3))}`; } c += "Z"; }
  e[3].setAttribute("d", c); e[3].setAttribute("fill", col); e[3].setAttribute("fill-rule", "evenodd"); e[4].setAttribute("d", tira(0, 1, 0, 1));
}

// ---- el Esmeralda: dos chimeneas, dos mástiles con cofa, cañones en las puntas; el casco abierto deja ver calderas y carbón. Proa a la izquierda.
function barco() {
  let h = "";
  const mast = (x) => `<path d="M${x} -40 L${x + 3} -190" stroke="${INK}" stroke-width="6"/><path d="M${x - 14} -128 h34 l-5 12 h-24Z" fill="#8d8a7c" stroke="${INK}" stroke-width="1.6"/><path d="M${x + 2} -185 L${x - 88} -42 M${x + 2} -185 L${x + 88} -42 M${x - 30} -152 L${x + 36} -160" stroke="${INK}" stroke-width="1.2" fill="none"/>`;
  h += mast(-150) + mast(120);
  h += [-85, 25].map((x) => rect(x, -118, 38, 66, "#d8c08a", 2) + `<rect x="${x + 24}" y="-116" width="12" height="62" fill="#a88a55" opacity=".6"/><rect x="${x - 3}" y="-122" width="44" height="10" fill="#2f2a2c"/>`).join("");
  h += rect(-190, -62, 350, 26, "#e9e0c8", 1.8) + [-170, -140, -110, -80, -50, -20, 10, 40, 70, 100, 130].map((x) => `<circle cx="${x}" cy="-49" r="5" fill="#5b7480" stroke="${INK}" stroke-width="1.2"/>`).join("") + rect(-140, -86, 46, 26, "#efe6d2", 1.6);
  h += `<path d="M-215 -58 h-78 v9 h78Z M185 -58 h78 v9 h-78Z" fill="#5a5650" stroke="${INK}" stroke-width="1.6"/><path d="M-232 -38 q0 -30 24 -30 q24 0 24 30Z M160 -38 q0 -30 24 -30 q24 0 24 30Z" fill="#8d8a7c" stroke="${INK}" stroke-width="1.8"/>`;
  h += P([[-318, -40], [300, -40], [304, 6], [282, 62], [-262, 62], [-300, 10]], "#3a3f48", 2.4, 1.4, 40) + `<path d="M-306 0 L303 0 L282 62 L-262 62Z" fill="#8c3a2e"/><path d="M-316 -36 H300" stroke="#efe6d2" stroke-width="3"/>`;
  // corte del casco
  h += rect(-140, -28, 260, 78, "#4a3a30", 2) + `<rect x="-136" y="-24" width="252" height="40" fill="#5f4a3b"/>`;
  h += [-105, -35].map((x) => `<circle cx="${x}" cy="16" r="26" fill="#a8623a" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="18" r="13" fill="#ffb43a"/><circle cx="${x}" cy="20" r="7" fill="#fff0a8"/>`).join("");
  h += `<path d="M58 48 Q70 14 88 20 Q108 12 116 48Z" fill="#221c1e" stroke="${INK}" stroke-width="1.4"/>` + titere({ id: "fg", shirt: "#c9b28a", pants: "#4b5058", hair: PELO("#2b2222"), stick: 0 }, 22, 48, 0.62, true);
  h += titere({ id: "mr1", shirt: "#f1ece0", pants: "#33415c", hat: MARINO("#f1ece0"), stick: 0 }, 222, -40, 0.62, true) + titere({ id: "mr2", shirt: "#33415c", pants: "#f1ece0", hat: MARINO("#f1ece0"), stick: 0 }, -255, -40, 0.55, true);
  h += `<path d="M292 -38 L300 -190" stroke="${INK}" stroke-width="5"/><circle cx="300" cy="-193" r="5" fill="#ffd23f" stroke="${INK}" stroke-width="1.4"/><g id="fbCL">${bandera("bCL")}</g><g id="fbEC">${bandera("bEC")}</g><g id="fbJP">${bandera("bJP")}</g>`;
  return h;
}
const tortuga = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 l-6 10 h12Z M18 0 l0 10 h12Z" fill="#8a7a55" stroke="${INK}" stroke-width="1.4"/><path d="M34 -6 Q50 -34 60 -28 Q68 -20 54 -16 Q48 -4 36 0Z" fill="#a39468" stroke="${INK}" stroke-width="1.6"/><circle cx="58" cy="-24" r="2" fill="#1f1622"/><path d="M-42 0 Q-34 -44 0 -44 Q36 -42 40 0Z" fill="#6f6a48" stroke="${INK}" stroke-width="2"/><path d="M-20 -38 L-14 -2 M2 -44 L4 -2 M22 -36 L24 -2 M-36 -18 H36" stroke="${INK}" stroke-width="1.3" opacity=".6"/></g>`;
const cactus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + P([[-9, 0], [-9, -120], [9, -120], [9, 0]], "#9a7a4c", 1.6, 1.4, 20) + [[-2, -135, 26, 18], [-30, -150, 22, 16], [28, -152, 22, 16], [0, -168, 22, 16], [-20, -178, 16, 12], [24, -180, 16, 12]].map(([a, b, c, d]) => `<ellipse cx="${a}" cy="${b}" rx="${c}" ry="${d}" fill="#7f9057" stroke="${INK}" stroke-width="1.6"/>`).join("") + `</g>`;
const palmera = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 Q-2 -80 8 -150 L16 -150 Q10 -80 8 0Z" fill="#8a6a44" stroke="${INK}" stroke-width="1.6"/>` + [[-70, -150], [-50, -190], [12, -205], [70, -188], [92, -148]].map(([a, b]) => `<path d="M12 -150 Q${(12 + a) / 2} ${b - 22} ${a} ${b + 26} Q${(12 + a) / 2 + 6} ${b + 14} 12 -150Z" fill="#7f9057" stroke="${INK}" stroke-width="1.5"/>`).join("") + `</g>`;
const casa = (x, y, w, h, c, t) => rect(x, y - h, w, h, c, 1.8) + P([[x - 10, y - h], [x + w / 2, y - h - 42], [x + w + 10, y - h]], t, 1.8, 1.2, 26) + [0.22, 0.62].map((k) => `<rect x="${f1(x + w * k)}" y="${f1(y - h * 0.8)}" width="${f1(w * 0.18)}" height="${f1(h * 0.3)}" fill="#5b6e74" stroke="${INK}" stroke-width="1.2"/>`).join("");

const GENTE = [[1000, 0.95, 0, "#b8452e", "#e0ad7e"], [1052, 0.88, 1, "#4f6b3a", "#c98f62"], [1106, 0.98, 2, "#33415c", "#d9a273"], [1160, 0.9, 1, "#8c3a5e", "#e6b58c"], [1214, 0.97, 0, "#c98a2a", "#c98f62"], [1268, 0.9, 2, "#5d7a8c", "#e0ad7e"], [1322, 0.96, 0, "#6d4a7a", "#d9a273"], [1372, 0.88, 1, "#3f6b62", "#e6b58c"]];

function build() {
  let h = `<rect x="-6000" y="-4000" width="13000" height="5200" fill="url(#sky)"/>`;
  h += `<circle cx="820" cy="150" r="80" fill="#f7ecc6" opacity=".9"/>`;
  h += [[-1900, 330, 1.2], [-1200, 480, 0.9], [-700, 300, 1.3], [-150, 520, 1], [-560, 640, 0.6], [-330, 690, 0.45], [330, 260, 1.1], [1060, 360, 0.9], [2200, 420, 1.2], [2600, 250, 1], [3250, 380, 1.1], [3700, 240, 1.2], [1750, 60, 1.2], [-1500, 100, 1.4], [2350, -60, 1.3]].map((n) => nube(...n)).join("");
  // lo lejano: el Fuji, la cordillera
  h += `<g transform="translate(420 0)">` + P([[-2350, 1000], [-1980, 640], [-1920, 600], [-1840, 610], [-1780, 650], [-1380, 1000]], "#aebcb4", 1.4, 3, 60) + P([[-2010, 668], [-1980, 640], [-1920, 600], [-1840, 610], [-1780, 650], [-1750, 676], [-1800, 660], [-1840, 690], [-1890, 662], [-1940, 694]], "#f6f1e4", 1.2, 2, 40) + `</g>`;
  { const p = [[60, 1000]]; for (let x = 60; x <= 4600; x += 90) p.push([x, 560 - Math.abs(Math.sin(x * 0.0042)) * 190 - Math.abs(Math.sin(x * 0.011)) * 60]); p.push([4600, 1000]); h += `<path d="${rough(p, true, 4, 60)}" fill="#b9c0a8"/>`; const q = [[60, 1000]]; for (let x = 60; x <= 4600; x += 70) q.push([x, 720 - Math.abs(Math.sin(x * 0.0061 + 1)) * 110]); q.push([4600, 1000]); h += `<path d="${rough(q, true, 4, 60)}" fill="#a9b18f"/>`; }

  // ---- QUITO: el cerro y el palacio en corte
  h += P([[1400, 1000], [1440, 800], [1500, 660], [1560, 545], [1600, 520], [1960, 520], [2010, 560], [2080, 700], [2170, 860], [2230, 1000]], "#b99558", 2.4, 4, 50);
  h += `<path d="${rough([[1470, 720], [1700, 690], [1900, 710], [2085, 700]], false, 5, 50)}" fill="none" stroke="#8f7345" stroke-width="6"/><path d="${rough([[1430, 850], [1700, 820], [2160, 850]], false, 5, 50)}" fill="none" stroke="#8f7345" stroke-width="6"/><path d="M1400 1000 L1440 800 L1500 660 L1560 545 L1600 520 L1960 520 L2010 560 L2080 700 L2170 860 L2230 1000Z" fill="url(#dots)"/><path d="M1558 545 L1600 519 H1960 L2012 561" fill="none" stroke="#7f8a55" stroke-width="9"/>`;
  h += [[1640, 770], [1880, 800], [1760, 910]].map(([x, y]) => `<path d="M${x - 14} ${y - 20} q-14 34 14 36 q28 -2 14 -36Z M${x - 16} ${y - 20} h32" fill="#a0603c" stroke="${INK}" stroke-width="1.5"/>`).join("");
  h += rect(1622, 296, 316, 224, "#efe6d2", 2.4) + `<rect x="1614" y="282" width="332" height="18" fill="#d8c9a4" stroke="${INK}" stroke-width="1.8"/>` + P([[1690, 282], [1780, 232], [1870, 282]], "#d8c9a4", 2, 1.2, 26) + `<text x="1780" y="274" text-anchor="middle" font-family="Rye" font-size="26" fill="${INK}">QUITO</text>`;
  h += rect(1650, 322, 262, 190, "#b5654a", 2) + `<rect x="1652" y="440" width="258" height="70" fill="#8c4a38"/><path d="M1652 440 H1910" stroke="#e8d9b0" stroke-width="3"/>` + [1624, 1916].map((x) => rect(x, 316, 20, 200, "#fbf6ea", 1.5)).join("");
  h += rect(1662, 336, 44, 70, "#cfe0e2", 1.8) + `<path d="M1684 336 V406 M1662 370 H1706" stroke="${INK}" stroke-width="1.4"/><path d="M1656 330 Q1664 372 1658 412 L1668 412 Q1676 372 1668 330Z M1712 330 Q1704 372 1710 412 L1700 412 Q1694 372 1700 330Z" fill="#33415c"/>`;
  // el calendario que corre
  h += `<g transform="translate(1866 376)">` + P([[-34, -38], [34, -38], [34, 34], [-34, 34]], "#fbf7ee", 1.6, 1, 20) + `<rect x="-34" y="-38" width="68" height="20" fill="#b23a2a" stroke="${INK}" stroke-width="1.2"/><text id="calM" x="0" y="8" text-anchor="middle" font-family="Lilita" font-size="25" fill="${INK}"></text><text id="calA" x="0" y="28" text-anchor="middle" font-family="Lilita" font-size="19" fill="#b23a2a"></text></g>`;
  // cable en postes, del malecón al palacio
  h += [[1436, 800], [1512, 640], [1580, 530]].map(([x, y]) => `<path d="M${x} ${y} V${y - 92} M${x - 16} ${y - 84} H${x + 16}" stroke="#6a4a30" stroke-width="6"/>`).join("") + `<path id="alambre" d="M1430 716 Q1476 660 1512 556 Q1548 500 1580 446 Q1600 430 1652 432" fill="none" stroke="#2b1d14" stroke-width="2.4"/>`;
  h += titere({ id: "cor", shirt: "#33343f", pants: "#e9e2d0", skin: "#e3b692", hair: BARBA, hat: BANDA, stick: 0 }, 1752, 510, 1.3, false, "cordero");
  h += `<g id="escrit">` + rect(1790, 452, 112, 12, "#7a5236", 1.8) + `<path d="M1800 464 V510 M1892 464 V510" stroke="#5a3a24" stroke-width="9"/>` + rect(1846, 432, 40, 20, "#a98a4a", 1.6) + `<circle cx="1866" cy="424" r="13" fill="#d8b25a" stroke="${INK}" stroke-width="2"/><circle cx="1866" cy="424" r="4" fill="${INK}"/><path id="palanca" d="M1848 430 L1828 422" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
  h += `<g id="cinta" opacity="0">` + P([[1640, 316], [1824, 316], [1824, 354], [1640, 354]], "#fbf7ee", 1.8, 1, 24) + `<text x="1732" y="344" text-anchor="middle" font-family="Caveat" font-size="25" fill="${INK}">«embrollo odioso»</text></g>`;
  h += `<g id="absuelto" opacity="0">` + P([[-68, -32], [68, -32], [68, 30], [-68, 30]], "#fbf7ee", 1.8, 1, 24) + `<text x="0" y="-8" text-anchor="middle" font-family="Rye" font-size="14" fill="${INK}">TRIBUNAL 1898</text><text x="0" y="19" text-anchor="middle" font-family="Lilita" font-size="27" fill="#3f6b3a">ABSUELTO</text></g>`;

  // ---- GUAYAQUIL: el malecón en corte
  h += P([[120, 1010], [120, 800], [1440, 800], [1440, 1010]], "#c9a66b", 2.4, 3, 50) + `<path d="M120 800 H1440 V826 H120Z" fill="#d9cdb0" stroke="${INK}" stroke-width="2"/>`;
  { let k = 0; for (let y = 832; y < 1000; y += 42) for (let x = 126 + (k++ % 2) * 40; x < 1400; x += 84) h += `<rect x="${x + f1(rn() * 4)}" y="${y}" width="${74 + f1(rn() * 6)}" height="36" rx="8" fill="${["#b99b72", "#c4a87f", "#ad9068"][Math.floor(rn() * 3)]}" stroke="#7b6142" stroke-width="1.3"/>`; }
  // la casa del garante (sala en corte)
  h += rect(170, 610, 300, 190, "#7a5a44", 2.4) + rect(182, 624, 276, 176, "#e3cf9f", 1.8) + P([[150, 612], [320, 520], [490, 612]], "#a0503a", 2.2, 1.6, 30) + `<rect x="183" y="738" width="274" height="62" fill="#b98a5a"/><path d="M183 738 H457" stroke="${INK}" stroke-width="1.6"/>`;
  h += rect(402, 648, 46, 66, "#cfe0e2", 2) + `<path d="M402 690 q12 -10 23 0 t23 0 V714 H402Z" fill="#86a9ae"/><path d="M425 648 V714 M402 680 H448" stroke="${INK}" stroke-width="1.5"/>`;
  h += rect(196, 640, 44, 34, "#f3ead6", 1.4) + `<path d="M202 668 l12 -14 l9 9 l6 -6 l8 11Z" fill="#7f9057"/>`;
  h += titere({ id: "gar", shirt: "#5d86b8", pants: "#4a4238", skin: "#d9a273", hair: PELO("#3a2a22") + BIGOTE("#3a2a22"), stick: 0 }, 268, 796, 1.15, false, "garante");
  h += titere({ id: "ami", shirt: "#c98a2a", pants: "#3d4a5c", skin: "#e6b58c", hat: PAJA, stick: 0 }, 392, 796, 1.12, true, "amigo");
  h += rect(286, 744, 84, 9, "#7a5236", 1.6) + `<path d="M294 753 V797 M362 753 V797" stroke="#5a3a24" stroke-width="7"/>`;
  h += `<g id="pagare">` + P([[300, 712], [350, 708], [354, 742], [304, 745]], "#fbf7ee", 1.4, 0.8, 16) + `<text x="327" y="721" text-anchor="middle" font-family="Rye" font-size="7.5" fill="${INK}" transform="rotate(-4 327 721)">GARANTE</text><path id="firma" d="M309 737 q5 -12 8 -2 q4 8 7 -4 q3 -8 6 2 q4 8 8 -3 l9 1" fill="none" stroke="#2f5ea8" stroke-width="2" stroke-linecap="round" stroke-dasharray="70"/></g><g id="pluma"><path d="M0 0 L16 -34 Q24 -44 26 -34 Q24 -22 5 -2Z" fill="#fbf7ee" stroke="${INK}" stroke-width="1.4"/></g>`;
  h += `<g id="cuenta" opacity="0">` + P([[-24, -34], [24, -34], [24, 34], [-24, 34]], "#fbf7ee", 1.5, 0.8, 16) + `<text x="0" y="-16" text-anchor="middle" font-family="Rye" font-size="11" fill="${INK}">CUENTA</text><path d="M-16 -6 H16 M-16 3 H16 M-16 12 H8" stroke="${INK}" stroke-width="1.6"/><text x="0" y="29" text-anchor="middle" font-family="Lilita" font-size="14" fill="#b23a2a">TÚ</text></g>`;
  // el asta con la bandera
  h += palmera(905, 802, 0.95) + `<path d="M560 802 V330" stroke="#8a6a44" stroke-width="10"/><circle cx="560" cy="326" r="9" fill="#ffd23f" stroke="${INK}" stroke-width="1.8"/>` + rect(536, 782, 48, 20, "#d9cdb0", 1.8) + `<g transform="translate(565 340)">${bandera("bG")}</g>`;
  h += `<g transform="translate(650 640)">` + P([[-58, -36], [58, -36], [58, 36], [-58, 36]], "#fbf7ee", 1.8, 1, 24) + `<rect x="-58" y="-36" width="116" height="16" fill="#b23a2a" stroke="${INK}" stroke-width="1.2"/><text id="anio" x="0" y="26" text-anchor="middle" font-family="Lilita" font-size="46" fill="${INK}">1894</text><rect x="-4" y="36" width="8" height="126" fill="#6a4a30" stroke="${INK}" stroke-width="1.2"/></g>`;
  h += titere({ id: "vig", shirt: "#33415c", pants: "#e9e2d0", hat: MARINO("#33415c"), stick: 0 }, 606, 800, 0.95, true);
  // el diario y la cinta de las libras
  h += titere({ id: "can", shirt: "#e9e0c8", pants: "#5a4a3a", skin: "#c98f62", hat: GORRO, stick: 0 }, 726, 800, 0.95, false, "canillita");
  h += `<g id="diario" opacity="0">` + P([[-62, -92], [62, -92], [62, 78], [-62, 78]], "#f6f0de", 2, 1.2, 26) + `<text x="0" y="-70" text-anchor="middle" font-family="Rye" font-size="14" fill="${INK}">EL IMPARCIAL</text><path d="M-54 -62 H54" stroke="${INK}" stroke-width="2"/><g transform="translate(-6 -8) scale(.15)"><path d="M-318 -40 L300 -40 L282 62 L-262 62Z" fill="#3a3f48"/><path d="M-150 -40 V-190 M120 -40 V-190 M296 -40 V-230" stroke="${INK}" stroke-width="12"/><path d="M-85 -118 h38 v80 h-38Z M25 -118 h38 v80 h-38Z" fill="#8d8a7c"/><path d="M296 -230 h190 v60 h-190Z" fill="#ffd23f"/><path d="M296 -170 h190 v30 h-190Z" fill="#2f5ea8"/><path d="M296 -140 h190 v30 h-190Z" fill="#c8372d"/></g><path d="M-54 14 H54 M-54 25 H-4 M4 25 H54 M-54 35 H-4 M4 35 H54 M-54 45 H-4 M4 45 H54 M-54 55 H-4 M4 55 H54 M-54 65 H-4 M4 65 H40" stroke="#6b5f50" stroke-width="2.6"/></g>`;
  h += `<g id="libras" opacity="0">` + P([[-105, -38], [105, -38], [105, 38], [-105, 38]], "#ffe9a8", 2, 1.2, 26) + `<text x="0" y="-14" text-anchor="middle" font-family="Caveat" font-size="24" fill="${INK}">gratificación</text><text id="lib" x="0" y="26" text-anchor="middle" font-family="Lilita" font-size="42" fill="#b23a2a"></text></g>`;
  // la gente y su manta
  h += casa(960, 800, 0, 0, "#0000", "#0000").slice(0, 0);
  h += `<path d="M1006 800 V560 M1366 800 V560" stroke="#6a4a30" stroke-width="8"/><g id="manta">` + P([[1000, 552], [1372, 552], [1372, 662], [1000, 662]], "#faf6ea", 2.2, 3, 40) + `<text id="m1" x="1186" y="594" text-anchor="middle" font-family="Lilita" font-size="38" fill="${INK}">LA VENTA DE</text><text id="m2" x="1186" y="646" text-anchor="middle" font-family="Lilita" font-size="54" fill="#b23a2a">LA BANDERA</text></g>`;
  h += GENTE.map(([x, s, k, c, sk], i) => titere({ id: "g" + i, shirt: c, skin: sk, pants: k === 1 ? "#5a4a3a" : "#3d4a5c", hair: k === 1 ? PELO("#2b2222") + `<path d="M-12 -92 Q-22 -80 -17 -62 L-11 -64 Q-14 -78 -9 -86Z" fill="#2b2222"/>` : PELO("#3a2a22") + (i % 2 ? "" : BIGOTE("#3a2a22")), hat: (k === 0 ? PAJA : k === 1 ? FALDA(["#8c3a5e", "#33415c", "#7a5236"][i % 3]) + PANO(["#e9b949", "#c8372d", "#efe6d2"][i % 3]) : "") + PUNO(sk, c), stick: 0 }, x, 800, s, i % 3 === 1, "ge" + i)).join("");
  h += letrero(845, 742, 0, "", 1).slice(0, 0) + `<g transform="translate(694 906)">` + P([[-108, -26], [108, -26], [108, 24], [-108, 24]], "#efe3c4", 1.8, 1.2, 26) + `<text x="0" y="13" text-anchor="middle" font-family="Rye" font-size="31" fill="${INK}">GUAYAQUIL</text></g>`;

  // ---- GALÁPAGOS
  h += P([[-960, 1010], [-900, 965], [-800, 930], [-740, 830], [-690, 770], [-630, 780], [-580, 850], [-500, 925], [-330, 935], [-250, 965], [-210, 1010]], "#6f6256", 2.4, 4, 40) + `<path d="M-700 775 Q-660 800 -622 783 L-634 779 L-690 770Z" fill="#c8573a" stroke="${INK}" stroke-width="1.5"/><path d="M-730 860 L-770 930 M-640 830 L-650 920 M-600 860 L-570 930" stroke="#4e443b" stroke-width="5"/><path d="M-800 932 L-740 926 L-500 925 L-330 936" fill="none" stroke="#7f8a55" stroke-width="8"/>`;
  h += cactus(-560, 930, 1) + cactus(-830, 942, 0.8) + tortuga(-368, 932, 0.95) + `<g transform="translate(-290 942)"><ellipse cx="0" cy="-22" rx="13" ry="18" fill="#8a6f55" stroke="${INK}" stroke-width="1.5"/><circle cx="4" cy="-44" r="9" fill="#efe6d2" stroke="${INK}" stroke-width="1.4"/><path d="M12 -45 l16 3 l-16 3Z" fill="#7fa3ab" stroke="${INK}" stroke-width="1"/><circle cx="7" cy="-46" r="1.8" fill="#1f1622"/><path d="M-5 -5 v6 h8 M5 -5 v6 h8" stroke="#3f8fb8" stroke-width="5" fill="none"/></g>`;
  h += titere({ id: "ofi", shirt: "#33415c", pants: "#e9e2d0", skin: "#d9a273", hair: BIGOTE("#2b2222"), hat: MARINO("#33415c"), stick: 0 }, -494, 930, 1.05, false, "oficial") + cactus(-520, 936, 0.72);
  h += `<g id="doblada"><path d="M-22 -9 h44 v9 h-44Z" fill="#ffd23f" stroke="${INK}" stroke-width="1.4"/><path d="M-22 0 h44 v5 h-44Z" fill="#2f5ea8"/><path d="M-22 5 h44 v5 h-44Z" fill="#c8372d" stroke="${INK}" stroke-width="1"/></g>` + `<path d="M-384 930 V800" stroke="#6a4a30" stroke-width="8"/><g transform="translate(-384 800)">` + P([[-92, -24], [92, -24], [92, 22], [-92, 22]], "#efe3c4", 1.8, 1.2, 26) + `<text x="0" y="11" text-anchor="middle" font-family="Rye" font-size="28" fill="${INK}">GALÁPAGOS</text></g>`;

  // ---- VALPARAÍSO
  h += [[3380, 640, 90, 70, "#d98f6a"], [3500, 600, 100, 80, "#e3cf9f"], [3270, 700, 90, 74, "#8fb0b0"], [3620, 660, 110, 84, "#c9b28a"], [3440, 740, 100, 76, "#efe6d2"], [3580, 770, 96, 70, "#b8452e"]].map(([x, y, w, hh, c]) => casa(x, y + 60, w, hh, c, "#7b5a44")).join("");
  h += P([[3000, 1010], [3000, 900], [4400, 900], [4400, 1010]], "#b99b72", 2.4, 3, 50) + `<path d="M3000 900 H4400 V920 H3000Z" fill="#d9cdb0" stroke="${INK}" stroke-width="2"/>` + [3030, 3120, 3210, 3300, 3390, 3480, 3570].map((x) => `<rect x="${x}" y="924" width="16" height="84" fill="#6a4a30" stroke="${INK}" stroke-width="1.4"/>`).join("");
  // la aduana: por su ventana se ve el barco de verdad
  h += rect(3280, 650, 330, 250, "#efe0c0", 2.4) + `<rect x="3264" y="632" width="362" height="22" fill="#a0503a" stroke="${INK}" stroke-width="2"/><text x="3445" y="685" text-anchor="middle" font-family="Rye" font-size="30" fill="${INK}">VALPARAÍSO</text>`;
  h += `<rect x="3316" y="698" width="258" height="168" fill="#7a5236" stroke="${INK}" stroke-width="2.4"/><rect x="3326" y="708" width="238" height="148" fill="url(#sep)"/><image id="real-img" x="3326" y="708" width="238" height="148" preserveAspectRatio="xMidYMid slice"/><path d="M3308 866 H3582 V878 H3308Z" fill="#8a5a38" stroke="${INK}" stroke-width="1.8"/><text x="3445" y="894" text-anchor="middle" font-family="Lilita" font-size="11.5" fill="${INK}">Foto: el barco en 1905 · Wikimedia, dominio público</text>`;
  h += titere({ id: "jap", shirt: "#2f2b38", pants: "#4a4a55", skin: "#e8c39a", hair: PELO("#1f1a1c") + BIGOTE("#1f1a1c"), hat: COPA, stick: 0 }, 3062, 900, 1.05, true, "japones") + `<g transform="translate(3034 872)"><path d="M-17 26 Q-24 -4 0 -6 Q24 -4 17 26Z" fill="#c9a24f" stroke="${INK}" stroke-width="1.7"/><path d="M-8 -6 h16 l-4 -8 h-8Z" fill="#a8823a" stroke="${INK}" stroke-width="1.3"/><text x="0" y="19" text-anchor="middle" font-family="Lilita" font-size="19" fill="${INK}">£</text></g>`;
  h += titere({ id: "chi", shirt: "#8c3a2e", pants: "#33343f", skin: "#e6b58c", hair: PELO("#5a4030") + BIGOTE("#5a4030"), stick: 0 }, 3190, 900, 1.15, true, "chileno");
  h += `<g id="neutral" opacity="0">` + P([[-94, -25], [94, -25], [94, 25], [-94, 25]], "#fbf7ee", 2, 1, 24) + `<text x="0" y="12" text-anchor="middle" font-family="Rye" font-size="32" fill="#b23a2a">NEUTRAL</text></g>`;
  // el papel de la venta (en el tablero del muelle)
  h += `<g transform="translate(3760 700)">` + rect(-150, -190, 300, 390, "#8a5a38", 2.6) + P([[-128, -170], [128, -174], [130, 172], [-126, 176]], "#fbf7ee", 1.8, 1.4, 30) + `<text x="0" y="-126" text-anchor="middle" font-family="Rye" font-size="34" fill="${INK}">VENTA</text><path d="M-100 -110 H100" stroke="${INK}" stroke-width="2"/><text x="-104" y="-78" font-family="Caveat" font-size="27" fill="#6b5f50">Vende:</text><text x="0" y="-48" text-anchor="middle" font-family="Lilita" font-size="38" fill="${INK}">CHILE</text><text x="-104" y="-8" font-family="Caveat" font-size="27" fill="#6b5f50">Compra:</text><text x="0" y="28" text-anchor="middle" font-family="Lilita" font-size="38" fill="${INK}" id="pJ">JAPÓN</text><path id="tacha" d="M-70 18 Q-10 6 72 14" fill="none" stroke="#b23a2a" stroke-width="8" stroke-linecap="round" stroke-dasharray="150"/><g id="pE"><text x="0" y="80" text-anchor="middle" font-family="Lilita" font-size="50" fill="#2f5ea8">ECUADOR</text></g><path d="M-100 118 H-10 M30 118 H100" stroke="${INK}" stroke-width="1.6"/><path d="M-92 112 q10 -22 16 -4 q8 12 14 -8 q8 -10 12 6 l24 -2" fill="none" stroke="#2f5ea8" stroke-width="3"/></g>` + `<path d="M3640 900 V890 M3880 900 V890" stroke="#6a4a30" stroke-width="12"/>`;

  // ---- JAPÓN
  h += P([[-2500, 1010], [-2500, 900], [-1530, 900], [-1530, 1010]], "#b99b72", 2.4, 3, 50) + `<path d="M-2500 900 H-1530 V920 H-2500Z" fill="#d9cdb0" stroke="${INK}" stroke-width="2"/>` + [-1560, -1640, -1720, -1800, -1880, -1960, -2040].map((x) => `<rect x="${x}" y="924" width="16" height="84" fill="#6a4a30" stroke="${INK}" stroke-width="1.4"/>`).join("");
  h += [0, 1, 2].map((i) => { const y = 900 - i * 84, w = 150 - i * 26; return rect(-1860 - w / 2, y - 60, w, 60, "#f1ece0", 1.8) + `<path d="M${-1860 - w / 2 - 34} ${y - 56} Q${-1860 - w / 2} ${y - 70} ${-1860 - w / 2 + 14} ${y - 88} H${-1860 + w / 2 - 14} Q${-1860 + w / 2} ${y - 70} ${-1860 + w / 2 + 34} ${y - 56}Z" fill="#8c3a2e" stroke="${INK}" stroke-width="2"/><path d="M${-1860 - w / 4} ${y - 52} V${y - 2} M${-1860 + w / 4} ${y - 52} V${y - 2}" stroke="#8c3a2e" stroke-width="5"/>`; }).join("") + `<path d="M-1860 644 V590" stroke="${INK}" stroke-width="5"/>`;
  h += `<g transform="translate(-1590 962)">` + P([[-54, -25], [54, -25], [54, 24], [-54, 24]], "#efe3c4", 1.8, 1.2, 26) + `<text x="0" y="12" text-anchor="middle" font-family="Rye" font-size="29" fill="#b23a2a">JAPÓN</text></g>`;
  h += titere({ id: "ofj", shirt: "#2f3a55", pants: "#e9e2d0", skin: "#e8c39a", hair: BIGOTE("#1f1a1c"), hat: MARINO("#2f3a55"), stick: 0 }, -1590, 900, 1.15, false, "oficialJ");
  h += `<g id="reloj" transform="translate(-1548 838)"><circle r="17" fill="#f6f0de" stroke="#b8862f" stroke-width="5"/><circle r="19.5" fill="none" stroke="${INK}" stroke-width="1.2"/><path id="aguja" d="M0 0 V-12" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M0 0 L7 4" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M-4 -24 h8 v5 h-8Z" fill="#b8862f"/></g>`;
  h += `<g id="paz" opacity="0">` + P([[-86, -34], [86, -34], [86, 34], [-86, 34]], "#fbf7ee", 2, 1, 26) + `<text x="0" y="-7" text-anchor="middle" font-family="Rye" font-size="21" fill="${INK}">LA GUERRA</text><text x="0" y="21" text-anchor="middle" font-family="Lilita" font-size="25" fill="#b23a2a">YA SE ACABA</text></g>`;

  // ---- EL MAR en corte y el fondo
  h += `<rect x="-6000" y="${MAR}" width="13000" height="1100" fill="url(#wat)"/>`;
  const sp = []; for (let x = -6000; x <= 7000; x += 60) sp.push([x, bed(x)]);
  const gp = sm(sp, false) + "L7000 5200L-6000 5200Z";
  h += `<path d="${gp}" fill="#c9a66b"/><path d="${sm(sp.map(([x, y]) => [x, y + 190 + 20 * Math.sin(x * 0.004)]), false)}L7000 5200L-6000 5200Z" fill="#b08d52"/><path d="${sm(sp.map(([x, y]) => [x, y + 460 + 30 * Math.sin(x * 0.003 + 2)]), false)}L7000 5200L-6000 5200Z" fill="#94754a"/><path d="${gp}" fill="url(#dots)"/><path d="${sm(sp, false)}" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  h += [1180, 1290, 1420, 1560].map((y, i) => `<path d="${sm(Array.from({ length: 140 }, (_, j) => [-2600 + j * 50, y + 5 * Math.sin(j * 1.7 + i)]), false)}" fill="none" stroke="#a9c4c4" stroke-width="2.4" stroke-dasharray="${90 + i * 30} ${150 + i * 40}" opacity=".55"/>`).join("");
  // barco hundido, ballena, peces y algas
  h += `<g transform="translate(560 ${f1(bed(560) - 10)}) rotate(-12)">` + P([[-130, -40], [120, -66], [150, -10], [90, 26], [-100, 26]], "#7a5a40", 2, 2, 30) + `<path d="M-40 -48 L-50 -170 M40 -58 L52 -140 M-110 -14 H130 M-104 6 H110" stroke="${INK}" stroke-width="3" fill="none"/></g>`;
  h += `<g id="ballena"><path d="M-150 0 Q-120 -56 0 -54 Q120 -50 168 -6 Q196 -30 214 -34 Q206 -8 214 18 Q190 14 168 6 Q100 46 0 48 Q-120 46 -150 0Z" fill="#5f7a88" stroke="${INK}" stroke-width="2.4"/><path d="M-148 6 Q-90 40 20 47 Q-90 50 -148 6Z" fill="#d9e2dd"/><circle cx="-104" cy="-6" r="5" fill="#1f1622"/></g>`;
  for (let x = -2300; x < 3500; x += 170) h += alga(x + rn() * 60, 70 + rn() * 80);
  h += Array.from({ length: 26 }, (_, i) => `<g id="pz${i}">${pez(0, 0, 0.8 + (i % 4) * 0.25, ["#d98f4a", "#c8573a", "#e3cf9f", "#7f9fb0"][i % 4], i % 2)}</g>`).join("");
  // el cable y el mensaje
  { const c = []; for (let x = 1430; x <= 3040; x += 10) c.push([x, cabY(x)]); const d = sm(c, false); h += `<path d="${d}" fill="none" stroke="#2b1d14" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#8a6a44" stroke-width="7" stroke-dasharray="16 7"/>`; }
  h += `<g id="msj" opacity="0"><circle r="95" fill="url(#glow)"/><g id="sobre">` + P([[-46, -30], [46, -30], [46, 30], [-46, 30]], "#fbf7ee", 2.2, 1, 20) + `<path d="M-46 -30 L0 6 L46 -30" fill="none" stroke="${INK}" stroke-width="2.2"/><circle cx="0" cy="8" r="12" fill="#b23a2a" stroke="${INK}" stroke-width="1.6"/></g></g>`;
  h += `<g id="humo"></g><g id="barco"><g transform="scale(.8)">${barco()}</g></g>`;
  h += `<path id="olas" fill="#6f969e" opacity=".5"/><path id="espuma" fill="none" stroke="#eef5f2" stroke-width="4"/>`;
  h += nota("c0", -210, -190, -120, -8, "cable submarino", 46);
  return h;
}

// ================= 2. LOS MOMENTOS =================
const M = {};
function momentos() {
  M.pagas = W("pagas"); M.prestob = W("presto", 2); M.chileno = W("chileno"); M.neutral = W("neutral"); M.puede = W("puede"); M.papeles = W("papeles"); M.compra = W("compra");
  M.embrollo = W("embrollo"); M.escondidas = W("escondidas"); M.sale = W("sale"); M.puesta = W("puesta"); M.prensa = W("prensa"); M.propina = W("propina"); M.cuatro = W("cuatro", 2);
  M.venta = W("venta"); M.bandv = W("bandera", 4); M.renuncia = W("renuncia"); M.tres = W("tres"); M.absuelve = W("absuelve"); M.tarde = W("tarde"); M.sigue = W("siguenos");
  M.notas = [[S[5] + 0.6, S[6] - 0.5]];
}
// el barco: quieto en el muelle, sale, pasa frente a Guayaquil, llega a Japón
const barcoX = (t) => { const p = [[0, 2620], [M.sale, 2620], [S[9] - 0.6, 2080], [S[10] - 0.4, 640], [S[11], -300], [S[12] - 0.7, -1010], [M.tarde + 0.2, -1255], [FIN + 1, -1262]]; for (let i = 1; i < p.length; i++) if (t <= p[i][0]) { const k = pr(t, p[i - 1][0], p[i][0]); return lerp(p[i - 1][1], p[i][1], i === 2 ? k * k * (2 - k) : i === 6 ? eOut(k) : k); } return -1262; };
const msjX = (t) => lerp(2960, 1440, pr(t, S[5] - 0.2, S[6] - 0.35));

// ================= 3. LAS PARADAS: una por frase =================
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
const CAMS = [
  (t) => L3([286, 706, 170], [326, 716, 300], eIO(pr(t, 0.15, 2.4))),                                         // la cara del garante, y el amigo
  (t) => L3([425, 682, 60], [600, 560, 470], eIO(pr(t, S[1] + 0.1, S[1] + 1.3))),                             // entra por la ventana y sale a la bandera
  (t) => L3([3445, 782, 330], [2745, 850, 790], eIO(pr(t, M.chileno - 1.1, M.chileno + 0.2))),                // la foto en la ventana → el barco
  (t) => [3128, 812, 275],                                                                                    // el chileno
  (t) => L3([3760, 700, 420], [3760, 726, 330], eIO(pr(t, M.compra - 0.5, M.compra + 0.5))),                  // el papel
  (t) => [msjX(t) - 20, cabY(cl(msjX(t), 1600, 2860)) - 200, 640],                                             // persigue el mensaje por el cable
  (t) => L3([1780, 420, 400], [1772, 404, 270], eIO(pr(t, M.embrollo - 1.2, M.embrollo))),                    // Cordero
  (t) => L3([1772, 404, 330], [-468, 846, 430], eIO(pr(t, W("ayudar") + 0.15, W("ayudar") + 1.5))),           // acepta → Galápagos
  (t) => L3([barcoX(t) + 100, 880, 720], [barcoX(t) + 268, 868, 330], eIO(pr(t, W("bandera", 3) - 0.4, M.puesta))), // la bandera en la popa
  (t) => [790, 706, 450],                                                                                     // el canillita, el diario y las libras
  (t) => L3([1186, 700, 520], [1186, 690, 440], eIO(pr(t, S[10] + 0.5, M.bandv))),                            // la gente y la manta
  (t) => [1786, 410, 330],                                                                                    // Cordero se va; el tribunal
  (t) => L3([-1255, 850, 840], [-1475, 846, 400], eIO(pr(t, M.tarde - 0.9, M.tarde + 0.3))),                  // Japón, el reloj
  (t) => [326, 716, 280],                                                                                     // el garante otra vez
];
const ANTES = 0.75, DESPUES = 0.5;
function camara(t) {
  let i = 0; for (let j = 0; j < S.length; j++) if (t >= S[j] - ANTES) i = j;
  const nx = i + 1 < S.length ? S[i + 1] : FIN; const cur = CAMS[i](t); cur[2] *= 1 - 0.05 * pr(t, S[i], nx);
  if (i === 0) return cur;
  const k = eIO(pr(t, S[i] - ANTES, S[i] + DESPUES)); if (k >= 1) return lejos(t, i, cur);
  const pv = CAMS[i - 1](t); pv[2] *= 1 - 0.05 * pr(t, S[i - 1], S[i]);
  const v = L3(pv, cur, k), d = Math.hypot(pv[0] - cur[0], pv[1] - cur[1]) / 1000; v[2] *= 1 + Math.min(3.2, d * 1.5) * Math.sin(Math.PI * k) ** 1.5; return v;   // en los viajes largos se aleja y se ve el mapa
}
function lejos(t, i, c) { if (i === 7) { const k = eIO(pr(t, W("ayudar") + 0.15, W("ayudar") + 1.5)); c[2] *= 1 + 3 * Math.sin(Math.PI * k) ** 1.5; } return c; }
