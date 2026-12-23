// Comunicare în limba română, clasa I (abecedarul): Literele B b și F f – sunetul, locul lui în cuvânt,
// b și d (burtica în dreapta sau în stânga), silabe, cuvinte și propoziții doar cu literele învățate. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-b-f', titlu: 'Literele B b și F f', icon: '🎈', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-b-f'] };
export const CAPITOLE = ['Pornim', 'Litera B', 'Litera F', 'Citim', 'Regula'];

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem literele B și F. Cu ele citim despre baloane, fluturi și fulare.' },
  { c: 'C', poza: 'bucuros', t: 'Balon cu B și fluture cu F!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Așa este! Iată litera B: b mare și b mic. B mic are bastonul în sus și burtica în dreapta. Litera B se citește cu sunetul b.', s: { obiecte: mare('B b') } },
  { c: 'B', poza: 'gandeste', t: 'Atenție să nu îl încurci pe b cu d! La b, burtica e în dreapta. La d, burtica e în stânga.', s: { obiecte: [...tiparSiMana('L', 'b', 195, 140, 120, { dx: 58 }), ...tiparSiMana('L2', 'd', 429, 140, 120, { dx: 58, c: '#e5e7eb' }), { k: 'n1', w: 'burtica în dreapta', box: true, m: 20, bg: '#fde68a', x: 195, y: 320 }, { k: 'n2', w: 'burtica în stânga', box: true, m: 20, x: 429, y: 320 }] } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul b. În balon e la început. În zebră e în mijloc. În porumb e la sfârșit.', s: { obiecte: unde('B b', [['p1', '🎈', 'balon', 'la început'], ['p2', '🦓', 'zebră', 'în mijloc'], ['p3', '🌽', 'porumb', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🍌 Cu ce literă începe cuvântul „banană”?', rostit: 'Cu ce literă începe cuvântul banană?', var: ['B', 'D', 'P'], corect: 'B', bine: 'Bravo! Banană începe cu B.', rau: 'Spune rar: ba-na-nă. Primul sunet este b, scris cu litera B.' }, s: { obiecte: poza('🍌', 'banană') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum litera F: f mare și f mic. F mare seamănă cu E, dar fără linia de jos. Sunetul f suflă ușor, ca vântul.', s: { obiecte: mare('F f') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul f. În fluture e la început. În girafă e în mijloc. În pantof e la sfârșit.', s: { obiecte: unde('F f', [['p1', '🦋', 'fluture', 'la început'], ['p2', '🦒', 'girafă', 'în mijloc'], ['p3', '👞', 'pantof', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🔥 Unde auzi sunetul f în cuvântul „foc”?', rostit: 'Unde auzi sunetul f în cuvântul foc?', var: ['la început', 'în mijloc', 'la sfârșit'], corect: 'la început', bine: 'Corect! Foc începe cu sunetul f.', rau: 'Spune rar cuvântul foc. Sunetul f se aude la început.' }, s: { obiecte: poza('🔥', 'foc') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim silabe noi: ba, be, bi, bo, bu. Apoi fa, fe, fi, fo, fu.', s: { obiecte: silabe([['ba', 'be', 'bi', 'bo', 'bu'], ['fa', 'fe', 'fi', 'fo', 'fu']]) } },
  { c: 'B', q: { text: 'Ce silabă formăm din f și a?', var: ['fa', 'af', 'va'], corect: 'fa', bine: 'Bravo! Întâi f, apoi a: fa.', rau: 'Întâi citim f, apoi a: fa.' } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: bun, foc, fum. Apoi ba-lon, ba-na-nă, fu-lar.', s: { obiecte: cuvinte(['bun', 'foc', 'fum', 'balon', 'banană', 'fular']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['fular', 'balon', 'fum'], corect: 'fular', bine: 'Corect! Fu-lar. Ai citit un cuvânt întreg!', rau: 'Citește pe silabe: fu-lar. Scrie fular.' }, s: { obiecte: carton('fular') } },
  { c: 'C', poza: 'gandeste', t: 'Ce propoziție citim azi?' },
  { c: 'B', poza: 'bucuros', t: 'Citește cu mine: Filip are un balon roșu. Bobi e un câine bun.', s: { obiecte: propozitii('🎈', ['Filip are un balon roșu.', 'Bobi e un câine bun.']) } },
  { c: 'B', q: { text: 'Ce culoare are balonul lui Filip?', var: ['roșu', 'albastru', 'verde'], corect: 'roșu', bine: 'Bravo! Filip are un balon roșu.', rau: 'Citește din nou: Filip are un balon roșu.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: b mic are burtica în dreapta, d mic în stânga. F mare seamănă cu E fără linia de jos.', s: { obiecte: [], card: { mana: 'B b   F f', titlu: '⭐ Literele B b și F f', randuri: ['B b: balon, zebră, porumb.', 'F f: fluture, girafă, pantof.', 'Filip are un balon roșu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce literă mică se potrivește cu B?', 'Ce literă mică se potrivește cu B mare?', 'b', ['d', 'p'], 'B mic are bastonul în sus și burtica în dreapta.'),
    e('🦋 Cu ce literă începe cuvântul „fluture”?', 'Cu ce literă începe cuvântul fluture?', 'F', ['V', 'E']),
    e('👞 Cu ce sunet se termină cuvântul „pantof”?', 'Cu ce sunet se termină cuvântul pantof?', 'f', ['v', 't']),
    e('Ce silabă formăm din b și o?', null, 'bo', ['ob', 'do'], 'Citește întâi b, apoi o.'),
    e('🌽 Unde auzi sunetul b în cuvântul „porumb”?', 'Unde auzi sunetul b în cuvântul porumb?', 'la sfârșit', ['la început', 'în mijloc']),
    e('Care cuvânt începe cu litera F?', null, 'foc', ['vas', 'bun'], 'f mic are un cârlig sus și o liniuță la mijloc.'),
  ];
}
