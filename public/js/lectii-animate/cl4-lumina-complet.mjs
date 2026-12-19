// Științe ale naturii, clasa a IV-a (varianta Completă): Lumina, pe larg – viteza luminii (de la Soare la noi, cam 8 minute);
// surse naturale și artificiale, corpuri luminate; razele de lumină merg în linie dreaptă (razele printre crengi, cartoanele
// aliniate cu sfoara); corpuri transparente, translucide, opace și umbra lor (întunecată, palidă, aproape deloc); umbra în
// partea opusă sursei; mărimea umbrei pe ecran după distanța față de sursă (trei poziții, cu razele desenate); descompunerea
// luminii albe cu prisma (roșul se abate cel mai puțin, violetul cel mai mult) și curcubeul (Soarele în spate, ploaia în față,
// mai ales dimineața și după-amiaza); culorile corpurilor (albul întoarce toate culorile, negrul aproape niciuna și se încălzește);
// reflexia (vedem corpurile luminate, oglinda); exersăm: sortăm corpuri, umbra copacului la răsărit, ordinea culorilor;
// capcanele (Luna, oglinda și ochii pisicii nu sunt surse; umbra nu are culoare; umbra mică stă lângă ecran; ochii nu trimit
// raze; curcubeul dublu are culorile inversate); aplicăm: teatrul de umbre, curcubeul făcut acasă, drumul de seară (haine
// deschise, benzi reflectorizante, catadioptri), siguranța ochilor (Soarele, laserul). Varianta De bază: cl4-lumina.
// Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-lumina-complet', baza: 'cl4-lumina', titlu: 'Lumina: surse, umbra, curcubeul și culorile', icon: '🌈', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-lumina'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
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

