// Arte vizuale și abilități practice, clasa a IV-a (varianta Integrală): lecția întreagă despre machete, modele, măști și
// costume pentru scenete – ce știm deja (origami: ori = a îndoi, kami = hârtie; decupăm pe contur, lipim; forme plane și
// forme cu volum); kirigami (kiru = a tăia): tăiem prin mai multe straturi, șirul de omuleți, rozeta din pătratul îndoit
// de trei ori, felicitarea pop-up; forma, linia ca intersecție de planuri (muchia), texturile; împletirea (codița din trei
// mănunchiuri, covorașul din fâșii: pe deasupra, pe dedesubt) și modelajul liber (plastilină, lut, pastă de sare: rulăm,
// aplatizăm, ciupim, adăugăm, scobim); macheta: model mic, cu volum, cu proporții păstrate (medii de viață, forme de
// relief, comunitatea locală; pașii; omulețul de probă); decorul scenografic, recuzita, scenograful; schița și
// confecționarea măștilor (măștile tradiționale de la sărbătorile de iarnă) și a costumelor; bijuterii lucrate de mână
// (mărgele de hârtie rulată, brățări, coliere) și decorul cu cusături (punctul înainte) și mărgele; capcane și siguranță;
// aplicăm: sceneta „În pădure”, pe echipe. Programa: machete și modele (îndoire, împletire, kirigami; forma, linia ca
// intersecție de planuri, texturi); modelaj liber; machete (medii de viață, relief, comunitate), decor scenografic, măști
// și costume pentru scenete; bijuterii realizate manual, decor cu cusături și mărgele. Variantele De bază și Completă:
// cl4-arte-kirigami-machete-masti(-complet). Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-kirigami-machete-masti-integral', baza: 'cl4-arte-kirigami-machete-masti', titlu: 'Kirigami, machete și măști pentru scenete', icon: '🎭', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-kirigami-machete-masti'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Kirigami: îndoim și tăiem', 'Forma, linia, textura', 'Împletirea și modelajul', 'Macheta', 'Decor, măști, costume, bijuterii', 'Capcane și siguranță', 'Aplicăm: sceneta', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const IMG = (k, img, x, y, m, h) => ({ k, img, x, y, m, h });

