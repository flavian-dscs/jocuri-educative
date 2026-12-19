// Matematică, clasa a IV-a: Înmulțirea cu un număr de două cifre (primul factor are cel mult trei cifre, produsul trece de 1000):
// desfacem factorul de două cifre în zeci și unități, scrierea în coloană cu „ținem minte”, al doilea produs parțial scris decalat,
// adunarea produselor parțiale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-doua-cifre', titlu: 'Înmulțim cu un număr de două cifre', icon: '🧮', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-doua-cifre'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'În coloană', 'Încearcă tu', 'Regula'];

// numerele mari se scriu cu cifrele grupate câte trei: 13 104
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
const LINIE = svg('<rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/>', 100, 10);
// înmulțirea în coloană: cifra de rang i (0 = unități) stă la x = XC(i); fiecare produs parțial are culoarea lui
const XC = (i) => 520 - i * 46;
const CUL = ['#93c5fd', '#fdba74', '#f9a8d4'];
const cifre = (k, nr, y, de = 0, alt = {}) => String(nr).split('').reverse().map((d, i) => ({ k: `${k}${i + de}`, w: d, m: 36, x: XC(i + de), y, ...alt }));
// a × b în coloană; `pasi` = câte produse parțiale se văd (unul în plus = și produsul).
// mod: 'dec' = rândurile decalate, fără zerouri; 'umbra' = zerourile de la sfârșit se văd estompat
const coloana = (p, a, b, { pasi = 0, mod = 'dec' } = {}) => {
  const randuri = String(b).split('').reverse().map(Number).map((d, i) => ({ d, i })).filter((r) => r.d !== 0);
  const ob = [...cifre(`${p}a`, a, 36), { k: `${p}x`, w: '×', m: 36, x: 240, y: 78 }, ...cifre(`${p}b`, b, 78), { k: `${p}l1`, img: LINIE, m: 320, h: 10, x: 385, y: 101 }];
  randuri.forEach((r, j) => {
    if (pasi < j + 1) return;
    const y = 130 + 40 * j, alt = { c: CUL[j], lumina: pasi === j + 1 };
    ob.push(...cifre(`${p}r${j}`, a * r.d, y, r.i, alt), { k: `${p}e${j}`, w: `× ${fmt(r.d * 10 ** r.i)}`, m: 20, c: '#fde68a', x: 105, y });
    if (mod === 'umbra') for (let z = 0; z < r.i; z++) ob.push({ k: `${p}r${j}z${z}`, w: '0', m: 36, c: '#64748b', lumina: true, x: XC(z), y });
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia am înmulțit două numere de două cifre. Azi primul factor crește: înmulțim un număr de trei cifre cu un număr de două cifre.' },
  { c: 'C', poza: 'gandeste', t: 'Trei cifre ori două cifre? Produsul o să fie uriaș!' },
  { c: 'B', poza: 'arata', t: 'Poate trece de zece mii, dar metoda rămâne aceeași. Desfacem factorul de două cifre în zeci și unități, înmulțim fiecare parte, apoi adunăm.', s: { obiecte: [], creta: ['24 × 13 = 24 × 10 + 24 × 3', '= 240 + 72 = 312'], cretaY: 110 } },
  { c: 'B', q: { text: '45 × 12 = 45 × 10 + 45 × 2 = ?', rostit: 'Patruzeci și cinci ori doisprezece. Desfacem doisprezece în zece și doi. Cât fac?', var: ['540', '490', '450'], corect: '540', bine: 'Bravo! Patru sute cincizeci plus nouăzeci egal cinci sute patruzeci.', rau: 'Patruzeci și cinci ori zece egal patru sute cincizeci, iar patruzeci și cinci ori doi egal nouăzeci. Împreună: cinci sute patruzeci.' }, s: { creta: ['45 × 12 = 45 × 10 + 45 × 2 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O bibliotecă primește douăzeci și patru de cutii, cu câte o sută treizeci și cinci de cărți în fiecare. Câte cărți primește?', s: { obiecte: [{ k: 'carti', e: '📚', l: '24 de cutii × 135 de cărți', m: 100, x: 312, y: 120 }], creta: ['135 × 24 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Desfacem douăzeci și patru în patru și douăzeci. Întâi, o sută treizeci și cinci ori patru egal cinci sute patruzeci.', s: { obiecte: [], creta: ['135 × 24 = 135 × 4 + 135 × 20', '135 × 4 = 540'], cretaY: 90 } },
  { c: 'B', q: { text: '135 × 20 = ?', rostit: 'O sută treizeci și cinci ori douăzeci. Înmulțim cu doi, apoi cu zece. Cât fac?', var: ['2 700', '270', '27 000'], corect: '2 700', bine: 'Corect! O sută treizeci și cinci ori doi egal două sute șaptezeci, iar ori zece, două mii șapte sute.', rau: 'Douăzeci înseamnă două zeci. O sută treizeci și cinci ori doi egal două sute șaptezeci, apoi adăugăm un zero: două mii șapte sute.' }, s: { creta: ['135 × 24 = 135 × 4 + 135 × 20', '135 × 4 = 540', '135 × 20 = ?'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Adunăm cele două părți: cinci sute patruzeci plus două mii șapte sute egal trei mii două sute patruzeci. Biblioteca primește trei mii două sute patruzeci de cărți.', s: { creta: ['135 × 24 = 135 × 4 + 135 × 20', '= 540 + 2 700', '!= 3 240'], cretaY: 90 } },

  // În coloană
  { cap: 2, c: 'B', poza: 'arata', t: 'În scris, calculăm în coloană. Scriem factorii unul sub altul, unități sub unități. Exemplul nostru: două sute treizeci și patru ori cincizeci și șase.', s: { obiecte: coloana('a', 234, 56), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi înmulțim cu cifra unităților, șase. Patru ori șase egal douăzeci și patru: scriem patru și ținem minte doi. Trei ori șase egal optsprezece, plus doi, douăzeci.', s: { obiecte: coloana('a', 234, 56, { pasi: 1 }) } },
  { c: 'B', poza: 'arata', t: 'Scriem zero și ținem minte doi. Doi ori șase egal doisprezece, plus doi, paisprezece. Primul produs parțial este o mie patru sute patru.' },
  { c: 'B', poza: 'arata', t: 'Acum înmulțim cu cifra zecilor, cinci. Două sute treizeci și patru ori cinci egal o mie o sută șaptezeci. Scriem acest rând decalat: cu un loc mai la stânga, începând de sub zeci.', s: { obiecte: coloana('a', 234, 56, { pasi: 2 }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce îl muți cu un loc mai la stânga?' },
  { c: 'B', poza: 'arata', t: 'Pentru că cinci de la zeci înseamnă cincizeci. Locul gol de la unități ține locul unui zero, deci rândul înseamnă unsprezece mii șapte sute.', s: { obiecte: coloana('a', 234, 56, { pasi: 2, mod: 'umbra' }) } },
  { c: 'B', q: { text: 'Produsul: 1 404 + 11 700 = ?', rostit: 'Adunăm produsele parțiale: o mie patru sute patru plus unsprezece mii șapte sute. Cât fac?', var: ['13 104', '2 574', '12 104'], corect: '13 104', bine: 'Perfect! Două sute treizeci și patru ori cincizeci și șase egal treisprezece mii o sută patru.', rau: 'O mie patru sute patru plus unsprezece mii șapte sute egal treisprezece mii o sută patru. Dacă nu decalăm rândul, iese mult prea puțin.' }, s: { obiecte: coloana('a', 234, 56, { pasi: 2 }) } },
  { c: 'B', poza: 'bucuros', t: 'Produsul se scrie sub a doua linie: treisprezece mii o sută patru. Așa am înmulțit un număr de trei cifre cu unul de două cifre.', s: { obiecte: coloana('a', 234, 56, { pasi: 3 }) } },

  // Încearcă tu
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum lucrezi {singur}: trei sute doisprezece ori douăzeci și trei. Eu scriu, tu calculezi.', s: { obiecte: coloana('b', 312, 23) } },
  { c: 'B', q: { text: 'Primul rând: 312 × 3 = ?', rostit: 'Primul rând: trei sute doisprezece ori trei. Cât face?', var: ['936', '915', '624'], corect: '936', bine: 'Corect! Doi ori trei egal șase, unu ori trei egal trei, trei ori trei egal nouă: nouă sute treizeci și șase.', rau: 'Înmulțim fiecare cifră cu trei, de la dreapta: șase, trei, nouă. Primul rând este nouă sute treizeci și șase.' } },
  { c: 'B', q: { text: 'Al doilea rând, decalat: 312 × 2 = ?', rostit: 'Al doilea rând: trei sute doisprezece ori doi. Îl scriem decalat, sub zeci. Cât face?', var: ['624', '612', '936'], corect: '624', bine: 'Bravo! Șase sute douăzeci și patru, scris cu un loc mai la stânga. Rândul înseamnă șase mii două sute patruzeci.', rau: 'Trei sute doisprezece ori doi egal șase sute douăzeci și patru. Îl scriem decalat, pentru că doi de la zeci înseamnă douăzeci.' }, s: { obiecte: coloana('b', 312, 23, { pasi: 1 }) } },
  { c: 'B', q: { text: 'Produsul: 936 + 6 240 = ?', rostit: 'Adunăm: nouă sute treizeci și șase plus șase mii două sute patruzeci. Cât fac?', var: ['7 176', '1 560', '7 166'], corect: '7 176', bine: 'Perfect! Trei sute doisprezece ori douăzeci și trei egal șapte mii o sută șaptezeci și șase.', rau: 'Nouă sute treizeci și șase plus șase mii două sute patruzeci egal șapte mii o sută șaptezeci și șase.' }, s: { obiecte: coloana('b', 312, 23, { pasi: 2 }) } },
  { c: 'C', poza: 'bucuros', t: 'Șapte mii o sută șaptezeci și șase! Primul rând cu unitățile, al doilea decalat, apoi adun.', s: { obiecte: coloana('b', 312, 23, { pasi: 3 }) } },
  { c: 'B', q: { text: '📦 64 de cutii cu câte 125 de nasturi. Câți nasturi?', rostit: 'O fabrică umple șaizeci și patru de cutii, cu câte o sută douăzeci și cinci de nasturi. Câți nasturi sunt în total?', var: ['8 000', '7 500', '1 250'], corect: '8 000', bine: 'Excelent! O sută douăzeci și cinci ori patru egal cinci sute, iar ori șaizeci, șapte mii cinci sute. Împreună: opt mii de nasturi.', rau: 'Calculăm o sută douăzeci și cinci ori șaizeci și patru. Cinci sute plus șapte mii cinci sute egal opt mii de nasturi.' }, s: { obiecte: [{ k: 'nasturi', e: '📦', l: '64 de cutii × 125 de nasturi', m: 100, x: 312, y: 110 }], creta: ['125 × 64 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Înmulțesc cu unitățile, apoi cu zecile, scriu al doilea rând decalat și adun produsele parțiale.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim cu un număr de două cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțim cu un număr de două cifre', randuri: ['Scriem factorii unul sub altul: unități sub unități.', 'Înmulțim întâi cu cifra unităților.', 'Apoi cu cifra zecilor și scriem rândul decalat.', 'Adunăm produsele parțiale.', '234 × 56 = 1 404 + 11 700 = 13 104.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înmulțește cu cifra unităților, apoi cu cifra zecilor și scrie rândul decalat. La sfârșit, adună produsele parțiale.') => ({ q, rostit, var: [corect, ...alte].map(fmt), corect: fmt(corect), ajutor });
  return [
    e('123 × 12 = ?', 'O sută douăzeci și trei ori doisprezece. Cât fac?', 1476, [1466, 369]),
    e('205 × 13 = ?', 'Două sute cinci ori treisprezece. Cât fac?', 2665, [2655, 820]),
    e('316 × 42. Primul rând: 316 × 2 = ?', 'La trei sute șaisprezece ori patruzeci și doi, primul rând este trei sute șaisprezece ori doi. Cât face?', 632, [622, 1264], 'Primul produs parțial se face cu cifra unităților.'),
    e('💰 Un bilet costă 85 de lei. Cât costă 32 de bilete?', 'Un bilet costă optzeci și cinci de lei. Cât costă treizeci și două de bilete?', 2720, [2620, 425]),
    e('🍎 35 de rânduri cu câte 124 de meri. Câți meri?', 'Într-o livadă sunt treizeci și cinci de rânduri, cu câte o sută douăzeci și patru de meri. Câți meri sunt în livadă?', 4340, [4240, 992]),
    e('412 × 23 = ?', 'Patru sute doisprezece ori douăzeci și trei. Cât fac?', 9476, [9466, 2060]),
  ];
}
