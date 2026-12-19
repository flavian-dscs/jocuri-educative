// Matematică, clasa a IV-a (varianta Completă): Adunarea și scăderea fracțiilor cu același numitor: recapitulare (subunitară,
// echiunitară, supraunitară); termenii și suma, descăzutul, scăzătorul și diferența; proba adunării și a scăderii; o fracție scrisă
// ca sumă sau ca diferență de fracții (desen); suma supraunitară pe două benzi; mai multe operații; termenul necunoscut;
// capcanele (adunăm numitorii, scăderea din 1, numitori diferiți, scăzătorul prea mare); aplicații cu sutimi (grădina cu
// 100 de pătrate) și o problemă în doi pași. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-adunare-scadere-fractii-complet', baza: 'cl4-adunare-scadere-fractii', titlu: 'Adunarea și scăderea fracțiilor cu același numitor', icon: '🍫', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-adunare-scadere-fractii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg adunarea și scăderea fracțiilor cu același numitor: termenii, proba, numărul necunoscut și probleme din viața de zi cu zi.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am construit fracții din bucăți. Acum învățăm reguli adevărate?' },
  { c: 'B', poza: 'arata', t: 'Da, dar întâi ne amintim felurile fracțiilor. Când numărătorul este mai mic decât numitorul, fracția este subunitară. Când sunt egali, este echiunitară, adică un întreg. Când numărătorul este mai mare, fracția este supraunitară.', s: { obiecte: FELURI, creta: [] } },
  { c: 'B', q: { text: 'Ce fel de fracție este 8/8?', rostit: 'Ce fel de fracție este opt optimi?', var: ['echiunitară', 'subunitară', 'supraunitară'], corect: 'echiunitară', bine: 'Corect! Numărătorul și numitorul sunt egali: am luat toate cele opt părți, adică un întreg.', rau: 'La opt optimi, numărătorul este egal cu numitorul. Fracția este echiunitară: un întreg.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O ciocolată are zece pătrățele egale. Ionuț mănâncă trei zecimi din ea, iar Ilinca patru zecimi. Ce parte din ciocolată au mâncat împreună?', s: { obiecte: [...CIOC, ob('b10', 10, [R, R, R, B, B, B, B], 350, 100, 400), mic('e1', 'Ionuț: 3/10', 230, 170, '#fed7aa'), mic('e2', 'Ilinca: 4/10', 450, 170, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Bucățile sunt toate zecimi, deci le putem număra. Trei plus patru egal șapte. Împreună au mâncat șapte zecimi, iar numitorul a rămas zece.', s: { creta: ['3/10 + 4/10 = 7/10'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Și la fracții, numerele pe care le adunăm se numesc termeni, iar rezultatul se numește sumă. Trei zecimi și patru zecimi sunt termenii. Șapte zecimi este suma.', s: { creta: ['3/10 + 4/10 = 7/10', 'termen + termen = sumă'], cretaY: 240 } },
  { c: 'B', q: { text: '🍫 Ce parte din ciocolată a rămas?', rostit: 'Toată ciocolata înseamnă zece zecimi. Copiii au mâncat șapte zecimi. Ce parte din ciocolată a rămas?', var: ['3/10', '7/10', '17/10'], corect: '3/10', bine: 'Bravo! Zece zecimi minus șapte zecimi egal trei zecimi. Pe desen se văd trei pătrățele neatinse.', rau: 'Toată ciocolata are zece zecimi. Scădem ce s-a mâncat: zece minus șapte egal trei. Au rămas trei zecimi.' } },
  { c: 'B', poza: 'arata', t: 'La scădere, primul număr se numește descăzut, al doilea scăzător, iar rezultatul diferență. Scădem doar numărătorii: zece minus șapte egal trei. Diferența este trei zecimi.', s: { obiecte: [...CIOC, ob('b10', 10, [...de(X, 7), V, V, V], 350, 100, 400)], creta: ['10/10 − 7/10 = 3/10', 'descăzut − scăzător = diferență'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Cum verificăm? Proba scăderii se face prin adunare: diferența plus scăzătorul dă descăzutul. Proba adunării se face prin scădere: suma minus un termen dă celălalt termen.', s: { creta: ['Proba scăderii: 3/10 + 7/10 = 10/10', 'Proba adunării: 7/10 − 4/10 = 3/10'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'O fracție se poate scrie ca sumă sau ca diferență de fracții cu același numitor. Șase optimi înseamnă două optimi plus patru optimi, sau cinci optimi plus o optime. Dar și un întreg, adică opt optimi, minus două optimi.', s: { obiecte: [ob('b8', 8, [B, B, R, R, R, R], 312, 90, 360)], creta: ['6/8 = 2/8 + 4/8', '6/8 = 5/8 + 1/8', '6/8 = 8/8 − 2/8'], cretaY: 170 } },
  { c: 'B', q: { text: '7/9 = 4/9 + ?', rostit: 'Șapte noimi este egal cu patru noimi plus cât?', var: ['3/9', '11/9', '3/18'], corect: '3/9', bine: 'Bravo! Patru plus trei egal șapte, deci patru noimi plus trei noimi fac șapte noimi.', rau: 'Căutăm numărătorul care, adunat cu patru, dă șapte: trei. Numitorul rămâne nouă. Trei noimi.' }, s: { obiecte: [ob('b9', 9, [B, B, B, B, R, R, R], 312, 120, 360)], creta: ['7/9 = 4/9 + ?'], cretaY: 220 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Cinci șesimi plus patru șesimi. Cât face și ce observi la rezultat?', s: { obiecte: [ob('b6a', 6, de(B, 5), 312, 80, 300), ob('b6b', 6, de(R, 4), 312, 140, 300)], creta: ['5/6 + 4/6 = ?'], cretaY: 240 } },
  { c: 'C', poza: 'gandeste', t: 'Cinci plus patru egal nouă, deci nouă șesimi. Numărătorul este mai mare decât numitorul: suma este o fracție supraunitară!', s: { creta: ['5/6 + 4/6 = 9/6'], cretaY: 240 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Mutăm o bucată portocalie și umplem prima bandă: șase șesimi, adică un întreg. Pe a doua bandă rămân trei șesimi. Nouă șesimi înseamnă un întreg și încă trei șesimi.', s: { obiecte: [ob('b6a', 6, [B, B, B, B, B, R], 312, 80, 300), ob('b6b', 6, de(R, 3), 312, 140, 300), mic('e1', '6/6 = 1', 545, 80), mic('e2', '3/6', 545, 140)], creta: ['5/6 + 4/6 = 9/6', '9/6 = 6/6 + 3/6'], cretaY: 230 } },
  { c: 'B', q: { text: '11/7 − 5/7 = ?', rostit: 'Unsprezece șeptimi minus cinci șeptimi. Cât fac?', var: ['6/7', '16/7', '6/14'], corect: '6/7', bine: 'Corect! Unsprezece minus cinci egal șase. Dintr-o fracție supraunitară am ajuns la șase șeptimi, mai puțin decât un întreg.', rau: 'Scădem numărătorii: unsprezece minus cinci egal șase. Numitorul rămâne șapte. Șase șeptimi.' }, s: { obiecte: [ob('b7a', 7, de(V, 7), 312, 80, 350), ob('b7b', 7, de(V, 4), 312, 140, 350)], creta: ['11/7 − 5/7 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Putem avea și adunări și scăderi în același exercițiu. Le facem pe rând, de la stânga la dreapta, cu numărătorii: doi plus cinci egal șapte, iar șapte minus trei egal patru. Rezultatul este patru noimi.', s: { obiecte: [ob('b9', 9, [B, B, R, R, X, X, X], 312, 120, 360)], creta: ['2/9 + 5/9 − 3/9 = 4/9', 'numărătorii: 2 + 5 − 3 = 4'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Uneori lipsește un termen. Ce fracție adunată cu trei optimi dă șapte optimi? Termenul necunoscut îl aflăm prin scădere: suma minus termenul cunoscut. Șapte optimi minus trei optimi egal patru optimi.', s: { obiecte: [ob('b8', 8, [G, G, G, G, B, B, B], 312, 120, 360)], creta: ['? + 3/8 = 7/8', '? = 7/8 − 3/8 = 4/8'], cretaY: 220 } },
  { c: 'B', q: { text: '9/10 − ? = 2/10', rostit: 'Nouă zecimi minus ce fracție este egal cu două zecimi?', var: ['7/10', '11/10', '2/10'], corect: '7/10', bine: 'Bravo! Scăzătorul necunoscut îl aflăm așa: descăzutul minus diferența. Nouă minus doi egal șapte: șapte zecimi.', rau: 'Scăzătorul se află din descăzut minus diferență: nouă zecimi minus două zecimi egal șapte zecimi. Proba: nouă minus șapte egal doi.' }, s: { obiecte: [ob('b10', 10, de(V, 9), 312, 120, 400)], creta: ['9/10 − ? = 2/10'], cretaY: 220 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: adunăm și numitorii. Dan a scris că trei șeptimi plus două șeptimi fac cinci paisprezecimi. Privește cele două benzi: cinci paisprezecimi este mult mai puțin decât cinci șeptimi.', s: { obiecte: [ob('b7', 7, [B, B, B, R, R], 280, 90, 350), mic('e1', '5/7', 530, 90), ob('b14', 14, de(B, 5), 280, 170, 350), mic('e2', '5/14', 530, 170, '#fecaca')], creta: ['Dan: 3/7 + 2/7 = 5/14'], cretaY: 250 } },
  { c: 'B', q: { text: 'Dan: 3/7 + 2/7 = 5/14. Are dreptate?', rostit: 'Dan a scris că trei șeptimi plus două șeptimi fac cinci paisprezecimi. Are dreptate?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Am pus împreună bucăți de câte o șeptime, deci rezultatul este cinci șeptimi. Numitorii nu se adună.', rau: 'Nu are dreptate. Bucățile sunt tot șeptimi, iar mărimea lor nu se schimbă. Rezultatul corect este cinci șeptimi.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: scăderea din întreg. Când scădem din unu, îl scriem întâi ca fracție cu același numitor. La zecimi, unu înseamnă zece zecimi. Abia apoi scădem: zece minus trei egal șapte.', s: { obiecte: [eticheta('e1', '1 întreg = 10/10', 312, 60, { m: 26 }), ob('b10', 10, [...de(V, 7), X, X, X], 312, 130, 400)], creta: ['1 − 3/10 = 10/10 − 3/10 = 7/10'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numitori diferiți. O doime și o treime sunt bucăți de mărimi diferite, deci nu le putem aduna doar numărând bucățile. Regula noastră merge numai când numitorul este același. Restul îl vei învăța în clasa a cincea.', s: { obiecte: [ob('h2', 2, [B], 312, 90, 300), mic('e1', '1/2', 520, 90), ob('h3', 3, [R], 312, 160, 300), mic('e2', '1/3', 520, 160), mic('e3', 'bucăți de mărimi diferite', 312, 235, '#fecaca')], creta: [] } },
  { c: 'B', q: { text: 'Care scădere nu se poate face?', rostit: 'Ultima capcană. Care dintre aceste scăderi nu se poate face?', var: ['3/8 − 5/8', '5/8 − 3/8', '8/8 − 5/8'], corect: '3/8 − 5/8', bine: 'Bravo! Din trei optimi nu putem lua cinci optimi, pentru că nu avem atâtea bucăți. Descăzutul trebuie să fie cel puțin cât scăzătorul.', rau: 'La trei optimi minus cinci optimi avem doar trei bucăți și vrem să luăm cinci. Nu se poate: descăzutul trebuie să fie cel puțin cât scăzătorul.' }, s: { obiecte: [ob('b8', 8, de(B, 3), 312, 120, 360)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Fracțiile cu numitorul o sută apar des. Grădina școlii are o sută de pătrate egale. Roșiile ocupă patruzeci și cinci de sutimi, iar cartofii treizeci de sutimi. Împreună ocupă șaptezeci și cinci de sutimi.', s: { obiecte: GRADINA, creta: ['45/100 + 30/100 = 75/100'], cretaY: 280 } },
  { c: 'B', q: { text: '🌷 Ce parte din grădină rămâne pentru flori?', rostit: 'Toată grădina înseamnă o sută de sutimi. Roșiile și cartofii ocupă șaptezeci și cinci de sutimi. Ce parte rămâne pentru flori?', var: ['25/100', '75/100', '35/100'], corect: '25/100', bine: 'Corect! O sută de sutimi minus șaptezeci și cinci de sutimi egal douăzeci și cinci de sutimi. Numără pătratele goale: sunt douăzeci și cinci.', rau: 'Scădem din întreg: o sută minus șaptezeci și cinci egal douăzeci și cinci. Florile au douăzeci și cinci de sutimi.' }, s: { creta: ['45/100 + 30/100 = 75/100', '100/100 − 75/100 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă în doi pași. Mara are de parcurs cu bicicleta un traseu împărțit în zece porțiuni egale. Sâmbătă parcurge trei zecimi din traseu, iar duminică cu două zecimi mai mult decât sâmbătă. Ce parte din traseu a parcurs în cele două zile?', s: { obiecte: [{ k: 'em', e: '🚲', m: 60, x: 70, y: 100 }, ob('b10', 10, de(B, 3), 350, 100, 400), mic('e1', 'sâmbătă: 3/10', 230, 170, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi aflăm cât a parcurs duminică: trei zecimi plus două zecimi egal cinci zecimi. Apoi adunăm cele două zile: trei zecimi plus cinci zecimi egal opt zecimi.', s: { obiecte: [{ k: 'em', e: '🚲', m: 60, x: 70, y: 100 }, ob('b10', 10, [...de(B, 3), ...de(R, 5)], 350, 100, 400), mic('e1', 'sâmbătă: 3/10', 230, 170, '#bfdbfe'), mic('e2', 'duminică: 5/10', 450, 170, '#fed7aa')], creta: ['duminică: 3/10 + 2/10 = 5/10', 'în total: 3/10 + 5/10 = 8/10'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ce parte din traseu mai are Mara de parcurs?', rostit: null, var: ['2/10', '8/10', '5/10'], corect: '2/10', bine: 'Bravo! Tot traseul înseamnă zece zecimi. Zece zecimi minus opt zecimi egal două zecimi.', rau: 'Scădem din tot traseul: zece zecimi minus opt zecimi egal două zecimi. Pe desen se văd două porțiuni goale.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Adun sau scad numărătorii, iar numitorul rămâne. Fac proba cu operația inversă. Când scad din unu, îl scriu întâi ca fracție.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile pentru fracțiile cu același numitor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea și scăderea fracțiilor', randuri: ['La același numitor, adunăm sau scădem numărătorii.', 'Numitorul rămâne același.', 'Unu îl scriem ca fracție: zece zecimi, opt optimi.', 'Proba adunării: prin scădere. Proba scăderii: prin adunare.', 'Termenul necunoscut îl aflăm cu operația inversă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună sau scade doar numărătorii. Numitorul rămâne același.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('4/9 + 3/9 = ?', 'Patru noimi plus trei noimi. Cât fac?', '7/9', ['7/18', '1/9']),
    b('7/8 − 2/8 = ?', 'Șapte optimi minus două optimi. Cât fac?', '5/8', ['9/8', '5/16']),
    b('1 − 6/10 = ?', 'Un întreg minus șase zecimi. Cât fac?', '4/10', ['6/10', '5/10'], 'Scrie întregul ca zece zecimi, apoi scade numărătorii.'),
    // mediu
    e('5/7 + 4/7 = ?', 'Cinci șeptimi plus patru șeptimi. Cât fac?', '9/7', ['9/14', '1/7'], 'Adună numărătorii. Suma poate fi o fracție supraunitară.'),
    e('35/100 + 40/100 = ?', 'Treizeci și cinci de sutimi plus patruzeci de sutimi. Cât fac?', '75/100', ['75/200', '5/100']),
    e('? + 2/6 = 5/6', 'Ce fracție adunată cu două șesimi dă cinci șesimi?', '3/6', ['7/6', '2/6'], 'Termenul necunoscut se află prin scădere: suma minus termenul cunoscut.'),
    // de gândire
    e('🍰 Bunica folosește 2/8 dintr-un pachet de făină dimineața și 3/8 seara. Ce parte a rămas?', 'Bunica folosește două optimi dintr-un pachet de făină dimineața și trei optimi seara. Ce parte din pachet a rămas?', '3/8', ['5/8', '1/8'], 'Află cât a folosit în total, apoi scade din întreg, adică din opt optimi.'),
    e('8/9 − ? = 3/9 + 2/9', 'Opt noimi minus ce fracție este egal cu trei noimi plus două noimi?', '3/9', ['5/9', '11/9'], 'Calculează întâi partea din dreapta. Apoi află scăzătorul: descăzutul minus diferența.'),
  ];
}