// șirul de omuleți: același omuleț, repetat, ținându-se de mâini; liniile punctate arată pliurile
const omulet = (x, c) => `<g fill="${c}"><circle cx="${x + 40}" cy="40" r="16"/><path d="M${x + 26} 58 H${x + 54} L${x + 58} 74 H${x + 80} V86 H${x + 58} L${x + 56} 118 L${x + 64} 160 H${x + 48} L${x + 40} 128 L${x + 32} 160 H${x + 16} L${x + 24} 118 L${x + 22} 86 H${x} V74 H${x + 22} Z"/></g>`;
const OMULETI = svg(
  '<rect width="340" height="180" rx="10" fill="#fef9c3"/>' + [10, 90, 170, 250].map((x) => omulet(x, '#ef4444')).join('') +
    [90, 170, 250].map((x) => `<line x1="${x}" y1="12" x2="${x}" y2="170" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 5"/>`).join(''),
  340, 180,
);
// felicitarea pop-up: pe pliu, două tăieturi paralele; treapta împinsă înăuntru iese în relief
const POPUP = svg(
  '<rect width="380" height="200" rx="10" fill="#e0f2fe"/>' +
    '<rect x="20" y="30" width="120" height="150" fill="#fde68a" stroke="#92400e" stroke-width="2"/><line x1="20" y1="30" x2="20" y2="180" stroke="#dc2626" stroke-width="4"/>' +
    '<line x1="20" y1="80" x2="70" y2="80" stroke="#111827" stroke-width="3"/><line x1="20" y1="130" x2="70" y2="130" stroke="#111827" stroke-width="3"/><line x1="70" y1="80" x2="70" y2="130" stroke="#111827" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<path d="M160 105 H200 l-10 -8 M200 105 l-10 8" stroke="#334155" stroke-width="4" fill="none"/>' +
    '<polygon points="220,40 300,100 300,190 220,130" fill="#fde68a" stroke="#92400e" stroke-width="2"/><polygon points="300,100 370,60 370,150 300,190" fill="#fcd34d" stroke="#92400e" stroke-width="2"/>' +
    '<polygon points="278,112 300,124 322,112 300,100" fill="#fbbf24" stroke="#92400e" stroke-width="2"/><polygon points="278,112 300,124 300,154 278,142" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><polygon points="300,124 322,112 322,142 300,154" fill="#d97706" stroke="#92400e" stroke-width="2"/>' +
    '<rect x="298" y="96" width="5" height="14" fill="#78350f"/><path d="M300 58 L286 98 L314 98 Z" fill="#16a34a"/>',
  380, 200,
);
// linia ca intersecție de planuri: două fețe ale hârtiei îndoite se întâlnesc într-o muchie
const MUCHIE = svg(
  '<rect width="300" height="190" rx="10" fill="#e0f2fe"/><polygon points="40,150 150,120 150,30 40,60" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
    '<polygon points="150,120 260,150 260,60 150,30" fill="#fcd34d" stroke="#92400e" stroke-width="2"/><line x1="150" y1="30" x2="150" y2="120" stroke="#dc2626" stroke-width="6"/>',
  300, 190,
);
// macheta formelor de relief, văzută din față: munte, deal, câmpie, vale cu râu
const RELIEF = svg(
  '<rect width="400" height="200" rx="10" fill="#e0f2fe"/><rect x="10" y="170" width="380" height="20" fill="#a16207"/>' +
    '<polygon points="20,170 80,40 140,170" fill="#78716c"/><polygon points="64,74 80,40 96,74 88,68 80,76 72,68" fill="#f8fafc"/>' +
    '<path d="M130 170 Q185 80 240 170 Z" fill="#65a30d"/><rect x="236" y="150" width="154" height="20" fill="#84cc16"/>' +
    '<polygon points="240,150 270,170 300,150" fill="#4d7c0f"/><polygon points="258,162 270,170 282,162" fill="#3b82f6"/>',
  400, 200,
);
// masca de vulpe, pe jumătate de față: ochi mari, nasul și gura rămân libere
const masca = (contur) => svg(
  '<rect width="260" height="190" rx="10" fill="#fef3c7"/>' +
    `<path d="M30 120 L40 30 L92 70 Q130 58 168 70 L220 30 L230 120 Q200 150 160 140 Q130 128 100 140 Q60 150 30 120 Z" fill="${contur ? 'none' : '#f97316'}" stroke="${INCHIS}" stroke-width="${contur ? 3 : 2}" ${contur ? 'stroke-dasharray="8 6"' : ''}/>` +
    (contur ? '' : '<path d="M48 50 L56 86 L82 72 Z M212 50 L204 86 L178 72 Z" fill="#fff7ed"/><path d="M60 118 Q100 126 112 136 Q80 146 46 126 Z M200 118 Q160 126 148 136 Q180 146 214 126 Z" fill="#fff7ed"/>') +
    `<ellipse cx="96" cy="100" rx="22" ry="15" fill="${contur ? 'none' : '#1f2937'}" stroke="${INCHIS}" stroke-width="2"/><ellipse cx="164" cy="100" rx="22" ry="15" fill="${contur ? 'none' : '#1f2937'}" stroke="${INCHIS}" stroke-width="2"/>` +
    (contur ? '' : '<path d="M30 112 Q10 110 4 100 M230 112 Q250 110 256 100" stroke="#111827" stroke-width="3" fill="none"/>'),
  260, 190,
);

