// Quito de noche en corte, de lado a lado: Cotocollao (izquierda) · la casa que oye · la calle · el edificio de El Comercio con Radio Quito · la casa vecina · los techos · el juzgado
// Lo que INVENTA la radio va en trazo verde; lo REAL, en papel de color.
const VERDE = "#8dffc0";
const PELO = `<path d="M-13 -85 Q-17 -107 1 -107 Q16 -106 13 -93 Q6 -99 -4 -98 Q-9 -94 -9 -85Z" fill="#2a1c16"/>`;
const CANO = `<path d="M-13 -83 Q-17 -107 1 -107 Q16 -106 13 -95 Q6 -100 -4 -99 Q-9 -94 -9 -83Z" fill="#e4dfd2"/>`;
const LARGO = `<path d="M-15 -66 Q-20 -107 0 -107 Q17 -106 14 -93 Q5 -99 -3 -96 Q-7 -84 -7 -66Z" fill="#33211a"/>`;
const BIG = `<path d="M2 -86 q6 -4 12 0 q-6 2 -12 0Z" fill="#2a1c16"/>`;
const CORB = `<path d="M0 -73 L6 -73 L5 -52 L3 -48 L1 -52Z" fill="#9a2f2a"/>`;
const SOMB = (c) => `<path d="M-12 -95 Q-12 -111 1 -108 Q14 -111 13 -95Z" fill="${c}"/><path d="M-19 -94 Q0 -100 21 -94 L20 -90 Q0 -95 -18 -90Z" fill="${c}"/>`;
const GORRO = `<path d="M-13 -92 Q-8 -113 6 -107 L-22 -84 L-14 -96Z" fill="#c9d8e0"/><circle cx="-23" cy="-82" r="4" fill="#f4efe2"/>`;
const PONCHO = (c) => `<path d="M-20 -38 L-10 -72 L10 -72 L20 -38Z" fill="${c}"/><path d="M-17 -48 L17 -48 L18 -44 L-18 -44Z" fill="#efe3c4"/>`;
const ANTORCHA = `<path d="M21 -128 L26 -128 L25 -44 L20 -44Z" fill="#6a4a30"/><path d="M23 -172 Q37 -148 30 -126 L17 -126 Q10 -148 23 -172Z" fill="#f08a2c"/><path d="M23 -152 Q30 -140 27 -128 L20 -128 Q16 -140 23 -152Z" fill="#ffd873"/>`;
const LATA = `<path d="M14 -46 L32 -46 L32 -22 L14 -22Z" fill="#b23a2a"/><path d="M18 -52 L28 -52 L28 -46 L18 -46Z" fill="#7a2419"/>`;
const PIEDRA = `<path d="M16 -56 L26 -60 L32 -52 L26 -45 L17 -47Z" fill="#a49a88"/>`;
const COLCHON = `<path d="M-46 -126 L40 -132 L41 -112 L-45 -106Z" fill="#efe3c9"/><path d="M-30 -127 L-24 -127 L-23 -108 L-29 -108Z M-8 -129 L-2 -129 L-1 -110 L-7 -110Z M14 -130 L20 -130 L21 -111 L15 -111Z" fill="#8aa3b5"/>`;
const MALETA = `<path d="M12 -40 L36 -40 L36 -20 L12 -20Z" fill="#8a5a32"/>`;
const GUITARRA = `<path d="M-14 -52 Q-16 -36 0 -38 Q12 -36 12 -48 Q10 -58 0 -54 Q-10 -62 -14 -52Z" fill="#b5733a"/><path d="M9 -52 L38 -66 L40 -62 L11 -47Z" fill="#5a3a22"/><circle cx="1" cy="-47" r="3.5" fill="#2b1d14"/>`;
const QUEPIS = `<path d="M-13 -94 Q-14 -112 2 -111 Q17 -112 15 -94Z" fill="#46543c"/><path d="M-14 -96 L16 -96 L22 -90 L-13 -91Z" fill="#c9a43a"/>`;
const MEDALLAS = `<path d="M-9 -62 h4 v5 h-4Z M-3 -62 h4 v5 h-4Z" fill="#d9483a"/><circle cx="-7" cy="-54" r="3" fill="#f2c230"/><circle cx="-1" cy="-54" r="3" fill="#f2c230"/>`;
const CASCO_V = `<path d="M-15 -91 Q-14 -110 1 -110 Q16 -110 16 -91Z" fill="#5d6b46"/><path d="M-18 -93 L19 -93 L19 -89 L-18 -89Z" fill="#48543a"/>`;
const FUSIL = `<path d="M16 -78 L20 -79 L28 -30 L22 -29Z" fill="#5a3a22"/><path d="M15 -98 L18 -98 L20 -78 L17 -78Z" fill="#55565a"/>`;
const HOJA = `<path d="M16 -62 L36 -66 L39 -44 L19 -40Z" fill="#fbf7ee"/><path d="M20 -58 L34 -61 M21 -53 L35 -56 M22 -48 L36 -51" />`;
const LOC = { id: "loc", shirt: "#7a4b35", pants: "#3d342e", hair: PELO + BIG + CORB, stick: 0 };
const PAEZ = { id: "pz", shirt: "#3f5573", pants: "#2f3a4a", skin: "#dfae84", hair: PELO + CORB, stick: 0 };

