// ================= títeres de papel (de frente, brazos libres) =================
const limb = (x0, y0, x1, y1, w, c) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = (-Math.sin(a) * w) / 2, ny = (Math.cos(a) * w) / 2; return `<path d="M${f1(x0 + nx)} ${f1(y0 + ny)} L${f1(x1 + nx)} ${f1(y1 + ny)} Q${f1(x1 + Math.cos(a) * w * 0.5)} ${f1(y1 + Math.sin(a) * w * 0.5)} ${f1(x1 - nx)} ${f1(y1 - ny)} L${f1(x0 - nx)} ${f1(y0 - ny)}Z" fill="${c}"/>`; };
function cuerpo(o) {
  const s = o.skin || "#b97c50", sh = o.shirt, pa = o.pants || "#efe6d2", br = o.brow || "#231815";
  const [ax, ay, bx, by] = o.L || [-20, -54, -20, -40], [cx, cy, dx, dy] = o.R || [20, -54, 20, -40];
  let h = o.stick === 0 ? "" : `<rect x="-3.5" y="-8" width="7" height="${o.stick ?? 26}" rx="3" fill="#8a5a32"/>`;
  h += o.falda ? `<path d="M-12 -42 L-18 -9 L18 -9 L12 -42Z" fill="${pa}"/><path d="M-9 -9 h5 v8 h-5Z M4 -9 h5 v8 h-5Z" fill="${s}"/>` : `<path d="M-12 -42 L-13 -2 L-3 -2 L0 -34 L3 -2 L13 -2 L12 -42Z" fill="${pa}"/>`;
  h += `<path d="M-15 -2 h12 v4 h-14Z M3 -2 h12 l2 4 h-14Z" fill="${o.zap || "#3a2a20"}"/>`;
  if (o.capa) h += o.capa;
  h += `<path d="M-15 -38 Q-18 -58 -12 -70 Q0 -76 12 -70 Q18 -58 15 -38Z" fill="${sh}"/>`;
  if (o.ropa) h += o.ropa;
  const man = o.manga || sh;
  h += limb(-13, -66, ax, ay, 8, man) + limb(ax, ay, bx, by, 7, man) + `<circle cx="${bx}" cy="${by}" r="4.2" fill="${s}"/>` + limb(13, -66, cx, cy, 8, man) + limb(cx, cy, dx, dy, 7, man) + `<circle cx="${dx}" cy="${dy}" r="4.2" fill="${s}"/>`;
  h += `<rect x="-4" y="-78" width="8" height="8" fill="${s}"/>`;
  if (o.atras) h += o.atras;
  h += `<ellipse cx="-14" cy="-90" rx="2.6" ry="3.6" fill="${s}"/><ellipse cx="14" cy="-90" rx="2.6" ry="3.6" fill="${s}"/><path d="M-14 -92 Q-14 -108 0 -108 Q14 -108 14 -92 Q13 -75 0 -74 Q-13 -75 -14 -92Z" fill="${s}"/>`;
  if (o.hair) h += o.hair;
  const a = o.animo || "feliz", lk = o.look || 0, ab = a === "o" ? 4.2 : 3.4;
  h += `<ellipse cx="-5.500" cy="-92" rx="3.4" ry="${ab}" fill="#fffaf0"/><ellipse cx="5.500" cy="-92" rx="3.4" ry="${ab}" fill="#fffaf0"/><circle cx="${-5.5 + lk * 1.4}" cy="${-91.6 + (o.lookY || 0)}" r="1.7" fill="#1f1622"/><circle cx="${5.5 + lk * 1.4}" cy="${-91.6 + (o.lookY || 0)}" r="1.7" fill="#1f1622"/>`;
  const bi = a === "triste" ? [2.4, 0] : a === "serio" ? [0, 2] : a === "o" ? [-2.4, -2.4] : [0, 0];   // cejas
  h += `<path d="M-9.500 ${-98 + bi[0]} L-2.500 ${-98.4 + bi[1]} L-2.500 ${-97 + bi[1]} L-9.500 ${-96.4 + bi[0]}Z M9.500 ${-98 + bi[0]} L2.500 ${-98.4 + bi[1]} L2.500 ${-97 + bi[1]} L9.500 ${-96.4 + bi[0]}Z" fill="${br}"/>`;
  h += `<path d="M-1 -90 Q-3 -85 0 -85 Q3 -85 1 -90Z" fill="#8a5232" opacity=".45"/><circle cx="-9" cy="-85.500" r="2.6" fill="#e0866e" opacity=".4"/><circle cx="9" cy="-85.500" r="2.6" fill="#e0866e" opacity=".4"/>`;
  h += a === "feliz" ? `<path d="M-6 -82 Q0 -73.500 6 -82 Q0 -80 -6 -82Z" fill="#8a2a2a"/>` : a === "triste" ? `<path d="M-4 -78 Q0 -83 4 -78 Q0 -80.500 -4 -78Z" fill="#8a2a2a"/>` : a === "o" ? `<ellipse cx="0" cy="-79.500" rx="3.2" ry="3.8" fill="#6b2323"/>` : `<rect x="-4" y="-80.500" width="8" height="1.5" fill="#8a2a2a"/>`;
  if (o.cara) h += o.cara;
  if (o.hat) h += o.hat;
  if (o.extra) h += o.extra;
  return h;
}
const titere = (o, x, y, sc, flip, id) => { const b = cuerpo(o); return `<g ${id ? `id="${id}"` : ""} transform="translate(${x} ${y})"><g transform="scale(${sc * (flip ? -1 : 1)} ${sc})"><g class="shd" transform="translate(3 4)">${b}</g><g class="brd">${b}</g><g class="top">${b}</g></g></g>`; };
function nota(id, x, y, ax, ay, txt, fs) { const mx = (x + ax) / 2 + (ay - y) * 0.15, my = (y + ay) / 2; return `<g id="${id}" opacity="0"><path d="M${x + fs * 1.4} ${y + fs * 0.25}Q${f1(mx)} ${f1(my)} ${ax} ${ay}" fill="none" stroke="#f6eedb" stroke-width="${f1(fs * 0.2)}" stroke-linecap="round"/><path d="M${x + fs * 1.4} ${y + fs * 0.25}Q${f1(mx)} ${f1(my)} ${ax} ${ay}" fill="none" stroke="${INK}" stroke-width="${f1(fs * 0.07)}" stroke-linecap="round"/><circle cx="${ax}" cy="${ay}" r="${f1(fs * 0.14)}" fill="${INK}" stroke="#f6eedb" stroke-width="${f1(fs * 0.05)}"/><text x="${x}" y="${y}" font-family="Caveat" font-size="${fs}" fill="${INK}" stroke="#f6eedb" stroke-width="${f1(fs * 0.24)}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`; }
const IMG = {}, CUADROS = {}; Object.entries(CLIPS).forEach(([k, n]) => { CUADROS[k] = []; for (let i = 1; i <= n; i++) { const im = new Image(); im.src = `clips/${k}/${String(i).padStart(3, "0")}.jpg`; CUADROS[k].push(im); } });
// LO REAL: siempre por una ventana del mundo, con la fuente chiquita debajo. Nunca está vacía: muestra su primer cuadro.
function ventana(id, x, y, w, h, fuente, k, fs) {
  return `<g><rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" fill="#6a4a30" stroke="${INK}" stroke-width="2"/><image id="${id}-img" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" href="clips/${k}/001.jpg"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="2"/><rect x="${x - 20}" y="${y + h + 12}" width="${w + 40}" height="10" fill="#8a6242" stroke="${INK}" stroke-width="1.6"/>` +
    `<text x="${x - 6}" y="${f1(y + h + 25 + fs)}" font-family="Lilita" font-size="${fs}" fill="${INK}" stroke="#f3ead6" stroke-width="${f1(fs * 0.25)}" paint-order="stroke">${fuente}</text></g>`;
}
function verClip(id, k, t, a) { const fr = CUADROS[k] || [], el = $(id + "-img"); if (!fr.length) return; const im = fr[Math.min(fr.length - 1, Math.max(0, Math.floor((t - a) * 30)))]; if (el.getAttribute("href") !== im.src) el.setAttribute("href", im.src); }

