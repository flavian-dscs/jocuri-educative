// Matematică, clasa a IV-a (varianta Completă): Proprietățile înmulțirii la numerele până la 1 000 000, pe larg: termenii (factori, produs),
// produsul mai multor factori calculat pe rând, comutativitatea, asociativitatea, 1 element neutru, factorul 0, perechile prietenoase
// (10, 100, 1 000), înmulțirea numerelor rotunde, distributivitatea față de adunare și scădere, factorul comun și verificarea pe drumul lung,
// scrierea unui număr ca produs de doi și de mai mulți factori și folosirea ei în calcul; capcanele (desfacem doar un factor, înmulțim
// fiecare termen, 99 × 7, zerourile ascunse); probleme cu trei factori și cu factor comun. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietati-inmultire-complet', baza: 'cl4-proprietati-inmultire', titlu: 'Proprietățile înmulțirii și produsul mai multor factori', icon: '🔄', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-proprietati-inmultire'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 624 404" preserveAspectRatio="none">${corp}</svg>`)}`;
// termenii înmulțirii: 250 × 4 = 1 000
const TERMENI = [
  { k: 'f1', w: '250', m: 52, x: 140, y: 110 }, { k: 'ori', w: '×', m: 52, x: 235, y: 110 }, { k: 'f2', w: '4', m: 52, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 52, x: 385, y: 110 }, { k: 'pr', w: '1 000', m: 52, x: 495, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 140, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 495, y: 200 },
];
// perechile prietenoase: cele care dau 10 sau 100 (verde) și cele care dau 1 000 (galben)
const PERECHI = [['2 × 5 = 10', '4 × 25 = 100', '2 × 50 = 100'], ['8 × 125 = 1 000', '4 × 250 = 1 000', '2 × 500 = 1 000']].flatMap((r, i) =>
  r.map((w, j) => ({ k: `pp${i}${j}`, w, box: true, bg: i ? '#fde68a' : '#bbf7d0', m: 24, x: 110 + j * 202, y: 70 + i * 80 })));
