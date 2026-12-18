// Muzică și mișcare, clasa I: Jucăriile muzicale: tobița, triangulul, maracasul, clopoțelul și tamburina; le lovim sau le scuturăm. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-jucariile-muzicale', titlu: 'Cinci jucării muzicale', icon: '🪇', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-jucariile-muzicale'] };
export const CAPITOLE = ['Pornim', 'Le lovim', 'Le scuturăm', 'Le alegem', 'Regula'];

const TOATE = rand([['toba', '🥁', 'tobița'], ['tri', '🔺', 'triangulul'], ['mar', '🪇', 'maracasul'], ['clop', '🔔', 'clopoțelul'], ['tamb', '⭕', 'tamburina']], 150, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Anul trecut am cântat la tobă și la lemne. Azi cunoaștem cinci jucării muzicale.', s: { obiecte: TOATE } },
  { c: 'C', poza: 'gandeste', t: 'Cinci deodată? Cum le țin minte pe toate?' },
  { c: 'B', poza: 'bucuros', t: 'Le împărțim în două familii: pe unele le lovim, pe altele le scuturăm. Și una e din ambele familii!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Tobița o lovim cu palma sau cu bețișorul: bum-bum. Sunetul ei e scurt și ne ajută să ținem pasul.', s: { obiecte: [{ k: 'toba', e: '🥁', l: 'tobița', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Triangulul e o bară de metal îndoită în formă de triunghi. Îl ținem de o sfoară și îl lovim cu o baghetă de metal: ting!', s: { obiecte: [{ k: 'tri', e: '🔺', l: 'triangulul', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Sunetul triangulului e lung și strălucitor, vibrează mult. Dacă vrem să-l oprim, îl prindem ușor cu mâna.' },
  { c: 'B', q: { text: 'Din ce e făcut triangulul?', var: ['din metal', 'din lemn', 'din hârtie'], corect: 'din metal', bine: 'Corect! De aceea sună lung și strălucitor.', rau: 'Triangulul e făcut din metal.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Maracasul are un mâner și o bilă goală, plină cu semințe sau pietricele. Îl scuturăm și foșnește, ca o ploaie măruntă.', s: { obiecte: [{ k: 'mar', e: '🪇', l: 'maracasul', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Clopoțelul îl scuturăm ușor și face cling-cling. Îl auzim des la serbarea de iarnă.', s: { obiecte: [{ k: 'clop', e: '🔔', l: 'clopoțelul', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Cum cântăm la maracas?', var: ['îl scuturăm', 'îl lovim de bancă', 'suflăm în el'], corect: 'îl scuturăm', bine: 'Bravo! Semințele dinăuntru foșnesc.', rau: 'Maracasul îl scuturăm, ca să foșnească semințele.' } },
  { c: 'B', poza: 'arata', t: 'Tamburina e un cerc cu piele întinsă și cu mici talere de metal pe margine. O lovim cu palma, dar o putem și scutura.', s: { obiecte: [{ k: 'tamb', e: '⭕', l: 'tamburina', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Tamburina e două jucării într-una!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Alegem jucăria după cântec. La un marș, tobița ține pasul. La un cântec de iarnă, clopoțelul. La finalul cântecului, un ting de triangul.', s: { obiecte: TOATE } },
  { c: 'B', q: { text: 'Ce jucărie are un sunet lung, care vibrează?', var: ['triangulul', 'tobița', 'maracasul'], corect: 'triangulul', bine: 'Corect! Ting-ul triangulului ține mult.', rau: 'Triangulul are un sunet lung, care vibrează.' } },
  { c: 'B', q: { text: 'Care jucărie se poate și lovi, și scutura?', var: ['tamburina', 'triangulul', 'tobița'], corect: 'tamburina', bine: 'Bravo! Tamburina e din ambele familii.', rau: 'Tamburina se poate și lovi, și scutura.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: unele jucării muzicale le lovim, altele le scuturăm. După ce cântăm, le punem cu grijă la loc.', s: { obiecte: [], card: { titlu: '⭐ Jucăriile muzicale', randuri: ['Le lovim: tobița, triangulul', 'Le scuturăm: maracasul, clopoțelul', 'Tamburina: o lovim și o scuturăm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Lovim tobița și triangulul. Scuturăm maracasul și clopoțelul. Tamburina o lovim și o scuturăm.' });
  return [
    e('🪇 Ce are maracasul înăuntru?', 'Ce are maracasul înăuntru?', 'semințe sau pietricele', ['apă', 'baterii']),
    e('🔔 Ce sunet face clopoțelul?', 'Ce sunet face clopoțelul?', 'cling-cling', ['bum-bum', 'muuu']),
    e('Triangulul îl lovim cu...', null, 'o baghetă de metal', ['palma udă', 'o pană']),
    e('Ca să oprim sunetul triangulului, îl...', null, 'prindem cu mâna', ['aruncăm', 'scuturăm tare']),
    e('Tobița o...', null, 'lovim', ['scuturăm', 'suflăm']),
    e('Care jucărie ține pasul la un marș?', null, 'tobița', ['clopoțelul', 'maracasul']),
  ];
}
