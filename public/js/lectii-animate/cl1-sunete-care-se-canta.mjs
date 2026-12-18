// Comunicare în limba română, clasa I: Sunete pe care le putem cânta (a, e, i, o, u, ă, î) și sunete care se
// opresc (p, t, c); fiecare silabă are un sunet care cântă. Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-sunete-care-se-canta', titlu: 'Sunete pe care le cântăm și sunete care se opresc', icon: '🎵', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-sunete-care-se-canta'] };
export const CAPITOLE = ['Pornim', 'Sunete care cântă', 'Sunete care se opresc', 'În cuvinte', 'Regula'];

const GALBEN = '#fde68a', ALBASTRU = '#bfdbfe';
const mare = (k, w, bg, e) => [{ k, w, box: true, bg, m: 110, x: 240, y: 170 }, { k: `${k}e`, e, x: 420, y: 170, m: 90 }];
// cuvântul pe litere: cele care cântă pe galben, celelalte pe albastru
const pe_litere = (k, e, litere, canta) => [
  { k, e, x: 312, y: 100, m: 100 },
  ...litere.map((L, i, a) => ({ k: `${k}${i}`, w: L, box: true, m: 40, bg: canta.includes(i) ? GALBEN : ALBASTRU, x: Math.round(312 + (i - (a.length - 1) / 2) * 76), y: 260 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi facem un mic concert de sunete: unele se pot cânta, altele se opresc imediat.' },
  { c: 'C', poza: 'bucuros', t: 'Îmi place să cânt! Ce cântăm?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cântă cu mine: aaaaa! Gura e larg deschisă, iar aerul iese liber. Sunetul a îl putem ține cât vrem, ca într-un cântec.', s: { obiecte: mare('A', 'A', GALBEN, '🎵') } },
  { c: 'B', poza: 'arata', t: 'La fel putem cânta sunetele o, u, e, i, ă și î. Ooooo! Uuuuu! Mai târziu le vei numi vocale.', s: { obiecte: randCuv([['v1', 'A'], ['v2', 'E'], ['v3', 'I'], ['v4', 'O'], ['v5', 'U'], ['v6', 'Ă'], ['v7', 'Î']], 170, { m: 40, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Pe care sunet îl putem cânta lung, cu gura deschisă?', rostit: 'Pe care sunet îl putem cânta lung, cu gura deschisă: o, p sau t?', var: ['O', 'P', 'T'], corect: 'O', bine: 'Bravo! Ooooo! Sunetul o se cântă cât vrem.', rau: 'Încearcă: ooooo! Sunetul o se poate cânta lung.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă să cânți sunetul p. Nu merge! Buzele se lipesc, apoi se deschid, și sunetul s-a terminat.', s: { obiecte: mare('P', 'P', ALBASTRU, '👄') } },
  { c: 'B', poza: 'arata', t: 'La fel se opresc sunetul t și sunetul c. La alte sunete, aerul se lovește de buze, de dinți sau de limbă, ca la sunetul s. Pe acestea nu le cântăm cu gura larg deschisă.', s: { obiecte: randCuv([['c1', 'P'], ['c2', 'T'], ['c3', 'C'], ['c4', 'S'], ['c5', 'M']], 170, { m: 40, bg: ALBASTRU }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci cum spunem pa, dacă sunetul p se oprește?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bună întrebare! Sunetul p se sprijină pe un sunet care cântă: pa, po, pu. Așa se formează silabele.', s: { obiecte: randCuv([['s1', 'pa'], ['s2', 'po'], ['s3', 'pu']], 170, { m: 44 }) } },
  { c: 'B', q: { text: 'Care sunet se oprește imediat?', rostit: 'Care sunet se oprește imediat: t, a sau u?', var: ['T', 'A', 'U'], corect: 'T', bine: 'Corect! Sunetul t se oprește imediat. Nu îl putem cânta.', rau: 'Sunetele a și u se cântă. Sunetul t se oprește imediat.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În fiecare silabă se ascunde un sunet care cântă. În cuvântul mo-tan, în silaba mo cântă sunetul o, iar în silaba tan cântă sunetul a.', s: { obiecte: pe_litere('motan', '🐱', ['M', 'O', 'T', 'A', 'N'], [1, 3]) } },
  { c: 'B', q: { text: 'Ce sunet cântă în silaba „pu”?', rostit: 'Ce sunet cântă în silaba pu?', var: ['U', 'P'], corect: 'U', bine: 'Bravo! În silaba pu cântă sunetul u.', rau: 'Sunetul p se oprește. Cântă sunetul u: puuuu!' }, s: { obiecte: randCuv([['s3', 'pu']], 170, { m: 60 }) } },
  { c: 'B', q: { text: '🍌 Câte sunete care cântă are cuvântul „banană”?', rostit: 'Câte sunete care cântă are cuvântul banană?', var: [2, 3, 4], corect: 3, bine: 'Perfect! Ba-na-nă: trei silabe, trei sunete care cântă.', rau: 'Ba-na-nă are trei silabe. În fiecare cântă câte un sunet: trei.' }, s: { obiecte: pe_litere('banana', '🍌', ['B', 'A', 'N', 'A', 'N', 'Ă'], []) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Fiecare silabă are sunetul ei care cântă.', s: { obiecte: pe_litere('banana', '🍌', ['B', 'A', 'N', 'A', 'N', 'Ă'], [1, 3, 5]) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Exact! Ține minte care sunete cântă.', s: { obiecte: [], card: { titlu: '⭐ Sunetele care cântă', randuri: ['Le cântăm lung: a, e, i, o, u, ă, î.', 'Alte sunete se opresc: p, t, c.', 'Fiecare silabă are un sunet care cântă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Încearcă să cânți sunetul lung, cu gura deschisă.' });
  return [
    e('Pe care sunet îl putem cânta lung?', null, 'E', ['C', 'P']),
    e('Care sunet se oprește imediat?', null, 'P', ['I', 'U']),
    e('Ce sunet cântă în silaba „ma”?', 'Ce sunet cântă în silaba ma?', 'A', ['M']),
    e('Ce sunet cântă în silaba „ti”?', 'Ce sunet cântă în silaba ti?', 'I', ['T']),
    e('🐱 Câte sunete care cântă are „pisică”?', 'Câte sunete care cântă are cuvântul pisică?', 3, [2, 4]),
    e('🐻 Câte sunete care cântă are „urs”?', 'Câte sunete care cântă are cuvântul urs?', 1, [2, 3]),
  ];
}
