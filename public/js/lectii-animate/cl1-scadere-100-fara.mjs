// Matematică și explorarea mediului, clasa I: Scăderea până la 100, fără trecere peste ordin, în scris (în coloană: U sub U, Z sub Z). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-scadere-100-fara', titlu: 'Scădem până la 100, în coloană', icon: '➖', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-scadere-0-100-fara'] };
export const CAPITOLE = ['Pornim', 'Zeci și unități', 'În coloană', 'Atenție la locuri', 'Regula'];

// descăzutul: zecile (cartonașe albastre „10”) sus, unitățile (bile galbene) jos; cele luate sunt tăiate
const pachete = (n, luate = 0) => {
  const zeci = Math.floor(n / 10), unit = n % 10, lz = Math.floor(luate / 10), lu = luate % 10;
  return [
    ...Array.from({ length: zeci }, (_, i) => ({ k: `z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 30, x: Math.round(312 + (i - (zeci - 1) / 2) * 70), y: 60, tai: i >= zeci - lz })),
    ...Array.from({ length: unit }, (_, i) => ({ k: `u${i}`, e: '🟡', m: 36, x: Math.round(312 + (i - (unit - 1) / 2) * 50), y: 130, tai: i >= unit - lu })),
  ];
};
// scăderea în coloană: Z = zecile, U = unitățile; rez: null (nu știm încă), 'u' (doar unitățile) sau rezultatul
const XZ = 300, XU = 380;
const cifra = (k, w, x, y, lum) => ({ k, w, box: true, m: 40, x, y, bg: lum ? '#fde68a' : '#fffbea', lumina: lum });
const coloana = (a, b, rez = null, lum = null) => {
  const r = [{ k: 'hz', w: 'Z', m: 30, c: '#fde68a', x: XZ, y: 30 }, { k: 'hu', w: 'U', m: 30, c: '#fde68a', x: XU, y: 30 }];
  for (const [p, n, y] of [['a', a, 90], ['b', b, 160]]) {
    if (n >= 10) r.push(cifra(`${p}z`, String(Math.floor(n / 10)), XZ, y, lum === 'z'));
    r.push(cifra(`${p}u`, String(n % 10), XU, y, lum === 'u'));
  }
  r.push({ k: 'semn', w: '−', m: 48, c: '#fff', x: XZ - 85, y: 155 }, { k: 'linie', w: '———————', m: 30, c: '#fff', x: 330, y: 205 });
  const z = rez === null || rez === 'u' ? '?' : String(Math.floor(rez / 10));
  const u = rez === null ? '?' : rez === 'u' ? String((a % 10) - (b % 10)) : String(rez % 10);
  r.push({ ...cifra('rz', z, XZ, 260, lum === 'z'), bg: '#bbf7d0' }, { ...cifra('ru', u, XU, 260, lum === 'u'), bg: '#bbf7d0' });
  return r;
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi scădem numere până la o sută. Le scriem unul sub altul, în coloană.' },
  { c: 'C', poza: 'gandeste', t: 'Am cincizeci și opt de timbre și dau douăzeci și trei. Câte îmi rămân?', s: { obiecte: [], creta: ['58 − 23 = ?'], cretaY: 150 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cincizeci și opt înseamnă cinci zeci și opt unități. Dăm douăzeci și trei, adică două zeci și trei unități.', s: { obiecte: pachete(58), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Din opt unități luăm trei: rămân cinci. Din cinci zeci luăm două: rămân trei zeci. Rămân treizeci și cinci de timbre!', s: { obiecte: pachete(58, 23), creta: ['8 − 3 = 5 unități', '5 − 2 = 3 zeci', '!58 − 23 = 35'], cretaY: 200 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scriem în coloană. Descăzutul sus, scăzătorul dedesubt: unitățile sub unități, zecile sub zeci.', s: { obiecte: coloana(58, 23), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem cu unitățile: opt minus trei fac cinci. Scriem cinci sub unități.', s: { obiecte: coloana(58, 23, 'u', 'u') } },
  { c: 'B', poza: 'arata', t: 'Apoi zecile: cinci minus doi fac trei. Diferența este treizeci și cinci.', s: { obiecte: coloana(58, 23, 35, 'z') } },
  { c: 'B', q: { text: '79 − 45: cât fac unitățile?', rostit: 'Șaptezeci și nouă minus patruzeci și cinci. Începem cu unitățile: nouă minus cinci fac cât?', var: [4, 14, 5], corect: 4, bine: 'Bravo! Nouă minus cinci fac patru. Scriem patru sub unități.', rau: 'Unitățile sunt nouă și cinci. Nouă minus cinci fac patru.' }, s: { obiecte: coloana(79, 45, null, 'u') } },
  { c: 'B', q: { text: '79 − 45 = ?', rostit: 'Acum zecile: șapte minus patru. Ce rezultat obținem?', var: [34, 24, 43], corect: 34, bine: 'Perfect! Șapte minus patru fac trei zeci. Diferența este treizeci și patru.', rau: 'Șapte zeci minus patru zeci fac trei zeci, iar unitățile sunt patru: treizeci și patru.' }, s: { obiecte: coloana(79, 45, 'u', 'z') } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă scad un număr cu o singură cifră? Șaptezeci și șase minus patru?', s: { obiecte: coloana(76, 4) } },
  { c: 'B', poza: 'arata', t: 'Patru are doar unități, deci îl scriem sub unități. Șase minus patru fac doi. Zecile coboară neschimbate: șaptezeci și doi.', s: { obiecte: coloana(76, 4, 72, 'u') } },
  { c: 'B', q: { text: '89 − 30 = ?', rostit: 'Optzeci și nouă minus treizeci. Cât fac?', var: [59, 86, 69], corect: 59, bine: 'Bravo! Nouă minus zero fac nouă, opt minus trei fac cinci. Cincizeci și nouă.', rau: 'Unitățile: nouă minus zero fac nouă. Zecile: opt minus trei fac cinci. Cincizeci și nouă.' }, s: { obiecte: coloana(89, 30) } },
  { c: 'B', q: { text: '65 − 25 = ?', rostit: 'Șaizeci și cinci minus douăzeci și cinci. Cât fac?', var: [40, 30, 41], corect: 40, bine: 'Corect! Cinci minus cinci fac zero, șase minus doi fac patru. Patruzeci.', rau: 'Unitățile: cinci minus cinci fac zero. Zecile: șase minus doi fac patru. Patruzeci.' }, s: { obiecte: coloana(65, 25) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Scad unitățile din unități și zecile din zeci.', s: { obiecte: coloana(65, 25, 40) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scădem în coloană.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Scăderea în coloană', randuri: ['Unitățile sub unități, zecile sub zeci.', 'Scădem întâi unitățile, apoi zecile.', '58 − 23 = 35'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Scade întâi unitățile din unități, apoi zecile din zeci.' });
  return [
    e('47 − 15 = ?', 'Patruzeci și șapte minus cincisprezece. Cât fac?', 32, [33, 22]),
    e('96 − 4 = ?', 'Nouăzeci și șase minus patru. Cât fac?', 92, [56, 91]),
    e('58 − 28 = ?', 'Cincizeci și opt minus douăzeci și opt. Cât fac?', 30, [31, 20]),
    e('73 − 50 = ?', 'Șaptezeci și trei minus cincizeci. Cât fac?', 23, [20, 33]),
    e('69 − 37 = ?', 'Șaizeci și nouă minus treizeci și șapte. Cât fac?', 32, [22, 42]),
    e('85 − 85 = ?', 'Optzeci și cinci minus optzeci și cinci. Cât fac?', 0, [85, 10]),
  ];
}
