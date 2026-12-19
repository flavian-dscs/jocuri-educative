// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Înmulțirea ca adunare repetată, pe larg:
// grupuri egale, semnul și citirea („ori”), termenii (factori, produs), înmulțirea ca sărituri pe axă și ca rânduri și coloane,
// schimbarea ordinii factorilor, capcanele (grupuri neegale, confuzia cu adunarea, înmulțirea cu 1 și cu 0),
// probleme din viața reală și „de atâtea ori mai mult”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultirea-complet', baza: 'cl2-inmultirea', titlu: 'Înmulțirea: adunăm de mai multe ori', icon: '✖️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultirea-adunare-repetata'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// `grupuri` farfurii (sau alt „suport”), fiecare cu câte `cate[g]` obiecte (un număr = grupuri egale)
const farfurii = (grupuri, cate, e, suport = '🍽️', y = 110) => Array.from({ length: grupuri }, (_, g) => {
  const n = Array.isArray(cate) ? cate[g] : cate;
  const cx = Math.round((624 * (g + 1)) / (grupuri + 1));
  return [{ k: `f${g}`, e: suport, x: cx, y, m: grupuri > 3 ? 84 : 110 }, ...Array.from({ length: n }, (_, i) => ({ k: `f${g}o${i}`, e, x: cx + (i % 3 - 1) * 26, y: y - 10 + Math.floor(i / 3) * 26, m: 30 }))];
}).flat();
// obiecte așezate în `r` rânduri și `c` coloane
const grila = (r, c, e, y0 = 70) => Array.from({ length: r * c }, (_, i) => ({ k: `g${i}`, e, m: 44, x: Math.round(312 + ((i % c) - (c - 1) / 2) * 70), y: y0 + Math.floor(i / c) * 62 }));
// un rând de obiecte la fel
const sir = (n, e, l, y = 110, m = 64) => Array.from({ length: n }, (_, i) => ({ k: `s${i}`, e, l: i === 0 ? l : undefined, m, x: Math.round((624 * (i + 1)) / (n + 1)), y }));
// termenii înmulțirii, cu etichete
const termeni = (a, b, p) => [
  { k: 'f1', w: String(a), m: 56, x: 150, y: 110 }, { k: 'ori', w: '×', m: 56, x: 230, y: 110 }, { k: 'f2', w: String(b), m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'pr', w: String(p), m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];
// axa numerelor de la 0 la 12, cu broscuța care sare din 3 în 3
const AXA = [
  ...Array.from({ length: 13 }, (_, n) => ({ k: `a${n}`, w: String(n), m: 22, x: 60 + n * 42, y: 200, c: n % 3 === 0 ? '#86efac' : undefined, lumina: n % 3 === 0 && n > 0 })),
  { k: 'broasca', e: '🐸', m: 56, x: 60 + 12 * 42, y: 140 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg înmulțirea. Aflăm cum se numesc numerele ei și unde ne ajută în fiecare zi.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu deja să adun. De ce mai am nevoie de înmulțire?' },
  { c: 'B', poza: 'arata', t: 'Hai să vedem! Uite trei mâini, fiecare cu câte cinci degete. Câte degete sunt? Le numărăm adunând.', s: { obiecte: sir(3, '🖐️', '5 degete'), creta: ['5 + 5 + 5 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '5 + 5 + 5 = ?', rostit: 'Cinci plus cinci plus cinci. Cât fac?', var: [15, 10, 555], corect: 15, bine: 'Bravo! Am adunat cinci de trei ori: cinci, zece, cincisprezece.', rau: 'Numărăm din cinci în cinci: cinci, zece, cincisprezece. Am adunat cinci de trei ori.' } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la zece mâini. Ar trebui să scrii cinci plus cinci de zece ori! E lung și obositor. Înmulțirea ne ajută să scriem mai scurt.', s: { obiecte: [], creta: ['5 + 5 + 5 + 5 + 5 + 5 + 5 + 5 + 5 + 5', 'prea lung!'], cretaY: 160 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Bunica pune pe trei farfurii câte patru clătite. Adunăm: patru plus patru plus patru egal doisprezece. Patru apare de trei ori.', s: { obiecte: farfurii(3, 4, '🥞'), creta: ['4 + 4 + 4 = 12'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Mai scurt, scriem: trei ori patru egal doisprezece. Semnul înmulțirii seamănă cu un x mic și îl citim ori. Primul număr spune câte grupuri sunt, al doilea câte sunt în fiecare grup.', s: { creta: ['4 + 4 + 4 = 12', '!3 × 4 = 12'] } },
  { c: 'B', poza: 'arata', t: 'Numerele pe care le înmulțim se numesc factori. Rezultatul înmulțirii se numește produs. În trei ori patru egal doisprezece, factorii sunt trei și patru, iar produsul este doisprezece.', s: { obiecte: termeni(3, 4, 12), creta: [] } },
  { c: 'B', q: { text: '5 × 2 = 10. Care număr este produsul?', rostit: 'Cinci ori doi egal zece. Care număr este produsul?', var: [10, 5, 2], corect: 10, bine: 'Corect! Produsul este rezultatul: zece. Cinci și doi sunt factorii.', rau: 'Produsul este rezultatul înmulțirii, adică zece. Cinci și doi sunt factorii.' }, s: { obiecte: termeni(5, 2, '?'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Înmulțirea se vede și ca sărituri. Broscuța pleacă de la zero și sare de patru ori, câte trei pași: trei, șase, nouă, doisprezece. Patru ori trei egal doisprezece.', s: { obiecte: AXA, creta: ['0 → 3 → 6 → 9 → 12', '!4 × 3 = 12'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Și în grădină găsim înmulțiri. Lalelele stau în două rânduri, câte cinci pe rând. Două ori cinci egal zece lalele.', s: { obiecte: grila(2, 5, '🌷', 90), creta: ['2 × 5 = 10'], cretaY: 280 } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu le număr pe coloane. Sunt cinci coloane, câte două lalele.' },
  { c: 'B', poza: 'bucuros', t: 'Atunci scrii cinci ori doi, și iese tot zece! Dacă schimbăm locul factorilor, produsul rămâne același.', s: { creta: ['2 × 5 = 10', '!5 × 2 = 10'] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Pe patru crenguțe stau câte trei vrăbiuțe. Spune tu adunarea.', s: { obiecte: farfurii(4, 3, '🐦', '🌿'), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Trei plus trei plus trei egal nouă!', s: { creta: ['3 + 3 + 3 = 9'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Aproape! Ai uitat o crenguță. Sunt patru crenguțe, deci adunăm trei de patru ori. Câte grupuri avem, de atâtea ori scriem numărul.', s: { creta: ['3 + 3 + 3 + 3 = 12', '!4 × 3 = 12'] } },
  { c: 'B', q: { text: '2 + 2 + 2 + 2 + 2. De câte ori adunăm 2?', rostit: 'Doi plus doi plus doi plus doi plus doi. De câte ori am adunat doi?', var: [5, 2, 10], corect: 5, bine: 'Bravo! Am adunat doi de cinci ori, deci scriem cinci ori doi egal zece.', rau: 'Numărăm termenii: sunt cinci de doi. Scriem cinci ori doi egal zece.' }, s: { obiecte: farfurii(5, 2, '🍒'), creta: ['2 + 2 + 2 + 2 + 2 = ? × 2'] } },
  { c: 'B', q: { text: '6 × 3 = ?', rostit: 'Șase penare, în fiecare câte trei creioane. Șase ori trei. Cât fac?', var: [18, 9, 15], corect: 18, bine: 'Corect! Trei, șase, nouă, doisprezece, cincisprezece, optsprezece.', rau: 'Numărăm din trei în trei, de șase ori: trei, șase, nouă, doisprezece, cincisprezece, optsprezece.' }, s: { obiecte: farfurii(6, 3, '✏️', '👝'), creta: ['6 × 3 = ?'] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: înmulțim doar grupuri egale. Aici, pe farfurii sunt două, trei și patru prăjituri. Nu putem scrie înmulțire, doar adunare.', s: { obiecte: farfurii(3, [2, 3, 4], '🧁'), creta: ['2 + 3 + 4 = 9', 'grupuri diferite: nu e înmulțire'], cretaY: 260 } },
  { c: 'B', q: { text: 'Care adunare se poate scrie ca înmulțire?', var: ['7 + 7 + 7', '7 + 1 + 7', '3 + 4 + 5'], corect: '7 + 7 + 7', bine: 'Exact! Șapte apare de trei ori, deci trei ori șapte egal douăzeci și unu.', rau: 'Doar la șapte plus șapte plus șapte termenii sunt egali. Scriem trei ori șapte egal douăzeci și unu.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu amesteca înmulțirea cu adunarea. Trei ori doi nu face cinci! Trei plus doi face cinci. Trei ori doi înseamnă doi plus doi plus doi, adică șase.', s: { creta: ['3 + 2 = 5', '3 × 2 = 2 + 2 + 2 = 6'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unu și zero. Trei farfurii cu câte un măr: trei ori unu egal trei. Trei farfurii goale: trei ori zero egal zero.', s: { obiecte: farfurii(3, 1, '🍎'), creta: ['3 × 1 = 1 + 1 + 1 = 3', '3 × 0 = 0 + 0 + 0 = 0'], cretaY: 260 } },
  { c: 'B', q: { text: '8 × 0 = ?', rostit: 'Opt cutii goale. Opt ori zero. Cât fac?', var: [0, 8, 80], corect: 0, bine: 'Bravo! În opt cutii goale nu este nimic: zero.', rau: 'Adunăm zero de opt ori și tot zero obținem. Orice număr înmulțit cu zero dă zero.' }, s: { obiecte: sir(8, '📦', 'goală', 120, 54), creta: ['8 × 0 = ?'] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă din curtea școlii. În parcare sunt șapte biciclete. Fiecare bicicletă are două roți. Câte roți sunt în total?', s: { obiecte: sir(7, '🚲', '2 roți', 110, 56), creta: ['7 × 2 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '7 × 2 = ?', rostit: 'Șapte biciclete, câte două roți. Șapte ori doi. Câte roți?', var: [14, 9, 72], corect: 14, bine: 'Corect! Doi adunat de șapte ori face paisprezece roți.', rau: 'Numărăm din doi în doi, de șapte ori: doi, patru, șase, opt, zece, doisprezece, paisprezece.' } },
  { c: 'B', poza: 'arata', t: 'În probleme apare des expresia de atâtea ori mai mult. Ana are cinci timbre. Radu are de trei ori mai multe. Adică Radu are trei grupe de câte cinci timbre.', s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana: 5 timbre', m: 70, x: 170, y: 100 }, { k: 'radu', e: '👦', l: 'Radu: de 3 ori mai multe', m: 70, x: 450, y: 100 }], creta: [] } },
  { c: 'B', q: { text: 'Câte timbre are Radu?', var: [15, 8, 53], corect: 15, bine: 'Bravo! De trei ori mai mult înseamnă că înmulțim: trei ori cinci egal cincisprezece.', rau: 'De trei ori mai mult nu înseamnă cu trei mai mult. Înmulțim: trei ori cinci egal cincisprezece.' }, s: { creta: ['de 3 ori mai mult: 3 × 5 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu! Cu trei mai mult înseamnă adunare. De trei ori mai mult înseamnă înmulțire.', s: { creta: ['cu 3 mai mult: 5 + 3 = 8', 'de 3 ori mai mult: 3 × 5 = 15'], cretaY: 250 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi despre înmulțire.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea', randuri: ['Adunăm același număr: 3 × 4 = 4 + 4 + 4 = 12.', 'Numerele înmulțite sunt factori, rezultatul este produsul.', 'Înmulțim doar grupuri egale.', 'Schimbăm ordinea factorilor și produsul rămâne: 2 × 5 = 5 × 2.', 'De 3 ori mai mult: înmulțim cu 3.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună același număr de câte ori îți spune primul factor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('4 × 5 = ?', 'Patru ori cinci. Cât fac?', 20, [9, 45], 'Numără din cinci în cinci, de patru ori.'),
    b('3 + 3 + 3 + 3 + 3 = ? × 3', 'Trei plus trei plus trei plus trei plus trei. De câte ori adunăm trei?', 5, [3, 15], 'Numără de câte ori apare trei.'),
    b('6 × 1 = ?', 'Șase ori unu. Cât fac?', 6, [7, 1], 'Șase grupuri cu câte un singur obiect.'),
    // mediu
    e('9 × 2 = 18. Care este produsul?', 'Nouă ori doi egal optsprezece. Care număr este produsul?', 18, [9, 2], 'Produsul este rezultatul înmulțirii.'),
    e('5 × 0 = ?', 'Cinci ori zero. Cât fac?', 0, [5, 50], 'Cinci cutii goale: câte obiecte sunt în ele?'),
    e('🐞 6 buburuze, câte 6 picățele. Câte picățele?', 'Șase buburuze au câte șase picățele. Câte picățele au toate?', 36, [12, 30], 'Numără din șase în șase, de șase ori.'),
    // de gândire
    e('Ana are 4 nasturi. Ioana are de 2 ori mai mulți. Câți are Ioana?', 'Ana are patru nasturi. Ioana are de două ori mai mulți. Câți nasturi are Ioana?', 8, [6, 2], 'De două ori mai mult înseamnă că înmulțim cu doi.'),
    e('Ce este mai mare: 3 × 5 sau 3 + 5?', 'Ce este mai mare: trei ori cinci sau trei plus cinci?', '3 × 5', ['3 + 5', 'sunt egale'], 'Calculează pe rând: trei ori cinci înseamnă cinci adunat de trei ori.'),
  ];
}
