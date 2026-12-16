// Educație civică, clasa a III-a: Relațiile cu ceilalți. Prietenia. Profesor: Bali.
import { rand, randCuv, cu, FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'civica-prietenia', titlu: 'Prietenia', icon: '🤝', clasa: 3, materie: 'civica', mascota: 'bali', catalog: '3-civica-relatii', joc: '/games/quiz-arena/', programa: ['3-civica-relatii-in-grup'] };
export const CAPITOLE = ['Pornim', 'Ce e prietenia', 'Facem pace', 'Regula'];

const VALORI = randCuv([['inc', 'încredere'], ['sin', 'sinceritate'], ['res', 'respect']], 290, { m: 28 });
const PACE = coloanaCuv([['calm', '1. vorbim calm'], ['asc', '2. ne ascultăm'], ['iert', '3. ne cerem iertare']], 210);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre ceva foarte prețios: prietenia.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am un prieten foarte bun! Ne jucăm mereu împreună.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce frumos! Un prieten adevărat te ajută, te ascultă și se bucură împreună cu tine.', s: { obiecte: rand([['ajuta', '🤝', 'ajută'], ['asculta', '👂', 'ascultă'], ['bucura', '😊', 'se bucură']], 110, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Prietenia se bazează pe încredere, sinceritate și respect.', s: { obiecte: [...rand([['ajuta', '🤝', 'ajută'], ['asculta', '👂', 'ascultă'], ['bucura', '😊', 'se bucură']], 110, { m: 84 }), ...VALORI] } },
  { c: 'B', q: { text: 'Ce face un prieten adevărat când ești trist?', var: ['te consolează', 'râde de tine', 'pleacă'], corect: 'te consolează', bine: 'Așa e! Un prieten adevărat te consolează.', rau: 'Un prieten adevărat nu râde și nu pleacă: te consolează.' }, s: { obiecte: [{ k: 'trist', e: '😢', x: 312, y: 150, m: 110 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, prietenii se mai și ceartă. Se întâmplă. Important este cum facem pace.', s: { obiecte: rand([['sup', '😠'], ['trist', '😢']], 130, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și cum facem pace?' },
  { c: 'B', poza: 'arata', t: 'Vorbim calm, ne ascultăm unul pe altul și ne cerem iertare când greșim.', s: { obiecte: [{ k: 'pace', e: '🤝', x: 312, y: 130, m: 100 }, ...PACE] } },
  { c: 'B', q: { text: 'Ai luat creionul colegului fără să întrebi. Ce faci?', var: ['îmi cer iertare', 'îl ascund', 'nu spun nimic'], corect: 'îmi cer iertare', bine: 'Bravo! Îi dai creionul înapoi și îți ceri iertare.', rau: 'Corect este să-i dai creionul înapoi și să-ți ceri iertare.' } },
  { c: 'B', poza: 'arata', t: 'Un prieten bun este sincer, adică spune adevărul, și este corect: nu trișează la joc.', s: { obiecte: randCuv([['s', 'sincer'], ['c', 'corect'], ['a', 'atent']], 150, { m: 32 }) } },
  { c: 'B', q: { text: 'Cum este un prieten care spune mereu adevărul?', var: ['sincer', 'zgârcit', 'leneș'], corect: 'sincer', bine: 'Corect! Un prieten care spune adevărul este sincer.', rau: 'Cine spune mereu adevărul este sincer.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: prietenia trebuie îngrijită, ca o floare.', s: { obiecte: [], card: { titlu: '⭐ Prietenia', randuri: ['Încredere, sinceritate, respect', 'Ne ajutăm unii pe alții', 'Când greșim, ne cerem iertare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Un prieten adevărat e sincer, te ajută și își cere iertare când greșește.' });
  return [
    e('Un prieten adevărat...', 'te ajută', ['te jignește', 'te minte']),
    e('Când greșești față de un prieten:', 'îți ceri iertare', ['te superi', 'fugi']),
    e('Ce înseamnă să fii sincer?', 'spui adevărul', ['câștigi mereu', 'taci']),
    e('Prietenia se bazează pe...', 'încredere', ['bani', 'jucării']),
    e('Un coleg nou nu are cu cine să se joace. Ce faci?', 'îl chem la joacă', ['râd de el', 'îl ignor']),
    e('Când vă certați, e bine să...', 'vorbiți calm', ['țipați', 'vă loviți']),
  ];
}
