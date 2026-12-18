// Muzică și mișcare, clasa pregătitoare: Imităm sunetele: onomatopee. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-onomatopee', titlu: 'Imităm sunetele', icon: '🐮', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-onomatopee'] };
export const CAPITOLE = ['Pornim', 'Animalele', 'Lucrurile', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi imităm sunete cu vocea noastră. Cuvintele care imită sunete se numesc onomatopee.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Animalele au sunetele lor. Vaca face mu, câinele face ham-ham, pisica face miau.', s: { obiecte: rand([['vaca', '🐮'], ['caine', '🐶'], ['pisica', '🐱']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Și cocoșul face cucurigu!' },
  { c: 'B', q: { text: 'Ce sunet face câinele?', var: ['ham-ham', 'miau', 'mu'], corect: 'ham-ham', bine: 'Corect! Câinele latră: ham-ham.', rau: 'Câinele face ham-ham.' }, s: { obiecte: [{ k: 'd', e: '🐶', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cine face mac-mac?', var: ['rața', 'oaia', 'calul'], corect: 'rața', bine: 'Bravo! Rața face mac-mac.', rau: 'Mac-mac face rața.' }, s: { obiecte: [{ k: 'd', e: '🦆', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și lucrurile au onomatopee: ceasul face tic-tac, clopoțelul face cling-cling, trenul face ciu-ciu.', s: { obiecte: rand([['ceas', '⏰'], ['clopotel', '🔔'], ['tren', '🚂']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce face trenul?', var: ['ciu-ciu', 'cucurigu', 'beee'], corect: 'ciu-ciu', bine: 'Corect! Trenul pufăie: ciu-ciu.', rau: 'Trenul face ciu-ciu.' }, s: { obiecte: [{ k: 'd', e: '🚂', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Putem cânta onomatopeele încet sau tare, repede sau rar. Încearcă: tic-tac, tic-tac, din ce în ce mai încet.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: onomatopeele sunt cuvinte care imită sunete. Cu ele, orice cântec prinde viață!', s: { obiecte: [], card: { titlu: '⭐ Onomatopee', randuri: ['Vaca: mu', 'Pisica: miau', 'Ceasul: tic-tac'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Onomatopeele imită sunete: vaca face mu, pisica face miau, oaia face beee, ceasul face tic-tac.' });
  return [
    e('🐱 Ce face pisica?', 'Ce face pisica?', 'miau', ['ham-ham', 'mac-mac']),
    e('🐑 Ce face oaia?', 'Ce face oaia?', 'beee', ['mu', 'cucurigu']),
    e('🐓 Cine face cucurigu?', 'Cine face cucurigu?', 'cocoșul', ['peștele', 'ursul']),
    e('🔔 Ce face clopoțelul?', 'Ce face clopoțelul?', 'cling-cling', ['ham-ham', 'mu']),
    e('Cuvintele care imită sunete se numesc...', null, 'onomatopee', ['culori', 'numere']),
  ];
}
