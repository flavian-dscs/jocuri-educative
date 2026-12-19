// Matematică, clasa a IV-a (varianta Completă): Înmulțirea unui număr mai mic decât 1 000 000 cu un număr de o cifră, pe larg:
// termenii (factori, produs), înmulțirea ordinelor întregi (mii, zeci de mii), descompunerea pe ordine, scrierea în coloană cu
// treceri în lanț și cu un ordin nou în față, zerourile din mijloc, o greșeală găsită și corectată, capcanele (așezarea în
// coloană, schimbarea ordinii factorilor, înmulțirea cu 0 și cu 1), proba prin adunare repetată, estimarea prin rotunjire,
// probleme (cost și rest, „de 4 ori mai mulți”). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-cu-o-cifra-complet', baza: 'cl4-inmultire-cu-o-cifra', titlu: 'Înmulțim numere până la 1 000 000 cu un număr de o cifră', icon: '✖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-cu-o-cifra'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
  { k: 'f1', w: '5 000', m: 50, x: 130, y: 110 }, { k: 'ori', w: '×', m: 50, x: 235, y: 110 }, { k: 'f2', w: '3', m: 50, x: 300, y: 110 },
  { k: 'eg', w: '=', m: 50, x: 365, y: 110 }, { k: 'pr', w: '15 000', m: 50, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 130, y: 195 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 300, y: 195 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 195 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi înmulțim numere de patru, cinci și șase cifre cu un număr de o cifră. Lucrăm în coloană, apoi verificăm prin probă și prin estimare.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am înmulțit numere de trei cifre. Cu atâtea cifre nu mă încurc?' },
  { c: 'B', poza: 'arata', t: 'Nu, dacă vorbim exact și lucrăm ordonat. Numerele pe care le înmulțim se numesc factori, iar rezultatul se numește produs. În cinci mii ori trei egal cincisprezece mii, produsul este cincisprezece mii.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Prima unealtă: înmulțim ordine întregi. Cinci mii ori trei înseamnă cinci mii, de trei ori: cincisprezece mii. La fel, șaizeci de mii ori patru fac două sute patruzeci de mii.', s: { obiecte: [], creta: ['5 × 3 = 15', '5 000 × 3 = 15 000', '60 000 × 4 = 240 000'], cretaY: 120 } },
  { c: 'B', q: { text: '70 000 × 8 = ?', rostit: 'Șaptezeci de mii ori opt. Cât fac?', var: ['560 000', '56 000', '5 600 000'], corect: '560 000', bine: 'Bravo! Șapte ori opt fac cincizeci și șase, iar cu cele patru zerouri obținem cinci sute șaizeci de mii.', rau: 'Șapte ori opt fac cincizeci și șase. Păstrăm cele patru zerouri din șaptezeci de mii: cinci sute șaizeci de mii.' }, s: { creta: ['70 000 × 8 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'A doua unealtă: descompunem pe ordine. Trei mii două sute patruzeci și unu ori doi: înmulțim mii, sute, zeci și unități, fiecare cu doi, apoi adunăm.', s: { creta: ['3 241 × 2 = 3 000 × 2 + 200 × 2 + 40 × 2 + 1 × 2', '= 6 000 + 400 + 80 + 2', '!= 6 482'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Când apar treceri peste ordin, scrierea în coloană e mai sigură. Patruzeci și șase de mii opt sute douăzeci și șapte ori trei. Factorul de o cifră stă sub unități, iar deasupra am scris ordinele.', s: { obiecte: coloana('a', 46827, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unitățile: șapte ori trei egal douăzeci și unu. Scriem unu și ținem minte două zeci, adică doi, deasupra zecilor.', s: { obiecte: coloana('a', 46827, 3, '1', [['2', 1]]), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Zecile: doi ori trei egal șase, plus doi ținut minte, opt. Scriu opt la zeci.', s: { obiecte: coloana('a', 46827, 3, '81', [['2', 1]]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Corect! Sutele: opt ori trei egal douăzeci și patru. Scriem patru și ținem minte doi, deasupra unităților de mii.', s: { obiecte: coloana('a', 46827, 3, '481', [['2', 1], ['2', 3]]), creta: [] } },
  { c: 'B', q: { text: 'Unitățile de mii: 6 × 3, plus 2 ținut minte. Cât fac?', rostit: 'La unitățile de mii: șase ori trei, plus doi ținut minte. Cât fac?', var: [20, 18, 24], corect: 20, bine: 'Bravo! Optsprezece plus doi fac douăzeci. Scriem zero și ținem minte doi pentru zecile de mii.', rau: 'Întâi înmulțim: șase ori trei egal optsprezece. Apoi adunăm doi: douăzeci. Scriem zero și ținem minte doi.' } },
  { c: 'B', poza: 'arata', t: 'Zecile de mii: patru ori trei egal doisprezece, plus doi, paisprezece. Este ultimul ordin, așa că scriem tot numărul, paisprezece.', s: { obiecte: coloana('a', 46827, 3, '140481', [['2', 1], ['2', 3], ['2', 4]]), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Produsul are șase cifre: o sută patruzeci de mii patru sute optzeci și unu. Ultimul număr ținut minte a deschis un ordin nou, sutele de mii.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună: două sute cinci mii trei sute opt ori patru. Atenție la zerouri! Tu spui, eu scriu.', s: { obiecte: coloana('b', 205308, 4), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Opt ori patru egal treizeci și doi: scriu doi, țin minte trei. Zero ori patru egal zero, plus trei: scriu trei.', s: { obiecte: coloana('b', 205308, 4, '32', [['3', 1]]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Sutele: trei ori patru egal doisprezece. Scriem doi și ținem minte unu.', s: { obiecte: coloana('b', 205308, 4, '232', [['3', 1], ['1', 3]]), creta: [] } },
  { c: 'B', q: { text: 'Unitățile de mii: 5 × 4, plus 1 ținut minte. Cât fac?', rostit: 'La unitățile de mii: cinci ori patru, plus unu ținut minte. Cât fac?', var: [21, 20, 24], corect: 21, bine: 'Corect! Douăzeci plus unu fac douăzeci și unu. Scriem unu și ținem minte doi.', rau: 'Cinci ori patru fac douăzeci, iar cu unu ținut minte fac douăzeci și unu. Scriem unu și ținem minte doi.' } },
  { c: 'C', poza: 'bucuros', t: 'Scriu unu și țin minte doi. Zero ori patru, plus doi: doi. Doi ori patru: opt. Produsul este opt sute douăzeci și unu de mii două sute treizeci și doi!', s: { obiecte: coloana('b', 205308, 4, '821232', [['3', 1], ['1', 3], ['2', 4]]), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Încă una, de data asta lucrezi {singur}: treizeci și opt de mii cinci sute ori nouă.', s: { obiecte: coloana('c', 38500, 9), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Zero, zero. Cinci ori nouă fac patruzeci și cinci: scriu cinci, țin minte patru. Opt ori nouă plus patru fac șaptezeci și șase: scriu șase, țin minte șapte. Trei ori nouă fac douăzeci și șapte.', s: { obiecte: coloana('c', 38500, 9, '276500', [['4', 3], ['7', 4]]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aproape! La ultimul ordin ai uitat șapte ținut minte. Douăzeci și șapte plus șapte fac treizeci și patru. Produsul corect este trei sute patruzeci și șase de mii cinci sute.', s: { obiecte: coloana('c', 38500, 9, '346500', [['4', 3], ['7', 4]]), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: așezarea. Factorul de o cifră stă sub unități, nu sub prima cifră din stânga. Iar dacă e scris primul, schimbăm ordinea factorilor: produsul rămâne același.', s: { obiecte: [], creta: ['7 × 12 345 = 12 345 × 7', '!= 86 415'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: înmulțirea cu zero și cu unu. Orice număr înmulțit cu zero dă zero. Orice număr înmulțit cu unu rămâne același.', s: { creta: ['30 405 × 1 = 30 405', '30 405 × 0 = 0'], cretaY: 130 } },
  { c: 'B', q: { text: '84 019 × 0 = ?', rostit: 'Optzeci și patru de mii nouăsprezece ori zero. Cât fac?', var: ['0', '84 019', '84 010'], corect: '0', bine: 'Exact! Oricât de mare ar fi numărul, înmulțit cu zero dă zero.', rau: 'Înmulțit cu zero, orice număr dă zero. Numărul rămâne același doar când îl înmulțim cu unu.' }, s: { creta: ['84 019 × 0 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cum știm sigur că n-am greșit? Facem proba. Ori trei înseamnă același număr adunat de trei ori. Adunăm patruzeci și șase de mii opt sute douăzeci și șapte de trei ori și trebuie să obținem produsul.', s: { creta: ['Proba pentru 46 827 × 3 = 140 481:', '46 827 + 46 827 + 46 827 = ?'], cretaY: 130 } },
  { c: 'B', q: { text: '46 827 + 46 827 + 46 827 = ?', rostit: 'Patruzeci și șase de mii opt sute douăzeci și șapte, adunat de trei ori. Cât fac?', var: ['140 481', '130 481', '93 654'], corect: '140 481', bine: 'Bravo! Iese tot o sută patruzeci de mii patru sute optzeci și unu, deci înmulțirea a fost corectă.', rau: 'De două ori fac nouăzeci și trei de mii șase sute cincizeci și patru, iar de trei ori fac o sută patruzeci de mii patru sute optzeci și unu. Exact cât produsul!' } },
  { c: 'B', poza: 'arata', t: 'Și o verificare rapidă, în minte: estimarea. Rotunjim factorul mare la mii: patruzeci și șapte de mii. Patruzeci și șapte de mii ori trei fac o sută patruzeci și una de mii, foarte aproape de produs.', s: { creta: ['46 827 × 3 = 140 481', 'Estimăm: 47 000 × 3 = 141 000', 'aproape de 140 481 ✔'], cretaY: 130 } },
  { c: 'B', q: { text: 'Estimează: 19 870 × 5 este aproape de…', rostit: 'Rotunjește la mii și estimează: nouăsprezece mii opt sute șaptezeci ori cinci este aproape de cât?', var: ['100 000', '10 000', '1 000 000'], corect: '100 000', bine: 'Corect! Nouăsprezece mii opt sute șaptezeci e aproape de douăzeci de mii, iar douăzeci de mii ori cinci fac o sută de mii.', rau: 'Rotunjim la douăzeci de mii. Douăzeci de mii ori cinci fac o sută de mii, deci produsul e aproape de o sută de mii.' }, s: { creta: ['19 870 × 5 ≈ ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă din viață. Școala cumpără opt laptopuri pentru laborator. Un laptop costă două mii opt sute șaptezeci și cinci de lei. Cât costă toate?', s: { obiecte: [{ k: 'laptop', e: '💻', l: 'un laptop: 2 875 de lei', m: 90, x: 312, y: 100 }], creta: ['2 875 × 8 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '2 875 × 8 = ?', rostit: 'Două mii opt sute șaptezeci și cinci ori opt. Cât costă cele opt laptopuri?', var: ['23 000', '22 600', '2 883'], corect: '23 000', bine: 'Bravo! Cinci ori opt fac patruzeci, șapte ori opt plus patru fac șaizeci, opt ori opt plus șase fac șaptezeci, doi ori opt plus șapte fac douăzeci și trei. Douăzeci și trei de mii de lei!', rau: 'Lucrează în coloană: patruzeci, scrii zero și ții minte patru; șaizeci, scrii zero, ții minte șase; șaptezeci, scrii zero, ții minte șapte; doi ori opt plus șapte fac douăzeci și trei. Douăzeci și trei de mii de lei.' } },
  { c: 'B', q: { text: 'Școala are 25 000 de lei. Câți lei îi rămân?', rostit: 'Școala are douăzeci și cinci de mii de lei. Câți lei îi rămân după ce cumpără laptopurile?', var: ['2 000', '3 000', '12 000'], corect: '2 000', bine: 'Corect! Douăzeci și cinci de mii minus douăzeci și trei de mii fac două mii de lei.', rau: 'Restul este diferența: douăzeci și cinci de mii minus douăzeci și trei de mii fac două mii de lei.' }, s: { creta: ['2 875 × 8 = 23 000', '25 000 − 23 000 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'În probleme apare des expresia de câteva ori mai mult. Un orășel are douăzeci și trei de mii patru sute de locuitori, iar orașul vecin are de patru ori mai mulți. Câți locuitori are orașul vecin?', s: { obiecte: [{ k: 'oras', e: '🏘️', l: 'orășelul: 23 400 de locuitori', m: 90, x: 312, y: 100 }], creta: ['de 4 ori mai mult = înmulțim cu 4', '23 400 × 4 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'De patru ori mai mulți înseamnă că înmulțesc cu patru: nouăzeci și trei de mii șase sute. Estimez: douăzeci și trei de mii ori patru fac nouăzeci și două de mii. Se potrivește!', s: { creta: ['de 4 ori mai mult = înmulțim cu 4', '23 400 × 4 = 93 600', 'Estimăm: 23 000 × 4 = 92 000 ✔'], cretaY: 220 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim numere mari cu un număr de o cifră și cum ne verificăm.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea cu un număr de o cifră', randuri: ['Factorii înmulțiți dau produsul.', 'În coloană: unități sub unități, începem din dreapta.', 'Întâi înmulțim, apoi adunăm ce am ținut minte.', 'Ultimul număr ținut minte se scrie în fața produsului.', 'Verificăm prin probă și prin estimare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înmulțește pe rând fiecare ordin, de la unități spre stânga. Întâi înmulțești, apoi aduni ce ai ținut minte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('4 213 × 2 = ?', 'Patru mii două sute treisprezece ori doi. Cât fac?', '8 426', ['8 436', '4 215'], 'Înmulțește fiecare ordin cu doi: mii, sute, zeci, unități.'),
    b('20 000 × 7 = ?', 'Douăzeci de mii ori șapte. Cât fac?', '140 000', ['14 000', '1 400 000'], 'Doi ori șapte fac paisprezece. Păstrează cele patru zerouri.'),
    b('11 324 × 3 = ?', 'Unsprezece mii trei sute douăzeci și patru ori trei. Cât fac?', '33 972', ['33 962', '11 327']),
    // mediu
    e('57 609 × 6 = ?', 'Cincizeci și șapte de mii șase sute nouă ori șase. Cât fac?', '345 654', ['345 054', '342 654'], 'Atenție la zeroul de la zeci: zero ori șase dă zero, dar aduni ce ai ținut minte.'),
    e('7 × 48 125 = ?', 'Șapte ori patruzeci și opt de mii o sută douăzeci și cinci. Cât fac?', '336 875', ['336 835', '48 132'], 'Schimbă ordinea factorilor: patruzeci și opt de mii o sută douăzeci și cinci ori șapte.'),
    e('🧃 O fabrică umple 18 450 de sticle pe zi. Câte sticle în 5 zile?', 'O fabrică umple optsprezece mii patru sute cincizeci de sticle pe zi. Câte sticle umple în cinci zile?', '92 250', ['90 250', '18 455']),
    // de gândire
    e('Estimează: 29 960 × 6 este aproape de…', 'Rotunjește la mii și estimează: douăzeci și nouă de mii nouă sute șaizeci ori șase este aproape de cât?', '180 000', ['18 000', '120 000'], 'Rotunjește la mii: treizeci de mii. Apoi înmulțește cu șase.'),
    e('3▢ 125 × 4 = 140 500. Ce cifră lipsește?', 'Un număr de cinci cifre începe cu trei. Are o sută douăzeci și cinci în clasa unităților. Înmulțit cu patru dă o sută patruzeci de mii cinci sute. Ce cifră are la unitățile de mii?', 5, [4, 6], 'Încearcă pe rând fiecare variantă și înmulțește cu patru.'),
  ];
}
