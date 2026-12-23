// ================= títeres de papel =================
// ánimo: feliz | triste | serio | o ; up = brazo arriba (para enseñar la tapa)
function cuerpo(o) {
  const s = o.skin || "#c98f62", sh = o.shirt, pa = o.pants || "#3d4a5c";
  let h = o.stick === 0 ? "" : `<rect x="-3.5" y="-8" width="7" height="${o.stick ?? 26}" rx="3" fill="#8a5a32"/>`;
  h += o.falda ? `<path d="M-12 -42 L-17 -10 L17 -10 L12 -42Z" fill="${pa}"/><path d="M-9 -10 h5 v9 h-5Z M4 -10 h5 v9 h-5Z" fill="${s}"/>` : `<path d="M-11 -40 L-12 -2 L-4 -2 L-2 -38Z M2 -38 L4 -2 L12 -2 L11 -40Z" fill="${pa}"/>`;
  h += `<path d="M-13 -2 h10 v4 h-12Z M4 -2 h10 l3 4 h-13Z" fill="#3a2a20"/>`;
  h += `<path d="M-14 -38 Q-17 -58 -11 -70 Q0 -75 11 -70 Q17 -58 14 -38Z" fill="${sh}"/>`;
  if (o.ropa) h += o.ropa;
  if (o.up) h += `<path d="M7 -69 Q18 -64 27 -80 L32 -76 Q22 -56 6 -59Z" fill="${sh}"/><circle cx="30" cy="-81" r="4" fill="${s}"/>`;
  else h += `<path d="M8 -68 Q20 -60 24 -48 L19 -46 Q15 -56 6 -60Z" fill="${sh}"/><circle cx="22" cy="-47" r="3.8" fill="${s}"/>`;
  h += `<rect x="-3.5" y="-77" width="7" height="8" fill="${s}"/><path d="M-12 -88 Q-12 -102 0 -102 Q13 -102 13 -88 Q13 -76 0 -75 Q-12 -76 -12 -88Z" fill="${s}"/><path d="M12 -91 q5 3 0 6Z" fill="${s}"/>`;
  if (o.hair) h += o.hair;
  h += `<circle cx="6" cy="-91" r="1.8" fill="#1f1622"/><circle cx="-2" cy="-91" r="1.8" fill="#1f1622"/><circle cx="-5" cy="-84" r="2.4" fill="#e0866e" opacity=".5"/>`;
  const a = o.animo || "feliz";
  h += a === "feliz" ? `<path d="M-2 -84 Q3 -76 9 -84 Q3 -81.500 -2 -84Z" fill="#8a2a2a"/>` : a === "triste" ? `<path d="M-1 -80 Q3 -85 8 -80 Q3 -82 -1 -80Z" fill="#8a2a2a"/><path d="M-5 -96 L0 -98 L0 -97Z M9 -96 L4 -98 L4 -97Z" fill="#1f1622"/>` : a === "o" ? `<ellipse cx="3" cy="-81" rx="2.8" ry="3.400" fill="#6b2323"/>` : `<rect x="-1" y="-82.500" width="8" height="1.4" fill="#8a2a2a"/>`;
  if (o.hat) h += o.hat;
  return h;
}
const titere = (o, x, y, sc, flip, id) => { const b = cuerpo(o); return `<g ${id ? `id="${id}"` : ""} transform="translate(${x} ${y})"><g transform="scale(${sc * (flip ? -1 : 1)} ${sc})"><g class="shd" transform="translate(3 4)">${b}</g><g class="brd">${b}</g><g class="top">${b}</g></g></g>`; };
function nota(id, x, y, ax, ay, txt, fs) { const mx = (x + ax) / 2 + (ay - y) * 0.15, my = (y + ay) / 2; return `<g id="${id}" opacity="0"><path d="M${x + fs * 0.6} ${y + fs * 0.25}Q${f1(mx)} ${f1(my)} ${ax} ${ay}" fill="none" stroke="${INK}" stroke-width="${f1(fs * 0.06)}" stroke-linecap="round"/><circle cx="${ax}" cy="${ay}" r="${f1(fs * 0.12)}" fill="${INK}"/><text x="${x}" y="${y}" font-family="Caveat" font-size="${fs}" fill="${INK}" stroke="#f6eedb" stroke-width="${f1(fs * 0.22)}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`; }
const IMG = {}, CUADROS = {}; Object.entries(CLIPS).forEach(([k, n]) => { CUADROS[k] = []; for (let i = 1; i <= n; i++) { const im = new Image(); im.src = `clips/${k}/${String(i).padStart(3, "0")}.jpg`; CUADROS[k].push(im); } });
// LO REAL: siempre por una ventana del mundo, con la fuente chiquita debajo
function ventana(id, x, y, w, h, fuente) {
  return `<g><rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" fill="#6a4a30" stroke="${INK}" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5b7480"/><path d="M${x + w * 0.1} ${y + h} L${x + w * 0.4} ${y} H${x + w * 0.55} L${x + w * 0.25} ${y + h}Z" fill="#8fa9b0" opacity=".6"/>` +
    `<image id="${id}-img" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" opacity="0"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="2"/><rect x="${x - 20}" y="${y + h + 12}" width="${w + 40}" height="10" fill="#8a6242" stroke="${INK}" stroke-width="1.6"/>` +
    `<text id="${id}-f" x="${x}" y="${y + h + 22 + w * 0.05}" font-family="Lilita" font-size="${f1(w * 0.042)}" fill="${INK}" opacity="0">${fuente}</text></g>`;
}
function verClip(id, k, t, a, b) { const fr = CUADROS[k] || [], el = $(id + "-img"), on = t >= a && t <= b && fr.length; const v = on ? Math.min(pr(t, a, a + 0.2), 1 - pr(t, b - 0.2, b)) : 0; el.setAttribute("opacity", f1(v * 100) / 100); $(id + "-f").setAttribute("opacity", v * 0.8); if (!on) return; const im = fr[Math.min(fr.length - 1, Math.max(0, Math.floor((t - a) * 30)))]; if (el.getAttribute("href") !== im.src) el.setAttribute("href", im.src); }

