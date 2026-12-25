// ================= 1. EL MUNDO: Berlín, 9 de noviembre de 1989, de noche, en corte (calle en y=0) =================
// centro de prensa (0-900) · edificio de departamentos (1100-1900) · el mando (2020-2360) · caseta del paso (2450-2960) · barrera (3330) · muro y torres · Berlín Occidental (3850+)
const NS = 'style="stroke:none"';
const pieza = (c, id, tf = "") => `<g ${id ? `id="${id}"` : ""} ${tf ? `transform="${tf}"` : ""}><g class="shd" transform="translate(4 5)">${c}</g><g class="brd">${c}</g><g class="top">${c}</g></g>`;
// cabeza de frente; el cuello en (0,0)
function cabeza(o) {
  const s = o.skin || "#e8b994", hc = o.hc || "#5a4030";
  let h = `<rect x="-9" y="-8" width="18" height="16" fill="${s}"/><circle cx="-30" cy="-36" r="6.5" fill="${s}"/><circle cx="30" cy="-36" r="6.5" fill="${s}"/>`;
  if (o.atras) h += o.atras;
  h += `<path d="M-29 -45Q-32 -8 -13 1Q0 6 13 1Q32 -8 29 -45Q27 -77 0 -77Q-27 -77 -29 -45Z" fill="${s}"/><path d="M12 -74Q30 -66 29 -40Q30 -10 10 2Q22 -20 18 -45Z" fill="#7a3d1e" opacity=".16" ${NS}/>`;
  h += `<circle cx="-18" cy="-26" r="6" fill="#dd7f63" opacity=".35" ${NS}/><circle cx="18" cy="-26" r="6" fill="#dd7f63" opacity=".35" ${NS}/>`;
  h += `<g class="ojos"><ellipse cx="-11.5" cy="-42" rx="6.6" ry="5.6" fill="#fffdf6"/><ellipse cx="11.5" cy="-42" rx="6.6" ry="5.6" fill="#fffdf6"/><g class="pu"><circle cx="-11.5" cy="-42" r="3" fill="#1f1622"/><circle cx="11.5" cy="-42" r="3" fill="#1f1622"/></g></g>`;
  h += `<path class="cj" d="M-19 -53Q-12 -57 -5 -53" style="fill:none;stroke:${o.cj || hc};stroke-width:4;stroke-linecap:round"/><path class="cj" d="M19 -53Q12 -57 5 -53" style="fill:none;stroke:${o.cj || hc};stroke-width:4;stroke-linecap:round"/>`;
  h += `<path d="M-1 -40Q8 -27 3 -25Q-2 -23 -6 -26" style="fill:none;stroke-width:1.8"/>`;
  if (o.bigote) h += `<path d="M-13 -19Q-7 -26 0 -21Q7 -26 13 -19Q6 -16 0 -18Q-6 -16 -13 -19Z" fill="${hc}"/>`;
  h += `<ellipse class="bo" cx="0" cy="-12" rx="8" ry="1.3" fill="#6b2323"/>`;
  return h + (o.pelo || "") + (o.encima || "");
}
const PELOS = {
  corto: (c) => `<path d="M-31 -46Q-36 -84 0 -86Q36 -84 31 -46Q28 -62 16 -66Q-8 -62 -22 -68Q-28 -60 -31 -46Z" fill="${c}"/>`,
  gris: (c) => `<path d="M-31 -44Q-37 -72 -24 -82Q-12 -94 6 -92Q28 -90 32 -68Q34 -54 31 -44Q29 -58 24 -64Q10 -72 -4 -70Q-20 -70 -26 -62Q-30 -54 -31 -44Z" fill="${c}"/><path d="M-20 -80Q-8 -88 4 -72M-6 -88Q8 -88 16 -72M10 -90Q24 -84 26 -68" style="fill:none;stroke:#6c6a66;stroke-width:1.4"/>`,
  largo: (c) => `<path d="M-31 -46Q-36 -86 0 -88Q36 -86 31 -46Q28 -60 12 -68Q-6 -58 -24 -62Q-29 -56 -31 -46Z" fill="${c}"/>`,
  rulos: (c) => [[-28, -58, 13], [-20, -76, 14], [0, -84, 15], [20, -76, 14], [28, -58, 13]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(""),
  gorro: (c) => `<path d="M-32 -50Q-34 -92 0 -94Q34 -92 32 -50Q0 -62 -32 -50Z" fill="${c}"/><circle cx="0" cy="-96" r="8" fill="#f4ecd8"/><path d="M-33 -50Q0 -64 33 -50L33 -60Q0 -73 -33 -60Z" fill="#f4ecd8"/>`,
  calvo: (c) => `<path d="M-31 -40Q-37 -58 -28 -64Q-26 -50 -31 -40ZM31 -40Q37 -58 28 -64Q26 -50 31 -40Z" fill="${c}"/>`,
};
const LARGO = (c) => `<path d="M-32 -50Q-46 0 -34 14L34 14Q46 0 32 -50Z" fill="${c}"/>`;
const GORRA_OF = `<path d="M-40 -70Q-44 -92 0 -99Q44 -92 40 -70Q0 -80 -40 -70Z" fill="#7f8468"/><path d="M-33 -58L-35 -73Q0 -83 35 -73L33 -58Q0 -67 -33 -58Z" fill="#3f6b45"/><path d="M-32 -58Q0 -70 32 -58Q20 -47 0 -48Q-20 -47 -32 -58Z" fill="#1f1d1d"/><circle cx="0" cy="-74" r="6" fill="#e2b93c"/><circle cx="0" cy="-74" r="2.6" fill="#b23a2a"/>`;
const LENTES = `<path d="M-21 -49H-3V-40Q-4 -33 -12 -33Q-20 -33 -21 -40ZM21 -49H3V-40Q4 -33 12 -33Q20 -33 21 -40ZM-3 -46Q0 -49 3 -46M-21 -46L-30 -43M21 -46L30 -43" style="fill:#fff;fill-opacity:.14;stroke:#a67c1e;stroke-width:2"/>`;
// cuerpo de frente, hombros en y=0, pies en y=150 (o sentado: sin piernas)
function torso(o) {
  const c = o.ropa, p = o.pants || "#3a4250"; let h = "";
  if (!o.sentado) h += `<path d="M-26 66L-24 146L-4 146L0 84L4 146L24 146L26 66Z" fill="${p}"/><path d="M-30 144h27v9h-31ZM3 144h27l4 9h-31Z" fill="#2c211b"/>`;
  h += `<path d="M-42 12Q-38 -2 -12 -6Q0 2 12 -6Q38 -2 42 12L36 86Q0 94 -36 86Z" fill="${c}"/><path d="M14 -5Q38 -2 42 12L36 86Q22 90 10 91Z" fill="#1c1209" opacity=".14" ${NS}/>`;
  if (o.traje) h += `<path d="M-12 -6L0 40L12 -6Q0 2 -12 -6Z" fill="#f6f1e4"/><path d="M-4 2L4 2L6 32L0 42L-6 32Z" fill="${o.traje}"/><path d="M-13 -7L-22 14L-14 18L0 44L14 18L22 14L13 -7L0 44Z" fill="${c}"/>`;
  else if (o.uni) h += `<path d="M0 -2V90" style="fill:none;stroke-width:2"/>${[16, 34, 52, 70].map((y) => `<circle cx="7" cy="${y}" r="2.6" fill="#d9c27a"/>`).join("")}<path d="M-14 -7L-3 8L-20 14ZM14 -7L3 8L20 14Z" fill="#3f6b45"/><rect x="-30" y="20" width="19" height="15" fill="${c}"/><rect x="14" y="20" width="19" height="15" fill="${c}"/><path d="M-37 66Q0 73 37 66V75Q0 82 -37 75Z" fill="#3b2b1f"/><rect x="-7" y="66" width="14" height="13" fill="#d9c27a"/>${o.medallas ? `<rect x="15" y="12" width="7" height="6" fill="#b23a2a"/><rect x="23" y="12" width="7" height="6" fill="#e2b93c"/>` : ""}`;
  else h += `<path d="M0 0V88" style="fill:none;stroke-width:1.6"/><path d="M-13 -7Q0 8 13 -7L18 6Q0 22 -18 6Z" fill="${o.bufanda || "#efe3c4"}"/>`;
  return h;
}
// brazo colgando del hombro (0,0) hacia abajo; se gira con rotate
const brazo = (c, s = "#e8b994", l = 62) => `<path d="M-10 -4Q-12 ${l * 0.5} -8 ${l}L8 ${l}Q12 ${l * 0.5} 10 -4Q0 -12 -10 -4Z" fill="${c}"/><circle cx="0" cy="${l + 7}" r="8.5" fill="${s}"/>`;
// títere entero articulado: <id>, <id>-c (cabeza), <id>-bi, <id>-bd (brazos). Los pies en (0,153) → se coloca con los pies en y
function muneco(id, o, x, y, sc = 1) {
  return `<g id="${id}" transform="translate(${x} ${y}) scale(${sc})"><g transform="translate(0 -153)">${o.palo === 0 ? "" : `<rect x="-5" y="80" width="10" height="${o.palo || 130}" rx="4" fill="#8a5a32" stroke="${INK}" stroke-width="1.2"/>`}` +
    pieza(torso(o)) + `<g transform="translate(-36 10)">${pieza(brazo(o.ropa, o.skin), id + "-bi", `rotate(${o.bi ?? 10})`)}</g><g transform="translate(36 10)">${pieza(brazo(o.ropa, o.skin), id + "-bd", `rotate(${o.bd ?? -10})`)}</g>` + pieza(cabeza(o), id + "-c", "translate(0 -4)") + `</g></g>`;
}
// gente del montón: una sola pieza (se copia con <use>)
const RP = ["#b8452e", "#4f7a8c", "#d9a441", "#6f7f4a", "#8a5a78", "#4b5a72", "#c77a4a", "#5e8a7a", "#a04a4a", "#7a6a4a"];
const PL = [["corto", "#4a3426"], ["rulos", "#8a5a32"], ["gorro", "#b23a2a"], ["largo", "#d2a65a"], ["corto", "#2b2320"], ["largo", "#6b3a22"], ["calvo", "#8a8478"], ["gorro", "#3f5a6b"], ["rulos", "#2b2320"], ["corto", "#a8703a"]];
function persona(i, arriba) {
  const [p, c] = PL[i % 10], s = ["#e8b994", "#efc7a4", "#dca57f"][i % 3];
  const o = { ropa: RP[i % 10], pants: ["#3a4250", "#54607a", "#4a4038"][i % 3], skin: s, hc: c, bigote: i === 4 || i === 9, atras: p === "largo" ? LARGO(c) : "", pelo: PELOS[p](c), bufanda: RP[(i + 4) % 10] };
  const b = brazo(o.ropa, s);
  const br = (x, g) => `<g transform="translate(${x} 10) rotate(${g})">${b}</g>`;
  const c1 = (arriba ? "" : br(-37, 14) + br(37, -14)) + torso(o) + `<g transform="translate(0 -4)">${cabeza(o).replace(/ry="1.3"/, `ry="${arriba ? 7 : 2.2}"`)}</g>` + (arriba ? br(-37, 155) + br(37, i % 2 ? -160 : -30) : "");
  return `<g id="${arriba ? "gr" : "ge"}${i}"><g transform="translate(0 -153)"><rect x="-5" y="80" width="10" height="130" rx="4" fill="#8a5a32"/>${pieza(c1)}</g></g>`;
}
const guardia = () => `<g id="gua"><g transform="translate(0 -153)">${pieza(`<g transform="translate(-37 10) rotate(8)">${brazo("#7f8468")}</g><g transform="translate(37 10) rotate(-8)">${brazo("#7f8468")}</g>` + torso({ ropa: "#7f8468", pants: "#6b7058", uni: 1 }) + `<g transform="translate(0 -4)">${cabeza({ hc: "#4a3426", pelo: PELOS.corto("#4a3426"), encima: GORRA_OF })}</g>`)}</g></g>`;

const R = (x, y, w, h, f, sw = 2) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], f, sw, 1.8, 40);
const rect = (x, y, w, h, f, ex = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${ex}/>`;
const linea = (d, sw = 2, c = INK, ex = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" ${ex}/>`;
const foco = (x, y, r, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)" opacity="${o}"/>`;
// lo que sale en la tele: 90×64, la misma imagen en la cámara de la sala y en los televisores (por ahí entra y sale la cámara)
const TELE = `<g id="teleS"><rect x="-45" y="-32" width="90" height="64" fill="#7d9aa6"/>${[-40, -30, -20, -10, 0, 10, 20, 30, 40].map((x) => `<rect x="${x - 3}" y="-32" width="5" height="64" fill="#6b8894"/>`).join("")}<g transform="translate(0 14) scale(.52)">${pieza(torso({ ropa: "#54677a", traje: "#2f3a48", sentado: 1 }))}${pieza(cabeza({ hc: "#8f8c86", pelo: PELOS.gris("#a5a29b"), encima: LENTES }), "", "translate(0 -4)")}</g><rect x="-45" y="24" width="90" height="8" fill="#8a5f3a"/><rect x="-45" y="-32" width="90" height="64" fill="#9fd0e6" opacity=".18"/></g>`;
const televisor = (x, y, s, id) => `<g transform="translate(${x} ${y}) scale(${s})">${foco(0, 0, 130, 0.5)}<rect x="-62" y="-44" width="124" height="92" rx="8" fill="#6d4a30" stroke="${INK}" stroke-width="2"/><g clip-path="url(#ctv)"><use href="#teleS"/></g><rect x="-45" y="-32" width="90" height="64" rx="3" fill="none" stroke="${INK}" stroke-width="2.4"/><circle cx="53" cy="-20" r="4" fill="#d9c27a" stroke="${INK}"/><circle cx="53" cy="-6" r="4" fill="#d9c27a" stroke="${INK}"/>${linea("M-10 -44L-34 -84M10 -44L30 -88", 2)}</g>`;
function trabi(c) { return P([[-105, -30], [-98, -58], [-52, -62], [-34, -98], [44, -98], [62, -62], [104, -56], [108, -30], [104, -16], [-104, -16]], c, 2.4, 1.6, 30) + P([[-44, -64], [-30, -91], [2, -91], [2, -64]], "#cfe0dc", 1.6, 1, 20) + P([[10, -64], [10, -91], [40, -91], [53, -64]], "#cfe0dc", 1.6, 1, 20) + `<circle cx="-62" cy="-14" r="17" fill="#2c2622" stroke="${INK}"/><circle cx="-62" cy="-14" r="7" fill="#c9c2b0"/><circle cx="66" cy="-14" r="17" fill="#2c2622" stroke="${INK}"/><circle cx="66" cy="-14" r="7" fill="#c9c2b0"/><circle cx="103" cy="-42" r="7" fill="#ffe7a0" stroke="${INK}"/>${foco(118, -42, 60, 0.8)}`; }
function torre(x, id) {
  return `<g transform="translate(${x} 0)">` + P([[-34, 0], [-28, -560], [28, -560], [34, 0]], "#b9b4a4", 2.4, 2, 50) + `<path d="M6 -560H28L34 0H10Z" fill="#6f6a5c" opacity=".35"/>` + [-120, -240, -360, -470].map((y) => linea(`M-30 ${y}H30`, 1.4, "#7d786a")).join("") +
    P([[-92, -560], [-104, -790], [104, -790], [92, -560]], "#c8c2b0", 2.6, 2, 40) + P([[-122, -790], [-100, -826], [100, -826], [122, -790]], "#5b574c", 2.4, 2, 40) + `<rect x="-88" y="-764" width="176" height="150" fill="#e8d9a4" stroke="${INK}" stroke-width="2.4"/>${foco(0, -700, 150, 0.9)}` + (id ? `<clipPath id="cto"><rect x="-88" y="-764" width="176" height="150"/></clipPath><g clip-path="url(#cto)">${muneco(id, { ropa: "#7f8468", pants: "#6b7058", uni: 1, hc: "#4a3426", pelo: PELOS.corto("#4a3426"), encima: GORRA_OF, palo: 0 }, 0, -552, 1)}</g>` : "") + `<rect x="-88" y="-764" width="176" height="150" fill="none" stroke="${INK}" stroke-width="4"/>` + linea("M-104 -606H104", 7, "#8f8a7a") + `</g>`;
}
const MX0 = 2990, MX1 = 5000, MH = 400;   // el muro, visto de frente detrás de la calle
const TXM = 1300, TYM = -512, JX = 2735;    // la tele del departamento · dónde cena el jefe de guardia
const VX = 452, VY = -300;                    // el visor de la cámara de TV
const PAX = 795, PAY = -228;                  // el papel en la mano
const G14 = Array.from({ length: 14 }, (_, i) => [3470 + (i % 7) * 64 + (i > 6 ? 30 : 0), i > 6 ? 6 : -34]);
const GENTE = Array.from({ length: 34 }, (_, i) => ({ x: 2985 + (i * 47) % 320, y: -46 + (i % 5) * 17, v: i % 10, s: 0.86 + (i % 3) * 0.05 })).sort((a, b) => a.y - b.y);
const ARRIBA = Array.from({ length: 13 }, (_, i) => ({ x: 3740 + i * 92, v: (i * 3) % 10 }));

function build() {
  sd = 11; let h = "";
  h += `<defs><clipPath id="ctv"><rect x="-45" y="-32" width="90" height="64" rx="3"/></clipPath>${TELE}${PL.map((_, i) => persona(i, false) + persona(i, true)).join("")}${guardia()}</defs>`;
  // cielo de noche, luna, nubes, la ciudad lejos
  h += rect(-1500, -2600, 7600, 2700, "url(#sky)") + foco(1980, -1500, 260, 0.6) + `<circle cx="1980" cy="-1500" r="74" fill="#f6ebc8"/><circle cx="2002" cy="-1514" r="13" fill="#e2d3a6"/><circle cx="1958" cy="-1478" r="9" fill="#e2d3a6"/>`;
  for (let i = 0; i < 90; i++) h += `<circle cx="${f1(-1400 + rn() * 7300)}" cy="${f1(-2400 + rn() * 1500)}" r="${f1(1.5 + rn() * 2.6)}" fill="#f6ebc8" opacity="${f1(0.4 + rn() * 0.5)}"/>`;
  const nub = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" opacity=".55">${[[-90, 0, 44], [-34, -20, 56], [36, -14, 50], [96, 4, 36]].map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r * 1.4}" ry="${r * 0.6}" fill="#8f98a6"/>`).join("")}</g>`;
  h += nub(700, -1450, 1.4) + nub(2700, -1250, 1.5) + nub(3900, -1500, 1.2) + nub(-300, -1200, 1.3) + nub(4700, -1150, 1.4);
  { const p = [[-1500, 0]]; let x = -1500; while (x < 6000) { const w = 60 + rn() * 90, y = -300 - rn() * 330; p.push([x, y], [x + w, y]); x += w; } p.push([6000, 0]); h += `<path d="M${p.map((q) => q.map(f1).join(" ")).join("L")}Z" fill="#5c6880"/>`; for (let i = 0; i < 260; i++) h += rect(f1(-1400 + rn() * 7300), f1(-60 - rn() * 330), 9, 13, "#f0d58a", `opacity="${f1(0.25 + rn() * 0.5)}"`); }
  // la torre de la televisión de Berlín, entre los edificios
  h += `<g transform="translate(1010 0)">` + P([[-20, 0], [-9, -1130], [9, -1130], [20, 0]], "#8b93a2", 2.4, 1.6, 60) + `<circle cx="0" cy="-1160" r="58" fill="#aab2bd" stroke="${INK}" stroke-width="2.4"/><path d="M-58 -1160H58M-52 -1138H52M-52 -1182H52M0 -1218V-1102M-30 -1210Q-44 -1160 -30 -1110M30 -1210Q44 -1160 30 -1110" fill="none" stroke="#5c6880" stroke-width="2"/>` + linea("M0 -1218V-1520", 7, "#8b93a2") + [[-1250], [-1310], [-1370], [-1430]].map(([y]) => rect(-7, y, 14, 28, "#b23a2a")).join("") + `</g>`;
  // ---- la tierra en corte
  h += rect(-1500, 0, 7600, 2600, "#a8854f") + `<path d="${rough([[-1500, 520], [600, 560], [2300, 500], [3900, 590], [6100, 530], [6100, 2600], [-1500, 2600]], true, 8, 80)}" fill="#8f7044"/><path d="${rough([[-1500, 1050], [900, 1120], [2900, 1030], [6100, 1130], [6100, 2600], [-1500, 2600]], true, 8, 80)}" fill="#775b38"/>` + rect(-1500, 40, 7600, 2500, "url(#dots)");
  h += rect(-1500, 0, 7600, 26, "#6f6a62") + linea("M-1500 0H6100", 3) + linea("M-1500 27H6100", 1.6); for (let x = -1480; x < 6100; x += 34) h += linea(`M${x} 3V24`, 1, "#4a453e");
  for (let i = 0; i < 70; i++) { const x = -1400 + rn() * 7300, y = 90 + rn() * 1200; h += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(8 + rn() * 20)}" ry="${f1(6 + rn() * 10)}" fill="#c0a274" stroke="${INK}" stroke-width="1.2" opacity=".8"/>`; }
  // la estación de metro cerrada, debajo de los departamentos
  h += R(1080, 190, 1150, 300, "#4d4a44", 3) + rect(1090, 200, 1130, 190, "#7f8a7c") + Array.from({ length: 28 }, (_, i) => linea(`M${1100 + i * 41} 200V390`, 1, "#5f695d")).join("") + linea("M1090 262H2220M1090 326H2220", 1, "#5f695d") + rect(1080, 390, 1150, 26, "#b3a68a") + [1250, 1600, 1950].map((x) => rect(x, 196, 34, 196, "#a89c80", `stroke="${INK}" stroke-width="2"`) + foco(x + 130, 226, 90, 0.6)).join("") + `<g transform="translate(1455 280)">${rect(-112, -26, 224, 50, "#f3ead6", `stroke="${INK}" stroke-width="2"`)}<text y="10" text-anchor="middle" font-family="Rye" font-size="27" fill="#b23a2a">CERRADA</text></g>` + linea("M1090 470H2220", 5, "#c9c2b0");
  // tubos y el cable del teléfono (de la caseta al mando)
  h += rect(-1500, 118, 2560, 22, "#8c6a4a", `stroke="${INK}" stroke-width="1.6"`) + rect(2250, 640, 3800, 26, "#7a8a8c", `stroke="${INK}" stroke-width="1.6"`);
  h += linea(`M2900 -196V84H2190V-330`, 6, "#2c211b") + `<path id="pulso" d="M2900 -196V84H2190V-330" fill="none" stroke="#ffd23f" stroke-width="6" stroke-dasharray="26 74" stroke-linecap="round" opacity="0"/>`;
  // conejos debajo del muro (vivían en la franja vacía)
  h += `<path d="${rough([[3560, 30], [3580, 130], [3690, 170], [3860, 150], [3890, 220], [3700, 250], [3540, 200], [3520, 30]], true, 5, 26)}" fill="#4a3827" stroke="${INK}" stroke-width="2"/>` + [[3640, 214, 1], [3810, 206, -1]].map(([x, y, f]) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse rx="26" ry="17" fill="#c9b79a" stroke="${INK}" stroke-width="1.6"/><circle cx="24" cy="-14" r="12" fill="#c9b79a" stroke="${INK}" stroke-width="1.6"/><path d="M20 -24L12 -50L24 -28L26 -52L32 -24Z" fill="#c9b79a" stroke="${INK}" stroke-width="1.6"/><circle cx="28" cy="-16" r="2" fill="${INK}"/><circle cx="-26" cy="-2" r="7" fill="#fff"/></g>`).join("");

  // ---- 1) CENTRO DE PRENSA
  h += R(-60, -900, 1020, 900, "#b9a582", 3) + rect(930, -890, 28, 888, "#5b4630", 'opacity=".25"') + P([[-90, -900], [-60, -950], [960, -950], [990, -900]], "#6b5a48", 2.6);
  h += [[0], [240], [480], [720]].map(([x], i) => R(x, -860, 200, 170, i === 1 ? "#efd89a" : "#6d7684", 2.2) + linea(`M${x + 100} -860V-690M${x} -775H${x + 200}`, 3)).join("");
  h += rect(150, -944, 600, 60, "#f3ead6", `stroke="${INK}" stroke-width="2.4"`) + `<text x="450" y="-901" text-anchor="middle" font-family="Rye" font-size="40" fill="${INK}">CENTRO DE PRENSA</text>`;
  h += rect(-30, -650, 960, 650, "#cdb486") + rect(470, -650, 460, 650, "#b5a866"); for (let x = 470; x < 930; x += 23) h += `<path d="M${x} -650Q${x + 7} -300 ${x + 2} 0H${x + 12}Q${x + 17} -300 ${x + 11} -650Z" fill="#8f8449"/>`;
  h += rect(-30, -650, 960, 20, "#8a6a42") + rect(-30, -14, 960, 14, "#7b4a30") + [80, 300, 560, 800].map((x) => `<path d="M${x - 24} -630H${x + 24}L${x + 14} -612H${x - 14}Z" fill="#fff4cf" stroke="${INK}" stroke-width="1.6"/>` + foco(x, -600, 170, 0.75)).join("") + linea("M-30 -650H930V0H-30Z", 4);
  // la ventana por donde se ve lo real
  h += `<g id="ven"><rect x="48" y="-566" width="336" height="272" fill="#33404f" stroke="${INK}" stroke-width="3"/><image id="ven-img" x="56" y="-558" width="320" height="256" preserveAspectRatio="xMidYMid slice"/><path d="M40 -574H392V-286H40ZM56 -558V-302H376V-558Z" fill="#8a5f3a" fill-rule="evenodd" stroke="${INK}" stroke-width="2.4"/><rect x="30" y="-288" width="372" height="16" fill="#a5774a" stroke="${INK}" stroke-width="2"/><path d="M26 -590Q40 -430 20 -286L52 -286Q66 -420 60 -590ZM406 -590Q392 -430 412 -286L380 -286Q366 -420 372 -590Z" fill="#a5422f" stroke="${INK}" stroke-width="2"/><rect x="16" y="-598" width="400" height="13" rx="6" fill="#6b4a2c" stroke="${INK}" stroke-width="1.6"/><rect x="66" y="-324" width="196" height="19" fill="#fbf7ee" opacity=".9"/><text x="72" y="-309" font-family="Lilita" font-size="14" fill="${INK}">Video: DDR-TV 1989 · DRA / rbb</text></g>`;
  // Schabowski detrás de la mesa, el brazo que le pasa la nota, la mesa con micrófonos
  h += muneco("sch", { ropa: "#54677a", traje: "#2f3a48", hc: "#8f8c86", cj: "#77736c", pelo: PELOS.gris("#a5a29b"), encima: LENTES + `<path d="M-17 -18Q-14 -8 -8 -4M17 -18Q14 -8 8 -4" style="fill:none;stroke-width:1.1"/>`, palo: 0, bi: 26, bd: -62 }, 690, -62, 1.12);
  h += `<g id="bnota">${pieza(`<path d="M0 -16L170 -22V26L0 16Z" fill="#4a3b34"/><rect x="-12" y="-13" width="16" height="27" fill="#f6f1e4"/><path d="M-12 -11Q-40 -16 -50 -4Q-50 10 -12 12Z" fill="#e8b994"/>`)}</g>`;
  h += `<g id="mesa">` + P([[500, -148], [916, -148], [916, -14], [500, -14]], "#8a5a34", 2.8, 2, 40) + rect(490, -160, 436, 16, "#b07a48", `stroke="${INK}" stroke-width="2.4"`) + linea("M604 -140V-18M708 -140V-18M812 -140V-18", 1.6, "#5d3a1e") + rect(610, -120, 190, 46, "#f3ead6", `stroke="${INK}" stroke-width="2"`) + `<text x="705" y="-89" text-anchor="middle" font-family="Rye" font-size="21" fill="${INK}">SCHABOWSKI</text>` +
    [[560, 14, "#b23a2a"], [590, 8, "#2f3a48"], [620, -2, "#4f7a8c"], [880, -14, "#b23a2a"]].map(([x, d, c]) => linea(`M${x} -160Q${x + d} -190 ${x + d} -200`, 4, "#2c2622") + `<g transform="translate(${x + d} -206) rotate(${d * 2})"><rect x="-8" y="-24" width="16" height="30" rx="8" fill="#3a3632" stroke="${INK}" stroke-width="1.4"/><rect x="-9" y="0" width="18" height="10" fill="${c}" stroke="${INK}" stroke-width="1.2"/></g>`).join("") + `</g>`;
  // el papel
  h += `<g id="papel"><rect x="-41" y="-55" width="90" height="118" fill="#2a1a0e" opacity=".25"/><path d="${rough([[-45, -60], [45, -60], [45, 60], [-45, 60]], true, 1.2, 30)}" fill="#fffaf0" stroke="${INK}" stroke-width="1.6"/><text x="0" y="-44" text-anchor="middle" font-family="Rye" font-size="10.5" fill="${INK}">VIAJES AL EXTERIOR</text>${linea("M-37 -39H37", 0.9)}<text x="-37" y="-25" font-family="Caveat" font-size="11.5" fill="${INK}">Se podrá salir del país</text><text x="-37" y="-12" font-family="Caveat" font-size="11.5" fill="${INK}">por todos los pasos,</text><text x="-37" y="1" font-family="Caveat" font-size="11.5" fill="${INK}">pidiendo permiso.</text>${linea("M-37 11H36M-37 19H30", 1, "#a89c88")}<text x="-37" y="38" font-family="Caveat" font-size="11.5" fill="${INK}">Publicar el</text><text x="-37" y="51" font-family="Caveat" font-size="12.5" fill="#b23a2a">10 de noviembre</text><path id="marca" d="M-40 45Q-42 38 0 38Q40 38 40 47Q40 56 0 56Q-41 56 -40 44" fill="none" stroke="#b23a2a" stroke-width="2" stroke-dasharray="200" stroke-dashoffset="200"/></g><g id="mano">${pieza(`<ellipse rx="10" ry="7.5" fill="#e8b994"/>`)}</g>`;
  // periodistas en sus butacas rojas y la cámara de televisión
  h += [30, 140, 250, 360].map((x, i) => `<g><rect x="${x - 40}" y="-150" width="80" height="140" rx="16" fill="#a5342c" stroke="${INK}" stroke-width="2"/></g>`).join("");
  h += [0, 1, 2, 3].map((i) => muneco("pe" + i, { ropa: ["#6f7f4a", "#4b5a72", "#c77a4a", "#8a5a78"][i], hc: ["#4a3426", "#a8703a", "#2b2320", "#8a8478"][i], pelo: [PELOS.corto("#4a3426"), PELOS.largo("#a8703a"), PELOS.corto("#2b2320"), PELOS.calvo("#8a8478")][i], bigote: i === 2, bufanda: "#f3ead6", palo: 0 }, 30 + i * 110, -8, 0.86)).join("");
  h += `<g id="cam1">` + linea(`M${VX} -250L${VX - 46} -14M${VX} -250L${VX + 46} -14M${VX} -250V-14`, 7, "#3a3632") + rect(VX - 62, VY - 46, 124, 96, "#4a4640", `rx="8" stroke="${INK}" stroke-width="2.6"`) + `<g transform="translate(${VX} ${VY})"><g clip-path="url(#ctv)"><use href="#teleS"/></g><rect x="-45" y="-32" width="90" height="64" rx="3" fill="none" stroke="${INK}" stroke-width="2.4"/></g>` + rect(VX + 62, VY - 24, 46, 46, "#5d5850", `stroke="${INK}" stroke-width="2.4"`) + rect(VX + 106, VY - 32, 12, 62, "#2c2622") + `<circle cx="${VX - 52}" cy="${VY - 38}" r="5" fill="#e0342a"/></g>`;

  // ---- 2) DEPARTAMENTOS
  h += R(1090, -960, 830, 960, "#a99a80", 3) + rect(1080, -984, 850, 28, "#6b5a48", `stroke="${INK}" stroke-width="2.4"`) + [[1200, -1040], [1700, -1050]].map(([x, y]) => rect(x, y, 46, 70, "#8a5a44", `stroke="${INK}" stroke-width="2"`)).join("") + linea("M1450 -984V-1090M1420 -1070H1480M1428 -1050H1472", 3);
  const cuarto = (x, y, w, hh, c, id) => rect(x, y, w, hh, c, `stroke="${INK}" stroke-width="2.6"`) + Array.from({ length: Math.floor(w / 26) }, (_, i) => linea(`M${x + 14 + i * 26} ${y + 4}V${y + hh - 12}`, 1.4, "#fff", 'opacity=".22"')).join("") + rect(x, y + hh - 11, w, 11, "#7b5a3c") + (id ? `<rect id="${id}" x="${x}" y="${y}" width="${w}" height="${hh}" fill="#1d2536" opacity=".62"/>` : "");
  h += cuarto(1110, -930, 370, 280, "#c9a08a", "lz0") + cuarto(1590, -930, 310, 280, "#9db09a", "lz1") + cuarto(1110, -630, 370, 290, "#d9b878") + cuarto(1590, -630, 310, 290, "#b79ab0", "lz2") + cuarto(1110, -320, 370, 320, "#a9b7bd", "lz3") + cuarto(1590, -320, 310, 320, "#c6ad84", "lz4");
  h += rect(1492, -930, 86, 930, "#8d8068", `stroke="${INK}" stroke-width="2.4"`) + Array.from({ length: 15 }, (_, i) => linea(`M${i % 2 ? 1500 : 1536} ${-20 - i * 60}h34`, 5, "#5d5140")).join("");
  // la sala con la tele: mueble, lámpara, cuadro, la familia
  h += rect(1236, -440, 128, 90, "#8a5a34", `stroke="${INK}" stroke-width="2.4"`) + linea("M1300 -440V-350", 1.6) + televisor(TXM, TYM + 24, 1) + `<g transform="translate(1160 -560)">${rect(-24, -30, 48, 60, "#efe3c4", `stroke="${INK}" stroke-width="2"`)}<path d="M-18 22L-4 -8L8 10L16 0V24Z" fill="#6f7f4a"/></g>`;
  h += muneco("fa0", { ropa: "#8a5a78", hc: "#6b3a22", atras: LARGO("#6b3a22"), pelo: PELOS.largo("#6b3a22"), palo: 0 }, 1172, -346, 0.92) + muneco("fa1", { ropa: "#4f7a8c", hc: "#4a3426", pelo: PELOS.corto("#4a3426"), bigote: 1, palo: 0 }, 1428, -346, 0.96);
  h += [[1300, -684], [1745, -684], [1745, -374], [1300, -46], [1745, -46]].map(([x, y], i) => `<g id="tv${i}" opacity="0">${televisor(x, y + 10 - 60, 0.9)}${rect(x - 56, y - 8, 112, 42, "#7b5a3c", `stroke="${INK}" stroke-width="2"`)}<use href="#ge${(i * 3 + 1) % 10}" transform="translate(${x - 112} ${y + 34}) scale(.84)"/><use href="#ge${(i * 3 + 2) % 10}" transform="translate(${x + 106} ${y + 34}) scale(.84)"/></g>`).join("");
  h += rect(1900, -230, 30, 230, "#4a3426", `stroke="${INK}" stroke-width="2.4"`);

  // ---- 3) EL MANDO: el jefe del jefe
  h += R(2020, -760, 350, 760, "#8d8a7c", 3) + rect(2010, -784, 370, 28, "#5b574c", `stroke="${INK}" stroke-width="2.4"`) + rect(2060, -740, 270, 50, "#b23a2a", `stroke="${INK}" stroke-width="2"`) + `<text x="2195" y="-703" text-anchor="middle" font-family="Rye" font-size="34" fill="#f3ead6">EL MANDO</text>`;
  h += rect(2040, -660, 310, 330, "#d3c69a", `stroke="${INK}" stroke-width="2.8"`) + foco(2195, -620, 200, 0.8) + `<path d="M2170 -660H2220L2208 -640H2182Z" fill="#fff4cf" stroke="${INK}" stroke-width="1.6"/>` + rect(2062, -620, 70, 90, "#efe3c4", `stroke="${INK}" stroke-width="2"`) + `<path d="M2072 -545L2090 -600L2120 -590L2122 -545Z" fill="#8fa88a"/>` + rect(2270, -640, 66, 110, "#7b5a3c", `stroke="${INK}" stroke-width="2"`) + [0, 1, 2].map((i) => linea(`M2274 ${-606 + i * 32}H2332`, 2) + [0, 1, 2, 3, 4].map((j) => rect(2277 + j * 11, -634 + i * 32, 8, 26, RP[(i + j) % 10])).join("")).join("");
  h += muneco("jef", { ropa: "#7f8468", uni: 1, medallas: 1, hc: "#8a8478", pelo: PELOS.calvo("#8a8478"), cj: "#5a5650", palo: 0 }, 2190, -300, 1);
  h += rect(2070, -402, 250, 14, "#a5774a", `stroke="${INK}" stroke-width="2.2"`) + rect(2084, -388, 222, 58, "#7b5a3c", `stroke="${INK}" stroke-width="2.2"`) + [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${2262 + (i % 2) * 5}" y="${-410 - i * 8}" width="46" height="8" fill="#fbf7ee" stroke="${INK}" stroke-width="1.2"/>`).join("") + rect(2094, -418, 46, 16, "#2c2622");
  h += rect(2040, -310, 310, 310, "#6d7684", `stroke="${INK}" stroke-width="2.6"`) + linea("M2195 -310V0M2040 -160H2350", 3);

  // ---- 4) EL MURO de frente: placas de concreto y el tubo de arriba; del lado occidental, pintado
  for (let x = MX0, i = 0; x < MX1; x += 118, i++) h += `<g id="pl${i}">` + P([[x, -MH], [x + 116, -MH], [x + 116, 0], [x, 0]], i % 2 ? "#b3ac9a" : "#bdb6a4", 2.4, 1.6, 50) + `<path d="M${x + 14} ${-MH + 60}l10 30M${x + 70} -120l-12 26M${x + 40} -230h22" stroke="#8b8574" stroke-width="2" fill="none"/><rect x="${x - 4}" y="${-MH - 18}" width="126" height="32" rx="15" fill="#cfc8b6" stroke="${INK}" stroke-width="2.4"/>` + (x > 3860 ? `<g opacity=".92">${[`<text x="${x + 6}" y="-180" font-family="Bagel" font-size="54" fill="${RP[i % 10]}">${["LI", "BRE", "¡YA!", "PAZ", "!!"][i % 5]}</text>`, `<circle cx="${x + 58}" cy="-190" r="42" fill="${RP[(i + 3) % 10]}"/><path d="M${x + 38} -180q20 24 40 0" stroke="#fff" stroke-width="6" fill="none"/><circle cx="${x + 44}" cy="-204" r="6" fill="#fff"/><circle cx="${x + 72}" cy="-204" r="6" fill="#fff"/>`, `<path d="M${x + 6} -90Q${x + 58} -300 ${x + 110} -90Z" fill="${RP[(i + 5) % 10]}"/>`][i % 3]}</g>` : "") + `</g>`;
  h += torre(3700, "vig");
  // ---- 5) LA CASETA DEL PASO
  h += R(2440, -440, 530, 440, "#9c9a86", 3) + P([[2415, -440], [2440, -486], [2970, -486], [2995, -440]], "#5b574c", 2.6) + rect(2500, -540, 400, 52, "#f3ead6", `stroke="${INK}" stroke-width="2.4"`) + `<text x="2700" y="-502" text-anchor="middle" font-family="Rye" font-size="31" fill="${INK}">BORNHOLMER STR.</text>`;
  h += rect(2462, -420, 486, 420, "#d8c795", `stroke="${INK}" stroke-width="2.8"`) + rect(2462, -150, 486, 150, "#9aa37e") + linea("M2462 -150H2948", 2.4) + rect(2462, -12, 486, 12, "#7b5a3c") + foco(2700, -390, 240, 0.9) + `<path d="M2672 -420H2728L2714 -398H2686Z" fill="#fff4cf" stroke="${INK}" stroke-width="1.6"/>`;
  h += `<g transform="translate(2830 -330)">${rect(-34, -44, 68, 88, "#efe3c4", `stroke="${INK}" stroke-width="2"`)}<text y="-14" text-anchor="middle" font-family="Rye" font-size="18" fill="#b23a2a">NOV</text><text y="26" text-anchor="middle" font-family="Rye" font-size="38" fill="${INK}">9</text></g>`;
  h += muneco("jag", { ropa: "#7f8468", pants: "#6b7058", uni: 1, medallas: 1, hc: "#4a3426", pelo: PELOS.corto("#4a3426"), encima: GORRA_OF, palo: 0 }, 0, 0, 1.08);
  h += `<g id="mesaJ">` + rect(2492, -112, 330, 14, "#a5774a", `stroke="${INK}" stroke-width="2.2"`) + linea("M2510 -98V-12M2804 -98V-12", 9, "#7b5a3c") + televisor(2562, -158, 1) + `<ellipse cx="2735" cy="-114" rx="46" ry="8" fill="#f6f1e4" stroke="${INK}" stroke-width="1.8"/><rect x="2790" y="-140" width="20" height="26" rx="3" fill="#b8452e" stroke="${INK}" stroke-width="1.6"/></g>`;
  h += `<g id="pan">${pieza(`<path d="M-26 6Q-28 -14 0 -15Q28 -14 26 6Z" fill="#c98a45"/><path d="M-24 6H24V12H-24Z" fill="#e7a1a0"/><path d="M-26 12H26Q24 22 0 22Q-24 22 -26 12Z" fill="#d9a05c"/>`)}</g><g id="miga">${[0, 1, 2, 3, 4].map((i) => `<circle r="${4 + (i % 3)}" fill="#c98a45" stroke="${INK}" stroke-width="1"/>`).join("")}</g>`;
  h += rect(2868, -214, 64, 40, "#2c2622", `rx="6" stroke="${INK}" stroke-width="2"`) + `<circle cx="2900" cy="-194" r="12" fill="#efe3c4" stroke="${INK}"/>` + `<g id="tubo">${pieza(`<path d="M-8 -26Q14 0 -8 26L-20 22Q-14 12 -18 8L-6 0L-18 -8Q-14 -12 -20 -22Z" fill="#2c2622"/>`)}</g>`;
  // ---- la calle del paso: faroles, guardias, gente, barrera
  h += [3080, 3440, 4060, 4480].map((x) => linea(`M${x} 0V-620Q${x} -660 ${x + 50} -660`, 8, "#4a463e") + `<path d="M${x + 30} -664H${x + 86}L${x + 76} -646H${x + 40}Z" fill="#fff4cf" stroke="${INK}" stroke-width="2"/>` + foco(x + 58, -640, 260, 0.75)).join("");
  h += `<g id="enc">${ARRIBA.map((a, i) => `<g id="ar${i}"><use href="#gr${a.v}"/></g>`).join("")}</g>`;
  h += `<g id="trab"><g>${trabi("#9fc0b4")}</g></g>`;
  h += `<g id="gs">${G14.map((_, i) => i).sort((a, b) => G14[a][1] - G14[b][1]).map((i) => `<g id="gg${i}"><use href="#gua"/></g>`).join("")}</g>`;
  h += `<g id="multi">${GENTE.map((g, i) => `<g id="mu${i}"><use id="muu${i}" href="#ge${g.v}"/></g>`).join("")}</g>`;
  h += `<g id="grit">${muneco("gri", { ropa: "#d9a441", hc: "#a8703a", pelo: PELOS.rulos("#a8703a"), bufanda: "#b23a2a", palo: 0 }, 0, 0, 1)}</g>`;
  h += rect(3322, -150, 26, 150, "#e9e2d0", `stroke="${INK}" stroke-width="2.4"`) + rect(3322, -110, 26, 26, "#b23a2a") + rect(3322, -54, 26, 26, "#b23a2a");
  h += `<g id="barr"><rect x="-330" y="-10" width="380" height="20" rx="4" fill="#fbf7ee" stroke="${INK}" stroke-width="2.4"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-320 + i * 60} -9h30l-10 18h-30Z" fill="#c8362a"/>`).join("")}<rect x="30" y="-18" width="36" height="36" fill="#6d6a62" stroke="${INK}" stroke-width="2"/></g><circle cx="3335" cy="-150" r="9" fill="#4a463e" stroke="${INK}" stroke-width="2"/>`;
  // el pasaporte con su sello
  h += `<g id="pasa"><rect x="-61" y="-84" width="130" height="178" rx="8" fill="#2a1a0e" opacity=".25"/><rect x="-65" y="-90" width="130" height="178" rx="8" fill="#3f5a78" stroke="#fffaf0" stroke-width="6"/><rect x="-65" y="-90" width="130" height="178" rx="8" fill="none" stroke="${INK}" stroke-width="1.6"/><text y="-58" text-anchor="middle" font-family="Rye" font-size="18" fill="#e2c46a">PASAPORTE</text><circle cy="-2" r="30" fill="none" stroke="#e2c46a" stroke-width="4"/><path d="M0 -24L6 -6L24 -4L10 8L14 24L0 14L-14 24L-10 8L-24 -4L-6 -6Z" fill="#e2c46a"/><g id="sello" opacity="0"><rect x="-76" y="-22" width="152" height="44" fill="#fbf0e2" stroke="#c8362a" stroke-width="6"/><text y="13" text-anchor="middle" font-family="Rye" font-size="29" fill="#c8362a">ANULADO</text></g></g>`;
  // Berlín Occidental: letrero, árbol pelado
  h += `<g transform="translate(4180 0)">` + linea("M-120 0V-150M120 0V-150", 9, "#5d5850") + rect(-190, -262, 380, 116, "#f7f0dc", `stroke="${INK}" stroke-width="3"`) + `<text y="-212" text-anchor="middle" font-family="Rye" font-size="34" fill="${INK}">BERLÍN</text><text y="-170" text-anchor="middle" font-family="Rye" font-size="34" fill="${INK}">OCCIDENTAL</text></g>`;
  h += `<g id="conf">${Array.from({ length: 60 }, (_, i) => `<rect width="13" height="9" fill="${["#ffd23f", "#c8362a", "#f6f1e4", "#4f7a8c"][i % 4]}"/>`).join("")}</g>`;
  // notas a mano
  h += nota("n0", 300, -700, 660, -470, "Günter Schabowski", 52) + nota("n1", 2480, -372, 2680, -290, "Harald Jäger", 30) + nota("n2", 3130, -470, 3225, -330, "¡déjennos salir!", 46);
  return h;
}

// ================= 2. LOS MOMENTOS (atados a palabras) =================
const M = {};
function momentos() {
  const L = T.lineas; M.fin = L.map((l) => l.fin);
  M.tumbo = W("tumbó"); M.nota = W("nota"); M.mañana = W("mañana"); M.period = W("periodista"); M.desde = W("desde"); M.busca = W("busca"); M.inm = W("inmediato"); M.de = M.inm - 0.25;
  M.tele = W("tele", 1); M.miles = W("miles"); M.front = W("frontera", 1); M.ahoga = W("ahoga"); M.llama = W("Llama"); M.nadie = W("nadie", 2); M.anul = W("anulado"); M.empuja = W("empuja"); M.catorce = W("catorce");
  M.abran = W("abran"); M.veinte = W("veinte"); M.guardia = W("guardia", 2); M.trabajo = W("trabajo"); M.cuidar = W("cuidar"); M.ult = W("última");
  M.salto = Math.max(M.tele - 0.1, M.fin[4] + 0.55);
  M.notas = [[S[1] + 0.8, S[2] - 0.5], [S[6] + 0.6, M.ahoga - 0.2], [S[9] + 0.3, M.catorce - 0.7]];
}

// ================= 3. LAS PARADAS: una por frase =================
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
// viaje largo: se aleja un poco en el medio para que se vea pasar el mundo
const viaje = (A, B, k) => { const r = L3(A, B, k); const d = Math.hypot(B[0] - A[0], B[1] - A[1]) / Math.max(A[2], B[2]); r[2] *= 1 + Math.min(1.3, Math.max(0, d - 1) * 0.42) * Math.sin(Math.PI * k); return r; };
const CAMS = [
  (t) => viaje(L3([3700, -668, 290], [3560, -430, 1500], eIO(pr(t, 0.35, 3.0))), [712, -262, 380], eIO(pr(t, M.tumbo - 0.75, M.tumbo + 0.75))),
  (t) => L3([520, -330, 1000], [700, -270, 520], eIO(pr(t, M.nota - 0.9, M.nota + 0.5))),
  (t) => L3([785, -232, 270], [790, -205, 170], eIO(pr(t, M.mañana - 1.6, M.mañana - 0.2))),
  (t) => L3([700, -285, 400], [255, -372, 560], eIO(pr(t, M.period - 0.55, M.period + 0.45))),
  (t) => L3([705, -270, 420], [690, -300, 250], eIO(pr(t, M.de - 1.4, M.de - 0.2))),
  (t) => { if (t < M.salto) return [VX, VY - 3, 34]; const a = L3([TXM, TYM + 21, 34], [1300, -480, 500], eIO(pr(t, M.salto, M.salto + 1.0))); return viaje(a, [2900, -330, 1250], eIO(pr(t, M.miles + 0.1, M.front + 0.2))); },
  (t) => L3([2660, -225, 620], [2735, -245, 300], eIO(pr(t, M.ahoga - 1.1, M.ahoga - 0.1))),
  (t) => L3([2780, -250, 420], [2190, -480, 440], eIO(pr(t, M.nadie - 0.65, M.nadie + 0.35))),
  (t) => [3215, -245, 520],
  (t) => L3([3200, -280, 760], [3560, -250, 900], eIO(pr(t, M.catorce - 0.9, M.catorce + 0.1))),
  (t) => L3([3400, -225, 330], [3420, -350, 1150], eIO(pr(t, M.abran + 0.05, M.abran + 1.3))),
  (t) => L3([3700, -390, 1500], [4050, -390, 1500], pr(t, S[11], S[12])),
  (t) => L3([3400, -230, 340], [3480, -330, 1300], eIO(pr(t, M.trabajo + 0.5, M.cuidar))),
  (t) => L3([775, -240, 420], [790, -190, 175], eIO(pr(t, M.ult - 0.9, M.ult + 0.4))),
];
const SALE = {};
function camara(t) {
  let i = 0; for (let j = 0; j < S.length; j++) if (t >= S[j] - ANT(j)) i = j;
  const nx = i + 1 < S.length ? S[i + 1] : FIN; const cur = [...CAMS[i](t)]; if (i !== 5) cur[2] *= 1 - 0.04 * pr(t, S[i], nx);
  if (i === 0 || (i === 5 && t >= M.salto)) return cur;
  const fin = i === 5 ? M.salto : S[i] + DESPUES;
  const k = (i === 5 ? (x) => x * x * (3 - 2 * x) : eIO)(pr(t, S[i] - ANT(i), fin)); if (k >= 1) return cur;
  const pv = [...CAMS[i - 1](t)]; pv[2] *= 1 - 0.04 * pr(t, S[i - 1], S[i]); return viaje(pv, cur, k);
}
