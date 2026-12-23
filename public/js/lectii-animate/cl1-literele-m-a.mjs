// Comunicare în limba română, clasa I: Literele M m și A a – de tipar și de mână, sunetul, silabele ma, am,
// primul cuvânt citit (mama) și prima propoziție (Mama!). Profesor: Bipo.
import { FINAL, rand, randCuv } from './comun.mjs';
import * as G from './grafice.mjs';
import { tiparSiMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-m-a', titlu: 'Literele M m și A a', icon: '🔤', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-m-a'] };
export const CAPITOLE = ['Pornim', 'Litera M', 'Litera A', 'Citim', 'Regula'];

const GALBEN = '#fef9c3';
// litera de tipar (mare și mică), cu un desen alături
const tipar = (w, e, l) => [{ k: 'L', w, x: 210, y: 160, m: 120, c: GALBEN, l: 'de tipar' }, { k: 'p', e, l, x: 450, y: 160, m: 100 }];
// elementele din care scriem litera de mână, pe liniatură
const mana = (trasee, l, x = 312, y = 190, m = 380) => G.pe(`m${l}`, G.desen(trasee, { liniatura: true }), x, y, m, l);
const scris = (w, y = 170, m = 90) => [{ k: 'cit', w, box: true, m, x: 312, y }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi deschidem abecedarul și învățăm primele două litere: M și A. Cu ele citim primul cuvânt!' },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept să citesc!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aceasta este litera M. Așa arată M mare și m mic de tipar, ca în cărți. M mare seamănă cu doi munți lipiți.', s: { obiecte: tipar('M m', '⛰️', 'munte') } },
  { c: 'B', poza: 'arata', t: 'Litera M ține locul sunetului m. Îl spunem cu buzele lipite: mmm, ca atunci când ceva e gustos. Îl auzim în mere, minge și lămâie.', s: { obiecte: rand([['p1', '🍎', 'mere'], ['p2', '⚽', 'minge'], ['p3', '🍋', 'lămâie']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De mână, m mic se scrie din bastonașe cu întoarcere sus, legate între ele. Arată ca trei dealuri mici, unul lângă altul. M mare de mână e asemănător, dar mai înalt: urcă până în spațiul de sus.', s: { obiecte: [{ k: 'L', w: 'M m', mana: true, x: 312, y: 70, m: 70, c: GALBEN }, mana(G.bastonaseSus(), 'bastonașe cu întoarcere sus')] } },
  { c: 'B', q: { text: 'Care este litera m mic?', rostit: 'Găsește litera m mic: m, n sau u?', var: ['m', 'n', 'u'], corect: 'm', bine: 'Bravo! Acesta este m mic de tipar, cu două dealuri.', rau: 'm mic de tipar are două dealuri. n are unul singur, iar u e întors.' }, s: { obiecte: [{ k: 'L', w: 'M', x: 312, y: 160, m: 150, c: GALBEN }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Aceasta este litera A. A mare și a mic de tipar. A mare seamănă cu un acoperiș, cu o bârnă la mijloc.', s: { obiecte: tipar('A a', '🏠', 'acoperiș') } },
  { c: 'B', poza: 'arata', t: 'Litera A ține locul sunetului a. Pentru el deschidem gura larg: aaa! Îl auzim în albină, avion și ananas.', s: { obiecte: rand([['p1', '🐝', 'albină'], ['p2', '✈️', 'avion'], ['p3', '🍍', 'ananas']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De mână, a mic se scrie dintr-un oval și un bastonaș cu întoarcere jos, lipit de oval. A mare de mână arată la fel, dar e mai înalt.', s: { obiecte: [{ k: 'L', w: 'A a', mana: true, x: 312, y: 70, m: 70, c: GALBEN }, mana(G.ovale(), 'ovalul', 170, 200, 260), mana(G.bastonaseJos(), 'bastonașul cu întoarcere jos', 454, 200, 260)] } },
  { c: 'B', q: { text: '✈️ Cu ce literă începe cuvântul „avion”?', rostit: 'Cu ce literă începe cuvântul avion?', var: ['A', 'M', 'E'], corect: 'A', bine: 'Corect! Avion începe cu sunetul a, scris cu litera A.', rau: 'Spune rar: avion. Primul sunet este a.' }, s: { obiecte: [{ k: 'q1', e: '✈️', x: 312, y: 160, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim! Lipim sunetul m de sunetul a și obținem silaba ma. Dacă începem cu a, obținem am.', s: { obiecte: randCuv([['s1', 'ma'], ['s2', 'am']], 170, { m: 60 }) } },
  { c: 'B', poza: 'arata', t: 'Două silabe ma, lipite, fac un cuvânt. Citește cu mine: ma-ma!', s: { obiecte: [...randCuv([['s1', 'ma'], ['s3', 'ma']], 120, { m: 50 }), { k: 'cit', w: 'mama', box: true, bg: '#fde68a', m: 60, x: 312, y: 260 }, { k: 'pm', e: '👩', x: 470, y: 260, m: 70 }] } },
  { c: 'C', poza: 'bucuros', t: 'Ma-ma! Am citit primul meu cuvânt!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo, {nume}! Acum, o propoziție: Mama! O începem cu M mare și o terminăm cu semnul exclamării, pentru că o strigăm cu bucurie.', s: { obiecte: scris('Mama!', 170, 100) } },
  { c: 'B', q: { text: 'Ce silabă formăm din m și a?', rostit: 'Ce silabă formăm din sunetul m și sunetul a?', var: ['ma', 'am', 'mi'], corect: 'ma', bine: 'Corect! m și a fac ma.', rau: 'Întâi m, apoi a: ma.' }, s: { obiecte: randCuv([['q2m', 'm'], ['q2a', 'a']], 170, { m: 60 }) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe tablă?', rostit: 'Citește: ce cuvânt scrie pe tablă?', var: ['am', 'ma', 'mama'], corect: 'am', bine: 'Bravo! Scrie am: întâi a, apoi m.', rau: 'Prima literă este a, apoi m: am.' }, s: { obiecte: scris('am') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte primele tale litere.', s: { obiecte: [], card: { mana: 'M m   A a', titlu: '⭐ Literele M și A', randuri: ['M m: sunetul m, ca în mere.', 'A a: sunetul a, ca în avion.', 'Citim: ma, am, mama. Mama!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă sunetele.' });
  return [
    e('🍎 Cu ce literă începe „mere”?', 'Cu ce literă începe cuvântul mere?', 'M', ['A', 'N']),
    e('🍍 Cu ce literă începe „ananas”?', 'Cu ce literă începe cuvântul ananas?', 'A', ['M', 'O']),
    e('Ce silabă formăm din a și m?', 'Ce silabă formăm din sunetul a și sunetul m?', 'am', ['ma', 'an']),
    e('Câte silabe are cuvântul „mama”?', 'Câte silabe are cuvântul mama?', 2, [1, 3]),
    e('Care este litera a mic?', 'Găsește litera a mic.', 'a', ['o', 'e']),
    e('Cu ce semn se termină propoziția „Mama!”?', 'Când strigăm cu bucurie: Mama! Cu ce semn se termină propoziția?', 'semnul exclamării', ['virgula', 'nimic']),
  ];
}
