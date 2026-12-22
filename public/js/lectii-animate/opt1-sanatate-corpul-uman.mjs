// Educație pentru sănătate (opțional), clasa I: Corpul meu – părțile corpului și organele din interior. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-corpul-uman', titlu: 'Corpul meu: părțile corpului și organele din interior', icon: '🧍', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-corpul-uman'] };
export const CAPITOLE = ['Pornim', 'Părțile corpului', 'În interior', 'Avem grijă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const CORP = [
  { k: 'om', e: '🧍', x: 312, y: 190, m: 230 },
  et('cap', 'capul', 140, 60),
  et('gat', 'gâtul', 140, 130),
  et('trunchi', 'trunchiul', 140, 210),
  et('maini', 'mâinile', 490, 150, '#bbf7d0'),
  et('picioare', 'picioarele', 490, 290, '#bbf7d0'),
];
const ORGANE = [
  ...rand([['cr', '🧠', 'creierul'], ['in', '🫀', 'inima'], ['pl', '🫁', 'plămânii']], 110, { m: 80 }),
  et('st', 'stomacul', 200, 290, '#fecdd3', 26),
  et('int', 'intestinele', 424, 290, '#fecdd3', 26),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi descoperim corpul nostru: ce se vede pe dinafară și ce lucrează în interior.', s: { obiecte: [{ k: 'om', e: '🧍', x: 312, y: 180, m: 200 }] } },
  { c: 'C', poza: 'gandeste', t: 'Corpul meu are și părți pe care nu le văd?' },
  { c: 'B', poza: 'arata', t: 'Da! Dar mai întâi privim pe dinafară. Corpul are câteva părți mari: capul, gâtul, trunchiul și membrele.', s: { obiecte: CORP } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sus este capul. Pe cap avem fața, cu ochii, nasul și gura. Capul stă pe gât, iar gâtul îl ajută să se întoarcă.', s: { obiecte: cu(CORP, ['cap', 'gat'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La mijloc este trunchiul. În față are pieptul și burta, iar în spate, spatele.', s: { obiecte: cu(CORP, 'trunchi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Membrele sunt mâinile și picioarele. Mâinile se numesc membre superioare, adică de sus. Picioarele sunt membrele inferioare, adică de jos.', s: { obiecte: cu(CORP, ['maini', 'picioare'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care sunt membrele corpului?', var: ['mâinile și picioarele', 'capul și gâtul', 'pieptul și burta'], corect: 'mâinile și picioarele', bine: 'Bravo! Mâinile și picioarele sunt membrele corpului.', rau: 'Capul, gâtul și trunchiul sunt alte părți ale corpului. Membrele sunt mâinile și picioarele.' }, s: { obiecte: CORP } },
  { c: 'C', poza: 'bucuros', t: 'Pot să le arăt pe toate: capul, gâtul, trunchiul, mâinile și picioarele!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum privim în interior. Acolo sunt organele. Ele lucrează toată ziua, chiar și când dormim.', s: { obiecte: ORGANE } },
  { c: 'B', poza: 'arata', t: 'În cap, bine apărat de oasele capului, stă creierul. Cu el gândim, învățăm și ne amintim. El conduce tot corpul.', s: { obiecte: cu(ORGANE, 'cr', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În piept, puțin spre stânga, stă inima. Ea bate fără oprire și trimite hrana și aerul în tot corpul.', s: { obiecte: cu(ORGANE, 'in', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tot în piept sunt cei doi plămâni. Cu ei respirăm: tragem aerul în piept, apoi îl dăm afară.', s: { obiecte: cu(ORGANE, 'pl', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stă inima?', var: ['în piept', 'în cap', 'în picior'], corect: 'în piept', bine: 'Corect! Inima stă în piept, puțin spre stânga.', rau: 'Inima stă în piept, puțin spre stânga. În cap stă creierul.' }, s: { obiecte: ORGANE } },
  { c: 'B', poza: 'arata', t: 'În burtă sunt stomacul și intestinele. Mâncarea ajunge întâi în stomac. Apoi trece prin intestine, unde corpul ia din ea ce îi este de folos.', s: { obiecte: cu(ORGANE, ['st', 'int'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce organ gândim?', var: ['cu creierul', 'cu stomacul', 'cu plămânii'], corect: 'cu creierul', bine: 'Bravo! Creierul ne ajută să gândim și să învățăm.', rau: 'Stomacul primește mâncarea, iar plămânii ne ajută să respirăm. Gândim cu creierul.' }, s: { obiecte: ORGANE } },
  { c: 'B', q: { text: 'Ce organe ne ajută să respirăm?', var: ['plămânii', 'intestinele', 'creierul'], corect: 'plămânii', bine: 'Perfect! Cu plămânii tragem aer în piept.', rau: 'Respirăm cu plămânii, care stau în piept.' }, s: { obiecte: ORGANE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Activitate: pune palma pe piept, în partea stângă. Stai liniștit și simte cum bate inima. Apoi sari de zece ori pe loc și pune iar palma.', s: { obiecte: [{ k: 'palma', e: '✋', x: 220, y: 160, m: 110 }, { k: 'inima', e: '🫀', x: 404, y: 160, m: 110, cls: 'pulseaza' }] } },
  { c: 'C', poza: 'gandeste', t: 'După sărituri, inima mea bate mai repede! De ce?' },
  { c: 'B', poza: 'arata', t: 'Când ne mișcăm, corpul are nevoie de mai mult aer. Inima bate mai repede, iar noi respirăm mai des. Când ne odihnim, se liniștesc la loc.' },
  { c: 'B', poza: 'arata', t: 'Ca organele să lucreze bine, le ajutăm: mâncăm variat, bem apă, ne mișcăm și dormim destul. Pe bicicletă purtăm cască, ca să ne apărăm capul.', s: { obiecte: rand([['m', '🥗', 'mâncare variată'], ['a', '💧', 'apă'], ['j', '⚽', 'mișcare'], ['s', '😴', 'somn'], ['b', '🚲', 'cu cască']], 160, { m: 70 }) } },
  { c: 'B', q: { text: 'Ce ajută corpul să fie sănătos?', var: ['mișcarea și somnul', 'statul toată ziua în fața ecranului'], corect: 'mișcarea și somnul', bine: 'Bravo! Mișcarea și somnul ne țin corpul sănătos.', rau: 'Ecranul ne ține pe loc. Corpul are nevoie de mișcare și de somn.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre corpul tău!', s: { obiecte: [], card: { titlu: '⭐ Corpul meu', randuri: ['Afară: capul, gâtul, trunchiul, membrele', 'În cap: creierul', 'În piept: inima și plămânii', 'În burtă: stomacul și intestinele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Afară: capul, gâtul, trunchiul, membrele. Înăuntru: creierul, inima, plămânii, stomacul, intestinele.' });
  return [
    e('Capul stă pe...', 'gât', ['picior', 'burtă']),
    e('🧠 Creierul stă în...', 'cap', ['burtă', 'mână']),
    e('🫁 Plămânii ne ajută să...', 'respirăm', ['mergem', 'vedem']),
    e('🫀 Inima stă în...', 'piept', ['cap', 'picior']),
    e('Mâncarea ajunge întâi în...', 'stomac', ['plămâni', 'creier']),
    e('Picioarele sunt membrele...', 'inferioare, de jos', ['superioare, de sus']),
    e('Partea din mijloc a corpului se numește...', 'trunchi', ['gât', 'braț']),
    e('Când alergăm, inima bate...', 'mai repede', ['mai încet', 'la fel ca în somn']),
    e('🚲 Pe bicicletă ne apărăm capul cu...', 'casca', ['căciula', 'fularul']),
  ];
}
