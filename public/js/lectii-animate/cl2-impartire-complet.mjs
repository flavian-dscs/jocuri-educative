// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Împărțirea în părți egale, pe larg:
// împărțirea frățească și împărțirea în grupe, termenii (deîmpărțit, împărțitor, cât), împărțirea prin scăderi repetate,
// proba împărțirii (cu înmulțirea) și proba înmulțirii (cu împărțirea), capcanele (părți neegale, confuzia cu scăderea,
// împărțirea la 1, a unui număr la el însuși, a lui 0), probleme din viața reală și „de atâtea ori mai puțin”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-impartire-complet', baza: 'cl2-impartire', titlu: 'Împărțim frățește: părți egale', icon: '➗', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-impartirea-parti-egale', '2-matematica-proba-inmultirii-impartirii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// `n` obiecte împărțite la `cati` primitori (copii sau farfurii): fiecare are coloana lui; `pana` = câte obiecte au fost date până acum
const COPII = ['👧', '👦', '🧒', '👩', '👨'];
const imparte = (n, cati, e, { pana = n, primitori = COPII } = {}) => {
  const dx = 624 / (cati + 1);
  const cine = Array.from({ length: cati }, (_, c) => ({ k: `c${c}`, e: primitori[c % primitori.length], x: Math.round(dx * (c + 1)), y: 60, m: 70 }));
  const dy = n / cati > 4 ? 30 : 38;
  const lucruri = Array.from({ length: n }, (_, i) => (i < pana
    ? { k: `o${i}`, e, x: Math.round(dx * ((i % cati) + 1)), y: 125 + Math.floor(i / cati) * dy, m: 34 }
    : { k: `o${i}`, e, x: 70 + ((i - pana) % 12) * 44, y: 330 + Math.floor((i - pana) / 12) * 36, m: 34 }));
  return [...cine, ...lucruri];
};
const FARFURII = ['🍽️'];
// termenii împărțirii, cu etichete
const termeni = (a, b, c) => [
  { k: 't1', w: String(a), m: 56, x: 130, y: 110 }, { k: 'imp', w: ':', m: 56, x: 215, y: 110 }, { k: 't2', w: String(b), m: 56, x: 300, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 385, y: 110 }, { k: 't3', w: String(c), m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'l1', w: 'deîmpărțit', box: true, bg: '#bfdbfe', m: 20, x: 130, y: 200 },
  { k: 'l2', w: 'împărțitor', box: true, bg: '#fde68a', m: 20, x: 300, y: 200 },
  { k: 'l3', w: 'cât', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];
// cincisprezece creioane: întâi pe un rând, apoi puse în cutii de câte cinci (`cutii` = câte cutii sunt pline)
const creioane = (cutii = 0) => [
  ...Array.from({ length: 3 }, (_, g) => ({ k: `cut${g}`, e: '📦', l: g < cutii ? '5 creioane' : undefined, m: 64, x: 140 + g * 172, y: 170 })),
  ...Array.from({ length: 15 }, (_, i) => {
    const g = Math.floor(i / 5);
    return g < cutii ? { k: `cr${i}`, e: '✏️', m: 26, x: 140 + g * 172 + ((i % 5) - 2) * 22, y: 110 } : { k: `cr${i}`, e: '✏️', m: 30, x: 40 + i * 39, y: 50 };
  }),
];
// douăzeci și patru de elevi: fiecare coloană este o echipă de patru
const ELEVI = Array.from({ length: 24 }, (_, i) => ({ k: `e${i}`, e: ['🧒', '👧', '👦'][i % 3], m: 34, x: 112 + (i % 6) * 80, y: 50 + Math.floor(i / 6) * 46 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg împărțirea. Aflăm cum împărțim frățește, cum se numesc numerele împărțirii și cum facem proba.' },
  { c: 'C', poza: 'gandeste', t: 'Eu împart des bomboanele cu fratele meu. Asta este împărțire?' },
  { c: 'B', poza: 'arata', t: 'Da! Ai opt bomboane. Le dai pe rând: una ție, una fratelui, până se termină. Fiecare primește câte patru. Așa împărțim în părți egale.', s: { obiecte: imparte(8, 2, '🍬'), creta: ['8 : 2 = 4'], cretaY: 290 } },
  { c: 'B', q: { text: '10 : 2 = ?', rostit: 'Zece bomboane, împărțite frățește la doi copii. Câte primește fiecare?', var: [5, 8, 12], corect: 5, bine: 'Bravo! Cinci și cu cinci fac zece. Fiecare copil primește cinci.', rau: 'Dăm pe rând câte una. Fiecare ajunge la cinci, pentru că cinci plus cinci egal zece.' }, s: { obiecte: imparte(10, 2, '🍬'), creta: ['10 : 2 = ?'] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Numerele împărțirii au nume. Numărul pe care îl împărțim este deîmpărțitul. Numărul la care împărțim este împărțitorul. Rezultatul se numește cât.', s: { obiecte: termeni(12, 3, 4), creta: [] } },
  { c: 'B', q: { text: '12 : 3 = 4. Care număr este câtul?', rostit: 'Doisprezece împărțit la trei egal patru. Care număr este câtul?', var: [4, 12, 3], corect: 4, bine: 'Corect! Câtul este rezultatul: patru. Doisprezece este deîmpărțitul, iar trei este împărțitorul.', rau: 'Câtul este rezultatul împărțirii, adică patru. Doisprezece este deîmpărțitul, iar trei este împărțitorul.' }, s: { obiecte: termeni(12, 3, '?') } },
  { c: 'B', poza: 'arata', t: 'Împărțirea se poate face și prin scăderi repetate. Avem cincisprezece creioane și le punem în cutii, câte cinci. Scădem câte cinci, până nu mai rămâne nimic.', s: { obiecte: creioane(0), creta: ['15 − 5 = 10', '10 − 5 = 5', '5 − 5 = 0'], cretaY: 270 } },
  { c: 'B', poza: 'bucuros', t: 'Am scăzut cinci de trei ori și am ajuns la zero. Deci cincisprezece împărțit la cinci egal trei. Am umplut trei cutii.', s: { obiecte: creioane(3), creta: ['15 − 5 − 5 − 5 = 0', '!15 : 5 = 3'] } },
  { c: 'B', poza: 'arata', t: 'Ai văzut două feluri de împărțire. La bomboane știam câți copii sunt și am aflat câte primește fiecare. La creioane știam câte intră într-o cutie și am aflat câte cutii umplem.', s: { obiecte: [], creta: ['8 : 2 → câte primește fiecare?', '15 : 5 → câte grupe facem?'], cretaY: 150 } },
  { c: 'B', q: { text: '20 − 4 − 4 − 4 − 4 − 4 = 0. Cât face 20 : 4?', rostit: 'Din douăzeci am scăzut patru de cinci ori și am ajuns la zero. Cât face douăzeci împărțit la patru?', var: [5, 4, 16], corect: 5, bine: 'Bravo! Am scăzut patru de cinci ori, deci douăzeci împărțit la patru egal cinci.', rau: 'Numărăm scăderile: am scăzut patru de cinci ori. Deci douăzeci împărțit la patru egal cinci.' }, s: { creta: ['20 − 4 − 4 − 4 − 4 − 4 = 0', '20 : 4 = ?'] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Bunica a copt optsprezece gogoși și le pune pe trei farfurii, la fel pe fiecare. Câte gogoși ajung pe o farfurie?', s: { obiecte: imparte(18, 3, '🍩', { pana: 0, primitori: FARFURII }), creta: ['18 : 3 = ?'], cretaY: 300 } },
  { c: 'C', poza: 'gandeste', t: 'Pun câte trei gogoși pe fiecare farfurie. Deci trei gogoși pe farfurie!', s: { obiecte: imparte(18, 3, '🍩', { pana: 9, primitori: FARFURII }), creta: ['18 : 3 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Aproape! Uite, pe masă au mai rămas nouă gogoși. Împărțim până se termină toate. Continuăm să dăm pe rând: fiecare farfurie primește câte șase.', s: { obiecte: imparte(18, 3, '🍩', { primitori: FARFURII }), creta: ['!18 : 3 = 6'] } },
  { c: 'B', poza: 'arata', t: 'Cum știm sigur că am împărțit bine? Facem proba împărțirii, cu înmulțirea. Câtul înmulțit cu împărțitorul trebuie să dea deîmpărțitul. Șase ori trei egal optsprezece. Corect!', s: { creta: ['18 : 3 = 6', '!proba: 6 × 3 = 18'] } },
  { c: 'B', q: { text: 'Care este proba pentru 35 : 5 = 7?', rostit: 'Care este proba pentru treizeci și cinci împărțit la cinci egal șapte?', var: ['7 × 5 = 35', '35 + 5 = 40', '7 + 5 = 12'], corect: '7 × 5 = 35', bine: 'Bravo! Câtul, șapte, înmulțit cu împărțitorul, cinci, dă treizeci și cinci. Împărțirea este corectă.', rau: 'La proba împărțirii înmulțim câtul cu împărțitorul: șapte ori cinci egal treizeci și cinci.' }, s: { obiecte: [], creta: ['35 : 5 = 7', 'proba: ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Și înmulțirea are o probă, cu împărțirea. Patru ori șase egal douăzeci și patru. Împărțim produsul la un factor și trebuie să obținem celălalt factor.', s: { creta: ['4 × 6 = 24', '!proba: 24 : 6 = 4'] } },
  { c: 'B', q: { text: 'Care este proba pentru 9 × 3 = 27?', rostit: 'Care este proba pentru nouă ori trei egal douăzeci și șapte?', var: ['27 : 3 = 9', '27 − 3 = 24', '9 : 3 = 3'], corect: '27 : 3 = 9', bine: 'Corect! Produsul împărțit la un factor dă celălalt factor: douăzeci și șapte împărțit la trei egal nouă.', rau: 'La proba înmulțirii împărțim produsul la un factor: douăzeci și șapte împărțit la trei egal nouă, celălalt factor.' }, s: { creta: ['9 × 3 = 27', 'proba: ?'] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: împărțim doar în părți egale. Dacă un copil ia cinci bomboane și altul trei, nu am împărțit frățește, chiar dacă sunt tot opt.', s: { obiecte: [{ k: 'c0', e: '👧', l: '5 bomboane', m: 70, x: 200, y: 80 }, { k: 'c1', e: '👦', l: '3 bomboane', m: 70, x: 424, y: 80 }, { k: 'nu', w: 'NU e frățește!', box: true, bg: '#fecaca', m: 26, x: 312, y: 200 }], creta: ['5 + 3 = 8, dar 5 și 3 nu sunt egale'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu amesteca împărțirea cu scăderea. Doisprezece împărțit la doi nu face zece! Doisprezece minus doi face zece. Doisprezece împărțit la doi face șase.', s: { obiecte: [], creta: ['12 − 2 = 10', '12 : 2 = 6'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numerele speciale. Un număr împărțit la unu rămâne la fel. Un număr împărțit la el însuși dă unu. Zero împărțit la un număr dă zero. Iar la zero nu împărțim niciodată.', s: { creta: ['7 : 1 = 7', '7 : 7 = 1', '0 : 7 = 0', '7 : 0 → nu se poate!'], cretaY: 120 } },
  { c: 'B', q: { text: '9 : 9 = ?', rostit: 'Nouă mere, la nouă copii. Nouă împărțit la nouă. Cât face?', var: [1, 0, 9], corect: 1, bine: 'Bravo! Fiecare copil primește câte un măr: nouă împărțit la nouă egal unu.', rau: 'Nouă mere la nouă copii: fiecare primește un măr. Un număr împărțit la el însuși dă unu.' }, s: { creta: ['9 : 9 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la ora de sport. Douăzeci și patru de elevi se împart în echipe de câte patru. Câte echipe se formează?', s: { obiecte: ELEVI, creta: ['24 : 4 = ?'], cretaY: 290 } },
  { c: 'B', q: { text: '24 : 4 = ?', rostit: 'Douăzeci și patru de elevi, în echipe de câte patru. Câte echipe se formează?', var: [6, 20, 8], corect: 6, bine: 'Corect! Douăzeci și patru împărțit la patru egal șase echipe. Proba: șase ori patru egal douăzeci și patru.', rau: 'Scădem câte patru: douăzeci și patru, douăzeci, șaisprezece, doisprezece, opt, patru, zero. Am scăzut de șase ori: șase echipe.' } },
  { c: 'B', poza: 'arata', t: 'În probleme apare și expresia de atâtea ori mai puțin. Mara are treizeci de mărgele. Dan are de trei ori mai puține. Câte mărgele are Dan?', s: { obiecte: [{ k: 'mara', e: '👧', l: 'Mara: 30 de mărgele', m: 70, x: 170, y: 100 }, { k: 'dan', e: '👦', l: 'Dan: de 3 ori mai puține', m: 70, x: 450, y: 100 }], creta: [] } },
  { c: 'B', q: { text: 'Câte mărgele are Dan?', var: [10, 27, 90], corect: 10, bine: 'Bravo! De trei ori mai puțin înseamnă că împărțim: treizeci împărțit la trei egal zece.', rau: 'De trei ori mai puțin nu înseamnă cu trei mai puțin. Împărțim: treizeci împărțit la trei egal zece.' }, s: { creta: ['de 3 ori mai puțin: 30 : 3 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Cu trei mai puțin înseamnă scădere. De trei ori mai puțin înseamnă împărțire.', s: { creta: ['cu 3 mai puțin: 30 − 3 = 27', 'de 3 ori mai puțin: 30 : 3 = 10'], cretaY: 250 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi despre împărțire.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțirea', randuri: ['Împărțim în părți egale: 8 : 2 = 4.', 'Termenii: deîmpărțit, împărțitor, cât.', 'Scăderi repetate: 15 − 5 − 5 − 5 = 0, deci 15 : 5 = 3.', 'Proba: 18 : 3 = 6, pentru că 6 × 3 = 18.', 'De 3 ori mai puțin: împărțim la 3.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te: ce număr, înmulțit cu împărțitorul, dă deîmpărțitul?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6 : 2 = ?', 'Șase împărțit la doi. Cât face?', 3, [4, 12]),
    b('15 : 3 = ?', 'Cincisprezece împărțit la trei. Cât face?', 5, [12, 3]),
    b('🍎 12 mere la 4 copii. Câte primește fiecare?', 'Douăsprezece mere, împărțite frățește la patru copii. Câte mere primește fiecare?', 3, [8, 4], 'Dă pe rând câte un măr fiecărui copil, până se termină.'),
    // mediu
    e('În 40 : 5 = 8, care este împărțitorul?', 'În patruzeci împărțit la cinci egal opt, care număr este împărțitorul?', 5, [40, 8], 'Împărțitorul este numărul la care împărțim.'),
    e('28 − 7 − 7 − 7 − 7 = 0. Cât face 28 : 7?', 'Din douăzeci și opt am scăzut șapte de patru ori și am ajuns la zero. Cât face douăzeci și opt împărțit la șapte?', 4, [7, 21], 'Numără de câte ori ai scăzut șapte.'),
    e('Care este proba pentru 36 : 4 = 9?', 'Care este proba pentru treizeci și șase împărțit la patru egal nouă?', '9 × 4 = 36', ['36 − 4 = 32', '9 + 4 = 13'], 'La proba împărțirii înmulțim câtul cu împărțitorul.'),
    // de gândire
    e('Ionel are 50 de timbre. Ana are de 5 ori mai puține. Câte are Ana?', 'Ionel are cincizeci de timbre. Ana are de cinci ori mai puține. Câte timbre are Ana?', 10, [45, 55], 'De cinci ori mai puțin înseamnă că împărțim la cinci.'),
    e('? : 6 = 7. Care este numărul?', 'Un număr împărțit la șase dă șapte. Care este numărul?', 42, [13, 1], 'Folosește proba: înmulțește câtul cu împărțitorul.'),
  ];
}
