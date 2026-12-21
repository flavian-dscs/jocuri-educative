// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre adunarea și scăderea fracțiilor cu același numitor –
// ce știm deja (fracții subunitare, echiunitare, supraunitare; termenii, suma, descăzutul, scăzătorul, diferența la numere);
// adunarea (bucăți de același fel se numără, regula, schimbarea ordinii termenilor, suma supraunitară pe două benzi); scăderea
// (regula, scăderea din întreg scris ca fracție, descăzutul cel puțin cât scăzătorul); proba adunării și a scăderii; o fracție
// scrisă ca sumă sau ca diferență de fracții cu același numitor (desen), termenul, scăzătorul și descăzutul necunoscut; mai
// multe operații; capcane (adunăm numitorii, numitori diferiți); aplicații cu sutimi (grădina) și o problemă în doi pași.
// Programa: „adunarea și scăderea fracțiilor cu același numitor; intuirea echivalenței unei fracții cu o sumă sau cu o
// diferență de fracții cu același numitor, cu ajutorul unor reprezentări grafice”. Variantele De bază și Completă:
// cl4-adunare-scadere-fractii(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-adunare-scadere-fractii-integral', baza: 'cl4-adunare-scadere-fractii', titlu: 'Adunarea și scăderea fracțiilor cu același numitor', icon: '🍫', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-adunare-scadere-fractii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Adunarea fracțiilor', 'Scăderea fracțiilor', 'Proba', 'Sumă și diferență de fracții', 'Mai multe operații', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// o bandă cu `n` părți egale; `culori[i]` = culoarea părții i (lipsă = goală, X = parte luată, tăiată)
const GOL = '#78350f', X = 'X';
const banda = (n, culori, W) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 40">${Array.from({ length: n }, (_, i) => {
  const x = (i * W) / n + 1, w = W / n - 2, c = culori[i];
  const rect = `<rect x="${x}" y="2" width="${w}" height="36" rx="3" fill="${c === X ? '#fca5a5' : c || GOL}" stroke="#fef3c7" stroke-width="2"/>`;
  return c === X ? `${rect}<path d="M${x + 5},9 L${x + w - 5},31 M${x + w - 5},9 L${x + 5},31" stroke="#b91c1c" stroke-width="3"/>` : rect;
}).join('')}</svg>`)}`;
// un pătrat cu 10 × 10 pătrățele; `grupe` = [[câte, culoare], …], colorate rând cu rând
const sute = (grupe) => {
  const culori = grupe.flatMap(([n, c]) => Array(n).fill(c));
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${Array.from({ length: 100 }, (_, i) => `<rect x="${(i % 10) * 20 + 1}" y="${Math.floor(i / 10) * 20 + 1}" width="18" height="18" rx="2" fill="${culori[i] || GOL}" stroke="#fef3c7" stroke-width="1"/>`).join('')}</svg>`)}`;
};
const B = '#60a5fa', R = '#f97316', V = '#22c55e', G = '#fde047';
const de = (c, cate) => Array(cate).fill(c);
const ob = (k, n, culori, x, y, W = 300, alt = {}) => ({ k, img: banda(n, culori, W), m: W, h: 40, x, y, ...alt });
const eticheta = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: '#fde68a', m: 24, x, y, ...alt });
const mic = (k, w, x, y, bg = '#fde68a') => eticheta(k, w, x, y, { bg, m: 20 });

