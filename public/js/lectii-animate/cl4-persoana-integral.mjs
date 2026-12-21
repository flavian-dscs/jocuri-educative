// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre persoană – ce știm deja
// (substantivul, pronumele, verbul, singularul și pluralul); cele trei persoane (vorbitorul, interlocutorul, cel despre
// care vorbim; rolurile se schimbă în dialog; substantivele sunt la persoana a treia); singular și plural (eu și Ana:
// noi; tu și Dan: voi; Ana și Dan: ei); persoana la verb (terminația; a cânta, a merge, a fi, a avea; verbul fără
// pronume); persoana la trecut și la viitor (am / ai / a…, voi / vei / va…; „am cântat”: eu sau noi); persoana a doua
// în rugăminți și îndemnuri, politețea (dumneata, dumneavoastră); capcane (doi de i, aceeași formă la două persoane,
// „voi” pronume și „voi” din viitor); aplicăm: povestirea la persoana întâi și la persoana a treia.
// Programa: „intuirea persoanei”. Variantele De bază și Completă: cl4-persoana(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-persoana-integral', baza: 'cl4-persoana', titlu: 'Cine vorbește? Persoana (eu, tu, el…)', icon: '🗣️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-persoana'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cele trei persoane', 'Singular și plural', 'Persoana la verb', 'La trecut și la viitor', 'Rugăminți și politețe', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const GALBEN = '#fde68a', ALBASTRU = '#bfdbfe', VERDE = '#bbf7d0', ROZ = '#fbcfe8';
const prop = (k, w, y = 250, alt = {}) => ({ k, w, box: true, m: 28, x: 312, y, ...alt });
const emoji = (e, y = 100, m = 90) => ({ k: 'em', e, x: 312, y, m });
// tabelul unui verb la toate persoanele: [pronume, formă]; singularul în stânga, pluralul în dreapta
const tabel = (forme, { lum = [], bg = VERDE, dx = 75 } = {}) => [
  { k: 'h1', w: 'singular', m: 22, c: GALBEN, x: 160, y: 40 },
  { k: 'h2', w: 'plural', m: 22, c: GALBEN, x: 464, y: 40 },
  ...forme.flatMap(([p, v], i) => {
    const x = i < 3 ? 160 : 464, y = 120 + (i % 3) * 95;
    return [
      { k: `vp${i}`, w: p, m: 22, c: '#cbd5e1', x: x - dx, y },
      { k: `vv${i}`, w: v, box: true, bg, m: 24, x: x + 45, y, lumina: lum.includes(i) },
    ];
  }),
];
const PR = ['eu', 'tu', 'el, ea', 'noi', 'voi', 'ei, ele'];
const verb = (forme, opt) => tabel(PR.map((p, i) => [p, forme[i]]), opt);
const CANTA = ['cânt', 'cânți', 'cântă', 'cântăm', 'cântați', 'cântă'];
const MERGE_T = ['merg', 'merg + i', 'merg + e', 'merg + em', 'merg + eți', 'merg'];
const FI = ['sunt', 'ești', 'este', 'suntem', 'sunteți', 'sunt'];
const AVEA = ['am', 'ai', 'are', 'avem', 'aveți', 'au'];
const TRECUT = ['am cântat', 'ai cântat', 'a cântat', 'am cântat', 'ați cântat', 'au cântat'];
const VIITOR = ['voi cânta', 'vei cânta', 'va cânta', 'vom cânta', 'veți cânta', 'vor cânta'];
const STIM = [
  { k: 'a', w: 'substantiv: Ana, bunica, cartea', box: true, bg: ALBASTRU, m: 24, x: 312, y: 80 },
  { k: 'b', w: 'pronume: ține locul unui nume', box: true, bg: GALBEN, m: 24, x: 312, y: 170 },
  { k: 'c', w: 'verb: arată ce face cineva', box: true, bg: VERDE, m: 24, x: 312, y: 260 },
];
const ROLURI = [
  ...[['r1', '🗣️', 'vorbitorul', 'persoana I', 'eu'], ['r2', '👂', 'interlocutorul', 'persoana a II-a', 'tu'], ['r3', '👤', 'despre cine vorbim', 'persoana a III-a', 'el, ea']].flatMap(([k, e, w, l, p], i) => [
    { k: `${k}e`, e, x: 108 + i * 204, y: 80, m: 70 },
    { k: `${k}w`, w, l, box: true, bg: ALBASTRU, m: 19, x: 108 + i * 204, y: 190 },
    { k: `${k}p`, w: p, box: true, bg: GALBEN, m: 24, x: 108 + i * 204, y: 300 },
  ]),
];
const DIALOG = [
  { k: 'em', e: '👧📚👦', x: 312, y: 60, m: 60 },
  ...coloanaCuv([
    ['d1', 'Irina: Eu caut o carte cu dragoni.'],
    ['d2', 'Irina: Tu ai citit-o?'],
    ['d3', 'Andrei: Eu am citit-o! Ți-o aduc mâine.'],
  ], 160, { m: 21, bg: GALBEN }, 75),
];
const A_TREIA = [
  ...[['z1', '👵', 'bunica'], ['z2', '🐱', 'pisica'], ['z3', '📘', 'cartea'], ['z4', '🌧️', 'ploaia']].map(([k, e, l], i) => ({ k, e, l, m: 64, x: 90 + i * 148, y: 100 })),
  { k: 'zl', w: '= el, ea → persoana a III-a', box: true, bg: GALBEN, m: 24, x: 312, y: 260 },
];
const PLURAL = [
  ...[['q1', '🗣️🗣️', 'noi', 'persoana I, plural'], ['q2', '👂👂', 'voi', 'persoana a II-a, plural'], ['q3', '👤👤', 'ei, ele', 'persoana a III-a, plural']].flatMap(([k, e, w, l], i) => [
    { k: `${k}e`, e, x: 108 + i * 204, y: 90, m: 60 },
    { k: `${k}w`, w, l, box: true, bg: GALBEN, m: 26, x: 108 + i * 204, y: 210 },
  ]),
];
const GRUPURI = [
  ...[['Eu și Ana', 'noi', 'pictăm'], ['Tu și Dan', 'voi', 'pictați'], ['Ana și Dan', 'ei', 'pictează'], ['Ana și Ioana', 'ele', 'pictează']].flatMap(([a, b, c], i) => [
    { k: `ga${i}`, w: a, box: true, m: 22, x: 130, y: 70 + i * 85 },
    { k: `gs${i}`, w: '=', m: 28, c: '#fff', x: 250, y: 70 + i * 85 },
    { k: `gb${i}`, w: b, box: true, bg: GALBEN, m: 24, x: 330, y: 70 + i * 85 },
    { k: `gc${i}`, w: c, box: true, bg: VERDE, m: 24, x: 480, y: 70 + i * 85 },
  ]),
];
const AM = [
  prop('m1', 'Am cântat la serbare.', 80, { m: 26 }),
  { k: 'm2', w: 'eu? noi?', m: 26, c: '#fca5a5', x: 312, y: 150 },
  prop('m3', 'Eu am cântat la pian.', 240, { bg: VERDE, m: 24 }),
  prop('m4', 'Eu și Mara am cântat în cor.', 320, { bg: VERDE, m: 24 }),
];
const PORUNCI = [
  { k: 'p0', w: 'unei persoane', m: 22, c: GALBEN, x: 160, y: 50 },
  { k: 'p1', w: 'mai multora', m: 22, c: GALBEN, x: 464, y: 50 },
  ...coloanaCuv([['u1', 'Vino!'], ['u2', 'Citește!'], ['u3', 'Ajută-mă, te rog!']], 130, { m: 26 }, 85, 160),
  ...coloanaCuv([['v1', 'Veniți!'], ['v2', 'Citiți!'], ['v3', 'Ajutați-mă, vă rog!']], 130, { m: 26, bg: '#e0f2fe' }, 85, 464),
];
const POLITETE = [
  { k: 'em', e: '👩‍🏫📚', x: 312, y: 70, m: 70 },
  prop('po1', 'Doamnă bibliotecară, dumneavoastră ne arătați raftul?', 170, { bg: ROZ, m: 19 }),
  prop('po2', 'Vecine, dumneata ai văzut pisica?', 245, { bg: ROZ, m: 21 }),
  { k: 'po3', w: 'dumneavoastră → verbul la plural', m: 20, c: GALBEN, x: 312, y: 330 },
];
const DOI_I = [
  ...[['eu scriu', 'tu scrii'], ['eu știu', 'tu știi'], ['eu vin', 'tu vii']].flatMap(([a, b], i) => [
    { k: `ia${i}`, w: a, box: true, m: 28, x: 170, y: 80 + i * 95 },
    { k: `is${i}`, w: '→', m: 30, c: '#fff', x: 312, y: 80 + i * 95 },
    { k: `ib${i}`, w: b, box: true, bg: VERDE, m: 28, x: 454, y: 80 + i * 95 },
  ]),
  { k: 'il', w: 'tu: doi de i la sfârșit', m: 22, c: GALBEN, x: 312, y: 350 },
];
const ACEEASI = coloanaCuv([
  ['a1', 'eu sunt / ei sunt'],
  ['a2', 'eu citesc / ei citesc'],
  ['a3', 'el cântă / ei cântă'],
], 80, { m: 26, bg: GALBEN }, 80).concat([{ k: 'al', w: 'Căutăm cine face acțiunea.', m: 22, c: VERDE, x: 312, y: 330 }]);
const VOI = [
  prop('w1', 'Voi citiți o poveste.', 100, { bg: ALBASTRU }),
  { k: 'w2', w: 'voi = pronume: voi, copiii', m: 20, c: GALBEN, x: 312, y: 160 },
  prop('w3', 'Mâine voi citi o poveste.', 240, { bg: GALBEN }),
  { k: 'w4', w: 'voi citi = eu, în viitor', m: 20, c: GALBEN, x: 312, y: 300 },
];
const NARATOR = (lum) => [
  { k: 'na', w: 'persoana I', m: 20, c: GALBEN, x: 312, y: 35 },
  { k: 'nA1', w: 'Ieri am plantat un brad lângă școală.', box: true, m: 18, x: 312, y: 80, lumina: lum === 'A' },
  { k: 'nA2', w: 'Am săpat o groapă și am udat puietul.', box: true, m: 18, x: 312, y: 135, lumina: lum === 'A' },
  { k: 'nb', w: 'persoana a III-a', m: 20, c: GALBEN, x: 312, y: 215 },
  { k: 'nB1', w: 'Ieri, Vlad a plantat un brad lângă școală.', box: true, bg: '#e0f2fe', m: 18, x: 312, y: 260, lumina: lum === 'B' },
  { k: 'nB2', w: 'A săpat o groapă și a udat puietul.', box: true, bg: '#e0f2fe', m: 18, x: 312, y: 315, lumina: lum === 'B' },
];
const MARA = [
  emoji('🥗🍽️', 80, 70),
  prop('mr1', 'Mara: Am pregătit o salată și am pus masa.', 190, { m: 20 }),
  prop('mr2', 'Despre Mara: … ?', 280, { bg: GALBEN, m: 22 }),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre persoană: cine vorbește, cui îi vorbim și despre cine vorbim. O recunoaștem la pronume și la verb.', s: { obiecte: [emoji('🗣️', 170, 120)] } },
  { c: 'B', poza: 'arata', t: 'Începem cu un joc de detectiv. Îți spun o propoziție fără pronume, iar tu afli cine face acțiunea: Plecăm acum!', s: { obiecte: [emoji('🕵️', 90), prop('pr', 'Plecăm acum!', 240, { m: 34 })] } },
  { c: 'C', poza: 'bucuros', t: 'Noi! Se aude din verb: plecăm.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Dar întâi, ce știi deja. Substantivul numește ființe, lucruri sau fenomene. Pronumele ține locul unui nume. Verbul arată ce face cineva.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știi și numărul. Singularul înseamnă unul singur: un copil. Pluralul înseamnă mai mulți: copiii. Și pronumele, și verbul au singular și plural.', s: { obiecte: [prop('s1', 'un copil citește', 120, { bg: ALBASTRU }), prop('s2', 'copiii citesc', 230, { bg: GALBEN })] } },
  { c: 'B', q: { text: 'Ce face pronumele?', var: ['ține locul unui nume', 'arată o acțiune', 'arată o însușire'], corect: 'ține locul unui nume', bine: 'Bravo! În loc de Ana spunem ea. Ea este un pronume.', rau: 'Acțiunea o arată verbul. Pronumele ține locul unui nume: în loc de Ana spunem ea.' }, s: { obiecte: STIM } },

  // Cele trei persoane
  { cap: 2, c: 'B', poza: 'arata', t: 'Într-o discuție, fiecare are un rol. Persoana întâi este vorbitorul: eu. Persoana a doua este interlocutorul, adică cel căruia îi vorbim: tu. Persoana a treia este cel despre care vorbim: el, ea.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Rolurile se schimbă de la o replică la alta. Irina spune: Eu caut o carte cu dragoni. Tu ai citit-o? Andrei îi răspunde: Eu am citit-o! Ți-o aduc mâine.', s: { obiecte: DIALOG } },
  { c: 'B', q: { text: 'În replica lui Andrei, cine este persoana întâi?', var: ['Andrei', 'Irina', 'cartea'], corect: 'Andrei', bine: 'Bravo! Acum vorbește Andrei, deci el spune eu. Persoana ține de rolul din acea clipă.', rau: 'În prima replică vorbea Irina. Acum vorbește Andrei, deci el spune eu: Andrei este persoana întâi.' }, s: { obiecte: cu(DIALOG, 'd3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tot ce numim cu un substantiv este la persoana a treia: bunica, pisica, cartea, ploaia. Pe toate le putem înlocui cu el sau ea, pentru că despre ele vorbim.', s: { obiecte: A_TREIA } },
  { c: 'B', q: { text: '„Ploaia udă grădina.” La ce persoană este ploaia?', rostit: 'Ploaia udă grădina. La ce persoană este cuvântul ploaia?', var: ['a treia', 'întâi', 'a doua'], corect: 'a treia', bine: 'Corect! Vorbim despre ploaie. O putem înlocui cu ea: ea udă grădina.', rau: 'Ploaia nu vorbește și nu i se vorbește: vorbim despre ea. Este persoana a treia.' }, s: { obiecte: [emoji('🌧️'), prop('pr', 'Ploaia udă grădina.')] } },

  // Singular și plural
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare persoană are și plural. Noi înseamnă mai mulți vorbitori, voi înseamnă mai mulți cărora le vorbim, iar ei sau ele, mai mulți despre care vorbim.', s: { obiecte: PLURAL } },
  { c: 'B', poza: 'arata', t: 'Uneori acțiunea o fac mai mulți, legați prin și. Eu și Ana înseamnă noi. Tu și Dan înseamnă voi. Ana și Dan înseamnă ei, iar Ana și Ioana înseamnă ele.', s: { obiecte: GRUPURI } },
  { c: 'B', q: { text: 'Tu și sora ta … un tablou.', rostit: 'Ce verb se potrivește? Tu și sora ta, ceva, un tablou.', var: ['pictați', 'pictăm', 'pictează'], corect: 'pictați', bine: 'Bravo! Tu și sora ta înseamnă voi, deci voi pictați.', rau: 'Tu împreună cu sora ta înseamnă voi. Voi pictați.' }, s: { obiecte: [emoji('🖼️'), prop('pr', 'Tu și sora ta … un tablou.')] } },
  { c: 'B', q: { text: 'Eu și bunicul … la pescuit.', rostit: 'Ce verb se potrivește? Eu și bunicul, ceva, la pescuit.', var: ['mergem', 'mergeți', 'merg'], corect: 'mergem', bine: 'Corect! Eu împreună cu bunicul înseamnă noi: noi mergem.', rau: 'Când printre nume sunt eu, spunem noi. Noi mergem.' }, s: { obiecte: [emoji('🎣'), prop('pr', 'Eu și bunicul … la pescuit.')] } },

  // Persoana la verb
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, verbul. Și el arată persoana și numărul. Ascultă verbul a cânta: eu cânt, tu cânți, el cântă. Noi cântăm, voi cântați, ei cântă.', s: { obiecte: verb(CANTA) } },
  { c: 'B', poza: 'arata', t: 'Privește sfârșitul verbului a merge. Se schimbă de la o persoană la alta, iar partea aceasta se numește terminație. Terminația ne spune persoana, chiar dacă pronumele lipsește.', s: { obiecte: verb(MERGE_T, { lum: [1, 2, 3, 4], bg: GALBEN }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă spun citesc, se înțelege că eu citesc. Atunci de ce mai punem pronumele?' },
  { c: 'B', poza: 'arata', t: 'Îl punem când vrem să arătăm clar cine face acțiunea: Eu am adus mingea, nu tu! Altfel, verbul ne spune singur persoana.', s: { obiecte: [emoji('⚽'), prop('pr', 'Eu am adus mingea, nu tu!')] } },
  { c: 'B', poza: 'arata', t: 'Două verbe foarte des folosite își schimbă tot cuvântul. A fi: eu sunt, tu ești, el este, noi suntem, voi sunteți, ei sunt.', s: { obiecte: verb(FI) } },
  { c: 'B', poza: 'arata', t: 'Și a avea: eu am, tu ai, el are, noi avem, voi aveți, ei au. Merită să le știi pe de rost.', s: { obiecte: verb(AVEA, { bg: ALBASTRU }) } },
  { c: 'B', q: { text: '„Mergeți la bibliotecă?” Ce persoană și ce număr are verbul?', rostit: 'Mergeți la bibliotecă? Ce persoană și ce număr are verbul?', var: ['a doua, plural', 'a doua, singular', 'întâi, plural'], corect: 'a doua, plural', bine: 'Corect! Mergeți se potrivește cu voi: cei cărora le vorbim, mai mulți.', rau: 'Mergeți se potrivește cu voi. Voi înseamnă cei cărora le vorbim, mai mulți: persoana a doua, plural.' }, s: { obiecte: [emoji('📚'), prop('pr', 'Mergeți la bibliotecă?')] } },
  { c: 'B', q: { text: '„Suntem gata de drum.” Cine este gata?', rostit: 'Suntem gata de drum. Cine este gata?', var: ['noi', 'ei', 'voi'], corect: 'noi', bine: 'Bravo! Suntem se potrivește doar cu noi.', rau: 'Ei sunt, voi sunteți, dar noi suntem. Este vorba despre noi.' }, s: { obiecte: [emoji('🎒'), prop('pr', 'Suntem gata de drum.')] } },

  // La trecut și la viitor
  { cap: 5, c: 'B', poza: 'arata', t: 'Persoana se vede și la trecut. Ascultă: am cântat, ai cântat, a cântat, am cântat, ați cântat, au cântat. Aici, cuvântul mic din fața verbului arată persoana.', s: { obiecte: verb(TRECUT, { dx: 95, bg: ALBASTRU }) } },
  { c: 'B', poza: 'arata', t: 'Dar am cântat poate fi și eu, și noi. Atunci căutăm în restul propoziției. Eu am cântat la pian: unul singur. Eu și Mara am cântat în cor: noi, mai mulți.', s: { obiecte: AM } },
  { c: 'B', poza: 'arata', t: 'Și la viitor, cuvântul mic arată persoana: voi cânta, vei cânta, va cânta, vom cânta, veți cânta, vor cânta.', s: { obiecte: verb(VIITOR, { dx: 95, bg: GALBEN }) } },
  { c: 'B', q: { text: '„Ați terminat tema?” Cine a terminat?', rostit: 'Ați terminat tema? Cine a terminat?', var: ['voi', 'noi', 'ei'], corect: 'voi', bine: 'Bravo! Ați arată persoana a doua, plural: voi ați terminat.', rau: 'Noi am terminat, ei au terminat, dar voi ați terminat.' }, s: { obiecte: [emoji('📒'), prop('pr', 'Ați terminat tema?')] } },
  { c: 'B', q: { text: '„Vor sosi diseară.” Ce persoană are verbul?', rostit: 'Vor sosi diseară. Ce persoană are verbul?', var: ['a treia, plural', 'întâi, plural', 'a doua, singular'], corect: 'a treia, plural', bine: 'Corect! Vor sosi se potrivește cu ei sau ele.', rau: 'Noi vom sosi, voi veți sosi, dar ei vor sosi. Este persoana a treia, plural.' }, s: { obiecte: [emoji('🚆'), prop('pr', 'Vor sosi diseară.')] } },

  // Rugăminți și politețe
  { cap: 6, c: 'B', poza: 'arata', t: 'Persoana a doua apare când rugăm pe cineva sau îi dăm un îndemn. Vino! Citește! Așa spunem unei singure persoane. Veniți! Citiți! Așa spunem mai multora.', s: { obiecte: PORUNCI } },
  { c: 'B', q: { text: '„Închide ușa, te rog!” Cui îi vorbim?', rostit: 'Închide ușa, te rog! Cui îi vorbim?', var: ['unei singure persoane', 'mai multor persoane'], corect: 'unei singure persoane', bine: 'Corect! Mai multora le-am spune: Închideți ușa, vă rog!', rau: 'Închide și te rog se spun unei singure persoane. Mai multora le-am spune: Închideți ușa, vă rog!' }, s: { obiecte: cu(PORUNCI, ['u3', 'v3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când vorbim cu un adult, folosim pronumele de politețe. Dumneata e mai apropiat, pentru un vecin. Dumneavoastră e cel mai respectuos. Cu dumneavoastră, verbul stă la plural, chiar dacă vorbim cu o singură persoană.', s: { obiecte: POLITETE } },
  { c: 'B', q: { text: 'Domnule director, dumneavoastră … la serbare?', rostit: 'Ce verb se potrivește? Domnule director, dumneavoastră, ceva, la serbare?', var: ['veniți', 'vii', 'vine'], corect: 'veniți', bine: 'Corect! Cu dumneavoastră, verbul stă la persoana a doua, plural: veniți.', rau: 'Vii i-am spune unui prieten. Cu dumneavoastră, din politețe, spunem: veniți.' }, s: { obiecte: [emoji('👨‍💼🎭'), prop('pr', 'Domnule director, dumneavoastră … la serbare?', 250, { m: 22 })] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană este la scris. La persoana a doua, singular, unele verbe se termină cu doi de i. Eu scriu, tu scrii. Eu știu, tu știi. Eu vin, tu vii.', s: { obiecte: DOI_I } },
  { c: 'B', q: { text: 'Cum scriem corect?', var: ['Tu știi răspunsul.', 'Tu ști răspunsul.'], corect: 'Tu știi răspunsul.', bine: 'Bravo! Primul i e al verbului, ca în știu, al doilea arată persoana a doua.', rau: 'Spunem eu știu și tu știi. Primul i e al verbului, al doilea arată persoana a doua. Scriem doi de i.' }, s: { obiecte: cu(DOI_I, 'ib1', { lumina: true }) } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: aceeași formă la două persoane. Eu sunt și ei sunt. Eu citesc și ei citesc. El cântă și ei cântă. Ca să aflăm persoana, căutăm cine face acțiunea.', s: { obiecte: ACEEASI } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: cuvântul voi. În voi citiți, voi este pronume și înseamnă voi, copiii. În mâine voi citi, voi arată viitorul, iar cel care citește sunt eu.', s: { obiecte: VOI } },
  { c: 'B', q: { text: '„Voi desena un castel.” Cine va desena?', rostit: 'Voi desena un castel. Cine va desena?', var: ['eu', 'voi', 'ei'], corect: 'eu', bine: 'Excelent! Voi desena înseamnă eu, în viitor. Pentru voi am spune: veți desena.', rau: 'Atenție! Voi desena este viitorul pentru eu. Mai multora le-am spune: voi veți desena.' }, s: { obiecte: [emoji('🏰'), prop('pr', 'Voi desena un castel.')] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Persoana ne arată și cine povestește. Ascultă: Ieri am plantat un brad lângă școală. Am săpat o groapă și am udat puietul. Și acum: Ieri, Vlad a plantat un brad. A săpat o groapă și a udat puietul.', s: { obiecte: NARATOR() } },
  { c: 'B', poza: 'arata', t: 'În primul text, povestitorul spune ce a făcut chiar el: este o povestire la persoana întâi. În al doilea, povestitorul privește și spune ce face Vlad: este o povestire la persoana a treia.', s: { obiecte: NARATOR('A') } },
  { c: 'B', q: { text: '„Am deschis fereastra și am văzut o vrabie.” Ce face povestitorul?', rostit: 'Am deschis fereastra și am văzut o vrabie. Ce face povestitorul?', var: ['ia parte la întâmplare', 'doar privește'], corect: 'ia parte la întâmplare', bine: 'Corect! Verbele sunt la persoana întâi: este o povestire la persoana întâi.', rau: 'Am deschis și am văzut arată că povestitorul a făcut chiar el acele lucruri.' } },
  { c: 'B', poza: 'arata', t: 'Acum transformăm. Mara a scris despre ea: Am pregătit o salată și am pus masa. Povestim noi despre Mara, la persoana a treia.', s: { obiecte: MARA } },
  { c: 'B', q: { text: 'Cum povestim despre Mara, la persoana a treia?', var: ['Mara a pregătit o salată și a pus masa.', 'Mara am pregătit o salată și am pus masa.', 'Mara ați pregătit o salată și ați pus masa.'], corect: 'Mara a pregătit o salată și a pus masa.', bine: 'Bravo! Ai schimbat ambele verbe: a pregătit și a pus.', rau: 'Despre Mara vorbim, deci verbele trec la persoana a treia: a pregătit și a pus.' }, s: { obiecte: cu(MARA, 'mr2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Când schimb persoana, schimb toate verbele. Altfel nu se mai potrivesc.', s: { obiecte: cu(MARA, 'mr2', { w: 'Mara a pregătit o salată și a pus masa.', bg: VERDE, m: 20 }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Persoana întâi: cine vorbește (eu, noi).', 'Persoana a doua: cui îi vorbim (tu, voi).', 'Persoana a treia: despre cine vorbim (el, ea, ei, ele).', 'Substantivele sunt la persoana a treia: bunica, cartea.', 'Terminația verbului arată persoana: merg, mergi, mergem.', 'Eu și Ana înseamnă noi; tu și Dan înseamnă voi.', 'Cu dumneavoastră, verbul stă la plural: veniți.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Vorbitorul: cel care vorbește.', 'Interlocutorul: cel căruia îi vorbim.', 'Terminația: sfârșitul verbului, care se schimbă după persoană.', 'Pronume de politețe: dumneata, dumneavoastră.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Persoana arată rolul cuiva în discuție: întâi – cine vorbește; a doua – cui îi vorbim; a treia – despre cine vorbim.',
    'Pronumele personale: eu, tu, el, ea (singular); noi, voi, ei, ele (plural).',
    'Substantivele (bunica, pisica, cartea) sunt la persoana a treia: le înlocuim cu el, ea, ei, ele.',
    'Terminația verbului arată persoana și numărul, chiar fără pronume: merg, mergi, merge, mergem, mergeți, merg.',
    'La trecut și la viitor, cuvântul mic din fața verbului arată persoana: am / ai / a / ați / au; voi / vei / va / vom / veți / vor.',
    'Eu și Ana = noi; tu și Dan = voi; Ana și Dan = ei.',
    'Cu pronumele de politețe dumneavoastră, verbul stă la plural: veniți, aveți.',
    'Tu scrii, tu știi, tu vii: la persoana a doua, singular, aceste verbe au doi de i.',
  ],
  cuvinte: [
    { cuvant: 'vorbitorul', sens: 'cel care vorbește – persoana întâi' },
    { cuvant: 'interlocutorul', sens: 'cel căruia îi vorbim – persoana a doua' },
    { cuvant: 'terminația', sens: 'partea de la sfârșitul verbului care se schimbă după persoană' },
    { cuvant: 'pronume de politețe', sens: 'dumneata, dumneavoastră – le folosim cu respect' },
  ],
  intrebari: [
    { q: 'Ce persoană și ce număr are verbul din „Desenăm o hartă.”?', r: 'persoana întâi, plural (noi desenăm)' },
    { q: 'Completează: Tu și Dan … (a cânta) în cor.', r: 'cântați (tu și Dan = voi)' },
    { q: 'Treci la persoana a treia: „Am citit o carte.” (despre Ana)', r: 'Ana a citit o carte.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Persoana întâi vorbește, a doua ascultă, despre a treia se vorbește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cel care vorbește este persoana…', 'Cel care vorbește este persoana întâi, a doua sau a treia?', 'întâi', ['a doua', 'a treia']),
    e('Cel căruia îi vorbim este persoana…', 'Cel căruia îi vorbim este persoana întâi, a doua sau a treia?', 'a doua', ['întâi', 'a treia'], 'Cel căruia îi vorbim se numește interlocutor.'),
    e('Care pronume este de persoana a treia, plural?', null, 'ele', ['noi', 'tu'], 'Despre mai multe fete vorbim: ele.'),
    e('„Mergem la teatru.” Cine merge?', 'Mergem la teatru. Cine merge?', 'noi', ['voi', 'ei'], 'Verbul mergem se potrivește cu noi.'),
    // mediu
    e('Eu și fratele meu … mingea.', 'Ce verb se potrivește? Eu și fratele meu, ceva, mingea.', 'aducem', ['aduceți', 'aduce'], 'Eu și fratele meu înseamnă noi.'),
    e('Cum scriem corect?', null, 'Tu vii mâine?', ['Tu vi mâine?', 'Tu viii mâine?'], 'Eu vin, tu vii: la persoana a doua, doi de i.'),
    e('Voi … foarte atenți.', 'Ce formă se potrivește? Voi, ceva, foarte atenți.', 'sunteți', ['suntem', 'ești'], 'A fi: noi suntem, voi sunteți.'),
    e('„Au construit o căsuță.” Cine a construit?', 'Au construit o căsuță. Cine a construit?', 'ei', ['noi', 'voi'], 'Cuvântul au arată persoana a treia, plural.'),
    e('Doamnă învățătoare, dumneavoastră … tema?', 'Ce verb se potrivește? Doamnă învățătoare, dumneavoastră, ceva, tema?', 'corectați', ['corectezi', 'corectează'], 'Cu dumneavoastră, verbul stă la plural.'),
    // de gândire
    e('„Voi planta o floare.” Cine va planta?', 'Voi planta o floare. Cine va planta?', 'eu', ['voi', 'ei'], 'Voi planta este viitorul pentru eu. Pentru voi spunem: veți planta.'),
    e('„Vântul bate tare.” La ce persoană este vântul?', 'Vântul bate tare. La ce persoană este cuvântul vântul?', 'a treia', ['întâi', 'a doua'], 'Vorbim despre vânt: îl înlocuim cu el.'),
    e('Dan spune: Am udat florile. Cum povestim noi, la persoana a treia?', null, 'Dan a udat florile.', ['Dan am udat florile.', 'Dan ați udat florile.'], 'Despre Dan vorbim, deci verbul trece la persoana a treia.'),
    e('„Am câștigat meciul!” strigă echipa. Cine a câștigat?', 'Am câștigat meciul, strigă echipa. Cine a câștigat?', 'noi, toată echipa', ['eu, singur', 'voi'], 'Am câștigat poate fi eu sau noi; aici vorbește o echipă întreagă.'),
  ];
}
