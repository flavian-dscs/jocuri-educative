// Matematică, clasa a IV-a (varianta Completă): Aflarea numărului necunoscut cu numere până la 1 000 000: regulile după numele
// numerelor (termen, descăzut, scăzător); metoda balanței cu greutăți egale pe ambele talere (le scoatem fără calcul), cu scăzătorul
// necunoscut pus pe taler, cu două cutii la fel; metoda mersului invers cu schemă și trei operații (adunare, scădere, dublare,
// împărțire), proba mergând înainte; capcanele (ordinea pașilor, cuvintele problemei, doar greutăți egale scoase de pe balanță);
// probleme: cărțile unei edituri (jumătate), dopurile strânse de două școli (balanța). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-numar-necunoscut-complet', baza: 'cl4-numar-necunoscut', titlu: 'Aflarea numărului necunoscut: mersul invers și metoda balanței', icon: '🕵️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-numar-necunoscut'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
// regulile, după numele numărului necunoscut
const REGULI = [
  ['termen = sumă − termenul cunoscut', '#bfdbfe'],
  ['descăzut = diferență + scăzător', '#fde68a'],
  ['scăzător = descăzut − diferență', '#bbf7d0'],
].map(([w, bg], i) => ({ k: `r${i}`, w, box: true, bg, m: 26, x: 312, y: 80 + i * 80 }));
const LANT3 = ['+ 120 000', '− 85 000', '× 2'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm numere necunoscute mari, până la un milion. Folosim metoda balanței și metoda mersului invers, apoi rezolvăm probleme adevărate.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja să aflu un termen necunoscut. Ce e nou?' },
  { c: 'B', poza: 'arata', t: 'Trei lucruri: numere mai mari, greutăți pe ambele talere și lanțuri mai lungi de operații. Întâi ne amintim regulile. Fiecare număr dintr-o operație are un nume, iar numele ne spune ce calcul facem.', s: { obiecte: REGULI, creta: [] } },
  { c: 'B', q: { text: '? − 48 000 = 152 000', rostit: 'Un număr minus patruzeci și opt de mii egal o sută cincizeci și două de mii. Care este numărul?', var: ['200 000', '104 000', '190 000'], corect: '200 000', bine: 'Corect! Numărul necunoscut este descăzutul, deci adunăm diferența cu scăzătorul: o sută cincizeci și două de mii plus patruzeci și opt de mii fac două sute de mii.', rau: 'Lipsește descăzutul. Îl aflăm adunând: o sută cincizeci și două de mii plus patruzeci și opt de mii fac două sute de mii.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Metoda balanței. Pe talerul stâng: o cutie, o greutate de șaptezeci și cinci de mii și una de patruzeci de mii. Pe talerul drept: tot o greutate de șaptezeci și cinci de mii și una de trei sute de mii.', s: { obiecte: balanta(['?', '75 000', '40 000'], ['75 000', '300 000']), creta: ['? + 75 000 + 40 000 = 75 000 + 300 000'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Greutățile la fel le scoatem de pe ambele talere, fără niciun calcul. Rămân cutia și patruzeci de mii într-o parte, trei sute de mii în cealaltă. Deci cutia are trei sute de mii minus patruzeci de mii, adică două sute șaizeci de mii.', s: { obiecte: balanta(['?', '75 000', '40 000'], ['75 000', '300 000'], ['st1', 'dr0']), creta: ['? + 40 000 = 300 000', '!? = 260 000'], cretaY: 250 } },
  { c: 'B', poza: 'bucuros', t: 'Facem proba, punând în locul cutiei două sute șaizeci de mii. În stânga: două sute șaizeci de mii, plus șaptezeci și cinci de mii, plus patruzeci de mii fac trei sute șaptezeci și cinci de mii. În dreapta: tot trei sute șaptezeci și cinci de mii!', s: { obiecte: balanta(['260 000', '75 000', '40 000'], ['75 000', '300 000']), creta: ['375 000 = 375 000 ✓'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Balanța ne ajută și când lipsește scăzătorul. Din opt sute de mii s-a luat un număr și au rămas două sute cincizeci de mii. Deci opt sute de mii cântăresc cât ce a rămas plus ce s-a luat. Scoatem de pe ambele talere două sute cincizeci de mii.', s: { obiecte: balanta(['800 000'], ['250 000', '?']), creta: ['800 000 = 250 000 + ?', '!? = 800 000 − 250 000 = 550 000'], cretaY: 250 } },
  { c: 'B', q: { text: '640 000 − ? = 175 000', rostit: 'Șase sute patruzeci de mii minus un număr egal o sută șaptezeci și cinci de mii. Care este numărul?', var: ['465 000', '815 000', '475 000'], corect: '465 000', bine: 'Bravo! Șase sute patruzeci de mii cântăresc cât o sută șaptezeci și cinci de mii plus numărul. Scădem și aflăm numărul: patru sute șaizeci și cinci de mii.', rau: 'Lipsește scăzătorul, deci scădem: șase sute patruzeci de mii minus o sută șaptezeci și cinci de mii fac patru sute șaizeci și cinci de mii.' }, s: { obiecte: balanta(['640 000'], ['175 000', '?']), creta: ['640 000 − ? = 175 000'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Pe balanță pot sta și mai multe cutii la fel. Aici sunt două cutii identice și o greutate de treizeci de mii. În dreapta sunt două sute cincizeci de mii.', s: { obiecte: balanta(['?', '?', '30 000'], ['250 000']), creta: ['? + ? + 30 000 = 250 000'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Scoatem treizeci de mii de pe ambele talere. Cele două cutii cântăresc împreună două sute douăzeci de mii. O cutie are jumătate: o sută zece mii.', s: { obiecte: balanta(['?', '?', '30 000'], ['250 000 − 30 000'], ['st2']), creta: ['? + ? = 220 000', '!? = 220 000 : 2 = 110 000'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Acum, metoda mersului invers. M-am gândit la un număr. Am adunat o sută douăzeci de mii, am scăzut optzeci și cinci de mii, apoi am dublat rezultatul și am obținut patru sute șaptezeci de mii. Desenăm schema.', s: { obiecte: lant(['?', '?', '?', '470 000'], LANT3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pornim de la rezultat și facem operațiile opuse, de la ultima la prima. Împărțim la doi, adunăm optzeci și cinci de mii, apoi scădem o sută douăzeci de mii. Numărul era două sute de mii.', s: { obiecte: lant(['200 000', '320 000', '235 000', '470 000'], LANT3, { inv: true, lum: [0] }), creta: ['470 000 : 2 = 235 000', '235 000 + 85 000 = 320 000', '!320 000 − 120 000 = 200 000'], cretaY: 200 } },
  { c: 'C', poza: 'gandeste', t: 'Fac proba, mergând înainte: două sute de mii plus o sută douăzeci de mii fac trei sute douăzeci de mii. Minus optzeci și cinci de mii fac două sute treizeci și cinci de mii. Dublat, patru sute șaptezeci de mii!', s: { creta: ['200 000 + 120 000 = 320 000', '320 000 − 85 000 = 235 000', '235 000 × 2 = 470 000 ✓'], cretaY: 200 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. M-am gândit la un număr. L-am împărțit la trei, am adăugat cincizeci de mii și am obținut o sută cincizeci de mii.', s: { obiecte: lant(['?', '?', '150 000'], [': 3', '+ 50 000']), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pornesc de la sfârșit. O sută cincizeci de mii minus cincizeci de mii fac o sută de mii. Apoi, în loc de împărțire, fac înmulțire: o sută de mii ori trei fac trei sute de mii!', s: { obiecte: lant(['300 000', '100 000', '150 000'], [': 3', '+ 50 000'], { inv: true, lum: [0] }), creta: ['150 000 − 50 000 = 100 000', '!100 000 × 3 = 300 000'], cretaY: 210 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Proba: trei sute de mii împărțit la trei fac o sută de mii, iar cu încă cincizeci de mii avem o sută cincizeci de mii. Acum rezolvă {singur} următoarele două.', s: { creta: ['300 000 : 3 = 100 000', '100 000 + 50 000 = 150 000 ✓'], cretaY: 210 } },
  { c: 'B', q: { text: 'Un număr − 70 000, apoi × 2, dă 500 000. Care este numărul?', rostit: 'M-am gândit la un număr. Am scăzut șaptezeci de mii, apoi am dublat rezultatul și am obținut cinci sute de mii. Ce număr era?', var: ['320 000', '285 000', '430 000'], corect: '320 000', bine: 'Bravo! Înapoi: cinci sute de mii împărțit la doi fac două sute cincizeci de mii. Plus șaptezeci de mii fac trei sute douăzeci de mii.', rau: 'Începem cu ultimul pas: în loc de dublare, împărțim la doi și obținem două sute cincizeci de mii. În loc de minus șaptezeci de mii, adunăm: trei sute douăzeci de mii.' }, s: { obiecte: lant(['?', '?', '500 000'], ['− 70 000', '× 2']), creta: [] } },
  { c: 'B', q: { text: '? + ? + 60 000 = 400 000. Cât cântărește o cutie?', rostit: 'Pe o balanță, două cutii la fel și o greutate de șaizeci de mii cântăresc cât patru sute de mii. Cât cântărește o cutie?', var: ['170 000', '340 000', '230 000'], corect: '170 000', bine: 'Perfect! Scoatem șaizeci de mii: cele două cutii au trei sute patruzeci de mii. O cutie are jumătate: o sută șaptezeci de mii.', rau: 'Întâi scoatem șaizeci de mii de pe ambele talere și rămân trei sute patruzeci de mii pentru două cutii. Apoi împărțim la doi: o sută șaptezeci de mii.' }, s: { obiecte: balanta(['?', '?', '60 000'], ['400 000']), creta: ['? + ? + 60 000 = 400 000'], cretaY: 280 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ordinea. La mersul invers începem cu ultimul pas. Aici trebuie întâi să împărțim la doi și abia apoi să scădem cincizeci de mii. Dacă începem cu primul pas, iese alt număr, iar proba nu se mai potrivește.', s: { obiecte: lant(['?', '?', '300 000'], ['+ 50 000', '× 2']), creta: ['corect: întâi : 2, apoi − 50 000 → 100 000 ✔', 'greșit: întâi − 50 000, apoi : 2 → 125 000 ✘'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvintele problemei. Au venit sau a primit înseamnă plus, deci la mersul invers scădem. Au plecat sau a cheltuit înseamnă minus, deci adunăm. Dublul înseamnă ori doi, iar jumătatea, împărțit la doi.', s: { obiecte: [], creta: ['au venit, a primit: + → înapoi −', 'au plecat, a cheltuit: − → înapoi +', 'dublul: × 2 → înapoi : 2', 'jumătatea: : 2 → înapoi × 2'], cretaY: 70 } },
  { c: 'B', q: { text: 'La pauză au plecat 35 000 de spectatori. La mersul invers, ce facem cu acest număr?', rostit: 'La pauză au plecat treizeci și cinci de mii de spectatori. La mersul invers, ce facem cu acest număr?', var: ['adunăm', 'scădem'], corect: 'adunăm', bine: 'Corect! Spectatorii plecați au fost scăzuți, deci mergând înapoi îi adunăm la loc.', rau: 'Plecarea înseamnă minus. La mersul invers facem operația opusă, deci adunăm treizeci și cinci de mii.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e la balanță. Putem scoate de pe talere doar greutăți egale. Dacă luăm patruzeci de mii dintr-o parte și treizeci de mii din cealaltă, balanța se dezechilibrează, iar rezultatul iese greșit.', s: { obiecte: balanta(['?', '40 000'], ['340 000']), creta: ['scoatem 40 000 din ambele părți', '!? = 340 000 − 40 000 = 300 000'], cretaY: 250 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, probleme adevărate. O editură avea în depozit multe cărți. A trimis la librării jumătate din ele, apoi a tipărit încă șaizeci de mii. Acum are în depozit două sute de mii de cărți.', s: { obiecte: [...lant(['?', '?', '200 000'], [': 2', '+ 60 000']), { k: 'carti', e: '📚', m: 70, x: 312, y: 250 }], creta: [] } },
  { c: 'B', q: { text: 'Câte cărți avea editura la început?', rostit: null, var: ['280 000', '70 000', '520 000'], corect: '280 000', bine: 'Bravo! Înapoi: două sute de mii minus șaizeci de mii fac o sută patruzeci de mii. Aceasta era jumătatea, deci dublăm: două sute optzeci de mii de cărți.', rau: 'Pornim de la sfârșit: scădem cărțile tipărite și rămân o sută patruzeci de mii. Ele sunt jumătate din cărțile de la început, deci înmulțim cu doi: două sute optzeci de mii.' } },
  { c: 'B', poza: 'bucuros', t: 'Proba: jumătate din două sute optzeci de mii înseamnă o sută patruzeci de mii. Cu încă șaizeci de mii, sunt două sute de mii. Corect!', s: { obiecte: lant(['280 000', '140 000', '200 000'], [': 2', '+ 60 000'], { lum: [0] }), creta: ['280 000 : 2 = 140 000', '140 000 + 60 000 = 200 000 ✓'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'O problemă pentru balanță. Două școli au strâns același număr de dopuri de plastic, pentru reciclare. Împreună cu cele nouăzeci de mii de dopuri strânse de o grădiniță, s-au adunat cinci sute de mii.', s: { obiecte: balanta(['?', '?', '90 000'], ['500 000']), creta: ['? + ? + 90 000 = 500 000'], cretaY: 280 } },
  { c: 'B', q: { text: 'Câte dopuri a strâns fiecare școală?', rostit: null, var: ['205 000', '410 000', '295 000'], corect: '205 000', bine: 'Bravo! Scoatem nouăzeci de mii: cele două școli au strâns patru sute zece mii. Fiecare a strâns jumătate: două sute cinci mii de dopuri.', rau: 'Scădem dopurile grădiniței: cinci sute de mii minus nouăzeci de mii fac patru sute zece mii. Împărțim la cele două școli: două sute cinci mii.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi desenez balanța sau schema. La balanță scot greutăți egale, la mersul invers pornesc de la rezultat cu operațiile opuse. La sfârșit fac proba.', s: { obiecte: balanta(['205 000', '205 000', '90 000'], ['500 000']), creta: ['205 000 + 205 000 + 90 000 = 500 000 ✓'], cretaY: 280 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte metodele detectivului de numere mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda balanței și mersul invers', randuri: ['Balanța: scoatem aceleași greutăți de pe ambele talere.', 'Lipsește scăzătorul: din descăzut scădem diferența.', 'Mersul invers: de la rezultat, de la ultimul pas spre primul.', 'Operația opusă: plus și minus, ori și împărțit.', 'Proba: punem numărul găsit și refacem calculul înainte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vezi ce număr lipsește și cum se numește. Pe balanță scoate greutăți egale; la mersul invers pornește de la rezultat. Apoi fă proba.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('? + 455 000 = 700 000', 'Un număr plus patru sute cincizeci și cinci de mii egal șapte sute de mii. Care este numărul?', '245 000', ['255 000', '345 000'], 'Termenul necunoscut: din sumă scazi termenul cunoscut.'),
    b('? − 160 000 = 340 000', 'Un număr minus o sută șaizeci de mii egal trei sute patruzeci de mii. Care este numărul?', '500 000', ['180 000', '400 000'], 'Lipsește descăzutul: adună diferența cu scăzătorul.'),
    b('1 000 000 − ? = 625 000', 'Un milion minus un număr egal șase sute douăzeci și cinci de mii. Care este numărul?', '375 000', ['475 000', '385 000'], 'Lipsește scăzătorul: din descăzut scazi diferența.'),
    // mediu
    e('Balanță: ? + 50 000 + 20 000 = 50 000 + 230 000', 'Pe balanță: un număr, cincizeci de mii și douăzeci de mii cântăresc cât cincizeci de mii și două sute treizeci de mii. Care este numărul?', '210 000', ['230 000', '250 000'], 'Scoate întâi greutățile egale de pe ambele talere.'),
    e('Balanță: ? + ? + 40 000 = 300 000', 'Pe balanță: două cutii la fel și patruzeci de mii cântăresc cât trei sute de mii. Cât cântărește o cutie?', '130 000', ['260 000', '170 000'], 'Scoate patruzeci de mii de pe ambele talere, apoi împarte la doi.'),
    e('Un număr + 90 000, apoi − 150 000, dă 420 000. Care este numărul?', 'M-am gândit la un număr. Am adunat nouăzeci de mii, am scăzut o sută cincizeci de mii și am obținut patru sute douăzeci de mii. Ce număr era?', '480 000', ['660 000', '360 000'], 'Pornește de la rezultat: întâi adună o sută cincizeci de mii, apoi scade nouăzeci de mii.'),
    // de gândire
    e('Un număr : 2, apoi + 75 000, dă 300 000. Care este numărul?', 'M-am gândit la un număr, l-am împărțit la doi, am adunat șaptezeci și cinci de mii și am obținut trei sute de mii. Ce număr era?', '450 000', ['750 000', '225 000'], 'Ultimul pas se desface primul: scade, apoi înmulțește cu doi.'),
    e('🏟️ La pauză au plecat 12 500 de spectatori și au venit 4 000. Acum sunt 46 300. Câți erau la început?', 'Pe un stadion, la pauză au plecat douăsprezece mii cinci sute de spectatori și au venit patru mii. Acum sunt patruzeci și șase de mii trei sute. Câți spectatori erau la început?', '54 800', ['37 800', '62 800'], 'Mergi înapoi: cei veniți îi scazi, cei plecați îi aduni la loc.'),
  ];
}
