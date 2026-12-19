// Comunicare în limba română, clasa a II-a (varianta Completă): virgula – semn de punctuație din interiorul propoziției,
// pauza scurtă la citire, cum schimbă înțelesul (Mănâncă, Ionuț! / Mănâncă Ionuț.); când chemăm pe cineva: numele
// la început, la sfârșit sau la mijloc, între două virgule (Vino, Ana, să vezi ceva!), și alte cuvinte de chemare
// (bunico, copii); enumerarea: lucruri, însușiri, acțiuni; fără virgulă înainte de și / sau din enumerare și când sunt
// doar două; capcane: Ana vine (nu o chemăm), virgula mutată, virgula înainte de și; aplicăm: biletul lui Matei.
// Varianta De bază: cl2-virgula. Texte originale. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-virgula-complet', baza: 'cl2-virgula', titlu: 'Virgula', icon: '✏️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-virgula'] };
export const CAPITOLE = ['Pornim', 'Când chemăm pe cineva', 'Când înșirăm', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const card = (k, w, x, y, m = 28, alt = {}) => ({ k, w, box: true, m, x, y, ...alt });
const emo = (k, e, x = 312, y = 80, m = 70) => ({ k, e, x, y, m });
const prop = (e, w, alt = {}) => [emo('pe', e, 312, 100, 90), card('pw', w, 312, 260, 28, alt)];
const doua = (e, a, b, alta = {}, altb = {}) => [emo('pe', e, 312, 75, 70), card('pw', a, 312, 195, 28, alta), card('pw2', b, 312, 290, 28, altb)];
const trei = (e, a, b, c, alt = [{}, {}, {}], m = 26) => [emo('pe', e, 312, 60, 56), card('pw', a, 312, 150, m, alt[0]), card('pw2', b, 312, 235, m, alt[1]), card('pw3', c, 312, 320, m, alt[2])];
// biletul lui Matei, întâi fără virgule
const rand = (k, w, y, alt = {}) => ({ k, w, m: 24, c: '#fff', x: 312, y, ...alt });
const BILET = [
  { k: 'be', e: '📝', x: 312, y: 40, m: 44 },
  rand('b0', 'Mamă am plecat la Vlad.', 110),
  rand('b1', 'Am luat mingea cartea și apa.', 170),
  rand('b2', 'Mă întorc la ora 6.', 230),
  rand('b3', 'Te pup mamă!', 290),
  rand('b4', 'Matei', 350, { c: GALBEN }),
];
const OK = { c: '#86efac' };
const BILET_CORECT = cu(cu(cu(BILET, 'b0', { w: 'Mamă, am plecat la Vlad.', ...OK }), 'b1', { w: 'Am luat mingea, cartea și apa.', ...OK }), 'b3', { w: 'Te pup, mamă!', ...OK });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm pe larg cu virgula. Aflăm unde o punem, de ce o punem și cum ne ajută când citim.' },
  { c: 'C', poza: 'bucuros', t: 'Virgula e semnul mic, ca un punct cu codiță!', s: { obiecte: [card('semn', ',', 312, 140, 100, { bg: GALBEN })] } },
  { c: 'B', poza: 'arata', t: 'Da! Virgula este un semn de punctuație. Ea nu stă la sfârșitul propoziției, ci înăuntrul ei. Când citim, la virgulă facem o pauză mică, apoi mergem mai departe.' },
  { c: 'B', poza: 'arata', t: 'Ascultă cât de mult contează. Mănâncă, Ionuț! Aici îl rugăm pe Ionuț să mănânce. Mănâncă Ionuț. Aici spunem ce face Ionuț. O singură virgulă schimbă înțelesul!', s: { obiecte: doua('👦🍲', 'Mănâncă, Ionuț!', 'Mănâncă Ionuț.', { bg: GALBEN }, { bg: ALBASTRU }) } },

  // Când chemăm pe cineva
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima situație: când chemăm pe cineva sau vorbim direct cu el. Cuvântul cu care chemăm se desparte prin virgulă de restul propoziției. Ana, vino la tablă!', s: { obiecte: prop('👧', 'Ana, vino la tablă!') } },
  { c: 'B', poza: 'arata', t: 'Cuvântul poate sta la început, la sfârșit sau chiar la mijloc. Ana, vino! Vino, Ana! Iar la mijloc îl prindem între două virgule: Vino, Ana, să vezi ceva!', s: { obiecte: trei('👧', 'Ana, vino!', 'Vino, Ana!', 'Vino, Ana, să vezi ceva!', [{}, {}, { bg: GALBEN, lumina: true }]) } },
  { c: 'B', poza: 'arata', t: 'Nu chemăm doar cu numele. Chemăm și cu mamă, bunico sau copii. Bunico, îmi spui o poveste? Copii, a sunat clopoțelul!', s: { obiecte: doua('👵🔔', 'Bunico, îmi spui o poveste?', 'Copii, a sunat clopoțelul!') } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Vino Maria, la masă!', 'Vino, Maria, la masă!', 'Vino, Maria la masă!'], corect: 'Vino, Maria, la masă!', bine: 'Bravo! Maria stă la mijloc, deci o prindem între două virgule.', rau: 'Numele Mariei stă la mijloc. Punem virgulă și înainte, și după el: Vino, Maria, la masă!' }, s: { obiecte: [emo('pe', '👧🍽️', 312, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă numele e la mijloc, are virgulă și înainte, și după!' },

  // Când înșirăm
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua situație: când înșirăm mai multe lucruri. Înșirarea se mai numește enumerare. În ghiozdan am cărți, caiete, creioane și o riglă.', s: { obiecte: prop('🎒', 'În ghiozdan am cărți, caiete, creioane și o riglă.', { m: 20 }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de și nu punem virgulă. Cuvântul și leagă ultimele două lucruri. La fel facem cu sau: Vrei mere, pere sau prune?', s: { obiecte: doua('🍎🍐', 'cărți, caiete, creioane și o riglă', 'Vrei mere, pere sau prune?', { m: 24, bg: VERDE }, { bg: VERDE }) } },
  { c: 'B', poza: 'arata', t: 'Putem înșira și cum este ceva: Mărul este roșu, mare și dulce. Sau ce face cineva: Pisica s-a întins, a căscat și a adormit.', s: { obiecte: doua('🍎🐈', 'Mărul este roșu, mare și dulce.', 'Pisica s-a întins, a căscat și a adormit.', {}, { m: 22 }) } },
  { c: 'B', q: { text: 'Ce punem după roșu? Mărul este roșu_ mare și dulce.', rostit: 'În propoziția: mărul este roșu, mare și dulce, ce punem după cuvântul roșu?', var: ['punct', 'virgulă', 'nimic'], corect: 'virgulă', bine: 'Corect! Înșirăm cum este mărul, deci punem virgulă între cuvinte.', rau: 'Înșirăm cum este mărul: roșu, mare și dulce. După roșu punem virgulă.' }, s: { obiecte: prop('🍎', 'Mărul este roșu _ mare și dulce.') } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: Am o pisică, și un câine.', s: { obiecte: prop('🐈🐕', 'Am o pisică, și un câine.') } },
  { c: 'B', poza: 'arata', t: 'Aproape! Când sunt doar două lucruri, le leagă cuvântul și, fără nicio virgulă: Am o pisică și un câine. Virgula apare abia când sunt trei sau mai multe.', s: { obiecte: doua('🐈🐕', 'Am o pisică, și un câine.', 'Am o pisică și un câine.', { bg: ROSU, tai: true }, { bg: VERDE }) } },
  { c: 'B', q: { text: 'Câte virgule punem? Am cumpărat lapte pâine ouă și brânză.', rostit: 'Câte virgule punem în propoziția de pe tablă?', var: ['una', 'două', 'trei'], corect: 'două', bine: 'Bravo! Lapte, pâine, ouă și brânză. Două virgule, iar înainte de și, niciuna.', rau: 'Punem virgulă după lapte și după pâine. Înainte de și nu punem. Sunt două.' }, s: { obiecte: prop('🛒', 'Am cumpărat lapte pâine ouă și brânză.', { m: 24 }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu orice nume are virgulă. Ana, vino! Aici o chemăm pe Ana. Dar: Ana vine. Aici doar spunem ce face Ana, deci nu punem virgulă.', s: { obiecte: trei('👧', 'Ana, vino!', 'Ana, vine.', 'Ana vine.', [{ bg: VERDE }, { bg: ROSU, tai: true }, { bg: VERDE }], 28) } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Radu, merge la școală.', 'Radu merge la școală.'], corect: 'Radu merge la școală.', bine: 'Bravo! Nu îl chemăm pe Radu, doar spunem ce face. Deci fără virgulă.', rau: 'Aici nu îl chemăm pe Radu, ci spunem ce face. Când doar vorbim despre cineva, nu punem virgulă.' }, s: { obiecte: [emo('pe', '👦🏫', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: virgula mutată. Ea stă lângă cuvântul cu care chemăm, nu în altă parte. Corect: Vino aici, Dan! Greșit: Vino, aici Dan!', s: { obiecte: doua('👦', 'Vino, aici Dan!', 'Vino aici, Dan!', { bg: ROSU, tai: true }, { bg: VERDE }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: virgula înainte de și, la sfârșitul înșirării. Greșit: Am desenat un soare, un nor, și o casă. Corect: Am desenat un soare, un nor și o casă.', s: { obiecte: doua('☀️☁️🏠', 'Am desenat un soare, un nor, și o casă.', 'Am desenat un soare, un nor și o casă.', { bg: ROSU, tai: true, m: 22 }, { bg: VERDE, m: 22 }) } },
  { c: 'B', q: { text: 'Ce punem după toamna? Îmi plac vara, toamna_ și iarna.', rostit: 'În propoziția: îmi plac vara, toamna și iarna, ce punem după cuvântul toamna, înainte de și?', var: ['virgulă', 'nimic', 'punct'], corect: 'nimic', bine: 'Perfect! După toamna vine și. Înainte de și nu punem virgulă.', rau: 'După toamna urmează și, care leagă ultimele două. Înainte de și nu punem nimic.' }, s: { obiecte: prop('🍂❄️', 'Îmi plac vara, toamna _ și iarna.') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Matei i-a lăsat mamei un bilet. A uitat toate virgulele! Citește-l cu mine și caută unde lipsesc.', s: { obiecte: BILET } },
  { c: 'B', q: { text: 'Câte virgule lipsesc din bilet?', rostit: null, var: ['două', 'trei', 'patru'], corect: 'trei', bine: 'Bravo! Una după mamă, una după mingea și una înainte de mamă, în ultimul rând.', rau: 'Caută din nou: după mamă, în primul rând, după mingea și înainte de mamă, în ultimul rând. Sunt trei.' }, s: { obiecte: cu(BILET, ['b0', 'b1', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Le punem la locul lor. Mamă, am plecat la Vlad. Am luat mingea, cartea și apa. Te pup, mamă! Înainte de și nu am pus virgulă.', s: { obiecte: BILET_CORECT } },
  { c: 'B', q: { text: 'De ce are virgulă rândul „Te pup, mamă!”?', rostit: 'De ce are virgulă ultimul rând din bilet?', var: ['înșirăm lucruri', 'Matei o cheamă pe mama', 'se termină biletul'], corect: 'Matei o cheamă pe mama', bine: 'Corect! Matei vorbește direct cu mama, deci cuvântul mamă se desparte prin virgulă.', rau: 'Matei vorbește direct cu mama, ca și cum ar chema-o. De aceea punem virgulă înainte de mamă.' }, s: { obiecte: cu(BILET_CORECT, 'b3', { lumina: true, c: GALBEN }) } },
  { c: 'C', poza: 'bucuros', t: 'Cu virgule, biletul se citește mult mai ușor!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre virgulă.', s: { obiecte: [], card: { titlu: '⭐ Virgula', randuri: ['Stă înăuntrul propoziției și arată o pauză scurtă.', 'Când chemăm pe cineva: Ana, vino! Vino, Ana! Vino, Ana, să vezi!', 'Când înșirăm: mere, pere și prune.', 'La sfârșitul înșirării, înainte de și, nu punem virgulă.', 'Ana vine: nu o chemăm, deci fără virgulă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Virgula: după cuvântul cu care chemăm și între lucrurile înșirate. Înainte de și nu punem virgulă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce punem după Ioana? Ioana_ vino la masă!', 'Ce semn punem după cuvântul Ioana, când o chemăm la masă?', 'virgulă', ['punct', 'nimic'], 'O chemăm pe Ioana, deci după numele ei punem virgulă.'),
    b('Ce punem după prune? Am cules prune_ cireșe și caise.', 'În propoziția: am cules prune, cireșe și caise, ce punem după cuvântul prune?', 'virgulă', ['punct', 'nimic'], 'Înșirăm fructele, deci punem virgulă între ele.'),
    b('Ce punem după caiete? Am cărți, caiete_ și creioane.', 'Ce punem după cuvântul caiete, înainte de și?', 'nimic', ['virgulă', 'punct'], 'Înainte de și, la sfârșitul înșirării, nu punem virgulă.'),
    // mediu
    e('Care propoziție este scrisă corect?', null, 'Bunico, ce faci?', ['Bunico ce, faci?', 'Bunico ce faci?'], 'O chemăm pe bunica, deci virgula stă imediat după bunico.'),
    e('Câte virgule lipsesc? Cățelul e mic alb și pufos.', 'Câte virgule lipsesc din propoziția de pe ecran?', 'una', ['două', 'niciuna'], 'Mic, alb și pufos: o virgulă după mic, iar înainte de și, niciuna.'),
    e('Care propoziție este scrisă corect?', null, 'Elena doarme.', ['Elena, doarme.'], 'Nu o chemăm pe Elena, doar spunem ce face. Fără virgulă.'),
    // de gândire
    e('Unde punem virgulele? Hai Andrei la joacă!', 'Unde punem virgulele în propoziția de pe ecran?', 'înainte și după Andrei', ['doar după Andrei', 'doar după joacă'], 'Andrei stă la mijloc: îl prindem între două virgule.'),
    e('Câte virgule are propoziția scrisă corect? Copii luați cărțile caietele și penarele!', 'Câte virgule are propoziția de pe ecran, scrisă corect?', 'două', ['una', 'trei'], 'Una după copii, pe care îi chemăm, și una după cărțile. Înainte de și, niciuna.'),
  ];
}
