// Opțional „Educație prin minibaschet”, clasa a III-a: regulamentul jocului: înlocuirea jucătorilor (fiecare jucător
// joacă cel puțin o perioadă întreagă în primele sferturi); regimul schimbărilor, regula 4+1 (în teren mereu cinci
// jucători, printre ei cel puțin o fată); aruncarea liberă a fiecărui jucător în pauza dintre reprize; echipamentul:
// seturi deschise și închise la culoare, maiouri numerotate, fără bijuterii. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-schimbari-echipament', titlu: 'Schimbările (regula 4+1) și echipamentul', icon: '🔄', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-schimbari-si-echipament'] };
export const CAPITOLE = ['Toți joacă', 'Regula 4+1', 'Aruncarea din pauză', 'Echipamentul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const TOTI = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `t${i}`, e: i % 2 ? '👧' : '🧒', m: 50, x: 110 + i * 100, y: 120 })),
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `b${i}`, e: i % 2 ? '🧒' : '👧', m: 50, x: 110 + i * 100, y: 230 })),
  et('reg', 'fiecare joacă cel puțin o perioadă întreagă', 312, 330, '#dcfce7', 20),
];
const SCHIMB = [
  { k: 'ies', e: '🧒', l: 'iese', m: 70, x: 200, y: 170 },
  { k: 'sag', w: '⇄', c: '#f97316', m: 60, x: 312, y: 170 },
  { k: 'intra', e: '👧', l: 'intră', m: 70, x: 424, y: 170 },
  et('cand', 'doar când jocul e oprit și arbitrul face semn', 312, 310, '#e0f2fe', 20),
];
const PATRU_UNU = [
  et('f', '4 + 1 = 5 jucători în teren', 312, 70, '#fde68a', 24),
  ...[0, 1, 2, 3].map((i) => ({ k: `j${i}`, e: '🧒', m: 54, x: 110 + i * 100, y: 180 })),
  { k: 'fata', e: '👧', l: 'cel puțin o fată', m: 60, x: 520, y: 180 },
  et('pr', 'profesorul îți spune cum se aplică la competiția ta', 312, 320, '#e0f2fe', 18),
];
const LIBERA = [
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: i % 2 ? '👧' : '🧒', m: 44, x: 80 + i * 60, y: 250 })),
  { k: 'cos', e: '🗑️', m: 70, x: 520, y: 120 },
  et('p', 'în pauza dintre reprize: fiecare jucător aruncă', 312, 60, '#fef3c7', 20),
];
const ECHIPAMENT = [
  { k: 'des', e: '👕', l: 'set deschis la culoare', m: 80, x: 170, y: 120 },
  { k: 'inc', e: '🎽', l: 'set închis la culoare', m: 80, x: 454, y: 120 },
  et('nr', 'maioul are număr, în față și pe spate', 312, 240, '#dbeafe', 21),
  { k: 'pant', e: '👟', l: 'încălțăminte sport', m: 60, x: 312, y: 330 },
];
const FARA = [
  { k: 'inel', e: '💍', m: 60, x: 120, y: 140 }, { k: 'lant', e: '📿', m: 60, x: 250, y: 140 },
  { k: 'ceas', e: '⌚', m: 60, x: 380, y: 140 }, { k: 'cercei', e: '✨', l: 'cercei', m: 50, x: 504, y: 140 },
  et('nu', 'fără bijuterii: ne pot răni pe noi și pe colegi', 312, 290, '#fee2e2', 20),
];

