// Matematică, clasa a III-a: Adunarea și scăderea în concentrul 0 – 1000, fără și cu trecere peste ordin (calcul în minte: completăm la sută, rotunjim și corectăm; în coloană: desfacem o sută când lipsesc zecile; proba; probleme). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-adunare-scadere-1000', titlu: 'Adunăm și scădem până la 1000: trucuri și coloană', icon: '🔁', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-adunare-scadere-0-1000'] };
export const CAPITOLE = ['Pornim', 'În minte', 'În coloană', 'Probleme', 'Regula'];

// calculul în coloană, cu sute (S), zeci (Z) și unități (U)
// sus = cifrele noi, scrise mic deasupra; tai = cifrele de sus tăiate; r = cifrele rezultatului; lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const X = { s: 120, z: 180, u: 240 };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 52, x, y, ...alt });
const cifre = (n) => ({ s: Math.floor(n / 100), z: Math.floor(n / 10) % 10, u: n % 10 });
const coloana = (a, b, semn, { sus = {}, tai = [], r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    { k: 'hs', w: 'S', m: 24, c: '#f9a8d4', x: X.s, y: 24 },
    { k: 'hz', w: 'Z', m: 24, c: '#93c5fd', x: X.z, y: 24 },
    { k: 'hu', w: 'U', m: 24, c: '#fde68a', x: X.u, y: 24 },
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 30, c: '#fbbf24', x: X[p] + (String(v).length > 1 ? 6 : 0), y: 60 })),
    ...['s', 'z', 'u'].map((p) => cif(`a${p}`, A[p], X[p], 100, { tai: tai.includes(p), lumina: lum === p })),
    cif('semn', semn, 65, 160),
    ...['s', 'z', 'u'].map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 230, h: 6, x: 165, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 22, x: 455, y: 80 + i * 60 }));
