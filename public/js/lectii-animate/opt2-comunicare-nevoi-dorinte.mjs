// Opțional „Comunicare relațională”, clasa a II-a: Nevoile relaționale, dorințele; diferențierea nevoilor de dorințe;
// instrumentele carnețelul cu valorizări și cutia dorințelor. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-nevoi-dorinte', titlu: 'Nevoi și dorințe: carnețelul cu valorizări și cutia dorințelor', icon: '🎁', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-nevoi-si-dorinte'] };
export const CAPITOLE = ['Pornim', 'Nevoi relaționale', 'Nevoie sau dorință', 'Carnețelul', 'Cutia dorințelor', 'Regula'];

const RELATIONALE = rand([['ascultat', '👂', 'ascultare'], ['iubit', '🤗', 'iubire'], ['prieteni', '🧑‍🤝‍🧑', 'prietenie'], ['pretuit', '🌟', 'prețuire']], 150, { m: 80 });
const DOUA = [
  { k: 'nev', w: '❤️ nevoie: fără ea nu sunt bine', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 120 },
  { k: 'dor', w: '🎁 dorință: mi-ar plăcea', box: true, bg: '#fde68a', m: 24, x: 312, y: 230 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi deschidem două lucruri: un carnețel special și o cutie cu dorințe!', s: { obiecte: [{ k: 'carnet', e: '📒', x: 200, y: 150, m: 110 }, { k: 'cutie', e: '🎁', x: 424, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'O cutie cu dorințe? Ce punem în ea?' },
  { c: 'B', poza: 'arata', t: 'Aflăm imediat. Mai întâi, să vedem diferența dintre ce avem nevoie și ce ne dorim.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai aflat că și corpul are nevoi. Dar avem și nevoi relaționale, adică nevoi legate de oamenii din jur: să fim ascultați, iubiți, prețuiți și să avem prieteni.', s: { obiecte: RELATIONALE } },
  { c: 'B', poza: 'arata', t: 'Când cineva ne ascultă și ne îmbrățișează, simțim că suntem importanți. Asta ne face puternici pe dinăuntru.', s: { obiecte: [{ k: 'imbr', e: '🤗', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Care este o nevoie relațională?', var: ['să mă asculte cineva', 'o tabletă nouă', 'o înghețată'], corect: 'să mă asculte cineva', bine: 'Corect! Toți avem nevoie să fim ascultați de cei din jur.', rau: 'Nevoile relaționale țin de oamenii din jur: să fim ascultați, iubiți, să avem prieteni.' }, s: { obiecte: RELATIONALE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O nevoie este ceva fără de care nu putem fi bine. O dorință este ceva ce ne-ar plăcea să avem, dar putem fi bine și fără ea.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'De exemplu, hrana și prietenia sunt nevoi. O jucărie nouă sau o excursie sunt dorințe.', s: { obiecte: [...rand([['hrana', '🍎', 'nevoie'], ['prieten', '🧑‍🤝‍🧑', 'nevoie'], ['jucarie', '🧸', 'dorință'], ['exc', '🎡', 'dorință']], 150, { m: 80 })] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci bicicleta pe care o vreau de mult e o dorință?' },
  { c: 'B', poza: 'arata', t: 'Da, este o dorință. E bine să avem dorințe! Doar că, uneori, ele se împlinesc mai târziu. Și învățăm să avem răbdare.', s: { obiecte: [{ k: 'bici', e: '🚲', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'O minge nouă este...', var: ['o dorință', 'o nevoie'], corect: 'o dorință', bine: 'Bravo! Ne-ar plăcea o minge nouă, dar putem fi bine și fără ea.', rau: 'O minge nouă ne-ar plăcea, dar putem trăi fără ea. De aceea este o dorință.' }, s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Apa de băut este...', var: ['o nevoie', 'o dorință'], corect: 'o nevoie', bine: 'Corect! Fără apă corpul nu poate fi bine, deci este o nevoie.', rau: 'Fără apă nu putem trăi. De aceea apa este o nevoie, nu o dorință.' }, s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, carnețelul cu valorizări. A valoriza înseamnă a arăta că cineva sau ceva are valoare. În carnețel scriem lucruri bune despre noi și despre ceilalți.', s: { obiecte: [{ k: 'carnet', e: '📒', x: 312, y: 110, m: 110 }, { k: 'w', w: '✍️ Azi am ajutat la masă.', box: true, m: 24, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'Poți scrie: azi am citit cu voce tare. Sau: bunica a gătit cu drag. Așa împlinim nevoia de a fi prețuiți.', s: { obiecte: [{ k: 'w1', w: '🌟 Azi am citit cu voce tare.', box: true, m: 24, x: 312, y: 130 }, { k: 'w2', w: '💛 Bunica a gătit cu drag.', box: true, m: 24, x: 312, y: 230 }] } },
  { c: 'B', q: { text: 'Ce scriem în carnețelul cu valorizări?', var: ['lucruri bune despre noi și despre alții', 'greșelile colegilor', 'lista cu jucării'], corect: 'lucruri bune despre noi și despre alții', bine: 'Perfect! Carnețelul păstrează lucrurile bune.', rau: 'În carnețelul cu valorizări scriem lucruri bune, care ne prețuiesc pe noi și pe ceilalți.' }, s: { obiecte: [{ k: 'carnet', e: '📒', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Și acum, cutia dorințelor. Scriem fiecare dorință pe un bilețel și o punem în cutie. Așa dorințele nu se pierd și nu ne frământă tot timpul.', s: { obiecte: [{ k: 'bilet', e: '📝', x: 200, y: 150, m: 100 }, { k: 'cutie', e: '🎁', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Din când în când, deschidem cutia cu familia. Unele dorințe se pot împlini. Pentru altele așteptăm. Iar pe altele le uităm, pentru că nu mai sunt importante.', s: { obiecte: rand([['da', '✅', 'se împlinește'], ['astept', '⏳', 'așteptăm'], ['gata', '🍃', 'nu mai contează']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac cutia dintr-o cutie de pantofi și o pictez cu stele!' },
  { c: 'B', poza: 'arata', t: 'Minunat! Încearcă acasă: un carnețel pentru valorizări și o cutie pentru dorințe. În fiecare seară, scrie un lucru bun în carnețel.', s: { obiecte: [{ k: 'carnet', e: '📒', x: 200, y: 150, m: 110 }, { k: 'cutie', e: '🎁', x: 424, y: 150, m: 110 }] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte diferența dintre nevoi și dorințe!', s: { obiecte: [], card: { titlu: '⭐ Nevoi și dorințe', randuri: ['❤️ Nevoie: fără ea nu sunt bine', '🎁 Dorință: mi-ar plăcea, aștept cu răbdare', '📒 Scriu lucruri bune în carnețel'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Nevoia: fără ea nu putem fi bine. Dorința: ne-ar plăcea, dar putem fi bine și fără ea.' });
  return [
    e('🍎 Hrana este...', 'o nevoie', ['o dorință'], 'Hrana este...'),
    e('🧸 O jucărie nouă este...', 'o dorință', ['o nevoie'], 'O jucărie nouă este...'),
    e('Prietenia este...', 'o nevoie', ['o dorință']),
    e('🎮 Un joc nou este...', 'o dorință', ['o nevoie'], 'Un joc nou este...'),
    e('Care este o nevoie relațională?', 'iubirea celor dragi', ['o bicicletă', 'o prăjitură']),
    e('În carnețelul cu valorizări scriem...', 'lucruri bune', ['supărări', 'certuri']),
    e('În cutia dorințelor punem...', 'bilețele cu dorințe', ['gunoaie', 'temele']),
    e('A valoriza înseamnă...', 'a arăta că cineva are valoare', ['a cumpăra', 'a ascunde']),
    e('O dorință care nu se împlinește acum...', 'o așteptăm cu răbdare', ['ne face să plângem mereu', 'e o greșeală']),
  ];
}
