// Arte vizuale și abilități practice, clasa a IV-a (varianta Completă): kirigami, machete și măști pentru scenete –
// origami și kirigami (din japoneză: kiru = a tăia, kami = hârtie); tehnicile: îndoirea, tăierea, împletirea; șirul de
// omuleți, felicitarea pop-up, rozeta din pătratul îndoit de trei ori; linia ca intersecție de planuri (muchia);
// texturile; modelajul liber (plastilină); machete: medii de viață, forme de relief, comunitatea locală; decorul
// scenografic; schița și confecționarea măștilor și a costumelor; bijuterii lucrate de mână (mărgele, împletituri) și
// decorul cu cusături; exersăm: rozeta pentru fereastră, plănuim macheta străzii școlii (omulețul de probă); capcane:
// tăiem tot pliul, hârtia prea groasă, ochii măștii prea mici, lipiciul prea mult, mărgelele mici lângă cei mici;
// aplicăm: sceneta „În pădure”, lucrată pe echipe (decor, machetă, măști, costume, bijuterii), cu reguli de siguranță
// (foarfeca cu vârf rotunjit, cutterul și acul doar cu adultul). Varianta De bază: cl4-arte-kirigami-machete-masti.
// Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-kirigami-machete-masti-complet', baza: 'cl4-arte-kirigami-machete-masti', titlu: 'Kirigami, machete și măști pentru scenete', icon: '🎭', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-kirigami-machete-masti'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi devenim echipa de culise a unui mic teatru. Facem decor din hârtie îndoită și tăiată, construim machete, schițăm și confecționăm măști, costume și bijuterii.', s: { obiecte: rand([['k', '✂️', 'kirigami'], ['m', '🏔️', 'machetă'], ['ma', '🎭', 'măști'], ['b', '📿', 'bijuterii']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Origami știu: îndoim hârtia. Dar ce e kirigami?' },
  { c: 'B', poza: 'arata', t: 'Amândouă cuvintele vin din limba japoneză. În origami doar îndoim hârtia. În kirigami o îndoim și o tăiem: kiru înseamnă a tăia, iar kami înseamnă hârtie. Azi mai folosim și împletirea și modelajul.', s: { obiecte: [], creta: ['origami: îndoim', 'kirigami: îndoim și tăiem', 'împletim · modelăm · construim'], cretaY: 130 } },
  { c: 'B', q: { text: 'Prin ce se deosebește kirigami de origami?', var: ['în kirigami și tăiem hârtia', 'în kirigami nu îndoim deloc', 'în kirigami folosim lut'], corect: 'în kirigami și tăiem hârtia', bine: 'Corect! Kirigami adaugă tăieturile la îndoire.', rau: 'Și în kirigami îndoim hârtia, dar o și tăiem. Lutul ține de modelaj.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul secret al kirigami: tăiem prin mai multe straturi deodată. Îndoim o fâșie în acordeon și desenăm un omuleț cu mâinile până la pliu. Tăiem conturul, dar lăsăm mâinile netăiate la pliu. Desfacem și apare un șir de omuleți la fel.', s: { creta: [], obiecte: [IMG('om', OMULETI, 312, 160, 440, 233)] } },
  { c: 'B', poza: 'arata', t: 'Al doilea secret: pop-up. Îndoim cartonul în două și facem pe pliu două tăieturi paralele, egale. Împingem înăuntru bucata dintre ele. La deschidere, se ridică o treaptă: pe ea lipim un copac, o casă sau un personaj.', s: { obiecte: [IMG('pop', POPUP, 312, 160, 460, 242)] } },
  { c: 'B', poza: 'arata', t: 'Când îndoim hârtia, ea are două fețe, adică două planuri. Locul în care se întâlnesc este o linie: muchia. Cubul are douăsprezece muchii, iar o casă de carton are muchii la colțuri și la acoperiș. Linia poate fi deci intersecția a două planuri.', s: { obiecte: [IMG('mu', MUCHIE, 312, 160, 380, 241), et('ml', 'muchia = unde se întâlnesc două planuri', 312, 310, 18)] } },
  { c: 'B', q: { text: 'Cum se numește linia în care se întâlnesc două fețe ale hârtiei îndoite?', var: ['muchie', 'contur punctat', 'hașură'], corect: 'muchie', bine: 'Bravo! Muchia este intersecția a două planuri.', rau: 'Linia în care se întâlnesc două planuri se numește muchie.' } },
  { c: 'B', poza: 'arata', t: 'Împletirea leagă fire sau fâșii între ele. Cu trei mănunchiuri de fire facem o codiță: pe rând, mănunchiul din margine trece peste cel din mijloc. Din fâșii de hârtie putem împleti și un mic covor, ca o țesătură.', s: { obiecte: [IMG('imp', IMPLETIT, 312, 150, 440, 124), et('it', 'codița din trei mănunchiuri', 312, 260, 18)] } },
  { c: 'B', poza: 'arata', t: 'Texturile fac macheta să pară adevărată. Hârtia mototolită și pictată arată ca stânca. Nisipul lipit devine plajă. Cartonul ondulat seamănă cu un acoperiș. Iar personajele mici le modelăm liber din plastilină.', s: { obiecte: rand([['st', '🪨', 'hârtie mototolită'], ['n', '🏖️', 'nisip lipit'], ['on', '📦', 'carton ondulat'], ['pl', '🧸', 'plastilină']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Macheta este un model mic al unui loc. Poate arăta un mediu de viață, ca o pădure sau o baltă, formele de relief sau comunitatea noastră, cu școala, parcul și strada.', s: { obiecte: [IMG('rel', RELIEF, 312, 150, 480, 240), et('r1', 'munte', 168, 300, 17), et('r2', 'deal', 294, 300, 17), et('r3', 'vale cu râu', 396, 335, 17), et('r4', 'câmpie', 490, 300, 17)] } },
  { c: 'B', q: { text: 'Pe macheta reliefului, cum arată câmpia?', var: ['netedă și joasă', 'înaltă și ascuțită', 'rotunjită și înaltă'], corect: 'netedă și joasă', bine: 'Corect! Câmpia este o întindere netedă și joasă.', rau: 'Muntele e înalt și ascuțit, dealul e rotunjit. Câmpia este netedă și joasă.' } },
  { c: 'B', poza: 'arata', t: 'Măștile și costumele se schițează întâi pe hârtie. Ne întrebăm: ce personaj este? Cum îl recunosc spectatorii? Alegem două-trei semne clare: urechile ascuțite și coada stufoasă ale vulpii, coroana regelui, aripile fluturelui.', s: { obiecte: [IMG('mc', masca(true), 180, 160, 280, 205), IMG('ms', masca(false), 444, 160, 280, 205), et('s1', '1. schița', 180, 300, 18), et('s2', '2. masca', 444, 300, 18)] } },
  { c: 'B', poza: 'arata', t: 'Bijuteriile lucrate de mână completează costumul: o brățară din mărgele înșirate pe elastic, un colier împletit din fire colorate. Iar o pelerină simplă poate fi decorată cu câteva cusături mari, făcute cu acul cu vârf bont, sub privirea unui adult.', s: { obiecte: rand([['br', '📿', 'mărgele înșirate'], ['co', '🧶', 'fire împletite'], ['cus', '🪡', 'cusături mari']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum recunosc spectatorii personajul după mască?', var: ['după câteva semne mari și clare', 'după detalii foarte mici', 'după culoarea elasticului'], corect: 'după câteva semne mari și clare', bine: 'Bravo! Urechile vulpii sau coroana regelui se văd și din ultimul rând.', rau: 'Detaliile mici nu se văd din sală. Alegem câteva semne mari și clare ale personajului.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem împreună o rozetă pentru fereastră. Pornim de la un pătrat de hârtie subțire. Îl îndoim pe diagonală, apoi încă o dată în jumătate, apoi încă o dată. Pe marginile triunghiului mic tăiem forme mici. Desfacem cu grijă.', s: { obiecte: [IMG('roz', ROZETA_K, 312, 165, 260, 260)] } },
  { c: 'C', poza: 'bucuros', t: 'Am tăiat doar câteva forme, dar fiecare s-a repetat de opt ori, de jur împrejur!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Am îndoit pătratul de trei ori, deci am tăiat opt straturi deodată. Rozeta are simetrie, ca motivele populare.' },
  { c: 'B', q: { text: 'Ai îndoit pătratul de trei ori. De câte ori se repetă fiecare tăietură?', var: ['de opt ori', 'o singură dată', 'de trei ori'], corect: 'de opt ori', bine: 'Corect! Trei îndoituri fac opt straturi, deci fiecare formă apare de opt ori.', rau: 'Fiecare îndoire dublează straturile: două, patru, opt. Fiecare tăietură apare de opt ori.' }, s: { obiecte: [IMG('roz', ROZETA_K, 312, 165, 260, 260)] } },
  { c: 'B', poza: 'arata', t: 'Acum plănuim macheta străzii școlii. Baza este un carton mare. Clădirile le facem din cutii, iar străzile, din fâșii de hârtie gri. Copacii sunt pop-up, iar oamenii îi modelăm din plastilină. Un omuleț de probă ne arată dacă ușile și copacii au mărimea potrivită.', s: { obiecte: [], creta: ['baza: carton mare', 'clădiri: cutii · străzi: fâșii gri', 'copaci pop-up · oameni din plastilină', 'omulețul de probă: mărimea potrivită'], cretaY: 90 } },
  { c: 'B', q: { text: 'Ușa școlii de pe machetă e mai mică decât omulețul de plastilină. Ce faci?', var: ['o fac mai mare decât omulețul', 'micșorez școala', 'o las așa'], corect: 'o fac mai mare decât omulețul', bine: 'Bravo! Omulețul de probă ne ajută să păstrăm proporțiile.', rau: 'Omulețul trebuie să poată intra pe ușă. Ușa se face puțin mai mare decât el.' }, s: { creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: tăiem tot pliul. Dacă tăiem și mâinile omulețului până la margine, șirul se desface în bucăți. Lăsăm netăiată o bucată pe fiecare pliu.', s: { obiecte: [IMG('om', OMULETI, 312, 160, 440, 233)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: hârtia prea groasă. Cartonul îndoit de mai multe ori nu se mai poate tăia drept și forțează foarfeca. Pentru kirigami cu multe straturi alegem hârtie subțire.' },
  { c: 'B', q: { text: 'Vrei să tai opt straturi deodată. Ce hârtie alegi?', var: ['hârtie subțire', 'carton gros', 'carton ondulat'], corect: 'hârtie subțire', bine: 'Corect! Hârtia subțire se taie ușor, chiar și în mai multe straturi.', rau: 'Cartonul îndoit de multe ori devine prea gros pentru foarfecă. Alegem hârtie subțire.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: găurile ochilor prea mici sau puse greșit. Actorul nu vede pe unde merge și se poate împiedica. Potrivim masca pe față cu ajutorul unui coleg și facem găuri mari.', s: { obiecte: [IMG('ms', masca(false), 312, 160, 340, 248)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: prea mult lipici. Hârtia se înmoaie, se încrețește, iar macheta se usucă greu. Punem puțin lipici, întins subțire. Iar mărgelele mici le strângem la sfârșit, într-o cutie, ca să nu ajungă la frații mai mici, care le-ar putea înghiți.' },
  { c: 'B', q: { text: 'S-au împrăștiat mărgele mici pe jos. Ce faci?', var: ['le strâng într-o cutie închisă', 'le las acolo', 'le dau fratelui mai mic să se joace'], corect: 'le strâng într-o cutie închisă', bine: 'Bravo! Mărgelele mici pot fi înghițite de cei mici, așa că le strângem.', rau: 'Mărgelele mici sunt periculoase pentru copiii mici, care le pot înghiți. Le strângem într-o cutie închisă.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Proiectul clasei: sceneta În pădure. Ne împărțim în echipe. Echipa decorului pictează fundalul și face copaci pop-up. Echipa machetei construiește pădurea în mic, ca plan al scenei. Echipa măștilor face vulpea, ursul și bufnița. Echipa costumelor face pelerine, cozi împletite și bijuteriile zânei.', s: { obiecte: rand([['d', '🌲', 'decor'], ['m', '🏔️', 'machetă'], ['ma', '🦊', 'măști'], ['c', '👑', 'costume']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare echipă lucrează pas cu pas: schițează, alege materialele, confecționează, apoi probează. Măștile le încearcă actorii, iar decorul îl privim din ultimul rând, să vedem dacă se înțelege.', s: { obiecte: [], creta: ['1. schițăm', '2. alegem materialele', '3. confecționăm', '4. probăm pe scenă'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Siguranța: foarfeca cu vârf rotunjit, ținută cu vârful departe de noi și de colegi. Cutterul și acul obișnuit le folosește doar adultul. Lipici netoxic, puțin. Mărgelele mici se strâng la final. Cu masca pe față nu alergăm.', s: { creta: [], obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['ad', '🧑‍🏫', 'cutter și ac: adultul'], ['l', '🧴', 'lipici puțin'], ['nu', '🚶', 'nu alergăm']], 150, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu sunt în echipa măștilor. Bufnița mea are ochi mari, rotunzi, decupați larg, iar pe frunte i-am lipit pene din hârtie tăiată în franjuri!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! La final jucăm sceneta, iar după spectacol fiecare echipă le povestește colegilor cum a lucrat și ce ar face altfel data viitoare.' },
  { c: 'B', q: { text: 'Cum verificăm dacă decorul se înțelege?', var: ['îl privim din ultimul rând', 'îl privim de foarte aproape', 'nu-l verificăm'], corect: 'îl privim din ultimul rând', bine: 'Corect! Dacă se înțelege din ultimul rând, se înțelege din toată sala.', rau: 'Spectatorii stau și departe. Privim decorul din ultimul rând ca să vedem dacă se înțelege.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am construit azi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Kirigami, machete, măști', randuri: ['Kirigami: îndoim și tăiem; lăsăm o punte pe pliu', 'Muchia: linia unde se întâlnesc două planuri', 'Macheta: model mic; omulețul de probă', 'Masca: semne mari, ochi largi, nasul și gura libere', 'Cutterul și acul: doar cu adultul; mărgelele, strânse'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Kirigami: îndoim și tăiem. Muchia e linia unde se întâlnesc două planuri. Macheta e un model mic. Masca lasă liberi nasul și gura și are ochi largi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În kirigami, hârtia se...', null, 'îndoaie și se taie', ['doar îndoaie', 'modelează ca lutul']),
    b('🏔️ Modelul mic al unui loc adevărat este...', 'Cum se numește modelul mic al unui loc adevărat?', 'macheta', ['portretul', 'afișul']),
    b('Cutterul îl folosește...', null, 'doar adultul', ['orice copil', 'colegul de bancă']),
    // mediu
    e('Linia în care se întâlnesc două planuri se numește...', null, 'muchie', ['hașură', 'pată']),
    e('Codița se împletește din...', null, 'trei mănunchiuri de fire', ['un singur fir', 'mărgele lipite'], 'Pe rând, firul din margine trece peste cel din mijloc.'),
    e('Pe o mască de scenă alegem...', null, 'câteva semne mari și clare', ['multe detalii mici', 'doar culori palide']),
    // de gândire
    e('✂️ Pătratul îndoit de trei ori: de câte ori apare fiecare tăietură?', 'Pătratul îndoit de trei ori: de câte ori apare fiecare tăietură?', 'de opt ori', ['de trei ori', 'o dată'], 'Două, patru, opt straturi.'),
    e('Omuleții din hârtie s-au desprins unul de altul. De ce?', null, 'am tăiat și pliul', ['hârtia era prea colorată', 'am desenat prea mare'], 'Lăsăm o bucată netăiată pe fiecare pliu.'),
    e('Masca ta are găuri mici pentru ochi. Ce se poate întâmpla?', null, 'nu vezi și te împiedici', ['se aude mai bine', 'nimic'], 'Ochii măștii trebuie să fie largi.'),
  ];
}
