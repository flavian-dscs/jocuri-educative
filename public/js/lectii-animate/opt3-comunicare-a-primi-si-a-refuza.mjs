// Opțional „Comunicare relațională”, clasa a III-a: Cei patru piloni ai unei relații sănătoase – a primi și a refuza.
// A primi: amplificarea, carnețelul valorizărilor, pubela relațională; a refuza: mulțumesc, declin, afirm;
// autodefinirea: nevoia de aprobare / afirmare. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-a-primi-si-a-refuza', titlu: 'A primi și a refuza: carnețelul valorizărilor și pubela relațională', icon: '📒', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-a-primi-si-a-refuza'] };
export const CAPITOLE = ['Pornim', 'A primi', 'Carnețelul și pubela', 'A refuza', 'Mă afirm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PILONI = [
  et('cere', '🙋 A CERE', 170, 100, '#e5e7eb', 28),
  et('da', '🎁 A DA', 454, 100, '#e5e7eb', 28),
  et('primi', '🤲 A PRIMI', 170, 230, '#fde68a', 28),
  et('refuza', '✋ A REFUZA', 454, 230, '#fecdd3', 28),
];
const AMPL = [et('a1', '🙈 A, nu e mare lucru...', 312, 100, '#e5e7eb', 24), { k: 'sag', e: '⬇️', x: 312, y: 170, m: 46 }, et('a2', '😊 Mulțumesc! M-a bucurat mult, chiar m-am străduit.', 312, 250, '#bbf7d0', 20)];
const CP = [
  { k: 'carnet', e: '📒', l: 'carnețelul valorizărilor', x: 170, y: 130, m: 110 },
  { k: 'pubela', e: '🗑️', l: 'pubela relațională', x: 454, y: 130, m: 110 },
  et('c1', 'păstrez ce e bun', 170, 280, '#bbf7d0', 22),
  et('p1', 'arunc ce mă rănește', 454, 280, '#fecdd3', 22),
];
const REFUZ = coloanaCuv([['mul', '1. Mulțumesc: Mulțumesc că mă chemi.'], ['dec', '2. Declin: Acum nu vin.'], ['afi', '3. Afirm: Vreau să-mi termin desenul.']], 90, { m: 22, bg: '#bfdbfe' }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Data trecută am învățat să cerem și să dăm. Azi învățăm ceilalți doi piloni ai unei relații: a primi și a refuza.', s: { obiecte: PILONI } },
  { c: 'C', poza: 'gandeste', t: 'A primi e ușor! Cine nu se bucură când primește ceva?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai fi surprins! Mulți copii, când primesc o laudă, spun repede: A, nu e mare lucru... și lauda trece pe lângă ei, ca o minge pe care n-au prins-o.', s: { obiecte: cu(AMPL, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Să primești bine înseamnă să amplifici, adică să lași bucuria să crească. Spui mulțumesc și spui ce a însemnat pentru tine: Mulțumesc! M-a bucurat mult, chiar m-am străduit.', s: { obiecte: cu(AMPL, 'a2', { lumina: true }) } },
  { c: 'B', q: { text: 'Învățătoarea îți spune: „Ai scris foarte frumos azi!” Cum primești lauda?', rostit: 'Învățătoarea îți spune: Ai scris foarte frumos azi! Cum primești lauda?', var: ['Mulțumesc! M-am străduit mult.', 'A, nu e nimic.', 'Nu e adevărat.'], corect: 'Mulțumesc! M-am străduit mult.', bine: 'Bravo! Ai primit lauda și ai lăsat-o să te bucure.', rau: 'Când respingem o laudă, ea trece pe lângă noi. O primim cu mulțumesc și spunem ce a însemnat.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să păstrăm ce primim bun, avem un carnețel al valorizărilor. În el notăm lucrurile frumoase primite: o laudă, un ajutor, un zâmbet, o vorbă bună.', s: { obiecte: cu(CP, ['carnet', 'c1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Într-o zi mai tristă, deschizi carnețelul și citești. Îți amintești că ești prețuit și că ai primit multe lucruri bune.', s: { obiecte: [{ k: 'cr', e: '📒', x: 312, y: 110, m: 110 }, et('v1', 'Ioana: Îmi place cum desenezi!', 312, 240, '#ffffff', 22), et('v2', 'Tata: Mulțumesc că m-ai ajutat.', 312, 300, '#ffffff', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar ce fac cu vorbele urâte? Uneori cineva îmi spune ceva care mă rănește.' },
  { c: 'B', poza: 'arata', t: 'Pentru ele avem pubela relațională. E un coș imaginar, sau o cutie adevărată. În ea pui jignirile, poreclele și vorbele care te rănesc. Nu le păstrezi în tine.', s: { obiecte: cu(CP, ['pubela', 'p1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Poți să scrii vorba urâtă pe un bilețel, să-l mototolești și să-l pui în cutie. Spui în gând: Asta nu e adevărul despre mine. Iar dacă cineva te jignește des, spune unui adult de încredere.', s: { obiecte: rand([['b1', '📝', 'scriu'], ['b2', '🫳', 'mototolesc'], ['b3', '🗑️', 'în pubelă']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Un coleg te strigă cu o poreclă urâtă. Unde o pui?', var: ['în pubela relațională', 'în carnețelul valorizărilor', 'în ghiozdan, ca s-o păstrez'], corect: 'în pubela relațională', bine: 'Corect! Vorbele care rănesc nu le păstrăm. Le punem în pubelă.', rau: 'Carnețelul e pentru lucrurile bune. Vorbele care rănesc merg în pubela relațională.' }, s: { obiecte: CP } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, a refuza. Uneori nu vrem sau nu putem să primim ceva: o invitație, o propunere, un dar. Avem dreptul să refuzăm. Contează însă cum o facem.', s: { obiecte: cu(PILONI, 'refuza', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un refuz frumos are trei pași. Întâi mulțumesc pentru propunere. Apoi declin, adică spun că nu accept. La final afirm: spun ce vreau eu.', s: { obiecte: REFUZ } },
  { c: 'B', poza: 'arata', t: 'De exemplu: Mulțumesc că mă chemi la fotbal. Acum nu vin. Vreau să-mi termin desenul. Refuz propunerea, nu persoana.', s: { obiecte: cu(REFUZ, ['mul', 'dec', 'afi'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este un refuz frumos?', var: ['Mulțumesc! Azi nu pot, merg la bunica.', 'Nu, lasă-mă!', 'Nu mă joc niciodată cu tine.'], corect: 'Mulțumesc! Azi nu pot, merg la bunica.', bine: 'Perfect! Ai mulțumit, ai declinat și ai spus ce faci tu.', rau: 'Un refuz frumos are trei pași: mulțumesc, declin, afirm. Așa celălalt nu se simte respins.' }, s: { obiecte: REFUZ } },
  { c: 'C', poza: 'bucuros', t: 'Deci pot să spun nu fără să fiu nepoliticos!' },
  { c: 'B', poza: 'arata', t: 'Exact. Un refuz spus frumos păstrează relația. Celălalt înțelege că spui nu propunerii, nu lui.' },
  { c: 'B', poza: 'arata', t: 'Refuzul e și o protecție. Dacă cineva îți propune ceva periculos sau ceva ce nu e bine, spui ferm nu, chiar dacă insistă. Și povestești unui adult de încredere.', s: { obiecte: [et('nu', '✋ NU', 312, 150, '#fecdd3', 60)] } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Dar mi-e greu să refuz. Mi-e teamă că nu o să mă mai placă.' },
  { c: 'B', poza: 'arata', t: 'Asta este nevoia de aprobare: vrem ca toată lumea să ne placă și spunem da ca să nu supărăm pe nimeni. E o nevoie firească, o au toți oamenii.', s: { obiecte: [et('apr', '👍 nevoia de APROBARE: să mă placă toți', 312, 110, '#fde68a', 22), et('afr', '🙋 nevoia de AFIRMARE: să spun cine sunt', 312, 230, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Dar nimeni nu poate plăcea tuturor, mereu. Mai sănătos e să ne afirmăm: să spunem cu respect cine suntem, ce ne place și ce vrem. Asta înseamnă să te autodefinești.' },
  { c: 'B', q: { text: 'Toți vor să se joace de-a v-ați ascunselea, dar ție nu-ți place. Cum te afirmi?', var: ['Eu prefer alt joc. Vreți să-l încercăm după?', 'Joc oricum, ca să nu se supere.', 'Plec fără să spun nimic.'], corect: 'Eu prefer alt joc. Vreți să-l încercăm după?', bine: 'Minunat! Ai spus cu respect ce vrei tu și ai propus ceva.', rau: 'A te afirma înseamnă să spui cu respect ce vrei, nu să taci ca să placi tuturor.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: fă-ți un carnețel al valorizărilor dintr-un caiet mic. Scrie în el, o săptămână, câte un lucru frumos primit în fiecare zi. Și decorează o cutie, pubela ta relațională.', s: { obiecte: CP } },
  { c: 'C', poza: 'bucuros', t: 'Primul lucru pe care îl scriu: azi Inimi mi-a spus că pun întrebări bune!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: primesc ce e bun, arunc ce mă rănește și refuz cu respect.', s: { obiecte: [], card: { titlu: '⭐ A primi și a refuza', randuri: ['😊 Primesc lauda: mulțumesc, m-a bucurat', '📒 Carnețelul: păstrez lucrurile bune', '🗑️ Pubela: nu păstrez vorbele urâte', '✋ Refuz: mulțumesc, declin, afirm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Primesc cu mulțumesc și amplific. Carnețelul păstrează ce e bun, pubela ia vorbele urâte. Refuz: mulțumesc, declin, afirm.' });
  return [
    e('A amplifica o laudă înseamnă...', 'să las bucuria să crească', ['să spun că nu e nimic', 'să o uit']),
    e('În carnețelul valorizărilor scriu...', 'lucrurile frumoase primite', ['jignirile', 'temele']),
    e('În pubela relațională pun...', 'vorbele care mă rănesc', ['laudele', 'cadourile']),
    e('Primul pas al unui refuz frumos este...', 'mulțumesc', ['afirm', 'strig']),
    e('„Acum nu vin” este pasul...', 'declin', ['mulțumesc', 'amplific'], 'Acum nu vin este pasul...'),
    e('„Vreau să-mi termin cartea” este pasul...', 'afirm', ['declin', 'mulțumesc'], 'Vreau să-mi termin cartea este pasul...'),
    e('Cineva îți propune ceva periculos. Ce spui?', 'Nu, ferm', ['Da, ca să nu se supere', 'Poate']),
    e('Nevoia de aprobare înseamnă să vreau...', 'să mă placă toți', ['să spun cine sunt', 'să dorm mult']),
    e('A mă afirma înseamnă să spun cu respect...', 'cine sunt și ce vreau', ['ce vor ceilalți', 'nimic']),
  ];
}
