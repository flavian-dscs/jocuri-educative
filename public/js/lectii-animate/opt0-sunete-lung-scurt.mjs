// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Sunete lungi și sunete scurte: ritmul. Profesor: Noti.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-lung-scurt', titlu: 'Sunete lungi și sunete scurte: ritmul', icon: '〰️', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-lung-si-scurt'] };
export const CAPITOLE = ['Pornim', 'Lung și scurt', 'Linie și punct', 'Ritmul', 'Regula'];

const SEMNE = randCuv([['lung', '━━━ lung'], ['scurt', '• scurt']], 230, { m: 34 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ascultăm sunete lungi și sunete scurte.', s: { obiecte: [{ k: 'ceas', e: '⏱️', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Un sunet poate să fie lung, ca o funie?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Unele sunete țin mult. Altele se termină repede, ca o săritură.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Trenul fluieră lung: tuuuuu. Ține mult, mult de tot.', s: { obiecte: [{ k: 'tren', e: '🚂', l: 'tuuuuu', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ceasul face scurt: tic, tac. Fiecare sunet se termină repede.', s: { obiecte: [{ k: 'ceas', e: '⏰', l: 'tic, tac', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Fluierul trenului, tuuuuu, este un sunet...', var: ['lung', 'scurt'], corect: 'lung', bine: 'Corect! Tuuuuu ține mult.', rau: 'Tuuuuu ține mult. Este un sunet lung.' }, s: { obiecte: [{ k: 'tren', e: '🚂', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Tic-tacul ceasului este un sunet...', var: ['scurt', 'lung'], corect: 'scurt', bine: 'Bravo! Tic se termină repede.', rau: 'Tic se termină repede. Este un sunet scurt.' }, s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe tablă, sunetul lung îl desenăm ca o linie. Sunetul scurt îl desenăm ca un punct.', s: { obiecte: [...rand([['tren', '🚂'], ['ceas', '⏰']], 110, { m: 90 }), ...SEMNE] } },
  { c: 'B', poza: 'arata', t: 'Și cu mâna! La sunetul lung, mâna plutește încet prin aer. La sunetul scurt, batem o dată din palme.', s: { obiecte: rand([['mana', '👋', 'lung'], ['palme', '👏', 'scurt']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Cum desenăm un sunet lung?', var: ['o linie', 'un punct'], corect: 'o linie', bine: 'Corect! Sunetul lung e o linie.', rau: 'Sunetul lung îl desenăm ca o linie lungă.' }, s: { obiecte: SEMNE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când punem sunete lungi și scurte unul după altul, facem un ritm. Citește cu mine: pic, pic, tuuu!', s: { obiecte: [], creta: ['!•   •   ━━━'], cretaY: 140 } },
  { c: 'C', poza: 'bucuros', t: 'Pic, pic, tuuu! Am bătut de două ori din palme, apoi am plutit cu mâna.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Acum altul: tuuu, pic, pic, pic.', s: { creta: ['!━━━   •   •   •'], cretaY: 140 } },
  { c: 'B', q: { text: 'Câte sunete scurte vezi după linie?', var: ['trei', 'unul', 'niciunul'], corect: 'trei', bine: 'Bravo! Trei puncte, trei sunete scurte.', rau: 'Numără punctele: unu, doi, trei. Sunt trei sunete scurte.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, inventează și tu un ritm cu puncte și linii. Desenează-l pe o foaie și cântă-l cu palmele.', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetul lung ține mult și e o linie. Sunetul scurt trece repede și e un punct.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Lung și scurt', randuri: ['Lung: ━━━ tuuuu', 'Scurt: • tic', 'Lungi și scurte fac un ritm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sunetul lung ține mult, ca o linie. Sunetul scurt trece repede, ca un punct.' });
  return [
    e('🚂 Tuuuuu face un sunet...', 'Trenul face tuuuuu. Este un sunet...', 'lung', ['scurt', 'mut']),
    e('⏰ Tic face un sunet...', 'Ceasul face tic. Este un sunet...', 'scurt', ['lung', 'mut']),
    e('━━━ Linia arată un sunet...', 'Linia arată un sunet...', 'lung', ['scurt', 'mut']),
    e('• Punctul arată un sunet...', 'Punctul arată un sunet...', 'scurt', ['lung', 'mut']),
    e('👏 O bătaie din palme este un sunet...', 'O bătaie din palme este un sunet...', 'scurt', ['lung', 'mut']),
    e('🐺 Lupul face auuuuu. Sunetul este...', 'Lupul face auuuuu. Sunetul este...', 'lung', ['scurt', 'mut']),
    e('Sunete lungi și scurte, puse la rând, fac...', null, 'un ritm', ['un desen', 'o tăcere']),
    e('La sunetul lung, mâna...', null, 'plutește încet', ['bate o dată', 'stă ascunsă']),
  ];
}
