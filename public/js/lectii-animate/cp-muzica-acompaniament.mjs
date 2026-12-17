// Muzică și mișcare, clasa pregătitoare: Acompaniem cântecul cu jucării muzicale și obiecte din clasă. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-acompaniament', titlu: 'Acompaniem cântecul', icon: '🪇', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-acompaniament-jucarii'] };
export const CAPITOLE = ['Pornim', 'Instrumente din clasă', 'Cântăm împreună', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! A acompania înseamnă a cânta pe lângă un cântec, ca să-l facem mai frumos.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Putem acompania cu jucării muzicale: toba, lemnele, clopoțeii, maracasul.', s: { obiecte: rand([['toba', '🥁'], ['clopotei', '🔔'], ['maracas', '🪇']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Dar și cu obiecte din clasă: două creioane lovite ușor, o cutie cu orez scuturată, un pahar lovit cu lingurița.', s: { obiecte: rand([['creioane', '✏️'], ['cutie', '📦'], ['pahar', '🥛']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Cutia cu orez sună ca un maracas!' },
  { c: 'B', q: { text: 'Ce obiect din clasă sună ca un maracas?', var: ['o cutie cu orez', 'o carte închisă', 'o radieră'], corect: 'o cutie cu orez', bine: 'Corect! Boabele foșnesc ca la maracas.', rau: 'Cutia cu orez, scuturată, sună ca un maracas.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când acompaniem, cântecul e cel mai important. Cântăm încet la instrument, ca să se audă vocile.' },
  { c: 'B', poza: 'arata', t: 'Ne împărțim: unii cântă cu vocea, alții țin ritmul cu instrumentele. Apoi schimbăm.' },
  { c: 'B', q: { text: 'Cum cântăm la instrument când acompaniem?', var: ['încet, ca să se audă vocile', 'cât de tare putem', 'fără să ascultăm cântecul'], corect: 'încet, ca să se audă vocile', bine: 'Bravo! Instrumentul ajută cântecul.', rau: 'Acompaniamentul e încet, ca să se audă cântecul.' } },
  { c: 'B', q: { text: 'Ce înseamnă a acompania?', var: ['a cânta pe lângă un cântec', 'a tăcea', 'a pleca de la oră'], corect: 'a cânta pe lângă un cântec', bine: 'Corect!', rau: 'A acompania înseamnă a cânta pe lângă un cântec.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: acompaniem cu jucării muzicale sau cu obiecte din clasă, încet și în ritmul cântecului.', s: { obiecte: [], card: { titlu: '⭐ Acompaniamentul', randuri: ['Jucării muzicale', 'Obiecte din clasă', 'Încet, în ritmul cântecului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Acompaniem cântecul cu jucării muzicale sau obiecte din clasă, încet, ca să se audă vocile.' });
  return [
    e('🔔 Clopoțeii fac...', 'Ce sunet fac clopoțeii?', 'cling-cling', ['mu', 'ham-ham']),
    e('✏️ Două creioane lovite ușor sună ca...', 'Două creioane lovite ușor sună ca ce?', 'lemnele', ['vioara', 'pianul']),
    e('Când acompaniem, cel mai important e...', null, 'cântecul', ['zgomotul', 'să terminăm primii']),
    e('🪇 Maracasul îl...', 'Cum cântăm la maracas?', 'scuturăm', ['suflăm', 'citim']),
    e('După ce cântăm la instrument, putem...', null, 'schimba rolurile', ['strica instrumentul', 'striga']),
  ];
}
