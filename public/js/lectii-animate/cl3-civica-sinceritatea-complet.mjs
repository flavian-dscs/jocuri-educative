// Educație civică, clasa a III-a (varianta Completă): Sinceritatea opusă nesincerității – definiția sincerității;
// fețele nesincerității: minciuna, jumătatea de adevăr, exagerarea, lingușirea, prefăcătoria; minciuna față de
// greșeală și față de fantezie (povestea spusă deschis); adevărul deschide o înțelegere, minciuna strică încrederea;
// exersăm: sortăm întâmplări, adevărul cu blândețe (fularul bunicii), sinceritatea față de mine („n-am înțeles”);
// capcanele: „sunt doar sincer” ca scuză pentru jignire (tăcerea nu e minciună), lingușirea, promisiunea care nu
// poate fi ținută; aplicăm: jocul cinstit la meciul de handbal. Întâmplări originale: „Temele Laviniei” și „Mingea
// lui Ștefan”, de Bali. Profesor: Bali.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-sinceritatea-complet', baza: 'cl3-civica-sinceritatea', titlu: 'Sinceritatea opusă nesincerității', icon: '🪞', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-sinceritatea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const LAVINIA = [
  { k: 'lav', e: '👧', l: 'Lavinia', x: 120, y: 120, m: 100 },
  { k: 'role', e: '🛼', l: 'prietenele o cheamă', x: 120, y: 290, m: 70 },
  et('l1', 'Mama: Ți-ai făcut temele?', 410, 80, '#bfdbfe', 20),
  et('l2', 'Lavinia: Da!', 410, 145, '#fecaca', 22),
];
const LAVINIA2 = [
  ...LAVINIA,
  et('l3', 'română: făcută ✔', 410, 240, '#bbf7d0', 20),
  et('l4', 'matematică: neîncepută ✘', 410, 305, '#fecaca', 20),
];
const DEF = [
  { k: 'oglinda', e: '🪞', x: 312, y: 90, m: 100 },
  et('d0', 'Sinceritatea:', 312, 195, '#bbf7d0', 24),
  ...coloanaCuv([['d1', 'spun adevărul'], ['d2', 'nu ascund ce e important'], ['d3', 'mă port la fel cum gândesc']], 255, { m: 19, bg: '#f0fdf4' }, 50),
];
const FETE = [
  et('ft', 'Fețele nesincerității', 312, 40, '#fecaca', 24),
  ...coloanaCuv([['f1', '🤥 minciuna: știu că nu e adevărat'], ['f2', '🌗 jumătatea de adevăr: spun doar ce-mi convine'], ['f3', '🎈 exagerarea: umflu lucrurile']], 105, { m: 17, bg: '#fee2e2' }, 52),
];
const FETE2 = [
  ...FETE,
  ...coloanaCuv([['f4', '🍬 lingușirea: laud ca să primesc ceva'], ['f5', '🎭 prefăcătoria: par altfel decât sunt']], 261, { m: 17, bg: '#fee2e2' }, 52),
  et('fc', 'Celălalt ajunge să creadă ce nu e adevărat.', 312, 375, '#f8fafc', 16),
];
const GRESEALA = [
  et('gt', 'GREȘEALA', 165, 50, '#bfdbfe', 24),
  et('mt', 'MINCIUNA', 459, 50, '#fecaca', 24),
  { k: 'ge', e: '🤔', x: 165, y: 150, m: 80 },
  { k: 'me', e: '🤥', x: 459, y: 150, m: 80 },
  et('g1', 'cred că e adevărat', 165, 250, '#eff6ff', 19),
  et('m1', 'știu că nu e adevărat', 459, 250, '#fee2e2', 19),
  et('g2', 'nu vreau să păcălesc', 165, 315, '#eff6ff', 19),
  et('m2', 'vreau să păcălesc', 459, 315, '#fee2e2', 19),
];
const FANTEZIE = [
  { k: 'dragon', e: '🐉', x: 220, y: 120, m: 110 },
  { k: 'cada', e: '🛁', x: 400, y: 140, m: 90 },
  et('fz', 'Fantezia: toți știu că e inventată.', 312, 270, '#bbf7d0', 21),
  et('fz2', 'Nu păcălește pe nimeni.', 312, 335, '#f0fdf4', 20),
];
const SEARA = [
  { k: 'caiet', e: '📓', x: 312, y: 95, m: 100 },
  et('e1', 'Seara: problemele, în grabă.', 312, 195, '#fee2e2', 20),
  et('e2', 'Nu mă supără că ai vrut afară.', 312, 260, '#bfdbfe', 20),
  et('e3', 'Mă supără că nu mi-ai spus.', 312, 320, '#bfdbfe', 20),
];
const ADEVAR = [
  { k: 'lav', e: '👧', l: 'Lavinia', x: 312, y: 95, m: 100 },
  et('a1', 'Am făcut româna, mai am matematica.', 312, 220, '#bbf7d0', 20),
  et('a2', 'Pot să ies o oră și apoi o termin?', 312, 285, '#bbf7d0', 20),
  et('a3', 'adevărul deschide o înțelegere', 312, 350, '#fde68a', 19),
];
const SORT = [
  et('st', 'Minciună, greșeală sau fantezie?', 312, 40, '#bfdbfe', 22),
  ...coloanaCuv([['p1', 'Tea spune că a citit cartea, dar n-a deschis-o.'], ['p2', 'Octav crede că păianjenul e insectă și spune asta.'], ['p3', 'Medeea povestește că pisica ei vorbește franceza.']], 125, { m: 16, bg: '#f8fafc' }, 85),
];
const SORT_CORECT = [
  ...SORT.map((o) => (o.k === 'p1' ? { ...o, bg: '#fecaca' } : o.k === 'p2' ? { ...o, bg: '#bfdbfe', lumina: true } : o.k === 'p3' ? { ...o, bg: '#bbf7d0' } : o)),
];
const FULAR = [
  { k: 'bunica', e: '👵', x: 165, y: 120, m: 100 },
  { k: 'fular', e: '🧣', l: 'portocaliu', x: 459, y: 120, m: 100 },
  et('b1', 'Îți place?', 312, 260, '#bfdbfe', 24),
];
const FULAR2 = [
  ...FULAR,
  et('b2', 'Cel mai frumos fular din lume!', 312, 330, '#fecaca', 19),
];
const FULAR3 = [
  ...cu(FULAR2, 'b2', { tai: true, y: 240 }).filter((o) => o.k !== 'b1'),
  et('b3', 'E tare moale, bunico! Mi-l pun la sanie.', 312, 320, '#bbf7d0', 19),
];
const INTELES = [
  { k: 'intel', e: '🙋', x: 312, y: 100, m: 110 },
  et('i1', 'Ați înțeles?', 312, 220, '#bfdbfe', 22),
  et('i2', 'N-am înțeles partea a doua.', 312, 290, '#bbf7d0', 21),
];
const CRUD = [
  et('c1', 'Sincer, ai o tunsoare caraghioasă!', 312, 90, '#fecaca', 21),
  et('c2', 'Sinceritatea nu e o scuză pentru jigniri.', 312, 190, '#fde68a', 20),
  et('c3', 'Nu m-a întrebat nimeni? Pot să tac.', 312, 260, '#bbf7d0', 20),
  et('c4', 'Tăcerea nu e minciună.', 312, 325, '#bbf7d0', 21),
];
const LINGUSIRE = [
  { k: 'bomboana', e: '🍬', x: 312, y: 95, m: 100 },
  et('n1', 'Ce geacă frumoasă ai!', 312, 200, '#fee2e2', 21),
  et('n2', 'Îmi dai și mie din ciocolata ta?', 312, 260, '#fee2e2', 21),
  et('n3', 'O laudă sinceră nu cere nimic înapoi.', 312, 335, '#bbf7d0', 20),
];
const PROMISIUNE = [
  et('pr1', 'Jur că nu mai greșesc niciodată!', 312, 90, '#fecaca', 21),
  et('pr2', 'O să încerc să verific de două ori.', 312, 180, '#bbf7d0', 21),
  et('pr3', 'Promit doar ce pot face.', 312, 280, '#fde68a', 22),
];
const MECI = [
  { k: 'hand', e: '🤾', x: 120, y: 140, m: 110 },
  et('sc', '5 – 5', 120, 290, '#f8fafc', 30),
  et('h1', 'Mingea îl atinge pe Ștefan', 410, 70, '#f8fafc', 18),
  et('h2', 'și iese afară.', 410, 125, '#f8fafc', 18),
  et('h3', 'Profesorul n-a văzut.', 410, 195, '#bfdbfe', 19),
  et('h4', 'Colegii: Taci, e mingea noastră!', 410, 275, '#fecaca', 17),
];
const CINSTIT = [
  { k: 'hand', e: '🤾', x: 120, y: 140, m: 110 },
  et('sc', '5 – 6', 120, 290, '#f8fafc', 30),
  et('j1', 'Ștefan: Mingea m-a atins pe mine.', 410, 80, '#bbf7d0', 17),
  et('j2', 'Joc cinstit.', 410, 160, '#fde68a', 24),
  et('j3', 'Data viitoare, toți îl cred pe cuvânt.', 410, 250, '#bbf7d0', 16),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre sinceritate și despre nesinceritate, care are mai multe fețe decât crezi. Ascultă ce i s-a întâmplat Laviniei.', s: { obiecte: [{ k: 'oglinda', e: '🪞', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Lavinia tocmai venise de la școală, când prietenele au strigat-o din curte să iasă cu rolele. Mama a întrebat-o: Ți-ai făcut temele? Lavinia a răspuns repede: Da!', s: { obiecte: LAVINIA } },
  { c: 'B', poza: 'arata', t: 'Avea făcută tema la română. La matematică nici nu deschisese caietul.', s: { obiecte: LAVINIA2 } },
  { c: 'C', poza: 'gandeste', t: 'Păi a făcut o parte din teme. Nu a mințit chiar de tot.' },
  { c: 'B', poza: 'arata', t: 'Bună observație. Lavinia a spus o jumătate de adevăr. Azi aflăm de ce și asta e nesinceritate, cum deosebim minciuna de o greșeală sau de o poveste și cum spunem adevărul fără să rănim.', s: { obiecte: cu(LAVINIA2, 'l2', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Sinceritatea înseamnă să spui adevărul, să nu ascunzi ce e important și să te porți la fel cum gândești. Pe un om sincer îl poți crede pe cuvânt.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Nesinceritatea are mai multe fețe. Minciuna: spui ceva ce știi că nu e adevărat. Jumătatea de adevăr: spui doar partea care îți convine. Exagerarea: umfli lucrurile ca să obții ceva.', s: { obiecte: FETE } },
  { c: 'B', poza: 'arata', t: 'Mai sunt lingușirea, adică lauda falsă făcută ca să primești ceva, și prefăcătoria, adică să pari altfel decât ești. Toate au ceva comun: celălalt ajunge să creadă ce nu e adevărat.', s: { obiecte: FETE2 } },
  { c: 'B', q: { text: 'Lavinia a spus că și-a făcut temele, dar avea doar o parte. Ce fel de nesinceritate este?', var: ['jumătate de adevăr', 'exagerare', 'lingușire'], corect: 'jumătate de adevăr', bine: 'Corect! A spus doar partea care îi convenea și a ascuns partea importantă.', rau: 'Lavinia nu a umflat lucrurile și nu a lăudat pe nimeni. A spus doar partea care îi convenea: o jumătate de adevăr.' }, s: { obiecte: cu(FETE2, 'f2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atenție, nu orice lucru neadevărat e o minciună. Ianis a spus la oră că balena e un pește. Așa credea el. Asta e o greșeală. Minciuna e atunci când știi adevărul și spui altceva, ca să-l păcălești pe celălalt.', s: { obiecte: GRESEALA } },
  { c: 'B', poza: 'arata', t: 'Nici o poveste inventată nu e minciună, dacă toți știu că e inventată. Dacă spui că dragonul tău doarme în cada de baie, toată lumea zâmbește. Fantezia spusă deschis nu păcălește pe nimeni.', s: { obiecte: FANTEZIE } },
  { c: 'B', q: { text: 'Ianis a spus că Luna e mai mare decât Pământul. Așa credea el. Ce este asta?', var: ['o greșeală', 'o minciună', 'o lingușire'], corect: 'o greșeală', bine: 'Corect! Ianis nu a vrut să păcălească pe nimeni. A greșit, iar acum află adevărul: Luna e mult mai mică decât Pământul.', rau: 'Minciuna înseamnă să știi adevărul și să spui altceva. Ianis chiar credea ce a spus, deci e o greșeală.' }, s: { obiecte: cu(GRESEALA, ['g1', 'g2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Să vedem ce a urmat la Lavinia. Seara târziu, obosită, a făcut problemele în grabă. A doua zi le avea greșite, iar mama a văzut caietul. I-a spus: Nu mă supără că ai vrut afară. Mă supără că nu mi-ai spus.', s: { obiecte: SEARA } },
  { c: 'C', poza: 'gandeste', t: 'Și ce trebuia să spună Lavinia?' },
  { c: 'B', poza: 'arata', t: 'Ceva de felul acesta: Am făcut româna, mai am matematica. Pot să ies o oră și apoi o termin? Când spui adevărul, poți căuta o înțelegere. Când minți, pierzi și înțelegerea, și încrederea.', s: { obiecte: ADEVAR } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm împreună. Pe tablă sunt trei întâmplări. Spune-mi pentru fiecare: e minciună, greșeală sau fantezie?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Tea a mințit. Octav a spus ceva greșit, deci tot minciună. Iar Medeea doar se joacă, e fantezie.' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate la Tea și la Medeea. Dar Octav nu a mințit: el chiar crede că păianjenul e insectă. E o greșeală. Păianjenul are opt picioare, iar insectele au șase, deci nu e insectă.', s: { obiecte: SORT_CORECT } },
  { c: 'B', q: { text: 'Cezar le spune părinților: Toți copiii din clasă au telefon, numai eu nu! De fapt, au doar câțiva. Ce face Cezar?', var: ['exagerează', 'spune adevărul', 'glumește'], corect: 'exagerează', bine: 'Corect! Cezar umflă lucrurile ca să primească un telefon. Exagerarea care vrea să obțină ceva e nesinceritate.', rau: 'Doar câțiva copii au telefon, nu toți. Cezar umflă lucrurile ca să obțină ceva, adică exagerează.' }, s: { obiecte: cu(FETE2, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum ceva mai greu: adevărul spus cu blândețe. Bunica ți-a tricotat un fular portocaliu, iar ție nu-ți place deloc portocaliul. Ea te întreabă: Îți place?', s: { obiecte: FULAR } },
  { c: 'C', poza: 'gandeste', t: 'Îi spun că e cel mai frumos fular din lume.', s: { obiecte: FULAR2 } },
  { c: 'B', poza: 'arata', t: 'E o vorbă caldă, dar nu e adevărată. Caută ce e adevărat: că e moale, că ține de cald, că l-a făcut pentru tine. De exemplu: E tare moale, bunico! Mi-l pun la sanie. Așa spui adevărul și nu o rănești.', s: { obiecte: FULAR3 } },
  { c: 'B', q: { text: 'Prietenul tău a cântat la serbare și a greșit două note. Te întreabă cum a fost. Ce spui?', var: ['mi-a plăcut refrenul tău', 'ai fost perfect', 'ai greșit tot'], corect: 'mi-a plăcut refrenul tău', bine: 'Bravo! Ai spus ceva adevărat și l-ai încurajat. Dacă te întreabă, îi poți spune și unde să mai exerseze.', rau: 'Perfect nu e adevărat, iar ai greșit tot îl rănește și nici nu e adevărat. Spui ce ți-a plăcut cu adevărat.' } },
  { c: 'B', poza: 'arata', t: 'Sinceritatea începe cu tine. Dacă doamna întreabă: Ați înțeles? și tu dai din cap că da, deși nu ai înțeles, ascunzi adevărul. Iar cel care pierde cel mai mult ești chiar tu. Să spui n-am înțeles e primul pas spre a înțelege.', s: { obiecte: INTELES } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: sincer înseamnă să spun tot ce-mi trece prin cap. Nu! Sinceritatea nu e o scuză pentru jigniri. Dacă nu te-a întrebat nimeni și vorba ta doar ar răni, poți să taci. Tăcerea nu e minciună.', s: { obiecte: CRUD } },
  { c: 'B', q: { text: 'Bogdan râde de ochelarii unui coleg și apoi spune: Eu doar sunt sincer! Are dreptate?', var: ['nu, l-a jignit', 'da, a fost sincer', 'da, e o glumă'], corect: 'nu, l-a jignit', bine: 'Corect! Sinceritatea nu înseamnă să rănești. Bogdan s-a ascuns în spatele unui cuvânt frumos.', rau: 'Nimeni nu l-a întrebat pe Bogdan, iar vorba lui doar a rănit. Asta e jignire, nu sinceritate.' }, s: { obiecte: cu(CRUD, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: lingușirea. Sună ca o laudă, dar ascunde o cerere. Ce geacă frumoasă ai! Îmi dai și mie din ciocolata ta? O laudă sinceră nu cere nimic înapoi.', s: { obiecte: LINGUSIRE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: promisiunea pe care știi că n-o poți ține. Jur că nu mai greșesc niciodată! nu e o promisiune sinceră, pentru că oricine mai greșește. Mai sincer e: O să încerc să verific de două ori.', s: { obiecte: PROMISIUNE } },
  { c: 'B', q: { text: 'Ai uitat iar să-ți hrănești peștișorul. Care promisiune este sinceră?', var: ['pun o alarmă zilnic', 'nu mai uit niciodată', 'jur pe orice'], corect: 'pun o alarmă zilnic', bine: 'Bravo! E o promisiune pe care chiar o poți ține și care te ajută să nu mai uiți.', rau: 'Niciodată și jur pe orice sună mare, dar nu se pot ține. Sincer e să promiți ceva ce poți face: o alarmă zilnică.' }, s: { obiecte: cu(PROMISIUNE, 'pr3', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm, pe terenul de sport. Meci de handbal, scor cinci la cinci, ultimul minut. Mingea l-a atins pe Ștefan și a ieșit afară. Domnul profesor n-a văzut și a dat mingea echipei lui Ștefan. Colegii i-au șoptit: Taci, e mingea noastră!', s: { obiecte: MECI } },
  { c: 'B', q: { text: 'Ce face un jucător sincer în locul lui Ștefan?', var: ['spune că a atins-o', 'tace și profită', 'se ceartă cu profesorul'], corect: 'spune că a atins-o', bine: 'Corect! Un joc e frumos doar dacă e cinstit. Ștefan spune adevărul, chiar dacă îl costă.', rau: 'Tăcerea ar fi o păcăleală, chiar dacă nu l-a văzut nimeni. Jucătorul sincer spune că mingea l-a atins.' }, s: { obiecte: cu(MECI, 'h4', { tai: true }) } },
  { c: 'B', poza: 'arata', t: 'Ștefan a spus. Echipa lui a pierdut la un gol, iar unii colegi au bombănit. Domnul profesor a spus: Asta înseamnă joc cinstit. La meciul următor, când Ștefan a spus că o minge a fost afară, toți l-au crezut pe cuvânt.', s: { obiecte: CINSTIT } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: spun adevărul întreg, cu blândețe, chiar și când mă costă un gol.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată pe scurt ce am aflat despre sinceritate.', s: { obiecte: [], card: { titlu: '⭐ Sinceritatea', randuri: ['Spun adevărul și nu ascund ce e important.', 'Nesinceritatea: minciuna, jumătatea de adevăr, exagerarea, lingușirea, prefăcătoria.', 'O greșeală sau o poveste spusă deschis nu sunt minciuni.', 'Spun adevărul cu blândețe, iar tăcerea nu e minciună.', 'Promit doar ce pot face și joc cinstit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sinceritatea înseamnă să spui adevărul întreg, cu blândețe. Nesinceritatea îl face pe celălalt să creadă ce nu e adevărat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce este sinceritatea?', null, 'să spui adevărul', ['să taci mereu', 'să te lauzi']),
    b('Ai uitat să uzi florile. Mama te întreabă. Ce spui?', null, 'adevărul: am uitat', ['că le-a udat fratele', 'că nu aveau nevoie'], 'Spui adevărul, chiar și când ai uitat ceva. Apoi le uzi.'),
    b('O poveste cu un dragon care vorbește, spusă ca poveste, este...', null, 'fantezie', ['minciună', 'înșelătorie'], 'Fantezia spusă deschis nu păcălește pe nimeni, pentru că toți știu că e inventată.'),
    // mediu
    e('Spui doar partea din adevăr care îți convine. Cum se numește?', null, 'jumătate de adevăr', ['fantezie', 'greșeală'], 'Jumătatea de adevăr ascunde partea importantă. E tot o nesinceritate.'),
    e('Tea a învățat o oră, dar spune: Am învățat zece ore! Ce face Tea?', null, 'exagerează', ['glumește', 'greșește'], 'Exagerarea umflă lucrurile ca să pară altfel decât sunt.'),
    e('Prietena ta are o tunsoare nouă care nu-ți place. Nu te întreabă nimic. Ce faci?', null, 'nu spun nimic', ['spun că e urâtă', 'râd de ea'], 'Sinceritatea nu e o scuză pentru jigniri. Tăcerea nu e minciună.'),
    // de gândire
    e('Sami îl laudă pe Cezar doar când vrea ceva de la el. Cum se numește asta?', null, 'lingușire', ['modestie', 'sinceritate'], 'Lingușirea este lauda falsă, făcută ca să primești ceva.'),
    e('Bunicul credea că o să plouă, dar a fost soare. Ce a spus bunicul?', null, 'o greșeală', ['o minciună', 'o exagerare'], 'Minciuna înseamnă să știi adevărul și să spui altceva. Cine crede ce spune doar greșește.'),
  ];
}