// ================= 1. EL MUNDO: Filipinas en corte (canal · casita · barrio · fábrica · diario · oficinas · calle · corte) … el Pacífico … Chile =================
const G = 1000;
// la tapa de gaseosa: 21 dientes, por dentro se lee el número
function tapa(r, txt, oro) { const p = []; for (let i = 0; i < 42; i++) { const a = (i / 42) * Math.PI * 2, q = r * (i % 2 ? 1 : 0.9); p.push(`${f1(Math.cos(a) * q)} ${f1(Math.sin(a) * q)}`); } return `<path d="M${p.join("L")}Z" fill="${oro ? "#e6b422" : "#b9402f"}" stroke="${INK}" stroke-width="${f1(r * 0.06)}"/><circle r="${f1(r * 0.76)}" fill="${oro ? "#ffe9a0" : "#f3ead6"}" stroke="${INK}" stroke-width="${f1(r * 0.04)}"/>` + (txt ? `<text y="${f1(r * 0.24)}" text-anchor="middle" font-family="Lilita" font-size="${f1(r * 0.68)}" fill="#1f1622">${txt}</text>` : ""); }
const tapaMini = (x, y, r, c) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="1"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.62)}" fill="#f3ead6"/>`;
const botella = (s = 1, llena = 1) => `<g transform="scale(${s})"><path d="M-9 0 V-30 Q-9 -40 -4 -46 V-60 H4 V-46 Q9 -40 9 -30 V0Z" fill="${llena ? "#5a3423" : "#cfdcd6"}" stroke="${INK}" stroke-width="1.6"/><rect x="-9" y="-28" width="18" height="15" fill="#f3ead6"/><circle cx="0" cy="-20.500" r="6" fill="#2f5fa8"/><path d="M-6 -20.500 A6 6 0 0 1 6 -20.500Z" fill="#c23b2c"/><path d="M-6 -28 V-36" stroke="#fff" stroke-width="1.6" opacity=".6"/></g>`;
const logo = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#f7f1e2" stroke="${INK}" stroke-width="2"/><path d="M${-r * 0.94} ${-r * 0.2} A${r * 0.94} ${r * 0.94} 0 0 1 ${r * 0.94} ${-r * 0.2} Q${r * 0.3} ${r * 0.1} 0 ${-r * 0.15} T${-r * 0.94} ${-r * 0.2}Z" fill="#c23b2c"/><path d="M${-r * 0.94} ${r * 0.2} A${r * 0.94} ${r * 0.94} 0 0 0 ${r * 0.94} ${r * 0.2} Q${r * 0.3} ${r * 0.5} 0 ${r * 0.25} T${-r * 0.94} ${r * 0.2}Z" fill="#2f5fa8"/></g>`;
function nube(x, y, s) { const b = [[-60, 0, 38], [-20, -22, 46], [30, -14, 40], [66, 4, 30], [0, 6, 40]]; return `<g transform="translate(${x} ${y}) scale(${s})">` + b.map(([a, c, r]) => `<ellipse cx="${a + 4}" cy="${c + 10}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#cfd3c6"/>`).join("") + b.map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#f8f2e1"/>`).join("") + `</g>`; }
function palmera(x, y, s, f = 0) { const q = [[-70, 6], [-58, -26], [-22, -48], [24, -46], [60, -22], [70, 8]]; return `<g transform="translate(${x} ${y}) scale(${f ? -s : s} ${s})"><path d="M-7 0 Q-2 -90 18 -176 L27 -174 Q12 -88 9 0Z" fill="#8a6a48" stroke="${INK}" stroke-width="1.6"/>${[-30, -60, -90, -120, -150].map((k) => `<path d="M${-3 - k * 0.06} ${k} l13 3" stroke="${INK}" stroke-width="1.2"/>`).join("")}<g transform="translate(22 -176)">${q.map(([a, b]) => `<path d="M0 0 Q${a * 0.5} ${b - 26} ${a} ${b} Q${a * 0.5} ${b - 6} 0 0Z" fill="#6f8650" stroke="${INK}" stroke-width="1.3"/>`).join("")}<circle cx="-4" cy="7" r="7" fill="#7a5a34"/><circle cx="8" cy="8" r="7" fill="#6a4a2a"/></g></g>`; }
const PELO_M = `<path d="M-14 -72 Q-18 -106 0 -107 Q18 -106 14 -88 Q8 -99 -2 -99 Q-9 -97 -10 -86 L-9 -70Z" fill="#2a1c18"/>`;
const PELO_H = `<path d="M-13 -89 Q-14 -107 1 -107 Q15 -106 13 -93 Q6 -100 -4 -98 Q-9 -96 -10 -88Z" fill="#231815"/>`;
const PELO_N = `<path d="M-13 -88 Q-15 -108 0 -108 Q15 -107 13 -92 L9 -97 L4 -94 L-1 -98 L-6 -94 L-10 -88Z" fill="#231815"/>`;
const PELO_C = `<path d="M-13 -86 Q-13 -98 -7 -100 Q-10 -90 -10 -84Z M13 -92 Q12 -99 8 -101 Q11 -96 12 -90Z" fill="#8b857c"/>`;
const CORBATA = (c) => `<path d="M-5 -71 L0 -62 L5 -71 L0 -73Z" fill="#f7f1e2"/><path d="M-1.500 -66 L2.500 -66 L3.500 -48 L0.500 -44 L-2.500 -48Z" fill="${c}"/>`;
const TOGA = `<path d="M-6 -71 L0 -52 L6 -71Z" fill="#f7f1e2"/>`;
const LENTES = `<path d="M-6 -95 h7 v7 h-7Z M3 -95 h7 v7 h-7Z" fill="#e9f1ee" opacity=".65"/>`;
// casita de madera en corte, sobre pilotes
function casita(x, w, piso, alto, techo, pared) {
  const t = piso - alto; let h = [x + 14, x + w / 2 - 6, x + w - 26].map((a) => `<rect x="${a}" y="${piso}" width="12" height="${G - piso}" fill="#6a4a30" stroke="${INK}" stroke-width="1.6"/>`).join("");
  h += P([[x, t], [x + w, t], [x + w, piso], [x, piso]], pared, 2.2, 1.6, 40);
  for (let a = x + 22; a < x + w - 6; a += 26) h += `<path d="M${a} ${t + 4} V${piso - 4}" stroke="#8a6a48" stroke-width="1.3" opacity=".55"/>`;
  h += `<rect x="${x + 3}" y="${t + 3}" width="${w - 6}" height="26" fill="#5b4030" opacity=".28"/>`;
  h += P([[x - 34, t + 8], [x + w * 0.5, t - w * 0.3], [x + w + 34, t + 8]], techo, 2.4, 2, 34);
  for (let i = 1; i < 6; i++) { const k = i / 6; h += `<path d="M${f1(lerp(x - 34, x + w * 0.5, k))} ${f1(lerp(t + 8, t - w * 0.3, k))} L${f1(lerp(x + 10, x + w * 0.5, k))} ${t + 6} M${f1(lerp(x + w + 34, x + w * 0.5, k))} ${f1(lerp(t + 8, t - w * 0.3, k))} L${f1(lerp(x + w - 10, x + w * 0.5, k))} ${t + 6}" stroke="${INK}" stroke-width="1" opacity=".35"/>`; }
  return h + P([[x - 10, piso], [x + w + 10, piso], [x + w + 10, piso + 12], [x - 10, piso + 12]], "#7a5638", 2, 1.2, 40);
}
function edificio(x, w, y0, col, borde) { return P([[x, y0], [x + w, y0], [x + w, G], [x, G]], col, 2.4, 1.6, 50) + `<path d="M${x + w - 26} ${y0 + 4} H${x + w - 3} V${G - 3} H${x + w - 26}Z" fill="#3a2a20" opacity=".13"/>` + P([[x - 14, y0 - 16], [x + w + 14, y0 - 16], [x + w + 14, y0 + 6], [x - 14, y0 + 6]], borde, 2.2, 1.2, 50); }
const sala = (x, y, w, h, col) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, 2, 1.4, 40) + `<rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="20" fill="#3a2a20" opacity=".14"/><path d="M${x + w / 2} ${y} v16" stroke="${INK}" stroke-width="2"/><circle cx="${x + w / 2}" cy="${y + 30}" r="70" fill="url(#glow)" opacity=".7"/><path d="M${x + w / 2 - 16} ${y + 28} q16 -20 32 0Z" fill="#a0603c" stroke="${INK}" stroke-width="1.5"/>`;
const letrero = (x, y, w, h, txt, fs, col = INK) => `<g><path d="${rough([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, 1.4, 30)}" fill="#efe3c4" stroke="${INK}" stroke-width="2.2"/><text x="${x + w / 2}" y="${y + h / 2 + fs * 0.35}" text-anchor="middle" font-family="Rye" font-size="${fs}" fill="${col}">${txt}</text></g>`;
const calendario = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-42" y="-36" width="84" height="72" rx="4" fill="#fbf7ee" stroke="${INK}" stroke-width="2"/><rect x="-42" y="-36" width="84" height="20" rx="4" fill="#b23a2a" stroke="${INK}" stroke-width="2"/><circle cx="-24" cy="-37" r="4" fill="${INK}"/><circle cx="24" cy="-37" r="4" fill="${INK}"/><text id="${id}" x="0" y="21" text-anchor="middle" font-family="Lilita" font-size="34" fill="${INK}"></text></g>`;
const camion = (i) => `<g><path d="M-74 -62 H22 V-12 H-74Z" fill="#f3ead6" stroke="${INK}" stroke-width="2"/><path d="M-74 -30 H22 V-12 H-74Z" fill="#2f5fa8"/><path d="M22 -46 H50 L68 -28 V-12 H22Z" fill="#c23b2c" stroke="${INK}" stroke-width="2"/><path d="M30 -40 H47 L58 -27 H30Z" fill="#5b7480"/>${logo(-26, -44, 13)}<circle cx="-48" cy="-9" r="10" fill="#2f2622"/><circle cx="-48" cy="-9" r="4" fill="#a9a294"/><circle cx="44" cy="-9" r="10" fill="#2f2622"/><circle cx="44" cy="-9" r="4" fill="#a9a294"/></g>`;
const fuego = `<path d="M-46 0 Q-58 -34 -36 -52 Q-36 -34 -24 -30 Q-26 -66 0 -92 Q0 -58 16 -46 Q22 -58 20 -70 Q46 -40 34 0Z" fill="#e2702c" stroke="${INK}" stroke-width="1.6"/><path d="M-26 0 Q-32 -22 -18 -32 Q-14 -18 -6 -20 Q-6 -42 4 -54 Q8 -30 20 -22 Q24 -10 18 0Z" fill="#ffc94a"/>`;
// 32 camiones: «más de treinta»
const CAM = []; [[13, 868, 0.34, 58, 4262], [11, 926, 0.46, 72, 4250], [8, 1000, 0.68, 102, 4260]].forEach(([n, y, s, d, x0]) => { for (let i = 0; i < n; i++) CAM.push([x0 + i * d, y, s]); });
const VELAS = [0, 1, 2, 3, 4].map((i) => 5106 + i * 46);
const VEC = [[1010, 220], [1290, 220], [1570, 220]];          // tres casitas del barrio
const GENTE = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) GENTE.push([950 + i * 104 + r * 50, 716 + r * 62 - 26 * Math.sin(i * 0.7), 0.62 + r * 0.12]);
const BASE = { x: 2230, y: 1075, w: 640, h: 420 };             // el depósito debajo de la fábrica, donde caen las 800.000
const MONTON = []; for (let i = 0; i < 1240; i++) { const f = i / 1240; MONTON.push([BASE.x + 14 + rn() * (BASE.w - 28), BASE.y + BASE.h - 10 - f * (BASE.h - 40) + (rn() - 0.5) * 26, 8 + rn() * 5, ["#b9402f", "#2f5fa8", "#c9812f", "#6f8650"][Math.floor(rn() * 4)]]); }
const XC = 6500;                                               // Chile

