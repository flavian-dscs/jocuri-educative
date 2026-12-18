// Matematică, clasa a III-a (varianta Completă): termenii înmulțirii (factori, produs), toate proprietățile înmulțirii:
// schimbarea ordinii factorilor, gruparea factorilor și perechile prietenoase, unu element neutru, produsul cu zero,
// desfacerea unui factor față de adunare și scădere, factorul comun; capcanele (zero și unu, desfacerea ambilor factori,
// împărțirea nu are aceste proprietăți); probleme cu trei factori și cu factor comun. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-proprietati-inmultire-complet', baza: 'cl3-proprietati-inmultire', titlu: 'Proprietățile înmulțirii: grupăm și desfacem', icon: '🔄', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-proprietati-inmultire'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
const RAMA = svg('<rect x="3" y="3" width="94" height="94" rx="12" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/>', 100, 100);
// două cutii, fiecare cu 3 rânduri a câte 4 bomboane
const CUTII = [170, 454].flatMap((cx, b) => [
  { k: `rama${b}`, img: RAMA, x: cx, y: 124, m: 210, h: 160, l: `cutia ${b + 1}` },
  ...Array.from({ length: 12 }, (_, n) => ({ k: `bo${b}_${n}`, e: '🍬', m: 32, x: cx + ((n % 4) - 1.5) * 46, y: 80 + Math.floor(n / 4) * 44 })),
]);
// 15 bile: 3 rânduri a câte 5, apoi (aceleași bile) 5 rânduri a câte 3
const bile = (intors = false) => Array.from({ length: 15 }, (_, n) => (intors
  ? { k: `bi${n}`, e: '🔵', m: 30, x: 257 + (n % 3) * 55, y: 45 + Math.floor(n / 3) * 46 }
  : { k: `bi${n}`, e: '🔵', m: 30, x: 202 + (n % 5) * 55, y: 80 + Math.floor(n / 5) * 50 }));
