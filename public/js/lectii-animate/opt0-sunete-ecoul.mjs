// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Jocul ecoului: repetăm ritmuri și melodii. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-ecoul', titlu: 'Jocul ecoului: repetăm ritmuri și melodii', icon: '⛰️', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-ecoul'] };
export const CAPITOLE = ['Pornim', 'Ecoul', 'Ecoul ritmului', 'Ecoul melodiei', 'Regula'];

const MUNTE = [{ k: 'munte', e: '⛰️', x: 430, y: 150, m: 140 }, { k: 'copil', e: '🧒', l: 'Hei!', x: 170, y: 210, m: 90 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ne jucăm de-a ecoul.', s: { obiecte: [{ k: 'munte', e: '⛰️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce este ecoul?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când strigi la munte, între stânci, sunetul se întoarce înapoi la tine. Îl auzi încă o dată. Acesta este ecoul.', s: { obiecte: MUNTE } },
  { c: 'B', poza: 'arata', t: 'Copilul strigă: Hei! Și muntele răspunde: Hei! Ecoul repetă exact ce a auzit.', s: { obiecte: [...MUNTE, { k: 'ecou', e: '💬', l: 'Hei!', x: 430, y: 50, m: 60 }] } },
  { c: 'B', q: { text: 'Ce face ecoul?', var: ['repetă ce a auzit', 'spune altceva', 'tace mereu'], corect: 'repetă ce a auzit', bine: 'Corect! Ecoul repetă exact.', rau: 'Ecoul repetă exact ce a auzit.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu ești ecoul meu! Eu bat un ritm din palme, apoi tu îl repeți la fel. Ascultă: scurt, scurt, lung.', s: { obiecte: rand([['eu', '👏', 'Noti'], ['tu', '👏', 'tu']], 120, { m: 90 }), creta: ['•  •  ━━'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Scurt, scurt, lung! Am bătut la fel ca tine.' },
  { c: 'B', poza: 'arata', t: 'Bravo! Acum altul, cu palmele pe genunchi: lung, scurt, scurt, lung.', s: { creta: ['━━  •  •  ━━'], cretaY: 230 } },
  { c: 'B', q: { text: 'Noti bate: scurt, scurt, lung. Ce bate ecoul?', var: ['scurt, scurt, lung', 'lung, lung, lung', 'nimic'], corect: 'scurt, scurt, lung', bine: 'Bravo! Ecoul bate exact la fel.', rau: 'Ecoul repetă la fel: scurt, scurt, lung.' }, s: { creta: ['•  •  ━━'], cretaY: 230 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ecoul poate repeta și o melodie. Eu cânt: la-la-li. Tu cânți la fel, cu aceleași sunete.', s: { obiecte: [{ k: 'note', e: '🎵', l: 'la-la-li', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum pornesc de mai sus, cu o voce mai subțire: la-la-li. Tu începi tot de sus, ca mine.', s: { obiecte: [{ k: 'sus', e: '🎵', l: 'mai sus', x: 220, y: 80, m: 90 }, { k: 'jos', e: '🎵', l: 'mai jos', x: 404, y: 250, m: 90 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă pornești de jos, cu vocea groasă, pornesc și eu de jos?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Un ecou bun ascultă cu atenție și repetă la fel: ritmul, melodia și locul de unde pornește.' },
  { c: 'B', q: { text: 'Noti pornește melodia de sus. De unde pornește ecoul?', var: ['tot de sus', 'de jos', 'nu pornește'], corect: 'tot de sus', bine: 'Corect! Ecoul pornește de unde a pornit Noti.', rau: 'Ecoul repetă la fel, deci pornește tot de sus.' } },
  { c: 'B', q: { text: 'Ca să fii un ecou bun, mai întâi...', var: ['asculți atent', 'vorbești peste mine', 'acoperi urechile'], corect: 'asculți atent', bine: 'Bravo! Întâi ascultăm, apoi repetăm.', rau: 'Întâi ascultăm atent, apoi repetăm.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, joacă jocul ecoului cu cineva din familie: unul bate un ritm, celălalt îl repetă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ecoul ascultă și repetă exact. Așa învățăm ritmuri și melodii noi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Jocul ecoului', randuri: ['Întâi ascult', 'Apoi repet la fel', 'Ritmul și melodia'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ecoul ascultă atent și repetă exact la fel.' });
  return [
    e('Ecoul repetă...', null, 'exact ce a auzit', ['altceva', 'nimic']),
    e('⛰️ Ecoul se aude ușor la...', 'Ecoul se aude ușor la...', 'munte', ['frigider', 'pat']),
    e('Strig: Hei! Ecoul răspunde...', null, 'Hei!', ['Pa!', 'Miau!']),
    e('Noti bate: lung, scurt. Ecoul bate...', null, 'lung, scurt', ['scurt, lung', 'nimic']),
    e('Noti cântă de sus. Ecoul cântă...', null, 'tot de sus', ['de jos', 'deloc']),
    e('Ca să repet bine, întâi...', null, 'ascult', ['strig', 'fug']),
    e('👏 În jocul ecoului, ritmul îl batem cu...', 'În jocul ecoului, ritmul îl batem cu...', 'palmele', ['ghiozdanul', 'cartea']),
    e('Noti cântă: la-la-li. Ecoul cântă...', null, 'la-la-li', ['li-li-la', 'bum-bum']),
  ];
}
