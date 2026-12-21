// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre diagrama Venn – ce știm
// deja (a compara: asemănarea și deosebirea); ce este diagrama Venn (două cercuri care se suprapun, numite după
// matematicianul englez John Venn; zona comună și părțile din afară; criteriul de comparație); construcția în cinci
// pași (lucrurile comparate, criteriile, „la fel sau diferit?”, asemănările la mijloc, deosebirile în părți, în
// perechi, verificarea); comparăm personaje dintr-un text; comparăm două texte (textul literar și textul informativ);
// din diagramă în text (amândoi, și…, și…, la fel ca; iar, în schimb, pe când, spre deosebire de); capcane (aceeași
// idee în ambele părți, deosebiri fără pereche, ideea de la mijloc adevărată doar pentru unul; Venn sau tabel?);
// aplicăm pe o comparație nouă.
// Programa: „diagrama Venn”; CS 3.1 „realizarea unei diagrame Venn pornind de la aspectele comune și de la diferențe”.
// Texte originale: „Doi prieteni”, povestea „Veverița Ronțăilă” și textul informativ despre veverițe, de Bipo.
// Variantele De bază și Completă: cl4-diagrama-venn(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-diagrama-venn-integral', baza: 'cl4-diagrama-venn', titlu: 'Diagrama Venn: asemănări și deosebiri', icon: '⭕', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-diagrama-venn'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este diagrama Venn', 'Construim pas cu pas', 'Comparăm personaje', 'Comparăm două texte', 'Din diagramă în text', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_G = '#fde68a', C_V = '#bbf7d0', C_C = '#e0f2fe', C_R = '#fecdd3';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true });
const em = (e, x = 312, y = 110, m = 90, k = 'em') => ({ k, e, x, y, m });
const box = (k, w, y, bg = C_G, m = 22, x = 312, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const titlu = (w, k = 'tt') => ({ k, w, x: 312, y: 36, m: 24, c: C_G });
const XV = [110, 312, 514];
const BG = ['#fecdd3', '#e9d5ff', '#bfdbfe'];
// o diagramă Venn: capetele celor trei zone, câte un emoji și ideile din fiecare zonă (câte un rând pe criteriu)
const venn = (capete, emoji, zone, m = 16) => [
  ...capete.map((w, i) => box(`vc${i}`, w, 45, BG[i], 17, XV[i])),
  ...emoji.map((e, i) => em(e, XV[i], 115, 54, `ve${i}`)),
  ...zone.flatMap((lista, i) => lista.map(([k, w, rand]) => box(k, w, 190 + rand * 56, BG[i], m, XV[i]))),
];
// doar capetele și ideile numite
const doar = (lista, chei) => lista.filter((o) => /^v[ce]\d$/.test(o.k) || chei.includes(o.k));

const STIM = [
  box('s1', 'a compara = a căuta asemănări și deosebiri', 80, C_C, 20),
  box('s2', 'asemănarea: ce au la fel', 170, C_V, 22),
  box('s3', 'deosebirea: ce are doar unul', 250, C_R, 22),
];
const CREION = [em('✏️', 180, 110, 80, 'cr'), em('🖊️', 444, 110, 80, 'px'), box('a', 'amândouă: servesc la scris', 230, C_V, 20), box('b', 'creionul se șterge cu guma, pixul nu', 300, C_R, 19)];
const CERCURI = [
  em('⭕', 240, 190, 210, 'o1'), em('⭕', 384, 190, 210, 'o2'),
  box('z1', 'doar A', 190, BG[0], 18, 170), box('z2', 'AMÂNDOUĂ', 190, BG[1], 16, 312), box('z3', 'doar B', 190, BG[2], 18, 454),
  { k: 'jv', w: 'John Venn, matematician englez', m: 18, c: C_G, x: 312, y: 345 },
];
const ZONE = [
  box('z1', 'doar A', 80, BG[0], 20, 110, 'deosebiri'), box('z2', 'AMÂNDOUĂ', 80, BG[1], 20, 312, 'zona comună: asemănări'), box('z3', 'doar B', 80, BG[2], 20, 514, 'deosebiri'),
  box('cr', 'criteriul = aspectul după care comparăm', 230, C_C, 20),
  { k: 'ex', w: 'culoarea • mărimea • hrana • felul de a fi', m: 18, c: C_G, x: 312, y: 300 },
];
const PASI5 = [
  { k: 'ph', w: 'Construim o diagramă Venn', m: 24, c: C_G, x: 312, y: 40 },
  ...coloanaCuv([
    ['s1', '1. Aleg cele două lucruri pe care le compar.'],
    ['s2', '2. Stabilesc criteriile de comparație.'],
    ['s3', '3. La fiecare criteriu: la fel sau diferit?'],
    ['s4', '4. La fel: la mijloc. Diferit: în părți, în pereche.'],
    ['s5', '5. Verific fiecare idee de la mijloc.'],
  ], 100, { m: 18, bg: C_V }, 62),
];
const INSECTE = venn(['doar ALBINA', 'AMÂNDOI', 'doar FLUTURELE'], ['🐝', '🌼', '🦋'], [
  [['a1', 'trăiește în stup', 0], ['a2', 'face miere', 1]],
  [['c1', 'insecte', 0], ['c2', 'șase picioare', 1], ['c3', 'nectar din flori', 2]],
  [['f1', 'trăiește singur', 0], ['f2', 'nu face miere', 1]],
]);
const PRIETENI_T = [titlu('Doi prieteni'), ...coloanaCuv([
  ['p0', 'Matei și Radu sunt colegi de bancă.'],
  ['p1', 'Matei e vorbăreț și joacă fotbal în pauze.'],
  ['p2', 'Radu e liniștit și citește atlase în pauze.'],
  ['p3', 'Amândoi iubesc animalele și merg duminica'],
  ['p4', 'la adăpostul de câini, ca să-i plimbe.'],
  ['p5', 'Matei vrea să fie medic veterinar, iar Radu, explorator.'],
], 85, { m: 17 }, 50)];
const PRIETENI = venn(['doar MATEI', 'AMÂNDOI', 'doar RADU'], ['⚽', '🐕', '🗺️'], [
  [['m1', 'vorbăreț', 0], ['m2', 'joacă fotbal', 1], ['m3', 'medic veterinar', 2]],
  [['k1', 'colegi de bancă', 0], ['k2', 'iubesc animalele', 1], ['k3', 'merg la adăpost', 2]],
  [['r1', 'liniștit', 0], ['r2', 'citește atlase', 1], ['r3', 'explorator', 2]],
]);
const POVESTE = [titlu('Veverița Ronțăilă'), ...coloanaCuv([
  ['v0', 'Toamna, veverița Ronțăilă a ascuns alune în pământ'],
  ['v1', 'și a uitat unde.'],
  ['v2', 'Primăvara, a văzut într-un loc un alun mic răsărit.'],
  ['v3', '– Mi-am pus singură grădina! a râs ea.'],
], 100, { m: 17, bg: '#fef3c7' }, 60), em('🐿️', 312, 345, 50, 'vv')];
const INFO = [titlu('Veverițele'), ...coloanaCuv([
  ['i0', 'Toamna, veverițele ascund alune și ghinde'],
  ['i1', 'în multe locuri.'],
  ['i2', 'Unele nu mai sunt găsite.'],
  ['i3', 'Din ele cresc, cu timpul, copaci noi.'],
], 100, { m: 17, bg: C_C }, 60), em('🌰', 312, 345, 50, 'ga')];
const TEXTE = venn(['doar POVESTEA', 'AMÂNDOUĂ', 'doar INFORMATIV'], ['📜', '🐿️', '📘'], [
  [['t1', 'are un nume', 0], ['t2', 'veverița vorbește', 1], ['t3', 'întâmplare inventată', 2]],
  [['u1', 'despre veverițe', 0], ['u2', 'alune ascunse', 1], ['u3', 'cresc copaci noi', 2]],
  [['n1', 'toate veverițele', 0], ['n2', 'informații exacte', 1], ['n3', 'fără personaje', 2]],
], 15);
const CUVINTE = [
  box('w0', 'asemănări', 50, C_V, 20, 160), box('w1', 'deosebiri', 50, C_R, 20, 464),
  ...coloanaCuv([['a1', 'amândoi / amândouă'], ['a2', 'și…, și…'], ['a3', 'la fel ca']], 120, { m: 19, bg: C_V }, 60, 160),
  ...coloanaCuv([['d1', 'iar, în schimb'], ['d2', 'pe când'], ['d3', 'spre deosebire de']], 120, { m: 19, bg: C_R }, 60, 464),
];
const TEXT_P = [titlu('Doi prieteni, comparați'), ...coloanaCuv([
  ['x0', 'Și Matei, și Radu iubesc animalele.'],
  ['x1', 'Amândoi plimbă duminica câinii de la adăpost.'],
  ['x2', 'Matei e vorbăreț, pe când Radu e liniștit.'],
  ['x3', 'În pauze, Matei joacă fotbal, iar Radu citește.'],
  ['x4', 'Spre deosebire de Radu, Matei vrea să fie medic veterinar.'],
], 95, { m: 16, bg: C_C }, 56)];
const BICI = venn(['doar BICICLETA', 'AMÂNDOUĂ', 'doar TROTINETA'], ['🚲', '🪖', '🛴'], [
  [['b1', 'o pedalăm', 0], ['b2', 'stăm pe șa', 1]],
  [['e1', 'roți și ghidon', 0], ['e2', 'purtăm cască', 1]],
  [['o1', 'o împingem', 0], ['o2', 'stăm în picioare', 1]],
]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre diagrama Venn: ce este, cum o construim și cum o folosim ca să comparăm lucruri, personaje și texte.', s: { obiecte: [em('⭕', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri, la magazin, am ales între două ghiozdane. M-am uitat ce au la fel și ce au diferit.' },
  { c: 'B', poza: 'bucuros', t: 'Ai comparat! Azi învățăm să așezăm o comparație într-un desen simplu și ordonat: diagrama Venn.', s: { obiecte: [em('🎒', 200, 160, 90, 'e1'), em('🎒', 424, 160, 90, 'e2')] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. A compara înseamnă a căuta asemănările și deosebirile dintre două lucruri. Asemănarea este ce au la fel. Deosebirea este ce are doar unul dintre ele.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Încercăm cu creionul și pixul. Amândouă servesc la scris. Dar scrisul cu creionul se poate șterge cu guma, iar cel cu pixul, de obicei, nu.', s: { obiecte: CREION } },
  { c: 'B', q: { text: 'Creionul și pixul servesc amândouă la scris. Ce este aceasta?', var: ['o asemănare', 'o deosebire'], corect: 'o asemănare', bine: 'Corect! E ceva ce au la fel amândouă.', rau: 'Amândouă servesc la scris: au la fel. Deci este o asemănare.' }, s: { obiecte: lumina(CREION, 'a') } },
  { c: 'B', q: { text: 'Creionul se ascute, pixul nu. Ce este aceasta?', var: ['o deosebire', 'o asemănare'], corect: 'o deosebire', bine: 'Bravo! E ceva ce are doar unul dintre ele.', rau: 'Doar creionul se ascute. Ce are doar unul este o deosebire.' }, s: { obiecte: lumina(CREION, 'b') } },
  { c: 'C', poza: 'gandeste', t: 'Dar când sunt multe asemănări și deosebiri, le încurc!' },

  // Ce este diagrama Venn
  { cap: 2, c: 'B', poza: 'arata', t: 'De aceea folosim diagrama Venn. Ea are două cercuri care se suprapun la mijloc. Poartă numele unui matematician englez, John Venn.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'Fiecare cerc este unul dintre lucrurile comparate. Partea unde cercurile se suprapun se numește zona comună: acolo scriem asemănările. În părțile din afară scriem deosebirile.', s: { obiecte: ZONE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Comparăm după criterii. Criteriul este aspectul după care comparăm: culoarea, mărimea, hrana sau felul de a fi.', s: { obiecte: ZONE } },
  { c: 'B', q: { text: 'Unde scriem asemănările?', var: ['în zona comună, la mijloc', 'în părțile din afară', 'sub diagramă'], corect: 'în zona comună, la mijloc', bine: 'Corect! La mijloc, unde cercurile se suprapun, stă ce au la fel amândouă.', rau: 'În părțile din afară stau deosebirile. Asemănările stau la mijloc, în zona comună.' }, s: { obiecte: ZONE.slice(0, 3) } },
  { c: 'B', q: { text: 'Ce este un criteriu de comparație?', var: ['aspectul după care comparăm', 'o asemănare', 'titlul diagramei'], corect: 'aspectul după care comparăm', bine: 'Bravo! De exemplu: culoarea, hrana, felul de a fi.', rau: 'Criteriul este aspectul după care comparăm, de exemplu culoarea sau hrana.' }, s: { obiecte: lumina(ZONE, 'cr') } },

  // Construim pas cu pas
  { cap: 3, c: 'B', poza: 'arata', t: 'O diagramă Venn se construiește în cinci pași. Îi urmăm pe rând.', s: { obiecte: PASI5 } },
  { c: 'B', poza: 'arata', t: 'Comparăm albina și fluturele. Criteriile: ce sunt, câte picioare au, cu ce se hrănesc, unde trăiesc și ce produc.', s: { obiecte: doar(INSECTE, []) } },
  { c: 'B', poza: 'arata', t: 'Primul criteriu: ce sunt? Amândoi sunt insecte. La fel, deci scriem la mijloc. Câte picioare au? Amândoi au șase. Tot la mijloc.', s: { obiecte: doar(INSECTE, ['c1', 'c2']) } },
  { c: 'B', q: { text: 'Albina și fluturele se hrănesc amândoi cu nectar din flori. Unde scriem?', var: ['la mijloc', 'doar la albină', 'doar la fluture'], corect: 'la mijloc', bine: 'Corect! E adevărat pentru amândoi, deci e o asemănare.', rau: 'Amândoi beau nectar din flori. Ce au la fel scriem la mijloc.' }, s: { obiecte: doar(INSECTE, ['c1', 'c2', 'c3']) } },
  { c: 'B', poza: 'arata', t: 'Unde trăiesc? Albina trăiește în stup, cu familia ei. Fluturele trăiește singur, prin livezi și pajiști. E diferit, așa că scriem în părți, una în dreptul celeilalte.', s: { obiecte: doar(INSECTE, ['c1', 'c2', 'c3', 'a1', 'f1']) } },
  { c: 'B', q: { text: 'Albina face miere. Ce scriem la fluture, pe același criteriu?', var: ['nu face miere', 'are aripi colorate', 'trăiește singur'], corect: 'nu face miere', bine: 'Bravo! Deosebirile vin în perechi: același criteriu, răspunsuri diferite.', rau: 'Criteriul este ce produc. Albina face miere, fluturele nu face miere. Aripile sunt alt criteriu.' }, s: { obiecte: doar(INSECTE, ['c1', 'c2', 'c3', 'a1', 'f1', 'a2']) } },
  { c: 'B', poza: 'bucuros', t: 'Iată diagrama întreagă. La mijloc sunt trei asemănări. În părți sunt deosebirile, în perechi, pe rândul aceluiași criteriu.', s: { obiecte: INSECTE } },

  // Comparăm personaje
  { cap: 4, c: 'B', poza: 'arata', t: 'Diagrama Venn ne ajută și la lectură, când comparăm personaje. Ascultă textul Doi prieteni. Matei și Radu sunt colegi de bancă. Matei e vorbăreț și joacă fotbal în pauze. Radu e liniștit și citește atlase în pauze.', s: { obiecte: lumina(PRIETENI_T, ['p0', 'p1', 'p2']) } },
  { c: 'B', poza: 'arata', t: 'Amândoi iubesc animalele și merg duminica la adăpostul de câini, ca să-i plimbe. Matei vrea să fie medic veterinar, iar Radu, explorator.', s: { obiecte: lumina(PRIETENI_T, ['p3', 'p4', 'p5']) } },
  { c: 'B', poza: 'arata', t: 'La personaje, criteriile pot fi: cum sunt, ce fac, ce le place și ce vor să devină. Începem cu ce au la fel: sunt colegi de bancă și iubesc animalele.', s: { obiecte: doar(PRIETENI, ['k1', 'k2']) } },
  { c: 'B', q: { text: 'Unde scriem: merg duminica la adăpost?', var: ['la mijloc', 'doar la Matei', 'doar la Radu'], corect: 'la mijloc', bine: 'Corect! Merg amândoi, deci e o asemănare.', rau: 'Textul spune: amândoi merg duminica la adăpost. Scriem la mijloc.' }, s: { obiecte: doar(PRIETENI, ['k1', 'k2']) } },
  { c: 'B', q: { text: 'Matei e vorbăreț. Ce scriem la Radu, pe același criteriu?', var: ['e liniștit', 'citește atlase', 'iubește animalele'], corect: 'e liniștit', bine: 'Bravo! Criteriul este cum sunt: vorbăreț și liniștit fac pereche.', rau: 'Criteriul este cum sunt. Matei e vorbăreț, Radu e liniștit.' }, s: { obiecte: doar(PRIETENI, ['k1', 'k2', 'k3', 'm1']) } },
  { c: 'B', q: { text: 'Ce scriem la Radu, la criteriul ce vrea să devină?', var: ['explorator', 'medic veterinar', 'fotbalist'], corect: 'explorator', bine: 'Corect! Iată diagrama întreagă a celor doi prieteni.', rau: 'Medic veterinar vrea să fie Matei. Radu vrea să fie explorator.' }, s: { obiecte: PRIETENI } },

  // Comparăm două texte
  { cap: 5, c: 'B', poza: 'arata', t: 'Putem compara și două texte. Primul e o poveste. Toamna, veverița Ronțăilă a ascuns alune în pământ și a uitat unde. Primăvara, a văzut într-un loc un alun mic răsărit. Mi-am pus singură grădina! a râs ea.', s: { obiecte: POVESTE } },
  { c: 'B', poza: 'arata', t: 'Al doilea e un text informativ. Toamna, veverițele ascund alune și ghinde în multe locuri. Unele nu mai sunt găsite. Din ele cresc, cu timpul, copaci noi.', s: { obiecte: INFO } },
  { c: 'B', q: { text: 'Ce au în comun cele două texte?', var: ['din alunele uitate cresc copaci', 'veverița vorbește', 'veverița are un nume'], corect: 'din alunele uitate cresc copaci', bine: 'Corect! Amândouă textele spun asta, deci scriem la mijloc.', rau: 'Doar în poveste veverița vorbește și are un nume. Amândouă spun că din alunele uitate cresc copaci.' }, s: { obiecte: doar(TEXTE, ['u1', 'u2', 'u3']) } },
  { c: 'B', q: { text: 'Veverița vorbește și are un nume. Unde scriem?', var: ['doar la poveste', 'la mijloc', 'doar la textul informativ'], corect: 'doar la poveste', bine: 'Bravo! În textul informativ animalele nu vorbesc.', rau: 'Textul informativ nu dă nume și nu face animalele să vorbească. Scriem doar la poveste.' }, s: { obiecte: doar(TEXTE, ['u1', 'u2', 'u3', 't1', 't2']) } },
  { c: 'B', poza: 'arata', t: 'Diagrama ne arată ceva important. Povestea este un text literar: are personaje, întâmplări inventate și emoții. Textul informativ ne dă informații adevărate, despre toate veverițele.', s: { obiecte: TEXTE } },

  // Din diagramă în text
  { cap: 6, c: 'B', poza: 'arata', t: 'Din diagramă putem scrie un text de comparație. Întâi asemănările, cu amândoi, amândouă, și…, și…, la fel ca. Apoi deosebirile, pereche cu pereche, cu iar, în schimb, pe când, spre deosebire de.', s: { obiecte: CUVINTE } },
  { c: 'C', poza: 'bucuros', t: 'Încerc eu: Și albina, și fluturele sunt insecte. Albina trăiește în stup, pe când fluturele trăiește singur.' },
  { c: 'B', q: { text: 'Ce cuvinte arată o deosebire?', var: ['spre deosebire de', 'și…, și…', 'amândoi'], corect: 'spre deosebire de', bine: 'Corect! La fel arată și pe când, iar, în schimb.', rau: 'Amândoi și și…, și… arată asemănări. Spre deosebire de arată o deosebire.' }, s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Completează: „… Matei, … Radu iubesc animalele.”', rostit: 'Completează: ... Matei, ... Radu iubesc animalele.', var: ['Și…, și…', 'Spre deosebire de…', 'Pe când…'], corect: 'Și…, și…', bine: 'Bravo! Și Matei, și Radu iubesc animalele: o asemănare.', rau: 'Este o asemănare, deci folosim: Și Matei, și Radu iubesc animalele.' }, s: { obiecte: lumina(CUVINTE, 'a2') } },
  { c: 'B', poza: 'bucuros', t: 'Iată textul despre cei doi prieteni, scris din diagramă. Întâi asemănările, apoi deosebirile, pereche cu pereche.', s: { obiecte: TEXT_P } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: aceeași idee, scrisă în ambele părți. Dacă scrii are șase picioare și la albină, și la fluture, ai găsit de fapt o asemănare. Locul ei e la mijloc, o singură dată.', s: { obiecte: [{ ...box('x1', 'șase picioare', 200, BG[0], 18, 110), tai: true }, box('x2', 'șase picioare', 200, BG[1], 18, 312), { ...box('x3', 'șase picioare', 200, BG[2], 18, 514), tai: true }, em('🐝', 110, 110, 54, 'e1'), em('🦋', 514, 110, 54, 'e2')] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: deosebiri fără pereche. În dreptul lui trăiește în stup nu punem are aripi colorate. Sunt criterii diferite. Punem trăiește singur.', s: { obiecte: [box('y1', 'trăiește în stup', 200, BG[0], 18, 150), { ...box('y2', 'are aripi colorate', 150, BG[2], 18, 464), tai: true }, box('y3', 'trăiește singur', 250, C_V, 18, 464)] } },
  { c: 'B', q: { text: 'Care idee face pereche cu „Matei vrea să fie medic veterinar”?', rostit: 'Care idee face pereche cu: Matei vrea să fie medic veterinar?', var: ['Radu vrea să fie explorator', 'Radu e liniștit', 'Radu citește atlase'], corect: 'Radu vrea să fie explorator', bine: 'Corect! Același criteriu: ce vor să devină.', rau: 'Perechea trebuie să răspundă la același criteriu: ce vor să devină. Radu vrea să fie explorator.' }, s: { obiecte: PRIETENI } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: la mijloc ajunge ceva adevărat doar pentru unul. Verificăm fiecare idee de la mijloc cu și…, și…. Dacă cineva a scris acolo face miere, întrebăm: și albina, și fluturele fac miere? Nu! Deci o mutăm la albină.', s: { obiecte: lumina(INSECTE, ['c1', 'c2', 'c3']) } },
  { c: 'B', q: { text: 'Verificăm: „Și Matei, și Radu joacă fotbal în pauze.” E adevărat?', rostit: 'Verificăm: Și Matei, și Radu joacă fotbal în pauze. E adevărat?', var: ['nu, o mutăm la Matei', 'da, rămâne la mijloc'], corect: 'nu, o mutăm la Matei', bine: 'Bravo! Doar Matei joacă fotbal; Radu citește atlase.', rau: 'Radu citește atlase în pauze. Fotbalul este doar al lui Matei, deci îl mutăm în partea lui.' }, s: { obiecte: lumina(PRIETENI_T, ['p1', 'p2']) } },
  { c: 'B', poza: 'arata', t: 'Ultimul sfat: diagrama Venn e potrivită când comparăm două lucruri. Când comparăm mai multe lucruri, după aceleași criterii, tabelul e mai bun.', s: { obiecte: [em('⭕', 180, 130, 90, 'v'), em('📋', 444, 130, 90, 't'), box('vv', 'două lucruri', 260, C_V, 22, 180), box('tt2', 'mai multe lucruri', 260, C_C, 22, 444)] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum construiești tu. Comparăm bicicleta și trotineta. Criteriile: ce părți au, cum le punem în mișcare, cum stăm pe ele și ce purtăm pe cap.', s: { obiecte: doar(BICI, []) } },
  { c: 'B', q: { text: 'Amândouă au roți și ghidon. Unde scriem?', var: ['la mijloc', 'doar la bicicletă', 'doar la trotinetă'], corect: 'la mijloc', bine: 'Corect! Este o asemănare.', rau: 'Amândouă au roți și ghidon: ce au la fel scriem la mijloc.' }, s: { obiecte: doar(BICI, []) } },
  { c: 'B', q: { text: 'Bicicleta o punem în mișcare pedalând. Ce scriem la trotinetă, pe același criteriu?', var: ['o împingem cu piciorul', 'are ghidon', 'are roți mici'], corect: 'o împingem cu piciorul', bine: 'Bravo! Aceeași întrebare, cum o punem în mișcare, răspunsuri diferite.', rau: 'Criteriul este cum o punem în mișcare. Trotineta o împingem cu piciorul.' }, s: { obiecte: doar(BICI, ['e1', 'b1']) } },
  { c: 'B', q: { text: 'Verificăm: „Și pe bicicletă, și pe trotinetă purtăm cască.” Unde scriem?', rostit: 'Verificăm: Și pe bicicletă, și pe trotinetă purtăm cască. Unde scriem?', var: ['la mijloc', 'doar la bicicletă'], corect: 'la mijloc', bine: 'Corect! Casca ne apără capul pe amândouă.', rau: 'Propoziția cu și…, și… este adevărată: casca ne apără pe amândouă. Scriem la mijloc.' }, s: { obiecte: doar(BICI, ['e1', 'b1', 'o1']) } },
  { c: 'B', poza: 'bucuros', t: 'Iată diagrama ta! Acum poți scrie și textul: Și bicicleta, și trotineta au roți și ghidon. Bicicleta o pedalăm, pe când trotineta o împingem cu piciorul.', s: { obiecte: BICI } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Diagrama Venn: două cercuri care se suprapun.', 'Fiecare cerc este unul dintre lucrurile comparate.', 'La mijloc, în zona comună: asemănările.', 'În părți: deosebirile, în perechi, pe același criteriu.', 'Criteriul: aspectul după care comparăm.', 'Verific mijlocul cu și…, și….', 'Text: amândoi, și…, și…; pe când, spre deosebire de.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Asemănarea: ce au la fel amândouă.', 'Deosebirea: ce are doar unul.', 'Criteriul: aspectul după care comparăm.', 'Zona comună: mijlocul diagramei.', 'Diagrama Venn: după John Venn, matematician englez.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'A compara înseamnă a căuta asemănările (ce au la fel) și deosebirile (ce are doar unul).',
    'Diagrama Venn are două cercuri care se suprapun; fiecare cerc este unul dintre lucrurile comparate.',
    'La mijloc, în zona comună, scriem asemănările. În părțile din afară scriem deosebirile.',
    'Comparăm după criterii (culoarea, hrana, felul de a fi…). Deosebirile stau în perechi, pe același criteriu.',
    'Verificăm fiecare idee de la mijloc cu „și…, și…”: dacă nu e adevărată pentru amândouă, o mutăm.',
    'Putem compara obiecte, ființe, personaje și chiar texte (textul literar și textul informativ).',
    'În textul de comparație folosim „amândoi”, „și…, și…”, „la fel ca” și „iar”, „pe când”, „spre deosebire de”.',
    'Pentru două lucruri folosim diagrama Venn; pentru mai multe, tabelul.',
  ],
  cuvinte: [
    { cuvant: 'asemănare', sens: 'ceea ce au la fel lucrurile comparate' },
    { cuvant: 'deosebire', sens: 'ceea ce are doar unul dintre lucrurile comparate' },
    { cuvant: 'criteriu', sens: 'aspectul după care comparăm' },
    { cuvant: 'zona comună', sens: 'partea din mijloc, unde cercurile se suprapun' },
  ],
  intrebari: [
    { q: 'Compară mărul și para: unde scrii „sunt fructe”?', r: 'la mijloc, în zona comună (este o asemănare)' },
    { q: 'Câinele latră, pisica miaună. Unde scrii aceste idei?', r: 'în părți, în pereche: „latră” la câine, „miaună” la pisică (criteriul: ce sunet scoate)' },
    { q: 'Scrie o propoziție de comparație despre câine și pisică.', r: 'De exemplu: Și câinele, și pisica sunt animale de companie, dar câinele latră, pe când pisica miaună.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ce au la fel stă la mijloc; ce are doar unul stă în partea lui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte cercuri are diagrama Venn?', null, 'două', ['unul', 'cinci'], 'Fiecare cerc este un lucru comparat.'),
    e('Unde scriem asemănările?', null, 'la mijloc', ['în stânga', 'în dreapta']),
    e('Unde scriem deosebirile?', null, 'în părțile din afară', ['la mijloc', 'în titlu']),
    e('Comparăm câinele și pisica. Unde scriem: au patru picioare?', null, 'la mijloc', ['doar la câine', 'doar la pisică'], 'Amândoi au patru picioare.'),
    // mediu
    e('Ce este un criteriu de comparație?', null, 'aspectul după care comparăm', ['o asemănare', 'un cerc'], 'De exemplu: culoarea, hrana, felul de a fi.'),
    e('Comparăm soarele și luna. Soarele luminează ziua. Ce scriem la lună, pe același criteriu?', null, 'se vede mai ales noaptea', ['este rotundă', 'este pe cer'], 'Deosebirile vin în perechi, pe același criteriu.'),
    e('Ce cuvinte folosim pentru o asemănare?', null, 'și…, și…', ['pe când', 'spre deosebire de'], 'Și…, și… și amândoi arată ce au la fel.'),
    e('Ce cuvinte folosim pentru o deosebire?', null, 'pe când', ['amândoi', 'la fel ca'], 'Pe când, iar, în schimb arată deosebiri.'),
    e('Cine a dat numele diagramei Venn?', null, 'un matematician englez', ['un pictor', 'un explorator'], 'John Venn era matematician englez.'),
    // de gândire
    e('Un coleg a scris „au aripi” și la albină, și la fluture. Ce trebuie să facă?', null, 's-o mute la mijloc', ['s-o șteargă', 's-o lase așa'], 'O idee scrisă în ambele părți este o asemănare.'),
    e('Verificăm mijlocul: „Și peștele, și rața au pene.” Ce faci?', 'Verificăm mijlocul: Și peștele, și rața au pene. Ce faci?', 'o muți la rață', ['o lași la mijloc', 'o muți la pește'], 'Doar rața are pene.'),
    e('Vrei să compari șase orașe după mărime și râu. Ce folosești?', null, 'un tabel', ['o diagramă Venn', 'un desen'], 'Pentru mai multe lucruri, tabelul e mai bun.'),
    e('O poveste despre o vulpe care vorbește și un text informativ despre vulpe. Ce scrii doar la poveste?', null, 'vulpea vorbește', ['despre vulpe', 'vulpea are blană'], 'Doar în textul literar animalele vorbesc.'),
    e('Care este o pereche corectă de deosebiri?', null, 'Ana e blondă – Ioana e brunetă', ['Ana e blondă – Ioana iubește dansul', 'Ana e blondă – Ioana e blondă'], 'Perechea răspunde la același criteriu.'),
  ];
}
