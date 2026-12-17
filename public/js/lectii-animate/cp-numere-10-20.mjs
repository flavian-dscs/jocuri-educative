// Matematică și explorarea mediului, clasa pregătitoare: Numerele de la 10 la 20 (o zece și unități). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-numere-10-20', titlu: 'Numerele de la 10 la 20', icon: '🔟', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-numere-10-20'] };
export const CAPITOLE = ['Pornim', 'O zece și unități', 'Citim și scriem', 'Regula'];

// o zece = un pachet albastru „10”; unitățile = bile galbene
const numar = (unit, { y = 120, zeci = 1 } = {}) => [
  ...Array.from({ length: zeci }, (_, i) => ({ k: `z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 44, x: 90 + i * 110, y })),
  ...Array.from({ length: unit }, (_, i) => ({ k: `u${i}`, e: '🟡', x: 90 + zeci * 110 + (i % 5) * 52, y: y - 26 + Math.floor(i / 5) * 54, m: 42 })),
];
const axa = ({ lum = [], ascunse = [], y = 300 } = {}) =>
  Array.from({ length: 11 }, (_, i) => ({ k: `a${i}`, w: ascunse.includes(10 + i) ? '?' : String(10 + i), box: true, m: 26, x: 32 + i * 56, y, lumina: lum.includes(10 + i) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi numărăm mai departe de zece: până la douăzeci!' },
  { c: 'C', poza: 'gandeste', t: 'Și după zece ce vine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite zece bile, strânse într-un pachet: asta este o zece. Mai adăugăm o bilă: zece și unu fac unsprezece.', s: { obiecte: numar(1), creta: ['10 și 1 fac 11'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Zece și doi fac doisprezece. Zece și trei fac treisprezece.', s: { obiecte: numar(3), creta: ['10 și 2 fac 12', '10 și 3 fac 13'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Și tot așa, până la douăzeci. Zece și încă zece fac douăzeci: două zeci!', s: { obiecte: numar(0, { zeci: 2 }), creta: ['10 și 10 fac 20'], cretaY: 260 } },
  { c: 'B', q: { text: 'O zece și 4 unități. Ce număr este?', rostit: 'O zece și patru unități. Ce număr este?', var: [13, 14, 15], corect: 14, bine: 'Bravo! Zece și patru fac paisprezece.', rau: 'Zece și patru fac paisprezece.' }, s: { obiecte: numar(4), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uite cum scriem: cincisprezece se scrie cu cifrele unu și cinci. Unu arată zecea, cinci arată unitățile.', s: { obiecte: [...numar(5), { k: 'n15', w: '15', box: true, m: 70, x: 520, y: 260, bg: '#fde68a' }] } },
  { c: 'B', q: { text: 'Cum se scrie numărul șaptesprezece?', var: [7, 17, 71], corect: 17, bine: 'Corect! Unu și șapte: șaptesprezece.', rau: 'Șaptesprezece înseamnă o zece și șapte unități. Se scrie: unu, șapte.' }, s: { obiecte: numar(7) } },
  { c: 'B', poza: 'arata', t: 'Și numerele de la zece la douăzeci stau în ordine pe axă. Fiecare este cu unu mai mare decât cel dinainte.', s: { obiecte: axa({ y: 160 }) } },
  { c: 'B', q: { text: 'Care număr este mai mare: 12 sau 18?', rostit: 'Care număr este mai mare: doisprezece sau optsprezece?', var: [12, 18], corect: 18, bine: 'Perfect! Optsprezece vine după doisprezece.', rau: 'Pe axă, optsprezece vine după doisprezece. E mai mare.' }, s: { obiecte: axa({ y: 160, lum: [12, 18] }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: numerele de la unsprezece la nouăsprezece sunt o zece și câteva unități.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele 10–20', randuri: ['O zece și unități: 10 și 3 fac 13', 'Prima cifră: zecea. A doua: unitățile.', 'Două zeci fac 20.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O zece și unități: 10 și 3 fac 13. Două zeci fac 20.' });
  return [
    e('10 și 3 fac…', 'Zece și trei fac cât?', 13, [12, 31]),
    e('După 15 vine…', 'Ce număr vine după cincisprezece?', 16, [14, 17]),
    e('Nouăsprezece se scrie…', 'Cum se scrie numărul nouăsprezece?', 19, [91, 9]),
    e('Mai mic: 14 sau 11?', 'Care număr este mai mic: paisprezece sau unsprezece?', 11, [14]),
    e('10 și 10 fac…', 'Zece și zece fac cât?', 20, [11, 100]),
    e('11, 12, ?, 14', 'Unsprezece, doisprezece, ceva, paisprezece. Ce lipsește?', 13, [15, 10]),
  ];
}
