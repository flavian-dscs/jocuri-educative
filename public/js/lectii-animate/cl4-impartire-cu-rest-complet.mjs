// Matematică, clasa a IV-a (varianta Completă): Împărțirea cu rest, pe larg: cei patru termeni, împărțirea exactă (rest zero)
// și împărțirea cu rest, toate resturile posibile la un împărțitor și cel mai mare rest, câtul găsit cu tabla înmulțirii,
// împărțirea scrisă cu rest (cu zero la cât), proba prin înmulțire și adunare și proba prin scădere și împărțire, aflarea
// deîmpărțitului; capcanele (restul prea mare, zeroul uitat la cât, deîmpărțitul mai mic decât împărțitorul) și probleme
// în care restul ne spune ce facem (mai luăm un microbuz sau nu ne mai ajung banii). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-cu-rest-complet', baza: 'cl4-impartire-cu-rest', titlu: 'Împărțirea cu rest și proba împărțirii', icon: '🧁', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-cu-rest'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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

// 23 de copii în echipe de câte cinci: patru echipe pe primul rând, trei rezerve dedesubt
const COPII = Array.from({ length: 23 }, (_, i) => (i < 20
  ? { k: `c${i}`, e: '🧒', m: 26, x: 48 + Math.floor(i / 5) * 152 + (i % 5) * 26, y: 60 }
  : { k: `c${i}`, e: '🧒', m: 26, x: 286 + (i - 20) * 26, y: 150, lumina: true }));
