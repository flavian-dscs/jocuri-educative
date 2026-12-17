// Educație civică, clasa a III-a: Grupuri mici și relațiile din grup. Prietenia. Profesor: Bali.
import { rand, randCuv, cu, FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'civica-prietenia', titlu: 'Prietenia', icon: '🤝', clasa: 3, materie: 'civica', mascota: 'bali', catalog: '3-civica-relatii', joc: '/games/quiz-arena/', programa: ['3-civica-grupuri-mici', '3-civica-relatii-in-grup'] };
export const CAPITOLE = ['Pornim', 'Ce e prietenia', 'Grupul de prieteni', 'Regula'];

const VALORI = randCuv([['inc', 'încredere'], ['sin', 'sinceritate'], ['res', 'respect']], 290, { m: 28 });
const GRUP = coloanaCuv([['aj', '1. ne ajutăm'], ['rand', '2. ne respectăm rândul'], ['prom', '3. ne ținem promisiunile']], 210);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre ceva foarte prețios: prietenia.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am un prieten foarte bun! Ne jucăm mereu împreună.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce frumos! Un prieten adevărat te ajută, te ascultă și se bucură împreună cu tine.', s: { obiecte: rand([['ajuta', '🤝', 'ajută'], ['asculta', '👂', 'ascultă'], ['bucura', '😊', 'se bucură']], 110, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Prietenia se bazează pe încredere, sinceritate și respect.', s: { obiecte: [...rand([['ajuta', '🤝', 'ajută'], ['asculta', '👂', 'ascultă'], ['bucura', '😊', 'se bucură']], 110, { m: 84 }), ...VALORI] } },
  { c: 'B', q: { text: 'Ce face un prieten adevărat când ești trist?', var: ['te consolează', 'râde de tine', 'pleacă'], corect: 'te consolează', bine: 'Așa e! Un prieten adevărat te consolează.', rau: 'Un prieten adevărat nu râde și nu pleacă: te consolează.' }, s: { obiecte: [{ k: 'trist', e: '😢', x: 312, y: 150, m: 110 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare dintre noi face parte din grupuri mici: familia, clasa, echipa de la sport și grupul de prieteni.', s: { obiecte: rand([['fam', '👨‍👩‍👧', 'familia'], ['cls', '🏫', 'clasa'], ['ech', '⚽', 'echipa'], ['pri', '🧒🧒', 'prietenii']], 130, { m: 76 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și cum ne purtăm unii cu alții într-un grup?' },
  { c: 'B', poza: 'arata', t: 'Ne ajutăm, ne respectăm rândul și ne ținem promisiunile. Așa avem încredere unii în alții.', s: { obiecte: [{ k: 'pace', e: '🤝', x: 312, y: 110, m: 90 }, ...GRUP] } },
  { c: 'B', q: { text: 'I-ai promis prietenului că vii la joacă. Ce faci?', var: ['mă țin de promisiune', 'uit de el', 'mă joc cu alții'], corect: 'mă țin de promisiune', bine: 'Bravo! Când te ții de promisiune, prietenul are încredere în tine.', rau: 'Un prieten bun se ține de promisiune. Așa are celălalt încredere în el.' } },
  { c: 'B', poza: 'arata', t: 'Un prieten bun este sincer, adică spune adevărul, și este corect: nu trișează la joc.', s: { obiecte: randCuv([['s', 'sincer'], ['c', 'corect'], ['a', 'atent']], 150, { m: 32 }) } },
  { c: 'B', q: { text: 'Cum este un prieten care spune mereu adevărul?', var: ['sincer', 'zgârcit', 'leneș'], corect: 'sincer', bine: 'Corect! Un prieten care spune adevărul este sincer.', rau: 'Cine spune mereu adevărul este sincer.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: prietenia trebuie îngrijită, ca o floare.', s: { obiecte: [], card: { titlu: '⭐ Prietenia', randuri: ['Încredere, sinceritate, respect', 'Facem parte din grupuri mici', 'Ne ajutăm și ne ținem promisiunile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Un prieten adevărat e sincer, te ajută, te respectă și se ține de promisiuni.' });
  return [
    e('Un prieten adevărat...', 'te ajută', ['te jignește', 'te minte']),
    e('Din ce grup mic faci parte la școală?', 'clasa mea', ['orașul', 'țara']),
    e('Ce înseamnă să fii sincer?', 'spui adevărul', ['câștigi mereu', 'taci']),
    e('Prietenia se bazează pe...', 'încredere', ['bani', 'jucării']),
    e('Un coleg nou nu are cu cine să se joace. Ce faci?', 'îl chem la joacă', ['râd de el', 'îl ignor']),
    e('Când vă jucați în grup, e bine să...', 'vă respectați rândul', ['vă îmbrânciți', 'trișați']),
  ];
}
