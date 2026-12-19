// Matematică, clasa a IV-a: Metoda mersului invers, pe larg: operațiile inverse și cuvintele care le ascund („cu … mai mult”,
// „de … ori mai mic”, „jumătate din rest”), cele două reguli (ordinea inversă, operația inversă), un lanț de patru operații,
// drumul înapoi scris ca exercițiu cu paranteze rotunde și pătrate, proba; capcane (ordinea greșită, jumătatea, două operații
// într-o propoziție, „a scăzut cu”) și probleme din viață (excursia cu bicicleta, ora de trezire). Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-mersul-invers-complet', baza: 'cl4-mersul-invers', titlu: 'Probleme: metoda mersului invers', icon: '🔙', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-mersului-invers'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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

// numărul gândit: × 3, − 40, : 5, + 18 → 58 (numărul este 80)
const GAND = ['?', '× 3', '?', '− 40', '?', ': 5', '?', '+ 18', '58'];
// cofetarul: − 48 (vândute), : 4 (în 4 tăvi), + 6 (în fiecare tavă) → 30 (a copt 144)
const TAVI = ['?', '− 48', '?', ': 4', '?', '+ 6', '30'];
// Dana: cheltuie jumătate (: 2) și încă 10 lei (− 10) → 35 (avea 90 de lei)
const DANA = ['?', ': 2', '?', '− 10', '35'];
// bicicleta: după ziua 1 rămâne jumătate (: 2), după ziua 2 rămâne jumătate din rest minus 5 (: 2, − 5) → 25 (drumul are 120 km)
const BICI = ['?', ': 2', '?', ': 2', '?', '− 5', '25'];
// dimineața Anei, în minute: mic dejun 25, îmbrăcat 15, drum 20 → la școală la 8:00 (se trezește la 7:00)
const ORA = ['?', '+ 25', '?', '+ 15', '?', '+ 20', '8:00'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg metoda mersului invers. Vom merge înapoi pe lanțuri lungi de operații, vom scrie totul cu paranteze și vom rezolva probleme cu bani, cu kilometri și cu ceasul.' },
  { c: 'C', poza: 'gandeste', t: 'Am mai aflat numere gândite, mergând înapoi. Ce este nou acum?' },
  { c: 'B', poza: 'arata', t: 'Nou este că problemele ascund operațiile în cuvinte. Fiecare operație are o operație inversă, care o desface. Cuvintele ne spun ce s-a întâmplat, iar noi alegem inversa.', s: { obiecte: [], creta: ['cu 25 mai mult: + 25, înapoi − 25', 'cu 25 mai puțin: − 25, înapoi + 25', 'de 3 ori mai mult: × 3, înapoi : 3', 'a rămas jumătate: împărțit la 2, înapoi × 2'], cretaY: 90 } },
  { c: 'B', q: { text: 'Un număr a devenit de 4 ori mai mare. Ce facem înapoi?', rostit: 'Un număr a devenit de patru ori mai mare. Ce facem când mergem înapoi?', var: ['împărțim la patru', 'scădem patru', 'înmulțim cu patru'], corect: 'împărțim la patru', bine: 'Corect! De patru ori mai mare înseamnă înmulțit cu patru. Înapoi îl împărțim la patru.', rau: 'De patru ori mai mare înseamnă că l-am înmulțit cu patru. Inversa înmulțirii este împărțirea: împărțim la patru.' } },
  { c: 'B', poza: 'arata', t: 'Metoda are două reguli, ca drumul de la școală spre casă. Mergem pe aceleași locuri, dar în ordine inversă: ce a fost ultimul vine primul. Iar la fiecare pas facem operația inversă.', s: { obiecte: spreScoala(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe drumul înapoi pornim de la școală, adică de la rezultatul problemei, și ajungem acasă, adică la numărul de la început. Apoi facem proba, mergând din nou înainte.', s: { obiecte: spreScoala(true) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'M-am gândit la un număr. L-am înmulțit cu trei, din rezultat am scăzut patruzeci, ce a ieșit am împărțit la cinci, apoi am adunat optsprezece. Am obținut cincizeci și opt. La ce număr m-am gândit?', s: { obiecte: drum(GAND) } },
  { c: 'B', poza: 'arata', t: 'Desenăm dedesubt drumul înapoi. Ultima operație a fost plus optsprezece, deci începem cu minus optsprezece: cincizeci și opt minus optsprezece fac patruzeci.', s: { obiecte: drum(GAND, ['', '', '', '', '', '', '40', '− 18', '58'], [6]) } },
  { c: 'B', q: { text: '40 × 5 = ?', rostit: 'Înainte am împărțit la cinci. Înapoi înmulțim: patruzeci ori cinci. Cât fac?', var: [200, 8, 45], corect: 200, bine: 'Bravo! Patruzeci ori cinci fac două sute. Împărțirea s-a desfăcut prin înmulțire.', rau: 'Împărțirea la cinci se desface prin înmulțire cu cinci: patruzeci ori cinci fac două sute.' }, s: { obiecte: drum(GAND, ['', '', '', '', '200', '× 5', '40', '− 18', '58'], [4]) } },
  { c: 'B', q: { text: '200 + 40 = ?', rostit: 'Înainte am scăzut patruzeci. Înapoi adunăm: două sute plus patruzeci. Cât fac?', var: [240, 160, 280], corect: 240, bine: 'Corect! Două sute plus patruzeci fac două sute patruzeci.', rau: 'Scăderea se desface prin adunare: două sute plus patruzeci fac două sute patruzeci.' }, s: { obiecte: drum(GAND, ['', '', '240', '+ 40', '200', '× 5', '40', '− 18', '58'], [2]) } },
  { c: 'B', poza: 'arata', t: 'Ultimul pas înapoi: la început am înmulțit cu trei, deci acum împărțim la trei. Două sute patruzeci împărțit la trei fac optzeci. Numărul gândit este optzeci.', s: { obiecte: drum(GAND, ['80', ': 3', '240', '+ 40', '200', '× 5', '40', '− 18', '58'], [0]) } },
  { c: 'B', poza: 'arata', t: 'Proba, mergând înainte: optzeci ori trei fac două sute patruzeci. Minus patruzeci fac două sute. Împărțit la cinci fac patruzeci. Plus optsprezece fac cincizeci și opt. Exact rezultatul din problemă!', s: { obiecte: drum(['80', '× 3', '240', '− 40', '200', ': 5', '40', '+ 18', '58']), creta: ['Proba: 80 × 3 − 40 = 200, 200 : 5 + 18 = 58 ✓'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Drumul înapoi îl scriem și ca un singur exercițiu. Avem paranteze una în alta, așa că înăuntru punem paranteze rotunde, iar în afară paranteze pătrate. Calculăm întâi rotundele, apoi pătratele.', s: { obiecte: [], creta: ['[(58 − 18) × 5 + 40] : 3', '= [40 × 5 + 40] : 3', '= [200 + 40] : 3', '!= 240 : 3 = 80'], cretaY: 90 } },
  { c: 'B', q: { text: 'Un număr × 2, apoi + 30, dă 100. Ce facem înapoi?', rostit: 'M-am gândit la un număr, l-am înmulțit cu doi și am adunat treizeci. Am obținut o sută. Ce facem înapoi?', var: ['scădem treizeci, apoi împărțim la doi', 'împărțim la doi, apoi scădem treizeci', 'adunăm treizeci, apoi împărțim la doi'], corect: 'scădem treizeci, apoi împărțim la doi', bine: 'Bravo! Ultimul a fost plus treizeci, deci îl desfacem primul: o sută minus treizeci fac șaptezeci, iar șaptezeci împărțit la doi fac treizeci și cinci.', rau: 'Ultima operație se desface prima. Întâi scădem treizeci, apoi împărțim la doi: numărul este treizeci și cinci.' }, s: { creta: ['? × 2 + 30 = 100'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună: tu spui, eu scriu. Un cofetar a copt prăjituri. Dimineața a vândut patruzeci și opt. Pe cele rămase le-a pus în mod egal în patru tăvi. Apoi a mai adăugat în fiecare tavă câte șase prăjituri proaspete, iar acum într-o tavă sunt treizeci. Câte prăjituri a copt la început?', s: { obiecte: enunt('c', ['🧁 Un cofetar a vândut dimineața 48 de prăjituri.', 'Pe cele rămase le-a pus în mod egal în 4 tăvi.', 'Apoi a adăugat în fiecare tavă câte 6 prăjituri.', 'Acum într-o tavă sunt 30 de prăjituri.', 'Câte prăjituri a copt la început?']), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Fac drumul: minus patruzeci și opt, apoi împărțit la patru, apoi plus șase. La capăt, treizeci de prăjituri într-o tavă.', s: { obiecte: drum(TAVI) } },
  { c: 'C', poza: 'gandeste', t: 'Înapoi: treizeci minus șase fac douăzeci și patru. Douăzeci și patru ori patru fac nouăzeci și șase. Nouăzeci și șase plus patruzeci și opt fac o sută patruzeci și patru!', s: { obiecte: drum(TAVI, ['144', '+ 48', '96', '× 4', '24', '− 6', '30'], [0]) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Proba: o sută patruzeci și patru minus patruzeci și opt fac nouăzeci și șase, împărțit la patru fac douăzeci și patru, plus șase fac treizeci. Și totul într-un singur exercițiu.', s: { creta: ['(30 − 6) × 4 + 48 = 144', '!Proba: (144 − 48) : 4 + 6 = 30 ✓'], cretaY: 280 } },
  { c: 'B', q: { text: 'Un număr : 6, apoi − 25, dă 75. Care este numărul?', rostit: 'Acum lucrezi fără ajutor. M-am gândit la un număr, l-am împărțit la șase, am scăzut douăzeci și cinci și am obținut șaptezeci și cinci. Care este numărul?', var: [600, 300, 100], corect: 600, bine: 'Perfect! Șaptezeci și cinci plus douăzeci și cinci fac o sută, iar o sută ori șase fac șase sute. Proba: șase sute împărțit la șase fac o sută, minus douăzeci și cinci fac șaptezeci și cinci.', rau: 'Înapoi: întâi adunăm douăzeci și cinci și ajungem la o sută. Apoi înmulțim cu șase: șase sute.' }, s: { obiecte: drum(['?', ': 6', '?', '− 25', '75']), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ordinea. M-am gândit la un număr, am adunat douăzeci, apoi am înmulțit cu trei și am obținut nouăzeci. Dacă scădem întâi douăzeci, ajungem la șaptezeci, care nu se împarte exact la trei. E semn că am greșit ordinea!', s: { obiecte: [], creta: ['(? + 20) × 3 = 90', 'greșit: 90 − 20 = 70, 70 : 3 nu se împarte exact', '!corect: 90 : 3 = 30, 30 − 20 = 10', 'Proba: (10 + 20) × 3 = 90 ✓'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: jumătatea. Dacă cineva cheltuie jumătate din bani, îi rămâne tot jumătate. Pe drumul înapoi, jumătatea rămasă o înmulțim cu doi. N-o împărțim din nou!', s: { creta: ['a cheltuit jumătate: rămâne jumătate, adică împărțit la 2', '!înapoi: × 2'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: două operații ascunse într-o singură propoziție. Dana a cheltuit jumătate din bani și încă zece lei, iar i-au rămas treizeci și cinci de lei. Aici sunt doi pași: împărțit la doi, apoi minus zece.', s: { obiecte: drum(DANA), creta: ['jumătate din bani și încă 10 lei: împărțit la 2, apoi − 10'], cretaY: 280 } },
  { c: 'B', q: { text: 'Câți lei avea Dana?', var: [90, 80, 50], corect: 90, bine: 'Bravo! Înapoi: treizeci și cinci plus zece fac patruzeci și cinci, ori doi fac nouăzeci. Proba: jumătate din nouăzeci este patruzeci și cinci, iar minus zece rămân treizeci și cinci.', rau: 'Ultimul pas a fost minus zece, deci întâi adunăm: patruzeci și cinci. Apoi dublăm jumătatea: nouăzeci de lei.' }, s: { obiecte: drum(DANA, ['?', '× 2', '45', '+ 10', '35'], [2]) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: cuvintele care par să ne spună ce operație facem. Dacă prețul a scăzut cu cincisprezece lei, înapoi adunăm cincisprezece. Dacă un număr a devenit de trei ori mai mic, înapoi îl înmulțim cu trei.', s: { obiecte: [], creta: ['a scăzut cu 15: − 15, înapoi + 15', 'de 3 ori mai mic: : 3, înapoi × 3'], cretaY: 130 } },
  { c: 'B', q: { text: 'Prețul unei jucării a scăzut cu 15 lei. Acum costă 60 de lei. Cât costa înainte?', rostit: 'Prețul unei jucării a scăzut cu cincisprezece lei. Acum costă șaizeci de lei. Cât costa înainte?', var: [75, 45, 65], corect: 75, bine: 'Corect! Prețul a scăzut, deci înainte era mai mare: șaizeci plus cincisprezece fac șaptezeci și cinci de lei.', rau: 'A scăzut înseamnă că înainte era mai mare. Înapoi adunăm: șaizeci plus cincisprezece fac șaptezeci și cinci.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă din viață. Mihai și tatăl lui au mers cu bicicleta trei zile. În prima zi au parcurs jumătate din drum. A doua zi au parcurs jumătate din rest și încă cinci kilometri. A treia zi au parcurs ultimii douăzeci și cinci de kilometri. Cât de lung a fost tot drumul?', s: { obiecte: enunt('b', ['🚲 Ziua 1: jumătate din drum.', 'Ziua 2: jumătate din rest și încă 5 km.', 'Ziua 3: ultimii 25 km.', 'Cât de lung a fost tot drumul?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desenăm cât a rămas din drum după fiecare zi. După prima zi rămâne jumătate. După a doua zi rămâne jumătate din rest, minus cinci kilometri. Rămân douăzeci și cinci de kilometri, cei din ziua a treia.', s: { obiecte: drum(BICI) } },
  { c: 'B', q: { text: 'Cât de lung a fost tot drumul?', rostit: 'Mergi înapoi de la douăzeci și cinci. Câți kilometri a avut tot drumul?', var: ['120 km', '60 km', '110 km'], corect: '120 km', bine: 'Bravo! Douăzeci și cinci plus cinci fac treizeci, ori doi fac șaizeci, ori doi fac o sută douăzeci de kilometri.', rau: 'Înapoi: întâi plus cinci, treizeci. Apoi dublăm de două ori: șaizeci, apoi o sută douăzeci de kilometri.' }, s: { obiecte: drum(BICI, ['120', '× 2', '60', '× 2', '30', '+ 5', '25'], [0]) } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba! În prima zi, șaizeci de kilometri, rămân șaizeci. A doua zi, treizeci și încă cinci, adică treizeci și cinci, rămân douăzeci și cinci. Exact cât au mers a treia zi!', s: { obiecte: [], creta: ['Ziua 1: 120 : 2 = 60 km, rămân 60 km', 'Ziua 2: 60 : 2 + 5 = 35 km, rămân 25 km', '!Ziua 3: 25 km ✓'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Mersul invers ne ajută și dimineața. Ana trebuie să fie la școală la ora opt. Micul dejun durează douăzeci și cinci de minute, se îmbracă în cincisprezece minute, iar drumul durează douăzeci de minute. La ce oră trebuie să se trezească?', s: { obiecte: drum(ORA), creta: ['pașii sunt în minute: mic dejun, îmbrăcat, drum'], cretaY: 280 } },
  { c: 'B', q: { text: 'La ce oră trebuie să se trezească Ana?', rostit: 'Pornește de la ora opt și scade minutele, de la ultimul pas la primul. La ce oră trebuie să se trezească Ana?', var: ['ora șapte', 'ora șapte și douăzeci', 'ora nouă'], corect: 'ora șapte', bine: 'Bravo! Opt fără douăzeci de minute înseamnă șapte și patruzeci. Minus cincisprezece minute, șapte și douăzeci și cinci. Minus douăzeci și cinci de minute, ora șapte fix.', rau: 'Înapoi scădem minutele: de la ora opt, minus douăzeci, minus cincisprezece, minus douăzeci și cinci. Ajungem la ora șapte fix.' }, s: { obiecte: drum(ORA, ['7:00', '− 25', '7:25', '− 15', '7:40', '− 20', '8:00'], [0]) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte metoda mersului invers.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda mersului invers', randuri: ['Pornim de la rezultat și mergem spre început.', 'Luăm operațiile în ordine inversă, de la ultima la prima.', 'La fiecare pas facem operația inversă: plus și minus, ori și împărțit.', 'Jumătatea rămasă o înmulțim cu doi; jumătate și încă ceva înseamnă doi pași.', 'Scriem totul cu paranteze și facem proba mergând înainte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pornește de la rezultat. Ia operațiile de la ultima la prima și fă operația inversă. La sfârșit, fă proba.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un număr + 125 dă 400. Care este numărul?', 'M-am gândit la un număr, am adunat o sută douăzeci și cinci și am obținut patru sute. Care este numărul?', 275, [525, 325], 'Adunarea se desface prin scădere.'),
    b('Un număr × 4, apoi − 30, dă 90. Care este numărul?', 'M-am gândit la un număr, l-am înmulțit cu patru, am scăzut treizeci și am obținut nouăzeci. Care este numărul?', 30, [15, 480], 'Înapoi: întâi aduni treizeci, apoi împarți la patru.'),
    b('Cu ce începem drumul înapoi?', null, 'cu inversa ultimei operații', ['cu inversa primei operații', 'cu o adunare']),
    // mediu
    e('Un număr : 3, apoi + 45, apoi × 2 dă 150. Care este numărul?', 'M-am gândit la un număr, l-am împărțit la trei, am adunat patruzeci și cinci, apoi am înmulțit cu doi și am obținut o sută cincizeci. Care este numărul?', 90, [30, 75], 'Înapoi: împarți la doi, scazi patruzeci și cinci, apoi înmulțești cu trei.'),
    e('🚆 La o stație au coborât jumătate din călători, apoi au urcat 36. Acum sunt 150. Câți erau la început?', 'Într-un tren, la o stație au coborât jumătate din călători, apoi au urcat treizeci și șase. Acum sunt o sută cincizeci de călători. Câți erau la început?', 228, [114, 372], 'Scoate întâi pe cei treizeci și șase care au urcat. Ce rămâne este jumătatea: înmulțește cu doi.'),
    e('💰 Ion a cheltuit jumătate din bani și încă 20 de lei. I-au rămas 40 de lei. Câți lei avea?', 'Ion a cheltuit jumătate din bani și încă douăzeci de lei. I-au rămas patruzeci de lei. Câți lei avea?', 120, [100, 80], 'Sunt doi pași: împărțit la doi, apoi minus douăzeci. Înapoi: plus douăzeci, apoi ori doi.'),
    // de gândire
    e('Un număr − 15, × 4, + 20, : 6 dă 30. Care este numărul?', 'M-am gândit la un număr, am scăzut cincisprezece, am înmulțit cu patru, am adunat douăzeci, am împărțit la șase și am obținut treizeci. Care este numărul?', 55, [40, 65], 'Scrie drumul înapoi cu paranteze: întâi ori șase, apoi minus douăzeci, apoi împărțit la patru, apoi plus cincisprezece.'),
    e('🐷 Radu avea bani în pușculiță. Tata i-a dat tot atâția. Radu a cheltuit 75 de lei pe o minge, apoi bunicii i-au dat 50 de lei. Acum are 215 lei. Câți lei avea la început?', 'Radu avea bani în pușculiță. Tata i-a dat tot atâția bani. Apoi Radu a cheltuit șaptezeci și cinci de lei pe o minge, iar bunicii i-au dat cincizeci de lei. Acum are două sute cincisprezece lei. Câți lei avea la început?', 120, [240, 170], 'Tot atâția bani înseamnă că suma s-a dublat. Înapoi: minus cincizeci, plus șaptezeci și cinci, apoi împărțit la doi.'),
  ];
}
