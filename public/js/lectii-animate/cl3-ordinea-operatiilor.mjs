// Matematică, clasa a III-a: Ordinea efectuării operațiilor și parantezele rotunde: parantezele schimbă rezultatul, calcul pe etape (paranteze, apoi × și :, apoi + și −), punem paranteze după o problemă. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-ordinea-operatiilor', titlu: 'Ordinea operațiilor și parantezele rotunde', icon: '🪜', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-ordinea-operatiilor'] };
export const CAPITOLE = ['Pornim', 'Parantezele', 'Pe etape', 'Detectivi', 'Regula'];

// scara etapelor: urcăm treaptă cu treaptă; `lum` = treapta la care suntem
const scara = (lum = 0) => [
  { k: 'tr1', w: '1. paranteze ( )', box: true, bg: '#fde68a', m: 26, x: 190, y: 300, lumina: lum === 1 },
  { k: 'tr2', w: '2. ori și împărțit', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 215, lumina: lum === 2 },
  { k: 'tr3', w: '3. plus și minus', box: true, bg: '#bbf7d0', m: 26, x: 434, y: 130, lumina: lum === 3 },
  { k: 'stea', e: '🏁', m: 54, x: 540, y: 60 },
];

// aceeași scară, mică, în dreapta tablei (lângă calculul scris cu creta)
const scaraMica = (lum) => scara(lum).filter((o) => o.k !== 'stea').map((o, i) => ({ ...o, m: 20, x: 520, y: 250 - i * 75 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a doua ai învățat ordinea operațiilor. Azi adăugăm parantezele rotunde, care pot schimba această ordine.' },
  { c: 'C', poza: 'gandeste', t: 'Mai țin minte regula: întâi înmulțirea și împărțirea, apoi adunarea și scăderea.' },
  { c: 'B', q: { text: '10 + 4 × 5 = ?', rostit: 'Hai să verificăm. Zece plus patru ori cinci. Cât fac?', var: [30, 70, 19], corect: 30, bine: 'Bravo! Întâi patru ori cinci egal douăzeci, apoi zece plus douăzeci egal treizeci.', rau: 'Întâi înmulțirea: patru ori cinci egal douăzeci. Apoi zece plus douăzeci egal treizeci.' }, s: { creta: ['10 + 4 × 5 = ?'], cretaY: 150 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum punem paranteze: zece plus patru, în paranteză, ori cinci. Ce este în paranteză se calculează primul, oricare ar fi operația.', s: { creta: ['(10 + 4) × 5', '= 14 × 5', '!= 70'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Vezi? Aceleași numere, aceleași semne, dar alt rezultat: treizeci fără paranteze și șaptezeci cu paranteze. Parantezele spun: eu sunt primul!', s: { creta: ['10 + 4 × 5 = 30', '(10 + 4) × 5 = 70'], cretaY: 120 } },
  { c: 'B', q: { text: '(20 − 8) : 4 = ?', rostit: 'Douăzeci minus opt, în paranteză, împărțit la patru. Cât fac?', var: [3, 18, 2], corect: 3, bine: 'Corect! Paranteza: douăzeci minus opt egal doisprezece. Apoi doisprezece împărțit la patru egal trei.', rau: 'Întâi paranteza: douăzeci minus opt egal doisprezece. Apoi doisprezece împărțit la patru egal trei.' }, s: { creta: ['(20 − 8) : 4 = ?'], cretaY: 150 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când avem multe operații, urcăm o scară cu trei trepte. Prima treaptă: parantezele. A doua: înmulțirile și împărțirile. A treia: adunările și scăderile.', s: { obiecte: scara(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Urcăm împreună: o sută minus, în paranteză, șase plus patru, ori opt. Prima treaptă, paranteza: șase plus patru egal zece.', s: { obiecte: scaraMica(1), creta: ['100 − (6 + 4) × 8', '= 100 − 10 × 8'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'A doua treaptă, înmulțirea: zece ori opt egal optzeci. A treia treaptă, scăderea: o sută minus optzeci egal douăzeci.', s: { obiecte: scaraMica(3), creta: ['100 − (6 + 4) × 8', '= 100 − 10 × 8', '= 100 − 80', '!= 20'] } },
  { c: 'B', q: { text: '5 × (9 − 3) + 12 : 4 = ?', rostit: 'Cinci ori, în paranteză, nouă minus trei, apoi plus doisprezece împărțit la patru. Cât fac?', var: [33, 45, 30], corect: 33, bine: 'Excelent! Paranteza dă șase. Cinci ori șase egal treizeci, doisprezece împărțit la patru egal trei. Treizeci plus trei egal treizeci și trei.', rau: 'Paranteza: nouă minus trei egal șase. Apoi cinci ori șase egal treizeci și doisprezece împărțit la patru egal trei. La final, treizeci plus trei egal treizeci și trei.' }, s: { obiecte: [], creta: ['5 × (9 − 3) + 12 : 4 = ?'], cretaY: 150 } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și eu pot să pun parantezele unde vreau?' },
  { c: 'B', poza: 'arata', t: 'Le punem acolo unde ne cere problema. Trei copii primesc fiecare câte patru mere și două pere. Câte fructe primesc în total? Fiecare are patru plus două fructe, deci trei ori, în paranteză, patru plus doi.', s: { obiecte: [{ k: 'fr', e: '🍎🍐', m: 70, x: 312, y: 90 }], creta: ['3 × (4 + 2) = 3 × 6 = 18'], cretaY: 220 } },
  { c: 'B', q: { text: 'Unde punem paranteza ca să obținem 16? 2 × 5 + 3', rostit: 'Avem doi ori cinci plus trei. Unde punem paranteza, ca rezultatul să fie șaisprezece?', var: ['la cinci plus trei', 'la doi ori cinci'], corect: 'la cinci plus trei', bine: 'Bravo! Doi ori, în paranteză, cinci plus trei egal doi ori opt, adică șaisprezece.', rau: 'Doi ori cinci, plus trei, dă treisprezece. Dar doi ori, în paranteză, cinci plus trei, dă doi ori opt, adică șaisprezece.' }, s: { obiecte: [], creta: ['2 × 5 + 3 = 16 ?'], cretaY: 150 } },
  { c: 'B', q: { text: '🎒 Ai 50 de lei. Cumperi 2 cărți a câte 15 lei. Câți lei îți rămân?', rostit: 'Ai cincizeci de lei. Cumperi două cărți a câte cincisprezece lei. Câți lei îți rămân?', var: [20, 70, 35], corect: 20, bine: 'Corect! Cincizeci minus doi ori cincisprezece: întâi înmulțirea, treizeci, apoi cincizeci minus treizeci egal douăzeci.', rau: 'Cărțile costă doi ori cincisprezece, adică treizeci de lei. Cincizeci minus treizeci egal douăzeci.' }, s: { creta: ['50 − 2 × 15 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi parantezele, apoi înmulțirea și împărțirea, la final adunarea și scăderea.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte scara cu trei trepte.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordinea operațiilor', randuri: ['Întâi calculăm ce este în paranteze.', 'Apoi înmulțirile și împărțirile, de la stânga la dreapta.', 'La final, adunările și scăderile, de la stânga la dreapta.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Întâi parantezele, apoi înmulțirile și împărțirile, la final adunările și scăderile.' });
  return [
    e('(7 + 3) × 6 = ?', 'Șapte plus trei, în paranteză, ori șase. Cât fac?', 60, [25, 42]),
    e('7 + 3 × 6 = ?', 'Șapte plus trei ori șase. Cât fac?', 25, [60, 16]),
    e('40 : (2 + 6) = ?', 'Patruzeci împărțit la, în paranteză, doi plus șase. Cât fac?', 5, [26, 8]),
    e('100 − (30 + 20) = ?', 'O sută minus, în paranteză, treizeci plus douăzeci. Cât fac?', 50, [90, 150]),
    e('(15 − 5) × (2 + 1) = ?', 'Cincisprezece minus cinci, în paranteză, ori doi plus unu, în paranteză. Cât fac?', 30, [21, 11]),
    e('Ce calculăm primul în 8 × (5 − 2)?', 'Ce calculăm primul în exercițiul opt ori, în paranteză, cinci minus doi?', 'paranteza', ['înmulțirea']),
  ];
}
