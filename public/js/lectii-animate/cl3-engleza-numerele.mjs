// Limba modernă 1 (engleză), clasa a III-a: Numerele de la 11 la 20 și din zece în zece până la 100 (eleven, twelve, thirteen… twenty, thirty… one hundred; thirteen sau thirty?; How many…? How old are you?). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-numerele', titlu: 'Numbers: de la unsprezece la o sută', icon: '🔢', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-numerele'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['eleven, twelve, thirteen, fourteen… nineteen, twenty', 'twenty, thirty, forty, fifty… ninety, one hundred', 'How many apples? How old are you? I’m nine.', 'I’m nine! And my brother is twelve!', 'One, two, three, four, five', 'How many apples?', 'How old are you?', 'How old are you', 'Thirteen apples', 'Twenty plus ten', 'I’m nineteen.', 'Twelve apples', 'fifty-three', 'I’m ninety.', 'I’m twenty.', 'one hundred', 'thirty-five', 'twenty-five', 'twenty-one', 'I’m nine.', 'seventeen', 'Very good', 'Well done', 'eighteen', 'fourteen', 'How many', 'I’m nine', 'I’m ten.', 'I’m two.', 'nineteen', 'thirteen', 'fifteen', 'I’m ten', 'Numbers', 'seventy', 'sixteen', 'eighty', 'eleven', 'ninety', 'thirty', 'twelve', 'twenty', 'fifty', 'forty', 'Hello', 'seven', 'sixty', 'three', 'five', 'four', 'nine', 'ten', 'Yes'];
export const CAPITOLE = ['Pornim', 'Eleven… twenty', 'Din zece în zece', 'How many? How old?', 'Regula'];

