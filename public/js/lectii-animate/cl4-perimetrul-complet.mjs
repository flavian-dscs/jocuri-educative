// Matematică, clasa a IV-a (varianta Completă): Perimetrul poligoanelor, pe larg – suma laturilor de pe contur (liniile din interior
// nu intră), formulele cu litere: dreptunghi (2 × L + 2 × l și 2 × (L + l), semiperimetrul), pătrat și romb (4 × l), triunghi
// oarecare, isoscel și echilateral, paralelogram; latura necunoscută cu probă (dreptunghi, triunghi isoscel); poligoane pe rețea
// (figura în formă de L și dreptunghiul care o cuprinde); capcanele (unități diferite, scăderea fără semiperimetru, perimetre egale
// la figuri diferite); aplicații: ture pe teren (metri și kilometri), gard cu poartă și prețul plasei. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-perimetrul-complet', baza: 'cl4-perimetrul', titlu: 'Perimetrul poligoanelor', icon: '📏', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-perimetrul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const text = (x, y, s, c = '#fff', cls = '') => `<text${cls} x="${R(x)}" y="${R(y)}" font-size="20" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
// Un poligon desenat la scară (o unitate de lungime = u pixeli). et[i] = eticheta laturii de la vârful i la următorul ('' = fără);
// val[i] = lungimea adevărată când eticheta e „?”; retea = pătrățele de câte o unitate dedesubt; extra(T) = desen în plus (T: unități → pixeli);
// muta[i] = [dx, dy]: eticheta laturii i, mutată puțin (la colțurile intrânde, ca să nu se suprapună două etichete).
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
  s += `<polygon class="f" points="${P.map((p) => p.join(',')).join(' ')}" fill="${f}" fill-opacity=".35" stroke="#fde68a" stroke-width="4" stroke-linejoin="round"/>`;
  if (extra) s += extra(T);
  et.forEach((w, i) => {
    if (!w) return;
    const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let n = [dy / l, -dx / l];
    if (inauntru([m[0] + n[0] * 4, m[1] + n[1] * 4], P)) n = [-n[0], -n[1]];
    const d = 13 + Math.abs(n[0]) * (w.length * 5.6 - 3), [mx2, my2] = muta[i] || [0, 0];
    s += `<text class="lat" data-e="${i}"${val[i] ? ` data-v="${val[i]}"` : ''} x="${R(m[0] + n[0] * d + mx2)}" y="${R(m[1] + n[1] * d + 7 + my2)}" font-size="20" font-family="Arial" font-weight="700" fill="${w === '?' ? '#f9a8d4' : '#fff'}" text-anchor="middle">${w}</text>`;
  });
  return { img: svg(s, W, H), W, H };
};
const fig = (k, p, x = 312, y = 140) => ({ k, img: p.img, x, y, m: p.W, h: p.H });
const drept = (L, l, u, unit, f, alt = {}) => POLIGON([[0, 0], [L, 0], [L, l], [0, l]], [`${L} ${unit}`, `${l} ${unit}`, `${L} ${unit}`, `${l} ${unit}`].map((w, i) => alt[i] ?? w), { u, f, val: alt.val, px: alt.px, extra: alt.extra });
const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const linie = (A, B, c = '#fde68a', w = 2, dash = '6 5') => `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;

// rombul cu latura de 16 cm: semidiagonalele de 12,8 și 9,6 cm (12,8² + 9,6² = 16²)
const ROMB = [[12.8, 0], [25.6, 9.6], [12.8, 19.2], [0, 9.6]];
const H9 = (9 * Math.sqrt(3)) / 2;
const HI = Math.sqrt(18 * 18 - 7 * 7); // triunghiul isoscel cu laturile de 18, 18 și 14 cm
const FIG = {
  casa: POLIGON([[0, 4], [3, 0], [6, 4], [6, 10], [0, 10]], ['5 m', '5 m', '6 m', '6 m', '6 m'], { u: 18, f: '#f59e0b', extra: (T) => linie(T([0, 4]), T([6, 4])) + text(T([3, 4])[0], T([3, 4])[1] + 24, '6 m', '#fde68a') }),
  d18: drept(18, 7, 12, 'm', '#22c55e'),
  d45: drept(45, 25, 5, 'cm', '#3b82f6'),
  patrat16: POLIGON([[0, 0], [16, 0], [16, 16], [0, 16]], ['16 cm', '16 cm', '16 cm', '16 cm'], { u: 6, f: '#f97316' }),
  romb16: POLIGON(ROMB, ['16 cm', '16 cm', '16 cm', '16 cm'], { u: 6, f: '#f59e0b' }),
  oarecare: POLIGON([[0, 0], [0, 6], [8, 6]], ['6 cm', '8 cm', '10 cm'], { u: 11, f: '#3b82f6', px: 58 }),
  isoscel: POLIGON([[5, 0], [10, 12], [0, 12]], ['13 cm', '10 cm', '13 cm'], { u: 9, f: '#22c55e', px: 56 }),
  echilateral: POLIGON([[4.5, 0], [9, H9], [0, H9]], ['9 cm', '9 cm', '9 cm'], { u: 10, f: '#a855f7', px: 56 }),
  paralelogram: POLIGON([[3, 0], [15, 0], [12, 4], [0, 4]], ['12 dm', '5 dm', '12 dm', '5 dm'], { u: 16, f: '#ef4444' }),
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm pe larg cu perimetrul poligoanelor: formulele pentru fiecare figură, laturile necunoscute, figurile de pe rețea și problemele din viață, cu prețuri și unități diferite.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că perimetrul este drumul din jurul figurii. Dar de ce ne trebuie formule, dacă putem aduna laturile?' },
  { c: 'B', poza: 'arata', t: 'Formulele sunt scurtături, dar baza rămâne aceeași: perimetrul unui poligon este suma lungimilor tuturor laturilor de pe contur. Căsuța are cinci laturi pe margine. Linia dintre acoperiș și pereți este în interior, deci nu intră în perimetru.', s: { obiecte: [fig('f', FIG.casa, 312, 150)] } },
  { c: 'B', q: { text: 'Care este perimetrul căsuței?', rostit: 'Căsuța are pe contur laturile de șase, șase, șase, cinci și cinci metri. Care este perimetrul ei?', var: ['28 m', '34 m', '22 m'], corect: '28 m', bine: 'Corect! Șase plus șase plus șase plus cinci plus cinci egal douăzeci și opt de metri. Linia din interior nu se adună.', rau: 'Treizeci și patru iese dacă aduni și linia din interior. Pe contur sunt doar cinci laturi: șase, șase, șase, cinci și cinci, adică douăzeci și opt de metri.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Dreptunghiul: L mare este lungimea, l mic este lățimea, iar P egal doi ori L plus doi ori l. Suma L plus l se numește semiperimetru, adică jumătate de perimetru. De aceea mai putem scrie: P egal doi ori semiperimetrul.', s: { obiecte: [fig('f', FIG.d18, 312, 110)], creta: ['P = 2 × L + 2 × l', 'P = 2 × (L + l)'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'La dreptunghiul de optsprezece metri pe șapte metri, ambele căi dau același rezultat: cincizeci de metri. Semiperimetrul este douăzeci și cinci de metri.', s: { creta: ['P = 2 × 18 + 2 × 7 = 36 + 14 = 50 m', 'P = 2 × (18 + 7) = 2 × 25 = 50 m'], cretaY: 250 } },
  { c: 'B', q: { text: 'Dreptunghi: L = 45 cm, l = 25 cm. P = ?', rostit: 'Un dreptunghi are lungimea de patruzeci și cinci de centimetri și lățimea de douăzeci și cinci de centimetri. Care este perimetrul lui?', var: ['140 cm', '70 cm', '115 cm'], corect: '140 cm', bine: 'Bravo! Semiperimetrul este șaptezeci, iar doi ori șaptezeci egal o sută patruzeci de centimetri.', rau: 'Șaptezeci este doar semiperimetrul, iar o sută cincisprezece iese dacă uiți o latură. Doi ori, în paranteză, patruzeci și cinci plus douăzeci și cinci, egal o sută patruzeci.' }, s: { obiecte: [fig('f', FIG.d45, 312, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pătratul are patru laturi egale, deci P egal patru ori latura. Rombul are și el toate laturile egale, chiar dacă e înclinat, așa că formula lui este aceeași. Cu latura de șaisprezece centimetri, amândouă au perimetrul de șaizeci și patru de centimetri.', s: { obiecte: [fig('f', FIG.patrat16, 160, 130), fig('f2', FIG.romb16, 450, 130)], creta: ['P = 4 × l = 4 × 16 = 64 cm'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'La triunghi, P este suma celor trei laturi. Triunghiul isoscel are două laturi egale: P egal doi ori latura egală plus baza. Triunghiul echilateral are toate laturile egale: P egal trei ori latura.', s: { obiecte: [fig('f', FIG.oarecare, 110, 120), fig('f2', FIG.isoscel, 312, 120), fig('f3', FIG.echilateral, 514, 120)], creta: ['6 + 8 + 10 = 24 cm', '2 × 13 + 10 = 36 cm', '3 × 9 = 27 cm'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Paralelogramul are laturile opuse egale, ca dreptunghiul. Deci P egal doi ori prima latură plus doi ori a doua. Pentru laturile de doisprezece și cinci decimetri: douăzeci și patru plus zece, adică treizeci și patru de decimetri.', s: { obiecte: [fig('f', FIG.paralelogram, 312, 120)], creta: ['P = 2 × 12 + 2 × 5 = 24 + 10 = 34 dm'], cretaY: 270 } },
  { c: 'B', q: { text: 'Romb cu latura de 23 mm. P = ?', rostit: 'Un romb are latura de douăzeci și trei de milimetri. Care este perimetrul lui?', var: ['92 mm', '46 mm', '69 mm'], corect: '92 mm', bine: 'Corect! Rombul are patru laturi egale: patru ori douăzeci și trei egal nouăzeci și doi de milimetri.', rau: 'Rombul are patru laturi egale, ca pătratul. Patru ori douăzeci și trei egal nouăzeci și doi de milimetri.' }, s: { obiecte: [], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Un dreptunghi are perimetrul de optzeci și șase de metri și lățimea de optsprezece metri. Cum afli lungimea?', s: { obiecte: [fig('f', FIG.d86, 312, 115)], creta: ['P = 86 m'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Întâi aflu semiperimetrul: optzeci și șase împărțit la doi egal patruzeci și trei. Apoi scad lățimea: patruzeci și trei minus optsprezece egal douăzeci și cinci de metri.', s: { creta: ['P = 86 m', 'L + l = 86 : 2 = 43 m', '!L = 43 − 18 = 25 m'] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Facem și proba: doi ori douăzeci și cinci plus doi ori optsprezece egal cincizeci plus treizeci și șase, adică optzeci și șase. Proba confirmă rezultatul.', s: { creta: ['P = 86 m', 'L + l = 86 : 2 = 43 m', '!L = 43 − 18 = 25 m', 'proba: 2 × 25 + 2 × 18 = 50 + 36 = 86 m'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Un triunghi isoscel are perimetrul de cincizeci de centimetri și baza de paisprezece centimetri. Scădem baza: rămân treizeci și șase de centimetri pentru cele două laturi egale. Fiecare are jumătate, adică optsprezece centimetri.', s: { obiecte: [fig('f', FIG.iso50, 312, 120)], creta: ['50 − 14 = 36 cm', '36 : 2 = 18 cm'], cretaY: 270 } },
  { c: 'B', q: { text: 'Triunghi isoscel: P = 64 dm, latura egală de 20 dm. Baza = ?', rostit: 'Un triunghi isoscel are perimetrul de șaizeci și patru de decimetri, iar fiecare latură egală are douăzeci de decimetri. Cât are baza?', var: ['24 dm', '44 dm', '22 dm'], corect: '24 dm', bine: 'Bravo! Cele două laturi egale au împreună patruzeci, iar șaizeci și patru minus patruzeci egal douăzeci și patru de decimetri.', rau: 'Laturile egale sunt două: doi ori douăzeci egal patruzeci. Baza este ce rămâne: șaizeci și patru minus patruzeci egal douăzeci și patru.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum un poligon pe rețea, cu pătrățele de un centimetru. Are șase laturi, iar lungimea fiecăreia o aflăm numărând pătrățelele de pe margine.', s: { obiecte: [fig('f', FIG.L1, 312, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Trei, plus doi, plus trei, plus trei, plus șase, plus cinci. Douăzeci și doi de centimetri!', s: { creta: ['P = 3 + 2 + 3 + 3 + 6 + 5 = 22 cm'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Corect! Și un truc: dacă împingem treapta în afară, laturile ei completează un dreptunghi de șase pe cinci centimetri. Lungimea drumului nu se schimbă, deci perimetrul este doi ori, în paranteză, șase plus cinci.', s: { obiecte: [fig('f', FIG.L1tot, 312, 130)], creta: ['P = 3 + 2 + 3 + 3 + 6 + 5 = 22 cm', '2 × (6 + 5) = 22 cm'], cretaY: 280 } },
  { c: 'B', q: { text: 'Care este perimetrul figurii de pe rețea?', rostit: 'Figura de pe rețea are laturile de cinci, doi, trei, doi, opt și patru centimetri. Care este perimetrul ei?', var: ['24 cm', '32 cm', '20 cm'], corect: '24 cm', bine: 'Bravo! Cinci plus doi plus trei plus doi plus opt plus patru egal douăzeci și patru. Verificare: doi ori, în paranteză, opt plus patru, tot douăzeci și patru.', rau: 'Adună toate cele șase laturi: cinci, doi, trei, doi, opt și patru. Ies douăzeci și patru de centimetri, cât perimetrul dreptunghiului de opt pe patru.' }, s: { obiecte: [fig('f', FIG.L2, 312, 140)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unitățile diferite. Dreptunghiul are lungimea de doi metri și lățimea de șaptezeci și cinci de centimetri. Nu adunăm doi cu șaptezeci și cinci! Întâi transformăm: doi metri au două sute de centimetri.', s: { obiecte: [fig('f', FIG.d200, 312, 105)], creta: ['2 m = 200 cm', 'P = 2 × 200 + 2 × 75 = 400 + 150 = 550 cm'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană apare la latura necunoscută. Mulți scad lățimea direct din perimetru. Dar perimetrul are două lungimi și două lățimi, așa că întâi îl împărțim la doi.', s: { obiecte: [], creta: ['greșit: 86 − 18 = 68 m', 'corect: 86 : 2 − 18 = 43 − 18 = 25 m'], cretaY: 140 } },
  { c: 'B', q: { text: 'Dreptunghi: P = 100 cm, l = 20 cm. L = ?', rostit: 'Un dreptunghi are perimetrul de o sută de centimetri și lățimea de douăzeci de centimetri. Cât are lungimea?', var: ['30 cm', '80 cm', '60 cm'], corect: '30 cm', bine: 'Corect! Semiperimetrul este cincizeci, iar cincizeci minus douăzeci egal treizeci de centimetri.', rau: 'Optzeci iese dacă scazi direct din perimetru. Întâi o sută împărțit la doi egal cincizeci, apoi cincizeci minus douăzeci egal treizeci.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: perimetre egale nu înseamnă figuri la fel. Pătratul cu latura de șase centimetri și dreptunghiul de nouă pe trei centimetri au amândouă douăzeci și patru de centimetri, deși arată foarte diferit.', s: { obiecte: [fig('f', FIG.patrat6, 170, 130), fig('f2', FIG.d9, 450, 130)], creta: ['4 × 6 = 24 cm', '2 × 9 + 2 × 3 = 24 cm'], cretaY: 280 } },
  { c: 'B', q: { text: 'Care dreptunghi are același perimetru ca un pătrat cu latura de 5 cm?', rostit: 'Care dreptunghi are același perimetru ca un pătrat cu latura de cinci centimetri?', var: ['7 cm pe 3 cm', '5 cm pe 4 cm', '8 cm pe 4 cm'], corect: '7 cm pe 3 cm', bine: 'Bravo! Pătratul are douăzeci de centimetri. Dreptunghiul de șapte pe trei are semiperimetrul zece, deci tot douăzeci.', rau: 'Pătratul are patru ori cinci, douăzeci de centimetri. Căutăm un dreptunghi cu semiperimetrul zece: șapte plus trei. Celelalte dau optsprezece și douăzeci și patru.' }, s: { obiecte: [], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Deci aduc laturile la aceeași unitate, împart perimetrul la doi înainte să scad și nu judec perimetrul după ochi.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Un teren de sport are nouăzeci de metri pe patruzeci și cinci de metri. O tură în jurul lui are doi ori, în paranteză, nouăzeci plus patruzeci și cinci, adică două sute șaptezeci de metri.', s: { obiecte: [fig('f', FIG.teren, 312, 115), { k: 'om', e: '🏃', m: 60, x: 570, y: 60 }], creta: ['P = 2 × (90 + 45) = 2 × 135 = 270 m'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câți metri alergăm în 4 ture?', rostit: 'O tură are două sute șaptezeci de metri. Câți metri alergăm în patru ture?', var: ['1 080 m', '540 m', '274 m'], corect: '1 080 m', bine: 'Corect! Patru ori două sute șaptezeci egal o mie optzeci de metri.', rau: 'Fiecare tură are două sute șaptezeci de metri. Patru ture: patru ori două sute șaptezeci egal o mie optzeci de metri.' } },
  { c: 'B', poza: 'arata', t: 'O mie optzeci de metri înseamnă un kilometru și optzeci de metri, pentru că un kilometru are o mie de metri.', s: { creta: ['4 × 270 = 1 080 m', '1 km = 1 000 m', '!1 080 m = 1 km 80 m'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Grădina bunicii are douăzeci și patru de metri pe șaisprezece metri. Pe o latură lăsăm o poartă de patru metri, fără plasă. Plasa de gard costă doisprezece lei metrul.', s: { obiecte: [fig('f', FIG.gradina, 312, 120)], creta: ['P = 2 × 24 + 2 × 16 = 48 + 32 = 80 m', 'plasa: 80 − 4 = 76 m'], cretaY: 270 } },
  { c: 'B', q: { text: 'Cât costă plasa pentru gard?', rostit: 'Ne trebuie șaptezeci și șase de metri de plasă, iar un metru costă doisprezece lei. Cât costă toată plasa?', var: ['912 lei', '960 lei', '88 lei'], corect: '912 lei', bine: 'Bravo! Șaptezeci și șase ori doisprezece egal nouă sute doisprezece lei. Datorită porții, nu plătim patru metri degeaba.', rau: 'Nouă sute șaizeci de lei ar costa optzeci de metri, dar poarta nu are plasă. Șaptezeci și șase ori doisprezece egal nouă sute doisprezece lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Perimetrul e peste tot: la garduri, la rame, la pista de alergare și la bordura din jurul grădinii!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte formulele și pașii pentru perimetru.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Perimetrul poligoanelor', randuri: ['Perimetrul este suma lungimilor laturilor de pe contur.', 'Dreptunghi și paralelogram: de două ori suma a două laturi alăturate.', 'Pătrat și romb: de patru ori latura. Triunghi echilateral: de trei ori latura.', 'Latura necunoscută: semiperimetrul minus latura cunoscută.', 'Laturile se scriu în aceeași unitate de măsură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună laturile de pe contur sau folosește formula figurii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Dreptunghi: L = 26 cm, l = 14 cm. P = ?', 'Un dreptunghi are lungimea de douăzeci și șase de centimetri și lățimea de paisprezece centimetri. Care este perimetrul lui?', '80 cm', ['40 cm', '66 cm'], 'Doi ori, în paranteză, lungimea plus lățimea.'),
    b('Romb cu latura de 17 dm. P = ?', 'Un romb are latura de șaptesprezece decimetri. Care este perimetrul lui?', '68 dm', ['34 dm', '51 dm'], 'Rombul are patru laturi egale.'),
    b('Triunghi isoscel: laturile egale de 9 cm, baza de 6 cm. P = ?', 'Un triunghi isoscel are laturile egale de câte nouă centimetri și baza de șase centimetri. Care este perimetrul lui?', '24 cm', ['15 cm', '27 cm'], 'Doi ori latura egală plus baza.'),
    // mediu
    e('Un pătrat are P = 1 m. Cât are latura, în cm?', 'Un pătrat are perimetrul de un metru. Cât are latura, în centimetri?', '25 cm', ['50 cm', '4 cm'], 'Un metru are o sută de centimetri. Împarte la patru.'),
    e('Dreptunghi: P = 150 m, L = 50 m. l = ?', 'Un dreptunghi are perimetrul de o sută cincizeci de metri și lungimea de cincizeci de metri. Cât are lățimea?', '25 m', ['100 m', '75 m'], 'Află semiperimetrul, apoi scade lungimea.'),
    e('Paralelogram cu laturile de 2 dm și 15 cm. P = ? cm', 'Un paralelogram are laturile de doi decimetri și cincisprezece centimetri. Care este perimetrul lui, în centimetri?', '70 cm', ['34 cm', '35 cm'], 'Un decimetru are zece centimetri. Transformă întâi, apoi aplică formula.'),
    // de gândire
    e('Triunghi isoscel: P = 46 m, baza de 16 m. Cât are o latură egală?', 'Un triunghi isoscel are perimetrul de patruzeci și șase de metri și baza de șaisprezece metri. Cât are fiecare latură egală?', '15 m', ['30 m', '23 m'], 'Scade baza din perimetru, apoi împarte la doi.'),
    e('Grădină de 30 m pe 20 m, poartă de 2 m, plasa: 10 lei metrul. Cât costă plasa?', 'O grădină are treizeci de metri pe douăzeci de metri. Lăsăm o poartă de doi metri, iar plasa costă zece lei metrul. Cât costă plasa?', '980 lei', ['1 000 lei', '98 lei'], 'Află perimetrul, scade poarta, apoi înmulțește cu prețul unui metru.'),
  ];
}
