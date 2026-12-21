// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre înmulțirea unui număr mai mic decât 1 000 000 cu un
// număr de o cifră – ce știm deja (adunarea repetată, factori, produs, schimbarea ordinii factorilor, înmulțirea cu 1 și cu 0);
// înmulțirea ordinelor întregi și descompunerea pe ordine; scrierea în coloană fără trecere peste ordin; cu treceri (ce ținem
// minte, ultimul ordin care deschide un ordin nou); zerourile din mijlocul și de la sfârșitul primului factor; proba prin
// adunare repetată și estimarea prin rotunjire; capcane (așezarea, numărul ținut minte adunat după înmulțire, uitat la ultimul
// ordin); probleme (cost și rest, dublu, triplu, „de 4 ori mai mult”). Programa: efectuarea de înmulțiri a unui număr mai mic
// decât 1 000 000 cu un număr format cu o cifră; înmulțiri în scris. Variantele De bază și Completă:
// cl4-inmultire-cu-o-cifra(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-cu-o-cifra-integral', baza: 'cl4-inmultire-cu-o-cifra', titlu: 'Înmulțim numere până la 1 000 000 cu un număr de o cifră', icon: '✖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-cu-o-cifra'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ordine întregi și descompunere', 'Înmulțirea în coloană', 'Treceri peste ordin', 'Zerourile din factor', 'Proba și estimarea', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// înmulțirea în coloană, pe ordine: ordinul 0 = unitățile (dreapta), ordinul 5 = sutele de mii (stânga)
const XO = [470, 418, 366, 294, 242, 190];
const ORD = ['U', 'Z', 'S', 'UM', 'ZM', 'SM'];
const CUL = ['#86efac', '#86efac', '#86efac', '#93c5fd', '#93c5fd', '#93c5fd'];
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/></svg>')}`;
const cifre = (p, nr, y, alt = {}) => String(nr).split('').reverse().map((d, o) => ({ k: `${p}${o}`, w: d, m: 44, x: XO[o], y, ...alt }));
// p = prefixul cheilor; a × b; `rez` = cifrele produsului scrise până acum (de la dreapta); `tin` = [cifra, ordinul] ținute minte, deasupra
const coloana = (p, a, b, rez = '', tin = []) => [
  ...ORD.map((w, o) => ({ k: `h${o}`, w, m: 18, c: CUL[o], x: XO[o], y: 30 })),
  ...tin.map(([d, o]) => ({ k: `${p}t${o}`, w: d, m: 24, x: XO[o], y: 66, c: '#fca5a5' })),
  ...cifre(`${p}a`, a, 110),
  { k: `${p}x`, w: '×', m: 44, x: 120, y: 165 },
  ...cifre(`${p}b`, b, 165),
  { k: `${p}l`, img: LINIE, m: 340, h: 10, x: 330, y: 202 },
  ...rez.split('').reverse().map((d, o) => ({ k: `${p}r${o}`, w: d, m: 44, x: XO[o], y: 248, c: '#86efac', lumina: o === rez.length - 1 })),
];
// cuvintele exacte: factor, factor, produs
const TERMENI = [
  { k: 'f1', w: '12 000', m: 50, x: 130, y: 110 }, { k: 'ori', w: '×', m: 50, x: 240, y: 110 }, { k: 'f2', w: '3', m: 50, x: 300, y: 110 },
  { k: 'eg', w: '=', m: 50, x: 365, y: 110 }, { k: 'pr', w: '36 000', m: 50, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 130, y: 195 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 300, y: 195 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 195 },
];
const TIN_B = [['3', 1], ['1', 2], ['1', 3], ['2', 4]];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre înmulțirea numerelor mari cu un număr de o cifră. Lucrăm în minte, apoi în coloană, și ne verificăm prin probă și prin estimare.', s: { obiecte: [{ k: 'ori', e: '✖️', m: 100, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am înmulțit numere de trei cifre. Cu cinci sau șase cifre nu mă încurc?' },
  { c: 'B', poza: 'arata', t: 'Nu, dacă lucrăm ordonat, ordin cu ordin. Metoda e aceeași, doar numerele sunt mai lungi. Întâi, ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Înmulțirea este o adunare repetată de termeni egali. În loc să adunăm de trei ori douăsprezece mii, scriem douăsprezece mii ori trei.', s: { obiecte: [], creta: ['12 000 + 12 000 + 12 000 = 36 000', '12 000 × 3 = 36 000'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Numerele pe care le înmulțim se numesc factori, iar rezultatul se numește produs. Dacă schimbăm ordinea factorilor, produsul nu se schimbă.', s: { obiecte: TERMENI, creta: ['3 × 12 000 = 12 000 × 3'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Mai știm două reguli. Orice număr înmulțit cu unu rămâne același. Orice număr înmulțit cu zero dă zero.', s: { obiecte: [], creta: ['30 405 × 1 = 30 405', '30 405 × 0 = 0'], cretaY: 130 } },
  { c: 'B', q: { text: 'Cum se numește rezultatul înmulțirii?', var: ['produs', 'factor', 'sumă'], corect: 'produs', bine: 'Corect! Factorii înmulțiți dau produsul.', rau: 'Numerele înmulțite sunt factori, iar rezultatul lor este produsul. Suma este rezultatul adunării.' }, s: { creta: [] } },
  { c: 'B', q: { text: '67 302 × 1 = ?', rostit: 'Șaizeci și șapte de mii trei sute doi ori unu. Cât fac?', var: ['67 302', '0', '67 303'], corect: '67 302', bine: 'Bravo! Înmulțit cu unu, numărul rămâne același.', rau: 'Ori unu înseamnă numărul luat o singură dată, deci rămâne același: șaizeci și șapte de mii trei sute doi. Zero iese doar când înmulțim cu zero.' }, s: { creta: ['67 302 × 1 = ?'], cretaY: 150 } },

  // Ordine întregi și descompunere
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima unealtă: înmulțim ordine întregi. Cinci mii ori trei înseamnă cinci mii, de trei ori: cincisprezece mii. Înmulțim cifrele și păstrăm zerourile.', s: { creta: ['5 × 3 = 15', '5 000 × 3 = 15 000', '60 000 × 4 = 240 000'], cretaY: 110 } },
  { c: 'B', q: { text: '90 000 × 6 = ?', rostit: 'Nouăzeci de mii ori șase. Cât fac?', var: ['540 000', '54 000', '5 400 000'], corect: '540 000', bine: 'Bravo! Nouă ori șase fac cincizeci și patru, iar cu cele patru zerouri obținem cinci sute patruzeci de mii.', rau: 'Nouă ori șase fac cincizeci și patru. Păstrăm cele patru zerouri din nouăzeci de mii: cinci sute patruzeci de mii.' }, s: { creta: ['90 000 × 6 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua unealtă: descompunem numărul pe ordine. Două mii trei sute patruzeci și unu ori doi: înmulțim miile, sutele, zecile și unitățile, fiecare cu doi, apoi adunăm produsele.', s: { creta: ['2 341 × 2', '= 2 000 × 2 + 300 × 2 + 40 × 2 + 1 × 2', '= 4 000 + 600 + 80 + 2', '!= 4 682'], cretaY: 80 } },
  { c: 'C', poza: 'gandeste', t: 'Deci înmulțesc fiecare ordin cu același număr și apoi adun tot?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Asta face și scrierea în coloană, doar că mai pe scurt, ordin cu ordin, de la dreapta la stânga.' },
  { c: 'B', q: { text: '31 203 × 3 = ?', rostit: 'Treizeci și una de mii două sute trei ori trei. Înmulțește fiecare ordin. Cât fac?', var: ['93 609', '93 600', '31 206'], corect: '93 609', bine: 'Corect! Nouăzeci și trei de mii, plus șase sute, plus nouă: nouăzeci și trei de mii șase sute nouă.', rau: 'Treizeci și una de mii ori trei fac nouăzeci și trei de mii. Două sute ori trei fac șase sute. Trei ori trei fac nouă. Împreună: nouăzeci și trei de mii șase sute nouă.' }, s: { creta: ['31 203 × 3 = ?'], cretaY: 150 } },

  // Înmulțirea în coloană
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, în coloană. Scriem primul factor, iar dedesubt factorul de o cifră, sub unități. Deasupra am scris ordinele, ca să nu ne încurcăm. O sută treizeci și două de mii patru sute treisprezece ori doi.', s: { obiecte: coloana('a', 132413, 2), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem din dreapta, cu unitățile: trei ori doi egal șase. Apoi zecile: unu ori doi egal doi. Sutele: patru ori doi egal opt.', s: { obiecte: coloana('a', 132413, 2, '826') } },
  { c: 'C', poza: 'gandeste', t: 'Unitățile de mii: doi ori doi egal patru. Zecile de mii: trei ori doi egal șase. Sutele de mii: unu ori doi egal doi.', s: { obiecte: coloana('a', 132413, 2, '264826') } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Produsul este două sute șaizeci și patru de mii opt sute douăzeci și șase. Aici niciun ordin n-a trecut de nouă, deci nu am avut treceri peste ordin.' },
  { c: 'B', q: { text: '221 302 × 3 = ?', rostit: 'Două sute douăzeci și una de mii trei sute doi ori trei. Cât fac?', var: ['663 906', '663 960', '221 305'], corect: '663 906', bine: 'Bravo! De la dreapta: șase, zero, nouă, trei, șase, șase. Produsul este șase sute șaizeci și trei de mii nouă sute șase.', rau: 'Înmulțim fiecare cifră cu trei, de la dreapta: șase, zero, nouă, trei, șase, șase. Produsul este șase sute șaizeci și trei de mii nouă sute șase.' }, s: { obiecte: [], creta: ['221 302 × 3 = ?'], cretaY: 150 } },

  // Treceri peste ordin
  { cap: 4, c: 'B', poza: 'arata', t: 'Când produsul de la un ordin trece de nouă, avem trecere peste ordin. Cincizeci și șapte de mii trei sute patruzeci și opt ori patru.', s: { obiecte: coloana('b', 57348, 4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unitățile: opt ori patru egal treizeci și doi. Scriem doi și ținem minte trei, adică trei zeci, deasupra zecilor.', s: { obiecte: coloana('b', 57348, 4, '2', TIN_B.slice(0, 1)) } },
  { c: 'B', poza: 'arata', t: 'Zecile: patru ori patru egal șaisprezece, plus trei ținut minte, nouăsprezece. Scriem nouă și ținem minte unu.', s: { obiecte: coloana('b', 57348, 4, '92', TIN_B.slice(0, 2)) } },
  { c: 'C', poza: 'gandeste', t: 'Sutele: trei ori patru egal doisprezece, plus unu, treisprezece. Scriu trei și țin minte unu.', s: { obiecte: coloana('b', 57348, 4, '392', TIN_B.slice(0, 3)) } },
  { c: 'B', q: { text: 'Unitățile de mii: 7 × 4, plus 1 ținut minte. Cât fac?', rostit: 'La unitățile de mii: șapte ori patru, plus unu ținut minte. Cât fac?', var: [29, 28, 32], corect: 29, bine: 'Corect! Douăzeci și opt plus unu fac douăzeci și nouă. Scriem nouă și ținem minte doi.', rau: 'Întâi înmulțim: șapte ori patru egal douăzeci și opt. Apoi adunăm unu: douăzeci și nouă. Scriem nouă și ținem minte doi.' } },
  { c: 'B', poza: 'arata', t: 'Zecile de mii: cinci ori patru egal douăzeci, plus doi, douăzeci și doi. Este ultimul ordin, așa că scriem tot numărul, douăzeci și doi.', s: { obiecte: coloana('b', 57348, 4, '229392', TIN_B) } },
  { c: 'B', poza: 'bucuros', t: 'Produsul este două sute douăzeci și nouă de mii trei sute nouăzeci și doi. Ultimul număr a deschis un ordin nou, sutele de mii.' },
  { c: 'B', q: { text: '18 256 × 5 = ?', rostit: 'Optsprezece mii două sute cincizeci și șase ori cinci. Cât fac?', var: ['91 280', '90 280', '91 230'], corect: '91 280', bine: 'Bravo! Treizeci, scriem zero, ținem trei. Douăzeci și opt, scriem opt, ținem doi. Doisprezece, scriem doi, ținem unu. Patruzeci și unu, scriem unu, ținem patru. Cinci plus patru, nouă.', rau: 'Lucrează de la dreapta și adună de fiecare dată ce ai ținut minte: zero, opt, doi, unu, apoi nouă. Produsul este nouăzeci și una de mii două sute optzeci.' }, s: { obiecte: [], creta: ['18 256 × 5 = ?'], cretaY: 150 } },

  // Zerourile din factor
  { cap: 5, c: 'B', poza: 'arata', t: 'Atenție la zerourile din mijlocul primului factor. Trei sute patru mii douăzeci și șapte ori trei. Zero ori trei dă zero, dar adunăm ce am ținut minte.', s: { obiecte: coloana('c', 304027, 3), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Șapte ori trei egal douăzeci și unu: scriu unu, țin minte doi. Doi ori trei egal șase, plus doi, opt. Zero ori trei egal zero.', s: { obiecte: coloana('c', 304027, 3, '081', [['2', 1]]) } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Patru ori trei egal doisprezece: scriem doi, ținem minte unu. Zero ori trei, plus unu, unu. Trei ori trei, nouă. Produsul: nouă sute douăsprezece mii optzeci și unu.', s: { obiecte: coloana('c', 304027, 3, '912081', [['2', 1], ['1', 4]]) } },
  { c: 'B', poza: 'arata', t: 'Când primul factor se termină cu zerouri, le lăsăm deoparte. Treizeci și opt de mii cinci sute ori nouă: înmulțim trei sute optzeci și cinci cu nouă, apoi scriem la sfârșit cele două zerouri.', s: { obiecte: [], creta: ['38 500 × 9 = ?', '385 × 9 = 3 465', '!38 500 × 9 = 346 500'], cretaY: 110 } },
  { c: 'B', q: { text: '70 060 × 7 = ?', rostit: 'Șaptezeci de mii șaizeci ori șapte. Cât fac?', var: ['490 420', '49 420', '490 042'], corect: '490 420', bine: 'Corect! Șapte mii șase ori șapte egal patruzeci și nouă de mii patruzeci și doi. Cu zeroul de la sfârșit: patru sute nouăzeci de mii patru sute douăzeci.', rau: 'Lăsăm deoparte zeroul de la sfârșit: șapte mii șase ori șapte egal patruzeci și nouă de mii patruzeci și doi. Îl punem la loc: patru sute nouăzeci de mii patru sute douăzeci.' }, s: { creta: ['70 060 × 7 = ?'], cretaY: 150 } },

  // Proba și estimarea
  { cap: 6, c: 'B', poza: 'arata', t: 'Cum știm sigur că n-am greșit? Facem proba. Ori trei înseamnă același număr adunat de trei ori. Adunăm trei sute patru mii douăzeci și șapte de trei ori și trebuie să obținem produsul.', s: { creta: ['Proba pentru 304 027 × 3 = 912 081:', '304 027 + 304 027 + 304 027 = ?'], cretaY: 130 } },
  { c: 'B', q: { text: '304 027 + 304 027 + 304 027 = ?', rostit: 'Trei sute patru mii douăzeci și șapte, adunat de trei ori. Cât fac?', var: ['912 081', '912 071', '608 054'], corect: '912 081', bine: 'Bravo! Iese tot nouă sute douăsprezece mii optzeci și unu, deci înmulțirea a fost corectă.', rau: 'De două ori fac șase sute opt mii cincizeci și patru, iar de trei ori fac nouă sute douăsprezece mii optzeci și unu. Exact cât produsul!' } },
  { c: 'B', poza: 'arata', t: 'A doua verificare se face în minte: estimarea. Trei sute patru mii douăzeci și șapte e aproape de trei sute de mii. Trei sute de mii ori trei fac nouă sute de mii, aproape de produs.', s: { creta: ['304 027 × 3 ≈ 300 000 × 3', '!≈ 900 000', 'exact: 912 081 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Estimează: 49 870 × 6 este aproape de…', rostit: 'Rotunjește la mii și estimează: patruzeci și nouă de mii opt sute șaptezeci ori șase este aproape de cât?', var: ['300 000', '30 000', '3 000 000'], corect: '300 000', bine: 'Corect! Patruzeci și nouă de mii opt sute șaptezeci e aproape de cincizeci de mii, iar cincizeci de mii ori șase fac trei sute de mii.', rau: 'Rotunjim la cincizeci de mii. Cincizeci de mii ori șase fac trei sute de mii, deci produsul e aproape de trei sute de mii.' }, s: { creta: ['49 870 × 6 ≈ ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă estimarea și rezultatul meu sunt foarte diferite?' },
  { c: 'B', poza: 'arata', t: 'Atunci căutăm greșeala: poate am uitat un număr ținut minte sau am așezat greșit cifrele. Estimarea prinde greșelile mari, iar proba le prinde și pe cele mici.' },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: așezarea. Factorul de o cifră stă sub unități, nu sub prima cifră din stânga. Dacă e scris primul, schimbăm ordinea factorilor: produsul rămâne același.', s: { creta: ['6 × 23 154 = 23 154 × 6', '!= 138 924'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: numărul ținut minte se adună după înmulțire, nu înainte. La patruzeci și șapte ori trei: patru ori trei egal doisprezece, plus doi ținut minte, paisprezece. Nu adunăm întâi patru cu doi!', s: { creta: ['47 × 3 = 141', '7 × 3 = 21 → scriem 1, ținem minte 2', '4 × 3 = 12, apoi 12 + 2 = 14 ✔', '(4 + 2) × 3 ✘ greșit'], cretaY: 70 } },
  { c: 'B', q: { text: '2 386 × 4 = ?', rostit: 'Două mii trei sute optzeci și șase ori patru. Atenție la numerele ținute minte! Cât fac?', var: ['9 544', '8 344', '9 524'], corect: '9 544', bine: 'Bravo! Douăzeci și patru, scriem patru. Treizeci și doi plus doi, treizeci și patru, scriem patru. Doisprezece plus trei, cincisprezece, scriem cinci. Opt plus unu, nouă.', rau: 'De la dreapta: patru, ținem doi; treizeci și doi plus doi fac treizeci și patru, scriem patru, ținem trei; doisprezece plus trei fac cincisprezece; opt plus unu fac nouă. Produsul: nouă mii cinci sute patruzeci și patru.' }, s: { creta: ['2 386 × 4 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: la ultimul ordin uităm numărul ținut minte. Șaizeci și cinci de mii ori opt: șase ori opt egal patruzeci și opt, plus patru ținut minte, cincizeci și doi. Produsul este cinci sute douăzeci de mii.', s: { creta: ['65 000 × 8 = 520 000 ✔', '65 000 × 8 = 480 000 ✘'], cretaY: 130 } },
  { c: 'B', q: { text: '93 000 × 7 = ?', rostit: 'Nouăzeci și trei de mii ori șapte. Cât fac?', var: ['651 000', '631 000', '63 000'], corect: '651 000', bine: 'Excelent! Trei ori șapte, douăzeci și unu, ținem doi. Nouă ori șapte, șaizeci și trei, plus doi, șaizeci și cinci. Șase sute cincizeci și una de mii.', rau: 'Trei ori șapte fac douăzeci și unu: scriem unu, ținem doi. Nouă ori șapte fac șaizeci și trei, plus doi, șaizeci și cinci. Cu zerourile: șase sute cincizeci și una de mii.' }, s: { creta: ['93 000 × 7 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă. O școală cumpără șase table interactive. O tablă costă patru mii șapte sute cincizeci de lei. Cât costă toate? Școala are treizeci de mii de lei. Câți lei îi rămân?', s: { obiecte: [{ k: 'tabla', e: '🖥️', l: 'o tablă: 4 750 de lei', m: 90, x: 312, y: 100 }], creta: ['4 750 × 6 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '4 750 × 6 = ?', rostit: 'Patru mii șapte sute cincizeci ori șase. Cât costă cele șase table?', var: ['28 500', '24 500', '28 050'], corect: '28 500', bine: 'Bravo! Patru sute șaptezeci și cinci ori șase fac două mii opt sute cincizeci, iar cu zeroul de la sfârșit, douăzeci și opt de mii cinci sute de lei.', rau: 'Lăsăm deoparte zeroul: patru sute șaptezeci și cinci ori șase fac două mii opt sute cincizeci. Punem zeroul la loc: douăzeci și opt de mii cinci sute de lei.' } },
  { c: 'B', q: { text: 'Școala are 30 000 de lei. Câți lei îi rămân?', rostit: 'Școala are treizeci de mii de lei. Câți lei îi rămân după ce cumpără tablele?', var: ['1 500', '2 500', '11 500'], corect: '1 500', bine: 'Corect! Treizeci de mii minus douăzeci și opt de mii cinci sute fac o mie cinci sute de lei.', rau: 'Restul este diferența: treizeci de mii minus douăzeci și opt de mii cinci sute fac o mie cinci sute de lei.' }, s: { creta: ['4 750 × 6 = 28 500', '30 000 − 28 500 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'În probleme apar și cuvintele dublu și triplu. Dublul unui număr înseamnă numărul ori doi, iar triplul înseamnă numărul ori trei. De câteva ori mai mult înseamnă tot înmulțire.', s: { obiecte: [], creta: ['dublul lui 125 000 → 125 000 × 2 = 250 000', 'triplul lui 125 000 → 125 000 × 3 = 375 000', 'de 5 ori mai mult → × 5'], cretaY: 100 } },
  { c: 'B', q: { text: 'Un oraș are 48 300 de locuitori. Orașul vecin are de 4 ori mai mulți. Câți locuitori are orașul vecin?', rostit: 'Un oraș are patruzeci și opt de mii trei sute de locuitori. Orașul vecin are de patru ori mai mulți. Câți locuitori are orașul vecin?', var: ['193 200', '52 300', '192 300'], corect: '193 200', bine: 'Bravo! De patru ori mai mulți înseamnă ori patru: o sută nouăzeci și trei de mii două sute de locuitori.', rau: 'De patru ori mai mult înseamnă înmulțit cu patru, nu adunat. Patruzeci și opt de mii trei sute ori patru fac o sută nouăzeci și trei de mii două sute.' }, s: { obiecte: [{ k: 'oras', e: '🏘️', m: 90, x: 312, y: 110 }], creta: ['48 300 × 4 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Înmulțesc de la dreapta, ordin cu ordin. Întâi înmulțesc, apoi adun ce am ținut minte. La sfârșit verific prin probă sau prin estimare.', s: { obiecte: [], creta: ['!48 300 × 4 = 193 200'], cretaY: 150 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Factorii înmulțiți dau produsul; ordinea factorilor nu schimbă produsul.', 'Ori 1, numărul rămâne același; ori 0, produsul este 0.', 'În coloană: factorul de o cifră sub unități; începem din dreapta.', 'Întâi înmulțim, apoi adunăm ce am ținut minte.', 'Ultimul număr ținut minte se scrie în fața produsului.', 'Zerourile de la sfârșit le lăsăm deoparte și le punem la loc.', 'Verificăm prin probă (adunare repetată) și prin estimare.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Factor: fiecare număr care se înmulțește.', 'Produs: rezultatul înmulțirii.', 'Trecere peste ordin: când la un ordin obținem mai mult de nouă.', 'Dublu: de două ori mai mult. Triplu: de trei ori mai mult.', 'A estima: a afla cam cât face, cu numere rotunjite.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Înmulțirea este o adunare repetată de termeni egali: 12 000 + 12 000 + 12 000 = 12 000 × 3.',
    'Factor × factor = produs. Dacă schimbăm ordinea factorilor, produsul rămâne același.',
    'a × 1 = a; a × 0 = 0.',
    'Ordine întregi: 60 000 × 4 = 240 000 (6 × 4 = 24, păstrăm zerourile).',
    'În coloană: factorul de o cifră sub unități; înmulțim de la dreapta, ordin cu ordin; întâi înmulțim, apoi adunăm ce am ținut minte.',
    'Ultimul număr ținut minte se scrie în fața produsului: 57 348 × 4 = 229 392.',
    'Zero ori orice cifră dă 0, dar adunăm ce am ținut minte: 304 027 × 3 = 912 081.',
    'Verificăm prin probă (adunare repetată) și prin estimare (304 027 × 3 ≈ 300 000 × 3 = 900 000).',
  ],
  cuvinte: [
    { cuvant: 'factor', sens: 'fiecare dintre numerele care se înmulțesc' },
    { cuvant: 'produs', sens: 'rezultatul înmulțirii' },
    { cuvant: 'trecere peste ordin', sens: 'când produsul de la un ordin trece de 9 și ținem minte' },
    { cuvant: 'dublu', sens: 'de două ori mai mult' },
    { cuvant: 'triplu', sens: 'de trei ori mai mult' },
  ],
  intrebari: [
    { q: 'Calculează în coloană: 26 405 × 7.', r: '184 835' },
    { q: 'Estimează: 39 900 × 5 este aproape de…', r: '200 000 (40 000 × 5)' },
    { q: 'O bicicletă costă 1 250 de lei. Cât costă 8 biciclete?', r: '10 000 de lei (1 250 × 8)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înmulțește pe rând fiecare ordin, de la unități spre stânga. Întâi înmulțești, apoi aduni ce ai ținut minte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('4 213 × 2 = ?', 'Patru mii două sute treisprezece ori doi. Cât fac?', '8 426', ['8 436', '4 215'], 'Înmulțește fiecare ordin cu doi: mii, sute, zeci, unități.'),
    e('20 000 × 7 = ?', 'Douăzeci de mii ori șapte. Cât fac?', '140 000', ['14 000', '1 400 000'], 'Doi ori șapte fac paisprezece. Păstrează cele patru zerouri.'),
    e('84 019 × 0 = ?', 'Optzeci și patru de mii nouăsprezece ori zero. Cât fac?', '0', ['84 019', '84 010'], 'Orice număr înmulțit cu zero dă zero.'),
    e('Cum se numesc numerele care se înmulțesc?', null, 'factori', ['termeni', 'produse'], 'Rezultatul este produsul; numerele înmulțite sunt factorii.'),
    e('11 324 × 3 = ?', 'Unsprezece mii trei sute douăzeci și patru ori trei. Cât fac?', '33 972', ['33 962', '11 327']),
    // mediu
    e('57 609 × 6 = ?', 'Cincizeci și șapte de mii șase sute nouă ori șase. Cât fac?', '345 654', ['345 054', '342 654'], 'Atenție la zeroul de la zeci: zero ori șase dă zero, dar aduni ce ai ținut minte.'),
    e('7 × 48 125 = ?', 'Șapte ori patruzeci și opt de mii o sută douăzeci și cinci. Cât fac?', '336 875', ['336 835', '48 132'], 'Schimbă ordinea factorilor: patruzeci și opt de mii o sută douăzeci și cinci ori șapte.'),
    e('Dublul lui 236 500 este:', 'Care este dublul numărului două sute treizeci și șase de mii cinci sute?', '473 000', ['238 500', '463 000'], 'Dublul înseamnă ori doi.'),
    e('🧃 O fabrică umple 18 450 de sticle pe zi. Câte sticle în 5 zile?', 'O fabrică umple optsprezece mii patru sute cincizeci de sticle pe zi. Câte sticle umple în cinci zile?', '92 250', ['90 250', '18 455']),
    e('40 800 × 9 = ?', 'Patruzeci de mii opt sute ori nouă. Cât fac?', '367 200', ['36 720', '360 200'], 'Lasă deoparte cele două zerouri: patru sute opt ori nouă. Apoi pune-le la loc.'),
    // de gândire
    e('Estimează: 29 960 × 6 este aproape de…', 'Rotunjește la mii și estimează: douăzeci și nouă de mii nouă sute șaizeci ori șase este aproape de cât?', '180 000', ['18 000', '120 000'], 'Rotunjește la mii: treizeci de mii. Apoi înmulțește cu șase.'),
    e('Ce produs e greșit? (folosește estimarea)', null, '41 200 × 3 = 12 360', ['41 200 × 3 = 123 600', '20 500 × 4 = 82 000'], 'Patruzeci și una de mii ori trei e cam o sută douăzeci de mii.'),
    e('3▢ 125 × 4 = 140 500. Ce cifră lipsește?', 'Un număr de cinci cifre începe cu trei. Are o sută douăzeci și cinci în clasa unităților. Înmulțit cu patru dă o sută patruzeci de mii cinci sute. Ce cifră are la unitățile de mii?', 5, [4, 6], 'Încearcă pe rând fiecare variantă și înmulțește cu patru.'),
  ];
}
