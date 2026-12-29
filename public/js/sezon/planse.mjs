// 🎨 Planșele de sezon pentru Atelierul de pictură (acasă, 6–10 ani) și pentru „Colorăm” la cei mici: desene originale,
// în aceeași formă ca desenele lui Kooli din /games/shared/acuarela.js (foaie de 400 × 400; fiecare piesă e o zonă
// închisă [nume, cale SVG, culoarea din model]; „linii” sunt doar contururi). Fiecare planșă ține de un pachet de sezon.
import './pachete.js';
const f1 = (n) => Math.round(n * 10) / 10;
const C = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const E = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const R = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
const P = (...pts) => 'M' + pts.map((p) => p.map(f1).join(' ')).join('L') + 'Z';
/** Elipsă rotită (în grade), ca poligon. */
function EP(cx, cy, rx, ry, ung) {
  const a = (ung * Math.PI) / 180;
  const pts = [];
  for (let i = 0; i < 40; i++) {
    const t = (i / 40) * Math.PI * 2;
    const x = rx * Math.cos(t), y = ry * Math.sin(t);
    pts.push([cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]);
  }
  return P(...pts);
}
/** Floare cu `n` petale în jurul punctului (cx, cy): [petalele, mijlocul]. */
const petale = (cx, cy, r, n = 5, rx = r * 0.62, ry = r * 0.4) => Array.from({ length: n }, (_, k) => {
  const a = -Math.PI / 2 + (k * 2 * Math.PI) / n;
  return EP(cx + r * 0.55 * Math.cos(a), cy + r * 0.55 * Math.sin(a), rx, ry, (a * 180) / Math.PI);
}).join('');
/** Nor: un singur contur, cu trei „cocoașe” (fără linii pe dinăuntru). */
const nor = (x, y, s = 1) => `M${f1(x)} ${f1(y + 18 * s)}a${f1(18 * s)} ${f1(18 * s)} 0 0 1 ${f1(2 * s)} ${f1(-30 * s)}a${f1(22 * s)} ${f1(22 * s)} 0 0 1 ${f1(38 * s)} ${f1(-4 * s)}a${f1(18 * s)} ${f1(18 * s)} 0 0 1 ${f1(20 * s)} ${f1(34 * s)}Z`;
/** Lalea: cupa cu trei vârfuri. */
const lalea = (cx, cy, s = 1) => P([cx - 26 * s, cy - 30 * s], [cx - 13 * s, cy - 14 * s], [cx, cy - 34 * s], [cx + 13 * s, cy - 14 * s], [cx + 26 * s, cy - 30 * s], [cx + 24 * s, cy + 4 * s], [cx + 12 * s, cy + 18 * s], [cx - 12 * s, cy + 18 * s], [cx - 24 * s, cy + 4 * s]);
/** Bandă curbă (șnurul): segmente mici de elipsă pe un arc de cerc, din k în k. */
function snur(cx, cy, r, de, pana, n, k0) {
  let out = '';
  for (let i = k0; i < n; i += 2) {
    const t = de + ((pana - de) * (i + 0.5)) / n;
    out += EP(cx + r * Math.cos(t), cy + r * Math.sin(t), ((pana - de) * r) / n / 1.6, 7, (t * 180) / Math.PI + 90 + 35);
  }
  return out;
}
const IARBA = 'M0 340Q100 318 200 334T400 326V400H0Z';

