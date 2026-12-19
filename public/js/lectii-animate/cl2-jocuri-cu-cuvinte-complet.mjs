// Comunicare în limba română, clasa a II-a (varianta Completă): atelierul de cuvinte – formăm cuvinte din silabe date
// (ca, să, ma, re: casă, masă, mare, care); schimbăm o silabă (ca-nă, ca-să, ca-pră; pa-ră, va-ră, ho-ră) sau un singur
// sunet (mac, rac, lac; cal, car); bucățele lipite la sfârșit (pisicuță, pescar, grădinar) și la început, fără terminologie
// (fericit – nefericit, a citi – a reciti); jocurile Fazan, Cuvinte dintr-un cuvânt (CARTOF) și Cuvinte alintate;
// capcane: nepot și neaua nu au bucățica ne, cuvântul nou trebuie să existe, brad – brăduț, nu brădet; aplicăm într-o
// poezie originală și într-un bilet pentru bunica. Texte originale. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-jocuri-cu-cuvinte-complet', baza: 'cl2-jocuri-cu-cuvinte', titlu: 'Jocuri cu cuvinte: schimbăm o silabă, alintăm cuvinte', icon: '🎲', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/fazan/', programa: ['2-romana-jocuri-cu-cuvinte'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROZ = '#fbcfe8', ROSU = '#fecaca';

