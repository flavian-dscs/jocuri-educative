// Istorie, clasa a IV-a: Locuri istorice din comunitate. Locul istoric (legat de o întâmplare sau de un om din trecut,
// clădirea veche păstrată), monumentul istoric ocrotit prin lege, placa comemorativă; mănăstiri și biserici vechi; străzi
// istorice (Strada Sforii din Brașov, Calea Victoriei din București); case memoriale (Bojdeuca lui Ion Creangă din Iași);
// monumentul eroilor din sat sau oraș; monumente ale comunităților etnice (Biserica Neagră – sașii din Brașov; Moscheea
// Carol I din Constanța; Sinagoga Coral din București; Biserica Sfântul Mihail din Cluj); cum cercetăm un loc istoric și
// cum ne purtăm acolo. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-locuri-istorice-comunitate', titlu: 'Locuri istorice din comunitate', icon: '🏛️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-locuri-istorice-comunitate'] };
export const CAPITOLE = ['Pornim', 'Ce este un loc istoric', 'Străzi, case și monumente', 'Locurile comunităților', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🏘️', 'localitatea mea', 200, 140, 100), ob('s2', '🔎', 'urme ale trecutului', 430, 140, 100), et('s3', 'istoria e chiar lângă noi', 312, 290, '#fde68a', 22)];
const LOC = [ob('l1', '📜', 'o întâmplare din trecut', 112, 130, 80), ob('l2', '👤', 'un om important', 312, 130, 80), ob('l3', '🏚️', 'o clădire veche păstrată', 512, 130, 80), et('l4', 'LOC ISTORIC', 312, 290, '#fde68a', 24)];
const OCROTIT = [ob('o1', '🏛️', 'monument istoric', 170, 130, 90), ob('o2', '🪧', 'placă comemorativă', 460, 130, 90), et('o3', 'ocrotit prin lege, ca să rămână și pentru alții', 312, 290, '#bbf7d0', 19)];
const TIPURI = [ob('t1', '⛪', 'mănăstiri și biserici vechi', 90, 130, 70), ob('t2', '🛣️', 'străzi istorice', 236, 130, 70), ob('t3', '🏠', 'case memoriale', 388, 130, 70), ob('t4', '🗿', 'monumentul eroilor', 535, 130, 70), et('t5', 'locuri istorice din comunitate', 312, 290, '#fde68a', 21)];
const STRAZI = [ob('r1', '↔️', 'Strada Sforii, Brașov', 170, 130, 90), ob('r2', '🛣️', 'Calea Victoriei, București', 460, 130, 90), et('r3', 'străzi care păstrează istoria orașului', 312, 290, '#fffbea', 20)];
const CREANGA = [ob('c1', '🏠', 'Bojdeuca lui Ion Creangă, Iași', 200, 130, 100), ob('c2', '📚', 'aici a scris povești', 430, 130, 100), et('c3', 'CASĂ MEMORIALĂ: casa unui om important, devenită muzeu', 312, 290, '#bbf7d0', 17)];
const ETNII = [ob('e1', '⛪', 'Biserica Neagră, Brașov: sașii', 112, 130, 80), ob('e2', '🕌', 'Moscheea Carol I, Constanța', 312, 130, 80), ob('e3', '🕍', 'Sinagoga Coral, București', 512, 130, 80), et('e4', 'monumente ale comunităților etnice', 312, 290, '#fde68a', 21)];
const CERCET = [ob('x1', '👀', 'observ', 90, 130, 70), ob('x2', '🪧', 'citesc plăcuța', 236, 130, 70), ob('x3', '❓', 'întreb', 388, 130, 70), ob('x4', '📷', 'fotografiez, notez', 535, 130, 70), et('x5', 'cum cercetez un loc istoric', 312, 290, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi nu mergem departe: căutăm istoria chiar în localitatea ta, pe străzile pe care treci în fiecare zi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar în orașul meu nu e niciun castel. Tot avem locuri istorice?' },
  { c: 'B', poza: 'arata', t: 'Sigur că da! Un loc istoric nu trebuie să fie un castel. Poate fi o biserică veche, o casă în care a trăit un om important sau monumentul eroilor din centrul satului.', s: { obiecte: TIPURI } },

  // Ce este un loc istoric
  { cap: 1, c: 'B', poza: 'arata', t: 'Un loc istoric este un loc legat de o întâmplare din trecut sau de un om important. Poate fi și o clădire veche, păstrată până azi, care ne arată cum trăiau oamenii de demult.', s: { obiecte: LOC } },
  { c: 'B', poza: 'arata', t: 'Clădirile vechi și valoroase sunt declarate monumente istorice și sunt ocrotite prin lege. Pe multe case vezi o placă comemorativă, o plăcuță care spune cine a trăit acolo sau ce s-a întâmplat.', s: { obiecte: OCROTIT } },
  { c: 'B', q: { text: 'Ce ne spune o placă comemorativă de pe o casă?', var: ['cine a trăit acolo sau ce s-a întâmplat', 'cât costă casa', 'unde e cel mai apropiat magazin'], corect: 'cine a trăit acolo sau ce s-a întâmplat', bine: 'Corect! Placa ne amintește de un om sau de o întâmplare legată de acel loc.', rau: 'Placa comemorativă nu e o reclamă. Ne spune cine a trăit acolo sau ce s-a întâmplat.' }, s: { obiecte: OCROTIT } },

  // Străzi, case și monumente
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele străzi sunt chiar ele istorice. La Brașov este Strada Sforii, una dintre cele mai înguste străzi din Europa. La București, Calea Victoriei este una dintre cele mai vechi străzi ale orașului, plină de clădiri istorice.', s: { obiecte: STRAZI } },
  { c: 'B', poza: 'arata', t: 'Casele în care au trăit oameni importanți devin uneori case memoriale, adică muzee. La Iași, în Bojdeuca lui Ion Creangă, poți vedea camera în care scriitorul și-a scris poveștile.', s: { obiecte: CREANGA } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la Bojdeucă! Era o căsuță mică, cu un cerdac de lemn.' },
  { c: 'B', poza: 'arata', t: 'Aproape fiecare sat și oraș are și un monument al eroilor, cu numele oamenilor din localitate care și-au apărat țara. Iar bisericile și mănăstirile vechi păstrează picturi și cărți de acum sute de ani.', s: { obiecte: cu(TIPURI, ['t1', 't4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este o casă memorială?', var: ['casa unui om important, devenită muzeu', 'o casă nouă de vânzare', 'o școală de muzică'], corect: 'casa unui om important, devenită muzeu', bine: 'Bravo! Ca Bojdeuca lui Ion Creangă, de la Iași.', rau: 'Casa memorială e casa în care a trăit un om important, transformată în muzeu.' }, s: { obiecte: CREANGA } },
  { c: 'B', q: { text: 'În ce oraș se află Strada Sforii?', var: ['Brașov', 'Iași', 'Constanța'], corect: 'Brașov', bine: 'Corect! Strada Sforii, din Brașov, e una dintre cele mai înguste din Europa.', rau: 'Strada Sforii, foarte îngustă, se află la Brașov.' }, s: { obiecte: STRAZI } },

  // Locurile comunităților
  { cap: 3, c: 'B', poza: 'arata', t: 'În România trăiesc și comunități ale altor popoare, iar ele au și ele locurile lor istorice. La Brașov, Biserica Neagră a fost construită de sași. La Constanța, Moscheea Carol I este locul de rugăciune al musulmanilor, turci și tătari. La București, Sinagoga Coral este a comunității evreiești.', s: { obiecte: ETNII } },
  { c: 'B', poza: 'arata', t: 'La Cluj, Biserica Sfântul Mihail, foarte înaltă, este legată de comunitatea maghiară. Toate aceste clădiri fac parte din istoria țării noastre, a tuturor.', s: { obiecte: ETNII } },
  { c: 'B', q: { text: 'Ce comunitate a construit Biserica Neagră din Brașov?', var: ['sașii', 'turcii', 'grecii'], corect: 'sașii', bine: 'Bravo! Biserica Neagră este una dintre cele mai mari biserici vechi din țară.', rau: 'Moscheea din Constanța e a musulmanilor. Biserica Neagră a fost construită de sași.' }, s: { obiecte: cu(ETNII, 'e1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când cercetezi un loc istoric, fii detectiv: observă cu atenție, citește plăcuțele, întreabă oamenii mai în vârstă, fotografiază și notează. Și poartă-te cu respect: nu scrie pe ziduri și nu arunca nimic.', s: { obiecte: CERCET } },
  { c: 'B', q: { text: 'Cum te porți la un monument istoric?', var: ['cu respect, fără să scriu pe ziduri', 'scriu numele meu pe zid', 'mă cațăr pe el'], corect: 'cu respect, fără să scriu pe ziduri', bine: 'Foarte bine! Așa monumentul rămâne frumos și pentru alții.', rau: 'Monumentele sunt ocrotite. Ne purtăm cu respect și nu scriem pe ziduri.' }, s: { obiecte: CERCET } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre locurile istorice din comunitate.', s: { obiecte: [], card: { titlu: '⭐ Locuri istorice din comunitate', randuri: ['Locul istoric: legat de o întâmplare sau de un om din trecut.', 'Monumentele istorice sunt ocrotite prin lege.', 'Străzi istorice, case memoriale, biserici vechi, monumentul eroilor.', 'Și comunitățile etnice au monumentele lor: ale tuturor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Locurile istorice sunt chiar lângă noi: le cercetăm și le respectăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde se află Bojdeuca lui Ion Creangă?', null, 'la Iași', ['la Cluj', 'la Timișoara'], 'Bojdeuca lui Ion Creangă este la Iași.'),
    e('Ce găsim pe monumentul eroilor?', null, 'numele eroilor din localitate', ['prețuri', 'reclame'], 'Pe monument sunt scrise numele eroilor din acel loc.'),
    e('În ce oraș este Moscheea Carol I?', null, 'Constanța', ['Sibiu', 'Suceava'], 'Moscheea Carol I este la Constanța.'),
    e('Ce comunitate are Sinagoga Coral din București?', null, 'comunitatea evreiască', ['comunitatea sașilor', 'comunitatea secuilor'], 'Sinagoga este locul de rugăciune al evreilor.'),
    e('Cine ocrotește monumentele istorice?', null, 'legea', ['nimeni', 'doar turiștii'], 'Monumentele istorice sunt ocrotite prin lege.'),
    e('Ce poate fi un loc istoric?', null, 'o biserică veche din sat', ['un magazin nou', 'o parcare'], 'Un loc istoric e legat de trecut: o biserică veche, o casă memorială, un monument.'),
  ];
}
