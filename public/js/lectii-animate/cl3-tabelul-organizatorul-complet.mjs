// Limba și literatura română, clasa a III-a (varianta Completă): tabelul și organizatorul grafic – ce este un
// organizator grafic; tabelul construit dintr-un text (titlul tabelului, capul de tabel, rândurile, coloanele, celula),
// căutăm la întâlnirea rândului cu coloana și comparăm citind o coloană; ciorchinele cu ramuri (ideile principale și
// ideile secundare); diagrama Venn (deosebirile în părți, asemănările la mijloc); lanțul (ciclul de viață al
// fluturelui); capcane: rândul față de coloană, informația care lipsește din text (nu inventăm), cuvintele-cheie în
// loc de propoziții; aplicăm: scriem o comparație din diagrama Venn (și…, și…; dar, iar) și alegem organizatorul după scop.
// Varianta De bază: cl3-tabelul-organizatorul. Text original: „Prieteni mici din grădină”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabelul-organizatorul-complet', baza: 'cl3-tabelul-organizatorul', titlu: 'Tabelul și organizatorul grafic', icon: '🗂️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-tabelul-organizatorul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ORGANIZATORI = rand([['o1', '📋', 'tabelul'], ['o2', '🍇', 'ciorchinele'], ['o3', '⭕', 'diagrama Venn'], ['o4', '⛓️', 'lanțul']], 190, { m: 70 });

const TEXT = [
  { k: 'tt', w: 'Prieteni mici din grădină', x: 312, y: 50, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'În grădina bunicii lucrează mulți prieteni mici.'],
    ['r1', 'Albina trăiește în stup, culege nectar și polen și face miere.'],
    ['r2', 'Buburuza trăiește pe frunze și mănâncă păduchii care strică plantele.'],
    ['r3', 'Râma trăiește în pământ, mănâncă frunze putrede și afânează solul.'],
  ], 120, { m: 15 }, 70),
];