const SURSE = [
  et('h1', 'SURSE NATURALE', 160, 40, '#bbf7d0', 20), et('h2', 'SURSE ARTIFICIALE', 464, 40, '#bfdbfe', 20),
  ob('n1', '☀️', 'Soarele', 90, 120, 56), ob('n2', '✨', 'stelele', 230, 120, 52), ob('n3', '⚡', 'fulgerul', 90, 230, 52), ob('n4', '🪲', 'licuriciul', 230, 230, 52),
  ob('a1', '💡', 'becul', 394, 120, 52), ob('a2', '🔦', 'lanterna', 534, 120, 52), ob('a3', '🕯️', 'lumânarea', 394, 230, 52), ob('a4', '🗼', 'farul de pe țărm', 534, 230, 52),
  et('z', 'LUMINATE (nu sunt surse): Luna, cartea, oglinda', 312, 340, '#e9d5ff', 18),
];
const RAZE = [ob('r1', '🌲', '', 120, 150, 110), ob('r2', '🌤️', 'raze printre crengi', 312, 110, 90), ob('r3', '🪟', 'raza în camera întunecată', 504, 150, 90), et('z', 'Razele de lumină sunt drepte.', 312, 310, '#fde68a', 22)];
const CORPURI = [
  et('h1', 'TRANSPARENT', 110, 40, '#e0f2fe', 18), et('h2', 'TRANSLUCID', 312, 40, '#fef9c3', 18), et('h3', 'OPAC', 514, 40, '#e5e7eb', 18),
  et('d1', 'vedem clar prin el', 110, 100, '#f8fafc', 16), et('d2', 'vedem neclar', 312, 100, '#f8fafc', 16), et('d3', 'nu vedem prin el', 514, 100, '#f8fafc', 16),
  et('x1', 'geamul curat', 110, 170, '#f8fafc', 18), et('x2', 'hârtia de calc', 312, 170, '#f8fafc', 18), et('x3', 'scândura', 514, 170, '#f8fafc', 18),
  et('u1', 'aproape fără umbră', 110, 260, '#fef9c3', 16), et('u2', 'umbră palidă', 312, 260, '#cbd5e1', 16), et('u3', 'umbră întunecată', 514, 260, '#475569', 16, '#ffffff'),
];
const XT = [110, 312, 514];
const SORTARE = (plin) => [
  et('h1', 'TRANSPARENT', XT[0], 40, '#e0f2fe', 18), et('h2', 'TRANSLUCID', XT[1], 40, '#fef9c3', 18), et('h3', 'OPAC', XT[2], 40, '#e5e7eb', 18),
  ...(plin
    ? [et('s1', 'geamul curat', XT[0], 120), et('s2', 'apa limpede', XT[0], 190), et('s3', 'hârtia de copt', XT[1], 120), et('s4', 'punga albă subțire', XT[1], 190), et('s5', 'scândura', XT[2], 120), et('s6', 'folia de aluminiu', XT[2], 190)]
    : [et('s1', 'geamul curat', 160, 300, '#f8fafc', 18), et('s5', 'scândura', 312, 300, '#f8fafc', 18), et('s3', 'hârtia de copt', 464, 300, '#f8fafc', 18), et('s2', 'apa limpede', 160, 360, '#f8fafc', 18), et('s6', 'folia de aluminiu', 312, 360, '#f8fafc', 18), et('s4', 'punga albă subțire', 464, 360, '#f8fafc', 18)]),
];
const CULORI_CORP = [
  ob('c1', '🧺', 'albul: întoarce toate culorile', 110, 130, 80), ob('c2', '🍃', 'frunza: întoarce mai ales verdele', 312, 130, 80), ob('c3', '👕', 'negrul: păstrează aproape tot', 514, 130, 80),
  et('z', 'Tricoul negru se încălzește mai tare la soare.', 312, 300, '#fde68a', 20),
];
const REFLEXIE = [
  ob('v1', '💡', 'sursa', 90, 110, 66), { k: 's1', w: '➜', x: 200, y: 110, m: 46, c: '#fde047' }, ob('v2', '🧸', 'corp luminat', 312, 110, 76), { k: 's2', w: '➜', x: 424, y: 110, m: 46, c: '#fde047' }, ob('v3', '👁️', 'ochiul', 534, 110, 66),
  et('z1', 'Lumina se reflectă: se întoarce de pe corp.', 312, 250, '#bbf7d0', 20), ob('og', '🪞', 'oglinda reflectă foarte bine', 312, 330, 54),
];
const PISICA = [ob('p1', '🐈‍⬛', 'ochii lucesc în lumina farurilor', 160, 140, 110), ob('p2', '🌕', 'Luna: luminată de Soare', 464, 140, 90), et('z', 'Ochii pisicii, Luna, oglinda: reflectă, nu produc lumină.', 312, 310, '#e9d5ff', 18)];
const MINGI = [ob('m1', '🔴', '', 170, 100, 70), ob('m2', '🔵', '', 454, 100, 70), et('u1', 'umbră întunecată', 170, 220, '#334155', 18, '#ffffff'), et('u2', 'umbră întunecată', 454, 220, '#334155', 18, '#ffffff'), et('z', 'Umbra păstrează doar conturul, nu și culoarea.', 312, 320, '#fde68a', 20)];
const OCHI_NU = [ob('o1', '👁️', '', 140, 140, 80), { k: 's1', w: '⬅', x: 312, y: 140, m: 60, c: '#fde047' }, ob('o2', '🌷', '', 484, 140, 80), et('z1', 'Lumina vine de la lucruri spre ochi, nu invers.', 312, 280, '#bbf7d0', 20), et('z2', 'În întuneric deplin nimeni nu vede, nici pisica.', 312, 340, '#e5e7eb', 18)];
const TEATRU = [ob('t1', '💡', 'lampa', 90, 140, 70), ob('t2', '🐺', 'păpușa de carton', 230, 140, 70), { k: 't3', w: '▌', x: 360, y: 140, m: 150, c: '#f8fafc', l: 'cearșaful' }, ob('t4', '👀', 'spectatorii', 520, 140, 70), et('z', 'Păpușa lângă lampă: lup uriaș pe cearșaf.', 312, 320, '#fde68a', 20)];
const ACASA = [ob('a1', '☀️', 'Soarele în spate', 100, 130, 70), ob('a2', '🧒', '', 250, 130, 80), ob('a3', '💦', 'apă pulverizată în față', 420, 130, 80), ob('a4', '🌈', '', 540, 130, 70), et('z', 'Cu un adult. Nu ne uităm spre Soare.', 312, 300, '#fecdd3', 20)];
const SEARA = [
  ob('d1', '🦺', 'vestă sau benzi reflectorizante', 110, 120, 76), ob('d2', '🎒', 'benzi pe ghiozdan', 260, 120, 76), ob('d3', '🚲', 'catadioptri și lumini', 410, 120, 76), ob('d4', '🧥', 'haine deschise la culoare', 540, 120, 70),
  et('z', 'Șoferul te vede de departe doar dacă întorci lumina farurilor.', 312, 300, '#fde68a', 18),
];
const OCHI = [ob('o1', '☀️', 'nici prin ochelari de soare', 120, 130, 80, { tai: true }), ob('o2', '🔭', 'nici prin binoclu sau lupă', 312, 130, 70, { tai: true }), et('o3', 'laser', 504, 130, '#fecaca', 30, '#b91c1c'), { k: 'o4', w: '✖', x: 504, y: 130, m: 80, c: '#ef4444' }, et('z', 'Laserul nu e jucărie: nu-l îndreptăm spre oameni, animale, mașini sau avioane.', 312, 300, '#fecdd3', 16)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg lumina: cum călătorește, cum se formează umbra și de ce își schimbă mărimea. Aflăm și din ce culori e făcută lumina albă și cum ne ajută lumina să vedem și să fim văzuți.', s: { obiecte: [ob('i1', '🔦', '', 120, 150, 80), ob('i2', '🌈', '', 312, 150, 100), ob('i3', '🦺', '', 504, 150, 80)] } },
  { c: 'C', poza: 'gandeste', t: 'Lumina ajunge pe loc, nu-i așa? Apăs pe întrerupător și camera e deja luminată.' },
  { c: 'B', poza: 'arata', t: 'Așa pare, dar și lumina are nevoie de timp. Doar că e foarte rapidă: într-o singură secundă ar putea înconjura Pământul de peste șapte ori. De la Soare până la noi, lumina călătorește cam opt minute.', s: { obiecte: [ob('so', '☀️', '', 110, 140, 100), { k: 'dr', w: '- - - - - - - ➜', x: 312, y: 140, m: 30, c: '#fde047' }, ob('pm', '🌍', '', 514, 140, 70)], creta: ['de la Soare la Pământ: cam 8 minute'], cretaY: 290 } },
  { c: 'B', q: { text: 'Care dintre acestea este o sursă de lumină?', var: ['licuriciul', 'Luna', 'oglinda'], corect: 'licuriciul', bine: 'Bravo! Licuriciul își produce singur lumina. Luna și oglinda doar întorc lumina venită de la o sursă.', rau: 'Luna și oglinda nu produc lumină: o primesc și o trimit mai departe. Licuriciul își produce singur lumina, deci el este sursa.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Sursele de lumină produc singure lumină. Cele naturale ne sunt date de natură: Soarele, stelele, fulgerul, licuriciul. Cele artificiale sunt făcute de om: becul, lanterna, lumânarea, farul de pe țărm. Toate celelalte corpuri sunt doar luminate.', s: { obiecte: SURSE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lumina pornește de la sursă în toate direcțiile, pe drumuri drepte numite raze de lumină. Le vezi într-o pădure cu ceață, când Soarele trece printre crengi. Sau când o rază intră într-o cameră întunecată și luminează firele de praf. Toate sunt drepte.', s: { obiecte: RAZE } },
  { c: 'B', poza: 'arata', t: 'O dovadă: trei cartoane cu câte o gaură. Ca să le punem în linie, trecem prin găuri o sfoară bine întinsă, apoi o scoatem și aprindem lanterna. Lumina trece prin toate trei. Dacă mutăm un carton doar puțin, lumina se oprește.', s: { obiecte: imagine('drum', CARTOANE, 270) } },
  { c: 'B', q: { text: 'De ce trecem o sfoară întinsă prin găurile cartoanelor, înainte să aprindem lanterna?', var: ['ca găurile să fie în linie dreaptă', 'ca lumina să alunece pe sfoară', 'ca să țină cartoanele'], corect: 'ca găurile să fie în linie dreaptă', bine: 'Corect! Sfoara întinsă face o linie dreaptă. Lumina trece doar când găurile stau exact pe drumul ei drept.', rau: 'Lumina nu are nevoie de sfoară. Sfoara întinsă ne ajută să așezăm găurile în linie dreaptă, pe drumul razei.' } },
  { c: 'B', poza: 'arata', t: 'După cum lasă lumina să treacă, corpurile sunt transparente, translucide sau opace. Prin cele transparente vedem clar, prin cele translucide vedem neclar, iar prin cele opace nu vedem deloc. Și umbra lor diferă: un geam curat aproape nu face umbră, hârtia de calc face o umbră palidă, iar scândura, una întunecată.', s: { obiecte: CORPURI } },
  { c: 'B', poza: 'arata', t: 'Umbra este locul din spatele unui corp opac, unde lumina sursei nu poate ajunge. Linia punctată arată raza care trece chiar pe lângă colțul cutiei: dincolo de ea e lumină, dincoace e umbră. De aceea umbra se află mereu în partea opusă sursei.', s: { obiecte: imagine('masa', MASA, 270) } },
  { c: 'B', poza: 'arata', t: 'Pe un ecran, mărimea umbrei depinde de distanța dintre corp și sursă. Urmărește razele care trec pe la marginile cartonașului. Aproape de lanternă, ele au mult drum până la perete și se depărtează mult: umbra e mare. Lângă ecran, umbra e doar puțin mai mare decât cartonașul.', s: { obiecte: [...imagine('ecran', ECRAN, 300, 185), et('ec', 'ecranul (peretele) ↑', 520, 368, '#e2e8f0', 16)] } },
  { c: 'B', poza: 'arata', t: 'Lumina albă este un amestec de culori. O prismă de sticlă o desparte: lumina albă intră pe o parte și iese pe cealaltă ca un evantai de culori. Acest fenomen se numește descompunerea luminii. Roșul își schimbă drumul cel mai puțin, iar violetul cel mai mult.', s: { obiecte: [{ k: 'prisma', img: PRISMA, x: 312, y: 190, m: 600, h: 271 }] } },
  { c: 'B', poza: 'arata', t: 'Picăturile de ploaie fac la fel ca prisma, iar pe cer apare curcubeul: roșu, portocaliu, galben, verde, albastru, indigo, violet. Îl vedem doar cu Soarele în spate și ploaia în față. De aceea curcubeul apare mai ales dimineața sau după-amiaza, când Soarele nu e prea sus pe cer.', s: { obiecte: imagine('cb', curcubeu(false), 280) } },
  { c: 'B', q: { text: 'Plouă în depărtare, iar Soarele strălucește. Unde trebuie să fie Soarele ca să vezi curcubeul?', var: ['în spatele tău', 'în fața ta', 'chiar deasupra ploii'], corect: 'în spatele tău', bine: 'Bravo! Cu Soarele în spate, lumina intră în picături și se întoarce spre tine desfăcută în culori.', rau: 'Curcubeul apare în partea opusă Soarelui. Ca să-l vezi, stai cu Soarele în spate și cu ploaia în față.' } },
  { c: 'B', poza: 'arata', t: 'Culorile corpurilor vin tot din lumina albă. Un corp alb întoarce spre noi toate culorile. Frunza întoarce mai ales lumina verde. Un corp negru păstrează aproape toată lumina, de aceea îl vedem negru și se încălzește mai tare la soare.', s: { obiecte: CULORI_CORP } },
  { c: 'B', poza: 'arata', t: 'Vedem un corp când lumina pornită de la el ajunge în ochii noștri. Sursele ne trimit lumina direct. Corpurile luminate întorc spre noi o parte din lumina primită: spunem că lumina se reflectă. Oglinda și apa liniștită reflectă lumina foarte bine, de aceea ne vedem în ele.', s: { obiecte: REFLEXIE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Așază fiecare corp în coloana potrivită: transparent, translucid sau opac.', s: { obiecte: SORTARE(false) } },
  { c: 'C', poza: 'gandeste', t: 'Geamul curat și apa limpede sunt transparente. Hârtia de copt și punga albă subțire sunt translucide. Scândura și folia de aluminiu sunt opace.', s: { obiecte: SORTARE(true) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Folia de aluminiu e subțire, dar e din metal și nu lasă deloc lumina să treacă. Acum, o umbră afară: e dimineață, Soarele tocmai a răsărit la est, iar în curte e un stâlp.', s: { obiecte: imagine('sol', RASARIT(false), 270) } },
  { c: 'B', q: { text: 'Soarele a răsărit la est. În ce parte cade umbra stâlpului?', var: ['spre vest', 'spre est', 'sub copac'], corect: 'spre vest', bine: 'Corect! Umbra stă în partea opusă sursei. Soarele e la est, deci umbra stâlpului se întinde spre vest.', rau: 'Umbra fuge mereu de sursă. Cu Soarele la est, umbra stâlpului cade spre vest.' }, s: { obiecte: imagine('sol', RASARIT(true), 270) } },
  { c: 'C', poza: 'gandeste', t: 'Acum spun culorile curcubeului: roșu, portocaliu, galben, verde, albastru, violet, indigo.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Doar ultimele două sunt inversate: indigoul vine înaintea violetului. Un ajutor: culorile calde, roșu, portocaliu și galben, stau sus, pe marginea de afară. Verdele e la mijloc, iar culorile reci, albastru, indigo și violet, stau jos, înăuntru.', s: { obiecte: imagine('cb', curcubeu(false), 280) } },
  { c: 'B', q: { text: 'În curcubeu, ce culoare stă între verde și indigo?', var: ['albastru', 'violet', 'galben'], corect: 'albastru', bine: 'Bravo! Verde, albastru, indigo: albastrul e la mijloc.', rau: 'Ordinea este: roșu, portocaliu, galben, verde, albastru, indigo, violet. Între verde și indigo stă albastrul.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: tot ce strălucește e sursă de lumină? Nu! Luna strălucește pentru că o luminează Soarele. Oglinda strălucește pentru că reflectă lumina. Iar ochii pisicii lucesc noaptea doar în lumina farurilor.', s: { obiecte: PISICA } },
  { c: 'B', q: { text: 'Ochii pisicii lucesc noaptea în lumina farurilor. Sunt ei surse de lumină?', var: ['nu, reflectă lumina', 'da, produc lumină'], corect: 'nu, reflectă lumina', bine: 'Corect! Ochii pisicii au în spate un strat care întoarce lumina. Fără faruri sau lanternă, nu lucesc deloc.', rau: 'Ochii pisicii nu produc lumină. Ei reflectă lumina farurilor, la fel ca o oglindă mică.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: umbra nu are culoarea corpului. O minge roșie și una albastră fac umbre la fel de întunecate. Umbra păstrează doar conturul corpului, pentru că este doar locul unde lumina nu ajunge.', s: { obiecte: MINGI } },
  { c: 'B', q: { text: 'Mara vrea pe perete o umbră a păpușii aproape la fel de mare ca păpușa. Unde o ține?', var: ['aproape de perete', 'aproape de lanternă'], corect: 'aproape de perete', bine: 'Bravo! Lângă ecran, razele abia apucă să se depărteze, așa că umbra e doar puțin mai mare decât păpușa. Mulți copii cred invers.', rau: 'Aceasta e o capcană! Lângă lanternă, umbra iese uriașă. Ca să fie aproape cât păpușa, Mara o ține aproape de perete.' }, s: { obiecte: [...imagine('ecran', ECRAN, 300, 185), et('ec', 'ecranul (peretele) ↑', 520, 368, '#e2e8f0', 16)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ochii nu trimit raze spre lucruri. Lumina vine de la lucruri spre ochi. De aceea, în întuneric deplin, nimeni nu vede nimic, nici pisica. Pisica vede însă mult mai bine decât noi când e foarte puțină lumină.', s: { obiecte: OCHI_NU } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: uneori, deasupra curcubeului apare încă unul, mai palid. Este curcubeul dublu. Al doilea arc are culorile în ordine inversă: roșul e înăuntru, iar violetul, pe marginea de afară.', s: { obiecte: imagine('cb', curcubeu(true), 280) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem un teatru de umbre. Întindem un cearșaf alb subțire, iar în spatele lui punem o lampă și păpuși de carton pe bețe. Spectatorii stau de cealaltă parte a cearșafului. Când apropiem lupul de lampă, pe cearșaf apare un lup uriaș.', s: { obiecte: TEATRU } },
  { c: 'B', q: { text: 'Spectatorii văd umbrele prin cearșaful subțire. Ce fel de corp este cearșaful?', var: ['translucid', 'opac', 'transparent'], corect: 'translucid', bine: 'Corect! Cearșaful subțire lasă să treacă o parte din lumină, așa că pe el se vede umbra, iar prin el nu vedem clar lampa.', rau: 'Prin cearșaf trece o parte din lumină, dar nu vedem clar prin el. Este un corp translucid.' } },
  { c: 'B', poza: 'arata', t: 'Poți face și un curcubeu, într-o zi însorită, cu un adult. Stai cu spatele la Soare și pulverizează apă fină cu furtunul sau cu un pulverizator. Sau pune un pahar plin cu apă pe pervaz, în soare, și caută culorile pe o foaie albă de pe podea.', s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Toamna și iarna se întunecă devreme. Pe drumul de seară purtăm haine deschise la culoare și benzi reflectorizante pe ghiozdan sau pe mânecă. Bicicleta are catadioptri, plăcuțele care întorc lumina farurilor, și lumini aprinse, albă în față și roșie în spate.', s: { obiecte: SEARA } },
  { c: 'B', q: { text: 'Seara, la marginea drumului, cu ce haină ești văzut mai de departe?', var: ['geaca albă cu benzi reflectorizante', 'geaca bleumarin', 'geaca neagră'], corect: 'geaca albă cu benzi reflectorizante', bine: 'Bravo! Albul întoarce multă lumină, iar benzile reflectorizante o trimit înapoi spre șofer. Te vede de departe.', rau: 'Hainele închise la culoare întorc foarte puțină lumină. Geaca albă cu benzi reflectorizante te face vizibil de departe.' } },
  { c: 'B', poza: 'arata', t: 'Și ochii trebuie apărați. Nu privim spre Soare, nici prin ochelari de soare, binoclu sau lupă. Nu ne uităm în lumina unui laser și nu-l îndreptăm spre oameni, animale, mașini sau avioane: poate orbi pentru o clipă un șofer sau un pilot.', s: { obiecte: OCHI } },
  { c: 'C', poza: 'bucuros', t: 'Diseară fac un teatru de umbre cu familia, iar mâine îmi pun benzile reflectorizante pe ghiozdan!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre lumină.', s: { obiecte: [], card: { titlu: '⭐ Lumina', randuri: ['Sursele de lumină sunt naturale sau artificiale.', 'Razele merg drept; umbra e în partea opusă sursei.', 'Corpul mai aproape de sursă face pe ecran umbră mai mare.', 'Lumina albă: roșu, portocaliu, galben, verde, albastru, indigo, violet.', 'Vedem un corp când lumina de la el ajunge în ochi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Razele de lumină merg drept. Umbra stă în partea opusă sursei, iar vedem un corp când lumina de la el ajunge în ochi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care dintre acestea este o sursă artificială de lumină?', null, 'lanterna', ['Soarele', 'fulgerul'], 'Lanterna este făcută de om. Soarele și fulgerul sunt surse naturale.'),
    b('Cum se numește un corp prin care NU trece lumina?', 'Cum se numește un corp prin care nu trece lumina?', 'opac', ['transparent', 'translucid'], 'Prin corpul opac lumina nu trece, de aceea el face o umbră întunecată.'),
    b('În curcubeu, ce culoare urmează după portocaliu?', null, 'galben', ['verde', 'roșu'], 'Roșu, portocaliu, galben, verde, albastru, indigo, violet.'),
    // mediu
    e('Lanterna este în stânga vazei. În ce parte cade umbra vazei?', null, 'în dreapta', ['în stânga', 'deasupra'], 'Umbra stă mereu în partea opusă sursei de lumină.'),
    e('Cum se numește desfacerea luminii albe în culori, cu o prismă?', null, 'descompunerea luminii', ['reflexia luminii', 'umbra'], 'Prisma descompune lumina albă în culorile curcubeului.'),
    e('De ce vedem o carte într-o cameră luminată?', null, 'lumina se reflectă de pe ea', ['ochii trimit raze spre ea', 'cartea produce lumină'], 'Cartea întoarce spre ochi o parte din lumina primită.'),
    // de gândire
    e('Muți păpușa de lângă lanternă până aproape de perete. Ce se întâmplă cu umbra ei?', null, 'se micșorează', ['crește', 'rămâne la fel'], 'Cu cât corpul e mai aproape de ecran, cu atât umbra lui e mai mică.'),
    e('Seara, Soarele apune la vest. Spre ce parte se întinde umbra unui copac?', null, 'spre est', ['spre vest', 'spre sud'], 'Umbra stă în partea opusă Soarelui: Soarele la vest, umbra spre est.'),
  ];
}
