// Dezvoltare personală, clasa pregătitoare: Școala mea – locuri, oameni, sarcinile mele în clasă. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-scoala-mea', titlu: 'Școala mea: locuri, oameni și sarcini', icon: '🏫', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-scoala-mea'] };
export const CAPITOLE = ['Pornim', 'Locurile', 'Oamenii', 'Sarcinile mele'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Hai să facem împreună o plimbare prin școală. Fiecare loc are rostul lui.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aceasta este biblioteca. Aici găsim cărți și le putem împrumuta.', s: { obiecte: [{ k: 'd', e: '📚', x: 312, y: 120, m: 120 }, { k: 'w', w: 'biblioteca', box: true, m: 30, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'În sala de sport alergăm și ne jucăm cu mingea. La cabinetul medical, doamna doctor ne ajută când ne doare ceva.', s: { obiecte: rand([['sport', '🏀', 'sala de sport'], ['medic', '🩺', 'cabinetul medical']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Unde găsim cărți de citit?', var: ['la bibliotecă', 'în sala de sport', 'la cantină'], corect: 'la bibliotecă', bine: 'Bravo! Cărțile stau la bibliotecă.', rau: 'Cărțile le găsim la bibliotecă.' }, s: { obiecte: [{ k: 'd', e: '📖', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În școală lucrează mulți oameni: doamna învățătoare, doamna directoare, doamna doctor, bibliotecara și cei care fac curat.', s: { obiecte: rand([['inv', '🧑‍🏫', 'învățătoarea'], ['dir', '👩‍💼', 'directoarea'], ['doc', '👩‍⚕️', 'doctorița']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pe cine întreb dacă mă doare burta?' },
  { c: 'B', poza: 'arata', t: 'Spui întâi doamnei învățătoare. Ea te duce la cabinetul medical, la doamna doctor.' },
  { c: 'B', q: { text: 'Te-ai lovit la genunchi. Unde mergi cu doamna învățătoare?', var: ['la cabinetul medical', 'la bibliotecă', 'în curte'], corect: 'la cabinetul medical', bine: 'Corect! Doamna doctor te ajută.', rau: 'Când te-ai lovit, mergi la cabinetul medical.' }, s: { obiecte: [{ k: 'd', e: '🩹', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și în clasă fiecare are o sarcină: unul udă florile, altul șterge tabla, altul aranjează jucăriile.', s: { obiecte: rand([['flori', '🪴', 'udăm florile'], ['tabla', '🧽', 'ștergem tabla'], ['jucarii', '🧸', 'aranjăm jucăriile']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce face copilul care are grijă de flori?', var: ['udă florile', 'șterge tabla', 'citește'], corect: 'udă florile', bine: 'Da! El udă florile.', rau: 'Cel care are grijă de flori le udă.' }, s: { obiecte: [{ k: 'd', e: '🪴', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ține minte: școala are multe locuri și oameni care ne ajută, iar noi ne facem treaba în clasă.', s: { obiecte: [], card: { titlu: '⭐ Școala mea', randuri: ['Biblioteca: cărți', 'Cabinetul medical: doctorița', 'În clasă: am o sarcină'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Biblioteca are cărți, sala de sport e pentru mișcare, la cabinetul medical ne ajută doctorița.' });
  return [
    e('🏀 Unde ne jucăm cu mingea?', 'Unde ne jucăm cu mingea?', 'în sala de sport', ['la bibliotecă', 'la cabinetul medical']),
    e('📚 Ce găsim la bibliotecă?', 'Ce găsim la bibliotecă?', 'cărți', ['mingi', 'medicamente']),
    e('Cine ne ajută când ne doare ceva?', null, 'doamna doctor', ['bibliotecara', 'colegul de bancă']),
    e('🧽 Tabla e plină. Ce facem?', 'Tabla e plină. Ce facem?', 'o ștergem', ['o udăm', 'o pictăm']),
    e('Cine ne învață în clasă?', null, 'doamna învățătoare', ['doamna doctor', 'bucătăreasa']),
  ];
}
