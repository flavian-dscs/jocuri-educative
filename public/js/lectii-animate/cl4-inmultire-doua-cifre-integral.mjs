// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre înmulțirea cu un număr de două cifre (factorii au cel
// mult trei cifre) – ce știm deja (factori, produs, ori 10, înmulțirea cu o cifră în coloană); înmulțirea cu zeci întregi;
// desfacerea factorului de două cifre (34 = 30 + 4); scrierea în coloană: produsele parțiale, rândul scris întreg și apoi
// decalat, adunarea lor; cazuri speciale (doi factori de două cifre, zero în primul factor, factorul de două cifre scris primul,
// factorul care se termină cu zero); verificarea prin probă (schimbarea ordinii factorilor) și prin estimare; capcane (rândul
// nedecalat, cifrele ținute minte duse la rândul următor, produsul prea mic); probleme. Programa: înmulțirea numerelor când
// factorii au cel mult trei cifre (un factor de două cifre), în scris. Variantele De bază și Completă:
// cl4-inmultire-doua-cifre(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-doua-cifre-integral', baza: 'cl4-inmultire-doua-cifre', titlu: 'Înmulțim cu un număr de două cifre', icon: '🧮', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-doua-cifre'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Înmulțim cu zeci întregi', 'Desfacem factorul', 'Înmulțirea în coloană', 'Cazuri speciale', 'Verificăm', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// numerele mari se scriu cu cifrele grupate câte trei: 8 024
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
  { k: 'f1', w: '236', m: 52, x: 130, y: 110 }, { k: 'ori', w: '×', m: 52, x: 210, y: 110 }, { k: 'f2', w: '34', m: 52, x: 280, y: 110 },
  { k: 'eg', w: '=', m: 52, x: 350, y: 110 }, { k: 'pr', w: '8 024', m: 52, x: 470, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 130, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 280, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 470, y: 200 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre înmulțirea cu un număr de două cifre. Primul factor are cel mult trei cifre, iar produsul poate ajunge la zeci de mii.', s: { obiecte: [{ k: 'abac', e: '🧮', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu să înmulțesc cu o cifră. Cu două cifre trebuie să învăț totul de la capăt?' },
  { c: 'B', poza: 'bucuros', t: 'Deloc! Înmulțim de două ori cu câte o cifră, apoi adunăm. Ai deja toate uneltele.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Numerele înmulțite sunt factorii, iar rezultatul este produsul. Ordinea factorilor nu schimbă produsul. Și ne amintim: ori zece, adăugăm un zero la sfârșit.', s: { obiecte: TERMENI, creta: ['236 × 10 = 2 360'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Ne amintim și înmulțirea cu o cifră, în coloană: de la dreapta, întâi înmulțim, apoi adunăm ce am ținut minte.', s: { obiecte: [], creta: ['236 × 4 = 944', '6 × 4 = 24 → scriem 4, ținem minte 2', '3 × 4 = 12, 12 + 2 = 14 → scriem 4, ținem minte 1', '2 × 4 = 8, 8 + 1 = 9'], cretaY: 70 } },
  { c: 'B', q: { text: '152 × 6 = ?', rostit: 'O sută cincizeci și doi ori șase. Cât fac?', var: ['912', '652', '902'], corect: '912', bine: 'Bravo! Doi ori șase, doisprezece: scriem doi, ținem unu. Cinci ori șase, treizeci, plus unu, treizeci și unu: scriem unu, ținem trei. Unu ori șase, plus trei, nouă.', rau: 'De la dreapta: doisprezece, scriem doi și ținem unu; treizeci plus unu, scriem unu și ținem trei; șase plus trei, nouă. Produsul este nouă sute doisprezece.' }, s: { creta: ['152 × 6 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '308 × 10 = ?', rostit: 'Trei sute opt ori zece. Cât fac?', var: ['3 080', '3 800', '30 800'], corect: '3 080', bine: 'Corect! Ori zece adăugăm un zero la sfârșit: trei mii optzeci.', rau: 'Ori zece, cifrele urcă un ordin și scriem un zero la sfârșit: trei mii optzeci. Zeroul din mijloc rămâne la locul lui.' }, s: { creta: ['308 × 10 = ?'], cretaY: 150 } },

  // Înmulțim cu zeci întregi
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima unealtă nouă: înmulțirea cu zeci întregi. O sută douăzeci și trei ori treizeci înseamnă o sută douăzeci și trei ori trei, apoi ori zece.', s: { creta: ['30 = 3 × 10', '123 × 30 = 123 × 3 × 10', '= 369 × 10', '!= 3 690'], cretaY: 80 } },
  { c: 'C', poza: 'gandeste', t: 'Deci înmulțesc cu cifra zecilor și pun un zero la sfârșit?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Patruzeci și șase ori douăzeci: patruzeci și șase ori doi fac nouăzeci și doi, iar cu un zero, nouă sute douăzeci.', s: { creta: ['46 × 20 = 46 × 2 × 10', '!= 920'], cretaY: 120 } },
  { c: 'B', q: { text: '231 × 40 = ?', rostit: 'Două sute treizeci și unu ori patruzeci. Cât fac?', var: ['9 240', '924', '92 400'], corect: '9 240', bine: 'Bravo! Două sute treizeci și unu ori patru egal nouă sute douăzeci și patru, iar ori zece, nouă mii două sute patruzeci.', rau: 'Patruzeci înseamnă patru zeci. Două sute treizeci și unu ori patru egal nouă sute douăzeci și patru, apoi adăugăm un zero: nouă mii două sute patruzeci.' }, s: { creta: ['231 × 40 = ?'], cretaY: 150 } },

  // Desfacem factorul
  { cap: 3, c: 'B', poza: 'arata', t: 'O problemă de la livadă. O livadă are două sute treizeci și șase de rânduri de pomi, câte treizeci și patru de pomi pe rând. Câți pomi sunt în livadă?', s: { obiecte: [{ k: 'pom', e: '🌳', l: '236 de rânduri × 34 de pomi', m: 100, x: 312, y: 120 }], creta: ['236 × 34 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Desfacem treizeci și patru după ordine: trei zeci și patru unități. Înmulțim două sute treizeci și șase cu fiecare bucată, apoi adunăm produsele.', s: { obiecte: [], creta: ['34 = 30 + 4', '236 × 34 = 236 × 4 + 236 × 30'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Două sute treizeci și șase ori patru egal nouă sute patruzeci și patru. Două sute treizeci și șase ori treizeci egal șapte mii optzeci. Împreună: opt mii douăzeci și patru de pomi.', s: { creta: ['34 = 30 + 4', '236 × 4 = 944', '236 × 30 = 7 080', '!944 + 7 080 = 8 024'], cretaY: 70 } },
  { c: 'B', q: { text: '125 × 23 = 125 × 20 + 125 × 3 = ?', rostit: 'O sută douăzeci și cinci ori douăzeci și trei. Desfacem: o sută douăzeci și cinci ori douăzeci, plus o sută douăzeci și cinci ori trei. Cât fac?', var: ['2 875', '2 870', '3 125'], corect: '2 875', bine: 'Corect! Două mii cinci sute plus trei sute șaptezeci și cinci fac două mii opt sute șaptezeci și cinci.', rau: 'O sută douăzeci și cinci ori douăzeci fac două mii cinci sute. O sută douăzeci și cinci ori trei fac trei sute șaptezeci și cinci. Împreună: două mii opt sute șaptezeci și cinci.' }, s: { creta: ['125 × 23 = 125 × 20 + 125 × 3'], cretaY: 150 } },

  // Înmulțirea în coloană
  { cap: 4, c: 'B', poza: 'arata', t: 'Aceleași calcule le scriem în coloană, mai pe scurt. Factorul de două cifre stă dedesubt, unități sub unități. Primul produs parțial: două sute treizeci și șase ori patru, cifra unităților.', s: { obiecte: coloana('a', 236, 34, { pasi: 1 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Șase ori patru, douăzeci și patru: scriem patru, ținem minte doi. Trei ori patru, doisprezece, plus doi, paisprezece: scriem patru, ținem minte unu. Doi ori patru, opt, plus unu, nouă. Primul rând: nouă sute patruzeci și patru.' },
  { c: 'B', q: { text: 'Al doilea rând: 236 × 3 = ?', rostit: 'Al doilea rând: două sute treizeci și șase ori trei, cifra zecilor. Cât face?', var: ['708', '608', '798'], corect: '708', bine: 'Corect! Șase ori trei, optsprezece: scriem opt, ținem unu. Trei ori trei, nouă, plus unu, zece: scriem zero, ținem unu. Doi ori trei, șase, plus unu, șapte.', rau: 'De la dreapta: optsprezece, scriem opt și ținem unu; nouă plus unu fac zece, scriem zero și ținem unu; șase plus unu, șapte. Rândul este șapte sute opt.' } },
  { c: 'B', poza: 'arata', t: 'Dar cifra trei înseamnă trei zeci, deci înmulțim de fapt cu treizeci. Întâi scriem rândul întreg, cu zero la unități: șapte mii optzeci.', s: { obiecte: coloana('a', 236, 34, { pasi: 2, mod: 'plin' }) } },
  { c: 'B', poza: 'arata', t: 'Zeroul de la sfârșit se poate lăsa deoparte. Atunci rândul se scrie decalat, adică mutat cu un loc spre stânga, sub zeci. Valoarea lui rămâne aceeași.', s: { obiecte: coloana('a', 236, 34, { pasi: 2, mod: 'tai' }) } },
  { c: 'B', poza: 'bucuros', t: 'Adunăm produsele parțiale, cifră sub cifră. Nouă sute patruzeci și patru plus șapte mii optzeci egal opt mii douăzeci și patru de pomi.', s: { obiecte: coloana('a', 236, 34, { pasi: 3 }) } },
  { c: 'B', q: { text: 'Rândul decalat 708 înseamnă de fapt:', rostit: 'În coloană, rândul decalat, șapte sute opt, înseamnă de fapt ce număr?', var: ['7 080', '708', '70 800'], corect: '7 080', bine: 'Exact! Rândul începe sub zeci, deci are un zero ascuns la unități: șapte mii optzeci.', rau: 'Rândul decalat începe sub zeci. Locul gol de la unități ține un zero, deci rândul înseamnă șapte mii optzeci.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci câte cifre are al doilea factor, atâtea rânduri scriu?' },
  { c: 'B', poza: 'arata', t: 'Da, câte un rând pentru fiecare cifră, iar la sfârșit le adunăm. Rândurile se numesc produse parțiale, adică bucăți din produs.' },

  // Cazuri speciale
  { cap: 5, c: 'B', poza: 'arata', t: 'Și doi factori de două cifre se înmulțesc la fel. Șaptezeci și șase ori cincizeci și opt: șaptezeci și șase ori opt egal șase sute opt, iar șaptezeci și șase ori cinci, decalat, înseamnă trei mii opt sute.', s: { obiecte: coloana('b', 76, 58, { pasi: 2 }) } },
  { c: 'B', q: { text: '608 + 3 800 = ?', rostit: 'Adunăm produsele parțiale: șase sute opt plus trei mii opt sute. Cât fac?', var: ['4 408', '4 308', '988'], corect: '4 408', bine: 'Bravo! Șaptezeci și șase ori cincizeci și opt egal patru mii patru sute opt.', rau: 'Al doilea rând înseamnă trei mii opt sute. Șase sute opt plus trei mii opt sute egal patru mii patru sute opt.' } },
  { c: 'B', poza: 'bucuros', t: 'Patru mii patru sute opt. Am lucrat exact ca la numerele de trei cifre.', s: { obiecte: coloana('b', 76, 58, { pasi: 3 }) } },
  { c: 'B', poza: 'arata', t: 'Atenție la zero în primul factor. Patru sute șapte ori douăzeci și șase. Zero ori orice cifră dă zero, dar adunăm ce am ținut minte.', s: { obiecte: coloana('c', 407, 26, { pasi: 1 }) } },
  { c: 'C', poza: 'gandeste', t: 'Primul rând: șapte ori șase, patruzeci și doi, scriu doi și țin patru. Zero ori șase, zero, plus patru, patru. Patru ori șase, douăzeci și patru. Două mii patru sute patruzeci și doi.' },
  { c: 'B', q: { text: 'Al doilea rând: 407 × 2 = ?', rostit: 'Al doilea rând: patru sute șapte ori doi. Cât face?', var: ['814', '804', '824'], corect: '814', bine: 'Corect! Șapte ori doi, paisprezece: scriem patru, ținem unu. Zero ori doi, plus unu, unu. Patru ori doi, opt.', rau: 'Șapte ori doi fac paisprezece: scriem patru, ținem unu. Zero ori doi este zero, plus unu, unu. Patru ori doi fac opt. Rândul este opt sute paisprezece.' } },
  { c: 'B', poza: 'bucuros', t: 'Decalat, rândul înseamnă opt mii o sută patruzeci. Produsul: zece mii cinci sute optzeci și doi.', s: { obiecte: coloana('c', 407, 26, { pasi: 3 }) } },
  { c: 'B', poza: 'arata', t: 'Când factorul de două cifre stă în față, ca la treizeci și șase ori două sute patruzeci și cinci, schimbăm ordinea factorilor. Scriem sus numărul mai lung și avem doar două produse parțiale.', s: { obiecte: coloana('d', 245, 36, { pasi: 3 }), creta: ['36 × 245 = 245 × 36 = 8 820'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Iar când factorul de două cifre se termină cu zero, nu scriem un rând de zerouri. O sută șaizeci și patru ori cincizeci: înmulțim cu cinci și adăugăm un zero.', s: { obiecte: [], creta: ['164 × 50 = 164 × 5 × 10', '= 820 × 10 = 8 200'], cretaY: 120 } },
  { c: 'B', q: { text: '48 × 173 = ?', rostit: 'Patruzeci și opt ori o sută șaptezeci și trei. Scrie sus numărul mai lung. Cât fac?', var: ['8 304', '2 076', '8 204'], corect: '8 304', bine: 'Bravo! O sută șaptezeci și trei ori opt egal o mie trei sute optzeci și patru. Ori patruzeci, șase mii nouă sute douăzeci. Împreună: opt mii trei sute patru.', rau: 'Calculăm o sută șaptezeci și trei ori patruzeci și opt. Primul rând: o mie trei sute optzeci și patru. Al doilea, decalat: șase mii nouă sute douăzeci. Împreună: opt mii trei sute patru.' }, s: { creta: ['48 × 173 = ?'], cretaY: 150 } },

  // Verificăm
  { cap: 6, c: 'B', poza: 'arata', t: 'Cum ne verificăm? Prima cale este proba: schimbăm ordinea factorilor și înmulțim din nou. Cincizeci și opt ori șaptezeci și șase trebuie să dea tot patru mii patru sute opt.', s: { obiecte: coloana('p', 58, 76, { pasi: 3 }), creta: ['Proba: 58 × 76 = 76 × 58 = 4 408 ✔'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'A doua cale este estimarea. Rotunjim factorii la zeci: șaptezeci și șase e aproape de optzeci, iar cincizeci și opt, de șaizeci. Optzeci ori șaizeci egal patru mii opt sute, aproape de produs.', s: { obiecte: [], creta: ['76 × 58 ≈ 80 × 60', '!≈ 4 800', 'exact: 4 408 ✔'], cretaY: 110 } },
  { c: 'B', q: { text: 'Care rezultat e potrivit pentru 395 × 21?', rostit: 'Estimează: care rezultat este potrivit pentru trei sute nouăzeci și cinci ori douăzeci și unu?', var: ['8 295', '1 185', '82 950'], corect: '8 295', bine: 'Corect! Patru sute ori douăzeci egal opt mii, iar opt mii două sute nouăzeci și cinci e foarte aproape de opt mii.', rau: 'Rotunjim: patru sute ori douăzeci egal opt mii. Singurul rezultat apropiat de opt mii este opt mii două sute nouăzeci și cinci.' }, s: { creta: ['395 × 21 ≈ ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Fără să calculezi: 59 × 41 este cam…', rostit: 'Fără să calculezi: cincizeci și nouă ori patruzeci și unu este cam cât?', var: ['2 400', '240', '24 000'], corect: '2 400', bine: 'Bravo! Șaizeci ori patruzeci egal două mii patru sute. Produsul exact, două mii patru sute nouăsprezece, e foarte aproape.', rau: 'Rotunjim la zeci: șaizeci ori patruzeci egal două mii patru sute.' }, s: { creta: ['59 × 41 ≈ ?'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: rândul nedecalat. Dacă scriem al doilea produs parțial sub unități, adunăm zeci cu unități. La două sute treizeci și șase ori treizeci și patru ar ieși o mie șase sute cincizeci și doi, mult prea puțin.', s: { obiecte: coloana('g', 236, 34, { pasi: 3, gresit: () => 0 }), creta: ['corect: 944 + 7 080 = 8 024'], cretaY: 300 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: numerele ținute minte la primul rând nu le ducem la al doilea. Fiecare rând începe curat, fără nimic ținut minte de la rândul de dinainte.', s: { obiecte: [], creta: ['primul rând: ținem minte, scriem', 'gata rândul → nu mai folosim ce am ținut minte', 'al doilea rând: începem de la capăt'], cretaY: 100 } },
  { c: 'B', q: { text: 'La 345 × 27, primul rând este 2 415. Cât este al doilea rând, 345 × 2?', rostit: 'La trei sute patruzeci și cinci ori douăzeci și șapte, primul rând este două mii patru sute cincisprezece. Cât este al doilea rând, trei sute patruzeci și cinci ori doi?', var: ['690', '693', '2 415'], corect: '690', bine: 'Corect! Al doilea rând începe curat: cinci ori doi, zece; patru ori doi, opt, plus unu, nouă; trei ori doi, șase. Șase sute nouăzeci.', rau: 'Nu luăm nimic de la primul rând. Cinci ori doi fac zece: scriem zero, ținem unu. Opt plus unu, nouă. Trei ori doi, șase: șase sute nouăzeci.' }, s: { creta: ['345 × 27', 'primul rând: 2 415', 'al doilea rând: 345 × 2 = ?'], cretaY: 100 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: produsul iese prea mic. Un număr de trei cifre ori un număr de două cifre dă cel puțin o mie. Dacă ne iese mai puțin, sigur am uitat să decalăm.', s: { creta: ['cel mai mic: 100 × 10 = 1 000'], cretaY: 140 } },
  { c: 'B', q: { text: 'Ana a calculat 214 × 35 = 1 712. Ce a greșit?', rostit: 'Ana a calculat două sute paisprezece ori treizeci și cinci și i-a ieșit o mie șapte sute doisprezece. Ce a greșit?', var: ['nu a decalat al doilea rând', 'nimic, e corect', 'a uitat un număr ținut minte'], corect: 'nu a decalat al doilea rând', bine: 'Bravo! A adunat o mie șaptezeci cu șase sute patruzeci și doi, nedecalat. Corect este șapte mii patru sute nouăzeci.', rau: 'Estimarea dă cam două sute ori patruzeci, adică opt mii. Ana a scris al doilea rând nedecalat. Corect este șapte mii patru sute nouăzeci.' }, s: { creta: ['214 × 35 = 1 712 ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă. O sală de sport are optsprezece rânduri, cu câte două sute patruzeci și cinci de locuri fiecare. La un meci au venit trei mii nouă sute optzeci de spectatori. Câte locuri au rămas libere?', s: { obiecte: [{ k: 'sala', e: '🏟️', l: '18 rânduri × 245 de locuri', m: 100, x: 312, y: 110 }], creta: ['245 × 18 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '245 × 18 = ?', rostit: 'Două sute patruzeci și cinci ori optsprezece. Câte locuri are sala?', var: ['4 410', '2 205', '4 310'], corect: '4 410', bine: 'Bravo! Două sute patruzeci și cinci ori opt egal o mie nouă sute șaizeci. Ori zece, două mii patru sute cincizeci. Împreună: patru mii patru sute zece locuri.', rau: 'Primul rând: o mie nouă sute șaizeci. Al doilea, decalat, înseamnă două mii patru sute cincizeci. Împreună: patru mii patru sute zece.' } },
  { c: 'B', q: { text: 'Au venit 3 980 de spectatori. Câte locuri au rămas libere?', rostit: 'Au venit trei mii nouă sute optzeci de spectatori. Câte locuri au rămas libere?', var: ['430', '530', '1 430'], corect: '430', bine: 'Corect! Patru mii patru sute zece minus trei mii nouă sute optzeci fac patru sute treizeci de locuri libere.', rau: 'Scădem: patru mii patru sute zece minus trei mii nouă sute optzeci fac patru sute treizeci.' }, s: { creta: ['245 × 18 = 4 410', '4 410 − 3 980 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Încă o problemă. Un caiet costă doisprezece lei. Școala cumpără o sută douăzeci și cinci de caiete. Cât plătește?', s: { obiecte: [{ k: 'caiet', e: '📒', l: '125 de caiete × 12 lei', m: 90, x: 312, y: 110 }], creta: ['12 × 125 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Scriu sus o sută douăzeci și cinci, pentru că are mai multe cifre. Ori doi fac două sute cincizeci, ori zece fac o mie două sute cincizeci. Împreună: o mie cinci sute de lei!', s: { obiecte: coloana('e', 125, 12, { pasi: 3 }), creta: ['12 × 125 = 125 × 12 = 1 500'], cretaY: 300 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Sus scriem factorul mai lung, unități sub unități.', 'Primul produs parțial: înmulțim cu cifra unităților.', 'Al doilea: înmulțim cu cifra zecilor și îl scriem decalat, sub zeci.', 'Cifra ținută minte se adună după înmulțire; fiecare rând începe curat.', 'Adunăm produsele parțiale, cifră sub cifră.', 'Cu zeci întregi: înmulțim cu cifra zecilor și adăugăm un zero.', 'Verificăm: schimbăm ordinea factorilor sau estimăm, rotunjind la zeci.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Produs parțial: rândul obținut când înmulțim cu o singură cifră.', 'Decalat: mutat cu un loc spre stânga.', 'Proba: verificarea rezultatului.', 'A estima: a afla cam cât face, cu numere rotunjite.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Cu zeci întregi: 123 × 30 = 123 × 3 × 10 = 3 690.',
    'Desfacem factorul de două cifre: 236 × 34 = 236 × 4 + 236 × 30 = 944 + 7 080 = 8 024.',
    'În coloană: sus factorul mai lung; primul produs parțial = înmulțim cu cifra unităților.',
    'Al doilea produs parțial = înmulțim cu cifra zecilor și îl scriem decalat (mutat un loc spre stânga).',
    'Adunăm produsele parțiale; numerele ținute minte nu trec de la un rând la altul.',
    'Zero în primul factor: zero ori cifra dă 0, dar adunăm ce am ținut minte.',
    'Proba: schimbăm ordinea factorilor (58 × 76 = 76 × 58). Estimarea: 76 × 58 ≈ 80 × 60 = 4 800.',
    'Un număr de trei cifre ori unul de două cifre dă cel puțin 1 000.',
  ],
  cuvinte: [
    { cuvant: 'produs parțial', sens: 'rândul obținut când înmulțim cu o singură cifră a factorului' },
    { cuvant: 'decalat', sens: 'mutat cu un loc spre stânga' },
    { cuvant: 'proba', sens: 'verificarea rezultatului' },
    { cuvant: 'a estima', sens: 'a afla cam cât face, cu numere rotunjite' },
  ],
  intrebari: [
    { q: 'Calculează în coloană: 318 × 24.', r: '7 632 (1 272 + 6 360)' },
    { q: 'Ce înseamnă rândul decalat 954 la 318 × 34?', r: '9 540 (318 × 30)' },
    { q: 'Estimează: 492 × 31 e aproape de…', r: '15 000 (500 × 30)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înmulțește cu cifra unităților, apoi cu cifra zecilor și scrie rândul decalat. Adună produsele parțiale.') => ({ q, rostit, var: [corect, ...alte].map(fmt), corect: fmt(corect), ajutor });
  return [
    // ușor
    e('132 × 21 = ?', 'O sută treizeci și doi ori douăzeci și unu. Cât fac?', 2772, [2762, 396]),
    e('243 × 30 = ?', 'Două sute patruzeci și trei ori treizeci. Cât fac?', 7290, [729, 72900], 'Înmulțește cu trei, apoi adaugă un zero.'),
    e('Cum se numesc rândurile pe care le adunăm în coloană?', null, 'produse parțiale', ['factori', 'sume'], 'Fiecare rând este o parte din produs.'),
    e('Câte produse parțiale scriem la 456 × 78?', 'Câte produse parțiale scriem la patru sute cincizeci și șase ori șaptezeci și opt?', 2, [3, 1], 'Câte cifre are al doilea factor, atâtea rânduri.'),
    // mediu
    e('76 × 58 = ?', 'Șaptezeci și șase ori cincizeci și opt. Cât fac?', 4408, [988, 4308]),
    e('409 × 26 = ?', 'Patru sute nouă ori douăzeci și șase. Cât fac?', 10634, [3272, 10534], 'Atenție la zeroul din primul factor și la cifrele ținute minte.'),
    e('🌻 48 de rânduri cu câte 215 semințe. Câte semințe?', 'Un fermier seamănă patruzeci și opt de rânduri, cu câte două sute cincisprezece semințe pe rând. Câte semințe seamănă?', 10320, [2580, 10220]),
    e('35 × 264 = ?', 'Treizeci și cinci ori două sute șaizeci și patru. Cât fac?', 9240, [2112, 9140], 'Schimbă ordinea factorilor: două sute șaizeci și patru ori treizeci și cinci.'),
    e('527 × 60 = ?', 'Cinci sute douăzeci și șapte ori șaizeci. Cât fac?', 31620, [3162, 30620], 'Înmulțește cu șase, apoi adaugă un zero.'),
    // de gândire
    e('Estimează: 298 × 41 e cel mai aproape de:', 'Estimează: două sute nouăzeci și opt ori patruzeci și unu este cel mai aproape de ce număr?', 12000, [1200, 120000], 'Rotunjește: două sute nouăzeci și opt e aproape de trei sute, iar patruzeci și unu e aproape de patruzeci.'),
    e('Rândul decalat la 156 × 47 este 624. Ce valoare are?', 'La o sută cincizeci și șase ori patruzeci și șapte, rândul decalat este șase sute douăzeci și patru. Ce valoare are de fapt?', 6240, [624, 62400], 'Rândul decalat stă sub zeci: are un zero ascuns.'),
    e('1▢4 × 25 = 3 600. Ce cifră lipsește?', 'Un număr de trei cifre începe cu unu și se termină cu patru. Înmulțit cu douăzeci și cinci, dă trei mii șase sute. Ce cifră are la zeci?', 4, [2, 6], 'Încearcă pe rând fiecare cifră: doi, patru, șase. Înmulțește numărul obținut cu douăzeci și cinci.'),
    e('🚌 Un autocar are 52 de locuri. Câte locuri au 18 autocare?', 'Un autocar are cincizeci și două de locuri. Câte locuri au optsprezece autocare?', 936, [468, 926]),
  ];
}
