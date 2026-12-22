// Educație pentru sănătate (opțional), clasa I: Programul meu zilnic – învățătură, joacă, mișcare și somn (regimul de activitate și odihnă; timpul liber). Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-programul-zilei', titlu: 'Programul meu zilnic: învățătură, joacă, mișcare și somn', icon: '🕖', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-programul-zilei'] };
export const CAPITOLE = ['Pornim', 'Ziua mea', 'Timpul liber', 'Somnul', 'Regula'];

const et = (k, w, x, y, bg, m = 22) => ({ k, w, box: true, bg, m, x, y });
const PROGRAM = [
  ['p1', '7:00', '☀️ trezirea, micul dejun'],
  ['p2', '8:00', '🏫 școala, cu pauze'],
  ['p3', '12:30', '🍲 prânzul, odihna'],
  ['p4', '15:00', '✏️ temele, cu pauze'],
  ['p5', '17:00', '⚽ joacă afară'],
  ['p6', '19:00', '🍽️ cina, baia'],
  ['p7', '20:30', '😴 somnul'],
].flatMap(([k, ora, ce], i) => [et(`${k}o`, ora, 150, 40 + i * 48, '#fde68a'), et(k, ce, 390, 40 + i * 48, '#ffffff')]);
const r = (items, m = 80) => ({ obiecte: rand(items, 160, { m }) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi facem împreună un program al zilei, în care încap și învățătura, și joaca, și somnul.' },
  { c: 'C', poza: 'gandeste', t: 'Eu aș vrea să mă joc toată ziua!' },
  { c: 'B', poza: 'arata', t: 'Joaca e foarte importantă! Dar corpul și mintea au nevoie de toate: de învățătură, de mișcare, de mese la timp și de odihnă. Când le avem pe toate, ne simțim bine.', s: r([['i', '📚', 'învățătură'], ['m', '⚽', 'mișcare'], ['h', '🍽️', 'mese'], ['s', '😴', 'somn']]) },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dimineața ne trezim la aceeași oră, ne spălăm, luăm micul dejun și pornim spre școală.', s: { obiecte: cu(PROGRAM, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La școală învățăm. În pauze ne mișcăm, ne odihnim ochii și mintea și ne spălăm pe mâini înainte de gustare.', s: { obiecte: cu(PROGRAM, 'p2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem în pauzele dintre ore?', var: ['ne mișcăm și ne odihnim', 'scriem mai departe', 'stăm nemișcați în bancă'], corect: 'ne mișcăm și ne odihnim', bine: 'Bravo! Pauza odihnește mintea și corpul.', rau: 'Pauza e pentru odihnă. Ne mișcăm puțin, ca apoi să putem învăța mai bine.' }, s: { obiecte: PROGRAM } },
  { c: 'B', poza: 'arata', t: 'După-amiaza mâncăm, ne odihnim puțin, apoi ne facem temele, cu pauze scurte.', s: { obiecte: cu(PROGRAM, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mesele le luăm cam la aceleași ore: micul dejun, prânzul și cina. Între ele, putem avea o gustare, cum e un fruct.', s: { obiecte: cu(PROGRAM, ['p1', 'p3', 'p6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este prima masă a zilei?', var: ['micul dejun', 'cina', 'prânzul'], corect: 'micul dejun', bine: 'Corect! Micul dejun ne dă putere pentru școală.', rau: 'Cina este seara, iar prânzul la amiază. Prima masă a zilei este micul dejun.' }, s: { obiecte: PROGRAM } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Timpul liber este timpul tău. Îl poți folosi pentru joacă afară, pentru sport, desen, muzică sau citit.', s: r([['j', '🌳', 'joacă afară'], ['b', '🚴', 'sport'], ['d', '🎨', 'desen'], ['m', '🎵', 'muzică'], ['c', '📖', 'citit']], 70) },
  { c: 'B', poza: 'arata', t: 'Unii copii merg și la activități după școală: la înot, la dans, la un cerc de pictură sau de șah. Așa descoperă ce le place.', s: r([['i', '🏊', 'înot'], ['d', '💃', 'dans'], ['s', '♟️', 'șah']], 85) },
  { c: 'C', poza: 'gandeste', t: 'Și cât timp pot sta pe tabletă sau la televizor?' },
  { c: 'B', poza: 'arata', t: 'Puțin, și doar cu știrea părinților. Ecranele obosesc ochii și ne țin pe loc. Mai bine alegi joaca în aer liber, unde corpul se mișcă.', s: { obiecte: [{ k: 't', e: '📱', l: 'puțin', x: 200, y: 160, m: 90 }, { k: 'a', e: '🌳', l: 'mai mult', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ce e mai sănătos în timpul liber?', var: ['joaca în aer liber', 'statul toată ziua pe tabletă'], corect: 'joaca în aer liber', bine: 'Bravo! Afară corpul se mișcă și respiri aer curat.', rau: 'Tableta ne ține pe loc și ne obosește ochii. Joaca în aer liber e mai sănătoasă.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Seara facem lucruri liniștite: cina, baia, o poveste. Lăsăm ecranele deoparte.', s: { obiecte: cu(PROGRAM, ['p6', 'p7'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un copil de vârsta ta are nevoie de cam zece ore de somn. Ne culcăm devreme și la aceeași oră, ca dimineața să ne trezim odihniți.', s: { obiecte: [{ k: 'luna', e: '🌙', x: 312, y: 120, m: 110 }, et('ore', 'cam 10 ore de somn', 312, 270, '#bfdbfe', 30)] } },
  { c: 'B', q: { text: 'Ce ne ajută să dormim bine?', var: ['culcarea la aceeași oră', 'jocurile pe tabletă în pat', 'o cină foarte târzie'], corect: 'culcarea la aceeași oră', bine: 'Corect! Corpul se obișnuiește cu ora de culcare.', rau: 'Ecranele și mesele târzii ne țin treji. Ne ajută culcarea la aceeași oră.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează un cerc mare, ca o plăcintă. Împarte-l în felii pentru ziua ta: colorează cu albastru somnul, cu galben școala, cu verde joaca și cu roșu mesele.', s: r([['c', '⭕', 'ziua mea'], ['cr', '🖍️', 'culori']], 100) },
  { c: 'C', poza: 'bucuros', t: 'Felia albastră, cu somnul, a ieșit cea mai mare!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată o zi sănătoasă!', s: { obiecte: [], card: { titlu: '⭐ Programul zilei', randuri: ['Mă trezesc și mă culc la aceeași oră', 'Școală și teme, cu pauze', 'Joacă și mișcare în aer liber', 'Mese la timp, somn cam 10 ore'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'O zi sănătoasă are învățătură cu pauze, joacă și mișcare afară, mese la timp și cam zece ore de somn.' });
  return [
    e('😴 Un copil de vârsta ta doarme cam...', 'zece ore', ['două ore', 'o oră']),
    e('Ne trezim și ne culcăm...', 'la aceeași oră', ['când vrem', 'foarte târziu']),
    e('✏️ Temele le facem...', 'cu pauze scurte', ['fără nicio pauză', 'noaptea']),
    e('☀️ Prima masă a zilei este...', 'micul dejun', ['cina', 'gustarea de seară']),
    e('În timpul liber e bine să...', 'mă joc afară', ['stau toată ziua la televizor', 'nu mă mișc deloc']),
    e('🌙 Seara, înainte de culcare, lăsăm deoparte...', 'ecranele', ['perna', 'pijamaua']),
    e('🍎 O gustare bună între mese este...', 'un fruct', ['o pungă mare de bomboane', 'un suc dulce']),
    e('🏊 Activitățile de după școală ne ajută să...', 'descoperim ce ne place', ['dormim mai puțin', 'nu ne mai mișcăm']),
    e('O zi bună are...', 'învățătură, joacă, mese și somn', ['doar joacă', 'doar teme']),
  ];
}
