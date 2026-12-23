// Comunicare în limba română, clasa I (abecedarul): Literele L l și S s – sunetul, locul lui în cuvânt,
// silabe, cuvinte și propoziții doar cu literele învățate până acum. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-l-s', titlu: 'Literele L l și S s', icon: '🦁', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-l-s'] };
export const CAPITOLE = ['Pornim', 'Litera L', 'Litera S', 'Citim', 'Regula'];

// litera nouă, mare pe tablă: de tipar (ca în carte) și de mână (cum o scriem în caiet)
const mare = (w) => tiparSiMana('L', w, 312, 150, 130);
// litera sus, trei desene și, sub fiecare, unde se aude sunetul în cuvânt
const unde = (lit, lista) => [
  ...tiparSiMana('L', lit, 312, 48, 56, { etichete: false, dx: 80 }),
  ...lista.flatMap(([k, e, l, loc], i) => {
    const x = [140, 312, 484][i];
    return [{ k, e, l, x, y: 165, m: 76 }, { k: `${k}u`, w: loc, box: true, m: 20, bg: '#fde68a', x, y: 305 }];
  }),
];
const poza = (e, l) => [{ k: 'd', e, l, x: 312, y: 150, m: 120 }];
// de citit (doar cu literele învățate): rânduri de silabe, cuvinte, un cartonaș, propoziții
const silabe = (randuri) => randuri.flatMap((r, j) => randCuv(r.map((w, i) => [`rs${j}${i}`, w]), 90 + j * 110, { m: 34, ...(j % 2 ? { bg: '#fde68a' } : {}) }));
const cuvinte = (l) => [...randCuv(l.slice(0, 3).map((w, i) => [`rc${i}`, w]), 120, { m: 32 }), ...randCuv(l.slice(3).map((w, i) => [`rc${i + 3}`, w]), 260, { m: 32, bg: '#fde68a' })];
const carton = (w) => [{ k: 'rq', w, box: true, m: 64, x: 312, y: 170 }];
const propozitii = (e, l) => [{ k: 'pe', e, x: 312, y: 80, m: 90 }, ...coloanaCuv(l.map((w, i) => [`rp${i}`, w]), 210, { m: 30 }, 80)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știm deja zece litere: M, A, N, U, E, I, R, C, O și Ă. Azi le cunoaștem pe L și pe S.' },
  { c: 'C', poza: 'gandeste', t: 'L ca leu și S ca soare?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bine ai ghicit! Iată litera L: l mare și l mic. L mic e doar un bețișor drept. Litera L se citește cu sunetul l.', s: { obiecte: mare('L l') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul l. În lună e la început. În balon e în mijloc. În cal e la sfârșit.', s: { obiecte: unde('L l', [['p1', '🌙', 'lună', 'la început'], ['p2', '🎈', 'balon', 'în mijloc'], ['p3', '🐴', 'cal', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🐌 Unde auzi sunetul l în cuvântul „melc”?', rostit: 'Unde auzi sunetul l în cuvântul melc?', var: ['la început', 'în mijloc', 'la sfârșit'], corect: 'în mijloc', bine: 'Bravo! În cuvântul melc, sunetul l se aude în mijloc.', rau: 'Spune rar cuvântul melc. Sunetul l se aude în mijloc.' }, s: { obiecte: poza('🐌', 'melc') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum litera S: s mare și s mic. Are aceeași formă, unduită ca un drum cu două curbe. Se citește cu sunetul s.', s: { obiecte: mare('S s') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul s. În soare e la început. În masă e în mijloc. În urs e la sfârșit.', s: { obiecte: unde('S s', [['p1', '☀️', 'soare', 'la început'], ['p2', '🍽️', 'masă', 'în mijloc'], ['p3', '🐻', 'urs', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🍍 Cu ce sunet se termină cuvântul „ananas”?', rostit: 'Cu ce sunet se termină cuvântul ananas?', var: ['s', 'n', 'a'], corect: 's', bine: 'Corect! A-na-nas se termină cu sunetul s.', rau: 'Spune rar: a-na-nas. Ultimul sunet este s.' }, s: { obiecte: poza('🍍', 'ananas') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim silabe noi: la, le, li, lo, lu, lă. Apoi sa, se, si, so, su, să.', s: { obiecte: silabe([['la', 'le', 'li', 'lo', 'lu', 'lă'], ['sa', 'se', 'si', 'so', 'su', 'să'], ['al', 'ul', 'as', 'os']]) } },
  { c: 'B', q: { text: 'Ce silabă formăm din s și o?', var: ['so', 'os', 'su'], corect: 'so', bine: 'Bravo! Întâi s, apoi o: so.', rau: 'Întâi citim s, apoi o: so.' } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: lac, nas, sa-re. Apoi ma-să, lu-nă, in-su-lă.', s: { obiecte: cuvinte(['lac', 'nas', 'sare', 'masă', 'lună', 'insulă']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['sare', 'masă', 'lună'], corect: 'sare', bine: 'Corect! Sa-re. Ai citit un cuvânt întreg!', rau: 'Citește pe silabe: sa-re. Scrie sare.' }, s: { obiecte: carton('sare') } },
  { c: 'C', poza: 'bucuros', t: 'Acum vreau să citesc o propoziție!' },
  { c: 'B', poza: 'bucuros', t: 'Hai! Citește cu mine: Sorin are un cal mic. Ela are o casă mare.', s: { obiecte: propozitii('🐴', ['Sorin are un cal mic.', 'Ela are o casă mare.']) } },
  { c: 'B', q: { text: 'Ce are Sorin?', var: ['un cal', 'un lac', 'o casă'], corect: 'un cal', bine: 'Bravo! Sorin are un cal mic.', rau: 'Citește din nou: Sorin are un cal mic.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: L mic e un bețișor drept, iar S are două curbe. Cu ele citim cuvinte noi, ca lună, sare și insulă.', s: { obiecte: [], card: { mana: 'L l   S s', titlu: '⭐ Literele L l și S s', randuri: ['L l: lună, balon, cal.', 'S s: soare, masă, urs.', 'Sorin are un cal mic.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce literă mică se potrivește cu L?', 'Ce literă mică se potrivește cu L mare?', 'l', ['i', 's'], 'L mic e un bețișor drept, fără punct.'),
    e('☀️ Cu ce literă începe cuvântul „soare”?', 'Cu ce literă începe cuvântul soare?', 'S', ['L', 'C']),
    e('🐴 Cu ce sunet se termină cuvântul „cal”?', 'Cu ce sunet se termină cuvântul cal?', 'l', ['a', 'c']),
    e('Ce silabă formăm din l și u?', null, 'lu', ['ul', 'la'], 'Citește întâi l, apoi u.'),
    e('Care cuvânt începe cu litera L?', null, 'lună', ['nas', 'masă'], 'Caută cuvântul care începe cu un bețișor drept.'),
    e('🐻 Unde auzi sunetul s în cuvântul „urs”?', 'Unde auzi sunetul s în cuvântul urs?', 'la sfârșit', ['la început', 'în mijloc']),
  ];
}
