// Științe ale naturii, clasa a IV-a (varianta Integrală): Surse de lumină. Umbra, curcubeul, culorile, vizibilitatea
// corpurilor — toată lecția de la școală, spusă concis. Pornim: lumina e foarte rapidă (de la Soare la noi, cam 8 minute).
// Ce știm deja: fără lumină nu vedem. Sursele de lumină naturale și artificiale; corpurile luminate (Luna, oglinda).
// Drumul luminii și umbra: razele merg în linie dreaptă (cartoanele aliniate cu sfoara); corpuri transparente, translucide,
// opace; umbra în partea opusă sursei; mărimea umbrei pe ecran după distanța față de sursă; umbrele lungi dimineața și
// seara, scurte la amiază. Curcubeul și culorile: prisma (descompunerea luminii), curcubeul (Soarele în spate, ploaia în
// față; ordinea culorilor), culorile corpurilor (albul întoarce toate culorile, negrul aproape niciuna). Cum vedem corpurile:
// reflexia, oglinda; ce face un corp vizibil (lumină, culoare deschisă; ceața, geamul curat); haine deschise, benzi
// reflectorizante, catadioptri. Exersăm: sortăm corpuri, umbra stâlpului la răsărit, ordinea culorilor. Capcane: Luna,
// oglinda și ochii pisicii nu sunt surse; umbra nu are culoare; umbra mică stă lângă ecran; ochii nu trimit raze; curcubeul
// dublu. Aplicăm: teatrul de umbre, curcubeul făcut acasă, siguranța ochilor. Desenele SVG sunt cele din varianta Completă.
// Varianta De bază: cl4-lumina. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-lumina-integral', baza: 'cl4-lumina', titlu: 'Lumina: surse, umbra, curcubeul și culorile', icon: '🌈', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-lumina'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Surse de lumină', 'Drumul luminii și umbra', 'Curcubeul și culorile', 'Cum vedem corpurile', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m, ...alt }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, c = '#f8fafc', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;
const f1 = (v) => Math.round(v * 10) / 10;
const bec = (id, x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r + 12}" fill="#fde047" opacity="0.3"/><circle id="${id}" cx="${x}" cy="${y}" r="${r}" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>`;
const imagine = (k, img, h, y = 190) => [{ k, img, x: 312, y, m: 560, h }];

// Lumina merge în linie dreaptă: lanterna, trei cartoane cu câte o gaură, aliniate, și ochiul.
const CARTOANE = (() => {
  const Y = 150;
  let s = '<rect width="560" height="270" rx="14" fill="#1e293b"/>' + `<line x1="56" y1="${Y}" x2="486" y2="${Y}" stroke="#fde047" stroke-width="6"/>`;
  for (const x of [180, 290, 400]) s += `<rect x="${x - 6}" y="40" width="12" height="${Y - 50}" fill="#d6a76b"/><rect x="${x - 6}" y="${Y + 10}" width="12" height="${220 - Y}" fill="#d6a76b"/>`;
  s += bec('sursa', 56, Y) + txt(56, 200, 'lanterna');
  s += `<ellipse cx="510" cy="${Y}" rx="22" ry="14" fill="#f8fafc"/><circle cx="502" cy="${Y}" r="8" fill="#1d4ed8"/>` + txt(510, 200, 'ochiul');
  s += txt(290, 258, 'Găurile pe aceeași linie dreaptă: lumina trece.', 16, '#bbf7d0');
  return svg(s, 560, 270);
})();