// rozeta de kirigami: pătratul îndoit de trei ori, tăiat și deschis; același model se repetă de opt ori
const ROZETA_K = svg(
  '<rect width="220" height="220" rx="10" fill="#1e3a8a"/>' +
    `<g transform="translate(110 110)"><circle r="96" fill="#f8fafc"/>${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45})"><path d="M0 -96 L-14 -80 L0 -66 L14 -80 Z" fill="#1e3a8a"/><circle cy="-48" r="9" fill="#1e3a8a"/><path d="M-6 -26 L0 -14 L6 -26 Z" fill="#1e3a8a"/><path d="M30 -92 Q38 -70 18 -66 Z" fill="#1e3a8a"/></g>`).join('')}<circle r="6" fill="#1e3a8a"/></g>`,
  220, 220,
);
// împletitura din trei mănunchiuri de fire, ca o codiță
const IMPLETIT = svg(
  '<rect width="320" height="90" rx="10" fill="#fef3c7"/>' +
    Array.from({ length: 9 }, (_, i) => `<ellipse cx="${36 + i * 31}" cy="${i % 2 ? 54 : 36}" rx="22" ry="11" transform="rotate(${i % 2 ? -28 : 28} ${36 + i * 31} ${i % 2 ? 54 : 36})" fill="${['#f97316', '#facc15', '#dc2626'][i % 3]}" stroke="#7c2d12" stroke-width="2"/>`).join(''),
  320, 90,
);
// covorașul împletit din fâșii: fâșia orizontală trece pe rând pe deasupra și pe dedesubt
const COVORAS = svg(
  '<rect width="300" height="200" rx="10" fill="#fef3c7"/>' +
    [0, 1, 2, 3].map((j) => `<rect x="14" y="${26 + j * 40}" width="272" height="30" fill="#facc15" stroke="#92400e" stroke-width="2"/>`).join('') +
    [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${24 + i * 44}" y="14" width="32" height="172" fill="#f97316" stroke="#7c2d12" stroke-width="2"/>`).join('') +
    [0, 1, 2, 3].map((j) => [0, 1, 2, 3, 4, 5].filter((i) => (i + j) % 2 === 0).map((i) => `<rect x="${22 + i * 44}" y="${26 + j * 40}" width="36" height="30" fill="#facc15" stroke="#92400e" stroke-width="2"/>`).join('')).join(''),
  300, 200,
);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi parcurgem toată lecția despre machete și modele: kirigami, împletire, modelaj, machete, decor, măști, costume și bijuterii pentru o scenetă.', s: { obiecte: rand([['k', '✂️', 'kirigami'], ['m', '🏔️', 'machetă'], ['ma', '🎭', 'măști'], ['b', '📿', 'bijuterii']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Atâtea lucruri! De unde începem?' },
  { c: 'B', poza: 'bucuros', t: 'De la hârtie: cu ea putem face aproape orice. Și de la ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi să îndoi hârtia ca în origami, să decupezi pe contur și să lipești. Origami este un cuvânt japonez: ori înseamnă a îndoi, iar kami înseamnă hârtie.', s: { obiecte: [{ k: 'or', e: '🦢', x: 312, y: 110, m: 100 }], creta: ['origami: ori = a îndoi, kami = hârtie'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Știi și diferența dintre o formă plană și o formă cu volum. Pătratul desenat pe foaie este plan. O cutie are volum: o ții în mână și o privești din toate părțile, ca pe un cub, un cilindru sau un con.', s: { creta: [], obiecte: rand([['p', '🟧', 'formă plană'], ['c', '📦', 'formă cu volum']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Care dintre acestea are volum?', var: ['o cutie de carton', 'un pătrat desenat', 'un cerc desenat'], corect: 'o cutie de carton', bine: 'Corect! Cutia are înălțime, lățime și adâncime: o poți privi din toate părțile.', rau: 'Pătratul și cercul desenate sunt plane. Cutia de carton are volum.' } },
  { c: 'B', q: { text: 'În origami, hârtia...', var: ['doar se îndoaie', 'se îndoaie și se taie', 'se modelează ca lutul'], corect: 'doar se îndoaie', bine: 'Bravo! Ori înseamnă a îndoi.', rau: 'În origami doar îndoim. Tăieturile apar în kirigami, iar lutul se modelează.' } },

  // Kirigami: îndoim și tăiem
  { cap: 2, c: 'B', poza: 'arata', t: 'În kirigami, hârtia se îndoaie și se taie. Tot din japoneză: kiru înseamnă a tăia, iar kami, hârtie. Secretul este că tăiem prin mai multe straturi deodată, așa că un singur desen se repetă.', s: { obiecte: [], creta: ['kirigami: kiru = a tăia, kami = hârtie', 'îndoim + tăiem prin mai multe straturi'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Șirul de omuleți: îndoim o fâșie în acordeon și desenăm un omuleț cu mâinile până la pliu. Tăiem conturul, dar lăsăm mâinile netăiate la pliu. Desfacem și apare un șir de omuleți la fel.', s: { creta: [], obiecte: [IMG('om', OMULETI, 312, 160, 440, 233)] } },
  { c: 'B', poza: 'arata', t: 'Rozeta: un pătrat de hârtie subțire îl îndoim pe diagonală, apoi încă o dată în jumătate, apoi încă o dată. Pe marginile triunghiului mic tăiem forme mici. Desfacem cu grijă.', s: { obiecte: [IMG('roz', ROZETA_K, 312, 165, 260, 260)] } },
  { c: 'C', poza: 'gandeste', t: 'Am tăiat doar câteva forme, dar fiecare s-a repetat de opt ori! De ce?' },
  { c: 'B', poza: 'bucuros', t: 'Fiecare îndoire dublează straturile: două, patru, opt. Am tăiat opt straturi deodată. Așa rozeta are simetrie, ca motivele populare.' },
  { c: 'B', poza: 'arata', t: 'Felicitarea pop-up: îndoim cartonul în două și facem pe pliu două tăieturi paralele, egale. Împingem înăuntru bucata dintre ele. La deschidere se ridică o treaptă, pe care lipim un copac, o casă sau un personaj.', s: { obiecte: [IMG('pop', POPUP, 312, 160, 460, 242)] } },
  { c: 'B', q: { text: 'Ai îndoit pătratul de trei ori. De câte ori se repetă fiecare tăietură?', var: ['de opt ori', 'de trei ori', 'o singură dată'], corect: 'de opt ori', bine: 'Corect! Trei îndoituri fac opt straturi.', rau: 'Fiecare îndoire dublează straturile: două, patru, opt. Fiecare tăietură apare de opt ori.' }, s: { obiecte: [IMG('roz', ROZETA_K, 312, 165, 260, 260)] } },
  { c: 'B', q: { text: 'Ce faci pe pliu ca să obții o felicitare pop-up?', var: ['două tăieturi paralele', 'o gaură rotundă', 'lipesc două foi una peste alta'], corect: 'două tăieturi paralele', bine: 'Bravo! Bucata dintre tăieturi, împinsă înăuntru, devine treapta.', rau: 'Pe pliu facem două tăieturi paralele și egale. Bucata dintre ele, împinsă înăuntru, se ridică la deschidere.' } },

  // Forma, linia, textura
  { cap: 3, c: 'B', poza: 'arata', t: 'Când îndoim hârtia, ea are două fețe, adică două planuri. Locul în care se întâlnesc este o linie: muchia. Așa, linia poate fi intersecția a două planuri.', s: { obiecte: [IMG('mu', MUCHIE, 312, 160, 380, 241), et('ml', 'muchia = unde se întâlnesc două planuri', 312, 310, 18)] } },
  { c: 'B', poza: 'arata', t: 'Orice cutie are muchii. Cubul are douăsprezece. La o casă de carton, muchiile sunt la colțuri și la acoperiș. Ele arată clar forma, chiar și fără culoare.', s: { obiecte: rand([['cu', '🧊', 'cubul'], ['ca', '🏠', 'casa de carton']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Textura este felul în care arată și se simte suprafața: netedă, aspră, încrețită. Hârtia mototolită și pictată arată ca stânca. Nisipul lipit devine plajă. Cartonul ondulat seamănă cu un acoperiș.', s: { obiecte: rand([['st', '🪨', 'hârtie mototolită'], ['n', '🏖️', 'nisip lipit'], ['on', '📦', 'carton ondulat']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum se numește linia în care se întâlnesc două fețe ale hârtiei îndoite?', var: ['muchie', 'contur punctat', 'hașură'], corect: 'muchie', bine: 'Bravo! Muchia este intersecția a două planuri.', rau: 'Linia în care se întâlnesc două planuri se numește muchie.' } },
  { c: 'B', q: { text: 'Ce material alegi pentru textura unei stânci?', var: ['hârtie mototolită și pictată', 'hârtie lucioasă, netedă', 'folie transparentă'], corect: 'hârtie mototolită și pictată', bine: 'Corect! Încrețiturile hârtiei seamănă cu asprimea pietrei.', rau: 'Stânca este aspră și colțuroasă. Hârtia mototolită și pictată îi imită cel mai bine textura.' } },

  // Împletirea și modelajul
  { cap: 4, c: 'B', poza: 'arata', t: 'Împletirea leagă fire sau fâșii între ele. Cu trei mănunchiuri de fire facem o codiță: pe rând, mănunchiul din margine trece peste cel din mijloc.', s: { obiecte: [IMG('imp', IMPLETIT, 312, 150, 440, 124), et('it', 'codița din trei mănunchiuri', 312, 260, 18)] } },
  { c: 'B', poza: 'arata', t: 'Din fâșii de hârtie împletim un covoraș. Fâșia trece pe deasupra, apoi pe dedesubt, pe rând. Rândul următor începe invers. Așa se țes și covoarele, la război de țesut.', s: { obiecte: [IMG('cov', COVORAS, 312, 160, 330, 220)] } },
  { c: 'B', poza: 'arata', t: 'Modelajul înseamnă să dăm formă unui material moale: plastilină, lut sau pastă de sare, făcută din făină, sare și apă. Rulăm suluri și bile, aplatizăm plăci, ciupim, adăugăm bucăți și scobim. Modelarea liberă pornește din imaginația noastră.', s: { obiecte: rand([['pl', '🧸', 'plastilină'], ['lu', '🏺', 'lut'], ['sa', '🧂', 'pastă de sare']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'La covorașul din fâșii, fâșia orizontală trece...', var: ['pe deasupra, apoi pe dedesubt, pe rând', 'mereu pe deasupra', 'doar pe margine'], corect: 'pe deasupra, apoi pe dedesubt, pe rând', bine: 'Bravo! Așa fâșiile se prind una de alta.', rau: 'Dacă fâșia ar trece mereu pe deasupra, nimic nu s-ar prinde. Ea trece pe rând pe deasupra și pe dedesubt.' }, s: { obiecte: [IMG('cov', COVORAS, 312, 160, 330, 220)] } },
  { c: 'B', q: { text: 'Ce înseamnă modelare liberă?', var: ['modelăm ce ne imaginăm', 'copiem exact un model dat', 'lucrăm doar cu hârtie'], corect: 'modelăm ce ne imaginăm', bine: 'Corect! Forma vine din imaginația ta.', rau: 'Liberă înseamnă că alegem singuri ce modelăm, din imaginație.' } },

  // Macheta
  { cap: 5, c: 'B', poza: 'arata', t: 'Macheta este un model mic, cu volum, al unui loc sau al unui obiect. Totul se micșorează la fel, ca proporțiile să rămână adevărate. Macheta poate arăta un mediu de viață, ca o pădure sau o baltă, forme de relief sau comunitatea noastră.', s: { obiecte: rand([['pa', '🌲', 'mediu de viață'], ['re', '⛰️', 'forme de relief'], ['co', '🏘️', 'comunitatea']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pe macheta reliefului, muntele este înalt și ascuțit, dealul este rotunjit, câmpia este netedă și joasă, iar valea, cu râul ei, coboară între înălțimi.', s: { obiecte: [IMG('rel', RELIEF, 312, 150, 480, 240), et('r1', 'munte', 168, 300, 17), et('r2', 'deal', 294, 300, 17), et('r3', 'vale cu râu', 396, 335, 17), et('r4', 'câmpie', 490, 300, 17)] } },
  { c: 'B', poza: 'arata', t: 'Pașii unei machete: întâi schița. Apoi baza, un carton mare. Clădirile le facem din cutii, străzile din fâșii de hârtie gri, copacii pop-up, iar oamenii din plastilină. Un omuleț de probă ne arată dacă ușile și copacii au mărimea potrivită.', s: { obiecte: [], creta: ['1. schița', '2. baza: carton mare', '3. clădiri: cutii · străzi: fâșii gri', '4. copaci pop-up · oameni din plastilină', '5. omulețul de probă: mărimea potrivită'], cretaY: 70 } },
  { c: 'B', q: { text: 'Pe macheta reliefului, cum arată câmpia?', var: ['netedă și joasă', 'înaltă și ascuțită', 'rotunjită și înaltă'], corect: 'netedă și joasă', bine: 'Corect! Câmpia este o întindere netedă și joasă.', rau: 'Muntele e înalt și ascuțit, dealul e rotunjit. Câmpia este netedă și joasă.' }, s: { creta: [], obiecte: [IMG('rel', RELIEF, 312, 150, 480, 240)] } },
  { c: 'B', q: { text: 'Ușa școlii de pe machetă e mai mică decât omulețul de plastilină. Ce faci?', var: ['o fac mai mare decât omulețul', 'micșorez toată școala', 'o las așa'], corect: 'o fac mai mare decât omulețul', bine: 'Bravo! Omulețul de probă ne ajută să păstrăm proporțiile.', rau: 'Omulețul trebuie să poată intra pe ușă. Ușa se face puțin mai mare decât el.' } },

  // Decor, măști, costume, bijuterii
  { cap: 6, c: 'B', poza: 'arata', t: 'Decorul scenografic arată locul poveștii: un fundal pictat și câteva elemente, ca un copac pop-up sau o casă din cutii. Obiectele folosite de actori pe scenă, ca un coș sau o lanternă, se numesc recuzită. Cel care creează decorul este scenograful.', s: { obiecte: rand([['fu', '🖼️', 'fundal'], ['co', '🌳', 'elemente de decor'], ['rc', '🧺', 'recuzită']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Măștile se schițează întâi pe hârtie. Ne întrebăm: ce personaj este? Cum îl recunosc spectatorii? Alegem două-trei semne mari și clare: urechile ascuțite ale vulpii, coroana regelui, aripile fluturelui.', s: { obiecte: [IMG('mc', masca(true), 180, 160, 280, 205), IMG('ms', masca(false), 444, 160, 280, 205), et('s1', '1. schița', 180, 300, 18), et('s2', '2. masca', 444, 300, 18)] } },
  { c: 'B', poza: 'arata', t: 'Masca are ochii decupați larg, lasă liberi nasul și gura și se prinde cu un elastic sau pe un bețișor. Și în tradiția românească se poartă măști, la sărbătorile de iarnă, ca la jocul caprei.', s: { obiecte: [IMG('ms', masca(false), 312, 160, 340, 248)] } },
  { c: 'B', poza: 'arata', t: 'Costumul se face simplu, din materiale refolosite: o pelerină dintr-o bucată de material vechi, o coroană din carton, o coadă împletită din fire. Bijuteriile îl completează: o brățară din mărgele înșirate pe elastic sau un colier din fire împletite.', s: { obiecte: rand([['pe', '🧥', 'pelerină'], ['cr', '👑', 'coroană din carton'], ['br', '📿', 'brățară din mărgele']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Mărgelele le putem face chiar noi, din hârtie: tăiem fâșii lungi, ca niște triunghiuri subțiri, le rulăm strâns pe o scobitoare și lipim capătul. Costumul îl decorăm cu mărgele cusute și cu cusături mari, ca punctul înainte: acul intră și iese pe rând, ca o linie punctată. Folosim un ac cu vârf bont, lângă un adult.', s: { obiecte: rand([['mh', '📜', 'mărgele din hârtie'], ['cus', '🪡', 'punctul înainte']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum recunosc spectatorii personajul după mască?', var: ['după câteva semne mari și clare', 'după detalii foarte mici', 'după culoarea elasticului'], corect: 'după câteva semne mari și clare', bine: 'Bravo! Urechile vulpii sau coroana regelui se văd și din ultimul rând.', rau: 'Detaliile mici nu se văd din sală. Alegem câteva semne mari și clare ale personajului.' } },
  { c: 'B', q: { text: 'Cum se numesc obiectele pe care actorii le folosesc pe scenă, ca un coș?', var: ['recuzită', 'decor', 'costum'], corect: 'recuzită', bine: 'Corect! Coșul Scufiței Roșii este recuzită.', rau: 'Decorul arată locul, costumul îl poartă actorul. Obiectele folosite în joc se numesc recuzită.' } },
  { c: 'B', q: { text: 'Cusătura în care acul intră și iese pe rând, ca o linie punctată, este...', var: ['punctul înainte', 'nodul', 'împletitura'], corect: 'punctul înainte', bine: 'Bravo! Este cea mai simplă cusătură decorativă.', rau: 'Nodul doar oprește firul, iar împletitura leagă fire între ele. Cusătura ca o linie punctată este punctul înainte.' } },

  // Capcane și siguranță
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: tăiem tot pliul. Dacă tăiem și mâinile omulețului până la margine, șirul se desface în bucăți. Lăsăm netăiată o bucată pe fiecare pliu.', s: { obiecte: [IMG('om', OMULETI, 312, 160, 440, 233)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: hârtia prea groasă. Cartonul îndoit de mai multe ori nu se mai poate tăia drept. A treia: găurile ochilor prea mici, iar actorul nu vede pe unde merge. A patra: prea mult lipici, care înmoaie hârtia.', s: { obiecte: rand([['gr', '📦', 'carton prea gros'], ['oc', '👀', 'ochi prea mici'], ['li', '🧴', 'prea mult lipici']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța: foarfeca are vârful rotunjit și o ținem cu vârful departe de noi. Cutterul și acul obișnuit le folosește doar adultul. Mărgelele mici le strângem la sfârșit, ca să nu ajungă la frații mici. Cu masca pe față nu alergăm.', s: { obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['ad', '🧑‍🏫', 'cutter și ac: adultul'], ['ma', '📿', 'mărgele strânse'], ['nu', '🚶', 'nu alergăm']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Vrei să tai opt straturi deodată. Ce hârtie alegi?', var: ['hârtie subțire', 'carton gros', 'carton ondulat'], corect: 'hârtie subțire', bine: 'Corect! Hârtia subțire se taie ușor, chiar și în mai multe straturi.', rau: 'Cartonul îndoit de multe ori devine prea gros pentru foarfecă. Alegem hârtie subțire.' } },
  { c: 'B', q: { text: 'S-au împrăștiat mărgele mici pe jos. Ce faci?', var: ['le strâng într-o cutie închisă', 'le las acolo', 'i le dau fratelui mic să se joace'], corect: 'le strâng într-o cutie închisă', bine: 'Bravo! Mărgelele mici pot fi înghițite de cei mici, așa că le strângem.', rau: 'Mărgelele mici sunt periculoase pentru copiii mici, care le pot înghiți. Le strângem într-o cutie închisă.' } },

  // Aplicăm: sceneta
  { cap: 8, c: 'B', poza: 'arata', t: 'Proiectul clasei: sceneta În pădure. Ne împărțim în echipe. Echipa decorului pictează fundalul și face copaci pop-up. Echipa machetei construiește pădurea în mic, ca plan al scenei. Echipa măștilor face vulpea, ursul și bufnița. Echipa costumelor face pelerine, cozi împletite și bijuterii.', s: { obiecte: rand([['d', '🌲', 'decor'], ['m', '🏔️', 'machetă'], ['ma', '🦊', 'măști'], ['c', '👑', 'costume']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare echipă lucrează pas cu pas: schițează, alege materialele, confecționează, apoi probează. Măștile le încearcă actorii, iar decorul îl privim din ultimul rând, să vedem dacă se înțelege.', s: { obiecte: [], creta: ['1. schițăm', '2. alegem materialele', '3. confecționăm', '4. probăm pe scenă'], cretaY: 100 } },
  { c: 'C', poza: 'bucuros', t: 'Eu sunt în echipa măștilor. Bufnița mea are ochi mari, rotunzi, decupați larg, iar pe frunte i-am lipit pene din hârtie tăiată în franjuri!' },
  { c: 'B', q: { text: 'Cum verificăm dacă decorul se înțelege?', var: ['îl privim din ultimul rând', 'îl privim de foarte aproape', 'nu-l verificăm'], corect: 'îl privim din ultimul rând', bine: 'Corect! Dacă se înțelege din ultimul rând, se înțelege din toată sala.', rau: 'Spectatorii stau și departe. Privim decorul din ultimul rând ca să vedem dacă se înțelege.' }, s: { creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de evaluare.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Origami: îndoim. Kirigami: îndoim și tăiem; lăsăm o punte pe pliu.', 'Muchia: linia unde se întâlnesc două planuri.', 'Textura: cum arată și cum se simte suprafața.', 'Împletim fire și fâșii; modelăm liber plastilină, lut, pastă de sare.', 'Macheta: model mic, cu volum și proporții păstrate.', 'Masca: semne mari, ochi largi; decor, recuzită, costum.', 'Siguranța: foarfecă rotunjită; cutterul și acul, doar cu adultul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['kirigami: arta de a îndoi și a tăia hârtia', 'muchie: linia în care se întâlnesc două planuri', 'machetă: model mic al unui loc sau obiect', 'recuzită: obiectele folosite de actori pe scenă', 'scenograf: artistul care creează decorul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Origami (ori = a îndoi, kami = hârtie): doar îndoim. Kirigami (kiru = a tăia): îndoim și tăiem.',
    'În kirigami tăiem prin mai multe straturi: pătratul îndoit de 3 ori dă 8 straturi, deci fiecare formă se repetă de 8 ori. Lăsăm netăiată o punte pe pliu.',
    'Muchia este linia în care se întâlnesc două planuri (fețe). Textura este aspectul suprafeței: netedă, aspră, încrețită.',
    'Împletim fire (codița din 3 mănunchiuri) sau fâșii (pe deasupra, pe dedesubt). Modelăm liber plastilină, lut sau pastă de sare.',
    'Macheta este un model mic, cu volum, al unui loc (mediu de viață, relief, comunitate), cu proporțiile păstrate.',
    'Decorul arată locul poveștii; recuzita sunt obiectele folosite de actori; scenograful creează decorul.',
    'Masca: se schițează întâi; are câteva semne mari și clare, ochi decupați larg, nasul și gura libere.',
    'Siguranța: foarfecă cu vârf rotunjit; cutterul și acul obișnuit doar cu adultul; mărgelele mici se strâng.',
  ],
  cuvinte: [
    { cuvant: 'kirigami', sens: 'tehnica japoneză de îndoire și tăiere a hârtiei' },
    { cuvant: 'muchie', sens: 'linia în care se întâlnesc două planuri' },
    { cuvant: 'textură', sens: 'felul în care arată și se simte o suprafață' },
    { cuvant: 'machetă', sens: 'model mic, cu volum, al unui loc sau obiect' },
    { cuvant: 'recuzită', sens: 'obiectele pe care actorii le folosesc pe scenă' },
    { cuvant: 'scenograf', sens: 'artistul care creează decorul unui spectacol' },
  ],
  intrebari: [
    { q: 'Prin ce se deosebește kirigami de origami?', r: 'în kirigami hârtia se și taie, nu doar se îndoaie' },
    { q: 'Ce este muchia?', r: 'linia în care se întâlnesc două planuri' },
    { q: 'La ce ne ajută omulețul de probă al machetei?', r: 'să păstrăm proporțiile (ușile, copacii au mărimea potrivită)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Kirigami: îndoim și tăiem. Muchia e linia unde se întâlnesc două planuri. Macheta e un model mic. Masca are semne mari și ochi largi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('În kirigami, hârtia se...', null, 'îndoaie și se taie', ['doar îndoaie', 'modelează ca lutul']),
    e('🏔️ Modelul mic al unui loc adevărat este...', 'Cum se numește modelul mic al unui loc adevărat?', 'macheta', ['portretul', 'afișul']),
    e('Cutterul îl folosește...', null, 'doar adultul', ['orice copil', 'colegul de bancă']),
    e('Pasta de sare se face din...', null, 'făină, sare și apă', ['nisip și lipici', 'hârtie și apă'], 'Este un material moale, bun de modelat.'),
    // mediu
    e('Linia în care se întâlnesc două planuri se numește...', null, 'muchie', ['hașură', 'pată']),
    e('Codița se împletește din...', null, 'trei mănunchiuri de fire', ['un singur fir', 'mărgele lipite'], 'Pe rând, mănunchiul din margine trece peste cel din mijloc.'),
    e('Pe o mască de scenă alegem...', null, 'câteva semne mari și clare', ['multe detalii mici', 'doar culori palide']),
    e('Obiectele folosite de actori pe scenă se numesc...', null, 'recuzită', ['decor', 'machetă']),
    e('Hârtia mototolită și pictată imită textura...', null, 'unei stânci', ['unei oglinzi', 'unei ape liniștite'], 'Textura aspră și încrețită seamănă cu piatra.'),
    // de gândire
    e('✂️ Pătratul îndoit de trei ori: de câte ori apare fiecare tăietură?', 'Pătratul îndoit de trei ori: de câte ori apare fiecare tăietură?', 'de opt ori', ['de trei ori', 'o dată'], 'Două, patru, opt straturi.'),
    e('Omuleții din hârtie s-au desprins unul de altul. De ce?', null, 'am tăiat și pliul', ['hârtia era prea colorată', 'am desenat prea mare'], 'Lăsăm o bucată netăiată pe fiecare pliu.'),
    e('Masca ta are găuri mici pentru ochi. Ce se poate întâmpla?', null, 'nu vezi și te împiedici', ['se aude mai bine', 'nimic'], 'Ochii măștii trebuie să fie largi.'),
    e('Pe machetă, o floare e mai mare decât casa. Ce nu s-a păstrat?', null, 'proporțiile', ['culorile', 'textura'], 'Pe machetă, totul se micșorează la fel.'),
    e('Cine creează decorul unui spectacol?', null, 'scenograful', ['spectatorul', 'sufleorul'], 'Scenograful gândește cum arată locul poveștii pe scenă.'),
  ];
}
