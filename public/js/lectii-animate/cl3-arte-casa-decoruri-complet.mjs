// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): casa pe care mi-aș dori-o și decorul de
// serbare – nevoile locuitorilor, zona de zi și zona de noapte; schița, fațada, planul văzut de sus și legenda lui
// (perete, ușă cu sfert de cerc, fereastră), planul pe pătrățele (un pătrățel = un metru), macheta și omulețul de probă
// (proporțiile); siguranța (foarfeca cu vârf rotunjit, lipici netoxic, cutterul doar la adult); scenografia: decor,
// recuzită, costume, cele trei planuri ale scenei, fundalul, elementele cu proptea; capcane (camera fără ușă,
// personajul pierdut pe fundal, elementul care se clatină); aplicăm: decorul pentru o piesă inventată. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-casa-decoruri-complet', baza: 'cl3-arte-casa-decoruri', titlu: 'Casa visurilor și decoruri pentru serbare', icon: '🏡', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-casa-mea-decoruri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const MESERII = rand([['arh', '📐', 'arhitectul'], ['scen', '🎭', 'scenograful']], 150, { m: 100 });
const NEVOI = coloanaCuv([['n1', 'Cine locuiește în casă?'], ['n2', 'Ce le place să facă?'], ['n3', 'Au un animal de companie?'], ['n4', 'Unde e casa: oraș, sat, munte?']], 80, { m: 24, bg: '#e0f2fe' }, 78);
const ZONE = [
  { k: 'zz', w: 'zona de zi', l: 'sufragerie, bucătărie', box: true, bg: '#fde68a', m: 26, x: 170, y: 140 },
  { k: 'zn', w: 'zona de noapte', l: 'dormitoare, baie', box: true, bg: '#bfdbfe', m: 26, x: 454, y: 140 },
  { k: 'zp', w: 'parter: la nivelul curții', box: true, bg: '#dcfce7', m: 22, x: 312, y: 300 },
];
const SCHITA = [{ k: 'schita', e: '✏️', l: 'schița: desen rapid de idei', x: 312, y: 150, m: 110 }];
const FATADA = [{ k: 'fat', e: '🏠', l: 'fațada: casa văzută din față', x: 312, y: 150, m: 140 }];
const PLAN = [
  { k: 'pz', w: 'sufragerie', box: true, bg: '#fde68a', m: 24, x: 200, y: 100 },
  { k: 'pb', w: 'bucătărie', box: true, bg: '#fecaca', m: 24, x: 430, y: 100 },
  { k: 'pd', w: 'dormitor', box: true, bg: '#bfdbfe', m: 24, x: 200, y: 230 },
  { k: 'pbaie', w: 'baie', box: true, bg: '#a5f3fc', m: 24, x: 430, y: 230 },
  { k: 'pl', w: 'planul: casa văzută de sus', m: 20, x: 312, y: 340, c: '#fde68a' },
];
const LEGENDA = coloanaCuv([['l1', 'perete: linie groasă'], ['l2', 'ușă: gol și un sfert de cerc'], ['l3', 'fereastră: linie dublă, subțire']], 100, { m: 24 }, 90);
const MACHETA = coloanaCuv([['m1', 'pereții: o cutie de carton'], ['m2', 'acoperișul: carton îndoit'], ['m3', 'mobila: cutiuțe, capace, bețișoare'], ['m4', 'perdele și covor: resturi textile']], 80, { m: 22, bg: '#fef3c7' }, 76);
const UNELTE = [
  { k: 'foarf', e: '✂️', l: 'vârf rotunjit', x: 120, y: 110, m: 80 },
  { k: 'lipici', e: '🧴', l: 'lipici netoxic', x: 312, y: 110, m: 80 },
  { k: 'cutter', e: '🔪', l: 'doar la adult', x: 504, y: 110, m: 80, tai: true },
  { k: 'pix', w: 'linia de îndoire: pix fără pastă și riglă', box: true, bg: '#e5e7eb', c: '#1f2937', m: 20, x: 312, y: 290 },
];
const SCENA = [
  { k: 'sf', w: 'fundalul', l: 'în spate', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 70 },
  { k: 'se', w: 'elementele de decor', l: 'la mijloc', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 185 },
  { k: 'sa', w: 'loc liber pentru actori', l: 'în față', box: true, bg: '#fde68a', m: 26, x: 312, y: 300 },
];
const COPAC = [
  { k: 'cop', e: '🌳', l: 'copac din carton', x: 190, y: 150, m: 120 },
  { k: 'prop', e: '📐', l: 'propteaua din spate', x: 450, y: 160, m: 90 },
];
const RECUZITA = [
  { k: 'rt', w: 'recuzita', l: 'obiectele folosite de actori', box: true, bg: '#fde68a', m: 24, x: 170, y: 60 },
  ...rand([['r1', '🧺', 'coș'], ['r2', '🏮', 'felinar'], ['r3', '✉️', 'scrisoare']], 175, { m: 60 }).map((o, i) => ({ ...o, x: 70 + i * 100 })),
  { k: 'ct', w: 'costumele', l: 'hainele personajelor', box: true, bg: '#fbcfe8', m: 24, x: 470, y: 60 },
  ...rand([['c1', '🦔', 'haină cu țepi'], ['c2', '👗', 'rochiță']], 175, { m: 60 }).map((o, i) => ({ ...o, x: 400 + i * 140 })),
];
const GRILA = [{ k: 'grila', e: '📏', l: 'hârtie cu pătrățele', x: 312, y: 110, m: 100 }];
const OMULET = [
  { k: 'om', e: '🧍', l: 'omulețul de probă', x: 120, y: 160, m: 110 },
  ...coloanaCuv([['o1', 'ușa: puțin mai înaltă decât el'], ['o2', 'masa: îi ajunge la brâu'], ['o3', 'patul: puțin mai lung decât el']], 90, { m: 22 }, 85, 400),
];
const DEPARTE = [
  { k: 'mici', e: '🌼🐞', l: 'flori mici', x: 170, y: 150, m: 50, tai: true },
  { k: 'mari', e: '🌻', l: 'o floare mare', x: 454, y: 150, m: 130 },
];
const CAPCANE = coloanaCuv([['cp1', 'camera fără ușă'], ['cp2', 'personajul se pierde pe fundal'], ['cp3', 'elementul care se clatină']], 100, { m: 24, bg: '#fee2e2' }, 90);
const PIESA = coloanaCuv([['p1', 'fundal: cer deschis, frunze mari'], ['p2', 'decor: trei copaci cu proptea'], ['p3', 'recuzită: coș cu mere, felinar'], ['p4', 'căsuța ariciului: o cutie mare']], 80, { m: 22 }, 76);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut ai construit căsuțele celor trei purceluși. Azi lucrăm ca arhitecții și ca scenografii: proiectăm casa în care ne-am dori să locuim, apoi pregătim decorul pentru serbarea clasei.', s: { obiecte: MESERII } },
  { c: 'C', poza: 'gandeste', t: 'Și ce face mai întâi un arhitect? Desenează direct casa?' },
  { c: 'B', poza: 'arata', t: 'Nu, întâi pune întrebări. Cine va locui în casă? Ce le place să facă? Au un animal? Unde va fi casa? Răspunsurile sunt nevoile locuitorilor, iar casa trebuie să le împlinească.', s: { obiecte: NEVOI } },
  { c: 'B', q: { text: 'O familie are un câine mare, care aleargă mult. Ce îi trebuie casei?', var: ['o curte cu gard', 'un turn înalt', 'o pivniță'], corect: 'o curte cu gard', bine: 'Corect! Arhitectul se gândește la nevoile tuturor locuitorilor, chiar și ale celor cu patru labe.', rau: 'Câinele are nevoie de loc de alergat, deci de o curte cu gard. Casa răspunde nevoilor celor care trăiesc în ea.' }, s: { obiecte: cu(NEVOI, 'n3', { lumina: true, bg: '#fde68a' }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O casă are două zone. Zona de zi cuprinde intrarea, sufrageria și bucătăria, unde stăm împreună. Zona de noapte cuprinde dormitoarele, unde e liniște, cu baia aproape de ele.', s: { obiecte: ZONE } },
  { c: 'B', q: { text: 'Bunica locuiește cu familia și urcă greu scările. Unde pui camera ei?', var: ['la parter', 'în pod', 'la etaj'], corect: 'la parter', bine: 'Bravo! Parterul e la nivelul curții, fără scări. Te-ai gândit la nevoile bunicii, ca un arhitect.', rau: 'Cine urcă greu scările are nevoie de o cameră la parter, adică la nivelul curții.' }, s: { obiecte: cu(ZONE, 'zp', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de desenul frumos facem o schiță. Schița este un desen rapid, cu creionul, în care încercăm ideile. Pe schiță avem voie să ștergem, să mutăm camerele și să încercăm din nou.', s: { obiecte: SCHITA } },
  { c: 'B', poza: 'arata', t: 'Fațada este casa văzută din față: ușa de la intrare, ferestrele, acoperișul și culorile pereților. Fațada arată ce vede un trecător de pe stradă.', s: { obiecte: FATADA } },
  { c: 'B', poza: 'arata', t: 'Planul este casa văzută de sus, ca și cum i-am ridica acoperișul și ne-am uita ca o pasăre. Pe plan vedem camerele, pereții, ușile și ferestrele. În fiecare cameră scriem ce este.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Planul are semnele lui, adunate într-o legendă. Peretele este o linie groasă. Ușa este un gol în perete, cu un sfert de cerc care arată cum se deschide. Fereastra este o linie dublă, subțire.', s: { obiecte: LEGENDA } },
  { c: 'B', q: { text: 'Pe plan vezi un gol în perete și un sfert de cerc. Ce arată?', var: ['o ușă', 'o fereastră', 'un dulap'], corect: 'o ușă', bine: 'Corect! Sfertul de cerc arată drumul ușii când o deschizi, ca să nu punem mobilă în calea ei.', rau: 'Golul cu un sfert de cerc este ușa. Fereastra se desenează cu o linie dublă, subțire.' }, s: { obiecte: cu(LEGENDA, 'l2', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Macheta este casa construită în mic, ca s-o privim din toate părțile. Pereții sunt dintr-o cutie de carton, acoperișul dintr-un carton îndoit, iar mobila din cutiuțe, capace și bețișoare.', s: { obiecte: MACHETA } },
  { c: 'B', poza: 'arata', t: 'Noi tăiem hârtia și cartonul subțire cu foarfeca cu vârf rotunjit și lipim cu lipici netoxic. Ușile și ferestrele din cutie le decupează un adult, cu cutterul, pentru că lama lui e foarte ascuțită. Ca acoperișul să se îndoaie drept, apăsăm întâi linia cu un pix fără pastă, pe lângă riglă.', s: { obiecte: UNELTE } },
  { c: 'B', poza: 'arata', t: 'Acum, scena. Scenograful gândește tot ce se vede pe scenă: decorul, recuzita și costumele. Decorul are trei planuri: fundalul în spate, elementele de decor la mijloc, iar în față rămâne loc liber pentru actori.', s: { obiecte: SCENA } },
  { c: 'B', poza: 'arata', t: 'Fundalul este o coală foarte mare sau o pânză pictată, prinsă în spate. Elementele de decor stau în picioare, ca un copac din carton. Din spate îl sprijină o proptea, un triunghi de carton lipit de el.', s: { obiecte: COPAC } },
  { c: 'B', q: { text: 'Copacul de carton stă drept pe scenă. Ce îl ține din spate?', var: ['o proptea', 'fundalul', 'un actor'], corect: 'o proptea', bine: 'Bravo! Propteaua în formă de triunghi îl sprijină, ca pe un șevalet.', rau: 'Elementele de decor au în spate o proptea, un triunghi de carton care le ține drepte.' }, s: { obiecte: cu(COPAC, 'prop', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Recuzita sunt obiectele folosite de actori în piesă: un coș, un felinar, o scrisoare. Costumele sunt hainele personajelor: haina cu țepi a ariciului sau rochia zânei.', s: { obiecte: RECUZITA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm planul pe o foaie cu pătrățele. Hotărâm că un pătrățel înseamnă un metru. Așa, camerele și mobila păstrează aceleași proporții, adică mărimile lor se potrivesc între ele.', s: { obiecte: GRILA, creta: ['1 pătrățel = 1 metru'], cretaY: 210 } },
  { c: 'C', poza: 'gandeste', t: 'Dormitorul meu are patru metri lungime și trei metri lățime. Atunci desenez un dreptunghi de patru pe trei pătrățele?', s: { obiecte: GRILA, creta: ['1 pătrățel = 1 metru', 'dormitor: 4 m și 3 m', 'pe plan: 4 și 3 pătrățele'] } },
  { c: 'B', q: { text: 'Exact! Patul are doi metri lungime. Câte pătrățele ocupă pe plan?', var: ['două', 'unul', 'patru'], corect: 'două', bine: 'Corect! Un pătrățel e un metru, deci doi metri înseamnă două pătrățele.', rau: 'Fiecare pătrățel înseamnă un metru. Patul de doi metri ocupă două pătrățele.' }, s: { obiecte: GRILA, creta: ['1 pătrățel = 1 metru', 'dormitor: 4 m și 3 m', 'pat: 2 m → ? pătrățele'] } },
  { c: 'C', poza: 'gandeste', t: 'La machetă am o problemă: masa mea e mai înaltă decât ușa!', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ne ajutăm de un omuleț de probă, decupat din carton, cam cât degetul tău mic. Ușa e puțin mai înaltă decât el, masa îi ajunge la brâu, iar patul e puțin mai lung decât el.', s: { obiecte: OMULET } },
  { c: 'B', q: { text: 'Omulețul de probă nu încape pe ușa machetei. Ce facem?', var: ['mărim ușa', 'tăiem omulețul', 'lăsăm așa'], corect: 'mărim ușa', bine: 'Bravo! Ușa se potrivește cu oamenii care trec prin ea. Așa păstrăm proporțiile.', rau: 'Omulețul arată mărimea oamenilor. Dacă nu încape, mărim ușa, ca toată casa să fie în proporție.' }, s: { obiecte: cu(OMULET, 'o1', { lumina: true, bg: '#fde68a' }) } },
  { c: 'C', poza: 'gandeste', t: 'Pe fundalul pădurii am desenat flori mici, cu multe petale, și buburuze pe ele.' },
  { c: 'B', poza: 'arata', t: 'Sunt frumoase de aproape, dar din ultimul rând al sălii nu se văd. Pe decor desenăm forme mari, cu contur gros și culori puternice. O floare de pe fundal poate fi cât o farfurie.', s: { obiecte: DEPARTE } },
  { c: 'B', q: { text: 'Cum verificăm dacă decorul se vede bine?', var: ['privim din fundul sălii', 'privim de foarte aproape', 'închidem ochii'], corect: 'privim din fundul sălii', bine: 'Corect! Scenograful verifică decorul de unde stă publicul, chiar și din ultimul rând.', rau: 'Publicul vede decorul de departe. De aceea îl verificăm privind din fundul sălii.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: camera fără ușă. Pe plan verificăm fiecare cameră. Are ușă? Are fereastră, pe unde intră lumina? Baia e aproape de dormitoare? O casă frumoasă trebuie să fie și bună de locuit.', s: { obiecte: cu(CAPCANE, 'cp1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: personajul se pierde pe fundal. Un arici maro, pe un fundal tot maro, abia se vede. Alegem pentru fundal culori care contrastează cu costumele.', s: { obiecte: cu(CAPCANE, 'cp2', { lumina: true }) } },
  { c: 'B', q: { text: 'Zâna are o rochie galbenă. Pe ce fundal se vede cel mai bine?', var: ['albastru închis', 'galben', 'galben-portocaliu'], corect: 'albastru închis', bine: 'Bravo! Galbenul iese în evidență pe albastru închis. Contrastul face personajul să se vadă de departe.', rau: 'Galben pe galben se pierde. Pe un fundal albastru închis, rochia galbenă se vede foarte bine.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: elementul care se clatină. Un copac fără proptea poate cădea în mijlocul piesei. Pe proptea punem o greutate, ca un săculeț cu nisip, și lăsăm mereu liber drumul spre ieșire.', s: { obiecte: cu(CAPCANE, 'cp3', { lumina: true }) } },
  { c: 'B', q: { text: 'Felinarul pe care îl ține bunicul în piesă face parte din...', var: ['recuzită', 'costum', 'fundal'], corect: 'recuzită', bine: 'Corect! E un obiect folosit de actor, deci este recuzită. Haina bunicului ar fi costum.', rau: 'Obiectele folosite de actori sunt recuzită. Hainele lor sunt costume, iar pânza pictată din spate este fundalul.' }, s: { obiecte: cu(RECUZITA, 'r2', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pregătim serbarea. Clasa joacă o piesă inventată de noi, despre un arici care își caută o casă pentru iarnă. Scena este o pădure toamna, iar la sfârșit apare căsuța ariciului.', s: { obiecte: PIESA } },
  { c: 'C', poza: 'bucuros', t: 'Echipa mea pictează fundalul: un cer albastru deschis și frunze mari, galbene și portocalii. Pe cerul deschis, ariciul maro închis se vede clar!', s: { obiecte: cu(PIESA, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Alte echipe fac copacii cu proptea și recuzita. Căsuța ariciului e o cutie mare de carton, ca o machetă în care încape un copil. Adultul decupează ușa rotundă, iar noi lipim pe ea frunze de hârtie. Fundalul îl prinde sus tot un adult, urcat pe scară.', s: { obiecte: [{ k: 'casuta', e: '🛖', l: 'căsuța ariciului, gata de serbare', x: 312, y: 160, m: 140 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre casă și despre decor.', s: { obiecte: [], card: { titlu: '⭐ Casa și decorul', randuri: ['Casa se gândește după nevoile celor care locuiesc în ea.', 'Fațada e casa văzută din față, planul e casa văzută de sus.', 'Pe plan și pe machetă păstrăm proporțiile.', 'Decorul are fundal și elemente cu proptea, cu forme mari.', 'Recuzita sunt obiectele actorilor, costumele sunt hainele lor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Arhitectul gândește casa pentru locuitorii ei, iar scenograful face un decor care se vede de departe.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Desenul care arată casa de sus, ca de o pasăre, este...', null, 'planul', ['fațada', 'schița'], 'Planul arată casa de sus, ca de o pasăre.'),
    b('Desenul rapid, cu creionul, în care încercăm ideile, este...', null, 'schița', ['fațada', 'macheta'], 'Pe schiță avem voie să ștergem și să încercăm din nou.'),
    b('✂️ Cu ce foarfecă lucrăm la ora de abilități practice?', 'Cu ce foarfecă lucrăm la ora de abilități practice?', 'cu vârf rotunjit', ['cu vârf ascuțit', 'de grădină'], 'Foarfeca noastră are vârful rotunjit, iar cutterul îl folosește doar adultul.'),
    // mediu
    e('Pe plan, fereastra se desenează cu...', null, 'o linie dublă, subțire', ['un sfert de cerc', 'o linie groasă'], 'Linia groasă e peretele, sfertul de cerc arată ușa.'),
    e('Dormitoarele și baia formează zona de...', null, 'noapte', ['zi', 'joacă'], 'Zona de zi e pentru stat împreună, zona de noapte e pentru odihnă.'),
    e('🌳 Ce ține drept un copac de carton pe scenă?', 'Ce ține drept un copac de carton pe scenă?', 'o proptea', ['fundalul', 'o lanternă'], 'Propteaua e un triunghi de carton lipit în spate.'),
    // de gândire
    e('Un pătrățel e un metru. O cameră de cinci metri ocupă...', null, 'cinci pătrățele', ['un pătrățel', 'zece pătrățele'], 'Fiecare metru devine un pătrățel pe plan.'),
    e('🦔 Ariciul are costum maro. Ce fundal alegem?', 'Ariciul are costum maro. Ce fundal alegem?', 'unul deschis', ['unul tot maro', 'unul maro închis'], 'Personajul se vede bine când fundalul contrastează cu costumul.'),
  ];
}
