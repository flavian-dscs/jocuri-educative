// Matematică, clasa a IV-a: Înmulțirea cu un număr de două cifre, pe larg: factorii, produsul și produsele parțiale,
// înmulțirea cu zeci întregi, desfacerea factorului de două cifre, scrierea în coloană cu „ținem minte”, rândul scris întreg
// și apoi decalat (zeroul lăsat deoparte), zero în mijlocul primului factor, schimbarea ordinii factorilor (sus, numărul mai lung),
// capcane (rândul nedecalat, cifra ținută minte adunată înainte, factorul care se termină cu zero), verificarea prin estimare,
// probleme din viața reală (mașinuțe puse în cutii, bilete la muzeu). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-doua-cifre-complet', baza: 'cl4-inmultire-doua-cifre', titlu: 'Înmulțim cu un număr de două cifre', icon: '🧮', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-doua-cifre'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// numerele mari se scriu cu cifrele grupate câte trei: 3 848
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
const LINIE = svg('<rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/>', 100, 10);
// înmulțirea în coloană: cifra de rang i (0 = unități) stă la x = XC(i); fiecare produs parțial are culoarea lui
const XC = (i) => 520 - i * 46;
const CUL = ['#93c5fd', '#fdba74', '#f9a8d4'];
const cifre = (k, nr, y, de = 0, alt = {}) => String(nr).split('').reverse().map((d, i) => ({ k: `${k}${i + de}`, w: d, m: 36, x: XC(i + de), y, ...alt }));
// a × b în coloană; `pasi` = câte produse parțiale se văd (unul în plus = și produsul).
// mod: 'dec' = rândurile decalate, fără zerouri; 'plin' = rândul scris întreg, cu zerourile de la sfârșit; 'tai' = zerourile tăiate.
// gresit(r, j) = cu câte locuri se mută (greșit) rândul j; rândurile mutate greșit și produsul ies cu roșu
const coloana = (p, a, b, { pasi = 0, mod = 'dec', gresit = null } = {}) => {
  const randuri = String(b).split('').reverse().map(Number).map((d, i) => ({ d, i })).filter((r) => r.d !== 0);
  const ob = [...cifre(`${p}a`, a, 36), { k: `${p}x`, w: '×', m: 36, x: 240, y: 78 }, ...cifre(`${p}b`, b, 78), { k: `${p}l1`, img: LINIE, m: 320, h: 10, x: 385, y: 101 }];
  let total = 0;
  randuri.forEach((r, j) => {
    if (pasi < j + 1) return;
    const y = 130 + 40 * j, dec = gresit ? gresit(r, j) : r.i, rau = dec !== r.i;
    const alt = { c: rau ? '#fca5a5' : CUL[j], lumina: rau || pasi === j + 1 };
    total += a * r.d * 10 ** dec;
    ob.push(...cifre(`${p}r${j}`, a * r.d, y, dec, alt), { k: `${p}e${j}`, w: `× ${fmt(r.d * 10 ** r.i)}`, m: 20, c: '#fde68a', x: 105, y });
    if (mod !== 'dec' && !gresit) for (let z = 0; z < r.i; z++) ob.push({ k: `${p}r${j}z${z}`, w: '0', m: 36, x: XC(z), y, ...alt, ...(mod === 'tai' ? { c: '#94a3b8', tai: true } : {}) });
  });
  if (pasi >= 2) ob.push({ k: `${p}plus`, w: '+', m: 36, x: 240, y: 170 });
  if (pasi > randuri.length) {
    const y = 130 + 40 * randuri.length;
    ob.push({ k: `${p}l2`, img: LINIE, m: 320, h: 10, x: 385, y: y - 15 }, ...cifre(`${p}t`, total, y + 18, 0, { c: gresit ? '#fca5a5' : '#86efac', lumina: true }));
  }
  return ob;
};
const TERMENI = [
  { k: 'f1', w: '148', m: 52, x: 130, y: 110 }, { k: 'ori', w: '×', m: 52, x: 210, y: 110 }, { k: 'f2', w: '26', m: 52, x: 280, y: 110 },
  { k: 'eg', w: '=', m: 52, x: 350, y: 110 }, { k: 'pr', w: '3 848', m: 52, x: 470, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 130, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 280, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 470, y: 200 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi înmulțim pe larg un număr de cel mult trei cifre cu un număr de două cifre. Produsul poate ajunge la zeci de mii, așa că lucrăm cu grijă.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia, produsul nu trecea de o mie. Acum ce se schimbă?' },
  { c: 'B', poza: 'arata', t: 'Se schimbă mărimea numerelor, nu metoda. Numerele înmulțite sunt factorii, iar rezultatul este produsul. Rândurile pe care le adunăm în coloană se numesc produse parțiale.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Prima unealtă: înmulțirea cu zeci întregi. O sută douăzeci și trei ori treizeci înseamnă o sută douăzeci și trei ori trei, apoi ori zece. Trei sute șaizeci și nouă devine trei mii șase sute nouăzeci.', s: { obiecte: [], creta: ['123 × 30 = 123 × 3 × 10', '= 369 × 10 = 3 690'], cretaY: 110 } },
  { c: 'B', q: { text: '214 × 40 = ?', rostit: 'Două sute paisprezece ori patruzeci. Cât fac?', var: ['8 560', '856', '85 600'], corect: '8 560', bine: 'Bravo! Două sute paisprezece ori patru egal opt sute cincizeci și șase, iar ori zece, opt mii cinci sute șaizeci.', rau: 'Patruzeci înseamnă patru zeci. Două sute paisprezece ori patru egal opt sute cincizeci și șase, apoi adăugăm un zero: opt mii cinci sute șaizeci.' }, s: { creta: ['214 × 40 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O problemă de la brutărie. Un brutar coace în fiecare zi o sută patruzeci și opt de pâini. Câte pâini coace în douăzeci și șase de zile?', s: { obiecte: [{ k: 'paine', e: '🍞', l: '148 de pâini pe zi, 26 de zile', m: 100, x: 312, y: 120 }], creta: ['148 × 26 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Desfacem douăzeci și șase în șase și douăzeci. O sută patruzeci și opt ori șase egal opt sute optzeci și opt. O sută patruzeci și opt ori douăzeci egal două mii nouă sute șaizeci. Împreună: trei mii opt sute patruzeci și opt.', s: { obiecte: [], creta: ['148 × 26 = 148 × 6 + 148 × 20', '= 888 + 2 960', '!= 3 848'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Aceleași calcule le scriem în coloană, mai pe scurt. Primul produs parțial: o sută patruzeci și opt ori șase. Opt ori șase egal patruzeci și opt: scriem opt și ținem minte patru.', s: { obiecte: coloana('a', 148, 26, { pasi: 1 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Patru ori șase egal douăzeci și patru, plus patru, douăzeci și opt: scriem opt și ținem minte doi. Unu ori șase egal șase, plus doi, opt. Primul produs parțial: opt sute optzeci și opt.' },
  { c: 'B', poza: 'arata', t: 'Al doilea produs parțial: o sută patruzeci și opt ori douăzeci. Întâi îl scriem întreg, cu zero la unități: două mii nouă sute șaizeci.', s: { obiecte: coloana('a', 148, 26, { pasi: 2, mod: 'plin' }) } },
  { c: 'B', poza: 'arata', t: 'Zeroul de la sfârșit se poate lăsa deoparte. Atunci rândul se scrie decalat, adică mutat cu un loc spre stânga, sub zeci. Valoarea lui rămâne aceeași.', s: { obiecte: coloana('a', 148, 26, { pasi: 2, mod: 'tai' }) } },
  { c: 'B', poza: 'bucuros', t: 'Adunăm produsele parțiale, cifră sub cifră. Opt sute optzeci și opt plus două mii nouă sute șaizeci egal trei mii opt sute patruzeci și opt de pâini.', s: { obiecte: coloana('a', 148, 26, { pasi: 3 }) } },
  { c: 'B', q: { text: 'Rândul decalat 296 înseamnă de fapt:', rostit: 'În coloană, rândul decalat, două sute nouăzeci și șase, înseamnă de fapt ce număr?', var: ['2 960', '296', '29 600'], corect: '2 960', bine: 'Exact! Rândul începe sub zeci, deci are un zero ascuns la unități: două mii nouă sute șaizeci.', rau: 'Rândul decalat începe sub zeci. Locul gol de la unități ține un zero, deci rândul înseamnă două mii nouă sute șaizeci.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrăm împreună: trei sute cinci ori douăzeci și șapte. Atenție, primul factor are zero la zeci! Tu calculezi, eu scriu.', s: { obiecte: coloana('b', 305, 27) } },
  { c: 'C', poza: 'gandeste', t: 'Cinci ori șapte egal treizeci și cinci: scriu cinci, țin minte trei. Zero ori șapte egal zero, plus trei, trei. Trei ori șapte egal douăzeci și unu. Primul rând: două mii o sută treizeci și cinci.', s: { obiecte: coloana('b', 305, 27, { pasi: 1 }) } },
  { c: 'B', q: { text: 'Al doilea rând, decalat: 305 × 2 = ?', rostit: 'Al doilea rând: trei sute cinci ori doi, scris decalat. Cât face?', var: ['610', '600', '1 525'], corect: '610', bine: 'Corect! Cinci ori doi egal zece: scriem zero, ținem minte unu. Zero ori doi, plus unu, unu. Trei ori doi egal șase.', rau: 'Cinci ori doi egal zece: scriem zero și ținem minte unu. Zero ori doi este zero, iar cu unu ținut minte, unu. Trei ori doi egal șase. Rândul este șase sute zece.' } },
  { c: 'B', q: { text: 'Produsul: 2 135 + 6 100 = ?', rostit: 'Adunăm produsele parțiale: două mii o sută treizeci și cinci plus șase mii o sută. Cât fac?', var: ['8 235', '2 745', '8 135'], corect: '8 235', bine: 'Bravo! Trei sute cinci ori douăzeci și șapte egal opt mii două sute treizeci și cinci.', rau: 'Două mii o sută treizeci și cinci plus șase mii o sută egal opt mii două sute treizeci și cinci.' }, s: { obiecte: coloana('b', 305, 27, { pasi: 2 }) } },
  { c: 'B', poza: 'bucuros', t: 'Opt mii două sute treizeci și cinci. Zeroul din mijlocul primului factor nu ne-a încurcat: l-am înmulțit și pe el, apoi am adunat cifra ținută minte.', s: { obiecte: coloana('b', 305, 27, { pasi: 3 }) } },
  { c: 'B', poza: 'arata', t: 'Ce facem când factorul de două cifre stă în față, ca la treizeci și șase ori două sute patruzeci și cinci? Schimbăm ordinea factorilor, iar produsul rămâne același. Scriem sus numărul mai lung și avem doar două produse parțiale.', s: { obiecte: coloana('c', 245, 36, { pasi: 3 }), creta: ['36 × 245 = 245 × 36 = 8 820'], cretaY: 300 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rândul nedecalat. Dacă scriem al doilea produs parțial sub unități, adunăm zeci cu unități. La o sută patruzeci și opt ori douăzeci și șase ar ieși o mie o sută optzeci și patru, mult prea puțin.', s: { obiecte: coloana('g', 148, 26, { pasi: 3, gresit: () => 0 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cifra ținută minte se adună după înmulțire, nu înainte. La două sute treizeci și opt ori trei, facem întâi trei ori trei egal nouă, apoi adăugăm doi și obținem unsprezece.', s: { obiecte: [], creta: ['238 × 3 = 714', '8 × 3 = 24 → scriem 4, ținem minte 2', '3 × 3 = 9, 9 + 2 = 11 → scriem 1, ținem minte 1', '2 × 3 = 6, 6 + 1 = 7'], cretaY: 60 } },
  { c: 'B', q: { text: '127 × 4 = ?', rostit: 'O sută douăzeci și șapte ori patru. Atenție la cifrele ținute minte! Cât fac?', var: ['508', '488', '4 828'], corect: '508', bine: 'Bravo! Șapte ori patru egal douăzeci și opt: scriem opt, ținem minte doi. Doi ori patru egal opt, plus doi, zece: scriem zero, ținem minte unu. Unu ori patru, plus unu, cinci.', rau: 'Fără cifrele ținute minte iese greșit. Corect, de la dreapta: opt, apoi zero, apoi cinci. O sută douăzeci și șapte ori patru egal cinci sute opt.' }, s: { creta: ['127 × 4 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: factorul de două cifre se termină cu zero. La o sută șaizeci și patru ori cincizeci nu scriem un rând întreg de zerouri. Înmulțim cu cinci și adăugăm un zero: opt mii două sute.', s: { creta: ['164 × 50 = 164 × 5 × 10', '= 820 × 10 = 8 200'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Cum ne verificăm? Estimăm: trei sute cinci ori douăzeci și șapte e aproape de trei sute ori treizeci, adică nouă mii. Opt mii două sute treizeci și cinci e aproape. Dacă ne ieșea două mii șapte sute patruzeci și cinci, ne dădeam seama că am uitat să decalăm.', s: { creta: ['305 × 27 = 8 235', 'Estimăm: 300 × 30 = 9 000', '8 235 e aproape de 9 000 ✓'], cretaY: 110 } },
  { c: 'B', q: { text: 'Care rezultat e potrivit pentru 412 × 19?', rostit: 'Estimează: care rezultat este potrivit pentru patru sute doisprezece ori nouăsprezece?', var: ['7 828', '4 120', '78 280'], corect: '7 828', bine: 'Corect! Patru sute ori douăzeci egal opt mii, iar șapte mii opt sute douăzeci și opt e foarte aproape de opt mii.', rau: 'Rotunjim: patru sute ori douăzeci egal opt mii. Singurul rezultat apropiat de opt mii este șapte mii opt sute douăzeci și opt.' }, s: { creta: ['Estimează: 412 × 19'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la fabrica de jucării. În fiecare zi se fac o sută optzeci și cinci de mașinuțe. Câte mașinuțe se fac în douăzeci și două de zile de lucru?', s: { obiecte: [{ k: 'mas', e: '🚗', l: '185 pe zi', m: 90, x: 200, y: 110 }, { k: 'zile', e: '📅', l: '22 de zile', m: 90, x: 424, y: 110 }], creta: ['185 × 22 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '185 × 22 = ?', rostit: 'O sută optzeci și cinci ori douăzeci și doi. Câte mașinuțe se fac?', var: ['4 070', '4 060', '740'], corect: '4 070', bine: 'Bravo! O sută optzeci și cinci ori doi egal trei sute șaptezeci, iar ori douăzeci, trei mii șapte sute. Împreună: patru mii șaptezeci de mașinuțe.', rau: 'Primul rând: trei sute șaptezeci. Al doilea, decalat, înseamnă trei mii șapte sute. Trei sute șaptezeci plus trei mii șapte sute egal patru mii șaptezeci.' } },
  { c: 'B', q: { text: 'Câte cutii de câte 10 mașinuțe se umplu?', rostit: 'Mașinuțele se pun în cutii de câte zece. Câte cutii se umplu?', var: ['407', '470', '40 700'], corect: '407', bine: 'Corect! Patru mii șaptezeci împărțit la zece egal patru sute șapte cutii.', rau: 'Împărțim la zece: tăiem zeroul de la sfârșit. Patru mii șaptezeci împărțit la zece egal patru sute șapte.' }, s: { creta: ['185 × 22 = 4 070', '4 070 : 10 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Încă o problemă. Un bilet la muzeu costă douăzeci și opt de lei. Cât plătesc pentru bilete o sută treizeci și cinci de elevi?', s: { obiecte: [{ k: 'muzeu', e: '🏛️', l: '135 de elevi × 28 de lei', m: 100, x: 312, y: 120 }], creta: ['28 × 135 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Scriu sus o sută treizeci și cinci, pentru că are mai multe cifre. O sută treizeci și cinci ori opt egal o mie optzeci, iar ori douăzeci, două mii șapte sute. Împreună: trei mii șapte sute optzeci de lei!', s: { obiecte: coloana('d', 135, 28, { pasi: 3 }), creta: ['28 × 135 = 135 × 28 = 3 780'], cretaY: 300 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim cu un număr de două cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțim cu un număr de două cifre', randuri: ['Sus scriem factorul mai lung, unități sub unități.', 'Primul produs parțial: înmulțim cu cifra unităților.', 'Al doilea: înmulțim cu cifra zecilor și îl scriem decalat.', 'Cifra ținută minte se adună după înmulțire.', 'Verificăm prin estimare: 305 × 27, aproape de 300 × 30.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înmulțește cu cifra unităților, apoi cu cifra zecilor și scrie rândul decalat. Adună produsele parțiale.') => ({ q, rostit, var: [corect, ...alte].map(fmt), corect: fmt(corect), ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('132 × 21 = ?', 'O sută treizeci și doi ori douăzeci și unu. Cât fac?', 2772, [2762, 396]),
    b('243 × 30 = ?', 'Două sute patruzeci și trei ori treizeci. Cât fac?', 7290, [729, 72900], 'Înmulțește cu trei, apoi adaugă un zero.'),
    b('Cum se numesc rândurile pe care le adunăm în coloană?', null, 'produse parțiale', ['factori', 'sume'], 'Fiecare rând este o parte din produs.'),
    // mediu
    e('76 × 58 = ?', 'Șaptezeci și șase ori cincizeci și opt. Cât fac?', 4408, [988, 4308]),
    e('409 × 26 = ?', 'Patru sute nouă ori douăzeci și șase. Cât fac?', 10634, [3272, 10534], 'Atenție la zeroul din primul factor și la cifrele ținute minte.'),
    e('🌻 48 de rânduri cu câte 215 semințe. Câte semințe?', 'Un fermier seamănă patruzeci și opt de rânduri, cu câte două sute cincisprezece semințe pe rând. Câte semințe seamănă?', 10320, [2580, 10220]),
    // de gândire
    e('Estimează: 298 × 41 e cel mai aproape de:', 'Estimează: două sute nouăzeci și opt ori patruzeci și unu este cel mai aproape de ce număr?', 12000, [1200, 120000], 'Rotunjește: două sute nouăzeci și opt e aproape de trei sute, iar patruzeci și unu e aproape de patruzeci.'),
    e('1▢4 × 25 = 3 600. Ce cifră lipsește?', 'Un număr de trei cifre începe cu unu și se termină cu patru. Înmulțit cu douăzeci și cinci, dă trei mii șase sute. Ce cifră are la zeci?', 4, [2, 6], 'Încearcă pe rând fiecare cifră: doi, patru, șase. Înmulțește numărul obținut cu douăzeci și cinci.'),
  ];
}