// Umbra pe o suprafață (masă sau sol): sursa la (lx, ly), un corp opac cu baza la bx și înălțimea H. Umbra ține de la colțul
// de sus dinspre umbră până unde raza care trece pe lângă el atinge suprafața, deci mereu în partea opusă sursei.
const SOL = 220;
const panou = (id, x0, w, lx, ly, bx, H, { umbra = true, culoare = '#a16207', corp = '#2563eb', r = 14 } = {}) => {
  const sus = SOL - H, xc = bx + (lx < bx ? 9 : -9);
  const xs = f1(lx + ((xc - lx) * (SOL - ly)) / (sus - ly));
  let s = `<rect x="${x0 + 6}" y="${SOL}" width="${w - 12}" height="16" rx="3" fill="${culoare}"/>`;
  if (umbra) {
    s += `<polygon points="${xc},${sus} ${xs},${SOL} ${xc},${SOL}" fill="#0f172a" opacity="0.7"/>`;
    s += `<line x1="${lx}" y1="${ly}" x2="${xs}" y2="${SOL}" stroke="#fde047" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    s += `<rect id="umbra-${id}" x="${Math.min(xc, xs)}" y="${SOL - 3}" width="${f1(Math.abs(xs - xc))}" height="6" fill="#0f172a"/>`;
  } else s += txt(bx + (lx < bx ? 70 : -70), SOL - 14, '?', 32, '#fde047');
  s += `<rect id="corp-${id}" x="${bx - 9}" y="${sus}" width="18" height="${H}" rx="3" fill="${corp}"/>`;
  s += bec(`sursa-${id}`, lx, ly, r);
  return s;
};
const MASA = svg(
  '<rect width="560" height="270" rx="14" fill="#1e293b"/><line x1="280" y1="12" x2="280" y2="258" stroke="#475569" stroke-width="2"/>' +
  panou('a', 0, 280, 40, 70, 130, 60) + txt(140, 258, 'lampa în stânga: umbra în dreapta', 14) +
  panou('b', 280, 280, 520, 70, 430, 60) + txt(420, 258, 'lampa în dreapta: umbra în stânga', 14),
  560, 270,
);
// Dimineața: Soarele la est (în dreapta desenului), umbra stâlpului spre vest (în stânga).
const RASARIT = (umbra) => svg(
  '<rect width="560" height="270" rx="14" fill="#bae6fd"/>' +
  panou('rasarit', 0, 560, 470, 40, 300, 100, { umbra, culoare: '#4ade80', corp: '#64748b', r: 22 }) +
  txt(470, 92, 'Soarele', 15, '#0f172a') + txt(300, 112, 'stâlpul', 15, '#0f172a') + txt(530, 258, 'EST', 18, '#0f172a', 'end') + txt(30, 258, 'VEST', 18, '#0f172a', 'start'),
  560, 270,
);

// Umbra pe ecran: lanterna în stânga, un cartonaș opac la x = ox, ecranul (peretele) în dreapta. Umbra se află prelungind
// razele care trec pe la marginea cartonașului dinspre lanternă (triunghiuri asemenea): mai aproape de lanternă, umbră mai mare.
const LAN_X = 56, ECRAN_X = 516;
const bandaEcran = (id, ox, y0, h, eticheta) => {
  const Y = y0 + h / 2, H = Math.round(h * 0.2), con = h / 2 - 7;
  const k = (ECRAN_X - LAN_X) / (ox - 3 - LAN_X), sus = f1(Y - (H / 2) * k), jos = f1(Y + (H / 2) * k);
  return (
    `<polygon points="${LAN_X},${Y} ${ECRAN_X},${Y - con} ${ECRAN_X},${Y + con}" fill="#fef08a" opacity="0.3"/>` +
    `<polygon points="${ox - 3},${Y - H / 2} ${ECRAN_X},${sus} ${ECRAN_X},${jos} ${ox - 3},${Y + H / 2}" fill="#0f172a" opacity="0.85"/>` +
    `<line x1="${LAN_X}" y1="${Y}" x2="${ECRAN_X}" y2="${sus}" stroke="#fde047" stroke-width="1.5" stroke-dasharray="5 4"/>` +
    `<line x1="${LAN_X}" y1="${Y}" x2="${ECRAN_X}" y2="${jos}" stroke="#fde047" stroke-width="1.5" stroke-dasharray="5 4"/>` +
    `<rect x="${ECRAN_X}" y="${y0 + 3}" width="16" height="${h - 6}" fill="#e2e8f0"/>` +
    `<rect x="${ECRAN_X}" y="${Y - con}" width="16" height="${2 * con}" fill="#fef08a"/>` +
    `<rect id="umbra-${id}" x="${ECRAN_X}" y="${sus}" width="16" height="${f1(jos - sus)}" fill="#0f172a"/>` +
    `<rect id="corp-${id}" x="${ox - 3}" y="${Y - H / 2}" width="6" height="${H}" fill="#b45309"/>` +
    bec(`sursa-${id}`, LAN_X, Y, 11) + txt(250, y0 + 17, eticheta, 14, '#fde68a')
  );
};
const ECRAN = svg(
  '<rect width="560" height="300" rx="14" fill="#1e293b"/>' +
  '<line x1="10" y1="100" x2="550" y2="100" stroke="#475569" stroke-width="2"/><line x1="10" y1="200" x2="550" y2="200" stroke="#475569" stroke-width="2"/>' +
  bandaEcran('aproape', 170, 0, 100, 'aproape de lanternă: umbră mare') + bandaEcran('mijloc', 300, 100, 100, 'la mijloc: umbră potrivită') + bandaEcran('departe', 440, 200, 100, 'lângă ecran: umbră mică'),
  560, 300,
);

// Prisma: lumina albă intră din stânga și iese desfăcută în culori, roșul sus (se abate cel mai puțin), violetul jos.
const CULORI = [['roșu', '#ef4444'], ['portocaliu', '#f97316'], ['galben', '#facc15'], ['verde', '#22c55e'], ['albastru', '#3b82f6'], ['indigo', '#4338ca'], ['violet', '#8b5cf6']];
const PRISMA = (() => {
  let s = '<rect width="620" height="280" rx="14" fill="#1e293b"/>';
  s += '<line x1="20" y1="160" x2="205" y2="130" stroke="#ffffff" stroke-width="6"/>' + txt(80, 125, 'lumina albă', 15);
  s += '<polygon points="240,50 160,210 320,210" fill="#bae6fd" opacity="0.45" stroke="#e0f2fe" stroke-width="3"/>';
  s += '<line x1="205" y1="130" x2="286" y2="142" stroke="#ffffff" stroke-width="5" opacity="0.8"/>';
  CULORI.forEach(([n, c], i) => {
    const y2 = 170 + i * 15;
    s += `<line id="raza-${i}" data-culoare="${n}" x1="286" y1="142" x2="520" y2="${y2}" stroke="${c}" stroke-width="5"/>`;
    s += txt(528, y2 + 5, n, 13, c, 'start');
  });
  s += '<rect x="512" y="150" width="6" height="125" fill="#e2e8f0"/>' + txt(240, 250, 'prisma de sticlă', 15, '#e0f2fe');
  return svg(s, 620, 280);
})();
// Curcubeul simplu (dublu = true: și al doilea arc, mai palid, cu culorile în ordine inversă).
const curcubeu = (dublu) => {
  const cx = 200, cy = 250;
  let s = '<rect width="560" height="280" rx="14" fill="#bae6fd"/><rect x="0" y="250" width="560" height="30" fill="#86efac"/>';
  const g = dublu ? 8 : 12, r0 = dublu ? 130 : 172;
  CULORI.forEach(([n, c], i) => {
    const r = r0 - i * g;
    s += `<path id="arc-${i}" data-culoare="${n}" d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${c}" stroke-width="${g}"/>`;
    if (dublu) {
      const r2 = 152 + i * 7;
      s += `<path id="dup-${i}" data-culoare="${n}" d="M ${cx - r2} ${cy} A ${r2} ${r2} 0 0 1 ${cx + r2} ${cy}" fill="none" stroke="${c}" stroke-width="7" opacity="0.5"/>`;
    }
    s += `<rect x="420" y="${34 + i * 30}" width="22" height="22" rx="4" fill="${c}"/>` + txt(452, 51 + i * 30, `${i + 1}. ${n}`, 16, '#0f172a', 'start');
  });
  if (dublu) s += txt(200, 30, 'al doilea arc: roșul înăuntru', 15, '#0f172a');
  return svg(s, 560, 280);
};

