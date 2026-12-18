// Muzică și mișcare, clasa a II-a: Folclorul copiilor și colindele: jocul cu cântec Ineluș, învârtecuș; colindul copiilor
// în dimineața de Ajun (Bună dimineața la Moș Ajun); colindele mari, cântate rar (O, ce veste minunată);
// cuvintele care se repetă ca un refren (Florile dalbe); ce înseamnă popular. Doar titluri și începuturi populare. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-folclor-colinde', titlu: 'Jocuri cu cântec și colinde din bătrâni', icon: '🌟', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-folclor-colinde'] };
export const CAPITOLE = ['Pornim', 'Un joc cu cântec', 'Colindul copiilor', 'Colinde mari', 'Regula'];

const vers = (k, w, y = 290, bg = '#fde68a') => ({ k, w, box: true, bg, m: 30, x: 312, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Anul trecut am deschis lada cu comori a copiilor. Azi găsim în ea un joc nou și colinde noi!', s: { obiecte: rand([['inel', '💍'], ['soare', '🌅'], ['stea', '⭐']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ineluș, învârtecuș este un joc vechi, cu cântec. Copiii stau unul lângă altul, cu palmele lipite, ca o cutiuță închisă.', s: { obiecte: [{ k: 'inel', e: '💍', x: 312, y: 130, m: 110 }, vers('v1', 'Ineluș, învârtecuș')] } },
  { c: 'B', poza: 'arata', t: 'Cel care conduce jocul trece cu palmele lui printre palmele tuturor și lasă inelușul, pe ascuns, la cineva. În timpul acesta, toți cântă pe o bătaie egală.', s: { obiecte: [...rand([['c1', '🧒'], ['c2', '👧'], ['c3', '👦'], ['c4', '🧑']], 130, { m: 80 }), vers('v1', 'Ineluș, învârtecuș')] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum aflăm la cine a rămas inelușul?' },
  { c: 'B', poza: 'bucuros', t: 'Un copil trebuie să ghicească! Dacă ghicește, conduce el jocul data viitoare. Jocul ne învață să cântăm împreună și să fim atenți la tot.' },
  { c: 'B', q: { text: 'La jocul Ineluș, învârtecuș, ce ascundem în palme?', var: ['un ineluș', 'o minge', 'un creion'], corect: 'un ineluș', bine: 'Corect! Inelușul trece pe ascuns din mână în mână.', rau: 'Ascundem un ineluș, iar un copil ghicește unde a rămas.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În dimineața de Ajun, înainte de Crăciun, copiii merg din casă în casă cu un colind scurt și vioi: Bună dimineața la Moș Ajun!', s: { obiecte: [{ k: 'soare', e: '🌅', x: 312, y: 130, m: 110 }, vers('v2', 'Bună dimineața la Moș Ajun')] } },
  { c: 'B', poza: 'arata', t: 'Colindul copiilor are cuvinte puține și se cântă repede, cu voie bună. Gazdele îi răsplătesc pe colindători cu colăcei, nuci și mere.', s: { obiecte: rand([['colac', '🥯', 'colăcei'], ['nuca', '🌰', 'nuci'], ['mar', '🍎', 'mere']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Când se cântă colindul Bună dimineața la Moș Ajun?', var: ['în dimineața de Ajun', 'vara, la seceriș', 'de ziua mea'], corect: 'în dimineața de Ajun', bine: 'Corect! Chiar în dimineața dinaintea Crăciunului.', rau: 'Colindul acesta îl cântă copiii în dimineața de Ajun, înainte de Crăciun.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Alte colinde sunt mai lungi și mai solemne. Se cântă rar, cu voce caldă. Unul dintre ele vestește sărbătoarea Crăciunului: O, ce veste minunată!', s: { obiecte: [{ k: 'stea', e: '⭐', x: 312, y: 130, m: 110, lumina: true }, vers('v3', 'O, ce veste minunată')] } },
  { c: 'B', q: { text: 'Cum cântăm un colind mare, ca O, ce veste minunată?', var: ['rar, cu voce caldă', 'strigat, cât mai tare', 'foarte repede'], corect: 'rar, cu voce caldă', bine: 'Bravo! Colindele mari se cântă rar și frumos.', rau: 'Colindele mari sunt solemne: le cântăm rar, cu voce caldă.' } },
  { c: 'B', poza: 'arata', t: 'În multe colinde vechi, după fiecare vers, grupul repetă aceleași cuvinte. De exemplu: Florile dalbe!', s: { obiecte: [{ k: 'flori', e: '🌸', x: 312, y: 130, m: 110 }, vers('v4', 'Florile dalbe!', 290, '#bfdbfe')] } },
  { c: 'C', poza: 'bucuros', t: 'E ca un refren! Se repetă la fel de fiecare dată.' },
  { c: 'B', q: { text: 'Cuvintele care se repetă la fel după fiecare vers seamănă cu...', var: ['un refren', 'un titlu', 'o numărătoare'], corect: 'un refren', bine: 'Corect! Se repetă neschimbate, ca un mic refren.', rau: 'Cuvintele care revin la fel, după fiecare vers, sunt ca un refren.' } },
  { c: 'B', poza: 'arata', t: 'Jocurile și colindele acestea nu au un autor cunoscut. Le-au făcut oamenii de demult și au ajuns la noi din om în om. De aceea le spunem populare.', s: { obiecte: rand([['bunic', '👵', 'bunicii'], ['parinti', '🧑', 'părinții'], ['copil', '🧒', 'noi']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cine a creat cântecele populare?', var: ['oamenii de demult', 'un calculator', 'o reclamă'], corect: 'oamenii de demult', bine: 'Bravo! Le-am primit din om în om, de la bunici.', rau: 'Cântecele populare le-au creat oamenii de demult și le-am primit din om în om.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: jocurile cu cântec și colindele sunt comori populare. Le cântăm împreună și le dăm mai departe!', s: { obiecte: [], card: { titlu: '⭐ Jocuri cu cântec și colinde', randuri: ['Ineluș, învârtecuș: joc cu cântec', 'Moș Ajun: colindul scurt al copiilor', 'Colinde mari: rar, cu voce caldă', 'Florile dalbe: se repetă ca un refren'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ineluș, învârtecuș e un joc cu cântec. De Ajun cântăm Bună dimineața la Moș Ajun, iar colindele mari le cântăm rar, cu voce caldă.' });
  return [
    e('💍 Ineluș, ...', 'Cum continuă numele jocului: ineluș...?', 'învârtecuș', ['codobelc', 'portocala']),
    e('Bună dimineața la Moș...', null, 'Ajun', ['Nicolae', 'Crăciun']),
    e('Colindul copiilor de Ajun este...', null, 'scurt și vioi', ['lung și trist', 'fără cuvinte']),
    e('⭐ Colindele mari le cântăm...', 'Cum cântăm colindele mari?', 'rar, cu voce caldă', ['strigat', 'alergând']),
    e('🌸 Florile dalbe se repetă în colind ca un...', 'Cuvintele florile dalbe se repetă în colind ca un ce?', 'refren', ['titlu', 'dans']),
    e('Cântecele populare au ajuns la noi...', null, 'din om în om', ['dintr-o reclamă', 'de pe Lună']),
  ];
}
