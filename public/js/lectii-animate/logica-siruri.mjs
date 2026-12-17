// Logică, clasa a II-a: Șiruri cu o regulă (ce urmează?). Profesor: Kooli.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'logica-siruri', titlu: 'Ce urmează? Șiruri cu o regulă', icon: '🧩', clasa: 2, materie: 'logica', mascota: 'kooli', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-siruri-reguli'] };
export const CAPITOLE = ['Pornim', 'Modele', 'Numere', 'Regula'];

const sir = (simboluri, y = 150, m = simboluri.length > 5 ? 62 : 76) => rand(simboluri.map((e, i) => [`s${i}`, e, '']), y, { m });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Kooli. Azi suntem detectivi: găsim regula ascunsă într-un șir.' },
  { c: 'C', poza: 'gandeste', t: 'O regulă ascunsă? Ca o ghicitoare?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Privește: soare, lună, soare, lună. Se repetă mereu aceleași două desene.', s: { obiecte: sir(['☀️', '🌙', '☀️', '🌙']) } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm ce urmează, căutăm bucata care se repetă. Aici: soare, lună.', s: { obiecte: cu(sir(['☀️', '🌙', '☀️', '🌙']), ['s0', 's1'], { lumina: true }) } },
  { c: 'B', q: { text: '🍎 🍌 🍎 🍌 🍎 … Ce urmează?', rostit: 'Măr, banană, măr, banană, măr. Ce urmează?', var: ['🍌', '🍎', '🍇'], corect: '🍌', bine: 'Bravo, detectivule! După măr vine banana.', rau: 'Se repetă măr, banană. După măr vine banana.' }, s: { obiecte: sir(['🍎', '🍌', '🍎', '🍌', '🍎', '❓']) } },
  { c: 'B', poza: 'arata', t: 'Uneori bucata care se repetă are trei desene: cerc roșu, cerc albastru, cerc galben, și iar de la capăt.', s: { obiecte: sir(['🔴', '🔵', '🟡', '🔴', '🔵', '🟡']) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și numerele pot face șiruri. 2, 4, 6, 8. Regula: fiecare număr crește cu 2.', s: { obiecte: [], creta: ['2, 4, 6, 8, …'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Atunci urmează 10!', s: { creta: ['2, 4, 6, 8, 10'] } },
  { c: 'B', q: { text: '5, 10, 15, 20, … Ce urmează?', rostit: 'Cinci, zece, cincisprezece, douăzeci. Ce urmează?', var: ['25', '21', '30'], corect: '25', bine: 'Perfect! Regula este: plus 5. După 20 vine 25.', rau: 'Fiecare număr crește cu 5, deci după 20 vine 25.' }, s: { creta: ['5, 10, 15, 20, ?'], cretaY: 170 } },
  { c: 'B', q: { text: '10, 9, 8, 7, … Ce urmează?', rostit: 'Zece, nouă, opt, șapte. Ce urmează?', var: ['6', '8', '5'], corect: '6', bine: 'Corect! Aici numerele scad cu 1. Urmează 6.', rau: 'Numerele scad cu câte 1: după 7 vine 6.' }, s: { creta: ['10, 9, 8, 7, ?'], cretaY: 170 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte pașii unui detectiv de șiruri.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Cum găsesc regula', randuri: ['1. Privesc atent șirul de la început.', '2. Caut bucata care se repetă sau cât crește.', '3. Continui șirul după regulă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută bucata care se repetă sau cu cât crește fiecare număr.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🐶 🐱 🐶 🐱 🐶 ?', 'Câine, pisică, câine, pisică, câine. Ce urmează?', '🐱', ['🐶', '🐭']),
    e('3, 6, 9, 12, ?', 'Trei, șase, nouă, doisprezece. Ce urmează?', '15', ['13', '14']),
    e('🔺 🟦 🟦 🔺 🟦 🟦 🔺 ?', 'Triunghi, pătrat, pătrat, triunghi, pătrat, pătrat, triunghi. Ce urmează?', '🟦', ['🔺', '⚪']),
    e('20, 18, 16, 14, ?', 'Douăzeci, optsprezece, șaisprezece, paisprezece. Ce urmează?', '12', ['13', '10']),
    e('1, 2, 3, 1, 2, 3, 1, ?', 'Unu, doi, trei, unu, doi, trei, unu. Ce urmează?', '2', ['3', '4']),
    e('10, 20, 30, 40, ?', 'Zece, douăzeci, treizeci, patruzeci. Ce urmează?', '50', ['41', '60']),
  ];
}
