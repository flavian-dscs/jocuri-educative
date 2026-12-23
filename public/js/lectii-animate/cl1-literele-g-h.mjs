// Comunicare în limba română, clasa I (abecedarul): Literele G g și H h – sunetul, locul lui în cuvânt,
// silabe (ga, go, gu, gă, gâ; ha … hu), cuvinte și propoziții doar cu literele învățate. Grupurile ge, gi, ghe, ghi
// au lecții separate; aici doar le pomenim. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-g-h', titlu: 'Literele G g și H h', icon: '🗺️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-g-h'] };
export const CAPITOLE = ['Pornim', 'Litera G', 'Litera H', 'Citim', 'Regula'];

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm literele G și H. Cu ele citim despre gară, hărți și dragoni.' },
  { c: 'C', poza: 'bucuros', t: 'Dragoni? Abia aștept!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată litera G: g mare și g mic. G mare seamănă cu C, dar are o liniuță înăuntru. G mic are o codiță întoarsă în jos. Litera G se citește cu sunetul g.', s: { obiecte: mare('G g') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul g. În gură e la început. În dragon e în mijloc. În fulg e la sfârșit.', s: { obiecte: unde('G g', [['p1', '👄', 'gură', 'la început'], ['p2', '🐉', 'dragon', 'în mijloc'], ['p3', '❄️', 'fulg', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🐯 Unde auzi sunetul g în cuvântul „tigru”?', rostit: 'Unde auzi sunetul g în cuvântul tigru?', var: ['la început', 'în mijloc', 'la sfârșit'], corect: 'în mijloc', bine: 'Bravo! Ti-gru: sunetul g se aude în mijloc.', rau: 'Spune rar: ti-gru. Sunetul g se aude în mijloc.' }, s: { obiecte: poza('🐯', 'tigru') } },
  { c: 'B', poza: 'gandeste', t: 'Atenție! Când după g vin e sau i, ca în ger sau girafă, se citește altfel. Pe acestea le învățăm curând, într-o lecție separată. Azi citim g doar cu a, o, u, ă și â.', s: { obiecte: [{ k: 'n1', w: 'ga  go  gu  gă  gâ', box: true, m: 34, bg: '#bbf7d0', x: 312, y: 120 }, { k: 'n2', w: 'ge  gi  ➜  curând!', box: true, m: 28, c: '#9ca3af', x: 312, y: 260 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum litera H: h mare și h mic. H mare seamănă cu o scăriță cu o singură treaptă. Sunetul h e ca un suflu cald pe geam.', s: { obiecte: mare('H h') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul h. În hartă e la început. În pahar e în mijloc. Și când ne mirăm, spunem oh, cu h la sfârșit.', s: { obiecte: unde('H h', [['p1', '🗺️', 'hartă', 'la început'], ['p2', '🥛', 'pahar', 'în mijloc'], ['p3', '😮', 'oh!', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🐹 Cu ce literă începe cuvântul „hamster”?', rostit: 'Cu ce literă începe cuvântul hamster?', var: ['H', 'N', 'A'], corect: 'H', bine: 'Corect! Hamster începe cu H, ca o scăriță.', rau: 'Spune rar: ham-ster. Primul sunet este h, scris cu litera H.' }, s: { obiecte: poza('🐹', 'hamster') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim silabe noi: ga, go, gu, gă, gâ. Apoi ha, he, hi, ho, hu.', s: { obiecte: silabe([['ga', 'go', 'gu', 'gă', 'gâ'], ['ha', 'he', 'hi', 'ho', 'hu']]) } },
  { c: 'B', q: { text: 'Ce silabă formăm din g și o?', var: ['go', 'og', 'ho'], corect: 'go', bine: 'Bravo! Întâi g, apoi o: go.', rau: 'Întâi citim g, apoi o: go.' } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: gol, gară, gumă. Apoi har-tă, pa-har, ha-mac.', s: { obiecte: cuvinte(['gol', 'gară', 'gumă', 'hartă', 'pahar', 'hamac']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['dragon', 'pahar', 'gumă'], corect: 'dragon', bine: 'Corect! Dra-gon. Ai citit un cuvânt întreg!', rau: 'Citește pe silabe: dra-gon. Scrie dragon.' }, s: { obiecte: carton('dragon') } },
  { c: 'B', poza: 'bucuros', t: 'Acum o propoziție. Citește cu mine: Gabi are o hartă. Gabi și Horia merg la gară.', s: { obiecte: propozitii('🚉', ['Gabi are o hartă.', 'Gabi și Horia merg la gară.']) } },
  { c: 'B', q: { text: 'Unde merg Gabi și Horia?', var: ['la gară', 'la mare', 'la munte'], corect: 'la gară', bine: 'Bravo! Gabi și Horia merg la gară.', rau: 'Citește din nou: Gabi și Horia merg la gară.' } },
  { c: 'C', poza: 'bucuros', t: 'Ha-ha! Acum pot citi și gară, și hartă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: G mare e un C cu liniuță, iar H e ca o scăriță. Grupurile ge, gi, ghe și ghi le învățăm curând.', s: { obiecte: [], card: { mana: 'G g   H h', titlu: '⭐ Literele G g și H h', randuri: ['G g: gură, dragon, fulg.', 'H h: hartă, pahar, oh.', 'Gabi și Horia merg la gară.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce literă mică se potrivește cu G?', 'Ce literă mică se potrivește cu G mare?', 'g', ['p', 'c'], 'G mic are o codiță întoarsă în jos.'),
    e('🗺️ Cu ce literă începe cuvântul „hartă”?', 'Cu ce literă începe cuvântul hartă?', 'H', ['A', 'N']),
    e('❄️ Cu ce sunet se termină cuvântul „fulg”?', 'Cu ce sunet se termină cuvântul fulg?', 'g', ['l', 'c']),
    e('Ce silabă formăm din h și a?', null, 'ha', ['ah', 'ga'], 'Citește întâi h, apoi a.'),
    e('🥛 Unde auzi sunetul h în cuvântul „pahar”?', 'Unde auzi sunetul h în cuvântul pahar?', 'în mijloc', ['la început', 'la sfârșit']),
    e('Care cuvânt începe cu litera G?', null, 'gară', ['hamac', 'dop'], 'g mic are o codiță întoarsă în jos.'),
  ];
}
