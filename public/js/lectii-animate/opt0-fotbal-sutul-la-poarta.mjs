// Ora de fotbal (opțional), clasa pregătitoare: Șutul la poartă: privim poarta, apoi mingea, piciorul de sprijin lângă
// minge, lovim mingea cu putere, spre poartă, unde nu e portarul; golul (mingea trece linia porții, între bare și sub
// bară); șutăm doar la semnul profesorului, când portarul e pregătit. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-sutul-la-poarta', titlu: 'Șutul la poartă', icon: '🥅', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-sutul-la-poarta'] };
export const CAPITOLE = ['Pornim', 'Pas cu pas', 'Unde țintim', 'Șutăm în siguranță', 'Regula'];

const PASII = coloanaCuv([['1', '1. privesc poarta'], ['2', '2. privesc mingea'], ['3', '3. piciorul de sprijin lângă minge'], ['4', '4. lovesc cu putere, spre poartă']], 90, {}, 70);
const POARTA = [
  { k: 'poarta', e: '🥅', m: 170, x: 312, y: 130 },
  { k: 'portar', e: '🧤', l: 'portarul', m: 50, x: 312, y: 150 },
  { k: 'st', w: 'colț', box: true, bg: '#bbf7d0', m: 20, x: 200, y: 230 },
  { k: 'dr', w: 'colț', box: true, bg: '#bbf7d0', m: 20, x: 424, y: 230 },
  { k: 'minge', e: '⚽', m: 40, x: 312, y: 330 },
];
const GOL = [
  { k: 'poarta', e: '🥅', m: 170, x: 312, y: 140 },
  { k: 'minge', e: '⚽', m: 40, x: 312, y: 160 },
  { k: 'linia', w: '━━━━ linia porții ━━━━', c: '#ffffff', m: 20, x: 312, y: 240 },
  { k: 'gol', w: 'GOL! Mingea a trecut linia, între bare, sub bară', box: true, bg: '#fde68a', m: 18, x: 312, y: 320 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm să șutăm la poartă. Vrem să marcăm gol!', s: { obiecte: rand([['minge', '⚽'], ['poarta', '🥅']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Șutul este o lovitură puternică a mingii, spre poartă.' },
  { c: 'B', poza: 'arata', t: 'Gol înseamnă că mingea a trecut linia porții, între bare și pe sub bară.', s: { obiecte: GOL } },
  { c: 'B', q: { text: 'Când e gol?', var: ['când mingea trece linia porții', 'când mingea lovește jalonul', 'când fluieră cineva'], corect: 'când mingea trece linia porții', bine: 'Corect! Mingea trece linia porții, între bare.', rau: 'Gol e când mingea trece linia porții, între bare și sub bară.' }, s: { obiecte: cu(GOL, 'linia', { lumina: true }) } },

  // Pas cu pas
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi privim poarta. Vedem unde stă portarul.', s: { obiecte: cu(PASII, '1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi privim mingea. Ochii stau pe minge când o lovim.', s: { obiecte: cu(PASII, '2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Piciorul de sprijin stă lângă minge, cu vârful spre poartă.', s: { obiecte: cu(PASII, '3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Celălalt picior vine din spate și lovește mingea cu putere. Brațele ne țin în echilibru.', s: { obiecte: cu(PASII, '4', { lumina: true }) } },
  { c: 'B', q: { text: 'Spre ce arată vârful piciorului de sprijin?', var: ['spre poartă', 'spre spate', 'spre cer'], corect: 'spre poartă', bine: 'Bravo! Așa mingea pleacă spre poartă.', rau: 'Vârful piciorului de sprijin arată spre poartă.' }, s: { obiecte: cu(PASII, '3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă lovesc foarte, foarte tare, intră sigur?' },
  { c: 'B', poza: 'arata', t: 'Nu neapărat. Mai important e să țintești bine. Puterea vine cu exercițiul.' },

  // Unde țintim
  { cap: 2, c: 'B', poza: 'arata', t: 'Țintim acolo unde nu e portarul. De obicei, spre colțurile porții.', s: { obiecte: cu(POARTA, ['st', 'dr'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Portarul e singurul care poate prinde mingea cu mâinile, în suprafața lui, lângă poartă.', s: { obiecte: cu(POARTA, 'portar', { lumina: true }) } },
  { c: 'B', q: { text: 'Portarul stă la mijlocul porții. Unde țintești?', var: ['spre un colț al porții', 'direct în portar', 'pe lângă poartă'], corect: 'spre un colț al porții', bine: 'Corect! Acolo portarul ajunge mai greu.', rau: 'Țintim unde nu e portarul, spre colțuri.' }, s: { obiecte: POARTA } },

  // Șutăm în siguranță
  { cap: 3, c: 'B', poza: 'arata', t: 'Șutăm doar când profesorul dă semnul și portarul e pregătit.' },
  { c: 'B', poza: 'arata', t: 'Nu șutăm spre colegi care nu privesc. Ne așteptăm rândul.' },
  { c: 'B', q: { text: 'Portarul își leagă șiretul. Ce faci?', var: ['aștept să fie pregătit', 'șutez repede', 'îl lovesc cu mingea'], corect: 'aștept să fie pregătit', bine: 'Bravo! Șutăm doar când portarul e gata.', rau: 'Așteptăm ca portarul să fie pregătit.' } },
  { c: 'B', poza: 'bucuros', t: 'Am marcat? Ne bucurăm frumos. N-am marcat? Încercăm din nou!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum șutăm la poartă!', s: { obiecte: [], card: { titlu: '⭐ Șutul la poartă', randuri: ['Privesc poarta, apoi mingea', 'Piciorul de sprijin spre poartă', 'Țintesc unde nu e portarul', 'Gol: mingea trece linia porții', 'Șutez doar când portarul e gata'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Privim poarta, apoi mingea. Piciorul de sprijin stă lângă minge, spre poartă. Țintim unde nu e portarul.' });
  return [
    e('🥅 Șutul este o lovitură spre...', 'poartă', ['tribună', 'vestiar']),
    e('Înainte de șut, privim întâi...', 'poarta', ['pantofii', 'cerul']),
    e('Țintim acolo unde nu e...', 'portarul', ['mingea', 'poarta']),
    e('⚽ Gol e când mingea trece...', 'linia porții', ['peste gard', 'pe lângă jalon']),
    e('🧤 Mingea o prinde cu mâinile...', 'portarul', ['oricine', 'arbitrul']),
    e('Șutăm când portarul este...', 'pregătit', ['cu spatele', 'plecat']),
  ];
}
