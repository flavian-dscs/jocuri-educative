// Comunicare în limba română, clasa pregătitoare: Literele mari și mici de tipar M, N, R, C, L, S, T, P, Ș, Ț; asocierea literă–sunet. Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cp-litere-consoane-1', titlu: 'Literele de tipar M, N, R, C, L, S, T, P, Ș, Ț', icon: '🔤', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-litere-tipar-consoane-1'] };
export const CAPITOLE = ['Pornim', 'M N R C L S', 'T P Ș Ț', 'Mari și mici', 'Regula'];

const X3 = [140, 312, 484];
// litere (mare și mică) cu câte o imagine dedesubt: [litere, emoji, cuvânt]
const trei = (lista) => lista.flatMap(([w, e, l], i) => {
  const x = lista.length === 2 ? [200, 424][i] : X3[i];
  // de tipar sus, aceeași literă de mână dedesubt, apoi desenul
  return [...tiparPesteMana(`L${i}`, w, x, 70, 60, { dy: 80 }), { k: `P${i}`, e, l, x, y: 285, m: 58 }];
});
const mare = (w) => tiparSiMana('L', w, 312, 150, 130);
const poza = (e, l) => [{ k: 'd', e, l, x: 312, y: 150, m: 120 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem zece litere noi de tipar: M, N, R, C, L, S, T, P, Ș și Ț.' },
  { c: 'C', poza: 'bucuros', t: 'Zece litere? Câte cuvinte o să pot citi!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'M mare și m mic, ca în cuvântul mașină. N mare și n mic, ca în nor. R mare și r mic, ca în rață.', s: { obiecte: trei([['M m', '🚗', 'mașină'], ['N n', '☁️', 'nor'], ['R r', '🦆', 'rață']]) } },
  { c: 'B', poza: 'arata', t: 'C mare și c mic, ca în casă. L mare și l mic, ca în leu. S mare și s mic, ca în soare.', s: { obiecte: trei([['C c', '🏠', 'casă'], ['L l', '🦁', 'leu'], ['S s', '☀️', 'soare']]) } },
  { c: 'B', q: { text: '🦁 Cu ce literă începe cuvântul „leu”?', rostit: 'Cu ce literă începe cuvântul leu?', var: ['L', 'R', 'N'], corect: 'L', bine: 'Bravo! Leu începe cu litera L.', rau: 'Spune rar: l-e-u. Primul sunet se scrie cu litera L.' }, s: { obiecte: poza('🦁', 'leu') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'T mare și t mic, ca în tren. P mare și p mic, ca în pește.', s: { obiecte: trei([['T t', '🚂', 'tren'], ['P p', '🐟', 'pește']]) } },
  { c: 'B', poza: 'arata', t: 'Ș și Ț au o codiță dedesubt. Ș ca în șoarece, Ț ca în țestoasă.', s: { obiecte: trei([['Ș ș', '🐭', 'șoarece'], ['Ț ț', '🐢', 'țestoasă']]) } },
  { c: 'B', q: { text: 'Care literă are o codiță dedesubt?', var: ['Ș', 'S', 'P'], corect: 'Ș', bine: 'Corect! Ș are codiță, S nu are.', rau: 'Uită-te sub literă: Ș are o codiță mică.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: '🐢 Cu ce literă începe cuvântul „țestoasă”?', rostit: 'Cu ce literă începe cuvântul țestoasă?', var: ['Ț', 'T', 'Ș'], corect: 'Ț', bine: 'Bravo! Țestoasă începe cu Ț.', rau: 'Se aude ț, nu t: țestoasă începe cu Ț.' }, s: { obiecte: poza('🐢', 'țestoasă') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare literă mare are o soră mică. Uite-le pe rând: sus cele mari, jos cele mici.', s: { obiecte: [...randCuv([['m1', 'M'], ['m2', 'N'], ['m3', 'R'], ['m4', 'C'], ['m5', 'L']], 105, { m: 40, mana: 'si' }), ...randCuv([['n1', 'm'], ['n2', 'n'], ['n3', 'r'], ['n4', 'c'], ['n5', 'l']], 240, { m: 40, bg: '#fde68a', mana: 'si' })] } },
  { c: 'B', q: { text: 'Găsește litera mică pentru R.', var: ['r', 'n', 'm'], corect: 'r', bine: 'Corect! R mare și r mic.', rau: 'Sora mică a lui R este r.' }, s: { obiecte: mare('R') } },
  { c: 'B', q: { text: 'Găsește litera mică pentru P.', var: ['p', 't', 'l'], corect: 'p', bine: 'Bravo! P mare și p mic.', rau: 'Sora mică a lui P este p, cu codiță în jos.' }, s: { obiecte: mare('P') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare literă are o formă mare și una mică. Ș și Ț au o codiță dedesubt.', s: { obiecte: [], card: { mana: 'M m  N n  R r  C c  L l  S s  T t  P p  Ș ș  Ț ț', titlu: '⭐ Literele de tipar', randuri: ['M m, N n, R r, C c, L l', 'S s, T t, P p, Ș ș, Ț ț', 'Ș și Ț au codiță.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă primul sunet.' });
  return [
    e('🐟 Cu ce literă începe „pește”?', 'Cu ce literă începe cuvântul pește?', 'P', ['T', 'R']),
    e('☀️ Cu ce literă începe „soare”?', 'Cu ce literă începe cuvântul soare?', 'S', ['Ș', 'C']),
    e('🐭 Cu ce literă începe „șoarece”?', 'Cu ce literă începe cuvântul șoarece?', 'Ș', ['S', 'Ț']),
    e('Ce literă mică se potrivește cu M?', 'Ce literă mică se potrivește cu M mare?', 'm', ['n', 'r']),
    e('🏠 Cu ce literă începe „casă”?', 'Cu ce literă începe cuvântul casă?', 'C', ['L', 'T']),
    e('🌙 Cu ce literă începe „lună”?', 'Cu ce literă începe cuvântul lună?', 'L', ['N', 'M']),
  ];
}