const UNELTE = [
  { k: 'cut', e: '🧰', x: 312, y: 100, m: 100 },
  ...randCuv([['u1', 'silaba'], ['u2', 'sunetul'], ['u3', 'bucățica nouă']], 270, { m: 26, bg: GALBEN }),
];
const SILABE = randCuv([['s0', 'ca'], ['s1', 'să'], ['s2', 'ma'], ['s3', 're']], 70, { m: 36, bg: GALBEN });
const FORMATE = coloanaCuv([['f1', 'ca + să = casă'], ['f2', 'ma + să = masă'], ['f3', 'ma + re = mare']], 170, { m: 26, bg: VERDE }, 70);
// o familie de cuvinte: desenul în stânga, cuvântul despărțit în silabe în dreapta
const familie = (rows, lumina = -1) => rows.flatMap(([e, w], i) => [
  { k: `d${i}`, e, x: 230, y: 90 + i * 110, m: 70 },
  { k: `w${i}`, w, box: true, m: 34, x: 400, y: 90 + i * 110, ...(i === lumina ? { bg: GALBEN, lumina: true } : {}) },
]);
// cuvântul de bază și cuvântul nou, cu bucățica lipită
const alint = (rows) => rows.flatMap(([e, a, b], i) => [
  { k: `e${i}`, e, x: 90, y: 90 + i * 110, m: 60 },
  { k: `a${i}`, w: a, box: true, m: 28, x: 240, y: 90 + i * 110 },
  { k: `r${i}`, w: '→', m: 30, c: '#fff', x: 355, y: 90 + i * 110 },
  { k: `b${i}`, w: b, box: true, bg: ROZ, m: 28, x: 480, y: 90 + i * 110 },
]);
const LANT = [
  { k: 'fz', w: 'FAZAN', m: 34, c: GALBEN, x: 312, y: 50 },
  ...randCuv([['z0', 'masă'], ['z1', 'săpun'], ['z2', 'unghie'], ['z3', 'iepure']], 200, { m: 26 }).map((o, i) => ({ ...o, l: ['…să', '…un', '…ie', '…re'][i] })),
];
const LITERE = randCuv([['l0', 'C'], ['l1', 'A'], ['l2', 'R'], ['l3', 'T'], ['l4', 'O'], ['l5', 'F']], 80, { m: 40, bg: GALBEN });
const POEZIE = [
  { k: 'pt', w: 'Iepurașul', m: 28, c: GALBEN, x: 312, y: 40 },
  { k: 'pe', e: '🐰🌼', x: 312, y: 105, m: 60 },
  ...coloanaCuv([
    ['p0', 'Într-o căsuță din pădure'],
    ['p1', 'stă un iepuraș cu mure.'],
    ['p2', 'Pune-n coș o floricică'],
    ['p3', 'pentru draga lui bunică.'],
  ], 175, { m: 24 }, 58),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi intrăm în atelierul de cuvinte. Construim cuvinte din silabe, le schimbăm, le alintăm și ne jucăm Fazan!' },
  { c: 'C', poza: 'gandeste', t: 'Un atelier de cuvinte? Ce unelte folosim acolo?' },
  { c: 'B', poza: 'arata', t: 'Uneltele noastre sunt silabele, sunetele și bucățelele pe care le lipim la începutul sau la sfârșitul unui cuvânt. Cu ele facem cuvinte noi, ca un meșter.', s: { obiecte: UNELTE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima unealtă: silabele. Avem patru cartonașe: ca, să, ma și re. Le lipim câte două și obținem cuvinte.', s: { obiecte: SILABE } },
  { c: 'B', poza: 'arata', t: 'Ca și să, puse împreună, fac casă. Ma și să fac masă. Ma și re fac mare. Același cartonaș intră în mai multe cuvinte!', s: { obiecte: [...SILABE, ...FORMATE] } },
  { c: 'B', q: { text: 'Ce cuvânt formăm din silabele ca și re?', rostit: null, var: ['care', 'rece', 'casă'], corect: 'care', bine: 'Bravo! Ca și re fac care. Am folosit cartonașele de pe tablă în altă ordine.', rau: 'Lipim întâi ca, apoi re: ca-re. Așa obținem cuvântul care.' }, s: { obiecte: [...SILABE, { k: 'f4', w: 'ca + re = ?', box: true, bg: VERDE, m: 30, x: 312, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'A doua unealtă: schimbăm o silabă. Păstrăm prima silabă, ca, și o schimbăm pe a doua: ca-nă, ca-să, ca-pră. Fiecare cuvânt înseamnă altceva.', s: { obiecte: familie([['🍵', 'ca-nă'], ['🏠', 'ca-să'], ['🐐', 'ca-pră']]) } },
  { c: 'B', poza: 'arata', t: 'Putem păstra și ultima silabă. Pa-ră, va-ră, ho-ră: am schimbat doar prima silabă și am obținut trei cuvinte diferite.', s: { obiecte: familie([['🍐', 'pa-ră'], ['☀️', 'va-ră'], ['💃🕺', 'ho-ră']]) } },
  { c: 'B', poza: 'arata', t: 'A treia unealtă e mai mică: schimbăm un singur sunet. Mac devine rac, iar rac devine lac. Am schimbat doar primul sunet, dar s-a schimbat tot înțelesul.', s: { obiecte: [{ k: 'm0', e: '🌺', l: 'mac', x: 140, y: 170, m: 90 }, { k: 'm1', e: '🦞', l: 'rac', x: 312, y: 170, m: 90 }, { k: 'm2', e: '🏞️', l: 'lac', x: 484, y: 170, m: 90 }] } },
  { c: 'B', q: { text: 'Schimbă ultimul sunet din cuvântul cal cu sunetul r. Ce obții?', rostit: null, var: ['car', 'cap', 'mal'], corect: 'car', bine: 'Bravo! Cal devine car. Un singur sunet schimbat, și calul s-a făcut car cu roți.', rau: 'Păstrăm începutul, ca, iar la sfârșit punem sunetul r. Obținem car.' }, s: { obiecte: [{ k: 'm0', e: '🐴', l: 'cal', x: 200, y: 170, m: 90 }, { k: 'm1', w: 'l devine r', box: true, bg: GALBEN, m: 28, x: 430, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'A patra unealtă: lipim o bucățică la sfârșit. Așa alintăm cuvintele: pisică, pisicuță. Tot așa aflăm cine lucrează ceva: din pește vine pescar, din grădină vine grădinar.', s: { obiecte: alint([['🐱', 'pisică', 'pisicuță'], ['🐟', 'pește', 'pescar'], ['🌷', 'grădină', 'grădinar']]) } },
  { c: 'B', poza: 'arata', t: 'A cincea unealtă: lipim o bucățică la început. Cu ne în față, cuvântul spune contrariul: fericit, nefericit. Cu re în față, facem ceva din nou: a citi, a reciti.', s: { obiecte: alint([['😊', 'fericit', 'nefericit'], ['👀', 'atent', 'neatent'], ['📖', 'a citi', 'a reciti']]) } },
  { c: 'B', q: { text: 'Ce înseamnă a reface?', rostit: null, var: ['a face din nou', 'a nu face', 'a face repede'], corect: 'a face din nou', bine: 'Corect! Bucățica re de la început arată că facem ceva încă o dată, ca la a reciti.', rau: 'Re la început înseamnă din nou: a reface înseamnă a face din nou. Contrariul îl arată bucățica ne.' }, s: { obiecte: [{ k: 'e0', e: '🔨', x: 312, y: 120, m: 100 }, { k: 'a0', w: 'a face', box: true, m: 30, x: 200, y: 280 }, { k: 'b0', w: 'a reface', box: true, bg: ROZ, m: 30, x: 430, y: 280 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ne jucăm Fazan! Regula: cuvântul următor începe cu ultimele două litere ale cuvântului de dinainte. Eu spun masă. Masă se termină cu să.', s: { obiecte: [{ k: 'fz', w: 'FAZAN', m: 34, c: GALBEN, x: 312, y: 50 }, { k: 'z0', w: 'ma', box: true, m: 40, x: 262, y: 200 }, { k: 'z1', w: 'să', box: true, bg: GALBEN, lumina: true, m: 40, x: 362, y: 200 }] } },
  { c: 'C', poza: 'bucuros', t: 'Săpun! Începe cu să.' },
  { c: 'B', poza: 'arata', t: 'Bravo! Săpun se termină cu un, deci urmează unghie. Unghie se termină cu ie, deci urmează iepure. Cine nu găsește un cuvânt primește o literă din cuvântul fazan.', s: { obiecte: LANT } },
  { c: 'B', q: { text: 'Fazan: după cuvântul iepure, ce cuvânt urmează?', rostit: null, var: ['rece', 'pește', 'urs'], corect: 'rece', bine: 'Corect! Iepure se termină cu re, iar rece începe cu re.', rau: 'Ultimele două litere din iepure sunt r și e. Cuvântul rece începe exact cu ele.' }, s: { obiecte: LANT.map((o) => (o.k === 'z3' ? { ...o, bg: GALBEN, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Alt joc: cuvinte dintr-un cuvânt. Luăm literele cuvântului cartof și facem din ele cuvinte noi. Ies rac, foc și cort.', s: { obiecte: [...LITERE, ...randCuv([['w0', 'rac'], ['w1', 'foc'], ['w2', 'cort']], 250, { m: 30, bg: VERDE })] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Din cartof fac și arc!', s: { obiecte: [...LITERE, ...randCuv([['w0', 'rac'], ['w1', 'foc'], ['w2', 'cort'], ['w3', 'arc']], 250, { m: 30, bg: VERDE })] } },
  { c: 'B', q: { text: 'Ce cuvânt NU putem face din literele cuvântului CARTOF?', rostit: 'Ce cuvânt nu putem face din literele cuvântului cartof?', var: ['mac', 'cot', 'foc'], corect: 'mac', bine: 'Bravo! Cuvântul cartof nu are litera M, deci mac nu iese. Cot și foc ies.', rau: 'Caută fiecare literă în cartof. Pentru mac ne trebuie litera M, iar cartof nu o are.' }, s: { obiecte: LITERE } },
  { c: 'B', poza: 'arata', t: 'Și acum jocul cuvintelor alintate, cu bucățele noi la sfârșit. Bunică devine bunicuță, pom devine pomișor, iar rață devine rățușcă.', s: { obiecte: alint([['👵', 'bunică', 'bunicuță'], ['🌳', 'pom', 'pomișor'], ['🦆', 'rață', 'rățușcă']]) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu orice cuvânt care începe cu ne spune contrariul. Nepot nu înseamnă că nu pot! Nepotul este copilul fiului sau al fiicei cuiva.', s: { obiecte: [{ k: 'a0', w: 'atent', box: true, m: 30, x: 170, y: 120 }, { k: 'b0', w: 'neatent', box: true, bg: VERDE, m: 30, x: 440, y: 120, l: 'nu e atent' }, { k: 'a1', w: 'nepot', box: true, bg: ROSU, m: 30, x: 312, y: 280, l: 'un cuvânt întreg' }] } },
  { c: 'B', q: { text: 'În care cuvânt bucățica ne spune contrariul?', rostit: null, var: ['neatent', 'nepot', 'neaua'], corect: 'neatent', bine: 'Bravo! Neatent înseamnă care nu e atent. Nepot și neaua sunt cuvinte întregi, fără bucățica ne.', rau: 'Neatent vine de la atent și spune contrariul. Nepot nu vine de la pot, iar neaua este zăpada.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când schimbăm o silabă, verificăm dacă am obținut un cuvânt adevărat. Ca-nă devine ca-să, dar ca-fă nu înseamnă nimic. Un cuvânt fără înțeles nu intră în joc.', s: { obiecte: [{ k: 'w0', w: 'ca-nă', box: true, bg: VERDE, m: 32, x: 140, y: 200 }, { k: 'w1', w: 'ca-să', box: true, bg: VERDE, m: 32, x: 312, y: 200 }, { k: 'w2', w: 'ca-fă', box: true, bg: ROSU, tai: true, m: 32, x: 484, y: 200 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: la alintare se schimbă uneori și un sunet din mijloc. Fată devine fetiță, iar brad devine brăduț. Ascultă bine cuvântul nou înainte să-l scrii.', s: { obiecte: alint([['👧', 'fată', 'fetiță'], ['🎄', 'brad', 'brăduț']]) } },
  { c: 'B', q: { text: 'Care cuvânt înseamnă un brad mic?', rostit: null, var: ['brăduț', 'brădet'], corect: 'brăduț', bine: 'Corect! Brăduțul este un brad mic. Brădetul este o pădure de brazi.', rau: 'Brădetul este o pădure întreagă de brazi, nu un brad mic. Bradul mic este brăduțul.' }, s: { obiecte: [{ k: 'e0', e: '🌲', x: 312, y: 170, m: 70 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum folosim uneltele într-o poezie scrisă de mine. Ascultă: Într-o căsuță din pădure, stă un iepuraș cu mure. Pune-n coș o floricică pentru draga lui bunică.', s: { obiecte: POEZIE } },
  { c: 'B', q: { text: 'Ce cuvânt din poezie este alintat?', rostit: null, var: ['floricică', 'pădure', 'bunică'], corect: 'floricică', bine: 'Bravo! Floricica este o floare mică. În poezie mai sunt alintate căsuță și iepuraș.', rau: 'Floricică vine de la floare. Bunică nu e alintat: alintat ar fi bunicuță.' } },
  { c: 'B', poza: 'arata', t: 'Cuvintele alintate le folosim când scriem cuiva drag. Uite un bilețel: Dragă bunicuță, îți trimit o floricică din grădină. Te pup!', s: { obiecte: [{ k: 'bil', e: '💌', x: 312, y: 90, m: 90 }, ...coloanaCuv([['n0', 'Dragă bunicuță,'], ['n1', 'îți trimit o floricică din grădină.'], ['n2', 'Te pup!']], 200, { m: 24, bg: ROZ }, 60)] } },
  { c: 'C', poza: 'bucuros', t: 'Iar eu recitesc poezia de mai multe ori, ca s-o învăț pe de rost. Recitesc înseamnă că o citesc din nou!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte uneltele din atelierul de cuvinte.', s: { obiecte: [], card: { titlu: '⭐ Atelierul de cuvinte', randuri: ['Din silabe formăm cuvinte: ca și să fac casă.', 'Schimbăm o silabă sau un sunet: ca-nă, ca-să; mac, rac.', 'La sfârșit alintăm sau numim meserii: pisicuță, pescar.', 'La început, ne spune contrariul, iar re spune din nou.', 'Verificăm mereu că noul cuvânt are înțeles.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te ce unealtă folosim: silaba, sunetul sau bucățica nouă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce cuvânt formăm din silabele ma și re?', null, 'mare', ['mere', 'masă'], 'Lipește silabele în ordine: întâi ma, apoi re.'),
    b('Cum alintăm cuvântul pom?', null, 'pomișor', ['livadă', 'pomi'], 'Un cuvânt alintat arată că ceva e mic sau drag.'),
    b('Ce cuvânt spune contrariul lui fericit?', null, 'nefericit', ['vesel', 'fericire'], 'Bucățica ne pusă la început spune contrariul.'),
    // mediu
    e('Fazan: după cuvântul pisică, ce cuvânt urmează?', null, 'căciulă', ['pește', 'mere'], 'Cuvântul nou începe cu ultimele două litere.'),
    e('Schimbă prima silabă din pa-ră cu silaba va. Ce obții?', 'Schimbă prima silabă din cuvântul pa-ră cu silaba va. Ce obții?', 'vară', ['pară', 'varză'], 'Păstrează silaba ră și pune în față silaba va.'),
    e('Cine lucrează în grădină?', null, 'grădinarul', ['grădinița', 'grădina'], 'Bucățica de la sfârșit poate arăta cine face o meserie, ca la pescar.'),
    // de gândire
    e('Ce cuvânt putem face din literele cuvântului CARTOF?', 'Ce cuvânt putem face din literele cuvântului cartof?', 'cort', ['mare', 'pat'], 'Caută fiecare literă a cuvântului nou în cuvântul cartof.'),
    e('În care cuvânt bucățica re înseamnă din nou?', null, 'a reciti', ['rege', 'rece'], 'Caută cuvântul care înseamnă că facem ceva încă o dată.'),
  ];
}
