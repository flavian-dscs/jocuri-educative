// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre înmulțirea când factorii au trei cifre – cel mai mare
// produs (999 × 999, sub un milion); ce știm deja (înmulțirea cu un număr de două cifre, ordinea factorilor, ori 100);
// înmulțirea cu sute întregi; trei produse parțiale (desfacerea după ordine, scrierea în coloană, decalarea cu încă un loc,
// ce înseamnă rândul mutat cu două locuri), un exemplu lucrat împreună; zerourile din factori (rândul sărit, zerourile de la
// sfârșit); proba prin schimbarea ordinii factorilor; estimarea ordinului de mărime și marginile (19 × 27 între 10 × 20 și
// 20 × 30); capcane; o problemă cu bicicletele unei fabrici. Programa: înmulțirea numerelor când factorii au cel mult trei
// cifre; efectuarea probei unei operații de înmulțire; estimarea ordinului de mărime a rezultatului. Variantele De bază și
// Completă: cl4-inmultire-trei-cifre(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-trei-cifre-integral', baza: 'cl4-inmultire-trei-cifre', titlu: 'Înmulțirea când factorii au trei cifre', icon: '🧮', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-trei-cifre'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Înmulțim cu sute întregi', 'Trei produse parțiale', 'Zerouri în factori', 'Proba', 'Estimăm ordinul de mărime', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// numerele mari se scriu cu cifrele grupate câte trei: 49 248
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
const DEPOZIT = ['152 = 100 + 50 + 2', '324 × 2 = 648', '324 × 50 = 16 200', '324 × 100 = 32 400'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre înmulțirea când factorii au trei cifre. Scriem în coloană, facem proba și estimăm cât de mare iese produsul.', s: { obiecte: [{ k: 'abac', e: '🧮', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă înmulțesc două numere de trei cifre, cât de mare poate ieși produsul?' },
  { c: 'B', poza: 'arata', t: 'Cel mai mare produs este nouă sute nouăzeci și nouă ori nouă sute nouăzeci și nouă, adică nouă sute nouăzeci și opt de mii unu. E chiar sub un milion! Deci produsul are cel mult șase cifre.', s: { obiecte: [], creta: ['999 × 999 = 998 001', '998 001 < 1 000 000'], cretaY: 120 } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim cum înmulțim cu un număr de două cifre: câte un produs parțial pentru fiecare cifră, al doilea scris decalat, apoi le adunăm.', s: { obiecte: coloana('r', 213, 24, { pasi: 3 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ne amintim și că ordinea factorilor nu schimbă produsul. Iar ori o sută, adăugăm două zerouri la sfârșit.', s: { obiecte: [], creta: ['24 × 213 = 213 × 24 = 5 112', '213 × 100 = 21 300'], cretaY: 120 } },
  { c: 'B', q: { text: 'Câte produse parțiale scriem la 312 × 45?', rostit: 'Câte produse parțiale scriem la trei sute doisprezece ori patruzeci și cinci?', var: [2, 3, 5], corect: 2, bine: 'Corect! Al doilea factor are două cifre, deci scriem două rânduri.', rau: 'Numărăm cifrele celui de-al doilea factor: patruzeci și cinci are două cifre, deci două produse parțiale.' }, s: { creta: ['312 × 45'], cretaY: 150 } },
  { c: 'B', q: { text: '123 × 21 = ?', rostit: 'O sută douăzeci și trei ori douăzeci și unu. Cât fac?', var: ['2 583', '369', '2 483'], corect: '2 583', bine: 'Bravo! O sută douăzeci și trei, plus două mii patru sute șaizeci: două mii cinci sute optzeci și trei.', rau: 'Primul rând: o sută douăzeci și trei. Al doilea, decalat, înseamnă două mii patru sute șaizeci. Împreună: două mii cinci sute optzeci și trei.' }, s: { creta: ['123 × 21 = ?'], cretaY: 150 } },

  // Înmulțim cu sute întregi
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima unealtă: înmulțirea cu sute întregi. Înmulțim cu cifra sutelor și adăugăm două zerouri. Două sute patruzeci și unu ori trei sute: întâi ori trei, șapte sute douăzeci și trei, apoi două zerouri.', s: { creta: ['300 = 3 × 100', '241 × 300 = 241 × 3 × 100', '= 723 × 100', '!= 72 300'], cretaY: 80 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă înmulțesc chiar cu o sută, adaug doar cele două zerouri?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Ori o sută, două sute patruzeci și unu devine douăzeci și patru de mii o sută. Zerourile fac numărul de o sută de ori mai mare.', s: { creta: ['241 × 100 = 24 100', '241 × 300 = 72 300'], cretaY: 130 } },
  { c: 'B', q: { text: '213 × 300 = ?', rostit: 'Două sute treisprezece ori trei sute. Cât fac?', var: ['63 900', '6 390', '639 000'], corect: '63 900', bine: 'Bravo! Două sute treisprezece ori trei egal șase sute treizeci și nouă. Cu două zerouri: șaizeci și trei de mii nouă sute.', rau: 'Înmulțim cu trei, apoi cu o sută. Două sute treisprezece ori trei egal șase sute treizeci și nouă, deci șaizeci și trei de mii nouă sute.' }, s: { creta: ['213 × 300 = ?'], cretaY: 150 } },

  // Trei produse parțiale
  { cap: 3, c: 'B', poza: 'arata', t: 'O problemă de la depozit. Un depozit are o sută cincizeci și două de rafturi. Pe fiecare raft sunt trei sute douăzeci și patru de cutii. Câte cutii sunt în depozit?', s: { obiecte: [{ k: 'cutie', e: '📦', l: '152 de rafturi × 324 de cutii', m: 100, x: 312, y: 120 }], creta: ['324 × 152 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Desfacem o sută cincizeci și doi după ordine: două unități, cinci zeci și o sută. Fiecare bucată ne dă câte un produs parțial.', s: { obiecte: [], creta: DEPOZIT, cretaY: 50 } },
  { c: 'B', poza: 'arata', t: 'Adunăm cele trei produse parțiale: șase sute patruzeci și opt, plus șaisprezece mii două sute, plus treizeci și două de mii patru sute. În depozit sunt patruzeci și nouă de mii două sute patruzeci și opt de cutii.', s: { creta: [...DEPOZIT, '!648 + 16 200 + 32 400 = 49 248'], cretaY: 50 } },
  { c: 'B', poza: 'arata', t: 'În coloană scriem mai scurt. Primul rând: trei sute douăzeci și patru ori doi egal șase sute patruzeci și opt.', s: { obiecte: coloana('a', 324, 152, { pasi: 1 }), creta: [] } },
  { c: 'B', q: { text: 'Al doilea rând: 324 × 5 = ?', rostit: 'Al doilea rând: trei sute douăzeci și patru ori cinci, cifra zecilor. Cât face?', var: ['1 620', '1 520', '1 600'], corect: '1 620', bine: 'Corect! Patru ori cinci, douăzeci: scriem zero, ținem doi. Doi ori cinci, zece, plus doi, doisprezece: scriem doi, ținem unu. Trei ori cinci, cincisprezece, plus unu, șaisprezece.', rau: 'De la dreapta: douăzeci, scriem zero și ținem doi; zece plus doi, doisprezece, scriem doi și ținem unu; cincisprezece plus unu, șaisprezece. Rândul este o mie șase sute douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând se scrie decalat cu un loc, sub zeci. Al treilea: trei sute douăzeci și patru ori unu, scris decalat cu două locuri, sub sute.', s: { obiecte: coloana('a', 324, 152, { pasi: 3 }) } },
  { c: 'B', poza: 'bucuros', t: 'Adunăm pe coloane, iar locurile goale țin loc de zerouri. Produsul este patruzeci și nouă de mii două sute patruzeci și opt, ca mai devreme.', s: { obiecte: coloana('a', 324, 152, { pasi: 4 }) } },
  { c: 'B', q: { text: 'Al treilea rând, 324, înseamnă de fapt:', rostit: 'În coloană, al treilea rând, trei sute douăzeci și patru, înseamnă de fapt ce număr?', var: ['32 400', '3 240', '324'], corect: '32 400', bine: 'Exact! E decalat cu două locuri, sub sute, deci ascunde două zerouri: treizeci și două de mii patru sute.', rau: 'Al treilea rând începe sub sute, deci are două zerouri ascunse. El înseamnă treizeci și două de mii patru sute.' } },
  { c: 'B', poza: 'arata', t: 'Lucrăm împreună: două sute treisprezece ori trei sute patruzeci și doi. Tu calculezi, eu scriu.', s: { obiecte: coloana('b', 213, 342) } },
  { c: 'C', poza: 'gandeste', t: 'Primul rând: două sute treisprezece ori doi, patru sute douăzeci și șase. Al doilea: ori patru, opt sute cincizeci și doi, decalat. Al treilea: ori trei, șase sute treizeci și nouă, decalat cu două locuri.', s: { obiecte: coloana('b', 213, 342, { pasi: 3 }) } },
  { c: 'B', q: { text: 'Produsul: 426 + 8 520 + 63 900 = ?', rostit: 'Adunăm: patru sute douăzeci și șase, plus opt mii cinci sute douăzeci, plus șaizeci și trei de mii nouă sute. Cât fac?', var: ['72 846', '72 746', '1 917'], corect: '72 846', bine: 'Perfect! Două sute treisprezece ori trei sute patruzeci și doi egal șaptezeci și două de mii opt sute patruzeci și șase.', rau: 'Patru sute douăzeci și șase plus opt mii cinci sute douăzeci plus șaizeci și trei de mii nouă sute egal șaptezeci și două de mii opt sute patruzeci și șase.' } },
  { c: 'B', poza: 'bucuros', t: 'Câte cifre are al doilea factor, atâtea produse parțiale. Fiecare rând se decalează cu încă un loc spre stânga.', s: { obiecte: coloana('b', 213, 342, { pasi: 4 }) } },

  // Zerouri în factori
  { cap: 4, c: 'B', poza: 'arata', t: 'Un caz special: două sute patruzeci și trei ori două sute șapte. Al doilea factor are zero la zeci. Rândul lui ar fi numai zerouri, așa că îl sărim. Rândul sutelor se scrie tot sub sute, decalat cu două locuri.', s: { obiecte: coloana('c', 243, 207, { pasi: 2 }) } },
  { c: 'B', q: { text: 'Produsul: 1 701 + 48 600 = ?', rostit: 'Adunăm: o mie șapte sute unu plus patruzeci și opt de mii șase sute. Cât fac?', var: ['50 301', '6 561', '50 401'], corect: '50 301', bine: 'Corect! Două sute patruzeci și trei ori două sute șapte egal cincizeci de mii trei sute unu.', rau: 'Al doilea rând stă sub sute, deci înseamnă patruzeci și opt de mii șase sute. Plus o mie șapte sute unu fac cincizeci de mii trei sute unu.' } },
  { c: 'B', poza: 'bucuros', t: 'Cincizeci de mii trei sute unu. Iar un zero din primul factor îl înmulțim ca pe orice cifră: dă zero, la care adunăm ce am ținut minte.', s: { obiecte: coloana('c', 243, 207, { pasi: 3 }) } },
  { c: 'B', poza: 'arata', t: 'Când factorii se termină cu zerouri, le lăsăm deoparte. La două sute patruzeci ori o sută cincizeci, înmulțim douăzeci și patru cu cincisprezece și punem la sfârșit cele două zerouri.', s: { obiecte: [], creta: ['240 × 150 = ?', '24 × 15 = 360', '!240 × 150 = 36 000'], cretaY: 110 } },
  { c: 'B', q: { text: '350 × 120 = ?', rostit: 'Trei sute cincizeci ori o sută douăzeci. Cât fac?', var: ['42 000', '4 200', '420 000'], corect: '42 000', bine: 'Bravo! Treizeci și cinci ori doisprezece egal patru sute douăzeci. Cu cele două zerouri: patruzeci și două de mii.', rau: 'Lăsăm deoparte cele două zerouri: treizeci și cinci ori doisprezece egal patru sute douăzeci. Le punem la loc: patruzeci și două de mii.' }, s: { creta: ['350 × 120 = ?'], cretaY: 150 } },

  // Proba
  { cap: 5, c: 'B', poza: 'arata', t: 'Cum știm că n-am greșit? Facem proba: schimbăm ordinea factorilor și înmulțim din nou. O sută cincizeci și doi ori trei sute douăzeci și patru trebuie să dea tot patruzeci și nouă de mii două sute patruzeci și opt.', s: { obiecte: coloana('p', 152, 324, { pasi: 4 }), creta: ['Proba: 152 × 324 = 324 × 152 = 49 248 ✔'], cretaY: 320 } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă greșesc la fel și la probă?' },
  { c: 'B', poza: 'arata', t: 'E foarte greu! La probă rândurile sunt cu totul altele, deci și calculele sunt altele. Dacă produsul iese la fel, putem fi siguri de rezultat.' },
  { c: 'B', q: { text: 'Proba pentru 318 × 246 = 78 228 este:', rostit: 'Care este proba pentru trei sute optsprezece ori două sute patruzeci și șase?', var: ['246 × 318', '318 + 246', '78 228 − 318'], corect: '246 × 318', bine: 'Corect! Schimbăm ordinea factorilor: două sute patruzeci și șase ori trei sute optsprezece trebuie să dea tot șaptezeci și opt de mii două sute douăzeci și opt.', rau: 'Proba înmulțirii se face schimbând ordinea factorilor: două sute patruzeci și șase ori trei sute optsprezece. Produsul trebuie să fie același.' }, s: { obiecte: [], creta: ['318 × 246 = 78 228', 'Proba: ?'], cretaY: 130 } },

  // Estimăm ordinul de mărime
  { cap: 6, c: 'B', poza: 'arata', t: 'A doua verificare este estimarea ordinului de mărime: aflăm dacă produsul are mii, zeci de mii sau sute de mii. Rotunjim factorii la sute: trei sute douăzeci și patru e aproape de trei sute, iar o sută cincizeci și doi, de două sute.', s: { creta: ['324 × 152 ≈ 300 × 200', '!≈ 60 000', 'exact: 49 248, tot zeci de mii ✔'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Putem găsi și margini. Nouăsprezece ori douăzeci și șapte e mai mic decât douăzeci ori treizeci, adică șase sute, pentru că am rotunjit în sus. Și e mai mare decât zece ori douăzeci, adică două sute, pentru că am rotunjit în jos.', s: { creta: ['20 × 30 = 600', '10 × 20 = 200', '19 × 27 este între 200 și 600', '19 × 27 = 513 ✔'], cretaY: 80 } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă rotunjesc ambii factori în sus, aflu un număr mai mare decât produsul?' },
  { c: 'B', poza: 'bucuros', t: 'Exact. Iar dacă îi rotunjesc pe amândoi în jos, aflu un număr mai mic. Produsul adevărat stă între ele.' },
  { c: 'B', q: { text: 'Fără să calculezi: 47 × 58 este mai mic decât:', rostit: 'Fără să calculezi: patruzeci și șapte ori cincizeci și opt este mai mic decât ce număr?', var: ['3 000', '2 000', '300'], corect: '3 000', bine: 'Bravo! Rotunjim în sus: cincizeci ori șaizeci egal trei mii. Produsul exact, două mii șapte sute douăzeci și șase, e mai mic.', rau: 'Rotunjim ambii factori în sus: cincizeci ori șaizeci egal trei mii. Deci patruzeci și șapte ori cincizeci și opt e mai mic decât trei mii.' }, s: { creta: ['47 × 58 < ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Între ce numere se află 213 × 342?', rostit: 'Fără să calculezi: între ce numere se află două sute treisprezece ori trei sute patruzeci și doi?', var: ['60 000 și 120 000', '6 000 și 12 000', '600 000 și 1 200 000'], corect: '60 000 și 120 000', bine: 'Corect! În jos: două sute ori trei sute, șaizeci de mii. În sus: trei sute ori patru sute, o sută douăzeci de mii. Produsul, șaptezeci și două de mii opt sute patruzeci și șase, e între ele.', rau: 'Rotunjim în jos: două sute ori trei sute fac șaizeci de mii. În sus: trei sute ori patru sute fac o sută douăzeci de mii. Produsul stă între ele.' }, s: { creta: ['213 × 342', '200 × 300 = ?', '300 × 400 = ?'], cretaY: 110 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: după rândul sărit, decalăm prea puțin. Dacă scriem rândul sutelor sub zeci, iese șase mii cinci sute șaizeci și unu, mult prea puțin. Corect este cincizeci de mii trei sute unu.', s: { obiecte: coloana('g', 243, 207, { pasi: 3, gresit: (r, j) => j }), creta: ['corect: 1 701 + 48 600 = 50 301'], cretaY: 300 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: al treilea rând decalat cu un singur loc, ca al doilea. Fiecare rând se mută cu încă un loc: primul stă sub unități, al doilea sub zeci, al treilea sub sute.', s: { obiecte: [], creta: ['rândul 1 → începe sub unități', 'rândul 2 → începe sub zeci', 'rândul 3 → începe sub sute'], cretaY: 100 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: uităm zerourile lăsate deoparte. La patru sute ori trei sute cincizeci, patru ori treizeci și cinci fac o sută patruzeci. Cu cele trei zerouri: o sută patruzeci de mii.', s: { creta: ['400 × 350 = ?', '4 × 35 = 140', '!400 × 350 = 140 000'], cretaY: 110 } },
  { c: 'B', q: { text: '208 × 300 = ?', rostit: 'Două sute opt ori trei sute. Cât fac?', var: ['62 400', '6 240', '624'], corect: '62 400', bine: 'Excelent! Două sute opt ori trei egal șase sute douăzeci și patru. Cu cele două zerouri: șaizeci și două de mii patru sute.', rau: 'Două sute opt ori trei egal șase sute douăzeci și patru. Nu uităm cele două zerouri din trei sute: șaizeci și două de mii patru sute.' }, s: { creta: ['208 × 300 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă. O fabrică produce în fiecare zi trei sute șaptezeci și cinci de biciclete. Câte biciclete produce în două sute patruzeci și opt de zile de lucru?', s: { obiecte: [{ k: 'bici', e: '🚲', l: '375 pe zi × 248 de zile', m: 100, x: 312, y: 120 }], creta: ['375 × 248 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'gandeste', t: 'Estimez întâi: patru sute ori două sute fac optzeci de mii. Deci produsul are zeci de mii.', s: { creta: ['375 × 248 ≈ 400 × 200 = 80 000'], cretaY: 260 } },
  { c: 'B', q: { text: '375 × 248 = ?', rostit: 'Trei sute șaptezeci și cinci ori două sute patruzeci și opt. Câte biciclete produce fabrica?', var: ['93 000', '9 300', '92 000'], corect: '93 000', bine: 'Excelent! Ori opt fac trei mii. Ori patruzeci, cincisprezece mii. Ori două sute, șaptezeci și cinci de mii. Împreună: nouăzeci și trei de mii de biciclete.', rau: 'Trei sute șaptezeci și cinci ori opt egal trei mii. Ori patruzeci egal cincisprezece mii. Ori două sute egal șaptezeci și cinci de mii. Împreună: nouăzeci și trei de mii.' } },
  { c: 'B', poza: 'bucuros', t: 'Nouăzeci și trei de mii de biciclete. Are același ordin de mărime ca estimarea: zeci de mii.', s: { obiecte: coloana('t', 375, 248, { pasi: 4 }), creta: [] } },
  { c: 'B', q: { text: 'Fiecare bicicletă are 2 roți. Câte roți trebuie pentru toate?', rostit: 'Fiecare bicicletă are două roți. Câte roți trebuie pentru toate cele nouăzeci și trei de mii de biciclete?', var: ['186 000', '93 002', '18 600'], corect: '186 000', bine: 'Corect! Nouăzeci și trei de mii ori doi fac o sută optzeci și șase de mii de roți.', rau: 'Fiecare bicicletă are două roți, deci înmulțim cu doi: nouăzeci și trei de mii ori doi fac o sută optzeci și șase de mii.' }, s: { obiecte: [], creta: ['93 000 × 2 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Câte cifre are al doilea factor, atâtea rânduri, fiecare decalat cu încă un loc. La sfârșit fac proba și estimez.', s: { creta: ['!93 000 × 2 = 186 000'], cretaY: 150 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Produsul a două numere de trei cifre are cel mult șase cifre.', 'Câte cifre are al doilea factor, atâtea produse parțiale.', 'Fiecare rând se decalează cu încă un loc: sub unități, sub zeci, sub sute.', 'Cifra zero din al doilea factor: sărim rândul, păstrăm decalarea.', 'Zerourile de la sfârșitul factorilor le lăsăm deoparte și le punem la loc.', 'Proba: schimbăm ordinea factorilor și obținem același produs.', 'Estimăm: rotunjim factorii; în sus dă mai mult, în jos dă mai puțin.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Produs parțial: rândul obținut când înmulțim cu o singură cifră.', 'Decalat: mutat spre stânga cu unul sau cu două locuri.', 'Proba: verificarea rezultatului.', 'Ordinul de mărime: dacă un număr are mii, zeci de mii sau sute de mii.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    '999 × 999 = 998 001: produsul a două numere de trei cifre are cel mult 6 cifre.',
    'Cu sute întregi: 241 × 300 = 241 × 3 × 100 = 72 300.',
    'Câte cifre are al doilea factor, atâtea produse parțiale; fiecare se decalează cu încă un loc spre stânga.',
    '324 × 152 = 648 + 16 200 + 32 400 = 49 248 (al treilea rând, decalat cu două locuri, înseamnă 32 400).',
    'Zero în al doilea factor: sărim rândul, dar rândul următor stă tot sub ordinul lui (243 × 207 = 50 301).',
    'Zerourile de la sfârșit: 240 × 150 → 24 × 15 = 360 → 36 000.',
    'Proba înmulțirii: schimbăm ordinea factorilor (152 × 324 = 324 × 152).',
    'Ordinul de mărime: 19 × 27 este între 10 × 20 = 200 și 20 × 30 = 600.',
  ],
  cuvinte: [
    { cuvant: 'produs parțial', sens: 'rândul obținut când înmulțim cu o singură cifră a factorului' },
    { cuvant: 'decalat', sens: 'mutat spre stânga cu unul sau două locuri' },
    { cuvant: 'proba', sens: 'verificarea rezultatului' },
    { cuvant: 'ordin de mărime', sens: 'dacă un număr are sute, mii, zeci de mii sau sute de mii' },
  ],
  intrebari: [
    { q: 'Calculează în coloană: 231 × 123.', r: '28 413 (693 + 4 620 + 23 100)' },
    { q: 'Calculează: 316 × 204.', r: '64 464 (1 264 + 63 200)' },
    { q: 'Fără să calculezi: 38 × 49 este mai mic decât…', r: '2 000 (40 × 50)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă câte un produs parțial pentru fiecare cifră a celui de-al doilea factor, decalat cu încă un loc, apoi adună-le.') => ({ q, rostit, var: [corect, ...alte].map(fmt), corect: fmt(corect), ajutor });
  return [
    // ușor
    e('112 × 123 = ?', 'O sută doisprezece ori o sută douăzeci și trei. Cât fac?', 13776, [13676, 672]),
    e('230 × 300 = ?', 'Două sute treizeci ori trei sute. Cât fac?', 69000, [6900, 690000], 'Înmulțește douăzeci și trei cu trei, apoi adaugă trei zerouri.'),
    e('Câte produse parțiale scriem la 456 × 789?', 'Câte produse parțiale scriem la patru sute cincizeci și șase ori șapte sute optzeci și nouă?', 3, [2, 6], 'Numără cifrele celui de-al doilea factor.'),
    e('Câte cifre are cel mult produsul a două numere de trei cifre?', null, 6, [9, 5], 'Cel mai mare produs: nouă sute nouăzeci și nouă ori nouă sute nouăzeci și nouă.'),
    // mediu
    e('307 × 254 = ?', 'Trei sute șapte ori două sute cincizeci și patru. Cât fac?', 77978, [77878, 3377]),
    e('426 × 108 = ?', 'Patru sute douăzeci și șase ori o sută opt. Cât fac?', 46008, [7668, 46108], 'Al doilea factor are zero la zeci: sari rândul, dar scrie rândul sutelor sub sute.'),
    e('🧃 245 de lăzi cu câte 144 de cutii de suc. Câte cutii?', 'O fabrică umple două sute patruzeci și cinci de lăzi, cu câte o sută patruzeci și patru de cutii de suc. Câte cutii sunt în total?', 35280, [35180, 3528]),
    e('Al treilea rând la 512 × 263 este 1 024. Ce valoare are?', 'La cinci sute doisprezece ori două sute șaizeci și trei, al treilea rând este o mie douăzeci și patru. Ce valoare are de fapt?', 102400, [10240, 1024], 'Al treilea rând stă sub sute: are două zerouri ascunse.'),
    e('420 × 230 = ?', 'Patru sute douăzeci ori două sute treizeci. Cât fac?', 96600, [9660, 966000], 'Patruzeci și doi ori douăzeci și trei, apoi pune la loc cele două zerouri.'),
    // de gândire
    e('Estimează: 49 × 61 e cel mai aproape de:', 'Estimează: patruzeci și nouă ori șaizeci și unu este cel mai aproape de ce număr?', 3000, [300, 30000], 'Rotunjește la zeci: cincizeci ori șaizeci.'),
    e('Fără să calculezi: 28 × 33 este mai mare decât:', 'Fără să calculezi: douăzeci și opt ori treizeci și trei este mai mare decât ce număr?', 600, [1200, 6000], 'Rotunjește ambii factori în jos: douăzeci ori treizeci.'),
    e('125 × 8 = 1 000. Cât face 125 × 816?', 'Știm că o sută douăzeci și cinci ori opt egal o mie. Cât face o sută douăzeci și cinci ori opt sute șaisprezece?', 102000, [100800, 10200], 'Desfă opt sute șaisprezece în opt sute și șaisprezece. O sută douăzeci și cinci ori opt sute egal o sută de mii.'),
    e('🎭 O sală are 328 de locuri, ocupate la 125 de spectacole. Câți spectatori?', 'O sală de teatru are trei sute douăzeci și opt de locuri, toate ocupate, la o sută douăzeci și cinci de spectacole. Câți spectatori au venit?', 41000, [40900, 2624], 'Estimează întâi: trei sute ori o sută și patru sute ori două sute.'),
  ];
}
