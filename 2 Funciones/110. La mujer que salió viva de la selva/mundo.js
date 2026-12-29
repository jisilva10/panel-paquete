// ================= 1. EL MUNDO: de los Andes al Atlántico, en corte, de izquierda a derecha =================
// Riobamba (y=0) → la cuesta → Canelos → río Bobonaza → el rancho → la selva → el río otra vez → Oyapock (y=650). Un hilo rojo une las dos puntas.
const ss = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const J = 650, R1 = [2120, 2800], R2 = [4700, 6010], AG = 664;
const G = (x) => { if (x < 700) return 0; if (x < 1750) return J * ss((x - 700) / 1050); const r = x > R1[0] && x < R1[1] ? [...R1, 105] : x > R2[0] && x < R2[1] ? [...R2, 170] : null; return r ? J + r[2] * Math.sin((Math.PI * (x - r[0])) / (r[1] - r[0])) ** 0.5 : J; };
const pick = (a) => a[Math.floor(rn() * a.length) % a.length];
const C = (x, y, r, f, o = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" opacity="${o}"/>`;
function nube(x, y, s) { const b = [[-60, 0, 38], [-20, -22, 46], [30, -14, 40], [66, 4, 30], [0, 6, 40]]; return `<g transform="translate(${x} ${y}) scale(${s})">` + b.map(([a, c, r]) => `<ellipse cx="${a + 4}" cy="${c + 10}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#cfd3c6"/>`).join("") + b.map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r * 1.15}" ry="${r * 0.8}" fill="#f8f2e1"/>`).join("") + `</g>`; }
function arbol(x, y, h, lej) { // árbol de selva con raíces altas y copa; lej = 1 pálido
  const tr = lej ? "#93a08a" : pick(["#7a5b3e", "#6d5138", "#846548"]), v = lej ? ["#9db193", "#a9bb9c", "#b3c3a5"] : pick([["#4f6b3c", "#6f8a4c", "#8fa862"], ["#48684a", "#62845a", "#84a272"], ["#5b7038", "#7d9150", "#a0b068"]]);
  const w = h * 0.045 + 5, sw = lej ? 0 : 1.6; let s = `<g transform="translate(${f1(x)} ${f1(y)})">`;
  s += `<path d="${rough([[-w * 3, 4], [-w * 1.1, -h * 0.13], [-w * 0.7, -h * 0.5], [-w * 0.6, -h * 0.86], [w * 0.6, -h * 0.86], [w * 0.7, -h * 0.5], [w * 1.1, -h * 0.13], [w * 3, 4]], true, 2, 30)}" fill="${tr}" stroke="${INK}" stroke-width="${sw}"/>`;
  if (!lej) s += `<path d="M${f1(w * 0.1)} ${f1(-h * 0.8)}L${f1(w * 0.3)} -20" stroke="#4d3826" stroke-width="2" opacity=".45"/><path d="M${f1(-w * 0.2)} ${f1(-h * 0.6)}L${f1(-w * 0.4)} -60" stroke="#fff" stroke-width="2" opacity=".12"/>`;
  const R = h * 0.17, b = [[-1.15, -0.82, 0.95], [1.15, -0.84, 0.9], [-0.55, -1.0, 1.05], [0.6, -1.01, 1.0], [0, -0.88, 1.15]];
  s += b.map(([a, c, r]) => C(a * R + 6, c * h + 9, R * r, v[0])).join("") + b.map(([a, c, r]) => C(a * R, c * h, R * r * 0.97, v[1])).join("") + b.slice(0, 4).map(([a, c, r]) => C(a * R - R * 0.3, c * h - R * 0.32, R * r * 0.42, v[2])).join("");
  if (!lej && rn() < 0.7) { const a = (rn() - 0.5) * R * 2, l = h * (0.3 + rn() * 0.25); s += `<path d="M${f1(a)} ${f1(-h * 0.8)}q${f1(10 + rn() * 14)} ${f1(l * 0.6)} ${f1(-4 + rn() * 10)} ${f1(l)}" stroke="#5d7040" stroke-width="3" fill="none"/>`; }
  return s + `</g>`;
}
function palma(x, y, h, lej) { const c = lej ? "#a4b596" : pick(["#5f7f45", "#6f8d4c"]); let s = `<g transform="translate(${f1(x)} ${f1(y)})"><path d="M-6 3 Q2 ${f1(-h * 0.5)} -3 ${-h} L5 ${-h} Q11 ${f1(-h * 0.5)} 7 3Z" fill="${lej ? "#98a48c" : "#8a6b48"}" stroke="${INK}" stroke-width="${lej ? 0 : 1.4}"/>`; for (let i = 0; i < 9; i++) { if (i === 4) continue; const a = -Math.PI * (0.02 + (i / 8) * 0.96), L = h * 0.42 + 26, ex = Math.cos(a) * L, ey = -h + Math.sin(a) * L * 0.55 + L * 0.28; s += `<path d="M1 ${-h}Q${f1(ex * 0.55)} ${f1(-h + Math.sin(a) * L * 0.7 - 12)} ${f1(ex)} ${f1(ey)}Q${f1(ex * 0.5)} ${f1(-h + Math.sin(a) * L * 0.45)} 1 ${-h + 6}Z" fill="${c}" stroke="${INK}" stroke-width="${lej ? 0 : 1}"/>`; } return s + `</g>`; }
function mata(x, y, s) { const c = pick(["#5c7a3f", "#6d8b49", "#4d6d43"]); let h = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 10) / 10})">`; [-62, -34, -8, 20, 48, 70].forEach((a) => { const l = 30 + rn() * 16; h += `<path d="M0 2Q-7 ${f1(-l * 0.55)} 0 ${f1(-l)}Q8 ${f1(-l * 0.5)} 0 2Z" transform="rotate(${a})" fill="${c}" stroke="${INK}" stroke-width="1"/>`; }); return h + `</g>`; }
const choza = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + [-52, 52].map((a) => `<rect x="${a - 4}" y="-62" width="8" height="64" fill="#7a5a3a" stroke="${INK}" stroke-width="1.3"/>`).join("") + `<rect x="-46" y="-58" width="92" height="58" fill="#5b4632" opacity=".55"/>` + P([[-82, -48], [-6, -122], [6, -122], [82, -48]], "#a98c52", 1.8, 3, 14) + [-56, -34, -12, 12, 34, 56].map((a) => `<path d="M${a * 0.12} -118L${a} -50" stroke="#7d6334" stroke-width="2.2"/>`).join("") + `</g>`;
const casa = (x, y, w, h, c, t = 34) => P([[x, y], [x, y - h], [x + w, y - h], [x + w, y]], c, 2, 1.4, 34) + `<path d="M${x + w * 0.72} ${y - h}H${x + w}V${y}H${x + w * 0.72}Z" fill="#b9a786" opacity=".28"/>` + P([[x - 14, y - h], [x + 10, y - h - t], [x + w - 10, y - h - t], [x + w + 14, y - h]], "#b05a3a", 2, 1.6, 22) + Array.from({ length: Math.floor(w / 18) }, (_, i) => `<path d="M${x + 14 + i * 18} ${y - h - t + 3}l-3 ${t - 6}" stroke="#7d3b24" stroke-width="1.6" opacity=".6"/>`).join("");
const pez = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})"><path d="M-30 0Q-6 -17 22 -2L36 -12L33 11L22 3Q-6 17 -30 0Z" fill="${c}" stroke="${INK}" stroke-width="1.3"/><circle cx="-18" cy="-2" r="2" fill="${INK}"/></g>`;
const olla = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 -26H10L8 -18Q24 -8 20 10Q12 24 0 24Q-12 24 -20 10Q-24 -8 -8 -18Z" fill="#b5593b" stroke="${INK}" stroke-width="1.8"/><path d="M-21 0l7 6 7 -6 7 6 7 -6 7 6 7 -6" stroke="#f0dcb8" stroke-width="2.4" fill="none"/></g>`;
const calen = (id, x, y, s, tit) => `<g id="${id}" opacity="0"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -40L0 -58L22 -40" stroke="${INK}" stroke-width="2" fill="none"/><rect x="-46" y="-40" width="92" height="82" rx="3" fill="#fbf7ee" stroke="${INK}" stroke-width="2"/><rect x="-46" y="-40" width="92" height="23" rx="3" fill="#b23a2a"/><text x="0" y="-23" text-anchor="middle" font-family="Lilita" font-size="16" fill="#fff8ea">${tit}</text><text id="${id}-n" x="0" y="30" text-anchor="middle" font-family="Rye" font-size="${tit === "AÑO" ? 34 : 46}" fill="${INK}"></text></g></g>`;

