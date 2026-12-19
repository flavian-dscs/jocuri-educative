// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Proprietățile înmulțirii, pe larg:
// termenii (factori, produs), schimbarea ordinii factorilor (rânduri și coloane) și folosirea ei la tabla înmulțirii,
// înmulțirea cu 1 (n × 1 și 1 × n), înmulțirea cu 0 (n × 0 și 0 × n), factorul care lipsește,
// capcanele (confuzia cu adunarea, zero ori un număr, scăderea nu își schimbă ordinea), probleme din viața reală. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-proprietati-inmultire-complet', baza: 'cl2-proprietati-inmultire', titlu: 'Secretele înmulțirii: ordinea factorilor, ori 1 și ori 0', icon: '🔄', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-proprietati-inmultire'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// obiecte așezate pe rânduri; `rotit` = aceleași obiecte, cu rândurile făcute coloane (se mută animat).
// Obiectele de numărat stau în grupe de câte 5: după al cincilea de pe rând lăsăm un mic spațiu.
const GOL = 18;
const grila = (randuri, coloane, e, rotit = false, pas = 58, dy = 54) => {
  const R = rotit ? coloane : randuri, C = rotit ? randuri : coloane;
  const lat = (C - 1) * pas + Math.floor((C - 1) / 5) * GOL;
  const inalt = (R - 1) * dy + Math.floor((R - 1) / 5) * GOL;
  return Array.from({ length: randuri * coloane }, (_, n) => {
    const i = Math.floor(n / coloane), j = n % coloane;
    const [r, c] = rotit ? [j, i] : [i, j];
    return { k: `g${i}_${j}`, e, m: 40, x: Math.round(312 - lat / 2 + c * pas + Math.floor(c / 5) * GOL), y: Math.round(130 - inalt / 2 + r * dy + Math.floor(r / 5) * GOL) };
  });
};
// termenii înmulțirii, cu etichete
const TERMENI = [
  { k: 'f1', w: '5', m: 56, x: 150, y: 110 }, { k: 'ori', w: '×', m: 56, x: 230, y: 110 }, { k: 'f2', w: '2', m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'pr', w: '10', m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];
// patru copii, fiecare cu câte o minge
const COPII = ['👧', '👦', '🧒', '👧'];
const COPII_MINGI = COPII.flatMap((e, i) => [{ k: `c${i}`, e, m: 60, x: 120 + i * 128, y: 80 }, { k: `b${i}`, e: '⚽', m: 40, x: 120 + i * 128, y: 160 }]);
// un singur coș, cu patru pere
const UN_COS = [{ k: 'cos0', e: '🧺', l: 'un coș cu 4 pere', m: 110, x: 312, y: 150 }, ...[0, 1, 2, 3].map((i) => ({ k: `para${i}`, e: '🍐', m: 36, x: 252 + i * 40, y: 70 }))];
// trei coșuri goale
const COSURI_GOALE = [0, 1, 2].map((i) => ({ k: `cos${i}`, e: '🧺', l: 'gol', m: 100, x: 160 + i * 152, y: 120 }));
const BILET = [{ k: 'bilet', e: '🎟️', l: 'un bilet: 5 lei', m: 90, x: 312, y: 110 }];
const CUTII_GOALE = [0, 1, 2, 3, 4].map((i) => ({ k: `cutie${i}`, e: '📦', l: 'goală', m: 64, x: 104 + i * 104, y: 110 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm pe larg trei secrete ale înmulțirii. Cu ele înveți tabla înmulțirii mai repede și calculezi în gând.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că înmulțirea este o adunare repetată. Ce secrete mai are?', s: { obiecte: [], creta: ['2 × 5 = 5 + 5 = 10'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Întâi, numele. În cinci ori doi egal zece, numerele cinci și doi se numesc factori. Rezultatul, zece, se numește produs.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', q: { text: 'În 3 × 6 = 18, cum se numește 18?', rostit: 'În trei ori șase egal optsprezece, cum se numește optsprezece?', var: ['produs', 'factor', 'sumă'], corect: 'produs', bine: 'Bravo! Optsprezece este produsul. Trei și șase sunt factorii.', rau: 'Rezultatul înmulțirii se numește produs. Suma este rezultatul adunării.' }, s: { obiecte: [], creta: ['3 × 6 = 18'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul secret. În grădină sunt două rânduri de lalele, câte cinci pe fiecare rând. Două ori cinci egal zece.', s: { obiecte: grila(2, 5, '🌷'), creta: ['2 × 5 = 10'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Acum ne uităm la lalele din partea cealaltă. Vedem cinci rânduri, câte două pe fiecare rând. Sunt aceleași lalele!', s: { obiecte: grila(2, 5, '🌷', true), creta: ['2 × 5 = 10', '5 × 2 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: '5 × 2 = ?', rostit: 'Cinci ori doi. Cât fac?', var: [10, 7, 52], corect: 10, bine: 'Bravo! Tot zece lalele. Nu s-a pierdut și nu s-a adăugat niciuna.', rau: 'Sunt aceleași lalele, doar privite altfel: cinci ori doi egal tot zece.' } },
  { c: 'B', poza: 'bucuros', t: 'Dacă schimbăm ordinea factorilor, produsul rămâne același. Ai mai întâlnit asta la adunare: trei plus patru fac cât patru plus trei.', s: { obiecte: [], creta: ['!2 × 5 = 5 × 2', '3 + 4 = 4 + 3'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'La ce ne ajută? La tabla înmulțirii! Dacă știi că doi ori șapte fac paisprezece, știi deja și cât fac șapte ori doi. Înveți o înmulțire și primești două.', s: { creta: ['2 × 7 = 14', '7 × 2 = 14'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Al doilea secret. Patru copii primesc fiecare câte o minge. Patru ori unu egal patru: câți copii, atâtea mingi.', s: { obiecte: COPII_MINGI, creta: ['4 × 1 = 4'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Și invers: unu ori patru înseamnă un singur grup de patru. Un singur coș cu patru pere: tot patru pere.', s: { obiecte: UN_COS, creta: ['4 × 1 = 4', '1 × 4 = 4'], cretaY: 260 } },
  { c: 'B', q: { text: '1 × 9 = ?', rostit: 'Unu ori nouă. Cât fac?', var: [9, 1, 10], corect: 9, bine: 'Corect! Un singur grup de nouă înseamnă nouă. Când un factor este unu, produsul este celălalt factor.', rau: 'Unu ori nouă înseamnă nouă, luat o singură dată: nouă.' }, s: { obiecte: [], creta: ['1 × 9 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Al treilea secret. Avem trei coșuri, dar toate sunt goale. Câte pere sunt în ele? Trei ori zero: zero pere.', s: { obiecte: COSURI_GOALE, creta: ['3 × 0 = 0'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Și invers: un bilet la teatru costă cinci lei. Dacă nu cumperi niciun bilet, plătești zero lei. Zero ori cinci egal zero.', s: { obiecte: BILET, creta: ['3 × 0 = 0', '0 × 5 = 0'], cretaY: 250 } },
  { c: 'B', q: { text: '0 × 7 = ?', rostit: 'Zero ori șapte. Cât fac?', var: [0, 7, 1], corect: 0, bine: 'Perfect! Dacă un factor este zero, produsul este zero.', rau: 'Zero ori șapte înseamnă că nu luăm niciodată șapte. Produsul este zero.' }, s: { obiecte: [], creta: ['0 × 7 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Eu scriu o înmulțire, iar tu îmi spui ce secret te ajută. Șase ori unu?', s: { creta: ['6 × 1 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Un factor este unu, deci produsul este celălalt factor: șase!', s: { creta: ['!6 × 1 = 6'] } },
  { c: 'B', poza: 'arata', t: 'Bravo! Acum: opt ori trei egal douăzeci și patru. Cât face trei ori opt?', s: { creta: ['8 × 3 = 24', '3 × 8 = ?'], cretaY: 140 } },
  { c: 'C', poza: 'gandeste', t: 'Am schimbat doar ordinea factorilor. Produsul rămâne douăzeci și patru!', s: { creta: ['8 × 3 = 24', '!3 × 8 = 24'] } },
  { c: 'B', q: { text: 'Ce număr lipsește? 7 × ▢ = 7', rostit: 'Ce număr lipsește? Șapte ori cât fac șapte?', var: [1, 0, 7], corect: 1, bine: 'Corect! Șapte ori unu egal șapte. Numărul rămâne neschimbat când îl înmulțim cu unu.', rau: 'Șapte ori zero fac zero, iar șapte ori șapte fac patruzeci și nouă. Doar șapte ori unu fac șapte.' }, s: { creta: ['7 × ▢ = 7'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ce număr lipsește? ▢ × 9 = 0', rostit: 'Ce număr lipsește? Cât ori nouă fac zero?', var: [0, 1, 9], corect: 0, bine: 'Bravo! Zero ori nouă egal zero. Produsul este zero când un factor este zero.', rau: 'Unu ori nouă fac nouă, iar nouă ori nouă fac optzeci și unu. Doar zero ori nouă fac zero.' }, s: { creta: ['▢ × 9 = 0'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: încurcăm înmulțirea cu adunarea. Cinci plus unu fac șase, dar cinci ori unu fac cinci. Cinci plus zero fac cinci, dar cinci ori zero fac zero!', s: { creta: ['5 + 1 = 6', '5 × 1 = 5', '5 + 0 = 5', '5 × 0 = 0'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zero ori opt nu face opt! Înseamnă că luăm opt de zero ori, adică deloc. Zero ori zero fac tot zero, iar unu ori unu fac unu.', s: { creta: ['0 × 8 = 0', '0 × 0 = 0', '1 × 1 = 1'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ordinea se schimbă doar la adunare și la înmulțire. Șapte minus trei fac patru, dar din trei nu putem lua șapte. La scădere nu schimbăm ordinea!', s: { creta: ['7 × 3 = 3 × 7', '7 + 3 = 3 + 7', '7 − 3 = 4', '3 − 7 nu se poate'], cretaY: 110 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă. În sala de spectacole sunt patru rânduri cu câte șase scaune. Ana spune că sunt șase coloane cu câte patru scaune. Amândouă socotelile sunt bune?', s: { obiecte: grila(4, 6, '💺'), creta: ['4 × 6 = 6 × 4'], cretaY: 290 } },
  { c: 'B', q: { text: '4 × 6 = 6 × 4 = ?', rostit: 'Patru ori șase egal șase ori patru. Câte scaune sunt?', var: [24, 10, 46], corect: 24, bine: 'Corect! Douăzeci și patru de scaune, oricum le-am număra: pe rânduri sau pe coloane.', rau: 'Patru rânduri a câte șase scaune: șase, doisprezece, optsprezece, douăzeci și patru. Pe coloane iese la fel.' } },
  { c: 'B', poza: 'arata', t: 'Încă o problemă. Ioana are cinci cutii de bomboane, dar toate sunt goale. Câte bomboane are Ioana?', s: { obiecte: CUTII_GOALE, creta: ['5 × 0 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '📦 5 cutii goale. Câte bomboane?', rostit: 'Cinci cutii, cu câte zero bomboane în fiecare. Câte bomboane are Ioana?', var: [0, 5, 1], corect: 0, bine: 'Bravo! Cinci ori zero egal zero. Ioana nu are nicio bomboană.', rau: 'În fiecare cutie sunt zero bomboane. Cinci ori zero egal zero.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele trei secrete ale înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Secretele înmulțirii', randuri: ['Factorii înmulțiți dau produsul.', 'Schimbăm ordinea factorilor, produsul rămâne: 2 × 5 = 5 × 2.', 'Un factor este 1? Produsul este celălalt factor: 1 × 9 = 9.', 'Un factor este 0? Produsul este 0: 0 × 7 = 0.', 'Atenție: 5 + 1 = 6, dar 5 × 1 = 5.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Schimbarea ordinii factorilor nu schimbă produsul. Ori unu, numărul rămâne la fel. Ori zero, produsul este zero.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6 × 3 = 3 × ?', 'Șase ori trei egal trei ori cât?', 6, [3, 18]),
    b('1 × 8 = ?', 'Unu ori opt. Cât fac?', 8, [1, 9]),
    b('9 × 0 = ?', 'Nouă ori zero. Cât fac?', 0, [9, 1]),
    // mediu
    e('1 × 1 = ?', 'Unu ori unu. Cât fac?', 1, [0, 2], 'Un singur grup cu un singur obiect.'),
    e('5 × 4 = 20, deci 4 × 5 = ?', 'Cinci ori patru egal douăzeci. Cât face patru ori cinci?', 20, [9, 45]),
    e('🍰 3 farfurii, pe fiecare câte o prăjitură. Câte prăjituri?', 'Sunt trei farfurii, pe fiecare câte o prăjitură. Câte prăjituri sunt?', 3, [4, 1], 'Câte farfurii, atâtea prăjituri: înmulțești cu unu.'),
    // de gândire
    e('Ce număr lipsește? ▢ × 6 = 6 × 7', 'Ce număr lipsește? Cât ori șase egal șase ori șapte?', 7, [6, 1], 'Schimbă ordinea factorilor din dreapta.'),
    e('Care este mai mare: 9 × 1 sau 1 × 9?', 'Care produs este mai mare: nouă ori unu sau unu ori nouă?', 'sunt egale', ['9 × 1', '1 × 9']),
  ];
}
