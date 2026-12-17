// Matematică și explorarea mediului, clasa a II-a: Tabla înmulțirii cu 6 și cu 7 (ce știm deja prin schimbarea ordinii; ori 6 = ori 5 plus încă o dată; ori 7 = ori 5 plus ori 2). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultire-6-7', titlu: 'Înmulțirea cu 6 și cu 7', icon: '📅', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultire-6-7'] };
export const CAPITOLE = ['Pornim', 'Ori 6', 'Ori 7', 'Încearcă tu', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate, `ascunse` = rezultate ascunse
const randTabla = (n, { lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${ascunse.includes(i) ? '?' : n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm tabla înmulțirii cu șase și cu șapte.' },
  { c: 'C', poza: 'gandeste', t: 'Acestea sunt mai grele, nu-i așa?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Multe le știi deja. Știi că trei ori șase egal optsprezece. Atunci cât face șase ori trei?', s: { creta: ['3 × 6 = 18', '6 × 3 = ?'], cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'Tot optsprezece! Am schimbat doar ordinea factorilor.', s: { creta: ['3 × 6 = 18', '!6 × 3 = 18'] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată rândul cu șase. Pe cele luminate le știi deja din rândurile cu doi, trei, patru și cinci.', s: { obiecte: randTabla(6, { lum: [2, 3, 4, 5] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Trucul pentru șase: luăm rezultatul cu cinci și mai adăugăm numărul o dată. Șase ori șapte: cinci ori șapte e treizeci și cinci, plus șapte, patruzeci și doi.', s: { obiecte: randTabla(6, { lum: [7] }), creta: ['35 + 7 = 42'], cretaY: 320 } },
  { c: 'B', q: { text: '6 × 8 = ?', rostit: 'Șase ori opt. Cinci ori opt e patruzeci. Cât fac?', var: [48, 46, 42], corect: 48, bine: 'Bravo! Patruzeci plus opt egal patruzeci și opt.', rau: 'Cinci ori opt e patruzeci. Mai adăugăm opt: patruzeci și opt.' }, s: { obiecte: randTabla(6, { ascunse: [8], lum: [8] }), creta: ['40 + 8 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Încă un secret: șase ori un număr par se termină chiar cu numărul acela. Șase ori doi egal doisprezece, șase ori patru egal douăzeci și patru, șase ori opt egal patruzeci și opt.', s: { obiecte: randTabla(6, { lum: [2, 4, 6, 8] }), creta: [] } },
  { c: 'B', q: { text: '6 × 6 = ?', rostit: 'Șase ori șase. Cât fac?', var: [36, 32, 42], corect: 36, bine: 'Corect! Se termină cu șase: treizeci și șase.', rau: 'Cinci ori șase e treizeci. Mai adăugăm șase: treizeci și șase.' }, s: { obiecte: randTabla(6, { ascunse: [6], lum: [6] }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum rândul cu șapte. Rezultatele cresc din șapte în șapte: șapte, paisprezece, douăzeci și unu.', s: { obiecte: randTabla(7) } },
  { c: 'B', poza: 'arata', t: 'Trucul pentru șapte: rezultatul cu cinci, plus rezultatul cu doi. Șapte ori șase: treizeci plus doisprezece, adică patruzeci și doi.', s: { obiecte: randTabla(7, { lum: [6] }), creta: ['30 + 12 = 42'], cretaY: 320 } },
  { c: 'B', q: { text: '7 × 8 = ?', rostit: 'Șapte ori opt. Cinci ori opt e patruzeci, doi ori opt e șaisprezece. Cât fac?', var: [56, 54, 63], corect: 56, bine: 'Bravo! Patruzeci plus șaisprezece egal cincizeci și șase.', rau: 'Patruzeci și cu zece fac cincizeci, și încă șase fac cincizeci și șase.' }, s: { obiecte: randTabla(7, { ascunse: [8], lum: [8] }), creta: ['40 + 16 = ?'] } },
  { c: 'B', q: { text: '7 × 7 = ?', rostit: 'Șapte ori șapte. Cât fac?', var: [49, 47, 42], corect: 49, bine: 'Corect! Treizeci și cinci plus paisprezece egal patruzeci și nouă.', rau: 'Cinci ori șapte e treizeci și cinci, doi ori șapte e paisprezece. Împreună: patruzeci și nouă.' }, s: { obiecte: randTabla(7, { ascunse: [7], lum: [7] }), creta: ['35 + 14 = ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}, fără tablă. Desparte înmulțirea în bucăți pe care le știi.', s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: '6 × 9 = ?', rostit: 'Șase ori nouă. Cât fac?', var: [54, 56, 45], corect: 54, bine: 'Bravo! Patruzeci și cinci plus nouă egal cincizeci și patru.', rau: 'Cinci ori nouă e patruzeci și cinci. Mai adăugăm nouă: cincizeci și patru.' }, s: { creta: ['6 × 9 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '7 × 9 = ?', rostit: 'Șapte ori nouă. Cât fac?', var: [63, 56, 72], corect: 63, bine: 'Perfect! Patruzeci și cinci plus optsprezece egal șaizeci și trei.', rau: 'Cinci ori nouă e patruzeci și cinci, doi ori nouă e optsprezece. Împreună: șaizeci și trei.' }, s: { creta: ['7 × 9 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Când nu știu un rezultat, despart înmulțirea în bucăți pe care le știu.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru șase și pentru șapte.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 6 și ori 7', randuri: ['La ori 6, luăm rezultatul cu 5 și încă o dată numărul: 6 × 7 = 35 + 7 = 42.', 'La ori 7, adunăm rezultatul cu 5 și pe cel cu 2: 7 × 8 = 40 + 16 = 56.', 'Schimbăm ordinea factorilor când ne ajută: 6 × 3 = 3 × 6.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ori șase: rezultatul cu cinci, plus încă o dată numărul. Ori șapte: rezultatul cu cinci, plus rezultatul cu doi.' });
  return [
    e('6 × 4 = ?', 'Șase ori patru. Cât fac?', 24, [26, 20]),
    e('7 × 5 = ?', 'Șapte ori cinci. Cât fac?', 35, [30, 42]),
    e('6 × 7 = ?', 'Șase ori șapte. Cât fac?', 42, [36, 48]),
    e('7 × 3 = ?', 'Șapte ori trei. Cât fac?', 21, [24, 18]),
    e('6 × 10 = ?', 'Șase ori zece. Cât fac?', 60, [16, 66]),
    e('📅 4 săptămâni, câte 7 zile. Câte zile?', 'O săptămână are șapte zile. Câte zile au patru săptămâni?', 28, [21, 24]),
  ];
}