// arborele factorilor: 36 = 4 × 9 = 2 × 2 × 3 × 3 (frunzele, pe verde)
const NOD = { a: ['36', 312, 50], b: ['4', 222, 135], c: ['9', 402, 135], d: ['2', 177, 220], e: ['2', 267, 220], f: ['3', 357, 220], g: ['3', 447, 220] };
const RAMURI = [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'f'], ['c', 'g']];
const ARBORE = [
  { k: 'ramuri', img: svg(RAMURI.map(([p, f]) => `<line x1="${NOD[p][1]}" y1="${NOD[p][2]}" x2="${NOD[f][1]}" y2="${NOD[f][2]}" stroke="#fde68a" stroke-width="4"/>`).join('')), m: 624, h: 404, x: 312, y: 202 },
  ...Object.entries(NOD).map(([k, [w, x, y]]) => ({ k: `n${k}`, w, box: true, bg: 'defg'.includes(k) ? '#bbf7d0' : '#fffbea', m: 28, x, y })),
];
const BORCANE = [
  { k: 'borcan', e: '🍯', l: 'câte 125 de borcane', m: 64, x: 120, y: 90 },
  { k: 'lada', e: '📦', l: 'câte 8 lăzi', m: 64, x: 312, y: 90 },
  { k: 'camion', e: '🚚', l: '36 de paleți', m: 64, x: 504, y: 90 },
];
const EXCURSIE = [
  { k: 'clA', e: '🧒', l: 'a IV-a A: 28 de elevi', m: 64, x: 170, y: 90 },
  { k: 'clB', e: '👧', l: 'a IV-a B: 22 de elevi', m: 64, x: 454, y: 90 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem pe larg proprietățile înmulțirii. Le folosim la numerele până la un milion și învățăm să scriem un număr ca produs de mai mulți factori.' },
  { c: 'C', poza: 'gandeste', t: 'Proprietățile le-am învățat în clasa a treia. Ce este nou acum?' },
  { c: 'B', poza: 'arata', t: 'Numerele sunt mai mari, iar proprietățile ne scutesc de calcule lungi. Întâi, termenii. În două sute cincizeci ori patru egal o mie, numerele pe care le înmulțim sunt factorii, iar rezultatul este produsul.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Un produs poate avea și trei, patru sau mai mulți factori. Dacă nu ne grăbim, îi înmulțim pe rând: primul cu al doilea, rezultatul cu al treilea și tot așa.', s: { obiecte: [], creta: ['2 × 3 × 4 × 5', '= 6 × 4 × 5', '= 24 × 5', '!= 120'], cretaY: 70 } },
  { c: 'B', q: { text: '3 × 2 × 5 × 4 = ?', rostit: 'Trei ori doi ori cinci ori patru. Cât fac?', var: [120, 14, 60], corect: 120, bine: 'Bravo! Trei ori doi fac șase, ori cinci fac treizeci, ori patru fac o sută douăzeci. Ai observat? Sunt aceiași factori ca mai devreme, în altă ordine, și produsul a rămas același.', rau: 'Înmulțim pe rând: trei ori doi fac șase, șase ori cinci fac treizeci, treizeci ori patru fac o sută douăzeci.' }, s: { creta: ['3 × 2 × 5 × 4 = ?'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Asta este prima proprietate, comutativitatea: dacă schimbăm ordinea factorilor, produsul nu se schimbă. Două sute cincizeci ori patru este tot una cu patru ori două sute cincizeci.', s: { creta: ['250 × 4 = 4 × 250 = 1 000', '17 × 6 = 6 × 17 = 102'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'A doua este asociativitatea: când avem trei factori, putem înmulți întâi primii doi sau întâi ultimii doi. Produsul rămâne același, așa că alegem gruparea cea mai ușoară.', s: { creta: ['(7 × 5) × 20 = 35 × 20 = 700', '7 × (5 × 20) = 7 × 100 = 700'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Unu este element neutru la înmulțire: ori unu, numărul rămâne același. Iar dacă printre factori apare un zero, oricât de mulți și de mari ar fi ceilalți, produsul este zero.', s: { creta: ['528 403 × 1 = 528 403', '36 × 0 × 2 975 = 0'], cretaY: 110 } },
  { c: 'B', q: { text: '1 × 9 × 0 × 4 815 = ?', rostit: 'Unu ori nouă ori zero ori patru mii opt sute cincisprezece. Cât fac?', var: [0, 9, '43 335'], corect: 0, bine: 'Corect! Unul dintre factori este zero, deci produsul este zero. Unu nu schimbă nimic, iar zero transformă totul în zero.', rau: 'Uită-te după zero printre factori. Este acolo, deci produsul este zero, fără alte calcule.' }, s: { creta: ['1 × 9 × 0 × 4 815 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Comutativitatea și asociativitatea împreună ne lasă să alegem perechile. Căutăm perechi prietenoase, care dau zece, o sută sau o mie.', s: { obiecte: PERECHI, creta: ['125 × 7 × 8 × 3', '= (125 × 8) × (7 × 3)', '= 1 000 × 21 = 21 000'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Factorii cu zerouri la sfârșit îi înmulțim fără zerouri, apoi adăugăm toate zerourile. Trei sute ori două mii: trei ori doi fac șase, iar zerourile sunt cinci. Obținem șase sute de mii.', s: { obiecte: [], creta: ['300 × 2 000', '= 3 × 2 × 100 × 1 000', '!= 600 000'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'A treia proprietate este distributivitatea față de adunare. Ca să înmulțim o sumă, înmulțim fiecare termen al ei și adunăm produsele. Opt ori o mie douăzeci și cinci: opt ori o mie, plus opt ori douăzeci și cinci.', s: { creta: ['8 × 1 025 = 8 × 1 000 + 8 × 25', '= 8 000 + 200', '!= 8 200'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Distributivitatea merge și față de scădere. Nouă sute nouăzeci și opt este o mie minus doi. Patru ori o mie fac patru mii, iar patru ori doi fac opt. Patru mii minus opt egal trei mii nouă sute nouăzeci și doi.', s: { creta: ['4 × 998 = 4 × 1 000 − 4 × 2', '= 4 000 − 8', '!= 3 992'], cretaY: 90 } },
  { c: 'B', q: { text: '5 × 2 040 = ?', rostit: 'Cinci ori două mii patruzeci. Desfă: cinci ori două mii, plus cinci ori patruzeci. Cât fac?', var: ['10 200', '10 040', '1 020'], corect: '10 200', bine: 'Bravo! Cinci ori două mii fac zece mii, cinci ori patruzeci fac două sute. Împreună: zece mii două sute.', rau: 'Cinci ori două mii fac zece mii. Cinci ori patruzeci fac două sute, nu patruzeci. Le adunăm: zece mii două sute.' }, s: { creta: ['5 × 2 040 = 5 × 2 000 + 5 × 40 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ultima idee: un număr poate fi scris ca produs de doi factori, adesea în mai multe feluri. Treizeci și șase se scrie în cinci feluri ca produs de două numere.', s: { creta: ['36 = 1 × 36', '36 = 2 × 18', '36 = 3 × 12', '36 = 4 × 9', '36 = 6 × 6'], cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'Dacă desfacem mai departe factorii, obținem un produs de mai mulți factori. Patru este doi ori doi, iar nouă este trei ori trei. Deci treizeci și șase este doi ori doi ori trei ori trei.', s: { obiecte: ARBORE, creta: ['36 = 4 × 9 = 2 × 2 × 3 × 3'], cretaY: 290 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Calculează patru ori treizeci și nouă ori douăzeci și cinci. Ce faci mai întâi?', s: { obiecte: [], creta: ['4 × 39 × 25 = ?'], cretaY: 90 } },
  { c: 'C', poza: 'gandeste', t: 'Grupez patru cu douăzeci și cinci: fac o sută. O sută ori treizeci și nouă egal trei mii nouă sute.', s: { creta: ['4 × 39 × 25', '= 4 × 25 × 39', '= 100 × 39', '!= 3 900'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Exact! Acum unul cu factor comun: o sută douăzeci și trei ori opt, plus șaptezeci și șapte ori opt.', s: { creta: ['123 × 8 + 77 × 8 = ?'], cretaY: 90 } },
  { c: 'C', poza: 'gandeste', t: 'Factorul comun este opt. O sută douăzeci și trei plus șaptezeci și șapte fac două sute, iar două sute ori opt fac o mie șase sute.', s: { creta: ['123 × 8 + 77 × 8', '= (123 + 77) × 8', '= 200 × 8', '!= 1 600'], cretaY: 70 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Verificăm și pe drumul lung: o sută douăzeci și trei ori opt fac nouă sute optzeci și patru, iar șaptezeci și șapte ori opt fac șase sute șaisprezece. Suma lor este tot o mie șase sute.', s: { creta: ['123 × 8 = 984', '77 × 8 = 616', '984 + 616 = 1 600 ✔'], cretaY: 110 } },
  { c: 'B', q: { text: '32 × 25 = ?', rostit: 'Treizeci și doi ori douăzeci și cinci. Scrie treizeci și doi ca opt ori patru. Cât fac?', var: [800, 750, '8 000'], corect: 800, bine: 'Excelent! Treizeci și doi este opt ori patru. Patru ori douăzeci și cinci fac o sută, iar opt ori o sută fac opt sute.', rau: 'Scriem treizeci și doi ca opt ori patru. Patru ori douăzeci și cinci fac o sută, apoi opt ori o sută egal opt sute.' }, s: { creta: ['32 × 25 = 8 × 4 × 25 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care este 48 scris ca produs de patru factori?', rostit: 'Care dintre aceste produse de patru factori este egal cu patruzeci și opt?', var: ['2 × 2 × 3 × 4', '2 × 2 × 2 × 4', '2 × 3 × 3 × 4'], corect: '2 × 2 × 3 × 4', bine: 'Bravo! Doi ori doi fac patru, ori trei fac doisprezece, ori patru fac patruzeci și opt.', rau: 'Înmulțim pe rând. Doi ori doi ori doi ori patru fac treizeci și doi, doi ori trei ori trei ori patru fac șaptezeci și doi. Doar doi ori doi ori trei ori patru fac patruzeci și opt.' }, s: { creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: când desfacem, înmulțim fiecare termen, nu doar pe primul. Șase ori o mie trei nu este șase mii trei! Și cei trei trebuie înmulțiți cu șase.', s: { creta: ['6 × 1 003 = 6 000 + 3 ✘', '6 × 1 003 = 6 000 + 18 = 6 018 ✔'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: desfacem un singur factor, nu pe amândoi. Douăzeci și unu ori treisprezece nu este douăzeci ori zece plus unu ori trei. Păstrăm douăzeci și unu întreg și desfacem doar treisprezece.', s: { creta: ['21 × 13 = 20 × 10 + 1 × 3 ✘', '21 × 13 = 21 × 10 + 21 × 3', '= 210 + 63 = 273 ✔'], cretaY: 90 } },
  { c: 'B', q: { text: '99 × 7 = ?', rostit: 'Nouăzeci și nouă ori șapte. Cât fac?', var: [693, 699, 707], corect: 693, bine: 'Corect! Șapte ori o sută fac șapte sute, iar din ele scădem șapte ori unu, adică șapte. Rămân șase sute nouăzeci și trei.', rau: 'Nouăzeci și nouă este o sută minus unu. Șapte ori o sută fac șapte sute, apoi scădem șapte ori unu, adică șapte, nu unu. Rezultatul: șase sute nouăzeci și trei.' }, s: { creta: ['99 × 7 = 100 × 7 − 1 × 7 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zerourile ascunse. Patruzeci ori douăzeci și cinci: patru ori douăzeci și cinci fac o sută, care are deja două zerouri. Îi mai adăugăm zeroul lui patruzeci și obținem o mie.', s: { creta: ['40 × 25 = 4 × 25 × 10', '= 100 × 10', '!= 1 000'], cretaY: 100 } },
  { c: 'B', q: { text: '50 × 80 = ?', rostit: 'Cincizeci ori optzeci. Cât fac?', var: ['4 000', 400, '40 000'], corect: '4 000', bine: 'Bravo! Cinci ori opt fac patruzeci, care are deja un zero. Mai adăugăm cele două zerouri ale factorilor: patru mii.', rau: 'Cinci ori opt fac patruzeci. Factorii mai au două zerouri, pe care le adăugăm după patruzeci: patru mii.' }, s: { creta: ['50 × 80 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă. O fabrică pune câte o sută douăzeci și cinci de borcane cu miere într-o ladă. Pe un palet încap opt lăzi, iar un camion duce treizeci și șase de paleți. Câte borcane duce camionul?', s: { obiecte: BORCANE, creta: ['125 × 8 × 36 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '125 × 8 × 36 = ?', rostit: 'O sută douăzeci și cinci ori opt ori treizeci și șase. Câte borcane duce camionul?', var: ['36 000', '3 600', '360 000'], corect: '36 000', bine: 'Bravo! O sută douăzeci și cinci ori opt fac o mie, iar o mie ori treizeci și șase fac treizeci și șase de mii de borcane.', rau: 'Grupăm o sută douăzeci și cinci cu opt: fac o mie. Apoi o mie ori treizeci și șase egal treizeci și șase de mii.' } },
  { c: 'B', poza: 'arata', t: 'Altă problemă. La o excursie merg douăzeci și opt de elevi din clasa a patra A și douăzeci și doi din clasa a patra B. Fiecare elev plătește patruzeci și cinci de lei. Câți lei se strâng?', s: { obiecte: EXCURSIE, creta: ['28 × 45 + 22 × 45 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '28 × 45 + 22 × 45 = ?', rostit: 'Douăzeci și opt ori patruzeci și cinci, plus douăzeci și doi ori patruzeci și cinci. Câți lei se strâng?', var: ['2 250', '1 260', '2 205'], corect: '2 250', bine: 'Excelent! Factorul comun este patruzeci și cinci. Douăzeci și opt plus douăzeci și doi fac cincizeci de elevi, iar cincizeci ori patruzeci și cinci fac două mii două sute cincizeci de lei.', rau: 'Adunăm întâi elevii: douăzeci și opt plus douăzeci și doi fac cincizeci. Apoi cincizeci ori patruzeci și cinci fac două mii două sute cincizeci de lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Caut perechile prietenoase, desfac doar un factor, folosesc factorul comun și pot scrie un număr ca produs de mai mulți factori.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte proprietățile înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Proprietățile înmulțirii', randuri: ['Comutativitatea: 250 × 4 = 4 × 250.', 'Asociativitatea: grupăm factorii cum ne convine.', '1 este element neutru. Cu un factor 0, produsul este 0.', 'Distributivitatea: 8 × 1 025 = 8 000 + 200.', 'Un număr ca produs: 36 = 4 × 9 = 2 × 2 × 3 × 3.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută perechile care dau 10, 100 sau 1 000. Un factor apropiat de un număr rotund îl poți desface.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('250 × 4 = 4 × ?', 'Două sute cincizeci ori patru egal patru ori cât?', 250, [4, '1 000'], 'Comutativitatea: schimbăm ordinea factorilor, iar produsul rămâne același.'),
    b('2 × 63 × 50 = ?', 'Doi ori șaizeci și trei ori cincizeci. Cât fac?', '6 300', [630, '63 000'], 'Grupează doi cu cincizeci: fac o sută.'),
    b('7 × 1 002 = ?', 'Șapte ori o mie doi. Cât fac?', '7 014', ['7 002', '7 140'], 'Desfă o mie doi în o mie plus doi și înmulțește fiecare parte cu șapte.'),
    // mediu
    e('8 × 999 = ?', 'Opt ori nouă sute nouăzeci și nouă. Cât fac?', '7 992', ['7 999', '8 008'], 'Nouă sute nouăzeci și nouă este o mie minus unu. Scade opt ori unu.'),
    e('64 × 15 + 36 × 15 = ?', 'Șaizeci și patru ori cincisprezece, plus treizeci și șase ori cincisprezece. Cât fac?', '1 500', [960, '15 000'], 'Factorul comun este cincisprezece. Adună întâi șaizeci și patru cu treizeci și șase.'),
    e('25 × 44 = ?', 'Douăzeci și cinci ori patruzeci și patru. Cât fac?', '1 100', ['1 000', 880], 'Scrie patruzeci și patru ca patru ori unsprezece. Patru ori douăzeci și cinci fac o sută.'),
    // de gândire
    e('Care produs este egal cu 100?', 'Care produs este egal cu o sută?', '2 × 2 × 5 × 5', ['2 × 5 × 5 × 5', '2 × 2 × 2 × 5'], 'Grupează câte un doi cu câte un cinci: fiecare pereche dă zece.'),
    e('🚚 20 de camioane duc câte 50 de lăzi, cu câte 125 de mere. Câte mere?', 'Douăzeci de camioane duc câte cincizeci de lăzi, iar în fiecare ladă sunt o sută douăzeci și cinci de mere. Câte mere sunt în total?', '125 000', ['12 500', '25 000'], 'Sunt trei factori. Douăzeci ori cincizeci fac o mie.'),
  ];
}