export const PLANSE = [
  {
    id: 'sz-martisor', nume: 'Mărțișorul', icon: '🎀', pachet: 'martisor',
    piese: [
      ['firul alb', snur(200, 150, 92, Math.PI * 1.05, Math.PI * 1.95, 16, 0), '#f1f5f9'],
      ['firul roșu', snur(200, 150, 92, Math.PI * 1.05, Math.PI * 1.95, 16, 1), '#e11d48'],
      ['funda din stânga', P([200, 214], [150, 186], [150, 242]), '#e11d48'],
      ['funda din dreapta', P([200, 214], [250, 186], [250, 242]), '#f1f5f9'],
      ['nodul', C(200, 214, 13), '#be123c'],
      ['petalele', petale(200, 312, 64, 5, 30, 21), '#f472b6'],
      ['mijlocul florii', C(200, 312, 18), '#facc15'],
      ['frunza din stânga', EP(122, 320, 30, 12, -25), '#22c55e'],
      ['frunza din dreapta', EP(278, 320, 30, 12, 25), '#22c55e'],
    ],
    linii: ['M120 150Q130 196 200 214', 'M280 150Q270 196 200 214', 'M200 227V240'],
  },
  {
    id: 'sz-pom-inflorit', nume: 'Pomul înflorit cu mărțișor', icon: '🌸', pachet: 'martisor',
    piese: [
      ['iarba', IARBA, '#84cc16'],
      ['trunchiul', P([186, 336], [190, 232], [160, 196], [174, 190], [198, 214], [224, 182], [238, 190], [212, 232], [216, 336]), '#92400e'],
      ['coroana', C(200, 140, 86) + C(130, 168, 50) + C(270, 168, 50), '#bbf7d0'],
      ['florile', [[150, 110], [200, 80], [250, 112], [120, 170], [176, 150], [232, 150], [282, 176], [200, 196], [150, 206], [250, 206]].map(([x, y]) => C(x, y, 13)).join(''), '#f9a8d4'],
      ['șnurul mărțișorului', R(262, 206, 6, 46), '#e11d48'],
      ['mărțișorul', C(265, 262, 12), '#f1f5f9'],
      ['soarele', C(338, 56, 28), '#facc15'],
      ['ghioceii', EP(76, 318, 9, 16, 0) + EP(96, 322, 9, 16, 0) + EP(320, 322, 9, 16, 0), '#f8fafc'],
    ],
    linii: ['M76 334V352', 'M96 338V354', 'M320 338V354'],
  },
  {
    id: 'sz-lalele', nume: 'Buchetul de lalele', icon: '💐', pachet: '8-martie',
    piese: [
      ['tulpinile', P([196, 150], [204, 150], [206, 300], [194, 300]) + P([136, 176], [144, 172], [190, 300], [182, 302]) + P([256, 172], [264, 176], [218, 302], [210, 300]), '#16a34a'],
      ['frunzele', EP(160, 250, 34, 12, -55) + EP(240, 250, 34, 12, 55), '#22c55e'],
      ['laleaua din mijloc', lalea(200, 130, 1.1), '#e11d48'],
      ['laleaua din stânga', lalea(134, 160, 0.95), '#f59e0b'],
      ['laleaua din dreapta', lalea(266, 160, 0.95), '#db2777'],
      ['panglica', P([160, 290], [240, 290], [250, 318], [150, 318]), '#a855f7'],
      ['funda', P([200, 304], [160, 330], [168, 348]) + P([200, 304], [240, 330], [232, 348]), '#c084fc'],
      ['inimioara', 'M330 70C330 52 354 52 354 70C354 52 378 52 378 70C378 92 354 104 354 112C354 104 330 92 330 70Z', '#f43f5e'],
    ],
    linii: [],
  },
  {
    id: 'sz-steag', nume: 'Steagul României', icon: '🇷🇴', pachet: '1-decembrie',
    piese: [
      ['dealul', 'M0 330Q120 290 220 316T400 304V400H0Z', '#65a30d'],
      ['bățul', R(76, 70, 12, 272), '#78350f'],
      ['vârful', C(82, 64, 10), '#facc15'],
      ['albastrul', P([88, 84], [168, 80], [168, 210], [88, 214]), '#1d4ed8'],
      ['galbenul', P([168, 80], [248, 84], [248, 214], [168, 210]), '#facc15'],
      ['roșul', P([248, 84], [328, 80], [328, 210], [248, 214]), '#dc2626'],
      ['soarele', C(344, 258, 24), '#fbbf24'],
      ['norul', nor(150, 286, 0.9), '#e0f2fe'],
    ],
    linii: [],
  },
  {
    id: 'sz-hora', nume: 'Hora prieteniei', icon: '🤝', pachet: '24-ianuarie',
    piese: [
      ['pajiștea', E(200, 215, 190, 168), '#bef264'],
      ['copiii în roșu', [0, 2, 4].map((k) => { const a = -Math.PI / 2 + (k * Math.PI) / 3; const x = 200 + 132 * Math.cos(a), y = 212 + 100 * Math.sin(a); return P([x, y - 18], [x + 22, y + 34], [x - 22, y + 34]); }).join(''), '#ef4444'],
      ['copiii în albastru', [1, 3, 5].map((k) => { const a = -Math.PI / 2 + (k * Math.PI) / 3; const x = 200 + 132 * Math.cos(a), y = 212 + 100 * Math.sin(a); return P([x, y - 18], [x + 22, y + 34], [x - 22, y + 34]); }).join(''), '#3b82f6'],
      ['fețele', [0, 1, 2, 3, 4, 5].map((k) => { const a = -Math.PI / 2 + (k * Math.PI) / 3; return C(f1(200 + 132 * Math.cos(a)), f1(212 + 100 * Math.sin(a) - 32), 15); }).join(''), '#fcd9b6'],
      ['soarele', C(200, 212, 30), '#facc15'],
    ],
    linii: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]].map(([a, b]) => {
      const p = (k) => { const t = -Math.PI / 2 + (k * Math.PI) / 3; return [f1(200 + 132 * Math.cos(t)), f1(212 + 100 * Math.sin(t) + 6)]; };
      const [x1, y1] = p(a), [x2, y2] = p(b);
      return `M${x1} ${y1}Q${f1((x1 + x2) / 2 + (200 - (x1 + x2) / 2) * 0.12)} ${f1((y1 + y2) / 2 + (212 - (y1 + y2) / 2) * 0.12)} ${x2} ${y2}`;
    }),
  },
  {
    id: 'sz-pamant', nume: 'Planeta Pământ', icon: '🌍', pachet: 'ziua-pamantului',
    piese: [
      ['oceanul', C(200, 200, 130), '#38bdf8'],
      ['uscatul', 'M120 130Q150 100 190 118Q210 150 180 170Q150 190 130 175Q105 160 120 130Z' + 'M220 200Q260 180 290 210Q300 250 270 280Q240 300 225 270Q205 240 220 200Z' + 'M150 240Q175 230 185 255Q180 285 155 290Q130 280 150 240Z', '#22c55e'],
      ['ghețarul', 'M160 82Q200 70 240 82Q220 96 200 94Q180 96 160 82Z', '#f8fafc'],
      ['norul', nor(250, 120, 0.8), '#f1f5f9'],
      ['inima din colț', 'M322 330C322 314 342 314 342 330C342 314 362 314 362 330C362 350 342 360 342 368C342 360 322 350 322 330Z', '#f43f5e'],
      ['steluțele', [[40, 50], [356, 60], [60, 340], [40, 200]].map(([x, y]) => P([x, y - 10], [x + 3, y - 3], [x + 10, y], [x + 3, y + 3], [x, y + 10], [x - 3, y + 3], [x - 10, y], [x - 3, y - 3])).join(''), '#fde047'],
    ],
    linii: [],
  },
  {
    id: 'sz-baloane', nume: 'Baloanele de 1 Iunie', icon: '🎈', pachet: '1-iunie',
    piese: [
      ['iarba', IARBA, '#84cc16'],
      ['balonul roșu', E(120, 120, 38, 48), '#ef4444'],
      ['balonul galben', E(200, 92, 40, 50), '#facc15'],
      ['balonul albastru', E(280, 124, 38, 48), '#3b82f6'],
      ['balonul verde', E(200, 196, 36, 44), '#22c55e'],
      ['nodurile', P([120, 168], [113, 180], [127, 180]) + P([200, 142], [193, 154], [207, 154]) + P([280, 172], [273, 184], [287, 184]) + P([200, 240], [193, 252], [207, 252]), '#f97316'],
      ['soarele', C(348, 50, 26), '#fbbf24'],
      ['norul', nor(36, 48, 0.8), '#e0f2fe'],
    ],
    linii: ['M120 180Q150 250 200 320', 'M200 154Q186 230 200 320', 'M280 184Q252 250 200 320', 'M200 252V320'],
  },
  {
    id: 'sz-cos-recolta', nume: 'Coșul cu roade', icon: '🧺', pachet: 'ziua-recoltei',
    piese: [
      ['masa', R(0, 320, 400, 80), '#d6a46c'],
      ['toarta coșului', 'M110 220C110 120 290 120 290 220H272C272 144 128 144 128 220Z', '#a16207'],
      ['merele', C(150, 214, 30) + C(250, 214, 30), '#ef4444'],
      ['para', C(200, 216, 26) + C(200, 182, 17), '#a3e635'],
      ['strugurii', [[296, 164], [314, 164], [305, 180], [323, 180], [287, 180], [296, 196], [314, 196], [305, 212]].map(([x, y]) => C(x, y, 9)).join(''), '#7c3aed'],
      ['coșul', P([96, 230], [304, 230], [280, 330], [120, 330]), '#ca8a04'],
      ['marginea coșului', R(88, 222, 224, 18), '#a16207'],
      ['dovleacul', E(64, 318, 44, 34), '#f97316'],
      ['codița dovleacului', R(60, 278, 8, 12), '#65a30d'],
      ['frunza', EP(236, 160, 18, 8, -30), '#16a34a'],
    ],
    linii: ['M120 260H284', 'M116 290H290', 'M150 240V326', 'M200 240V326', 'M250 240V326', 'M44 300Q64 330 50 348', 'M84 300Q64 330 78 348'],
  },
];

/** Planșele pachetelor date (de obicei cele active acum: SKOOL_SEZON.active()). */
export const planseleLui = (ids) => PLANSE.filter((d) => ids.includes(d.pachet));
/** Toate planșele, cu ale pachetelor active la data dată (implicit azi, în România) primele. */
export function inOrdine(zi = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date())) {
  const acum = (globalThis.SKOOL_SEZON?.active(zi) || []).map((p) => p.id);
  return [...PLANSE].sort((a, b) => Number(acum.includes(b.pachet)) - Number(acum.includes(a.pachet)));
}
/** Pentru grila Atelierului: { id, nume, icon, zone }. */
export const catalog = (lista = PLANSE) => lista.map((d) => ({ id: d.id, nume: d.nume, icon: d.icon, zone: d.piese.length }));
