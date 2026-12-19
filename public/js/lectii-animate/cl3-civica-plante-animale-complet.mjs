// Educație civică, clasa a III-a (varianta Completă): Ce sunt animalele și plantele? De ce avem nevoie de ele –
// ființe vii (plante, animale, oameni) și lucruri; plantele sunt vii fără să se miște, animalele simt; animale domestice
// și sălbatice, plante cultivate și sălbatice; nevoia de plante și animale: aer (oxigen), hrană direct sau ocolit,
// haine, locuință și hârtie, plante medicinale (doar alese de un adult), ajutor și bucurie; polenizarea; capcane:
// ce nu se mișcă nu e viu, viețuitoarele „fără folos” (păianjenul, liliacul, râma), buruienile, natura nu există doar
// pentru noi; aplicăm: ce s-ar întâmpla fără albine, lista unei zile.
// Întâmplare originală: „Lista Maiei”, de Bali. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-plante-animale-complet', baza: 'cl3-civica-plante-animale', titlu: 'Plantele și animalele: de ce avem nevoie de ele', icon: '🌿', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-plante-animale-nevoia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const DIMINEATA = [
  { k: 'maia', e: '👧', l: 'Maia', x: 150, y: 150, m: 110 },
  { k: 'mic', e: '🥛', x: 330, y: 120, m: 70 },
  { k: 'paine', e: '🍞', x: 450, y: 120, m: 70 },
  { k: 'foaie', e: '📝', l: 'lista Maiei', x: 390, y: 280, m: 80 },
];
const VIU = [
  { k: 'pl', e: '🌻', l: 'plante', x: 120, y: 90, m: 80 },
  { k: 'an', e: '🐄', l: 'animale', x: 312, y: 90, m: 80 },
  { k: 'om', e: '🧒', l: 'oameni', x: 504, y: 90, m: 80 },
  { k: 'v1', w: 'Ființe vii: se nasc, se hrănesc, respiră,', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 200 },
  { k: 'v2', w: 'cresc, se înmulțesc și, într-o zi, mor.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 250 },
  { k: 'cana', e: '☕', l: 'lucru: nu face nimic din acestea', x: 312, y: 330, m: 50 },
];
const PLANTA_ANIMAL = [
  ...rand([['rad', '🌱', 'rădăcina ia apă'], ['frunza', '🍃', 'frunza face hrană'], ['lum', '🪴', 'spre lumină']], 100, { m: 76 }),
  ...rand([['durere', '🤕', 'durere'], ['frica', '😨', 'frică'], ['bucurie', '🐶', 'bucurie']], 280, { m: 70 }),
  { k: 'simt', w: 'Animalele simt:', m: 22, x: 312, y: 200 },
];
const DOUA = (st, dr, es, ed, ls, ld) => [
  { k: 'h1', w: st, box: true, bg: '#fde68a', m: 24, x: 160, y: 70 },
  { k: 'h2', w: dr, box: true, bg: '#bbf7d0', m: 24, x: 464, y: 70 },
  { k: 'g1', e: es, l: ls, x: 160, y: 210, m: 52 },
  { k: 'g2', e: ed, l: ld, x: 464, y: 210, m: 52 },
];
const ANIMALE = DOUA('animale domestice', 'animale sălbatice', '🐄🐑🐔🐕', '🐻🦌🦊🦉', 'trăiesc lângă om', 'trăiesc libere');
const PLANTE = DOUA('plante cultivate', 'plante sălbatice', '🌾🍅🍎🌽', '🌳🌼🌿', 'îngrijite de oameni', 'cresc singure');
const AER_HRANA = [
  { k: 'padure', e: '🌲🌳🌲', x: 170, y: 100, m: 64 },
  { k: 'oxi', w: 'oxigen pentru respirație', box: true, bg: '#bfdbfe', m: 22, x: 440, y: 100 },
  { k: 'iarba', e: '🌿', l: 'iarbă', x: 150, y: 270, m: 70 },
  { k: 's1', w: '→', m: 44, x: 231, y: 270 },
  { k: 'vaca', e: '🐄', l: 'vacă', x: 312, y: 270, m: 70 },
  { k: 's2', w: '→', m: 44, x: 393, y: 270 },
  { k: 'branza', e: '🧀', l: 'brânză', x: 474, y: 270, m: 70 },
];
const HAINE_CASA = rand([['bumbac', '👕', 'bumbac'], ['lana', '🐑', 'lână'], ['matase', '🐛', 'mătase'], ['lemn', '🪵', 'lemn'], ['hartie', '📒', 'hârtie']], 170, { m: 70 });
const LEACURI = [
  ...rand([['musetel', '🌼', 'mușețel'], ['tei', '🍵', 'ceai de tei'], ['menta', '🌿', 'mentă']], 130, { m: 84 }),
  { k: 'atentie', w: 'Ceaiul și leacurile le alege un adult.', box: true, bg: '#fecaca', m: 21, x: 312, y: 300 },
];
const POLEN = [
  { k: 'alb', e: '🐝🦋', x: 110, y: 130, m: 64 },
  { k: 'flo', e: '🌸', x: 260, y: 130, m: 84 },
  { k: 's1', w: '→', m: 50, x: 370, y: 130 },
  { k: 'fructe', e: '🍎🍒🥒', x: 500, y: 130, m: 60 },
  { k: 'pol', w: 'Polenizarea: polenul trece din floare în floare.', box: true, bg: '#fde68a', m: 20, x: 312, y: 290 },
];
const LISTA = [
  { k: 'titlu', w: 'Lista Maiei', box: true, bg: '#fde68a', m: 26, x: 312, y: 40 },
  ...coloanaCuv([['l1', 'pâinea'], ['l2', 'laptele'], ['l3', 'tricoul de bumbac'], ['l4', 'creionul']], 110, { m: 22 }, 70, 170),
  ...coloanaCuv([['l5', 'puloverul de lână'], ['l6', 'mierea din ceai'], ['l7', 'ceaiul de tei']], 110, { m: 22 }, 70, 454),
];
const LISTA_COLORATA = cu(cu(LISTA, ['l1', 'l3', 'l4', 'l7'], { bg: '#bbf7d0' }), ['l2', 'l5', 'l6'], { bg: '#fde68a' });
const MISCARE = [
  { k: 'sam', e: '🫘', l: 'sămânța uscată e vie', x: 170, y: 150, m: 90 },
  { k: 'copac', e: '🌳', l: 'copacul crește an de an', x: 454, y: 150, m: 110 },
  { k: 'cap1', w: 'Ce nu se mișcă poate fi viu!', box: true, bg: '#fde68a', m: 24, x: 312, y: 310 },
];
const FARA_FOLOS = [
  ...rand([['pai', '🕷️', 'prinde muște'], ['lil', '🦇', 'mănâncă țânțari'], ['rama', '🪱', 'afânează solul']], 140, { m: 90 }),
  { k: 'cap2', w: 'Fiecare are un rol.', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 310 },
];
const BURUIENI = [
  { k: 'papadie', e: '🌼', l: 'păpădia hrănește albinele', x: 170, y: 140, m: 90 },
  { k: 'urzica', e: '🌿🐛', l: 'urzica e casa omizilor', x: 454, y: 140, m: 70 },
  { k: 'fluture', e: '🦋', x: 454, y: 280, m: 60 },
  { k: 'albina', e: '🐝', x: 170, y: 280, m: 60 },
];
const FARA_ALBINE = coloanaCuv([
  ['a1', '🐝 Nu mai zboară albine.'],
  ['a2', '🌸 Florile nu sunt polenizate.'],
  ['a3', '🍎 Cresc mai puține fructe și semințe.'],
  ['a4', '🐦 Oamenii și animalele au mai puțină hrană.'],
], 70, { m: 21, bg: '#fee2e2' }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi aflăm pe larg ce sunt plantele și animalele și de ce avem nevoie de ele. Și o să numărăm cât de mult ne ajută într-o singură zi.', s: { obiecte: [{ k: 'natura', e: '🌿', x: 230, y: 170, m: 130 }, { k: 'caprioara', e: '🦌', x: 400, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'La micul dejun, Maia a întrebat: Ce s-ar întâmpla dacă n-ar exista plante și animale? Tatăl ei i-a dat o foaie. Scrie pe ea tot ce vine de la ele, de azi-dimineață până diseară.', s: { obiecte: DIMINEATA } },
  { c: 'C', poza: 'gandeste', t: 'Ușor! Laptele vine de la vacă, iar pâinea din grâu. Dar cana nu vine de la nimeni.' },
  { c: 'B', poza: 'arata', t: 'Bun început! Diseară vom vedea că lista Maiei e mult mai lungă decât credea ea. Dar întâi trebuie să știm bine ce sunt plantele și animalele.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Plantele, animalele și oamenii sunt ființe vii. Tot ce e viu se naște, se hrănește, respiră, crește, se înmulțește și, într-o zi, moare. Cana Maiei este un lucru: nu face nimic din toate acestea.', s: { obiecte: VIU } },
  { c: 'B', q: { text: 'Care dintre acestea este o ființă vie?', var: ['ghiocelul', 'ghiozdanul', 'creionul'], corect: 'ghiocelul', bine: 'Corect! Ghiocelul răsare, crește, înflorește și face semințe. Ghiozdanul și creionul sunt lucruri.', rau: 'Ghiozdanul și creionul sunt lucruri, făcute de oameni. Ghiocelul este o ființă vie: răsare, crește și face semințe.' } },
  { c: 'B', poza: 'arata', t: 'Plantele nu se plimbă, dar sunt vii. Rădăcina ia apa din pământ, frunzele își fac hrana cu ajutorul luminii, iar planta își întoarce frunzele spre lumină. Animalele se mișcă singure și, mai mult, simt durerea, frica și bucuria.', s: { obiecte: PLANTA_ANIMAL } },
  { c: 'B', poza: 'arata', t: 'Unele animale trăiesc lângă om, care le hrănește și le adăpostește: acestea sunt animalele domestice, ca vaca, oaia, găina sau câinele. Animalele sălbatice trăiesc libere și își găsesc singure hrana: ursul, căprioara, vulpea, bufnița.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'La fel e și cu plantele. Plantele cultivate sunt semănate și îngrijite de oameni, ca grâul, roșiile, mărul din livadă sau porumbul. Plantele sălbatice cresc singure, în pădure sau pe câmp, ca stejarul, mușețelul și urzica.', s: { obiecte: PLANTE } },
  { c: 'B', q: { text: 'Ce fel de animal este căprioara?', var: ['sălbatic', 'domestic'], corect: 'sălbatic', bine: 'Bravo! Căprioara trăiește liberă în pădure și își găsește singură hrana.', rau: 'Căprioara nu trăiește lângă om și nu e hrănită de el. Este un animal sălbatic.' } },
  { c: 'B', poza: 'arata', t: 'Acum, de ce avem nevoie de ele? Întâi, de aer: plantele verzi produc oxigenul pe care îl respirăm. Apoi, de hrană: tot ce mâncăm vine de la plante, direct sau ocolit. Brânza vine de la vacă, dar vaca a mâncat iarbă.', s: { obiecte: AER_HRANA } },
  { c: 'B', poza: 'arata', t: 'Ne îmbrăcăm cu bumbac și in, care sunt plante, cu lână de oaie și cu mătase, făcută de omida unui fluture de noapte. Din lemn facem case, mobilă și creioane. Chiar și hârtia caietului tău e făcută din lemn.', s: { obiecte: HAINE_CASA } },
  { c: 'B', q: { text: 'Din ce se face hârtia caietului tău?', var: ['din lemn', 'din piatră', 'din lână'], corect: 'din lemn', bine: 'Exact! Lemnul copacilor e mărunțit, înmuiat și presat până devine hârtie.', rau: 'Hârtia se face din lemnul copacilor. De aceea, când economisim hârtie, ocrotim și copacii.' } },
  { c: 'B', poza: 'arata', t: 'Unele plante ne ajută să fim sănătoși. Se numesc plante medicinale: mușețelul, teiul, menta. Din unele se fac chiar medicamente. Dar plantele necunoscute nu le culegem și nu le gustăm: ceaiul îl alege un adult.', s: { obiecte: LEACURI } },
  { c: 'B', poza: 'arata', t: 'Și o nevoie pe care nu o vedem: albinele, bondarii și fluturii duc polenul din floare în floare. Acest lucru se numește polenizare. Fără ea, merii, cireșii sau castraveții ar face foarte puține fructe.', s: { obiecte: POLEN } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne întoarcem la Maia. Seara, lista ei arăta așa. Acum încerci tu: spune-mi ce vine de la o plantă și ce vine de la un animal.', s: { obiecte: LISTA } },
  { c: 'C', poza: 'gandeste', t: 'Pâinea, tricoul, creionul și ceaiul vin de la plante. Laptele, puloverul și mierea vin de la animale.' },
  { c: 'B', poza: 'bucuros', t: 'Toate șapte, corect! Ai observat că mierea e de la albine, deși albinele o fac din nectarul florilor. Uite câte lucruri a adunat Maia într-o singură zi, fără să se gândească la ele.', s: { obiecte: LISTA_COLORATA } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul listei, Maia a mai scris două nume: Fulg, cățelul ei, și teiul din curtea școlii. Pe ei nu-i mănâncă și nu-i poartă, dar îi aduc bucurie și umbră. Iar unele animale chiar muncesc pentru oameni, precum câinii-ghid sau câinii de salvare.', s: { obiecte: rand([['fulg', '🐕', 'Fulg'], ['teiul', '🌳', 'teiul din curte'], ['ghid', '🦮', 'câine-ghid']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce lucru de pe lista Maiei vine de la un animal?', var: ['puloverul de lână', 'creionul', 'tricoul de bumbac'], corect: 'puloverul de lână', bine: 'Corect! Lâna se tunde de pe oaie, se toarce în fire, apoi se împletește.', rau: 'Creionul vine din lemn, iar bumbacul e o plantă. Puloverul de lână vine de la oaie.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ce nu se mișcă nu e viu. O boabă de fasole uscată pare o pietricică, dar e vie: pusă în pământ umed, încolțește. Un copac stă pe loc o sută de ani, dar crește în fiecare an.', s: { obiecte: MISCARE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: sunt folositoare doar animalele care ne dau ceva. Păianjenul, liliacul și râma par fără folos, iar unora chiar le e frică de ele. Dar păianjenul prinde muște, liliacul mănâncă țânțari, iar râma afânează pământul pentru plante.', s: { obiecte: FARA_FOLOS } },
  { c: 'B', q: { text: 'Cum ne ajută liliecii?', var: ['mănâncă țânțari', 'ne dau lână', 'păzesc casa'], corect: 'mănâncă țânțari', bine: 'Bravo! Un singur liliac prinde într-o noapte foarte multe insecte. E un ajutor pe care nici nu-l vedem.', rau: 'Liliecii nu dau lână și nu păzesc casa. Ei vânează noaptea insecte, printre care și țânțari.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: buruienile nu sunt bune de nimic. Păpădia e printre primele flori de primăvară și hrănește albinele după iarnă. Iar urzica, deși ne înțeapă, e casa unor omizi care se fac fluturi.', s: { obiecte: BURUIENI } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce bunica smulge buruienile din grădină?' },
  { c: 'B', poza: 'arata', t: 'Ca să nu ia apa și lumina legumelor. Nu e nimic rău în asta. Capcana e să crezi că o plantă e inutilă peste tot, chiar și pe câmp sau în pădure, unde își are locul ei.' },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', var: ['fiecare are rolul ei', 'contează doar cele mari', 'buruienile n-au rost'], corect: 'fiecare are rolul ei', bine: 'Corect! De la râmă până la stejar, fiecare viețuitoare are rolul ei în natură.', rau: 'Și cele mici contează, iar buruienile hrănesc insecte. Fiecare viețuitoare are rolul ei.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'gandeste', t: 'Să gândim ca niște cercetători: ce s-ar întâmpla dacă n-ar mai fi albine? Urmărește pe tablă, pas cu pas.', s: { obiecte: FARA_ALBINE } },
  { c: 'C', poza: 'gandeste', t: 'Mai puține mere pentru noi, dar și mai puține semințe pentru păsări!' },
  { c: 'B', poza: 'arata', t: 'Exact. În natură, viețuitoarele sunt legate între ele ca verigile unui lanț. Ce lipsește într-un loc se simte și în altul. Iar ele nu există doar pentru noi: pădurea a crescut cu mult înainte să apară oamenii.' },
  { c: 'B', q: { text: 'Dacă într-o pădure ar dispărea copacii, ce ar pierde veverițele?', var: ['casa și hrana', 'nimic', 'doar umbra'], corect: 'casa și hrana', bine: 'Corect! Veverița își face cuibul în copac și mănâncă alune, ghinde și semințe din conuri.', rau: 'Fără copaci, veverița n-ar mai avea unde să-și facă cuibul și n-ar mai găsi alune și ghinde.' } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău să faci lista Maiei. Timp de o zi, notează tot ce vine de la plante și de la animale. Seara, pune o steluță lângă ce te-a bucurat cel mai mult.', s: { obiecte: [{ k: 'foaie', e: '📝', x: 250, y: 170, m: 130 }, { k: 'stea', e: '⭐', x: 410, y: 130, m: 80 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu pun steluță la cireșele din livada bunicilor!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt plantele și animalele și de ce avem nevoie de ele.', s: { obiecte: [], card: { titlu: '⭐ Plantele și animalele', randuri: ['Sunt ființe vii: se nasc, se hrănesc, respiră, cresc, se înmulțesc.', 'Animalele simt durerea, frica și bucuria.', 'Sunt domestice sau sălbatice, cultivate sau sălbatice.', 'Ne dau aer, hrană, haine, lemn, leacuri și bucurie.', 'Fiecare viețuitoare are rolul ei în natură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Plantele și animalele sunt ființe vii. Ne dau aer, hrană, haine și bucurie, iar fiecare are rolul ei în natură.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care dintre acestea este o ființă vie?', null, 'o păpădie', ['o bancă', 'o cană']),
    b('Ce ne dă albina?', null, 'miere', ['lână', 'lapte']),
    b('Din ce se face hârtia?', null, 'din lemn', ['din nisip', 'din lână']),
    // mediu
    e('Care este un animal sălbatic?', null, 'vulpea', ['găina', 'vaca'], 'Animalele sălbatice trăiesc libere și își găsesc singure hrana.'),
    e('Care este o plantă cultivată?', null, 'porumbul', ['păpădia', 'urzica'], 'Plantele cultivate sunt semănate și îngrijite de oameni.'),
    e('Cum se numește trecerea polenului din floare în floare?', null, 'polenizare', ['respirație', 'germinare'], 'Albinele, bondarii și fluturii duc polenul din floare în floare.'),
    // de gândire
    e('O boabă de fasole uscată este...', null, 'vie', ['un lucru', 'o piatră'], 'Ce nu se mișcă poate fi viu: pusă în pământ umed, boaba încolțește.'),
    e('Dacă ar dispărea albinele, ce s-ar întâmpla?', null, 'ar fi mai puține fructe', ['ar fi mai multe fructe', 'nimic'], 'Albinele polenizează florile, iar din florile polenizate cresc fructe.'),
  ];
}
