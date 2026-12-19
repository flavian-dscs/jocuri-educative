// Matematică, clasa a IV-a (varianta Completă): Poligoane și cercul, pe larg – patrulaterul (laturi vecine și opuse,
// vârfuri opuse), paralelogramul (laturile opuse paralele și egale, unghiurile opuse la fel de deschise), rombul,
// dreptunghiul și pătratul ca paralelograme speciale (adevărat/fals: orice pătrat este romb), triunghiul; cercul:
// centrul, raza ca deschidere a compasului, diametrul (de două ori raza, cel mai lung segment dintre două puncte ale
// cercului); sortarea figurilor după proprietăți; capcanele (pătratul pe vârf, patrulaterul cu o singură pereche de
// laturi paralele, segmentul care nu trece prin centru); figuri fragmentate și un robot desenat din figuri. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-poligoane-cerc-complet', baza: 'cl4-poligoane-cerc', titlu: 'Poligoane și cercul: romb, paralelogram, rază, diametru', icon: '🔷', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-poligoane-cerc'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h, pad = 0) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${(-pad * h) / w} ${w + 2 * pad} ${h + (2 * pad * h) / w}">${corp}</svg>`)}`;
const n1 = (v) => +v.toFixed(1);
const txt = (x, y, s, c = '#fde68a', m = 18) => `<text x="${n1(x)}" y="${n1(y + 6)}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
const GALBEN = '#fde68a', ROZ = '#f472b6';
// semnul unghiului din vârful P, între direcțiile spre A și spre B: pătrățel la unghiul drept, arc la celelalte
const semn = (P, A, B, { r = 18, c = '#f9a8d4', w = 3 } = {}) => {
  const u = (Q) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.hypot(dx, dy); return [dx / d, dy / d]; };
  const a = u(A), b = u(B), cos = a[0] * b[0] + a[1] * b[1];
  if (Math.abs(cos) < 1e-6) {
    const k = r * 0.7;
    return `<path d="M${n1(P[0] + a[0] * k)} ${n1(P[1] + a[1] * k)} L${n1(P[0] + (a[0] + b[0]) * k)} ${n1(P[1] + (a[1] + b[1]) * k)} L${n1(P[0] + b[0] * k)} ${n1(P[1] + b[1] * k)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  }
  const cr = a[0] * b[1] - a[1] * b[0];
  return `<path d="M${n1(P[0] + a[0] * r)} ${n1(P[1] + a[1] * r)} A${r} ${r} 0 0 ${cr > 0 ? 1 : 0} ${n1(P[0] + b[0] * r)} ${n1(P[1] + b[1] * r)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
};
// un poligon; clasa = numele figurii (un script verifică laturile și unghiurile); litere = numele vârfurilor;
// perechi = [[indicele laturii, culoare]] (latura i unește vârful i cu vârful i + 1); cote = [[indicele laturii, text]]; unghiuri = semnele unghiurilor
const poli = (cls, pts, { fill = '#3b82f6', litere = '', perechi = [], cote = [], unghiuri = false, extra = '', w = 240, h = 180 } = {}) => {
  const n = pts.length, cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n;
  let s = `<polygon class="${cls}" points="${pts.map((p) => p.map(n1).join(',')).join(' ')}" fill="${fill}" fill-opacity=".4" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/>`;
  for (const [i, c] of perechi) { const [a, b] = [pts[i], pts[(i + 1) % n]]; s += `<path d="M${n1(a[0])} ${n1(a[1])} L${n1(b[0])} ${n1(b[1])}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`; }
  if (unghiuri) pts.forEach((P, i) => (s += semn(P, pts[(i + n - 1) % n], pts[(i + 1) % n])));
  for (const [i, t] of cote) {
    const [a, b] = [pts[i], pts[(i + 1) % n]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(mx - cx, my - cy) || 1;
    s += txt(mx + ((mx - cx) / d) * 28, my + ((my - cy) / d) * 22, t, '#fff8dc', 16);
  }
  [...litere].forEach((l, i) => { const [x, y] = pts[i], d = Math.hypot(x - cx, y - cy); s += txt(x + ((x - cx) / d) * 16, y + ((y - cy) / d) * 16, l); });
  return svg(s + extra, w, h, 24);
};
// figurile (în cutii de 240 × 180); vârfurile pornesc de jos-stânga: A, B, C, D
const P_ORICE = [[30, 150], [205, 160], [175, 35], [55, 70]]; // un patrulater oarecare
const P_PATRAT = [[60, 150], [180, 150], [180, 30], [60, 30]]; // latura 120
const P_DR = [[40, 130], [200, 130], [200, 50], [40, 50]]; // 160 × 80
const P_PAR = [[15, 145], [165, 145], [215, 58.4], [65, 58.4]]; // laturile 150 și 100, unghi de 60 de grade
const P_ROMB = [[35, 140], [145, 140], [200, 44.7], [90, 44.7]]; // toate laturile 110, unghi de 60 de grade
const P_TRI = [[25, 150], [215, 150], [85, 25]];
const P_TRAPEZ = [[20, 150], [220, 150], [170, 50], [70, 50]]; // doar sus și jos sunt paralele
const P_PE_VARF = [[120, 15], [200, 95], [120, 175], [40, 95]]; // un pătrat așezat pe un vârf
const OP = [[0, GALBEN], [2, GALBEN], [1, ROZ], [3, ROZ]]; // laturile opuse, colorate pe perechi
const fig = (k, img, x = 312, y = 190, m = 340) => ({ k, img, x, y, m, h: Math.round((m * 180) / 240) });
// cercul: centrul O(120, 150), raza 80; raze = unghiurile razelor; diam = diametrul AB; coarda = un segment care nu trece prin centru
const cerc = ({ raze = [], diam = false, compas = false, coarda = false } = {}) => {
  const O = [120, 150], r = 80, R = Math.PI / 180, p = (a) => [O[0] + r * Math.cos(a * R), O[1] - r * Math.sin(a * R)];
  let s = `<circle class="cerc" cx="120" cy="150" r="80" fill="#ef4444" fill-opacity=".3" stroke="#fff8dc" stroke-width="4"/>`;
  for (const a of raze) { const [x, y] = p(a); s += `<line class="raza" x1="120" y1="150" x2="${n1(x)}" y2="${n1(y)}" stroke="${GALBEN}" stroke-width="4" stroke-linecap="round"/>`; }
  if (diam) s += `<line class="diametru" x1="40" y1="150" x2="200" y2="150" stroke="#60a5fa" stroke-width="5" stroke-linecap="round"/>${txt(26, 150, 'A')}${txt(214, 150, 'B')}<circle cx="40" cy="150" r="5" fill="#60a5fa"/><circle cx="200" cy="150" r="5" fill="#60a5fa"/>`;
  if (coarda) { const [x1, y1] = p(150), [x2, y2] = p(30); s += `<line class="coarda" x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="#f87171" stroke-width="5" stroke-linecap="round"/>`; }
  if (compas) s += '<path d="M120 150 L150 42 L200 150" fill="none" stroke="#cbd5e1" stroke-width="6" stroke-linejoin="round"/><rect x="143" y="22" width="14" height="22" rx="4" fill="#94a3b8"/><path d="M194 136 L200 150 L206 136 Z" fill="#facc15"/>';
  s += `<circle cx="120" cy="150" r="6" fill="${GALBEN}"/>` + txt(diam ? 120 : 106, diam ? 172 : 168, 'O');
  return svg(s, 240, 250);
};
const C = (k, o, x = 230, y = 200, m = 300) => ({ k, img: cerc(o), x, y, m, h: Math.round((m * 250) / 240) });
// un dreptunghi cu ambele diagonale: 4 triunghiuri mici și 4 triunghiuri făcute din câte două
const DIAG = svg('<polygon class="dreptunghi" points="20,20 220,20 220,140 20,140" fill="#22c55e" fill-opacity=".4" stroke="#fff8dc" stroke-width="4"/><path d="M20 20 L220 140 M220 20 L20 140" stroke="#fff8dc" stroke-width="4"/>', 240, 160);
// robotul: pălărie (triunghi), cap (pătrat), ochi (cercuri), corp (dreptunghi), nasturi (romburi), picioare (paralelograme)
const ROBOT = svg([
  poliS('triunghi', [[90, 40], [150, 40], [120, 6]], '#a855f7'),
  poliS('patrat', [[80, 40], [160, 40], [160, 120], [80, 120]], '#3b82f6'),
  '<circle cx="102" cy="72" r="11" fill="#fff8dc"/><circle cx="138" cy="72" r="11" fill="#fff8dc"/>',
  poliS('dreptunghi', [[60, 130], [180, 130], [180, 230], [60, 230]], '#22c55e'),
  poliS('romb', [[100, 170], [120, 170], [130, 152.68], [110, 152.68]], '#ec4899'),
  poliS('romb', [[100, 212], [120, 212], [130, 194.68], [110, 194.68]], '#ec4899'),
  poliS('paralelogram', [[60, 290], [100, 290], [115, 240], [75, 240]], '#f59e0b'),
  poliS('paralelogram', [[140, 290], [180, 290], [165, 240], [125, 240]], '#f59e0b'),
].join(''), 240, 300);
function poliS(cls, pts, fill) { return `<polygon class="${cls}" points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" fill-opacity=".6" stroke="#fff8dc" stroke-width="3" stroke-linejoin="round"/>`; }
// cele cinci figuri numerotate, pentru sortare
const CINCI = [['n1', poli('patrat', P_PATRAT, { fill: '#3b82f6' })], ['n2', poli('dreptunghi', P_DR, { fill: '#22c55e' })], ['n3', poli('romb', P_ROMB, { fill: '#ec4899' })], ['n4', poli('paralelogram', P_PAR, { fill: '#f59e0b' })], ['n5', poli('triunghi', P_TRI, { fill: '#a855f7' })]]
  .flatMap(([k, img], i) => [fig(k, img, 66 + i * 123, 150, 120), { k: `${k}e`, w: String(i + 1), box: true, bg: '#fef3c7', m: 26, x: 66 + i * 123, y: 245 }]);
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cercetăm pe larg patrulaterele, adică pătratul, dreptunghiul, rombul și paralelogramul, apoi triunghiul și cercul. La final găsim figurile ascunse într-un desen.' },
  { c: 'C', poza: 'gandeste', t: 'Pătratul, dreptunghiul și triunghiul le știu bine. Dar prin ce se deosebesc rombul și paralelogramul? Și ce este diametrul?' },
  { c: 'B', poza: 'arata', t: 'Pornim de la un patrulater oarecare, A B C D. Două laturi cu un vârf comun sunt vecine, ca A B și B C. Două laturi care nu se ating sunt opuse, ca A B și C D. La fel, vârfurile A și C sunt opuse, ca și B și D.', s: { obiecte: [fig('f', poli('nepar', P_ORICE, { fill: '#64748b', litere: 'ABCD', perechi: OP }), 220, 190, 360), et('e1', 'vecine: AB și BC', 500, 110), et('e2', 'opuse: AB și CD', 500, 180, '#fef3c7'), et('e3', 'opuse: BC și DA', 500, 250, '#fbcfe8')] } },
  { c: 'B', q: { text: 'În patrulaterul ABCD, ce latură este opusă laturii AD?', rostit: 'În patrulaterul A B C D, ce latură este opusă laturii A D?', var: ['B C', 'A B', 'C D'], corect: 'B C', bine: 'Corect! Latura B C nu atinge nici vârful A, nici vârful D. Ea este opusă laturii A D.', rau: 'Laturile A B și C D ating câte un capăt al laturii A D, deci sunt vecine cu ea. Opusă este B C, care nu o atinge deloc.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'La dreptunghi, laturile opuse sunt paralele: merg una lângă alta, ca șinele de tren, și nu se întâlnesc oricât le-am prelungi. Ele sunt și egale: două lungimi și două lățimi. Toate unghiurile sunt drepte.', s: { obiecte: [fig('f', poli('dreptunghi', P_DR, { fill: '#22c55e', perechi: OP, unghiuri: true, cote: [[0, '8 cm'], [2, '8 cm'], [1, '4 cm'], [3, '4 cm']] }), 195, 190, 360), et('e1', 'opuse: paralele, egale', 500, 150, '#fef3c7'), et('e2', '4 unghiuri drepte', 500, 230, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Paralelogramul este patrulaterul cu laturile opuse paralele. Laturile lui opuse sunt și egale. Unghiurile opuse sunt la fel de deschise: două sunt ascuțite, două sunt obtuze, iar lângă un unghi ascuțit stă mereu unul obtuz.', s: { obiecte: [fig('f', poli('paralelogram', P_PAR, { fill: '#f59e0b', perechi: OP, unghiuri: true, cote: [[0, '15 cm'], [2, '15 cm'], [1, '10 cm'], [3, '10 cm']] }), 195, 190, 360), et('e1', 'paralelogram', 500, 120, '#fde68a'), et('e2', 'opuse: paralele, egale', 500, 190, '#fef3c7'), et('e3', 'unghiuri opuse egale', 500, 260, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Rombul este paralelogramul cu toate laturile egale. Arată ca un pătrat împins într-o parte. Ca la orice paralelogram, laturile opuse sunt paralele, iar unghiurile opuse sunt egale.', s: { obiecte: [fig('f', poli('romb', P_ROMB, { fill: '#ec4899', perechi: OP, unghiuri: true, cote: [[0, '5 cm'], [1, '5 cm'], [2, '5 cm'], [3, '5 cm']] }), 195, 190, 360), et('e1', 'romb', 500, 150, '#fbcfe8'), et('e2', '4 laturi egale', 500, 230)] } },
  { c: 'B', q: { text: 'O latură a unui romb are 6 cm. Cât au celelalte laturi?', rostit: 'O latură a unui romb are șase centimetri. Cât au celelalte laturi?', var: ['câte 6 cm', 'câte 3 cm', 'nu se poate ști'], corect: 'câte 6 cm', bine: 'Bravo! Rombul are toate laturile egale, deci fiecare are șase centimetri.', rau: 'Rombul are toate cele patru laturi egale. Dacă una are șase centimetri, toate au câte șase centimetri.' } },
  { c: 'B', poza: 'arata', t: 'Le așezăm ca într-o familie. Toate patrulaterele cu laturile opuse paralele sunt paralelograme. Dreptunghiul este paralelogramul cu unghiuri drepte. Rombul este paralelogramul cu laturi egale. Pătratul este dreptunghiul cu laturi egale, adică și romb.', s: { obiecte: [et('r1', 'paralelogram: laturile opuse paralele', 312, 60, '#fde68a'), et('r2', 'dreptunghi: + unghiuri drepte', 170, 150, '#bbf7d0'), et('r3', 'romb: + laturi egale', 470, 150, '#fbcfe8'), et('r4', 'pătrat: și unghiuri drepte, și laturi egale', 312, 250, '#bfdbfe'), et('r5', 'pătratul este și dreptunghi, și romb', 312, 320, '#e5e7eb', 20)] } },
  { c: 'B', q: { text: 'Adevărat sau fals: orice pătrat este romb.', rostit: 'Adevărat sau fals? Orice pătrat este un romb.', var: ['adevărat', 'fals'], corect: 'adevărat', bine: 'Corect! Pătratul are toate laturile egale și laturile opuse paralele, deci este un romb, unul special, cu unghiuri drepte. Invers nu e adevărat: un romb fără unghiuri drepte nu este pătrat.', rau: 'Rombul cere doar laturi egale și laturi opuse paralele. Pătratul le are pe amândouă, deci este un romb special. Un romb fără unghiuri drepte nu este însă pătrat.' } },
  { c: 'B', poza: 'arata', t: 'Acum cercul. Îl desenăm cu compasul: înfigem vârful în centru și rotim creionul. Deschiderea compasului este raza. Ca să desenăm un cerc cu raza de trei centimetri, deschidem compasul pe riglă, de la zero la trei.', s: { obiecte: [C('c', { compas: true }), et('e1', 'centrul: O', 500, 120, '#fde68a'), et('e2', 'raza = deschiderea', 500, 190), et('e3', 'compasului', 500, 235)] } },
  { c: 'B', poza: 'arata', t: 'Diametrul este segmentul care unește două puncte ale cercului și trece prin centru. El este făcut din două raze, deci este de două ori mai lung decât raza. Diametrul împarte cercul în două jumătăți egale.', s: { obiecte: [C('c', { diam: true }), et('e1', 'AB: diametrul', 500, 120, '#bfdbfe'), et('e2', 'OA = OB = raza', 500, 190, '#fde68a'), et('e3', 'diametrul = 2 × raza', 500, 260, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Vrei un cerc cu diametrul de 12 cm. La cât deschizi compasul?', rostit: 'Vrei să desenezi un cerc cu diametrul de doisprezece centimetri. La cât deschizi compasul?', var: ['6 cm', '12 cm', '24 cm'], corect: '6 cm', bine: 'Bravo! Deschiderea compasului este raza, iar raza este jumătate din diametru: șase centimetri.', rau: 'Compasul se deschide cât raza, nu cât diametrul. Raza este jumătate din doisprezece, adică șase centimetri.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortăm figuri. Pe tablă sunt cinci figuri numerotate. Întâi le căutăm pe cele care au laturile opuse paralele. Le găsești?', s: { obiecte: CINCI } },
  { c: 'C', poza: 'gandeste', t: 'Figurile unu, doi, trei și patru au laturile opuse paralele, deci toate sunt paralelograme. Figura cinci este un triunghi: nu are deloc laturi opuse.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Mai departe: care au unghiuri drepte? Figurile unu și doi. Care au toate laturile egale? Figurile unu și trei. Figura unu apare în ambele grupe, pentru că ea este pătratul.', s: { obiecte: [...CINCI, et('g1', 'unghiuri drepte: 1 și 2', 180, 330, '#bbf7d0', 20), et('g2', 'laturi egale: 1 și 3', 450, 330, '#fbcfe8', 20)] } },
  { c: 'B', q: { text: 'Care figură are toate laturile egale, dar nu are unghiuri drepte?', var: ['figura 3', 'figura 1', 'figura 4'], corect: 'figura 3', bine: 'Corect! Figura trei este rombul: laturi egale, dar unghiurile nu sunt drepte.', rau: 'Figura unu are laturi egale, dar și unghiuri drepte: e pătratul. Figura patru nu are laturile egale. Răspunsul este figura trei, rombul.' } },
  { c: 'C', poza: 'gandeste', t: 'Acum vreau să desenez un cerc cu diametrul de opt centimetri. Deschid compasul la patru centimetri, înfig vârful și rotesc creionul.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai luat jumătate din diametru. Dacă ai fi deschis compasul la opt centimetri, cercul ar fi ieșit de două ori mai mare decât voiai.', s: { obiecte: [C('c', { raze: [30] }), et('e1', 'diametrul: 8 cm', 500, 150, '#bfdbfe'), et('e2', 'raza: 4 cm', 500, 230, '#fde68a')] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: un pătrat așezat pe un vârf rămâne pătrat. Indicatorul rutier Drum cu prioritate are chiar această formă. Laturile lui sunt egale și unghiurile sunt drepte, deci este un pătrat, doar că l-am rotit.', s: { obiecte: [{ k: 'f', img: poli('patrat', P_PE_VARF, { fill: '#facc15', unghiuri: true, w: 240, h: 190 }), x: 230, y: 195, m: 300, h: 238 }, et('e1', 'tot pătrat!', 500, 150, '#fde68a'), et('e2', '4 unghiuri drepte', 500, 230, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice patrulater are laturile opuse paralele. Privește figura: latura de sus și cea de jos sunt paralele. Dar laturile din stânga și din dreapta se apropie una de alta.', s: { obiecte: [fig('f', poli('nepar', P_TRAPEZ, { fill: '#14b8a6', perechi: [[0, GALBEN], [2, GALBEN], [1, '#f87171'], [3, '#f87171']] }), 230, 190, 360), et('e1', 'sus și jos: paralele', 500, 150, '#fef3c7'), et('e2', 'stânga și dreapta: nu', 500, 230, '#fecaca')] } },
  { c: 'B', q: { text: 'Este această figură un paralelogram?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Laturile roșii s-ar întâlni deasupra figurii dacă le-am prelungi, deci nu sunt paralele. Paralelogramul are nevoie de ambele perechi de laturi opuse paralele.', rau: 'Prelungește în gând laturile roșii: s-ar întâlni deasupra figurii. Doar o pereche este paralelă, iar paralelogramul are nevoie de ambele.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: diametrul trebuie să treacă prin centru. Segmentul roșu unește două puncte ale cercului, dar nu trece prin centru, deci nu este diametru. Este mai scurt: diametrul este cel mai lung segment care unește două puncte ale cercului.', s: { obiecte: [C('c', { diam: true, coarda: true }), et('e1', 'AB: diametru', 500, 150, '#bfdbfe'), et('e2', 'roșu: nu e diametru', 500, 230, '#fecaca')] } },
  { c: 'B', q: { text: 'Câte diametre are un cerc?', var: ['nenumărate', 'unul singur', 'două'], corect: 'nenumărate', bine: 'Corect! Prin centru putem trage oricâte segmente de la un capăt la altul al cercului. Toate sunt diametre și toate sunt egale.', rau: 'Prin centru trec oricâte segmente care unesc două puncte ale cercului. Un cerc are nenumărate diametre, toate egale.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o figură fragmentată: un dreptunghi cu ambele diagonale, adică segmentele care unesc vârfurile opuse. Numărăm cu metodă: întâi triunghiurile mici, apoi triunghiurile făcute din câte două triunghiuri mici.', s: { obiecte: [{ k: 'f', img: DIAG, x: 312, y: 180, m: 420, h: 280 }] } },
  { c: 'B', q: { text: 'Câte triunghiuri sunt în desen, cu totul?', var: [8, 4, 6], corect: 8, bine: 'Bravo! Patru triunghiuri mici. Apoi, fiecare diagonală taie dreptunghiul în două triunghiuri mari: încă patru. În total, opt.', rau: 'Sunt patru triunghiuri mici. Fiecare diagonală taie dreptunghiul în două triunghiuri mari, deci mai sunt patru. În total, opt.' } },
  { c: 'B', poza: 'arata', t: 'Acesta este Cifobot, desenat numai din figuri. Pălăria e un triunghi, capul un pătrat, ochii sunt cercuri, corpul e un dreptunghi, nasturii sunt romburi, iar picioarele sunt paralelograme.', s: { obiecte: [{ k: 'f', img: ROBOT, x: 230, y: 200, m: 300, h: 375 }, et('e1', 'triunghi, pătrat, cercuri', 500, 130, '#e9d5ff', 20), et('e2', 'dreptunghi, romburi', 500, 200, '#e9d5ff', 20), et('e3', 'paralelograme', 500, 270, '#e9d5ff', 20)] } },
  { c: 'B', q: { text: 'Câte figuri din Cifobot au laturile opuse paralele?', var: [6, 2, 4], corect: 6, bine: 'Corect! Pătratul, dreptunghiul, cele două romburi și cele două paralelograme: șase. Toate sunt paralelograme.', rau: 'Nu le uita pe cele speciale! Pătratul, dreptunghiul și romburile au și ele laturile opuse paralele. Cu cele două picioare, sunt șase.' } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit și eu figuri acasă! Roata bicicletei are un centru, iar spițele sunt ca niște raze. Pe ușa dulapului e un dreptunghi, iar faianța din baie are romburi.', s: { obiecte: [{ k: 'bic', e: '🚲', m: 110, x: 312, y: 170 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte patrulaterele și cercul.', s: { obiecte: [], card: { titlu: '⭐ Poligoanele și cercul', randuri: ['Paralelogramul are laturile opuse paralele și egale.', 'Dreptunghiul este paralelogramul cu unghiuri drepte.', 'Rombul este paralelogramul cu toate laturile egale.', 'Pătratul este și dreptunghi, și romb.', 'Diametrul trece prin centru și este de două ori raza.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Paralelogramul are laturile opuse paralele și egale. Dreptunghiul are în plus unghiuri drepte, rombul are laturi egale. Diametrul este de două ori raza.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Patrulaterul cu laturile opuse paralele se numește…', 'Cum se numește patrulaterul cu laturile opuse paralele?', 'paralelogram', ['triunghi', 'cerc']),
    b('Raza unui cerc are 5 cm. Cât are diametrul?', 'Raza unui cerc are cinci centimetri. Cât are diametrul?', '10 cm', ['5 cm', '15 cm'], 'Diametrul este format din două raze.'),
    b('În patrulaterul ABCD, ce latură este opusă laturii BC?', 'În patrulaterul A B C D, ce latură este opusă laturii B C?', 'D A', ['A B', 'C D'], 'Latura opusă nu atinge niciun capăt al laturii B C.'),
    // mediu
    e('Un paralelogram are laturile de 7 cm și 4 cm. Cât are latura opusă celei de 7 cm?', 'Un paralelogram are laturile de șapte centimetri și de patru centimetri. Cât are latura opusă celei de șapte centimetri?', '7 cm', ['4 cm', '11 cm'], 'Laturile opuse ale unui paralelogram sunt egale.'),
    e('Vrei un cerc cu diametrul de 10 cm. La cât deschizi compasul?', 'Vrei un cerc cu diametrul de zece centimetri. La cât deschizi compasul?', '5 cm', ['10 cm', '20 cm'], 'Compasul se deschide cât raza, adică jumătate din diametru.'),
    e('Adevărat sau fals: orice romb este pătrat.', 'Adevărat sau fals? Orice romb este un pătrat.', 'fals', ['adevărat'], 'Un romb poate avea unghiuri care nu sunt drepte.'),
    // de gândire
    e('Un pătrat mare e împărțit în 3 × 3 pătrate mici. Câte pătrate sunt cu totul?', 'Un pătrat mare este împărțit în trei rânduri a câte trei pătrate mici. Câte pătrate sunt în desen, cu totul?', 14, [9, 10, 13], 'Numără: pătratele mici, apoi pătratele făcute din doi pe doi, apoi pătratul mare.'),
    e('Pătrat, romb, triunghi, dreptunghi, cerc: câte sunt paralelograme?', 'Avem un pătrat, un romb, un triunghi, un dreptunghi și un cerc. Câte dintre ele sunt paralelograme?', 3, [1, 4], 'Caută figurile cu laturile opuse paralele.'),
  ];
}
