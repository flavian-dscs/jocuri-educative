// Comunicare în limba română, clasa I (abecedarul): Literele T t și P p – sunetul, locul lui în cuvânt,
// silabe, cuvinte și propoziții doar cu literele învățate până acum. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-t-p', titlu: 'Literele T t și P p', icon: '🚂', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-t-p'] };
export const CAPITOLE = ['Pornim', 'Litera T', 'Litera P', 'Citim', 'Regula'];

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Am învățat deja douăsprezece litere. Azi mai adăugăm două: T și P.' },
  { c: 'C', poza: 'bucuros', t: 'Cu fiecare literă nouă pot citi tot mai multe cuvinte!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată litera T: t mare și t mic. T mare are un bețișor drept și o linie sus, ca un acoperiș. Litera T se citește cu sunetul t.', s: { obiecte: mare('T t') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul t. În tort e la început. În fluture e în mijloc. În pat e la sfârșit.', s: { obiecte: unde('T t', [['p1', '🎂', 'tort', 'la început'], ['p2', '🦋', 'fluture', 'în mijloc'], ['p3', '🛏️', 'pat', 'la sfârșit']]) } },
  { c: 'B', q: { text: '⛺ Unde auzi sunetul t în cuvântul „cort”?', rostit: 'Unde auzi sunetul t în cuvântul cort?', var: ['la început', 'în mijloc', 'la sfârșit'], corect: 'la sfârșit', bine: 'Bravo! Cort se termină cu sunetul t.', rau: 'Spune rar cuvântul cort. Sunetul t se aude la sfârșit.' }, s: { obiecte: poza('⛺', 'cort') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum litera P: p mare și p mic. P mic are bastonul în jos, sub rând. Litera P se citește cu sunetul p.', s: { obiecte: mare('P p') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul p. În pește e la început. În capră e în mijloc. În lup e la sfârșit.', s: { obiecte: unde('P p', [['p1', '🐟', 'pește', 'la început'], ['p2', '🐐', 'capră', 'în mijloc'], ['p3', '🐺', 'lup', 'la sfârșit']]) } },
  { c: 'B', q: { text: 'Găsește litera mică pentru P.', rostit: 'Găsește litera mică pentru P mare.', var: ['p', 't', 'l'], corect: 'p', bine: 'Corect! P mare și p mic, cu bastonul în jos.', rau: 'Sora mică a lui P este p, cu bastonul în jos.' }, s: { obiecte: mare('P') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim silabe noi: ta, te, ti, to, tu, tă. Apoi pa, pe, pi, po, pu, pă.', s: { obiecte: silabe([['ta', 'te', 'ti', 'to', 'tu', 'tă'], ['pa', 'pe', 'pi', 'po', 'pu', 'pă'], ['at', 'ut', 'ap', 'op']]) } },
  { c: 'B', q: { text: 'Ce silabă formăm din p și a?', var: ['pa', 'ap', 'pi'], corect: 'pa', bine: 'Bravo! Întâi p, apoi a: pa.', rau: 'Întâi citim p, apoi a: pa.' } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: ta-ta, pat, pom. Apoi pe-re, pa-tru, pi-si-că.', s: { obiecte: cuvinte(['tata', 'pat', 'pom', 'pere', 'patru', 'pisică']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['patru', 'tata', 'pere'], corect: 'patru', bine: 'Corect! Pa-tru. Ai citit un cuvânt întreg!', rau: 'Citește pe silabe: pa-tru. Scrie patru.' }, s: { obiecte: carton('patru') } },
  { c: 'C', poza: 'gandeste', t: 'Pot să citesc o propoziție despre o pisică?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Citește cu mine: Pisica Tomi stă pe pat. Tata are un pom.', s: { obiecte: propozitii('🐱', ['Pisica Tomi stă pe pat.', 'Tata are un pom.']) } },
  { c: 'B', q: { text: 'Unde stă pisica Tomi?', var: ['pe pat', 'pe pom', 'pe masă'], corect: 'pe pat', bine: 'Bravo! Pisica Tomi stă pe pat.', rau: 'Citește din nou: Pisica Tomi stă pe pat.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: T are o linie sus, iar p mic are bastonul în jos. Cu ele citim tata, pom și pisică.', s: { obiecte: [], card: { mana: 'T t   P p', titlu: '⭐ Literele T t și P p', randuri: ['T t: tort, fluture, pat.', 'P p: pește, capră, lup.', 'Pisica Tomi stă pe pat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce literă mică se potrivește cu T?', 'Ce literă mică se potrivește cu T mare?', 't', ['l', 'p'], 'T mic are o liniuță care îl taie.'),
    e('🐟 Cu ce literă începe cuvântul „pește”?', 'Cu ce literă începe cuvântul pește?', 'P', ['T', 'R']),
    e('🛏️ Cu ce sunet se termină cuvântul „pat”?', 'Cu ce sunet se termină cuvântul pat?', 't', ['p', 'a']),
    e('Ce silabă formăm din t și o?', null, 'to', ['ot', 'tu'], 'Citește întâi t, apoi o.'),
    e('Care cuvânt are litera p?', null, 'pom', ['tort', 'nas'], 'Caută litera cu bastonul în jos.'),
    e('🐺 Unde auzi sunetul p în cuvântul „lup”?', 'Unde auzi sunetul p în cuvântul lup?', 'la sfârșit', ['la început', 'în mijloc']),
  ];
}
