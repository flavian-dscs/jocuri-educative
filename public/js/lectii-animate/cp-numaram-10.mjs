// Matematică și explorarea mediului, clasa pregătitoare: Numărăm până la 10. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-numaram-10', titlu: 'Numărăm până la 10', icon: '🔢', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-numaram-0-10', '0-matematica-cifrele-0-9'] };
export const CAPITOLE = ['Pornim', 'Numărăm', 'Cifrele', 'Regula'];

// n obiecte pe un rând, centrate pe tablă; cu `nr`, sub fiecare apare numărul lui
const linie = (p, e, n, y = 130, { nr = false, m, gap } = {}) => {
  const g = gap || (n > 6 ? 62 : 96);
  const x = (i) => Math.round(312 + (i - (n - 1) / 2) * g);
  const ob = Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, x: x(i), y, m: m || (n > 6 ? 52 : 72) }));
  return nr ? [...ob, ...ob.map((o, i) => ({ k: `${p}n${i}`, w: String(i + 1), c: '#fff', m: 40, x: o.x, y: y + 78 }))] : ob;
};
const CIFRE = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
const cifre = (de, pana, y = 150) => {
  const l = [];
  for (let c = de; c <= pana; c++) l.push(c);
  return l.map((c, i) => ({ k: `c${c}`, e: CIFRE[c], x: Math.round(312 + (i - (l.length - 1) / 2) * 104), y, m: 76 }));
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo, prietenul numerelor. Azi numărăm împreună până la zece.' },
  { c: 'C', poza: 'gandeste', t: 'Până la zece? Eu număr pe degete!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Foarte bine! Uite câteva baloane. Le numărăm cu degetul, unul câte unul: unu, doi, trei.', s: { obiecte: linie('b', '🎈', 3, 130, { nr: true }) } },
  { c: 'B', poza: 'arata', t: 'Ultimul număr pe care l-am spus ne arată câte sunt. Sunt trei baloane!', s: { obiecte: linie('b', '🎈', 3, 130, { nr: true }).map((o) => (o.k === 'b2' || o.k === 'bn2' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Câte buburuze sunt?', rostit: 'Acum numărați voi. Câte buburuze sunt?', var: [4, 5, 6], corect: 5, bine: 'Bravo! Sunt cinci buburuze.', rau: 'Le numărăm încet: unu, doi, trei, patru, cinci. Sunt cinci.' }, s: { obiecte: linie('z', '🐞', 5) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă în coș nu e niciun măr?', s: { obiecte: [{ k: 'cos', e: '🧺', x: 312, y: 140, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Atunci spunem zero. Zero înseamnă nimic, niciun măr.', s: { obiecte: [{ k: 'cos', e: '🧺', x: 220, y: 140, m: 110 }, { k: 'c0', e: '0️⃣', x: 420, y: 140, m: 90 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare număr are un semn al lui, pe care îl scriem. Semnul se numește cifră. Uite cifrele de la unu la cinci.', s: { obiecte: cifre(1, 5) } },
  { c: 'B', poza: 'arata', t: 'Și acum de la șase la zece. Zece se scrie cu două cifre: unu și zero.', s: { obiecte: cifre(6, 10) } },
  { c: 'B', q: { text: 'Ce număr vine după 7?', rostit: 'Ce număr vine după șapte?', var: [6, 8, 9], corect: 8, bine: 'Corect! După șapte vine opt.', rau: 'Numărăm: șase, șapte, opt. După șapte vine opt.' }, s: { obiecte: [...cifre(5, 7).map((o) => ({ ...o, x: o.x - 52 })), { k: 'intreb', e: '❓', x: 468, y: 150, m: 76 }] } },
  { c: 'B', q: { text: 'Câte degete are o mână?', rostit: 'Câte degete are o mână?', var: [4, 5, 10], corect: 5, bine: 'Da! O mână are cinci degete.', rau: 'Numărați-le: o mână are cinci degete.' }, s: { obiecte: [{ k: 'm1', e: '✋', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și cu două mâini am zece degete! Pot număra până la zece!', s: { obiecte: [{ k: 'm1', e: '✋', x: 230, y: 150, m: 120 }, { k: 'm2', e: '🤚', x: 400, y: 150, m: 120 }, { k: 'c10', e: '🔟', x: 312, y: 300, m: 70 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cum numărăm corect.', s: { obiecte: [], card: { titlu: '⭐ Cum numărăm', randuri: ['Atingem fiecare lucru o singură dată.', 'Spunem numerele în ordine: 1, 2, 3…', 'Ultimul număr spus arată câte sunt.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Atinge fiecare lucru o singură dată și numără în ordine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte? 🍎 🍎 🍎 🍎', 'Câte mere sunt?', 4, [3, 5]),
    e('Câte? ⭐ ⭐ ⭐ ⭐ ⭐ ⭐', 'Câte steluțe sunt?', 6, [5, 7]),
    e('Câți? 🐟 🐟', 'Câți pești sunt?', 2, [1, 3]),
    e('După 5 vine…', 'Ce număr vine după cinci?', 6, [4, 7], 'Numără: patru, cinci, șase.'),
    e('Înainte de 3 este…', 'Ce număr este înainte de trei?', 2, [1, 4], 'Numără: unu, doi, trei.'),
    e('🧺 Câte mere sunt în coș?', 'Câte mere sunt în coș?', 0, [1, 2], 'Coșul este gol: zero mere.'),
    e('Câți? 🐥 🐥 🐥 🐥 🐥 🐥 🐥 🐥', 'Câți puișori sunt?', 8, [7, 9]),
  ];
}
