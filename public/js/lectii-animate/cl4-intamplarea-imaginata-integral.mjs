// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre relatarea unei întâmplări
// imaginate – ce știm deja (relatarea unei întâmplări reale: cine, ce, când, unde; ordinea; timpul trecut; începutul,
// desfășurarea, încheierea); relatarea reală și relatarea imaginată; alt final (momentul de schimbare, „Ce-ar fi
// dacă…?”, un singur lucru schimbat, lanțul consecințelor, cuvintele de legătură); continuarea (pornește de la final,
// fără să-l schimbe; începuturi ca „A doua zi…”; o problemă nouă și rezolvarea ei); regulile (aceleași personaje,
// cu același fel de a fi, regulile lumii poveștii, „Mi-am imaginat…”, finalul arată ce s-a schimbat); exersăm pe o
// fabulă; capcane („totul a fost un vis”, continuarea care repetă povestea, personajul schimbat fără motiv); aplicăm
// planul relatării imaginate. Programa: „Relatarea unei întâmplări imaginate; CS 2.2: inventarea unui alt final la o
// poveste, imaginarea unei continuări”. Texte originale: „Zmeul Anei”, „Creionul bunicii”, „Cățelul de la poarta
// școlii”; fabula „Iepurele și broasca țestoasă”, după Esop (domeniul public). Variantele De bază și Completă:
// cl4-intamplarea-imaginata(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-intamplarea-imaginata-integral', baza: 'cl4-intamplarea-imaginata', titlu: 'Relatăm o întâmplare imaginată: alt final, o continuare', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-intamplarea-imaginata'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Reală sau imaginată', 'Alt final', 'O continuare', 'Regulile relatării', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const text = (titlu, randuri, y = 95, dy = 52) => [{ k: 'tt', w: titlu, x: 312, y: 40, m: 24, c: '#fde68a' }, ...coloanaCuv(randuri, y, { m: 16 }, dy)];

