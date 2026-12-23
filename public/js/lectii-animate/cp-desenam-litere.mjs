// Comunicare în limba română, clasa pregătitoare: Desenăm literele de tipar – din linii și cercuri, prin
// unirea punctelor, din plastilină sau din fire de hârtie, și le decorăm. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';
import * as G from './grafice.mjs';
import { deMana, GALBEN } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cp-desenam-litere', titlu: 'Desenăm literele de tipar', icon: '🔤', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-desenam-litere-tipar'] };
export const CAPITOLE = ['Pornim', 'Din linii', 'Linii oblice și rotunde', 'Unim punctele', 'Încearcă tu', 'Regula'];

const lit = (L, alt = {}) => G.litera(L, alt);
const una = (L, alt, l = null) => [G.pe('L', lit(L, alt), 312, 190, 200, l)];
const trei = (lista, alt = {}) => lista.map((L, i) => G.pe(`L${i}`, lit(L, alt), [150, 312, 474][i], 180, 150, L));
// alături (sau dedesubt), aceeași literă de mână, așa cum o vor scrie în caiet
const mana = (L, x = 530, y = 110, m = 80) => deMana({ k: `m${L}`, w: `${L} ${L.toLowerCase()}`, x, y, m, c: GALBEN, l: 'de mână' });
const sub = (lista, xs = [150, 312, 474]) => lista.map((L, i) => mana(L, xs[i], 335, 44));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi devenim pictori de litere: desenăm literele de tipar, bucățică cu bucățică.' },
  { c: 'C', poza: 'bucuros', t: 'Le știu deja pe toate! Acum le desenez!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Litera L se face din două linii: una verticală, de sus în jos, și una orizontală, jos, spre dreapta.', s: { obiecte: [...una('L', {}, 'L = linie verticală + linie orizontală'), mana('L')] } },
  { c: 'B', poza: 'arata', t: 'Litera T: întâi linia orizontală, sus, apoi linia verticală, de la mijloc în jos. Litera H: două linii verticale și una orizontală la mijloc. Litera E: o linie verticală și trei linii orizontale.', s: { obiecte: [...trei(['T', 'H', 'E']), ...sub(['T', 'H', 'E'])] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Litera A are două linii oblice, care se întâlnesc sus ca un acoperiș, și o linie orizontală la mijloc.', s: { obiecte: [...una('A', {}, 'A = două linii oblice + o linie'), mana('A')] } },
  { c: 'B', poza: 'arata', t: 'Litera O e un oval mare, rotund. Litera C e un oval care a rămas deschis în dreapta.', s: { obiecte: [G.pe('o', lit('O'), 220, 180, 170, 'O'), G.pe('c', lit('C'), 404, 180, 170, 'C'), ...sub(['O', 'C'], [220, 404])] } },
  { c: 'B', q: { text: 'Din ce e făcută litera L?', rostit: 'Din ce este făcută litera L?', var: ['o linie verticală și una orizontală', 'un oval', 'două linii oblice'], corect: 'o linie verticală și una orizontală', bine: 'Bravo! L are o linie în picioare și una culcată.', rau: 'L este făcută dintr-o linie verticală și una orizontală.' }, s: { obiecte: una('L', { anim: false }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele litere le desenăm unind punctele, în ordine. Uite, unim punctele și apare litera M.', s: { obiecte: [...una('M', { puncte: true, durata: 1 }, 'unim punctele'), mana('M')] } },
  { c: 'B', poza: 'arata', t: 'Le putem face și din plastilină: rulăm sulițe și le așezăm ca liniile literei. Sau lipim fire de hârtie, pe contur. Apoi le decorăm cu buline și flori!', s: { obiecte: rand([['pl', '🟠', 'plastilină'], ['hi', '🧻', 'fir de hârtie'], ['de', '🌼', 'decorăm']], 170, { m: 90 }) } },
  { cap: 4, c: 'B', q: { text: 'Ce literă s-a desenat?', rostit: 'Ce literă s-a desenat pe tablă?', var: ['N', 'M', 'V'], corect: 'N', bine: 'Corect! Este litera N.', rau: 'Este N: două linii verticale și o linie oblică între ele.' }, s: { obiecte: una('N', { puncte: true }) } },
  { c: 'B', q: { text: 'Ce literă este un oval rotund?', rostit: 'Ce literă este un oval mare și rotund?', var: ['O', 'L', 'T'], corect: 'O', bine: 'Bravo! O este un oval.', rau: 'Litera O este un oval mare.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Ce literă s-a desenat?', rostit: 'Ce literă s-a desenat? Are două linii oblice care se întâlnesc jos.', var: ['V', 'A', 'L'], corect: 'V', bine: 'Corect! V are două linii oblice care se întâlnesc jos.', rau: 'Este V: liniile oblice se întâlnesc jos.' }, s: { obiecte: una('V', {}) } },
  { c: 'B', poza: 'arata', t: 'Acum ia o foaie și desenează prima literă din numele tău, mare, cu creioane colorate. Apoi decorează-o cum îți place!', s: { obiecte: rand([['cr', '🖍️', 'creioane'], ['fo', '📄', 'foaie'], ['de', '🌈', 'decorăm']], 170, { m: 90 }) } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: literele de tipar sunt făcute din linii drepte, oblice și rotunde. Le desenăm de sus în jos și din stânga spre dreapta.', s: { obiecte: [], card: { mana: 'L l  T t  H h  E e  A a  M m  N n  V v  O o  C c', titlu: '⭐ Literele de tipar', randuri: ['L, T, H, E: linii drepte', 'A, V, M, N: și linii oblice', 'O, C: linii rotunde'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te din ce linii e făcută litera.' });
  return [
    e('Ce literă are o linie sus și una la mijloc, în jos?', 'Ce literă are o linie orizontală sus și una verticală la mijloc?', 'T', ['L', 'O']),
    e('Ce literă e un oval deschis în dreapta?', 'Ce literă este un oval deschis în partea dreaptă?', 'C', ['O', 'H']),
    e('Câte linii verticale are litera H?', 'Câte linii verticale are litera H?', 'două', ['una', 'trei']),
    e('Litera A seamănă cu…', 'Litera A seamănă cu…', 'un acoperiș', ['un ou', 'o scară culcată']),
    e('Ce literă are doar o linie verticală?', 'Ce literă de tipar are doar o linie verticală?', 'I', ['T', 'E']),
    e('Din ce putem face literele?', 'Din ce putem face literele, cu mâinile?', 'din plastilină', ['din apă', 'din aer']),
  ];
}
