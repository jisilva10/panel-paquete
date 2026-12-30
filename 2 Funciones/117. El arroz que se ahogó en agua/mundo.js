// ================= 1. EL MUNDO: un valle arrocero en corte... servido en un plato hondo =================
// Ancho 0-3700; suelo de los arrozales y=1030; el plato es el cuenco que lo contiene; la mesa y el niño van a escala 45.
const bowl = (x) => 840 + 950 * (1 - Math.min(1, Math.abs((x - 1800) / 2130)) ** 3.2);
const MAR = 1000, SUELO = 1030, HONDO = 960;
function nube(x, y, s, a = "#f8f2e1", c2 = "#cfd3c6") { const b = [[-60, 0, 38], [-20, -22, 46], [30, -14, 40], [66, 4, 30], [0, 6, 40]]; return `<g transform="translate(${x} ${y}) scale(${s})">` + b.map(([p, c, r]) => `<ellipse cx="${p + 4}" cy="${c + 10}" rx="${r * 1.15}" ry="${r * 0.8}" fill="${c2}"/>`).join("") + b.map(([p, c, r]) => `<ellipse cx="${p}" cy="${c}" rx="${r * 1.15}" ry="${r * 0.8}" fill="${a}"/>`).join("") + `</g>`; }
function palma(x, y, s, c = "#8fa07a") { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q6 -50 2 -100" stroke="#a08e70" stroke-width="7" fill="none"/>` + [[-52, -92], [-44, -124], [-10, -142], [30, -136], [54, -108], [50, -80]].map(([a, b]) => `<path d="M2 -100 Q${a * 0.5} ${b - 14} ${a} ${b + 12} Q${a * 0.4} ${b + 8} 2 -100Z" fill="${c}"/>`).join("") + `</g>`; }
// mata de arroz: 0 sana, 1 con plaga, 2 ahogada
function arroz(x, y, s, k) {
  const col = ["#6f9a45", "#b9a54b", "#8d7a4a"][k], gr = ["#e2b33c", "#cdbb8a", "#8a7350"][k]; let b = "", e = "";
  for (let i = -3; i <= 3; i++) { const j = (rn() - 0.5) * 3; b += k === 2 ? `M${i} 0Q${f1(i * 5 + j)} -30 ${f1(i * 8 + j)} ${f1(-9 - rn() * 6)}` : `M${i} 0Q${f1(i * 1.8 + j)} -28 ${f1(i * 6.2 + j)} ${f1(-47 + Math.abs(i) * 6 + j)}`; }
  for (const d of k === 2 ? [-15, 13] : [-11, 3, 13]) e += k === 2 ? `M0 -14Q${d * 0.5} -34 ${d} -16` : `M0 -20Q${f1(d * 0.2)} -52 ${d} -${k ? 40 : 36}`;
  let h = `<path d="M-2 0Q-6 12 -11 20M0 0Q1 14 -2 26M2 0Q7 12 11 22M1 2Q4 14 5 24M-1 2Q-5 14 -6 25" stroke="#f0e2c0" stroke-width="1" fill="none" opacity=".85"/>`;
  h += `<path d="${b}" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="${b}" stroke="${col}" stroke-width="2.1" fill="none" stroke-linecap="round"/>`;
  h += `<path d="${e}" stroke="${INK}" stroke-width=".8" fill="none"/><path d="${e}" stroke="${INK}" stroke-width="3.7" stroke-dasharray="0 3.4" stroke-dashoffset="-18" fill="none" stroke-linecap="round"/><path d="${e}" stroke="${gr}" stroke-width="2.7" stroke-dasharray="0 3.4" stroke-dashoffset="-18" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${f1(x)} ${y}) scale(${s})">${h}</g>`;
}
const PAJA = (c = "#e3c274") => `<path d="M-13 -95 Q-10 -112 1 -112 Q12 -112 14 -95Z" fill="${c}"/><path d="M-27 -93 Q0 -103 29 -93 Q0 -87 -27 -93Z" fill="${c}"/><path d="M-13 -97 Q1 -101 14 -97 L14 -94 Q1 -98 -13 -94Z" fill="#a5482f"/>`;
const pelo = (c) => `<path d="M-14 -84 Q-18 -105 0 -105 Q15 -105 14 -93 Q4 -98 -5 -94 Q-8 -90 -9 -84Z" fill="${c}"/>`;
const BIG = `<path d="M3 -85 q4 -3 9 0 q-5 2 -9 0Z" fill="#3a2a20"/>`;
const TRENZA = `<path d="M-14 -90 Q-19 -76 -15 -58 L-9 -58 Q-11 -74 -8 -88Z" fill="#2c211c"/>`;
const MONO = `<circle cx="-13" cy="-100" r="7.5" fill="#c9c4ba"/><path d="M-14 -84 Q-18 -105 0 -105 Q15 -105 14 -93 Q4 -99 -5 -95 Q-8 -90 -9 -84Z" fill="#d9d4ca"/><path d="M1 -95 h9 v7 h-9Z" fill="#dfe8ea"/>`;
const golpe = (id, x, y, s, n, mes) => `<g transform="translate(${x} ${y}) scale(${s})"><g id="${id}"><rect x="-4" y="-46" width="8" height="48" fill="#7a5636" stroke="${INK}" stroke-width="1.4"/>${P([[-44, -112], [44, -112], [42, -44], [-42, -44]], "#efe0bd", 2, 1.2, 20)}<text x="0" y="-70" text-anchor="middle" font-family="Bagel" font-size="42" fill="#b23a2a">${n}</text><text x="0" y="-51" text-anchor="middle" font-family="Rye" font-size="11.5" fill="${INK}">${mes}</text></g></g>`;
const saco = (id, x, y) => `<g id="${id}"><path d="M${x - 17} ${y} Q${x - 21} ${y - 9} ${x - 15} ${y - 17} L${x + 15} ${y - 17} Q${x + 21} ${y - 9} ${x + 17} ${y}Z" fill="#dcc79a" stroke="${INK}" stroke-width="1.4"/><path d="M${x - 13} ${y - 13} h26" stroke="#a5482f" stroke-width="2"/></g>`;
const SACOS = [[1548, 0], [1586, 0], [1624, 0], [1567, 1], [1605, 1], [1548, 2], [1586, 2], [1624, 2], [1586, 3]].map(([x, r]) => [x, 1008 - r * 17]);
const PLAGA = Array.from({ length: 16 }, (_, i) => { const x = 1180 + ((i * 83) % 330), y = 925 + ((i * 37) % 80); return [x, x > 1405 ? Math.max(y, 982) : y, 0.6 + (i % 3) * 0.2]; });
const xsA = []; for (let x = 1040; x < 1530; x += 41) xsA.push(x);
const xsB = []; for (let x = 2160; x < 3690; x += 38) xsB.push(x);

function cocina() {
  const s = [];
  s.push(`<rect x="-260" y="-420" width="520" height="640" fill="#ecd3a4"/><rect x="-260" y="-420" width="520" height="640" fill="url(#azul)"/>`);
  s.push(`<rect x="-120" y="-196" width="92" height="5" fill="#8a5f3a" stroke="${INK}" stroke-width=".9"/>` + [[-104, "#b8452e"], [-76, "#4f7c86"], [-48, "#d9a93a"]].map(([x, c]) => `<path d="M${x - 10} -196 L${x - 11} -214 L${x + 11} -214 L${x + 10} -196Z" fill="${c}" stroke="${INK}" stroke-width=".9"/><rect x="${x - 13}" y="-217" width="26" height="4" fill="${c}" stroke="${INK}" stroke-width=".9"/>`).join(""));
  s.push(`<rect x="34" y="-232" width="66" height="62" fill="#a9c3c8" stroke="${INK}" stroke-width="1"/><path d="M34 -190 Q56 -200 100 -184 V-170 H34Z" fill="#8fa07a"/><path d="M67 -232 V-170 M34 -201 H100" stroke="#f6eedb" stroke-width="3.4"/><rect x="31" y="-235" width="72" height="68" fill="none" stroke="#8a5f3a" stroke-width="4"/>`);
  s.push(`<path d="M0 -420 V-168" stroke="${INK}" stroke-width="1"/><path d="M-22 -150 Q-18 -170 0 -170 Q18 -170 22 -150Z" fill="#b8452e" stroke="${INK}" stroke-width="1"/><circle cx="0" cy="-148" r="5" fill="#fff0b0"/><circle cx="0" cy="-140" r="70" fill="url(#glow)" opacity=".6"/>`);
  s.push(`<g id="abu">${titere({ id: "abu", shirt: "#7f9f8a", skin: "#d9a67c", hair: MONO, stick: 0 }, 0, 0, 1.12, false)}</g>`);
  s.push(`<g id="nino">${titere({ id: "nino", shirt: "#e0a732", skin: "#d9a67c", hair: pelo("#2c211c") + `<path class="mo" d="M3.4 -79.6 Q7 -83.6 10.8 -80 L10.5 -79.2 Q7 -82.2 3.9 -78.8Z" fill="#6b2323"/>`, stick: 0 }, 0, 0, 1, false)}</g>`);
  s.push(`<g id="cuch"><g stroke="#fffaf0" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" fill="#fffaf0"><path d="M10 -62 Q24 -54 36 -68 L33 -72 Q22 -61 11 -69Z M33 -71 L44 -100"/><ellipse cx="46" cy="-105" rx="4" ry="6.4" transform="rotate(20 46 -105)"/><circle cx="35" cy="-71" r="4.2"/></g><path d="M10 -62 Q24 -54 36 -68 L33 -72 Q22 -61 11 -69Z" fill="#e0a732" stroke="${INK}" stroke-width=".9"/><path d="M33 -71 L44 -100" stroke="${INK}" stroke-width="2.6"/><path d="M33 -71 L44 -100" stroke="#c9ced0" stroke-width="1.6"/><ellipse cx="46" cy="-105" rx="4" ry="6.4" transform="rotate(20 46 -105)" fill="#d9dee0" stroke="${INK}" stroke-width=".8"/><circle cx="35" cy="-71" r="4.2" fill="#d9a67c" stroke="${INK}" stroke-width=".8"/></g>`);
  s.push(`<rect x="-260" y="-38.7" width="520" height="300" fill="#f3e6cc"/><rect x="-260" y="-38.7" width="520" height="300" fill="url(#cuadros)"/><path d="M-260 -38.7 H260" stroke="${INK}" stroke-width="1"/>`);
  s.push(`<g transform="translate(78 -34)"><path d="M-20 0 L-22 -26 H22 L20 0Z" fill="#8b9499" stroke="${INK}" stroke-width="1"/><path d="M6 0 L7 -26 H22 L20 0Z" fill="#646d73" opacity=".5"/><path d="M-22 -20 h-6 v6 h6 M22 -20 h6 v6 h-6" stroke="${INK}" stroke-width="2" fill="none"/><ellipse cx="0" cy="-26" rx="22" ry="4" fill="#4d4640" stroke="${INK}" stroke-width="1"/></g>`);
  s.push(`<g transform="translate(-66 -30)"><path d="M-7 0 L-9 -24 H9 L7 0Z" fill="#e9f0ea" opacity=".85" stroke="${INK}" stroke-width=".9"/><path d="M-7 0 L-8.4 -17 H8.4 L7 0Z" fill="#e08a3a"/></g>`);
  return `<g transform="translate(1800 3700) scale(45)">${s.join("")}</g>`;
}

function build() {
  let h = cocina();
  // el plato: primero la loza entera; encima el paisaje; al final el borde
  const inn = []; for (let x = -330; x <= 3930; x += 30) inn.push([x, bowl(x)]);
  const din = sm(inn, false), out = `M-330 840 L-470 812 Q-500 840 -440 880 Q-330 1000 -210 1240 Q60 1800 760 1890 L820 1960 H2780 L2840 1890 Q3540 1800 3810 1240 Q3930 1000 4040 880 Q4100 840 4070 812 L3930 840`;
  h += `<ellipse cx="1800" cy="1985" rx="1900" ry="70" fill="#3a2a20" opacity=".22"/><path d="${out}Z" fill="#e6dcc6"/>`;
  // el aire del valle (se desvanece al alejarse: entonces se ve la cocina)
  h += `<g id="atmo"><rect x="-3000" y="-2600" width="9600" height="4560" fill="url(#sky)"/>`;
  h += `<g id="sol"><circle cx="0" cy="0" r="230" fill="url(#glow)"/>${Array.from({ length: 14 }, (_, i) => `<path d="M-9 -108 L0 -152 L9 -108Z" fill="#e9a93a" stroke="${INK}" stroke-width="1.6" transform="rotate(${i * 25.7})"/>`).join("")}<circle cx="0" cy="0" r="96" fill="#f3c04a" stroke="${INK}" stroke-width="2.4"/></g>`;
  h += nube(1050, 380, 1.1) + nube(1420, 610, 0.7) + nube(150, 250, 0.9) + nube(760, 180, 0.7) + nube(1455, 762, 0.5) + nube(1610, 735, 0.42) + nube(1300, 838, 0.26) + nube(1400, 822, 0.22) + `<path d="M1530 790 q7 -7 14 0 q7 -7 14 0 M1500 806 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  { const p = [[600, 1045]]; for (let x = 600; x <= 3950; x += 50) { const q = Math.min(1, (x - 600) / 420); p.push([x, 1010 - q * (105 + Math.abs(Math.sin(x * 0.0041)) * 70 + Math.abs(Math.sin(x * 0.011)) * 22)]); }; p.push([3950, 1045]); h += `<path d="${rough(p, true, 3, 40)}" fill="#c3cdb8"/>`; }
  { const p = [[860, 1045]]; for (let x = 860; x <= 3950; x += 40) { const q = Math.min(1, (x - 860) / 240); p.push([x, 1010 - q * (48 + Math.abs(Math.sin(x * 0.023)) * 16 + Math.abs(Math.sin(x * 0.051)) * 9)]); }; p.push([3950, 1045]); h += `<path d="${rough(p, true, 3, 30)}" fill="#a9b893"/>`; }
  h += [1130, 1290, 2230, 2300, 2520, 2850, 2915, 3640, 3700].map((x, i) => palma(x, 968, 0.75 + (i % 3) * 0.18)).join("");
  h += `<g id="lluvia"><rect x="-3000" y="-2600" width="9600" height="4560" fill="#5c6f78" opacity=".34"/>${[0, 1].map((k) => `<path class="gota" d="${Array.from({ length: 82 }, (_, i) => `M${1000 + i * 40 + k * 20} -300l-150 1330`).join("")}" stroke="${k ? "#eaf1ef" : "#54707c"}" stroke-width="${k ? 1.8 : 2.4}" stroke-dasharray="${k ? "26 74" : "34 96"}" fill="none" opacity=".75"/>`).join("")}` + nube(1720, 330, 1.7, "#8b979b", "#66757b") + nube(2080, 260, 2, "#7f8c91", "#5d6b72") + nube(2480, 340, 1.8, "#8b979b", "#66757b") + nube(2900, 270, 1.9, "#7f8c91", "#5d6b72") + nube(3320, 330, 1.8, "#8b979b", "#66757b") + nube(3700, 260, 1.6, "#7f8c91", "#5d6b72") + nube(2300, 860, 0.34, "#98a4a7", "#77868c") + nube(2440, 838, 0.28, "#8b979b", "#6d7c82") + nube(2590, 700, 0.62, "#98a4a7", "#77868c") + nube(2790, 672, 0.7, "#8b979b", "#6d7c82") + nube(2960, 706, 0.5, "#98a4a7", "#77868c") + `</g></g>`;
  // ---- la tierra y el agua, recortadas por el cuenco del plato
  h += `<clipPath id="bw"><path d="${din}L3930 -3000L-330 -3000Z"/></clipPath><g clip-path="url(#bw)">`;
  // mar
  h += `<rect x="-330" y="${MAR}" width="1300" height="800" fill="url(#wat)"/><rect id="tibio" x="-330" y="${MAR}" width="1300" height="190" fill="url(#calor)"/>`;
  h += [0, 1, 2].map((i) => `<g id="pez${i}"><path d="M-26 0 Q0 -17 26 0 Q0 17 -26 0Z M-24 0 L-42 -11 L-39 0 L-42 11Z" fill="${["#d9824a", "#c9b25a", "#8fb0a8"][i]}" stroke="${INK}" stroke-width="1.8"/><circle cx="14" cy="-3" r="2.4" fill="${INK}"/></g>`).join("");
  h += `<path id="ola" d="" stroke="#eef5f2" stroke-width="5" fill="none"/>`;
  h += `<g id="vapor">${[120, 230, 340, 450, 560].map((x) => `<path d="M${x} 985 q-22 -34 0 -66 q22 -34 0 -68" stroke="#d4643a" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="44 26"/>`).join("")}</g>`;
  // suelo
  const g = [[-330, 1100], [-60, 1330], [260, 1400], [560, 1330], [760, 1160], [880, 990], [960, 968], [1012, 968], [1026, SUELO], [1530, SUELO], [1650, SUELO], [1672, 880], [1742, 880], [1770, 1110], [1800, 1140], [1990, 1140], [2022, 1110], [2046, 940], [2098, 940], [2122, SUELO], [3700, SUELO], [3830, 880], [3960, 870], [3960, 1900], [-330, 1900]];
  h += `<path id="rio" d="" fill="url(#wat)" stroke="${INK}" stroke-width="1.6"/>`;
  h += `<rect x="1016" y="1016" width="640" height="18" fill="#7fa3a8"/><path id="aguaB" d="" fill="#6f959c"/>`;
  const gd = rough(g, true, 2.2, 30);
  h += `<clipPath id="gc"><path d="${gd}"/></clipPath><path d="${gd}" fill="#7c5a3a"/><g clip-path="url(#gc)">`;
  h += `<path d="${rough([[-330, 1080], [900, 1075], [1500, 1092], [2300, 1080], [3000, 1096], [3960, 1078], [3960, 1900], [-330, 1900]], true, 5, 50)}" fill="#a77c4c"/>`;
  h += `<path d="${rough([[-330, 1235], [800, 1215], [1700, 1262], [2600, 1225], [3960, 1250], [3960, 1900], [-330, 1900]], true, 6, 60)}" fill="#c59f67"/>`;
  h += `<path d="${rough([[-330, 1450], [900, 1420], [1900, 1475], [2900, 1430], [3960, 1460], [3960, 1900], [-330, 1900]], true, 6, 60)}" fill="#ab8656"/><rect x="-330" y="860" width="4300" height="1040" fill="url(#dots)"/>`;
  { let p = ""; for (let i = 0; i < 90; i++) { const x = -200 + rn() * 4000, y = 1290 + rn() * 420, r = 7 + rn() * 15; p += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r * 0.62)}" fill="${rn() < 0.5 ? "#d9c39a" : "#8f7556"}" stroke="${INK}" stroke-width="1.2" opacity=".8"/>`; } h += p; }
  h += `<path d="${sm(g.slice(5, 23).map(([x, y]) => [x, y + 3]), false)}" fill="none" stroke="#5f4229" stroke-width="7" opacity=".6"/></g>`;
  h += `<path d="${gd}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  h += `<path d="M1668 882 q8 -14 14 -2 q6 -15 14 0 q8 -13 15 0 q8 -13 16 0 q7 -12 14 1" stroke="#6f8a45" stroke-width="4" fill="none"/><path d="M2046 942 q8 -13 14 -2 q8 -13 16 0 q8 -12 18 1" stroke="#6f8a45" stroke-width="4" fill="none"/>`;
  // termómetro del mar
  h += `<g transform="translate(660 0)"><rect x="-26" y="560" width="52" height="560" rx="26" fill="#f7f1e2" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="1120" r="48" fill="#f7f1e2" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="1120" r="34" fill="#c23b28"/><rect id="merc" x="-11" y="900" width="22" height="220" fill="#c23b28"/>${Array.from({ length: 9 }, (_, i) => `<path d="M26 ${620 + i * 50} h-${i % 2 ? 12 : 20}" stroke="${INK}" stroke-width="3"/>`).join("")}</g>`;
  h += golpe("g1", 965, 968, 1.7, 1, "OCTUBRE");
  // arrozal A: el que recibe el calor y las plagas
  h += `<g id="aSano">${xsA.map((x) => arroz(x, SUELO, 1, 0)).join("")}</g><g id="aMalo">${xsA.map((x, i) => arroz(x, SUELO, 1, i % 4 === 2 ? 0 : 1)).join("")}</g>`;
  h += `<g id="rana"><path d="M-9 0 Q-12 -9 0 -10 Q11 -11 12 -2 L12 0Z" fill="#7fae3f" stroke="${INK}" stroke-width=".9"/><circle cx="7" cy="-10" r="3.2" fill="#a9cc62" stroke="${INK}" stroke-width=".8"/><circle cx="8" cy="-10.4" r="1.3" fill="${INK}"/><path d="M5 -4 q4 1.6 7 -.6" stroke="${INK}" stroke-width=".8" fill="none"/><path d="M-9 0 q-3 -7 5 -6" stroke="${INK}" stroke-width=".9" fill="none"/></g>`;
  h += `<rect x="1526" y="1008" width="122" height="7" fill="#8a5f3a" stroke="${INK}" stroke-width="1.3"/><path d="M1538 1015 V1034 M1636 1015 V1034" stroke="#6a4a30" stroke-width="6"/>` + SACOS.map(([x, y], i) => saco("sa" + i, x, y)).join("");
  h += `<g id="jose">${titere({ id: "jose", shirt: "#c65f3c", pants: "#4b5a6a", skin: "#b98056", hair: BIG, hat: PAJA(), stick: 0 }, 0, 0, 1.25, false)}</g>`;
  h += `<rect x="1016" y="1016" width="640" height="16" fill="#8fb6bb" opacity=".5"/><path d="M1024 1016 H1652" stroke="#eef5f2" stroke-width="1.6" stroke-dasharray="40 14 12 20"/>`;
  h += PLAGA.map((_, i) => `<g id="pl${i}"><ellipse cx="-3" cy="-5" rx="6" ry="3" transform="rotate(-28 -3 -5)" fill="#f4eed8" stroke="${INK}" stroke-width=".6"/><ellipse cx="3" cy="-5" rx="6" ry="3" transform="rotate(28 3 -5)" fill="#f4eed8" stroke="${INK}" stroke-width=".6"/><ellipse cx="0" cy="0" rx="7" ry="3.6" fill="#7a4a24" stroke="${INK}" stroke-width=".9"/><circle cx="6.6" cy="-.4" r="2.4" fill="#4a2a18"/></g>`).join("");
  // río y su dique
  h += golpe("g2", 1707, 880, 1.25, 2, "NOVIEMBRE");
  h += `<g id="derrame"><path d="M2040 934 Q2080 926 2104 946 Q2126 972 2128 1022" stroke="#6f959c" stroke-width="20" fill="none" stroke-linecap="round"/><path id="derrL" d="M2040 930 Q2080 922 2106 944 Q2128 970 2130 1022" stroke="#eef5f2" stroke-width="4" stroke-dasharray="20 16" fill="none"/></g>`;
  // arrozal B: el que se ahoga
  h += `<g id="bSano">${xsB.map((x) => arroz(x, SUELO, 1, 0)).join("")}</g><g id="bMuerto">${xsB.map((x) => arroz(x, SUELO, 1, 2)).join("")}</g>`;
  // calendario de la semana
  h += `<g transform="translate(2408 1034)"><rect x="-2" y="-124" width="4" height="124" fill="#7a5636" stroke="${INK}" stroke-width=".8"/>${P([[-25, -178], [25, -178], [25, -122], [-25, -122]], "#fbf7ee", 1.2, .8, 12)}<path d="M-25 -178 h50 v13 h-50Z" fill="#b23a2a"/><text x="0" y="-168" text-anchor="middle" font-family="Lilita" font-size="9.5" fill="#fff8ea">DÍA</text><text id="dia" x="0" y="-131" text-anchor="middle" font-family="Bagel" font-size="34" fill="${INK}">1</text></g>`;
  // la familia
  h += `<g id="fam1">${titere({ id: "fam1", shirt: "#b8577a", pants: "#4b5a6a", skin: "#c08a60", hair: pelo("#2c211c") + TRENZA, stick: 0 }, 0, 0, 1.4, false)}</g><g id="fam2">${titere({ id: "fam2", shirt: "#5d86a8", pants: "#4b4a3a", skin: "#b98056", hair: pelo("#4a3a30") + BIG, hat: PAJA("#d9b45e"), stick: 0 }, 0, 0, 1.4, true)}</g>`;
  h += `<g transform="translate(2585 1034)"><rect x="-2.5" y="-150" width="5" height="150" fill="#7a5636" stroke="${INK}" stroke-width=".9"/>${P([[-38, -222], [38, -222], [38, -146], [-38, -146]], "#fbf7ee", 1.4, .8, 14)}<path d="M-38 -222 h76 v17 h-76Z" fill="#6f8a45"/><text x="0" y="-209" text-anchor="middle" font-family="Lilita" font-size="12" fill="#fff8ea">COSECHA</text>${Array.from({ length: 14 }, (_, i) => `<rect x="${-33 + (i % 5) * 13.6}" y="${-200 + Math.floor(i / 5) * 16}" width="11" height="13" fill="${i === 13 ? "#ffd23f" : "#efe3c4"}" stroke="${INK}" stroke-width=".7"/>`).join("")}<g id="tacha">${[0, 1, 2].map((i) => `<path d="M${-31 + i * 13.6} -198 l7 9 m0 -9 l-7 9" stroke="#b23a2a" stroke-width="1.8"/>`).join("")}</g></g>`;
  // casa sobre pilotes: portal, ventana con lo real, contador
  h += `<g id="casa">` + [3095, 3250, 3400, 3575].map((x) => `<rect x="${x - 6}" y="850" width="12" height="184" fill="#7a5636" stroke="${INK}" stroke-width="1.6"/>`).join("");
  h += P([[3262, 612], [3592, 612], [3592, 850], [3262, 850]], "#cfa878", 2, 1.4, 30) + [636, 660, 684, 708, 732, 756, 780, 804, 828].map((y) => `<path d="M3264 ${y} H3590" stroke="#8a6238" stroke-width="1.4" opacity=".6"/>`).join("") + P([[3050, 850], [3604, 850], [3604, 862], [3050, 862]], "#8a5f3a", 1.8, 1, 30);
  h += `<rect x="3056" y="640" width="8" height="210" fill="#7a5636" stroke="${INK}" stroke-width="1.4"/>` + P([[3034, 640], [3262, 600], [3262, 582], [3034, 622]], "#a9573a", 1.8, 1, 24) + P([[3240, 618], [3330, 520], [3540, 520], [3620, 618]], "#b8633f", 2.2, 1.4, 26) + [3300, 3345, 3390, 3435, 3480, 3525, 3565].map((x) => `<path d="M${x} 616 L${3435 + (x - 3435) * 0.68} 522" stroke="#7d3b24" stroke-width="1.6"/>`).join("");
  h += `<rect x="3303" y="636" width="254" height="160" fill="#f6eedb" stroke="${INK}" stroke-width="2"/><rect x="3312" y="645" width="236" height="133" fill="#cfe0e2"/><rect id="ven-vacio" x="3312" y="645" width="236" height="133" fill="url(#hatch)"/><image id="ven-img" x="3312" y="645" width="236" height="133" preserveAspectRatio="xMidYMid slice"/><rect x="3312" y="645" width="236" height="133" fill="none" stroke="${INK}" stroke-width="1.6"/><g id="hojaL"><path d="M3312 645 h118 v133 h-118Z" fill="#7fa08a" stroke="${INK}" stroke-width="1.6"/><path d="M3322 660 h98 M3322 680 h98 M3322 700 h98 M3322 720 h98 M3322 740 h98 M3322 760 h98" stroke="#55755f" stroke-width="4"/></g><g id="hojaR"><path d="M3430 645 h118 v133 h-118Z" fill="#7fa08a" stroke="${INK}" stroke-width="1.6"/><path d="M3440 660 h98 M3440 680 h98 M3440 700 h98 M3440 720 h98 M3440 740 h98 M3440 760 h98" stroke="#55755f" stroke-width="4"/></g><text x="3430" y="790.5" text-anchor="middle" font-family="Lilita" font-size="9" fill="${INK}">Guayas, noviembre de 2026 · Foto: Corpcom / Primicias</text>`;
  h += `<path d="M3330 862 V880 M3530 862 V880" stroke="${INK}" stroke-width="2.4"/>${P([[3300, 878], [3560, 878], [3560, 958], [3300, 958]], "#3f3027", 2, 1, 26)}${[0, 1, 2, 3, 4].map((i) => `<rect x="${3312 + i * 42 + (i > 1 ? 12 : 0)}" y="886" width="38" height="46" rx="4" fill="#fbf7ee" stroke="${INK}" stroke-width="1.4"/><text id="d${i}" x="${3331 + i * 42 + (i > 1 ? 12 : 0)}" y="923" text-anchor="middle" font-family="Bagel" font-size="40" fill="#b23a2a">0</text>`).join("")}<circle cx="3402" cy="928" r="3.6" fill="#fbf7ee"/><text x="3430" y="951" text-anchor="middle" font-family="Lilita" font-size="14" fill="#ffd23f">HECTÁREAS, SEGÚN EL GREMIO</text></g>`;
  // el del portal con la semilla
  h += `<g id="don">${titere({ id: "don", shirt: "#e9e0c8", pants: "#5a4a3a", skin: "#a87450", hair: pelo("#d9d4ca") + `<path d="M3 -85 q4 -3 9 0 q-5 2 -9 0Z" fill="#e9e4da"/>`, hat: PAJA("#e8cf8e"), stick: 0 }, 0, 0, 1.3, true)}</g>`;
  h += `<g transform="translate(3205 850)"><path d="M-24 0 Q-31 -24 -20 -42 Q0 -50 20 -42 Q31 -24 24 0Z" fill="#dcc79a" stroke="${INK}" stroke-width="1.8"/><ellipse cx="0" cy="-43" rx="20" ry="6" fill="#e2b33c" stroke="${INK}" stroke-width="1.4"/><text x="0" y="-14" text-anchor="middle" font-family="Rye" font-size="9.5" fill="${INK}">SEMILLA</text></g>`;
  h += `<rect id="p3" x="3007.4" y="980" width="9.2" height="54" fill="#7a5636" stroke="${INK}" stroke-width="1.6"/>`;
  h += golpe("g3", 3012, 996, 1.15, 3, "2027");
    // la canoa
  h += `<g id="canoa">${titere({ id: "can", shirt: "#4f7c86", pants: "#4b4a3a", skin: "#b98056", hair: pelo("#2c211c"), hat: `<path d="M-13 -92 Q-12 -107 1 -107 Q13 -107 13 -94Z" fill="#b23a2a"/><path d="M10 -95 L26 -92 L13 -90Z" fill="#b23a2a"/>`, stick: 0 }, 10, 6, 1.25, true)}<path d="M-20 -52 Q-44 -78 -28 -98 Q-26 -84 -14 -62Z" fill="#c9ced0" stroke="${INK}" stroke-width="1.4"/><path d="M-20 -58 L-10 -40" stroke="#7a5636" stroke-width="5"/>` + [48, 66, 84].map((x, i) => `<g transform="translate(${x} -14) rotate(${14 + i * 6})"><path d="M-9 0 L-13 -44 M-4 0 L-5 -50 M1 0 L3 -50 M6 0 L12 -44" stroke="${INK}" stroke-width="5"/><path d="M-9 0 L-13 -44 M-4 0 L-5 -50 M1 0 L3 -50 M6 0 L12 -44" stroke="#dcae3e" stroke-width="3.4"/><rect x="-11" y="-20" width="20" height="5" fill="#a5482f" stroke="${INK}" stroke-width="1"/></g>`).join("") + P([[-118, -26], [-80, -14], [80, -14], [124, -26], [96, 12], [-90, 12]], "#9a6a3e", 2, 1, 26) + `<path d="M-100 -6 Q0 6 104 -8" stroke="#6a4526" stroke-width="3" fill="none"/></g>`;
  // el agua por delante: lo hundido se ve bajo el agua
  h += `<path id="aguaF" d="" fill="#7fa6ab" opacity=".5"/><path id="aguaT" d="" stroke="#eef5f2" stroke-width="2.4" fill="none" stroke-dasharray="60 18 20 26"/>`;
  h += `</g>`;
  // el borde de loza, por delante
  h += `<path fill-rule="evenodd" d="${out}Z ${din}Z" fill="#fbf6ea"/><path d="${out}" fill="none" stroke="${INK}" stroke-width="7"/><path d="${din}" fill="none" stroke="${INK}" stroke-width="5"/><path d="M-425 850 Q-330 960 -215 1190 Q50 1740 770 1836 H2830 Q3550 1740 3815 1190 Q3930 960 4025 850" stroke="#3f7a8c" stroke-width="16" fill="none"/>`;
  // notas a mano
  h += nota("c0", 1200, 902, 1245, 985, "así crece, con poquita agua", 15) + nota("c1", 90, 800, 330, 985, "el mar, más caliente", 62);
  h += nota("c2", 1458, 868, 1590, 935, "45 % menos por hectárea", 20) + nota("c3", 2180, 790, 2095, 925, "se sale", 62);
  return h;
}

// ================= 2. LOS MOMENTOS =================
const M = {};
function momentos() {
  M.pero = S[1]; M.bajo = W("bajo", 1); M.vive = W("vive", 1); M.calor = W("calor", 1); M.calienta = W("calienta"); M.plagas = W("plagas"); M.mitad = W("mitad");
  M.lluvia = W("lluvia"); M.sale = W("sale"); M.entra = W("entra"); M.crece = W("crece"); M.tapado = W("tapado"); M.semana = W("semana"); M.morir = W("morir");
  M.cosecha = W("cosecha"); M.contaba = W("contaba"); M.perdidas = W("perdidas"); M.canoa = W("canoa"); M.tres = W("tres"); M.sembrar = W("sembrar"); M.sobro = W("sobro"); M.plato = W("plato");
  M.notas = [[S[2] + 0.5, S[3] - 0.3], [M.calienta - 0.2, M.plagas - 0.5], [S[4] + 0.5, S[5] - 0.3], [M.sale, S[6] - 0.4]];
}
const nivelB = (t) => { let v = lerp(HONDO, 1016, eIO(pr(t, S[2] + 0.4, S[2] + 1.6))); v = lerp(v, 1009, eIO(pr(t, M.entra - 0.2, M.entra + 0.9))); return lerp(v, HONDO, eIO(pr(t, M.tapado - 0.1, M.tapado + 1.3))) + Math.sin(t * 1.8) * 0.7; };
const nivelR = (t) => lerp(lerp(934, 1046, eIO(pr(t, S[2] + 0.4, S[2] + 1.6))), 932, eIO(pr(t, M.lluvia - 0.2, M.sale + 0.1)));
const canX = (t) => 2990 - Math.max(0, t - S[9] + 1) * 8 - 170 * eIO(pr(t, S[10] - 0.5, S[10] + 1.3));

// ================= 3. LAS PARADAS =================
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
const CAMS = [
  (t) => L3([1900, -240, 4300], [1700, 150, 8600], eIO(pr(t, 0.05, 3))),
  (t) => L3([1800, 700, 5200], [2500, 880, 830], eIO(pr(t, S[1] + 0.2, M.bajo + 0.2))),
  (t) => [1285, 978, 225],
  (t) => L3([500, 900, 1080], [1330, 925, 470], eIO(pr(t, M.plagas - 0.9, M.plagas + 0.5))),
  (t) => [1525, 938, 285],
  (t) => L3([1960, 700, 1150], [1960, 860, 900], eIO(pr(t, S[5], S[6] - 0.8))),
  (t) => [2362, 972, 205],
  (t) => [2672, 903, 330],
  (t) => [3428, 792, 400],
  (t) => [canX(Math.min(t, S[10] - 0.5)) - 38, 905, 330],
  (t) => [3100, 830, 370],
  (t) => L3([3000, 850, 700], [1800, 560, 5600], eIO(pr(t, S[11] - 0.1, S[11] + 2.4))),
  (t) => [1880, -60, 5000],
];
