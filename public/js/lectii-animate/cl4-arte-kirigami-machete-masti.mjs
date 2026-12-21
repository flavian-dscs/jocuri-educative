// Arte vizuale și abilități practice, clasa a IV-a: kirigami, machete și măști pentru scenete – kirigami (îndoim și
// tăiem; din japoneză: kiru = a tăia, kami = hârtie) față de origami; șirul de omuleți din hârtia pliată în acordeon;
// felicitarea pop-up (două tăieturi paralele pe pliu); linia ca intersecție de planuri (muchia); macheta: medii de viață,
// forme de relief (munte, deal, câmpie, vale cu râu) din hârtie mototolită și fâșii lipite, comunitatea locală; decorul;
// măști (trăsături mari, nasul și gura libere, găuri mari pentru ochi) și costume simple (pelerină, coadă împletită,
// coroană), brățara din mărgele; atelierul: masca de vulpe, cu foarfeca cu vârf rotunjit, lipici netoxic și ajutorul
// adultului la găurile ochilor. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-kirigami-machete-masti', titlu: 'Kirigami, machete și măști pentru scenete', icon: '🎭', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-kirigami-machete-masti'] };
export const CAPITOLE = ['Pornim', 'Kirigami', 'Machete', 'Măști și costume', 'Atelierul', 'Regula'];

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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi pregătim o scenetă. Facem decor din hârtie tăiată, construim o machetă și ne confecționăm măști.', s: { obiecte: rand([['k', '✂️', 'kirigami'], ['m', '🏔️', 'machetă'], ['ma', '🎭', 'măști']], 150, { m: 96 }) } },
  { c: 'C', poza: 'gandeste', t: 'Kirigami? Sună ca origami, unde doar îndoim hârtia.' },
  { c: 'B', poza: 'arata', t: 'Sunt rude! Amândouă cuvintele vin din limba japoneză. În origami doar îndoim hârtia. În kirigami o îndoim și o tăiem: kiru înseamnă a tăia, iar kami înseamnă hârtie.', s: { obiecte: [], creta: ['origami: îndoim hârtia', 'kirigami: îndoim și tăiem hârtia'], cretaY: 140 } },

  // Kirigami
  { cap: 1, c: 'B', poza: 'arata', t: 'Îndoim o fâșie de hârtie în acordeon, ca un evantai. Pe prima față desenăm un omuleț cu mâinile întinse până la margini. Tăiem pe contur, prin toate straturile, dar nu tăiem mâinile la pliu. Când deschidem, apare un șir de omuleți care se țin de mână.', s: { creta: [], obiecte: [IMG('om', OMULETI, 312, 160, 440, 233)] } },
  { c: 'B', poza: 'arata', t: 'Acum o felicitare pop-up. Îndoim un carton în două. Pe pliu facem două tăieturi paralele, de aceeași lungime. Împingem înăuntru bucata dintre ele. Când deschidem felicitarea, iese în relief o treaptă pe care lipim un desen.', s: { obiecte: [IMG('pop', POPUP, 312, 160, 460, 242)] } },
  { c: 'B', poza: 'arata', t: 'Ai observat? Când îndoim hârtia, apar două fețe, două planuri. Locul în care se întâlnesc este o linie, numită muchie. Linia poate fi deci și intersecția a două planuri.', s: { obiecte: [IMG('mu', MUCHIE, 312, 160, 380, 241), et('ml', 'muchia: unde se întâlnesc planurile', 312, 310, 18)] } },
  { c: 'B', q: { text: 'Ce facem cu hârtia în kirigami?', var: ['o îndoim și o tăiem', 'doar o îndoim', 'doar o mototolim'], corect: 'o îndoim și o tăiem', bine: 'Corect! Kirigami înseamnă îndoire și tăiere.', rau: 'Doar îndoirea este origami. În kirigami, hârtia este îndoită și tăiată.' } },
  { c: 'B', q: { text: 'De ce nu tăiem mâinile omulețului la pliu?', var: ['ca omuleții să rămână legați', 'ca să fie mai mici', 'ca să termine mai repede'], corect: 'ca omuleții să rămână legați', bine: 'Bravo! Mâinile netăiate la pliu țin tot șirul împreună.', rau: 'Dacă tăiem și mâinile de la pliu, omuleții se desprind unul de altul.' }, s: { obiecte: [IMG('om', OMULETI, 312, 160, 440, 233)] } },

  // Machete
  { cap: 2, c: 'B', poza: 'arata', t: 'O machetă este un model mic al unui loc adevărat. Putem face macheta unui mediu de viață, ca o pădure sau o baltă, macheta formelor de relief sau macheta locului în care trăim, cu școala și strada noastră.', s: { obiecte: rand([['p', '🌲', 'pădure'], ['b', '🐸', 'baltă'], ['r', '⛰️', 'relief'], ['s', '🏫', 'strada școlii']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Pentru formele de relief luăm un carton gros ca bază. Munții și dealurile le facem din hârtie de ziar mototolită, acoperită cu fâșii de hârtie unse cu lipici. După uscare pictăm: munții cenușii și maro, cu vârfuri albe, dealurile verzi, câmpia netedă și valea cu râul albastru.', s: { obiecte: [IMG('rel', RELIEF, 312, 150, 480, 240), et('r1', 'munte', 168, 300, 17), et('r2', 'deal', 294, 300, 17), et('r3', 'vale cu râu', 396, 335, 17), et('r4', 'câmpie', 490, 300, 17)] } },
  { c: 'B', q: { text: 'Care formă de relief este cea mai înaltă?', var: ['muntele', 'dealul', 'câmpia'], corect: 'muntele', bine: 'Corect! Muntele e cel mai înalt, adesea cu vârfuri stâncoase.', rau: 'Câmpia e netedă și joasă, dealul e rotunjit. Cea mai înaltă formă de relief este muntele.' } },
  { c: 'B', poza: 'arata', t: 'Macheta prinde viață cu texturi. Nisipul lipit pe carton devine o plajă. Hârtia mototolită pare stâncă. Copacii pot fi mici construcții pop-up de kirigami, iar oamenii și animalele le modelăm din plastilină.', s: { obiecte: rand([['n', '🏖️', 'nisip lipit'], ['st', '🪨', 'hârtie mototolită'], ['pl', '🧸', 'plastilină']], 150, { m: 90 }) } },

  // Măști și costume
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru scenetă, fiecare personaj primește o mască. Întâi o schițăm. Trăsăturile personajului le facem mari, cu contur gros și culori puternice, ca să se vadă și din ultimul rând.', s: { obiecte: [IMG('ms', masca(false), 312, 160, 340, 248)] } },
  { c: 'B', poza: 'arata', t: 'Cea mai sigură este masca pe jumătate de față. Ea lasă liberi nasul și gura, ca să respirăm ușor și să ne audă spectatorii. Găurile pentru ochi le facem mari, ca să vedem bine pe unde pășim.', s: { obiecte: [IMG('ms', masca(false), 312, 160, 340, 248), et('l1', 'nasul și gura: libere', 312, 320, 18)] } },
  { c: 'B', q: { text: 'De ce lăsăm liberi nasul și gura când facem o mască?', var: ['ca să respirăm și să vorbim', 'ca să fie mai frumoasă', 'ca să fie mai grea'], corect: 'ca să respirăm și să vorbim', bine: 'Bravo! Actorul trebuie să respire ușor și să fie auzit.', rau: 'Masca nu trebuie să ne încurce. Lăsăm liberi nasul și gura ca să respirăm și să vorbim.' } },
  { c: 'B', poza: 'arata', t: 'Costumele pot fi foarte simple: o pelerină dintr-o bucată de pânză, o coadă împletită din trei mănunchiuri de fire, o coroană din carton. Pentru zâna pădurii facem o brățară din mărgele înșirate pe un elastic. Mărgelele mici nu le ducem la gură și le ținem departe de frații mai mici.', s: { obiecte: rand([['pel', '🧣', 'pelerină'], ['co', '🧶', 'coadă împletită'], ['cor', '👑', 'coroană'], ['br', '📿', 'brățară din mărgele']], 150, { m: 80 }) } },

  // Atelierul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem masca de vulpe. Ai nevoie de carton portocaliu, un șablon, creion, foarfecă cu vârful rotunjit, lipici netoxic, carioci și un elastic.', s: { obiecte: rand([['c', '🟧', 'carton'], ['f', '✂️', 'vârf rotunjit'], ['l', '🧴', 'lipici netoxic'], ['e', '➰', 'elastic']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Conturăm șablonul pe carton. Un coleg ne arată unde sunt ochii noștri, ca găurile să fie la locul potrivit. Decupăm conturul. Pentru ochi, adultul face o mică gaură, de unde pornim tăietura. Lipim obrajii albi și desenăm detaliile. La final, adultul prinde elasticul.', s: { obiecte: [IMG('mc', masca(true), 170, 160, 280, 205)], creta: ['1. conturăm șablonul', '2. potrivim ochii', '3. decupăm conturul', '4. ochii: pornim dintr-o gaură', '5. detalii; elasticul'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Siguranța: foarfeca o ținem cu vârful departe de noi și de colegi și o purtăm închisă. Cutterul îl folosește doar adultul. Punem lipici puțin. Masca nu trebuie să strângă, iar cu masca pe față nu alergăm.', s: { creta: [], obiecte: rand([['f', '✂️', 'vârful departe'], ['cu', '🧑‍🏫', 'cutterul: doar adultul'], ['a', '🚶', 'nu alergăm']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Masca mea de vulpe are urechi mari și obraji albi. Și mi-am făcut și o coadă împletită din fire portocalii!', s: { obiecte: [IMG('ms', masca(false), 312, 160, 340, 248)] } },
  { c: 'B', q: { text: 'Trebuie să tai găurile ochilor, în mijlocul cartonului. Ce faci?', var: ['cer unui adult să facă o gaură de pornire', 'înfig singur foarfeca în carton', 'folosesc un cuțit'], corect: 'cer unui adult să facă o gaură de pornire', bine: 'Corect! Din gaura făcută de adult, tăiem în siguranță.', rau: 'Să înfigi foarfeca sau să folosești cuțitul e periculos. Un adult face gaura de pornire.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am construit azi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Kirigami, machete, măști', randuri: ['Kirigami: îndoim și tăiem hârtia', 'Muchia: linia unde se întâlnesc două planuri', 'Macheta: modelul mic al unui loc', 'Masca: trăsături mari, nasul și gura libere', 'Foarfeca cu vârf rotunjit; cutterul doar la adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Kirigami: îndoim și tăiem. Muchia e linia unde se întâlnesc două planuri. Macheta e un model mic. Masca lasă liberi nasul și gura.' });
  return [
    e('În kirigami, hârtia se...', null, 'îndoaie și se taie', ['doar îndoaie', 'doar lipește']),
    e('Locul unde se întâlnesc două fețe ale hârtiei îndoite este...', null, 'muchia', ['pata', 'punctul']),
    e('🏔️ Un model mic al unui loc adevărat este...', 'Cum se numește un model mic al unui loc adevărat?', 'macheta', ['portretul', 'afișul']),
    e('Câmpia, pe machetă, este...', null, 'netedă și joasă', ['înaltă și ascuțită', 'albastră']),
    e('🎭 O mască bună pentru scenă lasă libere...', 'Ce lasă liberă o mască bună pentru scenă?', 'nasul și gura', ['doar urechile', 'nimic']),
    e('Cutterul îl folosește...', null, 'doar adultul', ['orice copil', 'colegul de bancă']),
  ];
}
