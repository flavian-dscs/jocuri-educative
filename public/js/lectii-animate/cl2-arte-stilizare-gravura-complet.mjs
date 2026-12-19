// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): desenul stilizat și gravura sigură. Formele
// regulate și neregulate; stilizarea pas cu pas (copacul, pasărea, casa, pisica); motivele populare stilizate și
// repetiția (chenarul); hașura; gravura pe carton cu ceară și tuș, zgâriată cu o unealtă bontă; gravura pe polistiren,
// apăsată cu creionul bont și imprimată ca în oglindă (de mai multe ori); siguranța: foarfecă cu vârf rotund, un adult
// lângă copil la unelte și la rolă; capcanele (negrul prea subțire, plăcuța găurită, scrisul întors); aplicăm: felicitări
// cu un brad stilizat și un chenar de stele. Varianta De bază: cl2-arte-stilizare-gravura. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-stilizare-gravura-complet', baza: 'cl2-arte-stilizare-gravura', titlu: 'Desenul: stilizare și gravură', icon: '🖋️', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-stilizare-gravura'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o formă desenată pe un cartonaș
const forma = (k, w, l, x, y, alt = {}) => ({ k, w, l, box: true, m: 40, x, y, ...alt });
const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, bg, m: 22, x, y });

const FORME = [
  et('hreg', 'forme regulate', 170, 40), et('hner', 'forme neregulate', 454, 40, '#bfdbfe'),
  forma('cerc', '●', 'cerc', 170, 120), forma('patrat', '■', 'pătrat', 170, 215), forma('tri', '▲', 'triunghi', 170, 310),
  { k: 'nor', e: '☁️', l: 'norul', m: 70, x: 454, y: 120 }, { k: 'frunza', e: '🍂', l: 'frunza', m: 70, x: 454, y: 215 }, { k: 'piatra', e: '🪨', l: 'piatra', m: 70, x: 454, y: 310 },
];
const COPAC = { k: 'copac', e: '🌳', l: 'copacul privit', m: 130, x: 170, y: 160 };
const COPAC_S = [
  { k: 'coroana', w: '●', m: 110, c: '#22c55e', x: 454, y: 130 },
  { k: 'trunchi', w: '▮', m: 70, c: '#a16207', x: 454, y: 225 },
  { k: 'lcop', w: 'copac stilizat', m: 22, c: '#fde68a', x: 454, y: 300 },
];
const ALTE = [
  { k: 'pas', e: '🐦', l: 'pasărea', m: 80, x: 170, y: 110 }, forma('pasS', '⬭ ▸', 'oval și triunghi', 454, 110),
  { k: 'casa', e: '🏠', l: 'casa', m: 80, x: 170, y: 260 }, forma('casaS', '▲ ■', 'triunghi peste pătrat', 454, 260),
];
const POPULAR = rand([['ia', '👚', 'ia'], ['covor', '🧶', 'covorul'], ['ou', '🥚', 'oul încondeiat']], 120, { m: 90 });
const CHENAR = [0, 1, 2, 3].map((i) => forma('ch' + i, '✿', '', 120 + i * 128, 250, { c: '#be123c' }));
const SIGUR = coloanaCuv([['s1', 'Pe ce: carton și polistiren'], ['s2', 'Cu ce: creion bont, bețișor, coada pensulei'], ['s3', 'Cine stă lângă noi: un adult']], 110, { m: 22 }, 80);
const CEARA = coloanaCuv([['c1', '1. Colorăm cartonul cu ceară, apăsat'], ['c2', '2. Acoperim cu tuș negru gros'], ['c3', '3. După uscare, zgâriem desenul']], 110, { m: 22 }, 80);
const POLI = coloanaCuv([['p1', '1. Plăcuța netedă de polistiren'], ['p2', '2. Desenăm apăsând cu creionul bont'], ['p3', '3. Rolă cu guașă, foaia, palma'], ['p4', '4. Ridicăm foaia de la un colț']], 80, { m: 22 }, 70);
const OGLINDA = [{ k: 'oglinda', e: '🪞', x: 312, y: 100, m: 90 }, { k: 'pe', w: 'ƎЯAOƧ', l: 'pe plăcuță', box: true, m: 36, x: 170, y: 250 }, { k: 'pf', w: 'SOARE', l: 'pe foaie', box: true, m: 36, x: 454, y: 250 }];
const PISICA = [
  { k: 'pis', e: '🐱', l: 'pisica', m: 110, x: 150, y: 150 },
  ...coloanaCuv([['f1', 'capul: un cerc'], ['f2', 'corpul: un oval'], ['f3', 'urechile: două triunghiuri'], ['f4', 'coada: o linie curbă']], 90, { m: 22 }, 65, 420),
];
const CAPCANE = coloanaCuv([['k1', 'negrul prea subțire: culorile se văd prin el'], ['k2', 'apăsăm prea tare: plăcuța se găurește'], ['k3', 'scriem obișnuit: cuvântul iese întors']], 110, { m: 21, bg: '#fee2e2' }, 80);
const BRAD = [{ k: 'brad', w: '▲', m: 120, c: '#16a34a', x: 312, y: 170 }, { k: 'bradT', w: '▮', m: 50, c: '#a16207', x: 312, y: 255 }, ...[0, 1, 2, 3].map((i) => ({ k: 'st' + i, w: '★', m: 34, c: '#facc15', x: 120 + i * 128, y: 340 }))];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi lucrăm pe larg două tehnici de desen: stilizarea și gravura. La sfârșit facem felicitări cu o gravură imprimată.' },
  { c: 'B', poza: 'arata', t: 'Întâi, formele. Cercul, pătratul și triunghiul sunt forme regulate: au linii ordonate și le recunoaștem ușor. Norul, frunza și piatra au forme neregulate, libere.', s: { obiecte: FORME } },
  { c: 'C', poza: 'gandeste', t: 'Și la ce ne folosesc formele regulate în desen?' },
  { c: 'B', poza: 'bucuros', t: 'Cu ele stilizăm! A stiliza înseamnă a simplifica. Păstrăm doar ce e important dintr-un lucru și îl desenăm cu forme simple.', s: { obiecte: cu(FORME, ['cerc', 'patrat', 'tri'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care formă este regulată?', var: ['cercul', 'norul', 'frunza'], corect: 'cercul', bine: 'Corect! Cercul e la fel de rotund peste tot. E o formă regulată.', rau: 'Cercul este o formă regulată. Norul și frunza au forme neregulate, libere.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să stilizăm un copac, pas cu pas. Ne uităm la el și ne întrebăm: ce formă are coroana? Ce formă are trunchiul?', s: { obiecte: [COPAC] } },
  { c: 'B', poza: 'arata', t: 'Coroana devine un cerc verde, iar trunchiul un dreptunghi îngust. Nu mai desenăm fiecare frunză. Am păstrat doar ce e important.', s: { obiecte: [COPAC, ...COPAC_S] } },
  { c: 'B', poza: 'arata', t: 'Merge cu orice lucru. Pasărea devine un oval cu un triunghi mic în loc de cioc. Casa devine un triunghi așezat peste un pătrat.', s: { obiecte: ALTE } },
  { c: 'B', poza: 'arata', t: 'Meșterii populari stilizează de sute de ani. Pe ia românească, pe covoare și pe ouăle încondeiate vedem cocoși, brazi, stele și flori stilizate.', s: { obiecte: POPULAR } },
  { c: 'B', poza: 'arata', t: 'Ei folosesc și repetiția: același motiv, desenat de mai multe ori, la distanțe egale. Așa se face un chenar, adică o bordură în jurul lucrării.', s: { obiecte: [...POPULAR, ...CHENAR, { k: 'lch', w: 'chenar: același motiv, la distanțe egale', m: 22, c: '#fde68a', x: 312, y: 320 }] } },
  { c: 'B', q: { text: 'Același motiv, desenat de mai multe ori la distanțe egale, înseamnă...', var: ['repetiție', 'pată', 'umbră'], corect: 'repetiție', bine: 'Bravo! Repetiția face din motive mici un chenar frumos, ca pe ie.', rau: 'Motivul desenat iar și iar, la distanțe egale, face o repetiție. Așa apar chenarele.' } },
  { c: 'B', poza: 'arata', t: 'Acum gravura. Gravura este un desen zgâriat sau adâncit într-o suprafață. Gravorii adulți lucrează pe lemn sau pe metal, cu unelte ascuțite.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Noi lucrăm pe materiale moi și sigure: carton și polistiren. Unealta noastră e bontă: un creion tocit, un bețișor de lemn sau coada pensulei. Și un adult stă lângă noi.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Prima gravură este pe carton. Colorăm tot cartonul cu creioane cerate, apăsat, în pete vii. Apoi îl acoperim cu tuș negru gros și așteptăm să se usuce.', s: { obiecte: cu(CEARA, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Zgâriem desenul cu bețișorul. Unde zgâriem, negrul se ia și apare culoarea de dedesubt. Liniile strălucesc pe fondul negru, ca artificiile.', s: { obiecte: [...cu(CEARA, 'c3', { lumina: true }).map((o) => ({ ...o, y: o.y - 40 })), { k: 'artificii', e: '🎆', x: 312, y: 320, m: 90, lumina: true }] } },
  { c: 'B', q: { text: 'La gravura pe carton cu ceară, unde zgâriem apare...', var: ['culoarea cerii', 'un negru mai închis', 'o gaură'], corect: 'culoarea cerii', bine: 'Corect! Bețișorul ia tușul negru, iar dedesubt se vede ceara colorată.', rau: 'Când zgâriem, luăm tușul negru de deasupra. Dedesubt apare culoarea cerii.' } },
  { c: 'B', poza: 'arata', t: 'A doua gravură este pe polistiren. Pe o plăcuță netedă desenăm apăsând cu creionul bont. Liniile se adâncesc. Apoi, cu un adult lângă noi, întindem guașă cu o rolă.', s: { obiecte: cu(POLI, ['p1', 'p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Punem foaia peste plăcuță și o frecăm ușor cu palma. Ridicăm foaia de la un colț. Liniile adâncite au rămas albe, pe un fond colorat.', s: { obiecte: cu(POLI, 'p4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atenție: imaginea de pe foaie iese întoarsă, ca în oglindă. Ce era în stânga pe plăcuță ajunge în dreapta pe foaie.', s: { obiecte: OGLINDA } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Vreau să stilizez o pisică. De unde încep?', s: { obiecte: [PISICA[0]] } },
  { c: 'B', poza: 'arata', t: 'Te uiți întâi la formele mari. Capul e un cerc, corpul un oval, urechile două triunghiuri mici, iar coada o linie curbă. Detaliile mărunte le lași deoparte.', s: { obiecte: PISICA } },
  { c: 'B', q: { text: '🐱 Ce formă dăm urechilor unei pisici stilizate?', rostit: 'Ce formă dăm urechilor unei pisici stilizate?', var: ['triunghiuri', 'pătrate', 'pete'], corect: 'triunghiuri', bine: 'Bravo! Urechile pisicii sunt ascuțite, deci le stilizăm ca triunghiuri.', rau: 'Urechile pisicii sunt ascuțite. Le stilizăm ca două triunghiuri mici.' } },
  { c: 'B', poza: 'arata', t: 'Când zgârii pisica pe ceară, poți folosi și hașura: multe linii scurte, una lângă alta. Unde liniile sunt dese, apare mai multă culoare, iar blana pare mai luminoasă.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: stratul de negru prea subțire. Culorile se văd prin el, iar desenul nu iese clar. Dăm negru gros și așteptăm să se usuce de tot.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apăsăm prea tare pe polistiren. Plăcuța se găurește și se rupe. Apăsăm ferm, dar cu grijă, ca liniile să fie doar adâncite.', s: { obiecte: cu(CAPCANE, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: scrisul. Dacă scriem pe plăcuță ca în caiet, pe foaie cuvântul iese întors. Pe plăcuță scriem literele întoarse, de la dreapta la stânga.', s: { obiecte: cu(CAPCANE, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Scrii MAMA obișnuit pe plăcuță și imprimi. Ce citești pe foaie?', rostit: 'Scrii cuvântul mama obișnuit, pe plăcuță, și imprimi. Ce citești pe foaie?', var: ['AMAM', 'MAMA'], corect: 'AMAM', bine: 'Bravo! Foaia întoarce imaginea, deci cuvântul se citește de la capăt. Literele M și A arată la fel și întoarse.', rau: 'Imaginea se întoarce ca în oglindă. Cuvântul se citește de la capăt: AMAM.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem felicitări de iarnă. Pe plăcuța de polistiren stilizăm un brad: un triunghi mare peste un dreptunghi mic. Dedesubt desenăm un chenar de stele, prin repetiție.', s: { obiecte: BRAD } },
  { c: 'B', poza: 'arata', t: 'Apăsăm liniile cu creionul bont. Cu un adult lângă noi, întindem guașă verde cu rola și imprimăm pe o foaie. Apoi punem iar culoare și imprimăm pe încă două foi.', s: { obiecte: cu(BRAD, 'brad', { lumina: true }) } },
  { c: 'B', q: { text: 'De câte ori putem imprima gravura din polistiren?', var: ['de mai multe ori', 'o singură dată', 'niciodată'], corect: 'de mai multe ori', bine: 'Corect! Liniile rămân adâncite în plăcuță. Punem din nou culoare și imprimăm iar.', rau: 'Plăcuța rămâne gravată, deci o putem folosi de mai multe ori. Doar punem iar culoare cu rola.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre stilizare și gravură.', s: { obiecte: [], card: { titlu: '⭐ Stilizare și gravură', randuri: ['Stilizăm: simplificăm lucrul cu forme regulate.', 'Repetiția: același motiv, la distanțe egale.', 'Gravura este un desen zgâriat sau adâncit.', 'Gravura din polistiren iese ca în oglindă.', 'Unealta e bontă, iar un adult stă lângă noi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'A stiliza înseamnă a simplifica. Gravura este un desen zgâriat sau adâncit, iar cea din polistiren se imprimă ca în oglindă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('A stiliza un desen înseamnă a-l...', null, 'simplifica', ['complica', 'șterge'], 'Stilizăm: păstrăm doar ce e important, cu forme simple.'),
    b('Gravura este un desen...', null, 'zgâriat sau adâncit', ['lipit cu clei', 'cusut cu ața'], 'Gravura se zgârie sau se apasă într-o suprafață.'),
    b('✂️ Foarfeca pentru copii are vârful...', 'Ce fel de vârf are foarfeca pentru copii?', 'rotund', ['ascuțit', 'zimțat'], 'Foarfeca cu vârf rotund nu ne rănește.'),
    // mediu
    e('Cercul, pătratul și triunghiul sunt forme...', null, 'regulate', ['neregulate', 'pătate'], 'Formele regulate au linii ordonate. Norul și frunza au forme neregulate.'),
    e('Un chenar de stele la distanțe egale folosește...', null, 'repetiția', ['hașura', 'pata'], 'Repetiția înseamnă același motiv, desenat iar și iar, la distanțe egale.'),
    e('Pe plăcuța de polistiren desenăm apăsând cu...', null, 'un creion bont', ['un cui', 'un cuțit'], 'Folosim doar unelte bonte: creion tocit, bețișor, coada pensulei.'),
    // de gândire
    e('Pe foaie vrei o săgeată spre dreapta. Pe plăcuță o desenezi spre...', null, 'stânga', ['dreapta', 'în jos'], 'Imaginea imprimată se întoarce ca în oglindă: stânga devine dreapta.'),
    e('Gravura zgâriată pe carton cu ceară o putem imprima pe alte foi?', null, 'nu', ['da'], 'Gravura pe ceară este chiar lucrarea de pe carton. Din plăcuța de polistiren imprimăm.'),
  ];
}