// un cartonaș cu cifra și cuvântul
const nr = (k, n, w, x, y, alt = {}) => ({ k, w: `${n}  ${w}`, box: true, m: 26, x, y, ...alt });
const TEEN = [
  nr('n13', 13, 'thirteen', 170, 70), nr('n14', 14, 'fourteen', 454, 70),
  nr('n15', 15, 'fifteen', 170, 140), nr('n16', 16, 'sixteen', 454, 140),
  nr('n17', 17, 'seventeen', 170, 210), nr('n18', 18, 'eighteen', 454, 210),
  nr('n19', 19, 'nineteen', 170, 280), nr('n20', 20, 'twenty', 454, 280, { bg: '#fde68a' }),
];
const ZECI = [
  nr('z20', 20, 'twenty', 170, 60), nr('z30', 30, 'thirty', 454, 60),
  nr('z40', 40, 'forty', 170, 125), nr('z50', 50, 'fifty', 454, 125),
  nr('z60', 60, 'sixty', 170, 190), nr('z70', 70, 'seventy', 454, 190),
  nr('z80', 80, 'eighty', 170, 255), nr('z90', 90, 'ninety', 454, 255),
  nr('z100', 100, 'one hundred', 312, 330, { bg: '#fde68a' }),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Până la zece numeri deja în engleză. Azi mergem mai departe: până la douăzeci, apoi din zece în zece, până la o sută!' },
  { c: 'C', poza: 'bucuros', t: 'One, two, three, four, five... pe acestea le știu de mult!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'După ten vin două numere cu nume speciale. Unsprezece se spune eleven, iar doisprezece se spune twelve.', s: { obiecte: [nr('n10', 10, 'ten', 312, 70), nr('n11', 11, 'eleven', 312, 160, { lumina: true }), nr('n12', 12, 'twelve', 312, 250, { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'De la treisprezece la nouăsprezece, toate se termină la fel. Ascultă: thirteen, fourteen, fifteen, sixteen.', s: { obiecte: TEEN.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Continuăm: seventeen, eighteen, nineteen. Iar douăzeci se spune twenty.', s: { obiecte: TEEN } },
  { c: 'C', poza: 'gandeste', t: 'Deci fourteen seamănă cu four, iar nineteen seamănă cu nine!' },
  { c: 'B', q: { text: '17 = ?', rostit: 'Cum spui în engleză numărul șaptesprezece?', var: ['seventeen', 'sixteen', 'eleven'], corect: 'seventeen', bine: 'Very good! Șapte este seven, iar șaptesprezece este seventeen.', rau: 'Șaptesprezece se spune seventeen: de la seven, șapte.' }, s: { obiecte: [{ k: 'n17', w: '17', box: true, m: 60, x: 312, y: 150, lumina: true }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum numărăm din zece în zece. Și aceste numere se termină la fel: twenty, thirty, forty, fifty.', s: { obiecte: ZECI.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Mai departe: sixty, seventy, eighty, ninety. Iar o sută se spune one hundred.', s: { obiecte: ZECI } },
  { c: 'B', poza: 'arata', t: 'Atenție la urechi! thirteen și thirty sună aproape la fel. La treisprezece, finalul e lung și apăsat: thirteen. La treizeci e scurt: thirty.', s: { obiecte: [nr('n13', 13, 'thirteen', 180, 150, { m: 32, bg: '#bfdbfe' }), nr('z30', 30, 'thirty', 444, 150, { m: 32, bg: '#fecdd3' })] } },
  { c: 'B', q: { text: 'Auzi: forty. Ce număr este?', rostit: 'Ascultă: forty. Ce număr este?', var: [40, 14, 4], corect: 40, bine: 'Well done! forty are finalul scurt: patruzeci.', rau: 'forty înseamnă patruzeci. Paisprezece ar fi fourteen, cu finalul lung.' }, s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Numerele dintre ele se formează ca în română: douăzeci și unu este twenty-one, treizeci și cinci este thirty-five.', s: { obiecte: [nr('n21', 21, 'twenty-one', 312, 110, { m: 30 }), nr('n35', 35, 'thirty-five', 312, 210, { m: 30 })] } },
  { c: 'B', q: { text: '35 = ?', rostit: 'Cum spui în engleză treizeci și cinci?', var: ['thirty-five', 'fifty-three', 'twenty-five'], corect: 'thirty-five', bine: 'Yes! Întâi zecile, thirty, apoi unitățile, five.', rau: 'Spunem întâi zecile, apoi unitățile: thirty-five.' }, s: { obiecte: [{ k: 'n35', w: '35', box: true, m: 60, x: 312, y: 150 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să întrebăm câte sunt, spunem How many: How many apples? Câte mere? Numărăm și răspundem: Twelve apples.', s: { obiecte: [{ k: 'mere', e: '🍎🍎🍎🍎🍎🍎', x: 312, y: 80, m: 50 }, { k: 'mere2', e: '🍎🍎🍎🍎🍎🍎', x: 312, y: 150, m: 50 }], creta: ['How many apples?', 'Twelve apples.'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: "Iar ca să afli vârsta cuiva, întrebi: How old are you? Câți ani ai? Răspunzi: I’m nine sau I’m ten.", s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 110, m: 110 }], creta: ['How old are you?', "I'm nine. I'm ten."], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: "I’m nine! And my brother is twelve!" },
  { c: 'B', q: { text: '🍎 How many apples?', rostit: 'How many apples? Numără merele de pe tablă.', var: ['thirteen', 'thirty', 'three'], corect: 'thirteen', bine: 'Very good! Thirteen apples, treisprezece mere.', rau: 'Pe tablă sunt treisprezece mere: thirteen apples.' }, s: { obiecte: [{ k: 'mere', e: '🍎🍎🍎🍎🍎', x: 312, y: 80, m: 50 }, { k: 'mere2', e: '🍎🍎🍎🍎🍎', x: 312, y: 160, m: 50 }, { k: 'mere3', e: '🍎🍎🍎', x: 312, y: 240, m: 50 }], creta: [] } },
  { c: 'B', q: { text: 'How old are you? Ai zece ani. Ce răspunzi?', rostit: 'How old are you? Ai zece ani. Ce răspunzi?', var: ["I’m ten.", "I’m twenty.", "I’m two."], corect: "I’m ten.", bine: "Well done! I’m ten, am zece ani.", rau: "Zece se spune ten, deci răspunzi: I’m ten." }, s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 150, m: 120 }], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: de la treisprezece la nouăsprezece, numerele au finalul lung, ca thirteen. Zecile au finalul scurt, ca thirty. Ca să întrebăm, folosim How many și How old are you.', s: { obiecte: [], card: { titlu: '⭐ Numbers', randuri: ['eleven, twelve, thirteen, fourteen… nineteen, twenty', 'twenty, thirty, forty, fifty… ninety, one hundred', "How many apples? How old are you? I’m nine."] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'De la treisprezece la nouăsprezece: thirteen, fourteen, nineteen, cu finalul lung. Din zece în zece: twenty, thirty, forty, cu finalul scurt. How many înseamnă câte, iar How old are you înseamnă câți ani ai.' });
  return [
    e('12 = ?', 'Cum spui în engleză doisprezece?', 'twelve', ['twenty', 'eleven']),
    e('50 = ?', 'Cum spui în engleză cincizeci?', 'fifty', ['fifteen', 'five']),
    e('eighteen = ?', 'Ce număr este eighteen?', 18, [80, 8]),
    e('twenty + ten = ?', 'Twenty plus ten. Cât fac?', 'thirty', ['thirteen', 'forty']),
    e('How many? înseamnă...', 'Ce înseamnă How many?', 'Câte?', ['Câți ani?', 'Cât e ceasul?']),
    e('How old are you? Ai nouă ani.', 'How old are you? Ai nouă ani. Ce răspunzi?', "I’m nine.", ["I’m ninety.", "I’m nineteen."]),
  ];
}
