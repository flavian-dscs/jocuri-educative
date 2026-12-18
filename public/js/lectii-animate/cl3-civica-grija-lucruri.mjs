// Educație civică, clasa a III-a: Proprietatea. Grijă sau neglijență față de lucruri – al meu, al altcuiva, al
// tuturor; lucrul găsit; două penare (grijă și neglijență); donarea; lucrurile comune și vandalismul; responsabilii
// clasei. Profesor: Bali.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-grija-lucruri', titlu: 'Proprietatea: grijă sau neglijență față de lucruri', icon: '🧰', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-grija-fata-de-lucruri'] };
export const CAPITOLE = ['Pornim', 'Al cui este?', 'Grijă sau neglijență', 'Lucrurile comune', 'Regula'];

const AL_CUI = [
  { k: 'h1', w: 'al meu', box: true, bg: '#bfdbfe', m: 22, x: 104, y: 50 },
  { k: 'h2', w: 'al altcuiva', box: true, bg: '#fbcfe8', m: 22, x: 312, y: 50 },
  { k: 'h3', w: 'al tuturor', box: true, bg: '#bbf7d0', m: 22, x: 520, y: 50 },
  { k: 'ghioz', e: '🎒', l: 'ghiozdanul meu', x: 104, y: 180, m: 90 },
  { k: 'penar', e: '✏️', l: 'penarul Mariei', x: 312, y: 180, m: 90 },
  { k: 'banca', e: '🪑', l: 'banca din parc', x: 520, y: 180, m: 90 },
];
const PENARE = [
  { k: 'robert', e: '👝', l: 'Robert: curat, întreg', x: 170, y: 150, m: 120 },
  { k: 'paul', e: '👝', l: 'Paul: rupt, pătat', x: 454, y: 150, m: 120 },
  { k: 'r', w: 'după un an', box: true, bg: '#fde68a', m: 22, x: 312, y: 320 },
];
const DOUA = [
  { k: 'tg', w: 'GRIJĂ', box: true, bg: '#bbf7d0', m: 24, x: 160, y: 45 },
  { k: 'tn', w: 'NEGLIJENȚĂ', box: true, bg: '#fecaca', m: 24, x: 464, y: 45 },
  ...coloanaCuv([['g1', 'folosesc cum trebuie'], ['g2', 'păstrez curat'], ['g3', 'pun la locul lui'], ['g4', 'repar']], 115, { m: 20, bg: '#dcfce7' }, 62, 160),
  ...coloanaCuv([['n1', 'arunc oriunde'], ['n2', 'las în ploaie'], ['n3', 'pierd'], ['n4', 'nu-mi pasă']], 115, { m: 20, bg: '#fee2e2' }, 62, 464),
];
const RESPONSABILI = [
  { k: 'rt', w: 'Responsabilii clasei', box: true, bg: '#fde68a', m: 26, x: 312, y: 45 },
  ...coloanaCuv([['r1', '🪴 florile: Ioana'], ['r2', '📚 colțul de lectură: Matei'], ['r3', '⚽ mingile: Bianca'], ['r4', '🧹 ordinea pe bănci: toți']], 120, { m: 22 }, 66),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi aflăm ce înseamnă proprietatea și cum avem grijă de lucruri: de ale noastre, de ale altora și de cele pe care le folosim toți.', s: { obiecte: [{ k: 'trusa', e: '🧰', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Proprietate? Asta sună a cuvânt de adulți, cu case și terenuri.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu doar. Proprietatea înseamnă că un lucru aparține cuiva. Ghiozdanul tău e proprietatea ta. Penarul Mariei e proprietatea Mariei. Iar banca din parc aparține tuturor locuitorilor orașului.', s: { obiecte: AL_CUI } },
  { c: 'B', poza: 'arata', t: 'Lucrurile tale le folosești cum vrei, dar cu grijă. Lucrurile altora le folosești doar dacă îți dau voie și le dai înapoi întregi. Iar pe cele comune le folosim așa încât să rămână bune și pentru ceilalți.' },
  { c: 'B', q: { text: 'Găsești pe hol o carte cu numele unui coleg pe ea. Ce faci?', var: ['i-o duc colegului', 'o păstrez', 'o arunc'], corect: 'i-o duc colegului', bine: 'Corect! Cartea e proprietatea lui. Un lucru găsit se duce stăpânului sau unui adult.', rau: 'Cartea nu devine a ta dacă ai găsit-o. E proprietatea colegului, așa că i-o duci înapoi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uită-te la două penare, cumpărate din același magazin, în aceeași zi. După un an, al lui Robert e curat și întreg. Al lui Paul e rupt, pătat de cerneală și fără fermoar.', s: { obiecte: PENARE } },
  { c: 'C', poza: 'gandeste', t: 'Paul nu a avut grijă de el. Probabil l-a aruncat peste tot.' },
  { c: 'B', poza: 'arata', t: 'Exact. Robert a avut grijă: a folosit penarul cum trebuie, l-a păstrat curat, l-a pus la locul lui și l-a reparat când s-a descusut. Paul a fost neglijent. Neglijența înseamnă să nu-ți pese ce se întâmplă cu lucrurile.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Care faptă arată neglijență?', var: ['las bicicleta în ploaie', 'îmi învelesc cărțile', 'pun jucăriile la loc'], corect: 'las bicicleta în ploaie', bine: 'Corect. Bicicleta lăsată în ploaie ruginește și se strică.', rau: 'Să învelești cărțile și să pui jucăriile la loc arată grijă. Bicicleta lăsată în ploaie arată neglijență.' } },
  { c: 'B', poza: 'arata', t: 'Neglijența costă. Un lucru stricat trebuie înlocuit, iar cineva a muncit pentru banii cu care a fost cumpărat. Grija face ca lucrurile să ne slujească ani la rând. Iar când nu mai avem nevoie de ele, le putem dărui altor copii.' },
  { c: 'B', q: { text: 'Ce poți face cu hainele care ți-au rămas mici, dar sunt încă bune?', var: ['le donez', 'le arunc la gunoi', 'le tai'], corect: 'le donez', bine: 'Bravo! Așa hainele bune își continuă viața la un alt copil.', rau: 'Hainele bune nu se aruncă. Le donăm, ca să le poarte un alt copil.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, lucrurile comune: băncile și cărțile clasei, mingile de la sală, leagănele din parc, scaunele din autobuz. Sunt ale tuturor, deci și ale tale. Dar tocmai de aceea sunt și ale colegului tău.', s: { obiecte: AL_CUI.filter((o) => ['h3', 'banca'].includes(o.k)).map((o) => ({ ...o, x: 312 })) } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut în parc o bancă pe care cineva a scrijelit cu o cheie.' },
  { c: 'B', poza: 'arata', t: 'Asta se numește vandalism: să strici sau să murdărești intenționat lucrurile comune. Cine face asta îi păgubește pe toți. Banca se repară din banii tuturor, iar până atunci nimeni nu se mai poate bucura de ea.', s: { obiecte: [{ k: 'banca', e: '🪑', x: 312, y: 150, m: 130 }, { k: 'vand', w: 'vandalism', box: true, bg: '#fecaca', m: 30, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Vezi pe cineva care strică leagănele din parc. Ce faci?', var: ['spun unui adult', 'mă alătur', 'mă fac că nu văd'], corect: 'spun unui adult', bine: 'Corect! Leagănele sunt ale tuturor, iar un adult poate opri stricăciunea.', rau: 'Nu ne alăturăm și nu ne prefacem. Spunem unui adult, pentru că leagănele sunt ale tuturor.' } },
  { c: 'B', poza: 'arata', t: 'În clasă putem avea grijă împreună de lucrurile comune. Facem un tabel cu responsabili: cine udă florile, cine aranjează colțul de lectură, cine verifică dacă s-au strâns mingile.', s: { obiecte: RESPONSABILI } },
  { c: 'C', poza: 'bucuros', t: 'Eu m-aș ocupa de cărțile din colțul de lectură!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm cu lucrurile.', s: { obiecte: [], card: { titlu: '⭐ Proprietatea și grija', randuri: ['Lucrurile pot fi ale mele, ale altora sau ale tuturor.', 'Ce e al altuia folosesc doar cu voie și dau înapoi întreg.', 'Grija păstrează lucrurile, neglijența le strică.', 'Lucrurile comune le ocrotim împreună.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Avem grijă de lucrurile noastre, cerem voie pentru ale altora și ocrotim lucrurile comune.' });
  return [
    e('Banca din parc este...', null, 'a tuturor', ['a mea', 'a nimănui']),
    e('Vrei să folosești radiera colegei. Ce faci întâi?', null, 'îi cer voie', ['o iau', 'o ascund']),
    e('Să-ți lași cărțile în ploaie este...', null, 'neglijență', ['grijă', 'curaj']),
    e('Să scrijelești o bancă din parc este...', null, 'vandalism', ['joacă', 'grijă']),
    e('Jucăriile pe care nu le mai folosești, dar sunt bune, le poți...', null, 'dona', ['strica', 'arunca în parc']),
    e('Grija față de lucruri înseamnă să...', null, 'le păstrez curate și întregi', ['le arunc oriunde', 'le stric']),
  ];
}
