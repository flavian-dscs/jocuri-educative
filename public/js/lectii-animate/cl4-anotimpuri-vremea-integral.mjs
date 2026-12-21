// Științe ale naturii, clasa a IV-a (varianta Integrală): Soarele – sursă de căldură și lumină; anotimpurile; modificările
// vremii – toată lecția de la școală, spusă concis. Ce știm deja: cele patru anotimpuri și lunile lor, revoluția (un an),
// circuitul apei. De ce avem anotimpuri: axa înclinată, mereu spre aceeași parte; cele patru poziții (iunie, septembrie,
// decembrie, martie); razele aproape drepte și oblice (lanterna, umbra de la prânz). Lungimea zilei, solstițiile și
// echinocțiile, începutul anotimpurilor. Anotimpurile la noi: vremea obișnuită și viețuitoarele (înflorirea, migrația,
// somnul de iarnă, frunzele care cad). Vremea: elementele ei și fenomenele (ploaia, ninsoarea, grindina, roua, bruma,
// ceața, chiciura, poleiul, viscolul, furtuna cu fulgere și tunete, curcubeul); siguranța la furtună. Măsurăm vremea:
// termometrul (grade Celsius, sub zero, adăpostul), pluviometrul, girueta, anemometrul, simbolurile, prognoza. Capcane (nu
// distanța față de Soare, anotimpurile inverse în Australia, ziua cea mai lungă nu e cea mai caldă, termometrul la soare).
// Aplicăm: jurnalul vremii, diferența de temperatură trecând prin zero, prognoza. Desenele (orbita, razele, umbra,
// lungimea zilei, termometrul) sunt cele din varianta Completă. Varianta De bază: cl4-anotimpuri-vremea. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-anotimpuri-vremea-integral', baza: 'cl4-anotimpuri-vremea', titlu: 'Anotimpurile și modificările vremii', icon: '🌦️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-anotimpuri-vremea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'De ce avem anotimpuri', 'Lungimea zilei', 'Anotimpurile la noi', 'Vremea și fenomenele ei', 'Măsurăm vremea', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, c = '#1e293b', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;
const f1 = (v) => Math.round(v * 10) / 10;

