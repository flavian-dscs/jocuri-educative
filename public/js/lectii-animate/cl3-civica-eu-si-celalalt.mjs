// Educație civică, clasa a III-a: Persoana mea și persoana lui/ei – comparăm două persoane după înfățișare, gusturi
// și trăsături de caracter, cu un organizator în trei coloane (doar el, amândoi, doar ea); nu judecăm după prima
// privire; deosebirile ne completează. Continuă cl2-dp-fiecare-e-unic. Profesor: Bali.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-eu-si-celalalt', titlu: 'Persoana mea și persoana lui: asemănări și deosebiri', icon: '👫', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-persoana-mea-persoana-lui'] };
export const CAPITOLE = ['Pornim', 'Ce se vede', 'Ce nu se vede', 'Ne completăm', 'Regula'];

// Organizatorul în trei coloane: doar Luca | amândoi | doar Irina.
const X = [104, 312, 520];
const CAP = [
  { k: 'h0', w: 'doar Luca', box: true, bg: '#bfdbfe', m: 22, x: X[0], y: 40 },
  { k: 'h1', w: 'amândoi', box: true, bg: '#bbf7d0', m: 22, x: X[1], y: 40 },
  { k: 'h2', w: 'doar Irina', box: true, bg: '#fbcfe8', m: 22, x: X[2], y: 40 },
];
const cel = (k, col, rand, w, alt = {}) => ({ k, w, box: true, m: 18, x: X[col], y: 105 + rand * 58, ...alt });
const INFATISARE = [
  cel('l1', 0, 0, 'ochi căprui'), cel('l2', 0, 1, 'mai scund'),
  cel('a1', 1, 0, '9 ani'), cel('a2', 1, 1, 'păr șaten'),
  cel('i1', 2, 0, 'ochi verzi'), cel('i2', 2, 1, 'ochelari'),
];
const GUSTURI = [
  cel('l3', 0, 2, 'șahul'), cel('l4', 0, 3, 'supa de legume'),
  cel('a3', 1, 2, 'benzi desenate'),
  cel('i3', 2, 2, 'înotul'), cel('i4', 2, 3, 'clătitele'),
];
const CARACTER = randCuv([['c1', 'răbdător – grăbit'], ['c2', 'vorbăreț – tăcut'], ['c3', 'glumeț – serios']], 0, { m: 24, bg: '#fde68a' }).map((o, i) => ({ ...o, x: 312, y: 110 + i * 80 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Știi deja că fiecare om e unic. Azi învățăm să comparăm două persoane, ca niște adevărați cercetători: persoana mea și persoana lui sau a ei.', s: { obiecte: [{ k: 'lupa', e: '🔎', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum compari doi oameni? Îi măsori?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele lucruri chiar se pot măsura! Ele țin de înfățișare: înălțimea, culoarea ochilor și a părului, vocea. Le vezi sau le auzi imediat.', s: { obiecte: rand([['inalt', '📏', 'înălțimea'], ['ochi', '👁️', 'ochii'], ['par', '💇', 'părul'], ['voce', '🗣️', 'vocea']], 170, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Hai să-i comparăm pe Luca și pe Irina. Folosim un organizator cu trei coloane. În stânga scriem ce are doar Luca, în dreapta ce are doar Irina, iar la mijloc ce au amândoi.', s: { obiecte: CAP } },
  { c: 'B', poza: 'arata', t: 'Luca are ochii căprui și e mai scund. Irina are ochii verzi și poartă ochelari. Amândoi au nouă ani și părul șaten.', s: { obiecte: [...CAP, ...INFATISARE] } },
  { c: 'B', q: { text: 'Unde scriem că amândoi au părul șaten?', var: ['la mijloc', 'la Luca', 'la Irina'], corect: 'la mijloc', bine: 'Corect! La mijloc scriem asemănările, adică ce au amândoi.', rau: 'Părul șaten îl au amândoi, deci e o asemănare. O scriem la mijloc.' } },
  { c: 'B', poza: 'arata', t: 'Pe lângă înfățișare, avem gusturi. Luca adoră șahul și supa de legume. Irina preferă înotul și clătitele. Dar amândoi citesc cu plăcere benzi desenate.', s: { obiecte: [...CAP, ...INFATISARE, ...GUSTURI] } },
  { c: 'C', poza: 'bucuros', t: 'Eu și colegul meu de bancă avem aceeași echipă preferată, dar el iubește matematica, iar eu muzica.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum partea cea mai interesantă: ce nu se vede de la prima privire. Felul în care se poartă un om se numește caracter. Unii sunt răbdători, alții grăbiți. Unii sunt vorbăreți, alții tăcuți.', s: { obiecte: CARACTER } },
  { c: 'B', q: { text: 'Care cuvânt arată o trăsătură de caracter?', var: ['răbdător', 'înalt', 'blond'], corect: 'răbdător', bine: 'Bravo! Răbdarea ține de felul în care se poartă un om. Înalt și blond țin de înfățișare.', rau: 'Înalt și blond se văd cu ochii, țin de înfățișare. Răbdător ține de caracter.' } },
  { c: 'B', poza: 'arata', t: 'Trăsăturile de caracter le descoperi doar dacă petreci timp cu cineva. La început, Irina i s-a părut lui Luca rece și tăcută. Când au lucrat împreună la un proiect, a aflat că e glumeață și săritoare.', s: { obiecte: [{ k: 'luca', e: '👦', l: 'Luca', x: 170, y: 150, m: 110 }, { k: 'proiect', e: '📋', x: 312, y: 150, m: 70 }, { k: 'irina', e: '👧', l: 'Irina', x: 454, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu e bine să judeci pe cineva după prima privire?' },
  { c: 'B', poza: 'arata', t: 'Exact. Înfățișarea nu-ți spune dacă un om e bun sau rău, harnic sau leneș. Dacă vrei să cunoști pe cineva, îl întrebi ce-i place, îl asculți și îl lași să-ți arate cine este.', s: { obiecte: randCuv([['intreb', 'întreb'], ['ascult', 'ascult'], ['cunosc', 'cunosc']], 170, { m: 30, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Un coleg nou pare morocănos. Ce e mai înțelept?', var: ['să-l cunosc întâi', 'să-l ocolesc', 'să spun că e rău'], corect: 'să-l cunosc întâi', bine: 'Corect! Poate e doar emoționat în prima zi. Îl cunoști și abia apoi îți faci o părere.', rau: 'Nu judecăm după prima privire. Poate colegul e doar emoționat. Întâi îl cunoaștem.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Deosebirile nu ne despart, ci ne completează. În echipă, Luca, cel răbdător, rezolvă problemele grele. Irina, cea vorbăreață, prezintă proiectul în fața clasei.', s: { obiecte: [{ k: 'luca', e: '🧩', l: 'Luca rezolvă', x: 170, y: 150, m: 110 }, { k: 'plus', w: '+', m: 60, x: 312, y: 150 }, { k: 'irina', e: '🎤', l: 'Irina prezintă', x: 454, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Și învățăm unii de la alții. De la un coleg calm înveți să aștepți. De la unul curajos înveți să încerci lucruri noi. De la unul vesel înveți să râzi și când ceva nu iese.' },
  { c: 'B', q: { text: 'De ce sunt bune deosebirile dintre colegi?', var: ['ne completăm în echipă', 'ne putem certa', 'unul e mai bun'], corect: 'ne completăm în echipă', bine: 'Exact! Fiecare aduce în echipă ceva ce știe el mai bine.', rau: 'Deosebirile nu fac pe nimeni mai bun. Ele ne ajută să ne completăm în echipă.' } },
  { c: 'C', poza: 'bucuros', t: 'O să fac și eu un organizator cu trei coloane despre mine și despre un prieten!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm două persoane.', s: { obiecte: [], card: { titlu: '⭐ Persoana mea și persoana lui', randuri: ['Comparăm înfățișarea, gusturile și caracterul.', 'Ce avem la fel sunt asemănări, ce avem diferit sunt deosebiri.', 'Nu judecăm pe nimeni după prima privire.', 'Deosebirile ne ajută să ne completăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Comparăm înfățișarea, gusturile și caracterul. Asemănările sunt ce avem la fel, deosebirile ce avem diferit.' });
  return [
    e('Ochii verzi țin de...', null, 'înfățișare', ['caracter', 'gusturi']),
    e('Ce scriem în coloana din mijloc a organizatorului?', null, 'asemănările', ['deosebirile', 'numele']),
    e('Care este o trăsătură de caracter?', null, 'glumeț', ['șaten', 'scund']),
    e('Lui Luca îi place șahul, Irinei înotul. Aceasta este...', null, 'o deosebire', ['o asemănare', 'o ceartă']),
    e('Cum afli cum este cu adevărat o persoană?', null, 'petrec timp cu ea', ['mă uit la haine', 'ghicesc']),
    e('Într-o echipă, deosebirile ne ajută să...', null, 'ne completăm', ['ne certăm', 'ne despărțim']),
  ];
}