// tabelul: titlu, capul de tabel și câte un rând pentru fiecare viețuitoare
const XS = [80, 232, 392, 548];
const YT = (i) => 100 + i * 62;
const CAP = [['h1', 'viețuitoarea'], ['h2', 'unde trăiește'], ['h3', 'cu ce se hrănește'], ['h4', 'cum ne ajută']];
const DATE = [
  ['al', 'albina', 'în stup', 'nectar și polen', 'face miere'],
  ['bu', 'buburuza', 'pe frunze', 'păduchi de plante', 'apără plantele'],
  ['ra', 'râma', 'în pământ', 'frunze putrede', 'afânează solul'],
];
const TABEL = [
  { k: 'tit', w: 'Prieteni mici din grădină', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...CAP.map(([k, w], i) => ({ k, w, box: true, bg: '#fde68a', m: 15, x: XS[i], y: YT(0) })),
  ...DATE.flatMap(([k, ...val], r) => val.map((w, i) => ({ k: `${k}${i}`, w, box: true, ...(i === 0 ? { bg: '#e0f2fe' } : {}), m: 15, x: XS[i], y: YT(r + 1) }))),
];
const lum = (chei, lista = TABEL) => cu(lista, chei, { lumina: true });
const MELC = [
  ...TABEL,
  ...['melcul', 'în iarba umedă', '?', '?'].map((w, i) => ({ k: `me${i}`, w, box: true, ...(i === 0 ? { bg: '#e0f2fe' } : i > 1 ? { bg: '#fecdd3' } : {}), m: 15, x: XS[i], y: YT(4) })),
];

const CIORCHINE = [
  { k: 'cc', w: 'PĂDUREA', box: true, bg: '#fdba74', m: 30, x: 312, y: 215 },
  { k: 'c1', w: 'animale', box: true, bg: '#bbf7d0', m: 22, x: 150, y: 145 },
  { k: 'c2', w: 'copaci', box: true, bg: '#bbf7d0', m: 22, x: 474, y: 145 },
  { k: 'c3', w: 'sunete', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 305 },
  { k: 's1', w: 'urs', box: true, bg: '#fef3c7', m: 18, x: 60, y: 65 },
  { k: 's2', w: 'căprioară', box: true, bg: '#fef3c7', m: 18, x: 200, y: 65 },
  { k: 's3', w: 'stejar', box: true, bg: '#fef3c7', m: 18, x: 420, y: 65 },
  { k: 's4', w: 'fag', box: true, bg: '#fef3c7', m: 18, x: 560, y: 65 },
  { k: 's5', w: 'triluri de păsări', box: true, bg: '#fef3c7', m: 18, x: 160, y: 370 },
  { k: 's6', w: 'foșnet de frunze', box: true, bg: '#fef3c7', m: 18, x: 464, y: 370 },
];
const VULPE = { k: 's7', w: 'vulpe', box: true, bg: '#fef3c7', m: 18, x: 70, y: 220, lumina: true };

const VENN_CAP = [
  { k: 'va', w: 'doar ALBINA', box: true, bg: '#fde68a', m: 20, x: 110, y: 55 },
  { k: 'vm', w: 'AMÂNDOUĂ', box: true, bg: '#e9d5ff', m: 20, x: 312, y: 55 },
  { k: 'vv', w: 'doar FLUTURELE', box: true, bg: '#bfdbfe', m: 20, x: 514, y: 55 },
  { k: 've1', e: '🐝', x: 110, y: 135, m: 70 },
  { k: 've2', e: '🌼', x: 312, y: 135, m: 70 },
  { k: 've3', e: '🦋', x: 514, y: 135, m: 70 },
];
const VENN = [
  ...VENN_CAP,
  { k: 'a1', w: 'face miere', box: true, bg: '#fde68a', m: 17, x: 110, y: 225 },
  { k: 'a2', w: 'trăiește în stup', box: true, bg: '#fde68a', m: 17, x: 110, y: 285 },
  { k: 'm1', w: 'au șase picioare', box: true, bg: '#e9d5ff', m: 17, x: 312, y: 225 },
  { k: 'm2', w: 'se hrănesc cu nectar', box: true, bg: '#e9d5ff', m: 17, x: 312, y: 285 },
  { k: 'f1', w: 'a fost omidă', box: true, bg: '#bfdbfe', m: 17, x: 514, y: 225 },
  { k: 'f2', w: 'aripi colorate', box: true, bg: '#bfdbfe', m: 17, x: 514, y: 285 },
];
const ARIPI_GRESIT = { k: 'm3', w: 'au aripi', box: true, bg: '#fecdd3', m: 17, x: 110, y: 345, lumina: true };
const ARIPI_BINE = { k: 'm3', w: 'au aripi', box: true, bg: '#e9d5ff', m: 17, x: 312, y: 345, lumina: true };

const LANT = [
  { k: 'l0', w: 'Lanțul: viața fluturelui', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  ...[['l1', '🥚', 'ou', 'mai întâi'], ['l2', '🐛', 'omidă', 'apoi'], ['l3', '🍃', 'crisalidă', 'după aceea'], ['l4', '🦋', 'fluture', 'în final']].flatMap(([k, e, w, o], i) => [
    { k, e, x: 80 + i * 155, y: 170, m: 60 },
    { k: `${k}w`, w, box: true, bg: '#bbf7d0', m: 20, x: 80 + i * 155, y: 250 },
    { k: `${k}o`, w: o, m: 16, c: '#bfdbfe', x: 80 + i * 155, y: 300 },
  ]),
  ...[0, 1, 2].map((i) => ({ k: `lsa${i}`, w: '→', m: 34, x: 157 + i * 155, y: 245 })),
];

const SCOP = [
  { k: 'sh1', w: 'Ce vreau să fac?', m: 20, c: '#fde68a', x: 180, y: 50 },
  { k: 'sh2', w: 'Ce folosesc?', m: 20, c: '#fde68a', x: 490, y: 50 },
  ...[['caut și ordonez informații', 'tabelul'], ['adun idei despre ceva', 'ciorchinele'], ['compar două lucruri', 'diagrama Venn'], ['pun pașii în ordine', 'lanțul']].flatMap(([a, b], i) => [
    { k: `sa${i}`, w: a, box: true, m: 18, x: 180, y: 120 + i * 72 },
    { k: `sb${i}`, w: b, box: true, bg: '#bbf7d0', m: 18, x: 490, y: 120 + i * 72 },
  ]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să așezăm informațiile în ordine, ca să le înțelegem repede și să le ținem minte.' },
  { c: 'C', poza: 'gandeste', t: 'Anul trecut am lucrat cu tabele la matematică. Le folosim și la română?' },
  { c: 'B', poza: 'arata', t: 'Da! Tabelul este un organizator grafic. Un organizator grafic este un desen simplu care așază informațiile dintr-un text. Azi lucrăm cu patru: tabelul, ciorchinele, diagrama Venn și lanțul.', s: { obiecte: ORGANIZATORI } },
  { c: 'B', poza: 'arata', t: 'Pornim de la un text scris de mine, Prieteni mici din grădină. Albina trăiește în stup, culege nectar și polen și face miere. Buburuza trăiește pe frunze și mănâncă păduchii care strică plantele. Râma trăiește în pământ, mănâncă frunze putrede și afânează solul.', s: { obiecte: TEXT } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi alegem ce vrem să aflăm despre fiecare: unde trăiește, cu ce se hrănește, cum ne ajută. Acestea formează capul de tabel, adică primul rând. Deasupra scriem titlul tabelului.', s: { obiecte: lum(['tit', 'h1', 'h2', 'h3', 'h4']) } },
  { c: 'B', poza: 'arata', t: 'Rândurile merg de la stânga la dreapta, câte unul pentru fiecare viețuitoare. Coloanele merg de sus în jos, câte una pentru fiecare întrebare. Prima coloană ne spune despre cine este vorba.', s: { obiecte: lum(['al0', 'al1', 'al2', 'al3']) } },
  { c: 'B', poza: 'arata', t: 'Căsuța în care se întâlnesc un rând și o coloană se numește celulă. Într-o celulă scriem doar câteva cuvinte. Aici, pe rândul buburuzei și în coloana cu ce se hrănește: păduchi de plante.', s: { obiecte: lum(['bu0', 'h3', 'bu2']) } },
  { c: 'B', q: { text: 'Cum se numește căsuța în care se întâlnesc un rând și o coloană?', rostit: null, var: ['celula', 'capul de tabel', 'titlul'], corect: 'celula', bine: 'Bravo! Celula este căsuța de la întâlnirea unui rând cu o coloană. În ea scriem o singură informație.', rau: 'Capul de tabel este primul rând, iar titlul stă deasupra. Căsuța de la întâlnirea rândului cu coloana este celula.' } },
  { c: 'B', poza: 'arata', t: 'Așa căutăm o informație: mergem pe rândul viețuitoarei până sub coloana dorită. Cum ne ajută râma? Pe rândul ei, sub cum ne ajută, scrie: afânează solul.', s: { obiecte: lum(['ra0', 'h4', 'ra3']) } },
  { c: 'B', q: { text: 'Cu ce se hrănește albina?', rostit: null, var: ['nectar și polen', 'frunze putrede', 'păduchi de plante'], corect: 'nectar și polen', bine: 'Corect! Pe rândul albinei, sub cu ce se hrănește, scrie: nectar și polen.', rau: 'Mergem pe rândul albinei până sub coloana cu ce se hrănește. Acolo scrie: nectar și polen.' }, s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Tabelul ne ajută și să comparăm. Citim o coloană întreagă, de sus în jos: în stup, pe frunze, în pământ. Dintr-o privire vedem unde trăiește fiecare.', s: { obiecte: lum(['h2', 'al1', 'bu1', 'ra1']) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea organizator este ciorchinele. În mijloc scriem cuvântul principal. Legate de el stau ideile principale: animale, copaci, sunete. Iar lângă fiecare, ca boabele mici, ideile secundare.', s: { obiecte: CIORCHINE } },
  { c: 'C', poza: 'bucuros', t: 'Pot să adaug și eu o idee? Vulpea! O pun lângă animale.', s: { obiecte: [...CIORCHINE, VULPE] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine ai așezat-o! Vulpea este un animal, deci stă pe ramura animale, nu oriunde pe foaie. Așa, ideile rămân grupate.' },
  { c: 'B', q: { text: 'Pe ce ramură scriem cuvântul fag?', rostit: null, var: ['copaci', 'animale', 'sunete'], corect: 'copaci', bine: 'Bravo! Fagul este un copac, deci stă lângă stejar, pe ramura copaci.', rau: 'Fagul este un copac. Îl scriem pe ramura copaci, lângă stejar.' }, s: { obiecte: cu(CIORCHINE, ['c2', 's3', 's4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea organizator este diagrama Venn: două cercuri care se suprapun. Comparăm albina și fluturele. În stânga, ce are doar albina. În dreapta, ce are doar fluturele. La mijloc, ce au amândouă.', s: { obiecte: VENN_CAP } },
  { c: 'C', poza: 'gandeste', t: 'Albina are aripi. Atunci scriu au aripi în partea albinei.', s: { obiecte: [...VENN, ARIPI_GRESIT] } },
  { c: 'B', poza: 'arata', t: 'Gândește-te: și fluturele are aripi! Ce este adevărat pentru amândouă se numește asemănare și stă la mijloc. În părți scriem doar deosebirile.', s: { obiecte: [...VENN, ARIPI_BINE] } },
  { c: 'B', q: { text: 'Unde scriem: a fost omidă?', rostit: null, var: ['doar la fluture', 'la mijloc', 'doar la albină'], corect: 'doar la fluture', bine: 'Corect! Numai fluturele a fost omidă. Este o deosebire, deci stă în partea lui.', rau: 'Albina nu a fost omidă. E adevărat doar pentru fluture, deci scriem în partea fluturelui.' }, s: { obiecte: [...VENN, ARIPI_BINE] } },
  { c: 'B', poza: 'arata', t: 'Al patrulea organizator este lanțul: căsuțe legate cu săgeți, în ordine. Cuvintele mai întâi, apoi, după aceea și în final ne arată ordinea.', s: { obiecte: LANT.filter((o) => !/^l\d$/.test(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Iată viața fluturelui. Mai întâi este un ou, din care iese o omidă. După aceea, omida se închide într-o crisalidă. În final, din crisalidă apare fluturele.', s: { obiecte: LANT } },
  { c: 'B', q: { text: 'În lanțul vieții fluturelui, ce urmează după omidă?', rostit: null, var: ['crisalida', 'oul', 'albina'], corect: 'crisalida', bine: 'Bravo! Omida se închide în crisalidă, iar din ea iese fluturele.', rau: 'Urmărește săgețile: ou, omidă, crisalidă, fluture. După omidă vine crisalida.' }, s: { obiecte: cu(LANT, ['l2w', 'l3w'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rândul și coloana. Rândul stă culcat, ca rândurile din caiet. Coloana stă în picioare, ca o coloană de clădire.', s: { obiecte: [...lum(['bu0', 'bu1', 'bu2', 'bu3']), { k: 'eti', w: 'un rând', m: 18, c: '#bbf7d0', x: 312, y: 360 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu inventăm. Textul mai spune: Melcul trăiește prin iarba umedă. Dar nu spune cu ce se hrănește și cum ne ajută. În celulele acestea punem un semn de întrebare și căutăm în altă carte.', s: { obiecte: lum(['me0', 'me1', 'me2', 'me3'], MELC) } },
  { c: 'B', q: { text: 'Textul nu spune cum ne ajută melcul. Ce scriem în celulă?', rostit: null, var: ['un semn de întrebare', 'ce ghicim noi', 'face miere'], corect: 'un semn de întrebare', bine: 'Bravo! Un tabel bun spune doar ce știm sigur. Semnul de întrebare ne amintește să căutăm.', rau: 'Nu ghicim și nu copiem de la alt rând. Punem un semn de întrebare și căutăm informația în altă carte.' }, s: { obiecte: lum(['me3'], MELC) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: propozițiile lungi. În tabel și în ciorchine scriem cuvinte-cheie, adică puținele cuvinte importante. Nu scriem: Albina trăiește într-o căsuță care se numește stup. Scriem doar: în stup.', s: { obiecte: [{ k: 'lung', w: 'Albina trăiește într-o căsuță care se numește stup.', box: true, tai: true, m: 17, x: 312, y: 140 }, { k: 'scurt', w: 'în stup', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Ce scrii în ciorchine despre stejar?', rostit: null, var: ['stejar', 'Stejarul este un copac mare.', 'Am văzut un stejar ieri.'], corect: 'stejar', bine: 'Corect! Un singur cuvânt-cheie este de ajuns. Propozițiile le scriem mai târziu, în compunere.', rau: 'În ciorchine punem cuvinte-cheie, nu propoziții. Scriem doar: stejar.' }, s: { obiecte: cu(CIORCHINE, 's3', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Organizatorul ne ajută și să scriem. Din diagrama Venn facem un text de comparație. Și albina, și fluturele au șase picioare și se hrănesc cu nectar. Dar albina face miere, iar fluturele a fost omidă.', s: { obiecte: coloanaCuv([['p1', 'Și albina, și fluturele au șase picioare.'], ['p2', 'Amândouă se hrănesc cu nectar.'], ['p3', 'Dar albina face miere, iar fluturele a fost omidă.']], 110, { m: 18, bg: '#e0f2fe' }, 90) } },
  { c: 'C', poza: 'bucuros', t: 'Am observat! Pentru asemănări spun și albina, și fluturele. Pentru deosebiri spun dar sau iar.' },
  { c: 'B', poza: 'arata', t: 'Exact! Iar organizatorul îl alegem după scop, adică după ce vrem să facem. Uite tabelul alegerii.', s: { obiecte: SCOP } },
  { c: 'B', q: { text: 'Vrei să scrii o compunere despre iarnă, dar nu ai idei. Ce folosești întâi?', rostit: null, var: ['ciorchinele', 'lanțul', 'diagrama Venn'], corect: 'ciorchinele', bine: 'Bravo! Ciorchinele adună repede multe idei. Apoi le poți pune în ordine cu lanțul.', rau: 'Când căutăm idei, folosim ciorchinele: iarna în mijloc, ideile în jur.' }, s: { obiecte: cu(SCOP, ['sa1', 'sb1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să ții minte pașii pentru a planta o floare. Ce folosești?', rostit: null, var: ['lanțul', 'diagrama Venn', 'ciorchinele'], corect: 'lanțul', bine: 'Corect! Lanțul arată pașii în ordine: săpăm, punem sămânța, acoperim, udăm.', rau: 'Pașii au o ordine, deci folosim lanțul, cu săgeți de la un pas la altul.' }, s: { obiecte: cu(SCOP, ['sa3', 'sb3'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte organizatorii grafici.', s: { obiecte: [], card: { titlu: '⭐ Tabelul și organizatorul grafic', randuri: ['Tabelul: titlul, capul de tabel, rândurile, coloanele și celulele.', 'Ciorchinele: cuvântul principal în mijloc, ideile pe ramuri.', 'Diagrama Venn: deosebirile în părți, asemănările la mijloc.', 'Lanțul: pașii sau întâmplările, în ordine.', 'Scriem cuvinte-cheie și nu inventăm ce nu spune textul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Tabelul ordonează, ciorchinele adună idei, diagrama Venn compară, lanțul pune în ordine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește primul rând al tabelului, cu numele coloanelor?', null, 'capul de tabel', ['titlul', 'celula'], 'Primul rând spune ce scriem în fiecare coloană.'),
    b('Ce organizator folosești ca să compari doi colegi?', null, 'diagrama Venn', ['lanțul', 'ciorchinele']),
    b('Cum merge o coloană a tabelului?', null, 'de sus în jos', ['de la stânga la dreapta', 'în cerc'], 'Rândul stă culcat, coloana stă în picioare.'),
    // mediu
    e('Albina: în stup. Buburuza: pe frunze. Râma: în pământ. Cine trăiește pe frunze?', null, 'buburuza', ['albina', 'râma'], 'Căutăm în coloana unde trăiește și citim rândul.'),
    e('Ciorchinele ȘCOALA are ramurile obiecte, materii și oameni. Unde scrii creionul?', null, 'la obiecte', ['la materii', 'la oameni'], 'Creionul este un obiect, deci stă pe ramura obiecte.'),
    e('Și ariciul, și veverița trăiesc în pădure. Unde scrii asta în diagrama Venn?', null, 'la mijloc', ['doar la arici', 'doar la veveriță'], 'Asemănările stau la mijloc.'),
    // de gândire
    e('Lanțul: ou, omidă, ?, fluture. Ce lipsește?', null, 'crisalida', ['oul', 'floarea'], 'Omida se închide într-o crisalidă, apoi iese fluturele.'),
    e('Textul nu spune ce mănâncă melcul. Ce scrii în tabel?', null, 'un semn de întrebare', ['ce cred eu', 'ștergem tot rândul'], 'Nu inventăm: punem un semn de întrebare și căutăm în altă carte.'),
  ];
}