const Z = (x, y, w, h, f, sw = 1.8) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], f, sw, 1.6, 40);
function llama(i, x, y, s) { return `<g id="fg${i}" opacity="0"><path d="M${x - 34 * s} ${y} Q${x - 44 * s} ${y - 46 * s} ${x - 18 * s} ${y - 70 * s} Q${x - 14 * s} ${y - 44 * s} ${x - 4 * s} ${y - 58 * s} Q${x - 6 * s} ${y - 96 * s} ${x + 8 * s} ${y - 118 * s} Q${x + 12 * s} ${y - 74 * s} ${x + 24 * s} ${y - 78 * s} Q${x + 46 * s} ${y - 38 * s} ${x + 34 * s} ${y}Z" fill="#e8622a" stroke="#7a2a14" stroke-width="1.6"/><path d="M${x - 20 * s} ${y} Q${x - 24 * s} ${y - 32 * s} ${x - 6 * s} ${y - 40 * s} Q${x + 2 * s} ${y - 74 * s} ${x + 8 * s} ${y - 78 * s} Q${x + 10 * s} ${y - 44 * s} ${x + 20 * s} ${y - 36 * s} Q${x + 28 * s} ${y - 14 * s} ${x + 20 * s} ${y}Z" fill="#ffb53c"/><path d="M${x - 8 * s} ${y} Q${x - 10 * s} ${y - 20 * s} ${x + 4 * s} ${y - 40 * s} Q${x + 14 * s} ${y - 16 * s} ${x + 10 * s} ${y}Z" fill="#fff0b0"/></g>`; }
// [x, y, tamaño, piso] · piso: 0 planta baja, 1 sótano, 2 redacción, 3 la radio, 4 archivo, 5 techo
const FL = [[1640, 998, 1.1, 0], [1760, 998, 0.9, 0], [1900, 998, 1.2, 0], [2060, 998, 1, 0], [2190, 998, 1.1, 0],
  [1700, 1238, 0.9, 1], [1835, 1238, 1.1, 1], [2010, 1238, 1.2, 1], [2160, 1238, 1, 1],
  [1650, 788, 0.9, 2], [1800, 788, 1.05, 2], [1980, 788, 0.9, 2], [2150, 788, 1.1, 2],
  [1652, 598, 0.95, 3], [1868, 598, 0.7, 3], [2010, 598, 0.8, 3], [2125, 598, 1, 3], [2205, 598, 1.2, 3],
  [1680, 368, 1, 4], [1850, 368, 1.1, 4], [2020, 368, 0.9, 4], [2170, 368, 1.1, 4], [1760, 196, 0.9, 5], [2080, 196, 1.1, 5]];
