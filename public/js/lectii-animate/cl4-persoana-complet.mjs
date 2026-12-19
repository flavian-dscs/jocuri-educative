// Limba și literatura română, clasa a IV-a (varianta Completă): persoana, pe larg – vorbitorul, interlocutorul și
// cel despre care vorbim; rolurile se schimbă de la o replică la alta; persoana și numărul; terminația verbului
// arată persoana chiar fără pronume (merg, mergi, mergem, mergeți); grupurile legate prin „și” (eu și Ana: noi; tu și
// Dan: voi); persoana la trecut (am, ai, a, am, ați, au) și ambiguitatea „am cântat”; persoana a doua în rugăminți și
// îndemnuri (vino, veniți); capcane: doi de i (tu scrii, tu știi, tu vii), aceeași formă la două persoane, politețea
// (dumneavoastră cu verbul la plural); aplicăm: povestirea la persoana întâi și la persoana a treia, transformarea
// unui text. Varianta De bază: cl4-persoana. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-persoana-complet', baza: 'cl4-persoana', titlu: 'Cine vorbește? Persoana (eu, tu, el…)', icon: '🗣️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-persoana'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const JOC = [
  { k: 'em', e: '🕵️', x: 312, y: 100, m: 90 },
  { k: 'pr', w: 'Plecăm acum!', box: true, m: 34, x: 312, y: 240 },
  { k: 'cine', w: 'Cine pleacă?', m: 24, c: '#fde68a', x: 312, y: 330 },
];
const ROLURI = [
  ...[['r1', '🗣️', 'vorbitorul', 'persoana I'], ['r2', '👂', 'interlocutorul', 'persoana a II-a'], ['r3', '👤', 'cel despre care vorbim', 'persoana a III-a']].flatMap(([k, e, w, l], i) => [
    { k: `${k}e`, e, x: 108 + i * 204, y: 90, m: 70 },
    { k: `${k}w`, w, box: true, bg: '#bfdbfe', m: i === 2 ? 15 : 19, x: 108 + i * 204, y: 200 },
    { k: `${k}l`, w: l, m: 20, c: '#fde68a', x: 108 + i * 204, y: 270 },
  ]),
  { k: 'rl', w: 'interlocutorul: cel căruia îi vorbim', m: 18, c: '#e0f2fe', x: 312, y: 350 },
];
const DIALOG = [
  { k: 'em', e: '👧📚👦', x: 312, y: 60, m: 60 },
  ...coloanaCuv([
    ['d1', 'Irina: Eu caut o carte cu dragoni.'],
    ['d2', 'Irina: Tu ai citit-o?'],
    ['d3', 'Andrei: Eu am citit-o! Ți-o aduc mâine.'],
  ], 160, { m: 21, bg: '#fde68a' }, 75),
];
// verbul „a merge” la toate persoanele; cu „cap” = true, arată terminația separat
const MERGE = (cap) => [
  { k: 'h1', w: 'singular', m: 22, c: '#fde68a', x: 160, y: 40 },
  { k: 'h2', w: 'plural', m: 22, c: '#fde68a', x: 464, y: 40 },
  ...[['eu', 'merg', 'merg'], ['tu', 'mergi', 'merg + i'], ['el, ea', 'merge', 'merg + e'], ['noi', 'mergem', 'merg + em'], ['voi', 'mergeți', 'merg + eți'], ['ei, ele', 'merg', 'merg']].flatMap(([p, v, t], i) => {
    const x = i < 3 ? 160 : 464, y = 120 + (i % 3) * 95;
    return [
      { k: `vp${i}`, w: p, m: 22, c: '#cbd5e1', x: x - 85, y },
      { k: `vv${i}`, w: cap ? t : v, box: true, bg: cap ? '#fde68a' : '#bbf7d0', m: 24, x: x + 45, y, lumina: cap && t !== v && i > 0 },
    ];
  }),
];
const GRUPURI = [
  ...[['Eu și Ana', 'noi', 'pictăm'], ['Tu și Dan', 'voi', 'pictați'], ['Ana și Dan', 'ei', 'pictează']].flatMap(([a, b, c], i) => [
    { k: `ga${i}`, w: a, box: true, m: 24, x: 130, y: 90 + i * 110 },
    { k: `gs${i}`, w: '=', m: 30, c: '#fff', x: 250, y: 90 + i * 110 },
    { k: `gb${i}`, w: b, box: true, bg: '#fde68a', m: 26, x: 330, y: 90 + i * 110 },
    { k: `gc${i}`, w: c, box: true, bg: '#bbf7d0', m: 26, x: 480, y: 90 + i * 110 },
  ]),
];
const HARTA = [
  { k: 'em', e: '🗺️', x: 312, y: 100, m: 90 },
  { k: 'pr', w: 'Desenăm o hartă a cartierului.', box: true, m: 28, x: 312, y: 250 },
];
const TRECUT = [
  { k: 'h1', w: 'singular', m: 22, c: '#fde68a', x: 160, y: 40 },
  { k: 'h2', w: 'plural', m: 22, c: '#fde68a', x: 464, y: 40 },
  ...[['eu', 'am cântat'], ['tu', 'ai cântat'], ['el, ea', 'a cântat'], ['noi', 'am cântat'], ['voi', 'ați cântat'], ['ei, ele', 'au cântat']].flatMap(([p, v], i) => {
    const x = i < 3 ? 160 : 464, y = 120 + (i % 3) * 95;
    return [
      { k: `tp${i}`, w: p, m: 22, c: '#cbd5e1', x: x - 95, y },
      { k: `tv${i}`, w: v, box: true, bg: '#bfdbfe', m: 24, x: x + 45, y },
    ];
  }),
];
const AM = [
  { k: 'm1', w: 'Am cântat la serbare.', box: true, m: 26, x: 312, y: 80 },
  { k: 'm2', w: 'eu? noi?', m: 26, c: '#fca5a5', x: 312, y: 150 },
  { k: 'm3', w: 'Eu am cântat la pian.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 240 },
  { k: 'm4', w: 'Eu și Mara am cântat în cor.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 320 },
];
const PORUNCI = [
  { k: 'p0', w: 'unei persoane', m: 22, c: '#fde68a', x: 160, y: 50 },
  { k: 'p1', w: 'mai multora', m: 22, c: '#fde68a', x: 464, y: 50 },
  ...coloanaCuv([['u1', 'Vino!'], ['u2', 'Citește!'], ['u3', 'Ajută-mă, te rog!']], 130, { m: 26 }, 85, 160),
  ...coloanaCuv([['v1', 'Veniți!'], ['v2', 'Citiți!'], ['v3', 'Ajutați-mă, vă rog!']], 130, { m: 26, bg: '#e0f2fe' }, 85, 464),
];
const DOI_I = [
  ...[['eu scriu', 'tu scrii'], ['eu știu', 'tu știi'], ['eu vin', 'tu vii']].flatMap(([a, b], i) => [
    { k: `ia${i}`, w: a, box: true, m: 28, x: 170, y: 90 + i * 100 },
    { k: `is${i}`, w: '→', m: 30, c: '#fff', x: 312, y: 90 + i * 100 },
    { k: `ib${i}`, w: b, box: true, bg: '#bbf7d0', m: 28, x: 454, y: 90 + i * 100 },
  ]),
  { k: 'il', w: 'tu: doi de i la sfârșit', m: 22, c: '#fde68a', x: 312, y: 370 },
];
const ACEEASI = coloanaCuv([
  ['a1', 'eu sunt / ei sunt'],
  ['a2', 'eu citesc / ei citesc'],
  ['a3', 'el cântă / ei cântă'],
], 90, { m: 26, bg: '#fde68a' }, 85).concat([{ k: 'al', w: 'Căutăm cine face acțiunea.', m: 22, c: '#bbf7d0', x: 312, y: 350 }]);
const POLITETE = [
  { k: 'em', e: '👩‍🏫📚', x: 312, y: 80, m: 70 },
  { k: 'po1', w: 'Doamnă bibliotecară,', box: true, m: 24, x: 312, y: 180 },
  { k: 'po2', w: 'dumneavoastră ne arătați raftul?', box: true, bg: '#fbcfe8', m: 24, x: 312, y: 245 },
  { k: 'po3', w: 'o singură persoană, verbul la plural', m: 20, c: '#fde68a', x: 312, y: 330 },
];
const NARATOR = (lum) => [
  { k: 'na', w: 'persoana I', m: 20, c: '#fde68a', x: 312, y: 35 },
  { k: 'nA1', w: 'Ieri am plantat un brad lângă școală.', box: true, m: 18, x: 312, y: 80, lumina: lum === 'A' },
  { k: 'nA2', w: 'Am săpat o groapă și am udat puietul.', box: true, m: 18, x: 312, y: 135, lumina: lum === 'A' },
  { k: 'nb', w: 'persoana a III-a', m: 20, c: '#fde68a', x: 312, y: 215 },
  { k: 'nB1', w: 'Ieri, Vlad a plantat un brad lângă școală.', box: true, bg: '#e0f2fe', m: 18, x: 312, y: 260, lumina: lum === 'B' },
  { k: 'nB2', w: 'A săpat o groapă și a udat puietul.', box: true, bg: '#e0f2fe', m: 18, x: 312, y: 315, lumina: lum === 'B' },
];
const MARA = [
  { k: 'em', e: '🥗🍽️', x: 312, y: 80, m: 70 },
  { k: 'mr1', w: 'Mara: Am pregătit o salată și am pus masa.', box: true, m: 20, x: 312, y: 190 },
  { k: 'mr2', w: 'Despre Mara: … ?', box: true, bg: '#fde68a', m: 22, x: 312, y: 280 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm pe larg cu persoana. Aflăm cum o recunoaștem la pronume și la verb, ce se întâmplă cu ea în dialog, când vorbim politicos și când povestim.' },
  { c: 'B', poza: 'arata', t: 'Începem cu un joc de detectiv. Îți spun o propoziție fără pronume, iar tu afli cine face acțiunea. Plecăm acum!', s: { obiecte: JOC } },
  { c: 'C', poza: 'bucuros', t: 'Noi! Se aude din verb: plecăm.' },
  { c: 'B', poza: 'arata', t: 'Exact, verbul te-a ajutat. Azi aflăm de ce se întâmplă asta și cum ne folosim de ea când vorbim și când scriem.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Persoana arată rolul cuiva într-o discuție. Persoana întâi este vorbitorul. Persoana a doua este interlocutorul, adică cel căruia îi vorbim. Persoana a treia este cel despre care vorbim.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Rolurile se schimbă de la o replică la alta. Irina spune: Eu caut o carte cu dragoni. Tu ai citit-o? Andrei îi răspunde: Eu am citit-o! Ți-o aduc mâine.', s: { obiecte: DIALOG } },
  { c: 'B', q: { text: 'În replica lui Andrei, cine este persoana întâi?', rostit: null, var: ['Andrei', 'Irina', 'cartea'], corect: 'Andrei', bine: 'Bravo! Acum vorbește Andrei, deci el spune eu. Persoana nu ține de om, ci de rolul lui în acea clipă.', rau: 'În prima replică vorbea Irina. Dar acum vorbește Andrei, deci el spune eu: Andrei este persoana întâi.' }, s: { obiecte: cu(DIALOG, 'd3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Persoana are și număr. La singular este o singură persoană, la plural sunt mai multe. Iată verbul a merge: eu merg, tu mergi, el merge. Noi mergem, voi mergeți, ei merg.', s: { obiecte: MERGE(false) } },
  { c: 'B', poza: 'arata', t: 'Privește sfârșitul verbului. Se schimbă de la o persoană la alta, iar partea aceasta se numește terminație. Terminația ne spune persoana și numărul, chiar dacă pronumele lipsește.', s: { obiecte: MERGE(true) } },
  { c: 'B', q: { text: '„Mergeți la bibliotecă?” Ce persoană și ce număr are verbul?', rostit: 'Mergeți la bibliotecă? Ce persoană și ce număr are verbul?', var: ['a doua, plural', 'a doua, singular', 'întâi, plural'], corect: 'a doua, plural', bine: 'Corect! Terminația din mergeți se potrivește cu voi: cei cărora le vorbim, mai mulți.', rau: 'Mergeți se potrivește cu voi. Voi înseamnă cei cărora le vorbim, mai mulți: persoana a doua, plural.' }, s: { obiecte: [{ k: 'em', e: '📚', x: 312, y: 110, m: 90 }, { k: 'pr', w: 'Mergeți la bibliotecă?', box: true, m: 30, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori acțiunea o fac mai mulți, legați prin și. Eu și Ana înseamnă noi: Eu și Ana pictăm. Tu și Dan înseamnă voi: Tu și Dan pictați. Ana și Dan înseamnă ei: Ana și Dan pictează.', s: { obiecte: GRUPURI } },
  { c: 'B', q: { text: 'Tu și sora ta … un tablou.', rostit: 'Ce verb se potrivește? Tu și sora ta, ceva, un tablou.', var: ['pictați', 'pictăm', 'pictează'], corect: 'pictați', bine: 'Bravo! Tu și sora ta înseamnă voi, deci voi pictați. Dacă ai fi spus eu și sora mea, ar fi fost noi pictăm.', rau: 'Tu împreună cu sora ta înseamnă voi. Voi pictați.' }, s: { obiecte: [{ k: 'em', e: '🖼️', x: 312, y: 110, m: 90 }, { k: 'pr', w: 'Tu și sora ta … un tablou.', box: true, m: 30, x: 312, y: 260 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Încearcă tu. Spune persoana și numărul verbului din propoziția: Desenăm o hartă a cartierului.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'Desenăm, adică noi desenăm. Este persoana întâi, plural!' },
  { c: 'B', poza: 'arata', t: 'Perfect. Acum, la timpul trecut. Ascultă: am cântat, ai cântat, a cântat, am cântat, ați cântat, au cântat. Aici, cuvântul mic din fața verbului arată persoana.', s: { obiecte: TRECUT } },
  { c: 'B', poza: 'arata', t: 'Dar atenție: am cântat poate fi și eu, și noi. Atunci căutăm în restul propoziției. Eu am cântat la pian: o singură persoană. Eu și Mara am cântat în cor: noi, mai multe persoane.', s: { obiecte: AM } },
  { c: 'B', q: { text: '„Ați terminat tema?” Cine a terminat?', rostit: 'Ați terminat tema? Cine a terminat?', var: ['voi', 'noi', 'ei'], corect: 'voi', bine: 'Bravo! Cuvântul ați arată persoana a doua, plural: voi ați terminat.', rau: 'Noi am terminat, ei au terminat, dar voi ați terminat. Deci este vorba de voi.' }, s: { obiecte: [{ k: 'em', e: '📒', x: 312, y: 110, m: 90 }, { k: 'pr', w: 'Ați terminat tema?', box: true, m: 30, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Persoana a doua apare și când rugăm pe cineva sau îi dăm un îndemn. Vino! Citește! Așa spunem unei singure persoane. Veniți! Citiți! Așa spunem mai multora.', s: { obiecte: PORUNCI } },
  { c: 'B', q: { text: '„Închide ușa, te rog!” Cui îi vorbim?', rostit: 'Închide ușa, te rog! Cui îi vorbim?', var: ['unei singure persoane', 'mai multor persoane'], corect: 'unei singure persoane', bine: 'Corect! Închide și te rog arată persoana a doua, singular. Mai multora le-am spune: Închideți ușa, vă rog!', rau: 'Închide și te rog se spun unei singure persoane. Mai multora le-am spune: Închideți ușa, vă rog!' }, s: { obiecte: cu(PORUNCI, ['u3', 'v3'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană este la scris. La persoana a doua, singular, unele verbe se termină cu doi de i. Eu scriu, tu scrii. Eu știu, tu știi. Eu vin, tu vii.', s: { obiecte: DOI_I } },
  { c: 'B', q: { text: 'Cu câți de i se termină verbul din: Tu scrii frumos?', rostit: null, var: ['doi', 'unul', 'trei'], corect: 'doi', bine: 'Bravo! Scrii are doi de i: unul este al verbului, ca în scriu, iar celălalt este terminația persoanei a doua.', rau: 'Spunem eu scriu și tu scrii. Primul i e al verbului, al doilea arată persoana a doua. Deci scriem doi de i.' }, s: { obiecte: cu(DOI_I, 'ib0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: aceeași formă la două persoane. Eu sunt și ei sunt. Eu citesc și ei citesc. El cântă și ei cântă. Ca să aflăm persoana, căutăm cine face acțiunea.', s: { obiecte: ACEEASI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: politețea. Dumneavoastră este un pronume de politețe, de persoana a doua. Chiar dacă vorbim cu un singur adult, verbul stă la plural: Doamnă bibliotecară, dumneavoastră ne arătați raftul?', s: { obiecte: POLITETE } },
  { c: 'B', q: { text: 'Domnule director, dumneavoastră … la serbare?', rostit: 'Ce verb se potrivește? Domnule director, dumneavoastră, ceva, la serbare?', var: ['veniți', 'vii', 'vine'], corect: 'veniți', bine: 'Corect! Cu dumneavoastră, verbul stă la persoana a doua, plural, chiar dacă directorul e unul singur: veniți.', rau: 'Vii i-am spune unui prieten. Cu dumneavoastră, din politețe, verbul stă la plural: veniți.' }, s: { obiecte: [{ k: 'em', e: '👨‍💼🎭', x: 312, y: 110, m: 90 }, { k: 'pr', w: 'Domnule director, dumneavoastră … la serbare?', box: true, m: 22, x: 312, y: 260 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Persoana ne ajută să înțelegem cine povestește. Ascultă primul text: Ieri am plantat un brad lângă școală. Am săpat o groapă și am udat puietul.', s: { obiecte: NARATOR('A') } },
  { c: 'B', poza: 'arata', t: 'Și al doilea text: Ieri, Vlad a plantat un brad lângă școală. A săpat o groapă și a udat puietul. Întâmplarea e aceeași, dar povestitorul e altul.', s: { obiecte: NARATOR('B') } },
  { c: 'B', poza: 'arata', t: 'În primul text, povestitorul spune ce a făcut chiar el și ia parte la întâmplare. Este o povestire la persoana întâi. În al doilea, povestitorul doar privește și spune ce face Vlad: o povestire la persoana a treia.', s: { obiecte: NARATOR() } },
  { c: 'B', q: { text: '„Am deschis fereastra și am văzut o vrabie pe pervaz.” Ce face povestitorul?', rostit: 'Am deschis fereastra și am văzut o vrabie pe pervaz. Ce face povestitorul?', var: ['ia parte la întâmplare', 'doar privește'], corect: 'ia parte la întâmplare', bine: 'Corect! Am deschis și am văzut arată că povestitorul a făcut chiar el acele lucruri. Este o povestire la persoana întâi.', rau: 'Verbele am deschis și am văzut sunt la persoana întâi. Povestitorul spune ce a făcut chiar el, deci ia parte la întâmplare.' } },
  { c: 'B', poza: 'arata', t: 'Acum transformăm. Mara a scris despre ea: Am pregătit o salată și am pus masa. Povestim noi despre Mara, la persoana a treia. Ce se schimbă?', s: { obiecte: MARA } },
  { c: 'B', q: { text: 'Cum povestim despre Mara, la persoana a treia?', rostit: null, var: ['Mara a pregătit o salată și a pus masa.', 'Mara am pregătit o salată și am pus masa.', 'Mara ați pregătit o salată și ați pus masa.'], corect: 'Mara a pregătit o salată și a pus masa.', bine: 'Bravo! Ai schimbat ambele verbe: am pregătit devine a pregătit, iar am pus devine a pus.', rau: 'Despre Mara vorbim, deci verbele trec la persoana a treia: a pregătit și a pus.' }, s: { obiecte: cu(MARA, 'mr2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Când schimb persoana, schimb toate verbele. Altfel nu se mai potrivesc.', s: { obiecte: cu(MARA, 'mr2', { w: 'Mara a pregătit o salată și a pus masa.', bg: '#bbf7d0', m: 20 }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știi acum despre persoană.', s: { obiecte: [], card: { titlu: '⭐ Persoana', randuri: ['Întâi: vorbitorul. A doua: interlocutorul. A treia: cel despre care vorbim.', 'Terminația verbului arată persoana: merg, mergi, mergem.', 'Eu și Ana înseamnă noi. Tu și Dan înseamnă voi.', 'Cu dumneavoastră, verbul stă la plural: veniți.', 'Povestim la persoana întâi sau la persoana a treia.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Persoana întâi vorbește, a doua ascultă, despre a treia se vorbește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cel căruia îi vorbim este persoana…', 'Cel căruia îi vorbim este persoana întâi, a doua sau a treia?', 'a doua', ['întâi', 'a treia'], 'Cel căruia îi vorbim se numește interlocutor.'),
    b('„Mergem la teatru.” Cine merge?', 'Mergem la teatru. Cine merge?', 'noi', ['voi', 'ei'], 'Verbul mergem se potrivește cu noi.'),
    b('Cum se numește partea de la sfârșitul verbului care se schimbă după persoană?', null, 'terminația', ['silaba', 'titlul'], 'Merg, mergi, mergem: se schimbă terminația.'),
    // mediu
    e('Eu și fratele meu … mingea.', 'Ce verb se potrivește? Eu și fratele meu, ceva, mingea.', 'aducem', ['aduceți', 'aduce'], 'Eu și fratele meu înseamnă noi.'),
    e('Cu câți de i scriem verbul din: Tu vii mâine?', null, 'doi', ['unul', 'trei'], 'Eu vin, tu vii: la persoana a doua, doi de i.'),
    e('Doamnă învățătoare, dumneavoastră … tema?', 'Ce verb se potrivește? Doamnă învățătoare, dumneavoastră, ceva, tema?', 'corectați', ['corectezi', 'corectează'], 'Cu dumneavoastră, verbul stă la plural.'),
    // de gândire
    e('„Au construit o căsuță pentru păsări.” Cine a construit?', 'Au construit o căsuță pentru păsări. Cine a construit?', 'ei', ['noi', 'voi'], 'Cuvântul au arată persoana a treia, plural.'),
    e('Dan spune: Am udat florile. Cum povestim noi, la persoana a treia?', null, 'Dan a udat florile.', ['Dan am udat florile.', 'Dan ați udat florile.'], 'Despre Dan vorbim, deci verbul trece la persoana a treia.'),
  ];
}
