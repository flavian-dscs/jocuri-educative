// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre metoda mersului invers – ce știm deja (aflarea
// numărului necunoscut prin operația inversă); operațiile inverse și cuvintele care le ascund („cu … mai mult”, „de … ori
// mai mic”, „jumătate”, „dublul”); când folosim metoda și cele două reguli (ordinea inversă, operația inversă), proba mergând
// înainte; un lanț de patru operații, pas cu pas; drumul înapoi scris ca un singur exercițiu, cu paranteze rotunde și pătrate;
// exersăm cu un cofetar; capcane (ordinea, jumătatea, două operații într-o propoziție, „jumătate din rest”); aplicații (drum
// cu bicicleta, ora de trezire). Programa: „probleme care se rezolvă prin operațiile aritmetice cunoscute; metoda mersului
// invers”. Probleme originale. Variantele De bază și Completă: cl4-mersul-invers(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-mersul-invers-integral', baza: 'cl4-mersul-invers', titlu: 'Probleme: metoda mersului invers', icon: '🔙', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-mersului-invers'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Operațiile inverse', 'Regulile metodei', 'Pas cu pas', 'Cu paranteze', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// enunțul problemei, rând cu rând, pe cartonașe
const enunt = (p, randuri, y = 65, dy = 52) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: y + i * dy }));
// drumul problemei: sus, mergând înainte (numere în cartonașe, operațiile în verde); jos, drumul înapoi (operațiile inverse, în roșu)
// jos = aceeași lungime, '' unde nu am ajuns încă; lum = pozițiile luminate de jos
const xd = (n, i) => Math.round((624 * (i + 1)) / (n + 1));
const drum = (sus, jos = [], lum = []) => {
  const n = sus.length, mic = n > 7;
  const cel = (k, w, i, y, culOp, aprins) => ({ k, w, box: i % 2 === 0, bg: w === '?' ? '#fde68a' : '#fffbea', c: i % 2 ? culOp : undefined, m: i % 2 ? (mic ? 18 : 22) : (mic ? 22 : 26), x: xd(n, i), y, lumina: aprins });
  return [
    { k: 'etS', w: 'înainte →', m: 18, c: '#93c5fd', x: 312, y: 60 },
    ...sus.map((w, i) => cel(`s${i}`, w, i, 110, '#86efac', false)),
    ...(jos.some(Boolean) ? [{ k: 'etJ', w: '← înapoi', m: 18, c: '#fca5a5', x: 312, y: 170 }] : []),
    ...jos.map((w, i) => (w ? cel(`j${i}`, w, i, 215, '#fca5a5', lum.includes(i)) : null)).filter(Boolean),
  ];
};
// drumul spre școală și înapoi: aceleași locuri, în ordine inversă
const LOCURI = [['🏠', 'acasă'], ['🥐', 'brutăria'], ['🌳', 'parcul'], ['🏫', 'școala']];
const spreScoala = (inapoi = false) => [
  ...LOCURI.map(([e, l], i) => ({ k: `loc${i}`, e, l, m: 54, x: 110 + i * 135, y: 95 })),
  { k: 'sens', w: inapoi ? '← înapoi: școala, parcul, brutăria, acasă' : 'dus: acasă, brutăria, parcul, școala →', m: 20, c: inapoi ? '#fca5a5' : '#93c5fd', x: 312, y: 185 },
];
// perechile de operații inverse, pe cartonașe
const op = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 24, x, y });
const INVERSE = [
  op('i1', '+ 15', 200, 90, '#bbf7d0'), { k: 'i1s', w: '⇄', m: 30, x: 312, y: 90 }, op('i2', '− 15', 424, 90, '#fecaca'),
  op('i3', '× 4', 200, 160, '#bbf7d0'), { k: 'i3s', w: '⇄', m: 30, x: 312, y: 160 }, op('i4', ': 4', 424, 160, '#fecaca'),
];

