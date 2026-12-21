// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre împărțirea cu rest și proba împărțirii – ce știm deja
// (împărțirea exactă, proba prin înmulțire, împărțirea ca scădere repetată); ce este restul (cei patru termeni, împărțire exactă
// și împărțire cu rest); restul și împărțitorul (restul mai mic decât împărțitorul, toate resturile posibile, cel mai mare rest,
// numerele pare și impare, câtul găsit cu tabla înmulțirii); împărțirea scrisă cu rest (și cu zero la cât, deîmpărțitul mai mic
// decât împărțitorul); proba prin înmulțire și adunare și proba prin scădere și împărțire; aflarea deîmpărțitului, cel mai mare
// deîmpărțit pentru un cât dat; capcane (restul prea mare, restul uitat la probă, zeroul uitat la cât); probleme în care restul
// ne spune ce facem. Programa: împărțirea numerelor mai mici de 1 000 000 (cu rest diferit de zero); efectuarea probei.
// Variantele De bază și Completă: cl4-impartire-cu-rest(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-cu-rest-integral', baza: 'cl4-impartire-cu-rest', titlu: 'Împărțirea cu rest și proba împărțirii', icon: '🧁', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-cu-rest'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este restul', 'Restul și împărțitorul', 'Împărțirea scrisă cu rest', 'Proba împărțirii cu rest', 'Aflăm deîmpărțitul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// (aceeași așezare ca în cl4-impartire-cu-rest-complet)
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

