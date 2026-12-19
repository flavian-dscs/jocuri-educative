// Matematică, clasa a IV-a: Împărțirea la un număr de două cifre: câtul îl ghicim (acoperim cifra unităților) și îl verificăm
// prin înmulțire, îl micșorăm sau îl mărim cu unu; împărțirea scrisă cu rest zero și cu rest, prima parte cu trei cifre, proba. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-doua-cifre', titlu: 'Împărțirea la un număr de două cifre', icon: '➗', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-doua-cifre'] };
export const CAPITOLE = ['Pornim', 'Ghicim câtul', 'În scris', 'Cu rest și proba', 'Regula'];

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
const nota = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fffbea', m: 22, x: 490, y, ...alt });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Până acum am împărțit la numere de o cifră. Azi împărțitorul are două cifre: doisprezece, douăzeci și patru, treizeci și doi.' },
  { c: 'C', poza: 'gandeste', t: 'Tabla înmulțirii o știu până la zece. Dar tabla lui douăzeci și patru nu o știe nimeni pe de rost!' },
  { c: 'B', poza: 'bucuros', t: 'Nici nu e nevoie. Câtul îl ghicim cu un truc, apoi îl verificăm prin înmulțire. Hai să vedem cum, cu nouăzeci și șase de elevi împărțiți în echipe de câte doisprezece.', s: { obiecte: [{ k: 'ech', e: '🏃', l: 'echipe de câte 12', m: 80, x: 312, y: 90 }], creta: ['96 : 12 = ?'], cretaY: 220 } },

  // Ghicim câtul
  { cap: 1, c: 'B', poza: 'arata', t: 'Trucul: acoperim cifra unităților la amândouă numerele. Din nouăzeci și șase rămâne nouă, din doisprezece rămâne unu. Nouă împărțit la unu egal nouă. Încercăm deci câtul nouă.', s: { obiecte: [], creta: ['96 : 12 = ?', '9 : 1 = 9 → încercăm 9'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Verificăm: doisprezece ori nouă egal o sută opt. E mai mult decât nouăzeci și șase, deci nouă e prea mare. Micșorăm cu unu: doisprezece ori opt egal nouăzeci și șase. Exact!', s: { creta: ['12 × 9 = 108: prea mult!', '12 × 8 = 96 ✓', '!96 : 12 = 8'], cretaY: 90 } },
  { c: 'B', q: { text: '84 : 21 = ?', rostit: 'Optzeci și patru împărțit la douăzeci și unu. Acoperă unitățile și verifică. Cât fac?', var: [4, 3, 5], corect: 4, bine: 'Bravo! Opt împărțit la doi egal patru, iar douăzeci și unu ori patru fac exact optzeci și patru.', rau: 'Acoperim unitățile: opt împărțit la doi egal patru. Verificăm: douăzeci și unu ori patru egal optzeci și patru.' }, s: { creta: ['84 : 21 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ține minte două reguli. Dacă produsul iese mai mare decât numărul, micșorăm câtul cu unu. Dacă ce rămâne este cât împărțitorul sau mai mult, mărim câtul cu unu.', s: { obiecte: [{ k: 'r1', w: 'produsul e prea mare → câtul − 1', box: true, bg: '#fecaca', m: 26, x: 312, y: 130 }, { k: 'r2', w: 'restul nu e mai mic decât împărțitorul → câtul + 1', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 220 }], creta: [] } },
  { c: 'B', q: { text: '150 : 32. Încercăm 5: 32 × 5 = 160. Ce facem?', rostit: 'O sută cincizeci împărțit la treizeci și doi. Încercăm cinci: treizeci și doi ori cinci egal o sută șaizeci. Ce facem?', var: ['micșorăm câtul', 'mărim câtul', 'e bine așa'], corect: 'micșorăm câtul', bine: 'Corect! O sută șaizeci e mai mult decât o sută cincizeci. Cu patru: o sută douăzeci și opt, rest douăzeci și doi.', rau: 'O sută șaizeci trece de o sută cincizeci, deci cinci e prea mare. Micșorăm la patru: treizeci și doi ori patru egal o sută douăzeci și opt, rest douăzeci și doi.' }, s: { obiecte: [], creta: ['150 : 32 = ?', '32 × 5 = 160'], cretaY: 130 } },

  // În scris
  { cap: 2, c: 'B', poza: 'arata', t: 'O bibliotecă primește opt sute șaizeci și patru de cărți în cutii de câte douăzeci și patru. Opt e mai mic decât douăzeci și patru, deci începem cu primele două cifre: optzeci și șase.', s: { obiecte: [scris(864, 24, 0), nota('n0', 'începem cu 86', 110), { k: 'carti', e: '📚', m: 70, x: 495, y: 220 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ghicim: opt împărțit la doi egal patru. Dar douăzeci și patru ori patru fac nouăzeci și șase, prea mult. Luăm trei: șaptezeci și doi. Rămân paisprezece. Coborâm patru: o sută patruzeci și patru.', s: { obiecte: [scris(864, 24, 1), nota('n1', '24 × 4 = 96: prea mult', 110), nota('n2', '24 × 3 = 72 ✓', 170)] } },
  { c: 'B', q: { text: 'Pasul următor: 144 : 24 = ?', rostit: 'Pasul următor: o sută patruzeci și patru împărțit la douăzeci și patru. Cât este?', var: [6, 7, 5], corect: 6, bine: 'Perfect! Paisprezece împărțit la doi dă șapte, dar douăzeci și patru ori șapte fac o sută șaizeci și opt, prea mult. Cu șase iese exact o sută patruzeci și patru.', rau: 'Încercăm șapte: o sută șaizeci și opt, prea mult. Micșorăm la șase: douăzeci și patru ori șase egal o sută patruzeci și patru.' } },
  { c: 'B', poza: 'bucuros', t: 'Restul este zero. Opt sute șaizeci și patru împărțit la douăzeci și patru egal treizeci și șase. Biblioteca umple exact treizeci și șase de cutii.', s: { obiecte: [scris(864, 24), nota('n1', '86 : 24 = 3 rest 14', 110), nota('n2', '144 : 24 = 6 rest 0', 170)], creta: ['!864 : 24 = 36'], cretaY: 300 } },

  // Cu rest și proba
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum o împărțire cu rest: două mii cinci sute nouăzeci și patru împărțit la treizeci și doi. Doi este prea mic. Dar și douăzeci și cinci e mai mic decât treizeci și doi!', s: { obiecte: [scris(2594, 32, 0), nota('n0', '25 e prea mic', 110)], creta: [] } },
  { c: 'B', q: { text: 'Câte cifre luăm la început din 2 594?', rostit: 'Câte cifre luăm la început din două mii cinci sute nouăzeci și patru?', var: [3, 2, 1], corect: 3, bine: 'Corect! Luăm trei cifre: două sute cincizeci și nouă, primul număr în care încape treizeci și doi.', rau: 'Doi și douăzeci și cinci sunt mai mici decât treizeci și doi. Abia în două sute cincizeci și nouă încape împărțitorul, deci luăm trei cifre.' } },
  { c: 'B', poza: 'arata', t: 'Ghicim: douăzeci și cinci împărțit la trei, cam opt. Treizeci și doi ori opt egal două sute cincizeci și șase. Rămân trei. Coborâm patru: treizeci și patru.', s: { obiecte: [scris(2594, 32, 1), nota('n1', '259 : 32 = 8 rest 3', 110)] } },
  { c: 'B', q: { text: 'Ultimul pas: 34 : 32 = ?', rostit: 'Ultimul pas: treizeci și patru împărțit la treizeci și doi. Cât este câtul?', var: [1, 2, 0], corect: 1, bine: 'Bravo! Treizeci și doi încape o dată în treizeci și patru și rămân doi.', rau: 'Treizeci și doi încape o singură dată în treizeci și patru. Rămân doi, care este restul.' } },
  { c: 'B', poza: 'bucuros', t: 'Câtul este optzeci și unu, iar restul doi. Restul e mai mic decât treizeci și doi, deci e bine.', s: { obiecte: [scris(2594, 32), nota('n1', '259 : 32 = 8 rest 3', 110), nota('n2', '34 : 32 = 1 rest 2', 170)], creta: ['2 594 : 32 = 81 rest 2'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Proba se face la fel ca la orice împărțire. Optzeci și unu ori treizeci și doi egal două mii cinci sute nouăzeci și doi. Plus restul, doi, fac două mii cinci sute nouăzeci și patru.', s: { obiecte: [], creta: ['proba:', '81 × 32 = 2 592', '2 592 + 2 = 2 594 ✓'], cretaY: 100 } },
  { c: 'B', q: { text: '352 : 15 = 23 rest 7. Proba: 23 × 15 + 7 = ?', rostit: 'Trei sute cincizeci și doi împărțit la cincisprezece egal douăzeci și trei, rest șapte. Facem proba: douăzeci și trei ori cincisprezece, plus șapte. Cât fac?', var: [352, 345, 359], corect: 352, bine: 'Corect! Douăzeci și trei ori cincisprezece egal trei sute patruzeci și cinci, plus șapte fac trei sute cincizeci și doi.', rau: 'Douăzeci și trei ori cincisprezece egal trei sute patruzeci și cinci. Adunăm restul, șapte, și obținem trei sute cincizeci și doi.' }, s: { creta: ['352 : 15 = 23 rest 7', 'proba: 23 × 15 + 7 = ?'], cretaY: 130 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ghicesc câtul acoperind unitățile, îl verific prin înmulțire, iar dacă nu se potrivește îl micșorez sau îl măresc.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum împărțim la un număr de două cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțim la un număr de două cifre', randuri: ['Ghicim câtul acoperind unitățile, apoi îl verificăm prin înmulțire.', 'Produsul prea mare: micșorăm câtul cu 1.', 'Restul trebuie să fie mai mic decât împărțitorul.', 'Exemplu: 864 : 24 = 36.', 'Proba: 81 × 32 + 2 = 2 594.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Acoperă cifra unităților la amândouă numerele, ghicește câtul și verifică-l prin înmulțire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('72 : 12 = ?', 'Șaptezeci și doi împărțit la doisprezece. Cât fac?', 6, [7, 5]),
    e('91 : 13 = ?', 'Nouăzeci și unu împărțit la treisprezece. Cât fac?', 7, [8, 6], 'Nouă împărțit la unu dă nouă, dar e prea mult. Încearcă mai mic, până se potrivește.'),
    e('125 : 25 = ?', 'O sută douăzeci și cinci împărțit la douăzeci și cinci. Cât fac?', 5, [4, 6]),
    e('100 : 24 = ? rest 4', 'O sută împărțit la douăzeci și patru dă restul patru. Care este câtul?', 4, [5, 3], 'Douăzeci și patru ori patru egal nouăzeci și șase. Cât mai e până la o sută?'),
    e('736 : 32 = ?', 'Șapte sute treizeci și șase împărțit la treizeci și doi. Cât fac?', 23, [22, 32], 'Începe cu șaptezeci și trei, apoi coboară cifra șase.'),
    e('🚌 470 de elevi, autocare de câte 45 de locuri. De câte autocare e nevoie?', 'Patru sute șaptezeci de elevi pleacă în excursie cu autocare de câte patruzeci și cinci de locuri. De câte autocare e nevoie?', 11, [10, 20], 'Patru sute șaptezeci împărțit la patruzeci și cinci egal zece, rest douăzeci. Și elevii rămași au nevoie de loc.'),
  ];
}
