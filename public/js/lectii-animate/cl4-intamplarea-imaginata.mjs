// Limba și literatura română, clasa a IV-a: relatăm o întâmplare imaginată – inventăm alt final (alegem un moment,
// întrebăm „Ce-ar fi dacă…?”, schimbăm un singur lucru și spunem ce urmează, în ordine) și imaginăm o continuare
// (pornim de la final, cu o întâmplare nouă: „A doua zi…”); personajele și regulile lumii poveștii rămân aceleași;
// anunțăm că am inventat („Mi-am imaginat…”) și povestim la timpul trecut. Merge mai departe de cl3-relatarea
// (întâmplări adevărate) și de cl3-daca-as-fi-personajul. Text original: „Creionul bunicii”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-intamplarea-imaginata', titlu: 'Relatăm o întâmplare imaginată: alt final, o continuare', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-intamplarea-imaginata'] };
export const CAPITOLE = ['Pornim', 'Povestea', 'Alt final', 'O continuare', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const SCHEMA = [
  { k: 'a', w: 'începutul', box: true, bg: '#bfdbfe', m: 20, x: 95, y: 110 },
  { k: 'b', w: 'problema', box: true, bg: '#bfdbfe', m: 20, x: 255, y: 110 },
  { k: 'c', w: 'finalul', box: true, bg: '#bfdbfe', m: 20, x: 405, y: 110 },
  { k: 'd', w: 'continuarea', l: 'ce urmează după final', box: true, bg: '#bbf7d0', m: 20, x: 545, y: 230 },
  { k: 'alt', w: 'alt final', l: 'un sfârșit nou', box: true, bg: '#fde68a', m: 20, x: 330, y: 300 },
  { k: 'crc', e: '🔀', x: 330, y: 205, m: 44 },
];
const titlu = { k: 'tt', w: 'Creionul bunicii', x: 312, y: 40, m: 26, c: '#fde68a' };
const TEXT = [titlu, ...coloanaCuv([
  ['r0', 'Irina a primit de la bunica un creion vechi, cu vârful auriu.'],
  ['r1', 'Tot ce desena cu el prindea viață, dar numai până seara.'],
  ['r2', 'Într-o zi, a desenat un nor mic, ca să-și ude florile.'],
  ['r3', 'Norul a crescut și a început să plouă peste toată camera!'],
  ['r4', 'Irina a desenat repede un soare, iar camera s-a uscat.'],
  ['r5', 'De atunci, desenează doar după ce se gândește bine.'],
], 95, { m: 16 }, 52)];
const PASII = [
  { k: 'cf', w: 'Ce-ar fi dacă…?', box: true, bg: '#fde68a', m: 34, x: 312, y: 70 },
  ...coloanaCuv([
    ['p1', '1. Aleg un moment din poveste.'],
    ['p2', '2. Schimb un singur lucru.'],
    ['p3', '3. Spun ce urmează, în ordine, până la noul final.'],
  ], 170, { m: 20, bg: '#e0f2fe' }, 70),
];
const ALT = [
  { k: 'tt', w: 'Alt final: norul pleacă pe fereastră', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['a0', 'Norul a ieșit pe fereastră și s-a oprit deasupra'],
    ['a1', 'grădinii vecinei, unde florile se uscaseră.'],
    ['a2', 'A plouat liniștit peste ele, iar vecina a zâmbit.'],
    ['a3', 'Seara, norul a dispărut, ca orice desen al creionului.'],
  ], 110, { m: 17 }, 58),
  { k: 'nor', e: '🌧️', x: 312, y: 345, m: 60 },
];
const CUV = [
  { k: 'ct', w: 'Continuarea începe după final:', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 60 },
  { k: 'w1', w: 'A doua zi…', box: true, m: 22, x: 160, y: 170 },
  { k: 'w2', w: 'După o săptămână…', box: true, m: 22, x: 450, y: 170 },
  { k: 'w3', w: 'Într-o dimineață…', box: true, m: 22, x: 160, y: 260 },
  { k: 'w4', w: 'Peste un an…', box: true, m: 22, x: 450, y: 260 },
  { k: 'w5', w: 'aceleași personaje • o întâmplare nouă', m: 18, x: 312, y: 350 },
];
const CONT = [
  { k: 'tt', w: 'Continuarea: ultimul desen', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['c0', 'A doua zi, creionul se tocise: mai ajungea pentru un desen.'],
    ['c1', 'Pe drum, Irina a auzit o pisică mieunând sus, într-un copac.'],
    ['c2', 'S-a gândit bine și a desenat o scară lungă.'],
    ['c3', 'Pisica a coborât pe ea, treaptă cu treaptă.'],
    ['c4', 'Seara, scara a dispărut, dar pisica dormea de mult acasă.'],
  ], 100, { m: 16 }, 54),
  { k: 'pis', e: '🐈', x: 312, y: 370, m: 40 },
];
const ANUNT = [
  { k: 'an', e: '🗣️', x: 312, y: 100, m: 90 },
  { k: 'an1', w: 'Mi-am imaginat alt final…', box: true, bg: '#fde68a', m: 24, x: 312, y: 230 },
  { k: 'an2', w: 'Mi-am imaginat o continuare…', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 310 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut am relatat întâmplări adevărate, petrecute cu adevărat. Azi relatăm întâmplări imaginate, pe care le inventăm noi, pornind de la o poveste.' },
  { c: 'C', poza: 'gandeste', t: 'Adică pot schimba o poveste cum vreau eu?' },
  { c: 'B', poza: 'arata', t: 'Aproape cum vrei. O poți schimba în două feluri. Poți inventa alt final, adică un alt sfârșit. Sau poți imagina o continuare, adică ce s-a întâmplat după sfârșit.', s: { obiecte: SCHEMA } },
  { c: 'B', q: { text: 'Ce este o continuare?', rostit: null, var: ['ce se întâmplă după final', 'un alt titlu', 'începutul poveștii'], corect: 'ce se întâmplă după final', bine: 'Corect! Continuarea pornește de unde s-a terminat povestea și merge mai departe.', rau: 'Continuarea vine după final: spune ce s-a mai întâmplat după ce povestea s-a terminat.' }, s: { obiecte: cu(SCHEMA, 'd', { lumina: true }) } },

  // Povestea
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă povestea mea, Creionul bunicii. Irina a primit de la bunica un creion vechi, cu vârful auriu. Tot ce desena cu el prindea viață, dar numai până seara.', s: { obiecte: lumina(TEXT, ['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Într-o zi, Irina a desenat un nor mic, ca să-și ude florile din cameră. Norul a crescut și a început să plouă peste toată camera!', s: { obiecte: lumina(TEXT, ['r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Irina a desenat repede un soare, iar camera s-a uscat. De atunci, desenează cu creionul fermecat doar după ce se gândește bine.', s: { obiecte: lumina(TEXT, ['r4', 'r5']) } },
  { c: 'B', q: { text: 'Care este problema din poveste?', rostit: null, var: ['norul udă toată camera', 'creionul este vechi', 'Irina are flori'], corect: 'norul udă toată camera', bine: 'Corect! Norul crește și udă totul. Din acest moment, Irina trebuie să găsească o rezolvare.', rau: 'Problema apare când norul crește și plouă peste toată camera. De aici Irina caută o rezolvare.' }, s: { obiecte: lumina(TEXT, 'r3') } },
  { c: 'C', poza: 'gandeste', t: 'Mi-a plăcut! Dar ce s-ar fi întâmplat dacă Irina nu desena un soare?' },

  // Alt final
  { cap: 2, c: 'B', poza: 'bucuros', t: 'Ai pus exact întrebarea care pornește un alt final: Ce-ar fi dacă? Întâi alegem un moment din poveste. Apoi schimbăm un singur lucru și spunem, în ordine, ce urmează din el.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Iată un exemplu. Aleg momentul cu norul și întreb: Ce-ar fi dacă norul ar fi ieșit pe fereastră? Norul a ieșit și s-a oprit deasupra grădinii vecinei, unde florile se uscaseră.', s: { obiecte: lumina(ALT, ['a0', 'a1']) } },
  { c: 'B', poza: 'arata', t: 'A plouat liniștit peste flori, iar vecina a zâmbit. Seara, norul a dispărut, ca orice desen al creionului. Acesta este finalul meu nou.', s: { obiecte: lumina(ALT, ['a2', 'a3']) } },
  { c: 'B', q: { text: 'Ce regulă a poveștii păstrează noul final?', rostit: null, var: ['desenele trăiesc până seara', 'Irina nu are flori', 'bunica este vrăjitoare'], corect: 'desenele trăiesc până seara', bine: 'Bravo! Norul dispare seara, exact ca în poveste. Un final nou bun păstrează regulile lumii poveștii.', rau: 'Uită-te la ultimul rând: seara, norul a dispărut. Așa cere regula poveștii, desenele trăiesc doar până seara.' }, s: { obiecte: lumina(ALT, 'a3') } },
  { c: 'C', poza: 'gandeste', t: 'Am și eu un final! Ce-ar fi dacă Irina ar fi desenat o umbrelă uriașă? Umbrela a acoperit patul și cărțile, iar ploaia a udat doar florile. Seara, norul și umbrela au dispărut.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai schimbat un singur lucru și ai spus ce a urmat, în ordine, până la un final nou. Ai păstrat și regula poveștii: desenele dispar seara.' },
  { c: 'B', q: { text: 'Irina ține mult la florile ei. Într-un alt final, soarele desenat ar fi prea fierbinte. Ce face Irina?', rostit: null, var: ['mută florile la umbră', 'pleacă la joacă', 'mai desenează un soare'], corect: 'mută florile la umbră', bine: 'Corect! Într-un final nou, personajele rămân cum le știm. Irina are grijă de flori, deci le salvează.', rau: 'Personajele rămân cum le știm din poveste. Irina are grijă de flori, deci le mută la umbră.' } },

  // O continuare
  { cap: 3, c: 'B', poza: 'arata', t: 'Continuarea nu schimbă nimic din poveste. Ea pornește de unde s-a terminat povestea și spune ce s-a întâmplat după aceea. O începem cu cuvinte ca: a doua zi, după o săptămână, într-o dimineață.', s: { obiecte: CUV } },
  { c: 'B', poza: 'arata', t: 'Ascultă continuarea mea. A doua zi, creionul se tocise: mai ajungea pentru un singur desen. Pe drum, Irina a auzit o pisică mieunând sus, într-un copac.', s: { obiecte: lumina(CONT, ['c0', 'c1']) } },
  { c: 'B', poza: 'arata', t: 'Irina s-a gândit bine, cum învățase, și a desenat o scară lungă. Pisica a coborât pe ea, treaptă cu treaptă. Seara, scara a dispărut, dar pisica dormea de mult acasă.', s: { obiecte: lumina(CONT, ['c2', 'c3', 'c4']) } },
  { c: 'B', q: { text: 'Ce aduce nou continuarea?', rostit: null, var: ['o întâmplare nouă', 'aceeași ploaie din cameră', 'alt nume pentru Irina'], corect: 'o întâmplare nouă', bine: 'Bravo! Continuarea aduce o problemă nouă, pisica din copac, și rezolvarea ei. Personajul și regulile rămân aceleași.', rau: 'Continuarea nu repetă povestea. Ea aduce o întâmplare nouă: pisica din copac și scara desenată.' }, s: { obiecte: lumina(CONT, 'c1') } },
  { c: 'B', poza: 'arata', t: 'Când relatăm o întâmplare imaginată, spunem de la început că am inventat-o: Mi-am imaginat o continuare. Apoi povestim în ordine și la timpul trecut, ca la orice relatare.', s: { obiecte: ANUNT } },
  { c: 'B', q: { text: 'Cum începi corect relatarea unei întâmplări imaginate?', rostit: null, var: ['Mi-am imaginat alt final.', 'Asta chiar mi s-a întâmplat.', 'Nu știu nimic.'], corect: 'Mi-am imaginat alt final.', bine: 'Corect! Cine te ascultă află din prima clipă că povestea e inventată de tine.', rau: 'O întâmplare imaginată nu o prezentăm ca adevărată. Spunem de la început: Mi-am imaginat alt final.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum relatăm o întâmplare imaginată.', s: { obiecte: [], card: { titlu: '⭐ Întâmplarea imaginată', randuri: ['Alt final: aleg un moment și întreb: Ce-ar fi dacă…?', 'Continuarea: pornesc de la final și spun ce a urmat.', 'Personajele și regulile poveștii rămân aceleași.', 'Anunț că am inventat: Mi-am imaginat…', 'Povestesc în ordine, la timpul trecut.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alt final schimbă sfârșitul; continuarea spune ce urmează după sfârșit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este un alt final?', null, 'un sfârșit nou, inventat', ['începutul poveștii', 'titlul poveștii']),
    e('Cu ce întrebare pornim un alt final?', null, 'Ce-ar fi dacă?', ['Cine este autorul?', 'Câte pagini are?'], 'Alegem un moment și ne întrebăm ce-ar fi dacă ceva s-ar schimba.'),
    e('Cu ce cuvinte poate începe o continuare?', null, 'A doua zi', ['A fost odată', 'Titlul este'], 'Continuarea pornește după final, deci spunem când: a doua zi, după o săptămână.'),
    e('Într-o poveste, ursul este foarte leneș. Ce i se potrivește într-un final nou?', null, 'doarme până la prânz', ['aleargă la un concurs', 'curăță toată pădurea'], 'Personajele rămân cum le știm din poveste.'),
    e('Ce aduce o continuare?', null, 'o întâmplare nouă, după final', ['același final', 'alt început'], 'Continuarea nu repetă povestea, ci merge mai departe.'),
    e('La ce timp relatăm întâmplarea imaginată?', null, 'la timpul trecut', ['la timpul viitor', 'amestecat, cum vrem'], 'Ca la orice relatare: a desenat, a plouat, a dispărut.'),
  ];
}
