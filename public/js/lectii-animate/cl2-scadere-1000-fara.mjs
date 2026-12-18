// Matematică și explorarea mediului, clasa a II-a: Scăderea până la 1000, fără trecere peste ordin, în scris (în coloană: U sub U, Z sub Z, S sub S); proba prin adunare. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-scadere-1000-fara', titlu: 'Scădem până la 1000, în coloană', icon: '➖', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-scadere-0-1000-fara'] };
export const CAPITOLE = ['Pornim', 'În coloană', 'Atenție la locuri', 'Proba', 'Regula'];

// descăzutul desenat: sutele („100”) sus, zecile („10”) la mijloc, unitățile (bile) jos; cele luate sunt tăiate
const sir = (p, cate, pas, o, y, tai) => Array.from({ length: cate }, (_, i) => ({ k: `${p}${i}`, ...o, x: Math.round(312 + (i - (cate - 1) / 2) * pas), y, tai: i >= cate - tai }));
const desen = (n, luate = 0) => [
  ...sir('s', Math.floor(n / 100), 84, { w: '100', box: true, bg: '#93c5fd', m: 26 }, 50, Math.floor(luate / 100)),
  ...sir('z', Math.floor(n / 10) % 10, 62, { w: '10', box: true, bg: '#bfdbfe', m: 24 }, 120, Math.floor(luate / 10) % 10),
  ...sir('u', n % 10, 46, { e: '🟡', m: 30 }, 185, luate % 10),
];
// operația în coloană: S = sutele, Z = zecile, U = unitățile, aliniate pe aceleași coloane.
// `scrise` = câte cifre ale rezultatului sunt deja scrise, de la dreapta (0, 1 = unitățile, 2 = și zecile, 3 = tot); `lum` = coloana luminată
const XS = 230, XZ = 310, XU = 390;
const cifra = (k, w, x, y, lum) => ({ k, w, box: true, m: 40, x, y, bg: lum ? '#fde68a' : '#fffbea', lumina: lum });
const coloana = (a, b, semn = '−', scrise = 0, lum = null) => {
  const r = [['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 30, c: '#fde68a', x, y: 30 }));
  const loc = [['s', 100, XS], ['z', 10, XZ], ['u', 1, XU]];
  for (const [p, n, y] of [['a', a, 90], ['b', b, 160]])
    for (const [col, o, x] of loc) if (n >= o || o === 1) r.push(cifra(`${p}${col}`, String(Math.floor(n / o) % 10), x, y, lum === col));
  r.push({ k: 'semn', w: semn, m: 48, c: '#fff', x: XS - 85, y: 155 }, { k: 'linie', w: '—————————', m: 30, c: '#fff', x: XZ, y: 205 });
  const t = semn === '+' ? a + b : a - b;
  loc.forEach(([col, o, x], i) => {
    if (t < o && o > 1) return;
    r.push({ ...cifra(`r${col}`, scrise > 2 - i ? String(Math.floor(t / o) % 10) : '?', x, 260, lum === col), bg: '#bbf7d0' });
  });
  return r;
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi scădem numere cu trei cifre, în coloană. La final, verificăm rezultatul cu proba.' },
  { c: 'C', poza: 'gandeste', t: 'Puzzle-ul meu are cinci sute optzeci și șase de piese. Am așezat deja două sute patruzeci și trei. Câte piese mai am de pus?', s: { obiecte: [], creta: ['586 − 243 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Desenăm cinci sute optzeci și șase. Luăm trei unități din șase, patru zeci din opt și două sute din cinci.', s: { obiecte: desen(586, 243), creta: ['586 − 243 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Rămân trei sute, patru zeci și trei unități. Mai ai de pus trei sute patruzeci și trei de piese!', s: { creta: ['6 − 3 = 3 unități', '8 − 4 = 4 zeci', '5 − 2 = 3 sute', '!586 − 243 = 343'], cretaY: 225 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum scriem în coloană: descăzutul sus, scăzătorul dedesubt. Sutele sub sute, zecile sub zeci, unitățile sub unități.', s: { obiecte: coloana(586, 243), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem cu unitățile: șase minus trei fac trei. Apoi zecile: opt minus patru fac patru.', s: { obiecte: coloana(586, 243, '−', 2, 'z') } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, sutele: cinci minus doi fac trei. Diferența este trei sute patruzeci și trei.', s: { obiecte: coloana(586, 243, '−', 3, 's') } },
  { c: 'B', q: { text: '897 − 352: cât fac unitățile?', rostit: 'Opt sute nouăzeci și șapte minus trei sute cincizeci și doi. Începem cu unitățile: șapte minus doi fac cât?', var: [5, 9, 4], corect: 5, bine: 'Bravo! Șapte minus doi fac cinci. Scriem cinci sub unități.', rau: 'Unitățile sunt șapte și doi. Șapte minus doi fac cinci.' }, s: { obiecte: coloana(897, 352, '−', 0, 'u') } },
  { c: 'B', q: { text: '897 − 352 = ?', rostit: 'Acum zecile: nouă minus cinci, apoi sutele: opt minus trei. Ce rezultat obținem?', var: [545, 445, 554], corect: 545, bine: 'Perfect! Nouă minus cinci fac patru, opt minus trei fac cinci. Diferența este cinci sute patruzeci și cinci.', rau: 'Unitățile: cinci. Zecile: nouă minus cinci fac patru. Sutele: opt minus trei fac cinci. Cinci sute patruzeci și cinci.' }, s: { obiecte: coloana(897, 352, '−', 1, 'z') } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă scad un număr cu două cifre? Șapte sute șaizeci și opt minus patruzeci și cinci?', s: { obiecte: coloana(768, 45) } },
  { c: 'B', poza: 'arata', t: 'Patruzeci și cinci îl scriem sub zeci și unități. Opt minus cinci fac trei, șase minus patru fac doi, iar cele șapte sute coboară neschimbate: șapte sute douăzeci și trei.', s: { obiecte: coloana(768, 45, '−', 3, 'u') } },
  { c: 'B', q: { text: '975 − 305 = ?', rostit: 'Nouă sute șaptezeci și cinci minus trei sute cinci. Cât fac?', var: [670, 672, 925], corect: 670, bine: 'Bravo! Cinci minus cinci fac zero, șapte minus zero fac șapte, nouă minus trei fac șase. Șase sute șaptezeci.', rau: 'Unitățile: cinci minus cinci fac zero. Zecile: șapte minus zero fac șapte. Sutele: nouă minus trei fac șase. Șase sute șaptezeci.' }, s: { obiecte: coloana(975, 305) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum știm că am scăzut corect? Facem proba prin adunare: diferența plus scăzătorul trebuie să dea descăzutul.', s: { obiecte: [], creta: ['586 − 243 = 343', '!Proba: 343 + 243 = 586'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Trei sute patruzeci și trei plus două sute patruzeci și trei fac cinci sute optzeci și șase. Exact numărul de la care am pornit!', s: { obiecte: coloana(343, 243, '+', 3), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Super! Dacă proba iese bine, știu că am lucrat corect.' },
  { c: 'B', q: { text: '658 − 420 = 238. Proba: 238 + 420 = ?', rostit: 'Facem proba pentru șase sute cincizeci și opt minus patru sute douăzeci. Două sute treizeci și opt plus patru sute douăzeci fac cât?', var: [658, 238, 420], corect: 658, bine: 'Corect! Ne întoarcem la descăzut: șase sute cincizeci și opt. Scăderea este bună.', rau: 'Opt plus zero fac opt, trei plus doi fac cinci, doi plus patru fac șase: șase sute cincizeci și opt, adică descăzutul.' }, s: { obiecte: coloana(238, 420, '+') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scădem în coloană și cum facem proba.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Scăderea în coloană', randuri: ['Sutele sub sute, zecile sub zeci, unitățile sub unități.', 'Scădem întâi unitățile, apoi zecile, apoi sutele.', 'Proba: 343 + 243 = 586.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Scrie fiecare cifră la locul ei. Scade întâi unitățile, apoi zecile, apoi sutele.' });
  return [
    e('587 − 234 = ?', 'Cinci sute optzeci și șapte minus două sute treizeci și patru. Cât fac?', 353, [343, 363]),
    e('469 − 7 = ?', 'Patru sute șaizeci și nouă minus șapte. Cât fac?', 462, [399, 452]),
    e('950 − 420 = ?', 'Nouă sute cincizeci minus patru sute douăzeci. Cât fac?', 530, [520, 630]),
    e('796 − 54 = ?', 'Șapte sute nouăzeci și șase minus cincizeci și patru. Cât fac?', 742, [256, 732]),
    e('688 − 688 = ?', 'Șase sute optzeci și opt minus șase sute optzeci și opt. Cât fac?', 0, [688, 100]),
    e('556 − 241 = 315. Proba: 315 + 241 = ?', 'Facem proba pentru cinci sute cincizeci și șase minus două sute patruzeci și unu. Trei sute cincisprezece plus două sute patruzeci și unu fac cât?', 556, [315, 241]),
  ];
}
