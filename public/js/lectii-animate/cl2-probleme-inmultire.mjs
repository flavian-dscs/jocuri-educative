// Matematică și explorarea mediului, clasa a II-a: Probleme cu înmulțire și împărțire: grupuri egale, împărțirea în părți egale, „de … ori mai mult / mai puțin”. Profesor: Cifo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-probleme-inmultire', titlu: 'Probleme cu înmulțiri și împărțiri', icon: '🧺', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-probleme-inmultire-impartire'] };
export const CAPITOLE = ['Pornim', 'Înmulțim', 'Împărțim', 'De câte ori?', 'Regula'];

// un șir de `n` obiecte la rând, începând de la x0
const sir = (p, e, n, x0, y, pas = 44, alt = {}) => Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m: 38, x: x0 + i * pas, y, ...alt }));
const COSURI = rand([['c0', '🧺', '6 ouă'], ['c1', '🧺', '6 ouă'], ['c2', '🧺', '6 ouă'], ['c3', '🧺', '6 ouă'], ['c4', '🧺', '6 ouă']], 120, { m: 76 });
const CUTII = rand([['c0', '📦', '? creioane'], ['c1', '📦', '? creioane'], ['c2', '📦', '? creioane'], ['c3', '📦', '? creioane']], 120, { m: 80 });
// bilele lui Mihai (un rând) și ale surorii lui (de trei ori mai multe: trei rânduri)
const BILE = [
  { k: 'n1', w: 'Mihai', box: true, m: 22, x: 90, y: 70 }, ...sir('m', '🔵', 4, 180, 70),
  { k: 'n2', w: 'sora', box: true, m: 22, x: 90, y: 170 }, ...sir('a', '🔴', 4, 180, 140), ...sir('b', '🔴', 4, 180, 180), ...sir('d', '🔴', 4, 180, 220),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme cu înmulțiri și împărțiri.' },
  { c: 'C', poza: 'gandeste', t: 'Cum îmi dau seama că trebuie să înmulțesc sau să împart?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când avem mai multe grupuri egale și vrem să aflăm cât e în total, înmulțim. Ascultă: în cinci coșuri sunt câte șase ouă. Câte ouă sunt în total?', s: { obiecte: COSURI, creta: ['5 × 6 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '5 × 6 = ?', rostit: 'Cinci coșuri, în fiecare câte șase ouă. Cinci ori șase. Cât fac?', var: [30, 11, 36], corect: 30, bine: 'Bravo! Cinci ori șase egal treizeci.', rau: 'Numărăm din șase în șase, de cinci ori: șase, doisprezece, optsprezece, douăzeci și patru, treizeci.' } },
  { c: 'B', poza: 'bucuros', t: 'Scriem și răspunsul: în coșuri sunt treizeci de ouă. Cuvântul câte, pentru fiecare grup, ne spune să înmulțim.', s: { creta: ['5 × 6 = 30', '!R: 30 de ouă'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Împărțim când facem părți egale. Douăzeci și patru de creioane se pun în mod egal în patru cutii. Câte creioane sunt în fiecare cutie?', s: { obiecte: CUTII, creta: ['24 : 4 = ?'] } },
  { c: 'B', q: { text: '24 : 4 = ?', rostit: 'Douăzeci și patru împărțit la patru. Câte creioane sunt în fiecare cutie?', var: [6, 20, 28], corect: 6, bine: 'Corect! Verificăm cu înmulțirea: patru ori șase egal douăzeci și patru.', rau: 'Căutăm numărul care înmulțit cu patru dă douăzeci și patru: patru ori șase egal douăzeci și patru. Deci câte șase.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă știu câte încap într-o cutie, dar nu știu câte cutii îmi trebuie?' },
  { c: 'B', poza: 'arata', t: 'Tot împărțim! Avem optsprezece prăjituri și punem câte trei pe o farfurie. Optsprezece împărțit la trei egal șase. Ne trebuie șase farfurii.', s: { obiecte: rand([['f0', '🍽️'], ['f1', '🍽️'], ['f2', '🍽️'], ['f3', '🍽️'], ['f4', '🍽️'], ['f5', '🍽️']], 120, { m: 64, l: '3 🧁' }), creta: ['18 : 3 = 6', '!R: 6 farfurii'] } },
  { c: 'B', q: { text: '20 de copii fac echipe de câte 5. Câte echipe?', rostit: 'Douăzeci de copii fac echipe de câte cinci. Câte echipe se formează?', var: [4, 15, 25], corect: 4, bine: 'Bravo! Douăzeci împărțit la cinci egal patru echipe.', rau: 'Facem grupe de câte cinci: cinci, zece, cincisprezece, douăzeci. Sunt patru echipe.' }, s: { obiecte: [{ k: 'cp', e: '🧒', m: 90, x: 312, y: 120 }], creta: ['20 : 5 = ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Încă două expresii importante. De trei ori mai mult înseamnă că înmulțim cu trei. De trei ori mai puțin înseamnă că împărțim la trei.', s: { obiecte: coloanaCuv([['x1', 'de 3 ori mai mult: înmulțim cu 3'], ['x2', 'de 3 ori mai puțin: împărțim la 3']], 130, { m: 26 }, 100).map((o, i) => ({ ...o, bg: i ? '#fecaca' : '#bbf7d0' })), creta: [] } },
  { c: 'B', q: { text: 'Mihai are 4 bile. Sora lui are de 3 ori mai multe. Câte are sora?', rostit: 'Mihai are patru bile. Sora lui are de trei ori mai multe. Câte bile are sora lui?', var: [12, 7, 1], corect: 12, bine: 'Corect! Patru ori trei egal doisprezece. Atenție: de trei ori mai mult nu înseamnă plus trei!', rau: 'De trei ori mai multe: luăm bilele lui Mihai de trei ori. Patru ori trei egal doisprezece.' }, s: { obiecte: BILE, creta: ['4 × 3 = ?'], cretaY: 300 } },
  { c: 'B', q: { text: 'Bunicul are 30 de găini și de 5 ori mai puține rațe. Câte rațe are?', rostit: 'Bunicul are treizeci de găini și de cinci ori mai puține rațe. Câte rațe are?', var: [6, 25, 35], corect: 6, bine: 'Perfect! Treizeci împărțit la cinci egal șase rațe.', rau: 'De cinci ori mai puține: împărțim. Treizeci împărțit la cinci egal șase.' }, s: { obiecte: [{ k: 'g', e: '🐔', l: '30', m: 90, x: 200, y: 130 }, { k: 'r', e: '🦆', l: '?', m: 70, x: 430, y: 140 }], creta: ['30 : 5 = ?'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! De câteva ori mai mult: înmulțesc. De câteva ori mai puțin: împart.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte când înmulțim și când împărțim.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțim sau împărțim?', randuri: ['Grupuri egale, vrem totul: înmulțim.', 'Facem părți sau grupe egale: împărțim.', 'De 3 ori mai mult: înmulțim. De 3 ori mai puțin: împărțim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Grupuri egale sau de câteva ori mai mult: înmulțim. Părți egale sau de câteva ori mai puțin: împărțim.' });
  return [
    e('🚗 4 mașini, fiecare cu câte 4 roți. Câte roți?', 'Patru mașini, fiecare cu câte patru roți. Câte roți sunt în total?', 16, [8, 44]),
    e('35 de flori, câte 5 într-un buchet. Câte buchete?', 'Avem treizeci și cinci de flori și facem buchete de câte cinci. Câte buchete facem?', 7, [30, 40]),
    e('Ana are 3 creioane. Ion are de 2 ori mai multe. Câte are Ion?', 'Ana are trei creioane. Ion are de două ori mai multe. Câte creioane are Ion?', 6, [5, 1]),
    e('40 de mere se pun în mod egal în 8 lăzi. Câte într-o ladă?', 'Patruzeci de mere se pun în mod egal în opt lăzi. Câte mere sunt într-o ladă?', 5, [32, 48]),
    e('De 4 ori mai puțin înseamnă…', 'De patru ori mai puțin înseamnă că…', 'împărțim la patru', ['scădem patru', 'înmulțim cu patru']),
    e('🍬 6 pungi, în fiecare câte 7 bomboane. Câte bomboane?', 'Șase pungi, în fiecare câte șapte bomboane. Câte bomboane sunt în total?', 42, [13, 48]),
  ];
}