// 4 rânduri a câte 13 flori; `desfacut` = cele 10 coloane și cele 3 coloane se despart
const flori = (desfacut = false) => Array.from({ length: 52 }, (_, n) => {
  const r = Math.floor(n / 13), c = n % 13;
  return { k: `fl${n}`, e: c < 10 ? '🌼' : '🌷', m: 28, x: 64 + c * 38 + (desfacut ? (c < 10 ? -20 : 40) : 0), y: 60 + r * 42 };
});
const TERMENI = [
  { k: 'f1', w: '6', m: 56, x: 150, y: 110 }, { k: 'ori', w: '×', m: 56, x: 230, y: 110 }, { k: 'f2', w: '8', m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'pr', w: '48', m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];
const OUA = [
  { k: 'lada', e: '📦', l: '5 lăzi', m: 70, x: 130, y: 90 },
  { k: 'cutie', e: '🗃️', l: 'câte 4 cutii', m: 70, x: 320, y: 90 },
  { k: 'ou', e: '🥚', l: 'câte 20 de ouă', m: 70, x: 500, y: 90 },
];
const TEATRU = [
  { k: 'copil', e: '🧒', l: 'copil: 6 lei', m: 70, x: 200, y: 90 },
  { k: 'adult', e: '🧑', l: 'adult: 9 lei', m: 70, x: 420, y: 90 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm toate proprietățile înmulțirii. Cu ele calculăm în minte produse care par grele, ca douăzeci și cinci ori șapte ori patru.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja că pot schimba ordinea factorilor. Mai sunt și altele?' },
  { c: 'B', poza: 'arata', t: 'Mai sunt! Întâi, cuvintele. Numerele pe care le înmulțim se numesc factori, iar rezultatul se numește produs. În șase ori opt egal patruzeci și opt, produsul este patruzeci și opt.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Privește bilele: trei rânduri a câte cinci. Acum le așezăm în cinci rânduri a câte trei. Sunt tot cincisprezece! Schimbăm ordinea factorilor, iar produsul rămâne același. Proprietatea se numește comutativitate.', s: { obiecte: bile(), creta: ['3 × 5 = 15'], cretaY: 290 } },
  { c: 'B', q: { text: '8 × 7 = 7 × ?', rostit: 'Opt ori șapte egal șapte ori cât?', var: [8, 7, 56], corect: 8, bine: 'Bravo! Am schimbat doar ordinea factorilor: opt ori șapte este tot una cu șapte ori opt.', rau: 'Factorii sunt opt și șapte. Dacă îi schimbăm între ei, obținem șapte ori opt.' }, s: { obiecte: bile(true), creta: ['3 × 5 = 15', '5 × 3 = 15'], cretaY: 290 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Două numere au puteri speciale. Un număr înmulțit cu unu rămâne același. De aceea unu se numește element neutru la înmulțire, așa cum zero este la adunare.', s: { obiecte: [], creta: ['2468 × 1 = 2468', '1 × 975 = 975'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Zero, la înmulțire, transformă totul în zero. Orice număr înmulțit cu zero dă zero. Gândește-te la cinci cutii goale: au zero bomboane în total.', s: { obiecte: [{ k: 'goale', e: '📦', l: '5 cutii goale', m: 80, x: 312, y: 90 }], creta: ['5 × 0 = 0', '0 × 3528 = 0'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Acum trei factori. Pe raft sunt două cutii. În fiecare cutie, bomboanele stau pe trei rânduri, câte patru pe rând.', s: { obiecte: CUTII, creta: ['2 × 3 × 4 = ?'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Grupăm întâi primii doi factori: doi ori trei egal șase rânduri. Apoi șase ori patru egal douăzeci și patru de bomboane.', s: { creta: ['(2 × 3) × 4 = 6 × 4 = 24'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Sau grupăm ultimii doi: trei ori patru egal doisprezece bomboane într-o cutie, apoi doi ori doisprezece egal douăzeci și patru. Același produs! Proprietatea se numește asociativitate.', s: { creta: ['(2 × 3) × 4 = 6 × 4 = 24', '2 × (3 × 4) = 2 × 12 = 24'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Unele perechi sunt foarte prietenoase. Doi ori cinci fac zece, patru ori douăzeci și cinci fac o sută, doi ori cincizeci fac tot o sută. Când le vedem, le înmulțim primele.', s: { obiecte: [], creta: ['2 × 5 = 10', '5 × 20 = 100', '2 × 50 = 100', '4 × 25 = 100'], cretaY: 90 } },
  { c: 'B', q: { text: '25 × 7 × 4 = ?', rostit: 'Douăzeci și cinci ori șapte ori patru. Caută perechea prietenoasă. Cât fac?', var: [700, 175, 1700], corect: 700, bine: 'Excelent! Douăzeci și cinci ori patru fac o sută, iar o sută ori șapte fac șapte sute.', rau: 'Grupăm douăzeci și cinci cu patru: fac o sută. Apoi o sută ori șapte egal șapte sute.' }, s: { creta: ['25 × 7 × 4 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ultima proprietate ne ajută la numere mai mari. În grădină sunt patru rânduri cu câte treisprezece flori. Cât fac patru ori treisprezece?', s: { obiecte: flori(), creta: ['4 × 13 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Desfacem treisprezece în zece și trei. Patru ori zece egal patruzeci, patru ori trei egal doisprezece. Adunăm: cincizeci și două de flori.', s: { obiecte: flori(true), creta: ['4 × 13 = 4 × 10 + 4 × 3', '= 40 + 12 = 52'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Am înmulțit fiecare termen al sumei cu patru, apoi am adunat. Asta este distributivitatea înmulțirii față de adunare. Merge și cu scăderea: douăzeci și nouă este treizeci minus unu.', s: { obiecte: [], creta: ['6 × 29 = 6 × 30 − 6 × 1', '= 180 − 6', '!= 174'], cretaY: 110 } },
  { c: 'B', q: { text: '7 × 32 = ?', rostit: 'Șapte ori treizeci și doi. Desfă treizeci și doi în treizeci plus doi. Cât fac?', var: [224, 214, 39], corect: 224, bine: 'Bravo! Șapte ori treizeci egal două sute zece, șapte ori doi egal paisprezece. Împreună, două sute douăzeci și patru.', rau: 'Șapte ori treizeci egal două sute zece. Șapte ori doi egal paisprezece. Le adunăm: două sute douăzeci și patru.' }, s: { creta: ['7 × 32 = 7 × 30 + 7 × 2 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum drumul invers. Opt ori șapte plus opt ori trei: în ambele produse apare opt. Adunăm întâi șapte cu trei, care fac zece, și abia apoi înmulțim cu opt. Optzeci!', s: { creta: ['8 × 7 + 8 × 3 = 8 × (7 + 3)', '= 8 × 10', '!= 80'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: nouă ori șase plus nouă ori patru. Șase plus patru fac zece, deci nouă ori zece, nouăzeci.', s: { creta: ['9 × 6 + 9 × 4 = 9 × 10 = 90'], cretaY: 150 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Numărul care apare în ambele produse se numește factor comun. Ai calculat fără să mai afli cincizeci și patru și treizeci și șase. Acum încearcă și cu scăderea.' },
  { c: 'B', q: { text: '12 × 9 − 2 × 9 = ?', rostit: 'Doisprezece ori nouă minus doi ori nouă. Factorul comun este nouă. Cât fac?', var: [90, 108, 100], corect: 90, bine: 'Perfect! Doisprezece minus doi fac zece, iar zece ori nouă fac nouăzeci.', rau: 'Factorul comun este nouă. Doisprezece minus doi fac zece, deci zece ori nouă: nouăzeci.' }, s: { creta: ['12 × 9 − 2 × 9 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Încă unul, cu patru factori: cinci ori trei ori doi ori șapte. Cum grupezi?', s: { creta: ['5 × 3 × 2 × 7 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Grupez cinci cu doi: fac zece. Trei ori șapte fac douăzeci și unu. Zece ori douăzeci și unu: două sute zece.', s: { creta: ['5 × 3 × 2 × 7', '= (5 × 2) × (3 × 7)', '= 10 × 21 = 210'], cretaY: 110 } },
  { c: 'B', q: { text: '4 × 9 × 25 × 2 = ?', rostit: 'Patru ori nouă ori douăzeci și cinci ori doi. Grupează cum îți convine. Cât fac?', var: [1800, 900, 3600], corect: 1800, bine: 'Excelent! Patru ori douăzeci și cinci fac o sută, nouă ori doi fac optsprezece. O sută ori optsprezece: o mie opt sute.', rau: 'Grupăm patru cu douăzeci și cinci: o sută. Apoi nouă cu doi: optsprezece. O sută ori optsprezece egal o mie opt sute.' }, s: { creta: ['4 × 9 × 25 × 2 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: zero și unu se încurcă ușor. Ori unu, numărul rămâne același. Ori zero, produsul devine zero. Iar plus zero, numărul rămâne același.', s: { creta: ['45 × 1 = 45', '45 × 0 = 0', '45 + 0 = 45'], cretaY: 110 } },
  { c: 'B', q: { text: '638 × 0 + 638 × 1 = ?', rostit: 'Șase sute treizeci și opt ori zero, plus șase sute treizeci și opt ori unu. Cât fac?', var: [638, 0, 1276], corect: 638, bine: 'Bravo! Ori zero dă zero, ori unu dă șase sute treizeci și opt. Zero plus șase sute treizeci și opt egal șase sute treizeci și opt.', rau: 'Primul produs este zero, al doilea este șase sute treizeci și opt. Suma lor: șase sute treizeci și opt.' }, s: { creta: ['638 × 0 + 638 × 1 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: desfacem un singur factor, nu pe amândoi. Treisprezece ori paisprezece nu este zece ori zece plus trei ori patru! Păstrăm treisprezece întreg și desfacem doar paisprezece.', s: { creta: ['13 × 14 = 10 × 10 + 3 × 4 ✘', '13 × 14 = 13 × 10 + 13 × 4', '= 130 + 52 = 182 ✔'], cretaY: 110 } },
  { c: 'B', q: { text: '12 × 15 = ?', rostit: 'Doisprezece ori cincisprezece. Păstrează doisprezece întreg și desfă cincisprezece. Cât fac?', var: [180, 110, 160], corect: 180, bine: 'Corect! Doisprezece ori zece egal o sută douăzeci, doisprezece ori cinci egal șaizeci. Împreună: o sută optzeci.', rau: 'Desfacem doar cincisprezece în zece și cinci. Doisprezece ori zece egal o sută douăzeci, doisprezece ori cinci egal șaizeci. Totul: o sută optzeci.' }, s: { creta: ['12 × 15 = 12 × 10 + 12 × 5 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: împărțirea nu are aceste proprietăți. Douăzeci împărțit la patru dă cinci, dar patru împărțit la douăzeci nu putem calcula cu numerele pe care le știm.', s: { creta: ['20 : 4 = 5 ✔', '4 : 20 = ? ✘'], cretaY: 130 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă. Un magazin primește cinci lăzi. În fiecare ladă sunt patru cutii, iar în fiecare cutie sunt douăzeci de ouă. Câte ouă a primit magazinul?', s: { obiecte: OUA, creta: ['5 × 4 × 20 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '5 × 4 × 20 = ?', rostit: 'Cinci ori patru ori douăzeci. Grupează cum îți convine. Câte ouă sunt în total?', var: [400, 200, 29], corect: 400, bine: 'Bravo! Cinci ori douăzeci fac o sută, iar o sută ori patru fac patru sute de ouă.', rau: 'Grupăm cinci cu douăzeci: o sută. Apoi o sută ori patru: patru sute de ouă.' } },
  { c: 'B', poza: 'arata', t: 'Altă problemă. La teatru, biletul unui copil costă șase lei, iar al unui adult nouă lei. Vin opt familii, fiecare cu un copil și un adult. Cât plătesc toți?', s: { obiecte: TEATRU, creta: ['8 × 6 + 8 × 9 = 8 × (6 + 9)', '= 8 × 15'], cretaY: 220 } },
  { c: 'B', q: { text: '8 × 15 = ?', rostit: 'O familie plătește cincisprezece lei. Opt familii plătesc opt ori cincisprezece. Cât fac?', var: [120, 48, 72], corect: 120, bine: 'Corect! Opt ori zece egal optzeci, opt ori cinci egal patruzeci. Împreună, o sută douăzeci de lei.', rau: 'Opt ori cincisprezece: opt ori zece egal optzeci, plus opt ori cinci egal patruzeci. Total: o sută douăzeci de lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Grupez perechile prietenoase, desfac un factor mare și caut factorul comun.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte proprietățile înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Proprietățile înmulțirii', randuri: ['Schimbăm ordinea factorilor: 8 × 7 = 7 × 8.', 'Grupăm factorii: 25 × 7 × 4 = 100 × 7 = 700.', 'Ori 1 numărul rămâne același. Ori 0 produsul este 0.', 'Desfacem un singur factor: 4 × 13 = 40 + 12 = 52.', 'Factorul comun: 8 × 7 + 8 × 3 = 8 × 10 = 80.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Grupează factorii care dau zece sau o sută. Un factor mare îl poți desface în zeci și unități.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6 × 9 = 9 × ?', 'Șase ori nouă egal nouă ori cât?', 6, [9, 54], 'Schimbăm ordinea factorilor, iar produsul rămâne același.'),
    b('1 × 847 = ?', 'Unu ori opt sute patruzeci și șapte. Cât fac?', 847, [848, 1], 'Ori unu, numărul rămâne același.'),
    b('2 × 13 × 5 = ?', 'Doi ori treisprezece ori cinci. Cât fac?', 130, [26, 65], 'Grupează doi cu cinci: fac zece.'),
    // mediu
    e('4 × 17 = ?', 'Patru ori șaptesprezece. Cât fac?', 68, [47, 64], 'Desfă șaptesprezece în zece și șapte.'),
    e('5 × 39 = ?', 'Cinci ori treizeci și nouă. Cât fac?', 195, [200, 185], 'Treizeci și nouă este patruzeci minus unu.'),
    e('7 × 6 + 7 × 4 = ?', 'Șapte ori șase plus șapte ori patru. Cât fac?', 70, [42, 28], 'Factorul comun este șapte. Adună întâi șase cu patru.'),
    // de gândire
    e('13 × 12 = ?', 'Treisprezece ori doisprezece. Cât fac?', 156, [106, 136], 'Păstrează treisprezece întreg și desfă doar doisprezece.'),
    e('🎒 6 clase cu câte 25 de elevi. Fiecare elev primește 4 caiete. Câte caiete?', 'Sunt șase clase cu câte douăzeci și cinci de elevi. Fiecare elev primește patru caiete. Câte caiete sunt în total?', 600, [150, 100], 'Sunt trei factori. Grupează douăzeci și cinci cu patru.'),
  ];
}
