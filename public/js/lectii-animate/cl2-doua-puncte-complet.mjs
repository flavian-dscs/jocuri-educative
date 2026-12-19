// Comunicare în limba română, clasa a II-a (varianta Completă): două puncte – semn de punctuație care anunță ce urmează;
// înaintea vorbelor cuiva (după a spus, a zis, a întrebat, a răspuns, a strigat), cu replica pe rând nou, cu linia de
// dialog și literă mare; înaintea unei înșiruiri anunțate de un cuvânt care le adună (legume:) sau de un număr
// (trei prieteni:), continuată cu literă mică (numele rămân cu literă mare); capcane: două puncte fără cuvânt care
// anunță (Am cumpărat: mere), puse la mijloc (Tata: a spus), virgula în loc de două puncte; aplicăm: afișul serbării
// (Când:, Unde:) și o mini-poveste cu ambele situații. Varianta De bază: cl2-doua-puncte. Texte originale. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-doua-puncte-complet', baza: 'cl2-doua-puncte', titlu: 'Două puncte', icon: '💬', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-doua-puncte'] };
export const CAPITOLE = ['Pornim', 'Înainte să vorbească cineva', 'Înainte de o înșiruire', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const card = (k, w, x, y, m = 26, alt = {}) => ({ k, w, box: true, m, x, y, ...alt });
const emo = (k, e, x = 312, y = 60, m = 60) => ({ k, e, x, y, m });
const SEMN = card('semn', ':', 312, 130, 90, { bg: GALBEN });
// un desen și câteva rânduri, unul sub altul
const randuri = (e, lista, alt = [], m = 26) => [emo('pe', e), ...lista.map((w, i) => card(`r${i}`, w, 312, 150 + i * 80, m, alt[i] || {}))];
const AFIS = [
  { k: 'at', w: 'Serbarea de iarnă', m: 30, c: GALBEN, x: 312, y: 45 },
  { k: 'ae', e: '🎄🎶', x: 312, y: 100, m: 44 },
  card('a1', 'Când: vineri, la ora 12', 312, 165, 24),
  card('a2', 'Unde: în sala de festivități', 312, 230, 24),
  card('a3', 'Program: colinde, poezii și o scenetă', 312, 295, 22),
  { k: 'a4', w: 'Vă așteptăm cu drag!', m: 24, c: '#fff', x: 312, y: 360 },
];
const rand = (k, w, y, alt = {}) => ({ k, w, m: 21, c: '#fff', x: 312, y, ...alt });
const POVESTE = [
  { k: 'pe', e: '🎒🔦', x: 312, y: 35, m: 40 },
  rand('p0', 'Radu a pus în rucsac trei lucruri:', 90),
  rand('p1', 'o lanternă, o hartă și un fluier.', 140),
  rand('p2', 'Mama l-a întrebat:', 195),
  rand('p3', '— Ți-ai luat și pelerina de ploaie?', 245),
  rand('p4', 'Radu a răspuns:', 300),
  rand('p5', '— Da, am pus-o deasupra!', 350),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm pe larg cu semnul două puncte. Aflăm ce ne anunță, cum scriem după el și unde îl mai întâlnim.' },
  { c: 'C', poza: 'bucuros', t: 'Sunt două puncte, unul deasupra celuilalt!', s: { obiecte: [SEMN] } },
  { c: 'B', poza: 'arata', t: 'Așa e. Două puncte este numele unui semn de punctuație. El stă înăuntrul propoziției și ne spune: atenție, urmează ceva! Când citim, facem o mică pauză înainte de ce urmează.' },
  { c: 'B', poza: 'arata', t: 'Îl punem în două situații: înainte să vorbească cineva și înainte de o înșiruire. Azi le luăm pe rând, cu toate regulile lor.', s: { obiecte: [SEMN, card('s1', 'înainte să vorbească cineva', 312, 260, 24, { bg: ALBASTRU }), card('s2', 'înainte de o înșiruire', 312, 330, 24, { bg: VERDE })] } },

  // Înainte să vorbească cineva
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi aflăm cine vorbește: Bunicul a spus. Aici punem două puncte. Apoi, pe rândul următor, scriem linia de dialog și vorbele bunicului.', s: { obiecte: randuri('👴🧣', ['Bunicul a spus:', '— Afară e frig. Luați-vă fularele!']) } },
  { c: 'B', poza: 'arata', t: 'Cuvintele care anunță vorbele cuiva sunt mai multe: a spus, a zis, a întrebat, a răspuns, a strigat. După ele punem două puncte.', s: { obiecte: [emo('pe', '🗣️', 312, 60, 60), card('v1', 'a spus:', 170, 160, 28), card('v2', 'a zis:', 454, 160, 28), card('v3', 'a întrebat:', 170, 240, 28), card('v4', 'a răspuns:', 454, 240, 28), card('v5', 'a strigat:', 312, 320, 28)] } },
  { c: 'B', poza: 'arata', t: 'Pe rândul nou, replica începe cu linia de dialog și cu literă mare. Ana a întrebat, două puncte. Rând nou: Mergem la bibliotecă?', s: { obiecte: randuri('👧📚', ['Ana a întrebat:', '— Mergem la bibliotecă?'], [{}, { bg: GALBEN, lumina: true }]) } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu să scriu ce a zis Ionuț.', s: { obiecte: randuri('👦⚽', ['Ionuț a zis.', '— Hai afară!']) } },
  { c: 'B', poza: 'arata', t: 'Aproape! După a zis nu punem punct, ci două puncte, pentru că urmează vorbele lui Ionuț. Restul e foarte bine: rând nou, linie de dialog, literă mare.', s: { obiecte: randuri('👦⚽', ['Ionuț a zis:', '— Hai afară!'], [{ bg: VERDE }, { bg: VERDE }]) } },
  { c: 'B', q: { text: 'Ce semn punem? Paznicul a strigat_ — Închideți poarta!', rostit: 'Paznicul a strigat. Pe rândul următor: Închideți poarta! Ce semn punem după cuvântul strigat?', var: ['punct', 'două puncte', 'virgulă'], corect: 'două puncte', bine: 'Bravo! După a strigat urmează vorbele paznicului, deci punem două puncte.', rau: 'Pe rândul următor vorbește paznicul. Înainte de vorbele cuiva punem două puncte.' }, s: { obiecte: randuri('💂🚪', ['Paznicul a strigat _', '— Închideți poarta!']) } },
  { c: 'B', q: { text: 'Mama a spus: … Cum începe corect replica de pe rândul nou?', rostit: 'Mama a spus, două puncte. Cum începe corect replica de pe rândul nou?', var: ['— spală-te pe mâini!', 'Spală-te pe mâini!', '— Spală-te pe mâini!'], corect: '— Spală-te pe mâini!', bine: 'Corect! Rând nou, linia de dialog, apoi literă mare.', rau: 'Replica începe cu linia de dialog și cu literă mare: Spală-te pe mâini!' }, s: { obiecte: randuri('👩🧼', ['Mama a spus:', '— …']) } },

  // Înainte de o înșiruire
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua situație: înainte de o înșiruire, adică o enumerare. Un cuvânt anunță ce urmează, apoi punem două puncte. În grădină cresc legume: roșii, ardei și castraveți.', s: { obiecte: randuri('🍅🌶️🥒', ['În grădină cresc legume:', 'roșii, ardei și castraveți.']) } },
  { c: 'B', poza: 'arata', t: 'Cuvântul legume le adună pe toate într-un singur nume. Roșiile, ardeii și castraveții sunt legume. Cuvântul care le adună stă chiar înainte de două puncte.', s: { obiecte: randuri('🍅🌶️🥒', ['În grădină cresc legume:', 'roșii, ardei și castraveți.'], [{ bg: GALBEN, lumina: true }, {}]) } },
  { c: 'B', poza: 'arata', t: 'Înșiruirea poate fi anunțată și de un număr: Am trei prieteni: Dan, Ioana și Mihai. După două puncte, continuăm cu literă mică. Doar numele de persoane păstrează litera mare.', s: { obiecte: [...randuri('👦👧👦', ['Am trei prieteni:', 'Dan, Ioana și Mihai.']), card('l1', 'legume: Roșii', 180, 310, 26, { bg: ROSU, tai: true }), card('l2', 'legume: roșii', 444, 310, 26, { bg: VERDE })] } },
  { c: 'C', poza: 'gandeste', t: 'Și între lucrurile înșirate punem virgulă, dar nu înainte de și!' },
  { c: 'B', q: { text: 'Ce semn punem? Steagul României are trei culori_ albastru, galben și roșu.', rostit: 'Ce semn punem după cuvântul culori, înainte de înșiruirea: albastru, galben și roșu?', var: ['două puncte', 'virgulă', 'punct'], corect: 'două puncte', bine: 'Bravo! Cuvintele trei culori anunță înșiruirea, deci punem două puncte.', rau: 'Trei culori anunță ce urmează: albastru, galben și roșu. Înainte de înșiruire punem două puncte.' }, s: { obiecte: randuri('🚩', ['Steagul României are trei culori _', 'albastru, galben și roșu.']) } },
  { c: 'B', q: { text: 'Pe masă sunt fructe: … Cum continuăm corect?', rostit: 'Pe masă sunt fructe, două puncte. Cum continuăm corect?', var: ['Mere și pere.', 'mere și pere.'], corect: 'mere și pere.', bine: 'Bravo! După două puncte, înșiruirea continuă cu literă mică.', rau: 'Mere nu este nume de persoană. După două puncte, înșiruirea continuă cu literă mică.' }, s: { obiecte: randuri('🍎🍐', ['Pe masă sunt fructe: …']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: două puncte fără un cuvânt care anunță. Greșit: Am cumpărat: mere și pere. Corect: Am cumpărat mere și pere. Sau: Am cumpărat fructe: mere și pere.', s: { obiecte: randuri('🛒', ['Am cumpărat: mere și pere.', 'Am cumpărat mere și pere.', 'Am cumpărat fructe: mere și pere.'], [{ bg: ROSU, tai: true }, { bg: VERDE }, { bg: VERDE }]) } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Mănânc: pâine și unt.', 'Mănânc pâine și unt.'], corect: 'Mănânc pâine și unt.', bine: 'Corect! Niciun cuvânt nu anunță înșiruirea, deci nu punem două puncte.', rau: 'Aici nu avem un cuvânt care să anunțe înșiruirea. Scriem simplu: Mănânc pâine și unt.' }, s: { obiecte: [emo('pe', '🍞🧈', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: două puncte puse la mijloc. Greșit: Tata: a spus. Corect: Tata a spus, cu două puncte la sfârșit, chiar înainte de vorbele lui.', s: { obiecte: randuri('👨', ['Tata: a spus', 'Tata a spus:'], [{ bg: ROSU, tai: true }, { bg: VERDE }]) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: virgula în loc de două puncte. După Bunica a zis nu punem virgulă, pentru că virgula nu anunță nimic. Înainte de vorbele cuiva punem mereu două puncte.', s: { obiecte: randuri('👵', ['Bunica a zis,', 'Bunica a zis:'], [{ bg: ROSU, tai: true }, { bg: VERDE }]) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Două puncte apar și pe afișe, ca să găsim repede ce ne trebuie. Uite afișul serbării de iarnă.', s: { obiecte: AFIS } },
  { c: 'B', q: { text: 'Ce aflăm din rândul care începe cu Unde?', rostit: null, var: ['ora serbării', 'locul serbării', 'ce cântăm'], corect: 'locul serbării', bine: 'Bravo! După Unde și două puncte aflăm locul: în sala de festivități.', rau: 'Cuvântul unde ne arată locul. După două puncte scrie: în sala de festivități.' }, s: { obiecte: cu(AFIS, 'a2', { lumina: true, bg: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Acum o mini-poveste cu ambele situații. Radu a pus în rucsac trei lucruri: o lanternă, o hartă și un fluier. Mama l-a întrebat: Ți-ai luat și pelerina de ploaie? Radu a răspuns: Da, am pus-o deasupra!', s: { obiecte: POVESTE } },
  { c: 'B', q: { text: 'De câte ori apar două puncte în poveste?', rostit: null, var: ['o dată', 'de două ori', 'de trei ori'], corect: 'de trei ori', bine: 'Bravo! O dată înaintea înșiruirii și de două ori înainte să vorbească mama și Radu.', rau: 'Caută din nou: după trei lucruri, după a întrebat și după a răspuns. Apar de trei ori.' }, s: { obiecte: cu(POVESTE, ['p0', 'p2', 'p4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Două puncte anunță vorbele cuiva sau lucrurile înșirate!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre două puncte.', s: { obiecte: [], card: { titlu: '⭐ Două puncte', randuri: ['Două puncte ne anunță că urmează ceva.', 'Înainte de vorbele cuiva: Mama a spus:', 'Pe rândul nou: linia de dialog și literă mare.', 'Înainte de o înșiruire anunțată: Am cumpărat fructe: mere și pere.', 'Fără un cuvânt care anunță, nu punem două puncte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Două puncte: înainte de vorbele cuiva și înainte de o înșiruire anunțată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce semn punem? Bunicul a întrebat_ — Cine vrea plăcinte?', 'Bunicul a întrebat. Pe rândul următor: Cine vrea plăcinte? Ce semn punem după cuvântul întrebat?', 'două puncte', ['punct', 'virgulă'], 'Urmează vorbele bunicului, deci punem două puncte.'),
    b('Ce semn punem? În cutie sunt jucării_ o minge, un urs și un tren.', 'Ce semn punem după cuvântul jucării, înainte de înșiruire?', 'două puncte', ['virgulă', 'punct'], 'Cuvântul jucării anunță înșiruirea, deci punem două puncte.'),
    b('Ce ne anunță două puncte?', null, 'că urmează ceva', ['sfârșitul propoziției', 'o întrebare'], 'Două puncte ne spun: atenție, urmează ceva!'),
    // mediu
    e('Cu ce începe replica de pe rândul nou?', null, 'linia de dialog', ['virgula', 'două puncte'], 'După două puncte, pe rândul nou, replica începe cu linia de dialog.'),
    e('Am adus flori: … Cum continuăm corect?', 'Am adus flori, două puncte. Cum continuăm corect?', 'lalele și narcise.', ['Lalele și narcise.'], 'După două puncte, înșiruirea continuă cu literă mică.'),
    e('Care propoziție este scrisă corect?', null, 'Beau lapte și ceai.', ['Beau: lapte și ceai.'], 'Niciun cuvânt nu anunță înșiruirea, deci nu punem două puncte.'),
    // de gândire
    e('După care cuvinte punem două puncte?', null, 'Vlad a răspuns', ['Vlad a plecat', 'Vlad doarme'], 'A răspuns anunță că urmează vorbele lui Vlad.'),
    e('De câte ori lipsesc două puncte? Mama a luat legume_ ceapă și morcovi. Apoi a zis_ — Hai să gătim!', 'De câte ori lipsesc două puncte din textul de pe ecran?', 'de două ori', ['o dată', 'de trei ori'], 'Legume anunță o înșiruire, iar a zis anunță vorbele mamei.'),
  ];
}