function build() {
  let h = "";
  const X0 = -1500, X1 = 7900, AN = X1 - X0;
  h += `<rect x="${X0}" y="-1600" width="${AN}" height="2700" fill="url(#sky)"/><rect id="tarde" x="${X0}" y="-1600" width="${AN}" height="2700" fill="#6b3b2c" opacity="0"/><circle cx="250" cy="120" r="72" fill="#f7ecc6" opacity=".9"/>`;
  for (let i = 0; i < 22; i++) h += nube(X0 + 200 + i * 410 + (i % 3) * 60, 60 + ((i * 173) % 430), 0.75 + (i % 4) * 0.18);
  for (let i = 0; i < 9; i++) { const x = -900 + i * 640, y = 300 + (i % 3) * 70; h += `<path d="M${x} ${y} q8 -7 16 0 q8 -7 16 0 M${x + 50} ${y + 26} q6 -5 12 0 q6 -5 12 0" fill="none" stroke="${INK}" stroke-width="1.8"/>`; }
  // volcán y cerros lejanos, ciudad pálida
  h += P([[-1500, G], [-900, 900], [120, 905], [560, 610], [640, 604], [720, 612], [1180, 900], [2100, 880], [2900, 905], [4100, 870], [5600, 930], [5600, G]], "#bcc6ae", 0, 5, 70);
  for (let i = 0; i < 46; i++) { const x = -1300 + i * 150 + (i % 3) * 20; if (x > 5400) break; const a = 90 + ((i * 97) % 150); h += `<rect x="${x}" y="${G - a - 40}" width="${70 + (i % 4) * 14}" height="${a + 40}" fill="#c3bfa3" opacity=".75"/>${[0, 1, 2].map((k) => `<rect x="${x + 12 + k * 20}" y="${G - a - 20}" width="9" height="12" fill="#a9a78e" opacity=".8"/>`).join("")}`; }
  // ---- la tierra en corte
  h += `<rect x="${X0}" y="${G}" width="${AN}" height="2600" fill="#c9a66b"/>` + P([[X0, 1330], [-300, 1370], [900, 1310], [2000, 1560], [3100, 1540], [3700, 1330], [5200, 1370], [X1, 1320], [X1, 3600], [X0, 3600]], "#b99558", 0, 6, 80) + P([[X0, 1720], [600, 1690], [2400, 1780], [4400, 1700], [X1, 1740], [X1, 3600], [X0, 3600]], "#a8854f", 0, 6, 80) + `<rect x="${X0}" y="${G}" width="${AN}" height="2600" fill="url(#dots)"/>`;
  for (let i = 0; i < 90; i++) { const x = X0 + 60 + i * 102, y = 1100 + ((i * 211) % 560); if (x > BASE.x - 60 && x < BASE.x + BASE.w + 60 && y < 1540) continue; h += i % 4 === 0 ? tapaMini(x, y, 9, ["#b9402f", "#2f5fa8", "#c9812f"][i % 3]) : `<ellipse cx="${x}" cy="${y}" rx="${14 + (i % 5) * 4}" ry="${8 + (i % 3) * 3}" fill="${i % 2 ? "#a48a63" : "#8f8a76"}" stroke="${INK}" stroke-width="1.2"/>`; }
  h += `<rect x="${X0}" y="${G}" width="${AN}" height="34" fill="#6e5236"/><path d="${rough([[X0, G], [X1, G]], false, 3, 40)}" fill="none" stroke="#7f8a55" stroke-width="8"/>`;
  h += `<path d="M-1200 1210 H2190 M2920 1190 H5600" stroke="#7f7a6e" stroke-width="15"/><path d="M-1200 1206 H2190 M2920 1186 H5600" stroke="#aaa594" stroke-width="4"/>`;
  // ---- CANAL 2
  h += edificio(-690, 440, 520, "#d9c7a4", "#8a6242") + `<path d="M-470 504 L-496 250 M-470 504 L-444 250 M-489 430 H-451 M-484 370 H-456 M-479 310 H-461 M-489 430 L-456 370 M-451 430 L-484 370" stroke="${INK}" stroke-width="4" fill="none" transform="translate(0 0)"/><circle cx="-470" cy="245" r="9" fill="#b23a2a" stroke="${INK}" stroke-width="2"/>`;
  h += `<g id="ondas" fill="none" stroke="#b23a2a" stroke-width="5" stroke-linecap="round">${[40, 70, 100].map((r) => `<path d="M${-470 - r * 0.7} ${245 - r * 0.7} A${r} ${r} 0 0 0 ${-470 - r * 0.7} ${245 + r * 0.7} M${-470 + r * 0.7} ${245 - r * 0.7} A${r} ${r} 0 0 1 ${-470 + r * 0.7} ${245 + r * 0.7}"/>`).join("")}</g>`;
  h += letrero(-570, 536, 200, 42, "CANAL 2", 28) + ventana("v1", -625, 606, 310, 206, "Video: anuncio de TV, Filipinas, 1992");
  h += `<g><rect x="-622" y="866" width="304" height="112" fill="#2f2622" stroke="${INK}" stroke-width="2.4"/><text x="-470" y="888" text-anchor="middle" font-family="Lilita" font-size="17" fill="#ffd23f">NÚMERO GANADOR</text>${[0, 1, 2].map((i) => `<rect x="${-604 + i * 94}" y="897" width="80" height="72" rx="6" fill="#fbf7ee"/><text id="dg${i}" x="${-564 + i * 94}" y="956" text-anchor="middle" font-family="Lilita" font-size="64" fill="${INK}">0</text>`).join("")}</g>`;
  h += palmera(-790, G, 1.5) + palmera(-170, G, 1.35, 1) + palmera(-1000, G, 1.2);
  // ---- la valla del premio, detrás de la casita
  h += `<path d="M330 720 V330 M740 720 V330" stroke="#6a4a30" stroke-width="14"/><g><path d="${rough([[210, 130], [860, 130], [860, 420], [210, 420]], true, 2, 50)}" fill="#f3ead6" stroke="${INK}" stroke-width="3.4"/><path d="M212 340 H858 V418 H212Z" fill="#2f5fa8"/><text x="575" y="396" text-anchor="middle" font-family="Rye" font-size="46" fill="#f3ead6">PESOS</text>${logo(300, 210, 50)}<text x="590" y="196" text-anchor="middle" font-family="Rye" font-size="44" fill="#b23a2a">GANA HASTA</text><text id="premio" x="604" y="304" text-anchor="middle" font-family="Lilita" font-size="92" fill="${INK}">0</text></g>`;
  // ---- la casita de la familia
  h += palmera(150, G, 1.25) + casita(300, 480, 940, 250, "#9a7448", "#d8b98a");
  h += `<path d="M640 610 l52 34 l-30 14 l-46 -36Z" fill="#8f9a9c" stroke="${INK}" stroke-width="1.6"/>`;                      // un parche en el techo
  h += `<rect x="326" y="740" width="70" height="56" fill="#b9cfcb" stroke="${INK}" stroke-width="2"/><path d="M361 740 V796 M326 768 H396" stroke="${INK}" stroke-width="2"/><path d="M320 736 q18 30 0 62Z M402 736 q-18 30 0 62Z" fill="#c9684a"/>`;
  h += calendario("cal1", 712, 778, 0.72) + `<path d="M596 690 V716" stroke="${INK}" stroke-width="2"/><circle cx="596" cy="730" r="60" fill="url(#glow)" opacity=".8"/><path d="M580 730 q16 -20 32 0Z" fill="#a0603c" stroke="${INK}" stroke-width="1.5"/><rect x="640" y="846" width="120" height="7" fill="#7a5638" stroke="${INK}" stroke-width="1.4"/><path d="M652 846 v-16 h14 v16Z M672 846 v-22 h10 v22Z" fill="#6f8650" stroke="${INK}" stroke-width="1.3"/><circle cx="702" cy="836" r="10" fill="#c9684a" stroke="${INK}" stroke-width="1.3"/>`;
  h += `<g><rect x="332" y="884" width="92" height="56" fill="#8a6242" stroke="${INK}" stroke-width="2"/><rect x="336" y="818" width="84" height="64" rx="6" fill="#5b4030" stroke="${INK}" stroke-width="2"/><rect x="343" y="825" width="58" height="48" rx="6" fill="#cfe0d8"/><text id="tvn" x="372" y="858" text-anchor="middle" font-family="Lilita" font-size="26" fill="${INK}"></text><circle cx="411" cy="836" r="3" fill="#ffd23f"/><circle cx="411" cy="848" r="3" fill="#ffd23f"/><path d="M372 818 L356 792 M378 818 L398 790" stroke="${INK}" stroke-width="2"/></g>`;
  h += `<rect x="640" y="894" width="126" height="10" fill="#8a6242" stroke="${INK}" stroke-width="1.8"/><path d="M652 904 V940 M752 904 V940" stroke="#6a4a30" stroke-width="7"/>`;
  h += [...Array(10)].map((_, i) => `<g id="bo${i}" opacity="0">${botella(0.62, i % 3 !== 1)}</g>`).join("");
  h += `<g transform="translate(616 940)"><path d="M-18 0 V-34 H18 V0Z" fill="#dfe9e4" opacity=".9" stroke="${INK}" stroke-width="1.8"/><g id="monedas">${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse class="mon" cx="${i % 2 ? 6 : -6}" cy="${-5 - Math.floor(i / 2) * 9}" rx="9" ry="4" fill="#e0b13a" stroke="${INK}" stroke-width="1"/>`).join("")}</g><rect x="-20" y="-39" width="40" height="6" fill="#b23a2a" stroke="${INK}" stroke-width="1.4"/></g>`;
  h += titere({ skin: "#c98f62", shirt: "#d98a3c", pants: "#5d7a8c", hair: PELO_N, stick: 0 }, 586, 940, 0.72, true, "nene1") + titere({ skin: "#c98f62", shirt: "#6f8650", pants: "#b8452e", falda: 1, hair: PELO_M, stick: 0 }, 690, 940, 0.66, true, "nene2");
  h += titere({ skin: "#c08457", shirt: "#c9d2cf", pants: "#4b5a6a", hair: PELO_H, animo: "serio", stick: 16 }, 530, 940, 1.22, false, "isa1") + titere({ skin: "#c08457", shirt: "#c9d2cf", pants: "#4b5a6a", hair: PELO_H, up: 1, stick: 16 }, 530, 940, 1.22, false, "isa2");
  h += titere({ skin: "#d19a6c", shirt: "#c65a6a", pants: "#7a4a6a", falda: 1, hair: PELO_M, up: 1, animo: "o", stick: 16 }, 462, 940, 1.16, false, "mar1") + titere({ skin: "#d19a6c", shirt: "#c65a6a", pants: "#7a4a6a", falda: 1, hair: PELO_M, animo: "triste", up: 1, stick: 16 }, 462, 940, 1.16, false, "mar2") + titere({ skin: "#d19a6c", shirt: "#c65a6a", pants: "#7a4a6a", falda: 1, hair: PELO_M, up: 1, stick: 16 }, 462, 940, 1.16, false, "mar3");
  h += `<g id="tm">${tapa(17, "349")}</g><g id="ti" opacity="0">${tapa(17, "349")}</g>`;
  h += [...Array(16)].map((_, i) => `<g id="bi${i}" opacity="0"><rect x="-17" y="-9" width="34" height="18" rx="2" fill="#a9c08c" stroke="${INK}" stroke-width="1.3"/><circle r="5" fill="#f3ead6" stroke="${INK}" stroke-width=".8"/></g>`).join("");
  // ---- el barrio: gente en la loma y tres casitas
  h += P([[840, G], [900, 760], [1150, 705], [1450, 690], [1800, 730], [1930, G]], "#a7b088", 2, 4, 60);
  h += GENTE.map(([x, y, s], i) => `<g id="ge${i}">${titere({ skin: ["#c98f62", "#b97c50", "#d19a6c"][i % 3], shirt: ["#c65a6a", "#5d86b8", "#d98a3c", "#6f8650", "#f3ead6"][i % 5], hair: i % 2 ? PELO_M : PELO_H, up: 1, stick: 10, animo: i % 3 ? "feliz" : "o" }, 0, 0, s, i % 2 === 1)}<g transform="translate(${(i % 2 ? -34 : 34) * s} ${-94 * s})">${tapa(20 * s, "")}</g></g>`).join("");
  VEC.forEach(([x, w], i) => {
    h += casita(x, w, 950, 176, ["#8f9a9c", "#9a7448", "#a5583c"][i], ["#cfb58c", "#c9c09a", "#d8b98a"][i]) + `<rect x="${x + 18}" y="830" width="42" height="36" fill="#b9cfcb" stroke="${INK}" stroke-width="1.8"/>`;
    h += titere([{ skin: "#b97c50", shirt: "#5d86b8", pants: "#46505c", hair: PELO_C, up: 1, stick: 0 }, { skin: "#d19a6c", shirt: "#f0c14a", pants: "#6a4a7a", falda: 1, hair: PELO_M, up: 1, stick: 0 }, { skin: "#c98f62", shirt: "#6f8650", pants: "#4b5a6a", hair: PELO_N, up: 1, stick: 0 }][i], x + 112, 950, 1.05, false, "vec" + i) + `<g id="tv${i}">${tapa(16, "349")}</g>`;
  });
  h += palmera(1905, G, 1.3, 1);
  // ---- LA FÁBRICA y su depósito
  h += edificio(2140, 820, 540, "#cdbb9a", "#7b5a44") + P([[2160, 524], [2160, 440], [2290, 524], [2290, 440], [2420, 524], [2420, 440], [2550, 524]], "#a5583c", 2.2, 1.4, 40) + `<path d="M2850 524 V300 H2900 V524Z" fill="#a5583c" stroke="${INK}" stroke-width="2.4"/><path d="M2846 320 H2904 M2846 350 H2904" stroke="#f3ead6" stroke-width="8"/>`;
  h += `<g fill="#e9e3d0" opacity=".9">${[0, 1, 2].map((i) => `<circle id="hu${i}" cx="2875" cy="280" r="26"/>`).join("")}</g>`;
  h += letrero(2590, 556, 210, 50, "FÁBRICA", 34) + logo(2850, 582, 30) + ventana("v2", 2190, 570, 330, 218, "Video: ABS-CBN, mayo de 1992");
  // las dos tapas buenas, en su vitrina
  h += `<g><rect x="2590" y="640" width="280" height="138" rx="6" fill="#efe6d2" stroke="${INK}" stroke-width="2.4"/><path d="M2600 758 H2860" stroke="#8a6242" stroke-width="8"/><g id="oro0" transform="translate(2668 706)">${tapa(42, "349", 1)}</g><g id="oro1" transform="translate(2792 706)">${tapa(42, "349", 1)}</g></g>`;
  // la cinta y la prensa
  h += `<rect x="2160" y="832" width="780" height="${G - 836}" fill="#b7a27e"/><rect x="2160" y="832" width="780" height="14" fill="#3a2a20" opacity=".16"/><path d="M2180 958 H2920" stroke="#4b3f38" stroke-width="16" stroke-linecap="round"/>${[...Array(12)].map((_, i) => `<circle cx="${2200 + i * 64}" cy="958" r="7" fill="#a9a294" stroke="${INK}" stroke-width="1.4"/>`).join("")}`;
  h += [...Array(12)].map((_, i) => `<g id="ci${i}">${tapa(19, "349")}</g>`).join("");
  h += `<g id="prensa"><path d="M2505 846 h90 v36 h-90Z" fill="#7f8c91" stroke="${INK}" stroke-width="2"/><rect x="2532" y="882" width="36" height="26" fill="#5b6e74" stroke="${INK}" stroke-width="2"/></g>`;
  h += titere({ skin: "#c98f62", shirt: "#5d86b8", pants: "#46505c", hair: PELO_H, animo: "serio", stick: 0, hat: `<path d="M-13 -93 Q-12 -107 1 -107 Q14 -107 14 -93 L20 -92 L20 -90 L-13 -91Z" fill="#c23b2c"/>` }, 2232, G, 1.1, false, "obr");
  const B = BASE; h += P([[B.x, B.y], [B.x + B.w, B.y], [B.x + B.w, B.y + B.h], [B.x, B.y + B.h]], "#5b4636", 3, 2, 60) + `<path d="M${B.x + 290} ${G - 34} h60 v${B.y - G + 40} h-60Z" fill="#4b3a2e" stroke="${INK}" stroke-width="2"/>`;
  h += `<clipPath id="depo"><rect x="${B.x + 3}" y="${B.y + 3}" width="${B.w - 6}" height="${B.h - 6}"/></clipPath><g clip-path="url(#depo)">${[...Array(31)].map((_, i) => `<g id="mo${i}" opacity="0">${MONTON.slice(i * 40, i * 40 + 40).map((m) => tapaMini(...m)).join("")}</g>`).join("")}</g>`;
  h += [...Array(10)].map((_, i) => `<g id="ca${i}" opacity="0">${tapa(12, "")}</g>`).join("");
  h += `<g id="caja"><rect x="${B.x + 110}" y="${B.y + 26}" width="420" height="96" rx="8" fill="#2f2622" stroke="#f3ead6" stroke-width="4"/><text id="cont" x="${B.x + 320}" y="${B.y + 98}" text-anchor="middle" font-family="Lilita" font-size="74" fill="#ffd23f">0</text></g>`;
  // ---- EL DIARIO
  h += edificio(3080, 420, 546, "#c9c6ae", "#5b6e74") + letrero(3180, 562, 220, 42, "EL DIARIO", 30) + ventana("v3", 3125, 624, 330, 200, "Video: ABS-CBN, 26 de mayo de 1992");
  h += `<g transform="translate(3420 ${G})">${titere({ skin: "#c98f62", shirt: "#d98a3c", pants: "#46505c", hair: PELO_N, up: 1, stick: 0, animo: "o" }, 0, 0, 0.95, true)}<g transform="translate(-42 -100) rotate(-6)"><rect x="-34" y="-26" width="58" height="44" fill="#fbf7ee" stroke="${INK}" stroke-width="1.8"/><text x="-5" y="8" text-anchor="middle" font-family="Lilita" font-size="25" fill="#b23a2a">134</text><path d="M-28 -17 H18" stroke="${INK}" stroke-width="3"/></g></g>`;
  h += titere({ skin: "#d19a6c", shirt: "#c65a6a", pants: "#7a4a6a", falda: 1, hair: PELO_M, animo: "triste", stick: 0 }, 3190, G, 1.02, false) + titere({ skin: "#c08457", shirt: "#c9d2cf", pants: "#4b5a6a", hair: PELO_H, animo: "triste", stick: 0 }, 3262, G, 1.05, false);
  h += palmera(3560, G, 1.2);
  // ---- OFICINAS
  h += edificio(3640, 470, 500, "#aebbb8", "#2f5fa8") + logo(3710, 544, 26) + `<text x="3905" y="563" text-anchor="middle" font-family="Rye" font-size="40" fill="${INK}">OFICINAS</text>` + ventana("v4", 3690, 590, 320, 184, "Video: noticiero, mayo de 1992");
  h += sala(3662, 838, 426, 160, "#dccfae") + `<path d="M3940 948 H4070 V998 H3940Z" fill="#7b5a44" stroke="${INK}" stroke-width="2"/>`;
  h += titere({ skin: "#e6b58c", shirt: "#3f4a5c", pants: "#2f3947", hair: PELO_C, animo: "serio", ropa: CORBATA("#b23a2a"), up: 1, stick: 0 }, 3880, 998, 1.02, true, "jefe") + titere({ skin: "#c98f62", shirt: "#6b5a4a", pants: "#2f3947", hair: PELO_H, animo: "triste", ropa: CORBATA("#2f5fa8"), stick: 0 }, 3975, 998, 0.98, true);
  h += titere({ skin: "#c08457", shirt: "#c9d2cf", pants: "#4b5a6a", hair: PELO_H, animo: "triste", stick: 0 }, 3722, 998, 0.98, false);
  h += `<g id="b500"><rect x="-48" y="-24" width="96" height="48" rx="4" fill="#d9b36a" stroke="${INK}" stroke-width="2.4"/><text y="15" text-anchor="middle" font-family="Lilita" font-size="42" fill="${INK}">500</text></g>`;
  // ---- LA CALLE: 32 camiones
  h += P([[4170, G], [4200, 862], [5030, 858], [5060, G]], "#a9a18a", 2, 3, 60) + `<path d="M4195 924 H5045" stroke="#8c846e" stroke-width="3" stroke-dasharray="40 26"/>`;
  h += CAM.map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})">${camion(i)}<g id="fu${i}" opacity="0">${fuego}</g></g>`).join("");
  h += `<radialGradient id="hg"><stop offset="0" stop-color="#4a3d36" stop-opacity=".8"/><stop offset=".6" stop-color="#4a3d36" stop-opacity=".5"/><stop offset="1" stop-color="#4a3d36" stop-opacity="0"/></radialGradient><g id="humo" fill="url(#hg)">${[...Array(12)].map((_, i) => `<circle class="hum" r="${70 + (i % 4) * 22}"/>`).join("")}</g>`;
  h += P([[5074, 962], [5322, 962], [5322, G], [5074, G]], "#b8b19c", 2, 1.2, 40) + VELAS.map((x, i) => `<g transform="translate(${x} 962)"><rect x="-8" y="-44" width="16" height="44" fill="#f7f1e2" stroke="${INK}" stroke-width="1.8"/><path d="M0 -44 V-52" stroke="${INK}" stroke-width="2"/><g id="ve${i}" opacity="0"><circle cy="-64" r="46" fill="url(#glow)"/><path d="M0 -84 Q10 -66 6 -56 Q0 -50 -6 -56 Q-10 -66 0 -84Z" fill="#ffb93a" stroke="${INK}" stroke-width="1.3"/></g></g>`).join("");
  // ---- LA CORTE
  h += edificio(5400, 460, 640, "#e3d8bf", "#cbbd9f") + P([[5376, 628], [5630, 510], [5884, 628]], "#d6c9ab", 2.4, 1.4, 50) + `<text x="5630" y="606" text-anchor="middle" font-family="Rye" font-size="34" fill="${INK}">CORTE SUPREMA</text>` + [5414, 5820].map((x) => `<rect x="${x}" y="650" width="28" height="348" fill="#f3ead6" stroke="${INK}" stroke-width="2"/>`).join("");
  h += sala(5456, 664, 350, 334, "#c7ab84") + calendario("cal2", 5548, 770, 1.05) + titere({ skin: "#c08457", shirt: "#2f2a30", pants: "#2f2a30", hair: PELO_C, hat: LENTES, ropa: TOGA, animo: "serio", stick: 0 }, 5655, 966, 1.3, false, "juez") + P([[5560, 910], [5790, 910], [5790, 998], [5560, 998]], "#7b5a44", 2.2, 1.4, 40) + `<path d="M5572 924 H5778 V984 H5572Z" fill="none" stroke="#5b4030" stroke-width="3"/>`;
  h += `<g id="mazo"><rect x="-4" y="-4" width="58" height="8" fill="#8a6242" stroke="${INK}" stroke-width="1.6"/><rect x="42" y="-15" width="26" height="30" rx="4" fill="#6a4a30" stroke="${INK}" stroke-width="1.8"/></g>`;
  h += `<g id="cero" opacity="0"><rect x="-86" y="-34" width="172" height="68" rx="4" fill="#fbf7ee" stroke="${INK}" stroke-width="2.4"/><text y="17" text-anchor="middle" font-family="Lilita" font-size="46" fill="#b23a2a">0 pesos</text></g>`;
  // ---- EL PACÍFICO
  h += `<path d="M5920 ${G} Q5980 1420 6060 1500 L6190 1490 Q6260 1400 6300 ${G}Z" fill="url(#wat)" stroke="${INK}" stroke-width="2.4"/><path d="M5922 ${G + 4} H6298" stroke="#e3eeea" stroke-width="5"/><path d="M6040 1200 q22 -16 44 0 q-22 16 -44 0 l-14 -10 v20Z M6130 1310 q18 -12 36 0 q-18 12 -36 0 l-12 -8 v16Z" fill="#d9a05a" stroke="${INK}" stroke-width="1.6"/><text x="6110" y="1100" text-anchor="middle" font-family="Caveat" font-size="46" fill="#f3ead6">el Pacífico</text>`;
  h += `<g id="barco"><path d="M-52 -14 H52 L40 8 H-42Z" fill="#a0603c" stroke="${INK}" stroke-width="2"/><rect x="-20" y="-34" width="34" height="20" fill="#f3ead6" stroke="${INK}" stroke-width="1.6"/><rect x="-6" y="-52" width="12" height="18" fill="#b23a2a" stroke="${INK}" stroke-width="1.6"/></g>`;
  // ---- CHILE
  h += P([[6310, G], [6400, 760], [6480, 640], [6560, 520], [6640, 610], [6740, 430], [6850, 560], [6960, 380], [7090, 590], [7240, 500], [7500, 780], [X1, G]], "#a3a99c", 2, 5, 50) + `<path d="M6560 520 L6530 566 L6556 580 L6580 562 L6606 580 L6640 610Z M6740 430 L6700 502 L6732 520 L6760 494 L6796 516Z M6960 380 L6906 468 L6944 494 L6976 460 L7024 500Z M7240 500 L7180 536 L7226 556 L7262 534 L7300 556Z" fill="#fbf7ee" stroke="${INK}" stroke-width="1.6"/>`;
  h += edificio(XC, 440, 650, "#d8b98a", "#a5583c") + letrero(XC + 120, 664, 200, 46, "CHILE", 34, "#b23a2a") + sala(XC + 24, 726, 392, 272, "#e6dcc0") + calendario("cal3", XC + 128, 800, 0.9);
  h += `<g transform="translate(${XC + 318} 998)"><path d="M-66 0 V-74 H66 V0Z" fill="#8a6242" stroke="${INK}" stroke-width="2"/><path d="M-56 -74 V-104 H52 V-74Z" fill="#cfcabb" stroke="${INK}" stroke-width="2"/><rect x="-46" y="-98" width="40" height="12" fill="#4b5a52"/>${[0, 1, 2].map((i) => `<circle cx="${8 + i * 13}" cy="-92" r="4" fill="#5b6e74"/>`).join("")}<text x="-2" y="-34" text-anchor="middle" font-family="Rye" font-size="26" fill="#f3ead6">FAX</text></g>`;
  h += `<g id="fax"><rect x="-44" y="-86" width="88" height="86" fill="#fbf7ee" stroke="${INK}" stroke-width="1.8"/><path d="M-34 -74 H34 M-34 -66 H20" stroke="#8c8577" stroke-width="3"/>${[[-3, 1, .3], [3, -1, .3], [0, 3, .28], [-1, -3, .28], [1, 0, .4]].map(([a, b, o]) => `<text x="${a}" y="${-24 + b}" text-anchor="middle" font-family="Lilita" font-size="44" fill="${INK}" opacity="${o}">${a < 0 ? "3?8" : a > 1 ? "8?3" : "5?6"}</text>`).join("")}<path d="M-44 -46 H44 M-44 -30 H44" stroke="#fbf7ee" stroke-width="4" opacity=".8"/></g>`;
  h += titere({ skin: "#e0b088", shirt: "#7a8f9c", pants: "#46505c", hair: PELO_H, hat: LENTES, animo: "o", ropa: CORBATA("#6f8650"), stick: 0 }, XC + 180, 998, 1.24, false, "chi");
  // notas a mano, pocas
  h += nota("c0", 436, 752, 474, 812, "Marily e Isagani", 23) + nota("c1", 2600, 822, 2668, 752, "las únicas dos buenas", 32) + nota("c2", 4290, 770, 4420, 850, "32 camiones", 44);
  return h;
}

