// Matematică, clasa a III-a (varianta Completă): Ordinea efectuării operațiilor: operații de ordinul întâi și de ordinul al doilea,
// de la stânga la dreapta la operații de același ordin, întâi ordinul al doilea, parantezele rotunde (și ordinea din interiorul lor),
// calcul pe etape cu rescrierea exercițiului, capcanele (stânga-dreapta fără ordin, înmulțirea cu zero, numere pierdute pe drum,
// împărțirea înaintea înmulțirii), problema scrisă ca un singur exercițiu, cu sau fără paranteze. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-ordinea-operatiilor-complet', baza: 'cl3-ordinea-operatiilor', titlu: 'Ordinea operațiilor și parantezele rotunde', icon: '🪜', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-ordinea-operatiilor'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// scara etapelor: urcăm treaptă cu treaptă; `lum` = treapta la care suntem
const scara = (lum = 0) => [
  { k: 'tr1', w: '1. paranteze ( )', box: true, bg: '#fde68a', m: 26, x: 190, y: 300, lumina: lum === 1 },
  { k: 'tr2', w: '2. ordinul al doilea: × și :', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 215, lumina: lum === 2 },
  { k: 'tr3', w: '3. ordinul întâi: + și −', box: true, bg: '#bbf7d0', m: 24, x: 434, y: 130, lumina: lum === 3 },
  { k: 'stea', e: '🏁', m: 54, x: 560, y: 60 },
];
const ORDINE = [
  { k: 'o1', w: 'ordinul întâi', l: 'adunarea +   scăderea −', box: true, bg: '#bbf7d0', m: 28, x: 170, y: 140 },
  { k: 'o2', w: 'ordinul al doilea', l: 'înmulțirea ×   împărțirea :', box: true, bg: '#bfdbfe', m: 28, x: 454, y: 140 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg ordinea efectuării operațiilor: ce calculăm întâi, ce fac parantezele și cum scriem o problemă într-un singur exercițiu.' },
  { c: 'C', poza: 'gandeste', t: 'De ce contează ordinea? Nu iese la fel oricum?' },
  { c: 'B', poza: 'arata', t: 'Hai să vedem! Dan și Ioana au calculat opt plus doi ori cinci. Dan a obținut cincizeci, iar Ioana optsprezece. Ca să nu ne certăm, matematicienii au stabilit reguli pentru toată lumea.', s: { obiecte: [{ k: 'dan', e: '👦', l: 'Dan: 50', m: 70, x: 170, y: 220 }, { k: 'ioana', e: '👧', l: 'Ioana: 18', m: 70, x: 454, y: 220 }], creta: ['8 + 2 × 5 = ?'], cretaY: 70 } },
  { c: 'B', q: { text: '8 + 2 × 5 = ?', rostit: 'Cine are dreptate? Opt plus doi ori cinci. Cât fac?', var: [18, 50], corect: 18, bine: 'Bravo! Ioana are dreptate. Întâi înmulțirea: doi ori cinci egal zece. Apoi opt plus zece egal optsprezece.', rau: 'Dan a adunat întâi și a greșit. Întâi se face înmulțirea: doi ori cinci egal zece. Apoi opt plus zece egal optsprezece.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Operațiile sunt de două feluri. Adunarea și scăderea sunt operații de ordinul întâi. Înmulțirea și împărțirea sunt operații de ordinul al doilea, și ele se fac primele.', s: { obiecte: ORDINE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Prima regulă: când un exercițiu are doar operații de același ordin, calculăm în ordinea în care sunt scrise, de la stânga la dreapta. Douăzeci minus opt, doisprezece. Doisprezece plus doi, paisprezece.', s: { obiecte: [], creta: ['20 − 8 + 2', '= 12 + 2', '!= 14'], cretaY: 110 } },
  { c: 'B', q: { text: '30 − 10 + 5 = ?', rostit: 'Treizeci minus zece plus cinci. Calculăm de la stânga la dreapta. Cât fac?', var: [25, 15], corect: 25, bine: 'Corect! Treizeci minus zece egal douăzeci, apoi douăzeci plus cinci egal douăzeci și cinci.', rau: 'Mergem de la stânga la dreapta: întâi treizeci minus zece, douăzeci. Apoi douăzeci plus cinci, douăzeci și cinci. Cincisprezece iese doar dacă aduni primul, și e greșit.' }, s: { creta: ['30 − 10 + 5 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: când avem operații din ambele ordine, facem întâi înmulțirile și împărțirile, apoi adunările și scăderile. Uite: treizeci minus șase ori patru plus opt împărțit la doi.', s: { creta: ['30 − 6 × 4 + 8 : 2'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Calculăm întâi ordinul al doilea: șase ori patru, douăzeci și patru, și opt împărțit la doi, patru. Rescriem exercițiul mai scurt. Apoi de la stânga la dreapta: treizeci minus douăzeci și patru, șase, plus patru, zece.', s: { creta: ['30 − 6 × 4 + 8 : 2', '= 30 − 24 + 4', '= 6 + 4', '!= 10'], cretaY: 90 } },
  { c: 'B', q: { text: '40 − 5 × 6 + 12 : 3 = ?', rostit: 'Patruzeci minus cinci ori șase plus doisprezece împărțit la trei. Cât fac?', var: [14, 6, 74], corect: 14, bine: 'Excelent! Cinci ori șase egal treizeci, doisprezece împărțit la trei egal patru. Apoi patruzeci minus treizeci, zece, plus patru, paisprezece.', rau: 'Întâi ordinul al doilea: cinci ori șase egal treizeci și doisprezece împărțit la trei egal patru. Apoi patruzeci minus treizeci egal zece, iar zece plus patru egal paisprezece.' }, s: { creta: ['40 − 5 × 6 + 12 : 3 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia regulă: parantezele rotunde. Ce este în paranteze se calculează înaintea oricărei alte operații. Așa schimbăm ordinea obișnuită atunci când avem nevoie.', s: { obiecte: [], creta: ['8 + 2 × 5 = 8 + 10 = 18', '(8 + 2) × 5 = 10 × 5 = 50'], cretaY: 130 } },
  { c: 'B', poza: 'bucuros', t: 'Vezi? Dacă Dan ar fi pus paranteze, ar fi avut dreptate: cincizeci. Parantezele arată ce vrem să calculăm primul.' },
  { c: 'B', poza: 'arata', t: 'Și în paranteză păstrăm ordinea. La cinci plus trei ori doi, în paranteză, totul ori patru: în paranteză, întâi trei ori doi, șase, apoi cinci plus șase, unsprezece. La final, unsprezece ori patru egal patruzeci și patru.', s: { creta: ['(5 + 3 × 2) × 4', '= (5 + 6) × 4', '= 11 × 4', '!= 44'], cretaY: 90 } },
  { c: 'B', q: { text: '(18 − 3 × 4) × 5 = ?', rostit: 'În paranteză avem optsprezece minus trei ori patru. Apoi totul ori cinci. Cât fac?', var: [30, 75, 13], corect: 30, bine: 'Bravo! În paranteză, trei ori patru egal doisprezece, optsprezece minus doisprezece egal șase. Apoi șase ori cinci egal treizeci.', rau: 'Și în paranteză, înmulțirea e prima: trei ori patru egal doisprezece. Optsprezece minus doisprezece egal șase. Apoi șase ori cinci egal treizeci.' }, s: { creta: ['(18 − 3 × 4) × 5 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună, pe etape, ca pe o scară. Prima treaptă: parantezele. A doua: ordinul al doilea. A treia: ordinul întâi.', s: { obiecte: scara(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Exercițiul nostru are două paranteze: patruzeci și cinci împărțit la, în paranteză, doi plus trei, apoi plus, în paranteză, zece minus patru, ori trei. Cu ce începi?', s: { obiecte: [], creta: ['45 : (2 + 3) + (10 − 4) × 3'], cretaY: 90 } },
  { c: 'C', poza: 'gandeste', t: 'Cu parantezele! Doi plus trei egal cinci. Zece minus patru egal șase.', s: { creta: ['45 : (2 + 3) + (10 − 4) × 3', '= 45 : 5 + 6 × 3'], cretaY: 90 } },
  { c: 'B', q: { text: '45 : 5 + 6 × 3. Ce calculăm acum?', rostit: 'A rămas patruzeci și cinci împărțit la cinci, plus șase ori trei. Ce calculăm acum?', var: ['împărțirea și înmulțirea', 'adunarea'], corect: 'împărțirea și înmulțirea', bine: 'Corect! Urcăm pe treapta a doua: operațiile de ordinul al doilea. Adunarea așteaptă la final.', rau: 'Adunarea este de ordinul întâi, deci vine ultima. Acum facem împărțirea și înmulțirea.' } },
  { c: 'C', poza: 'bucuros', t: 'Patruzeci și cinci împărțit la cinci egal nouă. Șase ori trei egal optsprezece. La final, nouă plus optsprezece egal douăzeci și șapte!', s: { creta: ['45 : (2 + 3) + (10 − 4) × 3', '= 45 : 5 + 6 × 3', '= 9 + 18', '!= 27'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Perfect! Acum un exercițiu cu o greșeală ascunsă. Un elev a scris: o sută minus patruzeci minus douăzeci egal optzeci. Unde a greșit?', s: { creta: ['100 − 40 − 20 = 80 ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'A calculat întâi patruzeci minus douăzeci, dar trebuia de la stânga la dreapta. O sută minus patruzeci, șaizeci. Șaizeci minus douăzeci, patruzeci!', s: { creta: ['100 − 40 − 20 = 80 ?', '100 − 40 − 20 = 60 − 20 = 40'], cretaY: 130 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: calculăm de la stânga la dreapta, fără să ne uităm la ordinul operațiilor. Cincisprezece plus cinci împărțit la cinci nu face patru! Întâi împărțirea, cinci împărțit la cinci, unu. Apoi cincisprezece plus unu, șaisprezece.', s: { obiecte: [], creta: ['greșit: 15 + 5 = 20, 20 : 5 = 4', 'corect: 15 + 5 : 5 = 15 + 1 = 16'], cretaY: 130 } },
  { c: 'B', q: { text: '6 + 4 × 0 = ?', rostit: 'Șase plus patru ori zero. Cât fac?', var: [6, 0, 10], corect: 6, bine: 'Bravo! Întâi înmulțirea: patru ori zero egal zero. Apoi șase plus zero egal șase.', rau: 'Întâi înmulțirea: patru ori zero egal zero. Șase plus zero rămâne șase. Zero iese doar dacă aduni primul.' }, s: { creta: ['6 + 4 × 0 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: pierdem numere pe drum. La fiecare etapă rescriem tot exercițiul, și numerele pe care nu le-am calculat încă, nu doar rezultatul ultimei operații.', s: { creta: ['50 − 3 × 4 + 6', 'greșit: = 12 + 6', 'corect: = 50 − 12 + 6 = 38 + 6 = 44'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: credem că înmulțirea vine mereu înaintea împărțirii. Nu! Ele au același ordin, deci le facem pe rând, de la stânga la dreapta.', s: { creta: ['36 : 6 × 2 = 6 × 2 = 12 ✓', '36 : 6 × 2 = 36 : 12 = 3 ✗'], cretaY: 130 } },
  { c: 'B', q: { text: '48 : 6 × 2 = ?', rostit: 'Patruzeci și opt împărțit la șase, ori doi. Cât fac?', var: [16, 4, 12], corect: 16, bine: 'Corect! De la stânga la dreapta: patruzeci și opt împărțit la șase egal opt, apoi opt ori doi egal șaisprezece.', rau: 'Împărțirea vine prima, pentru că e scrisă prima: patruzeci și opt împărțit la șase egal opt. Apoi opt ori doi egal șaisprezece.' }, s: { creta: ['48 : 6 × 2 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ordinea operațiilor ne ajută să scriem o problemă într-un singur exercițiu. Ioana are douăzeci de lei. Cumpără trei caiete a câte patru lei și un pix de cinci lei. Câți lei îi rămân?', s: { obiecte: [{ k: 'cai', e: '📒', l: '3 caiete × 4 lei', m: 70, x: 200, y: 90 }, { k: 'pix', e: '🖊️', l: '1 pix: 5 lei', m: 70, x: 430, y: 90 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Tot ce cheltuie este trei ori patru plus cinci. O punem în paranteză, pentru că scădem din douăzeci toată cheltuiala. Îi rămân trei lei.', s: { creta: ['20 − (3 × 4 + 5)', '= 20 − (12 + 5)', '= 20 − 17', '!= 3 lei'], cretaY: 200 } },
  { c: 'B', q: { text: 'Fără paranteză: 20 − 3 × 4 + 5 = ?', rostit: 'Dacă uităm paranteza, calculăm douăzeci minus trei ori patru plus cinci. Cât iese?', var: [13, 3, 73], corect: 13, bine: 'Corect, iese treisprezece. Dar pentru problemă e greșit! Fără paranteză, pixul se adună în loc să se scadă.', rau: 'Fără paranteză: trei ori patru egal doisprezece, douăzeci minus doisprezece egal opt, plus cinci, treisprezece. Pentru problemă e greșit: pixul trebuia scăzut, nu adunat.' }, s: { obiecte: [], creta: ['20 − 3 × 4 + 5 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '🏫 4 rânduri cu câte 6 bănci și încă 3 bănci. Câte bănci?', rostit: 'Într-o clasă sunt patru rânduri cu câte șase bănci și încă trei bănci lângă fereastră. Câte bănci sunt în total?', var: [27, 36, 13], corect: 27, bine: 'Bravo! Patru ori șase plus trei: întâi înmulțirea, douăzeci și patru, apoi plus trei, douăzeci și șapte. Aici nu e nevoie de paranteză.', rau: 'Exercițiul este patru ori șase plus trei. Întâi înmulțirea: douăzeci și patru. Apoi plus trei: douăzeci și șapte de bănci.' }, s: { creta: ['4 × 6 + 3 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Paranteza o pun doar când vreau să calculez ceva înaintea ordinii obișnuite.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ordinea efectuării operațiilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordinea efectuării operațiilor', randuri: ['Ordinul întâi: adunarea și scăderea. Ordinul al doilea: înmulțirea și împărțirea.', 'Întâi calculăm ce este în parantezele rotunde.', 'Apoi înmulțirile și împărțirile, de la stânga la dreapta.', 'La final, adunările și scăderile, de la stânga la dreapta.', 'La fiecare etapă rescriem tot exercițiul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi parantezele, apoi înmulțirile și împărțirile, la final adunările și scăderile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('12 + 3 × 2 = ?', 'Doisprezece plus trei ori doi. Cât fac?', 18, [30, 17]),
    b('(12 + 3) × 2 = ?', 'Doisprezece plus trei, în paranteză, ori doi. Cât fac?', 30, [18, 17]),
    b('25 − 5 + 10 = ?', 'Douăzeci și cinci minus cinci plus zece. Cât fac?', 30, [10, 20], 'Doar adunări și scăderi: de la stânga la dreapta.'),
    // mediu
    e('36 : 4 × 3 = ?', 'Treizeci și șase împărțit la patru, ori trei. Cât fac?', 27, [3, 12], 'Împărțirea și înmulțirea au același ordin: de la stânga la dreapta.'),
    e('50 − 4 × 8 + 16 : 2 = ?', 'Cincizeci minus patru ori opt plus șaisprezece împărțit la doi. Cât fac?', 26, [10, 34]),
    e('(9 − 3 × 2) × (7 + 3) = ?', 'În prima paranteză, nouă minus trei ori doi. În a doua, șapte plus trei. Apoi le înmulțim. Cât fac?', 30, [120, 63], 'Și în paranteză, înmulțirea vine înaintea scăderii.'),
    // de gândire
    e('🎟️ 3 bilete a câte 9 lei. Plătești cu 50 de lei. Cât rest primești?', 'Cumperi trei bilete a câte nouă lei și plătești cu cincizeci de lei. Cât rest primești?', 23, [32, 41], 'Află întâi cât costă biletele, apoi scade din bani.'),
    e('Unde pui paranteza ca 4 + 6 × 3 să dea 30?', 'Unde punem paranteza, ca patru plus șase ori trei să dea treizeci?', 'la 4 + 6', ['la 6 × 3', 'nicăieri'], 'Încearcă fiecare variantă și calculează.'),
  ];
}
