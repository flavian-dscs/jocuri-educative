// Dezvoltare personală, clasa pregătitoare: Eu și prietenii mei; jucăria și animalul preferat. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-prietenii-mei', titlu: 'Eu și prietenii mei: ce ne place', icon: '🧸', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-fiinte-obiecte-preferate'] };
export const CAPITOLE = ['Pornim', 'Ce îmi place', 'Prietenii', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi vorbim despre lucrurile dragi: jucăria preferată, animalul preferat și prietenii.' },
  { cap: 1, c: 'C', poza: 'bucuros', t: 'Jucăria mea preferată e un ursuleț moale, maro, pe care îl iau la culcare.', s: { obiecte: [{ k: 'd', e: '🧸', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Frumos! Când prezentăm ceva drag, spunem cum se numește, cum arată și de ce ne place.', s: { obiecte: rand([['nume', '🏷️', 'cum se numește'], ['arata', '👀', 'cum arată'], ['place', '💛', 'de ce îmi place']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Pisica mea e mică, albă și toarce. Ce am spus despre ea?', var: ['cum arată', 'cât costă', 'unde doarme vecinul'], corect: 'cum arată', bine: 'Corect! Am spus cum arată.', rau: 'Mică și albă arată cum este pisica.' }, s: { obiecte: [{ k: 'd', e: '🐱', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un prieten e cineva cu care ne jucăm, împărțim lucruri și care ne ajută când avem nevoie.', s: { obiecte: rand([['joc', '⚽', 'ne jucăm'], ['impart', '🍪', 'împărțim'], ['ajut', '🤝', 'ne ajutăm']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Putem să ne prezentăm prietenul: El este Andrei. Îi place să deseneze și e foarte glumeț.' },
  { c: 'B', q: { text: 'Ce face un prieten bun?', var: ['te ajută', 'îți ia jucăriile', 'râde de tine'], corect: 'te ajută', bine: 'Da! Un prieten bun te ajută.', rau: 'Un prieten bun te ajută și se joacă cu tine.' }, s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Prietenul tău vrea să se joace cu mingea ta. Ce faci?', var: ['ne jucăm împreună', 'o ascund', 'plec cu ea'], corect: 'ne jucăm împreună', bine: 'Bravo! Împreună e mai distractiv.', rau: 'Prietenii se joacă împreună.' }, s: { obiecte: [{ k: 'd', e: '⚽', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: avem lucruri dragi și prieteni dragi. Îi prețuim și avem grijă de ei.', s: { obiecte: [], card: { titlu: '⭐ Lucruri și prieteni dragi', randuri: ['Spun cum se numește', 'Spun cum arată', 'Spun de ce îmi place'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Când prezentăm ceva drag, spunem numele, cum arată și de ce ne place. Prietenii se ajută și împart.' });
  return [
    e('🐶 Cățelul meu e mare și pufos. Am spus...', 'Cățelul meu e mare și pufos. Ce am spus?', 'cum arată', ['cum se numește', 'ce mănâncă']),
    e('Cu un prieten...', null, 'ne jucăm împreună', ['ne certăm mereu', 'nu vorbim']),
    e('🍪 Am doi biscuiți și prietenul niciunul. Eu...', 'Am doi biscuiți și prietenul niciunul. Ce fac?', 'îi dau unul', ['îi mănânc pe amândoi', 'îi ascund']),
    e('Despre jucăria preferată spun și...', null, 'de ce îmi place', ['cât de urâtă e', 'nimic']),
    e('Prietenul e trist. Eu...', null, 'îl întreb ce are', ['râd', 'plec']),
  ];
}
