// Comunicare în limba română, clasa I (abecedarul): Literele O o și Ă ă – sunetul, locul lui în cuvânt,
// silabe, cuvinte și o propoziție doar cu literele învățate (M, A, N, U, E, I, R, C, O, Ă). Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-o-a', titlu: 'Literele O o și Ă ă', icon: '🥚', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-o-a-mic'] };
export const CAPITOLE = ['Pornim', 'Litera O', 'Litera Ă', 'Citim', 'Regula'];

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Am învățat deja literele M, A, N, U, E, I, R și C. Azi mai învățăm două: O și Ă.' },
  { c: 'C', poza: 'bucuros', t: 'Încă două litere? Abia aștept să citesc cu ele!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată litera O: o mare și o mic. Amândouă sunt rotunde, ca un cerc. Litera O se citește cu sunetul o.', s: { obiecte: mare('O o') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul o. În cuvântul ou e la început. În nor e în mijloc. În radio e la sfârșit.', s: { obiecte: unde('O o', [['p1', '🥚', 'ou', 'la început'], ['p2', '☁️', 'nor', 'în mijloc'], ['p3', '📻', 'radio', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🥕 Unde auzi sunetul o în cuvântul „morcov”?', rostit: 'Unde auzi sunetul o în cuvântul morcov?', var: ['la început', 'în mijloc', 'la sfârșit'], corect: 'în mijloc', bine: 'Bravo! Mor-cov: sunetul o se aude în mijlocul cuvântului.', rau: 'Spune rar: mor-cov. Sunetul o se aude în mijloc.' }, s: { obiecte: poza('🥕', 'morcov') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum litera Ă: ă mare și ă mic. Seamănă cu A, dar poartă o căciuliță rotundă. Se citește cu sunetul ă.', s: { obiecte: mare('Ă ă') } },
  { c: 'B', poza: 'arata', t: 'Sunetul ă stă de obicei în mijlocul sau la sfârșitul cuvântului: cămilă, mătură, rață.', s: { obiecte: unde('Ă ă', [['p1', '🐪', 'cămilă', 'în mijloc'], ['p2', '🧹', 'mătură', 'în mijloc'], ['p3', '🦆', 'rață', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🏠 Cu ce sunet se termină cuvântul „casă”?', rostit: 'Cu ce sunet se termină cuvântul casă?', var: ['ă', 'a', 'o'], corect: 'ă', bine: 'Corect! Ca-să se termină cu sunetul ă, scris cu litera ă.', rau: 'Spune rar: ca-să. Ultimul sunet este ă, cu căciuliță.' }, s: { obiecte: poza('🏠', 'casă') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim! Lipim literele învățate de o și de ă. Citește cu mine: mo, no, ro, co. Apoi mă, nă, ră, că.', s: { obiecte: silabe([['mo', 'no', 'ro', 'co'], ['mă', 'nă', 'ră', 'că'], ['om', 'on', 'or']]) } },
  { c: 'B', q: { text: 'Ce silabă formăm din m și o?', var: ['mo', 'om', 'ma'], corect: 'mo', bine: 'Bravo! Întâi m, apoi o: mo.', rau: 'Întâi citim m, apoi o: mo.' } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: ou, om, nor. Apoi ra-mă, nu-că, ca-nă.', s: { obiecte: cuvinte(['ou', 'om', 'nor', 'ramă', 'nucă', 'cană']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['nucă', 'cană', 'mere'], corect: 'nucă', bine: 'Corect! Nu-că. Ai citit un cuvânt întreg!', rau: 'Citește pe silabe: nu-că. Scrie nucă.' }, s: { obiecte: carton('nucă') } },
  { c: 'C', poza: 'gandeste', t: 'Pot să citesc și o propoziție întreagă?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Citește cu mine: Mama are o cană mare. Ion are o nucă.', s: { obiecte: propozitii('☕', ['Mama are o cană mare.', 'Ion are o nucă.']) } },
  { c: 'B', q: { text: 'Ce are mama?', var: ['o cană', 'o nucă', 'un nor'], corect: 'o cană', bine: 'Bravo! Mama are o cană mare.', rau: 'Citește din nou: Mama are o cană mare.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: O este rotund, ca un cerc. Ă seamănă cu A, dar are căciuliță. Acum poți citi mult mai multe cuvinte!', s: { obiecte: [], card: { mana: 'O o   Ă ă', titlu: '⭐ Literele O o și Ă ă', randuri: ['O o: ou, nor, radio.', 'Ă ă are căciuliță: cămilă, rață.', 'Mama are o cană mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce literă mică se potrivește cu O?', 'Ce literă mică se potrivește cu O mare?', 'o', ['a', 'ă'], 'O mare și o mic au aceeași formă rotundă.'),
    e('🥚 Cu ce literă începe cuvântul „ou”?', 'Cu ce literă începe cuvântul ou?', 'O', ['U', 'A']),
    e('🦆 Ce literă lipsește: raț_', 'Ce literă lipsește la sfârșitul cuvântului rață?', 'ă', ['a', 'o']),
    e('Ce silabă formăm din n și o?', null, 'no', ['on', 'nu'], 'Citește întâi n, apoi o.'),
    e('Care cuvânt are litera ă?', null, 'cană', ['nor', 'ou'], 'Caută litera cu căciuliță rotundă.'),
    e('🐪 Unde auzi sunetul ă în cuvântul „cămilă”?', 'Unde auzi sunetul ă în cuvântul cămilă?', 'în mijloc', ['la început', 'la sfârșit']),
  ];
}
