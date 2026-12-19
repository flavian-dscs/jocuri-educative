// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Scăderea până la 1000, fără trecere peste ordin, pe larg:
// termenii (descăzut, scăzător, diferență), desfacerea în sute, zeci și unități, scrierea în coloană (U sub U, Z sub Z, S sub S),
// proba prin adunare și proba prin scădere, capcanele (scăzătorul cu mai puține cifre, zero în mijloc, zerourile din față,
// cifra de sus mai mică), probleme cu „mai puțin”, „cu cât mai mult” și „cât rămâne”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-scadere-1000-fara-complet', baza: 'cl2-scadere-1000-fara', titlu: 'Scădem până la 1000, în coloană', icon: '➖', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-scadere-0-1000-fara'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// descăzutul desenat: sutele („100”) sus, zecile („10”) la mijloc, unitățile (bile) jos; cele luate sunt tăiate.
// Obiectele de numărat stau în grupe de câte 5: după al cincilea lăsăm un mic spațiu.
const GOL = 18;
const sir = (p, cate, pas, o, y, tai) => {
  const lat = (cate - 1) * pas + Math.floor((cate - 1) / 5) * GOL;
  return Array.from({ length: cate }, (_, i) => ({ k: `${p}${i}`, ...o, x: Math.round(312 - lat / 2 + i * pas + Math.floor(i / 5) * GOL), y, tai: i >= cate - tai }));
};
const desen = (n, luate = 0) => [
  ...sir('s', Math.floor(n / 100), 84, { w: '100', box: true, bg: '#93c5fd', m: 26 }, 50, Math.floor(luate / 100)),
  ...sir('z', Math.floor(n / 10) % 10, 62, { w: '10', box: true, bg: '#bfdbfe', m: 24 }, 120, Math.floor(luate / 10) % 10),
  ...sir('u', n % 10, 46, { e: '🟡', m: 30 }, 185, luate % 10),
];
// operația în coloană: S = sutele, Z = zecile, U = unitățile, aliniate pe aceleași coloane.
// `scrise` = câte cifre ale rezultatului sunt deja scrise, de la dreapta (0, 1 = unitățile, 2 = și zecile, 3 = tot); `lum` = coloana luminată
const XS = 230, XZ = 310, XU = 390;
const cifra = (k, w, x, y, lum) => ({ k, w, box: true, m: 40, x, y, bg: lum ? '#fde68a' : '#fffbea', lumina: lum });
const coloana = (a, b, semn = '−', scrise = 0, lum = null) => {
  const r = [['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 30, c: '#fde68a', x, y: 30 }));
  const loc = [['s', 100, XS], ['z', 10, XZ], ['u', 1, XU]];
  for (const [p, n, y] of [['a', a, 90], ['b', b, 160]])
    for (const [col, o, x] of loc) if (n >= o || o === 1) r.push(cifra(`${p}${col}`, String(Math.floor(n / o) % 10), x, y, lum === col));
  r.push({ k: 'semn', w: semn, m: 48, c: '#fff', x: XS - 85, y: 155 }, { k: 'linie', w: '—————————', m: 30, c: '#fff', x: XZ, y: 205 });
  const t = semn === '+' ? a + b : a - b;
  loc.forEach(([col, o, x], i) => {
    if (t < o && o > 1) return;
    r.push({ ...cifra(`r${col}`, scrise > 2 - i ? String(Math.floor(t / o) % 10) : '?', x, 260, lum === col), bg: '#bbf7d0' });
  });
  return r;
};
// termenii scăderii, cu etichete
const TERMENI = [
  { k: 'n1', w: '468', m: 50, x: 120, y: 110 }, { k: 'minus', w: '−', m: 50, x: 220, y: 110 }, { k: 'n2', w: '153', m: 50, x: 320, y: 110 },
  { k: 'eg', w: '=', m: 50, x: 410, y: 110 }, { k: 'dif', w: '?', m: 50, x: 500, y: 110, c: '#86efac' },
  { k: 'l1', w: 'descăzut', box: true, bg: '#bfdbfe', m: 20, x: 120, y: 200 },
  { k: 'l2', w: 'scăzător', box: true, bg: '#fecdd3', m: 20, x: 320, y: 200 },
  { k: 'l3', w: 'diferență', box: true, bg: '#bbf7d0', m: 20, x: 500, y: 200 },
];
const MAGAZIN = [{ k: 'joc', e: '🧩', l: 'jocul: 350 de lei', m: 80, x: 190, y: 90 }, { k: 'minge', e: '⚽', l: 'mingea: cu 230 de lei mai puțin', m: 80, x: 434, y: 90 }];
const LIVADA = [{ k: 'meri', e: '🍎', l: '658 de meri', m: 80, x: 190, y: 90 }, { k: 'pruni', e: '🌳', l: '235 de pruni', m: 80, x: 434, y: 90 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi scădem numere până la o mie, în coloană. Aflăm cum se numesc numerele scăderii, cum lucrăm fără greșeli și cum facem proba.' },
  { c: 'C', poza: 'gandeste', t: 'În biblioteca școlii erau patru sute șaizeci și opt de cărți. Copiii au împrumutat o sută cincizeci și trei. Câte cărți au rămas pe rafturi?', s: { obiecte: [], creta: ['468 − 153 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Când luăm dintr-un număr, scădem. Numărul din care scădem se numește descăzut. Numărul pe care îl scădem se numește scăzător. Rezultatul se numește diferență.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', q: { text: 'În 468 − 153, care număr este descăzutul?', rostit: 'În patru sute șaizeci și opt minus o sută cincizeci și trei, care număr este descăzutul?', var: [468, 153], corect: 468, bine: 'Bravo! Descăzutul este patru sute șaizeci și opt, numărul din care luăm. O sută cincizeci și trei este scăzătorul.', rau: 'Descăzutul este numărul din care scădem, cel scris primul: patru sute șaizeci și opt. Scăzătorul este o sută cincizeci și trei.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Desenăm patru sute șaizeci și opt: patru sute, șase zeci și opt unități. Din ele luăm o sută, cinci zeci și trei unități.', s: { obiecte: desen(468, 153), creta: ['468 − 153 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Din opt unități luăm trei: rămân cinci. Din șase zeci luăm cinci: rămâne o zece. Din patru sute luăm una: rămân trei sute.', s: { creta: ['U: 8 − 3 = 5', 'Z: 6 − 5 = 1', 'S: 4 − 1 = 3'], cretaY: 235 } },
  { c: 'B', poza: 'bucuros', t: 'Pe rafturi au rămas trei sute cincisprezece cărți. Diferența este trei sute cincisprezece.', s: { creta: ['U: 8 − 3 = 5', 'Z: 6 − 5 = 1', 'S: 4 − 1 = 3', '!468 − 153 = 315'], cretaY: 225 } },
  { c: 'B', poza: 'arata', t: 'Acum scriem în coloană. Descăzutul stă sus, scăzătorul dedesubt. Unitățile sub unități, zecile sub zeci, sutele sub sute.', s: { obiecte: coloana(468, 153), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem din dreapta, cu unitățile: opt minus trei fac cinci. Apoi zecile: șase minus cinci fac unu.', s: { obiecte: coloana(468, 153, '−', 2, 'z') } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, sutele: patru minus unu fac trei. Diferența este trei sute cincisprezece, la fel ca la desen.', s: { obiecte: coloana(468, 153, '−', 3, 's') } },
  { c: 'B', q: { text: '759 − 324 = ?', rostit: 'Șapte sute cincizeci și nouă minus trei sute douăzeci și patru. Cât fac?', var: [435, 425, 535], corect: 435, bine: 'Bravo! Nouă minus patru fac cinci, cinci minus doi fac trei, șapte minus trei fac patru. Patru sute treizeci și cinci.', rau: 'Unitățile: nouă minus patru fac cinci. Zecile: cinci minus doi fac trei. Sutele: șapte minus trei fac patru. Patru sute treizeci și cinci.' }, s: { obiecte: coloana(759, 324) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu scriu. Opt sute nouăzeci și șase minus patru sute șaptezeci și doi. Cu ce începi?', s: { obiecte: coloana(896, 472) } },
  { c: 'C', poza: 'gandeste', t: 'Cu unitățile! Șase minus doi fac patru. Apoi zecile: nouă minus șapte fac doi.', s: { obiecte: coloana(896, 472, '−', 2, 'z') } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Și sutele: opt minus patru fac patru. Diferența este patru sute douăzeci și patru.', s: { obiecte: coloana(896, 472, '−', 3, 's') } },
  { c: 'B', poza: 'arata', t: 'Facem proba prin adunare: diferența plus scăzătorul trebuie să dea descăzutul. Patru sute douăzeci și patru plus patru sute șaptezeci și doi fac opt sute nouăzeci și șase.', s: { obiecte: coloana(424, 472, '+', 3) } },
  { c: 'B', poza: 'arata', t: 'Mai avem o probă, prin scădere: descăzutul minus diferența trebuie să dea scăzătorul. Opt sute nouăzeci și șase minus patru sute douăzeci și patru fac patru sute șaptezeci și doi.', s: { obiecte: [], creta: ['896 − 472 = 424', 'proba prin adunare: 424 + 472 = 896', 'proba prin scădere: 896 − 424 = 472'], cretaY: 130 } },
  { c: 'B', q: { text: 'Dan: 587 − 235 = 342. Proba: 342 + 235 = 577. A lucrat corect?', rostit: 'Dan a calculat cinci sute optzeci și șapte minus două sute treizeci și cinci și a obținut trei sute patruzeci și doi. La probă, trei sute patruzeci și doi plus două sute treizeci și cinci fac cinci sute șaptezeci și șapte. A lucrat corect?', var: ['da', 'nu'], corect: 'nu', bine: 'Bravo! Proba trebuia să dea descăzutul, cinci sute optzeci și șapte. Dan a greșit la zeci: opt minus trei fac cinci. Corect este trei sute cincizeci și doi.', rau: 'Proba nu a dat descăzutul, deci scăderea e greșită. La zeci, opt minus trei fac cinci, nu patru. Corect este trei sute cincizeci și doi.' }, s: { creta: ['587 − 235 = 342 ?', 'proba: 342 + 235 = 577'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scăzătorul are mai puține cifre. Șase sute cincizeci și nouă minus treizeci și patru. Treizeci și patru îl așezăm la dreapta, sub zeci și unități.', s: { obiecte: coloana(659, 34), creta: [] } },
  { c: 'B', q: { text: '659 − 34 = ?', rostit: 'Șase sute cincizeci și nouă minus treizeci și patru. Cât fac?', var: [625, 319, 635], corect: 625, bine: 'Corect! Nouă minus patru fac cinci, cinci minus trei fac doi, iar cele șase sute coboară neschimbate. Șase sute douăzeci și cinci.', rau: 'Treizeci și patru stă sub zeci și unități, nu sub sute. Nouă minus patru fac cinci, cinci minus trei fac doi, iar sutele coboară: șase sute douăzeci și cinci.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zero. Șapte sute optzeci și cinci minus două sute treizeci și cinci. La unități, cinci minus cinci fac zero, și zero se scrie! Diferența este cinci sute cincizeci.', s: { obiecte: coloana(785, 235, '−', 3, 'u'), creta: ['!785 − 235 = 550'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zerourile din față nu se scriu. Patru sute șaizeci și opt minus patru sute douăzeci și unu. La sute, patru minus patru fac zero. Diferența este patruzeci și șapte, un număr de două cifre.', s: { obiecte: coloana(468, 421, '−', 3, 's'), creta: ['!468 − 421 = 47'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: sus e o cifră mai mică. La patru sute treizeci și doi minus o sută cincisprezece, din două unități nu putem lua cinci. Nu facem cinci minus doi! Aceasta e scăderea cu trecere peste ordin, din lecția următoare.', s: { obiecte: coloana(432, 115, '−', 0, 'u'), creta: [] } },
  { c: 'B', q: { text: 'La care scădere NU trecem peste ordin?', rostit: 'La care scădere nu trecem peste ordin? Adică, la fiecare coloană, cifra de sus este cel puțin cât cifra de jos.', var: ['586 − 352', '541 − 236', '725 − 381'], corect: '586 − 352', bine: 'Bravo! Șase minus doi, opt minus cinci, cinci minus trei: sus avem mereu destul.', rau: 'La cinci sute patruzeci și unu, unu este mai mic decât șase. La șapte sute douăzeci și cinci, doi este mai mic decât opt. Doar la cinci sute optzeci și șase minus trei sute cincizeci și doi sus avem mereu destul.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la magazin. Un joc de construit costă trei sute cincizeci de lei. O minge costă cu două sute treizeci de lei mai puțin. Cât costă mingea?', s: { obiecte: MAGAZIN, creta: [] } },
  { c: 'B', q: { text: '⚽ Cât costă mingea?', rostit: 'Cu mai puțin înseamnă că scădem. Trei sute cincizeci minus două sute treizeci. Cât costă mingea?', var: [120, 580, 130], corect: 120, bine: 'Corect! Zero minus zero fac zero, cinci minus trei fac doi, trei minus doi fac unu. Mingea costă o sută douăzeci de lei.', rau: 'Cu mai puțin înseamnă că scădem: trei sute cincizeci minus două sute treizeci fac o sută douăzeci de lei.' }, s: { creta: ['350 − 230 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Scăderea ne spune și cu cât e un număr mai mare decât altul. Într-o livadă sunt șase sute cincizeci și opt de meri și două sute treizeci și cinci de pruni. Cu cât sunt mai mulți meri decât pruni?', s: { obiecte: LIVADA, creta: ['658 − 235 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Scad numărul mai mic din cel mai mare. Opt minus cinci fac trei, cinci minus trei fac doi, șase minus doi fac patru. Sunt cu patru sute douăzeci și trei de meri mai mulți!', s: { creta: ['!658 − 235 = 423'] } },
  { c: 'B', q: { text: 'Ai 385 de lei și cheltui 160. Câți lei îți rămân?', rostit: 'Ai trei sute optzeci și cinci de lei și cheltui o sută șaizeci. Câți lei îți rămân?', var: [225, 545, 235], corect: 225, bine: 'Super! Cinci minus zero fac cinci, opt minus șase fac doi, trei minus unu fac doi. Îți rămân două sute douăzeci și cinci de lei.', rau: 'Ce rămâne aflăm prin scădere: trei sute optzeci și cinci minus o sută șaizeci fac două sute douăzeci și cinci de lei.' }, s: { obiecte: [], creta: ['385 − 160 = ?'], cretaY: 150 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scădem în coloană și cum facem proba.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Scăderea în coloană', randuri: ['Descăzutul minus scăzătorul dă diferența.', 'Sutele sub sute, zecile sub zeci, unitățile sub unități.', 'Scădem întâi unitățile, apoi zecile, apoi sutele.', 'Zero se scrie la sfârșit: 785 − 235 = 550.', 'Proba prin adunare: 424 + 472 = 896.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrie fiecare cifră la locul ei. Scade întâi unitățile, apoi zecile, apoi sutele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('674 − 352 = ?', 'Șase sute șaptezeci și patru minus trei sute cincizeci și doi. Cât fac?', 322, [312, 332]),
    b('580 − 360 = ?', 'Cinci sute optzeci minus trei sute șaizeci. Cât fac?', 220, [120, 230]),
    b('497 − 65 = ?', 'Patru sute nouăzeci și șapte minus șaizeci și cinci. Cât fac?', 432, [442, 332], 'Șaizeci și cinci are doar zeci și unități. Așază-l la dreapta.'),
    // mediu
    e('948 − 637 = ?', 'Nouă sute patruzeci și opt minus șase sute treizeci și șapte. Cât fac?', 311, [321, 211]),
    e('799 − 709 = ?', 'Șapte sute nouăzeci și nouă minus șapte sute nouă. Cât fac?', 90, [900, 190], 'Zero din fața numărului nu se scrie.'),
    e('🚂 Un tren are 375 de locuri. 142 sunt libere. Câte locuri sunt ocupate?', 'Un tren are trei sute șaptezeci și cinci de locuri. O sută patruzeci și două sunt libere. Câte locuri sunt ocupate?', 233, [517, 243], 'Din toate locurile scazi locurile libere.'),
    // de gândire
    e('Cu cât este mai mare 869 decât 425?', 'Cu cât este mai mare opt sute șaizeci și nouă decât patru sute douăzeci și cinci?', 444, [434, 454], 'Cu cât mai mare aflăm prin scădere: din numărul mai mare scazi numărul mai mic.'),
    e('7▢8 − 325 = 453. Ce cifră lipsește?', 'Un număr care începe cu șapte și se termină cu opt, minus trei sute douăzeci și cinci, egal patru sute cincizeci și trei. Ce cifră are la zeci?', 7, [8, 2], 'Fă proba prin adunare: diferența plus scăzătorul dă descăzutul.'),
  ];
}
