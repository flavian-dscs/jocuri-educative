// Matematică și explorarea mediului, clasa I: Adunarea și scăderea zecilor întregi. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-zeci-intregi', titlu: 'Adunăm și scădem zeci întregi', icon: '💯', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: '1-matematica-zeci-intregi', joc: '/games/matematica-aventurilor/', programa: ['1-matematica-zeci-intregi'] };
export const CAPITOLE = ['Pornim', 'Adunăm zeci', 'Scădem zeci', 'Regula'];

// cutii cu câte 10 ouă; cele luate sunt tăiate
const cutii = (n, { noi = 0, luate = 0 } = {}) => Array.from({ length: n + noi }, (_, i) => ({
  k: `c${i}`, w: '🥚×10', box: true, bg: i >= n ? '#bbf7d0' : '#fef3c7', m: 26, x: 80 + (i % 5) * 116, y: i < 5 ? 80 : 160, tai: i >= n + noi - luate,
}));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem numere rotunde: zece, douăzeci, treizeci și așa mai departe.' },
  { c: 'C', poza: 'gandeste', t: 'Numere rotunde? Cum adică?' },
  { c: 'B', poza: 'arata', t: 'Sunt numerele care se termină cu zero. Fiecare cutie are zece ouă. Trei cutii înseamnă treizeci de ouă.', s: { obiecte: cutii(3), creta: ['3 cutii = 30 de ouă'], cretaY: 270 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai aducem două cutii. Câte cutii avem? Trei și cu două fac cinci cutii. Deci cincizeci de ouă!', s: { obiecte: cutii(3, { noi: 2 }), creta: ['3 + 2 = 5', '!30 + 20 = 50'] } },
  { c: 'B', poza: 'arata', t: 'Trucul: adunăm zecile ca pe niște numere mici, apoi punem zero la sfârșit.' },
  { c: 'B', q: { text: '40 + 30 = ?', rostit: 'Patruzeci plus treizeci', var: [70, 7, 43], corect: 70, bine: 'Bravo! Patru zeci și trei zeci fac șapte zeci: șaptezeci.', rau: 'Patru și cu trei fac șapte, deci patru zeci și trei zeci fac șaptezeci.' }, s: { obiecte: cutii(4, { noi: 3 }), creta: ['40 + 30 = ?'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și la scădere merge la fel?', s: { obiecte: cutii(6), creta: ['60 − 20 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Da! Avem șase cutii. Vindem două. Rămân patru cutii, adică patruzeci de ouă.', s: { obiecte: cutii(6, { luate: 2 }), creta: ['6 − 2 = 4', '!60 − 20 = 40'] } },
  { c: 'B', q: { text: '90 − 50 = ?', rostit: 'Nouăzeci minus cincizeci', var: [40, 4, 50], corect: 40, bine: 'Corect! Nouă zeci minus cinci zeci fac patru zeci: patruzeci.', rau: 'Nouă minus cinci fac patru, deci nouăzeci minus cincizeci fac patruzeci.' }, s: { obiecte: cutii(9, { luate: 5 }), creta: ['90 − 50 = ?'] } },
  { c: 'B', q: { text: '50 + 50 = ?', rostit: 'Cincizeci plus cincizeci', var: [100, 10, 55], corect: 100, bine: 'Super! Zece zeci fac o sută!', rau: 'Cinci zeci și încă cinci zeci fac zece zeci, adică o sută.' }, s: { obiecte: cutii(5, { noi: 5 }), creta: ['50 + 50 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Zece cutii a câte zece ouă: o sută de ouă! Ce omletă mare!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte trucul cu zecile întregi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Zeci întregi', randuri: ['Calculăm cu zecile ca la numerele mici.', 'Apoi punem zero la sfârșit.', '30 + 20: 3 + 2 = 5, deci 50.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Calculează cu zecile ca la numerele mici, apoi pune zero la sfârșit.' });
  return [
    e('20 + 30 = ?', 'Douăzeci plus treizeci', 50, [5, 23]),
    e('70 − 40 = ?', 'Șaptezeci minus patruzeci', 30, [3, 110]),
    e('10 + 60 = ?', 'Zece plus șaizeci', 70, [16, 60]),
    e('80 − 80 = ?', 'Optzeci minus optzeci', 0, [80, 10]),
    e('40 + 40 = ?', 'Patruzeci plus patruzeci', 80, [8, 44]),
    e('100 − 30 = ?', 'O sută minus treizeci', 70, [7, 130]),
  ];
}
