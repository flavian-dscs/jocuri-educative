// Opționalul Ora de fotbal, clasa a IV-a: organizarea și autoorganizarea întrecerilor. Rolurile îndeplinite prin
// rotație (component al unei echipe, arbitru de linie, scorer); turneul „fiecare cu fiecare”; punctajul (3 puncte
// victorie, 1 egal, 0 înfrângere); clasamentul și departajarea echipelor egale la puncte, după criterii anunțate
// dinainte; acceptarea criteriilor de stabilire a câștigătorilor. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-turneu', titlu: 'Organizăm un turneu: roluri, punctaj, departajare', icon: '🏆', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-organizam-un-turneu'] };
export const CAPITOLE = ['Pornim', 'Rolurile', 'Punctajul', 'Clasamentul și departajarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ec', '👕', 'echipele'], ['ar', '🚩', 'arbitrul de linie'], ['sc', '📋', 'scorerul'], ['cu', '🏆', 'clasamentul']], 170, { m: 80 });
const ROLURI = [
  ob('j', '👕', 'jucător în echipă', 110, 150, 90),
  ob('a', '🚩', 'arbitru de linie', 312, 150, 90),
  ob('s', '📋', 'scorer', 514, 150, 90),
  et('r', '🔄 rolurile se schimbă prin rotație', 312, 320, '#bbf7d0', 21),
];
const LINIE = coloanaCuv([['l1', '🚩 stă pe marginea terenului, lângă linie'], ['l2', '⬆️ ridică fanionul când mingea iese'], ['l3', '👉 arată echipa care repune mingea'], ['l4', '🧑‍⚖️ arbitrul principal decide']], 90, { m: 22, bg: '#bfdbfe' }, 70);
const SCORER = coloanaCuv([['s1', '📋 fișa meciului: echipele'], ['s2', '⚽ golurile și cine le-a marcat'], ['s3', '🟨 cartonașele, dacă sunt'], ['s4', '📣 anunță scorul final']], 90, { m: 23, bg: '#fde68a' }, 70);
const PUNCTE = rand([['v', '✅', 'victorie: 3 puncte'], ['e', '🤝', 'egal: 1 punct'], ['i', '❌', 'înfrângere: 0 puncte']], 170, { m: 90 });
const EXEMPLU = coloanaCuv([['x1', 'Albaștrii: victorie, egal, înfrângere'], ['x2', '3 + 1 + 0 = 4 puncte']], 140, { m: 25, bg: '#bfdbfe' }, 90);
const CLASAMENT = coloanaCuv([['c1', '1. Verzii · 7 puncte'], ['c2', '2. Albaștrii · 4 puncte · golaveraj +2'], ['c3', '3. Roșii · 4 puncte · golaveraj −1'], ['c4', '4. Galbenii · 1 punct']], 90, { m: 23, bg: '#e5e7eb' }, 70);
const DEPARTAJARE = coloanaCuv([['d1', '1. meciul direct dintre ele'], ['d2', '2. golaverajul: marcate − primite'], ['d3', '3. mai multe goluri marcate'], ['d4', '📜 ordinea se anunță dinainte']], 90, { m: 23, bg: '#bbf7d0' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi organizăm împreună un turneu de fotbal în clasă. Avem nevoie de echipe, dar și de arbitri de linie, de scoreri și de un clasament corect.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Cel mai simplu este turneul fiecare cu fiecare: fiecare echipă joacă o dată cu toate celelalte. Cu patru echipe, fiecare joacă trei meciuri, iar în total se joacă șase meciuri.' },
  { c: 'B', q: { text: 'La un turneu fiecare cu fiecare, cu 4 echipe, câte meciuri joacă o echipă?', var: ['3', '4', '6'], corect: '3', bine: 'Corect! Joacă o dată cu fiecare dintre celelalte trei echipe.', rau: 'O echipă nu joacă cu ea însăși. Joacă cu celelalte trei, deci trei meciuri.' } },

  // Rolurile
  { cap: 1, c: 'B', poza: 'arata', t: 'În turneul nostru, fiecare copil are pe rând mai multe roluri: e jucător în echipă, apoi arbitru de linie, apoi scorer. Rolurile se schimbă prin rotație, de obicei echipa care stă pauză dă arbitrii de linie și scorerul.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Arbitrul de linie stă pe marginea terenului. Când mingea iese peste linie, ridică fanionul și arată echipa care repune mingea în joc. El îl ajută pe arbitrul principal, dar decizia finală o ia arbitrul principal.', s: { obiecte: LINIE } },
  { c: 'B', q: { text: 'Ce face arbitrul de linie când mingea iese peste linie?', var: ['ridică fanionul și arată echipa care repune', 'fluieră și oprește turneul', 'aleargă după minge și o șutează'], corect: 'ridică fanionul și arată echipa care repune', bine: 'Corect! Semnalul lui îl ajută pe arbitrul principal.', rau: 'Arbitrul de linie semnalizează: ridică fanionul și arată echipa care repune mingea.' } },
  { c: 'B', poza: 'arata', t: 'Scorerul ține fișa meciului. Notează echipele, golurile și cine le-a marcat, cartonașele, dacă sunt, iar la final anunță scorul și îl trece în clasament.', s: { obiecte: SCORER } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă joacă echipa mea, pot fi eu scorer?' },
  { c: 'B', poza: 'bucuros', t: 'Nu în același timp! Când joci, ești jucător. Ești scorer sau arbitru de linie la un meci în care nu joacă echipa ta. Așa toți sunt corecți și nimeni nu e bănuit că ține cu echipa lui.' },
  { c: 'B', q: { text: 'Cine notează golurile și cine le-a marcat?', var: ['scorerul', 'portarul', 'arbitrul de linie'], corect: 'scorerul', bine: 'Bravo! Scorerul ține fișa meciului.', rau: 'Golurile le notează scorerul, în fișa meciului.' } },

  // Punctajul
  { cap: 2, c: 'B', poza: 'arata', t: 'Punctajul: pentru o victorie, echipa primește 3 puncte. Pentru un egal, 1 punct. Pentru o înfrângere, 0 puncte.', s: { obiecte: PUNCTE } },
  { c: 'B', poza: 'arata', t: 'Exemplu: Albaștrii au câștigat un meci, au făcut un egal și au pierdut un meci. Au 3 plus 1 plus 0, adică 4 puncte.', s: { obiecte: EXEMPLU } },
  { c: 'B', q: { text: 'O echipă are două victorii și un egal. Câte puncte are?', var: ['7', '5', '3'], corect: '7', bine: 'Corect! 3 plus 3 plus 1 fac 7 puncte.', rau: 'Fiecare victorie aduce 3 puncte, egalul 1: 3 plus 3 plus 1 fac 7.' } },
  { c: 'B', q: { text: 'Câte puncte primește o echipă pentru un meci egal?', var: ['1', '3', '0'], corect: '1', bine: 'Bravo! Egalul aduce câte un punct fiecărei echipe.', rau: 'Victoria aduce 3 puncte, înfrângerea 0, iar egalul 1 punct.' } },

  // Clasamentul și departajarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Clasamentul arată echipele în ordinea punctelor. Uneori, două echipe au același număr de puncte. Atunci le departajăm după criterii scrise în regulamentul turneului.', s: { obiecte: CLASAMENT } },
  { c: 'B', poza: 'arata', t: 'De obicei, întâi contează meciul direct dintre ele. Apoi golaverajul, adică golurile marcate minus golurile primite. Apoi numărul de goluri marcate. Ordinea criteriilor se anunță dinainte, înainte de primul meci.', s: { obiecte: DEPARTAJARE } },
  { c: 'B', q: { text: 'O echipă a marcat 6 goluri și a primit 2. Care este golaverajul?', var: ['plus 4', 'plus 8', 'minus 4'], corect: 'plus 4', bine: 'Corect! 6 minus 2 fac plus 4.', rau: 'Golaverajul înseamnă golurile marcate minus cele primite: 6 minus 2 fac plus 4.' } },
  { c: 'B', poza: 'arata', t: 'Rezultatul stabilit după criterii îl acceptăm, chiar dacă nu suntem pe primul loc. Felicităm câștigătorii. Criteriile sunt aceleași pentru toți, și de aceea turneul e corect.' },
  { c: 'B', q: { text: 'Când se anunță criteriile de departajare?', var: ['dinainte, înainte de primul meci', 'după finală, de echipa câștigătoare', 'niciodată'], corect: 'dinainte, înainte de primul meci', bine: 'Bravo! Așa toate echipele știu regulile de la început.', rau: 'Dacă regulile se schimbă la final, turneul nu e corect. Criteriile se anunță dinainte.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum organizăm un turneu.', s: { obiecte: [], card: { titlu: '⭐ Turneul nostru', randuri: ['Roluri prin rotație: jucător, arbitru de linie, scorer', 'Victorie 3 puncte, egal 1, înfrângere 0', 'Puncte egale: meci direct, golaveraj, goluri marcate', 'Criteriile se anunță dinainte', 'Acceptăm clasamentul, felicităm câștigătorii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Victoria aduce 3 puncte, egalul 1, înfrângerea 0. Golaverajul înseamnă golurile marcate minus cele primite. Arbitrul de linie semnalizează cu fanionul, iar scorerul notează golurile.' });
  return [
    e('Pentru o victorie, echipa primește...', null, '3 puncte', ['1 punct', '2 puncte', '0 puncte']),
    e('O echipă are o victorie și două egaluri. Are...', null, '5 puncte', ['3 puncte', '6 puncte', '4 puncte']),
    e('Fanionul îl folosește...', null, 'arbitrul de linie', ['scorerul', 'portarul']),
    e('📋 Fișa meciului o completează...', 'Cine completează fișa meciului?', 'scorerul', ['arbitrul de linie', 'spectatorii']),
    e('Golaveraj: 5 goluri marcate, 5 primite. Golaverajul este...', null, '0', ['plus 5', 'plus 10', 'minus 5']),
    e('Rolurile în turneu se schimbă...', null, 'prin rotație', ['niciodată', 'doar la cei mai buni']),
  ];
}
