// Limba și literatura română, clasa a III-a (varianta Completă): ortografia – ce este ortografia și rolul cratimei
// (leagă cuvinte rostite împreună); ortogramele la / l-a, ia / i-a, iau / i-au, ne-a / nea, cu proba (schimbăm
// numărul: l-au, i-au, i-a, ne-au); î din i la început și la sfârșit de cuvânt, â din a în interior; m înainte de
// p și b; capcane: cratima pusă din grabă, într-o / dintr-un, î rămas în interior (neîncrezător, reîntâlnire);
// aplicăm: lista detectivului pe o pagină de jurnal cu cinci greșeli.
// Varianta De bază: cl3-ortografia. Texte originale. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-ortografia-complet', baza: 'cl3-ortografia', titlu: 'Scriem corect: verificăm textul ca detectivii', icon: '🔍', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-ortografia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o pereche de cuvinte-capcană sus, cu propoziții-exemplu dedesubt
const doua = (a, b, ca, cb) => [
  { k: 'a', w: a, box: true, bg: ca, m: 46, x: 180, y: 70 },
  { k: 'b', w: b, box: true, bg: cb, m: 46, x: 444, y: 70 },
];
const prop = (k, w, y, alt = {}) => ({ k, w, box: true, m: 24, x: 312, y, ...alt });
const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const CRATIMA = [
  { k: 'cr', w: '-', box: true, bg: GALBEN, m: 80, x: 312, y: 100 },
  { k: 'crl', w: 'cratima', m: 24, x: 312, y: 175, c: '#fde68a' },
  ...randCuv([['e1', 'l-a'], ['e2', 'i-a'], ['e3', 's-a'], ['e4', 'ne-a']], 290, { m: 32 }),
];
const II = [
  { k: 'h1', w: 'î din i', l: 'la început și la sfârșit', box: true, bg: ALB, m: 26, x: 160, y: 60 },
  { k: 'h2', w: 'â din a', l: 'în interiorul cuvântului', box: true, bg: GALBEN, m: 26, x: 464, y: 60 },
  ...coloanaCuv([['i1', 'înger'], ['i2', 'înot'], ['i3', 'a coborî']], 150, { m: 26 }, 75, 160),
  ...coloanaCuv([['a1', 'pâine'], ['a2', 'câine'], ['a3', 'România']], 150, { m: 26 }, 75, 464),
];
const MPB = [
  { k: 'mp', w: 'm + p', box: true, bg: GALBEN, m: 40, x: 180, y: 80 },
  { k: 'mb', w: 'm + b', box: true, bg: GALBEN, m: 40, x: 444, y: 80 },
  ...coloanaCuv([['m1', 'împreună'], ['m2', 'câmp'], ['m3', 'tâmplar']], 180, { m: 26 }, 70, 180),
  ...coloanaCuv([['m4', 'umbrelă'], ['m5', 'imbold'], ['m6', 'bomboană']], 180, { m: 26 }, 70, 444),
];
const GOL = coloanaCuv([['x1', 'Ana … dat lui Dan o carte.'], ['x2', 'Dan … cartea și pleacă.'], ['x3', 'Merge … bibliotecă.']], 110, { m: 26 }, 90);
const PLIN = coloanaCuv([['x1', 'Ana i-a dat lui Dan o carte.'], ['x2', 'Dan ia cartea și pleacă.'], ['x3', 'Merge la bibliotecă.']], 110, { m: 26, bg: VERDE }, 90);
const LISTA = coloanaCuv([
  ['l1', 'Literă mare la început și la nume?'],
  ['l2', 'Diacritice: ă, â, î, ș, ț?'],
  ['l3', 'î sau â? m înainte de p și b?'],
  ['l4', 'Cratima: l-a, i-a, i-au, ne-a, într-o?'],
  ['l5', 'Semnul de la sfârșit?'],
], 60, { m: 21, bg: GALBEN }, 70);
const JURNAL = [
  { k: 'jt', w: 'Jurnalul Anei', m: 24, x: 312, y: 40, c: '#fde68a' },
  ...coloanaCuv([
    ['g1', 'Într-o dimineață, bunica ne-a trezit devreme.'],
    ['g2', 'Am mers inpreună cu bunicul la iaz.'],
    ['g3', 'Bunicul ia dat lui radu o undiță nouă.'],
    ['g4', 'Apoi l-a ajutat sa prindă un peste.'],
  ], 110, { m: 21 }, 75),
];
const JURNAL_BUN = [
  { k: 'jt', w: 'Jurnalul Anei', m: 24, x: 312, y: 40, c: '#fde68a' },
  ...coloanaCuv([
    ['g1', 'Într-o dimineață, bunica ne-a trezit devreme.'],
    ['g2', 'Am mers împreună cu bunicul la iaz.'],
    ['g3', 'Bunicul i-a dat lui Radu o undiță nouă.'],
    ['g4', 'Apoi l-a ajutat să prindă un pește.'],
  ], 110, { m: 21, bg: VERDE }, 75),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi devenim detectivi ai scrisului. Învățăm reguli noi pentru cuvintele-capcană și o listă cu care ne verificăm orice text.' },
  { c: 'C', poza: 'gandeste', t: 'Ca un detectiv cu lupa? Și ce greșeli căutăm?' },
  { c: 'B', poza: 'arata', t: 'Ortografia înseamnă scrierea corectă a cuvintelor, după reguli. Știi deja perechile sa și s-a, sau și s-au. Azi adăugăm perechi noi și aflăm de ce apare liniuța aceea mică.', s: { obiecte: [{ k: 'lupa', e: '🔍', m: 110, x: 312, y: 120 }, prop('ort', 'ortografia = scrierea corectă', 290, { bg: GALBEN, m: 26 })] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Liniuța se numește cratimă. Ea leagă două cuvinte pe care le rostim împreună, dintr-o suflare, ca pe unul singur. De exemplu: l-a, i-a, s-a, ne-a.', s: { obiecte: CRATIMA } },
  { c: 'B', poza: 'arata', t: 'Prima pereche: la și l-a. Fără cratimă, la arată locul sau ora: merg la școală, vin la opt. Cu cratimă, l-a înseamnă pe el: Mama l-a chemat pe Dan.', s: { obiecte: [...doua('la', 'l-a', ALB, GALBEN), prop('p1', 'Merg la școală, la ora opt.', 200, { bg: ALB }), prop('p2', 'Mama l-a chemat pe Dan.', 290, { bg: GALBEN })] } },
  { c: 'B', poza: 'arata', t: 'Ca să nu ghicim, facem proba. Trecem propoziția la plural. Dacă putem spune l-au, scriem l-a, cu cratimă. Mama l-a chemat, părinții l-au chemat.', s: { obiecte: [...doua('la', 'l-a', ALB, GALBEN), prop('p1', 'Mama l-a chemat pe Dan.', 200, { bg: GALBEN }), prop('p2', 'Părinții l-au chemat pe Dan.', 290, { bg: VERDE })] } },
  { c: 'B', q: { text: 'Bunicul … dus pe Mihai la pescuit.', rostit: 'Bunicul, ceva, dus pe Mihai la pescuit. Cum scriem: la sau l-a?', var: ['l-a', 'la'], corect: 'l-a', bine: 'Bravo! Bunicii l-au dus pe Mihai: proba merge, deci scriem l-a. Iar la pescuit arată unde, fără cratimă.', rau: 'Facem proba: bunicii l-au dus pe Mihai. Merge, deci scriem cu cratimă, l-a.' }, s: { obiecte: [...doua('la', 'l-a', ALB, GALBEN), prop('p1', 'Bunicul … dus pe Mihai la pescuit.', 240, { m: 22 })] } },
  { c: 'B', poza: 'arata', t: 'A doua pereche: ia și i-a. Ia, fără cratimă, vine de la a lua: Ioana ia o carte de pe raft. I-a, cu cratimă, înseamnă lui sau ei: Bunica i-a dat un măr. Proba: bunicii i-au dat un măr.', s: { obiecte: [...doua('ia', 'i-a', VERDE, ROSU), prop('p1', 'Ioana ia o carte de pe raft.', 200, { bg: VERDE }), prop('p2', 'Bunica i-a dat un măr.', 290, { bg: ROSU })] } },
  { c: 'B', poza: 'arata', t: 'Pluralul are și el o pereche: iau și i-au. Iau vine tot de la a lua: eu iau trenul, ei iau trenul. I-au înseamnă lui sau ei: Colegii i-au dat o felicitare.', s: { obiecte: [...doua('iau', 'i-au', VERDE, ROSU), prop('p1', 'Eu iau trenul. Ei iau trenul.', 200, { bg: VERDE }), prop('p2', 'Colegii i-au dat o felicitare.', 290, { bg: ROSU })] } },
  { c: 'B', poza: 'arata', t: 'La i-au, proba merge invers: trecem la singular. Dacă putem spune i-a, scriem i-au, cu cratimă. Colegii i-au dat, colegul i-a dat.', s: { obiecte: [...doua('iau', 'i-au', VERDE, ROSU), prop('p1', 'Colegii i-au dat o felicitare.', 200, { bg: ROSU }), prop('p2', 'Colegul i-a dat o felicitare.', 290, { bg: VERDE })] } },
  { c: 'B', q: { text: 'Colegii … adus Mariei flori.', rostit: 'Colegii, ceva, adus Mariei flori. Cum scriem: iau sau i-au?', var: ['i-au', 'iau'], corect: 'i-au', bine: 'Corect! Putem spune: colegul i-a adus flori. Deci scriem i-au, cu cratimă.', rau: 'Facem proba la singular: colegul i-a adus Mariei flori. Merge, deci scriem i-au.' }, s: { obiecte: [...doua('iau', 'i-au', VERDE, ROSU), prop('p1', 'Colegii … adus Mariei flori.', 240)] } },
  { c: 'B', poza: 'arata', t: 'Încă o pereche: ne-a și nea. Ne-a, cu cratimă, înseamnă nouă sau pe noi: Doamna ne-a citit o poveste. Proba: doamnele ne-au citit. Nea, fără cratimă, e un cuvânt vechi pentru zăpadă.', s: { obiecte: [...doua('ne-a', 'nea', GALBEN, ALB), prop('p1', 'Doamna ne-a citit o poveste.', 200, { bg: GALBEN }), prop('p2', 'Câmpul e alb de nea.', 290, { bg: ALB })] } },
  { c: 'B', q: { text: 'Vântul … adus miros de tei.', rostit: 'Vântul, ceva, adus miros de tei. Cum scriem: ne-a sau nea?', var: ['ne-a', 'nea'], corect: 'ne-a', bine: 'Bravo! Vântul ne-a adus nouă miros de tei. Proba: vânturile ne-au adus.', rau: 'Vântul ne-a adus nouă mirosul. Proba: vânturile ne-au adus. Scriem cu cratimă.' }, s: { obiecte: [...doua('ne-a', 'nea', GALBEN, ALB), prop('p1', 'Vântul … adus miros de tei.', 240)] } },
  { c: 'B', poza: 'arata', t: 'Acum sunetul î, care se scrie cu două litere. La începutul și la sfârșitul cuvântului scriem î din i: înger, înot, a coborî. În interiorul cuvântului scriem â din a: pâine, câine, România.', s: { obiecte: II } },
  { c: 'B', poza: 'arata', t: 'Ultima regulă de azi: înainte de p și b scriem m, niciodată n. Împreună, câmp, umbrelă, bomboană. Ascultă-te: la p și b buzele se lipesc, ca la m.', s: { obiecte: MPB } },
  { c: 'B', q: { text: 'Cum scriem corect?', rostit: 'Care variantă e scrisă corect? Privește atent fiecare literă.', var: ['câmpul', 'cîmpul', 'cânpul'], corect: 'câmpul', bine: 'Bravo! Â din a, pentru că sunetul e în interiorul cuvântului. Și m înainte de p.', rau: 'Sunetul e în interiorul cuvântului, deci â din a. Iar înainte de p scriem m: câmpul.' }, s: { obiecte: [{ k: 'em', e: '🌾', m: 120, x: 312, y: 180 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Pe tablă sunt trei propoziții cu locuri goale. Spune-mi ce cuvânt scrii în fiecare.', s: { obiecte: GOL } },
  { c: 'C', poza: 'gandeste', t: 'La primul scriu ia, fără cratimă. La al doilea tot ia, de la a lua. Iar la al treilea scriu la, pentru că arată locul.' },
  { c: 'B', poza: 'arata', t: 'Al doilea și al treilea sunt corecte! La primul, fă proba: Ana și Maria i-au dat lui Dan o carte. Merge, deci scriem i-a, cu cratimă. Lui Dan i-a dat.', s: { obiecte: cu(PLIN, 'x1', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Mama ne-a chemat.', 'Mama nea chemat.'], corect: 'Mama ne-a chemat.', bine: 'Corect! Mama ne-a chemat pe noi. Proba: mamele ne-au chemat.', rau: 'Mama ne-a chemat pe noi. Proba: mamele ne-au chemat. Deci scriem cu cratimă.' } },
  { c: 'C', poza: 'bucuros', t: 'Și știu unde pun î și â! În înghețată scriu î, pentru că e la început. În mâncare scriu â, pentru că e la mijloc.', s: { obiecte: randCuv([['w1', 'înghețată'], ['w2', 'mâncare']], 200, { m: 40, bg: VERDE }) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și în a hotărî scriem î, pentru că e la sfârșit. Exact așa lucrează un detectiv al literelor.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: punem cratimă din grabă. Merg la bunici, la mare, la ora opt: aici la arată locul sau ora. Nimeni nu spune: merg l-au bunici. Deci fără cratimă.', s: { obiecte: [prop('c1', 'Merg l-a bunici.', 140, { bg: ROSU, tai: true, m: 30 }), prop('c2', 'Merg la bunici.', 260, { bg: VERDE, m: 30 })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: într-o, într-un, dintr-o, dintr-un. Le auzim ca pe un singur cuvânt, dar le scriem cu cratimă și cu î la început. Într-o zi, o pasăre a zburat dintr-un copac.', s: { obiecte: [...randCuv([['d1', 'într-o'], ['d2', 'într-un']], 110, { m: 36, bg: GALBEN }), ...randCuv([['d3', 'dintr-o'], ['d4', 'dintr-un']], 230, { m: 36, bg: GALBEN }), prop('d5', 'Într-o zi, o pasăre a zburat dintr-un copac.', 340, { m: 20 })] } },
  { c: 'B', q: { text: 'Cum scriem corect?', rostit: 'Care variantă e scrisă corect? Privește atent cratima și prima literă.', var: ['într-o zi', 'intr-o zi', 'întro zi'], corect: 'într-o zi', bine: 'Bravo! Î la început și cratimă între cele două cuvinte: într-o zi.', rau: 'Se scrie cu î la început, pentru că e începutul cuvântului, și cu cratimă: într-o zi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele făcute din alte cuvinte. Încredere începe cu î. În neîncredere, î ajunge la mijloc, dar rămâne î, pentru că așa începe cuvântul de bază. La fel: reîntâlnire, neînțeles.', s: { obiecte: [prop('n1', 'încredere', 90, { bg: ALB, m: 32 }), prop('n2', 'neîncredere', 180, { bg: VERDE, m: 32 }), prop('n3', 'reîntâlnire, neînțeles', 290, { bg: VERDE, m: 28 })] } },
  { c: 'B', q: { text: 'Care cuvânt e scris corect?', rostit: null, var: ['neîncrezător', 'neâncrezător'], corect: 'neîncrezător', bine: 'Bravo! Cuvântul de bază, încrezător, începe cu î. De aceea î rămâne și în neîncrezător.', rau: 'Cuvântul de bază este încrezător, cu î la început. Î rămâne și când adăugăm ne în față.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum devenim detectivi adevărați. Când terminăm de scris, recitim cu o listă. Literă mare. Diacritice. Î sau â și m înainte de p și b. Cuvintele cu cratimă. Semnul de la sfârșit.', s: { obiecte: LISTA } },
  { c: 'B', poza: 'arata', t: 'Ana a scris în jurnal despre o zi la bunici, dar s-au strecurat cinci greșeli. Citește rând cu rând, cu lista în minte.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Ce cuvânt e greșit în al doilea rând?', rostit: null, var: ['inpreună', 'bunicul', 'iaz'], corect: 'inpreună', bine: 'Bravo! Se scrie împreună: î la început de cuvânt și m înainte de p.', rau: 'Cuvântul greșit e inpreună. Corect: împreună, cu î la început și m înainte de p.' }, s: { obiecte: cu(JURNAL, 'g2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte greșeli are al treilea rând?', rostit: null, var: [2, 1, 0], corect: 2, bine: 'Corect, două! Bunicul i-a dat lui Radu, cu cratimă. Iar Radu e un nume, deci se scrie cu literă mare.', rau: 'Sunt două greșeli. Bunicul i-a dat lui Radu, cu cratimă, iar Radu se scrie cu literă mare.' }, s: { obiecte: cu(JURNAL, 'g3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Și în ultimul rând: sa se scrie să, cu căciuliță, iar peste se scrie pește, cu virgulă sub ș!', s: { obiecte: cu(JURNAL, 'g4', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Exact, toate cinci! Iar primul rând era corect: bunicile ne-au trezit, deci ne-a e bine scris. Uite pagina îndreptată. Acum o putem transcrie curat.', s: { obiecte: JURNAL_BUN } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile detectivului.', s: { obiecte: [], card: { titlu: '⭐ Scriem corect', randuri: ['Cratima leagă cuvinte rostite împreună: l-a, i-a, i-au, ne-a, într-o.', 'Proba: l-a cu l-au, i-a cu i-au, ne-a cu ne-au, i-au cu i-a.', 'Î la început și la sfârșit de cuvânt, â în interior.', 'Înainte de p și b scriem m: împreună, umbrelă.', 'Recitim: literă mare, diacritice, cratimă, semnul de la sfârșit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă proba: dacă merge l-au, i-au, ne-au sau, la i-au, i-a, scriem cu cratimă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ne vedem … ora cinci.', 'Ne vedem, ceva, ora cinci. Cum scriem: la sau l-a?', 'la', ['l-a'], 'La arată ora sau locul, fără cratimă.'),
    b('Tata … dat Ioanei o carte.', 'Tata, ceva, dat Ioanei o carte. Cum scriem: ia sau i-a?', 'i-a', ['ia'], 'Proba: tații i-au dat. Merge, deci scriem cu cratimă.'),
    b('Cum scriem corect?', 'Care variantă e scrisă corect? Privește atent fiecare literă.', 'câine', ['cîine', 'caine'], 'În interiorul cuvântului scriem â din a.'),
    // mediu
    e('Bunicii … cumpărat lui Dan o bicicletă.', 'Bunicii, ceva, cumpărat lui Dan o bicicletă. Cum scriem: iau sau i-au?', 'i-au', ['iau'], 'Proba la singular: bunicul i-a cumpărat. Merge, deci scriem i-au.'),
    e('Doamna învățătoare … dus la muzeu.', 'Doamna învățătoare, ceva, dus la muzeu. Cum scriem: ne-a sau nea?', 'ne-a', ['nea'], 'Ne-a înseamnă pe noi. Proba: doamnele ne-au dus.'),
    e('Cum scriem corect?', 'Care variantă e scrisă corect? Privește atent fiecare literă.', 'împreună', ['înpreună', 'împreuna'], 'Înainte de p scriem m, iar la final ă cu căciuliță.'),
    // de gândire
    e('Care propoziție e scrisă corect?', null, 'Eu iau umbrela.', ['Eu i-au umbrela.', 'Eu ia umbrela.'], 'Eu iau vine de la a lua. Nu putem spune i-a, deci fără cratimă.'),
    e('Câte greșeli are? „Intro zi, dan a plecat la bunici.”', 'Citește propoziția de pe ecran. Câte greșeli are?', 2, [1, 3], 'Verifică începutul cu î și cratima, apoi numele de persoane.'),
  ];
}
