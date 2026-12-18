// Matematică și explorarea mediului, clasa a II-a: Adunarea până la 1000, fără trecere peste ordin, în scris (în coloană: U sub U, Z sub Z, S sub S). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-adunare-1000-fara', titlu: 'Adunăm până la 1000, în coloană', icon: '➕', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-adunare-0-1000-fara'] };
export const CAPITOLE = ['Pornim', 'Sute, zeci, unități', 'În coloană', 'Atenție la locuri', 'Regula'];

// un număr pe un rând: sutele (cartonașe mari, albastre „100”), zecile („10”) și unitățile (bile galbene)
const pachete = (p, n, y) => {
  const s = Math.floor(n / 100), z = Math.floor(n / 10) % 10, u = n % 10;
  return [
    ...Array.from({ length: s }, (_, i) => ({ k: `${p}s${i}`, w: '100', box: true, bg: '#93c5fd', m: 26, x: 78 + i * 84, y })),
    ...Array.from({ length: z }, (_, i) => ({ k: `${p}z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 24, x: 69 + s * 84 + i * 62, y })),
    ...Array.from({ length: u }, (_, i) => ({ k: `${p}u${i}`, e: '🟡', m: 30, x: 58 + s * 84 + z * 62 + i * 42, y })),
  ];
};
// adunarea în coloană: S = sutele, Z = zecile, U = unitățile, aliniate pe aceleași coloane.
// `scrise` = câte cifre ale rezultatului sunt deja scrise, de la dreapta (0, 1 = unitățile, 2 = și zecile, 3 = tot); `lum` = coloana luminată
const XS = 230, XZ = 310, XU = 390;
const cifra = (k, w, x, y, lum) => ({ k, w, box: true, m: 40, x, y, bg: lum ? '#fde68a' : '#fffbea', lumina: lum });
const coloana = (a, b, scrise = 0, lum = null) => {
  const r = [['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 30, c: '#fde68a', x, y: 30 }));
  const loc = [['s', 100, XS], ['z', 10, XZ], ['u', 1, XU]];
  for (const [p, n, y] of [['a', a, 90], ['b', b, 160]])
    for (const [col, o, x] of loc) if (n >= o || o === 1) r.push(cifra(`${p}${col}`, String(Math.floor(n / o) % 10), x, y, lum === col));
  r.push({ k: 'semn', w: '+', m: 48, c: '#fff', x: XS - 85, y: 155 }, { k: 'linie', w: '—————————', m: 30, c: '#fff', x: XZ, y: 205 });
  const t = a + b;
  loc.forEach(([col, o, x], i) => {
    if (t < o && o > 1) return;
    r.push({ ...cifra(`r${col}`, scrise > 2 - i ? String(Math.floor(t / o) % 10) : '?', x, 260, lum === col), bg: '#bbf7d0' });
  });
  return r;
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm numere cu trei cifre. Le scriem în coloană, ca la numerele până la o sută, dar adăugăm și sutele.' },
  { c: 'C', poza: 'gandeste', t: 'La bibliotecă erau două sute patruzeci și trei de cărți. Au mai venit o sută douăzeci și cinci. Câte cărți sunt acum?', s: { obiecte: [], creta: ['243 + 125 = ?'], cretaY: 150 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Desenăm numerele. Două sute patruzeci și trei: două sute, patru zeci, trei unități. O sută douăzeci și cinci: o sută, două zeci, cinci unități.', s: { obiecte: [...pachete('a', 243, 70), ...pachete('b', 125, 150)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unitățile: trei plus cinci fac opt. Zecile: patru zeci plus două zeci fac șase zeci. Sutele: două sute plus o sută fac trei sute. Sunt trei sute șaizeci și opt de cărți!', s: { creta: ['3 + 5 = 8 unități', '4 + 2 = 6 zeci', '2 + 1 = 3 sute', '!243 + 125 = 368'], cretaY: 200 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scriem în coloană: sutele sub sute, zecile sub zeci, unitățile sub unități. Deasupra punem literele S, Z și U.', s: { obiecte: coloana(243, 125), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem mereu cu unitățile: trei plus cinci fac opt. Scriem opt sub unități.', s: { obiecte: coloana(243, 125, 1, 'u') } },
  { c: 'B', poza: 'arata', t: 'Apoi zecile: patru plus doi fac șase. Scriem șase sub zeci.', s: { obiecte: coloana(243, 125, 2, 'z') } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, sutele: doi plus unu fac trei. Suma este trei sute șaizeci și opt.', s: { obiecte: coloana(243, 125, 3, 's') } },
  { c: 'B', q: { text: '512 + 274: cât fac zecile?', rostit: 'Cinci sute doisprezece plus două sute șaptezeci și patru. Unitățile fac șase. Acum zecile: unu plus șapte fac cât?', var: [8, 6, 9], corect: 8, bine: 'Bravo! Unu plus șapte fac opt. Scriem opt sub zeci.', rau: 'Zecile sunt unu și șapte. Unu plus șapte fac opt.' }, s: { obiecte: coloana(512, 274, 1, 'z') } },
  { c: 'B', q: { text: '512 + 274 = ?', rostit: 'La sfârșit, sutele: cinci plus doi. Ce rezultat obținem?', var: [786, 776, 796], corect: 786, bine: 'Perfect! Cinci plus doi fac șapte. Suma este șapte sute optzeci și șase.', rau: 'Unitățile: șase. Zecile: opt. Sutele: cinci plus doi fac șapte. Șapte sute optzeci și șase.' }, s: { obiecte: coloana(512, 274, 2, 's') } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă al doilea număr are doar două cifre? Patru sute cinci plus treizeci și doi?', s: { obiecte: coloana(405, 32) } },
  { c: 'B', poza: 'arata', t: 'Îl scriem cu unitățile sub unități și zecile sub zeci. Cinci plus doi fac șapte, zero plus trei fac trei, iar cele patru sute coboară neschimbate: patru sute treizeci și șapte.', s: { obiecte: coloana(405, 32, 3, 'u') } },
  { c: 'B', q: { text: '630 + 150 = ?', rostit: 'Șase sute treizeci plus o sută cincizeci. Cât fac?', var: [780, 680, 790], corect: 780, bine: 'Corect! Zero plus zero fac zero, trei plus cinci fac opt, șase plus unu fac șapte. Șapte sute optzeci.', rau: 'Unitățile: zero. Zecile: trei plus cinci fac opt. Sutele: șase plus unu fac șapte. Șapte sute optzeci.' }, s: { obiecte: coloana(630, 150) } },
  { c: 'B', q: { text: '321 + 6 = ?', rostit: 'Trei sute douăzeci și unu plus șase. Cât fac?', var: [327, 921, 381], corect: 327, bine: 'Bravo! Șase are doar unități: unu plus șase fac șapte. Trei sute douăzeci și șapte.', rau: 'Șase se scrie sub unități, nu sub sute. Unu plus șase fac șapte: trei sute douăzeci și șapte.' }, s: { obiecte: coloana(321, 6) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Fiecare cifră la locul ei, și încep cu unitățile.', s: { obiecte: coloana(321, 6, 3) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm în coloană.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea în coloană', randuri: ['Unitățile sub unități, zecile sub zeci, sutele sub sute.', 'Adunăm întâi unitățile, apoi zecile, apoi sutele.', '243 + 125 = 368'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Scrie fiecare cifră la locul ei. Adună întâi unitățile, apoi zecile, apoi sutele.' });
  return [
    e('234 + 152 = ?', 'Două sute treizeci și patru plus o sută cincizeci și doi. Cât fac?', 386, [376, 486]),
    e('501 + 47 = ?', 'Cinci sute unu plus patruzeci și șapte. Cât fac?', 548, [971, 538]),
    e('710 + 260 = ?', 'Șapte sute zece plus două sute șaizeci. Cât fac?', 970, [960, 870]),
    e('423 + 314 = ?', 'Patru sute douăzeci și trei plus trei sute paisprezece. Cât fac?', 737, [727, 637]),
    e('806 + 3 = ?', 'Opt sute șase plus trei. Cât fac?', 809, [836, 839]),
    e('152 + 615 = ?', 'O sută cincizeci și doi plus șase sute cincisprezece. Cât fac?', 767, [757, 777]),
  ];
}
