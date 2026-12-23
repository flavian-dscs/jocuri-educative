// Comunicare în limba română, clasa I (abecedarul): Literele J j și X x – sunetul j; x citit cs (taxi, saxofon)
// sau gz (examen, exemplu); silabe, cuvinte și propoziții doar cu literele învățate. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-j-x', titlu: 'Literele J j și X x', icon: '🚕', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-j-x'] };
export const CAPITOLE = ['Pornim', 'Litera J', 'Litera X', 'Citim', 'Regula'];

// litera nouă, mare pe tablă: de tipar (ca în carte) și de mână (cum o scriem în caiet)
const mare = (w) => tiparSiMana('L', w, 312, 150, 130);
// litera sus, trei desene și, sub fiecare, unde se aude sunetul în cuvânt (sau cum se citește)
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm literele J și X. Cu ele aproape am terminat abecedarul!' },
  { c: 'C', poza: 'gandeste', t: 'Ce bine! Care dintre ele e mai grea?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu J: j mare și j mic. J mic are un punct sus și o codiță întoarsă în jos. Litera J se citește cu sunetul j.', s: { obiecte: mare('J j') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul j. În jucărie e la început. În vrăjitor e în mijloc. În bagaj e la sfârșit.', s: { obiecte: unde('J j', [['p1', '🧸', 'jucărie', 'la început'], ['p2', '🧙', 'vrăjitor', 'în mijloc'], ['p3', '🧳', 'bagaj', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🧳 Cu ce sunet se termină cuvântul „bagaj”?', rostit: 'Cu ce sunet se termină cuvântul bagaj?', var: ['j', 'g', 'ș'], corect: 'j', bine: 'Bravo! Ba-gaj se termină cu sunetul j.', rau: 'Spune rar: ba-gaj. Ultimul sunet este j.' }, s: { obiecte: poza('🧳', 'bagaj') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum X: x mare și x mic, ca două bețe încrucișate. X este o literă specială: o scriem o dată, dar auzim două sunete!', s: { obiecte: mare('X x') } },
  { c: 'B', poza: 'arata', t: 'De cele mai multe ori, x se citește ca sunetele c și s, spuse repede împreună. Ascultă: taxi, saxofon, box.', s: { obiecte: unde('X x', [['p1', '🚕', 'taxi', 'x = cs'], ['p2', '🎷', 'saxofon', 'x = cs'], ['p3', '🥊', 'box', 'x = cs']]) } },
  { c: 'B', poza: 'arata', t: 'Uneori, după e de la începutul cuvântului, x se citește ca sunetele g și z, spuse repede împreună. Ascultă: examen, exemplu, exact.', s: { obiecte: unde('X x', [['p1', '📝', 'examen', 'x = gz'], ['p2', '💡', 'exemplu', 'x = gz'], ['p3', '🎯', 'exact', 'x = gz']]) } },
  { c: 'B', q: { text: 'În care cuvânt x se citește ca în taxi?', var: ['saxofon', 'examen'], corect: 'saxofon', bine: 'Corect! În saxofon, ca în taxi, x se citește c și s.', rau: 'În taxi și în saxofon, x se citește c și s. În examen, se citește g și z.' }, s: { obiecte: [{ k: 'd', e: '🚕', l: 'taxi', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim silabe noi: ja, je, ji, jo, ju. Apoi ax, ex, ox și xi, ca la sfârșitul cuvântului taxi.', s: { obiecte: silabe([['ja', 'je', 'ji', 'jo', 'ju'], ['ax', 'ex', 'ox', 'xi']]) } },
  { c: 'B', q: { text: 'Ce silabă formăm din j și o?', var: ['jo', 'oj', 'ju'], corect: 'jo', bine: 'Bravo! Întâi j, apoi o: jo.', rau: 'Întâi citim j, apoi o: jo.' } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: joc, jos, joi. Apoi ta-xi, box, ga-raj.', s: { obiecte: cuvinte(['joc', 'jos', 'joi', 'taxi', 'box', 'garaj']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['ajutor', 'garaj', 'taxi'], corect: 'ajutor', bine: 'Corect! A-ju-tor. Ai citit un cuvânt lung!', rau: 'Citește pe silabe: a-ju-tor. Scrie ajutor.' }, s: { obiecte: carton('ajutor') } },
  { c: 'B', poza: 'bucuros', t: 'Acum o propoziție. Citește cu mine: Alex are un joc nou. Joi, Max ia un taxi.', s: { obiecte: propozitii('🚕', ['Alex are un joc nou.', 'Joi, Max ia un taxi.']) } },
  { c: 'B', q: { text: 'Ce ia Max joi?', var: ['un taxi', 'un joc', 'un bagaj'], corect: 'un taxi', bine: 'Bravo! Joi, Max ia un taxi.', rau: 'Citește din nou: Joi, Max ia un taxi.' } },
  { c: 'C', poza: 'bucuros', t: 'X e o literă cu două sunete. Am înțeles!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: j mic are punct și codiță. X se citește de obicei c și s, ca în taxi, iar uneori g și z, ca în examen.', s: { obiecte: [], card: { mana: 'J j   X x', titlu: '⭐ Literele J j și X x', randuri: ['J j: jucărie, vrăjitor, bagaj.', 'X x ca în taxi, saxofon, box.', 'X x ca în examen, exemplu, exact.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const x = 'De obicei x se citește ca în taxi. După e, la începutul cuvântului, se citește ca în examen.';
  return [
    e('Ce literă mică se potrivește cu J?', 'Ce literă mică se potrivește cu J mare?', 'j', ['i', 'g'], 'J mic are un punct sus și o codiță întoarsă în jos.'),
    e('🧸 Cu ce literă începe cuvântul „jucărie”?', 'Cu ce literă începe cuvântul jucărie?', 'J', ['Ș', 'G']),
    e('În care cuvânt x se citește ca în examen?', null, 'exemplu', ['taxi', 'box'], x),
    e('În care cuvânt x se citește ca în taxi?', null, 'saxofon', ['examen', 'exact'], x),
    e('Ce silabă formăm din j și a?', null, 'ja', ['aj', 'ju'], 'Citește întâi j, apoi a.'),
    e('🧙 Unde auzi sunetul j în cuvântul „vrăjitor”?', 'Unde auzi sunetul j în cuvântul vrăjitor?', 'în mijloc', ['la început', 'la sfârșit']),
  ];
}
