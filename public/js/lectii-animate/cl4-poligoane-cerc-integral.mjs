// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre poligoane și cerc – ce știm deja (poligonul: figură
// închisă din segmente; laturi, vârfuri, unghiuri; numele după numărul laturilor: triunghi, patrulater, pentagon, hexagon;
// cercul nu este poligon); triunghiul (fără laturi opuse; echilateral, isoscel, cu laturi diferite); patrulaterul (laturi
// vecine și opuse), dreptunghiul și pătratul; paralelogramul și rombul (laturile opuse paralele și egale, unghiurile opuse
// egale; familia paralelogramelor: pătratul este și dreptunghi, și romb); cercul (centrul, raza = deschiderea compasului,
// diametrul = de două ori raza, interiorul cercului); figuri ascunse în desene fragmentate (numărare cu metodă); capcane;
// sortarea figurilor și un robot desenat din figuri. Programa: poligoane (pătrat, dreptunghi, romb, paralelogram, triunghi);
// cerc; identificarea numărului de forme dintr-un desen dat sau dintr-o figură „fragmentată”.
// Variantele De bază și Completă: cl4-poligoane-cerc(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-poligoane-cerc-integral', baza: 'cl4-poligoane-cerc', titlu: 'Poligoane și cercul: romb, paralelogram, rază, diametru', icon: '🔷', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-poligoane-cerc'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Triunghiul', 'Dreptunghiul și pătratul', 'Paralelogramul și rombul', 'Cercul', 'Figuri ascunse', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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

