// Educație civică, clasa a III-a: Regulile grupului: drepturi și îndatoriri. Regulamentul clasei – o zi fără reguli,
// de ce avem reguli, drepturi și îndatoriri în perechi (la școală și acasă), cum scrie o clasă regulamentul
// (propuneri, discuție, vot), consecințe care repară, regulile se pot schimba împreună. Profesor: Bali.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-regulile-clasei', titlu: 'Regulile grupului: drepturi și îndatoriri', icon: '📜', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-reguli-drepturi-indatoriri'] };
export const CAPITOLE = ['Pornim', 'De ce avem reguli', 'Drepturi și îndatoriri', 'Regulamentul clasei', 'Regula'];

const HAOS = rand([['vorbe', '🗣️', 'toți vorbesc deodată'], ['iau', '✏️', 'iau ce vreau'], ['leagan', '🛝', 'cei mari ocupă tot']], 160, { m: 90 });
const PERECHI = [
  { k: 'td', w: 'DREPTUL MEU', box: true, bg: '#bfdbfe', m: 22, x: 160, y: 45 },
  { k: 'ti', w: 'ÎNDATORIREA MEA', box: true, bg: '#fde68a', m: 22, x: 464, y: 45 },
  ...coloanaCuv([['d1', 'să învăț'], ['d2', 'să-mi spun părerea'], ['d3', 'să mă joc'], ['d4', 'să fiu în siguranță']], 120, { m: 20, bg: '#dbeafe' }, 66, 160),
  ...coloanaCuv([['i1', 'să nu deranjez ora'], ['i2', 'să-i ascult pe ceilalți'], ['i3', 'să las loc și altora'], ['i4', 'să nu rănesc pe nimeni']], 120, { m: 20, bg: '#fef9c3' }, 66, 464),
  ...[0, 1, 2, 3].map((i) => ({ k: `sag${i}`, w: '⇄', m: 30, x: 312, y: 120 + i * 66 })),
];
const REGULAMENT = [
  { k: 'rt', w: 'REGULAMENTUL CLASEI', box: true, bg: '#fde68a', m: 26, x: 312, y: 40 },
  ...coloanaCuv([['r1', 'Ridicăm mâna când vrem să vorbim.'], ['r2', 'Ne ascultăm unii pe alții.'], ['r3', 'Cerem voie înainte să luăm ceva.'], ['r4', 'Păstrăm clasa curată.'], ['r5', 'Ne ajutăm când cineva are nevoie.']], 100, { m: 20 }, 60),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre ceva de care are nevoie orice grup: regulile. Și vedem cum își scrie o clasă propriul regulament.', s: { obiecte: [{ k: 'sul', e: '📜', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Reguli? Eu mi-aș dori o clasă fără nicio regulă, în care fiecare face ce vrea!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să ne imaginăm. O zi fără reguli: toți vorbesc deodată și nimeni nu aude lecția. Cineva ia penarul altuia fără să întrebe. La pauză, cei mai mari ocupă toate leagănele. Cum ți se pare?', s: { obiecte: HAOS } },
  { c: 'C', poza: 'gandeste', t: 'Cam haos. Și cei mici nu s-ar mai juca deloc.' },
  { c: 'B', poza: 'arata', t: 'Exact. Regulile există ca grupul să funcționeze și ca fiecare să fie tratat corect. Le găsim peste tot: în joc, în familie, la școală, pe stradă. Fără reguli, câștigă mereu cel mai puternic sau cel mai gălăgios.', s: { obiecte: rand([['joc', '🎲', 'în joc'], ['fam', '🏠', 'în familie'], ['scoala', '🏫', 'la școală'], ['strada', '🚦', 'pe stradă']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'De ce are nevoie un grup de reguli?', var: ['ca toți să fie tratați corect', 'ca să fie pedepsiți copiii', 'ca să câștige cel mai tare'], corect: 'ca toți să fie tratați corect', bine: 'Corect! Regulile îi apără pe toți, nu doar pe cei puternici.', rau: 'Regulile nu sunt făcute ca să pedepsească. Ele ne ajută să fim tratați toți corect.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare membru al unui grup are drepturi și îndatoriri. Un drept este ceva ce ți se cuvine. Ai dreptul să înveți, să te joci, să-ți spui părerea și să fii în siguranță.', s: { obiecte: PERECHI.filter((o) => o.k.startsWith('d') || o.k === 'td') } },
  { c: 'B', poza: 'arata', t: 'O îndatorire este ceva ce trebuie să faci tu, pentru tine și pentru ceilalți. Iată secretul: drepturile și îndatoririle merg în perechi. Dreptul tău de a învăța înseamnă îndatorirea colegului de a nu deranja ora, și invers.', s: { obiecte: PERECHI } },
  { c: 'B', q: { text: 'Ai dreptul să-ți spui părerea. Care este îndatorirea pereche?', var: ['să-i ascult și eu pe ceilalți', 'să vorbesc mai tare', 'să nu vorbesc deloc'], corect: 'să-i ascult și eu pe ceilalți', bine: 'Bravo! Dacă vreau să mă asculte alții, îi ascult și eu.', rau: 'Fiecare drept are o îndatorire pereche. Dacă vreau să mă asculte ceilalți, îi ascult și eu.' } },
  { c: 'B', poza: 'arata', t: 'Și acasă avem drepturi și îndatoriri. Ai dreptul la o masă caldă, la un pat, la grijă și la iubire. Ai și îndatoriri: să-ți strângi lucrurile, să ajuți la treburile casei, să-ți faci temele.', s: { obiecte: rand([['masa', '🍲', 'drept'], ['pat', '🛏️', 'drept'], ['strang', '🧺', 'îndatorire'], ['teme', '📝', 'îndatorire']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Care dintre acestea este o îndatorire a elevului?', var: ['să-și pregătească ghiozdanul', 'să se joace în pauză', 'să-și spună părerea'], corect: 'să-și pregătească ghiozdanul', bine: 'Corect! Joaca și părerea sunt drepturi. Ghiozdanul pregătit e o îndatorire.', rau: 'Să te joci și să-ți spui părerea sunt drepturi. Să-ți pregătești ghiozdanul e o îndatorire.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O clasă a treia și-a scris singură regulamentul. Fiecare copil a propus o regulă pe un bilețel. Apoi au discutat și au votat. Regulile cu cele mai multe voturi au intrat în regulament.', s: { obiecte: rand([['bilet', '📝', 'propunem'], ['disc', '💬', 'discutăm'], ['vot', '🗳️', 'votăm']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Iată regulamentul lor. Observă cum e scris: pe scurt, clar și spunând ce facem, nu doar ce nu avem voie să facem.', s: { obiecte: REGULAMENT } },
  { c: 'C', poza: 'gandeste', t: 'Și ce se întâmplă dacă cineva nu respectă o regulă?' },
  { c: 'B', poza: 'arata', t: 'Clasa stabilește dinainte consecințe corecte, care repară ce s-a stricat. Dacă ai murdărit banca, o cureți. Dacă ai jignit pe cineva, îți ceri iertare. Scopul nu e să faci pe cineva de râs, ci să învețe și să repare.' },
  { c: 'B', q: { text: 'Un copil a mâzgălit peretele clasei. Ce consecință e corectă?', var: ['curăță peretele', 'e făcut de râs', 'nu se întâmplă nimic'], corect: 'curăță peretele', bine: 'Exact! Consecința corectă repară stricăciunea.', rau: 'Să faci pe cineva de râs nu repară nimic, iar fără consecință regula nu mai contează. Copilul curăță peretele.' } },
  { c: 'B', poza: 'arata', t: 'Un regulament bun se poate și schimba. Dacă o regulă nu se mai potrivește, clasa discută și votează din nou. Așa fiecare copil simte că regulile sunt și ale lui.', s: { obiecte: [{ k: 'vot', e: '🗳️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mâine propun în clasa mea o regulă nouă: fiecare zi începe cu un salut și un zâmbet!' },
  { c: 'B', q: { text: 'Cum se face corect regulamentul clasei?', var: ['toți propun și votăm', 'îl scrie cel mai mare', 'fiecare are regulile lui'], corect: 'toți propun și votăm', bine: 'Corect! Când îl facem împreună, regulamentul e al tuturor.', rau: 'Regulamentul clasei îl facem împreună: toți propunem, discutăm și votăm.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre regulile grupului.', s: { obiecte: [], card: { titlu: '⭐ Regulile grupului', randuri: ['Regulile ajută grupul să fie corect cu toți.', 'Fiecare drept vine cu o îndatorire.', 'Regulamentul clasei îl facem împreună, prin vot.', 'Cine încalcă o regulă repară ce a stricat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Regulile ne ajută să fim tratați corect. Fiecare drept vine cu o îndatorire, iar regulamentul îl facem împreună.' });
  return [
    e('Un drept al elevului este...', null, 'să învețe', ['să deranjeze ora', 'să ia lucrurile altora']),
    e('Ai dreptul să te joci. Îndatorirea pereche este...', null, 'să las loc și altora', ['să ocup tot', 'să nu mă joc']),
    e('Cum hotărâm regulile clasei?', null, 'discutăm și votăm', ['le hotărăște cel mai tare', 'nu avem reguli']),
    e('Care este o îndatorire acasă?', null, 'să-mi strâng lucrurile', ['să primesc cadouri', 'să mă uit la desene']),
    e('Ai jignit un coleg. Ce repară greșeala?', null, 'îmi cer iertare', ['râd', 'plec']),
    e('Fără reguli, într-un grup...', null, 'câștigă cel mai puternic', ['toți sunt fericiți', 'e mereu liniște']),
  ];
}