const INTREBARI = [
  { k: 'qi', e: '📰', x: 312, y: 70, m: 70 },
  { k: 'q1', w: 'Cine?', box: true, bg: '#bfdbfe', m: 22, x: 90, y: 180 },
  { k: 'q2', w: 'Ce s-a întâmplat?', box: true, bg: '#bfdbfe', m: 22, x: 260, y: 180 },
  { k: 'q3', w: 'Când?', box: true, bg: '#bfdbfe', m: 22, x: 420, y: 180 },
  { k: 'q4', w: 'Unde?', box: true, bg: '#bfdbfe', m: 22, x: 540, y: 180 },
  { k: 'qw', w: 'în ordine, la timpul trecut', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 290 },
];
const PARTI = [
  { k: 'pa1', w: 'începutul', l: 'cine, când, unde', box: true, bg: '#e0f2fe', m: 22, x: 312, y: 70 },
  { k: 'pa2', w: 'desfășurarea', l: 'ce s-a întâmplat, pe rând', box: true, bg: '#fef3c7', m: 22, x: 312, y: 170 },
  { k: 'pa3', w: 'încheierea', l: 'cum s-a terminat', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 270 },
];
const REAL_IMAG = [
  { k: 'ri1', e: '📰', x: 160, y: 110, m: 80 },
  { k: 'ri2', e: '💭', x: 464, y: 110, m: 80 },
  { k: 'rw1', w: 'relatarea reală', l: 'ce s-a întâmplat cu adevărat', box: true, bg: '#bfdbfe', m: 22, x: 160, y: 250 },
  { k: 'rw2', w: 'relatarea imaginată', l: 'ce am inventat noi', box: true, bg: '#fde68a', m: 22, x: 464, y: 250 },
];
const TERMENI = coloanaCuv([
  ['m1', 'alt final: un sfârșit nou al poveștii'],
  ['m2', 'continuarea: o întâmplare nouă, după final'],
  ['m3', 'momentul de schimbare: de aici pornește noul final'],
], 110, { m: 20, bg: '#e0f2fe' }, 90);
const ZMEU = text('Zmeul Anei', [
  ['z0', 'Ana și fratele ei, Victor, au lipit un zmeu colorat.'],
  ['z1', 'Duminică, l-au dus la concursul de zmee din parc.'],
  ['z2', 'Când le-a venit rândul, vântul a slăbit dintr-odată.'],
  ['z3', 'Zmeul se ridica puțin și cădea iar în iarbă.'],
  ['z4', 'Ana a observat că avea o coadă prea lungă și grea.'],
  ['z5', 'Au scurtat-o, iar zmeul s-a înălțat mai sus decât toate.'],
]);
const LANT = [
  ...coloanaCuv([
    ['l1', '1. Aleg momentul de schimbare.'],
    ['l2', '2. Întreb: Ce-ar fi dacă…? Schimb un singur lucru.'],
    ['l3', '3. Urmăresc lanțul, până la noul final.'],
  ], 90, { m: 20, bg: '#e0f2fe' }, 85),
  { k: 'lan', e: '🔗', x: 312, y: 340, m: 56 },
];
const ALT = text('Alt final: vântul prea tare', [
  ['y0', 'Vântul a suflat prea tare, iar sfoara s-a rupt.'],
  ['y1', 'Din această cauză, zmeul a zburat peste gard.'],
  ['y2', 'A aterizat în curtea unei grădinițe.'],
  ['y3', 'Copiii de acolo au ieșit să afle al cui este.'],
  ['y4', 'I l-au dat Anei, cu un soare zâmbitor desenat pe el.'],
  ['y5', 'N-au câștigat concursul, dar au câștigat prieteni noi.'],
]);
const LEG = [
  { k: 'lg', w: 'Cuvinte care leagă lanțul:', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 60 },
  { k: 'g1', w: 'din această cauză', box: true, m: 22, x: 170, y: 170 },
  { k: 'g2', w: 'de aceea', box: true, m: 22, x: 454, y: 170 },
  { k: 'g3', w: 'așa că', box: true, m: 22, x: 170, y: 270 },
  { k: 'g4', w: 'în cele din urmă', box: true, m: 22, x: 454, y: 270 },
];
const INCEPUT = [
  { k: 'ct', w: 'Continuarea pornește de la final', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([['i1', 'A doua zi, …'], ['i2', 'După o săptămână, …'], ['i3', 'Într-o dimineață, …'], ['i4', 'Peste un an, …']], 110, { m: 22, bg: '#e0f2fe' }, 62),
];
const CREION = text('Creionul bunicii', [
  ['c0', 'Irina a primit de la bunica un creion cu vârful auriu.'],
  ['c1', 'Tot ce desena cu el prindea viață, dar numai până seara.'],
  ['c2', 'A desenat un nor, ca să-și ude florile din cameră.'],
  ['c3', 'Norul a crescut și a plouat peste toată camera!'],
  ['c4', 'Irina a desenat un soare, iar camera s-a uscat.'],
]);
const CREION_C = text('Continuarea: scara', [
  ['d0', 'A doua zi, creionul mai ajungea pentru un singur desen.'],
  ['d1', 'Pe drum, Irina a auzit o pisică mieunând într-un copac.'],
  ['d2', 'S-a gândit bine și a desenat o scară lungă.'],
  ['d3', 'Pisica a coborât pe ea, treaptă cu treaptă.'],
  ['d4', 'Seara, scara a dispărut, dar pisica dormea acasă.'],
]);
const REGULI = [
  { k: 'rt', w: 'Regulile întâmplării imaginate', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['g1', '🎭 aceleași personaje, cu același fel de a fi'],
    ['g2', '🌍 regulile lumii poveștii rămân'],
    ['g3', '📣 anunț: Mi-am imaginat…'],
    ['g4', '⏳ povestesc în ordine, la timpul trecut'],
    ['g5', '✨ finalul arată ce s-a schimbat'],
  ], 95, { m: 19, bg: '#e0f2fe' }, 60),
];
const FAB = [
  ...text('Iepurele și broasca țestoasă (după Esop)', [
    ['f0', 'Iepurele râdea de broasca țestoasă că merge încet.'],
    ['f1', 'Ea l-a chemat la o întrecere.'],
    ['f2', 'Iepurele a luat-o înainte, apoi s-a culcat la umbră.'],
    ['f3', 'Broasca a mers fără oprire și a ajuns prima.'],
  ], 100, 56),
  { k: 'ie', e: '🐇', x: 230, y: 330, m: 60 },
  { k: 'br', e: '🐢', x: 394, y: 330, m: 60 },
];
const FAB_ALT = [...FAB.filter((o) => !['ie', 'br'].includes(o.k)), { k: 'fa', w: 'Alt final: iepurele câștigă, dar o felicită pe broască.', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 330 }];
const capcana = (e, w) => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg: '#fecdd3', m: 20, x: 312, y: 270, tai: true }];
const PLAN = [
  { k: 'pl', w: 'Planul relatării imaginate', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['p1', '1. Spun de la ce poveste pornesc.'],
    ['p2', '2. Anunț: Mi-am imaginat…'],
    ['p3', '3. Spun momentul și ce s-a schimbat.'],
    ['p4', '4. Povestesc în ordine, la timpul trecut.'],
    ['p5', '5. Închei cu finalul nou.'],
  ], 95, { m: 19, bg: '#e0f2fe' }, 62),
];
const CATEL = [
  ...text('Cățelul de la poarta școlii', [
    ['k0', 'În fiecare dimineață, un cățel alb aștepta la poarta școlii.'],
    ['k1', 'Copiii îl salutau, iar paznicul îi dădea apă.'],
    ['k2', 'Într-o zi, directoarea l-a dus la veterinar'],
    ['k3', 'și i-a făcut o căsuță lângă poartă.'],
  ], 100, 56),
  { k: 'cat', e: '🐕', x: 312, y: 330, m: 60 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre relatarea unei întâmplări imaginate: cum inventăm alt final pentru o poveste și cum îi imaginăm o continuare.', s: { obiecte: [{ k: 'ic', e: '✏️💭', x: 312, y: 170, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică pot schimba o poveste cum vreau eu?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Aproape cum vrei. Dar întâi, ce știi deja. Când relatăm o întâmplare adevărată, spunem cine a participat, ce s-a întâmplat, când și unde. Povestim în ordine și la timpul trecut.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Orice relatare are trei părți. Începutul spune cine, când și unde. Desfășurarea spune, pe rând, ce s-a întâmplat. Încheierea spune cum s-a terminat.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'În ce parte a relatării spunem cum s-a terminat întâmplarea?', var: ['în încheiere', 'la început', 'în desfășurare'], corect: 'în încheiere', bine: 'Corect! Încheierea spune cum s-a terminat totul.', rau: 'Începutul spune cine, când și unde, iar desfășurarea ce s-a întâmplat. Sfârșitul îl spunem în încheiere.' }, s: { obiecte: lumina(PARTI, 'pa3') } },
  { c: 'B', q: { text: 'La ce timp povestim de obicei o întâmplare?', var: ['la timpul trecut', 'la timpul viitor', 'amestecat'], corect: 'la timpul trecut', bine: 'Bravo! Întâmplarea s-a petrecut deja: a plecat, a văzut, s-a întors.', rau: 'Întâmplarea s-a petrecut deja, așa că o povestim la timpul trecut: a plecat, a văzut.' }, s: { obiecte: lumina(INTREBARI, 'qw') } },

  // Reală sau imaginată
  { cap: 2, c: 'B', poza: 'arata', t: 'Relatarea reală spune ce s-a întâmplat cu adevărat. Relatarea imaginată spune o întâmplare inventată de noi. Azi inventăm pornind de la o poveste pe care o știm.', s: { obiecte: REAL_IMAG } },
  { c: 'B', poza: 'arata', t: 'O poveste o putem schimba în două feluri. Alt final înseamnă un sfârșit nou. Continuarea înseamnă o întâmplare nouă, după sfârșit. Iar locul de unde pornește noul final se numește momentul de schimbare.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Mihai povestește cum a zburat pe spatele unui dragon prietenos. Ce fel de relatare este?', var: ['imaginată', 'reală'], corect: 'imaginată', bine: 'Corect! Dragonii nu există, deci Mihai a inventat întâmplarea.', rau: 'Un zbor pe un dragon nu se poate întâmpla cu adevărat. Relatarea este imaginată.' }, s: { obiecte: lumina(REAL_IMAG, 'rw2') } },
  { c: 'B', q: { text: 'Ce este continuarea unei povești?', var: ['ce se întâmplă după final', 'un alt titlu', 'începutul poveștii'], corect: 'ce se întâmplă după final', bine: 'Bravo! Continuarea merge mai departe de unde s-a oprit povestea.', rau: 'Continuarea nu schimbă începutul și nici titlul. Ea spune ce se întâmplă după final.' }, s: { obiecte: lumina(TERMENI, 'm2') } },

  // Alt final
  { cap: 3, c: 'B', poza: 'arata', t: 'Ascultă povestea Zmeul Anei. Ana și fratele ei, Victor, au lipit un zmeu colorat și l-au dus duminică la concursul de zmee din parc.', s: { obiecte: lumina(ZMEU, ['z0', 'z1']) } },
  { c: 'B', poza: 'arata', t: 'Când le-a venit rândul, vântul a slăbit. Zmeul cădea iar și iar în iarbă. Ana a observat că avea o coadă prea grea. Au scurtat-o, iar zmeul s-a înălțat mai sus decât toate.', s: { obiecte: lumina(ZMEU, ['z2', 'z3', 'z4', 'z5']) } },
  { c: 'B', poza: 'arata', t: 'Alt final se face în trei pași. Alegem momentul de schimbare. Întrebăm: Ce-ar fi dacă…? și schimbăm un singur lucru. Apoi urmărim, ca pe un lanț, ce se întâmplă din cauza schimbării, până la noul final.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Aleg momentul cu vântul. Ce-ar fi dacă vântul ar fi suflat prea tare? Sfoara s-a rupt și, din această cauză, zmeul a zburat peste gard, în curtea unei grădinițe.', s: { obiecte: lumina(ALT, ['y0', 'y1', 'y2']) } },
  { c: 'B', poza: 'arata', t: 'Copiii de acolo au ieșit să afle al cui este zmeul și i l-au dat Anei, cu un soare zâmbitor desenat pe el. Ana și Victor n-au câștigat concursul, dar au câștigat prieteni noi.', s: { obiecte: lumina(ALT, ['y3', 'y4', 'y5']) } },
  { c: 'B', q: { text: 'De unde a pornit acest final nou?', var: ['de la vântul prea tare', 'de la coada scurtată', 'de la hârtia colorată'], corect: 'de la vântul prea tare', bine: 'Corect! Am schimbat un singur lucru, vântul, iar restul a urmat din el.', rau: 'Primul rând al finalului nou spune ce s-a schimbat: vântul a suflat prea tare. Acesta este momentul de schimbare.' }, s: { obiecte: lumina(ALT, 'y0') } },
  { c: 'B', poza: 'arata', t: 'Observă cuvintele care leagă întâmplările din lanț: din această cauză, de aceea, așa că, în cele din urmă. Ele arată că fiecare întâmplare o aduce pe următoarea.', s: { obiecte: LEG } },
  { c: 'B', q: { text: 'Ce cuvinte arată că o întâmplare o aduce pe următoarea?', var: ['din această cauză', 'a fost odată', 'și-am încălecat pe-o șa'], corect: 'din această cauză', bine: 'Bravo! Ele leagă cauza de urmarea ei.', rau: 'A fost odată începe un basm, iar a doua formulă îl încheie. Lanțul îl legăm cu din această cauză, de aceea, așa că.' }, s: { obiecte: LEG } },

  // O continuare
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, continuarea. Ea nu schimbă nimic din poveste. Pornește de unde s-a terminat povestea și spune ce s-a întâmplat după. O începem cu cuvinte ca: a doua zi, după o săptămână, într-o dimineață.', s: { obiecte: INCEPUT } },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea Creionul bunicii. Irina a primit de la bunica un creion cu vârful auriu. Tot ce desena cu el prindea viață, dar numai până seara. A desenat un nor ca să-și ude florile, dar a plouat peste toată camera! A desenat repede un soare și camera s-a uscat.', s: { obiecte: CREION } },
  { c: 'B', poza: 'arata', t: 'O continuare bună aduce o problemă nouă și rezolvarea ei. A doua zi, creionul mai ajungea pentru un singur desen. Pe drum, Irina a auzit o pisică mieunând sus, într-un copac.', s: { obiecte: lumina(CREION_C, ['d0', 'd1']) } },
  { c: 'B', poza: 'arata', t: 'S-a gândit bine și a desenat o scară lungă. Pisica a coborât pe ea, treaptă cu treaptă. Seara, scara a dispărut, dar pisica dormea de mult acasă.', s: { obiecte: lumina(CREION_C, ['d2', 'd3', 'd4']) } },
  { c: 'B', q: { text: 'Care este problema nouă din continuare?', var: ['o pisică blocată în copac', 'ploaia din cameră', 'soarele desenat'], corect: 'o pisică blocată în copac', bine: 'Bravo! Ploaia și soarele sunt din povestea veche. Continuarea aduce ceva nou.', rau: 'Ploaia și soarele sunt din povestea veche. Problema nouă este pisica din copac.' }, s: { obiecte: lumina(CREION_C, 'd1') } },
  { c: 'B', q: { text: 'De ce a dispărut scara seara?', var: ['desenele trăiesc doar până seara', 'a luat-o vântul', 'a șters-o Irina'], corect: 'desenele trăiesc doar până seara', bine: 'Corect! Continuarea a păstrat regula poveștii.', rau: 'În poveste, tot ce desenează creionul trăiește doar până seara. Continuarea a păstrat această regulă.' }, s: { obiecte: lumina(CREION, 'c1') } },

  // Regulile relatării
  { cap: 5, c: 'B', poza: 'arata', t: 'Fie că inventăm alt final, fie o continuare, respectăm câteva reguli. Personajele rămân aceleași și au același fel de a fi. Regulile lumii poveștii rămân la fel.', s: { obiecte: lumina(REGULI, ['g1', 'g2']) } },
  { c: 'B', poza: 'arata', t: 'Spunem de la început că am inventat: Mi-am imaginat alt final. Povestim în ordine, la timpul trecut, ca la orice relatare. Iar finalul arată ce s-a schimbat pentru personaje.', s: { obiecte: lumina(REGULI, ['g3', 'g4', 'g5']) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau ca personajul să se schimbe?' },
  { c: 'B', poza: 'arata', t: 'Se poate, dar spunem de ce: a pățit ceva sau a învățat ceva. Un personaj lăudăros nu devine dintr-odată timid, fără niciun motiv.', s: { obiecte: lumina(REGULI, 'g1') } },
  { c: 'B', q: { text: 'Cum începi corect relatarea unei întâmplări imaginate?', var: ['Mi-am imaginat alt final.', 'Știu sigur că s-a întâmplat.', 'Ieri am văzut asta.'], corect: 'Mi-am imaginat alt final.', bine: 'Corect! Cine ascultă știe de la început că povestea e inventată.', rau: 'Cine ascultă trebuie să știe că am inventat. Începem cu: Mi-am imaginat alt final.' }, s: { obiecte: lumina(REGULI, 'g3') } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Exersăm pe o fabulă a lui Esop. Iepurele râdea de broasca țestoasă că merge încet, iar ea l-a chemat la o întrecere. Iepurele a luat-o înainte, apoi s-a culcat la umbră. Broasca a mers fără oprire și a ajuns prima.', s: { obiecte: FAB } },
  { c: 'C', poza: 'gandeste', t: 'Ce-ar fi dacă iepurele nu s-ar fi culcat? Atunci iepurele a câștigat. Și gata, s-a terminat.', s: { obiecte: lumina(FAB, 'f2') } },
  { c: 'B', poza: 'arata', t: 'Ai ales bine momentul de schimbare. Dar finalul e prea scurt: nu aflăm ce s-a schimbat. De exemplu: iepurele a trecut primul linia de sosire, a văzut-o pe broască venind fără să renunțe și n-a mai râs de ea, ci a felicitat-o.', s: { obiecte: FAB_ALT } },
  { c: 'B', q: { text: 'Ce s-a schimbat în finalul nou?', var: ['iepurele n-a mai râs de ea', 'broasca a zburat', 'iepurele a dormit'], corect: 'iepurele n-a mai râs de ea', bine: 'Corect! Iepurele câștigă, dar învață să o respecte pe broască.', rau: 'La început, iepurele râdea de broască. În finalul nou, o felicită. Aceasta este schimbarea.' }, s: { obiecte: lumina(FAB_ALT, 'fa') } },
  { c: 'C', poza: 'bucuros', t: 'Am și o continuare! Peste o lună, iepurele a rugat-o pe broască: Mă înveți și pe mine să nu renunț? De atunci, se antrenează împreună în fiecare dimineață.', s: { obiecte: FAB } },
  { c: 'B', q: { text: 'Ce ai păstrat din fabulă în continuarea ta?', var: ['aceleași personaje', 'aceeași întrecere, repetată', 'personaje noi'], corect: 'aceleași personaje', bine: 'Bravo! Personajele rămân aceleași, dar întâmplarea e nouă.', rau: 'Continuarea păstrează personajele, dar nu repetă întrecerea. Aduce o întâmplare nouă.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: și deodată m-am trezit, totul fusese un vis. Acest final șterge tot ce s-a întâmplat. E o scurtătură, nu un final adevărat.', s: { obiecte: capcana('💤', 'Totul fusese un vis!') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: continuarea care repetă povestea. Dacă duminica următoare vântul slăbește iar și coada e iar prea grea, nu am inventat nimic nou.', s: { obiecte: capcana('🔁', 'Iar vânt slab, iar coada grea…') } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: încălcăm regulile lumii poveștii. Zmeul Anei e o poveste din viața de zi cu zi. Dacă zmeul începe să vorbească, povestea se rupe. Într-un basm, minunile își au locul, dar aici nu.', s: { obiecte: capcana('🪁', 'Zmeul a zis: Mulțumesc, Ana!') } },
  { c: 'B', q: { text: 'Care este o continuare bună pentru Zmeul Anei?', var: ['un zmeu nou, dăruit bunicului', 'iar vânt slab, iar coada grea', 'totul a fost un vis'], corect: 'un zmeu nou, dăruit bunicului', bine: 'Corect! E o întâmplare nouă, cu aceleași personaje.', rau: 'Repetarea și visul sunt capcane. Un zmeu dăruit bunicului aduce o întâmplare nouă.' } },
  { c: 'B', q: { text: 'Vulpea din poveste este vicleană. Ce i se potrivește într-o continuare?', var: ['pune la cale un șiretlic', 'devine timidă fără motiv', 'uită cum o cheamă'], corect: 'pune la cale un șiretlic', bine: 'Bravo! Personajul își păstrează felul de a fi.', rau: 'Vulpea rămâne vicleană. Se poate schimba doar dacă avem un motiv.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum aplicăm. La concursul de povești al clasei, tema este o continuare. Iată planul unei relatări imaginate, pe care îl poți folosi oricând.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Pornim de la povestea Cățelul de la poarta școlii. În fiecare dimineață, un cățel alb aștepta la poarta școlii. Copiii îl salutau, iar paznicul îi dădea apă. Într-o zi, directoarea i-a făcut o căsuță lângă poartă.', s: { obiecte: CATEL } },
  { c: 'C', poza: 'bucuros', t: 'Pornesc de la povestea Cățelul de la poarta școlii. Mi-am imaginat o continuare. Într-o luni dimineață, căsuța era goală, iar noi ne-am îngrijorat. Doamna învățătoare a vorbit cu paznicul și am aflat că bucătăreasa școlii îl adoptase. Acum cățelul vine în vizită în fiecare vineri.' },
  { c: 'B', q: { text: 'Ce problemă nouă a adus continuarea colegului?', var: ['căsuța era goală', 'cățelul aștepta la poartă', 'paznicul îi dădea apă'], corect: 'căsuța era goală', bine: 'Corect! Celelalte erau deja în poveste.', rau: 'Cățelul de la poartă și apa de la paznic sunt din poveste. Problema nouă este căsuța goală.' }, s: { obiecte: CATEL } },
  { c: 'B', q: { text: 'Ce a făcut continuarea ușor de urmărit?', var: ['ordinea întâmplărilor', 'cuvintele foarte lungi', 'vorbitul foarte repede'], corect: 'ordinea întâmplărilor', bine: 'Bravo! Întâi căsuța goală, apoi întrebarea, apoi vestea bună.', rau: 'Ascultătorii urmăresc ușor o relatare spusă în ordine: întâi căsuța goală, apoi întrebarea, apoi vestea bună.' }, s: { obiecte: lumina(PLAN, 'p4') } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Relatarea imaginată spune o întâmplare inventată de noi.', 'Alt final: aleg momentul de schimbare și întreb: Ce-ar fi dacă…?', 'Schimb un singur lucru și urmăresc lanțul, până la finalul nou.', 'Continuarea pornește de la final: o problemă nouă și rezolvarea ei.', 'Păstrez personajele, felul lor de a fi și regulile poveștii.', 'Anunț: Mi-am imaginat… și povestesc în ordine, la trecut.', 'Fără „totul a fost un vis” și fără să repet povestea.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Alt final: un sfârșit nou al poveștii.', 'Continuarea: o întâmplare nouă, după final.', 'Momentul de schimbare: de aici pornește finalul nou.', 'Lanțul: fiecare întâmplare o aduce pe următoarea.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Relatarea reală spune ce s-a întâmplat cu adevărat; relatarea imaginată spune o întâmplare inventată de noi.',
    'Orice relatare are început (cine, când, unde), desfășurare (ce s-a întâmplat, pe rând) și încheiere (cum s-a terminat).',
    'Alt final: aleg momentul de schimbare, întreb „Ce-ar fi dacă…?”, schimb un singur lucru și urmăresc ce urmează, până la finalul nou.',
    'Leg întâmplările cu: din această cauză, de aceea, așa că, în cele din urmă.',
    'Continuarea pornește de la final, fără să-l schimbe („A doua zi…”), și aduce o problemă nouă și rezolvarea ei.',
    'Păstrez aceleași personaje, cu același fel de a fi, și regulile lumii poveștii.',
    'Anunț că am inventat („Mi-am imaginat…”) și povestesc în ordine, la timpul trecut. Finalul arată ce s-a schimbat.',
    'Evit „totul a fost un vis” și continuarea care repetă povestea.',
  ],
  cuvinte: [
    { cuvant: 'relatare imaginată', sens: 'povestirea unei întâmplări inventate' },
    { cuvant: 'alt final', sens: 'un sfârșit nou, inventat, al poveștii' },
    { cuvant: 'continuare', sens: 'o întâmplare nouă, care începe după finalul poveștii' },
    { cuvant: 'moment de schimbare', sens: 'locul din poveste de unde pornește finalul nou' },
  ],
  intrebari: [
    { q: 'Care sunt cei trei pași pentru a inventa alt final?', r: 'aleg momentul de schimbare; întreb „Ce-ar fi dacă…?” și schimb un singur lucru; urmăresc ce urmează, până la finalul nou' },
    { q: 'Prin ce se deosebește continuarea de alt final?', r: 'continuarea nu schimbă finalul, ci spune ce s-a întâmplat după el' },
    { q: 'De ce nu e bun finalul „totul a fost un vis”?', r: 'pentru că șterge tot ce s-a întâmplat și nu rezolvă problema' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alt final pornește de la momentul de schimbare; continuarea aduce o întâmplare nouă, după final.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce relatare spune ce s-a întâmplat cu adevărat?', null, 'relatarea reală', ['relatarea imaginată', 'continuarea'], 'Relatarea imaginată spune ce am inventat noi.'),
    e('Ce este momentul de schimbare?', null, 'locul de unde pornește noul final', ['titlul poveștii', 'ultimul cuvânt din text']),
    e('Cu ce cuvinte anunți o întâmplare inventată?', null, 'Mi-am imaginat', ['Știu sigur că', 'Ieri am văzut'], 'Cine ascultă trebuie să știe că povestea e inventată.'),
    e('Cu ce cuvinte poate începe o continuare?', null, 'A doua zi', ['A fost odată', 'Și-am încălecat pe-o șa'], 'Continuarea pornește de la final și merge mai departe în timp.'),
    // mediu
    e('Ce spunem la începutul unei relatări?', null, 'cine, când și unde', ['cum s-a terminat', 'ce am învățat'], 'Începutul îl pregătește pe ascultător.'),
    e('Ce cuvinte leagă întâmplările dintr-un lanț?', null, 'din această cauză', ['a fost odată', 'sfârșit'], 'Ele arată că o întâmplare o aduce pe următoarea.'),
    e('Câte lucruri schimbăm la momentul de schimbare?', null, 'unul singur', ['toate', 'niciunul'], 'Schimbăm un singur lucru și urmărim ce urmează din el.'),
    e('Care final este o scurtătură de evitat?', null, 'totul a fost un vis', ['problema este rezolvată', 'personajul învață ceva'], 'Visul șterge tot ce s-a întâmplat.'),
    e('Într-o poveste din viața de zi cu zi, ce nu se potrivește?', null, 'bicicleta zboară singură', ['bicicleta face pană', 'bicicleta e nouă'], 'Păstrăm regulile lumii poveștii.'),
    // de gândire
    e('Povestea se termină așa: Mara a învățat să înoate. Care este o continuare, nu un alt final?', null, 'Vara, a înotat în mare cu tata.', ['Mara n-a învățat niciodată.', 'Mara a renunțat din prima zi.'], 'Continuarea păstrează finalul și merge mai departe.'),
    e('Un iepure lăudăros devine dintr-odată timid, fără motiv. Ce greșeală este?', null, 'personajul se schimbă fără motiv', ['povestea e la timpul trecut', 'are cuvinte de legătură'], 'Personajul se poate schimba doar dacă pățește sau învață ceva.'),
    e('Ce trebuie să arate un final nou bun?', null, 'ce s-a schimbat pentru personaje', ['cât de lung e textul', 'numele autorului'], 'Un final bun rezolvă problema și arată o schimbare.'),
  ];
}