// poligoane regulate (pentagon, hexagon), în cutia de 240 × 180
const regulat = (n, r, cy = 92, rot = -90) => Array.from({ length: n }, (_, i) => { const a = ((rot + (360 * i) / n) * Math.PI) / 180; return [120 + r * Math.cos(a), cy + r * Math.sin(a)]; });
const P_PENT = regulat(5, 80, 98), P_HEX = regulat(6, 84, 90, 0);
// triunghiuri după laturi: echilateral, isoscel, cu toate laturile diferite
const P_ECH = [[40, 160], [200, 160], [120, 21.4]], P_ISO = [[70, 160], [170, 160], [120, 15]], P_OAR = [[20, 160], [220, 160], [70, 60]];
// un triunghi tăiat de două segmente din vârful de sus și un pătrat împărțit în patru pătrate mici
const TRI3 = svg('<polygon class="triunghi" points="120,20 15,170 225,170" fill="#a855f7" fill-opacity=".4" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/><path d="M120 20 L85 170 M120 20 L155 170" stroke="#fff8dc" stroke-width="4"/>', 240, 190);
const GRILA = svg('<polygon class="patrat" points="20,20 180,20 180,180 20,180" fill="#3b82f6" fill-opacity=".4" stroke="#fff8dc" stroke-width="4"/><path d="M100 20 V180 M20 100 H180" stroke="#fff8dc" stroke-width="4"/>', 200, 200);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre poligoane și cerc: triunghiul, dreptunghiul, pătratul, paralelogramul, rombul, apoi raza și diametrul cercului. La final căutăm figuri ascunse în desene.', s: { obiecte: [{ k: 'ic', e: '🔷', m: 120, x: 230, y: 170 }, { k: 'ic2', e: '⭕', m: 110, x: 400, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pătratul, dreptunghiul și triunghiul le știu. Dar prin ce se deosebesc rombul și paralelogramul? Și ce este diametrul?' },
  { c: 'B', poza: 'bucuros', t: 'Le afli pe toate azi. Întâi, să ne amintim ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Un poligon este o figură închisă, formată numai din segmente, numite laturi. Două laturi vecine se întâlnesc într-un vârf, unde formează un unghi. Un poligon are tot atâtea laturi, vârfuri și unghiuri.', s: { obiecte: [fig('f', poli('nepar', P_ORICE, { fill: '#64748b', litere: 'ABCD', unghiuri: true }), 200, 190, 340), et('e1', '4 laturi', 490, 110), et('e2', '4 vârfuri', 490, 180), et('e3', '4 unghiuri', 490, 250, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Poligoanele se numesc după numărul laturilor: triunghiul are trei, patrulaterul patru, pentagonul cinci, iar hexagonul șase. Cercul nu este poligon: el este o linie curbă, nu are laturi drepte.', s: { obiecte: [fig('a', poli('triunghi', P_TRI, { fill: '#a855f7' }), 80, 130, 140), fig('b', poli('nepar', P_ORICE, { fill: '#64748b' }), 235, 130, 140), fig('c', poli('pentagon', P_PENT, { fill: '#22c55e' }), 390, 130, 140), fig('d', poli('hexagon', P_HEX, { fill: '#14b8a6' }), 545, 130, 140), et('e1', 'triunghi', 80, 225, '#fffbea', 18), et('e2', 'patrulater', 235, 225, '#fffbea', 18), et('e3', 'pentagon', 390, 225, '#fffbea', 18), et('e4', 'hexagon', 545, 225, '#fffbea', 18), et('e5', 'cercul: linie curbă, nu poligon', 312, 310, '#fecaca', 20)] } },
  { c: 'B', q: { text: 'Câte laturi are un pentagon?', var: [5, 6, 4], corect: 5, bine: 'Corect! Pentagonul are cinci laturi, cinci vârfuri și cinci unghiuri.', rau: 'Pentagonul are cinci laturi. Hexagonul are șase, iar patrulaterul patru.' } },
  { c: 'B', q: { text: 'Este cercul un poligon?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Cercul este o linie curbă. Poligonul este format numai din segmente.', rau: 'Poligonul are laturi drepte, adică segmente. Cercul este o linie curbă, deci nu este poligon.' } },

  // Triunghiul
  { cap: 2, c: 'B', poza: 'arata', t: 'Triunghiul are trei laturi, trei vârfuri și trei unghiuri. El nu are laturi opuse: fiecare latură le atinge pe celelalte două. De aceea triunghiul nu are laturi paralele.', s: { obiecte: [fig('f', poli('triunghi', P_TRI, { fill: '#a855f7', litere: 'ABC', unghiuri: true }), 200, 190, 340), et('e1', '3 laturi, 3 vârfuri', 490, 140, '#e9d5ff', 20), et('e2', 'fără laturi opuse', 490, 220, '#fecaca', 20)] } },
  { c: 'B', poza: 'arata', t: 'Triunghiurile se deosebesc și după laturi. Cel cu toate laturile egale se numește echilateral. Cel cu două laturi egale se numește isoscel. Altele au toate laturile diferite.', s: { obiecte: [fig('a', poli('echilateral', P_ECH, { fill: '#a855f7', cote: [[0, '4 cm'], [1, '4 cm'], [2, '4 cm']] }), 110, 160, 190), fig('b', poli('isoscel', P_ISO, { fill: '#22c55e', cote: [[1, '5 cm'], [2, '5 cm']] }), 312, 160, 190), fig('c', poli('oarecare', P_OAR, { fill: '#3b82f6' }), 514, 160, 190), et('e1', 'echilateral', 110, 290, '#e9d5ff', 20), et('e2', 'isoscel', 312, 290, '#bbf7d0', 20), et('e3', 'laturi diferite', 514, 290, '#bfdbfe', 20)] } },
  { c: 'B', q: { text: 'Cum se numește triunghiul cu toate laturile egale?', var: ['echilateral', 'isoscel', 'dreptunghi'], corect: 'echilateral', bine: 'Corect! Echilateral înseamnă cu laturi egale: toate trei sunt la fel de lungi.', rau: 'Isoscelul are doar două laturi egale. Triunghiul cu toate cele trei laturi egale este echilateral.' } },

  // Dreptunghiul și pătratul
  { cap: 3, c: 'B', poza: 'arata', t: 'La un patrulater A B C D, două laturi cu un vârf comun sunt vecine, ca A B și B C. Două laturi care nu se ating sunt opuse, ca A B și C D. La fel, vârfurile A și C sunt opuse, ca și B și D.', s: { obiecte: [fig('f', poli('nepar', P_ORICE, { fill: '#64748b', litere: 'ABCD', perechi: OP }), 220, 190, 360), et('e1', 'vecine: AB și BC', 500, 110), et('e2', 'opuse: AB și CD', 500, 180, '#fef3c7'), et('e3', 'opuse: BC și DA', 500, 250, '#fbcfe8')] } },
  { c: 'B', q: { text: 'În patrulaterul ABCD, ce latură este opusă laturii AD?', rostit: 'În patrulaterul A B C D, ce latură este opusă laturii A D?', var: ['B C', 'A B', 'C D'], corect: 'B C', bine: 'Corect! Latura B C nu atinge nici vârful A, nici vârful D. Ea este opusă laturii A D.', rau: 'Laturile A B și C D ating câte un capăt al laturii A D, deci sunt vecine cu ea. Opusă este B C.' } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are toate unghiurile drepte. Laturile lui opuse sunt paralele, adică nu se întâlnesc oricât le-am prelungi, și sunt egale: două lungimi și două lățimi.', s: { obiecte: [fig('f', poli('dreptunghi', P_DR, { fill: '#22c55e', perechi: OP, unghiuri: true, cote: [[0, '8 cm'], [2, '8 cm'], [1, '4 cm'], [3, '4 cm']] }), 195, 190, 360), et('e1', 'lungimea: 8 cm', 490, 110, '#fef3c7'), et('e2', 'lățimea: 4 cm', 490, 180, '#fbcfe8'), et('e3', '4 unghiuri drepte', 490, 250)] } },
  { c: 'B', poza: 'arata', t: 'Pătratul are și el toate unghiurile drepte și laturile opuse paralele, dar toate cele patru laturi sunt egale. Pătratul este un dreptunghi cu toate laturile egale.', s: { obiecte: [fig('f', poli('patrat', P_PATRAT, { fill: '#3b82f6', perechi: OP, unghiuri: true, cote: [[0, '5 cm'], [1, '5 cm'], [2, '5 cm'], [3, '5 cm']] }), 195, 190, 360), et('e1', '4 laturi egale', 490, 140), et('e2', '4 unghiuri drepte', 490, 220, '#fbcfe8')] } },
  { c: 'B', q: { text: 'Un dreptunghi are lungimea de 9 cm și lățimea de 3 cm. Cât are latura opusă lățimii?', rostit: 'Un dreptunghi are lungimea de nouă centimetri și lățimea de trei centimetri. Cât are latura opusă lățimii?', var: ['3 cm', '9 cm', '12 cm'], corect: '3 cm', bine: 'Bravo! Laturile opuse ale dreptunghiului sunt egale, deci și ea are trei centimetri.', rau: 'La dreptunghi, laturile opuse sunt egale. Latura opusă lățimii este tot o lățime: trei centimetri.' } },

  // Paralelogramul și rombul
  { cap: 4, c: 'B', poza: 'arata', t: 'Împingem dreptunghiul într-o parte, ca pe o ramă din bețe. Laturile opuse rămân paralele și egale, dar unghiurile nu mai sunt drepte. Această figură este paralelogramul. Unghiurile lui opuse sunt la fel de deschise: două ascuțite și două obtuze.', s: { obiecte: [fig('f', poli('paralelogram', P_PAR, { fill: '#f59e0b', perechi: OP, unghiuri: true, cote: [[0, '15 cm'], [2, '15 cm'], [1, '10 cm'], [3, '10 cm']] }), 195, 190, 360), et('e1', 'paralelogram', 490, 110, '#fde68a'), et('e2', 'opuse: paralele, egale', 490, 180, '#fef3c7', 20), et('e3', 'unghiuri opuse egale', 490, 250, '#fbcfe8', 20)] } },
  { c: 'B', q: { text: 'Câte perechi de laturi opuse paralele are un paralelogram?', var: [2, 1, 4], corect: 2, bine: 'Bravo! Un patrulater are două perechi de laturi opuse. La paralelogram, în fiecare pereche, laturile sunt paralele.', rau: 'Privește culorile: o pereche galbenă și una roz. Sunt două perechi de laturi opuse, iar fiecare pereche este paralelă.' } },
  { c: 'B', poza: 'arata', t: 'Rombul este paralelogramul cu toate laturile egale. Arată ca un pătrat împins într-o parte: laturile au rămas egale, dar unghiurile nu mai sunt drepte.', s: { obiecte: [fig('f', poli('romb', P_ROMB, { fill: '#ec4899', perechi: OP, unghiuri: true, cote: [[0, '5 cm'], [1, '5 cm'], [2, '5 cm'], [3, '5 cm']] }), 195, 190, 360), et('e1', 'romb', 490, 150, '#fbcfe8'), et('e2', '4 laturi egale', 490, 230)] } },
  { c: 'B', q: { text: 'O latură a unui romb are 6 cm. Cât au celelalte laturi?', rostit: 'O latură a unui romb are șase centimetri. Cât au celelalte laturi?', var: ['câte 6 cm', 'câte 3 cm', 'nu se poate ști'], corect: 'câte 6 cm', bine: 'Bravo! Rombul are toate laturile egale, deci fiecare are șase centimetri.', rau: 'Rombul are toate cele patru laturi egale. Dacă una are șase centimetri, toate au câte șase.' } },
  { c: 'B', poza: 'arata', t: 'Le așezăm ca într-o familie. Toate patrulaterele cu laturile opuse paralele sunt paralelograme. Dreptunghiul este paralelogramul cu unghiuri drepte. Rombul este paralelogramul cu laturi egale. Pătratul le are pe amândouă: este și dreptunghi, și romb.', s: { obiecte: [et('r1', 'paralelogram: laturile opuse paralele', 312, 60, '#fde68a'), et('r2', 'dreptunghi: + unghiuri drepte', 170, 150, '#bbf7d0', 20), et('r3', 'romb: + laturi egale', 470, 150, '#fbcfe8', 20), et('r4', 'pătrat: unghiuri drepte și laturi egale', 312, 240, '#bfdbfe', 20), et('r5', 'pătratul: și dreptunghi, și romb', 312, 320, '#e5e7eb', 20)] } },
  { c: 'B', q: { text: 'Adevărat sau fals: orice pătrat este romb.', rostit: 'Adevărat sau fals? Orice pătrat este un romb.', var: ['adevărat', 'fals'], corect: 'adevărat', bine: 'Corect! Pătratul are toate laturile egale și laturile opuse paralele, deci este un romb special, cu unghiuri drepte. Invers nu e adevărat.', rau: 'Rombul cere doar laturi egale și laturi opuse paralele. Pătratul le are pe amândouă, deci este un romb special.' } },
  { c: 'B', q: { text: 'Un patrulater are toate laturile egale, dar niciun unghi drept. Ce este?', rostit: 'Un patrulater are toate laturile egale, dar niciun unghi drept. Ce figură este?', var: ['romb', 'pătrat', 'dreptunghi'], corect: 'romb', bine: 'Bravo! Laturi egale fără unghiuri drepte: este un romb.', rau: 'Pătratul și dreptunghiul au unghiuri drepte, iar acesta nu are. Patrulaterul cu toate laturile egale este rombul.' }, s: { obiecte: [] } },

  // Cercul
  { cap: 5, c: 'B', poza: 'arata', t: 'Cercul îl desenăm cu compasul. Înfigem vârful compasului într-un punct, numit centru, și rotim creionul de jur împrejur. Toate punctele cercului sunt la aceeași depărtare de centru.', s: { obiecte: [C('c', { compas: true }), et('e1', 'centrul: O', 500, 150, '#fde68a'), et('e2', 'cu compasul', 500, 230)] } },
  { c: 'B', poza: 'arata', t: 'Segmentul care unește centrul cu un punct de pe cerc se numește rază. Deschiderea compasului este chiar raza. Un cerc are nenumărate raze, și toate sunt egale.', s: { obiecte: [C('c', { raze: [30, 100, 160, 220, 300] }), et('e1', 'raza: de la centru', 500, 150, '#fde68a', 20), et('e2', 'până la cerc', 500, 200, '#fde68a', 20), et('e3', 'toate egale', 500, 270, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'Diametrul este segmentul care unește două puncte ale cercului și trece prin centru. El e format din două raze, deci este de două ori mai lung decât raza. Diametrul împarte cercul în două jumătăți egale.', s: { obiecte: [C('c', { diam: true }), et('e1', 'AB: diametrul', 500, 120, '#bfdbfe'), et('e2', 'OA = OB = raza', 500, 190, '#fde68a'), et('e3', 'diametrul = 2 × raza', 500, 260, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'Atenție: cercul este doar linia curbă. Suprafața dinăuntrul lui se numește interiorul cercului. Centrul nu este pe cerc, ci în interiorul lui.', s: { obiecte: [C('c', { raze: [] }), et('e1', 'linia: cercul', 500, 150, '#fecaca'), et('e2', 'înăuntru: interiorul', 500, 230, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'Raza unui cerc are 4 cm. Cât are diametrul?', rostit: 'Raza unui cerc are patru centimetri. Cât are diametrul?', var: ['8 cm', '4 cm', '2 cm'], corect: '8 cm', bine: 'Corect! Diametrul este format din două raze: patru plus patru fac opt centimetri.', rau: 'Diametrul e de două ori raza. Două ori patru centimetri fac opt centimetri.' } },
  { c: 'B', q: { text: 'Vrei un cerc cu diametrul de 12 cm. La cât deschizi compasul?', rostit: 'Vrei să desenezi un cerc cu diametrul de doisprezece centimetri. La cât deschizi compasul?', var: ['6 cm', '12 cm', '24 cm'], corect: '6 cm', bine: 'Bravo! Deschiderea compasului este raza, iar raza este jumătate din diametru: șase centimetri.', rau: 'Compasul se deschide cât raza, nu cât diametrul. Raza este jumătate din doisprezece, adică șase centimetri.' } },

  // Figuri ascunse
  { cap: 6, c: 'B', poza: 'arata', t: 'Uneori figurile se ascund una în alta. Aici, un triunghi mare este tăiat de două segmente care pleacă din vârful de sus. Câte triunghiuri vezi?', s: { obiecte: [{ k: 'f', img: TRI3, x: 312, y: 180, m: 380, h: 301 }] } },
  { c: 'C', poza: 'gandeste', t: 'Văd trei triunghiuri mici, unul lângă altul. Sunt trei!' },
  { c: 'B', poza: 'arata', t: 'Mai sunt! Numărăm cu metodă. Întâi cele trei mici. Apoi lipim câte două vecine: încă două. Iar toate trei împreună formează triunghiul mare. Trei, plus două, plus unul: șase triunghiuri.', s: { creta: ['3 + 2 + 1 = 6'], cretaY: 330 } },
  { c: 'B', q: { text: 'Câte pătrate sunt în acest desen?', var: [5, 4, 9], corect: 5, bine: 'Corect! Patru pătrate mici și pătratul mare care le cuprinde: cinci. Două pătrate mici lipite fac un dreptunghi, nu un pătrat.', rau: 'Numără întâi pătratele mici: patru. Apoi caută pătratele mai mari: este unul singur, cel mare. În total, cinci.' }, s: { obiecte: [{ k: 'f', img: GRILA, x: 312, y: 180, m: 260, h: 260 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Încă un desen: un dreptunghi cu ambele diagonale, adică segmentele care unesc vârfurile opuse. Întâi numărăm triunghiurile mici, apoi pe cele făcute din câte două triunghiuri mici.', s: { obiecte: [{ k: 'f', img: DIAG, x: 312, y: 180, m: 420, h: 280 }] } },
  { c: 'B', q: { text: 'Câte triunghiuri sunt în desen, cu totul?', var: [8, 4, 6], corect: 8, bine: 'Bravo! Patru triunghiuri mici. Apoi fiecare diagonală taie dreptunghiul în două triunghiuri mari: încă patru. În total, opt.', rau: 'Sunt patru triunghiuri mici. Fiecare diagonală taie dreptunghiul în două triunghiuri mari, deci mai sunt patru. În total, opt.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: un pătrat așezat pe un vârf rămâne pătrat. Laturile lui sunt egale și unghiurile sunt drepte. Doar l-am rotit.', s: { obiecte: [{ k: 'f', img: poli('patrat', P_PE_VARF, { fill: '#facc15', unghiuri: true, w: 240, h: 190 }), x: 230, y: 195, m: 300, h: 238 }, et('e1', 'tot pătrat!', 500, 150, '#fde68a'), et('e2', '4 unghiuri drepte', 500, 230, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice patrulater are laturile opuse paralele. Aici, latura de sus și cea de jos sunt paralele, dar laturile din stânga și din dreapta se apropie una de alta.', s: { obiecte: [fig('f', poli('nepar', P_TRAPEZ, { fill: '#14b8a6', perechi: [[0, GALBEN], [2, GALBEN], [1, '#f87171'], [3, '#f87171']] }), 230, 190, 360), et('e1', 'sus și jos: paralele', 500, 150, '#fef3c7', 20), et('e2', 'stânga și dreapta: nu', 500, 230, '#fecaca', 20)] } },
  { c: 'B', q: { text: 'Este această figură un paralelogram?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Laturile roșii s-ar întâlni dacă le-am prelungi, deci nu sunt paralele. Paralelogramul are nevoie de ambele perechi de laturi opuse paralele.', rau: 'Prelungește în gând laturile roșii: s-ar întâlni deasupra figurii. Doar o pereche este paralelă, iar paralelogramul are nevoie de ambele.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: diametrul trebuie să treacă prin centru. Segmentul roșu unește două puncte ale cercului, dar nu trece prin centru, deci nu este diametru. Diametrul este cel mai lung segment care unește două puncte ale cercului.', s: { obiecte: [C('c', { diam: true, coarda: true }), et('e1', 'AB: diametru', 500, 150, '#bfdbfe'), et('e2', 'roșu: nu e diametru', 500, 230, '#fecaca', 20)] } },
  { c: 'B', q: { text: 'Câte diametre are un cerc?', var: ['nenumărate', 'unul singur', 'două'], corect: 'nenumărate', bine: 'Corect! Prin centru putem trage oricâte segmente de la un capăt la altul al cercului. Toate sunt diametre și toate sunt egale.', rau: 'Prin centru trec oricâte segmente care unesc două puncte ale cercului. Un cerc are nenumărate diametre, toate egale.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum sortăm figuri. Pe tablă sunt cinci figuri numerotate. Întâi le căutăm pe cele care au laturile opuse paralele.', s: { obiecte: CINCI } },
  { c: 'C', poza: 'gandeste', t: 'Figurile unu, doi, trei și patru au laturile opuse paralele, deci toate sunt paralelograme. Figura cinci este un triunghi: nu are laturi opuse.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Care au unghiuri drepte? Figurile unu și doi. Care au toate laturile egale? Figurile unu și trei. Figura unu apare în ambele grupe, pentru că ea este pătratul.', s: { obiecte: [...CINCI, et('g1', 'unghiuri drepte: 1 și 2', 180, 330, '#bbf7d0', 20), et('g2', 'laturi egale: 1 și 3', 450, 330, '#fbcfe8', 20)] } },
  { c: 'B', q: { text: 'Care figură are toate laturile egale, dar nu are unghiuri drepte?', var: ['figura 3', 'figura 1', 'figura 4'], corect: 'figura 3', bine: 'Corect! Figura trei este rombul: laturi egale, dar unghiurile nu sunt drepte.', rau: 'Figura unu are laturi egale, dar și unghiuri drepte: e pătratul. Figura patru nu are laturile egale. Răspunsul este figura trei, rombul.' } },
  { c: 'B', poza: 'arata', t: 'Acesta este Cifobot, desenat numai din figuri. Pălăria e un triunghi, capul un pătrat, ochii sunt cercuri, corpul e un dreptunghi, nasturii sunt romburi, iar picioarele sunt paralelograme.', s: { obiecte: [{ k: 'f', img: ROBOT, x: 230, y: 200, m: 300, h: 375 }, et('e1', 'triunghi, pătrat, cercuri', 500, 130, '#e9d5ff', 18), et('e2', 'dreptunghi, romburi', 500, 200, '#e9d5ff', 18), et('e3', 'paralelograme', 500, 270, '#e9d5ff', 18)] } },
  { c: 'B', q: { text: 'Câte figuri din Cifobot au laturile opuse paralele?', var: [6, 2, 4], corect: 6, bine: 'Corect! Pătratul, dreptunghiul, cele două romburi și cele două paralelograme: șase. Toate sunt paralelograme.', rau: 'Nu le uita pe cele speciale! Pătratul, dreptunghiul și romburile au și ele laturile opuse paralele. Cu cele două picioare, sunt șase.' } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit și eu figuri acasă! Roata bicicletei are un centru, iar spițele sunt ca niște raze. Ușa dulapului e un dreptunghi, iar pe faianță sunt romburi.', s: { obiecte: [{ k: 'bic', e: '🚲', m: 110, x: 312, y: 170 }] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Poligonul este o figură închisă din segmente: laturi, vârfuri, unghiuri.', 'Triunghiul are trei laturi și nu are laturi opuse.', 'Paralelogramul are laturile opuse paralele și egale.', 'Dreptunghiul este paralelogramul cu unghiuri drepte.', 'Rombul este paralelogramul cu toate laturile egale.', 'Pătratul este și dreptunghi, și romb.', 'Raza: de la centru la cerc. Diametrul trece prin centru și este de două ori raza.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Poligonul este o figură închisă formată numai din segmente (laturi). Are tot atâtea laturi, vârfuri și unghiuri: triunghi (3), patrulater (4), pentagon (5), hexagon (6).',
    'Triunghiul nu are laturi opuse. Echilateral: toate laturile egale; isoscel: două laturi egale.',
    'Paralelogramul are laturile opuse paralele și egale; unghiurile opuse sunt egale.',
    'Dreptunghiul este paralelogramul cu toate unghiurile drepte (2 lungimi, 2 lățimi).',
    'Rombul este paralelogramul cu toate laturile egale. Pătratul este și dreptunghi, și romb.',
    'Cercul: toate punctele lui sunt la aceeași distanță de centru. Raza unește centrul cu un punct al cercului (deschiderea compasului). Diametrul trece prin centru: diametrul = 2 × raza.',
    'În figurile fragmentate numărăm cu metodă: figurile mici, apoi cele din câte două, apoi figura mare.',
  ],
  cuvinte: [
    { cuvant: 'poligon', sens: 'figură închisă formată numai din segmente' },
    { cuvant: 'paralelogram', sens: 'patrulater cu laturile opuse paralele' },
    { cuvant: 'romb', sens: 'paralelogram cu toate laturile egale' },
    { cuvant: 'centru', sens: 'punctul aflat la aceeași distanță de toate punctele cercului' },
    { cuvant: 'rază', sens: 'segmentul de la centru până la cerc' },
    { cuvant: 'diametru', sens: 'segmentul care unește două puncte ale cercului și trece prin centru' },
  ],
  intrebari: [
    { q: 'Raza unui cerc are 6 cm. Cât are diametrul?', r: '12 cm' },
    { q: 'Ce figură este un paralelogram cu toate laturile egale?', r: 'rombul' },
    { q: 'Câte pătrate sunt într-un pătrat împărțit în 4 pătrate mici?', r: '5 (4 mici + 1 mare)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Paralelogramul are laturile opuse paralele și egale. Dreptunghiul are în plus unghiuri drepte, rombul are laturi egale. Diametrul este de două ori raza.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Patrulaterul cu laturile opuse paralele se numește…', 'Cum se numește patrulaterul cu laturile opuse paralele?', 'paralelogram', ['triunghi', 'cerc']),
    e('Câte laturi are un hexagon?', null, 6, [5, 8], 'Hexagonul are tot atâtea laturi câte vârfuri: numără-le.'),
    e('Raza unui cerc are 5 cm. Cât are diametrul?', 'Raza unui cerc are cinci centimetri. Cât are diametrul?', '10 cm', ['5 cm', '15 cm'], 'Diametrul este format din două raze.'),
    e('Cu ce instrument desenăm un cerc?', null, 'cu compasul', ['cu echerul', 'cu raportorul'], 'Instrumentul are un vârf care stă în centru.'),
    // mediu
    e('În patrulaterul ABCD, ce latură este opusă laturii BC?', 'În patrulaterul A B C D, ce latură este opusă laturii B C?', 'D A', ['A B', 'C D'], 'Latura opusă nu atinge niciun capăt al laturii B C.'),
    e('Un paralelogram are laturile de 7 cm și 4 cm. Cât are latura opusă celei de 7 cm?', 'Un paralelogram are laturile de șapte centimetri și de patru centimetri. Cât are latura opusă celei de șapte centimetri?', '7 cm', ['4 cm', '11 cm'], 'Laturile opuse ale unui paralelogram sunt egale.'),
    e('Vrei un cerc cu diametrul de 10 cm. La cât deschizi compasul?', 'Vrei un cerc cu diametrul de zece centimetri. La cât deschizi compasul?', '5 cm', ['10 cm', '20 cm'], 'Compasul se deschide cât raza, adică jumătate din diametru.'),
    e('Adevărat sau fals: orice romb este pătrat.', 'Adevărat sau fals? Orice romb este un pătrat.', 'fals', ['adevărat'], 'Un romb poate avea unghiuri care nu sunt drepte.'),
    e('Triunghiul cu două laturi egale se numește…', 'Cum se numește triunghiul cu două laturi egale?', 'isoscel', ['echilateral', 'romb'], 'Echilateralul are toate trei laturile egale.'),
    // de gândire
    e('Un triunghi este tăiat de 2 segmente din vârful de sus. Câte triunghiuri sunt cu totul?', 'Un triunghi este tăiat de două segmente care pleacă din vârful de sus. Câte triunghiuri sunt în desen, cu totul?', 6, [3, 5], 'Numără cele mici, apoi pe cele din câte două, apoi triunghiul mare.'),
    e('Un pătrat mare e împărțit în 3 × 3 pătrate mici. Câte pătrate sunt cu totul?', 'Un pătrat mare este împărțit în trei rânduri a câte trei pătrate mici. Câte pătrate sunt în desen, cu totul?', 14, [9, 10, 13], 'Numără: pătratele mici, apoi pătratele făcute din doi pe doi, apoi pătratul mare.'),
    e('Pătrat, romb, triunghi, dreptunghi, cerc: câte sunt paralelograme?', 'Avem un pătrat, un romb, un triunghi, un dreptunghi și un cerc. Câte dintre ele sunt paralelograme?', 3, [1, 4], 'Caută figurile cu laturile opuse paralele.'),
    e('Diametrul unui cerc are 18 cm. Cât are raza?', 'Diametrul unui cerc are optsprezece centimetri. Cât are raza?', '9 cm', ['36 cm', '18 cm'], 'Raza este jumătate din diametru.'),
  ];
}
