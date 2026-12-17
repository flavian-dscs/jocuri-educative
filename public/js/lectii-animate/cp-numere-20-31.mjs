// Matematică și explorarea mediului, clasa pregătitoare: Numerele de la 20 la 31. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-numere-20-31', titlu: 'Numerele de la 20 la 31', icon: '📅', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-numere-20-31'] };
export const CAPITOLE = ['Pornim', 'Zeci și unități', 'În ordine', 'Regula'];

// zecile: pachete albastre „10”; unitățile: bile galbene
const numar = (zeci, unit, y = 120) => [
  ...Array.from({ length: zeci }, (_, i) => ({ k: `z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 44, x: 80 + i * 106, y })),
  ...Array.from({ length: unit }, (_, i) => ({ k: `u${i}`, e: '🟡', x: 80 + zeci * 106 + (i % 4) * 50, y: y - 26 + Math.floor(i / 4) * 54, m: 42 })),
];
const axa = ({ lum = [], ascunse = [], y = 160 } = {}) =>
  Array.from({ length: 12 }, (_, i) => ({ k: `a${i}`, w: ascunse.includes(20 + i) ? '?' : String(20 + i), box: true, m: 24, x: 37 + i * 50, y, lumina: lum.includes(20 + i) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi numărăm până la treizeci și unu: câte zile are o lună întreagă!' },
  { c: 'C', poza: 'gandeste', t: 'Pe calendar am văzut numere mari!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Două pachete de zece fac douăzeci. Mai adăugăm o bilă: douăzeci și unu.', s: { obiecte: numar(2, 1), creta: ['20 și 1 fac 21'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Douăzeci și cinci înseamnă două zeci și cinci unități. Scriem: doi, cinci.', s: { obiecte: [...numar(2, 5), { k: 'n', w: '25', box: true, m: 60, x: 520, y: 270, bg: '#fde68a' }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Trei pachete de zece fac treizeci. Iar treizeci și unu înseamnă trei zeci și o unitate.', s: { obiecte: numar(3, 1), creta: ['30 și 1 fac 31'], cretaY: 260 } },
  { c: 'B', q: { text: 'Două zeci și 3 unități. Ce număr este?', rostit: 'Două zeci și trei unități. Ce număr este?', var: [22, 23, 32], corect: 23, bine: 'Bravo! Douăzeci și trei.', rau: 'Două zeci fac douăzeci, și încă trei: douăzeci și trei.' }, s: { obiecte: numar(2, 3), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe axă, numerele de la douăzeci la treizeci și unu stau în ordine, fiecare cu unu mai mare.', s: { obiecte: axa() } },
  { c: 'B', q: { text: 'Ce număr vine după 29?', rostit: 'Ce număr vine după douăzeci și nouă?', var: [28, 30, 31], corect: 30, bine: 'Corect! După douăzeci și nouă vine treizeci.', rau: 'Douăzeci și nouă și încă unu fac treizeci.' }, s: { obiecte: axa({ lum: [29], ascunse: [30] }) } },
  { c: 'B', q: { text: 'Care număr este mai mare: 27 sau 24?', rostit: 'Care număr este mai mare: douăzeci și șapte sau douăzeci și patru?', var: [24, 27], corect: 27, bine: 'Perfect! Douăzeci și șapte vine mai târziu pe axă.', rau: 'Pe axă, douăzeci și șapte vine după douăzeci și patru. E mai mare.' }, s: { obiecte: axa({ lum: [24, 27] }) } },
  { c: 'C', poza: 'bucuros', t: 'Și pe calendar, luna se termină la treizeci sau la treizeci și unu!', s: { obiecte: [{ k: 'cal', e: '📅', x: 312, y: 140, m: 140 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: numerele mari sunt făcute din zeci și unități.', s: { obiecte: [], card: { titlu: '⭐ Numerele 20–31', randuri: ['Două zeci fac 20.', '20 și 4 fac 24.', 'Trei zeci fac 30. 30 și 1 fac 31.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Zecile se scriu primele, apoi unitățile: 2 zeci și 6 unități fac 26.' });
  return [
    e('20 și 6 fac…', 'Douăzeci și încă șase fac cât?', 26, [62, 24]),
    e('După 30 vine…', 'Ce număr vine după treizeci?', 31, [29, 32]),
    e('Trei zeci fac…', 'Trei zeci fac cât?', 30, [3, 13]),
    e('Mai mic: 21 sau 28?', 'Care număr este mai mic: douăzeci și unu sau douăzeci și opt?', 21, [28]),
    e('25, 26, ?, 28', 'Douăzeci și cinci, douăzeci și șase, ceva, douăzeci și opt. Ce lipsește?', 27, [29, 24]),
    e('Înainte de 23 este…', 'Ce număr este înainte de douăzeci și trei?', 22, [24, 21]),
  ];
}