export const PASI = [
  // Toți joacă
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm cum se fac schimbările de jucători la minibaschet, ce este regula 4+1 și cum ne echipăm pentru meci.' },
  { c: 'B', poza: 'arata', t: 'La minibaschet, toți copiii din echipă joacă. Regulamentul cere ca fiecare jucător să joace cel puțin o perioadă întreagă, în primele sferturi ale meciului. Așa, nimeni nu stă tot meciul pe bancă.', s: { obiecte: TOTI } },
  { c: 'B', q: { text: 'Ce cere regulamentul de minibaschet pentru fiecare jucător?', var: ['să joace cel puțin o perioadă întreagă', 'să stea pe bancă tot meciul', 'să joace doar dacă e cel mai rapid'], corect: 'să joace cel puțin o perioadă întreagă', bine: 'Corect! La minibaschet joacă toți.', rau: 'Fiecare jucător trebuie să joace cel puțin o perioadă întreagă.' } },
  { c: 'B', poza: 'arata', t: 'Înlocuirea, adică schimbarea, se face așa: un jucător iese din teren și altul intră în locul lui. Schimbarea se face doar când jocul e oprit și arbitrul face semn că jucătorul poate intra.', s: { obiecte: SCHIMB } },
  { c: 'B', q: { text: 'Când poate intra în teren un jucător de pe bancă?', var: ['când jocul e oprit și arbitrul face semn', 'oricând vrea, în timpul fazei', 'doar după ce se termină meciul'], corect: 'când jocul e oprit și arbitrul face semn', bine: 'Bravo! Așteptăm semnul arbitrului.', rau: 'Intrăm doar când jocul e oprit și arbitrul ne face semn.' } },

  // Regula 4+1
  { cap: 1, c: 'B', poza: 'arata', t: 'Regula 4+1 ne amintește cum arată echipa din teren: mereu cinci jucători, iar printre ei cel puțin o fată. De exemplu, patru băieți și o fată.', s: { obiecte: PATRU_UNU } },
  { c: 'B', poza: 'arata', t: 'Când facem schimbări, antrenorul are grijă ca echipa să respecte regula: dacă singura fată din teren iese, intră în locul ei tot o fată. Profesorul îți spune exact cum se aplică regula la competiția voastră.', s: { obiecte: cu(PATRU_UNU, ['fata', 'pr'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci echipa trebuie să aibă mereu cel puțin o fată pe teren, chiar și după schimbări!' },
  { c: 'B', q: { text: 'Câți jucători are o echipă în teren, după regula 4+1?', var: ['5', '4', '1'], corect: '5', bine: 'Corect! Patru plus unu fac cinci jucători în teren.', rau: 'Patru plus unu fac cinci: în teren sunt mereu cinci jucători.' } },
  { c: 'B', q: { text: 'Singura fată din teren iese la schimbare. Cine intră în locul ei?', var: ['tot o fată', 'nimeni', 'doi băieți'], corect: 'tot o fată', bine: 'Bravo! Așa, în teren rămâne cel puțin o fată.', rau: 'În teren trebuie să rămână cel puțin o fată, așa că intră tot o fată.' } },

  // Aruncarea din pauză
  { cap: 2, c: 'B', poza: 'arata', t: 'În pauza dintre cele două reprize, fiecare jucător din echipă execută o aruncare liberă. Toți aruncă, nu doar cei care au jucat mult. Așa, fiecare copil are șansa lui la coș.', s: { obiecte: LIBERA } },
  { c: 'B', q: { text: 'Cine execută aruncări libere în pauza dintre reprize?', var: ['fiecare jucător din echipă', 'doar căpitanul', 'doar antrenorul'], corect: 'fiecare jucător din echipă', bine: 'Corect! Toți copiii aruncă.', rau: 'În pauza dintre reprize, fiecare jucător execută o aruncare liberă.' } },

  // Echipamentul
  { cap: 3, c: 'B', poza: 'arata', t: 'Echipele se deosebesc după culoare: o echipă poartă un set deschis la culoare, de exemplu alb sau galben, iar cealaltă un set închis, de exemplu albastru sau negru. Așa ne recunoaștem coechipierii dintr-o privire.', s: { obiecte: cu(ECHIPAMENT, ['des', 'inc'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Maioul fiecărui jucător are un număr, în față și pe spate. Arbitrul și cei de la masa oficială știu așa cine a înscris sau cine a făcut o greșeală. Purtăm și încălțăminte sport, bine legată.', s: { obiecte: cu(ECHIPAMENT, ['nr', 'pant'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce au echipele culori diferite?', var: ['ca să ne recunoaștem coechipierii', 'ca să arate mai frumos în poze', 'ca să nu le vadă arbitrul'], corect: 'ca să ne recunoaștem coechipierii', bine: 'Corect! Vedem repede cui să pasăm.', rau: 'Culorile diferite ne ajută să ne recunoaștem coechipierii.' } },
  { c: 'B', poza: 'arata', t: 'La minibaschet nu purtăm bijuterii: inele, lănțișoare, ceasuri sau cercei. Ne putem agăța sau putem lovi un coleg, iar asta doare. Le lăsăm acasă sau la profesor înainte de joc.', s: { obiecte: FARA } },
  { c: 'B', q: { text: 'Ai un inel pe deget înainte de meci. Ce faci?', var: ['îl scot înainte de joc', 'îl las, nu contează', 'îl pun pe alt deget'], corect: 'îl scot înainte de joc', bine: 'Bravo! Fără bijuterii, jucăm în siguranță.', rau: 'Bijuteriile se scot înainte de joc, ca să nu rănim pe nimeni.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte schimbările și echipamentul.', s: { obiecte: [], card: { titlu: '⭐ Schimbări și echipament', randuri: ['Fiecare joacă cel puțin o perioadă întreagă', 'Schimbăm doar la semnul arbitrului', 'Regula 4+1: cinci în teren, cel puțin o fată', 'În pauza dintre reprize, toți aruncă liber', 'Set deschis sau închis, maiou cu număr, fără bijuterii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fiecare jucător joacă cel puțin o perioadă întreagă. Schimbăm la semnul arbitrului. În teren sunt cinci, printre ei cel puțin o fată. Maiouri cu număr, culori diferite, fără bijuterii.' });
  return [
    e('La schimbare, intrăm în teren când...', null, 'arbitrul ne face semn', ['vrem noi', 'mingea e la noi']),
    e('Numărul jucătorului este scris pe...', null, 'maiou, în față și pe spate', ['pantofi', 'minge']),
    e('Cele două echipe poartă seturi...', null, 'unul deschis, unul închis la culoare', ['de aceeași culoare', 'fără culoare']),
    e('Înainte de meci, ceasul de la mână îl...', null, 'scoatem', ['purtăm', 'dăm adversarului']),
    e('În pauza dintre reprize, aruncări libere execută...', null, 'toți jucătorii', ['doar arbitrul', 'doar spectatorii']),
    e('Regula 4+1 înseamnă că în teren sunt...', null, 'cinci jucători, cel puțin o fată', ['patru jucători', 'doar băieți']),
  ];
}
