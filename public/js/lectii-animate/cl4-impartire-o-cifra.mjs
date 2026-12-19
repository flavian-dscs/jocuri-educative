// Matematică, clasa a IV-a: Împărțirea numerelor până la 1 000 000 la un număr de o cifră, cu rest zero: în minte, pe ordine;
// în scris, pas cu pas (împărțim, înmulțim, scădem, coborâm); primul grup de două cifre; zero la cât; proba prin înmulțire. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-o-cifra', titlu: 'Împărțirea la un număr de o cifră (rest zero)', icon: '➗', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-o-cifra-rest-zero'] };
export const CAPITOLE = ['Pornim', 'Pas cu pas', 'Primul grup', 'Zero la cât', 'Regula'];

// (aceeași așezare ca în cl4-impartire-cu-rest și cl4-impartire-doua-cifre)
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
// cele patru mișcări care se repetă
const ALGORITM = ['împărțim', 'înmulțim', 'scădem', 'coborâm'].map((w, i) => ({ k: `al${i}`, w: `${i + 1}. ${w}`, box: true, bg: '#bfdbfe', m: 20, x: 530, y: 130 + i * 56 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi împărțim numere mari, de trei, patru sau cinci cifre, la un număr de o cifră. Ne trebuie doar tabla împărțirii și puțină ordine.' },
  { c: 'C', poza: 'gandeste', t: 'Tabla împărțirii o știu. Dar cum împart opt sute patruzeci și șase la doi?' },
  { c: 'B', poza: 'arata', t: 'Începem în minte. Opt sute patruzeci și șase înseamnă opt sute, patruzeci și încă șase. Împărțim fiecare parte la doi: patru sute, douăzeci și trei. Deci câtul este patru sute douăzeci și trei.', s: { obiecte: [], creta: ['846 : 2 = 800 : 2 + 40 : 2 + 6 : 2', '= 400 + 20 + 3', '!= 423'], cretaY: 90 } },
  { c: 'B', q: { text: '693 : 3 = ?', rostit: 'Șase sute nouăzeci și trei împărțit la trei. Împarte sutele, zecile și unitățile. Cât fac?', var: [231, 213, 690], corect: 231, bine: 'Bravo! Șase sute la trei fac două sute, nouăzeci la trei fac treizeci, trei la trei fac unu. Împreună, două sute treizeci și unu.', rau: 'Împărțim pe rând: șase sute la trei fac două sute, nouăzeci la trei fac treizeci, iar trei la trei fac unu. Câtul este două sute treizeci și unu.' }, s: { creta: ['693 : 3 = ?'], cretaY: 150 } },

  // Pas cu pas
  { cap: 1, c: 'B', poza: 'arata', t: 'Când cifrele nu se împart atât de frumos, scriem împărțirea pe tablă, pas cu pas. Luăm șapte sute douăzeci și șase împărțit la trei. Începem din stânga, cu sutele: șapte.', s: { obiecte: [scris(726, 3, 0), nota('g', 'începem cu 7', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Șapte împărțit la trei încape de două ori. Scriem doi la cât. Doi ori trei fac șase, iar șapte minus șase rămâne unu. Lângă unu coborâm cifra următoare, doi: acum avem doisprezece.', s: { obiecte: [scris(726, 3, 1), nota('n1', '7 : 3 = 2 rest 1', 110)] } },
  { c: 'B', q: { text: '12 : 3 = ? Ce cifră scriem la cât?', rostit: 'Doisprezece împărțit la trei. Ce cifră scriem la cât?', var: [4, 3, 2], corect: 4, bine: 'Bravo! Trei încape în doisprezece de patru ori, pentru că patru ori trei fac doisprezece.', rau: 'Căutăm în tabla înmulțirii: patru ori trei fac doisprezece. Deci scriem patru la cât.' } },
  { c: 'B', poza: 'arata', t: 'Patru ori trei fac doisprezece, iar doisprezece minus doisprezece fac zero. Lângă zero coborâm șase: acum avem șase.', s: { obiecte: [scris(726, 3, 2), nota('n1', '7 : 3 = 2 rest 1', 110), nota('n2', '12 : 3 = 4 rest 0', 170)] } },
  { c: 'B', poza: 'bucuros', t: 'Șase împărțit la trei fac doi. Doi ori trei fac șase, iar șase minus șase fac zero. Restul este zero, deci câtul este două sute patruzeci și doi.', s: { obiecte: [scris(726, 3), nota('n1', '7 : 3 = 2 rest 1', 110), nota('n2', '12 : 3 = 4 rest 0', 170), nota('n3', '6 : 3 = 2 rest 0', 230)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci la fiecare pas împart, înmulțesc, scad și cobor cifra următoare.' },
  { c: 'B', poza: 'arata', t: 'Exact! Patru mișcări care se repetă, mereu în aceeași ordine. Și un sfat: ce rămâne după scădere trebuie să fie mai mic decât împărțitorul. Altfel, cifra scrisă la cât este prea mică.', s: { obiecte: [scris(726, 3), ...ALGORITM] } },
  { c: 'B', q: { text: '852 : 4 = ?', rostit: 'Opt sute cincizeci și doi împărțit la patru. Cât fac?', var: [213, 203, 231], corect: 213, bine: 'Perfect! Opt la patru fac doi. Cinci la patru fac unu și rămâne unu. Coborâm doi: doisprezece la patru fac trei.', rau: 'Opt împărțit la patru fac doi. Cinci împărțit la patru fac unu, rest unu. Lângă unu coborâm doi: doisprezece la patru fac trei. Câtul este două sute treisprezece.' }, s: { obiecte: [], creta: ['852 : 4 = ?'], cretaY: 150 } },

  // Primul grup
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce facem când prima cifră este mai mică decât împărțitorul? La o mie două sute nouăzeci și șase împărțit la șase, unu nu se poate împărți la șase. Atunci luăm primele două cifre: doisprezece.', s: { obiecte: [scris(1296, 6, 0), nota('g', 'începem cu 12', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Doisprezece împărțit la șase fac doi, rest zero. Coborâm nouă. Nouă împărțit la șase încape o dată: unu ori șase fac șase și rămân trei. Lângă trei coborâm șase.', s: { obiecte: [scris(1296, 6, 2), nota('m1', '12 : 6 = 2 rest 0', 110), nota('m2', '9 : 6 = 1 rest 3', 170)] } },
  { c: 'B', poza: 'bucuros', t: 'Treizeci și șase împărțit la șase fac șase, rest zero. Câtul este două sute șaisprezece. Deîmpărțitul are patru cifre, dar câtul are doar trei, pentru că am început cu un grup de două cifre.', s: { obiecte: [scris(1296, 6), nota('m1', '12 : 6 = 2 rest 0', 110), nota('m2', '9 : 6 = 1 rest 3', 170), nota('m3', '36 : 6 = 6 rest 0', 230)] } },
  { c: 'B', q: { text: 'Câte cifre are câtul la 2 744 : 7?', rostit: 'Două mii șapte sute patruzeci și patru împărțit la șapte. Câte cifre va avea câtul?', var: [3, 4, 2], corect: 3, bine: 'Corect! Doi este mai mic decât șapte, deci începem cu douăzeci și șapte. Câtul are trei cifre: trei sute nouăzeci și doi.', rau: 'Doi nu se împarte la șapte, așa că primul grup este douăzeci și șapte. De acolo ies trei cifre la cât: trei sute nouăzeci și doi.' }, s: { obiecte: [], creta: ['2 744 : 7'], cretaY: 150 } },

  // Zero la cât
  { cap: 3, c: 'B', poza: 'arata', t: 'Atenție la un caz special: șase sute optsprezece împărțit la trei. Șase la trei fac doi, rest zero. Coborâm unu. Dar unu împărțit la trei nu se poate: trei încape în unu de zero ori.', s: { obiecte: [scris(618, 3, 0), nota('z1', '6 : 3 = 2 rest 0', 110), nota('z2', '1 : 3 = 0 rest 1', 170)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci scriem zero la cât și coborâm și cifra următoare, opt, lângă unu. Acum avem optsprezece.', s: { obiecte: [scris(618, 3, 1), nota('z1', '6 : 3 = 2 rest 0', 110), nota('z2', '1 : 3 = 0 rest 1', 170)] } },
  { c: 'B', poza: 'bucuros', t: 'Optsprezece împărțit la trei fac șase, rest zero. Câtul este două sute șase, nu douăzeci și șase! Zeroul de la cât ține locul zecilor.', s: { obiecte: [scris(618, 3), nota('z1', '6 : 3 = 2 rest 0', 110), nota('z2', '1 : 3 = 0 rest 1', 170), nota('z3', '18 : 3 = 6 rest 0', 230)] } },
  { c: 'B', q: { text: '5 436 : 6 = ?', rostit: 'Cinci mii patru sute treizeci și șase împărțit la șase. Cât fac?', var: [906, 96, 960], corect: 906, bine: 'Bravo! Cincizeci și patru la șase fac nouă. Coborâm trei, care nu se împarte la șase: scriem zero. Apoi treizeci și șase la șase fac șase.', rau: 'Primul grup este cincizeci și patru: nouă. Coborâm trei, dar trei nu se împarte la șase, deci scriem zero la cât. Coborâm șase: treizeci și șase la șase fac șase. Câtul este nouă sute șase.' }, s: { obiecte: [], creta: ['5 436 : 6 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cum verificăm? Proba împărțirii se face prin înmulțire: câtul ori împărțitorul trebuie să dea deîmpărțitul. Două sute șase ori trei fac șase sute optsprezece. Corect!', s: { creta: ['618 : 3 = 206', 'proba: 206 × 3 = 618 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: '📚 1 575 de cărți se împart în mod egal la 5 școli. Câte cărți primește o școală?', rostit: 'O mie cinci sute șaptezeci și cinci de cărți se împart în mod egal la cinci școli. Câte cărți primește o școală?', var: [315, 305, 351], corect: 315, bine: 'Bravo! Cincisprezece la cinci fac trei. Șapte la cinci fac unu, rest doi. Douăzeci și cinci la cinci fac cinci. Proba: trei sute cincisprezece ori cinci fac o mie cinci sute șaptezeci și cinci.', rau: 'Primul grup este cincisprezece: trei. Apoi șapte la cinci fac unu, rest doi. Coborâm cinci: douăzeci și cinci la cinci fac cinci. Fiecare școală primește trei sute cincisprezece cărți.' }, s: { obiecte: [{ k: 'carti', e: '📚', m: 90, x: 312, y: 110 }], creta: ['1 575 : 5 = ?'], cretaY: 240 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împart, înmulțesc, scad și cobor. Dacă grupul nu se împarte, scriu zero la cât. La sfârșit fac proba cu înmulțirea.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum împărțim la un număr de o cifră.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțirea la un număr de o cifră', randuri: ['Începem din stânga, cu primul grup care se poate împărți.', 'Împărțim, înmulțim, scădem, coborâm cifra următoare.', 'Ce rămâne este mai mic decât împărțitorul.', 'Dacă grupul nu se împarte, scriem 0 la cât.', 'Proba: 206 × 3 = 618.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Începe din stânga. Împarte, înmulțește, scade și coboară cifra următoare. Fă proba cu înmulțirea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('484 : 4 = ?', 'Patru sute optzeci și patru împărțit la patru. Cât fac?', 121, [112, 480], 'Împarte pe rând sutele, zecile și unitățile la patru.'),
    e('936 : 3 = ?', 'Nouă sute treizeci și șase împărțit la trei. Cât fac?', 312, [321, 302]),
    e('1 456 : 7 = ?', 'O mie patru sute cincizeci și șase împărțit la șapte. Cât fac?', 208, [28, 280], 'Primul grup este paisprezece. Când un grup nu se împarte, scrie zero la cât.'),
    e('3 248 : 8 = ?', 'Trei mii două sute patruzeci și opt împărțit la opt. Cât fac?', 406, [46, 460], 'Primul grup este treizeci și doi. Nu uita zeroul de la cât.'),
    e('Care este proba pentru 2 135 : 5 = 427?', 'Care este proba pentru împărțirea: două mii o sută treizeci și cinci împărțit la cinci egal patru sute douăzeci și șapte?', '427 × 5 = 2 135', ['427 + 5 = 2 135', '2 135 × 5 = 427'], 'Proba împărțirii se face prin înmulțire: câtul ori împărțitorul.'),
    e('🍎 24 360 kg de mere se pun în mod egal în 8 camioane. Câte kilograme într-un camion?', 'Douăzeci și patru de mii trei sute șaizeci de kilograme de mere se pun în mod egal în opt camioane. Câte kilograme sunt într-un camion?', '3 045', ['3 450', '345'], 'Împarte douăzeci și patru de mii trei sute șaizeci la opt. Atenție la zeroul de la cât.'),
  ];
}