const START = [ob('i1', '🔦', '', 120, 150, 80), ob('i2', '🌈', '', 312, 150, 100), ob('i3', '🦺', '', 504, 150, 80)];
const VITEZA = [ob('so', '☀️', '', 110, 140, 100), { k: 'dr', w: '- - - - - - - ➜', x: 312, y: 140, m: 30, c: '#fde047' }, ob('pm', '🌍', '', 514, 140, 70)];
const DEJA = [
  ob('dj1', '☀️', 'ziua: lumina Soarelui', 110, 130, 80), ob('dj2', '💡', 'seara: becurile', 312, 130, 80), ob('dj3', '🌑', 'întuneric: nu vedem', 514, 130, 80),
  et('dj4', 'Fără lumină nu vedem nimic.', 312, 300, '#fde68a', 22),
];
const SURSE = [
  et('h1', 'SURSE NATURALE', 160, 40, '#bbf7d0', 20), et('h2', 'SURSE ARTIFICIALE', 464, 40, '#bfdbfe', 20),
  ob('n1', '☀️', 'Soarele', 90, 120, 56), ob('n2', '✨', 'stelele', 230, 120, 52), ob('n3', '⚡', 'fulgerul', 90, 230, 52), ob('n4', '🪲', 'licuriciul', 230, 230, 52),
  ob('a1', '💡', 'becul', 394, 120, 52), ob('a2', '🔦', 'lanterna', 534, 120, 52), ob('a3', '🕯️', 'lumânarea', 394, 230, 52), ob('a4', '🗼', 'farul', 534, 230, 52),
  et('z', 'LUMINATE (nu sunt surse): Luna, cartea, oglinda', 312, 340, '#e9d5ff', 18),
];
const RAZE = [ob('r1', '🌲', '', 120, 150, 110), ob('r2', '🌤️', 'raze printre crengi', 312, 110, 90), ob('r3', '🪟', 'raza în camera întunecată', 504, 150, 90), et('z', 'Razele de lumină sunt drepte.', 312, 310, '#fde68a', 22)];
const CORPURI = [
  et('h1', 'TRANSPARENT', 110, 40, '#e0f2fe', 18), et('h2', 'TRANSLUCID', 312, 40, '#fef9c3', 18), et('h3', 'OPAC', 514, 40, '#e5e7eb', 18),
  et('d1', 'vedem clar prin el', 110, 100, '#f8fafc', 16), et('d2', 'vedem neclar', 312, 100, '#f8fafc', 16), et('d3', 'nu vedem prin el', 514, 100, '#f8fafc', 16),
  et('x1', 'geamul curat', 110, 170, '#f8fafc', 18), et('x2', 'hârtia de calc', 312, 170, '#f8fafc', 18), et('x3', 'scândura', 514, 170, '#f8fafc', 18),
  et('u1', 'aproape fără umbră', 110, 260, '#fef9c3', 16), et('u2', 'umbră palidă', 312, 260, '#cbd5e1', 16), et('u3', 'umbră întunecată', 514, 260, '#475569', 16, '#ffffff'),
];
const ECRAN_TABLA = [...imagine('ecran', ECRAN, 300, 185), et('ec', 'ecranul (peretele) ↑', 520, 368, '#e2e8f0', 16)];
const UMBRA_ZI = [
  ob('z1', '🌅', 'dimineața: umbră lungă', 110, 130, 80), ob('z2', '☀️', 'la amiază: umbră scurtă', 312, 130, 80), ob('z3', '🌇', 'seara: umbră lungă', 514, 130, 80),
  et('z4', 'Soarele jos: umbră lungă · Soarele sus: umbră scurtă', 312, 300, '#fde68a', 18),
];
const XT = [110, 312, 514];
const SORTARE = (plin) => [
  et('h1', 'TRANSPARENT', XT[0], 40, '#e0f2fe', 18), et('h2', 'TRANSLUCID', XT[1], 40, '#fef9c3', 18), et('h3', 'OPAC', XT[2], 40, '#e5e7eb', 18),
  ...(plin
    ? [et('s1', 'geamul curat', XT[0], 120), et('s2', 'apa limpede', XT[0], 190), et('s3', 'hârtia de copt', XT[1], 120), et('s4', 'punga albă subțire', XT[1], 190), et('s5', 'scândura', XT[2], 120), et('s6', 'folia de aluminiu', XT[2], 190)]
    : [et('s1', 'geamul curat', 160, 300, '#f8fafc', 18), et('s5', 'scândura', 312, 300, '#f8fafc', 18), et('s3', 'hârtia de copt', 464, 300, '#f8fafc', 18), et('s2', 'apa limpede', 160, 360, '#f8fafc', 18), et('s6', 'folia de aluminiu', 312, 360, '#f8fafc', 18), et('s4', 'punga albă subțire', 464, 360, '#f8fafc', 18)]),
];
const CULORI_CORP = [
  ob('c1', '🧺', 'albul: întoarce toate culorile', 110, 130, 80), ob('c2', '🍃', 'frunza: întoarce verdele', 312, 130, 80), ob('c3', '👕', 'negrul: păstrează aproape tot', 514, 130, 80),
  et('z', 'Tricoul negru se încălzește mai tare la soare.', 312, 300, '#fde68a', 20),
];
const REFLEXIE = [
  ob('v1', '💡', 'sursa', 90, 110, 66), { k: 's1', w: '➜', x: 200, y: 110, m: 46, c: '#fde047' }, ob('v2', '🧸', 'corp luminat', 312, 110, 76), { k: 's2', w: '➜', x: 424, y: 110, m: 46, c: '#fde047' }, ob('v3', '👁️', 'ochiul', 534, 110, 66),
  et('z1', 'Lumina se reflectă: se întoarce de pe corp.', 312, 250, '#bbf7d0', 20), ob('og', '🪞', 'oglinda reflectă foarte bine', 312, 330, 54),
];
const VIZIBIL = [
  ob('vz1', '🌫️', 'în ceață: se vede greu', 110, 130, 80), ob('vz2', '🪟', 'geamul curat: abia se vede', 312, 130, 80), ob('vz3', '🔦', 'luminat: se vede bine', 514, 130, 80),
  et('vz4', 'se vede bine: luminat, deschis la culoare, aproape', 312, 300, '#bbf7d0', 19),
];
const SEARA = [
  ob('d1', '🦺', 'vestă reflectorizantă', 110, 120, 76), ob('d2', '🎒', 'benzi pe ghiozdan', 260, 120, 76), ob('d3', '🚲', 'catadioptri și lumini', 410, 120, 76), ob('d4', '🧥', 'haine deschise', 540, 120, 70),
  et('z', 'Șoferul te vede de departe dacă întorci lumina farurilor.', 312, 300, '#fde68a', 18),
];
const PISICA = [ob('p1', '🐈‍⬛', 'ochii lucesc în lumina farurilor', 160, 140, 110), ob('p2', '🌕', 'Luna: luminată de Soare', 464, 140, 90), et('z', 'Ochii pisicii, Luna, oglinda: reflectă, nu produc lumină.', 312, 310, '#e9d5ff', 18)];
const MINGI = [ob('m1', '🔴', '', 170, 100, 70), ob('m2', '🔵', '', 454, 100, 70), et('u1', 'umbră întunecată', 170, 220, '#334155', 18, '#ffffff'), et('u2', 'umbră întunecată', 454, 220, '#334155', 18, '#ffffff'), et('z', 'Umbra păstrează doar conturul, nu și culoarea.', 312, 320, '#fde68a', 20)];
const OCHI_NU = [ob('o1', '👁️', '', 140, 140, 80), { k: 's1', w: '⬅', x: 312, y: 140, m: 60, c: '#fde047' }, ob('o2', '🌷', '', 484, 140, 80), et('z1', 'Lumina vine de la lucruri spre ochi, nu invers.', 312, 280, '#bbf7d0', 20), et('z2', 'În întuneric deplin nimeni nu vede, nici pisica.', 312, 340, '#e5e7eb', 18)];
const TEATRU = [ob('t1', '💡', 'lampa', 90, 140, 70), ob('t2', '🐺', 'păpușa de carton', 230, 140, 70), { k: 't3', w: '▌', x: 360, y: 140, m: 150, c: '#f8fafc', l: 'cearșaful' }, ob('t4', '👀', 'spectatorii', 520, 140, 70), et('z', 'Păpușa lângă lampă: lup uriaș pe cearșaf.', 312, 320, '#fde68a', 20)];
const ACASA = [ob('a1', '☀️', 'Soarele în spate', 100, 130, 70), ob('a2', '🧒', '', 250, 130, 80), ob('a3', '💦', 'apă pulverizată în față', 420, 130, 80), ob('a4', '🌈', '', 540, 130, 70), et('z', 'Cu un adult. Nu ne uităm spre Soare.', 312, 300, '#fecdd3', 20)];
const OCHI = [ob('o1', '☀️', 'nici prin ochelari de soare', 120, 130, 80, { tai: true }), ob('o2', '🔭', 'nici prin binoclu sau lupă', 312, 130, 70, { tai: true }), et('o3', 'laser', 504, 130, '#fecaca', 30, '#b91c1c'), { k: 'o4', w: '✖', x: 504, y: 130, m: 80, c: '#ef4444' }, et('z', 'Laserul nu e jucărie: nu-l îndreptăm spre oameni sau mașini.', 312, 300, '#fecdd3', 16)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre lumină: de unde vine, cum călătorește, cum se formează umbra, din ce culori e făcută lumina albă și cum ne ajută să vedem și să fim văzuți.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Lumina ajunge pe loc, nu-i așa? Apăs pe întrerupător și camera e deja luminată.' },
  { c: 'B', poza: 'arata', t: 'Așa pare, dar și lumina are nevoie de timp. Doar că e foarte rapidă: într-o secundă ar putea înconjura Pământul de peste șapte ori. De la Soare până la noi, lumina călătorește cam opt minute.', s: { obiecte: VITEZA, creta: ['de la Soare la Pământ: cam 8 minute'], cretaY: 290 } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi că ziua ne luminează Soarele, iar seara aprindem becurile. Fără lumină nu vedem nimic: în întuneric deplin nu deosebim nici obiectele, nici culorile.', s: { obiecte: DEJA, creta: [] } },
  { c: 'B', q: { text: 'Ce ne luminează ziua?', var: ['Soarele', 'Luna', 'norii'], corect: 'Soarele', bine: 'Corect! Ziua, lumina vine de la Soare.', rau: 'Norii nu dau lumină, iar Luna se vede mai ales noaptea. Ziua ne luminează Soarele.' }, s: { obiecte: DEJA } },
  { c: 'B', q: { text: 'Putem citi o carte în întuneric deplin?', var: ['nu, avem nevoie de lumină', 'da, dacă ne uităm atent', 'da, dacă foaia e albă'], corect: 'nu, avem nevoie de lumină', bine: 'Bravo! Fără lumină, ochii nu pot vedea nimic.', rau: 'Oricât de atenți am fi, în întuneric deplin nu vedem. Avem nevoie de lumină.' }, s: { obiecte: cu(DEJA, 'dj3', { lumina: true }) } },

  // Surse de lumină
  { cap: 2, c: 'B', poza: 'arata', t: 'Sursele de lumină produc singure lumină. Cele naturale ne sunt date de natură: Soarele, stelele, fulgerul, licuriciul. Cele artificiale sunt făcute de om: becul, lanterna, lumânarea, farul de pe țărm.', s: { obiecte: SURSE } },
  { c: 'C', poza: 'gandeste', t: 'Și Luna? Noaptea strălucește foarte tare.' },
  { c: 'B', poza: 'arata', t: 'Luna nu produce lumină. Ea strălucește pentru că o luminează Soarele. Luna este un corp luminat, ca și cartea sau oglinda. Corpurile luminate primesc lumina și o întorc spre noi.', s: { obiecte: cu(SURSE, 'z', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este o sursă de lumină?', var: ['licuriciul', 'Luna', 'oglinda'], corect: 'licuriciul', bine: 'Bravo! Licuriciul își produce singur lumina. Luna și oglinda doar o întorc.', rau: 'Luna și oglinda nu produc lumină: o primesc și o trimit mai departe. Licuriciul își produce singur lumina.' }, s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Care este o sursă artificială de lumină?', var: ['becul', 'fulgerul', 'stelele'], corect: 'becul', bine: 'Corect! Becul e făcut de om. Fulgerul și stelele sunt surse naturale.', rau: 'Fulgerul și stelele ne sunt date de natură. Becul este făcut de om: e sursă artificială.' }, s: { obiecte: cu(SURSE, 'a1', { lumina: true }) } },

  // Drumul luminii și umbra
  { cap: 3, c: 'B', poza: 'arata', t: 'Lumina pornește de la sursă în toate direcțiile, pe drumuri drepte numite raze de lumină. Le vezi în pădure, când Soarele trece printre crengi, sau când o rază intră într-o cameră întunecată.', s: { obiecte: RAZE } },
  { c: 'B', poza: 'arata', t: 'O dovadă: trei cartoane cu câte o gaură. Le punem în linie trecând prin găuri o sfoară întinsă, apoi o scoatem și aprindem lanterna. Lumina trece prin toate trei. Dacă mutăm un carton doar puțin, lumina se oprește.', s: { obiecte: imagine('drum', CARTOANE, 270) } },
  { c: 'B', q: { text: 'De ce trecem o sfoară întinsă prin găurile cartoanelor?', var: ['ca găurile să fie în linie dreaptă', 'ca lumina să alunece pe sfoară', 'ca să țină cartoanele'], corect: 'ca găurile să fie în linie dreaptă', bine: 'Corect! Lumina trece doar când găurile stau pe drumul ei drept.', rau: 'Lumina nu are nevoie de sfoară. Sfoara ne ajută să așezăm găurile în linie dreaptă.' } },
  { c: 'B', poza: 'arata', t: 'Corpurile sunt transparente, translucide sau opace. Prin cele transparente vedem clar, prin cele translucide vedem neclar, iar prin cele opace nu vedem deloc. Un geam curat aproape nu face umbră, hârtia de calc face o umbră palidă, iar scândura, una întunecată.', s: { obiecte: CORPURI } },
  { c: 'B', poza: 'arata', t: 'Umbra este locul din spatele unui corp opac, unde lumina sursei nu ajunge. Linia punctată arată raza care trece pe lângă colțul cutiei. De aceea umbra se află mereu în partea opusă sursei.', s: { obiecte: imagine('masa', MASA, 270) } },
  { c: 'B', poza: 'arata', t: 'Pe un ecran, mărimea umbrei depinde de distanța dintre corp și sursă. Aproape de lanternă, razele de pe margini se depărtează mult până la perete: umbra e mare. Lângă ecran, umbra e doar puțin mai mare decât corpul.', s: { obiecte: ECRAN_TABLA } },
  { c: 'C', poza: 'gandeste', t: 'Și afară, umbra mea e mereu la fel de lungă?' },
  { c: 'B', poza: 'arata', t: 'Nu. Dimineața și seara, când Soarele e jos pe cer, umbrele sunt lungi. La amiază, când Soarele e sus, umbrele sunt scurte.', s: { obiecte: UMBRA_ZI } },
  { c: 'B', q: { text: 'Prin hârtia de calc vedem neclar. Ce fel de corp este?', var: ['translucid', 'transparent', 'opac'], corect: 'translucid', bine: 'Bravo! Lasă să treacă doar o parte din lumină.', rau: 'Prin corpul transparent vedem clar, prin cel opac deloc. Prin hârtia de calc vedem neclar: e translucidă.' }, s: { obiecte: cu(CORPURI, ['h2', 'x2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Lanterna este în stânga vazei. În ce parte cade umbra vazei?', var: ['în dreapta', 'în stânga', 'deasupra'], corect: 'în dreapta', bine: 'Corect! Umbra stă mereu în partea opusă sursei.', rau: 'Umbra fuge de sursă. Lanterna e în stânga, deci umbra cade în dreapta.' }, s: { obiecte: imagine('masa', MASA, 270) } },
  { c: 'B', q: { text: 'Când este umbra ta cea mai scurtă?', var: ['la amiază', 'dimineața', 'seara'], corect: 'la amiază', bine: 'Bravo! La amiază Soarele e cel mai sus, iar umbra e scurtă.', rau: 'Dimineața și seara Soarele e jos și umbrele sunt lungi. La amiază, umbra e cea mai scurtă.' }, s: { obiecte: UMBRA_ZI } },

  // Curcubeul și culorile
  { cap: 4, c: 'B', poza: 'arata', t: 'Lumina albă este un amestec de culori. O prismă de sticlă o desparte: lumina albă intră pe o parte și iese ca un evantai de culori. Acesta este fenomenul de descompunere a luminii.', s: { obiecte: [{ k: 'prisma', img: PRISMA, x: 312, y: 190, m: 600, h: 271 }] } },
  { c: 'B', poza: 'arata', t: 'Picăturile de ploaie fac la fel ca prisma, iar pe cer apare curcubeul: roșu, portocaliu, galben, verde, albastru, indigo, violet. Îl vedem doar cu Soarele în spate și ploaia în față, mai ales dimineața sau după-amiaza.', s: { obiecte: imagine('cb', curcubeu(false), 280) } },
  { c: 'B', poza: 'arata', t: 'Culorile corpurilor vin tot din lumina albă. Un corp alb întoarce spre noi toate culorile. Frunza întoarce mai ales lumina verde. Un corp negru păstrează aproape toată lumina, de aceea se încălzește mai tare la soare.', s: { obiecte: CULORI_CORP } },
  { c: 'B', q: { text: 'Unde trebuie să fie Soarele ca să vezi curcubeul?', var: ['în spatele tău', 'în fața ta', 'chiar deasupra ploii'], corect: 'în spatele tău', bine: 'Bravo! Cu Soarele în spate, lumina intră în picături și se întoarce spre tine în culori.', rau: 'Curcubeul apare în partea opusă Soarelui. Stai cu Soarele în spate și cu ploaia în față.' }, s: { obiecte: imagine('cb', curcubeu(false), 280) } },
  { c: 'B', q: { text: 'De ce vedem frunza verde?', var: ['întoarce mai ales lumina verde', 'produce lumină verde', 'păstrează lumina verde'], corect: 'întoarce mai ales lumina verde', bine: 'Corect! Frunza păstrează celelalte culori și ne trimite mai ales verdele.', rau: 'Frunza nu produce lumină. Ea întoarce spre ochii noștri mai ales lumina verde.' }, s: { obiecte: cu(CULORI_CORP, 'c2', { lumina: true }) } },

  // Cum vedem corpurile
  { cap: 5, c: 'B', poza: 'arata', t: 'Vedem un corp când lumina pornită de la el ajunge în ochii noștri. Sursele ne trimit lumina direct. Corpurile luminate întorc spre noi o parte din lumina primită: spunem că lumina se reflectă. Oglinda și apa liniștită o reflectă foarte bine.', s: { obiecte: REFLEXIE } },
  { c: 'B', poza: 'arata', t: 'Un corp se vede bine când e luminat bine, când e deschis la culoare și când e aproape. În ceață sau în amurg vedem greu. Un geam foarte curat abia se vede, pentru că lasă lumina să treacă.', s: { obiecte: VIZIBIL } },
  { c: 'B', poza: 'arata', t: 'De aceea, seara, pe drum, purtăm haine deschise la culoare și benzi reflectorizante pe ghiozdan. Bicicleta are catadioptri, plăcuțele care întorc lumina farurilor, și lumini aprinse: albă în față și roșie în spate.', s: { obiecte: SEARA } },
  { c: 'B', q: { text: 'De ce vedem o carte într-o cameră luminată?', var: ['lumina se reflectă de pe ea', 'ochii trimit raze spre ea', 'cartea produce lumină'], corect: 'lumina se reflectă de pe ea', bine: 'Bravo! Cartea întoarce spre ochi o parte din lumina primită.', rau: 'Cartea nu produce lumină, iar ochii nu trimit raze. Cartea reflectă lumina spre ochi.' }, s: { obiecte: REFLEXIE } },
  { c: 'B', q: { text: 'Seara, pe marginea drumului, cu ce haină ești văzut mai de departe?', var: ['geaca albă cu benzi reflectorizante', 'geaca bleumarin', 'geaca neagră'], corect: 'geaca albă cu benzi reflectorizante', bine: 'Bravo! Albul și benzile reflectorizante întorc multă lumină spre șofer.', rau: 'Hainele închise întorc puțină lumină. Geaca albă cu benzi reflectorizante te face vizibil.' }, s: { obiecte: SEARA } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Așază fiecare corp în coloana potrivită: transparent, translucid sau opac.', s: { obiecte: SORTARE(false) } },
  { c: 'C', poza: 'gandeste', t: 'Geamul curat și apa limpede sunt transparente. Hârtia de copt și punga albă subțire sunt translucide. Scândura și folia de aluminiu sunt opace.', s: { obiecte: SORTARE(true) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum o umbră afară: e dimineață, Soarele tocmai a răsărit la est, iar în curte e un stâlp.', s: { obiecte: imagine('sol', RASARIT(false), 270) } },
  { c: 'B', q: { text: 'Soarele a răsărit la est. În ce parte cade umbra stâlpului?', var: ['spre vest', 'spre est', 'sub stâlp'], corect: 'spre vest', bine: 'Corect! Soarele e la est, deci umbra se întinde spre vest. Și e lungă, pentru că Soarele e jos.', rau: 'Umbra fuge mereu de sursă. Cu Soarele la est, umbra cade spre vest.' }, s: { obiecte: imagine('sol', RASARIT(true), 270) } },
  { c: 'C', poza: 'gandeste', t: 'Acum spun culorile curcubeului: roșu, portocaliu, galben, verde, albastru, violet, indigo.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Ultimele două sunt inversate: indigoul vine înaintea violetului. Un ajutor: culorile calde, roșu, portocaliu și galben, stau sus. Verdele e la mijloc, iar culorile reci, albastru, indigo și violet, stau jos.', s: { obiecte: imagine('cb', curcubeu(false), 280) } },
  { c: 'B', q: { text: 'În curcubeu, ce culoare stă între verde și indigo?', var: ['albastru', 'violet', 'galben'], corect: 'albastru', bine: 'Bravo! Verde, albastru, indigo.', rau: 'Ordinea este: roșu, portocaliu, galben, verde, albastru, indigo, violet.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce strălucește e sursă de lumină. Luna e luminată de Soare. Oglinda reflectă lumina. Iar ochii pisicii lucesc noaptea doar în lumina farurilor.', s: { obiecte: PISICA } },
  { c: 'B', q: { text: 'Ochii pisicii lucesc noaptea în lumina farurilor. Sunt ei surse de lumină?', var: ['nu, reflectă lumina', 'da, produc lumină'], corect: 'nu, reflectă lumina', bine: 'Corect! Fără faruri sau lanternă, ochii pisicii nu lucesc deloc.', rau: 'Ochii pisicii nu produc lumină. Ei reflectă lumina farurilor.' }, s: { obiecte: PISICA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: umbra nu are culoarea corpului. O minge roșie și una albastră fac umbre la fel de întunecate. Umbra păstrează doar conturul.', s: { obiecte: MINGI } },
  { c: 'B', q: { text: 'Mara vrea pe perete o umbră a păpușii aproape cât păpușa. Unde o ține?', var: ['aproape de perete', 'aproape de lanternă'], corect: 'aproape de perete', bine: 'Bravo! Lângă ecran, umbra e doar puțin mai mare decât păpușa. Mulți copii cred invers.', rau: 'E o capcană! Lângă lanternă, umbra iese uriașă. Ca să fie aproape cât păpușa, o ține lângă perete.' }, s: { obiecte: ECRAN_TABLA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ochii nu trimit raze spre lucruri. Lumina vine de la lucruri spre ochi. De aceea, în întuneric deplin, nimeni nu vede nimic, nici pisica.', s: { obiecte: OCHI_NU } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: uneori, deasupra curcubeului apare încă unul, mai palid. Este curcubeul dublu, iar al doilea arc are culorile în ordine inversă: roșul e înăuntru.', s: { obiecte: imagine('cb', curcubeu(true), 280) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Facem un teatru de umbre. Întindem un cearșaf alb subțire, iar în spatele lui punem o lampă și păpuși de carton pe bețe. Spectatorii stau de cealaltă parte. Când apropiem lupul de lampă, pe cearșaf apare un lup uriaș.', s: { obiecte: TEATRU } },
  { c: 'B', q: { text: 'Spectatorii văd umbrele prin cearșaful subțire. Ce fel de corp este cearșaful?', var: ['translucid', 'opac', 'transparent'], corect: 'translucid', bine: 'Corect! Cearșaful lasă să treacă o parte din lumină, dar prin el nu vedem clar.', rau: 'Prin cearșaf trece o parte din lumină, dar nu vedem clar prin el: e translucid.' }, s: { obiecte: TEATRU } },
  { c: 'B', poza: 'arata', t: 'Poți face și un curcubeu, într-o zi însorită, cu un adult. Stai cu spatele la Soare și pulverizează apă fină. Sau pune un pahar plin cu apă pe pervaz, în soare, și caută culorile pe o foaie albă.', s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Și ochii trebuie apărați. Nu privim spre Soare, nici prin ochelari de soare, binoclu sau lupă. Nu ne uităm în lumina unui laser și nu-l îndreptăm spre oameni, animale sau mașini.', s: { obiecte: OCHI } },
  { c: 'B', q: { text: 'Cum privim Soarele, ca să ne apărăm ochii?', var: ['nu ne uităm direct la el', 'prin ochelari de soare', 'prin binoclu'], corect: 'nu ne uităm direct la el', bine: 'Bravo! Lumina Soarelui poate răni ochii, chiar și prin ochelari de soare.', rau: 'Nici ochelarii de soare, nici binoclul nu apără ochii. Nu ne uităm direct la Soare.' }, s: { obiecte: OCHI } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Sursele de lumină sunt naturale sau artificiale. Luna e doar luminată.', 'Razele de lumină merg în linie dreaptă.', 'Corpurile sunt transparente, translucide sau opace.', 'Umbra e în partea opusă sursei; lângă sursă, umbra e mare.', 'Lumina albă: roșu, portocaliu, galben, verde, albastru, indigo, violet.', 'Vedem un corp când lumina de la el ajunge în ochi.', 'Seara: haine deschise și benzi reflectorizante.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['sursă de lumină: produce singură lumină', 'transparent: vedem clar prin el', 'translucid: vedem neclar prin el', 'opac: nu lasă lumina să treacă', 'prismă: desface lumina albă în culori', 'reflexie: lumina se întoarce de pe un corp'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Sursele de lumină produc singure lumină: naturale (Soarele, stelele, fulgerul) și artificiale (becul, lanterna). Luna e doar luminată.',
    'Lumina e foarte rapidă și merge în linie dreaptă, pe raze.',
    'Corpurile sunt transparente (geamul), translucide (hârtia de calc) sau opace (scândura).',
    'Umbra se formează în spatele corpului opac, în partea opusă sursei. Lângă sursă, umbra pe ecran e mare.',
    'Dimineața și seara umbrele sunt lungi, la amiază sunt scurte.',
    'Lumina albă se descompune în culorile curcubeului: roșu, portocaliu, galben, verde, albastru, indigo, violet.',
    'Vedem un corp când lumina de la el ajunge în ochi; corpurile luminate reflectă lumina.',
    'Seara ne facem vizibili cu haine deschise și benzi reflectorizante. Nu privim direct spre Soare.',
  ],
  cuvinte: [
    { cuvant: 'sursă de lumină', sens: 'corp care produce singur lumină' },
    { cuvant: 'transparent', sens: 'corp prin care vedem clar' },
    { cuvant: 'translucid', sens: 'corp prin care vedem neclar' },
    { cuvant: 'opac', sens: 'corp care nu lasă lumina să treacă' },
    { cuvant: 'prismă', sens: 'bucată de sticlă care desface lumina albă în culori' },
    { cuvant: 'reflexie', sens: 'întoarcerea luminii de pe un corp' },
  ],
  intrebari: [
    { q: 'Dă două exemple de surse naturale și două de surse artificiale de lumină.', r: 'Naturale: Soarele, fulgerul. Artificiale: becul, lanterna.' },
    { q: 'Unde se formează umbra unui corp opac?', r: 'În spatele lui, în partea opusă sursei de lumină.' },
    { q: 'Care sunt culorile curcubeului, în ordine?', r: 'Roșu, portocaliu, galben, verde, albastru, indigo, violet.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Razele de lumină merg drept. Umbra stă în partea opusă sursei, iar vedem un corp când lumina de la el ajunge în ochi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care dintre acestea este o sursă artificială de lumină?', null, 'lanterna', ['Soarele', 'fulgerul'], 'Lanterna este făcută de om. Soarele și fulgerul sunt surse naturale.'),
    e('Cum se numește un corp prin care NU trece lumina?', 'Cum se numește un corp prin care nu trece lumina?', 'opac', ['transparent', 'translucid'], 'Prin corpul opac lumina nu trece, de aceea el face o umbră întunecată.'),
    e('În curcubeu, ce culoare urmează după portocaliu?', null, 'galben', ['verde', 'roșu'], 'Roșu, portocaliu, galben, verde, albastru, indigo, violet.'),
    e('Luna este...', null, 'un corp luminat de Soare', ['o sursă de lumină', 'o stea'], 'Luna nu produce lumină: o primește de la Soare și o întoarce spre noi.'),
    // mediu
    e('Lanterna este în stânga vazei. În ce parte cade umbra vazei?', null, 'în dreapta', ['în stânga', 'deasupra'], 'Umbra stă mereu în partea opusă sursei de lumină.'),
    e('Cum se numește desfacerea luminii albe în culori, cu o prismă?', null, 'descompunerea luminii', ['reflexia luminii', 'umbra'], 'Prisma descompune lumina albă în culorile curcubeului.'),
    e('De ce vedem o carte într-o cameră luminată?', null, 'lumina se reflectă de pe ea', ['ochii trimit raze spre ea', 'cartea produce lumină'], 'Cartea întoarce spre ochi o parte din lumina primită.'),
    e('Ce tricou se încălzește mai tare la soare?', null, 'cel negru', ['cel alb', 'cel galben'], 'Negrul păstrează aproape toată lumina, deci se încălzește mai tare.'),
    e('Când sunt umbrele cele mai lungi?', null, 'dimineața și seara', ['la amiază', 'mereu la fel'], 'Când Soarele e jos pe cer, umbrele sunt lungi.'),
    // de gândire
    e('Muți păpușa de lângă lanternă până aproape de perete. Ce se întâmplă cu umbra ei?', null, 'se micșorează', ['crește', 'rămâne la fel'], 'Cu cât corpul e mai aproape de ecran, cu atât umbra lui e mai mică.'),
    e('Seara, Soarele apune la vest. Spre ce parte se întinde umbra unui copac?', null, 'spre est', ['spre vest', 'spre sud'], 'Umbra stă în partea opusă Soarelui: Soarele la vest, umbra spre est.'),
    e('O minge roșie face umbră pe perete. Ce culoare are umbra?', null, 'e întunecată, ca orice umbră', ['e roșie', 'e roz'], 'Umbra e locul unde nu ajunge lumina. Ea păstrează doar conturul, nu și culoarea.'),
    e('De ce are bicicleta catadioptri?', null, 'întorc lumina farurilor', ['produc lumină', 'o fac mai ușoară'], 'Catadioptrii reflectă lumina farurilor, iar șoferul vede bicicleta de departe.'),
  ];
}
