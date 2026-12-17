// Matematică și explorarea mediului, clasa pregătitoare: Axa numerelor până la 31; ordonare crescătoare și descrescătoare. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-axa-31', titlu: 'Axa numerelor până la 31', icon: '➡️', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-axa-numerelor-0-31'] };
export const CAPITOLE = ['Pornim', 'Drumul numerelor', 'Numere lipsă', 'Regula'];

// o bucată din axă, de la `de` la `pana`, pe un rând; `lum` = luminate, `asc` = ascunse („?”)
const axa = (de, pana, y, { lum = [], asc = [] } = {}) => {
  const n = pana - de + 1, sp = Math.min(66, Math.floor(590 / n));
  return Array.from({ length: n }, (_, i) => ({ k: `a${de + i}`, w: asc.includes(de + i) ? '?' : String(de + i), box: true, m: 26, x: Math.round(312 + (i - (n - 1) / 2) * sp), y, lumina: lum.includes(de + i) }));
};
const TOT = (o = {}) => [...axa(0, 7, 45, o), ...axa(8, 15, 105, o), ...axa(16, 23, 165, o), ...axa(24, 31, 225, o)];
const cart = (nr, y = 320) => nr.map((n, i) => ({ k: `c${n}`, w: String(n), box: true, m: 40, x: Math.round((624 * (i + 1)) / (nr.length + 1)), y, bg: '#fde68a' }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi punem numerele până la treizeci și unu pe axă, ca pe un drum.' },
  { c: 'C', poza: 'gandeste', t: 'Un drum cu numere?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Pe axă, numerele stau în ordine. Cu cât mergem mai spre dreapta, cu atât numerele sunt mai mari.', s: { obiecte: TOT() } },
  { c: 'B', poza: 'arata', t: 'Când le spunem de la cel mai mic la cel mai mare, le ordonăm crescător: doisprezece, cincisprezece, douăzeci.', s: { obiecte: [...TOT({ lum: [12, 15, 20] }), ...cart([12, 15, 20])] } },
  { c: 'B', poza: 'arata', t: 'Iar de la cel mai mare la cel mai mic, le ordonăm descrescător: douăzeci, cincisprezece, doisprezece.', s: { obiecte: [...TOT({ lum: [12, 15, 20] }), ...cart([20, 15, 12])] } },
  { c: 'B', q: { text: 'Ordonează crescător: 18, 9, 25', rostit: 'Ordonează crescător, de la mic la mare: optsprezece, nouă, douăzeci și cinci.', var: ['9, 18, 25', '25, 18, 9', '18, 9, 25'], corect: '9, 18, 25', bine: 'Bravo! Nouă, optsprezece, douăzeci și cinci.', rau: 'De la mic la mare: nouă, optsprezece, douăzeci și cinci.' }, s: { obiecte: TOT({ lum: [9, 18, 25] }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, pe axă lipsesc numere. Le găsim numărând de la vecinii lor.', s: { obiecte: axa(10, 20, 150, { asc: [14, 17] }) } },
  { c: 'B', q: { text: 'Ce număr lipsește? 22, 23, ?, 25', rostit: 'Douăzeci și doi, douăzeci și trei, ceva, douăzeci și cinci. Ce număr lipsește?', var: [21, 24, 26], corect: 24, bine: 'Corect! După douăzeci și trei vine douăzeci și patru.', rau: 'Douăzeci și trei, douăzeci și patru, douăzeci și cinci. Lipsește douăzeci și patru.' }, s: { obiecte: axa(20, 27, 150, { asc: [24] }) } },
  { c: 'B', q: { text: 'Numărăm înapoi: 30, 29, 28, ?', rostit: 'Numărăm înapoi: treizeci, douăzeci și nouă, douăzeci și opt, și apoi?', var: [27, 29, 31], corect: 27, bine: 'Perfect! Înapoi, după douăzeci și opt vine douăzeci și șapte.', rau: 'Înapoi, fiecare număr e cu unu mai mic: douăzeci și șapte.' }, s: { obiecte: axa(24, 31, 150, { asc: [27] }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: pe axă, spre dreapta numerele cresc, spre stânga scad.', s: { obiecte: [], card: { titlu: '⭐ Axa numerelor', randuri: ['Spre dreapta, numerele cresc.', 'Crescător: 9, 18, 25', 'Descrescător: 25, 18, 9'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te la axă: numerele mai mari stau mai spre dreapta.' });
  return [
    e('Crescător: 7, 3, 12', 'Ordonează crescător: șapte, trei, doisprezece.', '3, 7, 12', ['12, 7, 3', '7, 3, 12']),
    e('Descrescător: 14, 20, 8', 'Ordonează descrescător: paisprezece, douăzeci, opt.', '20, 14, 8', ['8, 14, 20', '14, 20, 8']),
    e('19, 20, ?, 22', 'Nouăsprezece, douăzeci, ceva, douăzeci și doi. Ce lipsește?', 21, [23, 18]),
    e('31, 30, ?', 'Treizeci și unu, treizeci, și apoi?', 29, [32, 28]),
    e('Între 15 și 17 este…', 'Ce număr este între cincisprezece și șaptesprezece?', 16, [14, 18]),
    e('Cel mai mare: 28, 13, 31', 'Care este cel mai mare: douăzeci și opt, treisprezece sau treizeci și unu?', 31, [28, 13]),
  ];
}