// ---- gente ----
const pelo = (c) => `<path d="M-14 -84 Q-18 -106 0 -107 Q16 -106 14 -94 Q4 -99 -3 -94 Q-7 -90 -8 -82Z" fill="${c}"/>`;
const cola = (c) => pelo(c) + `<path d="M-13 -92 Q-22 -84 -18 -62 L-12 -62 Q-11 -78 -9 -86Z" fill="${c}"/>`;
const mono = (c) => `<circle cx="-12" cy="-101" r="7.5" fill="${c}"/>` + pelo(c);                        // recogido, como en su retrato
const suelto = (c) => `<path d="M13 -94 Q14 -108 0 -108 Q-17 -107 -18 -88 Q-19 -72 -24 -57 L-18 -61 L-15 -54 L-11 -62 Q-8 -74 -9 -84 Q-6 -93 1 -98 Q7 -99 13 -94Z" fill="${c}"/>`;
const paja = `<path d="M-22 -97 Q0 -91 23 -97 L21 -93 Q0 -87 -21 -93Z" fill="#e2c88a"/><path d="M-11 -97 Q-10 -112 1 -112 Q12 -112 12 -97 Q0 -94 -11 -97Z" fill="#ecd59b"/>`;
const tricornio = `<path d="M-20 -99 Q-4 -118 22 -100 Q8 -95 0 -96 Q-10 -96 -20 -99Z" fill="#4a4452"/><path d="M-18 -100 Q-4 -112 20 -100" stroke="#e0ad1f" stroke-width="2" fill="none"/>`;
const falda = (c, b) => `<path d="M-12 -44 Q-20 -22 -23 -4 Q0 2 23 -4 Q20 -22 12 -44Z" fill="${c}"/><path d="M-22 -11 Q0 -5 22 -11 L23 -4 Q0 2 -23 -4Z" fill="${b}"/>`;
const harapos = `<path d="M-12 -44 Q-18 -28 -20 -14 L-13 -19 L-9 -9 L-3 -17 L3 -8 L8 -17 L14 -11 L19 -16 Q17 -30 12 -44Z" fill="#c9b88f"/><path d="M-3 -40 L-6 -22 L-1 -26Z" fill="#a3926b"/>`;
const BASEP = cuerpo;
// persona = cuerpo + lo que va encima (falda, chal…) y los pies
function gente(o) { let h = BASEP({ ...o, hair: (o.sobre || "") + (o.hair || "") }); if (o.descalzo) h = h.replace(/<path d="M-13 -2 h10[^>]*>/, `<path d="M-13 -4 h9 v5 h-10Z M4 -4 h9 l3 5 h-12Z" fill="${o.skin || "#e6b58c"}"/>`); return h + (o.fin || ""); }
const T3 = (b) => `<g class="shd" transform="translate(3 4)">${b}</g><g class="brd">${b}</g><g class="top">${b}</g>`;
const SUELAS = `<g class="su"><path d="M-15 0 h14 v4 h-14Z M2 0 h16 v4 h-16Z" fill="#6b4226"/><path d="M-11 -5 l2.4 0 l2 6 l-2.4 0Z M-5 -5 l-2.4 0 l-2 6 l2.4 0Z M6 -5 l2.4 0 l2 6 l-2.4 0Z M12.5 -5 l-2.4 0 l-2 6 l2.4 0Z" fill="#b23a2a"/></g>`;
const CHAL = `<path d="M-15 -66 Q-19 -46 -16 -36 L-7 -40 Q-9 -56 -4 -70Z" fill="#3f63a8"/>`;
const ISA_R = { id: "ir", shirt: "#e9dfc6", pants: "#e9dfc6", skin: "#efc7a2", stick: 40, sobre: falda("#d9c49a", "#b98f4a") + CHAL + `<path d="M-9 -72 Q0 -64 10 -72 L8 -67 Q0 -60 -8 -67Z" fill="#fffaf0"/>`, hair: mono("#33241d"), fin: `<circle cx="-1" cy="-73" r="1.5" fill="#e0ad1f"/><circle cx="4" cy="-72.6" r="1.5" fill="#e0ad1f"/>` };
const ISA_S = { id: "is", shirt: "#d8cba6", pants: "#e3b48d", skin: "#e9bd96", stick: 26, descalzo: true, sobre: harapos + `<path d="M-13 -62 L-9 -52 L-6 -60Z" fill="#a3926b"/>`, hair: `<g class="hd">${suelto("#33241d")}</g><g class="hg" opacity="0">${suelto("#c9c7c0")}</g>`, fin: SUELAS };
const PERS = {
  her1: { shirt: "#7c3f34", pants: "#4a4238", hair: cola("#3a281e"), stick: 26, sobre: `<path d="M-3 -71 L4 -71 L2 -54 L-1 -54Z" fill="#fffaf0"/>` }, her2: { shirt: "#3f5d52", pants: "#50453a", hair: cola("#5a3c28"), stick: 26, sobre: `<path d="M-3 -71 L4 -71 L2 -54 L-1 -54Z" fill="#fffaf0"/>` },
  sob: { shirt: "#c08a3a", pants: "#4b5a6a", hair: pelo("#3a281e"), stick: 26 },
  m1: { shirt: "#f0e6d0", pants: "#a8433a", skin: "#c98f66", hair: suelto("#211915"), sobre: falda("#a8433a", "#7d2d28"), stick: 26 }, m2: { shirt: "#f0e6d0", pants: "#3d6f73", skin: "#c98f66", hair: suelto("#211915"), sobre: falda("#3d6f73", "#28494c"), stick: 26 }, m3: { shirt: "#f0e6d0", pants: "#7a4f86", skin: "#c98f66", hair: suelto("#2b1d14"), sobre: falda("#7a4f86", "#55345f"), stick: 26 },
  mozo: { shirt: "#dcd2ba", pants: "#5c5346", hair: pelo("#4a3020"), stick: 26 },
  pil: { shirt: "#cbb27c", pants: "#8a6b48", skin: "#b9774f", hair: suelto("#1d1613"), stick: 0 }, ind1: { shirt: "#c4553a", pants: "#8a6b48", skin: "#b9774f", hair: suelto("#1d1613"), stick: 0 }, ind2: { shirt: "#d9a441", pants: "#6d5138", skin: "#b9774f", hair: suelto("#1d1613"), stick: 0 },
  c0: { shirt: "#a8433a", pants: "#e6dcc4", skin: "#b9774f", hair: pelo("#1d1613"), hat: paja, stick: 16 }, c1: { shirt: "#3d6f73", pants: "#e6dcc4", skin: "#b9774f", hair: pelo("#1d1613"), hat: paja, stick: 16 }, c2: { shirt: "#7a4f86", pants: "#e6dcc4", skin: "#b9774f", hair: pelo("#1d1613"), hat: paja, stick: 16 },
};
const BULTO = `<path d="M-30 -76 Q-34 -46 -14 -44 L-12 -74 Q-20 -84 -30 -76Z" fill="#c9a66b"/><path d="M-30 -62 L-13 -60 L-13 -56 L-31 -58Z" fill="#8a5a32"/>`;
const JEAN = { id: "je", shirt: "#3b5a86", pants: "#e6dcc4", skin: "#efc19c", stick: 26, hair: cola("#ddd8cc"), sobre: `<path d="M-3 -71 L5 -71 L4 -44 L-2 -44Z" fill="#f3ead6"/><path d="M-6 -72 Q1 -64 8 -72 L6 -58 L-3 -58Z" fill="#fffaf0"/>`, hat: `<path d="M0 -97 l9 -2 l0 2.4 l-9 2Z" fill="#a9a498"/>` };
const U = (k, x, y, s = 1, fl, id) => `<g ${id ? `id="${id}"` : ""} transform="translate(${x} ${y})"><g transform="scale(${fl ? -s : s} ${s})"><use href="#p-${k}"/></g></g>`;
const FILA = ["m1", "sob", "m2", "mozo", "m3", "her1", "her2"];                        // siete; Isabel es la octava
const FX0 = 3130, PASO = 125, ISX = FX0 + PASO * 7;                                     // 4005

function hiloRojo() { // de la mano de ella a la mano de él, colgado de árbol en árbol
  const a = [[628, -48], [790, -150]]; for (let x = 1050; x < 6000; x += 262) a.push([x, Math.min(G(x), J) - 176 - (x % 3) * 8]); a.push([6092, J - 48]);
  let d = `M${a[0]}`; for (let i = 1; i < a.length; i++) { const [x0, y0] = a[i - 1], [x1, y1] = a[i]; d += `Q${f1((x0 + x1) / 2)} ${f1(Math.max(y0, y1) + 26)} ${x1} ${f1(y1)}`; }
  return `<path d="${d}" fill="none" stroke="#fffaf0" stroke-width="7" opacity=".55"/><path d="${d}" fill="none" stroke="#c22f25" stroke-width="3.6"/>`;
}
function build() {
  let h = `<defs>` + Object.entries(PERS).map(([k, o]) => `<g id="p-${k}">${T3(gente({ id: "x" + k, ...o, sobre: (k[0] === "c" ? BULTO : "") + (o.sobre || "") }))}</g>`).join("") + `</defs>`;
  h += `<rect x="-900" y="-1700" width="8400" height="3300" fill="url(#sky)"/>` + C(900, -420, 60, "#f7ecc6", 0.9);
  [[120, -420, 1.1], [620, -560, 0.8], [1350, -330, 1.2], [1900, -120, 0.9], [2500, 60, 1], [3350, -160, 1.1], [4500, 40, 0.9], [5000, -20, 1.1], [5500, 80, 0.8], [5900, -120, 1.2], [6500, 40, 0.9]].forEach((n) => (h += nube(...n)));
  // el Chimborazo y la cordillera, pálidos
  h += P([[-900, 200], [-560, -240], [-330, -110], [40, -470], [130, -490], [240, -430], [560, -130], [820, -210], [1200, 160], [1700, 560], [1700, 900], [-900, 900]], "#aebfb4", 0, 6, 50) + P([[-90, -340], [40, -470], [130, -490], [240, -430], [350, -326], [290, -346], [240, -300], [170, -352], [110, -296], [40, -350], [-20, -306]], "#f6f2e6", 0, 5, 24);
  h += P([[-900, 200], [-500, -40], [-100, -110], [300, -50], [760, -90], [1300, 330], [1800, 640], [1800, 900], [-900, 900]], "#9db0a0", 0, 6, 50);
  // la selva de lejos, dos capas
  { const p = [[1500, 900]]; for (let x = 1500; x <= 7400; x += 46) p.push([x, 372 + Math.sin(x * 0.011) * 26 - Math.abs(Math.sin(x * 0.047)) * 30 + (x < 2100 ? (2100 - x) * 0.18 : 0)]); p.push([7400, 900]); h += `<path d="${sm(p, true)}" fill="#bccbb2"/>`; }
  for (let x = 1780; x < 7300; x += 88) h += rn() < 0.75 ? arbol(x + rn() * 40, 664, 210 + rn() * 130, 1) : palma(x, 664, 170 + rn() * 80, 1);
  h += `<rect x="1700" y="560" width="5700" height="110" fill="#a9bc9b" opacity=".6"/>`;
  // Riobamba
  h += casa(-560, 0, 200, 130, "#efe6d2") + casa(-330, 0, 150, 108, "#ead9c0") + P([[-160, 0], [-160, -250], [-90, -250], [-90, 0]], "#f3ead6", 2, 1.4, 30) + P([[-170, -250], [-125, -320], [-80, -250]], "#b05a3a", 2, 1.5, 24) + `<path d="M-142 -190 v-24 q17 -20 34 0 v24Z" fill="#5b4632" stroke="${INK}" stroke-width="1.6"/><path d="M-133 -196 q8 -20 16 0Z" fill="#d6a93a" stroke="${INK}" stroke-width="1"/>`;
  [-520, -450, -300, -250].forEach((x) => (h += `<rect x="${x}" y="-86" width="24" height="36" fill="#5b7480" stroke="${INK}" stroke-width="1.6"/>`));
  h += casa(140, 0, 400, 252, "#f3ead6", 48) + `<rect x="134" y="-14" width="412" height="14" fill="#7d9aa8"/>`;
  h += P([[470, 0], [470, -112], [524, -112], [524, 0]], "#6a4630", 2, 1, 24) + C(481, -54, 3, "#e0ad1f");
  h += `<rect x="156" y="-190" width="40" height="66" fill="#5b7480" stroke="${INK}" stroke-width="2"/><path d="M176 -190V-124M156 -158H196" stroke="#f3ead6" stroke-width="2.4"/>`;
  // la ventana con su retrato (lo real)
  h += `<rect x="240" y="-226" width="140" height="192" fill="#5b4632" stroke="${INK}" stroke-width="2.4"/>`;
  h += `<g id="foto1"><rect id="foto1-vacio" x="246" y="-220" width="128" height="180" fill="url(#hatch)"/><image id="foto1-img" x="246" y="-220" width="128" height="180" preserveAspectRatio="xMidYMid slice"/></g><g id="hojaI"><rect x="0" y="-226" width="70" height="192" fill="#3d6f73" stroke="${INK}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M8 ${-212 + i * 26}h54" stroke="#28494c" stroke-width="4"/>`).join("")}</g><g id="hojaD"><rect x="-70" y="-226" width="70" height="192" fill="#3d6f73" stroke="${INK}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M-62 ${-212 + i * 26}h54" stroke="#28494c" stroke-width="4"/>`).join("")}</g>`;
  h += `<rect x="232" y="-34" width="156" height="17" fill="#fbf7ee" stroke="${INK}" stroke-width="1"/><text x="310" y="-22" text-anchor="middle" font-family="Lilita" font-size="8.6" fill="${INK}">Retrato: Archivos del Cher (Francia)</text>`;
  // árboles de la cuesta y de la selva de cerca (detrás de la gente)
  [[820, 90], [1000, 120], [1240, 150], [1420, 170]].forEach(([x, a]) => (h += arbol(x, G(x) + 6, a + 60)));
  h += choza(1935, J, 1.05) + choza(2062, J, 0.82);
  [[1790, 330], [2010, 380], [2098, 300]].forEach(([x, a]) => (h = h + arbol(x, J + 4, a)));
  h += palma(2830, J, 250) + arbol(3075, J + 4, 360) + choza(2955, J, 1.5);
  for (let x = 3160; x < 4640; x += 98) h += rn() < 0.78 ? arbol(x + rn() * 34, J + 4, 330 + rn() * 170) : palma(x + rn() * 30, J + 2, 230 + rn() * 90);
  h += palma(6120, J, 280) + arbol(6700, J + 4, 380) + palma(6830, J, 260) + arbol(6950, J + 4, 420);
  // Oyapock: la casa de él, abierta en corte, y el muelle
  h += P([[6190, J], [6190, 470], [6560, 470], [6560, J]], "#d9c7a0", 2, 1.4, 34) + `<rect x="6202" y="482" width="346" height="${J - 482}" fill="#8d6f52"/><path d="M6202 530H6548M6202 580H6548M6202 620H6548" stroke="#745a42" stroke-width="2"/>` + P([[6166, 472], [6240, 388], [6510, 388], [6584, 472]], "#a98c52", 2, 3, 16) + Array.from({ length: 13 }, (_, i) => `<path d="M${6246 + i * 21} 392l${(i - 6) * 5} 74" stroke="#7d6334" stroke-width="2.4"/>`).join("");
  h += `<rect x="6470" y="506" width="52" height="56" fill="#a9c6c9" stroke="${INK}" stroke-width="2.4"/><path d="M6496 506V562M6470 534H6522" stroke="${INK}" stroke-width="2"/>` + C(6232, 520, 30, "url(#glow)") + `<path d="M6232 482v26" stroke="${INK}" stroke-width="2"/><path d="M6224 508h16l3 18h-22Z" fill="#ffe08a" stroke="${INK}" stroke-width="1.6"/>` + `<rect x="6190" y="${J - 128}" width="14" height="128" fill="#8d6f52"/>`;
  h += `<rect x="5985" y="${J - 5}" width="150" height="9" fill="#a08566" stroke="${INK}" stroke-width="1.6"/>` + [5996, 6030].map((x) => `<rect x="${x}" y="${J + 4}" width="8" height="74" fill="#6a4a30" stroke="${INK}" stroke-width="1.2"/>`).join("");
  h += hiloRojo();
  // la tierra en corte
  const sp = []; for (let x = -900; x <= 7400; x += 20) sp.push([x, G(x)]); [R1[0], R1[1], R2[0], R2[1]].forEach((x) => sp.push([x, J])); sp.sort((a, b) => a[0] - b[0]);
  const gp = `M` + sp.map((p) => `${p[0]} ${f1(p[1])}`).join("L") + `L7400 2600L-900 2600Z`;
  h += `<clipPath id="gc"><path d="${gp}"/></clipPath><path d="${gp}" fill="#c4a167"/><g clip-path="url(#gc)">`;
  const capa = (d, c, a) => { const p = []; for (let x = -900; x <= 7400; x += 90) p.push([x, (x < 700 ? 0 : x < 1750 ? J * ss((x - 700) / 1050) : J) + d + Math.sin(x * 0.006 + d) * a]); return `<path d="${sm([...p, [7400, 2600], [-900, 2600]], true)}" fill="${c}"/>`; };
  h += capa(150, "#b58f56", 16) + capa(330, "#a17e4b", 24) + capa(560, "#8d6e44", 26) + `<rect x="-900" y="-10" width="8300" height="2600" fill="url(#dots)"/>`;
  const orilla = sp.filter(([x]) => !(x > R1[0] && x < R1[1]) && !(x > R2[0] && x < R2[1])).reduce((a, p) => { const l = a[a.length - 1]; if (l && p[0] - l[l.length - 1][0] < 30) l.push(p); else a.push([p]); return a; }, []);
  h += `<path d="M${sp.map((p) => `${p[0]} ${f1(p[1] + 12)}`).join("L")}" fill="none" stroke="#6e5236" stroke-width="30"/>`;
  h += orilla.map((o) => `<path d="M${o.map((p) => `${p[0]} ${f1(p[1] + 12)}`).join("L")}" fill="none" stroke="#6e5236" stroke-width="2"/><path d="M${o.map((p) => `${p[0]} ${f1(p[1] + 2)}`).join("L")}" fill="none" stroke="#6f8a4c" stroke-width="10"/>`).join("");
  for (let i = 0; i < 95; i++) { const x = -800 + rn() * 8000, d = 70 + rn() * 620, r = 7 + rn() * 15; h += `<path d="${rough([[x - r, G(x) + d], [x - r * 0.3, G(x) + d - r * 0.7], [x + r * 0.8, G(x) + d - r * 0.4], [x + r, G(x) + d + r * 0.4], [x - r * 0.2, G(x) + d + r * 0.6]], true, 1.5, 12)}" fill="${pick(["#9b8f78", "#8a7f6b", "#b0a288"])}" stroke="${INK}" stroke-width="1.2"/>`; }
  [[-260, 130], [230, 150], [430, 270], [1880, 860], [2950, 830], [6330, 830], [6480, 960]].forEach(([x, y], i) => (h += olla(x, y, 0.9 + (i % 3) * 0.25)));
  for (let x = 3200; x < 4660; x += 130) { const a = x + rn() * 60, l = 60 + rn() * 90; h += `<path d="M${f1(a)} ${J}q${f1(-14 + rn() * 28)} ${f1(l * 0.5)} ${f1(-24 + rn() * 48)} ${f1(l)}M${f1(a)} ${J + 14}q22 ${f1(l * 0.3)} ${f1(38 + rn() * 22)} ${f1(l * 0.6)}" stroke="#6a4a30" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  h += `</g><path d="M${sp.map((p) => `${p[0]} ${f1(p[1])}`).join("L")}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  // los ríos
  const agua = ([a, b]) => { let d = `M${a} ${AG}`; for (let x = a; x <= b; x += 20) d += `L${x} ${f1(Math.max(AG, G(x)))}`; return d + `L${b} ${AG}Z`; };
  h += [R1, R2].map((r) => `<path d="${agua(r)}" fill="url(#wat)"/><path d="M${r[0] + 4} ${AG}H${r[1] - 4}" stroke="#e3eeea" stroke-width="3"/>`).join("");
  h += pez(2300, 722, 0.6, "#d98a5a") + pez(2600, 730, -0.7, "#8fa3a8") + pez(4900, 760, 0.8, "#c9705a") + pez(5250, 790, -1, "#8fa3a8") + pez(5700, 770, 0.8, "#d9a441");
  // pasto alto y matas (bajitas, detrás de la gente)
  for (let x = 1770; x < 7000; x += 74) if (!(x > 2090 && x < 2830) && !(x > 4670 && x < 6190) && !(x > 6170 && x < 6580)) h += mata(x + rn() * 40, J + 3, 0.7 + rn() * 0.5);
  // --- gente que se mueve ---
  h += `<g id="isaR">${titereG(ISA_R)}</g>`;
  h += `<g id="carg">${Array.from({ length: 31 }, (_, i) => U("c" + (i % 3), 0, 0, 0.74, false, "cg" + i)).join("")}<g id="silla"><path d="M-26 -58 L-26 -112 L-20 -112 L-20 -76 L22 -76 L22 -58Z" fill="#8a5a32" stroke="${INK}" stroke-width="1.6"/><path d="M-60 -60H60" stroke="#6a4630" stroke-width="5"/><g transform="translate(0 -46) scale(.7)">${T3(gente({ ...ISA_R, id: "ir2", stick: 0 }))}</g></g></g>`;
  h += `<g id="grp1">${FILA.map((k, i) => U(k, 1850 + i * 34, J, 0.74)).join("")}</g>`;
  h += `<g id="can1">${U("her1", -118, 2, 0.66)}${U("m1", -84, 2, 0.66)}${U("sob", -50, 6, 0.54)}${U("m2", -18, 2, 0.66)}${U("mozo", 14, 2, 0.66)}${U("m3", 46, 2, 0.66)}${U("her2", 78, 2, 0.66)}<g transform="translate(-152 2) scale(.66)">${T3(gente({ ...ISA_R, id: "ir3", stick: 0 }))}</g><g id="pil">${U("pil", 0, 0, 0.7)}<path d="M14 -34 L34 34" stroke="#6a4630" stroke-width="4"/></g>${canoa(210)}</g>`;
  h += `<g id="somb"><g transform="translate(0 104) scale(1.1)">${tricornio}</g></g><g id="burb" opacity="0">${[0, 1, 2, 3, 4].map((i) => `<circle id="bu${i}" r="${3 + (i % 3) * 1.6}" fill="#eef5f2" stroke="#5b7480" stroke-width="1"/>`).join("")}</g>`;
  h += `<path d="${agua(R1)}" fill="#6f969e" opacity=".42"/>`;
  h += `<g id="grp2">${FILA.map((k, i) => U(k, 2856 + i * 33 + (i > 2 ? 26 : 0), J, k === "sob" ? 0.66 : 0.84, i > 3, "g2" + i)).join("")}<g id="isa2" transform="translate(2958 ${J + 2}) scale(.88)">${T3(gente({ ...ISA_R, id: "ir4", stick: 26 }))}</g></g>`;
  h += `<g id="grp3">${FILA.map((k, i) => U(k, 0, 0, k === "sob" ? 0.76 : 1, false, "g3" + i)).join("")}</g>`;
  h += `<g id="sol0"><path d="M-9 0 h18 q4 3 0 5 h-18 q-4 -3 0 -5Z" fill="#6b4226" stroke="${INK}" stroke-width="1"/></g><g id="sol1"><path d="M-9 0 h18 q4 3 0 5 h-18 q-4 -3 0 -5Z" fill="#6b4226" stroke="${INK}" stroke-width="1"/></g>`;
  h += `<g id="isaS">${titereG(ISA_S)}</g>`;
  h += `<g id="can2">${U("ind1", -34, 2, 0.95, true)}${U("ind2", 34, 2, 0.95, true)}${canoa(110)}</g>`;
  h += `<g id="barco">${galeota()}</g>`;
  h += `<path d="${agua(R2)}" fill="#6f969e" opacity=".4"/>`;
  // la cama, él y ella al final
  h += `<g id="cama0"><rect x="6300" y="${J - 34}" width="176" height="12" fill="#6a4630" stroke="${INK}" stroke-width="1.6"/><path d="M6304 ${J - 34}v34M6470 ${J - 74}v74" stroke="#6a4630" stroke-width="9"/><rect x="6308" y="${J - 46}" width="156" height="13" fill="#f3ead6" stroke="${INK}" stroke-width="1.4"/><path d="M6418 ${J - 46}q4 -17 24 -15 q24 -2 22 15Z" fill="#fffaf0" stroke="${INK}" stroke-width="1.4"/></g>`;
  h += `<g id="jean">${titereG(JEAN)}</g>`;
  h += `<g id="cobija" opacity="0"><path d="M6306 ${J - 40}Q6316 ${J - 74} 6350 ${J - 72}Q6390 ${J - 78} 6402 ${J - 66}L6404 ${J - 38}Q6350 ${J - 30} 6306 ${J - 34}Z" fill="#a8433a" stroke="${INK}" stroke-width="1.8"/><path d="M6326 ${J - 68}l-6 32M6350 ${J - 72}l-3 38M6376 ${J - 74}l0 40" stroke="#e0ad1f" stroke-width="4"/><path d="M6427 ${J - 66} q10 -12 22 -4 q3 8 -5 10 q-12 2 -17 -6Z" fill="#8fb4c4" stroke="${INK}" stroke-width="1.4"/></g>`;
  h += `<g id="isaF" opacity="0">${titereG({ ...ISA_S, id: "if", hair: suelto("#c9c7c0") })}</g>`;
  h += calen("k0", 410, -346, 0.8, "AÑO") + calen("k1", 2960, 372, 1.25, "DÍAS") + calen("k2", 3860, 430, 1, "DÍAS") + calen("k3", 0, 0, 1.15, "DÍAS SOLA") + calen("k4", 6000, 420, 0.9, "AÑOS") ;
  h += nota("c0", 640, -128, 634, -52, "¿quién?", 17) + nota("c1", 1700, 372, 1935, 524, "un pueblo vacío", 46) + nota("c2", 5500, 420, 5640, 600, "30 remos", 46);
  return h;
}
const titereG = (o) => T3(gente(o));
const canoa = (L) => P([[-L, -20], [-L + 30, -14], [L - 30, -14], [L, -20], [L - 34, 16], [-L + 34, 16]], "#8a5a32", 2, 1.4, 26) + `<path d="M${-L + 30} -6H${L - 30}M${-L + 40} 4H${L - 40}" stroke="#5e3b20" stroke-width="2" opacity=".6"/>`;
function galeota() { // treinta remos: 15 de cada lado
  let h = `<path d="M-30 -60V-330" stroke="#6a4630" stroke-width="9"/>` + P([[-24, -318], [96, -286], [110, -110], [-24, -90]], "#f3ead6", 2, 2, 30) + `<path d="M36 -238 l10 14 l10 -20 l10 20 l10 -14 l-4 34 h-32Z" fill="#e0ad1f" stroke="${INK}" stroke-width="2"/>` + P([[-30, -330], [-86, -318], [-30, -302]], "#3b5a86", 1.6, 1, 16);
  h += `<g id="rem2">${Array.from({ length: 15 }, (_, i) => `<path d="M${-168 + i * 24} -44 l-16 62" stroke="#a98c6a" stroke-width="3.4"/>`).join("")}</g>`;
  h += P([[-225, -76], [-190, -58], [180, -58], [236, -96], [204, 14], [-186, 14]], "#7a4a30", 2.2, 1.6, 30) + `<path d="M-206 -40H212M-198 -16H206" stroke="#e0ad1f" stroke-width="4"/>` + P([[128, -58], [128, -100], [226, -106], [222, -80], [180, -58]], "#9a6440", 1.8, 1.2, 20) + `<rect x="146" y="-92" width="18" height="18" fill="#5b7480" stroke="${INK}" stroke-width="1.4"/><rect x="178" y="-94" width="18" height="18" fill="#5b7480" stroke="${INK}" stroke-width="1.4"/>`;
  return h + `<g id="rem1">${Array.from({ length: 15 }, (_, i) => `<path d="M${-176 + i * 24} -30 l-22 76" stroke="#e2c88a" stroke-width="4.4"/><path d="M${-196 + i * 24} 36 l-5 18" stroke="#c9a66b" stroke-width="8"/>`).join("")}</g>`;
}

// ================= 2. LOS MOMENTOS (atados a palabras) =================
const M = {};
function momentos() {
  M.zap = W("zapatos"); M.deja = W("deja"); M.cruzar = W("cruzar"); M.selva = W("selva"); M.van = W("van"); M.ahoga = W("ahoga"); M.som = W("sombrero"); M.dias = W("veinticinco"); M.nadie = W("nadie");
  M.ocho = W("ocho", 1); M.mueren = W("mueren"); M.siete = W("siete"); M.lev = W("levanta"); M.corta = W("corta"); M.suelas = W("suelas"); M.amarra = W("amarra"); M.camina = W("camina");
  M.sola = W("sola"); M.dosi = W("indigenas"); M.pelo = W("pelo"); M.quien = W("quien"); M.esposo = W("esposo"); M.veinte = W("veinte"); M.barco = W("barco"); M.el = W("dijo"); M.enf = W("enfermo"); M.ve = W("ve");
  M.notas = [[S[2] + 0.2, S[3] - 0.5], [S[3] + 0.6, S[4] - 0.5], [M.barco - 0.3, M.el - 0.1]];
}
const paso = (t, v = 9) => -Math.abs(Math.sin(t * v)) * 4;
// dónde está Isabel en la selva: [x, giro, caminando]
function isaSel(t) {
  if (t < S[1] + 0.6) return [4585 + 55 * eOut(pr(t, 0, 2.6)), 0, t < 2.4 ? 1 : 0];
  if (t < S[8] - 0.3) { const x = ISX - 260 * (1 - eIO(pr(t, S[6] - 0.9, M.ocho))); return [x, -88 * eIO(pr(t, M.siete + 0.25, S[7] + 0.5)), t < M.ocho && t > S[6] - 1 ? 1 : 0]; }
  const up = eBack(pr(t, M.lev - 0.1, M.lev + 0.55)), k = eIO(pr(t, M.camina - 0.2, M.dosi + 0.2)); return [lerp(ISX, 4640, pr(t, M.camina, M.dosi) * 0.75 + k * 0.25), -88 * (1 - up), k > 0 && k < 1 ? 1 : 0];
}
const canX = (t) => 2330 + 26 * (t - S[4]);
// ================= 3. LAS PARADAS: una por frase =================
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
const CAMS = [
  (t) => { const x = isaSel(t)[0]; return L3([x + 8, J - 62, 205], [x + 6, J - 62, 160], eIO(pr(t, M.zap - 0.55, M.zap + 0.35))); },        // su cara al salir → los zapatos
  (t) => L3(L3([312, -122, 330], [520, -165, 760], eIO(pr(t, M.deja - 0.2, M.deja + 1.2))), [900, 90, 1250], eIO(pr(t, M.cruzar - 0.7, M.cruzar + 0.7))), // la ventana con su retrato → ella → la cuesta
  (t) => [628, -84, 205],                                                                                     // su cara, el hilo en la mano
  (t) => [1560, 420, 1080],                                                                                   // los 31 en la cuesta
  (t) => L3([canX(t) + 20, J - 110, 520], [canX(t) + 170, J - 62, 330], eIO(pr(t, M.ahoga - 0.9, M.ahoga))),  // la canoa → el piloto y el sombrero
  (t) => [2960, J - 130, 560],                                                                                // el rancho y los días
  (t) => [3590, J - 190, 1080],                                                                               // ocho en fila
  (t) => [ISX - 110, J - 40, 330],                                                                            // tirada junto a sus hermanos
  (t) => { const a = [ISX + 6, J - 82, 205], b = [ISX - 58, J - 40, 250]; const c = L3(L3([ISX - 20, J - 60, 300], a, eIO(pr(t, M.lev - 0.2, M.lev + 0.5))), b, eIO(pr(t, M.corta - 0.3, M.corta + 0.4))); return L3(c, [isaSel(t)[0] + 20, J - 80, 420], eIO(pr(t, M.camina - 0.5, M.camina + 0.5))); }, // se levanta → las suelas → camina
  (t) => { const x = isaSel(t)[0]; return L3([x + 50, J - 110, 470], [x + 12, J - 82, 205], eIO(pr(t, M.pelo - 1.1, M.pelo - 0.1))); },        // ocho días → el pelo gris
  (t) => L3(L3([4700, J - 230, 700], [6086, J - 82, 215], eIO(pr(t, S[10] - 0.1, M.esposo + 0.1))), [6060, J - 105, 400], eIO(pr(t, M.esposo + 0.7, M.veinte + 0.2))), // siguiendo el hilo → él
  (t) => L3([5800, J - 130, 760], [6372, J - 66, 330], eIO(pr(t, M.el - 0.5, M.el + 0.6))),                    // el barco del rey → la cama
  (t) => L3([6345, J - 72, 330], [6322, J - 72, 270], eIO(pr(t, S[12] + 0.4, M.ve + 0.3))),                   // ella llega
];
