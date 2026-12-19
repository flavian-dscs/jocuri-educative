// Educație civică, clasa a III-a: Ce sunt lucrurile? De ce avem nevoie de lucruri – obiecte fără viață, din natură
// sau făcute de om; la ce ne folosesc; nevoi și dorințe; povestea unei bănci (munca multor oameni din spatele
// unui lucru) și de ce au lucrurile valoare. Profesor: Bali.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-lucrurile', titlu: 'Ce sunt lucrurile și de ce avem nevoie de ele', icon: '🧺', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-lucrurile-nevoia-de-lucruri'] };
export const CAPITOLE = ['Pornim', 'Ce sunt lucrurile', 'Nevoi și dorințe', 'Munca din lucruri', 'Regula'];

const ORIGINE = [
  { k: 'tn', w: 'din natură', box: true, bg: '#bbf7d0', m: 24, x: 160, y: 50 },
  { k: 'to', w: 'făcute de om', box: true, bg: '#bfdbfe', m: 24, x: 464, y: 50 },
  { k: 'piatra', e: '🪨', l: 'piatră', x: 110, y: 170, m: 70 },
  { k: 'scoica', e: '🐚', l: 'scoică', x: 210, y: 170, m: 70 },
  { k: 'masa', e: '🪑', l: 'scaun', x: 384, y: 170, m: 70 },
  { k: 'carte', e: '📕', l: 'carte', x: 464, y: 170, m: 70 },
  { k: 'bici', e: '🚲', l: 'bicicletă', x: 544, y: 170, m: 70 },
];
const NEVOI = [
  { k: 'tv', w: 'NEVOI', box: true, bg: '#bbf7d0', m: 26, x: 160, y: 45 },
  { k: 'td', w: 'DORINȚE', box: true, bg: '#fde68a', m: 26, x: 464, y: 45 },
  ...rand([['hrana', '🍞', 'hrană'], ['apa', '💧', 'apă'], ['haine', '🧥', 'haine']], 150, { m: 60 }).map((o, i) => ({ ...o, x: 70 + i * 90 })),
  ...rand([['casa', '🏠', 'casă'], ['rechizite', '✏️', 'rechizite']], 280, { m: 60 }).map((o, i) => ({ ...o, x: 115 + i * 90 })),
  ...rand([['joc', '🎮', 'joc video'], ['adidasi', '👟', 'a cincea pereche']], 150, { m: 60 }).map((o, i) => ({ ...o, x: 400 + i * 130 })),
  ...rand([['robot', '🤖', 'robot nou'], ['pixuri', '🖊️', 'al zecelea pix']], 280, { m: 60 }).map((o, i) => ({ ...o, x: 400 + i * 130 })),
];
const DRUM = rand([['copac', '🌳', 'pădurarul'], ['taiat', '🪓', 'tăietorul'], ['fabrica', '🏭', 'fabrica'], ['tamplar', '🔨', 'tâmplarul'], ['camion', '🚚', 'șoferul'], ['banca', '🪑', 'banca']], 170, { m: 60 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi începem un capitol nou: noi și lucrurile. Uită-te în jur. Câte lucruri vezi?', s: { obiecte: [{ k: 'cos', e: '🧺', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'O bancă, un ghiozdan, creioane, o tablă, un ceas... Sunt foarte multe!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Lucrurile sunt obiecte fără viață: nu cresc, nu respiră, nu simt. Unele le găsim în natură, cum ar fi o piatră sau o scoică. Cele mai multe sunt făcute de oameni: un scaun, o carte, o bicicletă.', s: { obiecte: ORIGINE } },
  { c: 'B', q: { text: 'Care dintre acestea este un lucru?', var: ['ghiozdanul', 'cățelul', 'bradul'], corect: 'ghiozdanul', bine: 'Corect! Ghiozdanul nu crește și nu respiră. Cățelul și bradul sunt ființe vii.', rau: 'Cățelul și bradul sunt ființe vii: cresc și respiră. Ghiozdanul este un lucru.' } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce avem nevoie de atâtea lucruri?' },
  { c: 'B', poza: 'arata', t: 'Lucrurile ne ajută să trăim, să învățăm și să ne jucăm. Haina ne ține de cald, patul ne ajută să ne odihnim, cartea ne învață, mingea ne aduce bucurie.', s: { obiecte: rand([['haina', '🧥', 'căldură'], ['pat', '🛏️', 'odihnă'], ['carte2', '📚', 'învățare'], ['minge', '⚽', 'joacă']], 170, { m: 80 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dar nu de toate avem nevoie la fel de mult. Nevoile sunt lucrurile fără de care nu putem trăi bine: hrană, apă, haine, o casă, rechizite pentru școală. Dorințele ne fac plăcere, dar putem trăi și fără ele.', s: { obiecte: NEVOI } },
  { c: 'B', q: { text: 'Un joc video nou este...', var: ['o dorință', 'o nevoie'], corect: 'o dorință', bine: 'Corect! E plăcut să-l ai, dar poți trăi foarte bine și fără el.', rau: 'Fără un joc video nou putem trăi bine. Deci e o dorință, nu o nevoie.' } },
  { c: 'B', poza: 'arata', t: 'Uneori același fel de lucru poate fi și nevoie, și dorință. O pereche de ghete pentru iarnă e o nevoie. A treia pereche, cumpărată doar pentru că e la modă, e o dorință.', s: { obiecte: [{ k: 'g1', e: '🥾', l: 'nevoie', x: 200, y: 160, m: 110 }, { k: 'g2', e: '🥾🥾🥾', l: 'dorință', x: 440, y: 160, m: 70 }] } },
  { c: 'B', q: { text: 'Care dintre acestea este o nevoie?', var: ['apa de băut', 'un telefon nou', 'al zecelea pix colorat'], corect: 'apa de băut', bine: 'Bravo! Fără apă nu putem trăi. E o nevoie.', rau: 'Telefonul nou și pixurile în plus sunt dorințe. Apa de băut este o nevoie.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu îmi doresc multe lucruri! E rău?' },
  { c: 'B', poza: 'arata', t: 'Nu e rău să-ți dorești lucruri, e firesc. Important e să înțelegi că nu le putem avea pe toate și că bucuria nu vine din cât de multe lucruri avem. O minge veche și un prieten bun pot aduce mai multă bucurie decât zece jucării noi.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare lucru are o poveste. Hai s-o urmărim pe a unei bănci din clasă. Pădurarul a îngrijit copacul, tăietorul l-a tăiat, la fabrică s-au făcut scândurile, tâmplarul a construit banca, iar șoferul a adus-o la școală.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Vezi câți oameni au muncit pentru un singur lucru? De aceea lucrurile au valoare. Când cineva strică o bancă, strică munca multor oameni.', s: { obiecte: [...DRUM, { k: 'val', w: 'Fiecare lucru cuprinde munca multor oameni.', box: true, bg: '#fde68a', m: 20, x: 312, y: 310, lumina: true }] } },
  { c: 'B', q: { text: 'De ce au valoare lucrurile făcute de oameni?', var: ['cuprind munca multor oameni', 'sunt mereu scumpe', 'sunt colorate'], corect: 'cuprind munca multor oameni', bine: 'Exact! În spatele fiecărui lucru stă munca multor oameni.', rau: 'Nu prețul sau culoarea dau valoarea. Fiecare lucru cuprinde munca multor oameni.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum mă uit altfel la banca mea. Câți oameni au lucrat la ea!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce sunt lucrurile și de ce avem nevoie de ele.', s: { obiecte: [], card: { titlu: '⭐ Lucrurile', randuri: ['Lucrurile sunt obiecte fără viață.', 'Unele vin din natură, cele mai multe sunt făcute de om.', 'Nevoile sunt necesare, dorințele ne fac plăcere.', 'Fiecare lucru cuprinde munca multor oameni.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Lucrurile sunt obiecte fără viață. Nevoile sunt necesare pentru trai, dorințele ne fac plăcere.' });
  return [
    e('Care este un lucru?', null, 'creionul', ['pisica', 'trandafirul']),
    e('Care lucru vine din natură?', null, 'o scoică', ['un pix', 'o minge']),
    e('Hrana este...', null, 'o nevoie', ['o dorință']),
    e('O jucărie în plus este...', null, 'o dorință', ['o nevoie']),
    e('Cine a muncit pentru banca din clasă?', null, 'mulți oameni', ['nimeni', 'doar profesorul']),
    e('Lucrurile ne ajută să...', null, 'trăim, învățăm și ne jucăm', ['ne certăm', 'creștem ca plantele']),
  ];
}
