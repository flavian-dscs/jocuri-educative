// Matematică și explorarea mediului, clasa pregătitoare: Corpul omenesc; părți componente și rolul lor. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-corpul', titlu: 'Părțile corpului și rolul lor', icon: '🧍', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-partile-corpului'] };
export const CAPITOLE = ['Pornim', 'Părțile corpului', 'Ce face fiecare', 'În interior', 'Regula'];

const et = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 22, x, y, bg: '#fde68a', ...alt });
const CORP = [{ k: 'om', e: '🧍', x: 312, y: 190, m: 230 }, et('e1', 'capul', 150, 75), et('e2', 'trunchiul', 150, 175), et('e3', 'mâinile', 480, 175), et('e4', 'picioarele', 480, 300)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi descoperim corpul nostru: din ce părți este făcut și la ce ne folosește fiecare.' },
  { c: 'C', poza: 'gandeste', t: 'Corpul meu? Am cap, mâini, picioare...' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Corpul are capul, trunchiul și membrele. Membrele sunt mâinile și picioarele.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Pe cap avem fața, cu ochii, nasul, gura și urechile. Pe cap crește și părul.', s: { obiecte: [{ k: 'fata', e: '🧒', x: 312, y: 175, m: 170 }, et('f1', 'ochii', 140, 120), et('f2', 'nasul', 140, 200), et('f3', 'urechile', 484, 120), et('f4', 'gura', 484, 200)] } },
  { c: 'B', q: { text: 'Cu ce mergem și alergăm?', var: ['cu picioarele', 'cu urechile', 'cu nasul'], corect: 'cu picioarele', bine: 'Bravo! Picioarele ne duc oriunde.', rau: 'Mergem și alergăm cu picioarele.' }, s: { obiecte: CORP } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare parte are un rol. Cu mâinile apucăm și scriem. Cu picioarele mergem. Cu ochii vedem, iar cu urechile auzim.', s: { obiecte: rand([['r1', '✋', 'apucăm'], ['r2', '🦵', 'mergem'], ['r3', '👀', 'vedem'], ['r4', '👂', 'auzim']], 150, { m: 72 }) } },
  { c: 'B', q: { text: '✏️ Ce parte a corpului folosim ca să scriem?', rostit: 'Ce parte a corpului folosim ca să scriem?', var: ['mâna', 'piciorul', 'urechea'], corect: 'mâna', bine: 'Corect! Scriem cu mâna.', rau: 'Ținem creionul în mână: scriem cu mâna.' }, s: { obiecte: [{ k: 'd', e: '✍️', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În interiorul corpului avem inima, care bate și trimite sângele în tot corpul, și plămânii, cu care respirăm.', s: { obiecte: rand([['i1', '🫀', 'inima'], ['i2', '🫁', 'plămânii']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Pun mâna pe piept și simt cum îmi bate inima!' },
  { c: 'B', q: { text: 'Ce bate în pieptul nostru?', var: ['inima', 'nasul', 'genunchiul'], corect: 'inima', bine: 'Bravo! Inima bate tot timpul, zi și noapte.', rau: 'În piept bate inima.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: corpul are cap, trunchi și membre, iar fiecare parte are un rol. Avem grijă de el!', s: { obiecte: [], card: { titlu: '⭐ Corpul nostru', randuri: ['capul, trunchiul, mâinile, picioarele', 'Fiecare parte are un rol.', 'Avem grijă de corpul nostru!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Gândește-te ce faci cu fiecare parte a corpului.' });
  return [
    e('Cu ce vedem?', 'cu ochii', ['cu urechile', 'cu mâinile']),
    e('Unde se află nasul?', 'pe față', ['pe picior', 'pe spate']),
    e('Cu ce prindem o minge?', 'cu mâinile', ['cu nasul', 'cu urechile']),
    e('Câte picioare are un om?', 2, [4, 1]),
    e('Mâinile și picioarele se numesc:', 'membre', ['trunchi', 'față']),
    e('Cu ce respirăm?', 'cu plămânii', ['cu genunchii', 'cu unghiile']),
  ];
}
