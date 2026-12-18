// Dezvoltare personală, clasa pregătitoare: Sunt școlar – orarul, pauzele, vacanțele. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sunt-scolar', titlu: 'Sunt școlar! Orarul, pauzele și vacanțele', icon: '🎒', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-sunt-scolar'] };
export const CAPITOLE = ['Pornim', 'Ziua de școală', 'Pauze și vacanțe', 'Regula'];

const scena = (e, w) => [{ k: 'd', e, x: 312, y: 120, m: 120 }, { k: 'w', w, box: true, m: 28, x: 312, y: 280 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Știi ce s-a schimbat anul acesta? Nu mai mergi la grădiniță. Acum mergi la școală!' },
  { c: 'C', poza: 'bucuros', t: 'Am ghiozdan nou și merg la școală!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La școală, fiecare zi are un orar. Orarul ne spune ce facem și în ce ordine: ore, pauze, apoi plecăm acasă.', s: { obiecte: rand([['ora', '📚', 'ora'], ['pauza', '🍎', 'pauza'], ['acasa', '🏠', 'acasă']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'În timpul orei stăm în bancă, ascultăm și lucrăm împreună cu doamna învățătoare.', s: { obiecte: scena('🧑‍🏫', 'În timpul orei învățăm') } },
  { c: 'B', q: { text: 'Ce facem în timpul orei?', var: ['ascultăm și lucrăm', 'alergăm prin clasă', 'dormim'], corect: 'ascultăm și lucrăm', bine: 'Bravo! În timpul orei ascultăm și lucrăm.', rau: 'În timpul orei ascultăm și lucrăm în bancă.' }, s: { obiecte: [{ k: 'd', e: '📚', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'După fiecare oră vine pauza. În pauză ne odihnim, mâncăm gustarea și ne jucăm frumos.', s: { obiecte: scena('🍎', 'Pauza: ne odihnim') } },
  { c: 'C', poza: 'gandeste', t: 'Și vacanța ce este?' },
  { c: 'B', poza: 'bucuros', t: 'Vacanța este o pauză lungă, de mai multe zile, când nu mergem la școală. Avem vacanță iarna, primăvara și vara.', s: { obiecte: rand([['iarna', '⛄', 'iarna'], ['primavara', '🌷', 'primăvara'], ['vara', '☀️', 'vara']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Cum se numește pauza lungă, de mai multe zile?', var: ['vacanța', 'ora', 'gustarea'], corect: 'vacanța', bine: 'Corect! Vacanța este pauza lungă.', rau: 'Pauza lungă, de mai multe zile, este vacanța.' }, s: { obiecte: [{ k: 'd', e: '🏖️', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Ce facem în pauză?', var: ['mâncăm gustarea', 'scriem la tablă', 'dăm lucrare'], corect: 'mâncăm gustarea', bine: 'Da! În pauză mâncăm și ne odihnim.', rau: 'În pauză mâncăm gustarea și ne odihnim.' }, s: { obiecte: [{ k: 'd', e: '🥪', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: un școlar respectă orarul, lucrează la oră și se odihnește în pauză.', s: { obiecte: [], card: { titlu: '⭐ Sunt școlar', randuri: ['Orarul: ce facem azi', 'Ora: ascultăm și lucrăm', 'Pauza: ne odihnim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Orarul ne spune ce facem. La oră lucrăm, în pauză ne odihnim, vacanța e o pauză lungă.' });
  return [
    e('Ce ne spune orarul?', null, 'ce facem azi', ['ce mâncăm', 'cât e ceasul afară']),
    e('🔔 Sună clopoțelul de pauză. Ce faci?', 'Sună clopoțelul de pauză. Ce faci?', 'mă odihnesc', ['scriu mai departe', 'plec acasă']),
    e('⛄ Când nu mergem la școală iarna, avem...', 'Când nu mergem la școală iarna, avem...', 'vacanță', ['oră', 'pauză scurtă']),
    e('Acum, la școală, eu sunt...', null, 'școlar', ['preșcolar', 'bebeluș']),
    e('📚 În timpul orei...', 'Ce facem în timpul orei?', 'ascult', ['mă joc cu mingea', 'mănânc']),
  ];
}
