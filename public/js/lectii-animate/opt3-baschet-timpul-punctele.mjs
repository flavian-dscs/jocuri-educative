// Opțional „Educație prin minibaschet”, clasa a III-a: regulamentul jocului: timpul de joc (4 perioade de câte
// 8 minute, grupate în 2 reprize; pauzele; prelungirile de 5 minute la egalitate; întreruperea timpului); coșul reușit
// și valoarea lui (2 puncte, 3 puncte, 1 punct din aruncarea liberă); repunerea mingii din spatele liniei de fund
// în 5 secunde. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-timpul-punctele', titlu: 'Timpul de joc și punctele', icon: '⏱️', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-timpul-si-punctele'] };
export const CAPITOLE = ['Timpul de joc', 'Pauze și prelungiri', 'Câte puncte valorează', 'Repunerea mingii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const PERIOADE = [
  et('r1', 'repriza 1', 190, 70, '#bfdbfe', 22), et('r2', 'repriza a 2-a', 434, 70, '#fecaca', 22),
  et('p1', 'perioada 1: 8 min', 130, 160, '#dbeafe', 19), et('p2', 'perioada 2: 8 min', 250, 160, '#dbeafe', 19),
  et('p3', 'perioada 3: 8 min', 374, 160, '#fee2e2', 19), et('p4', 'perioada 4: 8 min', 494, 160, '#fee2e2', 19),
  { k: 'ceas', e: '⏱️', l: '4 sferturi de 8 minute', m: 70, x: 312, y: 290 },
];
const PAUZE = [
  { k: 'sc', e: '☕', l: 'pauze scurte între perioade', m: 70, x: 160, y: 150 },
  { k: 'lu', e: '🛋️', l: 'pauză mai lungă între reprize', m: 70, x: 464, y: 150 },
  et('pre', 'egalitate la final? → prelungire de 5 minute', 312, 310, '#fef3c7', 20),
];
const OPRIRE = [
  { k: 'fl', e: '📣', l: 'arbitrul fluieră', m: 80, x: 170, y: 160 },
  { k: 'cr', e: '⏸️', l: 'cronometrul se oprește', m: 80, x: 454, y: 160 },
  et('ex', 'de exemplu: cineva are nevoie de ajutor', 312, 310, '#e0f2fe', 20),
];
const PUNCTE = [
  et('d', '2 puncte: coș din teren', 312, 90, '#bbf7d0', 24),
  et('t', '3 puncte: coș de dincolo de linia de 3 puncte', 312, 180, '#bfdbfe', 21),
  et('u', '1 punct: aruncare liberă reușită', 312, 270, '#fde68a', 24),
];
const LIBERA = [
  { k: 'om', e: '🧒', l: 'arunc fără să mă apere nimeni', m: 90, x: 180, y: 190 },
  { k: 'lin', w: '━━', c: '#f97316', m: 40, x: 180, y: 270 },
  { k: 'cos', e: '🗑️', m: 70, x: 470, y: 120 },
  et('dupa', 'după o greșeală a adversarului asupra mea', 312, 340, '#fef3c7', 19),
];
const REPUNERE = [
  { k: 'lin', w: '┃', c: '#f97316', m: 220, x: 100, y: 200 },
  { k: 'eu', e: '🧒', l: 'în spatele liniei de fund', m: 70, x: 60, y: 200 },
  { k: 'col', e: '👧', m: 60, x: 300, y: 150 },
  { k: 'ceas', e: '⏱️', l: '5 secunde', m: 70, x: 470, y: 250 },
];

