// Matematică și explorarea mediului, clasa I: Zecile întregi (10, 20, 30, …, 100): formare, citire, scriere. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-zeci-intregi-numere', titlu: 'Zecile întregi: de la 10 la 100', icon: '🧺', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-zeci-intregi-numere'] };
export const CAPITOLE = ['Pornim', 'Coșuri de zece', 'Până la o sută', 'Încearcă tu', 'Regula'];

// n mere, câte 10 pe un rând; `lum` = câte mere sunt luminate (de la început)
const mere = (n, lum = 0) => Array.from({ length: n }, (_, i) => ({ k: `m${i}`, e: '🍎', x: 70 + (i % 10) * 54, y: 60 + Math.floor(i / 10) * 52, m: 38, lumina: i < lum }));
// n coșuri pline, câte 5 pe un rând; fiecare are eticheta „10”
const cosuri = (n, y = 90) => Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e: '🧺', l: '10 mere', x: 90 + (i % 5) * 111, y: y + Math.floor(i / 5) * 105, m: 56 }));
// zecile întregi pe cartonașe, pe două rânduri
const zecile = (lum = []) => Array.from({ length: 10 }, (_, i) => ({ k: `z${i}`, w: String((i + 1) * 10), box: true, m: 30, bg: lum.includes((i + 1) * 10) ? '#fde68a' : '#bfdbfe', lumina: lum.includes((i + 1) * 10), x: 90 + (i % 5) * 111, y: i < 5 ? 80 : 160 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi numărăm din zece în zece, până la o sută.' },
  { c: 'C', poza: 'gandeste', t: 'Am cules foarte multe mere. Cum le număr fără să greșesc?', s: { obiecte: mere(30) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Le punem în coșuri. În fiecare coș încap exact zece mere. Zece unități formează un grup de zece.', s: { obiecte: mere(30, 10), creta: ['10 mere = 1 grup de zece'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Avem trei coșuri pline. Numărăm coșurile din zece în zece: zece, douăzeci, treizeci. Avem treizeci de mere!', s: { obiecte: cosuri(3), creta: ['10, 20, 30'] } },
  { c: 'B', q: { text: 'Câte mere sunt în 5 coșuri?', rostit: 'Avem cinci coșuri pline, fiecare cu zece mere. Câte mere sunt?', var: [50, 5, 15], corect: 50, bine: 'Bravo! Zece, douăzeci, treizeci, patruzeci, cincizeci.', rau: 'Numărăm coșurile din zece în zece: zece, douăzeci, treizeci, patruzeci, cincizeci.' }, s: { obiecte: cosuri(5), creta: ['5 coșuri = ? mere'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum numărăm toate zecile: zece, douăzeci, treizeci, patruzeci, cincizeci, șaizeci, șaptezeci, optzeci, nouăzeci, o sută!', s: { obiecte: zecile(), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Toate se termină cu zero! De ce?', s: { obiecte: zecile([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]) } },
  { c: 'B', poza: 'arata', t: 'Pentru că au doar zeci întregi și nicio unitate. Șaizeci înseamnă șase zeci și zero unități.', s: { obiecte: zecile([60]), creta: ['60 = 6 zeci și 0 unități'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Zece coșuri a câte zece mere fac o sută de mere. Zece zeci fac o sută! O sută se scrie cu trei cifre: unu, zero, zero.', s: { obiecte: cosuri(10, 70), creta: ['!10 zeci = 100'], cretaY: 290 } },
  { cap: 3, c: 'B', q: { text: 'Câte zeci are numărul 70?', rostit: 'Câte zeci are numărul șaptezeci?', var: [7, 70, 0], corect: 7, bine: 'Corect! Șaptezeci înseamnă șapte zeci.', rau: 'Șaptezeci înseamnă șapte coșuri de câte zece mere: șapte zeci.' }, s: { obiecte: zecile([70]), creta: [] } },
  { c: 'B', q: { text: '40, 50, ?, 70', rostit: 'Patruzeci, cincizeci, ce număr urmează, înainte de șaptezeci?', var: [60, 55, 65], corect: 60, bine: 'Bravo! Din zece în zece: patruzeci, cincizeci, șaizeci, șaptezeci.', rau: 'Numărăm din zece în zece: după cincizeci vine șaizeci.' }, s: { obiecte: [], creta: ['40, 50, ?, 70'], cretaY: 150 } },
  { c: 'B', q: { text: 'Din 10 în 10: ce număr vine după 90?', rostit: 'Numărăm din zece în zece. Ce număr vine după nouăzeci?', var: [100, 91, 80], corect: 100, bine: 'Super! Nouă zeci și încă o zece fac zece zeci: o sută.', rau: 'Din zece în zece, după nouăzeci vine o sută.' }, s: { creta: ['…, 80, 90, ?'] } },
  { c: 'B', q: { text: 'Cum scriem numărul care are 8 zeci?', rostit: 'Cum se scrie numărul care are opt zeci?', var: [80, 8, 18], corect: 80, bine: 'Perfect! Opt zeci se scrie opt și zero: optzeci.', rau: 'Opt zeci și zero unități: scriem opt, apoi zero. Optzeci.' }, s: { creta: ['8 zeci = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr coșurile, apoi pun un zero la sfârșit.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: zecile întregi au zero unități, de aceea se termină cu zero.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Zecile întregi', randuri: ['Numărăm din 10 în 10, până la 100.', 'Zecile întregi au 0 unități.', '10 zeci = 100.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numără din zece în zece: 10, 20, 30, …, 100.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('3 zeci = ?', 'Trei zeci. Ce număr este?', 30, [3, 13]),
    e('Câte zeci are 50?', 'Câte zeci are numărul cincizeci?', 5, [50, 0], 'Cincizeci înseamnă cinci coșuri de câte zece.'),
    e('20, 30, ?, 50', 'Douăzeci, treizeci, ce număr urmează, înainte de cincizeci?', 40, [35, 60]),
    e('Din 10 în 10: ce vine înainte de 80?', 'Numărând din zece în zece, ce număr vine înainte de optzeci?', 70, [79, 90]),
    e('10 zeci = ?', 'Zece zeci. Ce număr este?', 100, [10, 90], 'Zece zeci fac o sută.'),
    e('Câte unități are 90?', 'Câte unități are numărul nouăzeci?', 0, [9, 90], 'Zecile întregi au zero unități.'),
  ];
}
