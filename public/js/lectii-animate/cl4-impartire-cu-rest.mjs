// Matematică, clasa a IV-a: Împărțirea cu rest: ce rămâne neîmpărțit (scădere repetată, tabla înmulțirii), cei patru termeni,
// restul mai mic decât împărțitorul, împărțirea cu rest scrisă, ca în caiet, și proba: câtul ori împărțitorul, plus restul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-cu-rest', titlu: 'Împărțirea cu rest și proba împărțirii', icon: '🧁', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-cu-rest'] };
export const CAPITOLE = ['Pornim', 'Restul', 'În scris', 'Proba', 'Regula'];

// împărțirea scrisă, ca în caiet: deîmpărțitul și împărțitorul sus, iar dedesubt scăderile, pas cu pas.
// `pasi` = câți pași arătăm (câtul crește odată cu ei); la sfârșit, restul e verde.
const FONT = 'font-family="DejaVu Sans Mono,Courier New,monospace" font-weight="700"';
const scris = (D, d, pasi = 99, { k = 'scris', x = null, y = null } = {}) => {
  const cif = String(D).split('').map(Number), n = cif.length;
  let i = 0, cur = cif[0];
  while (cur < d && i < n - 1) cur = cur * 10 + cif[++i];
  const et = [];
  for (;;) {
    const q = Math.floor(cur / d), e = { cur, p: q * d, r: cur - q * d, i, cat: String(q) };
    et.push(e);
    if (i === n - 1) break;
    let j = i + 1, nx = e.r * 10 + cif[j];
    while (nx < d && j < n - 1) { e.cat += '0'; nx = nx * 10 + cif[++j]; }
    if (nx < d) { e.cat += '0'; e.rest = nx; e.j = j; break; }
    e.j = j; e.nx = nx; cur = nx; i = j;
  }
  const arat = et.slice(0, pasi), gata = arat.length === et.length;
  const CW = 26, RH = 42, X0 = 34, cx = (c) => X0 + c * CW + CW / 2;
  const H = (1 + 2 * arat.length) * RH + 14, W = X0 + n * CW + 22 + `: ${d} = ${et.map((e) => e.cat).join('')}`.length * 21;
  const T = (txt, c, yy, fill) => String(txt).split('').map((ch, m, a) => `<text x="${cx(c - a.length + 1 + m)}" y="${yy}" font-size="34" ${FONT} fill="${fill}" text-anchor="middle">${ch}</text>`).join('');
  let s = T(D, n - 1, RH - 6, '#fff') + `<text x="${X0 + n * CW + 10}" y="${RH - 6}" font-size="34" ${FONT} fill="#fde68a">: ${d} = ${arat.map((e) => e.cat).join('')}</text>`;
  arat.forEach((e, m) => {
    const col = m === arat.length - 1 ? '#fde68a' : '#fff', y1 = RH * (2 + 2 * m) - 6, y2 = y1 + RH, lat = Math.max(String(e.p).length, String(e.cur).length);
    s += T(e.p, e.i, y1, col) + `<text x="${cx(e.i - lat)}" y="${y1}" font-size="34" ${FONT} fill="${col}" text-anchor="middle">−</text>`;
    s += `<rect x="${cx(e.i - lat) - CW / 2}" y="${y1 + 9}" width="${(lat + 1) * CW}" height="3" rx="1.5" fill="${col}"/>`;
    const fin = e.nx == null;
    s += T(fin ? (e.rest ?? e.r) : e.nx, fin ? (e.j ?? e.i) : e.j, y2, fin && gata ? '#86efac' : col);
    if (fin && gata) s += `<text x="${X0 + n * CW + 10}" y="${y2}" font-size="24" font-family="Arial,sans-serif" font-weight="700" fill="#86efac">← restul</text>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${s}</svg>`;
  return { k, img: `data:image/svg+xml,${encodeURIComponent(svg)}`, m: W, h: H, x: x ?? Math.round(6 + W / 2), y: y ?? Math.round(8 + H / 2) };
};
// o casetă cu explicația, în dreapta împărțirii scrise
const nota = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fffbea', m: 22, x: 470, y, ...alt });

// 17 brioșe, în grupe de câte cinci: trei cutii pline și două brioșe rămase afară
const BRIOSE = Array.from({ length: 17 }, (_, i) => ({ k: `b${i}`, e: '🧁', m: 28, x: 34 + i * 30 + Math.floor(i / 5) * 18, y: 70 }));
const CUTII = [0, 1, 2].map((g) => ({ k: `cut${g}`, e: '📦', l: `cutia ${g + 1}`, m: 40, x: 34 + (5 * g + 2) * 30 + g * 18, y: 135 }));
const brioseInCutii = [...BRIOSE.map((o, i) => (i >= 15 ? { ...o, lumina: true } : o)), ...CUTII, { k: 'afara', w: 'rămân', box: true, bg: '#fde68a', m: 20, x: 553, y: 135 }];

// termenii: 17 : 5 = 3 rest 2
const TERMENI = [
  { k: 'td', w: '17', m: 52, x: 80, y: 100 }, { k: 'top', w: ':', m: 52, x: 150, y: 100 }, { k: 'ti', w: '5', m: 52, x: 210, y: 100 },
  { k: 'teg', w: '=', m: 52, x: 270, y: 100 }, { k: 'tc', w: '3', m: 52, x: 330, y: 100, c: '#86efac' },
  { k: 'trest', w: 'rest', m: 40, x: 425, y: 100 }, { k: 'tr', w: '2', m: 52, x: 520, y: 100, c: '#fca5a5' },
  { k: 'ld', w: 'deîmpărțitul', box: true, bg: '#fde68a', m: 20, x: 80, y: 180 },
  { k: 'li', w: 'împărțitorul', box: true, bg: '#bfdbfe', m: 20, x: 210, y: 235 },
  { k: 'lc', w: 'câtul', box: true, bg: '#bbf7d0', m: 20, x: 330, y: 180 },
  { k: 'lr', w: 'restul', box: true, bg: '#fecaca', m: 20, x: 520, y: 235 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm ce facem când o împărțire nu iese exact. Ce rămâne se numește rest, iar la sfârșit verificăm totul cu proba.' },
  { c: 'C', poza: 'gandeste', t: 'Avem șaptesprezece brioșe și le punem în cutii de câte cinci. Dar nu ies cutii pline pentru toate!', s: { obiecte: BRIOSE } },
  { c: 'B', poza: 'arata', t: 'Hai să vedem. Umplem trei cutii, câte cinci brioșe în fiecare. Două brioșe rămân afară: ele nu mai ajung pentru o cutie întreagă.', s: { obiecte: brioseInCutii } },
  { c: 'B', poza: 'arata', t: 'Scriem așa: șaptesprezece împărțit la cinci egal trei, rest doi. Trei este numărul cutiilor pline. Doi este restul: ce a rămas neîmpărțit.', s: { creta: ['!17 : 5 = 3 rest 2'], cretaY: 210 } },

  // Restul
  { cap: 1, c: 'B', poza: 'arata', t: 'O împărțire cu rest are patru termeni. Șaptesprezece este deîmpărțitul, cinci este împărțitorul, trei este câtul, iar doi este restul.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Restul îl găsim și prin scădere repetată. Din șaptesprezece scădem cinci de trei ori și rămâne doi. Doi este mai mic decât cinci, deci ne oprim.', s: { obiecte: [], creta: ['17 − 5 − 5 − 5 = 2', '2 mai mic decât 5: stop!', '!17 : 5 = 3 rest 2'], cretaY: 100 } },
  { c: 'B', q: { text: '🌰 14 nuci, în grămezi de câte 4. Câte nuci rămân?', rostit: 'Paisprezece nuci se pun în grămezi de câte patru. Câte nuci rămân pe dinafară?', var: [2, 3, 4], corect: 2, bine: 'Bravo! Facem trei grămezi de câte patru, adică douăsprezece nuci. Paisprezece minus douăsprezece, rămân două.', rau: 'Trei grămezi de câte patru au douăsprezece nuci. Paisprezece minus douăsprezece fac doi, deci rămân două nuci.' }, s: { obiecte: [{ k: 'nuci', e: '🌰', m: 90, x: 312, y: 110 }], creta: ['14 : 4 = 3 rest ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Acum cea mai importantă regulă: restul este întotdeauna mai mic decât împărțitorul. Dacă restul ar fi mai mare, am mai putea umple o cutie!', s: { obiecte: [], creta: ['!restul < împărțitorul'], cretaY: 150 } },
  { c: 'B', q: { text: 'Matei a scris 17 : 5 = 2 rest 7. Ce a greșit?', rostit: 'Matei a scris: șaptesprezece împărțit la cinci egal doi, rest șapte. Ce a greșit?', var: ['restul e prea mare', 'câtul e prea mare', 'nimic'], corect: 'restul e prea mare', bine: 'Corect! Șapte este mai mare decât cinci, deci din cele șapte brioșe mai umplem o cutie. Corect este trei, rest doi.', rau: 'Restul șapte este mai mare decât împărțitorul cinci. Din el mai iese o cutie, deci câtul corect este trei, iar restul doi.' }, s: { creta: ['17 : 5 = 2 rest 7 ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cu tabla înmulțirii mergem mai repede. Pentru treizeci și opt împărțit la șapte, căutăm cel mai mare rezultat din tabla lui șapte care nu trece de treizeci și opt. Este treizeci și cinci.', s: { creta: ['7 × 5 = 35 ✓', '7 × 6 = 42: prea mult!'], cretaY: 100 } },
  { c: 'B', poza: 'bucuros', t: 'Deci câtul este cinci. Restul este ce lipsește până la treizeci și opt: treizeci și opt minus treizeci și cinci egal trei.', s: { creta: ['7 × 5 = 35 ✓', '7 × 6 = 42: prea mult!', '38 − 35 = 3', '!38 : 7 = 5 rest 3'], cretaY: 70 } },
  { c: 'B', q: { text: '30 : 4 = ? rest ?  Care este câtul?', rostit: 'Treizeci împărțit la patru. Care este câtul?', var: [7, 8, 6], corect: 7, bine: 'Bravo! Patru ori șapte egal douăzeci și opt, iar patru ori opt ar fi treizeci și doi, prea mult. Restul este doi.', rau: 'Patru ori opt egal treizeci și doi, mai mult decât treizeci. Luăm patru ori șapte, douăzeci și opt. Câtul este șapte, iar restul doi.' }, s: { creta: ['30 : 4 = ? rest ?'], cretaY: 150 } },

  // În scris
  { cap: 2, c: 'B', poza: 'arata', t: 'La numerele mari împărțim în scris, ca la împărțirea fără rest. O fermă are nouă sute cincizeci și opt de ouă și le pune în cofraje de câte șase.', s: { obiecte: [scris(958, 6, 0), { k: 'oua', e: '🥚', l: 'cofraje de câte 6', m: 70, x: 470, y: 110 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Nouă împărțit la șase: încape o dată. Unu ori șase egal șase, iar nouă minus șase egal trei. Lângă trei coborâm cifra următoare, cinci: obținem treizeci și cinci.', s: { obiecte: [scris(958, 6, 1), nota('n1', '9 : 6 = 1 rest 3', 110)] } },
  { c: 'B', poza: 'arata', t: 'Treizeci și cinci împărțit la șase egal cinci, pentru că cinci ori șase fac treizeci. Rămân cinci, mai puțin decât șase. Coborâm opt: cincizeci și opt.', s: { obiecte: [scris(958, 6, 2), nota('n1', '9 : 6 = 1 rest 3', 110), nota('n2', '35 : 6 = 5 rest 5', 170)] } },
  { c: 'B', q: { text: 'Ultimul pas: 58 : 6 = ?', rostit: 'Ultimul pas: cincizeci și opt împărțit la șase. Cât este câtul?', var: [9, 8, 7], corect: 9, bine: 'Perfect! Nouă ori șase egal cincizeci și patru. Cincizeci și opt minus cincizeci și patru egal patru, iar patru este restul.', rau: 'Șase ori zece ar fi șaizeci, prea mult. Șase ori nouă egal cincizeci și patru, deci câtul este nouă și rămân patru.' } },
  { c: 'B', poza: 'bucuros', t: 'Nu mai avem ce coborî, deci patru este restul. Nouă sute cincizeci și opt împărțit la șase egal o sută cincizeci și nouă, rest patru.', s: { obiecte: [scris(958, 6), nota('n1', '9 : 6 = 1 rest 3', 110), nota('n2', '35 : 6 = 5 rest 5', 170), nota('n3', '58 : 6 = 9 rest 4', 230)], creta: ['!958 : 6 = 159 rest 4'], cretaY: 320 } },
  { c: 'C', poza: 'bucuros', t: 'Deci sunt o sută cincizeci și nouă de cofraje pline și rămân patru ouă. La fiecare pas, ce rămâne e mai mic decât șase!' },

  // Proba
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum proba împărțirii cu rest. Înmulțim câtul cu împărțitorul și adunăm restul. Trebuie să obținem deîmpărțitul.', s: { obiecte: [], creta: ['17 : 5 = 3 rest 2', 'proba: 3 × 5 + 2 = 17 ✓'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Facem proba și la ouă. O sută cincizeci și nouă ori șase egal nouă sute cincizeci și patru. Adunăm restul, patru, și obținem nouă sute cincizeci și opt. Am lucrat corect!', s: { creta: ['958 : 6 = 159 rest 4', '159 × 6 = 954', '954 + 4 = 958 ✓'], cretaY: 100 } },
  { c: 'B', q: { text: '47 : 6 = 7 rest 5. Proba: 7 × 6 + 5 = ?', rostit: 'Patruzeci și șapte împărțit la șase egal șapte, rest cinci. Facem proba: șapte ori șase, plus cinci. Cât fac?', var: [47, 42, 48], corect: 47, bine: 'Bravo! Șapte ori șase egal patruzeci și doi, plus cinci fac patruzeci și șapte. Am obținut deîmpărțitul.', rau: 'Șapte ori șase egal patruzeci și doi. Nu uităm restul: patruzeci și doi plus cinci egal patruzeci și șapte.' }, s: { creta: ['47 : 6 = 7 rest 5', 'proba: 7 × 6 + 5 = ?'], cretaY: 130 } },
  { c: 'B', q: { text: 'Ioana a scris 61 : 8 = 7 rest 3. Este corect?', rostit: 'Ioana a scris: șaizeci și unu împărțit la opt egal șapte, rest trei. Facem proba. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Șapte ori opt egal cincizeci și șase, plus trei fac cincizeci și nouă, nu șaizeci și unu. Restul corect este cinci.', rau: 'Proba: șapte ori opt egal cincizeci și șase, plus trei fac cincizeci și nouă. Nu am obținut șaizeci și unu, deci e greșit. Corect este șapte, rest cinci.' }, s: { creta: ['61 : 8 = 7 rest 3 ?', 'proba: 7 × 8 + 3 = ?'], cretaY: 130 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Restul e mai mic decât împărțitorul, iar la probă înmulțesc și nu uit să adun restul.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum împărțim cu rest și cum facem proba.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțirea cu rest', randuri: ['17 : 5 = 3 rest 2.', 'Termenii: deîmpărțitul, împărțitorul, câtul și restul.', 'Restul este mereu mai mic decât împărțitorul.', 'Proba: câtul ori împărțitorul, plus restul, dă deîmpărțitul.', 'Exemplu: 3 × 5 + 2 = 17.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută în tabla înmulțirii cel mai mare rezultat care nu trece de deîmpărțit. Ce lipsește până la el este restul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('23 : 4 = 5 rest ?', 'Douăzeci și trei împărțit la patru egal cinci, rest cât?', 3, [2, 4]),
    e('45 : 7 = ? rest 3', 'Patruzeci și cinci împărțit la șapte dă restul trei. Care este câtul?', 6, [5, 7]),
    e('La împărțirea la 6, restul poate fi cel mult…', 'La împărțirea la șase, restul poate fi cel mult…', 5, [6, 7], 'Restul este mereu mai mic decât împărțitorul.'),
    e('76 : 9 = 8 rest 4. Proba: 8 × 9 + 4 = ?', 'Șaptezeci și șase împărțit la nouă egal opt, rest patru. Facem proba: opt ori nouă, plus patru. Cât fac?', 76, [72, 80], 'Înmulțește câtul cu împărțitorul, apoi adună restul.'),
    e('725 : 3 = ? rest 2', 'Șapte sute douăzeci și cinci împărțit la trei dă restul doi. Care este câtul?', 241, [242, 240], 'Împarte în scris, cifră cu cifră: șapte, apoi doisprezece, apoi cinci.'),
    e('🍓 50 de căpșuni în caserole de câte 8. Câte căpșuni rămân?', 'Cincizeci de căpșuni se pun în caserole de câte opt. Câte căpșuni rămân pe dinafară?', 2, [6, 8]),
  ];
}
