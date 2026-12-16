// Matematică și explorarea mediului, clasa a II-a: Numere pare și impare. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-pare-impare', titlu: 'Numere pare și impare', icon: '🧦', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: '2-matematica-pare-impare', joc: '/games/matematica-aventurilor/', programa: ['2-matematica-pare-impare'] };
export const CAPITOLE = ['Pornim', 'Perechi', 'Încearcă tu', 'Regula'];

// n șosete așezate în perechi (două câte două, una sub alta); șoseta fără pereche e luminată
const perechi = (n) => Array.from({ length: n }, (_, i) => ({ k: `s${i}`, e: '🧦', x: 70 + Math.floor(i / 2) * 80, y: i % 2 ? 160 : 80, m: 60, lumina: n % 2 === 1 && i === n - 1 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi împărțim numerele în două familii: numere pare și numere impare.' },
  { c: 'C', poza: 'gandeste', t: 'Pare și impare? Cum le deosebesc?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu șosete! Uite șase șosete. Le punem două câte două, în perechi. Fiecare are o pereche!', s: { obiecte: perechi(6), creta: ['6 este număr PAR'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Acum uite șapte șosete. Le punem în perechi și… una rămâne singură! Șapte este număr impar.', s: { obiecte: perechi(7), creta: ['7 este număr IMPAR'] } },
  { c: 'B', q: { text: '5 este par sau impar?', rostit: 'Cinci este număr par sau impar?', var: ['par', 'impar'], corect: 'impar', bine: 'Bravo! La cinci, o șosetă rămâne fără pereche: impar.', rau: 'Facem perechi: două, patru, și una rămâne singură. Cinci este impar.' }, s: { obiecte: perechi(5), creta: ['5 = ?'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar la numere mari, nu pot desena atâtea șosete!', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Nu trebuie! Te uiți doar la ultima cifră. Dacă e zero, doi, patru, șase sau opt, numărul e par.', s: { obiecte: [0, 2, 4, 6, 8].map((n, i) => ({ k: `p${n}`, w: String(n), box: true, bg: '#bbf7d0', m: 40, x: 120 + i * 96, y: 100 })), creta: ['cifre pare: 0, 2, 4, 6, 8'] } },
  { c: 'B', poza: 'arata', t: 'Dacă ultima cifră e unu, trei, cinci, șapte sau nouă, numărul e impar.', s: { obiecte: [1, 3, 5, 7, 9].map((n, i) => ({ k: `i${n}`, w: String(n), box: true, bg: '#fecaca', m: 40, x: 120 + i * 96, y: 100 })), creta: ['cifre impare: 1, 3, 5, 7, 9'] } },
  { c: 'B', q: { text: '48 este par sau impar?', rostit: 'Patruzeci și opt este par sau impar?', var: ['par', 'impar'], corect: 'par', bine: 'Corect! Se termină cu opt, deci este par.', rau: 'Ultima cifră este opt, o cifră pară. Patruzeci și opt este par.' }, s: { obiecte: [{ k: 'n', w: '48', box: true, m: 60, x: 312, y: 130 }], creta: [] } },
  { c: 'B', q: { text: 'Care număr este impar?', var: [20, 33, 56], corect: 33, bine: 'Perfect! Treizeci și trei se termină cu trei: impar.', rau: 'Uită-te la ultima cifră: trei este impar.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cum recunoaștem numerele pare și impare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Pare și impare', randuri: ['Par: toate au pereche (0, 2, 4, 6, 8 la sfârșit).', 'Impar: unul rămâne singur (1, 3, 5, 7, 9 la sfârșit).', 'Ne uităm doar la ultima cifră.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uită-te la ultima cifră: 0, 2, 4, 6, 8 înseamnă par.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('14 este…', 'Paisprezece este par sau impar?', 'par', ['impar']),
    e('9 este…', 'Nouă este par sau impar?', 'impar', ['par']),
    e('Care e par?', 'Care număr este par?', 72, [35, 81]),
    e('Care e impar?', 'Care număr este impar?', 47, [60, 18]),
    e('100 este…', 'O sută este par sau impar?', 'par', ['impar']),
    e('După 6, următorul număr par este…', 'Care este următorul număr par după șase?', 8, [7, 9]),
  ];
}
