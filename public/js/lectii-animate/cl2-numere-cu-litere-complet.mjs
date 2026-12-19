// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Numerele până la 100, scrise cu cifre și cu litere, pe larg:
// cifrele de la 0 la 9, numerele de la 11 la 19 („trei spre zece”), zecile întregi, zeci și unități cu „și”, o sută;
// exerciții de citire și scriere în ambele sensuri, capcanele (forma scurtată din vorbire, litere pierdute, „și zero”,
// ordinea zecilor și a unităților, zero în plus), aplicații: „de” după numerele de la 20 în sus, doi/două, o problemă
// cu răspunsul scris cu litere. Profesor: Cifo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-numere-cu-litere-complet', baza: 'cl2-numere-cu-litere', titlu: 'Numerele scrise cu cifre și cu litere', icon: '✍️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-numere-0-100-litere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const VERDE = '#bbf7d0';
const ROSU = '#fecaca';
// un număr scris cu cifre (stânga, galben) și același număr scris cu litere (dreapta)
const pereche = (k, cifre, litere, y, lum = false) => [
  { k: `${k}n`, w: cifre, box: true, bg: GALBEN, m: 32, x: 130, y, lumina: lum },
  { k: `${k}c`, w: litere, box: true, m: 28, x: 390, y, lumina: lum },
];
// un număr mare, singur pe tablă
const mare = (w, k = 'an') => ({ k, w, box: true, bg: GALBEN, m: 60, x: 312, y: 130 });
// cele zece cifre, pe două rânduri de câte cinci, cu numele sub fiecare
const NUME_CIFRE = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const CIFRE = NUME_CIFRE.map((l, i) => ({ k: `cf${i}`, w: String(i), l, box: true, bg: GALBEN, m: 40, x: 112 + (i % 5) * 100, y: i < 5 ? 90 : 210 }));
// un tabel pe două coloane (cel mult cinci rânduri): [număr, cuvânt]; cele din `lum` sunt luminate
const tabel = (p, lista, lum = []) => lista.flatMap(([n, cuv], i) => {
  const col = Math.floor(i / 5), r = i % 5, y = 55 + r * 72, aprins = lum.includes(n);
  return [
    { k: `${p}n${n}`, w: String(n), box: true, bg: GALBEN, m: 26, x: 60 + col * 312, y, lumina: aprins },
    { k: `${p}c${n}`, w: cuv, box: true, bg: aprins ? VERDE : undefined, m: 22, x: 200 + col * 312, y, lumina: aprins },
  ];
});
const SPRE = [[11, 'unsprezece'], [12, 'doisprezece'], [13, 'treisprezece'], [14, 'paisprezece'], [15, 'cincisprezece'], [16, 'șaisprezece'], [17, 'șaptesprezece'], [18, 'optsprezece'], [19, 'nouăsprezece']];
const ZECI = [[20, 'douăzeci'], [30, 'treizeci'], [40, 'patruzeci'], [50, 'cincizeci'], [60, 'șaizeci'], [70, 'șaptezeci'], [80, 'optzeci'], [90, 'nouăzeci']];
// capcane: în stânga scrierea greșită (tăiată), în dreapta cea corectă
const gresitCorect = (perechi) => perechi.flatMap(([gr, ok], i) => [
  { k: `g${i}`, w: gr, box: true, bg: ROSU, m: 26, x: 170, y: 80 + i * 90, tai: true },
  { k: `o${i}`, w: ok, box: true, bg: VERDE, m: 26, x: 450, y: 80 + i * 90, lumina: true },
]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg să scriem numerele până la o sută, cu cifre și cu litere. Aflăm regulile și capcanele lor.' },
  { c: 'C', poza: 'gandeste', t: 'Pe tortul meu, vârsta e scrisă cu cifre. Pe felicitare e scrisă cu litere. De ce sunt două feluri?', s: { obiecte: [{ k: 'tort', e: '🎂', m: 90, x: 160, y: 110 }, { k: 'an', w: '8', box: true, bg: GALBEN, m: 44, x: 160, y: 240 }, { k: 'fel', e: '💌', m: 90, x: 464, y: 110 }, { k: 'ac', w: 'opt', box: true, m: 34, x: 464, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'Cu cifre scriem repede, mai ales la calcule. Cu litere scriem în texte: în compuneri, în scrisori, pe felicitări. Același număr se poate scrie în ambele feluri.', s: { obiecte: pereche('a', '25', 'douăzeci și cinci', 130) } },
  { c: 'B', poza: 'arata', t: 'Ne amintim întâi cifrele. Sunt zece, de la zero la nouă. Cu ele scriem orice număr, așa cum scriem cuvintele cu litere.', s: { obiecte: CIFRE } },
  { c: 'B', q: { text: 'Câte cifre folosim ca să scriem toate numerele?', var: [10, 9, 100], corect: 10, bine: 'Bravo! Zece cifre, de la zero până la nouă. Din ele facem toate numerele.', rau: 'Sunt zece cifre, de la zero până la nouă. Numără-le pe tablă: cinci sus și cinci jos.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Numerele de la unsprezece la nouăsprezece se scriu dintr-un singur cuvânt. Cuvântul spune ce cifră vine spre zece. Trei spre zece devine treisprezece.', s: { obiecte: [...randCuv([['w1', 'trei'], ['w2', 'spre'], ['w3', 'zece']], 80), { k: 'tot', w: 'treisprezece', box: true, bg: VERDE, m: 36, x: 312, y: 190 }, { k: 'an', w: '13', box: true, bg: GALBEN, m: 44, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Iată toate numerele de la unsprezece la nouăsprezece. Trei dintre ele se schimbă puțin. La unsprezece, unu devine un. La paisprezece, patru devine pai. La șaisprezece, șase devine șai.', s: { obiecte: tabel('s', SPRE, [11, 14, 16]) } },
  { c: 'B', q: { text: 'Cum se scrie 16 cu litere?', rostit: 'Cum se scrie cu litere numărul șaisprezece?', var: ['șaisprezece', 'șasesprezece'], corect: 'șaisprezece', bine: 'Bravo! La șaisprezece, șase se scurtează și devine șai.', rau: 'Corect este șaisprezece. Aici șase se scurtează și devine șai.' }, s: { obiecte: [mare('16')] } },
  { c: 'B', poza: 'arata', t: 'Zecile întregi spun câte zeci avem. Două zeci fac douăzeci, trei zeci fac treizeci. Și ele se scriu dintr-un singur cuvânt.', s: { obiecte: tabel('z', ZECI) } },
  { c: 'B', poza: 'arata', t: 'Și aici trei sunt speciale. La douăzeci, doi devine două. La cincizeci, cinci rămâne întreg. La șaizeci, șase devine șai, ca la șaisprezece.', s: { obiecte: tabel('z', ZECI, [20, 50, 60]) } },
  { c: 'B', poza: 'arata', t: 'Când numărul are și zeci, și unități, scriem trei cuvinte: zecile, apoi cuvântul și, apoi unitățile. Patruzeci și opt înseamnă patru zeci și opt unități.', s: { obiecte: [{ k: 'an', w: '48', box: true, bg: GALBEN, m: 50, x: 312, y: 60 }, ...randCuv([['w1', 'patruzeci'], ['w2', 'și'], ['w3', 'opt']], 170)], creta: ['48 = 4 zeci și 8 unități'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Cel mai mare număr de azi este o sută. Se scrie din două cuvinte: o și sută. O sută înseamnă zece zeci.', s: { obiecte: pereche('a', '100', 'o sută', 130), creta: ['100 = 10 zeci'], cretaY: 250 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Eu scriu un număr cu cifre, iar tu îl citești și îl scrii cu litere.', s: { obiecte: [mare('73')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Șapte zeci și trei unități. Scriu șaptezeci, apoi și, apoi trei: șaptezeci și trei!', s: { obiecte: pereche('a', '73', 'șaptezeci și trei', 130, true) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum invers: eu scriu cu litere, tu scrii cu cifre. Patruzeci și cinci.', s: { obiecte: [{ k: 'ac', w: 'patruzeci și cinci', box: true, m: 34, x: 312, y: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Patruzeci are zero la sfârșit. Scriu patru, zero, apoi cinci!', s: { obiecte: [{ k: 'ac', w: 'patruzeci și cinci', box: true, m: 34, x: 312, y: 100 }, { k: 'an', w: '405', box: true, bg: ROSU, m: 50, x: 312, y: 230 }] } },
  { c: 'B', poza: 'arata', t: 'Aproape! Zero din patruzeci dispare când vin unitățile. Patru zeci și cinci unități se scriu cu două cifre: patru, apoi cinci. Patru, zero, cinci ar fi alt număr, mult mai mare.', s: { obiecte: [{ k: 'ac', w: 'patruzeci și cinci', box: true, m: 34, x: 312, y: 100 }, { k: 'gr', w: '405', box: true, bg: ROSU, m: 50, x: 200, y: 220, tai: true }, { k: 'an', w: '45', box: true, bg: VERDE, m: 50, x: 424, y: 220, lumina: true }], creta: ['45 = 4 zeci și 5 unități'], cretaY: 310 } },
  { c: 'B', q: { text: 'Ce număr este „nouăzeci și patru”?', rostit: 'Ce număr scriem cu cifre: nouăzeci și patru?', var: [94, 49, 904], corect: 94, bine: 'Bravo! Nouă zeci și patru unități: scriem nouă, apoi patru.', rau: 'Nouăzeci înseamnă nouă zeci, iar patru înseamnă patru unități. Scriem nouă, apoi patru, fără zero la mijloc.' }, s: { obiecte: [{ k: 'ac', w: 'nouăzeci și patru', box: true, m: 36, x: 312, y: 130 }], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: când vorbim repede, scurtăm unele numere. În scris însă punem mereu cuvântul întreg: unsprezece, doisprezece, cincisprezece.', s: { obiecte: gresitCorect([['unșpe', 'unsprezece'], ['doișpe', 'doisprezece'], ['cinșpe', 'cincisprezece']]) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: literele pierdute sau schimbate. Nu scriem patrusprezece, ci paisprezece. Nu scriem cinzeci, ci cincizeci. Nu scriem șasezeci, ci șaizeci.', s: { obiecte: gresitCorect([['patrusprezece', 'paisprezece'], ['cinzeci', 'cincizeci'], ['șasezeci', 'șaizeci']]) } },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', var: ['cincisprezece', 'cinsprezece', 'cincisprezeci'], corect: 'cincisprezece', bine: 'Bravo! Cinci rămâne întreg, apoi spre, apoi zece: cincisprezece.', rau: 'Corect este cincisprezece: cinci întreg, apoi spre, apoi zece.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zero de la sfârșit nu se citește. Scriem patruzeci, nu patruzeci și zero. Cuvântul și apare doar când avem și unități.', s: { obiecte: [{ k: 'an', w: '40', box: true, bg: GALBEN, m: 50, x: 312, y: 70 }, { k: 'g0', w: 'patruzeci și zero', box: true, bg: ROSU, m: 26, x: 170, y: 200, tai: true }, { k: 'o0', w: 'patruzeci', box: true, bg: VERDE, m: 26, x: 450, y: 200, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ordinea. Douăzeci și șapte și șaptezeci și doi au aceleași cifre, dar sunt numere diferite. Primul cuvânt arată mereu zecile.', s: { obiecte: [...pereche('a', '27', 'douăzeci și șapte', 90), ...pereche('b', '72', 'șaptezeci și doi', 190)], creta: ['27 = 2 zeci și 7 unități', '72 = 7 zeci și 2 unități'], cretaY: 270 } },
  { c: 'B', q: { text: 'Ce număr este „optzeci și șase”?', rostit: 'Ce număr scriem cu cifre: optzeci și șase?', var: [86, 68, 806], corect: 86, bine: 'Corect! Opt zeci și șase unități: scriem opt, apoi șase.', rau: 'Primul cuvânt, optzeci, arată zecile. Scriem opt la zeci și șase la unități.' }, s: { obiecte: [{ k: 'ac', w: 'optzeci și șase', box: true, m: 36, x: 312, y: 130 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Numerele scrise cu litere le folosim în propoziții. De la douăzeci în sus, între număr și lucrul numărat punem cuvântul de: douăzeci de mere, o sută de mere. Până la nouăsprezece nu-l punem: nouăsprezece mere.', s: { obiecte: [{ k: 'mar', e: '🍎', m: 60, x: 312, y: 50 }, { k: 'p1', w: 'nouăsprezece mere', box: true, m: 26, x: 312, y: 140 }, { k: 'p2', w: 'douăzeci de mere', box: true, bg: VERDE, m: 26, x: 312, y: 220, lumina: true }, { k: 'p3', w: 'o sută de mere', box: true, bg: VERDE, m: 26, x: 312, y: 300, lumina: true }] } },
  { c: 'B', q: { text: 'Cum spunem corect?', var: ['treizeci de pixuri', 'treizeci pixuri'], corect: 'treizeci de pixuri', bine: 'Bravo! Treizeci trece de nouăsprezece, deci punem de: treizeci de pixuri.', rau: 'De la douăzeci în sus punem de. Spunem: treizeci de pixuri.' }, s: { obiecte: [{ k: 'mar', e: '🖊️', m: 80, x: 312, y: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Unele numere se schimbă după lucrul numărat. Spunem doi băieți, dar două fete. Doisprezece băieți, dar douăsprezece fete. Douăzeci se scrie mereu la fel.', s: { obiecte: [{ k: 'p1', w: 'doi băieți', box: true, m: 26, x: 170, y: 90 }, { k: 'p2', w: 'două fete', box: true, m: 26, x: 450, y: 90 }, { k: 'p3', w: 'doisprezece băieți', box: true, m: 26, x: 170, y: 190 }, { k: 'p4', w: 'douăsprezece fete', box: true, m: 26, x: 450, y: 190 }, { k: 'p5', w: 'douăzeci de băieți', box: true, m: 24, x: 170, y: 290 }, { k: 'p6', w: 'douăzeci de fete', box: true, m: 24, x: 450, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă. În clasa noastră sunt douăzeci și trei de elevi, iar în clasa vecină sunt douăzeci și cinci. Câți elevi sunt în total? Răspunsul îl scriem cu litere.', s: { obiecte: [{ k: 'cl1', e: '🧒', l: '23 de elevi', m: 70, x: 180, y: 100 }, { k: 'cl2', e: '👧', l: '25 de elevi', m: 70, x: 444, y: 100 }], creta: ['23 + 25 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '23 + 25 = ? Alege răspunsul scris cu litere.', rostit: 'Douăzeci și trei plus douăzeci și cinci. Cât fac? Alege răspunsul scris cu litere.', var: ['patruzeci și opt', 'optzeci și patru', 'patruzeci și șase'], corect: 'patruzeci și opt', bine: 'Bravo! Douăzeci plus douăzeci fac patruzeci, iar trei plus cinci fac opt. Sunt patruzeci și opt de elevi.', rau: 'Adunăm zecile: douăzeci plus douăzeci fac patruzeci. Adunăm unitățile: trei plus cinci fac opt. Sunt patruzeci și opt de elevi.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Scriu cuvântul întreg, pun și între zeci și unități, iar de la douăzeci în sus pun de.', s: { creta: ['!23 + 25 = 48', 'patruzeci și opt de elevi'], cretaY: 230 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile numerelor scrise cu litere.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele scrise cu litere', randuri: ['De la 11 la 19: un singur cuvânt, ca paisprezece.', 'Zecile întregi: un cuvânt, ca douăzeci, cincizeci, șaizeci.', 'Zeci și unități: zecile, apoi și, apoi unitățile.', 'În scris punem cuvântul întreg: cincisprezece.', 'De la 20 în sus punem de: 20 de mere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'De la unsprezece la nouăsprezece și zecile întregi se scriu dintr-un cuvânt. Între zeci și unități punem și.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se scrie 11?', 'Cum se scrie cu litere numărul unsprezece?', 'unsprezece', ['unusprezece']),
    b('Ce număr este „cincizeci și cinci”?', 'Ce număr scriem cu cifre: cincizeci și cinci?', 55, [505, 50], 'Cincizeci înseamnă cinci zeci. Apoi vin cinci unități.'),
    b('Cum se scrie 70?', 'Cum se scrie cu litere numărul de pe ecran? Are șapte zeci și zero unități.', 'șaptezeci', ['șaptesprezece'], 'Șapte zeci fac șaptezeci. Șaptesprezece are o singură zece.'),
    // mediu
    e('Care cuvânt este scris corect?', null, 'paisprezece', ['patrusprezece', 'paisprezeci'], 'La acest număr, patru se scurtează și devine pai.'),
    e('Cum se scrie 96?', 'Cum se scrie cu litere numărul de pe ecran? Are nouă zeci și șase unități.', 'nouăzeci și șase', ['șaizeci și nouă', 'nouăzeci și șapte'], 'Primul cuvânt arată zecile, ultimul arată unitățile.'),
    e('Cum spunem corect?', null, 'optsprezece mere', ['optsprezece de mere'], 'Până la nouăsprezece nu punem de. De la douăzeci în sus, punem de.'),
    // de gândire
    e('30 + 16 = ? Alege răspunsul scris cu litere.', 'Treizeci plus șaisprezece. Cât fac? Alege răspunsul scris cu litere.', 'patruzeci și șase', ['patruzeci și șapte', 'șaizeci și patru'], 'Adună zecile, apoi unitățile. Apoi scrie rezultatul cu litere.'),
    e('Câte cuvinte are 64 scris cu litere?', 'Câte cuvinte are numărul șaizeci și patru, scris cu litere?', 3, [1, 2], 'Scriem zecile, cuvântul și, apoi unitățile.'),
  ];
}
