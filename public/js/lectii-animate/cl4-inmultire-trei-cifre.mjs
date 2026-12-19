// Matematică, clasa a IV-a: Înmulțirea când factorii au trei cifre (produsul mai mic decât 1 000 000): trei produse parțiale
// (unități, zeci, sute), decalate cu câte un loc, adunarea lor; proba prin schimbarea ordinii factorilor; estimarea ordinului
// de mărime (19 × 27 e mai mic decât 20 × 30 = 600). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-trei-cifre', titlu: 'Înmulțirea când factorii au trei cifre', icon: '🧮', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-trei-cifre'] };
export const CAPITOLE = ['Pornim', 'Trei produse parțiale', 'Încearcă tu', 'Proba și estimarea', 'Regula'];

// numerele mari se scriu cu cifrele grupate câte trei: 69 012
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
const LINIE = svg('<rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/>', 100, 10);
// înmulțirea în coloană: cifra de rang i (0 = unități) stă la x = XC(i); fiecare produs parțial are culoarea lui
const XC = (i) => 520 - i * 46;
const CUL = ['#93c5fd', '#fdba74', '#f9a8d4'];
const cifre = (k, nr, y, de = 0, alt = {}) => String(nr).split('').reverse().map((d, i) => ({ k: `${k}${i + de}`, w: d, m: 36, x: XC(i + de), y, ...alt }));
// a × b în coloană, cu rândurile decalate; `pasi` = câte produse parțiale se văd (unul în plus = și produsul).
// În stânga fiecărui rând scrie cu ce am înmulțit (× 4, × 20, × 300).
const coloana = (p, a, b, { pasi = 0 } = {}) => {
  const randuri = String(b).split('').reverse().map(Number).map((d, i) => ({ d, i })).filter((r) => r.d !== 0);
  const ob = [...cifre(`${p}a`, a, 36), { k: `${p}x`, w: '×', m: 36, x: 240, y: 78 }, ...cifre(`${p}b`, b, 78), { k: `${p}l1`, img: LINIE, m: 320, h: 10, x: 385, y: 101 }];
  randuri.forEach((r, j) => {
    if (pasi < j + 1) return;
    const y = 130 + 40 * j;
    ob.push(...cifre(`${p}r${j}`, a * r.d, y, r.i, { c: CUL[j], lumina: pasi === j + 1 }), { k: `${p}e${j}`, w: `× ${fmt(r.d * 10 ** r.i)}`, m: 20, c: '#fde68a', x: 105, y });
  });
  if (pasi >= 2) ob.push({ k: `${p}plus`, w: '+', m: 36, x: 240, y: 170 });
  if (pasi > randuri.length) {
    const y = 130 + 40 * randuri.length;
    ob.push({ k: `${p}l2`, img: LINIE, m: 320, h: 10, x: 385, y: y - 15 }, ...cifre(`${p}t`, a * b, y + 18, 0, { c: '#86efac', lumina: true }));
  }
  return ob;
};

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Știm să înmulțim cu un număr de două cifre. Azi și al doilea factor are trei cifre, iar produsul poate ajunge la sute de mii!' },
  { c: 'C', poza: 'gandeste', t: 'Două numere de trei cifre? Câte rânduri o să avem în coloană?' },
  { c: 'B', poza: 'arata', t: 'Câte cifre are al doilea factor, atâtea produse parțiale: unul pentru unități, unul pentru zeci și unul pentru sute. La sfârșit le adunăm.', s: { obiecte: [], creta: ['324 = 300 + 20 + 4', '213 × 4 = 852', '213 × 20 = 4 260', '213 × 300 = ?'], cretaY: 70 } },
  { c: 'B', q: { text: '213 × 300 = ?', rostit: 'Două sute treisprezece ori trei sute. Înmulțim cu trei, apoi adăugăm două zerouri. Cât fac?', var: ['63 900', '6 390', '639'], corect: '63 900', bine: 'Bravo! Două sute treisprezece ori trei egal șase sute treizeci și nouă. Cu două zerouri: șaizeci și trei de mii nouă sute.', rau: 'Trei sute înseamnă trei sute întregi. Două sute treisprezece ori trei egal șase sute treizeci și nouă, apoi adăugăm două zerouri: șaizeci și trei de mii nouă sute.' } },

  // Trei produse parțiale
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum scriem în coloană două sute treisprezece ori trei sute douăzeci și patru. Primul produs parțial: două sute treisprezece ori patru egal opt sute cincizeci și doi.', s: { obiecte: coloana('a', 213, 324, { pasi: 1 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Al doilea: două sute treisprezece ori doi egal patru sute douăzeci și șase. Îl scriem decalat cu un loc, sub zeci, pentru că doi înseamnă aici două zeci.', s: { obiecte: coloana('a', 213, 324, { pasi: 2 }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea: două sute treisprezece ori trei egal șase sute treizeci și nouă. Îl scriem decalat cu două locuri, sub sute, pentru că trei înseamnă aici trei sute.', s: { obiecte: coloana('a', 213, 324, { pasi: 3 }) } },
  { c: 'B', q: { text: 'Produsul: 852 + 4 260 + 63 900 = ?', rostit: 'Adunăm produsele parțiale: opt sute cincizeci și doi, plus patru mii două sute șaizeci, plus șaizeci și trei de mii nouă sute. Cât fac?', var: ['69 012', '69 112', '1 917'], corect: '69 012', bine: 'Perfect! Două sute treisprezece ori trei sute douăzeci și patru egal șaizeci și nouă de mii doisprezece.', rau: 'Adunăm cifră sub cifră, iar locurile goale țin loc de zerouri. Opt sute cincizeci și doi plus patru mii două sute șaizeci plus șaizeci și trei de mii nouă sute egal șaizeci și nouă de mii doisprezece.' } },
  { c: 'B', poza: 'bucuros', t: 'Șaizeci și nouă de mii doisprezece! Fiecare rând s-a mutat cu încă un loc spre stânga, iar la sfârșit am adunat pe coloane.', s: { obiecte: coloana('a', 213, 324, { pasi: 4 }) } },

  // Încearcă tu
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi {singur}: o sută douăzeci și cinci ori două sute treisprezece. Eu scriu, tu calculezi.', s: { obiecte: coloana('b', 125, 213) } },
  { c: 'B', q: { text: 'Primul rând: 125 × 3 = ?', rostit: 'Primul rând: o sută douăzeci și cinci ori trei. Cât face?', var: ['375', '365', '325'], corect: '375', bine: 'Corect! Cinci ori trei egal cincisprezece: scriem cinci, ținem minte unu. Doi ori trei, plus unu, șapte. Unu ori trei egal trei.', rau: 'Cinci ori trei egal cincisprezece: scriem cinci și ținem minte unu. Doi ori trei egal șase, plus unu, șapte. Unu ori trei egal trei. Rândul este trei sute șaptezeci și cinci.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând: o sută douăzeci și cinci ori unu, decalat cu un loc. Al treilea: o sută douăzeci și cinci ori doi, adică două sute cincizeci, decalat cu două locuri.', s: { obiecte: coloana('b', 125, 213, { pasi: 3 }) } },
  { c: 'B', q: { text: 'Produsul: 375 + 1 250 + 25 000 = ?', rostit: 'Adunăm: trei sute șaptezeci și cinci, plus o mie două sute cincizeci, plus douăzeci și cinci de mii. Cât fac?', var: ['26 625', '26 525', '750'], corect: '26 625', bine: 'Bravo! O sută douăzeci și cinci ori două sute treisprezece egal douăzeci și șase de mii șase sute douăzeci și cinci.', rau: 'Trei sute șaptezeci și cinci plus o mie două sute cincizeci plus douăzeci și cinci de mii egal douăzeci și șase de mii șase sute douăzeci și cinci.' } },
  { c: 'C', poza: 'bucuros', t: 'Douăzeci și șase de mii șase sute douăzeci și cinci! Trei rânduri, fiecare decalat cu încă un loc.', s: { obiecte: coloana('b', 125, 213, { pasi: 4 }) } },

  // Proba și estimarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum știm că nu am greșit? Facem proba: schimbăm ordinea factorilor și calculăm din nou. Dacă produsul iese la fel, calculul este corect.', s: { obiecte: coloana('p', 213, 125, { pasi: 4 }), creta: ['125 × 213 = 213 × 125 = 26 625 ✓'], cretaY: 320 } },
  { c: 'B', q: { text: 'Proba pentru 213 × 324 = 69 012 este:', rostit: 'Care este proba pentru două sute treisprezece ori trei sute douăzeci și patru?', var: ['324 × 213', '213 + 324', '69 012 − 213'], corect: '324 × 213', bine: 'Corect! Schimbăm ordinea factorilor. Trei sute douăzeci și patru ori două sute treisprezece trebuie să dea tot șaizeci și nouă de mii doisprezece.', rau: 'La înmulțire, proba se face schimbând ordinea factorilor: trei sute douăzeci și patru ori două sute treisprezece. Produsul trebuie să iasă același.' }, s: { obiecte: [], creta: ['213 × 324 = 69 012', 'Proba: ?'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua verificare este estimarea: rotunjim factorii și calculăm în minte. Nouăsprezece ori douăzeci și șapte e mai mic decât douăzeci ori treizeci, adică șase sute, pentru că am rotunjit ambii factori în sus.', s: { creta: ['19 × 27 = ?', '20 × 30 = 600', '19 × 27 < 600', '19 × 27 = 513 ✓'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'La numerele de trei cifre rotunjim la sute. Două sute treisprezece ori trei sute douăzeci și patru e aproape de două sute ori trei sute, adică șaizeci de mii. Produsul nostru, șaizeci și nouă de mii doisprezece, are tot cinci cifre.', s: { creta: ['213 × 324, aproape de 200 × 300', '200 × 300 = 60 000', '69 012: tot zeci de mii ✓'], cretaY: 100 } },
  { c: 'B', q: { text: 'Estimează: 398 × 102 e cel mai aproape de:', rostit: 'Estimează: trei sute nouăzeci și opt ori o sută doi este cel mai aproape de ce număr?', var: ['40 000', '4 000', '400 000'], corect: '40 000', bine: 'Bravo! Patru sute ori o sută egal patruzeci de mii. Rezultatul exact, patruzeci de mii cinci sute nouăzeci și șase, e foarte aproape.', rau: 'Rotunjim: trei sute nouăzeci și opt e aproape de patru sute, iar o sută doi, de o sută. Patru sute ori o sută egal patruzeci de mii.' }, s: { creta: ['Estimează: 398 × 102'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Câte cifre are al doilea factor, atâtea rânduri, fiecare decalat cu încă un loc. La sfârșit fac proba și estimez.', s: { creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim când factorii au trei cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțim când factorii au trei cifre', randuri: ['Al doilea factor are trei cifre: trei produse parțiale.', 'Rândul zecilor se decalează cu un loc, al sutelor cu două.', 'Adunăm produsele parțiale pe coloane.', 'Proba: schimbăm ordinea factorilor, produsul e același.', 'Estimăm: 19 × 27 e mai mic decât 20 × 30, adică 600.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă câte un produs parțial pentru fiecare cifră a celui de-al doilea factor, decalat cu încă un loc, apoi adună-le.') => ({ q, rostit, var: [corect, ...alte].map(fmt), corect: fmt(corect), ajutor });
  return [
    e('121 × 213 = ?', 'O sută douăzeci și unu ori două sute treisprezece. Cât fac?', 25773, [25673, 726]),
    e('204 × 132 = ?', 'Două sute patru ori o sută treizeci și doi. Cât fac?', 26928, [26828, 1224]),
    e('150 × 300 = ?', 'O sută cincizeci ori trei sute. Cât fac?', 45000, [4500, 450000], 'Înmulțește cincisprezece cu trei, apoi adaugă trei zerouri.'),
    e('Câte produse parțiale are 245 × 316?', 'Câte produse parțiale scriem la două sute patruzeci și cinci ori trei sute șaisprezece?', 3, [2, 6], 'Numără cifrele celui de-al doilea factor.'),
    e('Estimează: 29 × 41 e cel mai aproape de:', 'Estimează: douăzeci și nouă ori patruzeci și unu este cel mai aproape de ce număr?', 1200, [120, 12000], 'Rotunjește la zeci: treizeci ori patruzeci.'),
    e('📚 115 cărți cu câte 248 de pagini. Câte pagini?', 'O tipografie tipărește o sută cincisprezece cărți, fiecare cu două sute patruzeci și opt de pagini. Câte pagini sunt în total?', 28520, [28420, 2852]),
  ];
}
