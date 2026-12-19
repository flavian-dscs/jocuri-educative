// Matematică, clasa a IV-a: Înmulțirea când factorii au trei cifre, pe larg: cel mai mare produs (999 × 999, sub un milion),
// înmulțirea cu sute întregi, desfacerea celui de-al doilea factor după ordine, trei produse parțiale decalate (ce înseamnă rândul
// mutat cu două locuri), zero în al doilea factor (sărim rândul, păstrăm decalarea), zerourile de la sfârșitul factorilor,
// proba prin schimbarea ordinii factorilor, estimarea ordinului de mărime și marginile (19 × 27 e între 10 × 20 și 20 × 30),
// o problemă din viața reală (spectatorii unui teatru). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-trei-cifre-complet', baza: 'cl4-inmultire-trei-cifre', titlu: 'Înmulțirea când factorii au trei cifre', icon: '🧮', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-trei-cifre'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// numerele mari se scriu cu cifrele grupate câte trei: 31 824
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// preserveAspectRatio="none": linia se întinde pe toată lățimea dată de m
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
const LINIE = svg('<rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/>', 100, 10);
// înmulțirea în coloană: cifra de rang i (0 = unități) stă la x = XC(i); fiecare produs parțial are culoarea lui
const XC = (i) => 520 - i * 46;
const CUL = ['#93c5fd', '#fdba74', '#f9a8d4'];
const cifre = (k, nr, y, de = 0, alt = {}) => String(nr).split('').reverse().map((d, i) => ({ k: `${k}${i + de}`, w: d, m: 36, x: XC(i + de), y, ...alt }));
// a × b în coloană, cu rândurile decalate; `pasi` = câte produse parțiale se văd (unul în plus = și produsul).
// Cifra 0 din al doilea factor nu are rând. gresit(r, j) = cu câte locuri se mută (greșit) rândul j: rândul și produsul ies cu roșu.
const coloana = (p, a, b, { pasi = 0, gresit = null } = {}) => {
  const randuri = String(b).split('').reverse().map(Number).map((d, i) => ({ d, i })).filter((r) => r.d !== 0);
  const ob = [...cifre(`${p}a`, a, 36), { k: `${p}x`, w: '×', m: 36, x: 240, y: 78 }, ...cifre(`${p}b`, b, 78), { k: `${p}l1`, img: LINIE, m: 320, h: 10, x: 385, y: 101 }];
  let total = 0;
  randuri.forEach((r, j) => {
    if (pasi < j + 1) return;
    const y = 130 + 40 * j, dec = gresit ? gresit(r, j) : r.i, rau = dec !== r.i;
    total += a * r.d * 10 ** dec;
    ob.push(...cifre(`${p}r${j}`, a * r.d, y, dec, { c: rau ? '#fca5a5' : CUL[j], lumina: rau || pasi === j + 1 }), { k: `${p}e${j}`, w: `× ${fmt(r.d * 10 ** r.i)}`, m: 20, c: '#fde68a', x: 105, y });
  });
  if (pasi >= 2) ob.push({ k: `${p}plus`, w: '+', m: 36, x: 240, y: 170 });
  if (pasi > randuri.length) {
    const y = 130 + 40 * randuri.length;
    ob.push({ k: `${p}l2`, img: LINIE, m: 320, h: 10, x: 385, y: y - 15 }, ...cifre(`${p}t`, total, y + 18, 0, { c: gresit ? '#fca5a5' : '#86efac', lumina: true }));
  }
  return ob;
};
const CULEGERI = ['136 = 100 + 30 + 6', '234 × 6 = 1 404', '234 × 30 = 7 020', '234 × 100 = 23 400'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi înmulțim pe larg numere care au amândouă câte trei cifre. Învățăm să le scriem în coloană, să facem proba și să estimăm cât de mare iese produsul.' },
  { c: 'C', poza: 'gandeste', t: 'Și care ar fi cel mai mare produs pe care îl putem obține așa?' },
  { c: 'B', poza: 'arata', t: 'Nouă sute nouăzeci și nouă ori nouă sute nouăzeci și nouă egal nouă sute nouăzeci și opt de mii unu. E chiar sub un milion! Deci produsul a două numere de trei cifre are cel mult șase cifre.', s: { obiecte: [], creta: ['999 × 999 = 998 001', 'mai mic decât 1 000 000'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Ne amintim o unealtă: înmulțirea cu sute întregi. Înmulțim cu cifra sutelor și adăugăm două zerouri. Două sute patruzeci și unu ori trei sute: întâi ori trei, șapte sute douăzeci și trei, apoi două zerouri.', s: { creta: ['241 × 300 = 241 × 3 × 100', '= 723 × 100 = 72 300'], cretaY: 110 } },
  { c: 'B', q: { text: '156 × 400 = ?', rostit: 'O sută cincizeci și șase ori patru sute. Cât fac?', var: ['62 400', '6 240', '624 000'], corect: '62 400', bine: 'Bravo! O sută cincizeci și șase ori patru egal șase sute douăzeci și patru. Cu două zerouri: șaizeci și două de mii patru sute.', rau: 'Înmulțim cu patru, apoi cu o sută. O sută cincizeci și șase ori patru egal șase sute douăzeci și patru, deci șaizeci și două de mii patru sute.' }, s: { creta: ['156 × 400 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O problemă de la tipografie. Se tipăresc două sute treizeci și patru de culegeri, fiecare cu o sută treizeci și șase de pagini. Câte pagini se tipăresc în total?', s: { obiecte: [{ k: 'carte', e: '📘', l: '234 de culegeri × 136 de pagini', m: 100, x: 312, y: 120 }], creta: ['234 × 136 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Desfacem o sută treizeci și șase după ordine: șase unități, trei zeci și o sută. Fiecare bucată ne dă câte un produs parțial.', s: { obiecte: [], creta: CULEGERI, cretaY: 50 } },
  { c: 'B', poza: 'arata', t: 'Adunăm cele trei produse parțiale: o mie patru sute patru, plus șapte mii douăzeci, plus douăzeci și trei de mii patru sute. Se tipăresc treizeci și una de mii opt sute douăzeci și patru de pagini.', s: { creta: [...CULEGERI, '!1 404 + 7 020 + 23 400 = 31 824'], cretaY: 50 } },
  { c: 'B', poza: 'arata', t: 'În coloană scriem mai scurt. Primul rând: două sute treizeci și patru ori șase egal o mie patru sute patru.', s: { obiecte: coloana('a', 234, 136, { pasi: 1 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând: două sute treizeci și patru ori trei egal șapte sute doi, scris decalat cu un loc. Al treilea: două sute treizeci și patru ori unu, scris decalat cu două locuri.', s: { obiecte: coloana('a', 234, 136, { pasi: 3 }) } },
  { c: 'B', poza: 'bucuros', t: 'Adunăm pe coloane, iar locurile goale țin loc de zerouri. Produsul este treizeci și una de mii opt sute douăzeci și patru, ca mai devreme.', s: { obiecte: coloana('a', 234, 136, { pasi: 4 }) } },
  { c: 'B', q: { text: 'Al treilea rând, 234, înseamnă de fapt:', rostit: 'În coloană, al treilea rând, două sute treizeci și patru, înseamnă de fapt ce număr?', var: ['23 400', '2 340', '234'], corect: '23 400', bine: 'Exact! E decalat cu două locuri, sub sute, deci ascunde două zerouri: douăzeci și trei de mii patru sute.', rau: 'Al treilea rând începe sub sute, deci are două zerouri ascunse. El înseamnă douăzeci și trei de mii patru sute.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrăm împreună: trei sute doisprezece ori două sute patruzeci și trei. Tu calculezi, eu scriu.', s: { obiecte: coloana('b', 312, 243) } },
  { c: 'C', poza: 'gandeste', t: 'Primul rând: trei sute doisprezece ori trei egal nouă sute treizeci și șase.', s: { obiecte: coloana('b', 312, 243, { pasi: 1 }) } },
  { c: 'B', q: { text: 'Al doilea rând: 312 × 4 = ?', rostit: 'Al doilea rând: trei sute doisprezece ori patru, scris decalat cu un loc. Cât face?', var: ['1 248', '1 208', '948'], corect: '1 248', bine: 'Corect! Doi ori patru egal opt, unu ori patru egal patru, trei ori patru egal doisprezece: o mie două sute patruzeci și opt.', rau: 'Înmulțim fiecare cifră cu patru, de la dreapta: opt, patru, apoi doisprezece. Rândul este o mie două sute patruzeci și opt.' } },
  { c: 'C', poza: 'gandeste', t: 'Al treilea rând: trei sute doisprezece ori doi egal șase sute douăzeci și patru, decalat cu două locuri.', s: { obiecte: coloana('b', 312, 243, { pasi: 3 }) } },
  { c: 'B', q: { text: 'Produsul: 936 + 12 480 + 62 400 = ?', rostit: 'Adunăm produsele parțiale: nouă sute treizeci și șase, plus douăsprezece mii patru sute optzeci, plus șaizeci și două de mii patru sute. Cât fac?', var: ['75 816', '75 716', '2 808'], corect: '75 816', bine: 'Perfect! Trei sute doisprezece ori două sute patruzeci și trei egal șaptezeci și cinci de mii opt sute șaisprezece.', rau: 'Nouă sute treizeci și șase plus douăsprezece mii patru sute optzeci plus șaizeci și două de mii patru sute egal șaptezeci și cinci de mii opt sute șaisprezece.' } },
  { c: 'C', poza: 'bucuros', t: 'Șaptezeci și cinci de mii opt sute șaisprezece! Am adunat cele trei rânduri pe coloane, de la dreapta la stânga.', s: { obiecte: coloana('b', 312, 243, { pasi: 4 }) } },
  { c: 'B', poza: 'arata', t: 'Acum un caz special: o sută optzeci și șapte ori trei sute cinci. Al doilea factor are zero la zeci, iar rândul lui ar fi numai zerouri, așa că îl sărim. Rândul sutelor se scrie tot sub sute, decalat cu două locuri.', s: { obiecte: coloana('c', 187, 305, { pasi: 2 }) } },
  { c: 'B', q: { text: 'Produsul: 935 + 56 100 = ?', rostit: 'Adunăm: nouă sute treizeci și cinci plus cincizeci și șase de mii o sută. Cât fac?', var: ['57 035', '6 545', '57 135'], corect: '57 035', bine: 'Corect! O sută optzeci și șapte ori trei sute cinci egal cincizeci și șapte de mii treizeci și cinci.', rau: 'Al doilea rând stă sub sute, deci înseamnă cincizeci și șase de mii o sută. Nouă sute treizeci și cinci plus cincizeci și șase de mii o sută egal cincizeci și șapte de mii treizeci și cinci.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: după rândul sărit, decalăm prea puțin. Dacă scriem rândul sutelor sub zeci, iese șase mii cinci sute patruzeci și cinci, mult prea puțin. Corect este cincizeci și șapte de mii treizeci și cinci.', s: { obiecte: coloana('g', 187, 305, { pasi: 3, gresit: (r, j) => j }), creta: ['corect: 935 + 56 100 = 57 035'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zerourile de la sfârșitul factorilor. La două sute patruzeci ori o sută cincizeci, înmulțim douăzeci și patru cu cincisprezece și punem la sfârșit cele două zerouri.', s: { obiecte: [], creta: ['240 × 150 = ?', '24 × 15 = 360', '240 × 150 = 36 000'], cretaY: 110 } },
  { c: 'B', q: { text: '320 × 210 = ?', rostit: 'Trei sute douăzeci ori două sute zece. Cât fac?', var: ['67 200', '6 720', '672 000'], corect: '67 200', bine: 'Bravo! Treizeci și doi ori douăzeci și unu egal șase sute șaptezeci și doi. Cu cele două zerouri: șaizeci și șapte de mii două sute.', rau: 'Lăsăm deoparte cele două zerouri: treizeci și doi ori douăzeci și unu egal șase sute șaptezeci și doi. Le punem la loc: șaizeci și șapte de mii două sute.' }, s: { creta: ['320 × 210 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cum ne verificăm? Prima cale este proba: schimbăm ordinea factorilor și înmulțim din nou. Dacă iese același produs, calculul este corect.', s: { obiecte: coloana('p', 243, 312, { pasi: 4 }), creta: ['Proba: 243 × 312 = 312 × 243 = 75 816 ✓'], cretaY: 320 } },
  { c: 'B', q: { text: 'Proba pentru 405 × 127 = 51 435 este:', rostit: 'Care este proba pentru patru sute cinci ori o sută douăzeci și șapte?', var: ['127 × 405', '405 + 127', '51 435 − 405'], corect: '127 × 405', bine: 'Corect! Schimbăm ordinea factorilor: o sută douăzeci și șapte ori patru sute cinci trebuie să dea tot cincizeci și una de mii patru sute treizeci și cinci.', rau: 'Proba înmulțirii se face schimbând ordinea factorilor: o sută douăzeci și șapte ori patru sute cinci. Produsul trebuie să fie același.' }, s: { obiecte: [], creta: ['405 × 127 = 51 435', 'Proba: ?'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua cale este estimarea ordinului de mărime. Trei sute doisprezece ori două sute patruzeci și trei e aproape de trei sute ori două sute, adică șaizeci de mii. Produsul nostru are tot cinci cifre, deci ordinul de mărime e bun.', s: { creta: ['312 × 243, aproape de 300 × 200', '300 × 200 = 60 000', '75 816: tot zeci de mii ✓'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Putem găsi și margini. Nouăsprezece ori douăzeci și șapte e mai mic decât douăzeci ori treizeci, adică șase sute, pentru că am rotunjit în sus. Și e mai mare decât zece ori douăzeci, adică două sute, pentru că am rotunjit în jos.', s: { creta: ['20 × 30 = 600', '10 × 20 = 200', '19 × 27 e între 200 și 600', '19 × 27 = 513 ✓'], cretaY: 80 } },
  { c: 'B', q: { text: 'Fără să calculezi: 38 × 49 este mai mic decât:', rostit: 'Fără să calculezi: treizeci și opt ori patruzeci și nouă este mai mic decât ce număr?', var: ['2 000', '1 200', '200'], corect: '2 000', bine: 'Bravo! Rotunjim în sus: patruzeci ori cincizeci egal două mii. Produsul exact, o mie opt sute șaizeci și doi, e mai mic.', rau: 'Rotunjim ambii factori în sus: patruzeci ori cincizeci egal două mii. Deci treizeci și opt ori patruzeci și nouă e mai mic decât două mii.' }, s: { creta: ['38 × 49 este mai mic decât ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la teatru. Sala are trei sute douăzeci și opt de locuri, iar la fiecare spectacol se ocupă toate. Câți spectatori vin la o sută douăzeci și cinci de spectacole?', s: { obiecte: [{ k: 'teatru', e: '🎭', l: '328 de locuri × 125 de spectacole', m: 100, x: 312, y: 120 }], creta: ['328 × 125 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '328 × 125 = ?', rostit: 'Trei sute douăzeci și opt ori o sută douăzeci și cinci. Câți spectatori vin?', var: ['41 000', '2 624', '40 900'], corect: '41 000', bine: 'Excelent! Trei sute douăzeci și opt ori o sută douăzeci și cinci egal patruzeci și una de mii de spectatori.', rau: 'Trei sute douăzeci și opt ori cinci egal o mie șase sute patruzeci. Trei sute douăzeci și opt ori douăzeci egal șase mii cinci sute șaizeci. Trei sute douăzeci și opt ori o sută egal treizeci și două de mii opt sute. Împreună: patruzeci și una de mii.' } },
  { c: 'C', poza: 'bucuros', t: 'Patruzeci și una de mii de spectatori! Estimez: trei sute ori o sută egal treizeci de mii, iar patru sute ori două sute egal optzeci de mii. Rezultatul e între ele, deci se potrivește.', s: { obiecte: coloana('t', 328, 125, { pasi: 4 }), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim când factorii au trei cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțim când factorii au trei cifre', randuri: ['Câte cifre are al doilea factor, atâtea produse parțiale.', 'Fiecare rând se decalează cu încă un loc spre stânga.', 'Cifra zero din al doilea factor: sărim rândul, păstrăm decalarea.', 'Proba: schimbăm ordinea factorilor și obținem același produs.', 'Estimăm: rotunjim factorii la zeci sau la sute.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă câte un produs parțial pentru fiecare cifră a celui de-al doilea factor, decalat cu încă un loc, apoi adună-le.') => ({ q, rostit, var: [corect, ...alte].map(fmt), corect: fmt(corect), ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('112 × 123 = ?', 'O sută doisprezece ori o sută douăzeci și trei. Cât fac?', 13776, [13676, 672]),
    b('230 × 300 = ?', 'Două sute treizeci ori trei sute. Cât fac?', 69000, [6900, 690000], 'Înmulțește douăzeci și trei cu trei, apoi adaugă trei zerouri.'),
    b('Câte produse parțiale scriem la 456 × 789?', 'Câte produse parțiale scriem la patru sute cincizeci și șase ori șapte sute optzeci și nouă?', 3, [2, 6], 'Numără cifrele celui de-al doilea factor.'),
    // mediu
    e('307 × 254 = ?', 'Trei sute șapte ori două sute cincizeci și patru. Cât fac?', 77978, [77878, 3377]),
    e('426 × 108 = ?', 'Patru sute douăzeci și șase ori o sută opt. Cât fac?', 46008, [7668, 46108], 'Al doilea factor are zero la zeci: sari rândul, dar scrie rândul sutelor sub sute.'),
    e('🧃 245 de lăzi cu câte 144 de cutii de suc. Câte cutii?', 'O fabrică umple două sute patruzeci și cinci de lăzi, cu câte o sută patruzeci și patru de cutii de suc. Câte cutii sunt în total?', 35280, [35180, 3528]),
    // de gândire
    e('Estimează: 49 × 61 e cel mai aproape de:', 'Estimează: patruzeci și nouă ori șaizeci și unu este cel mai aproape de ce număr?', 3000, [300, 30000], 'Rotunjește la zeci: cincizeci ori șaizeci.'),
    e('125 × 8 = 1 000. Cât face 125 × 816?', 'Știm că o sută douăzeci și cinci ori opt egal o mie. Cât face o sută douăzeci și cinci ori opt sute șaisprezece?', 102000, [100800, 10200], 'Desfă opt sute șaisprezece în opt sute și șaisprezece. O sută douăzeci și cinci ori opt sute egal o sută de mii.'),
  ];
}
