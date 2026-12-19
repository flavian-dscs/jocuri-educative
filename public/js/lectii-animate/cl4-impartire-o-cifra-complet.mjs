// Matematică, clasa a IV-a (varianta Completă): Împărțirea numerelor până la 1 000 000 la un număr de o cifră, cu rest zero, pe larg:
// termenii (deîmpărțit, împărțitor, cât, rest), împărțirea numerelor rotunde, împărțirea în minte prin descompunere (nu doar pe ordine),
// algoritmul împărțirii scrise în cinci mișcări, aflarea numărului de cifre ale câtului, proba prin înmulțire; capcanele (zero în
// interiorul câtului, zero la sfârșitul câtului, cifra prea mică la cât); probleme: împărțirea în grupe egale, „de câteva ori mai puțin”,
// factorul necunoscut. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-impartire-o-cifra-complet', baza: 'cl4-impartire-o-cifra', titlu: 'Împărțirea la un număr de o cifră (rest zero)', icon: '➗', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-impartire-o-cifra-rest-zero'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
// termenii împărțirii: 846 : 2 = 423
const TERMENI = [
  { k: 'td', w: '846', m: 52, x: 130, y: 100 }, { k: 'top', w: ':', m: 52, x: 225, y: 100 }, { k: 'ti', w: '2', m: 52, x: 290, y: 100 },
  { k: 'teg', w: '=', m: 52, x: 360, y: 100 }, { k: 'tc', w: '423', m: 52, x: 470, y: 100, c: '#86efac' },
  { k: 'ld', w: 'deîmpărțitul', box: true, bg: '#fde68a', m: 20, x: 130, y: 190 },
  { k: 'li', w: 'împărțitorul', box: true, bg: '#bfdbfe', m: 20, x: 290, y: 190 },
  { k: 'lc', w: 'câtul', box: true, bg: '#bbf7d0', m: 20, x: 470, y: 190 },
];
// cele cinci mișcări care se repetă
const ALGORITM = ['împărțim', 'înmulțim', 'scădem', 'comparăm restul', 'coborâm'].map((w, i) => ({ k: `al${i}`, w: `${i + 1}. ${w}`, box: true, bg: '#bfdbfe', m: 18, x: 528, y: 120 + i * 50 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg împărțirea numerelor mari la un număr de o cifră: în minte, în scris, cu zero la cât și cu proba.' },
  { c: 'C', poza: 'gandeste', t: 'Tabla împărțirii o știu. Dar numerele de cinci sau șase cifre mă sperie puțin.' },
  { c: 'B', poza: 'arata', t: 'Le îmblânzim împreună! Întâi, termenii. În opt sute patruzeci și șase împărțit la doi egal patru sute douăzeci și trei, primul număr este deîmpărțitul, doi este împărțitorul, iar rezultatul este câtul.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Azi lucrăm doar împărțiri în care, la sfârșit, nu rămâne nimic: spunem că restul este zero. Începem cu numere rotunde. Patru mii opt sute înseamnă patruzeci și opt de sute. Patruzeci și opt împărțit la șase fac opt, deci obținem opt sute.', s: { obiecte: [], creta: ['4 800 : 6', '= 48 de sute : 6', '!= 8 sute = 800'], cretaY: 90 } },
  { c: 'B', q: { text: '35 000 : 7 = ?', rostit: 'Treizeci și cinci de mii împărțit la șapte. Cât fac?', var: ['5 000', 500, '50 000'], corect: '5 000', bine: 'Bravo! Ne gândim la mii: treizeci și cinci împărțit la șapte fac cinci, deci treizeci și cinci de mii împărțit la șapte fac cinci mii.', rau: 'Treizeci și cinci de mii înseamnă treizeci și cinci de bucăți de câte o mie. Împărțite la șapte, dau câte cinci, adică cinci mii.' }, s: { creta: ['35 000 : 7 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când numărul nu e rotund, îl desfacem în bucăți ușor de împărțit. Opt sute patruzeci și șase împărțit la doi: împărțim la doi pe rând sutele, zecile și unitățile, apoi adunăm câturile.', s: { creta: ['846 : 2 = 800 : 2 + 40 : 2 + 6 : 2', '= 400 + 20 + 3', '!= 423'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Bucățile nu trebuie să fie neapărat sute, zeci și unități. Șapte sute nu se împarte exact la trei, dar șase sute și o sută douăzeci se împart. Așa aflăm că șapte sute douăzeci și șase împărțit la trei fac două sute patruzeci și doi.', s: { creta: ['726 = 600 + 120 + 6', '726 : 3 = 600 : 3 + 120 : 3 + 6 : 3', '= 200 + 40 + 2', '!= 242'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Pentru numere mai mari folosim împărțirea în scris. O facem pe aceeași, ca să vezi că iese la fel. Începem din stânga, de la ordinul cel mai mare: sutele.', s: { obiecte: [scris(726, 3, 0), nota('g', 'începem cu 7', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Șapte împărțit la trei încape de două ori. Scriem doi la cât. Doi ori trei fac șase, iar șapte minus șase rămâne unu. Unu este mai mic decât trei, deci e bine. Lângă el coborâm cifra doi.', s: { obiecte: [scris(726, 3, 1), nota('n1', '7 : 3 = 2 rest 1', 110)] } },
  { c: 'B', q: { text: 'Acum avem 12. Ce cifră scriem la cât?', rostit: 'Acum avem doisprezece. Doisprezece împărțit la trei. Ce cifră scriem la cât?', var: [4, 3, 2], corect: 4, bine: 'Corect! Patru ori trei fac doisprezece, iar doisprezece minus doisprezece fac zero.', rau: 'Trei încape în doisprezece de patru ori: patru ori trei fac doisprezece. Scriem patru la cât.' } },
  { c: 'B', poza: 'bucuros', t: 'Doisprezece minus doisprezece fac zero. Lângă zero coborâm șase: șase la trei fac doi, rest zero. Câtul este două sute patruzeci și doi, la fel ca în minte!', s: { obiecte: [scris(726, 3), nota('n1', '7 : 3 = 2 rest 1', 110), nota('n2', '12 : 3 = 4 rest 0', 170), nota('n3', '6 : 3 = 2 rest 0', 230)] } },
  { c: 'B', poza: 'arata', t: 'Acesta este algoritmul împărțirii: cinci mișcări care se repetă, mereu în aceeași ordine. Împărțim, înmulțim, scădem, comparăm restul cu împărțitorul și coborâm cifra următoare.', s: { obiecte: [scris(726, 3), ...ALGORITM] } },
  { c: 'B', poza: 'arata', t: 'Înainte să începem, putem afla câte cifre are câtul. La două mii șapte sute patruzeci și patru împărțit la șapte, doi este mai mic decât șapte. Primul grup este douăzeci și șapte de sute, deci câtul începe cu sutele și are trei cifre.', s: { obiecte: [scris(2744, 7, 0), nota('g', 'începem cu 27', 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Douăzeci și șapte la șapte fac trei, rămân șase. Coborâm patru: șaizeci și patru la șapte fac nouă, rămâne unu. Coborâm patru: paisprezece la șapte fac doi. Câtul are într-adevăr trei cifre: trei sute nouăzeci și doi.', s: { obiecte: [scris(2744, 7), nota('b1', '27 : 7 = 3 rest 6', 110), nota('b2', '64 : 7 = 9 rest 1', 170), nota('b3', '14 : 7 = 2 rest 0', 230)] } },
  { c: 'B', q: { text: 'Câte cifre are câtul la 41 536 : 8?', rostit: 'Patruzeci și unu de mii cinci sute treizeci și șase împărțit la opt. Câte cifre va avea câtul?', var: [4, 5, 3], corect: 4, bine: 'Bravo! Patru este mai mic decât opt, deci primul grup este patruzeci și unu de mii. Câtul începe cu miile și are patru cifre: cinci mii o sută nouăzeci și doi.', rau: 'Patru nu se împarte la opt, așa că primul grup este patruzeci și unu, adică mii. Câtul începe cu miile, deci are patru cifre.' }, s: { obiecte: [], creta: ['41 536 : 8'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu te urmăresc. Împărțim o mie nouă sute cincizeci și doi la patru. Spune-mi fiecare mișcare.', s: { obiecte: [scris(1952, 4, 0)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Unu nu se împarte la patru, deci iau nouăsprezece. Patru încape de patru ori: patru ori patru fac șaisprezece și rămân trei. Cobor cinci.', s: { obiecte: [scris(1952, 4, 1), nota('c1', '19 : 4 = 4 rest 3', 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Treizeci și cinci la patru fac opt: opt ori patru fac treizeci și doi, rămân trei. Cobor doi: treizeci și doi la patru fac opt. Câtul este patru sute optzeci și opt.', s: { obiecte: [scris(1952, 4), nota('c1', '19 : 4 = 4 rest 3', 110), nota('c2', '35 : 4 = 8 rest 3', 170), nota('c3', '32 : 4 = 8 rest 0', 230)] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Acum proba. Proba împărțirii se face prin înmulțire: câtul ori împărțitorul trebuie să dea deîmpărțitul. Patru sute optzeci și opt ori patru fac o mie nouă sute cincizeci și doi.', s: { obiecte: [], creta: ['1 952 : 4 = 488', 'proba: 488 × 4 = 1 952 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: '2 385 : 5 = ?', rostit: 'Două mii trei sute optzeci și cinci împărțit la cinci. Cât fac?', var: [477, 457, 467], corect: 477, bine: 'Excelent! Douăzeci și trei la cinci fac patru, rămân trei. Treizeci și opt la cinci fac șapte, rămân trei. Treizeci și cinci la cinci fac șapte. Proba: patru sute șaptezeci și șapte ori cinci fac două mii trei sute optzeci și cinci.', rau: 'Primul grup este douăzeci și trei: patru, rest trei. Coborâm opt: treizeci și opt la cinci fac șapte, rest trei. Coborâm cinci: treizeci și cinci la cinci fac șapte. Câtul este patru sute șaptezeci și șapte.' }, s: { creta: ['2 385 : 5 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană, cea mai des întâlnită: zeroul din cât. La șase sute optsprezece împărțit la trei, după primul pas coborâm unu. Dar unu nu se împarte la trei: trei încape în unu de zero ori.', s: { obiecte: [scris(618, 3, 0), nota('z1', '6 : 3 = 2 rest 0', 110), nota('z2', '1 : 3 = 0 rest 1', 170)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem zero la cât și coborâm și cifra opt. Optsprezece la trei fac șase. Câtul este două sute șase. Dacă uităm zeroul, obținem douăzeci și șase, iar proba ne arată imediat greșeala.', s: { obiecte: [scris(618, 3), nota('z1', '6 : 3 = 2 rest 0', 110), nota('z2', '1 : 3 = 0 rest 1', 170), nota('z3', '18 : 3 = 6 rest 0', 230)] } },
  { c: 'B', q: { text: 'Un copil a scris 3 648 : 6 = 68. Proba: 68 × 6 = 408. Este corect?', rostit: 'Un copil a scris: trei mii șase sute patruzeci și opt împărțit la șase egal șaizeci și opt. Facem proba: șaizeci și opt ori șase fac patru sute opt. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Proba nu dă trei mii șase sute patruzeci și opt, deci este greșit. După treizeci și șase coborâm patru, care nu se împarte la șase, așa că scriem zero la cât. Corect este șase sute opt.', rau: 'Patru sute opt nu este trei mii șase sute patruzeci și opt, deci împărțirea e greșită. S-a uitat zeroul de la cât: corect este șase sute opt.' }, s: { obiecte: [], creta: ['3 648 : 6 = 68 ?', 'proba: 68 × 6 = 408'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zerourile de la sfârșit. La patru mii cinci sute douăzeci împărțit la patru, ultima cifră coborâtă este zero. Zero împărțit la patru fac zero, iar acest zero se scrie la cât!', s: { obiecte: [scris(4520, 4)], creta: ['proba: 1 130 × 4 = 4 520 ✔'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o cifră prea mică la cât. Dacă la treizeci și cinci împărțit la patru scriem șapte, rămân șapte, adică mai mult decât împărțitorul. E semn că patru mai încape o dată: cifra corectă este opt.', s: { obiecte: [], creta: ['35 : 4 → 7; 35 − 28 = 7 ✘', '7 nu este mai mic decât 4', '35 : 4 → 8; 35 − 32 = 3 ✔'], cretaY: 100 } },
  { c: 'B', q: { text: 'În 2 976 : 6, primul grup este 29. Ce cifră scriem la cât?', rostit: 'În două mii nouă sute șaptezeci și șase împărțit la șase, primul grup este douăzeci și nouă. Ce cifră scriem la cât?', var: [4, 5, 3], corect: 4, bine: 'Corect! Patru ori șase fac douăzeci și patru, iar restul, cinci, este mai mic decât șase. Cu cinci ar fi fost treizeci, prea mult.', rau: 'Căutăm cel mai mare număr care, înmulțit cu șase, nu trece de douăzeci și nouă: patru, pentru că patru ori șase fac douăzeci și patru. Cu trei, restul ar fi unsprezece, mai mare decât șase.' }, s: { creta: ['2 976 : 6 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă. O fabrică a produs o sută douăzeci și cinci de mii patru sute nouăzeci și șase de creioane. Le pune în cutii de câte șase. De câte cutii are nevoie?', s: { obiecte: [{ k: 'creion', e: '✏️', l: '125 496 de creioane', m: 70, x: 180, y: 110 }, { k: 'cutie', e: '📦', l: 'câte 6 într-o cutie', m: 70, x: 444, y: 110 }], creta: ['125 496 : 6 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Primul grup este doisprezece: doi. Coborâm cinci, care nu se împarte la șase, deci scriem zero și coborâm patru. Mai departe: cincizeci și patru, apoi nouă, apoi treizeci și șase. Sunt douăzeci de mii nouă sute șaisprezece cutii.', s: { obiecte: [scris(125496, 6), { k: 'cutie', e: '📦', m: 60, x: 540, y: 300 }], creta: [] } },
  { c: 'B', q: { text: 'Proba: 20 916 × 6 = ?', rostit: 'Facem proba: douăzeci de mii nouă sute șaisprezece ori șase. Cât fac?', var: ['125 496', '125 466', '120 496'], corect: '125 496', bine: 'Bravo! Proba dă exact deîmpărțitul, deci împărțirea este corectă.', rau: 'Înmulțim pe rând de la unități: șase ori șase fac treizeci și șase, scriem șase și ținem minte trei, și tot așa. Rezultatul este o sută douăzeci și cinci de mii patru sute nouăzeci și șase, adică deîmpărțitul.' } },
  { c: 'B', poza: 'arata', t: 'Altă problemă. Un scuter costă două mii opt sute patruzeci de lei. O trotinetă costă de patru ori mai puțin. Când ceva este de patru ori mai puțin, împărțim la patru. Cât costă trotineta?', s: { obiecte: [{ k: 'scuter', e: '🛵', l: '2 840 lei', m: 70, x: 180, y: 110 }, { k: 'trotineta', e: '🛴', l: 'de 4 ori mai puțin', m: 70, x: 444, y: 110 }], creta: ['2 840 : 4 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '2 840 : 4 = ?', rostit: 'Două mii opt sute patruzeci împărțit la patru. Cât costă trotineta?', var: [710, 71, 701], corect: 710, bine: 'Corect! Douăzeci și opt la patru fac șapte, patru la patru fac unu, iar zero la patru fac zero. Trotineta costă șapte sute zece lei.', rau: 'Primul grup este douăzeci și opt: șapte. Coborâm patru: unu. Coborâm zero: zero la patru fac zero, iar zeroul se scrie la cât. Șapte sute zece lei.' } },
  { c: 'B', poza: 'arata', t: 'Ultima: m-am gândit la un număr, l-am înmulțit cu șapte și am obținut o mie șase sute treizeci și opt. Numărul este un factor necunoscut. Îl aflăm împărțind produsul la celălalt factor.', s: { obiecte: [], creta: ['? × 7 = 1 638', '? = 1 638 : 7', '!? = 234', 'proba: 234 × 7 = 1 638 ✔'], cretaY: 60 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aflu câte cifre are câtul, apoi împart, înmulțesc, scad, compar și cobor. Nu uit zerourile de la cât și fac proba.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte algoritmul împărțirii la un număr de o cifră.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțirea la un număr de o cifră', randuri: ['Începem din stânga, cu primul grup care se poate împărți.', 'Împărțim, înmulțim, scădem, comparăm, coborâm.', 'Restul de la fiecare pas e mai mic decât împărțitorul.', 'Dacă grupul nu se împarte, scriem 0 la cât.', 'Proba: câtul ori împărțitorul dă deîmpărțitul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Începe din stânga. Împarte, înmulțește, scade, compară restul și coboară cifra următoare. Fă proba cu înmulțirea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6 300 : 9 = ?', 'Șase mii trei sute împărțit la nouă. Cât fac?', 700, [70, '7 000'], 'Șase mii trei sute înseamnă șaizeci și trei de sute.'),
    b('864 : 2 = ?', 'Opt sute șaizeci și patru împărțit la doi. Cât fac?', 432, [423, 862], 'Împarte la doi pe rând sutele, zecile și unitățile.'),
    b('1 288 : 4 = ?', 'O mie două sute optzeci și opt împărțit la patru. Cât fac?', 322, [312, 232], 'Primul grup este doisprezece.'),
    // mediu
    e('3 618 : 9 = ?', 'Trei mii șase sute optsprezece împărțit la nouă. Cât fac?', 402, [42, 420], 'Când coborâi unu, nu se împarte la nouă: scrie zero la cât.'),
    e('7 560 : 5 = ?', 'Șapte mii cinci sute șaizeci împărțit la cinci. Cât fac?', '1 512', ['1 502', '1 521']),
    e('Care este proba pentru 4 932 : 6 = 822?', 'Care este proba pentru împărțirea: patru mii nouă sute treizeci și doi împărțit la șase egal opt sute douăzeci și doi?', '822 × 6 = 4 932', ['822 + 6 = 4 932', '4 932 × 6 = 822'], 'Proba împărțirii se face prin înmulțire: câtul ori împărțitorul.'),
    // de gândire
    e('? × 8 = 30 456', 'Un număr înmulțit cu opt dă treizeci de mii patru sute cincizeci și șase. Care este numărul?', '3 807', ['3 087', '387'], 'Factorul necunoscut îl afli împărțind produsul la opt. Atenție la zeroul de la cât.'),
    e('🌲 O pepinieră împarte 245 160 de puieți în mod egal la 8 școli. Câți puieți primește o școală?', 'O pepinieră împarte două sute patruzeci și cinci de mii o sută șaizeci de puieți în mod egal la opt școli. Câți puieți primește o școală?', '30 645', ['3 645', '30 465'], 'Primul grup este douăzeci și patru. Apoi coborâi cinci, care nu se împarte la opt: scrie zero la cât.'),
  ];
}
