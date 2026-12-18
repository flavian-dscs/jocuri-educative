// Muzică și mișcare, clasa pregătitoare: Colindele. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-colinde', titlu: 'Colindele', icon: '🎄', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-colinde'] };
export const CAPITOLE = ['Pornim', 'Ce sunt colindele', 'Mergem la colindat', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Iarna, de Crăciun, prin sate și orașe se aud colinde. Hai să aflăm ce sunt!', s: { obiecte: rand([['brad', '🎄'], ['stea', '⭐'], ['zapada', '❄️']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Colindele sunt cântece vechi, pe care le cântăm de Crăciun. Ele vestesc sărbătoarea și aduc urări de bine.' },
  { c: 'B', poza: 'arata', t: 'Colindele se cântă din vechime și se învață din bunici în nepoți.' },
  { c: 'B', q: { text: 'Când cântăm colinde?', var: ['de Crăciun', 'vara, la mare', 'de ziua mea'], corect: 'de Crăciun', bine: 'Corect! Colindele vestesc Crăciunul.', rau: 'Colindele le cântăm de Crăciun.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Colindătorii merg din casă în casă, în grup. Unul poartă steaua, iar ceilalți cântă colinde.', s: { obiecte: rand([['stea', '⭐'], ['casa', '🏠'], ['copii', '🧑‍🤝‍🧑']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la colindat cu verii mei și am primit mere și covrigi!' },
  { c: 'B', poza: 'bucuros', t: 'Așa e obiceiul! Gazdele le dau colindătorilor nuci, mere, covrigi sau cozonac.', s: { obiecte: rand([['mar', '🍎'], ['covrig', '🥨'], ['nuca', '🌰']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce poartă unul dintre colindători?', var: ['steaua', 'umbrela', 'mingea'], corect: 'steaua', bine: 'Bravo! Steaua e simbolul colindatului.', rau: 'Colindătorii poartă o stea.' } },
  { c: 'B', q: { text: 'Ce primesc colindătorii de la gazde?', var: ['mere, nuci și covrigi', 'teme pentru acasă', 'nimic, niciodată'], corect: 'mere, nuci și covrigi', bine: 'Corect! E darul pentru colind.', rau: 'Gazdele le dau mere, nuci, covrigi sau cozonac.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: colindele sunt cântece vechi de Crăciun, care aduc bucurie și urări de bine.', s: { obiecte: [], card: { titlu: '⭐ Colindele', randuri: ['Cântece vechi de Crăciun', 'Colindăm în grup, cu steaua', 'Aducem urări de bine'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Colindele sunt cântece vechi de Crăciun. Colindătorii merg cu steaua și primesc mere, nuci și covrigi.' });
  return [
    e('❄️ Colindele le cântăm în anotimpul...', 'În ce anotimp cântăm colinde?', 'iarna', ['vara', 'toamna']),
    e('Cine merge din casă în casă cu colinde?', null, 'colindătorii', ['poștașii', 'pompierii']),
    e('⭐ Ce poartă colindătorii?', 'Ce poartă colindătorii?', 'steaua', ['ghiozdanul', 'trotineta']),
    e('Colindele aduc...', null, 'urări de bine', ['supărare', 'ploaie']),
    e('Colindele le-am învățat de la...', null, 'bunici', ['reclame', 'jocuri video']),
  ];
}
