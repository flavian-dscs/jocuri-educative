// Matematică și explorarea mediului, clasa a II-a: Scăderea până la 1000, cu trecere peste ordin (desfacem o zece sau o sută; în coloană; proba prin adunare). Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-scadere-1000-cu', titlu: 'Scăderea până la 1000, cu trecere peste ordin', icon: '➖', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-scadere-0-1000-cu'] };
export const CAPITOLE = ['Pornim', 'Desfacem o zece', 'Desfacem o sută', 'Încearcă tu', 'Regula'];

// calculul în coloană, cu sute (S), zeci (Z) și unități (U)
// sus = cifrele noi, scrise mic deasupra după ce desfacem ({ z: 4, u: 12 }); tai = cifrele de sus tăiate; r = rezultatul; lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const X = { s: 120, z: 180, u: 240 };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 52, x, y, ...alt });
const cifre = (n) => ({ s: Math.floor(n / 100), z: Math.floor(n / 10) % 10, u: n % 10 });
const coloana = (a, b, { sus = {}, tai = [], r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    { k: 'hs', w: 'S', m: 24, c: '#f9a8d4', x: X.s, y: 24 },
    { k: 'hz', w: 'Z', m: 24, c: '#93c5fd', x: X.z, y: 24 },
    { k: 'hu', w: 'U', m: 24, c: '#fde68a', x: X.u, y: 24 },
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 30, c: '#fbbf24', x: X[p] + (String(v).length > 1 ? 6 : 0), y: 60 })),
    ...['s', 'z', 'u'].map((p) => cif(`a${p}`, A[p], X[p], 100, { tai: tai.includes(p), lumina: lum === p })),
    cif('semn', '−', 65, 160),
    ...['s', 'z', 'u'].map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 230, h: 6, x: 165, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => coloanaCuv(lista.map((w, i) => [`p${i}`, w]), 80, { m: 22 }, 60, 455);
