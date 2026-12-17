// Matematică și explorarea mediului, clasa pregătitoare: Comparăm și ordonăm numerele de la 0 la 10; vecinii unui număr. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-comparam-10', titlu: 'Comparăm și ordonăm numerele până la 10', icon: '📏', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-comparare-ordonare-0-10'] };
export const CAPITOLE = ['Pornim', 'Mai mare, mai mic', 'Axa și vecinii', 'În ordine', 'Regula'];

// axa numerelor 0–10: căsuțe pe un rând; `lum` = numerele luminate, `ales` = numărul colorat, `ascunse` = cu „?”
const axa = ({ lum = [], ales = null, ascunse = [], y = 300 } = {}) =>
  Array.from({ length: 11 }, (_, i) => ({ k: `a${i}`, w: ascunse.includes(i) ? '?' : String(i), box: true, m: 30, x: 32 + i * 56, y, bg: i === ales ? '#fde68a' : '#fff', lumina: lum.includes(i) }));
const rand = (p, e, n, y) => Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, x: 90 + i * 90, y, m: 60 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm numerele până la zece și le punem în ordine.' },
  { c: 'C', poza: 'gandeste', t: 'Cum știu care număr este mai mare?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne uităm la grupuri. Trei mere și cinci pere. Facem perechi: rămân două pere fără pereche. Cinci este mai mare decât trei.', s: { obiecte: [...rand('m', '🍎', 3, 80), ...rand('p', '🍐', 5, 180).map((o, i) => (i > 2 ? { ...o, lumina: true } : o)), { k: 'n3', w: '3', box: true, m: 34, x: 590, y: 80 }, { k: 'n5', w: '5', box: true, m: 34, x: 590, y: 180, bg: '#fde68a' }] } },
  { c: 'B', poza: 'arata', t: 'Și mai simplu: când numărăm, numărul mai mare vine mai târziu. Cinci vine după trei, deci cinci este mai mare.', s: { obiecte: axa({ lum: [3, 5], ales: 5, y: 160 }) } },
  { c: 'B', q: { text: 'Care număr este mai mare: 6 sau 4?', rostit: 'Care număr este mai mare: șase sau patru?', var: [4, 6], corect: 6, bine: 'Bravo! Șase vine după patru, deci este mai mare.', rau: 'Numărăm: patru, cinci, șase. Șase vine mai târziu, deci e mai mare.' }, s: { obiecte: axa({ y: 160 }) } },
  { c: 'B', q: { text: 'Care număr este mai mic: 2 sau 8?', rostit: 'Care număr este mai mic: doi sau opt?', var: [2, 8], corect: 2, bine: 'Corect! Doi vine înainte de opt, deci este mai mic.', rau: 'Doi vine mai devreme când numărăm. Doi este mai mic.' }, s: { obiecte: axa({ y: 160 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe axa numerelor, numerele stau în ordine, ca la coadă: zero, unu, doi și tot așa, până la zece.', s: { obiecte: axa({ y: 160 }) } },
  { c: 'B', poza: 'arata', t: 'Numărul dinainte și numărul de după sunt vecinii lui. Vecinii lui cinci sunt patru și șase.', s: { obiecte: axa({ y: 160, ales: 5, lum: [4, 6] }) } },
  { c: 'B', q: { text: 'Care sunt vecinii lui 7?', rostit: 'Care sunt vecinii numărului șapte?', var: ['5 și 9', '6 și 8', '7 și 8'], corect: '6 și 8', bine: 'Bravo! Șase este înainte, opt este după.', rau: 'Înainte de șapte vine șase, după șapte vine opt. Vecinii sunt șase și opt.' }, s: { obiecte: axa({ y: 160, ales: 7, ascunse: [6, 8] }) } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă numerele sunt amestecate? Opt, doi, cinci…', s: { obiecte: [{ k: 'x8', w: '8', box: true, m: 44, x: 200, y: 140 }, { k: 'x2', w: '2', box: true, m: 44, x: 312, y: 140 }, { k: 'x5', w: '5', box: true, m: 44, x: 424, y: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Le punem în ordine, de la cel mai mic la cel mai mare: doi, cinci, opt. Exact cum stau pe axă!', s: { obiecte: [{ k: 'x2', w: '2', box: true, m: 44, x: 200, y: 140 }, { k: 'x5', w: '5', box: true, m: 44, x: 312, y: 140 }, { k: 'x8', w: '8', box: true, m: 44, x: 424, y: 140 }, ...axa({ lum: [2, 5, 8] })] } },
  { c: 'B', q: { text: 'Ce număr lipsește? 3, 4, ?, 6', rostit: 'Trei, patru, ceva, șase. Ce număr lipsește?', var: [2, 5, 7], corect: 5, bine: 'Perfect! După patru vine cinci.', rau: 'Trei, patru, cinci, șase. Lipsește cinci.' }, s: { obiecte: axa({ y: 160, ascunse: [5] }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pe axă, numărul de după este mai mare, iar numărul dinainte este mai mic.', s: { obiecte: [], card: { titlu: '⭐ Comparăm numerele', randuri: ['Numărul de după este mai mare.', 'Vecinii lui 5 sunt 4 și 6.', 'În ordine: 0 1 2 3 4 5 6 7 8 9 10'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te la axă: 0 1 2 3 4 5 6 7 8 9 10. Numărul de după e mai mare.' });
  return [
    e('Mai mare: 8 sau 3?', 'Care număr este mai mare: opt sau trei?', 8, [3]),
    e('Mai mic: 2 sau 9?', 'Care număr este mai mic: doi sau nouă?', 2, [9]),
    e('Vecinii lui 4?', 'Care sunt vecinii lui patru?', '3 și 5', ['2 și 6', '4 și 5']),
    e('După 9 vine…', 'Ce număr vine după nouă?', 10, [8, 7]),
    e('Înainte de 1 este…', 'Ce număr este înainte de unu?', 0, [2, 3]),
    e('5, 6, 7, ?', 'Cinci, șase, șapte și apoi?', 8, [9, 4]),
  ];
}
