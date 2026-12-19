// Matematică, clasa a IV-a: Perimetrul poligoanelor – suma lungimilor laturilor; formulele: dreptunghi (P = 2 × L + 2 × l),
// pătrat (P = 4 × l), triunghi (isoscel, echilateral); latura necunoscută când știm perimetrul (pătrat, dreptunghi, triunghi),
// cu probă; probleme practice: gardul și prețul lui, rama, turele de alergare. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-perimetrul', titlu: 'Perimetrul poligoanelor', icon: '📏', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-perimetrul'] };
export const CAPITOLE = ['Pornim', 'Formulele', 'Latura necunoscută', 'Probleme practice', 'Regula'];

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
// Un poligon desenat la scară (o unitate de lungime = u pixeli). et[i] = eticheta laturii de la vârful i la următorul ('' = fără);
// val[i] = lungimea adevărată când eticheta e „?”. Eticheta stă în afara figurii, lângă mijlocul laturii.
const POLIGON = (vf, et, { u = 10, f = '#22c55e', val = {} } = {}) => {
  const PX = 76, PY = 34;
  const xs = vf.map((p) => p[0]), ys = vf.map((p) => p[1]), mx = Math.min(...xs), my = Math.min(...ys);
  const W = R((Math.max(...xs) - mx) * u + 2 * PX), H = R((Math.max(...ys) - my) * u + 2 * PY);
  const P = vf.map(([x, y]) => [R((x - mx) * u + PX), R((y - my) * u + PY)]);
  let s = `<polygon class="f" points="${P.map((p) => p.join(',')).join(' ')}" fill="${f}" fill-opacity=".35" stroke="#fde68a" stroke-width="4" stroke-linejoin="round"/>`;
  et.forEach((w, i) => {
    if (!w) return;
    const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let n = [dy / l, -dx / l];
    if (inauntru([m[0] + n[0] * 4, m[1] + n[1] * 4], P)) n = [-n[0], -n[1]];
    const d = 13 + Math.abs(n[0]) * (w.length * 5.6 - 3);
    s += `<text class="lat" data-e="${i}"${val[i] ? ` data-v="${val[i]}"` : ''} x="${R(m[0] + n[0] * d)}" y="${R(m[1] + n[1] * d + 7)}" font-size="20" font-family="Arial" font-weight="700" fill="${w === '?' ? '#f9a8d4' : '#fff'}" text-anchor="middle">${w}</text>`;
  });
  return { img: svg(s, W, H), W, H };
};
const fig = (k, p, x = 312, y = 140) => ({ k, img: p.img, x, y, m: p.W, h: p.H });
const drept = (L, l, u, unit, f, ascunse = {}) => POLIGON([[0, 0], [L, 0], [L, l], [0, l]], [ascunse[0] ?? `${L} ${unit}`, ascunse[1] ?? `${l} ${unit}`, ascunse[2] ?? `${L} ${unit}`, ascunse[3] ?? `${l} ${unit}`], { u, f, val: ascunse.val });
const H35 = (35 * Math.sqrt(3)) / 2;
// triunghiul cu laturile de 15, 13 și 12 cm: vârful de sus se află din cele trei lungimi
const TX = (12 * 12 - 13 * 13 + 15 * 15) / 30, TY = Math.sqrt(144 - TX * TX);