export const PASI = [
  // Timpul de joc
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm cum se desfășoară un meci de minibaschet: cât durează, câte puncte valorează un coș și cum repunem mingea în joc.' },
  { c: 'B', poza: 'arata', t: 'Un meci de minibaschet are 4 perioade, numite și sferturi, de câte 8 minute fiecare. Perioadele 1 și 2 formează prima repriză, iar perioadele 3 și 4 formează a doua repriză.', s: { obiecte: PERIOADE } },
  { c: 'B', q: { text: 'Câte perioade are un meci de minibaschet?', var: ['4', '2', '10'], corect: '4', bine: 'Corect! Patru perioade, în două reprize.', rau: 'Meciul are 4 perioade, câte două în fiecare repriză.' } },
  { c: 'B', q: { text: 'Cât durează o perioadă?', var: ['8 minute', '45 de minute', '1 minut'], corect: '8 minute', bine: 'Bravo! Fiecare perioadă are 8 minute.', rau: 'O perioadă de minibaschet durează 8 minute.' } },

  // Pauze și prelungiri
  { cap: 1, c: 'B', poza: 'arata', t: 'Între perioade sunt pauze scurte, iar între cele două reprize este o pauză mai lungă. În pauze ne odihnim, bem apă și ascultăm sfaturile antrenorului.', s: { obiecte: cu(PAUZE, ['sc', 'lu'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă la sfârșitul celor patru perioade scorul este egal, se joacă o prelungire de 5 minute. Dacă e tot egal, se mai joacă o prelungire, până când o echipă câștigă.', s: { obiecte: cu(PAUZE, 'pre', { lumina: true }) } },
  { c: 'B', q: { text: 'Scorul e egal la sfârșitul meciului. Ce urmează?', var: ['o prelungire de 5 minute', 'câștigă echipa cu tricouri albe', 'meciul se reia de la început'], corect: 'o prelungire de 5 minute', bine: 'Corect! Prelungirea decide câștigătoarea.', rau: 'La egalitate se joacă o prelungire de 5 minute.' } },
  { c: 'B', poza: 'arata', t: 'Timpul se poate întrerupe. Când arbitrul fluieră și oprește jocul, de exemplu când cineva are nevoie de ajutor, cronometrorul oprește ceasul. Când jocul reîncepe, timpul curge iar.', s: { obiecte: OPRIRE } },
  { c: 'C', poza: 'gandeste', t: 'Deci minutele în care jocul e oprit nu se pierd!' },

  // Câte puncte valorează
  { cap: 2, c: 'B', poza: 'arata', t: 'Un coș reușit din timpul jocului valorează 2 puncte. Un coș aruncat de departe, de dincolo de linia de 3 puncte, valorează 3 puncte.', s: { obiecte: cu(PUNCTE, ['d', 't'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aruncarea liberă se execută de la linia aruncărilor libere, fără ca vreun adversar să ne apere. O primim, de exemplu, după o greșeală a adversarului asupra noastră. Fiecare aruncare liberă reușită valorează 1 punct.', s: { obiecte: LIBERA } },
  { c: 'B', q: { text: 'Câte puncte valorează un coș obișnuit, din timpul jocului?', var: ['2 puncte', '5 puncte', '10 puncte'], corect: '2 puncte', bine: 'Corect! Coșul din teren valorează 2 puncte.', rau: 'Un coș reușit din timpul jocului valorează 2 puncte.' }, s: { obiecte: PUNCTE } },
  { c: 'B', q: { text: 'Câte puncte valorează o aruncare liberă reușită?', var: ['1 punct', '3 puncte', '2 puncte'], corect: '1 punct', bine: 'Bravo! Fiecare aruncare liberă reușită aduce 1 punct.', rau: 'Aruncarea liberă reușită valorează 1 punct.' } },
  { c: 'B', q: { text: 'Ce coș valorează 3 puncte?', var: ['cel aruncat de dincolo de linia de 3 puncte', 'cel aruncat de sub coș', 'orice coș al căpitanului'], corect: 'cel aruncat de dincolo de linia de 3 puncte', bine: 'Corect! Coșul de departe valorează mai mult.', rau: 'Coșul de 3 puncte se aruncă de dincolo de linia de 3 puncte.' } },

  // Repunerea mingii
  { cap: 3, c: 'B', poza: 'arata', t: 'După ce o echipă a înscris, cealaltă echipă repune mingea în joc din spatele liniei de fund, de sub coșul în care s-a înscris.', s: { obiecte: cu(REPUNERE, ['lin', 'eu'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jucătorul care repune are 5 secunde ca să paseze mingea unui coleg din teren. Dacă ține mingea mai mult, mingea trece la cealaltă echipă.', s: { obiecte: cu(REPUNERE, 'ceas', { lumina: true }) } },
  { c: 'B', q: { text: 'În câte secunde trebuie repusă mingea din spatele liniei de fund?', var: ['5 secunde', '30 de secunde', 'oricât vrem'], corect: '5 secunde', bine: 'Corect! Cinci secunde, apoi pasăm în teren.', rau: 'Mingea se repune în joc în 5 secunde.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se desfășoară meciul de minibaschet.', s: { obiecte: [], card: { titlu: '⭐ Meciul de minibaschet', randuri: ['4 perioade de câte 8 minute, în 2 reprize', 'Egalitate: prelungire de 5 minute', 'Coș din teren: 2 puncte; de departe: 3 puncte', 'Aruncare liberă reușită: 1 punct', 'Repunerea din spatele liniei de fund: 5 secunde'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Meciul are 4 perioade de câte 8 minute, în 2 reprize. La egalitate, prelungire de 5 minute. Coșul valorează 2 sau 3 puncte, aruncarea liberă 1 punct. Repunerea se face în 5 secunde.' });
  return [
    e('O repriză are...', null, 'două perioade', ['patru perioade', 'o singură perioadă de 2 minute']),
    e('Prelungirea durează...', null, '5 minute', ['8 minute', '20 de minute']),
    e('Două aruncări libere reușite aduc...', null, '2 puncte', ['6 puncte', '4 puncte']),
    e('Un coș de 2 puncte și unul de 3 puncte fac împreună...', null, '5 puncte', ['6 puncte', '4 puncte']),
    e('După un coș primit, repunem mingea din spatele...', null, 'liniei de fund', ['băncii rezervelor', 'liniei de mijloc']),
    e('Când arbitrul oprește jocul, cronometrul...', null, 'se oprește', ['merge mai repede', 'se strică']),
  ];
}