// ================= 1. EL MUNDO: Paricutín en corte (San Juan · la milpa y su hueco · el magma debajo · la cabaña del Dr. Atl) … el Golfo … Nueva York =================
const G = 1000, HX = 2400, X0 = -1500, X1 = 7200, AN = X1 - X0;
function nube(x, y, s) { const b = [[-60, 0, 38], [-20, -22, 46], [30, -14, 40], [66, 4, 30], [0, 6, 40]]; return `<g transform="translate(${x} ${y}) scale(${s})">` + b.map(([a, c, r]) => `<ellipse cx="${a + 4}" cy="${c + 10}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#cfd3c6"/>`).join("") + b.map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#f8f2e1"/>`).join("") + `</g>`; }
function pino(x, y, s, c = "#5f7a4e", c2 = "#7f9a62") { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 L-4 -60 H4 L6 0Z" fill="#6a4a30" stroke="${INK}" stroke-width="1.4"/>${[[0, 46], [-38, 38], [-74, 28], [-106, 18]].map(([b, w]) => `<path d="M${-w} ${b - 30} Q0 ${b - 22} ${w} ${b - 30} L0 ${b - 92}Z" fill="${c}" stroke="${INK}" stroke-width="1.4"/><path d="M${-w * 0.86} ${b - 32} Q${-w * 0.3} ${b - 28} ${-w * 0.1} ${b - 30} L0 ${b - 88}Z" fill="${c2}" opacity=".8"/>`).join("")}</g>`; }
function maiz(x, y, s, f) { const c = ["#c9b25e", "#b9a552", "#d3bd6c"][f % 3]; return `<g transform="translate(${x} ${y}) scale(${f % 2 ? -s : s} ${s})"><path d="M-3 0 Q-1 -50 1 -104 L4 -104 Q3 -50 3 0Z" fill="#a08a42" stroke="${INK}" stroke-width="1.1"/><path d="M1 -28 Q22 -62 44 -40 Q24 -48 2 -18Z M0 -48 Q-24 -82 -44 -56 Q-24 -66 0 -38Z M2 -70 Q20 -98 38 -78 Q22 -84 2 -60Z M1 -84 Q-14 -106 -28 -92 Q-14 -96 1 -76Z" fill="${c}" stroke="${INK}" stroke-width="1.1"/><path d="M4 -50 Q14 -64 12 -80 Q4 -72 2 -56Z" fill="#e6c34a" stroke="${INK}" stroke-width="1.1"/><path d="M2 -104 l-7 -16 M2 -104 l1 -19 M2 -104 l9 -15" stroke="#8a7434" stroke-width="2"/></g>`; }
const piedra = (x, y, r, c) => `<path d="${rough([[x - r, y], [x - r * 0.5, y - r * 0.7], [x + r * 0.4, y - r * 0.65], [x + r, y - r * 0.1], [x + r * 0.5, y + r * 0.6], [x - r * 0.6, y + r * 0.55]], true, r * 0.12, r)}" fill="${c}" stroke="${INK}" stroke-width="1.4"/><path d="M${x - r * 0.6} ${y - r * 0.1} Q${x - r * 0.3} ${y - r * 0.5} ${x + r * 0.2} ${y - r * 0.45}" stroke="#fff6e0" stroke-width="2" fill="none" opacity=".4"/>`;
// casa de madera p'urhépecha (troje): tablas y techo de cuatro aguas
function troje(x, w, alto, pared, techo) {
  const t = G - alto; let h = P([[x, t], [x + w, t], [x + w, G - 14], [x, G - 14]], pared, 2.2, 1.6, 40) + `<rect x="${x - 8}" y="${G - 16}" width="${w + 16}" height="16" fill="#9a8f7c" stroke="${INK}" stroke-width="1.8"/>`;
  for (let a = x + 24; a < x + w - 8; a += 28) h += `<path d="M${a} ${t + 4} V${G - 18}" stroke="#4b3424" stroke-width="1.5" opacity=".5"/>`;
  h += `<rect x="${x + 3}" y="${t + 3}" width="${w - 6}" height="24" fill="#2a1d15" opacity=".25"/><path d="M${x + w - 30} ${t + 4} H${x + w - 3} V${G - 17} H${x + w - 30}Z" fill="#2a1d15" opacity=".14"/>`;
  const q = w * 0.36; h += P([[x - 36, t + 10], [x + w * 0.24, t - q], [x + w * 0.76, t - q], [x + w + 36, t + 10]], techo, 2.4, 2, 34);
  for (let r = 1; r < 5; r++) { const y = lerp(t + 10, t - q, r / 5), a = lerp(x - 36, x + w * 0.24, r / 5), b = lerp(x + w + 36, x + w * 0.76, r / 5); h += `<path d="${rough([[a, y], [b, y]], false, 2, 22)}" stroke="${INK}" stroke-width="1.2" fill="none" opacity=".45"/>`; for (let k = a + 14 + (r % 2) * 9; k < b - 8; k += 22) h += `<path d="M${f1(k)} ${f1(y)} v${f1(q / 5 - 2)}" stroke="${INK}" stroke-width="1" opacity=".28"/>`; }
  return h;
}
const puerta = (x, w, a) => `<rect x="${x}" y="${G - 16 - a}" width="${w}" height="${a}" fill="#4b3424" stroke="${INK}" stroke-width="2"/><path d="M${x + w / 2} ${G - 16 - a} v${a}" stroke="${INK}" stroke-width="1.4"/><circle cx="${x + w / 2 + 6}" cy="${G - 16 - a / 2}" r="2.6" fill="#d9b36a"/>`;
function iglesia() {   // San Juan Parangaricutiro: una torre de tres cuerpos con cúpula y la nave
  const c = "#c9a58a", c2 = "#b58d72"; let h = P([[560, 560], [980, 560], [980, G], [560, G]], c, 2.4, 1.6, 44) + `<path d="M950 564 H978 V${G} H950Z" fill="#2a1d15" opacity=".14"/>` + P([[548, 562], [770, 470], [992, 562]], c2, 2.4, 1.4, 44) + `<circle cx="770" cy="524" r="17" fill="#5b4636" stroke="${INK}" stroke-width="2"/>`;
  h += `<path d="M720 ${G} V880 Q770 820 820 880 V${G}Z" fill="#4b3424" stroke="${INK}" stroke-width="2.4"/>`;
  const cu = (y, w, a, n) => P([[470 - w / 2, y], [470 + w / 2, y], [470 + w / 2, y + a], [470 - w / 2, y + a]], c, 2.4, 1.4, 40) + `<path d="M${470 + w / 2 - 24} ${y + 3} h21 v${a - 6} h-21Z" fill="#2a1d15" opacity=".16"/><rect x="${470 - w / 2 - 9}" y="${y - 9}" width="${w + 18}" height="13" fill="${c2}" stroke="${INK}" stroke-width="2"/>` + (n ? `<path d="M${470 - 19} ${y + a - 18} V${y + 44} Q470 ${y + 14} ${470 + 19} ${y + 44} V${y + a - 18}Z" fill="#4b3424" stroke="${INK}" stroke-width="2"/>` : "") + `<path d="M${470 - w / 2 + 12} ${y + 6} V${y + a - 4} M${470 + w / 2 - 34} ${y + 6} V${y + a - 4}" stroke="${INK}" stroke-width="1.4" opacity=".5"/>`;
  h += cu(700, 178, 300, 0) + cu(520, 158, 180, 1) + cu(370, 136, 150, 1) + `<path d="M412 368 Q414 280 470 268 Q526 280 528 368Z" fill="#8f8a76" stroke="${INK}" stroke-width="2.4"/><path d="M440 366 Q440 296 470 270 M500 366 Q500 296 470 270" stroke="${INK}" stroke-width="1.2" fill="none" opacity=".5"/><path d="M470 268 V240" stroke="${INK}" stroke-width="4"/>`;
  h += `<path d="M450 640 V616 Q470 600 490 616 V640Z" fill="#c9a24a" stroke="${INK}" stroke-width="1.8"/>`;
  return h;
}
const SOMB = `<ellipse cx="0" cy="-101" rx="29" ry="6.500" fill="#e3c67c"/><path d="M-13 -102 Q-13 -122 0 -122 Q13 -122 13 -102Z" fill="#ecd394"/><path d="M-13 -104 Q0 -100 13 -104 L13 -107 Q0 -103 -13 -107Z" fill="#a5583c"/>`;
const BIGOTE = `<path d="M-8 -80 Q-5 -85 0 -83 Q5 -85 8 -80 Q4 -82 0 -81 Q-4 -82 -8 -80Z" fill="#1f1512"/>`;
const PANUELO = `<path d="M-9 -72 Q0 -66 9 -72 L4 -62 L0 -66 L-4 -62Z" fill="#b8452e"/><path d="M-15 -43 H15 V-38 H-15Z" fill="#b8452e"/>`;
const PEL = `<path d="M-14 -90 Q-15 -107 0 -108 Q15 -107 14 -90 L11 -99 Q0 -103 -11 -99Z" fill="#231815"/>`;
const TRENZAS = `<path d="M-14 -88 Q-17 -109 0 -110 Q17 -109 14 -88 Q12 -101 0 -102 Q-12 -101 -14 -88Z" fill="#231815"/><path d="M-15 -92 Q-20 -74 -15 -62 L-11 -64 Q-14 -76 -11 -90Z M15 -92 Q20 -74 15 -62 L11 -64 Q14 -76 11 -90Z" fill="#231815"/>`;
const REBOZO = `<path d="M-17 -44 Q-20 -64 -9 -73 L10 -73 Q20 -62 17 -44 L6 -60 L0 -52 L-6 -60Z" fill="#3f5a7a"/>`;
const din = (o) => ({ id: "din", skin: "#b97c50", shirt: "#f3ead6", pants: "#e6dcc4", zap: "#8a5a32", ropa: PANUELO, cara: BIGOTE, hat: SOMB, stick: 14, ...o });
const CANASTA = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-15 -8 L15 -8 L11 11 L-11 11Z" fill="#c9974a"/><path d="M-13 -2 H13 M-12 4 H12" stroke-width="1.4"/><ellipse cx="0" cy="-8" rx="15" ry="3.600" fill="#8a6230"/></g>`;
const ATL = (o) => ({ skin: "#d6a07a", shirt: "#4a4652", pants: "#3a3f48", brow: "#e9e4d8", stick: 0, hair: `<path d="M-14 -88 Q-17 -98 -13 -102 L-11 -92Z M14 -88 Q17 -98 13 -102 L11 -92Z" fill="#e9e4d8"/>`, cara: `<path d="M-13 -88 Q-14 -66 -5 -57 Q0 -52 5 -57 Q14 -66 13 -88 Q9 -84 6 -84 Q0 -87 -6 -84 Q-9 -84 -13 -88Z" fill="#f1ede2"/><path d="M-4 -80 Q0 -77 4 -80 Q0 -78.500 -4 -80Z" fill="#8a2a2a"/>`, ...o });
const RIP = (o) => ({ skin: "#efc7a2", shirt: "#6b6f78", pants: "#4d5058", stick: 0, hair: `<path d="M-14 -92 Q-15 -110 1 -110 Q16 -109 14 -91 Q12 -102 6 -104 Q-6 -105 -11 -99Z" fill="#231815"/>`, ropa: `<path d="M-9 -72 L0 -52 L9 -72Z" fill="#f7f1e2"/><path d="M0 -68 L-9 -73 L-9 -63Z M0 -68 L9 -73 L9 -63Z" fill="#b23a2a"/><path d="M-12 -40 L-12 -66 M-7 -40 L-9 -60 M7 -40 L9 -60 M12 -40 L12 -66" stroke="#d6d8dc"/>`, cara: `<path d="M-3 -80.500 h2.800 v3.800 h-2.800Z M0.200 -80.500 h2.800 v3.800 h-2.800Z" fill="#fffaf0"/>`, ...o });
// la chimenea: del hueco a la cámara de magma, con recodos
const CH = [[HX, 1046], [HX - 8, 1140], [HX + 34, 1300], [HX - 26, 1480], [HX + 30, 1660], [HX - 24, 1840], [HX + 6, 2020], [HX, 2190]];
const chA = [40, 16, 20, 20, 26, 32, 46, 90];
const chPoly = (k) => [...CH.map(([x, y], i) => [x - chA[i] * k, y]), ...CH.map(([x, y], i) => [x + chA[i] * k, y]).reverse()];
const CAMARA = [[1790, 2420], [1930, 2260], [2200, 2170], [2420, 2140], [2650, 2190], [2900, 2300], [3010, 2470], [2930, 2680], [2650, 2800], [2300, 2830], [1980, 2760], [1820, 2610]];
const BASURA = [
  `<path d="M-9 10 V-10 H9 V10Z" fill="#a9b0ae" stroke="${INK}" stroke-width="1.4"/><path d="M-9 -4 H9 V4 H-9Z" fill="#b8452e"/>`,
  `<path d="M-13 3 Q0 -9 13 -3 Q2 9 -13 3Z" fill="#e6c34a" stroke="${INK}" stroke-width="1.4"/>`,
  `<path d="M-6 -12 H4 V2 L13 6 V11 H-6Z" fill="#6a4a30" stroke="${INK}" stroke-width="1.4"/>`,
  `<path d="M-10 -8 Q-3 -12 -2 -4 L5 2 Q13 1 11 8 Q4 14 1 6 L-6 0 Q-14 0 -10 -8Z" fill="#f3ead6" stroke="${INK}" stroke-width="1.4"/>`,
  `<path d="M-10 9 L-11 -6 L-4 -2 L0 -9 L4 -3 L11 -7 L9 9Z" fill="#b0683f" stroke="${INK}" stroke-width="1.4"/>`,
  `<path d="M-12 4 Q-4 -12 12 -6 Q6 8 -12 4Z" fill="#8f9a5a" stroke="${INK}" stroke-width="1.4"/>`];
const NB = 12, NH = 34, NBO = 14;
const GENTE = [[1010, 1.0], [1085, 0.95], [1150, 0.62], [1215, 1.02], [1290, 0.98], [1350, 0.66], [1420, 1.0]];
const CASAS = [[1130, 330, 380, "#a5764c", "#7b5638"], [1530, 220, 200, "#94694a", "#6f5a44"], [180, 190, 210, "#a5764c", "#7b5638"], [-90, 210, 220, "#94694a", "#6f5a44"]];

function build() {
  let h = "";
  h += `<radialGradient id="mag" gradientUnits="userSpaceOnUse" cx="2400" cy="2480" r="680"><stop offset="0" stop-color="#ffd76a"/><stop offset=".45" stop-color="#f29a3a"/><stop offset="1" stop-color="#c9472a"/></radialGradient><linearGradient id="gcono" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d776a"/><stop offset=".48" stop-color="#6e5a50"/><stop offset="1" stop-color="#4b3d38"/></linearGradient><radialGradient id="calor"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".6"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient><linearGradient id="cenizo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b4b48"/><stop offset="1" stop-color="#b9764e"/></linearGradient>`;
  h += `<rect x="${X0}" y="-2600" width="${AN}" height="3700" fill="url(#sky)"/><circle cx="1250" cy="60" r="78" fill="#f7ecc6" opacity=".9"/>`;
  for (let i = 0; i < 22; i++) h += nube(X0 + 160 + i * 400 + (i % 3) * 60, -60 + ((i * 173) % 460), 0.8 + (i % 4) * 0.2);
  for (let i = 0; i < 8; i++) { const x = -700 + i * 760, y = 330 + (i % 3) * 60; h += `<path d="M${x} ${y} q8 -7 16 0 q8 -7 16 0 M${x + 50} ${y + 26} q6 -5 12 0 q6 -5 12 0" fill="none" stroke="${INK}" stroke-width="1.8"/>`; }
  // sierras lejanas
  h += P([[X0, G], [-1100, 780], [-500, 690], [0, 760], [420, 640], [900, 770], [1350, 600], [1520, 560], [1700, 610], [2200, 780], [2700, 700], [3150, 600], [3420, 545], [3700, 620], [4150, 800], [4460, 960], [4460, G]], "#b9c3b4", 0, 6, 70);
  h += P([[X0, G], [-900, 880], [-200, 830], [500, 890], [1200, 800], [1900, 880], [2600, 830], [3300, 860], [3900, 820], [4400, 960], [4450, G]], "#a3b08a", 0, 6, 60);
  for (let i = 0; i < 44; i++) { const x = -1300 + i * 131 + (i % 3) * 24; if (x > 4300 || (x > 2280 && x < 2520)) continue; h += pino(x, 968 + (i % 3) * 8, 0.5 + (i % 4) * 0.09, "#8a9f74", "#a2b487"); }
  // ---- la tierra en corte
  h += `<rect x="${X0}" y="${G}" width="${AN}" height="2900" fill="#c9a66b"/>` + P([[X0, 1230], [-200, 1260], [900, 1210], [1800, 1270], [2380, 1230], [3000, 1280], [4400, 1230], [X1, 1260], [X1, 3900], [X0, 3900]], "#b99558", 0, 6, 80) + P([[X0, 1560], [600, 1530], [2000, 1600], [2800, 1550], [4400, 1600], [X1, 1560], [X1, 3900], [X0, 3900]], "#a37d52", 0, 6, 80) + P([[X0, 1960], [900, 1930], [2100, 1990], [3300, 1930], [X1, 1980], [X1, 3900], [X0, 3900]], "#8a6648", 0, 6, 80) + P([[X0, 2920], [2000, 2960], [3400, 2900], [X1, 2950], [X1, 3900], [X0, 3900]], "#6e4f3c", 0, 6, 80);
  h += `<rect x="${X0}" y="${G}" width="${AN}" height="2900" fill="url(#dots)"/>`;
  for (let i = 0; i < 26; i++) { const y = 1300 + i * 62; h += `<path d="${rough([[X0, y + 20], [1200, y - 10 + (i % 3) * 14], [2380, y + (i % 2) * 22], [3600, y - 12], [X1, y + 16]], false, 7, 90)}" stroke="#5b4030" stroke-width="${1.4 + (i % 3)}" fill="none" opacity=".22"/>`; }
  for (let i = 0; i < 210; i++) { const x = X0 + 40 + ((i * 397) % (AN - 80)), y = 1090 + ((i * 263) % 1750); if (Math.abs(x - HX) < 90 || (y > 2060 && x > 1700 && x < 3100)) continue; h += piedra(x, y, 14 + (i % 6) * 6, ["#a48a63", "#8f8a76", "#94755a", "#7b6656"][i % 4]); }
  // raíces y lombrices de la milpa
  for (let i = 0; i < 26; i++) { const x = 1720 + i * 52; if (Math.abs(x - HX) < 74) continue; h += `<path d="M${x} 1030 q${-8 + (i % 5) * 4} 26 ${-16 + (i % 7) * 5} ${50 + (i % 4) * 12} M${x + 2} 1032 q10 18 ${14 - (i % 3) * 5} ${34 + (i % 3) * 10}" stroke="#7a5a38" stroke-width="2.4" fill="none" opacity=".7"/>`; }
  h += `<rect x="${X0}" y="${G}" width="${4470 - X0}" height="36" fill="#6e5236"/><path d="${rough([[X0, G], [1650, G]], false, 3, 40)}" fill="none" stroke="#7f8a55" stroke-width="9"/><path d="${rough([[3020, G], [4460, G]], false, 3, 40)}" fill="none" stroke="#7f8a55" stroke-width="9"/>`;
  for (let x = 1660; x < 3010; x += 34) if (Math.abs(x - HX) > 62) h += `<path d="M${x} ${G + 3} q17 -15 34 0Z" fill="#8a6642" stroke="${INK}" stroke-width="1.3"/>`;   // surcos
  // ---- la chimenea y la cámara
  const cam = rough(CAMARA, true, 5, 60), chp = rough(chPoly(1), true, 4, 40);
  h += `<ellipse cx="2400" cy="2480" rx="900" ry="620" fill="url(#calor)"/><path d="${rough(chPoly(1.5), true, 7, 50)}" fill="#4b3428" opacity=".55"/><path d="${chp}" fill="#2e2019" stroke="${INK}" stroke-width="2.4"/>`;
  h += `<clipPath id="lv"><rect id="lvr" x="1500" y="2190" width="1800" height="1200"/></clipPath><g clip-path="url(#lv)"><path d="${rough(chPoly(0.86), true, 3, 40)}" fill="#f08a34"/><path d="${rough(chPoly(0.4), true, 3, 40)}" fill="#ffd76a"/></g>`;
  h += `<path d="${cam}" fill="url(#mag)" stroke="${INK}" stroke-width="3"/><path d="${rough(CAMARA.map(([x, y]) => [2400 + (x - 2400) * 0.96, 2485 + (y - 2485) * 0.94]), true, 5, 60)}" fill="none" stroke="#7a2418" stroke-width="9" opacity=".35"/><clipPath id="cc"><path d="${cam}"/></clipPath><g clip-path="url(#cc)">${[...Array(18)].map((_, i) => `<g id="bu${i}"><circle r="${16 + (i % 5) * 9}" fill="${i % 2 ? "#ffe08a" : "#ffb648"}" opacity=".8"/><circle cx="-5" cy="-6" r="${5 + (i % 4) * 2}" fill="#fff6d0" opacity=".8"/></g>`).join("")}${[0, 1, 2, 3].map((i) => `<path class="ola" d="${rough([[1700, 2330 + i * 125], [2050, 2290 + i * 130], [2400, 2350 + i * 120], [2750, 2300 + i * 130], [3100, 2350 + i * 120]], false, 6, 90)}" stroke="#fff0b0" stroke-width="7" fill="none" opacity=".5" stroke-dasharray="120 70"/>`).join("")}</g>`;
  h += `<path id="gota" d="M-15 14 Q-17 -6 0 -24 Q17 -6 15 14Z" fill="#ffd76a" stroke="${INK}" stroke-width="1.6"/>`;
  // la «mina vieja» que todos imaginan: dibujo de tiza
  h += `<g id="mina" opacity="0"><path d="M${HX - 44} 1056 L${HX - 40} 1190 L${HX - 250} 1190 L${HX - 250} 1300 L${HX + 250} 1300 L${HX + 250} 1190 L${HX + 40} 1190 L${HX + 44} 1056Z" fill="#fbf3dc" fill-opacity=".34" stroke="#fffaf0" stroke-width="5" stroke-dasharray="15 9" stroke-linejoin="round"/>${[-190, -110, 110, 190].map((d) => `<path d="M${HX + d} 1298 V1200 M${HX + d - 20} 1202 H${HX + d + 20}" stroke="#fffaf0" stroke-width="6" stroke-dasharray="13 6" fill="none"/>`).join("")}<path d="M${HX - 34} 1292 h66 l-9 -36 h-48Z" fill="#fbf3dc" fill-opacity=".5" stroke="#fffaf0" stroke-width="4.500" stroke-dasharray="11 6"/><path d="M${HX - 230} 1282 L${HX - 205} 1222 M${HX - 226} 1230 Q${HX - 205} 1212 ${HX - 184} 1232" stroke="#fffaf0" stroke-width="5" fill="none"/></g>`;
  // el hueco
  h += `<path id="hueco" d="${rough([[HX - 62, G - 3], [HX - 48, 1034], [HX - 40, 1058], [HX + 40, 1058], [HX + 50, 1032], [HX + 62, G - 3]], true, 3, 18)}" fill="#3a281e" stroke="${INK}" stroke-width="2.4"/><path d="M${HX - 56} ${G + 4} Q${HX} ${G + 26} ${HX + 56} ${G + 4}" stroke="#7a5a3e" stroke-width="5" fill="none" opacity=".7"/>`;
  h += [[1180, -14, 0], [1322, 26, 2], [1492, -20, 3]].map(([y, d, k]) => `<g class="ato" transform="translate(${HX + d} ${y}) rotate(${d * 3})">${BASURA[k]}</g>`).join("");
  h += [...Array(NB)].map((_, i) => `<g id="ba${i}" opacity="0">${BASURA[i % 6]}</g>`).join("") + [...Array(7)].map((_, i) => `<g id="pi${i}" opacity="0">${piedra(0, 0, 9 + (i % 3) * 4, "#a48a63")}</g>`).join("");
  // ---- SAN JUAN
  h += iglesia(); CASAS.forEach(([x, w, a, p, t]) => (h += troje(x, w, a, p, t)));
  h += ventana("v2", 1172, 652, 246, 150, "Video: United News, 1943", "lava", 14) + puerta(1262, 66, 104) + puerta(1610, 60, 110) + puerta(245, 56, 110) + puerta(-14, 56, 110) + ventana("v3", 610, 592, 330, 200, "Video: BBC News Mundo", "iglesia", 17);
  h += pino(1060, G, 1.15) + pino(1500, G, 1.0) + pino(90, G, 1.2) + pino(-190, G, 1.3) + pino(-420, G, 1.1) + pino(-650, G, 1.3);
  // ---- LA MILPA
  h += pino(1660, G, 1.5) + pino(3010, G, 1.35) + troje(1842, 300, 470, "#a5764c", "#7b5638") + ventana("v1", 1880, 560, 224, 330, "Foto: K. Segerstrom, USGS, 1943", "color", 13.5);
  h += `<g id="milpa">${[...Array(17)].map((_, i) => { const x = 2160 + i * 48; return Math.abs(x - HX) < 150 || x > 2960 ? "" : maiz(x, G + 2, 0.95 + (i % 3) * 0.14, i); }).join("")}</g>`;
  h += `<g id="buey" transform="translate(2852 ${G})"><path d="M-62 -14 V-52 Q-66 -84 -30 -84 H34 Q52 -84 54 -64 L52 -14 H40 V-38 H-40 L-48 -14Z M-34 -38 L-30 -10 H-42Z" fill="#a5704a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M-20 -84 Q-4 -60 20 -84Z M-58 -60 Q-44 -50 -46 -30 L-60 -30Z" fill="#e6d3b4" opacity=".8"/><g><path d="M-58 -88 Q-84 -98 -98 -78 Q-104 -58 -90 -50 Q-72 -48 -56 -62Z" fill="#b57d54" stroke="${INK}" stroke-width="2"/><ellipse cx="-94" cy="-58" rx="10" ry="8" fill="#e6c3a4" stroke="${INK}" stroke-width="1.4"/><circle cx="-80" cy="-78" r="3" fill="#1f1622"/><path d="M-70 -94 Q-74 -114 -90 -112 Q-82 -106 -80 -93Z M-60 -92 Q-52 -110 -40 -104 Q-48 -100 -52 -86Z" fill="#f1ede2" stroke="${INK}" stroke-width="1.5"/></g><path d="M54 -74 Q72 -50 62 -28" stroke="${INK}" stroke-width="3" fill="none"/></g>`;
  // el cono crece; su chimenea también
  h += `<g id="humoG">${[...Array(NH)].map((_, i) => `<g id="hu${i}" opacity="0"><circle r="60" cx="5" cy="8" fill="${["#6b5d58", "#7d6e67", "#594c49"][i % 3]}"/><circle r="56" fill="${["#94857c", "#a69789", "#7f716a"][i % 3]}"/><circle r="26" cx="-18" cy="-20" fill="#c2b4a4" opacity=".55"/></g>`).join("")}</g>`;
  h += `<g id="bombas">${[...Array(NBO)].map((_, i) => `<g id="bo${i}" opacity="0"><circle r="13" fill="#ff9a3a" opacity=".5"/><circle r="7" fill="#ffd76a" stroke="#c9472a" stroke-width="2.4"/></g>`).join("")}</g>`;
  h += `<path id="cono" d="" fill="url(#gcono)" stroke="${INK}" stroke-width="2.8"/><path id="conoL" d="" fill="none" stroke="#2f2420" stroke-width="2" opacity=".45"/><path id="conoC" d="" fill="#f08a34" stroke="${INK}" stroke-width="1.8"/><path id="conoD" d="" fill="#ffd76a"/>`;
  h += `<g id="grietas" stroke="#2a1a12" stroke-width="6" fill="none" stroke-linecap="round"><path d="M${HX - 60} ${G + 2} l-46 -7 l-34 10 l-52 -8"/><path d="M${HX + 60} ${G + 2} l40 8 l44 -12 l50 9"/><path d="M${HX - 100} ${G + 2} l-10 26 l12 22"/><path d="M${HX + 104} ${G + 6} l8 24 l-12 20"/></g>`;
  h += [...Array(8)].map((_, i) => `<path id="va${i}" d="M0 0 q-9 -14 0 -28 q9 -14 0 -28" stroke="#fff6e0" stroke-width="4.500" fill="none" stroke-linecap="round" opacity="0"/>`).join("");
  // Dionisio en la milpa: echa basura · mira · se asusta · chiquito frente al cerro
  h += titere(din({ L: [-22, -56, 4, -48], R: [22, -58, 33, -50], look: 1, lookY: 0.6, extra: CANASTA(30, -54, 48) }), 2302, G, 1.25, false, "d1") + titere(din({ L: [-24, -56, -13, -46], R: [24, -62, 10, -74], animo: "serio", look: 1, lookY: 1, }), 2302, G, 1.25, false, "d2");
  h += titere(din({ L: [-28, -72, -31, -92], R: [28, -72, 31, -92], animo: "o", look: -1 }), 2590, G, 1.25, false, "d3") + titere(din({ L: [-26, -58, -13, -98], R: [26, -58, 13, -98], animo: "o", look: -1, lookY: -1 }), 2700, G, 0.62, false, "d4");
  // los niños alrededor del hueco
  h += titere({ skin: "#c98f62", shirt: "#c65a6a", pants: "#7a4a6a", falda: 1, hair: TRENZAS, stick: 0, look: 1, lookY: 0.8, L: [-20, -56, -14, -44], R: [22, -58, 34, -56] }, 2318, G, 0.86, false, "n0") + titere({ skin: "#b97c50", shirt: "#5d86b8", pants: "#e6dcc4", hair: PEL, stick: 0, animo: "o", look: -1, lookY: 0.8, L: [-22, -58, -34, -56], R: [20, -56, 18, -44] }, 2484, G, 0.9, false, "n1") + titere({ skin: "#c98f62", shirt: "#d98a3c", pants: "#8a6242", hair: PEL, stick: 0, look: -1, lookY: 0.8, L: [-22, -60, -33, -66], R: [22, -60, 33, -66] }, 2552, G, 0.74, false, "n2");
  // la gente se va con sus cosas
  h += GENTE.map(([x, s], i) => titere(i % 2 ? { skin: "#b97c50", shirt: ["#c65a6a", "#d98a3c", "#6f8650"][i % 3], pants: "#5b3f4a", falda: 1, hair: TRENZAS, ropa: REBOZO, stick: 0, animo: "triste", look: -1, L: [-22, -56, -30, -50] } : { skin: "#c08457", shirt: "#f3ead6", pants: "#e6dcc4", hat: SOMB, cara: i ? "" : BIGOTE, ropa: PANUELO, stick: 0, animo: "triste", look: -1, extra: `<path d="M10 -62 Q34 -74 38 -50 Q36 -34 18 -40Z" fill="${["#c9974a", "#8f9a5a", "#b0683f"][i % 3]}"/>` }, x, G, s, false, "ge" + i)).join("");
  // la lava
  h += `<path id="lava" d="" fill="#4a3a36" stroke="${INK}" stroke-width="2.6"/><path id="lavaR" d="" fill="none" stroke="#f08a34" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path id="lavaA" d="" fill="none" stroke="#ffd76a" stroke-width="3" stroke-linecap="round"/><g id="rocas"></g>`;
  // ---- el letrero de Dionisio
  h += `<path d="M3136 ${G + 24} V800" stroke="${INK}" stroke-width="17"/><path d="M3136 ${G + 24} V800" stroke="#8a6242" stroke-width="13"/><g id="letr"><path d="${rough([[3020, 706], [3258, 700], [3262, 858], [3018, 862]], true, 2, 26)}" fill="#e3c48c" stroke="${INK}" stroke-width="3"/><path d="M3024 754 H3256 M3024 808 H3256" stroke="#a07a46" stroke-width="1.6" opacity=".7"/><g font-family="Rye" text-anchor="middle" fill="${INK}"><text x="3139" y="744" font-size="29">ESTE VOLCÁN</text><text x="3139" y="774" font-size="21">ES DE</text><text x="3139" y="809" font-size="33" fill="#b23a2a">DIONISIO</text><text x="3139" y="845" font-size="33" fill="#b23a2a">PULIDO</text></g></g>`;
  h += titere(din({ L: [-27, -60, -36, -72], R: [24, -56, 13, -45], animo: "feliz", look: -0.6, extra: `<path d="M-37 -82 l3 -1 l5 26 l-3 1Z" fill="#8a5a32"/><path d="M-45 -88 l18 -4 l2 9 l-18 4Z" fill="#8f9a9c"/>` }), 3322, G, 1.25, false, "d5");
  // ---- LA CABAÑA DEL PINTOR
  h += pino(3480, G, 1.4) + pino(4390, G, 1.2) + `<path d="${rough([[3560, 560], [4290, 560], [4290, G], [3560, G]], true, 2, 50)}" fill="#a5764c" stroke="${INK}" stroke-width="2.6"/>` + P([[3584, 580], [4266, 580], [4266, G - 12], [3584, G - 12]], "#dcc39a", 2, 1.4, 50);
  for (let x = 3620; x < 4260; x += 38) h += `<path d="M${x} 584 V${G - 14}" stroke="#a07a50" stroke-width="1.5" opacity=".45"/>`;
  h += `<rect x="3560" y="${G - 14}" width="730" height="16" fill="#7a5638" stroke="${INK}" stroke-width="2"/>` + P([[3510, 566], [3700, 420], [4150, 420], [4340, 566]], "#8a6a48", 2.6, 2, 40) + [1, 2, 3, 4].map((r) => `<path d="${rough([[3510 + r * 38, 566 - r * 29], [4340 - r * 38, 566 - r * 29]], false, 2, 22)}" stroke="${INK}" stroke-width="1.3" fill="none" opacity=".45"/>`).join("");
  h += ventana("v5", 3622, 622, 290, 204, "Foto: Mediateca INAH, hacia 1960", "atl", 15);
  // cuadros colgados y el caballete con el volcán
  const cuadro = (x, y, w, a, k) => `<g><rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${a + 12}" fill="#8a6242" stroke="${INK}" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${a}" fill="${["#c7d3cf", "#e9b98a"][k]}"/><path d="M${x} ${y + a} V${y + a * 0.72} L${x + w * 0.3} ${y + a * 0.66} L${x + w * 0.45} ${y + a * 0.34} H${x + w * 0.56} L${x + w * 0.72} ${y + a * 0.66} L${x + w} ${y + a * 0.74} V${y + a}Z" fill="${["#5f6f7a", "#6b3f3a"][k]}" stroke="${INK}" stroke-width="1.4"/><path d="M${x + w * 0.47} ${y + a * 0.34} q-${w * 0.1} -${a * 0.16} ${w * 0.02} -${a * 0.26} q${w * 0.16} ${a * 0.02} ${w * 0.07} ${a * 0.26}Z" fill="#f3ead6" stroke="${INK}" stroke-width="1.2"/></g>`;
  h += cuadro(3960, 628, 92, 70, 0) + cuadro(4084, 622, 118, 88, 1);
  h += `<path d="M4110 ${G - 14} L4160 760 M4214 ${G - 14} L4166 760 M4162 ${G - 14} V770" stroke="${INK}" stroke-width="9"/><path d="M4110 ${G - 14} L4160 760 M4214 ${G - 14} L4166 760 M4162 ${G - 14} V770" stroke="#a07a50" stroke-width="6"/>` + cuadro(4096, 786, 134, 104, 1) + `<rect x="4090" y="896" width="146" height="9" fill="#7a5638" stroke="${INK}" stroke-width="1.6"/>`;
  h += titere(ATL({ L: [-24, -56, -34, -60], R: [24, -58, 36, -66], look: -1, extra: `<path d="M36 -68 L54 -84 L56 -82 L38 -64Z" fill="#8a5a32"/><path d="M54 -85 l7 -7 l2 6 l-6 5Z" fill="#b23a2a"/>` }), 4048, G - 14, 1.28, false, "a1") + titere(ATL({ L: [-25, -54, 6, -52], R: [25, -54, -6, -58], animo: "serio", look: 1 }), 4048, G - 14, 1.28, false, "a2");
  h += titere(din({ L: [-24, -56, -14, -46], R: [25, -58, 34, -62], look: 1, stick: 0 }), 3905, G - 14, 1.2, false, "d6") + [...Array(7)].map((_, i) => `<g id="mo${i}" opacity="0"><circle r="8" fill="#e6b422" stroke="${INK}" stroke-width="1.6"/><text y="4" text-anchor="middle" font-family="Lilita" font-size="11" fill="${INK}">$</text></g>`).join("");
  // ---- el Golfo
  h += P([[4460, G - 2], [4540, 1070], [4700, 1190], [4900, 1160], [5030, 1050], [5080, G - 2]], "#6f969e", 2.4, 3, 40) + `<path d="${rough([[4462, G], [5078, G]], false, 3, 24)}" stroke="#eef5f2" stroke-width="4" fill="none"/><g id="barco">${P([[-60, -14], [60, -14], [46, 10], [-46, 10]], "#a0603c", 2, 1, 20)}<rect x="-26" y="-36" width="50" height="22" fill="#f3ead6" stroke="${INK}" stroke-width="1.8"/><rect x="0" y="-58" width="13" height="22" fill="#b23a2a" stroke="${INK}" stroke-width="1.8"/></g>` + [[4650, 1100], [4800, 1130], [4920, 1080]].map(([x, y]) => `<path d="M${x} ${y} q16 -14 32 0 q-16 14 -32 0Z M${x} ${y} l-11 -8 v16Z" fill="#e0a05a" stroke="${INK}" stroke-width="1.5"/>`).join("");
  // ---- NUEVA YORK
  h += `<rect x="5080" y="${G}" width="${X1 - 5080}" height="30" fill="#8f8a80"/>`;
  [[5050, 380], [5130, 520], [5800, 470], [5900, 610], [6010, 400], [6120, 540], [6260, 360], [6390, 500], [6530, 420]].forEach(([x, a], i) => { h += `<rect x="${x}" y="${G - a}" width="${84 + (i % 3) * 16}" height="${a}" fill="${i % 2 ? "#b9b7a6" : "#c5c1ab"}" stroke="#8f8b7a" stroke-width="1.6"/>`; for (let r = 0; r < a / 46 - 1; r++) for (let c = 0; c < 3; c++) h += `<rect x="${x + 14 + c * 24}" y="${G - a + 18 + r * 46}" width="12" height="20" fill="#9a9886"/>`; });
  h += `<path d="M5905 ${G - 610} L5925 ${G - 720} L5945 ${G - 740} V${G - 820} L5950 ${G - 740} L5972 ${G - 720} L5990 ${G - 610}Z" fill="#b9b7a6" stroke="#8f8b7a" stroke-width="1.6"/>`;
  h += P([[5190, 420], [5790, 420], [5790, G], [5190, G]], "#a5583c", 2.6, 1.6, 50); for (let r = 0; r < 14; r++) for (let c = 0; c < 15; c++) if (r < 3 || c < 1 || c > 13) h += `<rect x="${5196 + c * 40 + (r % 2) * 14}" y="${428 + r * 40}" width="26" height="12" fill="#bd6e4e" opacity=".55"/>`;
  h += P([[5172, 400], [5808, 400], [5808, 424], [5172, 424]], "#cbbd9f", 2.2, 1.2, 50) + `<rect x="5320" y="448" width="340" height="60" fill="#efe3c4" stroke="${INK}" stroke-width="2.4"/><text x="5490" y="492" text-anchor="middle" font-family="Rye" font-size="38" fill="${INK}">NUEVA YORK</text>`;
  h += P([[5226, 540], [5754, 540], [5754, G - 4], [5226, G - 4]], "#d8c7a0", 2.4, 1.4, 50) + `<rect x="5229" y="543" width="522" height="26" fill="#2a1d15" opacity=".16"/>` + [...Array(17)].map((_, i) => `<path d="M${5244 + i * 31} 572 V${G - 60}" stroke="#bfa877" stroke-width="5" opacity=".45"/>`).join("") + `<rect x="5229" y="${G - 58}" width="522" height="54" fill="#8a6242" stroke="${INK}" stroke-width="1.8"/><rect x="5229" y="${G - 12}" width="522" height="10" fill="#5b4030"/>`;
  h += ventana("v4", 5258, 590, 224, 218, "Foto: Robert Ripley, Wikimedia", "ripley", 13.5);
  // sus rarezas: repisa con máscara, estatuilla, calavera de cabra y globo
  h += `<rect x="5540" y="678" width="196" height="9" fill="#6a4a30" stroke="${INK}" stroke-width="1.8"/><path d="M5552 678 V636 Q5572 612 5592 636 V678Z" fill="#b0683f" stroke="${INK}" stroke-width="1.8"/><circle cx="5565" cy="645" r="4.500" fill="${INK}"/><circle cx="5579" cy="645" r="4.500" fill="${INK}"/><rect x="5562" y="658" width="20" height="9" fill="#f3ead6" stroke="${INK}" stroke-width="1.2"/><path d="M5616 678 l4 -40 q9 -22 18 0 l4 40Z" fill="#6f8650" stroke="${INK}" stroke-width="1.8"/><circle cx="5629" cy="622" r="9" fill="#6f8650" stroke="${INK}" stroke-width="1.8"/><circle cx="5698" cy="642" r="25" fill="#6f969e" stroke="${INK}" stroke-width="2"/><path d="M5682 630 q14 -10 20 4 q-4 14 -16 12Z M5704 648 q12 -4 12 6 q-6 8 -12 2Z" fill="#a3b08a"/><path d="M5684 678 h28 M5698 667 v11" stroke="${INK}" stroke-width="4"/>`;
  h += titere(RIP({ L: [-24, -58, -33, -72], R: [23, -56, 31, -62], look: 0.4, extra: `<circle cx="-34" cy="-80" r="7.500" fill="#b23a2a"/><path d="M-41 -82 h14 v4 h-14Z" fill="#fffaf0"/>` }), 5560, G - 8, 1.3, false, "r1") + titere(RIP({ L: [-24, -56, -14, -46], R: [26, -62, 16, -86], animo: "triste", look: -1, extra: `<path d="M13 -99 q8 -3 9 8 q0 12 -7 17 l-5 -4 q6 -10 3 -21Z" fill="#e6b422"/>` }), 5560, G - 8, 1.3, false, "r2");
  h += P([[5608, 922], [5742, 922], [5742, G - 8], [5608, G - 8]], "#7b5a44", 2.4, 1.2, 40) + `<rect x="5598" y="912" width="150" height="13" fill="#9a7448" stroke="${INK}" stroke-width="2"/><rect x="5622" y="938" width="106" height="22" fill="none" stroke="#4b3424" stroke-width="3"/><g id="tel"><path d="M5664 912 l7 -20 h28 l7 20Z" fill="#e6b422" stroke="${INK}" stroke-width="1.8"/><circle cx="5685" cy="901" r="6" fill="#fff0b0" stroke="${INK}" stroke-width="1.4"/><path id="tubo" d="M5658 884 q27 -15 54 0 l-6 9 q-21 -9 -42 0Z" fill="#e6b422" stroke="${INK}" stroke-width="1.8"/></g>`;
  // ---- notas a mano (la prueba)
  h += nota("c0", 1850, 830, 2352, 1010, "aquí bota la basura", 66) + nota("c1", 1810, 2020, 2160, 2330, "y aquí viene el volcán", 66);
  h += nota("c2", 2130, 1366, 2300, 1296, "¿una mina vieja?", 38) + nota("c12", 2250, 560, 2396, 985, "México, 1943", 52) + nota("c13", 3978, 800, 4046, 846, "Dr. Atl", 36) + nota("c3", 2440, 852, 2410, 1012, "nunca se llena", 26);
  h += nota("c4", 2362, 806, 2400, 960, "calorcito", 28) + nota("c5", 1960, 1790, 2360, 1930, "roca derretida", 64);
  h += nota("c6", 2200, 640, 2380, 930, "20 de febrero, 4 de la tarde", 32) + nota("c7", 2440, 560, 2420, 772, "50 metros", 52);
  h += nota("c8", 500, 1037, 850, 940, "aquí abajo quedó el pueblo", 36) + nota("c9", 5548, 748, 5690, 886, "su teléfono de oro", 25);
  h += nota("c10", 3762, 1052, 3952, 925, `7, 100 o 500…</text><text x="3762" y="1082" font-family="Caveat" font-size="30" fill="#3a2a20" stroke="#f6eedb" stroke-width="7" paint-order="stroke">según quién lo cuente`, 30) + nota("c11", 2720, 250, 2440, 470, "424 metros", 104);
  return h;
}

// ================= 2. LOS MOMENTOS (atados a palabras) =================
const M = {};
function momentos() {
  M.resulta = W("resulta"); M.volcan = W("volcan", 1); M.hay = W("hueco", 2); M.mina = W("mina"); M.echa = W("echa"); M.llena = W("llena"); M.calor = W("calorcito"); M.piedras = W("piedras");
  M.magma = W("magma"); M.truena = W("truena"); M.hincha = W("hincha"); M.humo = W("humo"); M.cerro = W("cerro"); M.metros = W("metros"); M.traga = W("traga"); M.lava = W("lava"); M.deja = W("deja"); M.igl = W("iglesia");
  M.clava = W("clava"); M.este = W("este"); M.comprar = W("comprar"); M.gana = W("gana"); M.pesos = W("pesos"); M.pintor = W("pintor", 2); M.precio = W("precio"); M.aun = W("aunque", 2);
  M.notas = [[M.resulta + 0.5, S[1] + 0.1], [M.volcan - 0.1, S[1] + 0.1], [M.mina - 0.25, S[2] - 0.35], [M.llena - 0.7, S[3] - 0.1], [M.calor - 0.1, M.piedras - 0.3], [M.magma - 1.1, S[5] + 0.1], [M.hincha + 0.95, S[6] - 0.05], [M.cerro + 0.3, S[7] - 0.2], [M.deja + 0.9, S[8] - 0.1], [S[9] + 1.7, S[10] - 0.2], [M.pesos - 1.0, S[11] - 0.2], [M.aun + 0.5, FIN + 9], [S[1] + 0.3, M.mina - 0.5], [S[10] + 0.4, S[11] - 0.2]];
}
const alto = (t) => (t < M.humo - 0.2 ? 0 : t < S[7] ? lerp(16, 226, eIO(pr(t, S[6] - 0.9, M.cerro + 0.5))) : lerp(226, 520, eIO(pr(t, S[7] + 2.5, S[8] - 0.2))));
const frente = (t) => lerp(lerp(1900, 1580, pr(t, S[7] - 0.3, M.lava - 0.3)), 120, eIO(pr(t, M.lava - 0.4, M.deja + 0.4)));
const lavaY = (x) => G - 132 - 22 * Math.sin(x * 0.021) - 14 * Math.sin(x * 0.053 + 1) - 7 * Math.sin(x * 0.13);

// ================= 3. LAS PARADAS: una por frase =================
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
const viaje = (A, B, k, z = 0.5) => { const c = L3(A, B, k); c[2] *= 1 + z * Math.sin(Math.PI * k); return c; };
const CAMS = [
  (t) => L3(L3([2306, 900, 176], [2370, 960, 440], eIO(pr(t, 0.25, M.resulta - 0.1))), [2400, 1690, 1300], eIO(pr(t, M.resulta - 0.1, M.volcan + 0.35))),   // la cara → el hueco → lo que hay debajo
  (t) => L3([2330, 850, 860], [2390, 1110, 640], eIO(pr(t, M.hay, M.hay + 1.8))),                    // la milpa → el hueco y la mina imaginada
  (t) => L3([2330, 915, 250], [2390, 1030, 470], eIO(pr(t, M.echa + 0.9, M.echa + 2.4))),            // su cara → la basura cae
  (t) => L3([2425, 935, 330], [2405, 1180, 480], eIO(pr(t, M.calor + 0.9, M.piedras - 0.1))),        // los niños → las piedras
  (t) => L3([2400, 1420, 640], [2400, 2230, 1240], eIO(pr(t, S[4] + 0.2, M.magma - 0.5))),           // baja hasta el magma
  (t) => L3([2590, 905, 240], [2470, 850, 700], eIO(pr(t, M.truena + 0.3, M.humo - 0.1))),           // su susto → la tierra echa humo
  (t) => [2255, 800, 830],                                                                         // el cerro y la foto
  (t) => L3(L3([1170, 850, 640], [960, 780, 1080], eIO(pr(t, S[7] + 0.7, M.lava + 0.3))), [690, 700, 700], eIO(pr(t, M.deja - 0.2, M.deja + 1))),  // la gente se va → la lava → la iglesia
  (t) => L3([3316, 900, 270], [3150, 810, 640], eIO(pr(t, M.clava - 0.7, M.clava + 0.5))),           // Dionisio → su letrero
  (t) => L3([5554, 890, 290], [5490, 800, 610], eIO(pr(t, S[9] + 1.1, S[9] + 2.3))),                 // Ripley → su oficina
  (t) => L3([3940, 790, 700], [3965, 895, 440], eIO(pr(t, M.pesos - 1.4, M.pesos - 0.5))),           // la cabaña → la compra
  (t) => { const a = viaje([5575, 895, 300], [4048, 885, 270], eIO(pr(t, M.pintor - 0.9, M.pintor + 0.5)), 1.6); return L3(a, [2790, 640, 1800], eIO(pr(t, M.aun - 0.35, M.aun + 1.2))); },   // Ripley → el pintor → el volcán entero
];
const ANTES = 0.75, DESPUES = 0.5, SALE = { 1: 0.3, 3: 0.35, 5: 0.4, 6: 0.35, 7: 0.4, 8: 0.6, 9: 0.22, 10: 0.45, 11: 0.5 }, sale = (i) => SALE[i] ?? ANTES, llega = (i) => (i === 9 ? 0.85 : SALE[i] ? 0.55 : DESPUES);   // lo fuerte es la última palabra: la cámara espera a que se vea
function camara(t) {
  let i = 0; for (let j = 0; j < S.length; j++) if (t >= S[j] - sale(j)) i = j;
  const nx = i + 1 < S.length ? S[i + 1] : FIN; const cur = CAMS[i](t); cur[2] *= 1 - 0.05 * pr(t, S[i], nx);
  if (i === 0) return cur;
  const k = eIO(pr(t, S[i] - sale(i), S[i] + llega(i))); if (k >= 1) return cur;
  const pv = CAMS[i - 1](t); pv[2] *= 1 - 0.05 * pr(t, S[i - 1], S[i]); const c = L3(pv, cur, k); c[2] *= 1 + Math.min(0.9, Math.abs(cur[0] - pv[0]) / 1500) * Math.sin(Math.PI * k); return c;
}
