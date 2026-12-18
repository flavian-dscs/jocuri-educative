// Matematică și explorarea mediului, clasa I: Adunarea și scăderea până la 10; termenii, suma, descăzutul, scăzătorul, diferența. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-adunare-scadere-10', titlu: 'Adunăm și scădem până la 10: cum se numesc numerele', icon: '🏷️', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-adunare-scadere-0-10'] };
export const CAPITOLE = ['Pornim', 'Adunarea', 'Scăderea', 'Încearcă tu', 'Regula'];

// n obiecte pe un rând; ultimele `noi` sunt luminate, ultimele `luate` sunt tăiate
const sir = (e, n, { noi = 0, luate = 0, y = 90 } = {}) => Array.from({ length: n }, (_, i) => ({ k: `o${i}`, e, m: 44, x: Math.round(312 + (i - (n - 1) / 2) * 58), y, lumina: i >= n - noi, tai: i >= n - luate }));
// un calcul pe cartonașe, cu numele fiecărui număr dedesubt: [a, semn, b, rezultat], [eticheta a, eticheta b, eticheta rezultat]
const calcul = ([a, s, b, r], [la, lb, lr] = []) => [
  { k: 'ca', w: String(a), l: la, box: true, m: 44, x: 100, y: 230 },
  { k: 'cs', w: s, m: 48, c: '#fff', x: 205, y: 222 },
  { k: 'cb', w: String(b), l: lb, box: true, m: 44, x: 310, y: 230 },
  { k: 'ce', w: '=', m: 48, c: '#fff', x: 415, y: 222 },
  { k: 'cr', w: String(r), l: lr, box: true, m: 44, bg: '#fde68a', x: 520, y: 230 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem până la zece și aflăm cum se numește fiecare număr dintr-un calcul.' },
  { c: 'C', poza: 'gandeste', t: 'Numerele au nume? Ca oamenii?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Uite: avem patru pere și mai punem trei. Patru plus trei egal șapte.', s: { obiecte: [...sir('🍐', 7, { noi: 3 }), ...calcul([4, '+', 3, 7])] } },
  { c: 'B', poza: 'arata', t: 'Numerele pe care le adunăm se numesc termeni. Rezultatul adunării se numește sumă sau total.', s: { obiecte: [...sir('🍐', 7, { noi: 3 }), ...calcul([4, '+', 3, 7], ['termen', 'termen', 'suma'])] } },
  { c: 'B', q: { text: '5 + 2 = 7. Care număr este suma?', rostit: 'Cinci plus doi egal șapte. Care număr este suma?', var: [7, 5, 2], corect: 7, bine: 'Bravo! Suma este rezultatul adunării: șapte.', rau: 'Suma este rezultatul adunării, numărul de după egal: șapte.' }, s: { obiecte: calcul([5, '+', 2, 7]) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scădem. Avem nouă baloane și zboară patru. Nouă minus patru egal cinci.', s: { obiecte: [...sir('🎈', 9, { luate: 4 }), ...calcul([9, '−', 4, 5])] } },
  { c: 'B', poza: 'arata', t: 'Numărul din care scădem se numește descăzut. Numărul pe care îl scădem se numește scăzător. Rezultatul se numește diferență sau rest.', s: { obiecte: [...sir('🎈', 9, { luate: 4 }), ...calcul([9, '−', 4, 5], ['descăzut', 'scăzător', 'diferența'])] } },
  { c: 'C', poza: 'gandeste', t: 'Descăzut, scăzător… Cum le țin minte?' },
  { c: 'B', poza: 'arata', t: 'Descăzutul este numărul din care luăm. Scăzătorul ne spune cât luăm. Diferența ne spune cât rămâne.' },
  { c: 'B', q: { text: '8 − 3 = 5. Care număr este scăzătorul?', rostit: 'Opt minus trei egal cinci. Care număr este scăzătorul?', var: [3, 8, 5], corect: 3, bine: 'Corect! Scăzătorul este trei: atât luăm din opt.', rau: 'Scăzătorul ne spune cât luăm. Din opt luăm trei, deci scăzătorul este trei.' }, s: { obiecte: calcul([8, '−', 3, 5]) } },
  { cap: 3, c: 'B', q: { text: '6 + 4 = ?', rostit: 'Șase plus patru. Cât este suma?', var: [10, 9, 2], corect: 10, bine: 'Bravo! Șase plus patru fac zece.', rau: 'Pornim de la șase și numărăm încă patru: șapte, opt, nouă, zece.' }, s: { obiecte: calcul([6, '+', 4, '?'], ['termen', 'termen', 'suma']) } },
  { c: 'B', q: { text: '10 − 7 = ?', rostit: 'Zece minus șapte. Cât este diferența?', var: [3, 4, 17], corect: 3, bine: 'Perfect! Zece minus șapte fac trei.', rau: 'Din zece luăm șapte și rămân trei. Pentru că șapte plus trei fac zece.' }, s: { obiecte: calcul([10, '−', 7, '?'], ['descăzut', 'scăzător', 'diferența']) } },
  { c: 'B', q: { text: 'Termenii sunt 2 și 6. Cât este suma?', rostit: 'Termenii sunt doi și șase. Cât este suma?', var: [8, 4, 7], corect: 8, bine: 'Super! Doi plus șase fac opt.', rau: 'Suma înseamnă că adunăm termenii: doi plus șase fac opt.' }, s: { obiecte: calcul([2, '+', 6, '?'], ['termen', 'termen', 'suma']) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La adunare avem termeni și suma. La scădere avem descăzut, scăzător și diferența.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se numesc numerele dintr-un calcul.', s: { obiecte: [], card: { titlu: '⭐ Cum se numesc', randuri: ['termen + termen = suma', 'descăzut minus scăzător = diferența', 'Suma se mai numește total. Diferența se mai numește rest.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('3 + 5 = ?', 'Trei plus cinci. Cât fac?', 8, [7, 2], 'Pornește de la trei și numără încă cinci.'),
    e('7 − 2 = ?', 'Șapte minus doi. Cât fac?', 5, [9, 4], 'Din șapte iei două și vezi cât rămâne.'),
    e('1 + 8 = 9. Care număr este suma?', 'Unu plus opt egal nouă. Care număr este suma?', 9, [1, 8], 'Suma este rezultatul adunării.'),
    e('6 − 4 = 2. Care număr este descăzutul?', 'Șase minus patru egal doi. Care număr este descăzutul?', 6, [4, 2], 'Descăzutul este numărul din care scădem.'),
    e('Cât este diferența dintre 10 și 6?', 'Cât este diferența dintre zece și șase?', 4, [16, 5], 'Diferența este rezultatul scăderii: 10 − 6.'),
    e('Cât este suma numerelor 5 și 5?', 'Cât este suma numerelor cinci și cinci?', 10, [0, 55], 'Suma este rezultatul adunării: 5 + 5.'),
  ];
}