const FTRAS = FL.map((f) => f[3] === 3 || f[3] === 1);   // estas van detrás de la gente
function reloj(i, x, y, r) { return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fbf4df" stroke="${INK}" stroke-width="${f1(r * 0.13)}"/>${[...Array(12)].map((_, k) => `<path d="M0 ${f1(-r * 0.82)}V${f1(-r * (k % 3 ? 0.72 : 0.6))}" stroke="${INK}" stroke-width="${f1(r * 0.06)}" transform="rotate(${k * 30})"/>`).join("")}<path id="rh${i}" d="M0 ${f1(r * 0.1)}V${f1(-r * 0.46)}" stroke="${INK}" stroke-width="${f1(r * 0.13)}" stroke-linecap="round"/><path id="rm${i}" d="M0 ${f1(r * 0.14)}V${f1(-r * 0.74)}" stroke="#b23a2a" stroke-width="${f1(r * 0.08)}" stroke-linecap="round"/><circle r="${f1(r * 0.09)}" fill="${INK}"/></g>`; }
const NREL = 4;
function platillo(i) { return `<g id="pl${i}">${i ? `<path d="M-70 60 L-110 190 L110 190 L70 60Z" fill="${VERDE}" opacity=".13"/>` : ""}<path d="M-34 -8 Q-30 -46 0 -46 Q30 -46 34 -8Z" fill="#1f4a44" fill-opacity=".75" stroke="${VERDE}" stroke-width="3.4"/><ellipse cx="0" cy="4" rx="92" ry="20" fill="#1f4a44" fill-opacity=".85" stroke="${VERDE}" stroke-width="3.4"/>${[-60, -30, 0, 30, 60].map((x) => `<circle cx="${x}" cy="6" r="5" fill="${VERDE}"/>`).join("")}<path d="M-40 22 L-52 56 M40 22 L52 56 M0 24 V58" stroke="${VERDE}" stroke-width="3.4" stroke-linecap="round"/></g>`; }
const marciano = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0 L-6 -30 L6 -30 L9 0 M-6 -26 L-20 -12 M6 -26 L22 -34" stroke="${VERDE}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-17 -46 Q-20 -72 0 -72 Q20 -72 17 -46 Q8 -30 0 -30 Q-8 -30 -17 -46Z" fill="#1f4a44" stroke="${VERDE}" stroke-width="3"/><ellipse cx="-7" cy="-50" rx="5" ry="8" fill="${VERDE}"/><ellipse cx="8" cy="-50" rx="5" ry="8" fill="${VERDE}"/><path d="M-6 -72 L-12 -86 M6 -72 L12 -86" stroke="${VERDE}" stroke-width="2.6"/></g>`;
function aparato(x, y, s) { // la radio de la casa
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0 L-50 -48 Q-50 -76 0 -76 Q50 -76 50 -48 L50 0Z" fill="#8a5230" stroke="${INK}" stroke-width="2"/><path d="M-43 -5 L-43 -47 Q-43 -69 0 -69 Q43 -69 43 -47 L43 -5Z" fill="#a9693d"/><circle cx="-17" cy="-38" r="21" fill="#d9bd86" stroke="${INK}" stroke-width="1.6"/>${[-12, -6, 0, 6, 12].map((k) => `<path d="M${-17 - Math.sqrt(380 - k * k)} ${-38 + k}H${-17 + Math.sqrt(380 - k * k)}" stroke="#8a6a3c" stroke-width="1.6"/>`).join("")}<rect x="10" y="-56" width="28" height="18" rx="3" fill="#ffe7a0" stroke="${INK}" stroke-width="1.4"/><path d="M14 -44H34" stroke="${INK}" stroke-width=".8"/><path id="aguja" d="M24 -54V-40" stroke="#b23a2a" stroke-width="1.6"/><circle cx="16" cy="-22" r="6" fill="#3a2a20"/><circle cx="33" cy="-22" r="6" fill="#3a2a20"/><path d="M16 -22V-27M33 -22L37 -25" stroke="#e8d9b0" stroke-width="1.4"/><path d="M-40 0h12v4h-12ZM28 0h12v4h-12Z" fill="#3a2a20"/></g>`;
}
function micro(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 18 V60" stroke="#4a4a4a" stroke-width="5"/><rect x="-14" y="-24" width="28" height="42" rx="13" fill="#c8c6bd" stroke="${INK}" stroke-width="2"/><path d="M-13 -12H13M-14 -5H14M-14 2H14M-13 9H13" stroke="#77746a" stroke-width="2"/><rect x="-22" y="-7" width="44" height="13" rx="3" fill="#b23a2a" stroke="${INK}" stroke-width="1.4"/><text x="0" y="3.6" text-anchor="middle" font-family="Rye" font-size="9.5" fill="#fff4dc">QUITO</text></g>`; }
const farol = (x) => `<circle cx="${x}" cy="820" r="120" fill="url(#glow)" opacity=".8"/><path d="M${x} 1000V838" stroke="#2b2b2b" stroke-width="7"/><path d="M${x - 13} 838 L${x - 9} 806 L${x + 9} 806 L${x + 13} 838Z" fill="#ffe7a0" stroke="${INK}" stroke-width="2"/><path d="M${x - 14} 806 L${x} 792 L${x + 14} 806Z" fill="#2b2b2b"/>`;
function ventana(x, y, w, h, luz) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${luz ? "#ffdf94" : "#4a5a68"}" stroke="${INK}" stroke-width="2"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="#f3ead6" stroke-width="3.5"/>`; }
function tejado(x0, x1, y, alto) { let h = P([[x0 - 18, y], [x0 + 26, y - alto], [x1 - 26, y - alto], [x1 + 18, y]], "#a9553a", 2, 2, 30); for (let x = x0 - 4; x < x1 + 8; x += 17) h += `<path d="M${x} ${y - 2} Q${x + 3} ${y - alto / 2} ${lerp(x0 + 30, x1 - 30, (x - x0) / (x1 - x0))} ${y - alto + 3}" stroke="#7a3a28" stroke-width="2" fill="none"/>`; return h; }
const vaca = (x, y, s) => `<g id="vaca" transform="translate(${x} ${y})"><g transform="scale(${s})"><path d="M-46 -50 L-40 0 L-32 0 L-30 -26 L24 -26 L28 0 L36 0 L38 -48Z" fill="#f3ead8" stroke="${INK}" stroke-width="2"/><path d="M-50 -58 Q0 -70 40 -58 L42 -30 Q0 -18 -48 -30Z" fill="#f3ead8" stroke="${INK}" stroke-width="2"/><path d="M-30 -62 Q-10 -66 -6 -46 Q-24 -36 -34 -46Z M12 -63 Q30 -60 30 -42 Q16 -40 10 -50Z" fill="#4a3428"/><path d="M36 -60 L62 -84 L82 -74 L80 -54 L60 -46 L42 -42Z" fill="#f3ead8" stroke="${INK}" stroke-width="2"/><path d="M74 -70 L92 -66 L90 -54 L78 -52Z" fill="#e8b9a4" stroke="${INK}" stroke-width="1.6"/><path d="M60 -84 L50 -92 L62 -90 M70 -82 L72 -94 L78 -80" fill="#e8dcc0" stroke="${INK}" stroke-width="2"/><circle cx="71" cy="-70" r="3" fill="#1f1622"/><path d="M-50 -56 Q-62 -40 -56 -22" stroke="${INK}" stroke-width="3" fill="none"/></g></g>`;
const TU = [...Array(10)].map((_, i) => i);  // la multitud
const HU = [0, 1, 2, 3, 4];                  // los que huyen
const SO = [0, 1, 2, 3, 4];                  // los soldados

function build() {
  let h = "";
  h += `<rect x="-2200" y="-2200" width="6600" height="3300" fill="url(#noche)"/>`;
  for (let i = 0; i < 150; i++) { const x = -2100 + rn() * 6400, y = -1400 + rn() * 1900; h += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.2 + rn() * 2.2)}" fill="#fff3cf" opacity="${f1(0.4 + rn() * 0.6)}"/>`; }
  h += `<circle cx="150" cy="80" r="150" fill="url(#glow)" opacity=".7"/><circle cx="150" cy="80" r="58" fill="#f7ecc6"/><circle cx="134" cy="66" r="9" fill="#e6d8a8"/><circle cx="168" cy="98" r="13" fill="#e6d8a8"/>`;
  h += `<path d="${rough([[-2200, 1000], [-1800, 720], [-1300, 600], [-900, 640], [-400, 470], [-60, 330], [120, 260], [260, 310], [380, 250], [620, 420], [1000, 560], [1500, 520], [2100, 610], [2700, 540], [3300, 640], [4400, 560], [4400, 1100], [-2200, 1100]], true, 8, 60)}" fill="#6f8790"/>`;
  h += `<path d="M120 262 L170 330 L210 300 L250 350 L262 312Z M382 252 L340 320 L390 300 L420 350 L470 330Z" fill="#dfe4dc" opacity=".8"/>`;
  h += `<path d="${rough([[-2200, 1000], [-1700, 850], [-1100, 800], [-500, 860], [100, 760], [700, 820], [1500, 770], [2400, 810], [3400, 770], [4400, 830], [4400, 1100], [-2200, 1100]], true, 8, 60)}" fill="#546d6c"/>`;
  for (let i = 0; i < 70; i++) { const x = -60 + rn() * 3300, y = 830 + rn() * 100; h += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(16 + rn() * 16)}" height="${f1(12 + rn() * 10)}" fill="${["#8b8f86", "#9a9486", "#7f8a88"][i % 3]}"/><rect x="${f1(x + 6)}" y="${f1(y + 4)}" width="4" height="5" fill="#ffdf94"/>`; }
  // la tierra en corte
  h += `<rect x="-2200" y="1000" width="6600" height="2600" fill="#8a6a45"/><path d="${rough([[-2200, 1210], [-900, 1180], [400, 1260], [1500, 1300], [2700, 1290], [4400, 1240], [4400, 3600], [-2200, 3600]], true, 7, 70)}" fill="#745737"/><path d="${rough([[-2200, 1560], [-300, 1500], [1200, 1590], [2600, 1540], [4400, 1600], [4400, 3600], [-2200, 3600]], true, 7, 70)}" fill="#5f472e"/><rect x="-2200" y="1000" width="6600" height="2600" fill="url(#dots)"/>`;
  for (let i = 0; i < 70; i++) { const x = -1900 + rn() * 5900, y = 1060 + rn() * 800, r = 9 + rn() * 22; if (x > 1540 && x < 2320 && y < 1300) continue; h += P([[x - r, y], [x - r * 0.4, y - r * 0.7], [x + r * 0.7, y - r * 0.6], [x + r, y + r * 0.2], [x, y + r * 0.6]], ["#a08a68", "#8d7a60", "#b09a76"][i % 3], 1.4, 1.5, 12); }
  h += `<g transform="translate(-620 1150)"><path d="M-26 -34 L26 -34 L20 -24 Q46 4 22 32 L-22 32 Q-46 4 -20 -24Z" fill="#b8693f" stroke="${INK}" stroke-width="2"/><path d="M-32 0 L-20 -10 L-8 0 L4 -10 L16 0 L28 -10" stroke="#f3e0b8" stroke-width="3" fill="none"/></g>`;
  h += `<path d="M1040 1130 H1540" stroke="#5b4636" stroke-width="26"/><path d="M1040 1130 H1540" stroke="#8fa3a5" stroke-width="16"/><path d="M1160 1118V1142M1320 1118V1142M1460 1118V1142" stroke="#5b4636" stroke-width="5"/>`;
  // ---- Cotocollao, al norte: campo, casita, maíz, cerca
  h += `<rect x="-2200" y="992" width="2300" height="22" fill="#5f7048"/><path d="M-2200 992H100" stroke="${INK}" stroke-width="2"/>`;
  h += Z(-560, 850, 190, 146, "#d8c39c") + tejado(-560, -370, 852, 60) + ventana(-535, 895, 44, 44, true) + `<rect x="-450" y="900" width="46" height="96" fill="#6a4a30" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < 13; i++) { const x = -1660 + i * 30; h += `<path d="M${x} 994 Q${x + 3} 930 ${x - 2} 888 M${x} 960 Q${x + 20} 940 ${x + 24} 958 M${x} 940 Q${x - 20} 918 ${x - 24} 938" stroke="#7f9057" stroke-width="5" fill="none"/>`; }
  h += `<path d="M-300 960H80M-300 976H80" stroke="#7a5a3a" stroke-width="5"/>` + [-290, -220, -150, -80, -10, 60].map((x) => `<rect x="${x}" y="940" width="9" height="56" fill="#7a5a3a" stroke="${INK}" stroke-width="1.4"/>`).join("");
  h += `<g transform="translate(-696 994)"><rect x="-5" y="-92" width="10" height="92" fill="#6a4a30" stroke="${INK}" stroke-width="1.6"/>` + Z(-92, -132, 184, 46, "#efe3c4", 2.2) + `<text x="0" y="-100" text-anchor="middle" font-family="Rye" font-size="25" fill="${INK}">COTOCOLLAO</text></g>`;
  h += vaca(-985, 994, 1.05);
  // lo que inventa la radio (verde)
  h += `<g id="fic" opacity="0">` + [0, 1, 2].map(platillo).join("") + `<g id="mars">${marciano(-1130, 994, 1.25)}${marciano(-1050, 994, 1.05)}</g><path id="rayo" d="M-1022 938 L-894 905" stroke="${VERDE}" stroke-width="14" stroke-linecap="round" opacity="0"/><path id="rayo2" d="M-1022 938 L-894 905" stroke="#f4fff8" stroke-width="5" stroke-linecap="round" opacity="0"/></g>`;
  h += titere({ id: "pv", shirt: "#4fae84", pants: "#2f7a5c", skin: "#b9f5cf", hair: PELO.replace("#2a1c16", "#1d5a48") + `<path d="M22 -66 L30 -80 L36 -76 L27 -62Z" fill="#dfffee"/>`, stick: 0 }, -872, 994, 1.5, true, "pzv");
  h += `<g id="polvo">${[...Array(18)].map(() => `<rect x="-6" y="-6" width="12" height="12" fill="${VERDE}" opacity="0"/>`).join("")}</g>`;
  h += `<g id="camion"><path d="M-150 -30 L-150 -118 L60 -118 L60 -30Z" fill="#66734c" stroke="${INK}" stroke-width="2.4"/><path d="M-120 -118V-30M-80 -118V-30M-40 -118V-30M0 -118V-30M40 -118V-30" stroke="#4d583a" stroke-width="4"/><path d="M62 -30 L62 -92 L108 -92 L128 -58 L156 -54 L156 -30Z" fill="#59663f" stroke="${INK}" stroke-width="2.4"/><path d="M72 -84 L102 -84 L114 -60 L72 -60Z" fill="#cfe0e2" stroke="${INK}" stroke-width="1.6"/><path d="M-154 -30 H160 V-20 H-154Z" fill="#3a3a34"/>${[-104, -48, 108].map((x) => `<circle cx="${x}" cy="-14" r="19" fill="#2b2b2b"/><circle cx="${x}" cy="-14" r="8" fill="#8a8478"/>`).join("")}<circle cx="156" cy="-46" r="6" fill="#ffe7a0"/></g>`;
  h += SO.map((i) => titere({ id: "so" + i, shirt: "#6d7850", pants: "#56613f", skin: ["#e0ae84", "#c98f66", "#e6b58c", "#d39c72", "#c98f66"][i], hair: i % 2 ? BIG : "", hat: CASCO_V + FUSIL, stick: 0 }, [-1330, -1265, -1200, -1140, -1395][i], 996, 1.35, false, "sol" + i)).join("");
  // ---- casas de Quito y la casa que oye la radio
  h += Z(150, 660, 300, 340, "#e6d8b8") + tejado(150, 450, 662, 70) + ventana(185, 720, 60, 90, true) + ventana(355, 720, 60, 90, false) + `<path d="M172 816H260M172 816V842H260V816M190 816V842M208 816V842M226 816V842M244 816V842" stroke="${INK}" stroke-width="3" fill="none"/><path d="M255 1000 V890 Q300 850 345 890 V1000Z" fill="#4f6b7a" stroke="${INK}" stroke-width="2.4"/>`;
  h += Z(490, 540, 520, 460, "#f0e4c8", 2.6) + tejado(490, 1010, 542, 84);
  h += Z(512, 562, 476, 194, "#b7c4b4") + Z(512, 778, 476, 214, "#e8c890");
  for (let x = 530; x < 980; x += 34) h += `<path d="M${x} 780V990" stroke="#d9b478" stroke-width="7"/>`;
  h += `<rect x="512" y="756" width="476" height="22" fill="#8a5a3a" stroke="${INK}" stroke-width="1.6"/><rect x="490" y="990" width="520" height="14" fill="#7a4a30" stroke="${INK}" stroke-width="1.6"/>`;
  h += `<rect x="560" y="700" width="170" height="40" rx="6" fill="#efe6d2" stroke="${INK}" stroke-width="2"/><rect x="552" y="668" width="12" height="88" fill="#7a4a30"/><path d="M620 700H730V738H620Z" fill="#8f5a5a"/>` + ventana(860, 600, 74, 96, false) + ventana(544, 820, 70, 84, false);
  h += `<path d="M740 778V806" stroke="${INK}" stroke-width="2"/><circle cx="740" cy="830" r="150" fill="url(#glow)"/><path d="M722 822 Q740 796 758 822Z" fill="#c9683f" stroke="${INK}" stroke-width="2"/><rect x="835" y="815" width="70" height="52" fill="#8fa9a8" stroke="#7a4a30" stroke-width="6"/><path d="M838 862 L862 836 L876 850 L888 840 L902 862Z" fill="#5d7a5c"/>`;
  h += titere({ id: "pa", shirt: "#8d9d74", pants: "#4d4438", hair: PELO + BIG, stick: 0 }, 622, 992, 1.42, false, "fam0") + titere({ id: "ma", shirt: "#b8654a", pants: "#6d3a3a", hair: LARGO, stick: 0 }, 862, 992, 1.36, true, "fam1") + titere({ id: "ni", shirt: "#e0b24a", pants: "#4b5a6a", hair: PELO, stick: 0 }, 928, 992, 0.98, true, "fam2");
  h += Z(684, 938, 112, 9, "#7a4a30", 1.6) + `<path d="M694 947V990M786 947V990" stroke="#5a3420" stroke-width="7"/>` + aparato(740, 936, 0.92);
  h += `<g id="ond">${[0, 1, 2].map((i) => `<path d="M${790 + i * 13} ${884 - i * 5}Q${804 + i * 15} ${906} ${790 + i * 13} ${928 + i * 5}" stroke="#b23a2a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
  // ---- la calle
  h += `<rect x="100" y="996" width="4300" height="20" fill="#8f8a80" stroke="${INK}" stroke-width="1.8"/>`; for (let x = 112; x < 4300; x += 30) h += `<path d="M${x} 998V1014" stroke="#6d685f" stroke-width="2"/>`;
  h += farol(1075) + `<path d="M1310 1000V800" stroke="#2b2b2b" stroke-width="9"/>` + reloj(0, 1310, 770, 42);
  // ---- el edificio de El Comercio en corte
  h += `<path id="ant" d="M1920 196V-60M1880 196L1920 40L1960 196M1896 130H1944M1906 86H1934" stroke="#d8d2c2" stroke-width="5" fill="none"/>`;
  h += `<path d="M1586 1000 V198 H2264 V1000Z" fill="#efe5cd" stroke="${INK}" stroke-width="3"/>` + P([[1570, 200], [1570, 176], [1600, 164], [2250, 164], [2280, 176], [2280, 200]], "#d9cba9", 2.4, 1.6, 40);
  h += `<g id="letr">` + Z(1715, 92, 420, 62, "#1f2a38", 2.4) + `<text x="1925" y="137" text-anchor="middle" font-family="Rye" font-size="44" fill="#ffe7a0">EL COMERCIO</text>` + `</g>`;
  h += Z(1612, 212, 626, 156, "#cbb68c") + Z(1612, 382, 626, 216, "#d9a968") + Z(1612, 612, 626, 176, "#c9c2a4") + Z(1612, 802, 626, 196, "#d2b98c") + Z(1586, 1020, 678, 220, "#8f7a5c", 3);
  h += `<rect x="1586" y="598" width="678" height="14" fill="#7a5236" stroke="${INK}" stroke-width="1.4"/><rect x="1586" y="368" width="678" height="14" fill="#7a5236" stroke="${INK}" stroke-width="1.4"/><rect x="1586" y="788" width="678" height="14" fill="#7a5236" stroke="${INK}" stroke-width="1.4"/><rect x="1586" y="998" width="678" height="22" fill="#6b6257" stroke="${INK}" stroke-width="1.6"/>`;
  // archivo: estantes con diarios
  for (let k = 0; k < 6; k++) { const x = 1632 + k * 102; h += Z(x, 232, 84, 134, "#8a6238", 1.8); for (let j = 0; j < 4; j++) h += `<path d="M${x + 6} ${258 + j * 32}h72" stroke="#5a3d22" stroke-width="4"/><rect x="${x + 10}" y="${240 + j * 32}" width="${40 + (k * 7 + j * 11) % 26}" height="15" fill="#f0e6cc" stroke="${INK}" stroke-width="1"/>`; }
  // la radio: paredes acolchadas
  for (let x = 1622; x < 2230; x += 38) for (let y = 390; y < 520; y += 34) h += `<path d="M${x} ${y + 15}L${x + 19} ${y}L${x + 38} ${y + 15}L${x + 19} ${y + 32}Z" fill="${(x / 38 + y) % 2 < 1 ? "#cf9a58" : "#d6a463"}" stroke="#b78246" stroke-width="1.2"/>`;
  h += `<rect x="1612" y="524" width="626" height="6" fill="#8a5a32"/>` + reloj(1, 1905, 428, 27) + `<rect x="1692" y="387" width="146" height="31" rx="4" fill="#1f2a38" stroke="${INK}" stroke-width="2"/><text x="1765" y="410" text-anchor="middle" font-family="Rye" font-size="20" fill="#ffe7a0">RADIO QUITO</text><rect x="1978" y="385" width="96" height="27" rx="5" fill="#b23a2a" stroke="${INK}" stroke-width="2"/><text x="2026" y="405" text-anchor="middle" font-family="Rye" font-size="18" fill="#fff4dc">AL AIRE</text>`;
  // redacción: escritorios y máquinas de escribir
  for (let k = 0; k < 4; k++) { const x = 1660 + k * 145; h += `<path d="M${x + 45} 612V640" stroke="${INK}" stroke-width="2"/><path d="M${x + 27} 656 Q${x + 45} 630 ${x + 63} 656Z" fill="#5d7a5c" stroke="${INK}" stroke-width="1.6"/>` + Z(x, 742, 100, 10, "#7a4a30", 1.6) + `<path d="M${x + 8} 752V786M${x + 92} 752V786" stroke="#5a3420" stroke-width="6"/><path d="M${x + 26} 742 L${x + 32} 722 L${x + 68} 722 L${x + 74} 742Z" fill="#2f3236" stroke="${INK}" stroke-width="1.4"/><rect x="${x + 36}" y="702" width="28" height="21" fill="#fbf7ee" stroke="${INK}" stroke-width="1.2"/>`; }
  // planta baja: puerta, mostrador, paquetes
  h += Z(1625, 850, 74, 146, "#6a4a30", 2) + Z(1770, 930, 210, 66, "#8a5a32", 2) + `<text x="1875" y="970" text-anchor="middle" font-family="Rye" font-size="22" fill="#f3e0b8">DIARIOS</text>`;
  for (let k = 0; k < 9; k++) h += `<rect x="${2030 + (k % 3) * 64}" y="${964 - Math.floor(k / 3) * 32}" width="58" height="30" fill="#f0e6cc" stroke="${INK}" stroke-width="1.6"/><path d="M${2059 + (k % 3) * 64} ${964 - Math.floor(k / 3) * 32}v30" stroke="#9a7a4a" stroke-width="3"/>`;
  h += FL.map((f, i) => (FTRAS[i] ? llama(i, f[0], f[1], f[2]) : "")).join("");
  // sótano: la prensa y las bobinas de papel
  h += Z(1880, 1090, 190, 146, "#4b5358", 2.4) + [0, 1, 2].map((k) => `<circle cx="${1918 + k * 57}" cy="1128" r="23" fill="#7d868a" stroke="${INK}" stroke-width="2"/><circle cx="${1918 + k * 57}" cy="1186" r="23" fill="#6a7378" stroke="${INK}" stroke-width="2"/>`).join("") + `<path d="M1790 1172 L1895 1128 L1975 1158 L2032 1128 L2092 1180" stroke="#f6eedb" stroke-width="7" fill="none"/>`;
  h += [[1640, 1206, 32], [1706, 1206, 32], [1673, 1150, 32], [1776, 1200, 38]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6eedb" stroke="${INK}" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="${r * 0.66}" fill="none" stroke="#cdbf9c" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * 0.36}" fill="none" stroke="#cdbf9c" stroke-width="2"/><circle cx="${x}" cy="${y}" r="6" fill="#6a4a30"/>`).join("");
  for (let k = 0; k < 7; k++) h += `<rect x="${2098 + (k % 2) * 4}" y="${1220 - k * 17}" width="136" height="16" fill="#f0e6cc" stroke="${INK}" stroke-width="1.5"/>`;
  h += reloj(2, 1840, 1064, 24);
  // la gente de la radio
  h += titere({ id: "d1", shirt: "#33394a", pants: "#23262f", hair: PELO + CORB + GUITARRA, stick: 0 }, 2142, 597, 1.55, false, "duo0") + titere({ id: "d2", shirt: "#33394a", pants: "#23262f", skin: "#d39c72", hair: PELO + BIG + CORB + GUITARRA, stick: 0 }, 2204, 597, 1.5, false, "duo1");
  h += micro(2172, 505, 0.85);
  h += titere({ ...PAEZ, hat: HOJA }, 1956, 597, 1.6, false, "paez") + titere({ id: "mi", shirt: "#5b6a48", pants: "#46543c", hair: BIG + MEDALLAS, hat: QUEPIS, stick: 0 }, 2060, 597, 1.6, true, "mini") + micro(2010, 505, 1);
  h += titere(LOC, 1764, 597, 1.6, false, "locu") + Z(1716, 548, 130, 10, "#6a3f24", 1.8) + `<path d="M1722 558H1840V596H1722Z" fill="#8a5a32" stroke="${INK}" stroke-width="1.8"/>` + `<path d="M1732 547 l34 -5 l3 5Z" fill="#fbf7ee" stroke="${INK}" stroke-width="1.2"/>` + micro(1816, 490, 1);
  h += FL.map((f, i) => (FTRAS[i] ? "" : llama(i, f[0], f[1], f[2]))).join("");
  h += `<g id="hum">${[...Array(16)].map((_, i) => `<ellipse rx="70" ry="52" fill="${i % 2 ? "#4a4744" : "#6a655f"}" opacity="0"/>`).join("")}</g>`;
  h += `<g id="humr" opacity="0">${[1650, 1740, 1840, 1940, 2040, 2150].map((x, i) => `<ellipse cx="${x}" cy="${392 + (i % 2) * 8}" rx="74" ry="20" fill="#5a5550" opacity=".55"/>`).join("")}</g>`;
  // los que huyen y los que vuelven con antorchas
  h += HU.map((i) => titere([{ id: "h0", shirt: "#c9d8e0", pants: "#b5c6d0", hair: BIG, hat: GORRO + COLCHON, stick: 0 }, { id: "h1", shirt: "#eadbd0", pants: "#e0cfc4", hair: LARGO, hat: MALETA, stick: 0 }, { id: "h2", shirt: "#d9c98a", pants: "#cdbb78", skin: "#d39c72", hair: PELO, hat: COLCHON, stick: 0 }, { id: "h3", shirt: "#bcd0b4", pants: "#aac0a2", hair: LARGO, stick: 0 }, { id: "h4", shirt: "#d8b4b0", pants: "#c9a29e", hat: GORRO + MALETA, stick: 0 }][i], 0, 996, 1.4, true, "hu" + i)).join("");
  h += `<g id="turba">` + TU.map((i) => { const o = { id: "t" + i, pants: "#3d3a36", shirt: ["#8a4a3a", "#4f6373", "#7a6a3a", "#5d4a66"][i % 4], skin: ["#d39c72", "#e6b58c", "#c98f66"][i % 3], stick: 0, hair: (i % 3 === 0 ? PONCHO(["#a83a2c", "#3f6a7a", "#7a4a7a"][i % 2]) : "") + (i % 4 === 1 ? LARGO : PELO + (i % 2 ? BIG : "")), hat: (i % 4 === 1 ? "" : i % 3 === 2 ? "" : SOMB(["#4a3a2e", "#8a7a5a", "#2f2f33"][i % 3])) + [ANTORCHA, PIEDRA, LATA][i % 3] }; return titere(o, 0, 996, 1.4, false, "tu" + i); }).join("") + `</g>`;
  h += `<g id="pied">${[0, 1, 2, 3, 4].map(() => `<path d="M-8 0 L-2 -8 L8 -5 L7 5 L-3 7Z" fill="#b5aa96" stroke="${INK}" stroke-width="1.4"/>`).join("")}</g>`;
  // ---- la casa vecina: su ventana enseña la página real
  h += Z(2300, 470, 450, 530, "#e9dcbd", 2.6) + tejado(2300, 2750, 472, 60) + `<path d="M2300 520H2750" stroke="#cbb98f" stroke-width="7"/>`;
  h += `<rect x="2336" y="556" width="378" height="344" fill="#6a4a30" stroke="${INK}" stroke-width="2.6"/><rect x="2350" y="570" width="350" height="316" fill="#d9c9a4"/><image id="fotoV" x="2350" y="570" width="350" height="316" preserveAspectRatio="xMidYMid slice"/><rect x="2350" y="570" width="350" height="316" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  h += `<g id="post0"><rect x="0" y="0" width="175" height="316" fill="#4f7a72" stroke="${INK}" stroke-width="2.4"/><path d="M18 20H157V145H18ZM18 170H157V296H18Z" fill="#426a63" stroke="${INK}" stroke-width="1.6"/></g><g id="post1"><rect x="-175" y="0" width="175" height="316" fill="#4f7a72" stroke="${INK}" stroke-width="2.4"/><path d="M-157 20H-18V145H-157ZM-157 170H-18V296H-157Z" fill="#426a63" stroke="${INK}" stroke-width="1.6"/></g>`;
  h += `<rect x="2322" y="896" width="406" height="18" fill="#cbb98f" stroke="${INK}" stroke-width="2"/><text x="2525" y="938" text-anchor="middle" font-family="Lilita" font-size="17" fill="${INK}" opacity=".85">Foto: El Comercio, 1949 · Historia Viva</text>`;
  h += Z(2780, 560, 230, 440, "#dcc7a6", 2.4) + tejado(2780, 3010, 562, 56) + ventana(2820, 640, 56, 84, true) + ventana(2915, 640, 56, 84, false) + ventana(2820, 800, 56, 84, false) + ventana(2915, 800, 56, 84, true);
  // ---- el juzgado
  h += Z(3040, 400, 480, 600, "#e6dcc6", 2.6) + P([[3020, 402], [3280, 300], [3540, 402]], "#cdbf9c", 2.4, 1.6, 40) + `<text x="3280" y="386" text-anchor="middle" font-family="Rye" font-size="30" fill="${INK}">JUZGADO</text>` + Z(3062, 430, 436, 260, "#a9b8a8") + Z(3062, 710, 436, 286, "#c9b48c") + `<rect x="3040" y="690" width="480" height="18" fill="#7a5236" stroke="${INK}" stroke-width="1.6"/>`;
  h += `<circle cx="3280" cy="470" r="110" fill="url(#glow)" opacity=".7"/><path d="M3280 452V520M3240 466H3320M3240 466l-16 32h32ZM3320 466l-16 32h32Z" stroke="#8a6a2a" stroke-width="4" fill="#e0b84a"/>` + ventana(3084, 760, 70, 110, true) + ventana(3406, 760, 70, 110, true) + `<path d="M3230 996V830H3330V996Z" fill="#6a4a30" stroke="${INK}" stroke-width="2"/>`;
  h += titere({ id: "ju", shirt: "#26242a", pants: "#26242a", hair: CANO + `<path d="M-6 -73 L8 -73 L5 -58 L-3 -58Z" fill="#fbf7ee"/>`, stick: 0 }, 3390, 672, 1.6, true, "juez") + Z(3336, 624, 130, 12, "#6a3f24", 1.8) + `<path d="M3344 636H3458V689H3344Z" fill="#8a5a32" stroke="${INK}" stroke-width="1.8"/><g id="mazo"><path d="M0 0L-26 -30" stroke="#6a3f24" stroke-width="6"/><rect x="-46" y="-44" width="36" height="20" rx="4" fill="#8a5a32" stroke="${INK}" stroke-width="1.8" transform="rotate(-42 -28 -34)"/></g>`;
  h += titere({ ...PAEZ, id: "pj" }, 3170, 688, 1.6, false, "paezj") + titere({ ...PAEZ, id: "pt" }, 0, 0, 1.45, false, "paezt");
  h += nota("c0", 800, 400, 768, 868, "todos oyen la radio", 62) + nota("c1", 2000, 640, 2052, 566, "ministro de mentira", 17) + nota("c2", 1800, 1290, 1720, 1238, "bobinas de papel", 30);
  return h;
}

// ================= 2. LOS MOMENTOS =================
const M = {};
let PISO = [];
function momentos() {
  M.canta = W("canta"); M.cortan = W("cortan"); M.mar = W("marcianos", 1); M.desint = W("desintegran"); M.vivo = W("vivo"); M.min = S[4] + 1.6;
  M.piedras = W("piedras"); M.gas = W("gasolina"); M.papel = W("papel"); M.muchos = W("muchos"); M.meses = W("Meses"); M.libre = W("libre"); M.tarde = W("soldados"); M.mar2 = W("marcianos", 2); M.pelear = W("pelear");
  M.notas = [[S[1] + 0.8, M.canta - 0.4], [M.min + 0.2, S[5] - 0.4], [S[8] + 1.1, S[9] - 0.5]];
  PISO = [M.gas, M.papel - 0.5, S[8] + 2.2, S[9] - 0.6, S[9] + 0.2, S[9] + 0.6];
}
const antes = (t) => 1 - pr(t, S[1] + 0.05, S[1] + 0.35);                // el primer plano ya es el final: el edificio arde
const fuego = (t, p) => Math.max(antes(t), eOut(pr(t, PISO[p], PISO[p] + 1)));
const minutos = (t) => { if (t < S[1] - 0.1) return 105; const K = [[S[1], 0], [S[2], 4], [S[3], 9], [S[4], 14], [S[6], 22], [S[7], 34], [S[8], 60], [S[9], 95], [S[10], 130], [FIN, 200]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], pr(t, K[i - 1][0], K[i][0])); return 200; };
const techo = (x) => (x < 2310 ? lerp(300, 412, pr(x, 2240, 2310)) : x < 2735 ? 412 : x < 2800 ? lerp(412, 506, pr(x, 2735, 2800)) : 506);
const pxT = (t) => lerp(2230, 2960, pr(t, S[11] - 0.5, M.meses - 0.1));

// ================= 3. LAS PARADAS =================
const L3 = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k))];
const CAMS = [
  (t) => L3([1786, 452, 215], [1885, 480, 900], eIO(pr(t, 1.2, S[1] - 0.6))),                                  // la cara del locutor entre llamas → el edificio ardiendo
  (t) => L3([700, 640, 1350], [2140, 500, 300], eIO(pr(t, M.canta - 1.7, M.canta + 0.1))),                        // Quito de noche → el dúo
  (t) => L3([1830, 482, 340], [-985, 860, 760], eIO(pr(t, M.mar - 0.75, M.mar + 1.15))),                         // el locutor → vuela con la voz hasta Cotocollao
  (t) => L3([-915, 870, 620], [-930, 862, 700], eIO(pr(t, M.desint - 0.2, M.desint + 0.8))),
  (t) => L3([1990, 505, 430], [2008, 478, 250], eIO(pr(t, M.vivo - 0.5, M.vivo + 0.6))),
  (t) => L3([1330, 880, 620], [1180, 868, 400], eIO(pr(t, S[5] + 0.6, S[5] + 2.6))),
  (t) => [1800, 480, 270],
  (t) => L3([1310, 868, 380], [1560, 850, 760], eIO(pr(t, M.piedras - 0.4, M.gas + 0.4))),
  (t) => L3([1910, 1120, 640], [1770, 1150, 420], eIO(pr(t, M.papel - 1.3, M.papel + 0.2))),
  (t) => L3([1790, 464, 235], [744, 890, 430], eIO(pr(t, M.muchos - 0.35, M.muchos + 0.85))),
  (t) => [2525, 748, 440],
  (t) => (t < M.meses - 0.3 ? [pxT(t) + 20, techo(pxT(t)) - 50, 400] : L3([pxT(t) + 20, techo(pxT(t)) - 50, 400], [3280, 580, 440], eIO(pr(t, M.meses - 0.3, M.meses + 0.8)))),
  (t) => L3([-1180, 880, 760], [-1170, 880, 520], eIO(pr(t, M.tarde + 0.2, M.pelear + 0.5))),
  (t) => [742, 895, 335],
];
