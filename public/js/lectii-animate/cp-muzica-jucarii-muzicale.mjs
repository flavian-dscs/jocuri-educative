// Muzică și mișcare, clasa pregătitoare: Jucăriile muzicale: toba și lemnele. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-jucarii-muzicale', titlu: 'Jucăriile muzicale: toba și lemnele', icon: '🥁', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-jucariile-muzicale'] };
export const CAPITOLE = ['Pornim', 'Toba', 'Lemnele', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi cunoaștem două jucării muzicale: toba și lemnele.', s: { obiecte: rand([['toba', '🥁', 'toba'], ['lemne', '🪵', 'lemnele']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Toba are o piele întinsă. Bătem în ea cu palma sau cu bețișorul, și ea face bum-bum.', s: { obiecte: [{ k: 'd', e: '🥁', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă batem tare, toba sună tare. Dacă batem ușor, sună încet.' },
  { c: 'B', q: { text: 'Cum sună toba când batem ușor?', var: ['încet', 'foarte tare', 'deloc'], corect: 'încet', bine: 'Corect! Bătaia ușoară face sunet încet.', rau: 'Când batem ușor, toba sună încet.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lemnele sunt două bețe de lemn. Le lovim unul de altul și fac un sunet scurt și sec: toc-toc.', s: { obiecte: [{ k: 'd', e: '🪵', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Sună ca un ciocănitor!' },
  { c: 'B', q: { text: 'Ce sunet fac lemnele?', var: ['toc-toc', 'bum-bum', 'cling-cling'], corect: 'toc-toc', bine: 'Bravo! Lemnele fac toc-toc.', rau: 'Lemnele fac un sunet scurt: toc-toc.' } },
  { c: 'B', q: { text: 'Ce instrument face bum-bum?', var: ['toba', 'lemnele', 'clopoțelul'], corect: 'toba', bine: 'Corect! Bum-bum face toba.', rau: 'Toba face bum-bum.' } },
  { c: 'B', poza: 'arata', t: 'Cântăm la ele doar când e rândul nostru, iar apoi le punem cu grijă la loc.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: toba face bum-bum, lemnele fac toc-toc. Cântăm la rândul nostru și avem grijă de ele.', s: { obiecte: [], card: { titlu: '⭐ Jucăriile muzicale', randuri: ['Toba: bum-bum', 'Lemnele: toc-toc', 'Tare sau încet, cum batem'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Toba are piele întinsă și face bum-bum; lemnele se lovesc unul de altul și fac toc-toc.' });
  return [
    e('🥁 În tobă batem cu...', 'În tobă batem cu ce?', 'bețișorul', ['lingura de supă', 'creionul colorat']),
    e('🪵 Lemnele le lovim...', 'Cum cântăm la lemne?', 'unul de altul', ['de perete', 'de colegi']),
    e('Dacă batem tare în tobă, ea sună...', null, 'tare', ['încet', 'deloc']),
    e('După ce cântăm, instrumentele le...', null, 'punem la loc', ['aruncăm', 'ascundem']),
    e('Sunetul lemnelor este...', null, 'scurt și sec', ['lung și moale', 'ca o vioară']),
  ];
}
