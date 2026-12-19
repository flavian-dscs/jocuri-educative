// Matematică, clasa a IV-a: Aflarea numărului necunoscut cu numere până la 1 000 000: metoda balanței (greutăți pe ambele talere,
// termenul necunoscut, scăzătorul necunoscut pus pe taler), metoda mersului invers cu schemă (adunare, scădere, dublare și înmulțire),
// proba prin înlocuire și mergând înainte, o problemă cu un depozit de jucării. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-numar-necunoscut', titlu: 'Aflarea numărului necunoscut: mersul invers și metoda balanței', icon: '🕵️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-numar-necunoscut'] };
export const CAPITOLE = ['Pornim', 'Balanța', 'Mersul invers', 'Problema', 'Regula'];

// o balanță în echilibru: cartonașele de pe talerul stâng și de pe cel drept, câte două pe rând; `tai` = cartonașele scoase (tăiate)
const greutate = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: w.includes('?') ? '#fde68a' : '#fffbea', m: 26, x, y, ...alt });
const talere = (lista, p, cx, tai) => lista.map((w, i) => {
  const r = Math.floor(i / 2);
  const x = Math.min(2, lista.length - r * 2) === 1 ? cx : cx + (i % 2 ? 62 : -62);
  return greutate(`${p}${i}`, w, x, 165 + r * 52, { tai: tai.includes(`${p}${i}`) });
});
const balanta = (stanga, dreapta, tai = []) => [
  { k: 'bal', e: '⚖️', m: 110, x: 312, y: 72 },
  ...talere(stanga, 'st', 150, tai),
  ...talere(dreapta, 'dr', 474, tai),
];
// schema mersului invers: numerele în cartonașe, operațiile deasupra (înainte →) și, dacă `inv`, operațiile opuse dedesubt (← înapoi)
const OPUS = { '+': '−', '−': '+', '×': ':', ':': '×' };
const opus = (op) => OPUS[op[0]] + op.slice(1);
const lant = (numere, op, { inv = false, lum = [] } = {}) => {
  const xs = numere.map((_, i) => Math.round(70 + (i * 484) / (numere.length - 1)));
  const mo = numere.length > 3 ? 22 : 28; // cu patru numere, operațiile au mai puțin loc
  return [
    ...numere.map((w, i) => ({ k: `n${i}`, w, box: true, bg: w === '?' ? '#fde68a' : '#fffbea', m: 26, x: xs[i], y: 105, lumina: lum.includes(i) })),
    ...op.map((w, i) => ({ k: `o${i}`, w: `${w} →`, m: mo, c: '#86efac', x: (xs[i] + xs[i + 1]) / 2, y: 50 })),
    ...(inv ? op.map((w, i) => ({ k: `i${i}`, w: `← ${opus(w)}`, m: mo, c: '#fca5a5', x: (xs[i] + xs[i + 1]) / 2, y: 160 })) : []),
  ];
};
const UNELTE = [
  { k: 'u1', e: '⚖️', l: 'metoda balanței', m: 90, x: 190, y: 130 },
  { k: 'u2', e: '🔙', l: 'metoda mersului invers', m: 90, x: 434, y: 130 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem detectivi de numere mari. Aflăm numere necunoscute cu două metode: metoda balanței și metoda mersului invers.' },
  { c: 'C', poza: 'gandeste', t: 'Le-am folosit în clasa a treia. Merg și cu numere până la un milion?' },
  { c: 'B', poza: 'arata', t: 'Merg cu orice numere! Azi le folosim în calcule mai lungi: cu greutăți pe ambele talere și cu mai mulți pași. La sfârșit facem mereu proba.', s: { obiecte: UNELTE, creta: [] } },

  // Balanța
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe talerul stâng avem o cutie cu un număr necunoscut și o greutate de o sută optzeci de mii. Pe talerul drept sunt două greutăți: trei sute de mii și nouăzeci și cinci de mii. Balanța este în echilibru.', s: { obiecte: balanta(['?', '180 000'], ['300 000', '95 000']), creta: ['? + 180 000 = 300 000 + 95 000'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Întâi adunăm greutățile din dreapta: trei sute nouăzeci și cinci de mii. Apoi luăm o sută optzeci de mii de pe ambele talere, iar balanța rămâne în echilibru. Cutia cântărește două sute cincisprezece mii.', s: { obiecte: balanta(['?', '180 000'], ['395 000 − 180 000'], ['st1']), creta: ['? = 395 000 − 180 000', '!? = 215 000'], cretaY: 250 } },
  { c: 'B', poza: 'bucuros', t: 'Facem proba: punem numărul găsit în locul cutiei. Două sute cincisprezece mii plus o sută optzeci de mii fac trei sute nouăzeci și cinci de mii, exact cât în dreapta.', s: { obiecte: balanta(['215 000', '180 000'], ['300 000', '95 000']), creta: ['Proba: 215 000 + 180 000 = 395 000 ✓'], cretaY: 280 } },
  { c: 'B', q: { text: '? + 245 000 = 600 000', rostit: 'Un număr necunoscut plus două sute patruzeci și cinci de mii egal șase sute de mii. Care este numărul?', var: ['355 000', '845 000', '365 000'], corect: '355 000', bine: 'Bravo! Luăm două sute patruzeci și cinci de mii de pe ambele talere: șase sute de mii minus două sute patruzeci și cinci de mii fac trei sute cincizeci și cinci de mii.', rau: 'Termenul necunoscut se află prin scădere: șase sute de mii minus două sute patruzeci și cinci de mii fac trei sute cincizeci și cinci de mii.' }, s: { obiecte: balanta(['?', '245 000'], ['600 000']), creta: ['? + 245 000 = 600 000'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Balanța ne ajută și când lipsește numărul scăzut. Din cinci sute de mii s-a luat un număr și au rămas trei sute douăzeci de mii. Deci cinci sute de mii cântăresc cât trei sute douăzeci de mii plus numărul luat.', s: { obiecte: balanta(['500 000'], ['320 000', '?']), creta: ['500 000 − ? = 320 000', '500 000 = 320 000 + ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Acum e ușor: luăm trei sute douăzeci de mii de pe ambele talere. Numărul luat este o sută optzeci de mii.', s: { obiecte: balanta(['500 000 − 320 000'], ['320 000', '?'], ['dr0']), creta: ['? = 500 000 − 320 000', '!? = 180 000'], cretaY: 250 } },
  { c: 'B', q: { text: '700 000 − ? = 260 000', rostit: 'Șapte sute de mii minus un număr egal două sute șaizeci de mii. Care este numărul?', var: ['440 000', '960 000', '540 000'], corect: '440 000', bine: 'Corect! Lipsește scăzătorul, deci scădem: șapte sute de mii minus două sute șaizeci de mii fac patru sute patruzeci de mii.', rau: 'Șapte sute de mii cântăresc cât două sute șaizeci de mii plus numărul căutat. Deci numărul este șapte sute de mii minus două sute șaizeci de mii: patru sute patruzeci de mii.' }, s: { obiecte: [], creta: ['700 000 − ? = 260 000'], cretaY: 150 } },
  { c: 'B', q: { text: '? − 135 000 = 465 000', rostit: 'Un număr minus o sută treizeci și cinci de mii egal patru sute șaizeci și cinci de mii. Care este numărul?', var: ['600 000', '330 000', '590 000'], corect: '600 000', bine: 'Bravo! Lipsește descăzutul, deci punem la loc ce s-a scăzut: patru sute șaizeci și cinci de mii plus o sută treizeci și cinci de mii fac șase sute de mii.', rau: 'Aici lipsește numărul din care s-a scăzut. Adunăm la loc: patru sute șaizeci și cinci de mii plus o sută treizeci și cinci de mii fac șase sute de mii.' }, s: { creta: ['? − 135 000 = 465 000'], cretaY: 150 } },

  // Mersul invers
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, mersul invers. M-am gândit la un număr. Am adunat douăzeci și cinci de mii, apoi am scăzut patruzeci de mii și am obținut o sută treizeci și cinci de mii. Desenăm întâi schema.', s: { obiecte: lant(['?', '?', '135 000'], ['+ 25 000', '− 40 000']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pornim de la rezultat și mergem înapoi, cu operația opusă. Ultima operație a fost minus patruzeci de mii, deci noi adunăm: o sută treizeci și cinci de mii plus patruzeci de mii fac o sută șaptezeci și cinci de mii.', s: { obiecte: lant(['?', '175 000', '135 000'], ['+ 25 000', '− 40 000'], { inv: true, lum: [1] }), creta: ['135 000 + 40 000 = 175 000'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Înainte am adunat douăzeci și cinci de mii, deci acum scădem: o sută șaptezeci și cinci de mii minus douăzeci și cinci de mii fac o sută cincizeci de mii. Acesta este numărul la care m-am gândit!', s: { obiecte: lant(['150 000', '175 000', '135 000'], ['+ 25 000', '− 40 000'], { inv: true, lum: [0] }), creta: ['135 000 + 40 000 = 175 000', '!175 000 − 25 000 = 150 000'], cretaY: 210 } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba, mergând înainte: o sută cincizeci de mii plus douăzeci și cinci de mii fac o sută șaptezeci și cinci de mii. Minus patruzeci de mii fac o sută treizeci și cinci de mii. Iese!', s: { creta: ['150 000 + 25 000 = 175 000', '175 000 − 40 000 = 135 000 ✓'], cretaY: 210 } },
  { c: 'B', q: { text: 'Un număr − 60 000, apoi + 15 000, dă 200 000. Care este numărul?', rostit: 'M-am gândit la un număr. Am scăzut șaizeci de mii, apoi am adunat cincisprezece mii și am obținut două sute de mii. Ce număr era?', var: ['245 000', '275 000', '125 000'], corect: '245 000', bine: 'Bravo! Înapoi: două sute de mii minus cincisprezece mii fac o sută optzeci și cinci de mii. Plus șaizeci de mii fac două sute patruzeci și cinci de mii.', rau: 'Pornim de la sfârșit. În loc de plus cincisprezece mii, scădem și obținem o sută optzeci și cinci de mii. În loc de minus șaizeci de mii, adunăm: două sute patruzeci și cinci de mii.' }, s: { obiecte: lant(['?', '?', '200 000'], ['− 60 000', '+ 15 000']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mersul invers merge și cu înmulțirea, iar opusul ei este împărțirea. Un număr l-am dublat, adică l-am înmulțit cu doi. Apoi am adunat o sută de mii și am obținut cinci sute de mii. Înapoi: scădem o sută de mii, apoi împărțim la doi.', s: { obiecte: lant(['200 000', '400 000', '500 000'], ['× 2', '+ 100 000'], { inv: true, lum: [0] }), creta: ['500 000 − 100 000 = 400 000', '!400 000 : 2 = 200 000'], cretaY: 210 } },
  { c: 'B', q: { text: 'Un număr × 3, apoi − 50 000, dă 250 000. Care este numărul?', rostit: 'M-am gândit la un număr, l-am înmulțit cu trei, am scăzut cincizeci de mii și am obținut două sute cincizeci de mii. Ce număr era?', var: ['100 000', '300 000', '900 000'], corect: '100 000', bine: 'Perfect! Două sute cincizeci de mii plus cincizeci de mii fac trei sute de mii. Trei sute de mii împărțit la trei fac o sută de mii.', rau: 'Înapoi: în loc de minus cincizeci de mii, adunăm și obținem trei sute de mii. În loc de ori trei, împărțim la trei: o sută de mii.' }, s: { obiecte: lant(['?', '?', '250 000'], ['× 3', '− 50 000']), creta: [] } },

  // Problema
  { cap: 3, c: 'B', poza: 'arata', t: 'Și acum, o problemă. Într-un depozit erau multe jucării: luni s-au trimis la magazine o sută douăzeci de mii, iar marți au sosit de la fabrică patruzeci și cinci de mii. Acum în depozit sunt trei sute de mii de jucării.', s: { obiecte: [...lant(['?', '?', '300 000'], ['− 120 000', '+ 45 000']), { k: 'jucarii', e: '🧸', m: 70, x: 312, y: 250 }], creta: [] } },
  { c: 'B', q: { text: 'Câte jucării erau la început în depozit?', rostit: null, var: ['375 000', '465 000', '135 000'], corect: '375 000', bine: 'Bravo! Înapoi: trei sute de mii minus patruzeci și cinci de mii fac două sute cincizeci și cinci de mii. Plus o sută douăzeci de mii fac trei sute șaptezeci și cinci de mii de jucării.', rau: 'Pornim de la sfârșit. Jucăriile sosite le scădem: rămân două sute cincizeci și cinci de mii. Pe cele trimise le adunăm înapoi: trei sute șaptezeci și cinci de mii.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La balanță fac același lucru pe ambele talere. La mersul invers pornesc de la rezultat și fac operațiile opuse, de la ultima la prima. Și fac mereu proba!', s: { obiecte: lant(['375 000', '255 000', '300 000'], ['− 120 000', '+ 45 000'], { lum: [0] }), creta: ['375 000 − 120 000 + 45 000 = 300 000 ✓'], cretaY: 230 } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele două metode ale detectivului de numere.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numărul necunoscut', randuri: ['Balanța: ce facem pe un taler, facem și pe celălalt.', 'Termenul necunoscut: din sumă scădem termenul cunoscut.', 'Mersul invers: pornim de la rezultat, de la ultimul pas spre primul.', 'Facem operația opusă: plus devine minus, ori devine împărțit.', 'Proba: punem numărul găsit în locul lui și verificăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe balanță faci același lucru pe ambele talere. La mersul invers pornești de la rezultat și faci operațiile opuse.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('? + 370 000 = 800 000', 'Un număr plus trei sute șaptezeci de mii egal opt sute de mii. Care este numărul?', '430 000', ['530 000', '470 000'], 'Termenul necunoscut: din sumă scazi termenul cunoscut.'),
    e('? − 250 000 = 375 000', 'Un număr minus două sute cincizeci de mii egal trei sute șaptezeci și cinci de mii. Care este numărul?', '625 000', ['125 000', '615 000'], 'Lipsește descăzutul: adună la loc ce s-a scăzut.'),
    e('900 000 − ? = 540 000', 'Nouă sute de mii minus un număr egal cinci sute patruzeci de mii. Care este numărul?', '360 000', ['440 000', '460 000'], 'Lipsește scăzătorul: din descăzut scazi ce a rămas.'),
    e('Balanță: ? + 60 000 = 200 000 + 150 000', 'Pe balanță: un număr plus șaizeci de mii cântăresc cât două sute de mii plus o sută cincizeci de mii. Care este numărul?', '290 000', ['410 000', '90 000'], 'Adună întâi greutățile din dreapta, apoi scoate șaizeci de mii de pe ambele talere.'),
    e('Un număr + 80 000, apoi − 30 000, dă 400 000. Care este numărul?', 'M-am gândit la un număr. Am adunat optzeci de mii, am scăzut treizeci de mii și am obținut patru sute de mii. Ce număr era?', '350 000', ['450 000', '510 000']),
    e('Un număr × 2, apoi + 40 000, dă 240 000. Care este numărul?', 'M-am gândit la un număr, l-am dublat, am adunat patruzeci de mii și am obținut două sute patruzeci de mii. Ce număr era?', '100 000', ['400 000', '120 000']),
  ];
}
