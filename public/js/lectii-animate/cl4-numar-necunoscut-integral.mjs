// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre aflarea numărului necunoscut – ce știm deja (cum notăm
// numărul necunoscut: ?, pătrățel, literă; termen, sumă; descăzut, scăzător, diferență; operațiile opuse); regulile (termenul,
// descăzutul, scăzătorul necunoscut) și proba; metoda balanței (greutăți pe ambele talere, greutăți egale scoase fără calcul,
// scăzătorul necunoscut); balanța cu două sau trei cutii la fel; metoda mersului invers (schema, operațiile opuse de la ultima
// la prima, proba mergând înainte); numărul necunoscut într-o paranteză; capcane (ordinea pașilor, cuvintele problemei,
// scăzătorul aflat greșit prin adunare); probleme. Programa: număr necunoscut, aflare prin metoda mersului invers și metoda
// balanței; aflarea unui termen necunoscut. Variantele De bază și Completă: cl4-numar-necunoscut(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-numar-necunoscut-integral', baza: 'cl4-numar-necunoscut', titlu: 'Aflarea numărului necunoscut: mersul invers și metoda balanței', icon: '🕵️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-numar-necunoscut'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Regulile numărului necunoscut', 'Metoda balanței', 'Balanța cu cutii la fel', 'Metoda mersului invers', 'Necunoscutul în paranteză', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
  return [
    ...numere.map((w, i) => ({ k: `n${i}`, w, box: true, bg: w === '?' ? '#fde68a' : '#fffbea', m: 26, x: xs[i], y: 105, lumina: lum.includes(i) })),
    ...op.map((w, i) => ({ k: `o${i}`, w: `${w} →`, m: 28, c: '#86efac', x: (xs[i] + xs[i + 1]) / 2, y: 50 })),
    ...(inv ? op.map((w, i) => ({ k: `i${i}`, w: `← ${opus(w)}`, m: 28, c: '#fca5a5', x: (xs[i] + xs[i + 1]) / 2, y: 160 })) : []),
  ];
};
// numele numerelor la adunare și la scădere
const nr = (k, w, x, y, alt = {}) => ({ k, w, m: 34, x, y, ...alt });
const et = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 18, x, y });
const NUME = [
  nr('a1', 'termen', 100, 80, { m: 26 }), nr('a2', '+', 190, 80), nr('a3', 'termen', 280, 80, { m: 26 }), nr('a4', '=', 370, 80), nr('a5', 'sumă', 470, 80, { m: 26, c: '#86efac' }),
  nr('s1', 'descăzut', 100, 200, { m: 26 }), nr('s2', '−', 190, 200), nr('s3', 'scăzător', 280, 200, { m: 26 }), nr('s4', '=', 370, 200), nr('s5', 'diferență', 470, 200, { m: 26, c: '#86efac' }),
];
// regulile, după numele numărului necunoscut
const REGULI = [
  ['termen = sumă − termenul cunoscut', '#bfdbfe'],
  ['descăzut = diferență + scăzător', '#fde68a'],
  ['scăzător = descăzut − diferență', '#bbf7d0'],
].map(([w, bg], i) => ({ k: `r${i}`, w, box: true, bg, m: 26, x: 312, y: 80 + i * 80 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem detectivi de numere. Învățăm toată lecția despre aflarea numărului necunoscut: regulile, metoda balanței și metoda mersului invers.', s: { obiecte: [{ k: 'det', e: '🕵️', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum poate un număr să fie necunoscut? Nu sunt toate numerele scrise pe tablă?' },
  { c: 'B', poza: 'arata', t: 'Uneori lipsește un număr dintr-un calcul sau dintr-o problemă. Îl aflăm din numerele pe care le știm, ca un detectiv care pornește de la indicii.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Numărul necunoscut îl notăm cu un semn de întrebare, cu un pătrățel sau cu o literă, de exemplu a. Toate înseamnă același lucru: un număr pe care încă nu-l știm.', s: { obiecte: [], creta: ['? + 25 000 = 75 000', '▢ + 25 000 = 75 000', 'a + 25 000 = 75 000'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Ne amintim numele numerelor. La adunare: termen plus termen egal sumă. La scădere: descăzut minus scăzător egal diferență. Numele numărului necunoscut ne spune ce calcul facem.', s: { obiecte: NUME, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și ne amintim operațiile opuse. Adunarea și scăderea se desfac una pe alta. La fel, înmulțirea și împărțirea.', s: { obiecte: [], creta: ['+ și − sunt opuse', '× și : sunt opuse', '100 000 + 20 000 − 20 000 = 100 000', '50 000 × 2 : 2 = 50 000'], cretaY: 80 } },
  { c: 'B', q: { text: 'Care este operația opusă împărțirii?', var: ['înmulțirea', 'adunarea', 'scăderea'], corect: 'înmulțirea', bine: 'Corect! Dacă împărțim un număr la doi și apoi îl înmulțim cu doi, ne întoarcem la numărul de la început.', rau: 'Opusa împărțirii este înmulțirea. Adunarea și scăderea formează cealaltă pereche.' } },

  // Regulile numărului necunoscut
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima regulă: termenul necunoscut se află scăzând din sumă termenul cunoscut. Un număr plus o sută cincizeci de mii fac patru sute de mii. Numărul este patru sute de mii minus o sută cincizeci de mii.', s: { creta: ['? + 150 000 = 400 000', '? = 400 000 − 150 000', '!? = 250 000'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: descăzutul necunoscut se află adunând diferența cu scăzătorul. Din număr am luat șaptezeci de mii și au rămas două sute treizeci de mii. La început era mai mult: trei sute de mii.', s: { creta: ['? − 70 000 = 230 000', '? = 230 000 + 70 000', '!? = 300 000'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'A treia regulă: scăzătorul necunoscut se află scăzând din descăzut diferența. Din cinci sute de mii am luat un număr și au rămas trei sute douăzeci de mii. Am luat o sută optzeci de mii.', s: { creta: ['500 000 − ? = 320 000', '? = 500 000 − 320 000', '!? = 180 000'], cretaY: 100 } },
  { c: 'C', poza: 'gandeste', t: 'Cum țin minte când adun și când scad?' },
  { c: 'B', poza: 'arata', t: 'Doar descăzutul, cel mai mare număr din scădere, se află prin adunare. Termenul și scăzătorul se află prin scădere. La sfârșit facem proba: punem numărul găsit în locul semnului de întrebare.', s: { obiecte: REGULI, creta: [] } },
  { c: 'B', q: { text: '? + 318 000 = 750 000', rostit: 'Un număr plus trei sute optsprezece mii egal șapte sute cincizeci de mii. Care este numărul?', var: ['432 000', '442 000', '332 000'], corect: '432 000', bine: 'Bravo! Termenul necunoscut: șapte sute cincizeci de mii minus trei sute optsprezece mii fac patru sute treizeci și două de mii.', rau: 'Lipsește un termen, deci scădem din sumă termenul cunoscut: șapte sute cincizeci de mii minus trei sute optsprezece mii fac patru sute treizeci și două de mii.' }, s: { obiecte: [], creta: ['? + 318 000 = 750 000'], cretaY: 150 } },
  { c: 'B', q: { text: '? − 165 000 = 435 000', rostit: 'Un număr minus o sută șaizeci și cinci de mii egal patru sute treizeci și cinci de mii. Care este numărul?', var: ['600 000', '270 000', '590 000'], corect: '600 000', bine: 'Corect! Descăzutul se află prin adunare: patru sute treizeci și cinci de mii plus o sută șaizeci și cinci de mii fac șase sute de mii.', rau: 'Lipsește descăzutul, deci adunăm diferența cu scăzătorul: patru sute treizeci și cinci de mii plus o sută șaizeci și cinci de mii fac șase sute de mii.' }, s: { creta: ['? − 165 000 = 435 000'], cretaY: 150 } },
  { c: 'B', q: { text: '900 000 − ? = 375 000', rostit: 'Nouă sute de mii minus un număr egal trei sute șaptezeci și cinci de mii. Care este numărul?', var: ['525 000', '475 000', '535 000'], corect: '525 000', bine: 'Bravo! Scăzătorul se află prin scădere: nouă sute de mii minus trei sute șaptezeci și cinci de mii fac cinci sute douăzeci și cinci de mii.', rau: 'Lipsește scăzătorul, deci din descăzut scădem diferența: nouă sute de mii minus trei sute șaptezeci și cinci de mii fac cinci sute douăzeci și cinci de mii.' }, s: { creta: ['900 000 − ? = 375 000'], cretaY: 150 } },

  // Metoda balanței
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, metoda balanței. O balanță în echilibru are aceeași greutate pe ambele talere. În stânga: o cutie cu un număr necunoscut și o greutate de șaptezeci de mii. În dreapta: trei sute de mii și o sută cincizeci de mii.', s: { obiecte: balanta(['?', '70 000'], ['300 000', '150 000']), creta: ['? + 70 000 = 300 000 + 150 000'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Întâi adunăm greutățile din dreapta: patru sute cincizeci de mii. Apoi luăm șaptezeci de mii de pe ambele talere, iar balanța rămâne în echilibru. Cutia cântărește trei sute optzeci de mii.', s: { obiecte: balanta(['?', '70 000'], ['450 000 − 70 000'], ['st1']), creta: ['? + 70 000 = 450 000', '!? = 450 000 − 70 000 = 380 000'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba: trei sute optzeci de mii plus șaptezeci de mii fac patru sute cincizeci de mii, exact cât în dreapta!', s: { obiecte: balanta(['380 000', '70 000'], ['300 000', '150 000']), creta: ['450 000 = 450 000 ✓'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Când aceeași greutate stă pe ambele talere, o scoatem fără niciun calcul. Aici, nouăzeci de mii apar în ambele părți. Rămân cutia și patruzeci de mii, cât două sute șaizeci de mii. Cutia are două sute douăzeci de mii.', s: { obiecte: balanta(['?', '90 000', '40 000'], ['90 000', '260 000'], ['st1', 'dr0']), creta: ['? + 40 000 = 260 000', '!? = 220 000'], cretaY: 270 } },
  { c: 'B', q: { text: 'Balanță: ? + 60 000 + 15 000 = 60 000 + 200 000. Cât cântărește cutia?', rostit: 'Pe balanță, o cutie, șaizeci de mii și cincisprezece mii cântăresc cât șaizeci de mii și două sute de mii. Cât cântărește cutia?', var: ['185 000', '215 000', '125 000'], corect: '185 000', bine: 'Bravo! Scoatem șaizeci de mii din ambele părți. Rămâne cutia plus cincisprezece mii, cât două sute de mii: cutia are o sută optzeci și cinci de mii.', rau: 'Scoatem întâi greutățile egale, de șaizeci de mii. Apoi două sute de mii minus cincisprezece mii fac o sută optzeci și cinci de mii.' }, s: { obiecte: balanta(['?', '60 000', '15 000'], ['60 000', '200 000']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Balanța ne ajută și când lipsește scăzătorul. Din șapte sute de mii s-a luat un număr și au rămas două sute șaizeci de mii. Deci șapte sute de mii cântăresc cât ce a rămas plus ce s-a luat. Scoatem din ambele părți două sute șaizeci de mii.', s: { obiecte: balanta(['700 000'], ['260 000', '?']), creta: ['700 000 = 260 000 + ?', '!? = 700 000 − 260 000 = 440 000'], cretaY: 250 } },

  // Balanța cu cutii la fel
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe balanță pot sta și mai multe cutii la fel, cu același număr necunoscut. Aici sunt două cutii identice și o greutate de cincizeci de mii. În dreapta sunt trei sute de mii.', s: { obiecte: balanta(['?', '?', '50 000'], ['300 000']), creta: ['? + ? + 50 000 = 300 000'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Scoatem cincizeci de mii de pe ambele talere. Cele două cutii cântăresc împreună două sute cincizeci de mii. O cutie are jumătate: o sută douăzeci și cinci de mii.', s: { obiecte: balanta(['?', '?', '50 000'], ['300 000 − 50 000'], ['st2']), creta: ['? + ? = 250 000', '!? = 250 000 : 2 = 125 000'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă erau trei cutii la fel?' },
  { c: 'B', poza: 'arata', t: 'Atunci împărțim la trei. Trei cutii la fel care cântăresc împreună trei sute de mii au fiecare câte o sută de mii.', s: { obiecte: balanta(['?', '?', '?'], ['300 000']), creta: ['? + ? + ? = 300 000', '!? = 300 000 : 3 = 100 000'], cretaY: 270 } },
  { c: 'B', q: { text: 'Balanță: ? + ? + 80 000 = 400 000. Cât cântărește o cutie?', rostit: 'Pe o balanță, două cutii la fel și o greutate de optzeci de mii cântăresc cât patru sute de mii. Cât cântărește o cutie?', var: ['160 000', '320 000', '240 000'], corect: '160 000', bine: 'Perfect! Scoatem optzeci de mii: cele două cutii au trei sute douăzeci de mii. O cutie are jumătate: o sută șaizeci de mii.', rau: 'Întâi scoatem optzeci de mii de pe ambele talere și rămân trei sute douăzeci de mii pentru două cutii. Apoi împărțim la doi: o sută șaizeci de mii.' }, s: { obiecte: balanta(['?', '?', '80 000'], ['400 000']), creta: [] } },

  // Metoda mersului invers
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, metoda mersului invers. M-am gândit la un număr. Am adunat o sută de mii, am înmulțit rezultatul cu doi și am obținut opt sute de mii. Desenăm schema: săgețile arată, în ordine, ce am făcut.', s: { obiecte: lant(['?', '?', '800 000'], ['+ 100 000', '× 2']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pornim de la rezultat și mergem înapoi, de la ultima operație la prima. Fiecare operație o înlocuim cu opusa ei. În loc de ori doi, împărțim la doi: patru sute de mii.', s: { obiecte: lant(['?', '400 000', '800 000'], ['+ 100 000', '× 2'], { inv: true, lum: [1] }), creta: ['800 000 : 2 = 400 000'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'În loc de plus o sută de mii, scădem o sută de mii: trei sute de mii. Acesta este numărul la care m-am gândit!', s: { obiecte: lant(['300 000', '400 000', '800 000'], ['+ 100 000', '× 2'], { inv: true, lum: [0] }), creta: ['800 000 : 2 = 400 000', '!400 000 − 100 000 = 300 000'], cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'Fac proba, mergând înainte: trei sute de mii plus o sută de mii fac patru sute de mii. Ori doi fac opt sute de mii. Iese!', s: { creta: ['300 000 + 100 000 = 400 000', '400 000 × 2 = 800 000 ✓'], cretaY: 220 } },
  { c: 'B', q: { text: 'Un număr − 60 000, apoi : 2, dă 150 000. Care este numărul?', rostit: 'M-am gândit la un număr. Am scăzut șaizeci de mii, apoi am împărțit la doi și am obținut o sută cincizeci de mii. Ce număr era?', var: ['360 000', '240 000', '180 000'], corect: '360 000', bine: 'Bravo! Înapoi: o sută cincizeci de mii ori doi fac trei sute de mii. Plus șaizeci de mii fac trei sute șaizeci de mii.', rau: 'Începem cu ultimul pas: în loc de împărțit la doi, înmulțim cu doi și obținem trei sute de mii. În loc de minus șaizeci de mii, adunăm: trei sute șaizeci de mii.' }, s: { obiecte: lant(['?', '?', '150 000'], ['− 60 000', ': 2']), creta: [] } },
  { c: 'B', q: { text: 'Un număr × 4, apoi + 20 000, dă 220 000. Care este numărul?', rostit: 'M-am gândit la un număr. L-am înmulțit cu patru, am adunat douăzeci de mii și am obținut două sute douăzeci de mii. Ce număr era?', var: ['50 000', '60 000', '55 000'], corect: '50 000', bine: 'Corect! Înapoi: două sute douăzeci de mii minus douăzeci de mii fac două sute de mii. Împărțit la patru: cincizeci de mii.', rau: 'Pornim de la sfârșit: scădem douăzeci de mii și rămân două sute de mii. Apoi, în loc de ori patru, împărțim la patru: cincizeci de mii.' }, s: { obiecte: lant(['?', '?', '220 000'], ['× 4', '+ 20 000']) } },

  // Necunoscutul în paranteză
  { cap: 6, c: 'B', poza: 'arata', t: 'Uneori numărul necunoscut stă într-o paranteză. Șase sute de mii minus o paranteză egal două sute de mii. Privim întâi paranteza ca pe un singur număr: ea este scăzătorul.', s: { obiecte: [], creta: ['600 000 − (? + 150 000) = 200 000'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Scăzătorul îl aflăm scăzând: șase sute de mii minus două sute de mii fac patru sute de mii. Deci paranteza valorează patru sute de mii. Acum aflăm termenul: patru sute de mii minus o sută cincizeci de mii fac două sute cincizeci de mii.', s: { creta: ['600 000 − (? + 150 000) = 200 000', '? + 150 000 = 600 000 − 200 000 = 400 000', '!? = 400 000 − 150 000 = 250 000'], cretaY: 100 } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba: două sute cincizeci de mii plus o sută cincizeci de mii fac patru sute de mii. Șase sute de mii minus patru sute de mii fac două sute de mii. Corect!', s: { creta: ['250 000 + 150 000 = 400 000', '600 000 − 400 000 = 200 000 ✓'], cretaY: 120 } },
  { c: 'B', q: { text: '(? − 45 000) + 230 000 = 500 000', rostit: 'Un număr minus patruzeci și cinci de mii, apoi plus două sute treizeci de mii, egal cinci sute de mii. Care este numărul?', var: ['315 000', '225 000', '275 000'], corect: '315 000', bine: 'Bravo! Paranteza este un termen: cinci sute de mii minus două sute treizeci de mii fac două sute șaptezeci de mii. Apoi descăzutul: două sute șaptezeci de mii plus patruzeci și cinci de mii fac trei sute cincisprezece mii.', rau: 'Întâi aflăm paranteza, care este un termen: două sute șaptezeci de mii. Ea este o diferență, deci numărul este două sute șaptezeci de mii plus patruzeci și cinci de mii: trei sute cincisprezece mii.' }, s: { creta: ['(? − 45 000) + 230 000 = 500 000'], cretaY: 150 } },
  { c: 'B', q: { text: '850 000 − (300 000 − ?) = 650 000', rostit: 'Opt sute cincizeci de mii minus paranteza, în care din trei sute de mii scădem un număr, egal șase sute cincizeci de mii. Care este numărul?', var: ['100 000', '500 000', '200 000'], corect: '100 000', bine: 'Perfect! Paranteza este scăzătorul: opt sute cincizeci de mii minus șase sute cincizeci de mii fac două sute de mii. Apoi trei sute de mii minus două sute de mii fac o sută de mii.', rau: 'Paranteza este scăzătorul și valorează două sute de mii. În paranteză lipsește tot un scăzător: trei sute de mii minus două sute de mii fac o sută de mii.' }, s: { creta: ['850 000 − (300 000 − ?) = 650 000'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: ordinea pașilor la mersul invers. Începem cu ultimul pas, nu cu primul. Aici împărțim întâi la doi și abia apoi scădem șaizeci de mii. Altfel iese alt număr, iar proba nu se potrivește.', s: { obiecte: lant(['?', '?', '400 000'], ['+ 60 000', '× 2']), creta: ['corect: întâi : 2, apoi − 60 000 → 140 000 ✔', 'greșit: întâi − 60 000, apoi : 2 → 170 000 ✘'], cretaY: 220 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: cuvintele problemei. A primit, au venit, a crescut înseamnă plus, deci la mersul invers scădem. A dat, au plecat, a cheltuit înseamnă minus, deci adunăm. Dublul înseamnă ori doi, iar jumătatea, împărțit la doi.', s: { obiecte: [], creta: ['a primit, au venit: + → înapoi −', 'a dat, a cheltuit: − → înapoi +', 'dublul: × 2 → înapoi : 2', 'jumătatea: : 2 → înapoi × 2'], cretaY: 70 } },
  { c: 'B', q: { text: 'Într-o problemă, cineva „a cheltuit 35 000 de lei”. La mersul invers, ce facem cu acest număr?', rostit: 'Într-o problemă, cineva a cheltuit treizeci și cinci de mii de lei. La mersul invers, ce facem cu acest număr?', var: ['îl adunăm', 'îl scădem'], corect: 'îl adunăm', bine: 'Corect! Banii cheltuiți au fost scăzuți, deci mergând înapoi îi adunăm la loc.', rau: 'A cheltui înseamnă minus. La mersul invers facem operația opusă, deci adunăm treizeci și cinci de mii.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană e la scăzătorul necunoscut. Unii copii adună, ca la descăzut. Dar scăzătorul este partea luată, deci e mai mic decât descăzutul. Îl aflăm prin scădere.', s: { creta: ['400 000 − ? = 150 000', 'corect: ? = 400 000 − 150 000 = 250 000 ✔', 'greșit: ? = 400 000 + 150 000 = 550 000 ✘'], cretaY: 100 } },
  { c: 'B', q: { text: '480 000 − ? = 120 000', rostit: 'Patru sute optzeci de mii minus un număr egal o sută douăzeci de mii. Care este numărul?', var: ['360 000', '600 000', '240 000'], corect: '360 000', bine: 'Bravo! Scăzătorul: patru sute optzeci de mii minus o sută douăzeci de mii fac trei sute șaizeci de mii.', rau: 'Scăzătorul este mai mic decât descăzutul și se află prin scădere: patru sute optzeci de mii minus o sută douăzeci de mii fac trei sute șaizeci de mii.' }, s: { creta: ['480 000 − ? = 120 000'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, probleme. O fabrică de sucuri avea în depozit multe sticle. A vândut jumătate din ele, apoi a produs încă optzeci de mii. Acum are în depozit două sute treizeci de mii de sticle.', s: { obiecte: [...lant(['?', '?', '230 000'], [': 2', '+ 80 000']), { k: 'suc', e: '🧃', m: 70, x: 312, y: 250 }], creta: [] } },
  { c: 'B', q: { text: 'Câte sticle avea fabrica la început?', var: ['300 000', '75 000', '620 000'], corect: '300 000', bine: 'Bravo! Înapoi: două sute treizeci de mii minus optzeci de mii fac o sută cincizeci de mii. Aceasta era jumătatea, deci dublăm: trei sute de mii de sticle.', rau: 'Pornim de la sfârșit: scădem sticlele produse și rămân o sută cincizeci de mii. Ele sunt jumătate din sticlele de la început, deci înmulțim cu doi: trei sute de mii.' } },
  { c: 'B', poza: 'bucuros', t: 'Proba: jumătate din trei sute de mii înseamnă o sută cincizeci de mii. Cu încă optzeci de mii, sunt două sute treizeci de mii. Corect!', s: { obiecte: lant(['300 000', '150 000', '230 000'], [': 2', '+ 80 000'], { lum: [0] }), creta: ['300 000 : 2 = 150 000', '150 000 + 80 000 = 230 000 ✓'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'O problemă pentru balanță. Două orașe au plantat același număr de copaci tineri. Un sat a plantat și el șaptezeci de mii. Împreună au plantat trei sute cincizeci de mii de copaci.', s: { obiecte: balanta(['?', '?', '70 000'], ['350 000']), creta: ['? + ? + 70 000 = 350 000'], cretaY: 280 } },
  { c: 'B', q: { text: 'Câți copaci a plantat fiecare oraș?', var: ['140 000', '280 000', '210 000'], corect: '140 000', bine: 'Bravo! Scoatem șaptezeci de mii: cele două orașe au plantat două sute optzeci de mii. Fiecare a plantat jumătate: o sută patruzeci de mii de copaci.', rau: 'Scădem copacii satului: trei sute cincizeci de mii minus șaptezeci de mii fac două sute optzeci de mii. Împărțim la cele două orașe: o sută patruzeci de mii.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi văd ce număr lipsește și cum se numește. Desenez balanța sau schema. La balanță scot greutăți egale, la mersul invers pornesc de la rezultat. La sfârșit fac proba.', s: { obiecte: balanta(['140 000', '140 000', '70 000'], ['350 000']), creta: ['140 000 + 140 000 + 70 000 = 350 000 ✓'], cretaY: 280 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Termenul necunoscut: din sumă scădem termenul cunoscut.', 'Descăzutul necunoscut: adunăm diferența cu scăzătorul.', 'Scăzătorul necunoscut: din descăzut scădem diferența.', 'Balanța: scoatem aceleași greutăți de pe ambele talere; cutiile la fel le împărțim.', 'Mersul invers: de la rezultat, de la ultimul pas spre primul, cu operația opusă.', 'Paranteza o privim ca pe un singur număr și o aflăm întâi.', 'La sfârșit facem mereu proba.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Necunoscut: numărul pe care îl căutăm (?, ▢ sau o literă).', 'Echilibru: ambele talere ale balanței au aceeași greutate.', 'Operații opuse: plus și minus, ori și împărțit.', 'Mers invers: drumul înapoi, de la rezultat spre început.', 'Proba: verificarea, cu numărul găsit pus la locul lui.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Numărul necunoscut se notează cu ?, cu un pătrățel sau cu o literă (a).',
    'Termenul necunoscut = suma − termenul cunoscut: ? + 150 000 = 400 000, ? = 250 000.',
    'Descăzutul necunoscut = diferența + scăzătorul: ? − 70 000 = 230 000, ? = 300 000.',
    'Scăzătorul necunoscut = descăzutul − diferența: 500 000 − ? = 320 000, ? = 180 000.',
    'Metoda balanței: scoatem aceleași greutăți de pe ambele talere; două cutii la fel → împărțim la 2.',
    'Mersul invers: pornim de la rezultat, de la ultima operație spre prima, cu operația opusă (+ ↔ −, × ↔ :).',
    'Când necunoscutul e într-o paranteză, aflăm întâi paranteza, ca pe un singur număr.',
    'Facem mereu proba: punem numărul găsit în locul lui și refacem calculul.',
  ],
  cuvinte: [
    { cuvant: 'necunoscut', sens: 'numărul pe care îl căutăm' },
    { cuvant: 'echilibru', sens: 'ambele talere ale balanței au aceeași greutate' },
    { cuvant: 'operații opuse', sens: 'operații care se desfac una pe alta: + și −, × și :' },
    { cuvant: 'mers invers', sens: 'drumul înapoi, de la rezultat spre numărul de la început' },
    { cuvant: 'proba', sens: 'verificarea rezultatului' },
  ],
  intrebari: [
    { q: 'Află numărul: 720 000 − ? = 250 000.', r: '470 000 (720 000 − 250 000)' },
    { q: 'M-am gândit la un număr, l-am dublat, am adunat 40 000 și am obținut 300 000. Ce număr era?', r: '130 000 (300 000 − 40 000 = 260 000; 260 000 : 2 = 130 000)' },
    { q: 'Pe o balanță: ? + ? + 30 000 = 250 000. Cât este o cutie?', r: '110 000 (250 000 − 30 000 = 220 000; 220 000 : 2)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vezi ce număr lipsește și cum se numește. Pe balanță scoate greutăți egale; la mersul invers pornește de la rezultat. Apoi fă proba.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('? + 455 000 = 700 000', 'Un număr plus patru sute cincizeci și cinci de mii egal șapte sute de mii. Care este numărul?', '245 000', ['255 000', '345 000'], 'Termenul necunoscut: din sumă scazi termenul cunoscut.'),
    e('? − 160 000 = 340 000', 'Un număr minus o sută șaizeci de mii egal trei sute patruzeci de mii. Care este numărul?', '500 000', ['180 000', '400 000'], 'Lipsește descăzutul: adună diferența cu scăzătorul.'),
    e('1 000 000 − ? = 625 000', 'Un milion minus un număr egal șase sute douăzeci și cinci de mii. Care este numărul?', '375 000', ['475 000', '385 000'], 'Lipsește scăzătorul: din descăzut scazi diferența.'),
    e('Care este opusa operației „× 3”?', 'Care este operația opusă înmulțirii cu trei?', ': 3', ['− 3', '+ 3'], 'Înmulțirea și împărțirea se desfac una pe alta.'),
    // mediu
    e('Balanță: ? + 50 000 + 20 000 = 50 000 + 230 000', 'Pe balanță: un număr, cincizeci de mii și douăzeci de mii cântăresc cât cincizeci de mii și două sute treizeci de mii. Care este numărul?', '210 000', ['230 000', '250 000'], 'Scoate întâi greutățile egale de pe ambele talere.'),
    e('Balanță: ? + ? + 40 000 = 300 000', 'Pe balanță: două cutii la fel și patruzeci de mii cântăresc cât trei sute de mii. Cât cântărește o cutie?', '130 000', ['260 000', '170 000'], 'Scoate patruzeci de mii de pe ambele talere, apoi împarte la doi.'),
    e('Balanță: ? + ? + ? = 270 000', 'Pe balanță: trei cutii la fel cântăresc cât două sute șaptezeci de mii. Cât cântărește o cutie?', '90 000', ['270 000', '135 000'], 'Trei cutii la fel: împarte la trei.'),
    e('Un număr + 90 000, apoi − 150 000, dă 420 000. Care este numărul?', 'M-am gândit la un număr. Am adunat nouăzeci de mii, am scăzut o sută cincizeci de mii și am obținut patru sute douăzeci de mii. Ce număr era?', '480 000', ['660 000', '360 000'], 'Pornește de la rezultat: întâi adună o sută cincizeci de mii, apoi scade nouăzeci de mii.'),
    e('Un număr : 2, apoi + 75 000, dă 300 000. Care este numărul?', 'M-am gândit la un număr, l-am împărțit la doi, am adunat șaptezeci și cinci de mii și am obținut trei sute de mii. Ce număr era?', '450 000', ['750 000', '225 000'], 'Ultimul pas se desface primul: scade, apoi înmulțește cu doi.'),
    // de gândire
    e('500 000 − (? + 100 000) = 150 000', 'Cinci sute de mii minus paranteza, în care un număr se adună cu o sută de mii, egal o sută cincizeci de mii. Care este numărul?', '250 000', ['350 000', '550 000'], 'Paranteza este scăzătorul: află-o întâi, apoi află termenul din ea.'),
    e('(? − 30 000) + 120 000 = 400 000', 'Un număr minus treizeci de mii, apoi plus o sută douăzeci de mii, egal patru sute de mii. Care este numărul?', '310 000', ['250 000', '280 000'], 'Paranteza este un termen: patru sute de mii minus o sută douăzeci de mii.'),
    e('🏟️ La pauză au plecat 12 500 de spectatori și au venit 4 000. Acum sunt 46 300. Câți erau la început?', 'Pe un stadion, la pauză au plecat douăsprezece mii cinci sute de spectatori și au venit patru mii. Acum sunt patruzeci și șase de mii trei sute. Câți spectatori erau la început?', '54 800', ['37 800', '62 800'], 'Mergi înapoi: cei veniți îi scazi, cei plecați îi aduni la loc.'),
    e('📚 O bibliotecă a dat jumătate din cărți altei școli, apoi a primit 6 000. Acum are 20 000. Câte cărți avea?', 'O bibliotecă a dat jumătate din cărțile ei altei școli, apoi a primit încă șase mii. Acum are douăzeci de mii de cărți. Câte cărți avea la început?', '28 000', ['52 000', '7 000'], 'Înapoi: scade cărțile primite, apoi dublează.'),
  ];
}
