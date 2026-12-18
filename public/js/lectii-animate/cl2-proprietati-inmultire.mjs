// Matematică și explorarea mediului, clasa a II-a: Proprietățile înmulțirii: schimbăm ordinea factorilor; înmulțim cu 1 și cu 0. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-proprietati-inmultire', titlu: 'Secretele înmulțirii: ordinea factorilor, ori 1 și ori 0', icon: '🔄', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-proprietati-inmultire'] };
export const CAPITOLE = ['Pornim', 'Schimbăm ordinea', 'Ori 1', 'Ori 0', 'Regula'];

// prăjituri așezate pe rânduri; `rotit` = aceleași prăjituri, cu rândurile făcute coloane (se mută animat)
const grila = (randuri, coloane, e, rotit = false) => {
  const R = rotit ? coloane : randuri, C = rotit ? randuri : coloane;
  return Array.from({ length: randuri * coloane }, (_, n) => {
    const i = Math.floor(n / coloane), j = n % coloane;
    const [r, c] = rotit ? [j, i] : [i, j];
    return { k: `g${i}_${j}`, e, m: 40, x: Math.round(312 + (c - (C - 1) / 2) * 58), y: Math.round(40 + r * 54 + (4 - R) * 27) };
  });
};
// cinci copii, fiecare cu câte o minge
const COPII = ['👧', '👦', '🧒', '👧', '👦'];
const copiiMingi = COPII.flatMap((e, i) => [{ k: `c${i}`, e, m: 60, x: 92 + i * 110, y: 80 }, { k: `b${i}`, e: '⚽', m: 40, x: 92 + i * 110, y: 160 }]);
// patru farfurii goale
const farfurii = Array.from({ length: 4 }, (_, i) => ({ k: `f${i}`, e: '🍽️', m: 90, x: 100 + i * 140, y: 130 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi descoperim trei secrete ale înmulțirii. Cu ele calculăm mai repede.' },
  { c: 'C', poza: 'gandeste', t: 'Secrete? Ce fel de secrete?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite o cutie cu brioșe, așezate pe trei rânduri, câte patru pe fiecare rând. Trei ori patru egal doisprezece.', s: { obiecte: grila(3, 4, '🧁'), creta: ['3 × 4 = 12'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Acum rotim cutia. Avem patru rânduri, câte trei pe fiecare rând. Brioșele sunt aceleași!', s: { obiecte: grila(3, 4, '🧁', true), creta: ['3 × 4 = 12', '4 × 3 = ?'], cretaY: 262 } },
  { c: 'B', q: { text: '4 × 3 = ?', rostit: 'Patru ori trei. Cât fac?', var: [12, 7, 16], corect: 12, bine: 'Bravo! Tot douăsprezece brioșe. Nu s-a pierdut niciuna.', rau: 'Sunt aceleași brioșe, doar rotite: patru ori trei egal tot doisprezece.' } },
  { c: 'B', poza: 'bucuros', t: 'Primul secret: dacă schimbăm ordinea factorilor, produsul rămâne același.', s: { creta: ['3 × 4 = 12', '!4 × 3 = 12'] } },
  { c: 'B', q: { text: 'Dacă 2 × 9 = 18, cât face 9 × 2?', rostit: 'Doi ori nouă egal optsprezece. Cât face nouă ori doi?', var: [18, 11, 20], corect: 18, bine: 'Perfect! Am schimbat doar ordinea factorilor, deci tot optsprezece.', rau: 'Schimbăm ordinea factorilor, iar produsul rămâne același: optsprezece.' }, s: { obiecte: [], creta: ['2 × 9 = 18', '9 × 2 = ?'], cretaY: 120 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea secret. Cinci copii primesc fiecare câte o minge. Câte mingi sunt?', s: { obiecte: copiiMingi, creta: ['5 × 1 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Cinci mingi! Câte una pentru fiecare.', s: { creta: ['!5 × 1 = 5'] } },
  { c: 'B', poza: 'arata', t: 'Exact. Când înmulțim un număr cu unu, rezultatul este chiar numărul acela. Și unu ori șapte egal șapte.', s: { creta: ['5 × 1 = 5', '1 × 7 = 7'] } },
  { c: 'B', q: { text: '8 × 1 = ?', rostit: 'Opt ori unu. Cât fac?', var: [8, 1, 9], corect: 8, bine: 'Corect! Opt ori unu egal opt.', rau: 'Opt luat o singură dată este tot opt.' }, s: { obiecte: [], creta: ['8 × 1 = ?'], cretaY: 170 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Al treilea secret. Avem patru farfurii goale. Câte mere sunt pe ele?', s: { obiecte: farfurii, creta: ['4 × 0 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'gandeste', t: 'Pe farfurii nu e niciun măr. Deci zero mere!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Patru ori zero egal zero. Și zero ori patru egal tot zero, pentru că putem schimba ordinea factorilor.', s: { creta: ['!4 × 0 = 0', '0 × 4 = 0'], cretaY: 240 } },
  { c: 'B', q: { text: '0 × 9 = ?', rostit: 'Zero ori nouă. Cât fac?', var: [0, 9, 1], corect: 0, bine: 'Perfect! Orice număr înmulțit cu zero dă zero.', rau: 'Când unul dintre factori este zero, produsul este zero.' }, s: { obiecte: [], creta: ['0 × 9 = ?'], cretaY: 170 } },
  { c: 'B', q: { text: 'Care e mai mare: 6 × 1 sau 6 × 0?', rostit: 'Care produs este mai mare: șase ori unu sau șase ori zero?', var: ['6 × 1', '6 × 0'], corect: '6 × 1', bine: 'Corect! Șase ori unu egal șase, iar șase ori zero egal zero.', rau: 'Șase ori unu egal șase. Șase ori zero egal zero. Șase este mai mare.' }, s: { creta: ['6 × 1   sau   6 × 0'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei secrete ale înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Secretele înmulțirii', randuri: ['Schimbăm ordinea factorilor, produsul rămâne: 3 × 4 = 4 × 3.', 'Ori 1, numărul rămâne la fel: 8 × 1 = 8.', 'Ori 0, produsul este 0: 9 × 0 = 0.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Schimbarea ordinii factorilor nu schimbă produsul. Ori unu, numărul rămâne la fel. Ori zero, produsul este zero.' });
  return [
    e('7 × 3 = 3 × ?', 'Șapte ori trei egal trei ori cât?', 7, [3, 21]),
    e('1 × 10 = ?', 'Unu ori zece. Cât fac?', 10, [1, 11]),
    e('5 × 0 = ?', 'Cinci ori zero. Cât fac?', 0, [5, 1]),
    e('9 × 1 = ?', 'Nouă ori unu. Cât fac?', 9, [1, 10]),
    e('0 × 1 = ?', 'Zero ori unu. Cât fac?', 0, [1]),
    e('4 × 2 = 8, deci 2 × 4 = ?', 'Patru ori doi egal opt. Cât face doi ori patru?', 8, [6, 16]),
  ];
}
