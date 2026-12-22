// Educație nutrițională (opțional), clasa pregătitoare: Mâini curate și dinți curați. Profesor: Labo.
import { rand, randCuv, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-maini-dinti', titlu: 'Mâini curate și dinți curați: igiena înainte, în timpul și după masă', icon: '🧼', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-maini-curate-dinti-curati'] };
export const CAPITOLE = ['Pornim', 'Înainte de masă', 'La masă', 'După masă', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm să fim curați înainte, în timpul și după masă.' },
  { c: 'C', poza: 'gandeste', t: 'Mâinile mele par curate. Trebuie să le spăl?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Pe mâini stau microbi mici, pe care nu îi vedem.', s: { obiecte: rand([['mana', '🖐️'], ['microb', '🦠']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Spălăm mâinile cu apă și săpun înainte să mâncăm și înainte să atingem mâncarea.', s: { obiecte: rand([['apa', '🚰', 'apă'], ['sapun', '🧼', 'săpun'], ['mana', '🖐️', 'mâini']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Frecăm palmele, degetele și unghiile. Clătim, apoi ne ștergem pe un prosop curat.', s: { obiecte: coloanaCuv([['f', '1. frecăm cu săpun'], ['c', '2. clătim'], ['s', '3. ștergem']], 90, {}, 80) } },
  { c: 'B', poza: 'arata', t: 'Unghiile le ținem scurte și curate. Sub ele se ascunde ușor murdăria.', s: { obiecte: [{ k: 'mana', e: '🖐️', l: 'unghii scurte și curate', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Cu ce spălăm mâinile?', var: ['cu apă și săpun', 'doar cu un șervețel', 'cu suc'], corect: 'cu apă și săpun', bine: 'Corect! Cu apă și săpun.', rau: 'Mâinile se spală cu apă și săpun.' }, s: { obiecte: [{ k: 'sapun', e: '🧼', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La masă, mestecăm bine și încet fiecare bucățică.', s: { obiecte: rand([['farfurie', '🍽️'], ['copil', '😋']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Nu vorbim cu gura plină. Întâi înghițim, apoi vorbim.', s: { obiecte: randCuv([['1', '1. mestec'], ['2', '2. înghit'], ['3', '3. vorbesc']], 150) } },
  { c: 'B', poza: 'arata', t: 'Apa o bem cu înghițituri mici, nu dintr-odată.', s: { obiecte: [{ k: 'apa', e: '💧', l: 'câte puțin', x: 312, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să mestec încet?' },
  { c: 'B', poza: 'arata', t: 'Ca mâncarea să alunece ușor, iar burtica s-o digere bine.' },
  { c: 'B', q: { text: 'Cum mâncăm?', var: ['încet, mestecând bine', 'foarte repede', 'vorbind cu gura plină'], corect: 'încet, mestecând bine', bine: 'Bravo! Mâncăm încet și mestecăm bine.', rau: 'Mâncăm încet, mestecăm bine și vorbim după ce înghițim.' }, s: { obiecte: [{ k: 'farfurie', e: '🍽️', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După masă, ne spălăm iar pe mâini și ne spălăm pe dinți.', s: { obiecte: rand([['sapun', '🧼', 'mâini'], ['periuta', '🪥', 'dinți']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Periem dinții sus și jos, pe toate părțile. Apoi clătim gura.', s: { obiecte: rand([['periuta', '🪥'], ['dinte', '🦷'], ['zambet', '😁']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce facem după fiecare masă?', var: ['ne spălăm pe dinți', 'ne culcăm imediat', 'mâncăm bomboane'], corect: 'ne spălăm pe dinți', bine: 'Corect! Dinții curați sunt dinți sănătoși.', rau: 'După fiecare masă ne spălăm pe dinți.' }, s: { obiecte: [{ k: 'periuta', e: '🪥', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce facem înainte să atingem mâncarea?', var: ['ne spălăm pe mâini', 'ne jucăm cu mingea', 'mângâiem pisica'], corect: 'ne spălăm pe mâini', bine: 'Bravo! Întâi mâinile curate.', rau: 'Înainte să atingem mâncarea, ne spălăm pe mâini.' }, s: { obiecte: [{ k: 'sapun', e: '🧼', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: spală-te pe mâini cât timp cânți „La mulți ani” de două ori.', s: { obiecte: rand([['sapun', '🧼'], ['nota', '🎵']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am mâinile curate și dinții strălucitori!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Curat la masă', randuri: ['Înainte: mâini cu apă și săpun', 'La masă: mestec încet', 'Nu vorbesc cu gura plină', 'După: mâini spălate, dinți periați'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Înainte de masă: mâini spălate. La masă: mestecăm încet. După masă: dinți periați.' });
  return [
    e('🧼 Mâinile le spălăm cu apă și...', 'săpun', ['nisip', 'suc']),
    e('Unghiile le ținem...', 'scurte și curate', ['lungi și murdare', 'pline de noroi']),
    e('La masă mestecăm...', 'încet', ['foarte repede', 'deloc']),
    e('Vorbim după ce...', 'înghițim', ['mușcăm', 'umplem gura']),
    e('🪥 După masă ne spălăm pe...', 'dinți', ['picioare', 'păr']),
    e('💧 Apa o bem cu înghițituri...', 'mici', ['uriașe', 'foarte repezi']),
    e('🦠 Microbii de pe mâini...', 'nu se văd', ['sunt mari', 'cântă']),
    e('Când ne spălăm pe mâini?', 'înainte de masă', ['doar duminica', 'niciodată']),
    e('Ne ștergem mâinile pe un prosop...', 'curat', ['murdar', 'plin de noroi']),
  ];
}