const A1 = { sus: { z: 4, u: 12 }, tai: ['z', 'u'] }; // 352: desfacem o zece
const B1 = { sus: { s: 3, z: 11 }, tai: ['s', 'z'] }; // 418: desfacem o sută

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi scădem numere de trei cifre, chiar și atunci când sus sunt prea puține unități sau zeci.' },
  { c: 'C', poza: 'gandeste', t: 'Trei sute cincizeci și doi minus o sută douăzeci și șapte? Din două unități nu pot lua șapte!', s: { creta: ['352 − 127 = ?'], cretaY: 300 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Facem ca în clasa întâi: desfacem o zece. Cinci zeci devin patru zeci, iar două unități devin douăsprezece.', s: { obiecte: [...coloana(352, 127, A1), ...pasi(['Desfacem 1 zece:', '5 zeci → 4 zeci', '2 unități → 12'])] } },
  { c: 'B', q: { text: '12 − 7 = ?', rostit: 'Douăsprezece minus șapte. Cât fac?', var: [5, 6, 4], corect: 5, bine: 'Bravo! Scriem cinci la unități.', rau: 'Din douăsprezece luăm doi și ajungem la zece, apoi încă cinci: rămân cinci.' }, s: { obiecte: coloana(352, 127, { ...A1, lum: 'u' }) } },
  { c: 'B', poza: 'arata', t: 'La zeci, sus au rămas patru. Patru minus doi egal doi. Scriem doi la zeci.', s: { obiecte: coloana(352, 127, { ...A1, r: { u: 5, z: 2 }, lum: 'z' }) } },
  { c: 'B', poza: 'bucuros', t: 'La sute: trei minus unu egal doi. Rezultatul este două sute douăzeci și cinci!', s: { obiecte: [...coloana(352, 127, { ...A1, r: { u: 5, z: 2, s: 2 } }), ...pasi(['Unități: 12 − 7 = 5', 'Zeci: 4 − 2 = 2', 'Sute: 3 − 1 = 2'])], creta: ['!352 − 127 = 225'], cretaY: 300 } },
  { c: 'C', poza: 'gandeste', t: 'Cum verific dacă e bine?' },
  { c: 'B', poza: 'arata', t: 'Facem proba prin adunare: rezultatul plus numărul scăzut. Trebuie să iasă numărul de la început.', s: { obiecte: [], creta: ['352 − 127 = 225', '225 + 127 = ?'], cretaY: 120 } },
  { c: 'B', q: { text: '225 + 127 = ?', rostit: 'Două sute douăzeci și cinci plus o sută douăzeci și șapte. Cât fac?', var: [352, 342, 452], corect: 352, bine: 'Perfect! Am obținut trei sute cincizeci și doi, numărul de la început. Scăderea e corectă.', rau: 'Cinci plus șapte fac doisprezece: scriem doi și mutăm o zece. Apoi cinci zeci și trei sute: trei sute cincizeci și doi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum altă scădere: patru sute optsprezece minus două sute cincizeci și trei.', s: { obiecte: coloana(418, 253), creta: ['418 − 253 = ?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'La unități: opt minus trei egal cinci. La zeci avem doar o zece și trebuie să luăm cinci. Prea puține!', s: { obiecte: coloana(418, 253, { r: { u: 5 }, lum: 'z' }) } },
  { c: 'B', poza: 'arata', t: 'Desfacem o sută în zece zeci. Patru sute devin trei sute, iar o zece devine unsprezece zeci.', s: { obiecte: [...coloana(418, 253, { ...B1, r: { u: 5 } }), ...pasi(['Desfacem 1 sută:', '4 sute → 3 sute', '1 zece → 11 zeci'])] } },
  { c: 'B', q: { text: '11 − 5 = ?', rostit: 'Unsprezece minus cinci. Cât fac?', var: [6, 5, 7], corect: 6, bine: 'Bravo! Scriem șase la zeci. La sute: trei minus doi egal unu.', rau: 'Din unsprezece luăm unu și ajungem la zece, apoi încă patru: rămân șase.' }, s: { obiecte: coloana(418, 253, { ...B1, r: { u: 5 }, lum: 'z' }) } },
  { c: 'C', poza: 'bucuros', t: 'Patru sute optsprezece minus două sute cincizeci și trei egal o sută șaizeci și cinci!', s: { obiecte: coloana(418, 253, { ...B1, r: { u: 5, z: 6, s: 1 } }), creta: ['!418 − 253 = 165'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}: cinci sute douăzeci și trei minus o sută șaizeci și opt. Aici desfacem de două ori!', s: { obiecte: coloana(523, 168), creta: ['523 − 168 = ?'] } },
  { c: 'B', q: { text: '13 − 8 = ?', rostit: 'La unități, din trei nu putem lua opt. Desfacem o zece: treisprezece minus opt. Cât fac?', var: [5, 6, 4], corect: 5, bine: 'Bravo! Scriem cinci. La zeci a rămas o singură zece.', rau: 'Din treisprezece luăm trei și ajungem la zece, apoi încă cinci: rămân cinci.' }, s: { obiecte: coloana(523, 168, { sus: { z: 1, u: 13 }, tai: ['z', 'u'], lum: 'u' }) } },
  { c: 'B', q: { text: '11 − 6 = ?', rostit: 'La zeci, din unu nu putem lua șase. Desfacem o sută: unsprezece minus șase. Cât fac?', var: [5, 4, 6], corect: 5, bine: 'Corect! Scriem cinci la zeci. La sute au rămas patru.', rau: 'Din unsprezece luăm unu și ajungem la zece, apoi încă cinci: rămân cinci.' }, s: { obiecte: coloana(523, 168, { sus: { s: 4, z: 11, u: 13 }, tai: ['s', 'z', 'u'], r: { u: 5 }, lum: 'z' }) } },
  { c: 'B', q: { text: '4 − 1 = ?', rostit: 'Sutele: sus au rămas patru. Patru minus unu. Cât fac?', var: [3, 4, 2], corect: 3, bine: 'Super! Trei sute.', rau: 'După ce am desfăcut o sută, sus sunt patru sute. Patru minus unu egal trei.' }, s: { obiecte: coloana(523, 168, { sus: { s: 4, z: 11, u: 13 }, tai: ['s', 'z', 'u'], r: { u: 5, z: 5 }, lum: 's' }) } },
  { c: 'C', poza: 'bucuros', t: 'Cinci sute douăzeci și trei minus o sută șaizeci și opt egal trei sute cincizeci și cinci!', s: { obiecte: coloana(523, 168, { sus: { s: 4, z: 11, u: 13 }, tai: ['s', 'z', 'u'], r: { u: 5, z: 5, s: 3 } }), creta: ['!523 − 168 = 355'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scădem în coloană numerele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Scăderea până la 1000', randuri: ['Începem cu unitățile, apoi zecile, apoi sutele.', 'Sus sunt prea puține? Desfacem o zece sau o sută.', 'Facem proba prin adunare: 225 + 127 = 352.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Începe cu unitățile. Dacă sus sunt prea puține, desfă o zece sau o sută. Dacă la zeci e zero, desfă întâi o sută în zece zeci.' });
  return [
    e('342 − 118 = ?', 'Trei sute patruzeci și doi minus o sută optsprezece. Cât fac?', 224, [234, 226]),
    e('536 − 271 = ?', 'Cinci sute treizeci și șase minus două sute șaptezeci și unu. Cât fac?', 265, [365, 345]),
    e('724 − 359 = ?', 'Șapte sute douăzeci și patru minus trei sute cincizeci și nouă. Cât fac?', 365, [435, 375]),
    e('403 − 158 = ?', 'Patru sute trei minus o sută cincizeci și opt. Cât fac?', 245, [355, 255]),
    e('600 − 245 = ?', 'Șase sute minus două sute patruzeci și cinci. Cât fac?', 355, [445, 365]),
    e('💰 500 − 275 = ?', 'Ai cinci sute de lei și cumperi o bicicletă de două sute șaptezeci și cinci de lei. Câți lei îți rămân?', 225, [325, 235]),
  ];
}