const FIG = {
  trapez: POLIGON([[3, 0], [7, 0], [10, 4], [0, 4]], ['4 cm', '5 cm', '10 cm', '5 cm'], { u: 22, f: '#a855f7' }),
  gradina: drept(15, 8, 14, 'm', '#22c55e'),
  d24: drept(24, 16, 8, 'cm', '#3b82f6'),
  patrat25: POLIGON([[0, 0], [25, 0], [25, 25], [0, 25]], ['25 m', '25 m', '25 m', '25 m'], { u: 7, f: '#f97316' }),
  isoscel: POLIGON([[5, 0], [10, 12], [0, 12]], ['13 cm', '10 cm', '13 cm'], { u: 14, f: '#3b82f6' }),
  echilateral: POLIGON([[17.5, 0], [35, H35], [0, H35]], ['35 mm', '35 mm', '35 mm'], { u: 5, f: '#a855f7' }),
  patrat96: POLIGON([[0, 0], [24, 0], [24, 24], [0, 24]], ['?', '', '', ''], { u: 7, f: '#f97316', val: { 0: '24 cm' } }),
  d15: drept(15, 10, 12, 'm', '#22c55e', { 1: '?', 2: '', 3: '', val: { 1: '10 m' } }),
  tri40: POLIGON([[0, TY], [15, TY], [TX, 0]], ['15 cm', '?', '12 cm'], { u: 13, f: '#3b82f6', val: { 1: '13 cm' } }),
  gard: drept(40, 25, 5, 'm', '#22c55e'),
  rama: drept(30, 20, 8, 'cm', '#a16207'),
  teren: drept(100, 50, 2.4, 'm', '#16a34a'),
};

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Perimetrul îl cunoști din clasa a treia: drumul din jurul figurii. Azi îl calculăm cu formule, aflăm o latură necunoscută și rezolvăm probleme cu garduri, rame și ture de alergare.' },
  { c: 'C', poza: 'gandeste', t: 'Perimetrul este suma lungimilor tuturor laturilor. Îl notăm cu litera P.' },
  { c: 'B', poza: 'arata', t: 'Exact, și asta merge la orice poligon. Patrulaterul acesta are laturile de patru, cinci, zece și cinci centimetri. Le adunăm pe toate: perimetrul are douăzeci și patru de centimetri.', s: { obiecte: [fig('f', FIG.trapez, 312, 130)], creta: ['P = 4 cm + 5 cm + 10 cm + 5 cm = 24 cm'], cretaY: 290 } },

  // Formulele
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să lucrăm mai repede, folosim formule. Dreptunghiul are două lungimi egale, notate cu L mare, și două lățimi egale, notate cu l mic. Perimetrul lui este de două ori lungimea plus de două ori lățimea.', s: { obiecte: [fig('f', FIG.gradina, 312, 125)], creta: ['P = 2 × L + 2 × l'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Pentru grădina de cincisprezece metri pe opt metri: doi ori cincisprezece fac treizeci, doi ori opt fac șaisprezece, iar treizeci plus șaisprezece fac patruzeci și șase de metri.', s: { creta: ['P = 2 × L + 2 × l', '!P = 2 × 15 + 2 × 8 = 30 + 16 = 46 m'], cretaY: 260 } },
  { c: 'B', q: { text: 'Dreptunghi: L = 24 cm, l = 16 cm. P = ?', rostit: 'Un dreptunghi are lungimea de douăzeci și patru de centimetri și lățimea de șaisprezece centimetri. Care este perimetrul lui?', var: ['80 cm', '40 cm', '64 cm'], corect: '80 cm', bine: 'Bravo! Doi ori douăzeci și patru fac patruzeci și opt, doi ori șaisprezece fac treizeci și doi. Împreună: optzeci de centimetri.', rau: 'Patruzeci este doar o lungime plus o lățime. Dreptunghiul are câte două: patruzeci și opt plus treizeci și doi egal optzeci de centimetri.' }, s: { obiecte: [fig('f', FIG.d24, 312, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pătratul are toate cele patru laturi egale, iar formula lui este: P egal patru ori latura. Un pătrat cu latura de douăzeci și cinci de metri are perimetrul de o sută de metri.', s: { obiecte: [fig('f', FIG.patrat25, 312, 135)], creta: ['P = 4 × l', 'P = 4 × 25 = 100 m'], cretaY: 285 } },
  { c: 'B', poza: 'arata', t: 'La triunghi adunăm cele trei laturi. Când două laturi sunt egale, triunghiul este isoscel: doi ori treisprezece plus zece fac treizeci și șase de centimetri. Când toate sunt egale, triunghiul este echilateral, iar perimetrul este de trei ori latura.', s: { obiecte: [fig('f', FIG.isoscel, 312, 130)], creta: ['P = 2 × 13 + 10 = 26 + 10 = 36 cm'], cretaY: 290 } },
  { c: 'B', q: { text: 'Triunghi echilateral cu latura de 35 mm. P = ?', rostit: 'Un triunghi echilateral are toate cele trei laturi de câte treizeci și cinci de milimetri. Care este perimetrul lui?', var: ['105 mm', '70 mm', '140 mm'], corect: '105 mm', bine: 'Corect! Trei laturi egale: trei ori treizeci și cinci egal o sută cinci milimetri.', rau: 'Triunghiul are trei laturi, nu două sau patru. Trei ori treizeci și cinci egal o sută cinci milimetri.' }, s: { obiecte: [fig('f', FIG.echilateral, 312, 135)], creta: [] } },

  // Latura necunoscută
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum mergem invers: știm perimetrul și căutăm o latură. Un pătrat are perimetrul de nouăzeci și șase de centimetri. Cum are patru laturi egale, împărțim la patru: latura are douăzeci și patru de centimetri.', s: { obiecte: [fig('f', FIG.patrat96, 312, 120)], creta: ['P = 96 cm', 'l = 96 : 4 = 24 cm'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Un dreptunghi are perimetrul de cincizeci de metri și lungimea de cincisprezece metri. O lungime și o lățime fac jumătate din perimetru: cincizeci împărțit la doi egal douăzeci și cinci. Lățimea este douăzeci și cinci minus cincisprezece, adică zece metri.', s: { obiecte: [fig('f', FIG.d15, 312, 110)], creta: ['P = 50 m', 'L + l = 50 : 2 = 25 m', '!l = 25 − 15 = 10 m'], cretaY: 230 } },
  { c: 'B', poza: 'bucuros', t: 'Facem proba: doi ori cincisprezece plus doi ori zece egal treizeci plus douăzeci, adică cincizeci de metri. Se potrivește!', s: { creta: ['P = 50 m', 'L + l = 50 : 2 = 25 m', '!l = 25 − 15 = 10 m', 'proba: 2 × 15 + 2 × 10 = 30 + 20 = 50 m'] } },
  { c: 'B', q: { text: 'Dreptunghi: P = 60 cm, L = 18 cm. l = ?', rostit: 'Un dreptunghi are perimetrul de șaizeci de centimetri și lungimea de optsprezece centimetri. Cât are lățimea?', var: ['12 cm', '42 cm', '24 cm'], corect: '12 cm', bine: 'Bravo! Jumătate din perimetru este treizeci, iar treizeci minus optsprezece egal doisprezece centimetri.', rau: 'Întâi împărțim perimetrul la doi: șaizeci împărțit la doi egal treizeci. Apoi scădem lungimea: treizeci minus optsprezece egal doisprezece centimetri.' }, s: { obiecte: [], creta: ['P = 60 cm', 'L = 18 cm', 'l = ?'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'La triunghi e și mai simplu. Perimetrul are patruzeci de centimetri, iar două laturi au doisprezece și cincisprezece centimetri. A treia latură este ce rămâne: patruzeci minus doisprezece minus cincisprezece egal treisprezece centimetri.', s: { obiecte: [fig('f', FIG.tri40, 312, 125)], creta: ['P = 40 cm', '40 − 12 − 15 = 13 cm'], cretaY: 270 } },
  { c: 'B', q: { text: 'Triunghi: P = 30 dm, două laturi de 8 dm și 10 dm. A treia = ?', rostit: 'Un triunghi are perimetrul de treizeci de decimetri și două laturi de opt și zece decimetri. Cât are a treia latură?', var: ['12 dm', '18 dm', '22 dm'], corect: '12 dm', bine: 'Corect! Opt plus zece fac optsprezece, iar treizeci minus optsprezece egal doisprezece decimetri.', rau: 'Scădem din perimetru ambele laturi cunoscute: treizeci minus opt minus zece egal doisprezece decimetri.' }, s: { obiecte: [], creta: [] } },

  // Probleme practice
  { cap: 3, c: 'B', poza: 'arata', t: 'O grădină dreptunghiulară are patruzeci de metri lungime și douăzeci și cinci de metri lățime. Gardul din jurul ei are cât perimetrul: doi ori patruzeci plus doi ori douăzeci și cinci, adică o sută treizeci de metri.', s: { obiecte: [fig('f', FIG.gard, 312, 115)], creta: ['P = 2 × 40 + 2 × 25 = 80 + 50 = 130 m'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Un metru de gard costă douăzeci de lei. Pentru tot gardul plătim o sută treizeci ori douăzeci, adică două mii șase sute de lei.', s: { creta: ['P = 2 × 40 + 2 × 25 = 80 + 50 = 130 m', '!cost: 130 × 20 = 2 600 lei'] } },
  { c: 'B', q: { text: 'O ramă are 30 cm pe 20 cm. Câți cm de baghetă trebuie?', rostit: 'O ramă de tablou are treizeci de centimetri pe douăzeci de centimetri. Câți centimetri de baghetă trebuie pentru ea?', var: ['100 cm', '50 cm', '600 cm'], corect: '100 cm', bine: 'Bravo! Bagheta merge pe margine: doi ori treizeci plus doi ori douăzeci egal o sută de centimetri.', rau: 'Bagheta înconjoară tabloul, deci calculăm perimetrul: șaizeci plus patruzeci egal o sută de centimetri. Șase sute ar fi treizeci ori douăzeci, care nu este perimetrul.' }, s: { obiecte: [fig('f', FIG.rama, 312, 135), { k: 'ra', e: '🖼️', m: 60, x: 560, y: 70 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ultima problemă. Un copil aleargă de trei ori în jurul unui teren lung de o sută de metri și lat de cincizeci de metri. O tură are cât perimetrul terenului: trei sute de metri.', s: { obiecte: [fig('f', FIG.teren, 312, 120), { k: 'ra', e: '🏃', m: 60, x: 560, y: 70 }], creta: ['o tură: 2 × 100 + 2 × 50 = 300 m'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câți metri aleargă copilul în 3 ture?', rostit: 'O tură are trei sute de metri. Câți metri aleargă copilul în trei ture?', var: ['900 m', '300 m', '450 m'], corect: '900 m', bine: 'Bravo! Trei ture a câte trei sute de metri: nouă sute de metri.', rau: 'Trei sute de metri este o singură tură. În trei ture: trei ori trei sute egal nouă sute de metri.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi aflu perimetrul, apoi văd ce mai cere problema: prețul, turele sau o latură.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte formulele perimetrului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Perimetrul poligoanelor', randuri: ['Perimetrul este suma lungimilor tuturor laturilor.', 'Dreptunghi: de două ori lungimea plus de două ori lățimea.', 'Pătrat: de patru ori latura. Triunghi echilateral: de trei ori latura.', 'Lățimea: jumătate din perimetru minus lungimea.', 'Rezultatul are aceeași unitate de măsură ca laturile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună toate laturile sau folosește formula figurii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Pătrat cu latura de 18 cm. P = ?', 'Un pătrat are latura de optsprezece centimetri. Care este perimetrul lui?', '72 cm', ['36 cm', '324 cm'], 'Pătratul are patru laturi egale: înmulțește latura cu patru.'),
    e('Dreptunghi: L = 35 m, l = 15 m. P = ?', 'Un dreptunghi are lungimea de treizeci și cinci de metri și lățimea de cincisprezece metri. Care este perimetrul lui?', '100 m', ['50 m', '525 m'], 'De două ori lungimea plus de două ori lățimea.'),
    e('Triunghi cu laturile de 14, 17 și 20 cm. P = ?', 'Un triunghi are laturile de paisprezece, șaptesprezece și douăzeci de centimetri. Care este perimetrul lui?', '51 cm', ['41 cm', '61 cm']),
    e('Un pătrat are P = 84 dm. Cât are latura?', 'Un pătrat are perimetrul de optzeci și patru de decimetri. Cât are latura?', '21 dm', ['42 dm', '80 dm'], 'Perimetrul pătratului este de patru ori latura: împarte la patru.'),
    e('Dreptunghi: P = 70 m, L = 20 m. l = ?', 'Un dreptunghi are perimetrul de șaptezeci de metri și lungimea de douăzeci de metri. Cât are lățimea?', '15 m', ['50 m', '30 m'], 'Împarte perimetrul la doi, apoi scade lungimea.'),
    e('O ramă pătrată are latura de 45 cm. Câți cm de baghetă trebuie?', 'O ramă pătrată are latura de patruzeci și cinci de centimetri. Câți centimetri de baghetă trebuie pentru ea?', '180 cm', ['90 cm', '135 cm'], 'Bagheta înconjoară rama: calculează perimetrul pătratului.'),
  ];
}