// numărul gândit: × 3, − 40, : 5, + 18 → 58 (numărul este 80)
const GAND = ['?', '× 3', '?', '− 40', '?', ': 5', '?', '+ 18', '58'];
// cofetarul: − 48 (vândute), : 4 (în 4 tăvi), + 6 (în fiecare tavă) → 30 (a copt 144)
const TAVI = ['?', '− 48', '?', ': 4', '?', '+ 6', '30'];
// Dana: cheltuie jumătate (: 2) și încă 10 lei (− 10) → 35 (avea 90 de lei)
const DANA = ['?', ': 2', '?', '− 10', '35'];
// Ilie: cheltuie jumătate (: 2), apoi jumătate din rest (: 2) → 30 (avea 120 de lei)
const ILIE = ['?', ': 2', '?', ': 2', '30'];
// bicicleta: după ziua 1 rămâne jumătate (: 2), după ziua 2 rămâne jumătate din rest minus 5 (: 2, − 5) → 25 (drumul are 120 km)
const BICI = ['?', ': 2', '?', ': 2', '?', '− 5', '25'];
// dimineața Anei, în minute: mic dejun 25, îmbrăcat 15, drum 20 → la școală la 8:00 (se trezește la 7:00)
const ORA = ['?', '+ 25', '?', '+ 15', '?', '+ 20', '8:00'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre metoda mersului invers. Știm cum se termină o poveste cu numere și aflăm cum a început.', s: { obiecte: [{ k: 'em', e: '🔙', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică pornim de la sfârșit? Cum se poate?' },
  { c: 'B', poza: 'arata', t: 'Ca pe drumul de la școală. Dimineața treci pe lângă brutărie, apoi prin parc și ajungi la școală. La întoarcere, treci prin aceleași locuri, dar în ordine inversă.', s: { obiecte: spreScoala(true) } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim cum aflăm un număr necunoscut. Dacă un număr plus douăzeci și cinci face șaizeci, îl aflăm prin scădere. Dacă un număr minus zece face douăzeci, îl aflăm prin adunare.', s: { obiecte: [], creta: ['? + 25 = 60  →  ? = 60 − 25 = 35', '? − 10 = 20  →  ? = 20 + 10 = 30'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'La fel la înmulțire și împărțire. Un număr înmulțit cu patru dă treizeci și șase: îl aflăm prin împărțire. Un număr împărțit la cinci dă șapte: îl aflăm prin înmulțire.', s: { creta: ['? + 25 = 60  →  ? = 60 − 25 = 35', '? − 10 = 20  →  ? = 20 + 10 = 30', '? × 4 = 36  →  ? = 36 : 4 = 9', '? : 5 = 7  →  ? = 7 × 5 = 35'] } },
  { c: 'B', q: { text: '? − 18 = 32. Care este numărul?', rostit: 'Un număr minus optsprezece face treizeci și doi. Care este numărul?', var: [50, 14, 40], corect: 50, bine: 'Bravo! Scăderea o desfacem prin adunare: treizeci și doi plus optsprezece fac cincizeci.', rau: 'Numărul necunoscut este descăzutul. Îl aflăm prin adunare: treizeci și doi plus optsprezece fac cincizeci.' }, s: { creta: ['? − 18 = 32'], cretaY: 140 } },
  { c: 'B', q: { text: '? : 6 = 9. Care este numărul?', rostit: 'Un număr împărțit la șase face nouă. Care este numărul?', var: [54, 15, 3], corect: 54, bine: 'Corect! Împărțirea o desfacem prin înmulțire: nouă ori șase fac cincizeci și patru.', rau: 'Numărul necunoscut este deîmpărțitul. Îl aflăm prin înmulțire: nouă ori șase fac cincizeci și patru.' }, s: { creta: ['? : 6 = 9'], cretaY: 140 } },
  { c: 'B', poza: 'bucuros', t: 'Vezi? Un pas îl desfacem cu operația inversă. Metoda mersului invers face la fel, dar pe mai mulți pași, unul după altul.' },

  // Operațiile inverse
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare operație are o operație inversă, care o desface. Adunarea și scăderea sunt inverse una alteia. La fel, înmulțirea și împărțirea.', s: { obiecte: INVERSE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'În probleme, operațiile se ascund în cuvinte. Cu atât mai mult înseamnă adunare, deci înapoi scădem. Cu atât mai puțin înseamnă scădere, deci înapoi adunăm.', s: { obiecte: [], creta: ['cu 15 mai mult: + 15   → înapoi: − 15', 'cu 15 mai puțin: − 15   → înapoi: + 15'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'De atâtea ori mai mare înseamnă înmulțire, deci înapoi împărțim. De atâtea ori mai mic înseamnă împărțire, deci înapoi înmulțim. Jumătate înseamnă împărțit la doi, iar dublul înseamnă ori doi.', s: { creta: ['cu 15 mai mult: + 15   → înapoi: − 15', 'cu 15 mai puțin: − 15   → înapoi: + 15', 'de 3 ori mai mare: × 3   → înapoi: : 3', 'de 3 ori mai mic: : 3   → înapoi: × 3', 'jumătate: : 2   → înapoi: × 2', 'dublul: × 2   → înapoi: : 2'], cretaY: 60 } },
  { c: 'B', q: { text: 'Un număr a devenit de 4 ori mai mare. Ce facem înapoi?', rostit: 'Un număr a devenit de patru ori mai mare. Ce facem pe drumul înapoi?', var: ['împărțim la patru', 'înmulțim cu patru', 'scădem patru'], corect: 'împărțim la patru', bine: 'Corect! De patru ori mai mare înseamnă ori patru, iar înapoi desfacem prin împărțire.', rau: 'De patru ori mai mare înseamnă înmulțire cu patru. Inversa ei este împărțirea la patru.' } },
  { c: 'B', q: { text: 'Prețul unei jucării a scăzut cu 15 lei. Acum costă 60 de lei. Cât costa înainte?', rostit: 'Prețul unei jucării a scăzut cu cincisprezece lei. Acum costă șaizeci de lei. Cât costa înainte?', var: [75, 45, 60], corect: 75, bine: 'Bravo! Prețul a scăzut, deci înapoi adunăm: șaizeci plus cincisprezece fac șaptezeci și cinci de lei.', rau: 'Cuvântul a scăzut ne păcălește. Prețul vechi era mai mare, deci înapoi adunăm: șaptezeci și cinci de lei.' } },

  // Regulile metodei
  { cap: 3, c: 'B', poza: 'arata', t: 'Metoda mersului invers se folosește când știm rezultatul de la sfârșit și toate operațiile făcute, dar nu știm numărul de la început. Îl aflăm pornind de la rezultat.', s: { obiecte: spreScoala(false), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Metoda are două reguli. Prima: luăm operațiile în ordine inversă, de la ultima la prima. A doua: la fiecare pas facem operația inversă. Ca pe drumul spre casă.', s: { obiecte: spreScoala(true), creta: ['1. ordinea inversă: de la ultima operație la prima', '2. la fiecare pas: operația inversă'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Și cum știu că am aflat numărul bun?' },
  { c: 'B', poza: 'bucuros', t: 'Faci proba: pornești de la numărul găsit și mergi înainte, cu operațiile din problemă. Dacă ajungi la rezultatul din enunț, ai lucrat bine.', s: { creta: ['1. ordinea inversă: de la ultima operație la prima', '2. la fiecare pas: operația inversă', '!proba: mergem înainte și ajungem la rezultat'] } },
  { c: 'B', q: { text: 'Cu ce începem drumul înapoi?', var: ['cu inversa ultimei operații', 'cu prima operație din problemă', 'cu numărul de la început'], corect: 'cu inversa ultimei operații', bine: 'Bravo! Ce a fost ultimul vine primul, și facem operația inversă.', rau: 'Pe drumul înapoi pornim de la rezultat. Întâi desfacem ultima operație, cu inversa ei.' } },
  { c: 'B', poza: 'arata', t: 'Așa se rezolvă multe feluri de probleme: un număr gândit, banii cheltuiți pe rând, un drum parcurs în mai multe zile sau timpul unor activități, una după alta.', s: { obiecte: [{ k: 'e1', e: '🤔', l: 'numărul gândit', m: 60, x: 90, y: 150 }, { k: 'e2', e: '💰', l: 'bani cheltuiți', m: 60, x: 237, y: 150 }, { k: 'e3', e: '🚲', l: 'drumul parcurs', m: 60, x: 386, y: 150 }, { k: 'e4', e: '⏰', l: 'timpul', m: 60, x: 534, y: 150 }], creta: [] } },

  // Pas cu pas
  { cap: 4, c: 'B', poza: 'arata', t: 'M-am gândit la un număr. L-am înmulțit cu trei, am scăzut patruzeci, am împărțit la cinci, apoi am adunat optsprezece. Am obținut cincizeci și opt. La ce număr m-am gândit?', s: { obiecte: drum(GAND), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desenăm dedesubt drumul înapoi. Ultima operație a fost plus optsprezece, deci începem cu minus optsprezece: cincizeci și opt minus optsprezece fac patruzeci.', s: { obiecte: drum(GAND, ['', '', '', '', '', '', '40', '− 18', '58'], [6]) } },
  { c: 'B', q: { text: '40 × 5 = ?', rostit: 'Înainte am împărțit la cinci. Înapoi înmulțim: patruzeci ori cinci. Cât fac?', var: [200, 8, 45], corect: 200, bine: 'Bravo! Patruzeci ori cinci fac două sute.', rau: 'Împărțirea la cinci se desface prin înmulțire cu cinci: patruzeci ori cinci fac două sute.' }, s: { obiecte: drum(GAND, ['', '', '', '', '200', '× 5', '40', '− 18', '58'], [4]) } },
  { c: 'B', q: { text: '200 + 40 = ?', rostit: 'Înainte am scăzut patruzeci. Înapoi adunăm: două sute plus patruzeci. Cât fac?', var: [240, 160, 280], corect: 240, bine: 'Corect! Două sute plus patruzeci fac două sute patruzeci.', rau: 'Scăderea se desface prin adunare: două sute plus patruzeci fac două sute patruzeci.' }, s: { obiecte: drum(GAND, ['', '', '240', '+ 40', '200', '× 5', '40', '− 18', '58'], [2]) } },
  { c: 'B', poza: 'arata', t: 'Ultimul pas înapoi: la început am înmulțit cu trei, deci acum împărțim la trei. Două sute patruzeci împărțit la trei fac optzeci. Numărul gândit este optzeci.', s: { obiecte: drum(GAND, ['80', ': 3', '240', '+ 40', '200', '× 5', '40', '− 18', '58'], [0]) } },
  { c: 'B', poza: 'arata', t: 'Proba, mergând înainte: optzeci ori trei fac două sute patruzeci, minus patruzeci fac două sute, împărțit la cinci fac patruzeci, plus optsprezece fac cincizeci și opt. Exact rezultatul!', s: { obiecte: drum(['80', '× 3', '240', '− 40', '200', ': 5', '40', '+ 18', '58']), creta: ['Proba: 80 × 3 − 40 = 200, 200 : 5 + 18 = 58 ✓'], cretaY: 230 } },

  // Cu paranteze
  { cap: 5, c: 'B', poza: 'arata', t: 'Drumul înapoi îl putem scrie și ca un singur exercițiu. Primul pas înapoi stă în paranteza cea mai dinăuntru. Când avem paranteze una în alta, înăuntru punem paranteze rotunde, iar în afară paranteze pătrate.', s: { obiecte: [], creta: ['[(58 − 18) × 5 + 40] : 3'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Calculăm întâi în parantezele rotunde, apoi în cele pătrate, apoi ce a rămas. Ajungem tot la optzeci.', s: { creta: ['[(58 − 18) × 5 + 40] : 3 =', '= [40 × 5 + 40] : 3 =', '= [200 + 40] : 3 =', '= 240 : 3 = 80'] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă scriu fără paranteze? Cincizeci și opt minus optsprezece ori cinci…' },
  { c: 'B', poza: 'arata', t: 'Atunci s-ar face întâi înmulțirea, nu scăderea, și ai obține alt rezultat. Parantezele păstrează ordinea pașilor de pe drumul înapoi.', s: { creta: ['58 − 18 × 5 = 58 − 90 → nu se poate!', '!(58 − 18) × 5 = 40 × 5 = 200'], cretaY: 120 } },
  { c: 'B', q: { text: 'Un număr × 2, apoi + 30, dă 100. Ce exercițiu scriem înapoi?', rostit: 'Un număr înmulțit cu doi, apoi adunat cu treizeci, dă o sută. Ce exercițiu scriem pentru drumul înapoi?', var: ['(100 − 30) : 2', '(100 : 2) − 30', '(100 + 30) × 2'], corect: '(100 − 30) : 2', bine: 'Bravo! Întâi desfacem ultima operație, plus treizeci: scădem treizeci, în paranteză. Apoi împărțim la doi.', rau: 'Ultima operație a fost plus treizeci, deci prima o desfacem, în paranteză: o sută minus treizeci. Apoi împărțim la doi.' }, s: { creta: ['? × 2 + 30 = 100'], cretaY: 140 } },
  { c: 'B', q: { text: '(100 − 30) : 2 = ?', rostit: 'Cât face o sută minus treizeci, totul împărțit la doi?', var: [35, 70, 85], corect: 35, bine: 'Corect! Șaptezeci împărțit la doi fac treizeci și cinci. Proba: treizeci și cinci ori doi fac șaptezeci, plus treizeci fac o sută.', rau: 'Întâi paranteza: o sută minus treizeci fac șaptezeci. Apoi șaptezeci împărțit la doi fac treizeci și cinci.' }, s: { creta: ['(100 − 30) : 2 = ?'] } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Un cofetar a vândut dimineața patruzeci și opt de prăjituri. Pe cele rămase le-a pus în mod egal în patru tăvi, apoi a mai adăugat în fiecare tavă câte șase. Acum într-o tavă sunt treizeci. Câte prăjituri a copt?', s: { obiecte: drum(TAVI), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pe drum sunt: minus patruzeci și opt, apoi împărțit la patru, apoi plus șase. Înapoi: treizeci minus șase fac douăzeci și patru, ori patru fac nouăzeci și șase, plus patruzeci și opt fac o sută patruzeci și patru!', s: { obiecte: drum(TAVI, ['144', '+ 48', '96', '× 4', '24', '− 6', '30'], [0]) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Iar într-un singur exercițiu: treizeci minus șase, totul ori patru, plus patruzeci și opt. Proba: o sută patruzeci și patru minus patruzeci și opt fac nouăzeci și șase, împărțit la patru fac douăzeci și patru, plus șase fac treizeci.', s: { creta: ['(30 − 6) × 4 + 48 = 144', 'Proba: (144 − 48) : 4 + 6 = 30 ✓'], cretaY: 270 } },
  { c: 'B', q: { text: 'Un număr : 6, apoi − 25, dă 75. Care este numărul?', rostit: 'Acum lucrezi fără ajutor. M-am gândit la un număr, l-am împărțit la șase, am scăzut douăzeci și cinci și am obținut șaptezeci și cinci. Care este numărul?', var: [600, 300, 100], corect: 600, bine: 'Perfect! Șaptezeci și cinci plus douăzeci și cinci fac o sută, iar o sută ori șase fac șase sute.', rau: 'Înapoi: întâi adunăm douăzeci și cinci și ajungem la o sută. Apoi înmulțim cu șase: șase sute.' }, s: { obiecte: drum(['?', ': 6', '?', '− 25', '75']), creta: [] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: ordinea. Un număr plus douăzeci, apoi ori trei, dă nouăzeci. Dacă scădem întâi douăzeci, ajungem la șaptezeci, care nu se împarte exact la trei. Semn că am greșit ordinea! Corect: nouăzeci împărțit la trei, apoi minus douăzeci: zece.', s: { obiecte: drum(['?', '+ 20', '?', '× 3', '90'], ['10', '− 20', '30', ': 3', '90'], [0]) } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: jumătatea. Cine cheltuie jumătate din bani rămâne tot cu jumătate. Pe drumul înapoi, jumătatea rămasă o înmulțim cu doi, nu o împărțim din nou!', s: { obiecte: [], creta: ['a cheltuit jumătate, i-au rămas 40 de lei', 'greșit: 40 : 2 = 20', '!corect: 40 × 2 = 80 de lei'], cretaY: 120 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: două operații ascunse într-o propoziție. Dana a cheltuit jumătate din bani și încă zece lei, iar i-au rămas treizeci și cinci. Sunt doi pași: împărțit la doi, apoi minus zece.', s: { obiecte: drum(DANA), creta: ['jumătate din bani și încă 10 lei: : 2, apoi − 10'], cretaY: 280 } },
  { c: 'B', q: { text: 'Câți lei avea Dana?', var: [90, 80, 50], corect: 90, bine: 'Bravo! Treizeci și cinci plus zece fac patruzeci și cinci, ori doi fac nouăzeci. Proba: jumătate din nouăzeci este patruzeci și cinci, minus zece rămân treizeci și cinci.', rau: 'Ultimul pas a fost minus zece, deci întâi adunăm: patruzeci și cinci. Apoi dublăm: nouăzeci de lei.' }, s: { obiecte: drum(DANA, ['90', '× 2', '45', '+ 10', '35'], [0]) } },
  { c: 'B', q: { text: 'Ilie a cheltuit jumătate din bani, apoi jumătate din rest. I-au rămas 30 de lei. Câți lei avea?', rostit: 'Ilie a cheltuit jumătate din bani, apoi jumătate din ce i-a rămas. Acum are treizeci de lei. Câți lei avea la început?', var: [120, 60, 90], corect: 120, bine: 'Corect! Restul înseamnă ce rămăsese. Treizeci ori doi fac șaizeci, iar șaizeci ori doi fac o sută douăzeci.', rau: 'Sunt două jumătăți, una după alta. Înapoi dublăm de două ori: treizeci, șaizeci, o sută douăzeci.' }, s: { obiecte: drum(ILIE), creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Mihai și tatăl lui au mers cu bicicleta trei zile. În prima zi au parcurs jumătate din drum. A doua zi, jumătate din rest și încă cinci kilometri. A treia zi, ultimii douăzeci și cinci de kilometri. Cât de lung a fost drumul?', s: { obiecte: enunt('b', ['🚲 ziua 1: jumătate din drum', '🚲 ziua 2: jumătate din rest și încă 5 km', '🚲 ziua 3: ultimii 25 km']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desenăm cât a rămas din drum după fiecare zi. După prima zi rămâne jumătate. După a doua, jumătate din rest, minus cinci kilometri. Rămân douăzeci și cinci de kilometri.', s: { obiecte: drum(BICI) } },
  { c: 'B', q: { text: 'Cât de lung a fost tot drumul?', rostit: 'Mergi înapoi de la douăzeci și cinci. Câți kilometri a avut tot drumul?', var: ['120 km', '60 km', '110 km'], corect: '120 km', bine: 'Bravo! Douăzeci și cinci plus cinci fac treizeci, ori doi fac șaizeci, ori doi fac o sută douăzeci de kilometri.', rau: 'Înapoi: întâi plus cinci, treizeci. Apoi dublăm de două ori: șaizeci, apoi o sută douăzeci de kilometri.' }, s: { obiecte: drum(BICI, ['120', '× 2', '60', '× 2', '30', '+ 5', '25'], [0]) } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba! În prima zi, șaizeci de kilometri, rămân șaizeci. A doua zi, treizeci și încă cinci, rămân douăzeci și cinci. Exact cât au mers a treia zi!' },
  { c: 'B', poza: 'arata', t: 'Mersul invers ne ajută și dimineața. Ana trebuie să fie la școală la ora opt. Micul dejun durează douăzeci și cinci de minute, se îmbracă în cincisprezece minute, iar drumul durează douăzeci de minute.', s: { obiecte: drum(ORA), creta: ['pașii sunt în minute: mic dejun, îmbrăcat, drum'], cretaY: 280 } },
  { c: 'B', q: { text: 'La ce oră trebuie să se trezească Ana?', rostit: 'Pornește de la ora opt și scade minutele, de la ultimul pas la primul. La ce oră trebuie să se trezească Ana?', var: ['ora șapte', 'ora șapte și douăzeci', 'ora nouă'], corect: 'ora șapte', bine: 'Bravo! Opt fără douăzeci înseamnă șapte și patruzeci. Minus cincisprezece minute, șapte și douăzeci și cinci. Minus douăzeci și cinci de minute, ora șapte fix.', rau: 'Înapoi scădem minutele: de la ora opt, minus douăzeci, minus cincisprezece, minus douăzeci și cinci. Ajungem la ora șapte fix.' }, s: { obiecte: drum(ORA, ['7:00', '− 25', '7:25', '− 15', '7:40', '− 20', '8:00'], [0]), creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Folosim mersul invers când știm rezultatul și operațiile, dar nu și numărul de la început.', 'Pornim de la rezultat și luăm operațiile de la ultima la prima.', 'La fiecare pas facem operația inversă: plus cu minus, ori cu împărțit.', 'Jumătatea rămasă o înmulțim cu doi.', 'Drumul înapoi se scrie și ca un exercițiu cu paranteze rotunde și pătrate.', 'Proba: pornim de la numărul găsit, mergem înainte și ajungem la rezultat.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Metoda mersului invers: știm rezultatul de la sfârșit și operațiile, aflăm numărul de la început.',
    'Regula 1: luăm operațiile în ordine inversă, de la ultima la prima.',
    'Regula 2: la fiecare pas facem operația inversă: adunarea ↔ scăderea, înmulțirea ↔ împărțirea.',
    'Cuvintele ascund operații: „cu 5 mai mult” = + 5; „de 3 ori mai mic” = : 3; „jumătate” = : 2; „dublul” = × 2.',
    'Jumătatea rămasă (sau jumătatea din rest) se înmulțește cu 2 pe drumul înapoi.',
    'Drumul înapoi se scrie ca un singur exercițiu: [(58 − 18) × 5 + 40] : 3 = 80.',
    'Proba: pornim de la numărul găsit, mergem înainte și trebuie să obținem rezultatul din problemă.',
  ],
  cuvinte: [
    { cuvant: 'operație inversă', sens: 'operația care o desface pe alta (scăderea desface adunarea)' },
    { cuvant: 'rest', sens: 'ce a rămas după ce s-a cheltuit sau s-a parcurs o parte' },
    { cuvant: 'dublul', sens: 'de două ori mai mult' },
    { cuvant: 'proba', sens: 'verificarea rezultatului, mergând înainte' },
  ],
  intrebari: [
    { q: 'M-am gândit la un număr, l-am înmulțit cu 4 și am adunat 12. Am obținut 60. Care este numărul?', r: '12, pentru că (60 − 12) : 4 = 12' },
    { q: 'Ce facem înapoi dacă în problemă scrie „a devenit de 5 ori mai mic”?', r: 'înmulțim cu 5' },
    { q: 'Ana a cheltuit jumătate din bani și i-au rămas 45 de lei. Câți lei avea?', r: '90 de lei (45 × 2)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pornește de la rezultat. Ia operațiile de la ultima la prima și fă-o pe fiecare invers.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Operația inversă adunării este…', 'Care este operația inversă adunării?', 'scăderea', ['înmulțirea', 'împărțirea'], 'Adunarea o desfacem luând înapoi ce am adăugat.'),
    e('Un număr + 125 dă 400. Care este numărul?', 'Un număr adunat cu o sută douăzeci și cinci dă patru sute. Care este numărul?', 275, [525, 325], 'Adunarea se desface prin scădere: patru sute minus o sută douăzeci și cinci.'),
    e('Cu ce începem drumul înapoi?', 'Cu ce începem drumul înapoi, la metoda mersului invers?', 'cu inversa ultimei operații', ['cu prima operație', 'cu o ghicire']),
    e('Un număr a devenit „de 5 ori mai mic”. Ce facem înapoi?', 'Un număr a devenit de cinci ori mai mic. Ce facem pe drumul înapoi?', 'înmulțim cu 5', ['împărțim la 5', 'adunăm 5'], 'De cinci ori mai mic înseamnă împărțit la cinci.'),
    // mediu
    e('Un număr × 4, apoi − 30, dă 90. Care este numărul?', 'Un număr înmulțit cu patru, apoi micșorat cu treizeci, dă nouăzeci. Care este numărul?', 30, [15, 120], 'Înapoi: întâi plus treizeci, apoi împărțit la patru.'),
    e('Un număr × 3, apoi + 12, dă 60. Ce exercițiu scriem înapoi?', 'Un număr înmulțit cu trei, apoi adunat cu doisprezece, dă șaizeci. Ce exercițiu scriem pentru drumul înapoi?', '(60 − 12) : 3', ['(60 : 3) − 12', '(60 + 12) × 3'], 'Ultima operație o desfacem prima, în paranteză.'),
    e('Un număr dublat, apoi micșorat cu 14, dă 50. Care este numărul?', 'Un număr a fost dublat, apoi micșorat cu paisprezece, și am obținut cincizeci. Care este numărul?', 32, [18, 128], 'Înapoi: plus paisprezece, apoi împărțit la doi.'),
    e('Un număr : 3, apoi + 45, apoi × 2 dă 150. Care este numărul?', 'Un număr împărțit la trei, apoi adunat cu patruzeci și cinci, apoi înmulțit cu doi, dă o sută cincizeci. Care este numărul?', 90, [30, 360], 'Înapoi: împărțit la doi, minus patruzeci și cinci, apoi ori trei.'),
    e('💰 Ion a cheltuit jumătate din bani și încă 20 de lei. I-au rămas 40 de lei. Câți lei avea?', 'Ion a cheltuit jumătate din bani și încă douăzeci de lei. I-au rămas patruzeci de lei. Câți lei avea?', 120, [100, 80], 'Sunt doi pași: împărțit la doi, apoi minus douăzeci. Înapoi: plus douăzeci, apoi ori doi.'),
    // de gândire
    e('🚆 La o stație au coborât jumătate din călători, apoi au urcat 36. Acum sunt 150. Câți erau la început?', 'La o stație au coborât jumătate din călători, apoi au urcat treizeci și șase. Acum în tren sunt o sută cincizeci de călători. Câți erau la început?', 228, [372, 114], 'Înapoi: întâi minus treizeci și șase, apoi ori doi.'),
    e('🏠 După ore, Ana a stat 10 minute la bibliotecă, apoi a mers 20 de minute până acasă. A ajuns la ora 14:00. Când s-au terminat orele?', 'După ore, Ana a stat zece minute la bibliotecă, apoi a mers douăzeci de minute până acasă. A ajuns acasă la ora două după-amiaza. La ce oră s-au terminat orele?', 'la unu și jumătate', ['la unu și cincizeci', 'la două și jumătate'], 'Pornește de la ora două și scade minutele, de la ultimul pas la primul.'),
    e('Un număr − 15, × 4, + 20, : 6 dă 30. Care este numărul?', 'M-am gândit la un număr, am scăzut cincisprezece, am înmulțit cu patru, am adunat douăzeci, am împărțit la șase și am obținut treizeci. Care este numărul?', 55, [40, 65], 'Înapoi: ori șase, minus douăzeci, împărțit la patru, plus cincisprezece.'),
    e('🐷 Radu avea bani. Tata i-a dat tot atâția. A cheltuit 75 de lei, apoi bunicii i-au dat 50 de lei. Acum are 215 lei. Câți lei avea la început?', 'Radu avea bani în pușculiță. Tata i-a dat tot atâția bani. Apoi Radu a cheltuit șaptezeci și cinci de lei, iar bunicii i-au dat cincizeci de lei. Acum are două sute cincisprezece lei. Câți lei avea la început?', 120, [240, 170], 'Tot atâția bani înseamnă că suma s-a dublat. Înapoi: minus cincizeci, plus șaptezeci și cinci, apoi împărțit la doi.'),
  ];
}