// recapitularea: cele trei feluri de fracții
const FELURI = [
  mic('f1', 'subunitară: 3/5', 130, 70, '#bfdbfe'), ob('r1', 5, de(B, 3), 420, 70, 250),
  mic('f2', 'echiunitară: 5/5', 130, 150, '#bbf7d0'), ob('r2', 5, de(B, 5), 420, 150, 250),
  mic('f3', 'supraunitară: 7/5', 130, 255, '#fed7aa'), ob('r3', 5, de(B, 5), 420, 230, 250), ob('r4', 5, de(B, 2), 420, 280, 250),
];
const CIOC = [{ k: 'em', e: '🍫', m: 60, x: 70, y: 100 }];
const GRADINA = [{ k: 'gr', img: sute([[45, R], [30, B]]), m: 210, h: 210, x: 140, y: 135 }, mic('g1', 'roșii: 45/100', 430, 60, '#fed7aa'), mic('g2', 'cartofi: 30/100', 430, 120, '#bfdbfe'), mic('g3', 'flori: ?', 430, 180)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre adunarea și scăderea fracțiilor cu același numitor: regula, termenii, proba, numărul necunoscut și probleme din viață.', s: { obiecte: [{ k: 'em', e: '🍫', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum aduni două fracții? Aduni și sus, și jos?' },
  { c: 'B', poza: 'arata', t: 'Vom vedea. Un indiciu: trei mere și patru mere fac șapte mere. La fel, trei zecimi și patru zecimi fac șapte zecimi. Bucățile de același fel se adună ca obiectele.', s: { obiecte: [], creta: ['3 mere + 4 mere = 7 mere', '3 zecimi + 4 zecimi = 7 zecimi'], cretaY: 130 } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim felurile fracțiilor. Când numărătorul este mai mic decât numitorul, fracția este subunitară. Când sunt egali, este echiunitară, adică un întreg. Când numărătorul este mai mare, fracția este supraunitară.', s: { obiecte: FELURI, creta: [] } },
  { c: 'B', q: { text: 'Ce fel de fracție este 8/8?', rostit: 'Ce fel de fracție este opt optimi?', var: ['echiunitară', 'subunitară', 'supraunitară'], corect: 'echiunitară', bine: 'Bravo! Numărătorul este egal cu numitorul: opt optimi înseamnă un întreg.', rau: 'Sus și jos este același număr, opt. Fracția este echiunitară, adică un întreg.' } },
  { c: 'B', poza: 'arata', t: 'Ne amintim și numele de la numere. La adunare, numerele adunate sunt termenii, iar rezultatul este suma. La scădere, primul număr este descăzutul, al doilea scăzătorul, iar rezultatul este diferența.', s: { obiecte: [], creta: ['12 + 6 = 18', 'termen + termen = sumă', '25 − 7 = 18', 'descăzut − scăzător = diferență'], cretaY: 80 } },
  { c: 'B', q: { text: 'În 25 − 7 = 18, numărul 7 este…', rostit: 'În scăderea douăzeci și cinci minus șapte egal optsprezece, ce este numărul șapte?', var: ['scăzătorul', 'descăzutul', 'diferența'], corect: 'scăzătorul', bine: 'Corect! Scăzătorul este numărul pe care îl scădem.', rau: 'Primul număr, douăzeci și cinci, este descăzutul. Numărul pe care îl scădem, șapte, este scăzătorul.' } },

  // Adunarea fracțiilor
  { cap: 2, c: 'B', poza: 'arata', t: 'O ciocolată are zece pătrățele egale. Ionuț mănâncă trei zecimi din ea, iar Ilinca patru zecimi. Ce parte din ciocolată au mâncat împreună?', s: { obiecte: [...CIOC, ob('b10', 10, [R, R, R, B, B, B, B], 350, 100, 400), mic('e1', 'Ionuț: 3/10', 230, 170, '#fed7aa'), mic('e2', 'Ilinca: 4/10', 450, 170, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Bucățile sunt toate zecimi, deci le numărăm. Trei plus patru fac șapte. Împreună au mâncat șapte zecimi. Bucățile nu și-au schimbat mărimea, așa că numitorul a rămas zece.', s: { creta: ['3/10 + 4/10 = 7/10'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Regula: ca să adunăm fracții cu același numitor, adunăm numărătorii, iar numitorul rămâne același. Fracțiile adunate sunt termenii, iar rezultatul este suma.', s: { creta: ['3/10 + 4/10 = 7/10', 'termen + termen = sumă', '!adunăm numărătorii, numitorul rămâne'], cretaY: 240 } },
  { c: 'B', q: { text: '2/9 + 5/9 = ?', rostit: 'Cât fac două noimi plus cinci noimi?', var: ['7/9', '7/18', '10/9'], corect: '7/9', bine: 'Bravo! Doi plus cinci fac șapte, iar numitorul rămâne nouă: șapte noimi.', rau: 'Adunăm doar numărătorii: doi plus cinci fac șapte. Numitorul rămâne nouă: șapte noimi.' }, s: { obiecte: [ob('b9', 9, [B, B, R, R, R, R, R], 312, 120, 360)], creta: ['2/9 + 5/9 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Ca la numere, putem schimba ordinea termenilor și suma rămâne aceeași. Trei zecimi plus patru zecimi fac cât patru zecimi plus trei zecimi.', s: { obiecte: [], creta: ['3/10 + 4/10 = 7/10', '4/10 + 3/10 = 7/10'], cretaY: 140 } },
  { c: 'C', poza: 'gandeste', t: 'Cinci șesimi plus patru șesimi fac nouă șesimi. Dar numărătorul a trecut de numitor!', s: { obiecte: [ob('b6a', 6, de(B, 5), 312, 80, 300), ob('b6b', 6, de(R, 4), 312, 140, 300)], creta: ['5/6 + 4/6 = 9/6'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Nu e nicio greșeală: suma este o fracție supraunitară. Mutăm o bucată portocalie și umplem prima bandă: șase șesimi, adică un întreg. Pe a doua bandă rămân trei șesimi.', s: { obiecte: [ob('b6a', 6, [B, B, B, B, B, R], 312, 80, 300), ob('b6b', 6, de(R, 3), 312, 140, 300), mic('e1', '6/6 = 1', 545, 80), mic('e2', '3/6', 545, 140)], creta: ['5/6 + 4/6 = 9/6', '9/6 = 6/6 + 3/6'], cretaY: 230 } },
  { c: 'B', q: { text: '3/4 + 3/4 = ?', rostit: 'Cât fac trei pătrimi plus trei pătrimi?', var: ['6/4', '6/8', '3/4'], corect: '6/4', bine: 'Corect! Șase pătrimi: un întreg și încă două pătrimi. O fracție supraunitară.', rau: 'Adunăm numărătorii: trei plus trei fac șase. Numitorul rămâne patru: șase pătrimi.' }, s: { obiecte: [ob('b4a', 4, de(B, 3), 312, 80, 260), ob('b4b', 4, de(R, 3), 312, 140, 260)], creta: ['3/4 + 3/4 = ?'], cretaY: 230 } },

  // Scăderea fracțiilor
  { cap: 3, c: 'B', poza: 'arata', t: 'Înapoi la ciocolată. Întreagă, ea înseamnă zece zecimi. Copiii au mâncat șapte zecimi. Ce parte a rămas? Scădem doar numărătorii: zece minus șapte fac trei. Au rămas trei zecimi.', s: { obiecte: [...CIOC, ob('b10', 10, [...de(X, 7), V, V, V], 350, 100, 400)], creta: ['10/10 − 7/10 = 3/10'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Regula: ca să scădem fracții cu același numitor, scădem numărătorii, iar numitorul rămâne același. Prima fracție este descăzutul, a doua scăzătorul, iar rezultatul este diferența.', s: { creta: ['10/10 − 7/10 = 3/10', 'descăzut − scăzător = diferență', '!scădem numărătorii, numitorul rămâne'], cretaY: 220 } },
  { c: 'B', q: { text: '7/8 − 2/8 = ?', rostit: 'Cât fac șapte optimi minus două optimi?', var: ['5/8', '5/16', '9/8'], corect: '5/8', bine: 'Bravo! Șapte minus doi fac cinci, iar numitorul rămâne opt.', rau: 'Scădem doar numărătorii: șapte minus doi fac cinci. Numitorul nu se scade: rămâne opt.' }, s: { obiecte: [ob('b8', 8, [...de(B, 5), X, X], 312, 120, 360)], creta: ['7/8 − 2/8 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Când scădem dintr-un întreg, îl scriem întâi ca fracție cu același numitor. La cincimi, unu înseamnă cinci cincimi. Abia apoi scădem numărătorii.', s: { obiecte: [eticheta('e1', '1 întreg = 5/5', 312, 60, { m: 26 }), ob('b5', 5, [...de(V, 2), X, X, X], 312, 130, 350)], creta: ['1 − 3/5 = 5/5 − 3/5 = 2/5'], cretaY: 220 } },
  { c: 'B', q: { text: '1 − 3/8 = ?', rostit: 'Cât face unu minus trei optimi?', var: ['5/8', '2/8', '3/8'], corect: '5/8', bine: 'Corect! Unu înseamnă opt optimi. Opt minus trei fac cinci: cinci optimi.', rau: 'Scriem unu ca opt optimi. Apoi opt minus trei fac cinci: cinci optimi.' }, s: { obiecte: [ob('b8', 8, de(V, 8), 312, 120, 360)], creta: ['1 − 3/8 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'gandeste', t: 'Atenție: descăzutul trebuie să fie cel puțin cât scăzătorul. Din trei optimi nu putem lua cinci optimi, la fel cum din trei mere nu putem lua cinci.', s: { obiecte: [ob('b8', 8, de(B, 3), 312, 120, 360)], creta: ['3/8 − 5/8 → nu se poate'], cretaY: 220 } },
  { c: 'B', q: { text: 'Care scădere NU se poate face?', rostit: 'Care dintre scăderi nu se poate face: patru noimi minus șapte noimi, șapte noimi minus patru noimi sau nouă noimi minus nouă noimi?', var: ['4/9 − 7/9', '7/9 − 4/9', '9/9 − 9/9'], corect: '4/9 − 7/9', bine: 'Bravo! Din patru noimi nu putem lua șapte noimi. Nouă noimi minus nouă noimi se poate: rezultatul este zero.', rau: 'Descăzutul trebuie să fie cel puțin cât scăzătorul. La patru noimi minus șapte noimi, scăzătorul este mai mare.' }, s: { creta: [] } },

  // Proba
  { cap: 4, c: 'B', poza: 'arata', t: 'Cum verificăm? Proba adunării se face prin scădere: suma minus un termen dă celălalt termen. Proba scăderii se face prin adunare: diferența plus scăzătorul dă descăzutul.', s: { obiecte: [], creta: ['3/10 + 4/10 = 7/10   proba: 7/10 − 4/10 = 3/10', '10/10 − 7/10 = 3/10   proba: 3/10 + 7/10 = 10/10'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'Fac proba la cinci șesimi plus patru șesimi, care dădea nouă șesimi. Nouă șesimi minus patru șesimi fac cinci șesimi, chiar primul termen!', s: { creta: ['5/6 + 4/6 = 9/6', 'proba: 9/6 − 4/6 = 5/6 ✓'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care este proba pentru 7/9 − 4/9 = 3/9?', rostit: 'Care este proba pentru scăderea șapte noimi minus patru noimi egal trei noimi?', var: ['3/9 + 4/9 = 7/9', '7/9 + 4/9 = 11/9', '3/9 − 4/9'], corect: '3/9 + 4/9 = 7/9', bine: 'Corect! Diferența plus scăzătorul dă descăzutul: trei noimi plus patru noimi fac șapte noimi.', rau: 'Proba scăderii se face prin adunare: diferența, trei noimi, plus scăzătorul, patru noimi, trebuie să dea șapte noimi.' }, s: { creta: ['7/9 − 4/9 = 3/9'], cretaY: 150 } },

  // Sumă și diferență de fracții
  { cap: 5, c: 'B', poza: 'arata', t: 'O fracție se poate scrie ca sumă de fracții cu același numitor. Pe bandă, șase optimi înseamnă două optimi albastre plus patru optimi portocalii, sau cinci optimi plus o optime. Și ca diferență: un întreg, adică opt optimi, minus două optimi.', s: { obiecte: [ob('b8', 8, [B, B, R, R, R, R], 312, 90, 360)], creta: ['6/8 = 2/8 + 4/8', '6/8 = 5/8 + 1/8', '6/8 = 8/8 − 2/8'], cretaY: 170 } },
  { c: 'B', q: { text: '7/9 = 4/9 + ?', rostit: 'Șapte noimi este egal cu patru noimi plus cât?', var: ['3/9', '11/9', '3/18'], corect: '3/9', bine: 'Bravo! Patru plus trei fac șapte, deci lipsesc trei noimi.', rau: 'Ne întrebăm: patru plus cât fac șapte? Trei. Deci trei noimi.' }, s: { obiecte: [ob('b9', 9, [B, B, B, B, R, R, R], 312, 120, 360)], creta: ['7/9 = 4/9 + ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Când lipsește un termen, îl aflăm ca la numere. Un termen necunoscut îl aflăm prin scădere: suma minus termenul cunoscut. Ce fracție adunată cu trei optimi dă șapte optimi? Patru optimi.', s: { obiecte: [ob('b8', 8, [G, G, G, G, B, B, B], 312, 120, 360)], creta: ['? + 3/8 = 7/8', '? = 7/8 − 3/8 = 4/8'], cretaY: 220 } },
  { c: 'B', q: { text: '9/10 − ? = 2/10', rostit: 'Nouă zecimi minus cât egal două zecimi?', var: ['7/10', '11/10', '2/10'], corect: '7/10', bine: 'Bravo! Scăzătorul îl aflăm scăzând: nouă zecimi minus două zecimi fac șapte zecimi.', rau: 'Scăzătorul necunoscut se află prin scădere: descăzutul minus diferența. Nouă minus doi fac șapte: șapte zecimi.' }, s: { obiecte: [ob('b10', 10, de(V, 9), 312, 120, 400)], creta: ['9/10 − ? = 2/10'], cretaY: 220 } },
  { c: 'B', q: { text: '? − 2/5 = 1/5', rostit: 'Cât minus două cincimi egal o cincime?', var: ['3/5', '1/5', '2/5'], corect: '3/5', bine: 'Corect! Descăzutul îl aflăm prin adunare: o cincime plus două cincimi fac trei cincimi.', rau: 'Descăzutul necunoscut se află prin adunare: diferența plus scăzătorul. Unu plus doi fac trei: trei cincimi.' }, s: { obiecte: [], creta: ['? − 2/5 = 1/5'], cretaY: 150 } },

  // Mai multe operații
  { cap: 6, c: 'B', poza: 'arata', t: 'Putem avea adunări și scăderi în același exercițiu. Le facem pe rând, de la stânga la dreapta, cu numărătorii: doi plus cinci fac șapte, iar șapte minus trei fac patru. Rezultatul este patru noimi.', s: { obiecte: [ob('b9', 9, [B, B, R, R, X, X, X], 312, 120, 360)], creta: ['2/9 + 5/9 − 3/9 = 4/9', 'numărătorii: 2 + 5 − 3 = 4'], cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă încep cu o fracție supraunitară? Unsprezece șeptimi minus cinci șeptimi?', s: { obiecte: [ob('b7a', 7, de(V, 7), 312, 80, 350), ob('b7b', 7, de(V, 4), 312, 140, 350)], creta: ['11/7 − 5/7 = ?'], cretaY: 240 } },
  { c: 'B', q: { text: '11/7 − 5/7 = ?', rostit: 'Cât fac unsprezece șeptimi minus cinci șeptimi?', var: ['6/7', '6/14', '16/7'], corect: '6/7', bine: 'Bravo! Unsprezece minus cinci fac șase: șase șeptimi, o fracție subunitară.', rau: 'Regula e aceeași: scădem numărătorii, unsprezece minus cinci fac șase. Numitorul rămâne șapte.' } },
  { c: 'B', q: { text: '3/10 + 4/10 + 2/10 = ?', rostit: 'Cât fac trei zecimi plus patru zecimi plus două zecimi?', var: ['9/10', '9/30', '7/10'], corect: '9/10', bine: 'Corect! Trei plus patru plus doi fac nouă: nouă zecimi.', rau: 'Adunăm toți numărătorii: trei, patru și doi fac nouă. Numitorul rămâne zece.' }, s: { obiecte: [ob('b10', 10, [...de(B, 3), ...de(R, 4), ...de(G, 2)], 312, 120, 400)], creta: ['3/10 + 4/10 + 2/10 = ?'], cretaY: 220 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: adunăm și numitorii. Dan a scris că trei șeptimi plus două șeptimi fac cinci paisprezecimi. Privește benzile: cinci paisprezecimi este mult mai puțin decât cinci șeptimi.', s: { obiecte: [ob('b7', 7, [B, B, B, R, R], 280, 90, 350), mic('e1', '5/7', 530, 90), ob('b14', 14, de(B, 5), 280, 170, 350), mic('e2', '5/14', 530, 170, '#fecaca')], creta: ['Dan: 3/7 + 2/7 = 5/14'], cretaY: 250 } },
  { c: 'B', q: { text: 'Dan: 3/7 + 2/7 = 5/14. Are dreptate?', rostit: 'Dan a scris că trei șeptimi plus două șeptimi fac cinci paisprezecimi. Are dreptate?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Bucățile rămân șeptimi, deci numitorul rămâne șapte: cinci șeptimi.', rau: 'Când adunăm bucăți de aceeași mărime, mărimea lor nu se schimbă. Numitorul rămâne șapte: cinci șeptimi.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: numitori diferiți. O doime și o treime sunt bucăți de mărimi diferite, deci nu le putem aduna doar numărând bucățile. Regula noastră merge numai când numitorul este același.', s: { obiecte: [ob('h2', 2, [B], 312, 90, 300), mic('e1', '1/2', 520, 90), ob('h3', 3, [R], 312, 160, 300), mic('e2', '1/3', 520, 160), mic('e3', 'bucăți de mărimi diferite', 312, 235, '#fecaca')], creta: [] } },
  { c: 'B', q: { text: 'Care adunare se poate face cu regula învățată azi?', rostit: 'Care adunare se poate face cu regula învățată azi: două șeptimi plus trei șeptimi, o doime plus o treime sau o pătrime plus o cincime?', var: ['2/7 + 3/7', '1/2 + 1/3', '1/4 + 1/5'], corect: '2/7 + 3/7', bine: 'Bravo! Doar două șeptimi și trei șeptimi au același numitor. Suma este cinci șeptimi.', rau: 'Regula merge doar la același numitor. Numai două șeptimi și trei șeptimi au numitorul la fel.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Fracțiile cu numitorul o sută apar des. Grădina școlii are o sută de pătrate egale. Roșiile ocupă patruzeci și cinci de sutimi, iar cartofii treizeci de sutimi. Împreună ocupă șaptezeci și cinci de sutimi.', s: { obiecte: GRADINA, creta: ['45/100 + 30/100 = 75/100'], cretaY: 280 } },
  { c: 'B', q: { text: '🌷 Ce parte din grădină rămâne pentru flori?', rostit: 'Restul grădinii este pentru flori. Ce parte din grădină rămâne pentru flori?', var: ['25/100', '75/100', '35/100'], corect: '25/100', bine: 'Corect! Toată grădina înseamnă o sută de sutimi. O sută minus șaptezeci și cinci fac douăzeci și cinci de sutimi.', rau: 'Întreaga grădină este o sută de sutimi. Scădem cele șaptezeci și cinci de sutimi ocupate: rămân douăzeci și cinci de sutimi.' }, s: { creta: ['45/100 + 30/100 = 75/100', '100/100 − 75/100 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă în doi pași. Mara are de parcurs cu bicicleta un traseu. Sâmbătă parcurge trei zecimi din traseu, iar duminică cu două zecimi mai mult decât sâmbătă. Ce parte din traseu a parcurs în cele două zile?', s: { obiecte: [{ k: 'em', e: '🚲', m: 60, x: 70, y: 100 }, ob('b10', 10, de(B, 3), 350, 100, 400), mic('e1', 'sâmbătă: 3/10', 230, 170, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi aflăm cât a parcurs duminică: trei zecimi plus două zecimi fac cinci zecimi. Apoi adunăm cele două zile: trei zecimi plus cinci zecimi fac opt zecimi.', s: { obiecte: [{ k: 'em', e: '🚲', m: 60, x: 70, y: 100 }, ob('b10', 10, [...de(B, 3), ...de(R, 5)], 350, 100, 400), mic('e1', 'sâmbătă: 3/10', 230, 170, '#bfdbfe'), mic('e2', 'duminică: 5/10', 450, 170, '#fed7aa')], creta: ['duminică: 3/10 + 2/10 = 5/10', 'în total: 3/10 + 5/10 = 8/10'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ce parte din traseu mai are Mara de parcurs?', rostit: 'Mara a parcurs opt zecimi din traseu. Ce parte mai are de parcurs?', var: ['2/10', '8/10', '3/10'], corect: '2/10', bine: 'Bravo! Tot traseul înseamnă zece zecimi. Zece minus opt fac doi: două zecimi.', rau: 'Tot traseul este zece zecimi. Scădem cele opt zecimi parcurse: rămân două zecimi.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Adun sau scad numărătorii, iar numitorul rămâne. Când scad din unu, îl scriu întâi ca fracție. Și fac proba cu operația inversă.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['La același numitor, adunăm numărătorii; numitorul rămâne același.', 'La scădere, scădem numărătorii; numitorul rămâne același.', 'Termen plus termen dă suma; descăzut minus scăzător dă diferența.', 'Unu îl scriem ca fracție cu același numitor: cinci cincimi, zece zecimi.', 'Suma poate fi supraunitară: mai mare decât un întreg.', 'Proba adunării: prin scădere. Proba scăderii: prin adunare.', 'Numitori diferiți: regula aceasta nu se aplică.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Adunăm fracții cu același numitor adunând numărătorii; numitorul rămâne același: 3/10 + 4/10 = 7/10.',
    'Scădem fracții cu același numitor scăzând numărătorii; numitorul rămâne același: 7/8 − 2/8 = 5/8.',
    'Termenii și suma: 3/10 + 4/10 = 7/10. Descăzutul, scăzătorul și diferența: 10/10 − 7/10 = 3/10.',
    'Ca să scădem din 1, îl scriem întâi ca fracție cu același numitor: 1 − 3/5 = 5/5 − 3/5 = 2/5.',
    'Suma poate fi o fracție supraunitară: 5/6 + 4/6 = 9/6 (un întreg și încă 3/6).',
    'O fracție se poate scrie ca sumă sau diferență: 6/8 = 2/8 + 4/8 = 8/8 − 2/8.',
    'Proba adunării se face prin scădere, iar proba scăderii prin adunare. Termenul necunoscut îl aflăm cu operația inversă.',
    'Regula merge doar când numitorii sunt egali.',
  ],
  cuvinte: [
    { cuvant: 'termen', sens: 'fiecare dintre numerele (fracțiile) care se adună' },
    { cuvant: 'sumă', sens: 'rezultatul adunării' },
    { cuvant: 'descăzut', sens: 'numărul din care scădem' },
    { cuvant: 'scăzător', sens: 'numărul pe care îl scădem' },
    { cuvant: 'diferență', sens: 'rezultatul scăderii' },
  ],
  intrebari: [
    { q: 'Calculează: 4/9 + 3/9', r: '7/9' },
    { q: 'Calculează: 1 − 4/10', r: '6/10 (10/10 − 4/10)' },
    { q: 'Află numărul necunoscut: ? + 2/7 = 6/7', r: '4/7 (6/7 − 2/7)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La același numitor, aduni sau scazi doar numărătorii. Numitorul rămâne același.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('4/9 + 3/9 = ?', 'Cât fac patru noimi plus trei noimi?', '7/9', ['7/18', '1/9']),
    e('7/8 − 2/8 = ?', 'Cât fac șapte optimi minus două optimi?', '5/8', ['5/16', '9/8']),
    e('La 3/10 + 4/10 = 7/10, fracția 7/10 se numește…', 'În adunarea trei zecimi plus patru zecimi egal șapte zecimi, cum se numește fracția șapte zecimi?', 'suma', ['termen', 'diferența'], 'Rezultatul adunării este suma.'),
    e('2/5 + 3/5 = ?', 'Cât fac două cincimi plus trei cincimi?', '5/5', ['5/10', '6/5'], 'Rezultatul este un întreg: cinci cincimi.'),
    // mediu
    e('1 − 6/10 = ?', 'Cât face unu minus șase zecimi?', '4/10', ['5/10', '6/10'], 'Unu înseamnă zece zecimi.'),
    e('5/7 + 4/7 = ?', 'Cât fac cinci șeptimi plus patru șeptimi?', '9/7', ['9/14', '1/7'], 'Suma poate trece de un întreg.'),
    e('35/100 + 40/100 = ?', 'Cât fac treizeci și cinci de sutimi plus patruzeci de sutimi?', '75/100', ['75/200', '5/100']),
    e('? + 2/6 = 5/6', 'Ce fracție adunată cu două șesimi dă cinci șesimi?', '3/6', ['7/6', '2/6'], 'Termenul necunoscut se află prin scădere.'),
    e('Care este proba pentru 2/9 + 5/9 = 7/9?', 'Care este proba pentru adunarea două noimi plus cinci noimi egal șapte noimi?', '7/9 − 5/9 = 2/9', ['7/9 + 5/9 = 12/9', '5/9 − 2/9 = 3/9'], 'Proba adunării se face prin scădere: suma minus un termen.'),
    // de gândire
    e('🍰 Bunica folosește 2/8 dintr-un pachet de făină dimineața și 3/8 seara. Ce parte a rămas?', 'Bunica folosește două optimi dintr-un pachet de făină dimineața și trei optimi seara. Ce parte din pachet a rămas?', '3/8', ['5/8', '1/8'], 'Întâi aduni ce a folosit, apoi scazi din opt optimi.'),
    e('8/9 − ? = 3/9 + 2/9', 'Ce fracție scădem din opt noimi ca să obținem cât trei noimi plus două noimi?', '3/9', ['5/9', '1/9'], 'Calculează întâi partea din dreapta: cinci noimi.'),
    e('? − 3/10 = 4/10', 'Din ce fracție scădem trei zecimi ca să obținem patru zecimi?', '7/10', ['1/10', '12/10'], 'Descăzutul necunoscut se află prin adunare: diferența plus scăzătorul.'),
    e('Ana a citit 3/10 dintr-o carte luni și cu 1/10 mai mult marți. Ce parte a citit în cele două zile?', 'Ana a citit luni trei zecimi dintr-o carte, iar marți cu o zecime mai mult decât luni. Ce parte din carte a citit în cele două zile?', '7/10', ['4/10', '6/10'], 'Marți a citit patru zecimi. Apoi adună cele două zile.'),
  ];
}
