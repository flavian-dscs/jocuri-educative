// Comunicare în limba română, clasa pregătitoare: Literele mari și mici de tipar A a, E e, I i, O o, U u, Ă ă, Î î, Â â; asocierea literă–sunet. Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cp-litere-vocale', titlu: 'Literele de tipar A, E, I, O, U, Ă, Î, Â', icon: '🅰️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-litere-tipar-vocale'] };
export const CAPITOLE = ['Pornim', 'A E I O U', 'Ă Î Â', 'Mari și mici', 'Regula'];

// litera de tipar (mare și mică), dedesubt aceeași literă de mână, apoi desenul
const litera = (k, w, x, y = 70, m = 60) => tiparPesteMana(k, w, x, y, m, { dy: 80 });
const poza = (k, e, l, x, y = 285, m = 58) => ({ k, e, l, x, y, m });
const mare = (w) => tiparSiMana('L', w, 312, 150, 130);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem literele de tipar pentru sunetele a, e, i, o, u, ă, î.' },
  { c: 'C', poza: 'gandeste', t: 'Litere de tipar? Cele din cărți?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! În cărți vezi litere de tipar. Fiecare literă are o formă mare și una mică. Litera A mare și litera a mică, ca în cuvântul albină.', s: { obiecte: [...tiparSiMana('L', 'A a', 312, 115, 100), poza('p', '🐝', 'albină', 312, 290, 64)] } },
  { c: 'B', poza: 'arata', t: 'E mare și e mic, ca în cuvântul elefant. I mare și i mic, ca în cuvântul iepure.', s: { obiecte: [...litera('L1', 'E e', 200), poza('p1', '🐘', 'elefant', 200), ...litera('L2', 'I i', 424), poza('p2', '🐰', 'iepure', 424)] } },
  { c: 'B', poza: 'arata', t: 'O mare și o mic, ca în cuvântul oaie. U mare și u mic, ca în cuvântul urs.', s: { obiecte: [...litera('L1', 'O o', 200), poza('p1', '🐑', 'oaie', 200), ...litera('L2', 'U u', 424), poza('p2', '🐻', 'urs', 424)] } },
  { c: 'B', q: { text: 'Ce literă este aceasta?', var: ['O', 'A', 'U'], corect: 'O', bine: 'Bravo! Este litera O, rotundă ca un cerc.', rau: 'Litera rotundă ca un cerc este O.' }, s: { obiecte: mare('O') } },
  { c: 'B', q: { text: '🥚 Cu ce literă începe cuvântul „ou”?', rostit: 'Cu ce literă începe cuvântul ou?', var: ['o', 'a', 'e'], corect: 'o', bine: 'Corect! Ou începe cu sunetul o, scris cu litera o.', rau: 'Spune rar: o-u. Primul sunet este o.' }, s: { obiecte: [poza('d', '🥚', 'ou', 312, 150, 120)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Limba română are și litere cu căciulă. Ă are o căciuliță rotundă, ca la sfârșitul cuvântului rață. Î are căciula ascuțită, ca în înghețată. Â are aceeași căciulă și stă în mijlocul cuvântului, ca în pâine.', s: { obiecte: [...litera('L1', 'Ă ă', 140), poza('p1', '🦆', 'rață', 140), ...litera('L2', 'Î î', 312), poza('p2', '🍦', 'înghețată', 312), ...litera('L3', 'Â â', 484), poza('p3', '🍞', 'pâine', 484)] } },
  { c: 'B', poza: 'arata', t: 'Î și Â se citesc la fel. Î stă la începutul sau la sfârșitul cuvântului, iar Â stă în mijlocul cuvântului.', s: { obiecte: [...litera('L2', 'Î î', 200), poza('p2', '🍦', 'înghețată', 200), ...litera('L3', 'Â â', 424), poza('p3', '🍞', 'pâine', 424)] } },
  { c: 'B', q: { text: '🍞 Ce literă vedem în mijlocul cuvântului „pâine”?', rostit: 'Ce literă vedem în mijlocul cuvântului pâine?', var: ['â', 'î', 'ă'], corect: 'â', bine: 'Bravo! În mijlocul cuvântului scriem â.', rau: 'În mijlocul cuvântului scriem â, cu căciulă ascuțită.' }, s: { obiecte: [{ k: 'w', w: 'p â i n e', box: true, m: 44, x: 312, y: 150 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Literele mari le folosim la începutul numelor, ca Ana sau Ion. Fiecare literă mare are o soră mică.', s: { obiecte: [...randCuv([['m1', 'A'], ['m2', 'E'], ['m3', 'I'], ['m4', 'O'], ['m5', 'U']], 105, { m: 44, mana: 'si' }), ...randCuv([['n1', 'a'], ['n2', 'e'], ['n3', 'i'], ['n4', 'o'], ['n5', 'u']], 240, { m: 44, bg: '#fde68a', mana: 'si' })] } },
  { c: 'B', q: { text: 'Găsește litera mică pentru E.', rostit: 'Găsește litera mică pentru E mare.', var: ['e', 'a', 'o'], corect: 'e', bine: 'Corect! E mare și e mic.', rau: 'Sora mică a lui E este e.' }, s: { obiecte: mare('E') } },
  { c: 'B', q: { text: 'Găsește litera mică pentru Î.', rostit: 'Găsește litera mică pentru Î din i.', var: ['î', 'i', 'ă'], corect: 'î', bine: 'Bravo! Î mare și î mic, amândouă cu căciulă.', rau: 'Î are căciulă și la forma mică: î.' }, s: { obiecte: mare('Î') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare literă are o formă mare și una mică. Î scriem la început și la sfârșit, Â în mijlocul cuvântului.', s: { obiecte: [], card: { mana: 'A a  E e  I i  O o  U u  Ă ă  Î î  Â â', titlu: '⭐ Literele de tipar', randuri: ['A a, E e, I i, O o, U u', 'Ă ă, Î î, Â â', 'Î la început și la sfârșit, Â în mijloc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă primul sunet.' });
  return [
    e('Ce literă mică se potrivește cu A?', 'Ce literă mică se potrivește cu A mare?', 'a', ['o', 'e']),
    e('🐑 Cu ce literă începe cuvântul „oaie”?', 'Cu ce literă începe cuvântul oaie?', 'O', ['A', 'U']),
    e('🐻 Cu ce literă începe cuvântul „urs”?', 'Cu ce literă începe cuvântul urs?', 'U', ['O', 'I']),
    e('🐰 Cu ce literă începe cuvântul „iepure”?', 'Cu ce literă începe cuvântul iepure?', 'I', ['E', 'Î']),
    e('🍞 Ce literă lipsește: p_ine', 'Ce literă lipsește din cuvântul pâine?', 'â', ['î', 'a']),
    e('🍦 Ce literă lipsește: _nghețată', 'Ce literă lipsește din cuvântul înghețată?', 'î', ['â', 'i']),
  ];
}
