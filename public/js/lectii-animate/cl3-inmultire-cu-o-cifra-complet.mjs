// Matematică, clasa a III-a: Înmulțirea unui număr de două sau trei cifre cu un număr de o cifră (produs cel mult 1000):
// termenii (factori, produs), înmulțirea zecilor și a sutelor, descompunerea în sute, zeci și unități, scrierea în coloană
// cu „ținem minte”, schimbarea ordinii factorilor, capcanele (uitatul, adunarea înainte de înmulțire, zero în mijloc),
// proba prin adunare repetată și verificarea prin estimare, probleme din viața reală (cumpărături, „de trei ori mai mult”). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-inmultire-cu-o-cifra-complet', baza: 'cl3-inmultire-cu-o-cifra', titlu: 'Înmulțim numere mari cu un număr de o cifră', icon: '✖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-inmultire-cu-o-cifra'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// înmulțirea scrisă în coloană: cifrele stau una sub alta (sute, zeci, unități)
const XC = [450, 395, 340]; // unități, zeci, sute
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/></svg>')}`;
const cifre = (p, nr, y, alt = {}) => String(nr).split('').reverse().map((d, i) => ({ k: `${p}${i}`, w: d, m: 46, x: XC[i], y, ...alt }));
// p = prefixul cheilor; a × b; `rez` = cifrele rezultatului scrise până acum (de la dreapta); `tin` = ce ținem minte, deasupra coloanei
const coloana = (p, a, b, rez = '', tin = []) => [
  ...cifre(`${p}a`, a, 85),
  { k: `${p}x`, w: '×', m: 46, x: 270, y: 150 },
  ...cifre(`${p}b`, b, 150),
  { k: `${p}l`, img: LINIE, m: 250, h: 10, x: 380, y: 192 },
  ...rez.split('').reverse().map((d, i) => ({ k: `${p}r${i}`, w: d, m: 46, x: XC[i], y: 240, c: '#86efac', lumina: i === rez.length - 1 })),
  ...tin.map(([d, i]) => ({ k: `${p}t${i}`, w: d, m: 26, x: XC[i], y: 32, c: '#fca5a5' })),
];
// etichete pe marginea din stânga a coloanei
const ETICHETE = [
  { k: 'eS', w: 'S', l: 'sute', m: 22, x: 340, y: 300, c: '#fde68a' },
  { k: 'eZ', w: 'Z', l: 'zeci', m: 22, x: 395, y: 300, c: '#fde68a' },
  { k: 'eU', w: 'U', l: 'unități', m: 22, x: 450, y: 300, c: '#fde68a' },
];
const AUTOBUZE = [0, 1, 2].map((i) => ({ k: `bus${i}`, e: '🚌', l: '24 de locuri', m: 70, x: 150 + i * 162, y: 90 }));
const TERMENI = [
  { k: 'f1', w: '4', m: 56, x: 150, y: 110 }, { k: 'ori', w: '×', m: 56, x: 230, y: 110 }, { k: 'f2', w: '3', m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'pr', w: '12', m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];
const CAIETE = [{ k: 'caiet', e: '📒', l: 'un caiet: 7 lei', m: 80, x: 170, y: 100 }, { k: 'elevi', e: '🧒', l: '28 de elevi', m: 80, x: 450, y: 100 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi înmulțim numere de două și de trei cifre cu un număr de o cifră. Așa socotim prețuri, locuri în autobuz și multe altele.' },
  { c: 'C', poza: 'gandeste', t: 'Dar tabla înmulțirii merge doar până la zece ori zece. Cum fac cu numere mai mari?' },
  { c: 'B', poza: 'arata', t: 'Întâi, cuvintele matematicii. Numerele pe care le înmulțim se numesc factori. Rezultatul înmulțirii se numește produs. În patru ori trei egal doisprezece, produsul este doisprezece.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Mai ai o unealtă: înmulțirea zecilor și a sutelor. Patruzeci înseamnă patru zeci. Patru zeci ori trei fac douăsprezece zeci, adică o sută douăzeci.', s: { obiecte: [], creta: ['4 × 3 = 12', '40 × 3 = 120', '400 × 2 = 800'], cretaY: 110 } },
  { c: 'B', q: { text: '30 × 3 = ?', rostit: 'Treizeci ori trei. Gândește: trei zeci ori trei. Cât fac?', var: [90, 9, 33], corect: 90, bine: 'Bravo! Trei zeci ori trei fac nouă zeci, adică nouăzeci.', rau: 'Treizeci înseamnă trei zeci. Trei zeci ori trei fac nouă zeci, adică nouăzeci.' }, s: { creta: ['30 × 3 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum o problemă. Un autobuz are douăzeci și patru de locuri. Câte locuri sunt în trei autobuze?', s: { obiecte: AUTOBUZE, creta: ['24 × 3 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Desfacem douăzeci și patru în două zeci și patru unități. Înmulțim fiecare parte cu trei. Douăzeci ori trei egal șaizeci, iar patru ori trei egal doisprezece.', s: { creta: ['24 × 3 = 20 × 3 + 4 × 3', '= 60 + 12'], cretaY: 200 } },
  { c: 'B', poza: 'bucuros', t: 'La sfârșit adunăm bucățile: șaizeci plus doisprezece egal șaptezeci și doi. În cele trei autobuze sunt șaptezeci și două de locuri.', s: { creta: ['24 × 3 = 20 × 3 + 4 × 3', '= 60 + 12', '= 72'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Putem desface la fel și un număr de trei cifre. Două sute treisprezece înseamnă două sute, o zece și trei unități. Le înmulțim pe fiecare cu trei și adunăm: șase sute treizeci și nouă.', s: { obiecte: [], creta: ['213 × 3 = 200 × 3 + 10 × 3 + 3 × 3', '= 600 + 30 + 9', '= 639'], cretaY: 120 } },
  { c: 'B', q: { text: '32 × 4 = 30 × 4 + 2 × 4 = ?', rostit: 'Treizeci și doi ori patru. Desfacem: treizeci ori patru, plus doi ori patru. Cât fac?', var: [128, 126, 36], corect: 128, bine: 'Bravo! O sută douăzeci plus opt egal o sută douăzeci și opt.', rau: 'Treizeci ori patru egal o sută douăzeci, iar doi ori patru egal opt. Împreună: o sută douăzeci și opt.' }, s: { creta: ['32 × 4 = 30 × 4 + 2 × 4 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Pentru numere mai mari, scriem înmulțirea în coloană. Factorul mare stă sus, iar cel de o cifră dedesubt, sub unități. Începem mereu cu unitățile, din dreapta.', s: { obiecte: [...coloana('a', 126, 3), ...ETICHETE], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Șase ori trei egal optsprezece. Scriem opt la unități, iar unu îl ținem minte. Îl notăm mic, deasupra zecilor, ca să nu-l uităm.', s: { obiecte: [...coloana('a', 126, 3, '8', [['1', 1]]), ...ETICHETE] } },
  { c: 'B', poza: 'arata', t: 'La zeci: doi ori trei egal șase. Abia acum adunăm unu ținut minte: șase plus unu, șapte. Scriem șapte la zeci.', s: { obiecte: [...coloana('a', 126, 3, '78', [['1', 1]]), ...ETICHETE] } },
  { c: 'B', poza: 'bucuros', t: 'La sute: unu ori trei egal trei. Produsul este trei sute șaptezeci și opt!', s: { obiecte: [...coloana('a', 126, 3, '378', [['1', 1]]), ...ETICHETE] } },
  { c: 'B', q: { text: 'Ce înseamnă 1 ținut minte, deasupra zecilor?', rostit: 'Ce înseamnă unu ținut minte, scris deasupra zecilor?', var: ['o zece', 'o unitate', 'o sută'], corect: 'o zece', bine: 'Exact! Optsprezece unități înseamnă o zece și opt unități. Zecea merge la coloana zecilor.', rau: 'Optsprezece unități înseamnă o zece și opt unități. Unu ținut minte este o zece, de aceea îl adunăm la zeci.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună: două sute patruzeci și cinci ori patru. Tu spui, eu scriu. Cu ce începi?', s: { obiecte: [...coloana('b', 245, 4), ...ETICHETE] } },
  { c: 'C', poza: 'gandeste', t: 'Cu unitățile! Cinci ori patru egal douăzeci. Scriu zero și țin minte doi.', s: { obiecte: [...coloana('b', 245, 4, '0', [['2', 1]]), ...ETICHETE] } },
  { c: 'B', q: { text: 'La zeci: 4 × 4, apoi + 2 ținut minte. Cât fac?', rostit: 'La zeci: patru ori patru, apoi adunăm doi ținut minte. Cât fac?', var: [18, 16, 24], corect: 18, bine: 'Bravo! Șaisprezece plus doi egal optsprezece. Scriem opt la zeci și ținem minte unu pentru sute.', rau: 'Întâi înmulțim: patru ori patru egal șaisprezece. Apoi adunăm doi: optsprezece. Scriem opt și ținem minte unu.' } },
  { c: 'C', poza: 'bucuros', t: 'La sute: doi ori patru egal opt, plus unu, nouă. Produsul este nouă sute optzeci!', s: { obiecte: [...coloana('b', 245, 4, '980', [['2', 1], ['1', 2]]), ...ETICHETE] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Încă una, de data asta lucrezi {singur}: o sută cincizeci și șapte ori doi.', s: { obiecte: coloana('c', 157, 2) } },
  { c: 'C', poza: 'gandeste', t: 'Șapte ori doi egal paisprezece: scriu patru, țin minte unu. Cinci ori doi egal zece: scriu zero. Unu ori doi egal doi. Rezultatul e două sute patru.', s: { obiecte: coloana('c', 157, 2, '204', [['1', 1]]) } },
  { c: 'B', poza: 'arata', t: 'Aproape! Ai ținut minte unu, dar ai uitat să-l aduni. La zeci: zece plus unu fac unsprezece. Scriem unu și ținem minte unu. La sute: doi plus unu, trei. Corect este trei sute paisprezece.', s: { obiecte: coloana('c', 157, 2, '314', [['1', 1], ['1', 2]]) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Ai văzut prima capcană: uităm numărul ținut minte. A doua capcană: îl adunăm prea devreme, înainte de înmulțire. Uite la treizeci și șase ori patru.', s: { obiecte: [], creta: ['36 × 4: 6 × 4 = 24, scriem 4, ținem minte 2', 'greșit: (3 + 2) × 4 = 20', 'corect: 3 × 4 + 2 = 14', '36 × 4 = 144'], cretaY: 90 } },
  { c: 'B', q: { text: 'La zeci avem 3 × 4 și 2 ținut minte. Ce facem întâi?', rostit: 'La zeci avem trei ori patru și doi ținut minte. Ce facem întâi?', var: ['întâi înmulțim', 'întâi adunăm'], corect: 'întâi înmulțim', bine: 'Corect! Trei ori patru egal doisprezece, plus doi, paisprezece. Produsul este o sută patruzeci și patru.', rau: 'Numărul ținut minte nu se înmulțește. Întâi înmulțim, trei ori patru egal doisprezece, apoi adunăm doi: paisprezece.' } },
  { c: 'B', q: { text: 'A treia capcană, zero în mijloc: 108 × 6 = ?', rostit: 'A treia capcană: zero în mijlocul numărului. O sută opt ori șase. Opt ori șase egal patruzeci și opt: scriem opt, ținem minte patru. Atenție la zero! Cât face tot?', var: [648, 608, 114], corect: 648, bine: 'Perfect! Zero ori șase egal zero, plus patru ținut minte, patru. Unu ori șase egal șase. Șase sute patruzeci și opt.', rau: 'Zero ori șase egal zero, dar adunăm patru ținut minte: scriem patru la zeci. Rezultatul este șase sute patruzeci și opt.' }, s: { obiecte: [...coloana('d', 108, 6, '8', [['4', 1]]), ...ETICHETE], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: factorul mic e scris primul, ca în patru ori două sute treisprezece. Nu e o problemă! Putem schimba ordinea factorilor, iar produsul rămâne același.', s: { obiecte: [], creta: ['4 × 213 = 213 × 4', '213 × 4 = 852'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Cum știm sigur că n-am greșit? Facem proba. Înmulțirea este o adunare repetată: o sută douăzeci și șase ori trei înseamnă o sută douăzeci și șase, adunat de trei ori.', s: { creta: ['Proba pentru 126 × 3 = 378:', '126 + 126 + 126 = ?'], cretaY: 130 } },
  { c: 'B', q: { text: '126 + 126 + 126 = ?', rostit: 'O sută douăzeci și șase plus o sută douăzeci și șase plus o sută douăzeci și șase. Cât fac?', var: [378, 368, 252], corect: 378, bine: 'Bravo! Iese tot trei sute șaptezeci și opt, deci înmulțirea a fost corectă.', rau: 'Adunăm pe rând: o sută douăzeci și șase plus o sută douăzeci și șase egal două sute cincizeci și doi, plus încă o sută douăzeci și șase, trei sute șaptezeci și opt. Exact ca produsul!' } },
  { c: 'B', poza: 'arata', t: 'Mai avem și o verificare rapidă, în minte: estimarea. Rotunjim factorul mare. O sută nouăzeci și opt e aproape de două sute, iar două sute ori patru egal opt sute. Deci produsul trebuie să fie aproape de opt sute.', s: { creta: ['198 × 4 = ?', 'Estimăm: 200 × 4 = 800', '198 × 4 = 792, aproape de 800'], cretaY: 130 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă adevărată. Un caiet costă șapte lei. Doamna învățătoare cumpără câte un caiet pentru fiecare dintre cei douăzeci și opt de elevi. Plătește de douăzeci și opt de ori câte șapte lei, deci înmulțim.', s: { obiecte: CAIETE, creta: [] } },
  { c: 'B', q: { text: '28 × 7 = ?', rostit: 'Douăzeci și opt ori șapte. Cât costă toate caietele?', var: [196, 166, 35], corect: 196, bine: 'Corect! Opt ori șapte egal cincizeci și șase: scriem șase, ținem minte cinci. Doi ori șapte egal paisprezece, plus cinci, nouăsprezece. O sută nouăzeci și șase de lei.', rau: 'Opt ori șapte egal cincizeci și șase: scriem șase, ținem minte cinci. Doi ori șapte egal paisprezece, plus cinci, nouăsprezece. Totalul este o sută nouăzeci și șase de lei.' }, s: { creta: ['28 × 7 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: 'Plătește cu 200 de lei. Cât rest primește?', rostit: 'Doamna plătește cu două sute de lei. Cât rest primește?', var: [4, 14, 6], corect: 4, bine: 'Bravo! Două sute minus o sută nouăzeci și șase egal patru lei.', rau: 'Restul este diferența: două sute minus o sută nouăzeci și șase egal patru lei.' }, s: { creta: ['28 × 7 = 196 lei', '200 − 196 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'În probleme apare des expresia de trei ori mai mult. Ana are o sută douăzeci și cinci de timbre, iar fratele ei are de trei ori mai multe. Câte are fratele?', s: { obiecte: [{ k: 'timbru', e: '📮', l: 'Ana: 125 de timbre', m: 80, x: 312, y: 100 }], creta: ['de 3 ori mai mult = înmulțim cu 3'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'De trei ori mai mult înseamnă că înmulțesc cu trei. O sută douăzeci și cinci ori trei egal trei sute șaptezeci și cinci de timbre!', s: { creta: ['de 3 ori mai mult = înmulțim cu 3', '125 × 3 = 375'], cretaY: 230 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim cu un număr de o cifră.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea cu un număr de o cifră', randuri: ['Factorii înmulțiți dau produsul.', 'Desfacem: 24 × 3 = 20 × 3 + 4 × 3 = 72.', 'În coloană: unități sub unități, începem din dreapta.', 'Întâi înmulțim, apoi adunăm ce am ținut minte.', 'Proba: 126 × 3 = 126 + 126 + 126 = 378.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înmulțește pe rând unitățile, zecile și sutele. Întâi înmulțești, apoi aduni ce ai ținut minte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('23 × 3 = ?', 'Douăzeci și trei ori trei. Cât fac?', 69, [66, 26], 'Douăzeci ori trei, plus trei ori trei.'),
    e('41 × 5 = ?', 'Patruzeci și unu ori cinci. Cât fac?', 205, [215, 46], 'Patruzeci ori cinci, plus unu ori cinci.'),
    e('112 × 4 = ?', 'O sută doisprezece ori patru. Cât fac?', 448, [444, 116]),
    // mediu
    e('125 × 6 = ?', 'O sută douăzeci și cinci ori șase. Cât fac?', 750, [720, 131]),
    e('108 × 7 = ?', 'O sută opt ori șapte. Cât fac?', 756, [716, 115], 'Zero ori șapte dă zero, dar adună ce ai ținut minte.'),
    e('🚃 6 vagoane cu câte 64 de locuri. Câte locuri?', 'Un tren are șase vagoane, fiecare cu șaizeci și patru de locuri. Câte locuri are trenul?', 384, [364, 70]),
    // de gândire
    e('Ce număr este de 4 ori mai mare decât 215?', 'Ce număr este de patru ori mai mare decât două sute cincisprezece?', 860, [219, 840], 'De patru ori mai mare înseamnă că înmulțim cu patru.'),
    e('1▢4 × 3 = 372. Ce cifră lipsește?', 'Un număr de trei cifre începe cu unu și se termină cu patru. Înmulțit cu trei dă trei sute șaptezeci și doi. Ce cifră are la zeci?', 2, [3, 1], 'Încearcă pe rând fiecare variantă și înmulțește cu trei.'),
  ];
}
