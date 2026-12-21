// Matematică, clasa a IV-a (varianta Integrală): Perimetrul poligoanelor – toată lecția de la școală, spusă concis.
// Ce știm deja: poligonul (linie frântă închisă; laturi, vârfuri; cercul nu e poligon), numele după numărul laturilor,
// unitățile de lungime și instrumentele, dreptunghiul și pătratul. Perimetrul: suma lungimilor laturilor de pe contur, notat
// P, exprimat în unități de lungime; măsurăm cu rigla și adunăm; liniile din interior nu intră. Formulele: dreptunghi
// (2 × L + 2 × l și 2 × (L + l), semiperimetrul), pătrat și romb (4 × l), triunghi oarecare, isoscel, echilateral,
// paralelogram, poligoane cu toate laturile egale (numărul laturilor × latura). Latura necunoscută (pătrat, dreptunghi cu
// probă, triunghi isoscel și oarecare). Perimetrul pe rețea. Capcane (unități diferite, scăderea fără semiperimetru,
// perimetre egale la figuri diferite). Aplicații: ture pe teren, gard cu poartă și preț. Profesor: Cifo.
// Variantele De bază și Completă: cl4-perimetrul(-complet).
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-perimetrul-integral', baza: 'cl4-perimetrul', titlu: 'Perimetrul poligoanelor', icon: '📏', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-perimetrul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este perimetrul', 'Dreptunghiul și pătratul', 'Triunghiul și alte poligoane', 'Latura necunoscută', 'Perimetrul pe rețea', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const R = (n) => Math.round(n * 100) / 100;
const inauntru = ([x, y], P) => {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const text = (x, y, s, c = '#fff') => `<text x="${R(x)}" y="${R(y)}" font-size="20" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
// Un poligon desenat la scară (o unitate = u pixeli). et[i] = eticheta laturii de la vârful i la următorul ('' = fără);
// val[i] = lungimea adevărată când eticheta e „?”; retea = pătrățele de câte o unitate dedesubt; extra(T) = desen în plus;
// muta[i] = [dx, dy]: eticheta laturii i, mutată puțin (la colțurile intrânde).
const POLIGON = (vf, et, { u = 10, f = '#22c55e', val = {}, px = 76, retea = false, extra = null, muta = {} } = {}) => {
  const PY = 34;
  const xs = vf.map((p) => p[0]), ys = vf.map((p) => p[1]), mx = Math.min(...xs), my = Math.min(...ys), Mx = Math.max(...xs), My = Math.max(...ys);
  const W = R((Mx - mx) * u + 2 * px), H = R((My - my) * u + 2 * PY);
  const T = ([x, y]) => [R((x - mx) * u + px), R((y - my) * u + PY)];
  const P = vf.map(T);
  let s = '';
  if (retea) {
    for (let x = mx; x <= Mx; x++) s += `<line x1="${T([x, my])[0]}" y1="${PY}" x2="${T([x, my])[0]}" y2="${H - PY}" stroke="#e2e8f0" stroke-opacity=".4" stroke-width="1.5"/>`;
    for (let y = my; y <= My; y++) s += `<line x1="${px}" y1="${T([mx, y])[1]}" x2="${W - px}" y2="${T([mx, y])[1]}" stroke="#e2e8f0" stroke-opacity=".4" stroke-width="1.5"/>`;
  }
  s += `<polygon points="${P.map((p) => p.join(',')).join(' ')}" fill="${f}" fill-opacity=".35" stroke="#fde68a" stroke-width="4" stroke-linejoin="round"/>`;
  if (extra) s += extra(T);
  et.forEach((w, i) => {
    if (!w) return;
    const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let n = [dy / l, -dx / l];
    if (inauntru([m[0] + n[0] * 4, m[1] + n[1] * 4], P)) n = [-n[0], -n[1]];
    const d = 13 + Math.abs(n[0]) * (w.length * 5.6 - 3), [mx2, my2] = muta[i] || [0, 0];
    s += `<text x="${R(m[0] + n[0] * d + mx2)}" y="${R(m[1] + n[1] * d + 7 + my2)}" font-size="20" font-family="Arial" font-weight="700" fill="${w === '?' ? '#f9a8d4' : '#fff'}" text-anchor="middle">${w}</text>`;
  });
  return { img: svg(s, W, H), W, H };
};
const fig = (k, p, x = 312, y = 140) => ({ k, img: p.img, x, y, m: p.W, h: p.H });
const drept = (L, l, u, unit, f, alt = {}) => POLIGON([[0, 0], [L, 0], [L, l], [0, l]], [`${L} ${unit}`, `${l} ${unit}`, `${L} ${unit}`, `${l} ${unit}`].map((w, i) => alt[i] ?? w), { u, f, val: alt.val, px: alt.px, extra: alt.extra });
const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const linie = (A, B, c = '#fde68a', w = 2, dash = '6 5') => `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
// poligon regulat cu n laturi de câte `lat` unități (vârful de sus întâi)
const regulat = (n, lat) => { const r = lat / (2 * Math.sin(Math.PI / n)); return Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n + (n % 2 ? 0 : Math.PI / n); return [R(r * Math.cos(a)), R(r * Math.sin(a))]; }); };
const CERC = { img: svg('<circle cx="60" cy="60" r="50" fill="#22c55e" fill-opacity=".35" stroke="#fde68a" stroke-width="4"/>', 120, 120), W: 120, H: 120 };

