// Comunicare în limba română, clasa I: Literele E e și I i – de tipar și de mână, sunetul, silabe (me, mi, ne, ni),
// cuvinte (eu, mai, mine, nume) și propoziții doar cu literele învățate (m, a, n, u, e, i). Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';
import * as G from './grafice.mjs';

export const LECTIE = { id: 'cl1-literele-e-i', titlu: 'Literele E e și I i', icon: '🔤', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-e-i'] };
export const CAPITOLE = ['Pornim', 'Litera E', 'Litera I', 'Citim', 'Regula'];

const GALBEN = '#fef9c3';
const tipar = (w, e, l) => [{ k: 'L', w, x: 210, y: 160, m: 120, c: GALBEN, l: 'de tipar' }, { k: 'p', e, l, x: 450, y: 160, m: 100 }];
const mana = (trasee, l, x = 312, y = 190, m = 380) => G.pe(`m${l}`, G.desen(trasee, { liniatura: true }), x, y, m, l);
const scris = (w, y = 170, m = 90) => [{ k: 'cit', w, box: true, m, x: 312, y }];
const PROPOZITII = [['p1', 'Mama e Ana.'], ['p2', 'Eu am un nai.']];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi literele M, A, N și U. Azi învățăm literele E și I, iar cuvintele devin tot mai multe!' },
  { c: 'C', poza: 'bucuros', t: 'Pot să citesc și propoziții mai lungi?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Aceasta este litera E. E mare de tipar are o linie în picioare și trei liniuțe spre dreapta. e mic e rotund, cu o liniuță la mijloc.', s: { obiecte: tipar('E e', '🐘', 'elefant') } },
  { c: 'B', poza: 'arata', t: 'Litera E ține locul sunetului e. Îl auzim la începutul cuvântului elefant și la sfârșitul cuvintelor mere și pere.', s: { obiecte: rand([['p1', '🐘', 'elefant'], ['p2', '🍎', 'mere'], ['p3', '🍐', 'pere']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De mână, e mic este o zală: o buclă mică, în spațiul din mijloc al rândului. E mare de mână arată ca două semiovale, unul peste altul.', s: { obiecte: [{ k: 'L', w: 'E e', mana: true, x: 312, y: 70, m: 70, c: GALBEN }, mana(G.zale(), 'zale')] } },
  { c: 'B', q: { text: '🐘 Cu ce literă începe cuvântul „elefant”?', rostit: 'Cu ce literă începe cuvântul elefant?', var: ['E', 'A', 'I'], corect: 'E', bine: 'Bravo! Elefant începe cu sunetul e, scris cu litera E.', rau: 'Spune rar: elefant. Primul sunet este e.' }, s: { obiecte: [{ k: 'q1', e: '🐘', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Aceasta este litera I. I mare de tipar e o linie dreaptă, în picioare. i mic are un punct deasupra. Să nu-l uităm!', s: { obiecte: tipar('I i', '🐰', 'iepure') } },
  { c: 'B', poza: 'arata', t: 'Litera I ține locul sunetului i. Zâmbim larg și spunem: iii! Îl auzim în iepure, inimă și inel.', s: { obiecte: rand([['p1', '🐰', 'iepure'], ['p2', '❤️', 'inimă'], ['p3', '💍', 'inel']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De mână, i mic este un bastonaș cu întoarcere jos, cu un punct deasupra. Întâi scriem bastonașul, apoi punem punctul.', s: { obiecte: [{ k: 'L', w: 'I i', mana: true, x: 312, y: 70, m: 70, c: GALBEN }, mana(G.bastonaseJos(), 'bastonaș cu întoarcere jos și punct')] } },
  { c: 'B', q: { text: 'Ce are litera i mic deasupra?', rostit: 'Ce are litera i mic deasupra?', var: ['un punct', 'o căciulă', 'o buclă'], corect: 'un punct', bine: 'Corect! i mic are un punct deasupra.', rau: 'i mic are deasupra un punct. Fără el, nu mai e litera i.' }, s: { obiecte: [{ k: 'L', w: 'I', x: 312, y: 160, m: 150, c: GALBEN }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim! Cu literele noi formăm silabe: me, mi, ne, ni. Și cuvinte scurte: eu, ai, mai.', s: { obiecte: [...randCuv([['s1', 'me'], ['s2', 'mi'], ['s3', 'ne'], ['s4', 'ni']], 120, { m: 50 }), ...randCuv([['c1', 'eu'], ['c2', 'ai'], ['c3', 'mai']], 260, { m: 50, bg: '#fde68a' })] } },
  { c: 'B', poza: 'arata', t: 'Lipim silabele și citim cuvinte mai lungi: mi-ne, nu-me, ma-mi.', s: { obiecte: randCuv([['c4', 'mine'], ['c5', 'nume'], ['c6', 'mami']], 170, { m: 50 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mi-ne, nu-me, ma-mi! Le pot citi pe toate!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo, {nume}! Acum citim două propoziții: Mama e Ana. Eu am un nai.', s: { obiecte: coloanaCuv(PROPOZITII, 130, { m: 50 }, 110) } },
  { c: 'B', poza: 'arata', t: 'Naiul este un instrument popular. Cântăm la el suflând în tuburi mici, așezate unul lângă altul.', s: { obiecte: [...coloanaCuv(PROPOZITII, 130, { m: 50 }, 110), { k: 'nai', e: '🎶', l: 'nai', x: 540, y: 240, m: 60 }] } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe tablă?', rostit: 'Citește: ce cuvânt scrie pe tablă?', var: ['nume', 'mine', 'mama'], corect: 'nume', bine: 'Bravo! Nu-me: nume.', rau: 'Citește pe silabe: nu-me. Scrie nume.' }, s: { obiecte: scris('nume') } },
  { c: 'B', q: { text: 'Câte cuvinte are propoziția „Eu am un nai.”?', rostit: 'Câte cuvinte are propoziția: Eu am un nai?', var: [3, 4, 5], corect: 4, bine: 'Corect! Eu, am, un, nai: patru cuvinte.', rau: 'Numără: eu, am, un, nai. Sunt patru cuvinte.' }, s: { obiecte: scris('Eu am un nai.', 170, 56) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte literele de azi.', s: { obiecte: [], card: { mana: 'E e   I i', titlu: '⭐ Literele E și I', randuri: ['E e: sunetul e, ca în elefant.', 'I i: sunetul i, ca în iepure. Nu uităm punctul!', 'Citim: eu, mai, mine, nume. Mama e Ana.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă sunetele.' });
  return [
    e('🐰 Cu ce literă începe „iepure”?', 'Cu ce literă începe cuvântul iepure?', 'I', ['E', 'U']),
    e('🍎 Cu ce literă se termină „mere”?', 'Cu ce literă se termină cuvântul mere?', 'E', ['M', 'A']),
    e('Ce silabă formăm din m și i?', 'Ce silabă formăm din sunetul m și sunetul i?', 'mi', ['me', 'im']),
    e('Lipește silabele: nu-me. Ce cuvânt obții?', null, 'nume', ['mine', 'mama']),
    e('Din ce element scriem litera e de mână?', null, 'zala', ['bucla de jos', 'ovalul']),
    e('Cu ce literă începe propoziția „Eu am un nai.”?', 'Cu ce literă începe propoziția: Eu am un nai?', 'E mare', ['e mic', 'A mare']),
  ];
}
