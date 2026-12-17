// Matematică și explorarea mediului, clasa I: Scăderea cu trecere peste ordin (0–20). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-scadere-20', titlu: 'Scăderea cu trecere peste 10', icon: '➖', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: '1-matematica-scadere-0-20-cu', joc: '/games/matematica-aventurilor/', programa: ['1-matematica-scadere-0-20-cu'] };
export const CAPITOLE = ['Pornim', 'Coborâm la 10', 'Încearcă tu', 'Regula'];

// n bile: primele 10 pe rândul de sus, restul dedesubt; cele luate sunt tăiate (de la coadă spre început)
const bile = (n, luate = 0, lumina = []) => Array.from({ length: n }, (_, i) => ({
  k: `b${i}`, e: i < 10 ? '🔴' : '🔵', x: i < 10 ? 70 + i * 54 : 70 + (i - 10) * 54, y: i < 10 ? 70 : 150, m: 46, tai: i >= n - luate, lumina: lumina.includes(i),
}));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm un truc pentru scăderi mai grele, când trecem pe sub zece.' },
  { c: 'C', poza: 'gandeste', t: 'Treisprezece minus cinci? Hmm, cum fac?', s: { obiecte: bile(13), creta: ['13 − 5 = ?'], cretaY: 235 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite: treisprezece înseamnă zece bile roșii și trei bile albastre.', s: { obiecte: bile(13, 0, [10, 11, 12]) } },
  { c: 'B', poza: 'arata', t: 'Trebuie să luăm cinci. Întâi luăm cele trei bile albastre și coborâm exact la zece.', s: { obiecte: bile(13, 3), creta: ['13 − 5 = ?', '13 − 3 = 10'] } },
  { c: 'B', q: { text: 'Câte mai avem de luat?', rostit: 'Trebuia să luăm cinci și am luat trei. Câte mai avem de luat?', var: [1, 2, 3], corect: 2, bine: 'Exact! Cinci înseamnă trei și cu doi. Mai luăm două.', rau: 'Cinci înseamnă trei și cu doi. Mai avem de luat două.' } },
  { c: 'B', poza: 'arata', t: 'Din zece luăm două și rămân opt. Deci treisprezece minus cinci egal opt!', s: { obiecte: bile(13, 5), creta: ['13 − 3 = 10', '10 − 2 = 8', '!13 − 5 = 8'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}: cincisprezece minus șapte.', s: { obiecte: bile(15), creta: ['15 − 7 = ?'] } },
  { c: 'B', q: { text: '15 − 5 = ?', rostit: 'Întâi coborâm la zece. Cincisprezece minus cinci egal…', var: [9, 10, 11], corect: 10, bine: 'Bravo! Am ajuns la zece.', rau: 'Luăm cele cinci bile albastre și rămân zece.' }, s: { obiecte: bile(15, 5), creta: ['15 − 7 = ?', '15 − 5 = ?'] } },
  { c: 'B', q: { text: '10 − 2 = ?', rostit: 'Șapte înseamnă cinci și cu doi. Mai luăm două din zece. Cât rămâne?', var: [7, 8, 12], corect: 8, bine: 'Perfect! Cincisprezece minus șapte egal opt.', rau: 'Zece minus doi egal opt.' }, s: { obiecte: bile(15, 7), creta: ['15 − 5 = 10', '10 − 2 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi cobor la zece, apoi scad ce a mai rămas!', s: { creta: ['15 − 5 = 10', '10 − 2 = 8', '!15 − 7 = 8'] } },
  { c: 'B', q: { text: '12 − 4 = ?', rostit: 'Ultima: doisprezece minus patru. Întâi minus doi, apoi încă minus doi.', var: [6, 8, 9], corect: 8, bine: 'Super! Doisprezece minus doi fac zece, zece minus doi fac opt.', rau: 'Doisprezece minus doi fac zece, apoi zece minus doi fac opt.' }, s: { obiecte: bile(12), creta: ['12 − 4 = ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte trucul coborâtului la zece.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Scădem peste 10', randuri: ['Întâi coborâm la 10.', 'Apoi scădem ce a mai rămas.', '13 − 5: 13 − 3 = 10, 10 − 2 = 8.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Întâi coboară la 10, apoi scade ce a mai rămas.' });
  return [
    e('11 − 3 = ?', 'Unsprezece minus trei', 8, [7, 9]),
    e('14 − 6 = ?', 'Paisprezece minus șase', 8, [9, 7]),
    e('12 − 5 = ?', 'Doisprezece minus cinci', 7, [6, 8]),
    e('16 − 8 = ?', 'Șaisprezece minus opt', 8, [9, 7]),
    e('13 − 4 = ?', 'Treisprezece minus patru', 9, [8, 10]),
    e('17 − 9 = ?', 'Șaptesprezece minus nouă', 8, [7, 9]),
  ];
}