const ROMB = [[12.8, 0], [25.6, 9.6], [12.8, 19.2], [0, 9.6]]; // latura 16 (12,8² + 9,6² = 16²)
const H9 = (9 * Math.sqrt(3)) / 2;
const HI = Math.sqrt(18 * 18 - 7 * 7); // triunghiul isoscel 18, 18, 14
const FIG = {
  tri: POLIGON([[3, 0], [6, 5], [0, 5]], ['', '', ''], { u: 18, f: '#3b82f6', px: 10 }),
  patru: POLIGON([[0, 0], [7, 0], [8, 5], [1, 5]], ['', '', '', ''], { u: 14, f: '#22c55e', px: 10 }),
  penta: POLIGON(regulat(5, 4), ['', '', '', '', ''], { u: 17, f: '#f59e0b', px: 10 }),
  hexa: POLIGON(regulat(6, 3.2), ['', '', '', '', '', ''], { u: 17, f: '#a855f7', px: 10 }),
  dLl: drept(10, 5, 17, '', '#22c55e', { 0: 'L', 1: 'l', 2: 'L', 3: 'l' }),
  pll: POLIGON([[0, 0], [6, 0], [6, 6], [0, 6]], ['l', 'l', 'l', 'l'], { u: 20, f: '#f97316', px: 50 }),
  oare: POLIGON([[0, 0], [8, 0], [9, 5], [2, 6]], ['8 cm', '5 cm', '7 cm', '6 cm'], { u: 20, f: '#3b82f6' }),
  t345: POLIGON([[0, 0], [0, 3], [4, 3]], ['3 cm', '4 cm', '5 cm'], { u: 38, f: '#a855f7', px: 60 }),
  casa: POLIGON([[0, 4], [3, 0], [6, 4], [6, 10], [0, 10]], ['5 m', '5 m', '6 m', '6 m', '6 m'], { u: 18, f: '#f59e0b', extra: (T) => linie(T([0, 4]), T([6, 4])) + text(T([3, 4])[0], T([3, 4])[1] + 24, '6 m', '#fde68a') }),
  d18: drept(18, 7, 12, 'm', '#22c55e'),
  d45: drept(45, 25, 5, 'cm', '#3b82f6'),
  patrat16: POLIGON([[0, 0], [16, 0], [16, 16], [0, 16]], ['16 cm', '16 cm', '16 cm', '16 cm'], { u: 6, f: '#f97316' }),
  romb16: POLIGON(ROMB, ['16 cm', '16 cm', '16 cm', '16 cm'], { u: 6, f: '#f59e0b' }),
  oarecare: POLIGON([[0, 0], [0, 6], [8, 6]], ['6 cm', '8 cm', '10 cm'], { u: 11, f: '#3b82f6', px: 58 }),
  isoscel: POLIGON([[5, 0], [10, 12], [0, 12]], ['13 cm', '10 cm', '13 cm'], { u: 9, f: '#22c55e', px: 56 }),
  echilateral: POLIGON([[4.5, 0], [9, H9], [0, H9]], ['9 cm', '9 cm', '9 cm'], { u: 10, f: '#a855f7', px: 56 }),
  paralelogram: POLIGON([[3, 0], [15, 0], [12, 4], [0, 4]], ['12 dm', '5 dm', '12 dm', '5 dm'], { u: 16, f: '#ef4444' }),
  penta7: POLIGON(regulat(5, 7), ['7 cm', '7 cm', '7 cm', '7 cm', '7 cm'], { u: 15, f: '#f59e0b' }),
  d86: drept(25, 18, 8, 'm', '#22c55e', { 0: '?', 2: '', 3: '', val: { 0: '25 m' } }),
  iso50: POLIGON([[7, 0], [14, HI], [0, HI]], ['?', '14 cm', '?'], { u: 9, f: '#22c55e', val: { 0: '18 cm', 2: '18 cm' } }),
  L1: POLIGON([[0, 0], [3, 0], [3, 2], [6, 2], [6, 5], [0, 5]], ['3 cm', '2 cm', '3 cm', '3 cm', '6 cm', '5 cm'], { u: 34, f: '#a855f7', retea: true, muta: { 1: [0, -6], 2: [26, 0] } }),
  L1tot: POLIGON([[0, 0], [3, 0], [3, 2], [6, 2], [6, 5], [0, 5]], ['3 cm', '2 cm', '3 cm', '3 cm', '6 cm', '5 cm'], { u: 34, f: '#a855f7', retea: true, muta: { 1: [0, -6], 2: [26, 0] }, extra: (T) => linie(T([3, 0]), T([6, 0]), '#f9a8d4', 4, '8 5') + linie(T([6, 0]), T([6, 2]), '#f9a8d4', 4, '8 5') }),
  L2: POLIGON([[0, 0], [5, 0], [5, 2], [8, 2], [8, 4], [0, 4]], ['5 cm', '2 cm', '3 cm', '2 cm', '8 cm', '4 cm'], { u: 30, f: '#14b8a6', retea: true, muta: { 1: [0, -4], 2: [22, 0] } }),
  d200: drept(200, 75, 1.5, 'cm', '#3b82f6', { 0: '2 m', 2: '2 m' }),
  patrat6: POLIGON([[0, 0], [6, 0], [6, 6], [0, 6]], ['6 cm', '6 cm', '6 cm', '6 cm'], { u: 20, f: '#f97316', px: 56 }),
  d9: drept(9, 3, 20, 'cm', '#22c55e', { px: 56 }),
  teren: drept(90, 45, 2.6, 'm', '#16a34a'),
  gradina: drept(24, 16, 9, 'm', '#22c55e', { extra: (T) => `<line x1="${T([10, 16])[0]}" y1="${T([10, 16])[1]}" x2="${T([14, 16])[0]}" y2="${T([14, 16])[1]}" stroke="#92400e" stroke-width="10"/>${text(T([12, 14.6])[0], T([12, 14.6])[1], 'poarta: 4 m', '#fde68a')}` }),
};
const PATRU_POLIGOANE = [
  { ...fig('p3', FIG.tri, 90, 120), l: 'triunghi: 3 laturi', cls: 'ingust' }, { ...fig('p4', FIG.patru, 240, 120), l: 'patrulater: 4', cls: 'ingust' },
  { ...fig('p5', FIG.penta, 390, 120), l: 'pentagon: 5' }, { ...fig('p6', FIG.hexa, 530, 120), l: 'hexagon: 6' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre perimetrul poligoanelor: ce este, cum îl calculăm la fiecare figură, cum aflăm o latură necunoscută și unde ne folosește.', s: { obiecte: [{ k: 'r', e: '📏', m: 110, x: 220, y: 160 }, { k: 'g', e: '🏡', m: 110, x: 420, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul vrea să pună gard în jurul grădinii. De unde știe câtă plasă să cumpere?' },
  { c: 'B', poza: 'bucuros', t: 'Asta e o întrebare de perimetru! Până la sfârșitul lecției vei putea să-l ajuți. Întâi, ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Un poligon este o figură închisă, mărginită numai de segmente. Segmentele sunt laturile, iar punctele unde se întâlnesc două laturi sunt vârfurile. Poligoanele se numesc după numărul laturilor: triunghi, patrulater, pentagon, hexagon.', s: { obiecte: PATRU_POLIGOANE } },
  { c: 'B', poza: 'arata', t: 'Cercul nu este poligon: marginea lui este o linie curbă, nu are laturi. Pătratul, dreptunghiul, rombul și paralelogramul sunt toate patrulatere, adică au patru laturi.', s: { obiecte: [{ ...fig('c', CERC, 170, 140), l: 'cercul: nu e poligon' }, { ...fig('p4', FIG.patru, 450, 140), l: 'patrulater' }] } },
  { c: 'B', q: { text: 'Câte laturi are un hexagon?', var: [6, 5, 8], corect: 6, bine: 'Corect! Hexagonul are șase laturi și șase vârfuri.', rau: 'Pentagonul are cinci laturi. Hexagonul are șase laturi.' }, s: { obiecte: PATRU_POLIGOANE } },
  { c: 'B', poza: 'arata', t: 'Lungimile le măsurăm cu rigla, cu metrul de croitorie sau cu ruleta. Unitatea principală este metrul. Un metru are zece decimetri, un decimetru are zece centimetri, iar un centimetru are zece milimetri. Distanțele mari le măsurăm în kilometri.', s: { obiecte: [], creta: ['1 m = 10 dm = 100 cm', '1 dm = 10 cm    1 cm = 10 mm', '1 km = 1 000 m'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are laturile opuse egale, două câte două, și toate unghiurile drepte. Latura mai lungă este lungimea, notată cu L mare, iar cea mai scurtă este lățimea, notată cu l mic. Pătratul are toate cele patru laturi egale și toate unghiurile drepte.', s: { obiecte: [{ ...fig('d', FIG.dLl, 200, 140), l: 'dreptunghiul' }, { ...fig('p', FIG.pll, 470, 140), l: 'pătratul' }], creta: [] } },
  { c: 'B', q: { text: 'Care patrulater are toate laturile egale și toate unghiurile drepte?', var: ['pătratul', 'dreptunghiul', 'paralelogramul'], corect: 'pătratul', bine: 'Bravo! Pătratul are patru laturi egale și patru unghiuri drepte.', rau: 'Dreptunghiul are laturile egale doar două câte două. Pătratul le are pe toate patru egale și unghiurile drepte.' } },

  // Ce este perimetrul
  { cap: 2, c: 'B', poza: 'arata', t: 'Închipuie-ți o furnică ce merge pe marginea figurii, până ajunge înapoi de unde a plecat. Drumul ei are lungimea cât toate laturile la un loc. Perimetrul unui poligon este suma lungimilor tuturor laturilor lui. Îl notăm cu litera P.', s: { obiecte: [fig('f', FIG.oare, 290, 140), { k: 'fu', e: '🐜', m: 40, x: 120, y: 60 }], creta: ['P = 8 cm + 5 cm + 7 cm + 6 cm = 26 cm'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Perimetrul este o lungime, așa că se scrie în unități de lungime: milimetri, centimetri, decimetri, metri sau kilometri. Rezultatul are aceeași unitate ca laturile.', s: { creta: ['P = 8 cm + 5 cm + 7 cm + 6 cm = 26 cm', '!perimetrul: o lungime, în cm, m, km…'] } },
  { c: 'B', poza: 'arata', t: 'Cum îl aflăm la un desen? Măsurăm fiecare latură cu rigla, scriem lungimile și le adunăm. Triunghiul acesta are laturile de trei, patru și cinci centimetri. Perimetrul lui are doisprezece centimetri.', s: { obiecte: [fig('f', FIG.t345, 312, 120)], creta: ['P = 3 cm + 4 cm + 5 cm = 12 cm'], cretaY: 280 } },
  { c: 'B', q: { text: 'Un patrulater are laturile de 8 cm, 5 cm, 6 cm și 9 cm. Care este perimetrul lui?', rostit: 'Un patrulater are laturile de opt, cinci, șase și nouă centimetri. Care este perimetrul lui?', var: ['28 cm', '22 cm', '30 cm'], corect: '28 cm', bine: 'Corect! Opt plus cinci plus șase plus nouă egal douăzeci și opt de centimetri.', rau: 'Adunăm toate cele patru laturi: opt plus cinci fac treisprezece, plus șase fac nouăsprezece, plus nouă fac douăzeci și opt.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atenție la desenele cu linii în interior. Căsuța are pe margine cinci laturi. Linia punctată dintre acoperiș și pereți este înăuntru, deci nu face parte din perimetru.', s: { obiecte: [fig('f', FIG.casa, 312, 150)] } },
  { c: 'B', q: { text: 'Care este perimetrul căsuței?', rostit: 'Căsuța are pe contur laturile de șase, șase, șase, cinci și cinci metri. Care este perimetrul ei?', var: ['28 m', '34 m', '22 m'], corect: '28 m', bine: 'Bravo! Șase plus șase plus șase plus cinci plus cinci egal douăzeci și opt de metri.', rau: 'Treizeci și patru iese dacă aduni și linia din interior. Pe contur sunt doar cinci laturi: douăzeci și opt de metri.' } },

  // Dreptunghiul și pătratul
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată un dreptunghi de optsprezece metri pe șapte metri. Putem aduna toate laturile: optsprezece plus șapte plus optsprezece plus șapte. Dar lungimea apare de două ori, la fel și lățimea. De aici formula: P egal doi ori L plus doi ori l.', s: { obiecte: [fig('f', FIG.d18, 312, 110)], creta: ['P = 18 + 7 + 18 + 7 = 50 m', 'P = 2 × L + 2 × l = 36 + 14 = 50 m'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Lungimea plus lățimea fac jumătate din perimetru. Această jumătate se numește semiperimetru. Putem aduna întâi L plus l și apoi dubla: P egal doi ori, în paranteză, L plus l.', s: { creta: ['L + l = 18 + 7 = 25 m (semiperimetrul)', 'P = 2 × (L + l) = 2 × 25 = 50 m'] } },
  { c: 'C', poza: 'gandeste', t: 'Și care formulă e cea bună?' },
  { c: 'B', poza: 'bucuros', t: 'Amândouă! Dau mereu același rezultat. A doua are o înmulțire mai puțin, așa că e mai rapidă.' },
  { c: 'B', q: { text: 'Dreptunghi: L = 45 cm, l = 25 cm. P = ?', rostit: 'Un dreptunghi are lungimea de patruzeci și cinci de centimetri și lățimea de douăzeci și cinci de centimetri. Care este perimetrul lui?', var: ['140 cm', '70 cm', '115 cm'], corect: '140 cm', bine: 'Bravo! Semiperimetrul este șaptezeci, iar doi ori șaptezeci egal o sută patruzeci de centimetri.', rau: 'Șaptezeci este doar semiperimetrul. Doi ori, în paranteză, patruzeci și cinci plus douăzeci și cinci, egal o sută patruzeci.' }, s: { obiecte: [fig('f', FIG.d45, 312, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pătratul are patru laturi egale: latura plus latura plus latura plus latura, adică P egal patru ori l. Rombul are și el toate laturile egale, deși e înclinat, deci formula este aceeași. Cu latura de șaisprezece centimetri, amândouă au șaizeci și patru de centimetri.', s: { obiecte: [fig('f', FIG.patrat16, 160, 130), fig('f2', FIG.romb16, 450, 130)], creta: ['P = 4 × l = 4 × 16 = 64 cm'], cretaY: 290 } },
  { c: 'B', q: { text: 'Un pătrat are latura de 9 dm. Care este perimetrul lui?', rostit: 'Un pătrat are latura de nouă decimetri. Care este perimetrul lui?', var: ['36 dm', '18 dm', '81 dm'], corect: '36 dm', bine: 'Corect! Patru laturi egale: patru ori nouă egal treizeci și șase de decimetri.', rau: 'Pătratul are patru laturi, nu două. Iar nouă ori nouă nu este perimetrul. Patru ori nouă egal treizeci și șase.' }, s: { obiecte: [], creta: [] } },

  // Triunghiul și alte poligoane
  { cap: 4, c: 'B', poza: 'arata', t: 'La triunghiul oarecare adunăm cele trei laturi. Triunghiul isoscel are două laturi egale: P egal doi ori latura egală plus baza. Triunghiul echilateral are toate laturile egale: P egal trei ori latura.', s: { obiecte: [fig('f', FIG.oarecare, 110, 120), fig('f2', FIG.isoscel, 312, 120), fig('f3', FIG.echilateral, 514, 120)], creta: ['6 + 8 + 10 = 24 cm', '2 × 13 + 10 = 36 cm', '3 × 9 = 27 cm'], cretaY: 250 } },
  { c: 'B', q: { text: 'Un triunghi echilateral are latura de 12 cm. Care este perimetrul lui?', rostit: 'Un triunghi echilateral are latura de doisprezece centimetri. Care este perimetrul lui?', var: ['36 cm', '24 cm', '48 cm'], corect: '36 cm', bine: 'Bravo! Trei laturi egale: trei ori doisprezece egal treizeci și șase de centimetri.', rau: 'Triunghiul are trei laturi, nu două sau patru. Trei ori doisprezece egal treizeci și șase.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Paralelogramul are laturile opuse egale, ca dreptunghiul, așa că folosim aceeași formulă: de două ori o latură plus de două ori cealaltă. Pentru doisprezece și cinci decimetri: douăzeci și patru plus zece, adică treizeci și patru de decimetri.', s: { obiecte: [fig('f', FIG.paralelogram, 312, 120)], creta: ['P = 2 × 12 + 2 × 5 = 24 + 10 = 34 dm'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'O regulă pentru orice poligon cu toate laturile egale: înmulțim latura cu numărul laturilor. Pentagonul cu latura de șapte centimetri are cinci ori șapte, adică treizeci și cinci de centimetri.', s: { obiecte: [fig('f', FIG.penta7, 312, 130)], creta: ['P = 5 × 7 = 35 cm'], cretaY: 300 } },
  { c: 'B', q: { text: 'Un hexagon are toate laturile de 8 cm. Care este perimetrul lui?', rostit: 'Un hexagon are toate laturile de câte opt centimetri. Care este perimetrul lui?', var: ['48 cm', '40 cm', '14 cm'], corect: '48 cm', bine: 'Corect! Hexagonul are șase laturi: șase ori opt egal patruzeci și opt de centimetri.', rau: 'Patruzeci ar fi la pentagon, care are cinci laturi. Hexagonul are șase: șase ori opt egal patruzeci și opt.' }, s: { obiecte: [fig('h', FIG.hexa, 312, 140)], creta: [] } },
  { c: 'B', q: { text: 'Triunghi isoscel: laturile egale de 15 cm, baza de 8 cm. P = ?', rostit: 'Un triunghi isoscel are laturile egale de câte cincisprezece centimetri și baza de opt centimetri. Care este perimetrul lui?', var: ['38 cm', '23 cm', '45 cm'], corect: '38 cm', bine: 'Bravo! Doi ori cincisprezece fac treizeci, plus baza de opt: treizeci și opt de centimetri.', rau: 'Latura egală apare de două ori: treizeci de centimetri. Adăugăm baza, opt: treizeci și opt.' }, s: { obiecte: [], creta: [] } },

  // Latura necunoscută
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum mergem invers: știm perimetrul și căutăm o latură. La pătrat e ușor: are patru laturi egale, deci împărțim perimetrul la patru. La triunghiul echilateral împărțim la trei.', s: { obiecte: [], creta: ['pătrat: P = 48 cm, l = 48 : 4 = 12 cm', 'triunghi echilateral: P = 27 cm, l = 27 : 3 = 9 cm'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Un dreptunghi are perimetrul de optzeci și șase de metri și lățimea de optsprezece metri. Cum aflăm lungimea?', s: { obiecte: [fig('f', FIG.d86, 312, 115)], creta: ['P = 86 m'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Întâi aflu semiperimetrul: optzeci și șase împărțit la doi fac patruzeci și trei. Apoi scad lățimea: patruzeci și trei minus optsprezece fac douăzeci și cinci de metri.', s: { creta: ['P = 86 m', 'L + l = 86 : 2 = 43 m', '!L = 43 − 18 = 25 m'] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Facem și proba: doi ori douăzeci și cinci plus doi ori optsprezece fac cincizeci plus treizeci și șase, adică optzeci și șase. Rezultatul e bun.', s: { creta: ['P = 86 m', 'L + l = 86 : 2 = 43 m', '!L = 43 − 18 = 25 m', 'proba: 2 × 25 + 2 × 18 = 86 m'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'La triunghi scădem din perimetru laturile cunoscute. La cel isoscel cu perimetrul de cincizeci și baza de paisprezece centimetri, rămân treizeci și șase pentru cele două laturi egale: câte optsprezece centimetri.', s: { obiecte: [fig('f', FIG.iso50, 312, 120)], creta: ['50 − 14 = 36 cm', '36 : 2 = 18 cm'], cretaY: 270 } },
  { c: 'B', q: { text: 'Dreptunghi: P = 100 cm, l = 20 cm. L = ?', rostit: 'Un dreptunghi are perimetrul de o sută de centimetri și lățimea de douăzeci de centimetri. Cât are lungimea?', var: ['30 cm', '80 cm', '60 cm'], corect: '30 cm', bine: 'Corect! Semiperimetrul este cincizeci, iar cincizeci minus douăzeci egal treizeci de centimetri.', rau: 'Optzeci iese dacă scazi direct din perimetru. Întâi o sută împărțit la doi fac cincizeci, apoi cincizeci minus douăzeci egal treizeci.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: 'Un pătrat are perimetrul de 64 dm. Cât are latura?', rostit: 'Un pătrat are perimetrul de șaizeci și patru de decimetri. Cât are latura?', var: ['16 dm', '32 dm', '60 dm'], corect: '16 dm', bine: 'Bravo! Patru laturi egale: șaizeci și patru împărțit la patru fac șaisprezece decimetri.', rau: 'Pătratul are patru laturi egale, deci împărțim la patru, nu la doi: șaizeci și patru împărțit la patru fac șaisprezece.' } },

  // Perimetrul pe rețea
  { cap: 6, c: 'B', poza: 'arata', t: 'Un poligon desenat pe o rețea de pătrățele cu latura de un centimetru. Are șase laturi. Lungimea fiecăreia o aflăm numărând pătrățelele de pe margine.', s: { obiecte: [fig('f', FIG.L1, 312, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Trei, plus doi, plus trei, plus trei, plus șase, plus cinci. Douăzeci și doi de centimetri!', s: { creta: ['P = 3 + 2 + 3 + 3 + 6 + 5 = 22 cm'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Corect! Și un truc: dacă mutăm în afară cele două laturi ale treptei, pe linia punctată, ele completează un dreptunghi de șase pe cinci centimetri. Drumul are aceeași lungime, deci perimetrul este doi ori, în paranteză, șase plus cinci.', s: { obiecte: [fig('f', FIG.L1tot, 312, 130)], creta: ['P = 3 + 2 + 3 + 3 + 6 + 5 = 22 cm', '2 × (6 + 5) = 22 cm'], cretaY: 280 } },
  { c: 'B', q: { text: 'Care este perimetrul figurii de pe rețea?', rostit: 'Figura de pe rețea are laturile de cinci, doi, trei, doi, opt și patru centimetri. Care este perimetrul ei?', var: ['24 cm', '32 cm', '20 cm'], corect: '24 cm', bine: 'Bravo! Cinci plus doi plus trei plus doi plus opt plus patru egal douăzeci și patru, cât dreptunghiul de opt pe patru.', rau: 'Adună toate cele șase laturi: cinci, doi, trei, doi, opt și patru. Ies douăzeci și patru de centimetri.' }, s: { obiecte: [fig('f', FIG.L2, 312, 140)], creta: [] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: unitățile diferite. Dreptunghiul are doi metri pe șaptezeci și cinci de centimetri. Nu adunăm doi cu șaptezeci și cinci! Întâi transformăm: doi metri au două sute de centimetri.', s: { obiecte: [fig('f', FIG.d200, 312, 105)], creta: ['2 m = 200 cm', 'P = 2 × 200 + 2 × 75 = 550 cm'], cretaY: 250 } },
  { c: 'B', q: { text: 'Dreptunghi: L = 1 m, l = 30 cm. P = ? cm', rostit: 'Un dreptunghi are lungimea de un metru și lățimea de treizeci de centimetri. Care este perimetrul lui, în centimetri?', var: ['260 cm', '62 cm', '130 cm'], corect: '260 cm', bine: 'Corect! Un metru are o sută de centimetri. Doi ori, în paranteză, o sută plus treizeci, egal două sute șaizeci.', rau: 'Întâi transformăm: un metru are o sută de centimetri. Apoi doi ori o sută treizeci egal două sute șaizeci de centimetri.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană apare la latura necunoscută. Unii scad lățimea direct din perimetru. Dar perimetrul are două lungimi și două lățimi, așa că întâi îl împărțim la doi.', s: { creta: ['greșit: 86 − 18 = 68 m', 'corect: 86 : 2 − 18 = 43 − 18 = 25 m'], cretaY: 140 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: perimetre egale nu înseamnă figuri la fel. Pătratul cu latura de șase centimetri și dreptunghiul de nouă pe trei au amândouă douăzeci și patru de centimetri, deși arată diferit.', s: { obiecte: [fig('f', FIG.patrat6, 170, 130), fig('f2', FIG.d9, 450, 130)], creta: ['4 × 6 = 24 cm', '2 × 9 + 2 × 3 = 24 cm'], cretaY: 280 } },
  { c: 'B', q: { text: 'Care dreptunghi are același perimetru ca un pătrat cu latura de 5 cm?', rostit: 'Care dreptunghi are același perimetru ca un pătrat cu latura de cinci centimetri?', var: ['7 cm pe 3 cm', '5 cm pe 4 cm', '8 cm pe 4 cm'], corect: '7 cm pe 3 cm', bine: 'Bravo! Pătratul are douăzeci de centimetri. Dreptunghiul de șapte pe trei are semiperimetrul zece, deci tot douăzeci.', rau: 'Pătratul are patru ori cinci, douăzeci de centimetri. Căutăm semiperimetrul zece: șapte plus trei.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Un teren de sport are nouăzeci de metri pe patruzeci și cinci de metri. O tură în jurul lui este cât perimetrul: doi ori, în paranteză, nouăzeci plus patruzeci și cinci, adică două sute șaptezeci de metri.', s: { obiecte: [fig('f', FIG.teren, 312, 115), { k: 'om', e: '🏃', m: 60, x: 570, y: 60 }], creta: ['P = 2 × (90 + 45) = 2 × 135 = 270 m'], cretaY: 270 } },
  { c: 'B', q: { text: 'O tură are 270 m. Câți metri alergăm în 4 ture?', rostit: 'O tură are două sute șaptezeci de metri. Câți metri alergăm în patru ture?', var: ['1 080 m', '540 m', '274 m'], corect: '1 080 m', bine: 'Corect! Patru ori două sute șaptezeci egal o mie optzeci de metri, adică un kilometru și optzeci de metri.', rau: 'Fiecare tură are două sute șaptezeci de metri. Patru ture: patru ori două sute șaptezeci egal o mie optzeci.' } },
  { c: 'B', poza: 'arata', t: 'Acum îl ajutăm pe bunic. Grădina are douăzeci și patru de metri pe șaisprezece metri. Pe o latură rămâne o poartă de patru metri, fără plasă. Plasa costă doisprezece lei metrul.', s: { obiecte: [fig('f', FIG.gradina, 312, 120)], creta: ['P = 2 × 24 + 2 × 16 = 48 + 32 = 80 m', 'plasa: 80 − 4 = 76 m'], cretaY: 270 } },
  { c: 'B', q: { text: 'Plasa: 76 m, câte 12 lei metrul. Cât costă?', rostit: 'Ne trebuie șaptezeci și șase de metri de plasă, iar un metru costă doisprezece lei. Cât costă toată plasa?', var: ['912 lei', '960 lei', '88 lei'], corect: '912 lei', bine: 'Bravo! Șaptezeci și șase ori doisprezece egal nouă sute doisprezece lei. Datorită porții, nu plătim patru metri degeaba.', rau: 'Nouă sute șaizeci de lei ar costa optzeci de metri, dar poarta nu are plasă. Șaptezeci și șase ori doisprezece egal nouă sute doisprezece lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Perimetrul e peste tot: la garduri, la rama unui tablou, la panglica din jurul unei felicitări și la pista de alergare!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Perimetrul unui poligon este suma lungimilor tuturor laturilor de pe contur.', 'Se notează cu P și se scrie în unități de lungime.', 'Dreptunghiul și paralelogramul: de două ori suma a două laturi alăturate.', 'Pătratul și rombul: de patru ori latura. Triunghiul echilateral: de trei ori latura.', 'Toate laturile egale: latura înmulțită cu numărul laturilor.', 'Latura necunoscută a dreptunghiului: semiperimetrul minus latura cunoscută.', 'Înainte de calcul, toate laturile în aceeași unitate de măsură.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Poligonul este o figură închisă, mărginită numai de segmente (laturi). Cercul nu este poligon.',
    'Perimetrul (P) unui poligon este suma lungimilor tuturor laturilor de pe contur; liniile din interior nu intră.',
    'Dreptunghi: P = 2 × L + 2 × l = 2 × (L + l). L + l se numește semiperimetru.',
    'Pătrat și romb: P = 4 × l. Triunghi echilateral: P = 3 × l. Triunghi isoscel: P = 2 × latura egală + baza.',
    'Poligon cu toate laturile egale: P = numărul laturilor × latura (pentagon: 5 × l, hexagon: 6 × l).',
    'Latura necunoscută a dreptunghiului: P : 2 − latura cunoscută. La pătrat: l = P : 4.',
    'Laturile se aduc la aceeași unitate de măsură înainte de calcul; perimetrul se scrie în unități de lungime.',
  ],
  cuvinte: [
    { cuvant: 'poligon', sens: 'figură închisă, mărginită numai de segmente' },
    { cuvant: 'perimetru', sens: 'suma lungimilor laturilor unei figuri' },
    { cuvant: 'semiperimetru', sens: 'jumătate din perimetru (la dreptunghi: L + l)' },
    { cuvant: 'pentagon', sens: 'poligon cu 5 laturi' },
    { cuvant: 'hexagon', sens: 'poligon cu 6 laturi' },
  ],
  intrebari: [
    { q: 'Un dreptunghi are L = 12 cm și l = 8 cm. Care este perimetrul lui?', r: 'P = 2 × (12 + 8) = 40 cm' },
    { q: 'Un pătrat are perimetrul de 36 m. Cât are latura?', r: '36 : 4 = 9 m' },
    { q: 'Un triunghi are laturile de 1 dm, 7 cm și 8 cm. Care este perimetrul, în cm?', r: '10 + 7 + 8 = 25 cm' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună laturile de pe contur sau folosește formula figurii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Perimetrul unui poligon este…', 'Ce este perimetrul unui poligon?', 'suma lungimilor laturilor', ['numărul laturilor', 'cea mai lungă latură'], 'Gândește-te la drumul făcut pe marginea figurii.'),
    e('Câte laturi are un pentagon?', null, 5, [6, 4], 'Penta: cinci.'),
    e('Triunghi cu laturile de 4 cm, 6 cm și 7 cm. P = ?', 'Un triunghi are laturile de patru, șase și șapte centimetri. Care este perimetrul lui?', '17 cm', ['10 cm', '13 cm'], 'Adună cele trei laturi.'),
    e('Pătrat cu latura de 11 cm. P = ?', 'Un pătrat are latura de unsprezece centimetri. Care este perimetrul lui?', '44 cm', ['22 cm', '121 cm'], 'Pătratul are patru laturi egale.'),
    e('Dreptunghi: L = 26 cm, l = 14 cm. P = ?', 'Un dreptunghi are lungimea de douăzeci și șase de centimetri și lățimea de paisprezece centimetri. Care este perimetrul lui?', '80 cm', ['40 cm', '66 cm'], 'Doi ori, în paranteză, lungimea plus lățimea.'),
    // mediu
    e('Romb cu latura de 17 dm. P = ?', 'Un romb are latura de șaptesprezece decimetri. Care este perimetrul lui?', '68 dm', ['34 dm', '51 dm'], 'Rombul are patru laturi egale.'),
    e('Hexagon cu toate laturile de 9 m. P = ?', 'Un hexagon are toate laturile de câte nouă metri. Care este perimetrul lui?', '54 m', ['45 m', '15 m'], 'Hexagonul are șase laturi.'),
    e('Triunghi isoscel: laturile egale de 9 cm, baza de 6 cm. P = ?', 'Un triunghi isoscel are laturile egale de câte nouă centimetri și baza de șase centimetri. Care este perimetrul lui?', '24 cm', ['15 cm', '27 cm'], 'Doi ori latura egală plus baza.'),
    e('Un pătrat are P = 1 m. Cât are latura, în cm?', 'Un pătrat are perimetrul de un metru. Cât are latura, în centimetri?', '25 cm', ['50 cm', '4 cm'], 'Un metru are o sută de centimetri. Împarte la patru.'),
    e('Dreptunghi: P = 150 m, L = 50 m. l = ?', 'Un dreptunghi are perimetrul de o sută cincizeci de metri și lungimea de cincizeci de metri. Cât are lățimea?', '25 m', ['100 m', '75 m'], 'Află semiperimetrul, apoi scade lungimea.'),
    // de gândire
    e('Paralelogram cu laturile de 2 dm și 15 cm. P = ? cm', 'Un paralelogram are laturile de doi decimetri și cincisprezece centimetri. Care este perimetrul lui, în centimetri?', '70 cm', ['34 cm', '35 cm'], 'Un decimetru are zece centimetri. Transformă întâi, apoi aplică formula.'),
    e('Triunghi: P = 40 cm, două laturi de 12 cm și 15 cm. A treia = ?', 'Un triunghi are perimetrul de patruzeci de centimetri și două laturi de doisprezece și cincisprezece centimetri. Cât are a treia latură?', '13 cm', ['27 cm', '25 cm'], 'Scade din perimetru ambele laturi cunoscute.'),
    e('Triunghi isoscel: P = 46 m, baza de 16 m. Cât are o latură egală?', 'Un triunghi isoscel are perimetrul de patruzeci și șase de metri și baza de șaisprezece metri. Cât are fiecare latură egală?', '15 m', ['30 m', '23 m'], 'Scade baza din perimetru, apoi împarte la doi.'),
    e('Grădină de 30 m pe 20 m, poartă de 2 m, plasa: 10 lei metrul. Cât costă plasa?', 'O grădină are treizeci de metri pe douăzeci de metri. Lăsăm o poartă de doi metri, iar plasa costă zece lei metrul. Cât costă plasa?', '980 lei', ['1 000 lei', '98 lei'], 'Află perimetrul, scade poarta, apoi înmulțește cu prețul unui metru.'),
  ];
}
