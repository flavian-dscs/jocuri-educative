// Matematică și explorarea mediului, clasa a II-a: Înmulțirea ca adunare repetată. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultirea', titlu: 'Înmulțirea: adunăm de mai multe ori', icon: '✖️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: '2-matematica-inmultire-adunare', joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultirea-adunare-repetata'] };
export const CAPITOLE = ['Pornim', 'Grupuri egale', 'Încearcă tu', 'Regula'];

// `grupuri` farfurii, fiecare cu `cate` obiecte
const farfurii = (grupuri, cate, e, y = 110) => Array.from({ length: grupuri }, (_, g) => {
  const cx = Math.round((624 * (g + 1)) / (grupuri + 1));
  return [{ k: `f${g}`, e: '🍽️', x: cx, y, m: grupuri > 3 ? 84 : 110 }, ...Array.from({ length: cate }, (_, i) => ({ k: `f${g}o${i}`, e, x: cx + (i % 3 - 1) * 26, y: y - 10 + Math.floor(i / 3) * 26, m: 30 }))];
}).flat();

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm o operație nouă și foarte rapidă: înmulțirea.' },
  { c: 'C', poza: 'gandeste', t: 'Pe trei farfurii sunt câte două căpșuni. Câte căpșuni sunt în total?', s: { obiecte: farfurii(3, 2, '🍓') } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Putem aduna: doi plus doi plus doi egal șase. Am adunat același număr de trei ori.', s: { creta: ['2 + 2 + 2 = 6'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Când adunăm același număr de mai multe ori, putem scrie mai scurt, cu semnul înmulțirii. Trei ori doi egal șase.', s: { creta: ['2 + 2 + 2 = 6', '!3 × 2 = 6'] } },
  { c: 'B', poza: 'arata', t: 'Primul număr ne spune câte grupuri avem: trei farfurii. Al doilea ne spune câte sunt în fiecare grup: două căpșuni.' },
  { c: 'B', q: { text: '4 × 3 = ?', rostit: 'Patru farfurii, pe fiecare câte trei prune. Patru ori trei egal…', var: [7, 12, 10], corect: 12, bine: 'Bravo! Trei plus trei plus trei plus trei egal doisprezece.', rau: 'Adunăm trei de patru ori: trei, șase, nouă, doisprezece.' }, s: { obiecte: farfurii(4, 3, '🫐'), creta: ['3 + 3 + 3 + 3 = ?', '4 × 3 = ?'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă am cinci mâini? Câte degete sunt?', s: { obiecte: Array.from({ length: 5 }, (_, i) => ({ k: `m${i}`, e: '🖐️', x: 90 + i * 112, y: 110, m: 80 })), creta: ['5 × 5 = ?'] } },
  { c: 'B', q: { text: '5 × 5 = ?', rostit: 'Cinci mâini, câte cinci degete. Cinci ori cinci egal…', var: [10, 20, 25], corect: 25, bine: 'Corect! Cinci, zece, cincisprezece, douăzeci, douăzeci și cinci.', rau: 'Numărăm din cinci în cinci: cinci, zece, cincisprezece, douăzeci, douăzeci și cinci.' } },
  { c: 'B', q: { text: 'Cum scriem mai scurt? 4 + 4', rostit: 'Cum scriem mai scurt: patru plus patru?', var: ['2 × 4', '4 × 4', '8 × 2'], corect: '2 × 4', bine: 'Perfect! Patru adunat de două ori: doi ori patru.', rau: 'Patru apare de două ori, deci scriem doi ori patru.' }, s: { obiecte: farfurii(2, 4, '🍪'), creta: ['4 + 4 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Înmulțirea e o adunare grăbită!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Exact! Ține minte ce înseamnă înmulțirea.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea', randuri: ['Adunăm același număr de mai multe ori.', '3 × 2 = 2 + 2 + 2 = 6.', 'Primul număr: câte grupuri. Al doilea: câte în grup.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună același număr de câte ori îți spune înmulțirea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('2 × 5 = ?', 'Doi ori cinci', 10, [7, 25]),
    e('3 × 3 = ?', 'Trei ori trei', 9, [6, 33]),
    e('5 + 5 + 5 = ? × 5', 'Cinci plus cinci plus cinci. De câte ori adunăm cinci?', 3, [5, 15]),
    e('4 × 2 = ?', 'Patru ori doi', 8, [6, 42]),
    e('🚲🚲🚲 câte roți?', 'Trei biciclete, câte două roți. Câte roți?', 6, [5, 9]),
    e('1 × 7 = ?', 'Unu ori șapte', 7, [1, 8]),
  ];
}
