// Matematică, clasa a IV-a: Poligoane și cercul – laturile opuse ale unui patrulater, paralele și egale; paralelogramul,
// rombul, dreptunghiul și pătratul (cum se leagă între ele); triunghiul (fără laturi opuse); cercul desenat cu compasul:
// centrul, raza, diametrul (de două ori raza); numărarea figurilor dintr-o figură „fragmentată”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-poligoane-cerc', titlu: 'Poligoane și cercul: romb, paralelogram, rază, diametru', icon: '🔷', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-poligoane-cerc'] };
export const CAPITOLE = ['Pornim', 'Patrulaterele', 'Cercul', 'Figuri ascunse', 'Regula'];

const svg = (corp, w, h, pad = 0) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${(-pad * h) / w} ${w + 2 * pad} ${h + (2 * pad * h) / w}">${corp}</svg>`)}`;
const n1 = (v) => +v.toFixed(1);
const txt = (x, y, s, c = '#fde68a', m = 18) => `<text x="${n1(x)}" y="${n1(y + 6)}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
const GALBEN = '#fde68a', ROZ = '#f472b6';
// un poligon; clasa = numele figurii (un script verifică laturile și unghiurile); litere = numele vârfurilor;
// perechi = [[indicele laturii, culoare]] (latura i unește vârful i cu vârful i + 1); cote = [[indicele laturii, text]]
const poli = (cls, pts, { fill = '#3b82f6', litere = '', perechi = [], cote = [], w = 240, h = 180 } = {}) => {
  const n = pts.length, cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n;
  let s = `<polygon class="${cls}" points="${pts.map((p) => p.map(n1).join(',')).join(' ')}" fill="${fill}" fill-opacity=".4" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/>`;
  for (const [i, c] of perechi) { const [a, b] = [pts[i], pts[(i + 1) % n]]; s += `<path d="M${n1(a[0])} ${n1(a[1])} L${n1(b[0])} ${n1(b[1])}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`; }
  for (const [i, t] of cote) {
    const [a, b] = [pts[i], pts[(i + 1) % n]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(mx - cx, my - cy) || 1;
    s += txt(mx + ((mx - cx) / d) * 28, my + ((my - cy) / d) * 22, t, '#fff8dc', 16);
  }
  [...litere].forEach((l, i) => { const [x, y] = pts[i], d = Math.hypot(x - cx, y - cy); s += txt(x + ((x - cx) / d) * 16, y + ((y - cy) / d) * 16, l); });
  return svg(s, w, h, 24);
};
// figurile (toate în cutii de 240 × 180)
const P_PATRAT = [[60, 30], [180, 30], [180, 150], [60, 150]]; // latura 120
const P_DR = [[40, 50], [200, 50], [200, 130], [40, 130]]; // 160 × 80
const P_PAR = [[15, 145], [165, 145], [215, 58.4], [65, 58.4]]; // laturile 150 și 100, unghi de 60 de grade
const P_ROMB = [[35, 140], [145, 140], [200, 44.7], [90, 44.7]]; // toate laturile 110, unghi de 60 de grade
const P_TRI = [[25, 150], [215, 150], [85, 25]];
// ordinea vârfurilor la litere: A jos-stânga, B jos-dreapta, C sus-dreapta, D sus-stânga
const jos = (pts) => [pts[3], pts[2], pts[1], pts[0]]; // pătratul și dreptunghiul încep de sus; le rescriem de jos
const F = {
  patrat: (o) => poli('patrat', jos(P_PATRAT), { fill: '#3b82f6', ...o }),
  dr: (o) => poli('dreptunghi', jos(P_DR), { fill: '#22c55e', ...o }),
  par: (o) => poli('paralelogram', P_PAR, { fill: '#f59e0b', ...o }),
  romb: (o) => poli('romb', P_ROMB, { fill: '#ec4899', ...o }),
  tri: (o) => poli('triunghi', P_TRI, { fill: '#a855f7', ...o }),
};
const OP = [[0, GALBEN], [2, GALBEN], [1, ROZ], [3, ROZ]]; // laturile opuse, colorate pe perechi
const fig = (k, img, x = 312, y = 190, m = 340) => ({ k, img, x, y, m, h: Math.round((m * 180) / 240) });
// cercul: centrul O(120, 150), raza 80; raze = unghiurile razelor desenate; diam = diametrul orizontal AB; compas = compasul pe cerc
const cerc = ({ raze = [], diam = false, compas = false, litere = true } = {}) => {
  const O = [120, 150], r = 80, R = Math.PI / 180, p = (a) => [O[0] + r * Math.cos(a * R), O[1] - r * Math.sin(a * R)];
  let s = `<circle class="cerc" cx="120" cy="150" r="80" fill="#ef4444" fill-opacity=".3" stroke="#fff8dc" stroke-width="4"/>`;
  for (const a of raze) { const [x, y] = p(a); s += `<line class="raza" x1="120" y1="150" x2="${n1(x)}" y2="${n1(y)}" stroke="${GALBEN}" stroke-width="4" stroke-linecap="round"/>`; }
  if (diam) s += `<line class="diametru" x1="40" y1="150" x2="200" y2="150" stroke="#60a5fa" stroke-width="5" stroke-linecap="round"/>${txt(26, 150, 'A')}${txt(214, 150, 'B')}<circle cx="40" cy="150" r="5" fill="#60a5fa"/><circle cx="200" cy="150" r="5" fill="#60a5fa"/>`;
  if (compas) s += '<path d="M120 150 L150 42 L200 150" fill="none" stroke="#cbd5e1" stroke-width="6" stroke-linejoin="round"/><rect x="143" y="22" width="14" height="22" rx="4" fill="#94a3b8"/><path d="M194 136 L200 150 L206 136 Z" fill="#facc15"/>';
  s += `<circle cx="120" cy="150" r="6" fill="${GALBEN}"/>`;
  if (litere) s += txt(diam ? 120 : 106, diam ? 172 : 168, 'O');
  return svg(s, 240, 250);
};
const C = (k, o, x = 230, y = 200, m = 300) => ({ k, img: cerc(o), x, y, m, h: Math.round((m * 250) / 240) });
// triunghiul mare, tăiat de două segmente care pleacă din vârful de sus
const TRI3 = svg(`<polygon class="triunghi" points="120,20 15,170 225,170" fill="#a855f7" fill-opacity=".4" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/><path d="M120 20 L85 170 M120 20 L155 170" stroke="#fff8dc" stroke-width="4"/>`, 240, 190);
// un pătrat mare împărțit în 2 × 2 pătrate mici
const GRILA = svg('<polygon class="patrat" points="20,20 180,20 180,180 20,180" fill="#3b82f6" fill-opacity=".4" stroke="#fff8dc" stroke-width="4"/><path d="M100 20 V180 M20 100 H180" stroke="#fff8dc" stroke-width="4"/>', 200, 200);
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Pătratul, dreptunghiul și triunghiul îți sunt prieteni vechi. Azi cunoaștem încă două patrulatere, rombul și paralelogramul, și aflăm mai multe despre cerc.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că orice poligon are laturi, vârfuri și unghiuri. Ce mai poate fi nou la un patrulater?', s: { obiecte: [fig('f1', F.patrat(), 120, 150, 200), fig('f2', F.dr(), 312, 150, 200), fig('f3', F.tri(), 504, 150, 200), et('e1', 'pătrat', 120, 260), et('e2', 'dreptunghi', 312, 260), et('e3', 'triunghi', 504, 260)] } },

  // Patrulaterele
  { cap: 1, c: 'B', poza: 'arata', t: 'Ceva nou sunt laturile opuse. La un patrulater, două laturi care nu se ating sunt opuse. În pătratul A B C D, latura A B este opusă laturii D C, iar latura A D este opusă laturii B C.', s: { obiecte: [fig('f1', F.patrat({ litere: 'ABCD', perechi: OP }), 220, 190, 360), et('e1', 'AB și DC: opuse', 500, 150, '#fef3c7'), et('e2', 'AD și BC: opuse', 500, 230, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'La dreptunghi, laturile opuse sunt paralele: merg una lângă alta, ca șinele de tren, și nu se întâlnesc oricât le-am prelungi. În plus, laturile opuse sunt egale.', s: { obiecte: [fig('f2', F.dr({ perechi: OP, cote: [[0, '8 cm'], [2, '8 cm'], [1, '4 cm'], [3, '4 cm']] }), 220, 190, 380), et('e1', 'opuse: paralele', 510, 150, '#fef3c7'), et('e2', 'opuse: egale', 510, 230, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Acum împingem dreptunghiul într-o parte, ca pe o ramă din bețe. Laturile opuse rămân paralele și egale, dar unghiurile nu mai sunt drepte: două sunt ascuțite și două sunt obtuze. Această figură se numește paralelogram.', s: { obiecte: [fig('f2', F.par({ perechi: OP, cote: [[0, '15 cm'], [2, '15 cm'], [1, '10 cm'], [3, '10 cm']] }), 220, 190, 380), et('e1', 'paralelogram', 510, 150, '#fde68a'), et('e2', 'fără unghiuri drepte', 510, 230)] } },
  { c: 'B', q: { text: 'Câte perechi de laturi opuse paralele are un paralelogram?', var: [2, 1, 4], corect: 2, bine: 'Bravo! Un patrulater are două perechi de laturi opuse. La paralelogram, în fiecare pereche, laturile sunt paralele.', rau: 'Privește culorile: o pereche galbenă și una roz. Sunt două perechi de laturi opuse, iar fiecare pereche este paralelă.' } },
  { c: 'B', poza: 'arata', t: 'Dacă un paralelogram are toate cele patru laturi egale, el se numește romb. Rombul seamănă cu un pătrat împins într-o parte: laturile au rămas egale, dar unghiurile nu mai sunt drepte.', s: { obiecte: [fig('f2', F.romb({ perechi: OP, cote: [[0, '4 cm'], [1, '4 cm'], [2, '4 cm'], [3, '4 cm']] }), 220, 190, 380), et('e1', 'romb', 510, 150, '#fbcfe8'), et('e2', 'toate laturile egale', 510, 230)] } },
  { c: 'B', poza: 'arata', t: 'Le punem în ordine. Toate patru au laturile opuse paralele, deci toate sunt paralelograme. Dreptunghiul are, în plus, unghiurile drepte. Rombul are, în plus, laturile egale. Pătratul le are pe amândouă, așa că este și dreptunghi, și romb.', s: { obiecte: [et('r1', 'paralelogram: laturile opuse paralele', 312, 70, '#fde68a'), et('r2', '+ unghiuri drepte = dreptunghi', 312, 150, '#bbf7d0'), et('r3', '+ toate laturile egale = romb', 312, 220, '#fbcfe8'), et('r4', 'și una, și alta = pătrat', 312, 300, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Ce figură este aceasta?', var: ['paralelogram', 'romb', 'dreptunghi'], corect: 'paralelogram', bine: 'Corect! Laturile opuse sunt paralele, dar nu toate laturile sunt egale și nu are unghiuri drepte. Este un paralelogram.', rau: 'Nu are unghiuri drepte, deci nu e dreptunghi. Laturile lungi și cele scurte nu sunt egale, deci nu e romb. Este un paralelogram.' }, s: { obiecte: [fig('f2', poli('paralelogram', [[20, 150], [140, 150], [220, 40], [100, 40]], { fill: '#14b8a6' }), 312, 190, 360)] } },
  { c: 'B', q: { text: 'Un patrulater are toate laturile egale, dar niciun unghi drept. Ce este?', rostit: 'Un patrulater are toate laturile egale, dar niciun unghi drept. Ce figură este?', var: ['romb', 'pătrat', 'dreptunghi'], corect: 'romb', bine: 'Bravo! Laturi egale fără unghiuri drepte: este un romb.', rau: 'Pătratul are unghiuri drepte, iar acesta nu are. Patrulaterul cu toate laturile egale și fără unghiuri drepte este rombul.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Și triunghiul? El are trei laturi, trei vârfuri și trei unghiuri, dar nu are laturi opuse: fiecare latură le atinge pe celelalte două. De aceea triunghiul nu este paralelogram.', s: { obiecte: [fig('f3', F.tri({ litere: 'ABC' }), 220, 190, 360), et('e1', '3 laturi, 3 vârfuri', 500, 150, '#e9d5ff'), et('e2', 'fără laturi opuse', 500, 230)] } },

  // Cercul
  { cap: 2, c: 'B', poza: 'arata', t: 'Cercul îl desenăm cu compasul. Înfigem vârful compasului într-un punct, numit centru, și rotim creionul de jur împrejur. Toate punctele cercului sunt la aceeași depărtare de centru.', s: { obiecte: [C('c', { compas: true }), et('e1', 'centrul: O', 500, 170, '#fde68a'), et('e2', 'desenat cu compasul', 500, 240)] } },
  { c: 'B', poza: 'arata', t: 'Segmentul care unește centrul cu un punct de pe cerc se numește rază. Deschiderea compasului este chiar raza. Un cerc are nenumărate raze, și toate sunt egale.', s: { obiecte: [C('c', { raze: [20, 100, 170, 280, 340] }), et('e1', 'raza: de la centru', 500, 170, '#fde68a'), et('e2', 'până la cerc', 500, 215, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Segmentul care unește două puncte ale cercului și trece prin centru se numește diametru. El e format din două raze puse cap la cap, deci diametrul este de două ori mai lung decât raza.', s: { obiecte: [C('c', { diam: true }), et('e1', 'AB: diametrul', 500, 130, '#bfdbfe'), et('e2', 'OA și OB: raze', 500, 200, '#fde68a'), et('e3', 'diametrul = 2 × raza', 500, 270, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Raza unui cerc are 4 cm. Cât are diametrul?', rostit: 'Raza unui cerc are patru centimetri. Cât are diametrul?', var: ['8 cm', '4 cm', '2 cm'], corect: '8 cm', bine: 'Corect! Diametrul este format din două raze: patru plus patru fac opt centimetri.', rau: 'Diametrul e de două ori raza. Două ori patru centimetri fac opt centimetri.' } },
  { c: 'B', q: { text: 'Diametrul unui cerc are 10 cm. Cât are raza?', rostit: 'Diametrul unui cerc are zece centimetri. Cât are raza?', var: ['5 cm', '20 cm', '10 cm'], corect: '5 cm', bine: 'Bravo! Raza este jumătate din diametru: zece împărțit la doi fac cinci centimetri.', rau: 'Raza este jumătate din diametru. Jumătate din zece centimetri înseamnă cinci centimetri.' } },

  // Figuri ascunse
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori figurile se ascund una în alta. Aici, un triunghi mare este tăiat de două segmente care pleacă din vârful de sus. Câte triunghiuri vezi?', s: { obiecte: [{ k: 'f', img: TRI3, x: 312, y: 190, m: 360, h: 285 }] } },
  { c: 'C', poza: 'gandeste', t: 'Văd trei triunghiuri mici, unul lângă altul. Sunt trei!' },
  { c: 'B', poza: 'arata', t: 'Bine, dar mai sunt! Lipim câte două triunghiuri vecine și obținem încă două. Iar toate trei împreună formează triunghiul mare. Socotim: trei, plus două, plus unul, adică șase triunghiuri.', s: { obiecte: [{ k: 'f', img: TRI3, x: 210, y: 165, m: 300, h: 238 }, et('e1', 'mici: 3', 500, 90, '#e9d5ff'), et('e2', 'din câte 2: 2', 500, 155, '#e9d5ff'), et('e3', 'din câte 3: 1', 500, 220, '#e9d5ff')], creta: ['3 + 2 + 1 = 6 triunghiuri'], cretaY: 300 } },
  { c: 'B', q: { text: 'Câte pătrate sunt în acest desen?', var: [5, 4, 9], corect: 5, bine: 'Corect! Sunt patru pătrate mici și pătratul mare care le cuprinde: cinci. Două pătrate mici lipite fac un dreptunghi, nu un pătrat.', rau: 'Numără întâi pătratele mici: patru. Apoi caută pătratele mai mari: este unul singur, cel mare. În total, cinci.' }, s: { obiecte: [{ k: 'f', img: GRILA, x: 312, y: 190, m: 290, h: 290 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Acum văd figuri peste tot! Tabla de șah e plină de pătrate, iar spițele roții de bicicletă sunt ca niște raze care pleacă din centru.', s: { obiecte: [{ k: 'sah', e: '♟️', m: 90, x: 200, y: 170 }, { k: 'bic', e: '🚲', m: 110, x: 430, y: 170 }] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte patrulaterele și cercul.', s: { obiecte: [], card: { titlu: '⭐ Poligoanele și cercul', randuri: ['Paralelogramul are laturile opuse paralele și egale.', 'Dreptunghiul este un paralelogram cu unghiuri drepte.', 'Rombul este un paralelogram cu toate laturile egale.', 'Pătratul este și dreptunghi, și romb.', 'Diametrul cercului este de două ori raza.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Paralelogramul are laturile opuse paralele. Rombul are toate laturile egale, dreptunghiul are unghiuri drepte. Diametrul este de două ori raza.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte perechi de laturi opuse are un patrulater?', null, 2, [1, 4], 'Laturile opuse nu se ating. Caută-le două câte două.'),
    e('Ce figură are toate laturile egale și toate unghiurile drepte?', null, 'pătratul', ['rombul', 'paralelogramul'], 'Rombul are laturile egale, dar unghiurile lui nu sunt neapărat drepte.'),
    e('Un patrulater are toate laturile egale și niciun unghi drept. Este un…', 'Un patrulater are toate laturile egale și niciun unghi drept. Ce figură este?', 'romb', ['dreptunghi', 'pătrat']),
    e('Raza unui cerc are 6 cm. Cât are diametrul?', 'Raza unui cerc are șase centimetri. Cât are diametrul?', '12 cm', ['3 cm', '6 cm'], 'Diametrul este format din două raze.'),
    e('Diametrul unui cerc are 14 cm. Cât are raza?', 'Diametrul unui cerc are paisprezece centimetri. Cât are raza?', '7 cm', ['28 cm', '14 cm'], 'Raza este jumătate din diametru.'),
    e('Un triunghi e tăiat de un segment din vârful de sus până la bază. Câte triunghiuri sunt în desen?', 'Un triunghi este tăiat de un segment care pleacă din vârful de sus până la bază. Câte triunghiuri sunt în desen, cu totul?', 3, [2, 4], 'Numără cele două triunghiuri mici, apoi nu uita de triunghiul mare.'),
  ];
}
