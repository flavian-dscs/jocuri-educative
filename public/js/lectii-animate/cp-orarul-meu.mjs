// Dezvoltare personală, clasa pregătitoare: Orarul meu în imagini. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-orarul-meu', titlu: 'Orarul meu în imagini', icon: '🗓️', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-orarul-meu'] };
export const CAPITOLE = ['Pornim', 'Ziua mea', 'Săptămâna', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi îți faci un orar cu imagini. Așa știi ce urmează, chiar dacă încă nu citești.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dimineața: mă trezesc, mă spăl și mănânc micul dejun. Apoi merg la școală.', s: { obiecte: rand([['trezit', '⏰', 'mă trezesc'], ['spal', '🪥', 'mă spăl'], ['dejun', '🥣', 'mic dejun'], ['scoala', '🏫', 'școala']], 150, { m: 76 }) } },
  { c: 'B', poza: 'arata', t: 'După școală: mănânc prânzul, mă joc, fac tema, iar seara mă culc.', s: { obiecte: rand([['pranz', '🍲', 'prânz'], ['joc', '🧩', 'joacă'], ['tema', '📒', 'tema'], ['somn', '🛏️', 'somn']], 150, { m: 76 }) } },
  { c: 'B', q: { text: 'Ce facem întâi dimineața?', var: ['ne trezim', 'ne culcăm', 'facem tema'], corect: 'ne trezim', bine: 'Bravo! Ziua începe când ne trezim.', rau: 'Dimineața, întâi ne trezim.' }, s: { obiecte: [{ k: 'd', e: '⏰', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce facem seara, la sfârșitul zilei?', var: ['ne culcăm', 'mergem la școală', 'mâncăm micul dejun'], corect: 'ne culcăm', bine: 'Corect! Seara ne odihnim.', rau: 'Seara, la sfârșit, ne culcăm.' }, s: { obiecte: [{ k: 'd', e: '🌙', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Săptămâna are cinci zile de școală, de luni până vineri. Sâmbăta și duminica ne odihnim acasă.', s: { obiecte: coloanaCuv([['s', 'luni – vineri: școala 🏫'], ['w', 'sâmbătă, duminică: acasă 🏠']], 150, {}, 90) } },
  { c: 'C', poza: 'bucuros', t: 'Eu mi-am lipit o minge la ziua cu ora de sport!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Fiecare își poate desena și colora orarul cum îi place.' },
  { c: 'B', q: { text: 'În care zile mergem la școală?', var: ['de luni până vineri', 'doar duminica', 'în fiecare zi'], corect: 'de luni până vineri', bine: 'Da! Cinci zile de școală.', rau: 'Mergem la școală de luni până vineri.' }, s: { obiecte: [{ k: 'd', e: '🗓️', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: orarul ne ajută să știm ce urmează și să nu uităm nimic.', s: { obiecte: [], card: { titlu: '⭐ Orarul meu', randuri: ['Dimineața: mă pregătesc', 'Ziua: școala', 'Seara: mă odihnesc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dimineața ne trezim și ne spălăm, apoi școala, după-amiaza tema și joaca, seara somnul.' });
  return [
    e('🥣 Micul dejun îl mâncăm...', 'Când mâncăm micul dejun?', 'dimineața', ['seara', 'noaptea']),
    e('🛏️ Când ne culcăm?', 'Când ne culcăm?', 'seara', ['dimineața', 'la prânz']),
    e('Duminica...', null, 'stăm acasă', ['mergem la școală', 'dăm teză']),
    e('După micul dejun...', null, 'merg la școală', ['mă culc', 'mănânc cina']),
    e('Câte zile de școală are săptămâna?', null, 'cinci', ['două', 'șapte']),
  ];
}
