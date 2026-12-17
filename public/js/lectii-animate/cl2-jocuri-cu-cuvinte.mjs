// Comunicare în limba română, clasa a II-a: jocuri cu cuvinte – schimbăm o silabă și apare alt cuvânt
// (va-ră, gu-ră; co-pac, co-vor; ma-să, ma-re) și alintăm cuvinte (pisică – pisicuță, casă – căsuță);
// versuri originale cu cuvinte alintate. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-jocuri-cu-cuvinte', titlu: 'Jocuri cu cuvinte: schimbăm o silabă, alintăm cuvinte', icon: '🎲', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/fazan/', programa: ['2-romana-jocuri-cu-cuvinte'] };
export const CAPITOLE = ['Pornim', 'Schimbăm o silabă', 'Alintăm cuvinte', 'În versuri', 'Regula'];

// cuvântul despărțit în silabe; silaba schimbată e colorată
const silabe = (lista, schimb = -1, y = 220, e = null) => [
  ...(e ? [{ k: 'des', e, x: 312, y: 85, m: 90 }] : []),
  ...lista.map((w, i) => ({ k: `s${i}`, w, box: true, m: 40, ...(i === schimb ? { bg: '#fde68a', lumina: true } : {}), x: 312 + (i - (lista.length - 1) / 2) * 110, y })),
];
// cuvântul obișnuit și cuvântul alintat
const alint = (rows) => rows.flatMap(([e, a, b], i) => [
  { k: `e${i}`, e, x: 90, y: 110 + i * 95, m: 60 },
  { k: `a${i}`, w: a, box: true, m: 28, x: 240, y: 110 + i * 95 },
  { k: `r${i}`, w: '→', m: 30, c: '#fff', x: 350, y: 110 + i * 95 },
  { k: `b${i}`, w: b, box: true, bg: '#fbcfe8', m: 28, x: 470, y: 110 + i * 95 },
]);
const VERSURI = [
  { k: 'v0', e: '🐣☁️', x: 312, y: 70, m: 70 },
  { k: 'v1', w: 'Dormi, puișor,', box: true, m: 28, x: 312, y: 170 },
  { k: 'v2', w: 'în cuibușor,', box: true, m: 28, x: 312, y: 240 },
  { k: 'v3', w: 'sub un mic norișor.', box: true, m: 28, x: 312, y: 310 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne jucăm cu cuvintele: schimbăm o silabă și alintăm cuvinte.' },
  { c: 'C', poza: 'bucuros', t: 'Joacă la ora de română? Super!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În clasa întâi am schimbat un singur sunet. Azi schimbăm o silabă întreagă. Uite cuvântul va-ră.', s: { obiecte: silabe(['va', 'ră'], -1, 220, '☀️') } },
  { c: 'B', poza: 'arata', t: 'Punem silaba gu în locul silabei va. Ce obținem? Gu-ră!', s: { obiecte: silabe(['gu', 'ră'], 0, 220, '👄') } },
  { c: 'B', poza: 'arata', t: 'Putem schimba și ultima silabă. Co-pac devine co-vor, dacă punem silaba vor în locul silabei pac.', s: { obiecte: [{ k: 'des', e: '🌳', x: 140, y: 150, m: 80 }, { k: 's0', w: 'co', box: true, m: 40, x: 270, y: 150 }, { k: 's1', w: 'pac', box: true, m: 40, x: 380, y: 150 }, { k: 'n0', w: 'co', box: true, m: 40, x: 270, y: 290 }, { k: 'n1', w: 'vor', box: true, m: 40, bg: '#fde68a', lumina: true, x: 380, y: 290 }, { k: 'n2', w: '→ covor', m: 30, c: '#fff', x: 520, y: 290 }] } },
  { c: 'B', q: { text: 'Pune silaba gu în locul silabei ra din ra-mă. Ce obții?', rostit: 'Pune silaba gu în locul silabei ra, din cuvântul ra-mă. Ce obții?', var: ['gumă', 'gură', 'ramă'], corect: 'gumă', bine: 'Bravo! Ra-mă devine gu-mă.', rau: 'Păstrăm silaba mă și punem gu în față: gu-mă.' }, s: { obiecte: silabe(['ra', 'mă'], 0, 220, '🖼️') } },
  { c: 'B', q: { text: 'Pune silaba re în locul silabei să din ma-să. Ce obții?', rostit: 'Pune silaba re în locul silabei să, din cuvântul ma-să. Ce obții?', var: ['mare', 'mamă', 'masă'], corect: 'mare', bine: 'Corect! Ma-să devine ma-re.', rau: 'Păstrăm silaba ma și punem re la sfârșit: ma-re.' }, s: { obiecte: silabe(['ma', 'să'], 1, 220, '🪑') } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Mo-ră. Pun silaba gu în locul silabei mo și obțin gu-ră!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum alintăm cuvinte. Când ceva e mic sau ne e drag, schimbăm puțin cuvântul: pisică devine pisicuță, cățel devine cățeluș.', s: { obiecte: alint([['🐱', 'pisică', 'pisicuță'], ['🐶', 'cățel', 'cățeluș']]) } },
  { c: 'B', poza: 'arata', t: 'Iepure devine iepuraș, urs devine ursuleț, iar fată devine fetiță. La sfârșitul cuvântului apare o bucățică nouă.', s: { obiecte: alint([['🐰', 'iepure', 'iepuraș'], ['🧸', 'urs', 'ursuleț'], ['👧', 'fată', 'fetiță']]) } },
  { c: 'B', q: { text: 'Cum alintăm cuvântul floare?', var: ['floricică', 'florărie', 'floros'], corect: 'floricică', bine: 'Bravo! O floare mică este o floricică.', rau: 'Florăria este magazinul de flori. O floare mică este o floricică.' }, s: { obiecte: [{ k: 'flo', e: '🌼', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori se schimbă și un sunet din mijloc. Casă devine căsuță, masă devine măsuță. Sunetul a devine ă.', s: { obiecte: alint([['🏠', 'casă', 'căsuță'], ['🪑', 'masă', 'măsuță']]) } },
  { c: 'B', q: { text: 'Cum alintăm cuvântul carte?', var: ['cărticică', 'cartelă', 'cărturar'], corect: 'cărticică', bine: 'Corect! O carte mică este o cărticică.', rau: 'O carte mică este o cărticică. Și aici sunetul a devine ă.' }, s: { obiecte: [{ k: 'car', e: '📕', x: 312, y: 160, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cuvintele alintate apar des în cântecele de leagăn. Ascultă: Dormi, puișor, în cuibușor, sub un mic norișor.', s: { obiecte: VERSURI } },
  { c: 'B', q: { text: 'Câte cuvinte alintate sunt în versuri?', rostit: 'Câte cuvinte alintate sunt în versurile noastre?', var: ['trei', 'două', 'unul'], corect: 'trei', bine: 'Bravo! Puișor, cuibușor și norișor.', rau: 'Sunt trei: puișor vine de la pui, cuibușor de la cuib, norișor de la nor.' }, s: { obiecte: VERSURI.map((o) => (o.w ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Atenție! Nu orice cuvânt mai lung este alintat. Florăria nu este o floare mică, ci magazinul de flori.', s: { obiecte: [{ k: 'fl1', e: '🏪💐', x: 312, y: 150, m: 100 }, { k: 'fl2', w: 'florărie', box: true, m: 30, x: 312, y: 290 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte jocurile noastre cu cuvinte.', s: { obiecte: [], card: { titlu: '⭐ Jocuri cu cuvinte', randuri: ['Schimbăm o silabă: va-ră, gu-ră; co-pac, co-vor.', 'Alintăm: pisică – pisicuță, urs – ursuleț.', 'Casă – căsuță: uneori se schimbă și un sunet.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const al = 'Un cuvânt alintat arată că ceva e mic sau drag.';
  const sil = 'Păstrează o silabă și schimbă-o pe cealaltă.';
  return [
    e('Cum alintăm cuvântul pui?', null, 'puișor', ['puiet'], al),
    e('Cum alintăm cuvântul mână?', null, 'mânuță', ['mânecă'], al),
    e('Cum alintăm cuvântul băiat?', null, 'băiețel', ['băieți'], al),
    e('Care cuvânt este alintat?', null, 'ursuleț', ['urs', 'ursoaică'], al),
    e('Pune silaba gu în locul silabei va din va-ră. Ce obții?', 'Pune silaba gu în locul silabei va, din cuvântul va-ră. Ce obții?', 'gură', ['vară', 'gumă'], sil),
    e('Pune silaba vor în locul silabei pac din co-pac. Ce obții?', 'Pune silaba vor în locul silabei pac, din cuvântul co-pac. Ce obții?', 'covor', ['copac', 'cocor'], sil),
  ];
}