// Pământul văzut din lateral: axa înclinată cu cam 23 de grade, mereu spre aceeași parte (spre Steaua Polară).
// soare: direcția spre Soare ('d' dreapta, 's' stânga, 'j' jos, 'u' sus); jumătatea dinspre Soare e luminată.
// La iunie și decembrie, punctul roșu e un loc ca România (45° nord), pe meridianul de amiază.
const T = (23.5 * Math.PI) / 180, NX = Math.sin(T), NY = -Math.cos(T), EX = Math.cos(T), EY = Math.sin(T);
const pamant = (cx, cy, soare, r = 24) => {
  const umbra = { d: `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`, s: `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`, j: `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`, u: `M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy} Z` }[soare];
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#3b82f6"/><path d="${umbra}" fill="#0f172a" opacity="0.6"/>`;
  s += `<line x1="${f1(cx - r * EX)}" y1="${f1(cy - r * EY)}" x2="${f1(cx + r * EX)}" y2="${f1(cy + r * EY)}" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  s += `<line x1="${f1(cx - 40 * NX)}" y1="${f1(cy - 40 * NY)}" x2="${f1(cx + 40 * NX)}" y2="${f1(cy + 40 * NY)}" stroke="#ffffff" stroke-width="3"/>`;
  s += txt(f1(cx + 50 * NX), f1(cy + 50 * NY + 5), 'N', 13, '#ffffff');
  if (soare === 'd' || soare === 's') {
    const sg = soare === 'd' ? 1 : -1, c45 = Math.SQRT1_2;
    s += `<circle cx="${f1(cx + r * c45 * (sg * EX + NX))}" cy="${f1(cy + r * c45 * (sg * EY + NY))}" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>`;
  }
  return s;
};
const ORBITA_IMG = svg(
  '<rect width="560" height="330" rx="14" fill="#1e293b"/>' +
  '<ellipse cx="280" cy="165" rx="215" ry="108" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"/>' +
  '<circle cx="280" cy="165" r="48" fill="#fde68a" opacity="0.35"/><circle cx="280" cy="165" r="35" fill="#facc15"/>' + txt(280, 171, 'Soarele', 14) +
  pamant(65, 165, 'd') + pamant(495, 165, 's') + pamant(280, 57, 'j') + pamant(280, 273, 'u') +
  txt(72, 228, 'IUNIE', 16, '#fde047') + txt(72, 247, 'vară la noi', 14, '#ffffff') +
  txt(482, 228, 'DECEMBRIE', 16, '#93c5fd') + txt(482, 247, 'iarnă la noi', 14, '#ffffff') +
  txt(322, 40, 'MARTIE', 16, '#f9a8d4', 'start') + txt(322, 59, 'primăvară la noi', 14, '#ffffff', 'start') +
  txt(322, 288, 'SEPTEMBRIE', 16, '#fdba74', 'start') + txt(322, 307, 'toamnă la noi', 14, '#ffffff', 'start') +
  '<circle cx="24" cy="314" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>' + txt(35, 319, 'România', 13, '#ffffff', 'start') +
  '<line x1="470" y1="306" x2="470" y2="322" stroke="#ffffff" stroke-width="3"/>' + txt(478, 319, 'axa', 13, '#ffffff', 'start'),
  560, 330,
);
const ORBITA = [{ k: 'orb', img: ORBITA_IMG, x: 312, y: 200, m: 560, h: 330 }];

// Razele la prânz, la noi: vara Soarele urcă la cam 69 de grade, iarna doar la cam 22 de grade; aceeași lumină cade pe o pată
// de peste două ori mai mare iarna.
const RAZE_IMG = svg(
  '<rect width="560" height="290" rx="14" fill="#e0f2fe"/>' +
  '<rect x="8" y="250" width="264" height="32" fill="#86efac"/><rect x="288" y="250" width="264" height="32" fill="#f1f5f9"/>' +
  '<line x1="280" y1="10" x2="280" y2="282" stroke="#94a3b8" stroke-width="2"/>' +
  '<polygon points="82.4,146.6 129.2,129.5 173,250 120,250" fill="#fde047" opacity="0.75"/>' +
  '<circle cx="96" cy="110" r="20" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>' +
  '<rect x="120" y="246" width="53" height="8" fill="#ea580c"/>' +
  '<polygon points="357.5,216.2 378.7,170.9 548,250 430,250" fill="#fde047" opacity="0.75"/>' +
  '<circle cx="341" cy="181" r="18" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>' +
  '<rect x="430" y="246" width="118" height="8" fill="#fb923c"/>' +
  txt(160, 34, 'VARA: Soarele sus', 18) + txt(160, 56, 'razele cad aproape drept', 15, '#334155') +
  txt(420, 34, 'IARNA: Soarele jos', 18) + txt(420, 56, 'razele cad oblic', 15, '#334155') +
  txt(140, 274, 'pată mică: încălzește mult', 14) + txt(420, 274, 'pată mare: încălzește puțin', 14),
  560, 290,
);
const RAZE = [{ k: 'raze', img: RAZE_IMG, x: 312, y: 190, m: 560, h: 290 }];

// Umbra unui copil la prânz: vara e scurtă (Soarele sus), iarna e mai lungă decât copilul (Soarele jos).
const copil = (x) => `<rect x="${x - 7}" y="124" width="14" height="56" rx="5" fill="#2563eb"/><circle cx="${x}" cy="113" r="11" fill="#fbbf24"/>`;
const UMBRA_IMG = svg(
  '<rect width="560" height="230" rx="14" fill="#e0f2fe"/>' +
  '<rect x="8" y="180" width="264" height="42" fill="#86efac"/><rect x="288" y="180" width="264" height="42" fill="#f1f5f9"/>' +
  '<line x1="280" y1="10" x2="280" y2="222" stroke="#94a3b8" stroke-width="2"/>' +
  '<circle cx="95" cy="58" r="16" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>' +
  '<line x1="104" y1="81" x2="137" y2="180" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>' +
  '<rect x="110" y="176" width="27" height="8" rx="3" fill="#334155"/>' + copil(110) +
  '<circle cx="306" cy="96" r="16" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>' +
  '<line x1="326" y1="104" x2="513" y2="180" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>' +
  '<rect x="340" y="176" width="173" height="8" rx="3" fill="#334155"/>' + copil(340) +
  txt(180, 32, 'VARA, la prânz', 17) + txt(180, 52, 'umbră scurtă', 15, '#334155') +
  txt(440, 32, 'IARNA, la prânz', 17) + txt(440, 52, 'umbră lungă', 15, '#334155') +
  txt(140, 208, 'Soarele e sus', 14) + txt(420, 208, 'Soarele e jos', 14),
  560, 230,
);
const UMBRA = [{ k: 'umb', img: UMBRA_IMG, x: 312, y: 170, m: 560, h: 230 }];

// Cât ține ziua (partea galbenă) într-o zi întreagă de 24 de ore, la noi, în cele patru zile speciale ale anului.
const ZILE_IMG = (() => {
  const X0 = 150, L = 360, px = L / 24;
  let s = '<rect width="560" height="270" rx="14" fill="#ffffff"/>' + txt(280, 28, 'Cât ține ziua la noi (din 24 de ore)', 18);
  [['20 martie', 6, 18, 'ziua ≈ 12 ore'], ['21 iunie', 4.25, 19.75, 'ziua ≈ 15 ore și jumătate'], ['23 septembrie', 6, 18, 'ziua ≈ 12 ore'], ['21 decembrie', 7.5, 16.5, 'ziua ≈ 9 ore']].forEach(([zi, a, b, e], i) => {
    const y = 44 + i * 48;
    s += txt(X0 - 10, y + 23, zi, 15, '#1e293b', 'end');
    s += `<rect x="${X0}" y="${y}" width="${L}" height="34" rx="6" fill="#1e3a8a"/><rect x="${X0 + a * px}" y="${y}" width="${(b - a) * px}" height="34" fill="#facc15"/>`;
    s += txt(X0 + ((a + b) / 2) * px, y + 23, e, 14);
  });
  for (const h of [0, 6, 12, 18, 24]) s += `<line x1="${X0 + h * px}" y1="240" x2="${X0 + h * px}" y2="248" stroke="#475569" stroke-width="2"/>` + txt(X0 + h * px, 264, `ora ${h}`, 13, '#475569');
  return svg(s, 560, 270);
})();
const ZILE = [{ k: 'zile', img: ZILE_IMG, x: 312, y: 175, m: 560, h: 270 }];

// Termometrul cu scara de la -10 la 30 de grade; coloana roșie urcă până la valoare.
const termometru = (v) => {
  const y = (t) => 270 - (t + 10) * 6;
  let s = '<rect width="130" height="320" rx="14" fill="#ffffff"/>' + txt(65, 20, '°C', 15);
  s += '<rect x="58" y="24" width="18" height="252" rx="9" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
  s += `<rect x="62" y="${y(v)}" width="10" height="${290 - y(v)}" fill="#ef4444"/><circle cx="67" cy="292" r="17" fill="#ef4444" stroke="#64748b" stroke-width="2"/>`;
  for (let t = -10; t <= 30; t++) {
    const mare = t % 5 === 0;
    s += `<line x1="80" y1="${y(t)}" x2="${mare ? 96 : 88}" y2="${y(t)}" stroke="${t === 0 ? '#2563eb' : '#334155'}" stroke-width="${mare ? 2 : 1}"/>`;
    if (mare) s += txt(52, y(t) + 5, t < 0 ? `−${-t}` : t, 14, t === 0 ? '#2563eb' : '#1e293b', 'end');
  }
  return svg(s, 130, 320);
};
const TERMO = (k, v, x, eticheta, y = 180) => [{ k, img: termometru(v), x, y, m: 110, h: 271 }, et(`${k}e`, eticheta, x, 360, '#fde68a', 20)];

// ---------- tabla ----------
const ANOTIMPURI = rand([['a1', '🌸', 'primăvara'], ['a2', '☀️', 'vara'], ['a3', '🍂', 'toamna'], ['a4', '❄️', 'iarna']], 130, { m: 70 });
const START = [...ANOTIMPURI, et('a5', 'De ce? Cum se schimbă vremea? Cum o măsurăm?', 312, 290, '#bbf7d0', 20)];
const LUNI = [
  et('l1', '🌸 PRIMĂVARA: martie, aprilie, mai', 312, 60, '#fbcfe8', 20), et('l2', '☀️ VARA: iunie, iulie, august', 312, 130, '#fde68a', 20),
  et('l3', '🍂 TOAMNA: septembrie, octombrie, noiembrie', 312, 200, '#fed7aa', 20), et('l4', '❄️ IARNA: decembrie, ianuarie, februarie', 312, 270, '#bfdbfe', 20),
  et('l5', 'un an = un ocol al Pământului în jurul Soarelui', 312, 340, '#f8fafc', 18),
];
const CIRCUIT = [
  ob('c1', '☀️', 'Soarele încălzește apa', 90, 110, 64), ob('c2', '💨', 'apa se evaporă', 240, 110, 64), ob('c3', '☁️', 'vaporii fac nori', 390, 110, 64), ob('c4', '🌧️', 'cad precipitații', 540, 110, 64),
  et('c5', 'circuitul apei în natură', 312, 280, '#bfdbfe', 22),
];
const LANTERNA = [
  ob('l1', '🔦', 'drept: pată mică, puternică', 170, 140, 100),
  ob('l2', '🔦', 'înclinat: pată mare, palidă', 454, 140, 100),
  et('l3', 'aceeași lumină, pe o suprafață mai mare', 312, 310, '#bfdbfe', 20),
];
const SPECIALE = [
  et('z0', 'Zilele speciale ale anului', 312, 45, '#bbf7d0', 24),
  et('z1', '20 martie: echinocțiul de primăvară, zi = noapte', 312, 115, '#fbcfe8', 19),
  et('z2', '21 iunie: solstițiul de vară, ziua cea mai lungă', 312, 175, '#fde68a', 19),
  et('z3', '23 septembrie: echinocțiul de toamnă, zi = noapte', 312, 235, '#fed7aa', 19),
  et('z4', '21 decembrie: solstițiul de iarnă, ziua cea mai scurtă', 312, 295, '#bfdbfe', 19),
  et('z5', 'În calendar, primăvara începe la 1 martie.', 312, 355, '#f8fafc', 18),
];
const VS = [
  et('w1', '☀️ VARA', 160, 50, '#fde68a', 24), et('w2', '❄️ IARNA', 464, 50, '#bfdbfe', 24),
  et('w3', 'raze aproape drepte', 160, 130, '#fef3c7', 20), et('w4', 'raze oblice', 464, 130, '#e0f2fe', 20),
  et('w5', 'zile lungi', 160, 200, '#fef3c7', 20), et('w6', 'zile scurte', 464, 200, '#e0f2fe', 20),
  et('w7', '= căldură multă', 160, 290, '#fecdd3', 22), et('w8', '= frig', 464, 290, '#bfdbfe', 22),
];
const PV = [
  et('p0', '🌸 PRIMĂVARA', 160, 50, '#fbcfe8', 22), et('p1', '☀️ VARA', 464, 50, '#fde68a', 22),
  et('p2', 'se încălzește treptat', 160, 120, '#f8fafc', 18), et('p3', 'cald, zile de caniculă', 464, 120, '#f8fafc', 18),
  et('p4', 'vreme schimbătoare, ploi', 160, 180, '#f8fafc', 18), et('p5', 'averse, furtuni, grindină', 464, 180, '#f8fafc', 18),
  et('p6', 'uneori ninge în aprilie', 160, 240, '#f8fafc', 18), et('p7', 'uneori secetă', 464, 240, '#f8fafc', 18),
];
const TI = [
  et('q0', '🍂 TOAMNA', 160, 50, '#fed7aa', 22), et('q1', '❄️ IARNA', 464, 50, '#bfdbfe', 22),
  et('q2', 'se răcește', 160, 120, '#f8fafc', 18), et('q3', 'ger, sub zero grade', 464, 120, '#f8fafc', 18),
  et('q4', 'ceață, ploi mărunte', 160, 180, '#f8fafc', 18), et('q5', 'ninsoare, polei', 464, 180, '#f8fafc', 18),
  et('q6', 'prima brumă', 160, 240, '#f8fafc', 18), et('q7', 'crivăț și viscol, în est', 464, 240, '#f8fafc', 18),
];
const VIETUITOARE = [
  ob('v1', '🌷', 'primăvara: înfloresc, se întorc păsările', 90, 120, 64), ob('v2', '🍎', 'vara: se coc fructele', 240, 120, 64),
  ob('v3', '🍂', 'toamna: cad frunzele, pleacă berzele', 390, 120, 64), ob('v4', '🦔', 'iarna: ariciul hibernează', 540, 120, 64),
  et('v5', 'Plantele și animalele se schimbă odată cu anotimpurile.', 312, 300, '#bbf7d0', 18),
];
const VREMEA = [
  et('v0', 'VREMEA = starea aerului într-un loc și într-un moment', 312, 50, '#bbf7d0', 19),
  ...rand([['v1', '🌡️', 'temperatura'], ['v2', '☁️', 'norii'], ['v3', '🌧️', 'precipitațiile'], ['v4', '🌬️', 'vântul']], 180, { m: 64 }),
  et('v5', 'se poate schimba de la o oră la alta', 312, 320, '#f8fafc', 20),
];
const PRECIP = [
  ob('f1', '🌧️', 'ploaia', 90, 120, 64), ob('f2', '❄️', 'ninsoarea', 240, 120, 64), ob('f3', '🧊', 'grindina: vara, din nori de furtună', 390, 120, 64), ob('f4', '🌨️', 'lapovița: ploaie cu zăpadă', 540, 120, 64),
  et('f5', 'PRECIPITAȚII: apa care cade din nori', 312, 300, '#bfdbfe', 21),
];
const FENOMENE = [
  ob('g1', '💧', 'roua: picături pe iarbă', 90, 110, 60), ob('g2', '🌫️', 'ceața: nor lângă pământ', 240, 110, 60), ob('g3', '❄️', 'bruma: gheață fină pe iarbă', 390, 110, 60), ob('g4', '🌲', 'chiciura: gheață pe crengi', 540, 110, 60),
  et('g5', 'poleiul: gheață pe drum · viscolul: vânt cu zăpadă', 312, 290, '#e0f2fe', 18),
];
const FURTUNA = [ob('t1', '⚡', 'fulgerul: lumina', 130, 120, 84), ob('t2', '🔊', 'tunetul: sunetul', 312, 120, 84), ob('t3', '🏠', 'ne adăpostim în casă', 494, 120, 84), et('t4', 'NU stăm sub un copac singuratic!', 312, 290, '#fecdd3', 22)];
const CURCUBEU = [ob('cb', '🌈', 'curcubeul', 312, 130, 140), et('cb1', 'soare + picături de ploaie, cu Soarele în spate', 312, 300, '#fde68a', 19)];
const ADAPOST = [
  ob('ad', '🏠', 'adăpostul meteorologic', 150, 150, 110),
  et('a1', 'alb, cu pereți ca jaluzelele', 430, 90, '#f8fafc', 19),
  et('a2', 'la umbră, la cam 2 m de sol', 430, 160, '#f8fafc', 19),
  et('a3', 'citit la ore fixe', 430, 230, '#f8fafc', 19),
  et('a4', 'meteorologul: cel care studiază vremea', 312, 330, '#bbf7d0', 19),
];
const INSTRUMENTE = [
  ob('i1', '🌡️', 'termometrul: temperatura', 90, 120, 70), ob('i2', '🫙', 'pluviometrul: cât a plouat', 240, 120, 70), ob('i3', '🐓', 'girueta: de unde bate vântul', 390, 120, 70), ob('i4', '🌀', 'anemometrul: cât de tare bate', 540, 120, 70),
  et('i5', 'instrumentele meteorologice', 312, 300, '#fde68a', 22),
];
const SIMBOLURI = [
  ...rand([['s1', '☀️', 'senin'], ['s2', '⛅', 'parțial noros'], ['s3', '☁️', 'noros']], 110, { m: 70 }),
  ...rand([['s4', '🌧️', 'ploaie'], ['s5', '❄️', 'ninsoare'], ['s6', '⛈️', 'furtună']], 270, { m: 70 }),
];
const MIT = [
  ob('d1', '☀️', '', 312, 80, 80),
  et('d2', 'începutul lui ianuarie: Pământul e cel mai APROAPE de Soare', 312, 190, '#bfdbfe', 18),
  et('d3', 'începutul lui iulie: Pământul e cel mai DEPARTE de Soare', 312, 250, '#fde68a', 18),
  et('d4', 'Totuși, la noi e iarnă în ianuarie!', 312, 330, '#fecdd3', 22),
];
const AUSTRALIA = [ob('u1', '🎄', 'Crăciunul la noi: iarnă', 170, 140, 110), ob('u2', '🏖️', 'Crăciunul în Australia: vară', 454, 140, 110), et('u3', 'jumătatea de sud: anotimpurile sunt invers', 312, 310, '#bbf7d0', 20)];
const INTARZIERE = [ob('i1', '🍲', 'se încălzește încet', 140, 130, 100), et('i2', 'ziua cea mai lungă: iunie', 440, 90, '#fde68a', 20), et('i3', 'cele mai calde zile: iulie, august', 440, 160, '#fecdd3', 20), et('i4', 'cele mai reci zile: ianuarie', 440, 230, '#bfdbfe', 20)];
const SOARE_UMBRA = [ob('s1', '🌡️', 'în soare: 30 °C', 170, 140, 100), ob('s2', '🌡️', 'la umbră: 22 °C', 454, 140, 100), et('s3', 'temperatura aerului se măsoară la umbră', 312, 310, '#bbf7d0', 20)];
const XS = [90, 230, 380, 530];
const rnd = (i, a, b, c, d, bg = '#f8fafc') => [et(`j${i}a`, a, XS[0], 50 + i * 60, bg, 20), et(`j${i}b`, b, XS[1], 50 + i * 60, bg, 20), et(`j${i}c`, c, XS[2], 50 + i * 60, bg, 20), et(`j${i}d`, d, XS[3], 50 + i * 60, bg, 20)];
const JURNAL = [
  ...rnd(0, 'Ziua', 'Cerul', 'Ora 8', 'Ora 12', '#bfdbfe'),
  ...rnd(1, 'luni', '❄️', '−3 °C', '0 °C'),
  ...rnd(2, 'marți', '☁️', '−1 °C', '2 °C'),
  ...rnd(3, 'miercuri', '☀️', '−7 °C', '1 °C'),
  ...rnd(4, 'joi', '🌫️', '−2 °C', '0 °C'),
  ...rnd(5, 'vineri', '❄️', '−4 °C', '−1 °C'),
];
const PROGNOZA = [
  ob('g0', '📺', 'prognoza pentru weekend', 312, 70, 70),
  et('g1', 'sâmbătă: ❄️ ninsoare, între −10 °C și −2 °C', 312, 170, '#bfdbfe', 20),
  et('g2', 'duminică: ☀️ senin, între −8 °C și 1 °C', 312, 230, '#fde68a', 20),
  et('g3', '🧤 haine groase, căciulă, mănuși', 312, 320, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre anotimpuri și vreme: de ce avem anotimpuri, de ce vara zilele sunt lungi, ce fenomene ale vremii există și cu ce instrumente le măsurăm.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că vara e cald pentru că Pământul se apropie de Soare. Nu e așa?' },
  { c: 'B', poza: 'arata', t: 'Mulți oameni cred asta, dar nu e adevărat! Azi afli adevăratul motiv.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că anul are patru anotimpuri, fiecare cu câte trei luni. Mai știi că un an este timpul în care Pământul face un ocol întreg în jurul Soarelui.', s: { obiecte: LUNI } },
  { c: 'B', q: { text: 'Ce luni are vara?', var: ['iunie, iulie, august', 'martie, aprilie, mai', 'decembrie, ianuarie, februarie'], corect: 'iunie, iulie, august', bine: 'Corect! Vara începe în iunie și se termină în august.', rau: 'Martie, aprilie și mai sunt lunile primăverii, iar decembrie, ianuarie și februarie, ale iernii. Vara are iunie, iulie și august.' }, s: { obiecte: LUNI } },
  { c: 'B', poza: 'arata', t: 'Și circuitul apei îl știi. Soarele încălzește apa, care se evaporă. Vaporii urcă, se răcesc și formează nori. Din nori cad apoi ploaia sau ninsoarea. Fără căldura Soarelui, n-ar exista nici nori, nici ploaie.', s: { obiecte: CIRCUIT } },

  // De ce avem anotimpuri
  { cap: 2, c: 'B', poza: 'arata', t: 'Secretul este axa Pământului. Ea nu stă dreaptă, ci înclinată. Și, pe tot drumul în jurul Soarelui, rămâne aplecată spre aceeași parte a cerului.', s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Urmărește Pământul pe desen. În iunie, jumătatea de nord, cu România, e aplecată spre Soare: e vară. În decembrie, e aplecată în partea opusă: e iarnă. În martie și în septembrie nu e aplecată nici spre Soare, nici invers: e primăvară, apoi toamnă.', s: { obiecte: ORBITA } },
  { c: 'B', q: { text: 'De ce avem anotimpuri?', var: ['axa Pământului e înclinată', 'Pământul se apropie de Soare', 'Soarele se stinge iarna'], corect: 'axa Pământului e înclinată', bine: 'Bravo! Axa înclinată face ca jumătatea noastră să fie aplecată când spre Soare, când în partea opusă.', rau: 'Distanța până la Soare se schimbă foarte puțin. Anotimpurile vin din axa înclinată a Pământului.' }, s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Înclinarea schimbă felul în care cad razele. Vara, la prânz, Soarele urcă sus pe cer, iar razele cad aproape drept, adunate pe o pată mică. Iarna, Soarele rămâne jos, iar razele cad oblic, adică pieziș, întinse pe o pată mare.', s: { obiecte: RAZE } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă, cu o lanternă și o foaie. Ține lanterna drept deasupra foii: pata de lumină e mică și puternică. Înclin-o: pata se lățește și devine palidă. Aceeași lumină se întinde pe o suprafață mai mare, deci fiecare bucată primește mai puțină căldură.', s: { obiecte: LANTERNA } },
  { c: 'B', q: { text: 'Iarna, razele Soarelui cad oblic. Ce se întâmplă?', var: ['încălzesc mai puțin', 'încălzesc mai mult', 'nu mai ajung la noi'], corect: 'încălzesc mai puțin', bine: 'Corect! Razele oblice se întind pe o suprafață mare, așa că fiecare bucată de pământ primește mai puțină căldură.', rau: 'Razele oblice ajung la noi, dar se întind pe o suprafață mai mare, ca pata lanternei înclinate. De aceea încălzesc mai puțin.' }, s: { obiecte: RAZE } },
  { c: 'B', poza: 'arata', t: 'Poți verifica asta cu propria umbră. Vara, la prânz, Soarele e sus și umbra ta e scurtă. Iarna, la prânz, Soarele e jos și umbra ta e mai lungă chiar decât ești tu de înalt.', s: { obiecte: UMBRA } },

  // Lungimea zilei
  { cap: 3, c: 'B', poza: 'arata', t: 'Înclinarea axei schimbă și lungimea zilei. Când jumătatea noastră e aplecată spre Soare, Soarele stă mai mult pe cer. Pe douăzeci și unu iunie, ziua ține la noi cam cincisprezece ore și jumătate, iar pe douăzeci și unu decembrie, doar cam nouă ore.', s: { obiecte: ZILE } },
  { c: 'B', q: { text: 'Cam cât ține ziua la noi pe 21 decembrie?', rostit: 'Cam cât ține ziua la noi pe douăzeci și unu decembrie?', var: ['cam nouă ore', 'cam cincisprezece ore', 'cam douăsprezece ore'], corect: 'cam nouă ore', bine: 'Corect! Este solstițiul de iarnă, cu ziua cea mai scurtă, de cam nouă ore.', rau: 'Cincisprezece ore și jumătate ține ziua în iunie. Pe douăzeci și unu decembrie ziua ține doar cam nouă ore.' }, s: { obiecte: ZILE } },
  { c: 'B', poza: 'arata', t: 'Ziua cea mai lungă și ziua cea mai scurtă se numesc solstiții: solstițiul de vară și solstițiul de iarnă. Pe la douăzeci martie și douăzeci și trei septembrie, ziua e egală cu noaptea: acestea sunt echinocțiile. În calendarul nostru, însă, anotimpurile încep la întâi martie, întâi iunie, întâi septembrie și întâi decembrie.', s: { obiecte: SPECIALE } },
  { c: 'B', q: { text: 'Cum se numește ziua în care ziua e egală cu noaptea?', var: ['echinocțiu', 'solstițiu', 'eclipsă'], corect: 'echinocțiu', bine: 'Bravo! Avem două echinocții pe an: unul primăvara și unul toamna.', rau: 'Solstițiul e ziua cea mai lungă sau cea mai scurtă. Ziua egală cu noaptea se numește echinocțiu.' }, s: { obiecte: cu(SPECIALE, ['z1', 'z3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vara se adună deci două lucruri: raze care cad aproape drept și zile lungi, în care Soarele încălzește mai multe ore. Iarna, razele oblice și zilele scurte aduc frigul.', s: { obiecte: VS } },

  // Anotimpurile la noi
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare anotimp are, an de an, vremea lui obișnuită. În România, primăvara se încălzește treptat, dar vremea e schimbătoare: soare, ploi, uneori chiar ninsoare în aprilie. Vara e cald, cu zile de caniculă, averse și furtuni cu grindină.', s: { obiecte: PV } },
  { c: 'B', poza: 'arata', t: 'Toamna se răcește, vin ceața, ploile mărunte și prima brumă. Iarna aduce gerul, ninsoarea și poleiul, iar în estul țării crivățul, un vânt rece, poate stârni viscol.', s: { obiecte: TI } },
  { c: 'B', q: { text: 'Dimineața, iarba e albă de brumă, iar frunzele copacilor se îngălbenesc. Ce anotimp e?', var: ['toamna', 'vara', 'primăvara'], corect: 'toamna', bine: 'Corect! Prima brumă și frunzele îngălbenite sunt semne de toamnă.', rau: 'Vara nu e brumă, iar primăvara frunzele sunt noi și verzi. Bruma și frunzele galbene arată toamna.' }, s: { obiecte: TI } },
  { c: 'B', poza: 'arata', t: 'Odată cu anotimpurile se schimbă și viețuitoarele. Primăvara, plantele înfloresc și se întorc păsările călătoare. Vara se coc fructele. Toamna, copacii își pierd frunzele, iar berzele și rândunelele pleacă spre țările calde. Iarna, ariciul și liliacul hibernează, iar ursul doarme mult în bârlog.', s: { obiecte: VIETUITOARE } },
  { c: 'B', q: { text: 'De ce pleacă berzele toamna spre țările calde?', var: ['iarna nu mai găsesc hrană aici', 'nu le plac frunzele galbene', 'vor să hiberneze'], corect: 'iarna nu mai găsesc hrană aici', bine: 'Bravo! Iarna, broaștele și insectele de care se hrănesc berzele nu se mai găsesc. Primăvara, berzele se întorc.', rau: 'Berzele nu hibernează. Ele pleacă pentru că iarna nu mai găsesc aici broaște și insecte de mâncat.' }, s: { obiecte: VIETUITOARE } },

  // Vremea și fenomenele ei
  { cap: 5, c: 'B', poza: 'arata', t: 'Vremea este starea aerului într-un loc și într-un moment: temperatura, norii, precipitațiile și vântul. Ea se poate schimba chiar de la o oră la alta.', s: { obiecte: VREMEA } },
  { c: 'B', poza: 'arata', t: 'Apa care cade din nori se numește precipitații: ploaia, ninsoarea, lapovița, adică ploaie amestecată cu zăpadă, și grindina, bucăți de gheață care cad vara din norii de furtună.', s: { obiecte: PRECIP } },
  { c: 'B', poza: 'arata', t: 'Alte fenomene se formează lângă pământ. Roua: picături de apă pe iarba rece, dimineața. Ceața: un nor chiar lângă pământ. Bruma: gheață fină pe iarbă, când e sub zero grade. Chiciura: gheață pe crengi și pe fire, din ceața de pe ger. Poleiul: gheață pe drum. Viscolul: vânt puternic cu zăpadă.', s: { obiecte: FENOMENE } },
  { c: 'B', q: { text: 'Vara, din norii de furtună cad bucăți de gheață. Cum se numesc?', var: ['grindină', 'brumă', 'rouă'], corect: 'grindină', bine: 'Corect! Grindina cade din norii mari de furtună, mai ales vara.', rau: 'Bruma și roua se formează pe iarbă, nu cad din nori. Bucățile de gheață din norii de furtună sunt grindina.' }, s: { obiecte: PRECIP } },
  { c: 'C', poza: 'gandeste', t: 'La furtună, de ce văd întâi fulgerul și abia apoi aud tunetul?' },
  { c: 'B', poza: 'arata', t: 'Pentru că lumina călătorește mult mai repede decât sunetul. La furtună intrăm într-o clădire. Nu ne adăpostim sub un copac singuratic, pentru că fulgerul lovește des în locurile înalte.', s: { obiecte: FURTUNA } },
  { c: 'B', poza: 'arata', t: 'Uneori, după ploaie, apare curcubeul. El se vede când Soarele strălucește în spatele nostru, iar în fața noastră mai sunt picături de ploaie. Lumina trece prin picături și se desface în culori.', s: { obiecte: CURCUBEU } },
  { c: 'B', q: { text: 'Te prinde o furtună cu fulgere în parc. Ce faci?', var: ['intru într-o clădire', 'stau sub cel mai înalt copac', 'rămân în mijlocul câmpului'], corect: 'intru într-o clădire', bine: 'Bravo! O clădire te apără de fulgere și de ploaie.', rau: 'Fulgerul lovește des copacii înalți și locurile deschise. Ne adăpostim într-o clădire.' }, s: { obiecte: FURTUNA } },

  // Măsurăm vremea
  { cap: 6, c: 'B', poza: 'arata', t: 'Vremea se poate măsura. Temperatura aerului o măsurăm cu termometrul, în grade Celsius. Zero grade e temperatura la care îngheață apa. Sub zero scriem cu minus: minus trei grade înseamnă trei grade sub zero.', s: { obiecte: [...TERMO('t1', 12, 160, '12 °C: peste zero'), ...TERMO('t2', -3, 464, '−3 °C: sub zero')] } },
  { c: 'B', q: { text: '−8 °C sau −2 °C: care e mai rece?', rostit: 'Minus opt grade sau minus două grade: care e mai rece?', var: ['minus opt grade', 'minus două grade'], corect: 'minus opt grade', bine: 'Bravo! Minus opt înseamnă opt grade sub zero, deci mai jos pe termometru și mai frig.', rau: 'Minus două grade e aproape de zero. Minus opt e mult mai jos pe termometru, deci mai rece.' } },
  { c: 'B', poza: 'arata', t: 'Oamenii care studiază vremea se numesc meteorologi. Ei țin termometrul într-un adăpost alb, cu pereți ca jaluzelele, la umbră și la cam doi metri de sol, și îl citesc la ore fixe.', s: { obiecte: ADAPOST } },
  { c: 'B', poza: 'arata', t: 'Meteorologii folosesc și alte instrumente. Pluviometrul adună apa de ploaie și arată cât a plouat. Girueta arată din ce parte bate vântul. Anemometrul, cu căușele lui care se învârt, arată cât de tare bate vântul.', s: { obiecte: INSTRUMENTE } },
  { c: 'B', q: { text: 'Cu ce instrument aflăm cât a plouat?', var: ['cu pluviometrul', 'cu termometrul', 'cu girueta'], corect: 'cu pluviometrul', bine: 'Corect! Pluviometrul adună apa de ploaie și arată cât a plouat.', rau: 'Termometrul măsoară temperatura, iar girueta arată direcția vântului. Ploaia o măsoară pluviometrul.' }, s: { obiecte: INSTRUMENTE } },
  { c: 'B', poza: 'arata', t: 'Observațiile din toată țara se adună, iar meteorologii fac prognoza vremii, adică spun cum va fi vremea în zilele următoare. Pe hărțile lor vezi simboluri: soarele pentru senin, norul pentru noros, norul cu picături pentru ploaie, fulgul pentru ninsoare.', s: { obiecte: SIMBOLURI } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: anotimpurile nu vin din apropierea sau depărtarea de Soare. Drumul Pământului e aproape un cerc. Mai mult, la începutul lui ianuarie, Pământul e cel mai aproape de Soare, iar la noi e tocmai iarnă!', s: { obiecte: MIT } },
  { c: 'B', poza: 'arata', t: 'Încă o dovadă: în jumătatea de sud a Pământului, anotimpurile sunt invers. Când la noi e iarnă, în Australia e vară, iar copiii de acolo petrec Crăciunul la plajă.', s: { obiecte: AUSTRALIA } },
  { c: 'B', q: { text: 'La noi e iulie, în plină vară. Ce anotimp e în Australia?', var: ['iarnă', 'vară', 'primăvară'], corect: 'iarnă', bine: 'Corect! În iulie, jumătatea de sud e aplecată în partea opusă Soarelui, așa că acolo e iarnă.', rau: 'Jumătatea de sud are anotimpurile invers față de noi. Când la noi e vară, în Australia e iarnă.' }, s: { obiecte: AUSTRALIA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ziua cea mai lungă, din iunie, nu este și cea mai caldă. Pământul și apele se încălzesc încet, ca o oală mare pe foc. De aceea, la noi, cele mai calde zile vin de obicei în iulie și august, iar cele mai reci, în ianuarie.', s: { obiecte: INTARZIERE } },
  { c: 'B', q: { text: 'În ce luni vin, la noi, de obicei, cele mai calde zile?', var: ['iulie și august', 'iunie', 'mai'], corect: 'iulie și august', bine: 'Bravo! Pământul și apele se încălzesc încet, așa că cele mai calde zile vin după ziua cea mai lungă.', rau: 'Ziua cea mai lungă e în iunie, dar pământul se încălzește încet. Cele mai calde zile vin în iulie și august.' }, s: { obiecte: INTARZIERE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: termometrul pus în soare se încălzește singur și arată mai mult decât are aerul. Temperatura aerului se citește la umbră.', s: { obiecte: SOARE_UMBRA } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O clasă a ținut, o săptămână din ianuarie, un jurnal al vremii. În fiecare zi, la ora opt și la ora douăsprezece, elevii au citit termometrul de la umbră și au desenat simbolul cerului.', s: { obiecte: JURNAL } },
  { c: 'C', poza: 'gandeste', t: 'Luni, de la minus trei grade la zero grade, aerul s-a încălzit cu trei grade. Iar miercuri, de la minus șapte la un grad: șapte grade până la zero și încă unul, adică opt grade!', s: { obiecte: cu(JURNAL, ['j3c', 'j3d'], { lumina: true }) } },
  { c: 'B', q: { text: 'Noaptea: −2 °C. Ziua: 4 °C. Cu câte grade s-a încălzit aerul?', rostit: 'Noaptea au fost minus două grade, iar ziua patru grade. Cu câte grade s-a încălzit aerul?', var: ['șase grade', 'două grade', 'patru grade'], corect: 'șase grade', bine: 'Bravo! Două grade până la zero și încă patru peste zero fac șase grade.', rau: 'Numărăm în două bucăți: de la minus două la zero sunt două grade, apoi de la zero la patru, încă patru. În total, șase grade.' } },
  { c: 'B', poza: 'arata', t: 'Acum citim o prognoză. Sâmbătă vine ninsoarea, cu minus zece grade dimineața. Ce ai de făcut?', s: { obiecte: PROGNOZA } },
  { c: 'C', poza: 'bucuros', t: 'Haine groase, căciulă și mănuși! Și îmi fac și eu un jurnal al vremii: termometrul la umbră, citit la aceeași oră, plus simbolul cerului.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Avem anotimpuri pentru că axa Pământului e înclinată, nu din cauza distanței.', 'Vara: raze aproape drepte și zile lungi. Iarna: raze oblice și zile scurte.', 'Solstițiile: ziua cea mai lungă și cea mai scurtă. Echinocțiile: zi egală cu noaptea.', 'Vremea: temperatura, norii, precipitațiile, vântul; se schimbă des.', 'Precipitații: ploaie, ninsoare, lapoviță, grindină.', 'Termometrul la umbră, pluviometrul, girueta, anemometrul.', 'La furtună: într-o clădire, nu sub un copac.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['raze oblice: raze care cad pieziș', 'solstițiu: ziua cea mai lungă sau cea mai scurtă', 'echinocțiu: ziua egală cu noaptea', 'precipitații: apa care cade din nori', 'meteorolog: omul care studiază vremea', 'prognoza vremii: cum va fi vremea în zilele următoare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Anotimpurile apar pentru că axa Pământului este înclinată, mereu spre aceeași parte, în drumul lui în jurul Soarelui.',
    'Vara, razele cad aproape drept și zilele sunt lungi: e cald. Iarna, razele cad oblic și zilele sunt scurte: e frig.',
    'Solstițiul de vară (21 iunie) – ziua cea mai lungă; solstițiul de iarnă (21 decembrie) – ziua cea mai scurtă; la echinocții (20 martie, 23 septembrie) ziua e egală cu noaptea.',
    'Plantele și animalele se schimbă cu anotimpurile: înflorirea, căderea frunzelor, migrația păsărilor, hibernarea.',
    'Vremea este starea aerului într-un loc și într-un moment: temperatura, norii, precipitațiile, vântul.',
    'Precipitațiile: ploaia, ninsoarea, lapovița, grindina. Alte fenomene: roua, ceața, bruma, chiciura, poleiul, viscolul.',
    'Instrumente: termometrul (temperatura, la umbră, în °C), pluviometrul (cât a plouat), girueta (direcția vântului), anemometrul (viteza vântului).',
    'La furtună ne adăpostim într-o clădire, nu sub un copac singuratic.',
  ],
  cuvinte: [
    { cuvant: 'raze oblice', sens: 'raze care cad pieziș și încălzesc mai puțin' },
    { cuvant: 'solstițiu', sens: 'ziua cea mai lungă sau cea mai scurtă a anului' },
    { cuvant: 'echinocțiu', sens: 'ziua în care ziua e egală cu noaptea' },
    { cuvant: 'precipitații', sens: 'apa care cade din nori: ploaie, ninsoare, grindină' },
    { cuvant: 'meteorolog', sens: 'specialistul care studiază și prevede vremea' },
    { cuvant: 'prognoza vremii', sens: 'anunțul despre cum va fi vremea' },
  ],
  intrebari: [
    { q: 'De ce avem anotimpuri?', r: 'Pentru că axa Pământului e înclinată: jumătatea noastră e aplecată când spre Soare, când în partea opusă.' },
    { q: 'Cu ce măsurăm temperatura aerului și unde ținem instrumentul?', r: 'Cu termometrul, ținut la umbră.' },
    { q: 'Numește trei feluri de precipitații.', r: 'Ploaia, ninsoarea, grindina (sau lapovița).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Anotimpurile vin din axa înclinată a Pământului: vara razele cad aproape drept și zilele sunt lungi, iarna razele cad oblic și zilele sunt scurte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte luni are un anotimp?', null, 'trei', ['patru', 'șase'], 'Patru anotimpuri a câte trei luni fac douăsprezece luni.'),
    e('Cum cad razele Soarelui iarna, la prânz?', null, 'oblic', ['aproape drept', 'de jos în sus']),
    e('Unde ținem termometrul ca să aflăm temperatura aerului?', null, 'la umbră', ['în soare', 'în buzunar'], 'În soare, razele încălzesc chiar termometrul și arată prea mult.'),
    e('Ce instrument arată din ce parte bate vântul?', null, 'girueta', ['termometrul', 'pluviometrul'], 'Girueta se întoarce după vânt și arată direcția lui.'),
    // mediu
    e('Cum se numește ziua cea mai lungă a anului?', null, 'solstițiul de vară', ['solstițiul de iarnă', 'echinocțiul de toamnă'], 'Solstițiul de vară, pe la douăzeci și unu iunie, are ziua cea mai lungă.'),
    e('Când la noi e iarnă, ce anotimp e în Australia?', null, 'vară', ['iarnă', 'toamnă'], 'Jumătatea de sud a Pământului are anotimpurile invers față de noi.'),
    e('−9 °C sau −3 °C: care e mai rece?', 'Minus nouă grade sau minus trei grade: care e mai rece?', 'minus nouă grade', ['minus trei grade'], 'Cu cât numărul de după minus e mai mare, cu atât e mai jos pe termometru și mai frig.'),
    e('Cum se numește gheața care acoperă drumul după o ploaie pe pământ înghețat?', null, 'polei', ['rouă', 'curcubeu'], 'Poleiul este un strat de gheață pe drum: alunecăm ușor, deci mergem cu grijă.'),
    e('Ce animal hibernează iarna?', null, 'ariciul', ['barza', 'rândunica'], 'Ariciul doarme toată iarna. Berzele și rândunelele pleacă spre țările calde.'),
    e('Ce sunt precipitațiile?', null, 'apa care cade din nori', ['vântul puternic', 'norii albi'], 'Ploaia, ninsoarea, lapovița și grindina sunt precipitații.'),
    // de gândire
    e('Dimineața: −4 °C. La prânz: 3 °C. Cu câte grade s-a încălzit aerul?', 'Dimineața au fost minus patru grade, iar la prânz trei grade. Cu câte grade s-a încălzit aerul?', 'șapte grade', ['trei grade', 'un grad'], 'Numărăm în două bucăți: de la minus patru la zero sunt patru grade, apoi încă trei până la trei grade.'),
    e('În iulie, Pământul e cel mai departe de Soare. De ce e totuși cald la noi?', null, 'razele cad aproape drept', ['Soarele e mai mare', 'norii încălzesc aerul'], 'Vara jumătatea noastră e aplecată spre Soare: razele cad aproape drept și zilele sunt lungi.'),
    e('De ce vedem fulgerul înainte să auzim tunetul?', null, 'lumina e mai rapidă decât sunetul', ['tunetul vine mai târziu din nor', 'urechile aud mai încet'], 'Fulgerul și tunetul se produc deodată, dar lumina ajunge la noi mult mai repede.'),
    e('La prânz, umbra ta e mai lungă decât tine. Ce anotimp e, cel mai probabil?', null, 'iarna', ['vara'], 'Umbra lungă la prânz arată un Soare jos pe cer, cum e iarna.'),
  ];
}
