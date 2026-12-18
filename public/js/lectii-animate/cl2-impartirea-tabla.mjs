// Matematică și explorarea mediului, clasa a II-a: Împărțim folosind tabla înmulțirii (căutăm factorul lipsă; deîmpărțit, împărțitor, cât; familia de operații; împărțirea la 1 și la el însuși). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-impartirea-tabla', titlu: 'Împărțim cu ajutorul tablei înmulțirii', icon: '➗', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-impartirea-cu-inmultirea'] };
export const CAPITOLE = ['Pornim', 'Căutăm în tablă', 'Familia de operații', 'Încearcă tu', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate
const randTabla = (n, { lum = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});
// numele termenilor împărțirii: 24 : 6 = 4
const TERMENI = [
  { k: 'td', w: '24', box: true, m: 40, x: 120, y: 150, l: 'deîmpărțit' },
  { k: 'ts1', w: ':', m: 44, x: 215, y: 146 },
  { k: 'ti', w: '6', box: true, m: 40, x: 300, y: 150, l: 'împărțitor' },
  { k: 'ts2', w: '=', m: 44, x: 390, y: 146 },
  { k: 'tc', w: '4', box: true, m: 40, x: 480, y: 150, l: 'cât', bg: '#fde68a' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi împărțim repede, cu ajutorul tablei înmulțirii.' },
  { c: 'C', poza: 'gandeste', t: 'Douăzeci și patru de bomboane la șase copii. Trebuie să le împart una câte una?', s: { creta: ['24 : 6 = ?'], cretaY: 150 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu e nevoie! Ne întrebăm: șase ori cât fac douăzeci și patru? Căutăm în rândul cu șase.', s: { obiecte: randTabla(6), creta: ['6 × ? = 24'], cretaY: 320 } },
  { c: 'B', q: { text: '6 × ? = 24', rostit: 'Șase ori cât fac douăzeci și patru?', var: [4, 3, 6], corect: 4, bine: 'Bravo! Șase ori patru egal douăzeci și patru. Deci douăzeci și patru împărțit la șase egal patru.', rau: 'Caută în rândul cu șase: șase ori patru egal douăzeci și patru. Deci rezultatul este patru.' }, s: { obiecte: randTabla(6, { lum: [4] }) } },
  { c: 'B', poza: 'bucuros', t: 'Fiecare copil primește patru bomboane. Împărțirea este operația inversă înmulțirii.', s: { obiecte: [], creta: ['6 × 4 = 24', '!24 : 6 = 4'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Numerele împărțirii au nume: douăzeci și patru este deîmpărțitul, șase este împărțitorul, iar patru este câtul.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', q: { text: '35 : 5 = ?', rostit: 'Treizeci și cinci împărțit la cinci. Cinci ori cât fac treizeci și cinci?', var: [7, 6, 8], corect: 7, bine: 'Corect! Cinci ori șapte egal treizeci și cinci, deci câtul este șapte.', rau: 'Numărăm din cinci în cinci până la treizeci și cinci: de șapte ori. Câtul este șapte.' }, s: { obiecte: [], creta: ['35 : 5 = ?', '5 × ? = 35'], cretaY: 120 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dintr-o singură înmulțire facem patru operații: două înmulțiri și două împărțiri. Sunt o familie!', s: { creta: ['3 × 4 = 12', '4 × 3 = 12', '12 : 3 = 4', '12 : 4 = 3'], cretaY: 60 } },
  { c: 'B', q: { text: 'Dacă 7 × 8 = 56, cât face 56 : 8?', rostit: 'Șapte ori opt egal cincizeci și șase. Cât face cincizeci și șase împărțit la opt?', var: [7, 8, 6], corect: 7, bine: 'Bravo! Opt ori șapte egal cincizeci și șase, deci cincizeci și șase împărțit la opt egal șapte.', rau: 'Din aceeași familie: cincizeci și șase împărțit la opt egal șapte, iar împărțit la șapte egal opt.' }, s: { creta: ['7 × 8 = 56', '56 : 8 = ?'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Încă două lucruri ușoare: un număr împărțit la unu rămâne la fel, iar un număr împărțit la el însuși dă unu.', s: { creta: ['9 : 1 = 9', '9 : 9 = 1'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Și zero împărțit la un număr dă zero. Dar la zero nu împărțim niciodată!', s: { creta: ['9 : 1 = 9', '9 : 9 = 1', '0 : 9 = 0'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Pentru fiecare împărțire, gândește-te la înmulțirea potrivită.', s: { creta: [] } },
  { c: 'B', q: { text: '42 : 7 = ?', rostit: 'Patruzeci și doi împărțit la șapte. Cât fac?', var: [6, 7, 5], corect: 6, bine: 'Perfect! Șapte ori șase egal patruzeci și doi.', rau: 'Șapte ori șase egal patruzeci și doi, deci câtul este șase.' }, s: { creta: ['42 : 7 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '72 : 9 = ?', rostit: 'Șaptezeci și doi împărțit la nouă. Cât fac?', var: [8, 7, 9], corect: 8, bine: 'Bravo! Nouă ori opt egal șaptezeci și doi.', rau: 'Nouă ori opt egal șaptezeci și doi, deci câtul este opt.' }, s: { creta: ['72 : 9 = ?'] } },
  { c: 'B', q: { text: '27 : 3 = ?', rostit: 'Douăzeci și șapte împărțit la trei. Cât fac?', var: [9, 8, 7], corect: 9, bine: 'Corect! Trei ori nouă egal douăzeci și șapte.', rau: 'Trei ori nouă egal douăzeci și șapte, deci câtul este nouă.' }, s: { creta: ['27 : 3 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ca să împart, caut înmulțirea potrivită.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum împărțim cu tabla înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Împărțim cu tabla înmulțirii', randuri: ['Ne întrebăm: împărțitorul ori cât dă deîmpărțitul?', '24 : 6 = 4, pentru că 6 × 4 = 24.', 'Împărțit la 1, numărul rămâne la fel. La 0 nu împărțim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Caută în tabla înmulțirii: împărțitorul ori ce număr dă deîmpărțitul? Acel număr este câtul.' });
  return [
    e('20 : 4 = ?', 'Douăzeci împărțit la patru. Cât fac?', 5, [4, 6]),
    e('63 : 7 = ?', 'Șaizeci și trei împărțit la șapte. Cât fac?', 9, [8, 7]),
    e('48 : 6 = ?', 'Patruzeci și opt împărțit la șase. Cât fac?', 8, [6, 7]),
    e('81 : 9 = ?', 'Optzeci și unu împărțit la nouă. Cât fac?', 9, [8, 7]),
    e('7 : 7 = ?', 'Șapte împărțit la șapte. Cât fac?', 1, [7, 0]),
    e('🍎 32 de mere în 4 coșuri egale. Câte într-un coș?', 'Treizeci și două de mere se pun în mod egal în patru coșuri. Câte mere sunt într-un coș?', 8, [7, 9]),
  ];
}
