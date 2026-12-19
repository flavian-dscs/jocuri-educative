// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: numerele de la 11 la 100 – eleven și twelve (de învățat
// pe de rost), finalul -teen (thirteen… nineteen) și finalul -ty (twenty… ninety), one hundred / a hundred; numerele
// compuse (întâi zecile, apoi unitățile, cu cratimă: forty-seven); capcanele: thirteen sau thirty (unde apăsăm),
// four/fourteen/forty, five/fifteen/fifty, pluralul cu S (one apple, two apples); aplicăm: How many … are there?
// There are …; How old are you? I’m nine years old. How old is your brother? He’s twelve; socotim în engleză
// (Ten plus five is fifteen); scorul unui meci. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-numerele-complet', baza: 'cl3-engleza-numerele', titlu: 'Numbers: de la unsprezece la o sută', icon: '🔢', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-numerele'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['One, two, three, four, five, six, seven, eight, nine, ten', 'sixty, seventy, eighty, ninety', 'twenty, thirty, forty, fifty', 'Twenty plus thirty is fifty', 'How many pencils are there', 'Numbers up to one hundred', 'There are fifteen pencils', 'two apples, twenty apples', 'Eleven, twelve, thirteen', 'How many stars are there', 'Ten plus five is fifteen', 'There are fourteen stars', 'Forty plus ten is fifty', 'How old is your brother', 'Blue team, seventy-one', 'sixty-two, ninety-nine', 'apples: twenty apples', 'I’m ten years old, am', 'one apple, two apples', 'There are forty stars', 'Twenty, thirty, forty', 'And my sister is six', 'I’m twelve years old', 'Red team, sixty-four', 'There are four stars', 'I’m nine years old', 'I’m ten years old', 'I’m two years old', 'Thirty plus forty', 'I have ten years', 'How many apples', 'Forty plus ten', 'Four, fourteen', 'fourteen stars', 'sixteen, seven', 'twelve apples', 'twenty apples', 'Eighty-three', 'Seventy-four', 'sixteen: six', 'thirty-eight', 'twenty apple', 'eighty-five', 'fifty-eight', 'forty-seven', 'He’s twelve', 'one hundred', 'seventy-one', 'thirty-nine', 'eighty-two', 'ninety-two', 'thirty-two', 'twenty-one', 'twenty-two', 'a hundred', 'forty-one', 'forty-two', 'One apple', 'seventeen', 'Very good', 'Well done', 'eighteen', 'fourteen', 'nineteen', 'thirteen', 'fifteen', 'seventy', 'sixteen', 'apples', 'eleven', 'ninety', 'thirty', 'twelve', 'twenty', 'eight', 'fifty', 'forty', 'Hello', 'sixty', 'three', 'five', 'four', 'nine', 'teen', 'six', 'ten', 'two', 'Yes', 'is'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un cartonaș cu cifra și cuvântul
const nr = (k, n, w, x, y, alt = {}) => ({ k, w: `${n}  ${w}`, box: true, m: 26, x, y, ...alt });
const UNU_ZECE = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'].map((w, i) =>
  nr(`u${i + 1}`, i + 1, w, 92 + (i % 5) * 110, i < 5 ? 130 : 230, { m: 20 }));