const ECHIPE = [0, 1, 2, 3].map((g) => ({ k: `ech${g}`, w: `echipa ${g + 1}`, box: true, bg: '#bfdbfe', m: 16, x: 100 + g * 152, y: 100 }));
const copii = [...COPII, ...ECHIPE, { k: 'rez', w: 'rămân 3', box: true, bg: '#fde68a', m: 18, x: 410, y: 150 }];
// termenii: 23 : 5 = 4 rest 3
const TERMENI = [
  { k: 'td', w: '23', m: 52, x: 80, y: 100 }, { k: 'top', w: ':', m: 52, x: 150, y: 100 }, { k: 'ti', w: '5', m: 52, x: 210, y: 100 },
  { k: 'teg', w: '=', m: 52, x: 270, y: 100 }, { k: 'tc', w: '4', m: 52, x: 330, y: 100, c: '#86efac' },
  { k: 'trest', w: 'rest', m: 40, x: 425, y: 100 }, { k: 'tr', w: '3', m: 52, x: 520, y: 100, c: '#fca5a5' },
  { k: 'ld', w: 'deîmpărțitul', box: true, bg: '#fde68a', m: 20, x: 80, y: 180 },
  { k: 'li', w: 'împărțitorul', box: true, bg: '#bfdbfe', m: 20, x: 210, y: 235 },
  { k: 'lc', w: 'câtul', box: true, bg: '#bbf7d0', m: 20, x: 330, y: 180 },
  { k: 'lr', w: 'restul', box: true, bg: '#fecaca', m: 20, x: 520, y: 235 },
];
// de la 20 la 25, împărțite la 5: restul crește până la 4, apoi revine la 0
const SIR = [20, 21, 22, 23, 24, 25].map((n, i) => ({ k: `sir${i}`, w: `${n} : 5 = ${Math.floor(n / 5)} rest ${n % 5}`, box: true, bg: n % 5 ? '#fffbea' : '#bbf7d0', m: 24, x: i < 3 ? 165 : 459, y: 80 + (i % 3) * 70 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg împărțirea cu rest: termenii ei, toate resturile posibile, împărțirea scrisă, proba și capcanele în care cad mulți.' },
  { c: 'C', poza: 'gandeste', t: 'Împărțirea care iese exact o știu. Dar ce fac când rămâne ceva?' },
  { c: 'B', poza: 'arata', t: 'La ora de sport sunt douăzeci și trei de copii. Profesorul face echipe de câte cinci. Ies patru echipe, iar trei copii rămân pe bancă, ca rezerve.', s: { obiecte: copii } },
  { c: 'B', poza: 'arata', t: 'Scriem: douăzeci și trei împărțit la cinci egal patru, rest trei. Douăzeci și trei este deîmpărțitul, cinci este împărțitorul, patru este câtul, iar trei este restul.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'În 23 : 5 = 4 rest 3, ce arată numărul 3?', rostit: 'În douăzeci și trei împărțit la cinci egal patru, rest trei, ce arată numărul trei?', var: ['copiii rămași', 'echipele', 'copiii dintr-o echipă'], corect: 'copiii rămași', bine: 'Corect! Trei este restul: copiii care nu mai ajung pentru o echipă întreagă. Patru, câtul, arată echipele.', rau: 'Trei este restul, adică ce a rămas neîmpărțit: copiii de pe bancă. Câtul, patru, arată echipele, iar împărțitorul, cinci, arată copiii dintr-o echipă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când nu rămâne nimic, restul este zero și spunem că împărțirea este exactă. Douăzeci împărțit la cinci egal patru, rest zero. Când rămâne ceva, avem o împărțire cu rest.', s: { obiecte: [], creta: ['20 : 5 = 4 rest 0: exactă', '23 : 5 = 4 rest 3: cu rest'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Privește ce se întâmplă când împărțim la cinci numerele de la douăzeci la douăzeci și cinci. Restul crește: zero, unu, doi, trei, patru. La douăzeci și cinci, se face o grupă nouă și restul revine la zero.', s: { obiecte: SIR, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Deci la împărțirea la cinci, restul poate fi doar zero, unu, doi, trei sau patru. Cel mai mare rest posibil este patru: cu unu mai puțin decât împărțitorul.', s: { obiecte: [], creta: ['la 5: restul 0, 1, 2, 3 sau 4', 'cel mai mare rest:', '!5 − 1 = 4'], cretaY: 100 } },
  { c: 'B', q: { text: 'Ce resturi pot apărea la împărțirea la 4?', rostit: 'Ce resturi pot apărea la împărțirea la patru?', var: ['0, 1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3, 4'], corect: '0, 1, 2, 3', bine: 'Bravo! Restul este mai mic decât patru, deci poate fi zero, unu, doi sau trei. Cel mai mare rest este trei.', rau: 'Restul este întotdeauna mai mic decât împărțitorul. La împărțirea la patru, el poate fi zero, unu, doi sau trei, dar niciodată patru.' }, s: { creta: ['la 4: restul … ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Câtul îl găsim cu tabla înmulțirii. Pentru cincizeci și nouă împărțit la opt, căutăm cel mai mare rezultat din tabla lui opt care nu trece de cincizeci și nouă: cincizeci și șase. Câtul este șapte, iar restul trei.', s: { creta: ['8 × 7 = 56 ✓', '8 × 8 = 64: prea mult!', '59 − 56 = 3', '!59 : 8 = 7 rest 3'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Numerele mari le împărțim în scris. Două mii nouă sute treizeci și cinci împărțit la șapte. Doi este mai mic decât șapte, deci luăm primele două cifre: douăzeci și nouă.', s: { obiecte: [scris(2935, 7, 0), nota('n0', 'luăm 29', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Douăzeci și nouă împărțit la șapte egal patru, pentru că patru ori șapte fac douăzeci și opt. Rămâne unu. Coborâm trei și obținem treisprezece.', s: { obiecte: [scris(2935, 7, 1), nota('n1', '29 : 7 = 4 rest 1', 110)] } },
  { c: 'B', poza: 'arata', t: 'Treisprezece împărțit la șapte egal unu, rest șase. Șase este mai mic decât șapte, deci e bine. Coborâm cinci și obținem șaizeci și cinci.', s: { obiecte: [scris(2935, 7, 2), nota('n1', '29 : 7 = 4 rest 1', 110), nota('n2', '13 : 7 = 1 rest 6', 170)] } },
  { c: 'B', q: { text: 'Ultimul pas: 65 : 7 = ?', rostit: 'Ultimul pas: șaizeci și cinci împărțit la șapte. Cât este câtul?', var: [9, 8, 7], corect: 9, bine: 'Perfect! Nouă ori șapte egal șaizeci și trei, iar șaizeci și cinci minus șaizeci și trei egal doi. Doi este restul.', rau: 'Șapte ori zece ar fi șaptezeci, prea mult. Șapte ori nouă egal șaizeci și trei, deci câtul este nouă și rămân doi.' } },
  { c: 'B', poza: 'bucuros', t: 'Am terminat cifrele, deci doi este restul. Două mii nouă sute treizeci și cinci împărțit la șapte egal patru sute nouăsprezece, rest doi.', s: { obiecte: [scris(2935, 7), nota('n1', '29 : 7 = 4 rest 1', 110), nota('n2', '13 : 7 = 1 rest 6', 170), nota('n3', '65 : 7 = 9 rest 2', 230)], creta: ['2 935 : 7 = 419 rest 2'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Acum proba. Câtul ori împărțitorul: patru sute nouăsprezece ori șapte egal două mii nouă sute treizeci și trei. Plus restul, doi: două mii nouă sute treizeci și cinci. Am obținut deîmpărțitul!', s: { obiecte: [], creta: ['proba:', '419 × 7 = 2 933', '2 933 + 2 = 2 935 ✓'], cretaY: 100 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu te ajut. Un număr împărțit la șase dă nouă, rest patru. Care este deîmpărțitul?', s: { creta: ['? : 6 = 9 rest 4'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Fac ca la probă: câtul ori împărțitorul, plus restul. Nouă ori șase egal cincizeci și patru, plus patru fac cincizeci și opt!', s: { creta: ['? : 6 = 9 rest 4', '? = 9 × 6 + 4', '!? = 58'], cretaY: 100 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și mai există o probă. Scădem restul din deîmpărțit: cincizeci și opt minus patru egal cincizeci și patru. Acum împărțirea iese exact: cincizeci și patru împărțit la șase egal nouă.', s: { creta: ['58 − 4 = 54', '54 : 6 = 9 ✓'], cretaY: 130 } },
  { c: 'B', q: { text: '? : 7 = 8 rest 5', rostit: 'Un număr împărțit la șapte dă opt, rest cinci. Care este numărul?', var: [61, 56, 40], corect: 61, bine: 'Bravo! Opt ori șapte egal cincizeci și șase, plus cinci fac șaizeci și unu.', rau: 'Înmulțim câtul cu împărțitorul: opt ori șapte egal cincizeci și șase. Nu uităm restul: cincizeci și șase plus cinci egal șaizeci și unu.' }, s: { creta: ['? : 7 = 8 rest 5'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum împarte tu, în scris: trei mii patru sute cincizeci și șapte împărțit la cinci. Spune-mi fiecare pas.', s: { obiecte: [scris(3457, 5, 0)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Trei e prea mic, deci iau treizeci și patru. Treizeci și patru împărțit la cinci egal șase, rest patru. Cobor cinci: patruzeci și cinci împărțit la cinci egal nouă, rest zero.', s: { obiecte: [scris(3457, 5, 2)] } },
  { c: 'C', poza: 'bucuros', t: 'Cobor șapte. Șapte împărțit la cinci egal unu, rest doi. Rezultatul este șase sute nouăzeci și unu, rest doi!', s: { obiecte: [scris(3457, 5), nota('p1', '691 × 5 = 3 455', 150, { x: 480 }), nota('p2', '3 455 + 2 = 3 457 ✓', 210, { x: 480 })] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: proba poate ieși, chiar dacă împărțirea e greșită. Vlad a scris cincizeci împărțit la șapte egal șase, rest opt. Șase ori șapte, plus opt, fac chiar cincizeci!', s: { obiecte: [], creta: ['50 : 7 = 6 rest 8 ?', '6 × 7 + 8 = 50'], cretaY: 120 } },
  { c: 'B', q: { text: 'Este corect 50 : 7 = 6 rest 8?', rostit: 'Este corect: cincizeci împărțit la șapte egal șase, rest opt?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Restul opt este mai mare decât împărțitorul șapte, deci mai încape o dată șapte. Corect este șapte, rest unu.', rau: 'Restul opt este mai mare decât șapte, deci nu e bun. Din el mai scoatem un șapte: câtul corect este șapte, iar restul unu.' } },
  { c: 'B', poza: 'arata', t: 'De aceea, la probă verificăm două lucruri: că obținem deîmpărțitul și că restul este mai mic decât împărțitorul.', s: { creta: ['50 : 7 = 7 rest 1', '7 × 7 + 1 = 50 ✓', '1 este mai mic decât 7 ✓'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zeroul uitat la cât. O mie șase sute douăzeci și cinci împărțit la opt. După șaisprezece, coborâm doi. Doi nu se împarte la opt, deci scriem zero la cât și coborâm și cifra cinci.', s: { obiecte: [scris(1625, 8), nota('z1', '2 : 8 = 0 rest 2', 120, { x: 480 })], creta: [] } },
  { c: 'B', q: { text: 'Radu a scris 1 625 : 8 = 23 rest 1. Ce a uitat?', rostit: 'Radu a scris: o mie șase sute douăzeci și cinci împărțit la opt egal douăzeci și trei, rest unu. Ce a uitat?', var: ['zeroul de la cât', 'restul', 'nimic'], corect: 'zeroul de la cât', bine: 'Corect! Câtul este două sute trei. Proba îl prinde pe Radu: douăzeci și trei ori opt, plus unu, fac doar o sută optzeci și cinci.', rau: 'Radu a uitat zeroul de la cât: corect este două sute trei, rest unu. Proba arată greșeala: douăzeci și trei ori opt, plus unu, fac o sută optzeci și cinci, nu o mie șase sute douăzeci și cinci.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: deîmpărțitul mai mic decât împărțitorul. Trei mere la cinci copii, câte un măr întreg fiecare? Nu se poate. Câtul este zero, iar restul este trei.', s: { obiecte: [], creta: ['3 : 5 = 0 rest 3', 'proba: 0 × 5 + 3 = 3 ✓'], cretaY: 130 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În probleme, restul ne spune ce facem mai departe. Șaptezeci și cinci de elevi merg în excursie cu microbuze de câte opt locuri. Șaptezeci și cinci împărțit la opt egal nouă, rest trei.', s: { obiecte: [{ k: 'bus', e: '🚐', l: 'câte 8 locuri', m: 80, x: 312, y: 90 }], creta: ['75 : 8 = 9 rest 3'], cretaY: 220 } },
  { c: 'B', q: { text: 'De câte microbuze e nevoie?', rostit: null, var: [10, 9, 3], corect: 10, bine: 'Bravo! Nouă microbuze se umplu, dar cei trei elevi rămași nu pot sta acasă. Mai luăm un microbuz, deci zece.', rau: 'Nouă microbuze duc șaptezeci și doi de elevi. Mai rămân trei elevi, care au nevoie și ei de loc, deci ne trebuie zece microbuze.' } },
  { c: 'B', q: { text: '📒 Ai 50 de lei. Un caiet costă 7 lei. Câte caiete poți cumpăra?', rostit: 'Ai cincizeci de lei, iar un caiet costă șapte lei. Câte caiete poți cumpăra?', var: [7, 8, 1], corect: 7, bine: 'Corect! Cincizeci împărțit la șapte egal șapte, rest unu. Cu leul rămas nu mai ajunge pentru încă un caiet.', rau: 'Cincizeci împărțit la șapte egal șapte, rest unu. Pentru al optulea caiet ar trebui cincizeci și șase de lei, deci cumperi șapte caiete și îți rămâne un leu.' }, s: { obiecte: [{ k: 'caiet', e: '📒', l: '7 lei', m: 80, x: 312, y: 90 }], creta: ['50 : 7 = 7 rest 1'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Restul apare și în calendar. O sută de zile înseamnă câte săptămâni? O sută împărțit la șapte egal paisprezece, rest doi: paisprezece săptămâni și încă două zile.', s: { obiecte: [{ k: 'cal', e: '📅', l: '1 săptămână = 7 zile', m: 80, x: 312, y: 90 }], creta: ['100 : 7 = 14 rest 2'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Restul e mai mic decât împărțitorul, la probă adun restul, iar în probleme mă gândesc ce fac cu ce a rămas.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce știm despre împărțirea cu rest.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțirea cu rest', randuri: ['Termenii: deîmpărțitul, împărțitorul, câtul și restul.', 'Restul este mai mic decât împărțitorul. Restul zero: împărțire exactă.', 'Proba: câtul ori împărțitorul, plus restul, dă deîmpărțitul.', 'Exemplu: 419 × 7 + 2 = 2 935.', 'Nu uita zeroul de la cât: 1 625 : 8 = 203 rest 1.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută cel mai mare rezultat din tabla împărțitorului care nu trece de deîmpărțit. Restul trebuie să fie mai mic decât împărțitorul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('29 : 6 = 4 rest ?', 'Douăzeci și nouă împărțit la șase egal patru, rest cât?', 5, [3, 4], 'Patru ori șase egal douăzeci și patru. Cât mai e până la douăzeci și nouă?'),
    b('53 : 8 = ? rest 5', 'Cincizeci și trei împărțit la opt dă restul cinci. Care este câtul?', 6, [5, 7]),
    b('38 : 5 = 7 rest 3. Proba: 7 × 5 + 3 = ?', 'Treizeci și opt împărțit la cinci egal șapte, rest trei. Facem proba: șapte ori cinci, plus trei. Cât fac?', 38, [35, 41], 'Înmulțește câtul cu împărțitorul, apoi adună restul.'),
    // mediu
    e('Cel mai mare rest la împărțirea la 9 este…', 'Care este cel mai mare rest posibil la împărțirea la nouă?', 8, [9, 1], 'Restul este cu cel puțin unu mai mic decât împărțitorul.'),
    e('? : 6 = 12 rest 5', 'Un număr împărțit la șase dă doisprezece, rest cinci. Care este numărul?', 77, [72, 67], 'Deîmpărțitul este câtul ori împărțitorul, plus restul.'),
    e('4 813 : 6 = ? rest 1', 'Patru mii opt sute treisprezece împărțit la șase dă restul unu. Care este câtul?', 802, [82, 812], 'După patruzeci și opt coborâm unu, care nu se împarte la șase: scriem zero la cât.'),
    // de gândire
    e('🚣 46 de turiști, câte 4 într-o barcă. De câte bărci e nevoie?', 'Patruzeci și șase de turiști se plimbă cu bărci de câte patru locuri. De câte bărci e nevoie?', 12, [11, 2], 'Patruzeci și șase împărțit la patru egal unsprezece, rest doi. Și cei doi turiști rămași au nevoie de o barcă.'),
    e('600 005 : 6 = ? rest 5', 'Șase sute de mii cinci împărțit la șase dă restul cinci. Care este câtul?', '100 000', ['10 000', '100 001'], 'Șase împărțit la șase egal unu, apoi la fiecare zero coborât scriem zero la cât.'),
  ];
}
