// Matematică și explorarea mediului, clasa a II-a: Probleme cu mai multe operații (plan, pas cu pas); compunem probleme după un exercițiu. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-probleme-mai-multe', titlu: 'Probleme cu mai multe operații', icon: '🧠', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-probleme-mai-multe-operatii'] };
export const CAPITOLE = ['Pornim', 'Pas cu pas', 'Compunem', 'Încearcă tu', 'Regula'];

const VERDE = '#bbf7d0', ROSU = '#fecaca', GALBEN = '#fde68a';
// povestea problemei, pe cartonașe: ce avem și ce se întâmplă, pe rând
const poveste = (lista, lum = []) => lista.map(([e, w, bg], i, a) => ({ k: `pv${i}`, w: `${w} ${e}`, box: true, bg, m: 28, x: Math.round((624 * (i + 1)) / (a.length + 1)), y: 80, lumina: lum.includes(i) }));
const MAGAZIN = [['📒', '3 × 5 lei', GALBEN], ['🖊️', '4 lei', VERDE]];
const PETRECERE = [['🪑', '4 × 6', GALBEN], ['👋', '− 10', ROSU], ['🤝', ': 2', '#bfdbfe']];
const BOMBOANE = [['🍬', '30', GALBEN], ['🧒', ': 5', '#bfdbfe'], ['😋', '− 2', ROSU]];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme cu mai multe operații. Apoi compunem și noi probleme.' },
  { c: 'C', poza: 'gandeste', t: 'Mai multe operații? Adunare, scădere, înmulțire și împărțire, toate odată?' },
  { c: 'B', poza: 'bucuros', t: 'Pot fi amestecate! Dar le luăm pe rând, după un plan. La fiecare pas ne întrebăm: ce aflăm acum?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: Elena cumpără trei caiete a câte cinci lei și un pix de patru lei. Câți lei plătește în total?', s: { obiecte: poveste(MAGAZIN) } },
  { c: 'B', q: { text: '3 × 5 = ?', rostit: 'Primul pas: cât costă cele trei caiete, a câte cinci lei? Trei ori cinci.', var: [15, 8, 35], corect: 15, bine: 'Bravo! Caietele costă cincisprezece lei.', rau: 'Trei caiete a câte cinci lei: cinci, zece, cincisprezece. Trei ori cinci egal cincisprezece.' }, s: { obiecte: poveste(MAGAZIN, [0]), creta: ['3 × 5 = ?'], cretaY: 180 } },
  { c: 'B', q: { text: '15 + 4 = ?', rostit: 'Al doilea pas: caietele costă cincisprezece lei, iar pixul patru lei. Cât plătește în total?', var: [19, 11, 20], corect: 19, bine: 'Corect! Elena plătește nouăsprezece lei.', rau: 'Cincisprezece plus patru egal nouăsprezece.' }, s: { obiecte: poveste(MAGAZIN, [1]), creta: ['3 × 5 = 15', '15 + 4 = ?'] } },
  { c: 'B', poza: 'bucuros', t: 'Am urmat planul: întâi am aflat cât costă caietele, apoi cât plătește în total. Răspuns: Elena plătește nouăsprezece lei.', s: { creta: ['3 × 5 = 15', '15 + 4 = 19', '!R: 19 lei'] } },
  { c: 'B', poza: 'arata', t: 'Acum una cu trei pași! La o petrecere sunt patru mese, la fiecare câte șase copii. Pleacă zece copii. Cei rămași fac echipe de câte doi. Câte echipe se formează?', s: { obiecte: poveste(PETRECERE), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Primul pas: câți copii sunt? Patru ori șase egal douăzeci și patru. Al doilea pas: câți rămân? Douăzeci și patru minus zece egal paisprezece.', s: { obiecte: poveste(PETRECERE, [0, 1]), creta: ['4 × 6 = 24', '24 − 10 = 14'], cretaY: 180 } },
  { c: 'B', q: { text: '14 : 2 = ?', rostit: 'Al treilea pas: paisprezece copii fac echipe de câte doi. Câte echipe se formează?', var: [7, 12, 28], corect: 7, bine: 'Perfect! Paisprezece împărțit la doi egal șapte echipe.', rau: 'Paisprezece copii, câte doi într-o echipă: paisprezece împărțit la doi egal șapte.' }, s: { obiecte: poveste(PETRECERE, [2]), creta: ['4 × 6 = 24', '24 − 10 = 14', '14 : 2 = ?'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum devenim autori! Pornim de la un exercițiu: doi ori opt, plus cinci. Cine inventează o poveste potrivită?', s: { obiecte: [{ k: 'au', e: '✍️', m: 90, x: 312, y: 110 }], creta: ['2 × 8 + 5 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Eu! Bunica a copt două tăvi cu câte opt plăcinte. Apoi a mai copt cinci. Câte plăcinte a copt în total?', s: { obiecte: [{ k: 'au', e: '🥧', m: 90, x: 312, y: 110 }] } },
  { c: 'B', q: { text: 'Se potrivește povestea cu 2 × 8 + 5?', rostit: 'Se potrivește povestea cu exercițiul doi ori opt, plus cinci?', var: ['da', 'nu'], corect: 'da', bine: 'Perfect! Doi ori opt egal șaisprezece, plus cinci egal douăzeci și unu de plăcinte.', rau: 'Se potrivește: două tăvi cu câte opt înseamnă doi ori opt, iar cele cinci în plus înseamnă plus cinci.' } },
  { c: 'B', q: { text: 'Ce exercițiu se potrivește?', rostit: 'O fermă are trei grajduri, în fiecare câte patru vaci. Se mai cumpără două vaci. Ce exercițiu se potrivește?', var: ['3 × 4 + 2', '3 + 4 + 2', '3 × 4 − 2'], corect: '3 × 4 + 2', bine: 'Bravo! Trei grajduri cu câte patru: trei ori patru. Se mai cumpără două: plus doi. În total, paisprezece vaci.', rau: 'Grupuri egale: trei ori patru. Se mai cumpără: adunăm doi. Exercițiul este trei ori patru plus doi.' }, s: { obiecte: [{ k: 'au', e: '🐄', m: 90, x: 312, y: 110 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Într-o cutie sunt treizeci de bomboane. Mama le împarte în mod egal la cinci copii. Fiecare copil mănâncă două. Câte bomboane îi rămân fiecărui copil?', s: { obiecte: poveste(BOMBOANE), creta: [] } },
  { c: 'B', q: { text: '30 : 5 − 2 = ?', rostit: 'Treizeci împărțit la cinci, apoi minus doi. Câte bomboane îi rămân fiecărui copil?', var: [4, 6, 28], corect: 4, bine: 'Bravo! Fiecare copil primește șase bomboane, mănâncă două și îi rămân patru.', rau: 'Primul pas: treizeci împărțit la cinci egal șase. Al doilea pas: șase minus doi egal patru.' }, s: { obiecte: poveste(BOMBOANE, [1, 2]), creta: ['30 : 5 = ?', '… − 2 = ?'], cretaY: 180 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Fac un plan, rezolv pas cu pas și la final scriu răspunsul.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum rezolvăm și cum compunem o problemă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Probleme cu mai multe operații', randuri: ['Facem un plan: ce aflăm la fiecare pas?', 'Rezolvăm pe rând și scriem răspunsul.', 'Compunem: povestea cu datele, apoi întrebarea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fă un plan: la fiecare pas află un număr nou, apoi folosește-l la pasul următor.' });
  return [
    e('🍎 2 lăzi cu câte 10 mere. Se mănâncă 5 mere. Câte rămân?', 'Sunt două lăzi cu câte zece mere. Se mănâncă cinci mere. Câte mere rămân?', 15, [25, 17]),
    e('4 × 5 + 10 = ?', 'Patru ori cinci, plus zece. Cât fac?', 30, [19, 60]),
    e('20 : 4 + 7 = ?', 'Douăzeci împărțit la patru, plus șapte. Cât fac?', 12, [11, 31]),
    e('🛍️ 3 pungi cu câte 6 mere și încă 4 mere. Ce exercițiu?', 'Trei pungi cu câte șase mere, și încă patru mere. Ce exercițiu se potrivește?', '3 × 6 + 4', ['3 + 6 + 4', '3 × 6 − 4']),
    e('Cu ce se termină enunțul unei probleme?', null, 'cu întrebarea', ['cu răspunsul', 'cu un desen']),
    e('💰 Ai 50 de lei. Cumperi 2 cărți a câte 10 lei. Câți lei îți rămân?', 'Ai cincizeci de lei. Cumperi două cărți a câte zece lei. Câți lei îți rămân?', 30, [40, 20]),
  ];
}
