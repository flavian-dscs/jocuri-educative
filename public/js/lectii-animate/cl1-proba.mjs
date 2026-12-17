// Matematică și explorarea mediului, clasa I: Proba adunării (prin scădere) și proba scăderii (prin adunare sau prin scădere). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-proba', titlu: 'Verificăm: proba adunării și a scăderii', icon: '✅', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-proba'] };
export const CAPITOLE = ['Pornim', 'Proba adunării', 'Proba scăderii', 'Găsim greșeala', 'Regula'];

// drumul dus-întors: numărul de pornire → (operația) → rezultat, apoi înapoi
const nr = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 40, x, y, ...alt });
const sageata = (k, e, l, x, y, alt = {}) => ({ k, e, l, m: 56, x, y, ...alt });
const dus = (a, op, r) => [nr('a', a, 130, 80), sageata('s1', '➡️', op, 312, 80), nr('r', r, 494, 80)];
const intors = (op, inapoi, alt = {}) => [sageata('s2', '⬅️', op, 312, 190), nr('b', inapoi, 130, 190, { bg: '#bbf7d0', ...alt })];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să verificăm singuri dacă un calcul este corect. Verificarea se numește probă.' },
  { c: 'C', poza: 'gandeste', t: 'Cum aflu dacă am greșit, fără să întreb pe cineva?' },
  { c: 'B', poza: 'bucuros', t: 'Cu un drum dus-întors! Adunarea și scăderea se desfac una pe alta, ca un pas înainte și un pas înapoi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Am calculat: treizeci și opt plus douăzeci și cinci egal șaizeci și trei. Acesta e drumul dus.', s: { obiecte: dus('38', '+ 25', '63'), creta: ['38 + 25 = 63'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Proba adunării: din sumă scădem un termen. Dacă obținem celălalt termen, adunarea este corectă.', s: { obiecte: [...dus('38', '+ 25', '63'), ...intors('− 25', '?')], creta: ['38 + 25 = 63', '63 − 25 = ?'] } },
  { c: 'B', q: { text: '63 − 25 = ?', rostit: 'Șaizeci și trei minus douăzeci și cinci. Cât fac?', var: [38, 48, 42], corect: 38, bine: 'Bravo! Am ajuns înapoi la treizeci și opt. Adunarea era corectă.', rau: 'Trei minus cinci nu se poate, deci mutăm o zece: treisprezece minus cinci egal opt, cinci minus doi egal trei. Treizeci și opt.' } },
  { c: 'B', poza: 'bucuros', t: 'Am ajuns exact de unde am plecat. Proba a ieșit!', s: { obiecte: [...dus('38', '+ 25', '63'), ...intors('− 25', '38 ✅', { lumina: true })], creta: ['38 + 25 = 63', '!63 − 25 = 38'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o scădere: cincizeci și doi minus șaptesprezece egal treizeci și cinci.', s: { obiecte: dus('52', '− 17', '35'), creta: ['52 − 17 = 35'] } },
  { c: 'B', poza: 'arata', t: 'Proba scăderii: adunăm ce a rămas cu ce am luat. Trebuie să ajungem la numărul de la început.', s: { obiecte: [...dus('52', '− 17', '35'), ...intors('+ 17', '?')], creta: ['52 − 17 = 35', '35 + 17 = ?'] } },
  { c: 'B', q: { text: '35 + 17 = ?', rostit: 'Treizeci și cinci plus șaptesprezece. Cât fac?', var: [52, 42, 53], corect: 52, bine: 'Corect! Am ajuns la cincizeci și doi, numărul de la început. Scăderea era corectă.', rau: 'Cinci plus șapte fac doisprezece: scriem doi și mutăm o zece. Unu plus trei plus unu fac cinci. Cincizeci și doi.' } },
  { c: 'B', poza: 'arata', t: 'Scăderea o putem verifica și cu altă scădere: cincizeci și doi minus treizeci și cinci egal șaptesprezece. Ne dă exact cât am luat!', s: { obiecte: [...dus('52', '− 17', '35'), ...intors('+ 17', '52 ✅', { lumina: true })], creta: ['35 + 17 = 52', '52 − 35 = 17'] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă proba nu iese?', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci căutăm greșeala. Ariciul Tic a scris: patruzeci și șase plus douăzeci și opt egal șaizeci și patru. Hai să facem proba!', s: { obiecte: [{ k: 'tic', e: '🦔', x: 520, y: 110, m: 90 }, nr('cal', '46 + 28 = 64 ?', 260, 110, { bg: '#fecaca' })], creta: ['64 − 28 = ?'] } },
  { c: 'B', q: { text: '64 − 28 = ?', rostit: 'Proba: șaizeci și patru minus douăzeci și opt. Cât fac?', var: [36, 46, 44], corect: 36, bine: 'Corect! Ne dă treizeci și șase, nu patruzeci și șase. Deci adunarea lui Tic este greșită.', rau: 'Patru minus opt nu se poate: mutăm o zece. Paisprezece minus opt egal șase, cinci minus doi egal trei. Treizeci și șase, nu patruzeci și șase.' } },
  { c: 'B', q: { text: '46 + 28 = ?', rostit: 'Hai să refacem adunarea: patruzeci și șase plus douăzeci și opt. Cât fac?', var: [74, 64, 75], corect: 74, bine: 'Super! Tic uitase zecea mutată. Corect este șaptezeci și patru.', rau: 'Șase plus opt fac paisprezece: scriem patru și mutăm o zece. Unu plus patru plus doi fac șapte. Șaptezeci și patru.' }, s: { creta: ['46 + 28 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Proba e ca un detector de greșeli!', s: { obiecte: [{ k: 'tic', e: '🦔', x: 520, y: 110, m: 90 }, nr('cal', '46 + 28 = 74', 260, 110, { bg: '#bbf7d0' })], creta: ['!74 − 28 = 46'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem proba.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Proba', randuri: ['Proba adunării: din sumă scădem un termen.', '38 + 25 = 63, iar 63 − 25 = 38.', 'Proba scăderii: ce a rămas + ce am luat = numărul de la început.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Proba adunării: din sumă scazi un termen. Proba scăderii: aduni ce a rămas cu ce ai luat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Proba: 24 + 39 = 63. Cât face 63 − 39?', 'Am calculat douăzeci și patru plus treizeci și nouă egal șaizeci și trei. Facem proba: șaizeci și trei minus treizeci și nouă. Cât fac?', 24, [34, 14]),
    e('Proba: 71 − 26 = 45. Cât face 45 + 26?', 'Am calculat șaptezeci și unu minus douăzeci și șase egal patruzeci și cinci. Facem proba: patruzeci și cinci plus douăzeci și șase. Cât fac?', 71, [61, 81]),
    e('17 + 48 = 55. Este corect?', 'Șaptesprezece plus patruzeci și opt egal cincizeci și cinci. Este corect?', 'nu', ['da'], 'Fă proba: 55 − 48 = 7, nu 17. Corect este 17 + 48 = 65.'),
    e('90 − 34 = 56. Este corect?', 'Nouăzeci minus treizeci și patru egal cincizeci și șase. Este corect?', 'da', ['nu'], 'Fă proba: 56 + 34 = 90. Am ajuns la numărul de la început, deci e corect.'),
    e('Proba adunării se face prin:', 'Proba adunării se face prin ce operație?', 'scădere', ['adunare', 'numărare']),
    e('Proba: 33 + 29 = 62. Cât face 62 − 29?', 'Am calculat treizeci și trei plus douăzeci și nouă egal șaizeci și doi. Facem proba: șaizeci și doi minus douăzeci și nouă. Cât fac?', 33, [43, 37]),
  ];
}
