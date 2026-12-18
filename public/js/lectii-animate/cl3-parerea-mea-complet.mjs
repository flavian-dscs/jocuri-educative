// Limba și literatura română, clasa a III-a (varianta Completă): acordul și dezacordul față de acțiunile și
// atitudinile personajelor – faptul (din text) și părerea (a noastră); fapta și atitudinea; judecăm fapta, nu
// persoana; părerea cu trei părți: părerea, motivul (pentru că) și dovada din text, adică argumentul; acordul
// parțial, cu „dar”; ne punem în locul personajului; capcane: motivul inventat, motivul fără legătură, părerea
// fără motiv, schimbarea părerii doar ca să fim ca ceilalți; aplicăm pe o întâmplare nouă.
// Varianta De bază: cl3-parerea-mea. Texte originale: „Desenul pentru concurs” și „Băiatul de pe bancă”, de Bipo.
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-parerea-mea-complet', baza: 'cl3-parerea-mea', titlu: 'Sunt de acord sau nu? Părerea despre fapte', icon: '⚖️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-parerea-mea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Desenul pentru concurs', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Ilinca a vărsat din greșeală apă pe desenul Sarei.'],
    ['r1', 'Sara a început să plângă: desenul era pentru concurs.'],
    ['r2', 'Ilinca a spus repede: Nu eu, s-a răsturnat singur paharul!'],
    ['r3', 'Apoi a văzut-o pe Sara tristă și s-a rușinat.'],
    ['r4', 'A recunoscut greșeala și și-a cerut iertare.'],
    ['r5', 'În pauză, au desenat împreună un desen nou.'],
  ], 85, { m: 17 }, 52),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const FAPT = [
  { k: 'ft', w: 'FAPTUL: ce s-a întâmplat în text', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 60 },
  { k: 'fe', w: 'Ilinca a vărsat apă pe desen.', m: 20, x: 312, y: 115 },
  { k: 'pt', w: 'PĂREREA: ce credem noi', box: true, bg: '#fde68a', m: 22, x: 312, y: 215 },
  { k: 'pe', w: 'Cred că trebuia să spună adevărul de la început.', m: 20, x: 312, y: 270 },
];
const ACORD = [
  { k: 'a1', e: '👍', x: 150, y: 90, m: 80 },
  { k: 'a2', e: '👎', x: 474, y: 90, m: 80 },
  { k: 'a3', w: 'ACORD', box: true, bg: '#bbf7d0', m: 26, x: 150, y: 190 },
  { k: 'a4', w: 'DEZACORD', box: true, bg: '#fecaca', m: 26, x: 474, y: 190 },
  { k: 'a5', w: 'Sunt de acord cu…', m: 19, x: 150, y: 260 },
  { k: 'a6', w: 'Nu sunt de acord cu…', m: 19, x: 474, y: 260 },
  { k: 'a7', w: '…pentru că…', box: true, m: 22, x: 312, y: 340 },
];
const FA = [
  { k: 'f1', w: 'FAPTA: ce face personajul', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 70 },
  { k: 'f2', w: 'a dat vina pe pahar • și-a cerut iertare', m: 19, x: 312, y: 125 },
  { k: 'f3', w: 'ATITUDINEA: cum se poartă', box: true, bg: '#e9d5ff', m: 22, x: 312, y: 225 },
  { k: 'f4', w: 'cu grijă • cu nepăsare • cu curaj • cu rușine', m: 19, x: 312, y: 280 },
];
const ARG = coloanaCuv([
  ['g1', 'Părerea: Nu sunt de acord cu Ilinca,'],
  ['g2', 'Motivul: pentru că a dat vina pe pahar.'],
  ['g3', 'Dovada din text: Nu eu, s-a răsturnat singur!'],
], 80, { m: 20 }, 90);
const PARTIAL = [
  { k: 'h0', w: 'Acord parțial: doar în parte', box: true, bg: '#fde68a', m: 24, x: 312, y: 50 },
  { k: 'h1', e: '👎', x: 110, y: 150, m: 60 },
  { k: 'h2', w: 'a dat vina pe pahar', box: true, bg: '#fecaca', m: 20, x: 360, y: 150 },
  { k: 'h3', w: 'DAR', m: 28, x: 312, y: 225, c: '#fde68a' },
  { k: 'h4', e: '👍', x: 110, y: 300, m: 60 },
  { k: 'h5', w: 'și-a cerut iertare și a ajutat-o', box: true, bg: '#bbf7d0', m: 20, x: 360, y: 300 },
];
const BANCA = [
  { k: 'titlu', w: 'Băiatul de pe bancă', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['m0', 'La un meci în parc, Mihai era căpitanul echipei.'],
    ['m1', 'Dan, un băiat nou în cartier, a întrebat dacă poate juca.'],
    ['m2', 'Mihai a răspuns: Nu mai avem loc, stai pe bancă!'],
    ['m3', 'La pauză, Mihai a văzut că Dan stă singur și trist.'],
    ['m4', 'L-a chemat în echipă și i-a pasat primul mingea.'],
  ], 100, { m: 17 }, 60),
];
const banca = (chei) => cu(BANCA, chei, { lumina: true, bg: '#fde68a' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când citim o poveste, nu aflăm doar ce s-a întâmplat. Ne întrebăm și dacă personajul a făcut bine. Azi învățăm să spunem dacă suntem de acord sau nu, cu motive bune.' },
  { c: 'C', poza: 'gandeste', t: 'Eu am mereu o părere, dar nu știu mereu să spun de ce.' },
  { c: 'B', poza: 'arata', t: 'Asta exersăm azi. Ascultă o întâmplare scrisă de mine, Desenul pentru concurs. Ilinca a vărsat din greșeală apă pe desenul Sarei. Sara a început să plângă: desenul era pentru concurs.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Ilinca a spus repede: Nu eu, s-a răsturnat singur paharul! Apoi a văzut-o pe Sara tristă și s-a rușinat. A recunoscut greșeala și și-a cerut iertare. În pauză, au desenat împreună un desen nou.', s: { obiecte: lumina(['r2', 'r3', 'r4', 'r5']) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, o amintire de anul trecut. Faptul este ce s-a întâmplat în text. Părerea este ce credem noi despre acel fapt. Părerea nu e scrisă în text: o spunem noi.', s: { obiecte: FAPT } },
  { c: 'B', q: { text: '„Sara a început să plângă.” Este fapt sau părere?', rostit: 'Sara a început să plângă. Este fapt sau părere?', var: ['fapt', 'părere'], corect: 'fapt', bine: 'Corect! Așa scrie în text. Nu e ce credem noi, ci ce s-a întâmplat.', rau: 'Așa s-a întâmplat în text, deci este un fapt. O părere ar fi: Cred că Sara avea motiv să fie tristă.' }, s: { obiecte: lumina('r1') } },
  { c: 'B', poza: 'arata', t: 'Când o faptă ni se pare bună, suntem de acord cu ea. Când ni se pare greșită, nu suntem de acord: spunem că avem un dezacord. După fiecare formulă vine pentru că și motivul.', s: { obiecte: ACORD } },
  { c: 'B', poza: 'arata', t: 'La un personaj judecăm două lucruri. Fapta este ce face el: Ilinca a dat vina pe pahar. Atitudinea este felul în care se poartă față de ceva sau de cineva: cu grijă, cu nepăsare, cu curaj.', s: { obiecte: FA } },
  { c: 'B', q: { text: 'Ilinca s-a rușinat și și-a cerut iertare. Ce atitudine arată?', rostit: null, var: ['părere de rău', 'nepăsare', 'furie'], corect: 'părere de rău', bine: 'Bravo! Rușinea și iertarea cerută arată că îi pare rău de ce a făcut.', rau: 'Cine se rușinează și își cere iertare arată părere de rău, nu nepăsare.' }, s: { obiecte: lumina(['r3', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: judecăm fapta sau atitudinea, nu persoana. Spunem: Nu sunt de acord că a dat vina pe pahar. Nu spunem: Ilinca e rea. Oricine greșește și se poate îndrepta, iar Ilinca chiar s-a îndreptat.', s: { obiecte: lumina(['r2', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'O părere puternică are trei părți. Întâi părerea. Apoi motivul, după pentru că. La sfârșit, dovada din text. Motivul sprijinit pe o dovadă se numește argument.', s: { obiecte: ARG } },
  { c: 'B', q: { text: 'Care e dovada din text pentru părerea: Ilinca și-a reparat greșeala?', rostit: null, var: ['au desenat un desen nou', 'Sara a plâns', 'era pentru concurs'], corect: 'au desenat un desen nou', bine: 'Corect! Desenul nou făcut împreună arată că Ilinca a încercat să repare paguba.', rau: 'Căutăm rândul care arată repararea: În pauză, au desenat împreună un desen nou.' }, s: { obiecte: lumina('r5') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Spune-mi părerea ta despre Ilinca, cu un motiv din text.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'gandeste', t: 'Nu sunt de acord cu Ilinca, pentru că e o fată rea.' },
  { c: 'B', poza: 'arata', t: 'Ai spus părerea, dar ai judecat persoana, nu fapta. Și Ilinca n-a făcut un singur lucru: la sfârșit s-a îndreptat. Încearcă din nou, cu faptele și cu dovezi din text.' },
  { c: 'C', poza: 'bucuros', t: 'Nu sunt de acord că a dat vina pe pahar, pentru că nu era adevărat. Dar sunt de acord că și-a cerut iertare și a ajutat-o pe Sara.' },
  { c: 'B', poza: 'bucuros', t: 'Acum e perfect! Când suntem de acord cu o faptă și nu suntem de acord cu alta, avem un acord parțial, adică doar în parte. Cuvântul dar leagă cele două părți.', s: { obiecte: PARTIAL } },
  { c: 'B', q: { text: 'Care părere este un acord parțial?', rostit: null, var: ['A greșit, dar a reparat.', 'A făcut totul bine.', 'Totul a fost rău.'], corect: 'A greșit, dar a reparat.', bine: 'Bravo! O faptă nu ne place, alta ne place, iar dar le leagă.', rau: 'Acordul parțial are două părți legate prin dar: A greșit, dar a reparat.' } },
  { c: 'B', poza: 'arata', t: 'Înainte să judecăm, ne punem în locul personajului. De ce a mințit Ilinca la început? Poate s-a speriat. Asta nu face minciuna bună, dar ne ajută să judecăm cu dreptate.', s: { obiecte: lumina('r2') } },
  { c: 'B', q: { text: 'De ce a mințit, probabil, Ilinca la început?', rostit: null, var: ['s-a speriat', 'voia premiul', 'nu o plăcea pe Sara'], corect: 's-a speriat', bine: 'Așa e! Frica ne face uneori să mințim. Înțelegem de ce, dar tot nu suntem de acord cu minciuna.', rau: 'Textul nu spune că voia premiul sau că n-o plăcea pe Sara. Cel mai probabil, s-a speriat.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: motivul inventat. Dacă spunem că Ilinca voia să câștige ea concursul, nu avem nicio dovadă. Textul nu spune asta, deci motivul nu e bun.', s: { obiecte: [{ k: 'c1', w: 'pentru că voia ea premiul', box: true, bg: '#fecaca', tai: true, m: 24, x: 312, y: 120 }, { k: 'c2', w: 'Nu scrie în text!', m: 24, x: 312, y: 220, c: '#fecaca' }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: motivul fără legătură. Sunt de acord cu Ilinca, pentru că are un nume frumos. Numele n-are nimic de-a face cu fapta! A treia: părerea fără motiv, ca un simplu Nu-mi place.', s: { obiecte: [{ k: 'c1', w: 'pentru că are un nume frumos', box: true, bg: '#fecaca', tai: true, m: 24, x: 312, y: 120 }, { k: 'c2', w: 'Nu-mi place. Și gata.', box: true, bg: '#fecaca', tai: true, m: 24, x: 312, y: 240 }] } },
  { c: 'B', q: { text: 'Care motiv are legătură cu fapta Ilincăi?', rostit: null, var: ['și-a cerut iertare', 'are o rochie verde', 'stă în prima bancă'], corect: 'și-a cerut iertare', bine: 'Corect! Iertarea cerută ține de fapta ei. Rochia și banca nu spun nimic despre faptă.', rau: 'Rochia și banca nu au legătură cu fapta. Motivul bun este: și-a cerut iertare.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ne schimbăm părerea doar ca să fim ca ceilalți. Ne putem schimba părerea, dar numai dacă auzim un argument bun. Când colegul crede altfel, îl ascultăm până la capăt și răspundem politicos.', s: { obiecte: [{ k: 'c1', w: 'Înțeleg ce spui, dar eu cred altfel, pentru că…', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 180 }] } },
  { c: 'B', q: { text: 'Colegul crede altfel și îți dă un argument bun, din text. Ce faci?', rostit: null, var: ['mă gândesc din nou', 'râd de el', 'nu-l ascult'], corect: 'mă gândesc din nou', bine: 'Bravo! Un argument bun merită ascultat. Apoi îți schimbi părerea sau rămâi la ea, cu motivul tău.', rau: 'Ascultăm cu respect. Un argument bun ne face să ne gândim din nou.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să aplicăm pe o întâmplare nouă, Băiatul de pe bancă. La un meci în parc, Mihai era căpitanul echipei. Dan, un băiat nou în cartier, a întrebat dacă poate juca. Mihai a răspuns: Nu mai avem loc, stai pe bancă!', s: { obiecte: banca(['m0', 'm1', 'm2']) } },
  { c: 'B', poza: 'arata', t: 'La pauză, Mihai a văzut că Dan stă singur și trist. L-a chemat în echipă și i-a pasat primul mingea.', s: { obiecte: banca(['m3', 'm4']) } },
  { c: 'B', q: { text: 'Cu ce faptă a lui Mihai nu suntem de acord?', rostit: null, var: ['l-a lăsat pe Dan pe bancă', 'l-a chemat în echipă', 'i-a pasat mingea'], corect: 'l-a lăsat pe Dan pe bancă', bine: 'Corect! Un copil nou trebuie primit cu prietenie, nu lăsat deoparte.', rau: 'Chemarea în echipă și pasa sunt fapte bune. Nu suntem de acord că l-a lăsat pe bancă.' }, s: { obiecte: banca('m2') } },
  { c: 'C', poza: 'bucuros', t: 'Sunt de acord doar în parte cu Mihai. La început l-a lăsat pe Dan pe bancă, dar apoi l-a chemat în echipă și i-a pasat primul mingea.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus părerea, ai dat dovezi din text și ai făcut un acord parțial. Iar întâmplarea ne învață că o greșeală se poate repara și că cei noi trebuie primiți cu prietenie.', s: { obiecte: banca(['m2', 'm4']) } },
  { c: 'B', q: { text: 'Ce atitudine arată Mihai la sfârșit?', rostit: null, var: ['prietenie', 'nepăsare', 'supărare'], corect: 'prietenie', bine: 'Bravo! L-a chemat pe Dan și i-a dat mingea: asta e o atitudine prietenoasă.', rau: 'La sfârșit, Mihai îl cheamă pe Dan în echipă și îi dă mingea. Asta arată prietenie.' }, s: { obiecte: banca('m4') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum spunem dacă suntem de acord.', s: { obiecte: [], card: { titlu: '⭐ Acord și dezacord', randuri: ['Faptul e în text, iar părerea e ce credem noi.', 'Judecăm fapta sau atitudinea, nu persoana.', 'Spunem părerea, apoi pentru că și dovada din text.', 'Putem fi de acord doar în parte, cu dar.', 'Ascultăm alte păreri și ne schimbăm doar la un argument bun.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spunem părerea despre faptă, apoi pentru că și o dovadă din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este o părere?', null, 'ce credem noi', ['ce scrie în text', 'titlul textului']),
    b('Ce cuvinte urmează după părere?', null, 'pentru că', ['și gata', 'nu știu']),
    b('Ce cuvânt înseamnă că nu suntem de acord?', null, 'dezacord', ['acord', 'răspuns'], 'Acord înseamnă că suntem de acord, dezacord, că nu suntem.'),
    // mediu
    e('Care este o atitudine?', null, 'curajul', ['pădurea', 'mingea'], 'Atitudinea arată cum se poartă cineva: cu curaj, cu grijă, cu nepăsare.'),
    e('Vulpea a lăudat corbul ca să-i ia cașcavalul. Ești de acord cu fapta ei?', null, 'nu, l-a păcălit', ['da, a fost politicoasă'], 'Lauda a fost doar o păcăleală, ca să-i ia cașcavalul.'),
    e('Care părere are un motiv fără legătură?', null, 'A făcut bine, că e înalt.', ['A făcut bine, că a ajutat.', 'A greșit, că a mințit.'], 'Motivul trebuie să țină de faptă.'),
    // de gândire
    e('Ion a spart vaza și a fugit, dar apoi a recunoscut. Ce fel de acord avem?', null, 'acord parțial', ['acord deplin', 'niciun acord'], 'Cu o faptă nu suntem de acord, cu alta da.'),
    e('Spui că lupul voia să facă o glumă, dar textul nu spune asta. Ce greșeală faci?', null, 'motiv inventat', ['motiv din text', 'nicio greșeală'], 'Motivul trebuie să se sprijine pe ce scrie în text.'),
  ];
}
