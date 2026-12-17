// Matematică și explorarea mediului, clasa I: Adunarea până la 100, fără trecere peste ordin, în scris (în coloană: U sub U, Z sub Z). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-adunare-100-fara', titlu: 'Adunăm până la 100, în coloană', icon: '➕', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-adunare-0-100-fara'] };
export const CAPITOLE = ['Pornim', 'Zeci și unități', 'În coloană', 'Atenție la locuri', 'Regula'];

// un număr cu zeci (cartonașe albastre „10”) și unități (bile galbene), pe un rând
const pachete = (p, n, y, lum = false) => {
  const zeci = Math.floor(n / 10), unit = n % 10;
  return [
    ...Array.from({ length: zeci }, (_, i) => ({ k: `${p}z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 28, x: 50 + i * 64, y, lumina: lum })),
    ...Array.from({ length: unit }, (_, i) => ({ k: `${p}u${i}`, e: '🟡', m: 32, x: 66 + zeci * 64 + i * 42, y, lumina: lum })),
  ];
};
// adunarea în coloană: Z = zecile, U = unitățile; rez: null (nu știm încă), 'u' (doar unitățile) sau rezultatul
const XZ = 300, XU = 380;
const cifra = (k, w, x, y, lum) => ({ k, w, box: true, m: 40, x, y, bg: lum ? '#fde68a' : '#fffbea', lumina: lum });
const coloana = (a, b, rez = null, lum = null) => {
  const r = [{ k: 'hz', w: 'Z', m: 30, c: '#fde68a', x: XZ, y: 30 }, { k: 'hu', w: 'U', m: 30, c: '#fde68a', x: XU, y: 30 }];
  for (const [p, n, y] of [['a', a, 90], ['b', b, 160]]) {
    if (n >= 10) r.push(cifra(`${p}z`, String(Math.floor(n / 10)), XZ, y, lum === 'z'));
    r.push(cifra(`${p}u`, String(n % 10), XU, y, lum === 'u'));
  }
  r.push({ k: 'semn', w: '+', m: 48, c: '#fff', x: XZ - 85, y: 155 }, { k: 'linie', w: '———————', m: 30, c: '#fff', x: 330, y: 205 });
  const z = rez === null || rez === 'u' ? '?' : String(Math.floor(rez / 10));
  const u = rez === null ? '?' : rez === 'u' ? String((a + b) % 10) : String(rez % 10);
  r.push({ ...cifra('rz', z, XZ, 260, lum === 'z'), bg: '#bbf7d0' }, { ...cifra('ru', u, XU, 260, lum === 'u'), bg: '#bbf7d0' });
  return r;
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm numere mari, până la o sută. Le scriem unul sub altul, în coloană.' },
  { c: 'C', poza: 'gandeste', t: 'Treizeci și patru plus douăzeci și cinci? Cum fac?', s: { obiecte: [], creta: ['34 + 25 = ?'], cretaY: 150 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cartonașul albastru este o zece, bila galbenă este o unitate. Treizeci și patru are trei zeci și patru unități. Douăzeci și cinci are două zeci și cinci unități.', s: { obiecte: [...pachete('a', 34, 70), ...pachete('b', 25, 150)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Adunăm unitățile cu unitățile: patru plus cinci fac nouă. Zecile cu zecile: trei plus două fac cinci zeci. Rezultatul este cincizeci și nouă!', s: { creta: ['4 + 5 = 9 unități', '3 + 2 = 5 zeci', '!34 + 25 = 59'], cretaY: 200 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scriem în coloană: unitățile sub unități, zecile sub zeci. Deasupra punem literele Z, de la zeci, și U, de la unități.', s: { obiecte: coloana(34, 25), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem mereu cu unitățile: patru plus cinci fac nouă. Scriem nouă sub unități.', s: { obiecte: coloana(34, 25, 'u', 'u') } },
  { c: 'B', poza: 'arata', t: 'Apoi zecile: trei plus doi fac cinci. Scriem cinci sub zeci. Treizeci și patru plus douăzeci și cinci fac cincizeci și nouă.', s: { obiecte: coloana(34, 25, 59, 'z') } },
  { c: 'B', q: { text: '42 + 36: cât fac unitățile?', rostit: 'Patruzeci și doi plus treizeci și șase. Începem cu unitățile: doi plus șase fac cât?', var: [8, 7, 9], corect: 8, bine: 'Bravo! Doi plus șase fac opt. Scriem opt sub unități.', rau: 'Unitățile sunt doi și șase. Doi plus șase fac opt.' }, s: { obiecte: coloana(42, 36, null, 'u') } },
  { c: 'B', q: { text: '42 + 36 = ?', rostit: 'Acum zecile: patru plus trei. Ce rezultat obținem?', var: [78, 68, 87], corect: 78, bine: 'Perfect! Patru plus trei fac șapte zeci. Patruzeci și doi plus treizeci și șase fac șaptezeci și opt.', rau: 'Patru zeci plus trei zeci fac șapte zeci, iar unitățile sunt opt: șaptezeci și opt.' }, s: { obiecte: coloana(42, 36, 'u', 'z') } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă un număr are o singură cifră? Cincizeci și trei plus șase?', s: { obiecte: coloana(53, 6) } },
  { c: 'B', poza: 'arata', t: 'Șase are doar unități, deci îl scriem sub unități. Trei plus șase fac nouă, iar cele cinci zeci coboară neschimbate: cincizeci și nouă.', s: { obiecte: coloana(53, 6, 59, 'u') } },
  { c: 'B', q: { text: '71 + 20 = ?', rostit: 'Șaptezeci și unu plus douăzeci. Cât fac?', var: [91, 73, 93], corect: 91, bine: 'Corect! Unitățile: unu plus zero fac unu. Zecile: șapte plus doi fac nouă. Nouăzeci și unu.', rau: 'Douăzeci are două zeci și zero unități. Unu plus zero fac unu, șapte plus doi fac nouă: nouăzeci și unu.' }, s: { obiecte: coloana(71, 20) } },
  { c: 'B', q: { text: '45 + 32 = ?', rostit: 'Patruzeci și cinci plus treizeci și doi. Cât fac?', var: [77, 87, 67], corect: 77, bine: 'Super! Cinci plus doi fac șapte, patru plus trei fac șapte. Șaptezeci și șapte.', rau: 'Unitățile: cinci plus doi fac șapte. Zecile: patru plus trei fac șapte. Șaptezeci și șapte.' }, s: { obiecte: coloana(45, 32) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Unitățile sub unități, zecile sub zeci, și încep cu unitățile.', s: { obiecte: coloana(45, 32, 77) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm în coloană.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea în coloană', randuri: ['Unitățile sub unități, zecile sub zeci.', 'Adunăm întâi unitățile, apoi zecile.', '34 + 25 = 59'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adună întâi unitățile, apoi zecile.' });
  return [
    e('23 + 14 = ?', 'Douăzeci și trei plus paisprezece. Cât fac?', 37, [36, 47]),
    e('52 + 7 = ?', 'Cincizeci și doi plus șapte. Cât fac?', 59, [58, 69]),
    e('30 + 46 = ?', 'Treizeci plus patruzeci și șase. Cât fac?', 76, [79, 86]),
    e('61 + 18 = ?', 'Șaizeci și unu plus optsprezece. Cât fac?', 79, [78, 89]),
    e('84 + 15 = ?', 'Optzeci și patru plus cincisprezece. Cât fac?', 99, [98, 89]),
    e('35 + 43 = ?', 'Treizeci și cinci plus patruzeci și trei. Cât fac?', 78, [77, 88]),
  ];
}
