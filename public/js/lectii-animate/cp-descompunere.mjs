// Matematică și explorarea mediului, clasa pregătitoare: Compunem și descompunem grupuri de obiecte (până la 10). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-descompunere', titlu: 'Compunem și descompunem numerele până la 10', icon: '🧩', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-descompunere-0-10'] };
export const CAPITOLE = ['Pornim', 'Desfacem', 'Punem împreună', 'Regula'];

// două grupuri, în stânga și în dreapta tablei, fiecare cu numărul lui dedesubt
const grup = (p, e, n, x0, y = 110, { arata = true, semn } = {}) => {
  const ob = Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, x: x0 + (i % 3) * 64 - 64, y: y + Math.floor(i / 3) * 64, m: 52 }));
  return arata ? [...ob, { k: `${p}n`, w: semn ?? String(n), box: true, m: 34, x: x0, y: 300 }] : ob;
};
const doua = (e1, a, e2, b, opt = {}) => [...grup('s', e1, a, 170, 110, opt.st), ...grup('d', e2, b, 454, 110, opt.dr), { k: 'si', w: 'și', box: true, m: 30, x: 312, y: 300 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi desfacem un grup în două grupuri mai mici, apoi le punem la loc.' },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când împart bomboanele cu fratele meu?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Uite cinci bomboane. Pun două într-o parte și trei în cealaltă. Cinci înseamnă doi și trei.', s: { obiecte: doua('🍬', 2, '🍬', 3), creta: ['5 = 2 și 3'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Dar le pot împărți și altfel: una și patru. Tot cinci bomboane sunt!', s: { obiecte: doua('🍬', 1, '🍬', 4), creta: ['5 = 1 și 4'], cretaY: 30 } },
  { c: 'B', q: { text: 'Șase flori: patru roșii și câte galbene?', rostit: 'Avem șase flori. Patru sunt roșii. Câte sunt galbene?', var: [1, 2, 3], corect: 2, bine: 'Bravo! Șase înseamnă patru și doi.', rau: 'Numărăm florile galbene: unu, doi. Șase înseamnă patru și doi.' }, s: { obiecte: doua('🌹', 4, '🌼', 2, { dr: { semn: '?' } }), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum invers: punem grupurile împreună. Trei mașinuțe și încă patru mașinuțe fac șapte mașinuțe.', s: { obiecte: doua('🚗', 3, '🚙', 4), creta: ['3 și 4 fac 7'], cretaY: 30 } },
  { c: 'B', q: { text: 'Două pisici și încă trei pisici. Câte pisici sunt împreună?', rostit: 'Două pisici și încă trei pisici. Câte pisici sunt împreună?', var: [4, 5, 6], corect: 5, bine: 'Corect! Doi și trei fac cinci.', rau: 'Le numărăm pe toate: unu, doi, trei, patru, cinci. Doi și trei fac cinci.' }, s: { obiecte: doua('🐱', 2, '🐈', 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Zece se poate desface în multe feluri: cinci și cinci, șase și patru, nouă și unu.', s: { obiecte: [{ k: 'maini', e: '🖐️🖐️', x: 312, y: 120, m: 110 }], creta: ['10 = 5 și 5', '10 = 6 și 4', '10 = 9 și 1'], cretaY: 220 } },
  { c: 'B', q: { text: 'Zece degete: cinci la o mână și câte la cealaltă?', rostit: 'Avem zece degete. Cinci la o mână. Câte la cealaltă?', var: [4, 5, 6], corect: 5, bine: 'Perfect! Zece înseamnă cinci și cinci.', rau: 'La fiecare mână avem cinci degete. Zece înseamnă cinci și cinci.' }, s: { creta: [], obiecte: [{ k: 'maini', e: '🖐️🖐️', x: 312, y: 140, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: un grup se poate desface în două grupuri, iar două grupuri se pot pune împreună.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Compunem și descompunem', randuri: ['Desfacem: 5 = 2 și 3 = 1 și 4', 'Punem împreună: 3 și 4 fac 7', '10 = 5 și 5 = 6 și 4'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Numără obiectele din fiecare grup. Poți folosi degetele.' });
  return [
    e('7 = 3 și ?', 'Șapte înseamnă trei și cât?', 4, [3, 5]),
    e('4 = 2 și ?', 'Patru înseamnă doi și cât?', 2, [1, 3]),
    e('8 = 5 și ?', 'Opt înseamnă cinci și cât?', 3, [2, 4]),
    e('2 și 6 fac…', 'Doi și șase fac cât?', 8, [7, 9]),
    e('6 = 1 și ?', 'Șase înseamnă unu și cât?', 5, [4, 6]),
    e('🍎🍎🍎 și 🍎 fac…', 'Trei mere și încă un măr fac câte mere?', 4, [3, 5]),
  ];
}