const D = { sus: { s: 4, z: 9, u: 13 }, tai: ['s', 'z', 'u'] }; // 503: desfacem o sută, apoi o zece

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Înainte de numerele cu patru cifre, ne încălzim cu adunări și scăderi până la o mie. Azi învățăm și câteva trucuri de calcul în minte.' },
  { c: 'C', poza: 'gandeste', t: 'Le-am făcut în clasa a doua, în coloană. Există și o cale mai rapidă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uneori, da! Trei sute cincizeci și șase plus două sute: se schimbă doar sutele. Trei sute plus două sute fac cinci sute, deci rezultatul este cinci sute cincizeci și șase.', s: { creta: ['356 + 200 = ?', '!356 + 200 = 556'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Patru sute șaptezeci plus două sute cincizeci: întâi completăm până la o sută întreagă. Patru sute șaptezeci plus treizeci fac cinci sute. Apoi mai adăugăm două sute douăzeci și ajungem la șapte sute douăzeci.', s: { creta: ['470 + 250 = ?', '470 + 30 = 500', '500 + 220 = 720'] } },
  { c: 'B', q: { text: '380 + 140 = ?', rostit: 'Trei sute optzeci plus o sută patruzeci. Cât fac?', var: [520, 420, 510], corect: 520, bine: 'Bravo! Trei sute optzeci plus douăzeci fac patru sute, apoi încă o sută douăzeci: cinci sute douăzeci.', rau: 'Completăm la sută: trei sute optzeci plus douăzeci fac patru sute. Mai rămân o sută douăzeci: cinci sute douăzeci.' }, s: { creta: ['380 + 140 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Alt truc: rotunjim și apoi corectăm. Două sute nouăzeci și nouă e aproape trei sute. Trei sute plus o sută patruzeci și șase fac patru sute patruzeci și șase. Am pus unu în plus, așa că îl scoatem: patru sute patruzeci și cinci.', s: { creta: ['299 + 146 = ?', '300 + 146 = 446', '!446 − 1 = 445'], cretaY: 120 } },
  { c: 'B', q: { text: '820 − 290 = ?', rostit: 'Opt sute douăzeci minus două sute nouăzeci. Scădem trei sute, apoi dăm zece înapoi. Cât fac?', var: [530, 510, 630], corect: 530, bine: 'Corect! Opt sute douăzeci minus trei sute fac cinci sute douăzeci. Am scăzut cu zece prea mult, așa că le adăugăm: cinci sute treizeci.', rau: 'Scădem trei sute: cinci sute douăzeci. Am luat cu zece mai mult, deci adăugăm zece: cinci sute treizeci.' }, s: { creta: ['820 − 290 = ?', '820 − 300 = 520', '520 + 10 = ?'], cretaY: 120 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când numerele sunt mai încâlcite, lucrăm în coloană. Cinci sute trei minus două sute șaptezeci și opt. La unități, din trei nu putem lua opt, iar la zeci avem zero!', s: { obiecte: coloana(503, 278, '−', { lum: 'z' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci desfacem o sută. Cinci sute devin patru sute, iar la zeci apar zece zeci. Din ele luăm o zece pentru unități: rămân nouă zeci, iar unitățile devin treisprezece.', s: { obiecte: [...coloana(503, 278, '−', D), ...pasi(['Desfacem 1 sută:', '5 sute → 4 sute', '0 zeci → 10 zeci', '10 zeci → 9 zeci', '3 unități → 13'])] } },
  { c: 'B', q: { text: '13 − 8 = ?', rostit: 'Unitățile: treisprezece minus opt. Cât fac?', var: [5, 6, 4], corect: 5, bine: 'Bravo! Scriem cinci la unități.', rau: 'Din treisprezece luăm trei și ajungem la zece, apoi încă cinci: rămân cinci.' }, s: { obiecte: coloana(503, 278, '−', { ...D, lum: 'u' }) } },
  { c: 'B', poza: 'arata', t: 'La zeci: nouă minus șapte egal doi. La sute: patru minus doi egal doi. Rezultatul este două sute douăzeci și cinci.', s: { obiecte: [...coloana(503, 278, '−', { ...D, r: { u: 5, z: 2, s: 2 } }), ...pasi(['Unități: 13 − 8 = 5', 'Zeci: 9 − 7 = 2', 'Sute: 4 − 2 = 2'])], creta: ['!503 − 278 = 225'], cretaY: 300 } },
  { c: 'B', poza: 'bucuros', t: 'Facem proba prin adunare: două sute douăzeci și cinci plus două sute șaptezeci și opt egal cinci sute trei. Este corect!', s: { obiecte: [], creta: ['503 − 278 = 225', '!225 + 278 = 503 ✔'], cretaY: 140 } },
  { c: 'B', q: { text: '568 + 432 = ?', rostit: 'Cinci sute șaizeci și opt plus patru sute treizeci și doi. Cât fac?', var: [1000, 990, 900], corect: 1000, bine: 'Perfect! Unitățile fac zece, zecile fac zece, sutele fac zece. Zece sute înseamnă o mie!', rau: 'Opt plus doi fac zece: scriem zero și mutăm unu. La fel la zeci și la sute. Rezultatul este o mie.' }, s: { obiecte: coloana(568, 432, '+'), creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum o problemă. Într-o livadă sunt șase sute patruzeci și cinci de meri și două sute șaptezeci și opt de peri.', s: { obiecte: [{ k: 'm', e: '🍎', l: '645 meri', m: 90, x: 200, y: 140 }, { k: 'p', e: '🍐', l: '278 peri', m: 90, x: 424, y: 140 }], creta: [] } },
  { c: 'B', q: { text: 'Câți pomi sunt în total?', rostit: 'Câți pomi sunt în total în livadă?', var: [923, 823, 913], corect: 923, bine: 'Bravo! Șase sute patruzeci și cinci plus două sute șaptezeci și opt egal nouă sute douăzeci și trei de pomi.', rau: 'Adunăm: cinci plus opt fac treisprezece, scriem trei și mutăm unu. La zeci, unu plus patru plus șapte fac doisprezece. La sute, unu plus șase plus doi fac nouă. Nouă sute douăzeci și trei.' }, s: { creta: ['645 + 278 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: 'Cu câți meri sunt mai mulți decât peri?', rostit: 'Cu câți meri sunt mai mulți decât peri?', var: [367, 433, 377], corect: 367, bine: 'Corect! Ca să aflăm cu cât este mai mare un număr, scădem: șase sute patruzeci și cinci minus două sute șaptezeci și opt egal trei sute șaizeci și șapte.', rau: 'Întrebarea cu câți mai mulți înseamnă scădere. Șase sute patruzeci și cinci minus două sute șaptezeci și opt fac trei sute șaizeci și șapte.' }, s: { creta: ['!645 + 278 = 923', '645 − 278 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Calculez în minte când pot și în coloană când numerele sunt grele. La sfârșit fac proba.', s: { creta: ['!645 + 278 = 923', '!645 − 278 = 367'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucurile de azi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunăm și scădem până la 1000', randuri: ['În minte, completăm la sută: 470 + 30 = 500.', 'Rotunjim și corectăm: 299 + 146 = 300 + 146 − 1.', 'În coloană, când la zeci e zero, desfacem o sută.', 'Facem proba: 225 + 278 = 503.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Completează la sută sau rotunjește și corectează. În coloană, începe cu unitățile și desfă o sută când e nevoie.' });
  return [
    e('450 + 380 = ?', 'Patru sute cincizeci plus trei sute optzeci. Cât fac?', 830, [730, 820]),
    e('399 + 215 = ?', 'Trei sute nouăzeci și nouă plus două sute cincisprezece. Cât fac?', 614, [615, 514]),
    e('700 − 245 = ?', 'Șapte sute minus două sute patruzeci și cinci. Cât fac?', 455, [545, 465]),
    e('604 − 387 = ?', 'Șase sute patru minus trei sute optzeci și șapte. Cât fac?', 217, [327, 283]),
    e('275 + 725 = ?', 'Două sute șaptezeci și cinci plus șapte sute douăzeci și cinci. Cât fac?', 1000, [900, 990]),
    e('📖 O carte are 312 pagini. Am citit 145. Câte mai sunt?', 'O carte are trei sute douăsprezece pagini. Am citit o sută patruzeci și cinci. Câte pagini mai am de citit?', 167, [177, 457]),
  ];
}
