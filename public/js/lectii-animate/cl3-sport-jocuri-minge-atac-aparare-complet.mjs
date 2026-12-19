// Educație fizică, clasa a III-a (varianta Completă): fazele jocului (atac, apărare, trecerea dintre ele); demarcajul,
// dau și plec, ocuparea terenului; poziția fundamentală de apărare, marcajul, apărarea om la om și în zonă; jocuri
// dinamice pregătitoare (Mingea la căpitan, Zece pase); regulile de bază la minibaschet (puncte, pași, dublu dribling,
// fault, aruncări libere), minifotbal (portarul, henț, penalti, aut) și minihandbal (zona, trei pași, trei secunde,
// aruncarea de la șapte metri); fair-play și o variantă simplificată pentru clasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-jocuri-minge-atac-aparare-complet', baza: 'cl3-sport-jocuri-minge-atac-aparare', titlu: 'Jocuri cu mingea: atac, apărare și reguli', icon: '⚽', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-jocuri-sportive-minge'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const FAZE = [
  { k: 'atac', w: 'ATAC: avem mingea', box: true, m: 22, bg: '#fde68a', x: 170, y: 110 },
  { k: 'apar', w: 'APĂRARE: n-o avem', box: true, m: 22, bg: '#bfdbfe', x: 454, y: 110 },
  { k: 's1', e: '🔄', m: 70, l: 'trecem imediat dintr-una în alta', x: 312, y: 240 },
];
const ATAC = coloanaCuv([['t1', 'mă demarc: loc liber, departe de adversar'], ['t2', 'dau și plec'], ['t3', 'ne răspândim pe tot terenul'], ['t4', 'pase scurte și rapide']], 90, { m: 20, bg: '#fde68a' }, 70);
const APARARE = coloanaCuv([['d1', 'picioarele depărtate, genunchii îndoiți'], ['d2', 'pași adăugați, fără să încrucișez'], ['d3', 'între adversar și poarta mea'], ['d4', 'om la om sau în zonă']], 90, { m: 20, bg: '#bfdbfe' }, 70);
const JOCURI = [
  { k: 'cap', e: '👑', m: 80, l: 'Mingea la căpitan', x: 180, y: 140 },
  { k: 'zece', e: '🔟', m: 80, l: 'Zece pase', x: 444, y: 140 },
];
const SPORTURI = [['bas', '🏀 baschet', 'mâinile, la coș'], ['fot', '⚽ fotbal', 'picioarele, în poartă'], ['han', '🤾 handbal', 'mâinile, în poartă']].flatMap(([k, a, b], i) => [
  { k, w: a, box: true, m: 21, bg: '#e0f2fe', x: 150, y: 110 + i * 90 },
  { k: k + 'r', w: b, box: true, m: 20, bg: '#ffffff', x: 420, y: 110 + i * 90 },
]);
const BASCHET = coloanaCuv([['b1', 'coș din joc: 2 puncte'], ['b2', 'aruncare liberă: 1 punct'], ['b3', 'pași: mai mult de 2, fără dribling'], ['b4', 'dublu dribling'], ['b5', 'fault: împing, țin, lovesc']], 80, { m: 20, bg: '#fde68a' }, 62);
const FOTBAL = coloanaCuv([['f1', 'portarul: cu mâna doar în suprafața lui'], ['f2', 'henț: lovitură liberă pentru adversari'], ['f3', 'henț în suprafața proprie: penalti'], ['f4', 'aut: cu ambele mâini, de deasupra capului']], 90, { m: 19, bg: '#bbf7d0' }, 70);
const HANDBAL = coloanaCuv([['h1', 'zona din fața porții: doar portarul'], ['h2', 'cel mult 3 pași cu mingea în mână'], ['h3', 'cel mult 3 secunde cu mingea în mână'], ['h4', 'nu smulg mingea din mâna adversarului']], 90, { m: 19, bg: '#fecdd3' }, 70);
const GRESELI = coloanaCuv([['x1', '❌ toți alergăm după minge'], ['x2', '❌ țin mingea prea mult'], ['x3', '❌ mă cert cu arbitrul'], ['x4', '❌ împing adversarul din spate']], 80, { m: 21, bg: '#fee2e2' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm cum gândește o echipă în atac și în apărare, cum ne pregătim prin jocuri dinamice și care sunt regulile de bază la minibaschet, minifotbal și minihandbal.', s: { obiecte: [{ k: 'd', e: '⚽', x: 312, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu vreau doar să dau goluri. De ce să mai învăț și apărarea?' },
  { c: 'B', poza: 'arata', t: 'Golurile vin din jocul întregii echipe. Cine are mingea are nevoie de colegi liberi, iar o echipă care nu apără primește mai multe goluri decât dă. Și totul se face după reguli, ca jocul să fie corect pentru toți.' },
  { c: 'B', poza: 'arata', t: 'Înainte de joc ne încălzim, venim în echipament sport și ne scoatem brățările și ceasurile. Pe teren nu împingem și nu punem piedici. Ascultăm arbitrul, iar la final strângem mâna adversarilor.', s: { obiecte: [{ k: 'inc', e: '🤸', m: 90, l: 'încălzire', x: 180, y: 160 }, { k: 'mana', e: '🤝', m: 90, l: 'fair-play', x: 444, y: 160 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice joc cu mingea are două faze. Echipa care are mingea atacă, iar echipa care nu o are apără. Când pierdem mingea, trecem imediat în apărare. Când o câștigăm, pornim imediat în atac.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'În atac, colegii fără minge se demarcă: aleargă într-un loc liber, departe de adversar. Ne răspândim pe tot terenul, ca să avem loc de pase. Iar după ce pasez, nu rămân pe loc: dau și plec.', s: { obiecte: ATAC } },
  { c: 'B', poza: 'arata', t: 'În apărare stăm în poziția fundamentală: picioarele depărtate, genunchii îndoiți, greutatea pe vârfuri și brațele pregătite. Ne deplasăm lateral cu pași adăugați, fără să încrucișăm picioarele, ca să nu ne împiedicăm.', s: { obiecte: cu(APARARE, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apărarea se poate face în două feluri. La apărarea om la om, fiecare marchează un anumit adversar și stă între el și poarta proprie. La apărarea în zonă, fiecare apără o parte a terenului.', s: { obiecte: cu(APARARE, ['d3', 'd4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Fiecare jucător apără o parte a terenului, nu un anumit adversar. Ce fel de apărare este?', var: ['apărarea în zonă', 'apărarea om la om', 'atacul'], corect: 'apărarea în zonă', bine: 'Corect! În zonă, fiecare are bucata lui de teren. La om la om, fiecare are adversarul lui.', rau: 'Când fiecare apără o parte a terenului, apărarea este în zonă. La om la om urmărim un anumit adversar.' } },
  { c: 'B', poza: 'arata', t: 'Ne pregătim prin jocuri dinamice. La Mingea la căpitan, căpitanul stă într-un cerc la capătul terenului, iar echipa primește un punct când el prinde o pasă. La Zece pase, echipa încearcă zece pase la rând fără ca adversarii să atingă mingea.', s: { obiecte: JOCURI } },
  { c: 'B', q: { text: 'Ce exersăm la jocul Zece pase?', var: ['pasele și demarcajul', 'aruncarea la coș', 'săritura'], corect: 'pasele și demarcajul', bine: 'Bravo! Fără demarcaj nu ai cui să pasezi, iar fără pase precise mingea ajunge la adversari.', rau: 'La Zece pase exersăm pasele și demarcajul: colegii aleargă în locuri libere ca să primească mingea.' } },
  { c: 'B', poza: 'arata', t: 'Cele trei jocuri seamănă, dar au reguli diferite. La baschet jucăm cu mâinile și aruncăm la coș. La fotbal jucăm cu picioarele și tragem la poartă. La handbal jucăm cu mâinile și aruncăm la poartă.', s: { obiecte: SPORTURI } },
  { c: 'B', poza: 'arata', t: 'La minibaschet, pe teren sunt câte cinci jucători din fiecare echipă. Coșul din joc valorează două puncte, iar aruncarea liberă un punct. Greșeli sunt pașii, adică mai mult de doi pași cu mingea în mâini, dublul dribling și faultul.', s: { obiecte: BASCHET } },
  { c: 'B', q: { text: 'Ai fost împins în timp ce aruncai la coș, iar mingea nu a intrat. Ce primești?', var: ['aruncări libere', 'lovitură de colț', 'nimic'], corect: 'aruncări libere', bine: 'Corect! Faultul la aruncare se plătește cu aruncări libere, fiecare valorând un punct.', rau: 'Când ești faultat în timp ce arunci la coș, primești aruncări libere. Fiecare reușită valorează un punct.' }, s: { obiecte: cu(BASCHET, ['b2', 'b5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La minifotbal, doar portarul atinge mingea cu mâna, și numai în suprafața lui de pedeapsă. Dacă un jucător de câmp atinge mingea cu mâna, e henț, iar adversarii primesc lovitură liberă. Hențul în propria suprafață de pedeapsă aduce penalti.', s: { obiecte: cu(FOTBAL, ['f1', 'f2', 'f3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un apărător atinge mingea cu mâna în propria suprafață de pedeapsă. Ce urmează?', var: ['penalti', 'aut', 'lovitură de la poartă'], corect: 'penalti', bine: 'Corect! Hențul în propria suprafață de pedeapsă se pedepsește cu penalti.', rau: 'Hențul unui apărător în propria suprafață de pedeapsă înseamnă penalti pentru adversari.' } },
  { c: 'B', poza: 'arata', t: 'Când mingea iese peste linia laterală, e aut. O repune echipa care nu a atins-o ultima, cu ambele mâini, de deasupra capului, cu ambele picioare pe sol. Peste linia porții, pe lângă poartă, se dă corner sau lovitură de la poartă.', s: { obiecte: cu(FOTBAL, 'f4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La minihandbal, în zona din fața porții intră doar portarul. Cu mingea în mână faci cel mult trei pași și o ții cel mult trei secunde. Poți dribla, dar nu ai voie la dublu dribling și nu ai voie să smulgi mingea din mâna adversarului.', s: { obiecte: HANDBAL } },
  { c: 'B', q: { text: 'La handbal, cât timp poți ține mingea în mână fără să pasezi, să arunci sau să driblezi?', var: ['cel mult trei secunde', 'cât vreau', 'un minut'], corect: 'cel mult trei secunde', bine: 'Bravo! Trei pași și trei secunde: așa jocul rămâne rapid.', rau: 'La handbal ții mingea în mână cel mult trei secunde, apoi pasezi, arunci sau driblezi.' }, s: { obiecte: cu(HANDBAL, 'h3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Ești în atac la minihandbal. Ai pasat unui coleg, dar un apărător stă chiar lângă tine. Spune-mi ce faci.', s: { obiecte: [{ k: 'eu', e: '🧍', m: 80, l: 'eu', x: 180, y: 170 }, { k: 'ap', e: '🛡️', m: 70, l: 'apărătorul', x: 260, y: 170 }, { k: 'col', e: '🤾', m: 80, l: 'colegul cu mingea', x: 470, y: 170 }], creta: ['atac: am pasat, sunt marcat'], cretaY: 40 } },
  { c: 'C', poza: 'gandeste', t: 'Rămân pe loc și mă uit ce face colegul cu mingea.' },
  { c: 'B', poza: 'arata', t: 'Așa apărătorul te ține ușor. Aplici dau și plec: alergi într-un loc liber, departe de apărătorul tău și mai aproape de poartă. Apoi ceri mingea cu brațul ridicat.', s: { obiecte: [{ k: 'eu', e: '🏃', m: 80, l: 'eu, liber', x: 470, y: 90 }, { k: 'ap', e: '🛡️', m: 70, l: 'apărătorul', x: 260, y: 170 }, { k: 'col', e: '🤾', m: 80, l: 'colegul cu mingea', x: 470, y: 250 }], creta: [] } },
  { c: 'B', q: { text: 'Echipa ta tocmai a pierdut mingea. Ce faci imediat?', var: ['mă întorc în apărare', 'mă opresc supărat', 'aștept la poarta lor'], corect: 'mă întorc în apărare', bine: 'Corect! Trecerea rapidă în apărare oprește contraatacul adversarilor.', rau: 'Când pierdem mingea, toată echipa se întoarce imediat în apărare, ca să nu primim gol ușor.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un adversar driblează spre coș și e mai rapid, pot să-l trag de tricou?' },
  { c: 'B', poza: 'arata', t: 'Nu, asta e fault. În apărare îi închidem drumul cu corpul, din față, cu pași adăugați. Brațele le ținem sus sau lateral, nu îl ținem și nu îl împingem.', s: { obiecte: cu(APARARE, ['d1', 'd2', 'd3'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele jocurilor cu mingea. Le fac și jucătorii mari, așa că merită să le recunoaștem.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Când toți aleargă după minge, se face grămadă, iar restul terenului rămâne gol. Nimeni nu mai are cui să paseze. Fiecare ocupă alt loc, iar mingea circulă.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul fluieră pași, dar tu crezi că nu ai greșit. Ce faci?', var: ['accept decizia', 'mă cert cu el', 'părăsesc terenul'], corect: 'accept decizia', bine: 'Bravo! Acceptăm decizia arbitrului și jucăm mai departe. Asta înseamnă fair-play.', rau: 'Decizia arbitrului se acceptă, chiar dacă nu ne place. Cearta oprește jocul și strică atmosfera.' }, s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg sau un adversar cade, oprim jocul și îl ajutăm să se ridice. Dacă te lovești sau te doare ceva, ieși de pe teren și îi spui profesorului. În pauze bem apă.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În clasă jucăm o variantă simplificată: echipe de câte cinci, minge moale și terenul mai mic. Ca toți să joace, golul se acordă doar dacă toți jucătorii echipei au atins mingea în acel atac. Aceasta este o regulă a clasei, nu una oficială.', s: { obiecte: [{ k: 'v1', e: '🟡', m: 70, l: 'minge moale', x: 120, y: 170 }, { k: 'v2', e: '🖐️', m: 70, l: 'echipe de câte cinci', x: 312, y: 170 }, { k: 'v3', e: '✅', m: 70, l: 'toți ating mingea', x: 504, y: 170 }], creta: ['varianta simplificată pentru clasă'], cretaY: 40 } },
  { c: 'B', q: { text: 'De ce cerem în clasă ca toți să atingă mingea înainte de gol?', var: ['ca să joace toți', 'ca să dureze mult', 'ca să fie greu'], corect: 'ca să joace toți', bine: 'Corect! Așa fiecare primește mingea și jocul devine al întregii echipe.', rau: 'Regula clasei face ca fiecare copil să primească mingea, nu doar cei mai rapizi.' } },
  { c: 'B', poza: 'arata', t: 'Acasă exersezi driblingul pe loc, cu dreapta și cu stânga, pe o podea fără obiecte. Poți urmări un meci cu familia și să explici ce greșeli fluieră arbitrul. Așa înveți regulile.', s: { obiecte: [{ k: 'casa', e: '🏀', m: 90, l: 'dribling pe loc', x: 200, y: 170 }, { k: 'tv', e: '📺', m: 90, l: 'urmăresc un meci', x: 430, y: 170 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Diseară mă uit la un meci de handbal și număr de câte ori arbitrul fluieră pași!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce face o echipă bună și care sunt regulile de bază.', s: { obiecte: [], card: { titlu: '⭐ Atac, apărare, reguli', randuri: ['Atac: mă demarc, dau și plec, ocupăm terenul', 'Apărare: om la om sau în zonă, fără să împing', 'Baschet: coșul 2 puncte, aruncarea liberă 1 punct', 'Fotbal: henț în suprafața proprie înseamnă penalti', 'Handbal: zona e a portarului, 3 pași, 3 secunde'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În atac ne demarcăm, în apărare stăm între adversar și poarta noastră. La baschet coșul valorează două puncte, iar aruncarea liberă unul. La fotbal doar portarul prinde cu mâna. La handbal facem cel mult trei pași și ținem mingea cel mult trei secunde.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Echipa care are mingea...', null, 'atacă', ['apără', 'se odihnește'], 'Echipa care are mingea atacă, iar cealaltă apără.'),
    b('Cât valorează o aruncare liberă reușită la baschet?', null, 'un punct', ['două puncte', 'trei puncte'], 'Aruncarea liberă valorează un punct, iar coșul din joc două puncte.'),
    b('La minifotbal, cine poate atinge mingea cu mâna?', null, 'portarul', ['căpitanul', 'oricine'], 'Doar portarul, și numai în suprafața lui de pedeapsă.'),
    // mediu
    e('Fiecare urmărește un anumit adversar. Ce apărare este?', null, 'om la om', ['în zonă', 'atac'], 'La apărarea om la om, fiecare marchează un adversar.'),
    e('Cum repui mingea din aut la fotbal?', null, 'cu mâinile, de deasupra capului', ['cu piciorul, din mers', 'cu o mână'], 'Din aut repunem cu ambele mâini, de deasupra capului, cu ambele picioare pe sol.'),
    e('La handbal, ce nu ai voie să faci cu mingea adversarului?', null, 'să o smulgi din mâna lui', ['să o interceptezi', 'să o blochezi'], 'Poți intercepta o pasă sau bloca o aruncare, dar nu smulgi mingea din mâna adversarului.'),
    // de gândire
    e('Ai pasat și un apărător stă lângă tine. Ce faci?', null, 'alerg într-un loc liber', ['rămân pe loc', 'îl împing'], 'Aplici dau și plec: alergi într-un loc liber, departe de apărător, și ceri mingea.'),
    e('Toată echipa aleargă după minge, iar terenul e gol. Ce sfat dai?', null, 'ocupăm locuri diferite', ['alergăm mai repede', 'nu mai pasăm'], 'Ne răspândim pe teren, ca să avem cui pasa. Grămada blochează jocul.'),
  ];
}