const TEEN = [
  nr('n13', 13, 'thirteen', 170, 60), nr('n14', 14, 'fourteen', 454, 60),
  nr('n15', 15, 'fifteen', 170, 130), nr('n16', 16, 'sixteen', 454, 130),
  nr('n17', 17, 'seventeen', 170, 200), nr('n18', 18, 'eighteen', 454, 200),
  nr('n19', 19, 'nineteen', 312, 270),
];
const ZECI = [
  nr('z20', 20, 'twenty', 170, 60), nr('z30', 30, 'thirty', 454, 60),
  nr('z40', 40, 'forty', 170, 125), nr('z50', 50, 'fifty', 454, 125),
  nr('z60', 60, 'sixty', 170, 190), nr('z70', 70, 'seventy', 454, 190),
  nr('z80', 80, 'eighty', 170, 255), nr('z90', 90, 'ninety', 454, 255),
  nr('z100', 100, 'one hundred', 312, 330, { bg: '#fde68a' }),
];
const mare = (w, alt = {}) => ({ k: 'mare', w, box: true, m: 80, x: 312, y: 150, ...alt });
// obiecte puse în rânduri de câte zece
const randuri = (p, e, n, y0 = 70) => Array.from({ length: Math.ceil(n / 10) }, (_, r) => ({ k: `${p}${r}`, e: e.repeat(Math.min(10, n - r * 10)), m: 40, x: 312, y: y0 + r * 70 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre numere în engleză. Pornim de la unsprezece și ajungem, pas cu pas, până la o sută.', s: { obiecte: [{ k: 'titlu', e: '🔢', x: 312, y: 110, m: 110 }, { k: 'drum', w: '11 → 20 → 100', box: true, m: 40, x: 312, y: 270 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'One, two, three, four, five, six, seven, eight, nine, ten! Pe acestea le știu de mult.', s: { obiecte: UNU_ZECE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Numerele mari ne trebuie peste tot. Cu ele spunem câți ani avem, câte lucruri numărăm sau ce scor are echipa la meci.', s: { obiecte: [{ k: 'tort', e: '🎂', l: 'vârsta', x: 150, y: 150, m: 90 }, { k: 'mere', e: '🍎', l: 'câte sunt', x: 312, y: 150, m: 90 }, { k: 'minge', e: '🏀', l: 'scorul', x: 474, y: 150, m: 90 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'După ten vin două numere cu nume speciale, care nu seamănă cu nimic: eleven, unsprezece, și twelve, doisprezece. Pe acestea le învățăm pe de rost.', s: { obiecte: [nr('n10', 10, 'ten', 312, 70), nr('n11', 11, 'eleven', 312, 160, { lumina: true, m: 32 }), nr('n12', 12, 'twelve', 312, 250, { lumina: true, m: 32 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'De la treisprezece la nouăsprezece, toate se termină cu teen. La început stă numărul mic: six și teen fac sixteen, seven și teen fac seventeen.', s: { obiecte: [nr('n16', 16, 'sixteen', 170, 110, { m: 30 }), nr('n17', 17, 'seventeen', 454, 110, { m: 30 })], creta: ['six + teen → sixteen', 'seven + teen → seventeen'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Trei dintre ele se schimbă puțin. Din three facem thirteen, din five facem fifteen, iar eight și teen fac eighteen, cu o singură literă T.', s: { obiecte: TEEN.map((o) => (['n13', 'n15', 'n18'].includes(o.k) ? { ...o, bg: '#fde68a', lumina: true } : o)), creta: [] } },
  { c: 'B', q: { text: '16 = ?', rostit: 'Cum spui în engleză numărul șaisprezece?', var: ['sixteen', 'sixty', 'six'], corect: 'sixteen', bine: 'Very good! Six și finalul teen fac sixteen, șaisprezece.', rau: 'Șaisprezece se spune sixteen: six, plus finalul teen. sixty înseamnă șaizeci.' }, s: { obiecte: [mare('16', { lumina: true })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum zecile, numărate din zece în zece. Ele se termină toate la fel, cu un final scurt: twenty, thirty, forty, fifty.', s: { obiecte: ZECI.slice(0, 4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mai departe: sixty, seventy, eighty, ninety. După ninety vine one hundred, o sută. Poți spune și a hundred, înseamnă același lucru.', s: { obiecte: ZECI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Numerele dintre zeci se formează ca în română: întâi zecile, apoi unitățile. Douăzeci și unu este twenty-one, iar patruzeci și șapte este forty-seven.', s: { obiecte: [nr('n21', 21, 'twenty-one', 312, 80, { m: 30 }), nr('n47', 47, 'forty-seven', 312, 160, { m: 30 })], creta: ['twenty + one → twenty-one', 'forty + seven → forty-seven'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'La scris, între zeci și unități punem o liniuță, ca la cuvintele noastre cu cratimă. Uită-te pe tablă: sixty-two, ninety-nine.', s: { obiecte: [nr('n62', 62, 'sixty-two', 312, 90, { m: 34 }), nr('n99', 99, 'ninety-nine', 312, 190, { m: 34 })], creta: ['zeci - unități'], cretaY: 290 } },
  { c: 'B', q: { text: '58 = ?', rostit: 'Cum spui în engleză cincizeci și opt?', var: ['fifty-eight', 'eighty-five', 'fifteen'], corect: 'fifty-eight', bine: 'Well done! Întâi zecile, fifty, apoi unitățile, eight.', rau: 'Cincizeci și opt: întâi zecile, fifty, apoi unitățile, eight. Deci fifty-eight.' }, s: { obiecte: [mare('58')], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Pe tablă scrie numărul șaptezeci și patru. Cum îl spui în engleză?', s: { obiecte: [mare('74', { lumina: true })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Seventy-four! Întâi zecile, seventy, apoi unitățile, four.' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! Acum încearcă numărul treizeci și opt.', s: { obiecte: [mare('38', { lumina: true })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Eighty-three!' },
  { c: 'B', poza: 'arata', t: 'Aproape, dar ai inversat cifrele. Eighty-three înseamnă optzeci și trei. Treizeci și opt se spune thirty-eight: întâi thirty, apoi eight.', s: { obiecte: [nr('n38', 38, 'thirty-eight', 312, 100, { m: 34, bg: '#bbf7d0' }), nr('n83', 83, 'eighty-three', 312, 210, { m: 34, tai: true })], creta: [] } },
  { c: 'B', q: { text: 'ninety-two = ?', rostit: 'Ce număr este ninety-two?', var: [92, 29, 12], corect: 92, bine: 'Well done! ninety înseamnă nouăzeci, iar two înseamnă doi: nouăzeci și doi.', rau: 'Întâi auzim zecile: ninety, nouăzeci. Apoi unitățile: two, doi. Deci nouăzeci și doi.' }, s: { obiecte: [mare('ninety-two', { m: 44 })], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană e pentru urechi: thirteen și thirty. La thirteen apăsăm pe final, pe teen, care e lung. La thirty apăsăm pe început, iar finalul e scurt.', s: { obiecte: [nr('n13', 13, 'thir-TEEN', 170, 150, { m: 32, bg: '#bfdbfe' }), nr('z30', 30, 'THIR-ty', 454, 150, { m: 32, bg: '#fecdd3' })], creta: [] } },
  { c: 'B', q: { text: 'Auzi: fifteen. Ce număr este?', rostit: 'Ascultă: fifteen. Ce număr este?', var: [15, 50, 5], corect: 15, bine: 'Very good! Finalul lung, teen, arată că e cincisprezece.', rau: 'fifteen are finalul lung, teen, deci e cincisprezece. Cincizeci se spune fifty.' }, s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană e la scris. Patru este four, paisprezece este fourteen, dar patruzeci se scrie forty, fără litera U.', s: { obiecte: [nr('n4', 4, 'four', 312, 60), nr('n14', 14, 'fourteen', 312, 130), nr('z40', 40, 'forty', 312, 200, { bg: '#fde68a', lumina: true })], creta: ['forty, nu fourty'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Încă două schimbări la scris. Din five facem fifteen și fifty: litera V se schimbă în F. Iar din two facem twelve și twenty.', s: { obiecte: [nr('n5', 5, 'five', 170, 70), nr('n15', 15, 'fifteen', 170, 150), nr('z50', 50, 'fifty', 170, 230), nr('n2', 2, 'two', 454, 70), nr('n12', 12, 'twelve', 454, 150), nr('z20', 20, 'twenty', 454, 230)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: când numărăm mai multe lucruri, cuvântul primește litera S la final. One apple, un măr, dar two apples, twenty apples.', s: { obiecte: [{ k: 'm1', e: '🍎', l: 'one apple', x: 170, y: 130, m: 80 }, { k: 'm2', e: '🍎🍎', l: 'two apples', x: 454, y: 130, m: 80 }], creta: ['one apple', 'two apples, twenty apples'], cretaY: 260 } },
  { c: 'B', q: { text: 'Cum spui: douăzeci de mere?', var: ['twenty apples', 'twenty apple', 'twelve apples'], corect: 'twenty apples', bine: 'Well done! Sunt mai multe mere, deci apples, cu litera S. Iar douăzeci este twenty.', rau: 'Douăzeci înseamnă twenty, iar la mai multe mere spunem apples: twenty apples.' }, s: { obiecte: [mare('20 🍎', { m: 70 })], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum folosim numerele în propoziții. Ca să afli câte lucruri sunt, întrebi: How many pencils are there? Câte creioane sunt? Răspunzi: There are fifteen pencils.', s: { obiecte: randuri('cr', '✏️', 15), creta: ['How many pencils are there?', 'There are fifteen pencils.'], cretaY: 230 } },
  { c: 'B', q: { text: '⭐ How many stars are there?', rostit: 'How many stars are there? Numără stelele de pe tablă.', var: ['There are fourteen stars.', 'There are forty stars.', 'There are four stars.'], corect: 'There are fourteen stars.', bine: 'Very good! Zece și încă patru fac paisprezece: fourteen stars.', rau: 'Pe tablă sunt paisprezece stele, zece sus și patru jos: There are fourteen stars.' }, s: { obiecte: randuri('st', '⭐', 14, 110), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Vârsta o spunem așa: I’m nine years old. Am nouă ani. Despre altcineva întrebi: How old is your brother? He’s twelve. Fratele are doisprezece ani.', s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 90, m: 100 }], creta: ['How old are you?', "I'm nine years old.", 'How old is your brother?', "He's twelve."], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'I’m nine years old. And my sister is six!' },
  { c: 'B', q: { text: 'Cum spui: am zece ani?', var: ['I’m ten years old.', 'I have ten years.', 'I’m twelve years old.'], corect: 'I’m ten years old.', bine: 'Very good! În engleză nu spunem că avem ani, ci că suntem de zece ani: I’m ten years old.', rau: 'Nu spunem I have ten years. Spunem I’m ten years old, am zece ani.' }, s: { obiecte: [mare('10 🎂', { m: 70 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem și socoti în engleză. Plus se spune tot plus, iar egal se spune is. Ten plus five is fifteen. Twenty plus thirty is fifty.', s: { obiecte: [], creta: ['10 + 5 = 15', 'Ten plus five is fifteen.', '20 + 30 = 50', 'Twenty plus thirty is fifty.'], cretaY: 80 } },
  { c: 'B', q: { text: 'forty + ten = ?', rostit: 'Forty plus ten. Cât fac, în engleză?', var: ['fifty', 'fourteen', 'sixty'], corect: 'fifty', bine: 'Yes! Patruzeci și cu zece fac cincizeci: Forty plus ten is fifty.', rau: 'Patruzeci și cu zece fac cincizeci, adică fifty.' }, s: { obiecte: [mare('40 + 10 = ?', { m: 56 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La meciul de baschet, tabela arată scorul. Crainicul strigă: Red team, sixty-four! Blue team, seventy-one!', s: { obiecte: [{ k: 'minge', e: '🏀', x: 312, y: 70, m: 70 }, { k: 'rosu', w: 'RED  64', box: true, bg: '#fca5a5', m: 40, x: 170, y: 200 }, { k: 'albastru', w: 'BLUE  71', box: true, bg: '#93c5fd', m: 40, x: 454, y: 200 }], creta: [] } },
  { c: 'B', q: { text: 'Câte puncte are echipa albastră?', var: [71, 17, 61], corect: 71, bine: 'Yes! seventy-one înseamnă șaptezeci și unu.', rau: 'Crainicul a spus Blue team, seventy-one: șaptezeci și unu de puncte.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată regulile numerelor, pe scurt. Cu ele poți spune orice număr de la unsprezece până la o sută!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numbers up to one hundred', randuri: ['eleven, twelve, thirteen… nineteen: finalul lung, teen', 'twenty, thirty, forty… ninety: finalul scurt', 'Întâi zecile, apoi unitățile: forty-seven, cu cratimă.', 'four, fourteen, dar forty · one apple, two apples', 'How many pencils are there? I’m nine years old.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Eleven, twelve; de la thirteen la nineteen, finalul teen. Zecile: twenty, thirty, forty, fără litera U. Întâi zecile, apoi unitățile: forty-seven. Vârsta: I’m nine years old.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('11 = ?', 'Cum spui în engleză unsprezece?', 'eleven', ['twelve', 'seventeen']),
    b('sixty = ?', 'Ce număr este sixty?', 60, [16, 6]),
    b('19 = ?', 'Cum spui în engleză nouăsprezece?', 'nineteen', ['ninety', 'nine']),
    // mediu
    e('83 = ?', 'Cum spui în engleză optzeci și trei?', 'eighty-three', ['thirty-eight', 'eighty-two'], 'Întâi zecile, eighty, apoi unitățile, three.'),
    e('thirty + forty = ?', 'Thirty plus forty. Cât fac?', 'seventy', ['seventeen', 'sixty'], 'Treizeci și cu patruzeci fac șaptezeci: seventy, cu finalul scurt.'),
    e('Cum spui: am zece ani?', null, 'I’m ten years old.', ['I have ten years.', 'I’m two years old.'], 'Vârsta se spune cu I’m: I’m ten years old.'),
    // de gândire
    e('Ce număr vine înainte de forty?', null, 'thirty-nine', ['forty-one', 'fourteen'], 'Înainte de patruzeci vine treizeci și nouă: thirty-nine.'),
    e('🍎 Ai twenty apples și mai primești twelve. How many apples?', 'Ai twenty apples și mai primești twelve. How many apples?', 'thirty-two', ['twenty-two', 'forty-two'], 'Douăzeci și cu doisprezece fac treizeci și doi: thirty-two.'),
  ];
}
