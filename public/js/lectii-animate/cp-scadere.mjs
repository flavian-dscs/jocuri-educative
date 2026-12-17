// Matematică și explorarea mediului, clasa pregătitoare: Luăm (scăderea până la 10). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-scadere', titlu: 'Luăm: scăderea până la 10', icon: '➖', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-scaderea-0-10'] };
export const CAPITOLE = ['Pornim', 'Scădem', 'Cu zero', 'Regula'];

// n obiecte pe un rând; ultimele `luate` sunt tăiate cu o linie
const rand = (p, e, n, luate = 0, y = 120) => {
  const g = n > 6 ? 70 : 90;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, x: Math.round(312 + (i - (n - 1) / 2) * g), y, m: 62, tai: i >= n - luate }));
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm ce se întâmplă când luăm din ceva. Asta se numește scădere.' },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când mănânc o bomboană și îmi rămân mai puține?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Pe farfurie sunt cinci căpșuni.', s: { obiecte: rand('c', '🍓', 5) } },
  { c: 'B', poza: 'arata', t: 'Mâncăm două căpșuni. Le tăiem cu o linie. Câte au rămas? Unu, doi, trei. Au rămas trei!', s: { obiecte: rand('c', '🍓', 5, 2), creta: ['5 − 2 = 3'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Scriem așa: cinci minus doi egal trei. Semnul minus ne spune că luăm.', s: { creta: ['!5 − 2 = 3'] } },
  { c: 'B', q: { text: '4 − 1 = ?', rostit: 'Patru baloane. Unul zboară. Câte baloane rămân?', var: [2, 3, 5], corect: 3, bine: 'Bravo! Patru minus unu egal trei.', rau: 'Numărăm baloanele rămase: unu, doi, trei.' }, s: { obiecte: rand('b', '🎈', 4).map((o, i) => (i === 3 ? { ...o, y: 40, lumina: true } : o)), creta: ['4 − 1 = ?'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă iau toate bomboanele?', s: { obiecte: rand('d', '🍬', 3), creta: ['3 − 3 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Atunci nu mai rămâne niciuna: zero. Trei minus trei egal zero.', s: { obiecte: rand('d', '🍬', 3, 3), creta: ['!3 − 3 = 0'] } },
  { c: 'B', q: { text: '6 − 2 = ?', rostit: 'Șase pești înoată în acvariu. Doi pești sunt mutați în alt acvariu. Câți pești rămân?', var: [3, 4, 5], corect: 4, bine: 'Corect! Șase minus doi egal patru.', rau: 'Numărăm peștii netăiați: unu, doi, trei, patru.' }, s: { obiecte: rand('p', '🐟', 6, 2), creta: ['6 − 2 = ?'] } },
  { c: 'B', q: { text: '7 − 0 = ?', rostit: 'Șapte steluțe. Nu luăm niciuna. Câte steluțe rămân?', var: [0, 6, 7], corect: 7, bine: 'Perfect! Dacă nu luăm nimic, rămân tot șapte.', rau: 'Nu am luat nimic, deci rămân tot șapte.' }, s: { obiecte: rand('s', '⭐', 7), creta: ['7 − 0 = ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: când scădem, luăm din grup și numărăm ce a rămas.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Scăderea', randuri: ['Avem un grup.', 'Luăm câteva (le tăiem).', 'Numărăm ce a rămas.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Taie ce iei și numără ce a rămas.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🍎 🍎 🍎 − 🍎', 'Trei mere. Mănânci unul. Câte mere rămân?', 2, [1, 3]),
    e('5 − 1 = ?', 'Cinci minus unu', 4, [3, 6]),
    e('4 − 2 = ?', 'Patru minus doi', 2, [1, 3]),
    e('6 − 3 = ?', 'Șase minus trei', 3, [2, 4]),
    e('2 − 2 = ?', 'Doi minus doi', 0, [1, 2], 'Dacă iei tot, nu rămâne nimic: zero.'),
    e('8 − 1 = ?', 'Opt minus unu', 7, [6, 9]),
    e('10 − 5 = ?', 'Zece minus cinci', 5, [4, 6]),
  ];
}
