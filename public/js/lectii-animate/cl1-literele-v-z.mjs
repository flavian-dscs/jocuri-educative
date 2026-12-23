// Comunicare în limba română, clasa I (abecedarul): Literele V v și Z z – sunetul, locul lui în cuvânt,
// silabe, cuvinte și propoziții doar cu literele învățate până acum. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-v-z', titlu: 'Literele V v și Z z', icon: '🦊', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-v-z'] };
export const CAPITOLE = ['Pornim', 'Litera V', 'Litera Z', 'Citim', 'Regula'];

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm literele V și Z. Cu ele putem citi despre vară, vapoare și zâne.' },
  { c: 'C', poza: 'bucuros', t: 'V ca vulpe și Z ca zebră!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bine ai spus! Iată litera V: v mare și v mic. Au aceeași formă, ca un vârf ascuțit în jos. Litera V se citește cu sunetul v.', s: { obiecte: mare('V v') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul v. În vulpe e la început. În avion e în mijloc. În morcov e la sfârșit.', s: { obiecte: unde('V v', [['p1', '🦊', 'vulpe', 'la început'], ['p2', '✈️', 'avion', 'în mijloc'], ['p3', '🥕', 'morcov', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🐄 Cu ce literă începe cuvântul „vacă”?', rostit: 'Cu ce literă începe cuvântul vacă?', var: ['V', 'U', 'Z'], corect: 'V', bine: 'Bravo! Vacă începe cu V, care are vârful ascuțit.', rau: 'Vacă începe cu V. U are fundul rotund, V are vârf ascuțit.' }, s: { obiecte: poza('🐄', 'vacă') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum litera Z: z mare și z mic. Seamănă cu un fulger mic, în zigzag. Sunetul z bâzâie, ca o albină.', s: { obiecte: mare('Z z') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul z. În zebră e la început. În vază e în mijloc. În orez e la sfârșit.', s: { obiecte: unde('Z z', [['p1', '🦓', 'zebră', 'la început'], ['p2', '🏺', 'vază', 'în mijloc'], ['p3', '🍚', 'orez', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🧀 Unde auzi sunetul z în cuvântul „brânză”?', rostit: 'Unde auzi sunetul z în cuvântul brânză?', var: ['la început', 'în mijloc', 'la sfârșit'], corect: 'în mijloc', bine: 'Corect! Brân-ză: sunetul z se aude în mijloc.', rau: 'Spune rar: brân-ză. Sunetul z se aude în mijloc.' }, s: { obiecte: poza('🧀', 'brânză') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim silabe noi: va, ve, vi, vo, vu. Apoi za, ze, zi, zo, zu.', s: { obiecte: silabe([['va', 've', 'vi', 'vo', 'vu'], ['za', 'ze', 'zi', 'zo', 'zu']]) } },
  { c: 'B', q: { text: 'Ce silabă formăm din z și i?', var: ['zi', 'iz', 'ze'], corect: 'zi', bine: 'Bravo! Întâi z, apoi i: zi.', rau: 'Întâi citim z, apoi i: zi.' } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: vas, zar, zi. Apoi va-ză, co-vor, a-vi-on.', s: { obiecte: cuvinte(['vas', 'zar', 'zi', 'vază', 'covor', 'avion']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['vapor', 'covor', 'avion'], corect: 'vapor', bine: 'Corect! Va-por. Ai citit un cuvânt întreg!', rau: 'Citește pe silabe: va-por. Scrie vapor.' }, s: { obiecte: carton('vapor') } },
  { c: 'C', poza: 'gandeste', t: 'Acum o propoziție, te rog!' },
  { c: 'B', poza: 'bucuros', t: 'Citește cu mine: Vara, Vlad are un zmeu. Zmeul lui Vlad e sus.', s: { obiecte: propozitii('🪁', ['Vara, Vlad are un zmeu.', 'Zmeul lui Vlad e sus.']) } },
  { c: 'B', q: { text: 'Ce are Vlad?', var: ['un zmeu', 'o vază', 'un zar'], corect: 'un zmeu', bine: 'Bravo! Vara, Vlad are un zmeu.', rau: 'Citește din nou: Vara, Vlad are un zmeu.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: V are un vârf ascuțit în jos, iar Z seamănă cu un fulger. Cu ele citim vapor, covor și zmeu.', s: { obiecte: [], card: { mana: 'V v   Z z', titlu: '⭐ Literele V v și Z z', randuri: ['V v: vulpe, avion, morcov.', 'Z z: zebră, vază, orez.', 'Vara, Vlad are un zmeu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce literă mică se potrivește cu Z?', 'Ce literă mică se potrivește cu Z mare?', 'z', ['s', 'v'], 'Z mic are aceeași formă de fulger.'),
    e('🦓 Cu ce literă începe cuvântul „zebră”?', 'Cu ce literă începe cuvântul zebră?', 'Z', ['S', 'V']),
    e('🥕 Cu ce sunet se termină cuvântul „morcov”?', 'Cu ce sunet se termină cuvântul morcov?', 'v', ['o', 'c']),
    e('Ce silabă formăm din v și a?', null, 'va', ['av', 'vo'], 'Citește întâi v, apoi a.'),
    e('Care cuvânt începe cu litera Z?', null, 'zar', ['vas', 'sare'], 'Caută litera care seamănă cu un fulger.'),
    e('🍚 Unde auzi sunetul z în cuvântul „orez”?', 'Unde auzi sunetul z în cuvântul orez?', 'la sfârșit', ['la început', 'în mijloc']),
  ];
}