// 23 de creioane în cutii de câte cinci: patru cutii pe primul rând, trei creioane rămase dedesubt
const CREIOANE = [
  ...Array.from({ length: 23 }, (_, i) => (i < 20
    ? { k: `c${i}`, e: '✏️', m: 26, x: 48 + Math.floor(i / 5) * 152 + (i % 5) * 26, y: 60 }
    : { k: `c${i}`, e: '✏️', m: 26, x: 286 + (i - 20) * 26, y: 150, lumina: true })),
  ...[0, 1, 2, 3].map((g) => ({ k: `cut${g}`, w: `cutia ${g + 1}`, box: true, bg: '#bfdbfe', m: 16, x: 100 + g * 152, y: 100 })),
  { k: 'rez', w: 'rămân 3', box: true, bg: '#fde68a', m: 18, x: 410, y: 150 },
];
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
// de la 16 la 21, împărțite la 4: restul crește până la 3, apoi revine la 0
const SIR = [16, 17, 18, 19, 20, 21].map((n, i) => ({ k: `sir${i}`, w: `${n} : 4 = ${Math.floor(n / 4)} rest ${n % 4}`, box: true, bg: n % 4 ? '#fffbea' : '#bbf7d0', m: 24, x: i < 3 ? 165 : 459, y: 80 + (i % 3) * 70 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre împărțirea cu rest: ce este restul, cât de mare poate fi, cum împărțim în scris, cum facem proba și ce facem cu restul în probleme.', s: { obiecte: [{ k: 'ic', e: '🧁', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Împărțirile care ies exact le știu. Dar ce fac când rămâne ceva neîmpărțit?' },
  { c: 'B', poza: 'bucuros', t: 'Ce rămâne are un nume: restul. Întâi ne amintim ce știm deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Treizeci și șase împărțit la patru egal nouă. Treizeci și șase este deîmpărțitul, patru împărțitorul, nouă câtul. Proba se face prin înmulțire: nouă ori patru egal treizeci și șase.', s: { obiecte: [], creta: ['36 : 4 = 9', 'proba: 9 × 4 = 36 ✔'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Împărțirea se poate face și prin scădere repetată. Din treizeci și cinci scădem cinci de câte ori putem: de șapte ori, și ajungem la zero. Deci treizeci și cinci împărțit la cinci egal șapte.', s: { creta: ['35 − 5 − 5 − 5 − 5 − 5 − 5 − 5 = 0', 'am scăzut de 7 ori', '!35 : 5 = 7'], cretaY: 100 } },
  { c: 'B', q: { text: 'Care este proba pentru 56 : 8 = 7?', rostit: 'Care este proba pentru împărțirea: cincizeci și șase împărțit la opt egal șapte?', var: ['7 × 8 = 56', '56 × 8 = 7', '7 + 8 = 56'], corect: '7 × 8 = 56', bine: 'Corect! Câtul ori împărțitorul dă deîmpărțitul.', rau: 'Proba împărțirii se face prin înmulțire: câtul, șapte, ori împărțitorul, opt, trebuie să dea cincizeci și șase.' }, s: { creta: ['56 : 8 = 7'], cretaY: 150 } },

  // Ce este restul
  { cap: 2, c: 'B', poza: 'arata', t: 'Avem douăzeci și trei de creioane și le punem în cutii de câte cinci. Umplem patru cutii. Trei creioane rămân afară: nu mai ajung pentru o cutie plină.', s: { obiecte: CREIOANE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem: douăzeci și trei împărțit la cinci egal patru, rest trei. Împărțirea cu rest are patru termeni: deîmpărțitul, împărțitorul, câtul și restul.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Cu scăderea repetată se vede bine. Din douăzeci și trei scădem cinci de patru ori și rămâne trei. Din trei nu mai putem scădea cinci, deci ne oprim. Patru este câtul, trei este restul.', s: { obiecte: [], creta: ['23 − 5 − 5 − 5 − 5 = 3', 'de 4 ori → câtul 4', 'rămâne 3 → restul 3'], cretaY: 100 } },
  { c: 'B', q: { text: 'În 23 : 5 = 4 rest 3, ce arată 4?', rostit: 'În douăzeci și trei împărțit la cinci egal patru, rest trei, ce arată patru?', var: ['cutiile pline', 'creioanele rămase', 'creioanele dintr-o cutie'], corect: 'cutiile pline', bine: 'Bravo! Patru este câtul: câte cutii pline am făcut. Trei este restul, creioanele rămase.', rau: 'Patru este câtul, adică numărul cutiilor pline. Creioanele rămase sunt restul, trei, iar într-o cutie sunt cinci.' }, s: { obiecte: CREIOANE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când nu rămâne nimic, restul este zero și împărțirea este exactă. Douăzeci împărțit la cinci egal patru, rest zero. Când rămâne ceva, avem o împărțire cu rest.', s: { obiecte: [], creta: ['20 : 5 = 4 rest 0 → exactă', '23 : 5 = 4 rest 3 → cu rest'], cretaY: 130 } },
  { c: 'B', q: { text: 'Care împărțire este exactă?', rostit: 'Care dintre împărțirile patruzeci și opt la șase, patruzeci și șapte la șase și cincizeci la șase este exactă?', var: ['48 : 6', '47 : 6', '50 : 6'], corect: '48 : 6', bine: 'Corect! Patruzeci și opt împărțit la șase egal opt, rest zero.', rau: 'Șase ori opt fac patruzeci și opt, deci patruzeci și opt se împarte exact. Celelalte două lasă rest.' }, s: { creta: [] } },

  // Restul și împărțitorul
  { cap: 3, c: 'B', poza: 'arata', t: 'Privește ce se întâmplă când împărțim la patru numerele de la șaisprezece la douăzeci și unu. Restul crește: zero, unu, doi, trei. La douăzeci se face o grupă nouă, iar restul revine la zero.', s: { obiecte: SIR, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cea mai importantă regulă: restul este întotdeauna mai mic decât împărțitorul. La împărțirea la patru, restul poate fi doar zero, unu, doi sau trei. Cel mai mare rest este trei, cu unu mai puțin decât împărțitorul.', s: { obiecte: [], creta: ['restul < împărțitorul', 'la 4: restul 0, 1, 2 sau 3', '!cel mai mare rest: 4 − 1 = 3'], cretaY: 100 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mie îmi iese un rest mai mare decât împărțitorul?' },
  { c: 'B', poza: 'arata', t: 'Atunci împărțitorul mai încape cel puțin o dată. Mărești câtul și scazi încă o dată, până când restul este mai mic decât împărțitorul.' },
  { c: 'B', poza: 'arata', t: 'Un caz cunoscut: la împărțirea la doi, restul este zero sau unu. Numerele pare, ca patruzeci și opt, se împart exact la doi. Numerele impare, ca patruzeci și nouă, dau restul unu.', s: { creta: ['48 : 2 = 24 rest 0 → par', '49 : 2 = 24 rest 1 → impar'], cretaY: 130 } },
  { c: 'B', q: { text: 'Cel mai mare rest la împărțirea la 8 este…', rostit: 'Care este cel mai mare rest posibil la împărțirea la opt?', var: [7, 8, 1], corect: 7, bine: 'Bravo! Restul este mai mic decât opt, deci cel mult șapte.', rau: 'Restul trebuie să fie mai mic decât împărțitorul. Cel mai mare număr mai mic decât opt este șapte.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Ce resturi pot apărea la împărțirea la 3?', rostit: 'Ce resturi pot apărea la împărțirea la trei?', var: ['0, 1, 2', '1, 2, 3', '0, 1, 2, 3'], corect: '0, 1, 2', bine: 'Corect! Restul este mai mic decât trei: zero, unu sau doi.', rau: 'Restul este întotdeauna mai mic decât împărțitorul. La împărțirea la trei, el poate fi zero, unu sau doi, niciodată trei.' } },
  { c: 'B', poza: 'arata', t: 'Câtul îl găsim repede cu tabla înmulțirii. Pentru cincizeci și nouă împărțit la opt, căutăm cel mai mare rezultat din tabla lui opt care nu trece de cincizeci și nouă: cincizeci și șase. Câtul este șapte, iar restul trei.', s: { creta: ['8 × 7 = 56 ✔', '8 × 8 = 64: prea mult!', '59 − 56 = 3', '!59 : 8 = 7 rest 3'], cretaY: 70 } },
  { c: 'B', q: { text: '45 : 7 = ? rest 3', rostit: 'Patruzeci și cinci împărțit la șapte dă restul trei. Care este câtul?', var: [6, 7, 5], corect: 6, bine: 'Bravo! Șase ori șapte fac patruzeci și doi, iar până la patruzeci și cinci mai sunt trei.', rau: 'Șapte ori șapte ar fi patruzeci și nouă, prea mult. Șase ori șapte fac patruzeci și doi, iar restul este trei.' }, s: { creta: ['45 : 7 = ? rest 3'], cretaY: 150 } },

  // Împărțirea scrisă cu rest
  { cap: 4, c: 'B', poza: 'arata', t: 'Numerele mari le împărțim în scris, la fel ca împărțirile exacte. O mie trei sute optzeci și șapte împărțit la șase. Unu e mai mic decât șase, deci luăm primele două cifre: treisprezece.', s: { obiecte: [scris(1387, 6, 0), nota('n0', 'luăm 13', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Treisprezece împărțit la șase egal doi, pentru că doi ori șase fac doisprezece. Rămâne unu, mai puțin decât șase. Coborâm opt: optsprezece.', s: { obiecte: [scris(1387, 6, 1), nota('n1', '13 : 6 = 2 rest 1', 110)] } },
  { c: 'B', q: { text: 'Acum avem 18. Ce cifră scriem la cât?', rostit: 'Acum avem optsprezece. Optsprezece împărțit la șase. Ce cifră scriem la cât?', var: [3, 2, 4], corect: 3, bine: 'Corect! Trei ori șase fac optsprezece, rest zero. Coborâm apoi șapte.', rau: 'Șase încape în optsprezece de trei ori, pentru că trei ori șase fac optsprezece. Scriem trei, iar restul este zero.' } },
  { c: 'B', poza: 'bucuros', t: 'Coborâm șapte: șapte împărțit la șase egal unu, rest unu. Nu mai avem cifre de coborât, deci unu este restul. O mie trei sute optzeci și șapte împărțit la șase egal două sute treizeci și unu, rest unu.', s: { obiecte: [scris(1387, 6), nota('n1', '13 : 6 = 2 rest 1', 110), nota('n2', '18 : 6 = 3 rest 0', 170), nota('n3', '7 : 6 = 1 rest 1', 230)] } },
  { c: 'B', poza: 'arata', t: 'Și aici poate apărea zero la cât. Patru mii cinci sute douăzeci și trei împărțit la nouă. Patruzeci și cinci la nouă fac cinci. Coborâm doi, care nu se împarte la nouă: scriem zero la cât și coborâm trei. Douăzeci și trei la nouă fac doi, rest cinci.', s: { obiecte: [scris(4523, 9), nota('z1', '45 : 9 = 5 rest 0', 110), nota('z2', '2 : 9 = 0 rest 2', 170), nota('z3', '23 : 9 = 2 rest 5', 230)] } },
  { c: 'B', q: { text: '3 254 : 8 = ? rest 6', rostit: 'Trei mii două sute cincizeci și patru împărțit la opt dă restul șase. Care este câtul?', var: [406, 46, 460], corect: 406, bine: 'Bravo! Treizeci și doi la opt fac patru. Cinci nu se împarte la opt: zero la cât. Cincizeci și patru la opt fac șase, rest șase.', rau: 'După treizeci și doi coborâm cinci, care nu se împarte la opt, deci scriem zero la cât. Cincizeci și patru la opt fac șase, rest șase. Câtul este patru sute șase.' }, s: { obiecte: [], creta: ['3 254 : 8 = ? rest 6'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Un caz special: deîmpărțitul mai mic decât împărțitorul. Trei mere la cinci copii, câte un măr întreg fiecare? Nu se poate. Câtul este zero, iar restul este chiar trei.', s: { creta: ['3 : 5 = 0 rest 3'], cretaY: 150 } },

  // Proba împărțirii cu rest
  { cap: 5, c: 'B', poza: 'arata', t: 'Proba împărțirii cu rest: înmulțim câtul cu împărțitorul și adunăm restul. Trebuie să obținem deîmpărțitul. Două sute treizeci și unu ori șase egal o mie trei sute optzeci și șase, plus unu: o mie trei sute optzeci și șapte.', s: { creta: ['1 387 : 6 = 231 rest 1', 'proba: 231 × 6 = 1 386', '1 386 + 1 = 1 387 ✔'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'La probă mai verificăm un lucru: restul trebuie să fie mai mic decât împărțitorul. Unu este mai mic decât șase, deci totul e corect.', s: { creta: ['1 387 : 6 = 231 rest 1', 'proba: 231 × 6 + 1 = 1 387 ✔', 'restul: 1 < 6 ✔'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Există și o a doua probă, prin scădere și împărțire. Scădem restul din deîmpărțit: o mie trei sute optzeci și șase. Acum împărțirea iese exact, iar câtul este tot două sute treizeci și unu.', s: { creta: ['1 387 − 1 = 1 386', '1 386 : 6 = 231 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: '53 : 7 = 7 rest 4. Proba: 7 × 7 + 4 = ?', rostit: 'Cincizeci și trei împărțit la șapte egal șapte, rest patru. Facem proba: șapte ori șapte, plus patru. Cât fac?', var: [53, 49, 57], corect: 53, bine: 'Bravo! Patruzeci și nouă plus patru fac cincizeci și trei, chiar deîmpărțitul.', rau: 'Șapte ori șapte fac patruzeci și nouă. Nu uităm restul: patruzeci și nouă plus patru egal cincizeci și trei.' }, s: { creta: ['53 : 7 = 7 rest 4'], cretaY: 150 } },
  { c: 'B', q: { text: 'Dan a scris 74 : 9 = 8 rest 3. Este corect?', rostit: 'Dan a scris: șaptezeci și patru împărțit la nouă egal opt, rest trei. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Proba: opt ori nouă fac șaptezeci și doi, plus trei fac șaptezeci și cinci, nu șaptezeci și patru. Restul corect este doi.', rau: 'Facem proba: opt ori nouă fac șaptezeci și doi, plus trei fac șaptezeci și cinci. Nu am obținut deîmpărțitul, deci e greșit. Corect: opt, rest doi.' }, s: { creta: ['74 : 9 = 8 rest 3 ?'], cretaY: 150 } },

  // Aflăm deîmpărțitul
  { cap: 6, c: 'B', poza: 'arata', t: 'Proba ne ajută să aflăm un deîmpărțit necunoscut. Un număr împărțit la șase dă nouă, rest patru. Deîmpărțitul este împărțitorul ori câtul, plus restul: nouă ori șase, plus patru, egal cincizeci și opt.', s: { creta: ['? : 6 = 9 rest 4', '? = 9 × 6 + 4', '!? = 58'], cretaY: 90 } },
  { c: 'B', q: { text: '? : 7 = 12 rest 3', rostit: 'Un număr împărțit la șapte dă doisprezece, rest trei. Care este numărul?', var: [87, 84, 81], corect: 87, bine: 'Bravo! Doisprezece ori șapte fac optzeci și patru, plus trei fac optzeci și șapte.', rau: 'Înmulțim câtul cu împărțitorul: doisprezece ori șapte fac optzeci și patru. Nu uităm restul: optzeci și patru plus trei egal optzeci și șapte.' }, s: { creta: ['? : 7 = 12 rest 3'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ce numere, împărțite la cinci, dau câtul opt? Restul poate fi de la zero la patru, deci sunt cinci numere: de la patruzeci, cel mai mic, până la patruzeci și patru, cel mai mare.', s: { creta: ['40 : 5 = 8 rest 0', '41 : 5 = 8 rest 1', '42 : 5 = 8 rest 2', '43 : 5 = 8 rest 3', '44 : 5 = 8 rest 4'], cretaY: 40 } },
  { c: 'B', q: { text: 'Cel mai mare număr care împărțit la 6 dă câtul 9 este…', rostit: 'Care este cel mai mare număr care, împărțit la șase, dă câtul nouă?', var: [59, 60, 54], corect: 59, bine: 'Corect! Cel mai mare rest la împărțirea la șase este cinci: nouă ori șase, plus cinci, fac cincizeci și nouă.', rau: 'Cel mai mare rest posibil este cinci. Nouă ori șase fac cincizeci și patru, plus cinci egal cincizeci și nouă. Șaizeci ar da câtul zece.' }, s: { creta: [] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: proba poate ieși chiar dacă împărțirea e greșită. Cineva a scris cincizeci împărțit la șapte egal șase, rest opt. Șase ori șapte, plus opt, fac cincizeci! Dar restul opt este mai mare decât șapte, deci e greșit.', s: { creta: ['50 : 7 = 6 rest 8 ✘ (8 > 7)', '50 : 7 = 7 rest 1 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Este corect 38 : 5 = 6 rest 8?', rostit: 'Este corect: treizeci și opt împărțit la cinci egal șase, rest opt?', var: ['nu, restul e prea mare', 'da, proba iese'], corect: 'nu, restul e prea mare', bine: 'Bravo! Opt este mai mare decât cinci, deci cinci mai încape o dată. Corect: șapte, rest trei.', rau: 'Proba iese, dar restul opt este mai mare decât împărțitorul cinci. Din el mai scoatem un cinci: șapte, rest trei.' }, s: { creta: ['38 : 5 = 6 rest 8 ?'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: uităm restul la probă. Dacă facem doar câtul ori împărțitorul, nu obținem deîmpărțitul și credem că am greșit, deși am lucrat bine.', s: { creta: ['59 : 8 = 7 rest 3', '7 × 8 = 56 ✘ (am uitat restul)', '7 × 8 + 3 = 59 ✔'], cretaY: 100 } },
  { c: 'B', q: { text: 'Radu a scris 2 437 : 6 = 46 rest 1. Ce a uitat?', rostit: 'Radu a scris: două mii patru sute treizeci și șapte împărțit la șase egal patruzeci și șase, rest unu. Ce a uitat?', var: ['zeroul de la cât', 'restul', 'nimic'], corect: 'zeroul de la cât', bine: 'Corect! Trei nu se împarte la șase, deci la cât scriem zero. Câtul corect este patru sute șase, rest unu.', rau: 'După douăzeci și patru coborâm trei, care nu se împarte la șase: scriem zero la cât. Corect este patru sute șase, rest unu. Proba ar fi arătat greșeala.' }, s: { creta: ['2 437 : 6 = 46 rest 1 ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'În probleme, restul ne spune ce facem mai departe. Șaptezeci și unu de elevi merg în excursie cu microbuze de câte nouă locuri. Șaptezeci și unu împărțit la nouă egal șapte, rest opt.', s: { obiecte: [{ k: 'bus', e: '🚐', l: 'câte 9 locuri', m: 80, x: 312, y: 90 }], creta: ['71 : 9 = 7 rest 8'], cretaY: 220 } },
  { c: 'B', q: { text: 'De câte microbuze e nevoie?', var: [8, 7, 9], corect: 8, bine: 'Bravo! Șapte microbuze se umplu, iar cei opt elevi rămași au nevoie și ei de loc: încă un microbuz, deci opt.', rau: 'Șapte microbuze duc șaizeci și trei de elevi. Mai rămân opt elevi, care nu pot rămâne acasă, deci mai luăm un microbuz: opt.' } },
  { c: 'B', q: { text: '📕 Ai 60 de lei. O carte costă 8 lei. Câte cărți poți cumpăra?', rostit: 'Ai șaizeci de lei, iar o carte costă opt lei. Câte cărți poți cumpăra?', var: [7, 8, 4], corect: 7, bine: 'Corect! Șaizeci împărțit la opt egal șapte, rest patru. Cu patru lei nu mai ajunge pentru încă o carte.', rau: 'Șaizeci împărțit la opt egal șapte, rest patru. Pentru a opta carte ar trebui șaizeci și patru de lei, deci cumperi șapte cărți și îți rămân patru lei.' }, s: { obiecte: [{ k: 'carte', e: '📕', l: '8 lei', m: 80, x: 312, y: 90 }], creta: ['60 : 8 = 7 rest 4'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Restul apare și la timp. O săptămână are șapte zile. Cincizeci de zile înseamnă șapte săptămâni și încă o zi, pentru că cincizeci împărțit la șapte egal șapte, rest unu.', s: { obiecte: [{ k: 'cal', e: '📅', l: '1 săptămână = 7 zile', m: 80, x: 312, y: 90 }], creta: ['50 : 7 = 7 rest 1'], cretaY: 220 } },
  { c: 'B', q: { text: '🎈 100 de baloane se împart în mod egal la 8 copii. Câte primește fiecare și câte rămân?', rostit: 'O sută de baloane se împart în mod egal la opt copii. Câte baloane primește fiecare copil și câte rămân?', var: ['câte 12, rămân 4', 'câte 13, rămân 0', 'câte 11, rămân 12'], corect: 'câte 12, rămân 4', bine: 'Bravo! O sută împărțit la opt egal doisprezece, rest patru. Proba: doisprezece ori opt, plus patru, fac o sută.', rau: 'Doisprezece ori opt fac nouăzeci și șase. Până la o sută mai sunt patru, deci fiecare primește doisprezece și rămân patru. Unsprezece, rest doisprezece, nu e bine: restul ar fi mai mare decât opt.' }, s: { obiecte: [{ k: 'bal', e: '🎈', l: '100 de baloane', m: 80, x: 312, y: 90 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Restul e mai mic decât împărțitorul, la probă adun restul, iar în probleme mă gândesc ce fac cu ce a rămas.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Termenii: deîmpărțitul, împărțitorul, câtul și restul.', 'Restul este întotdeauna mai mic decât împărțitorul.', 'Restul zero: împărțirea este exactă.', 'Cel mai mare rest este cu 1 mai mic decât împărțitorul.', 'Proba: câtul ori împărțitorul, plus restul, dă deîmpărțitul.', 'Deîmpărțitul necunoscut: împărțitorul ori câtul, plus restul.', 'În probleme ne gândim ce facem cu restul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Împărțirea cu rest are patru termeni: deîmpărțit : împărțitor = cât rest … (23 : 5 = 4 rest 3).',
    'Restul este întotdeauna mai mic decât împărțitorul. Cel mai mare rest la împărțirea la 4 este 3.',
    'Când restul este 0, împărțirea este exactă.',
    'Dacă deîmpărțitul este mai mic decât împărțitorul, câtul este 0, iar restul este chiar deîmpărțitul (3 : 5 = 0 rest 3).',
    'Proba: cât × împărțitor + rest = deîmpărțit (231 × 6 + 1 = 1 387); verificăm și că restul e mai mic decât împărțitorul.',
    'A doua probă: (deîmpărțit − rest) : împărțitor = cât (1 386 : 6 = 231).',
    'Deîmpărțitul necunoscut: ? : 6 = 9 rest 4, deci ? = 9 × 6 + 4 = 58.',
    'În probleme, restul ne spune ce facem: mai luăm un microbuz sau nu ne mai ajung banii.',
  ],
  cuvinte: [
    { cuvant: 'rest', sens: 'ce rămâne neîmpărțit la o împărțire' },
    { cuvant: 'împărțire exactă', sens: 'împărțire cu restul zero' },
    { cuvant: 'proba', sens: 'verificarea unui calcul printr-o altă operație' },
  ],
  intrebari: [
    { q: 'Ce resturi pot apărea la împărțirea la 5?', r: '0, 1, 2, 3, 4' },
    { q: 'Calculează și fă proba: 1 459 : 7.', r: '208 rest 3; proba: 208 × 7 + 3 = 1 459' },
    { q: 'Ce număr împărțit la 8 dă 6 rest 5?', r: '53 (6 × 8 + 5)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Restul este mai mic decât împărțitorul. Proba: câtul ori împărțitorul, plus restul, dă deîmpărțitul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('29 : 6 = 4 rest ?', 'Douăzeci și nouă împărțit la șase egal patru, rest cât?', 5, [3, 4], 'Patru ori șase egal douăzeci și patru. Cât mai e până la douăzeci și nouă?'),
    e('Care împărțire este exactă?', 'Care dintre împărțirile șaizeci și trei la nouă, șaizeci și patru la nouă și șaizeci și doi la nouă este exactă?', '63 : 9', ['64 : 9', '62 : 9'], 'Caută în tabla lui nouă.'),
    e('44 : 6 = 7 rest 2. Proba: 7 × 6 + 2 = ?', 'Patruzeci și patru împărțit la șase egal șapte, rest doi. Facem proba: șapte ori șase, plus doi. Cât fac?', 44, [42, 50], 'Înmulțește câtul cu împărțitorul, apoi adună restul.'),
    e('Cel mai mare rest la împărțirea la 9 este…', 'Care este cel mai mare rest posibil la împărțirea la nouă?', 8, [9, 1], 'Restul este cu cel puțin unu mai mic decât împărțitorul.'),
    e('61 : 8 = ? rest 5', 'Șaizeci și unu împărțit la opt dă restul cinci. Care este câtul?', 7, [6, 8], 'Caută în tabla lui opt cel mai mare rezultat care nu trece de șaizeci și unu.'),
    // mediu
    e('3 : 7 = ? rest 3', 'Trei împărțit la șapte dă restul trei. Care este câtul?', 0, [3, 1], 'Deîmpărțitul e mai mic decât împărțitorul: șapte nu încape nici măcar o dată.'),
    e('? : 6 = 12 rest 5', 'Un număr împărțit la șase dă doisprezece, rest cinci. Care este numărul?', 77, [72, 67], 'Deîmpărțitul este câtul ori împărțitorul, plus restul.'),
    e('846 : 5 = ? rest 1', 'Opt sute patruzeci și șase împărțit la cinci dă restul unu. Care este câtul?', 169, [168, 170], 'Primul grup este opt; apoi coborâi patru.'),
    e('4 813 : 6 = ? rest 1', 'Patru mii opt sute treisprezece împărțit la șase dă restul unu. Care este câtul?', 802, [82, 812], 'După patruzeci și opt coborâm unu, care nu se împarte la șase: scriem zero la cât.'),
    e('Dan a scris 89 : 9 = 8 rest 17. Care este câtul corect?', 'Dan a scris: optzeci și nouă împărțit la nouă egal opt, rest șaptesprezece. Care este câtul corect?', 9, [8, 10], 'Restul șaptesprezece e mai mare decât nouă, deci nouă mai încape o dată.'),
    // de gândire
    e('🚡 53 de turiști urcă cu telecabine de câte 6 locuri. De câte drumuri e nevoie?', 'Cincizeci și trei de turiști urcă pe munte cu o telecabină de șase locuri. De câte drumuri e nevoie ca să urce toți?', 9, [8, 5], 'Cincizeci și trei împărțit la șase egal opt, rest cinci. Și cei cinci rămași trebuie să urce.'),
    e('📒 Ai 75 de lei. Un caiet costă 9 lei. Câte caiete poți cumpăra?', 'Ai șaptezeci și cinci de lei, iar un caiet costă nouă lei. Câte caiete poți cumpăra?', 8, [9, 3], 'Șaptezeci și cinci împărțit la nouă egal opt, rest trei. Cu restul nu mai ajunge pentru încă un caiet.'),
    e('Cel mai mare număr care împărțit la 7 dă câtul 11 este…', 'Care este cel mai mare număr care, împărțit la șapte, dă câtul unsprezece?', 83, [77, 84], 'Cel mai mare rest la împărțirea la șapte este șase.'),
    e('700 004 : 7 = ? rest 4', 'Șapte sute de mii patru împărțit la șapte dă restul patru. Care este câtul?', '100 000', ['10 000', '100 001'], 'Șapte la șapte fac unu, apoi la fiecare cifră coborâtă care nu se împarte scriem zero la cât.'),
  ];
}