// ================= 2. LOS MOMENTOS =================
const M = {};
function momentos() {
  M.pobre = W("pobre"); M.pesos = W("millon", 1); M.gas = W("gaseosas"); M.gasta = W("gasta"); M.tele = W("tele"); M.d = [W("trescientos"), W("cuarenta"), W("nueve")];
  M.ahi = W("ahi"); M.tapa = W("tapa", 1); M.ricos = W("ricos"); M.v = [W("vecino"), W("otro", 1), W("barrio")];
  M.dos = W("dos", 2); M.fab = W("fabrica"); M.och = W("ochocientas"); M.per = W("periodico"); M.ciento = W("ciento"); M.q = W("quinientos");
  M.arden = W("arden"); M.ataques = W("ataques"); M.cinco = W("cinco"); M.anos = W("anos"); M.corte = W("corte"); M.nada = W("nada"); M.chile = W("chile"); M.fax = W("fax");
  M.notas = [[S[2] + 0.5, S[3] - 0.4], [M.dos + 0.3, M.fab], [M.arden + 0.9, M.ataques - 0.3]];
}
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
const CAMS = [
  (t) => L3([484, 872, 178], [540, 790, 640], eIO(pr(t, 0.5, M.pobre + 0.3))),                    // la cara de Marily y su tapa → la casita
  (t) => L3([540, 560, 1010], [535, 548, 850], eIO(pr(t, M.pesos - 1.2, M.pesos + 0.4))),            // la valla del premio
  (t) => [572, 852, 400],                                                                         // adentro: gastan todo
  (t) => L3([-470, 730, 560], [-470, 868, 420], eIO(pr(t, M.d[0] - 0.7, M.d[0] + 0.1))),             // la ventana del canal → el número
  (t) => L3([556, 868, 196], [530, 810, 560], eIO(pr(t, M.ricos - 0.5, M.ricos + 0.4))),             // la cara de Isagani → todos saltan
  (t) => L3(L3([1138, 868, 270], [1418, 868, 270], eIO(pr(t, M.v[1] - 0.6, M.v[1] + 0.1))), [1410, 740, 900], eIO(pr(t, M.v[2] - 0.6, M.v[2] + 0.4))), // vecino → el otro → el barrio
  (t) => L3([2530, 720, 780], [2550, 1080, 860], eIO(pr(t, M.fab - 0.5, M.fab + 0.8))),              // las dos buenas → la prensa y el depósito
  (t) => [3290, 800, 500],                                                                        // el diario
  (t) => L3([3870, 770, 500], [3856, 896, 262], eIO(pr(t, M.q + 0.45, M.q + 1.35))),                   // las oficinas → la cara del jefe
  (t) => L3([4632, 830, 880], [5198, 905, 330], eIO(pr(t, M.ataques - 0.4, M.ataques + 0.9))),       // los camiones → cinco velas
  (t) => L3([5630, 790, 560], [5645, 924, 330], eIO(pr(t, M.corte + 0.2, M.corte + 1.4))),           // la Corte
  (t) => L3(L3([XC + 220, 800, 720], [XC + 244, 890, 330], eIO(pr(t, M.chile + 0.3, M.chile + 1.8))), [XC + 240, 760, 820], eIO(pr(t, M.fax + 0.9, FIN - 0.3))), // Chile
];
const ANTES = 0.75, DESPUES = 0.5, SALE = { 4: 0.12, 7: 0.4, 11: 0.05 }, sale = (i) => SALE[i] ?? ANTES, llega = (i) => (SALE[i] ? 0.9 : DESPUES);   // tras «nueve», «ese número» y «nada» espera a que se lea
function camara(t) {
  let i = 0; for (let j = 0; j < S.length; j++) if (t >= S[j] - sale(j)) i = j;
  const nx = i + 1 < S.length ? S[i + 1] : FIN; const cur = CAMS[i](t); cur[2] *= 1 - 0.05 * pr(t, S[i], nx);
  if (i === 0) return cur;
  const k = eIO(pr(t, S[i] - sale(i), S[i] + llega(i))); if (k >= 1) return cur;
  const pv = CAMS[i - 1](t); pv[2] *= 1 - 0.05 * pr(t, S[i - 1], S[i]); const c = L3(pv, cur, k); c[2] *= 1 + Math.min(0.75, Math.abs(cur[0] - pv[0]) / 1700) * Math.sin(Math.PI * k); return c;   // en los viajes largos se aleja y se ve pasar el mundo
}
