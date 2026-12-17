// Arte vizuale și abilități practice, clasa a II-a: quilling – fâșii înguste de hârtie rulate pe un bețișor;
// formele de bază (spirala, picătura, ochiul) și compoziția în relief pe carton. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-quilling', titlu: 'Quilling: fâșii de hârtie rulate', icon: '🌀', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-quilling'] };
export const CAPITOLE = ['Pornim', 'Materialele', 'Rulăm', 'Formele', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut am rulat fâșii pe creion, pentru colaje în relief. Azi învățăm quilling: o tehnică veche, în care fâșii subțiri devin flori, fluturi și bufnițe.' },
  { c: 'B', poza: 'arata', t: 'Numele vine de la pana de gâscă. Demult, fâșiile de hârtie se rulau pe o pană. Noi folosim un bețișor sau o scobitoare.', s: { obiecte: rand([['pana', '🪶', 'pana'], ['floare', '🌸', 'floare'], ['fluture', '🦋', 'fluture']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem nevoie de fâșii lungi și înguste de hârtie colorată, un bețișor, puțin lipici și un carton pe care lipim lucrarea.', s: { obiecte: rand([['fasii', '🎀', 'fâșii'], ['betisor', '🥢', 'bețișor'], ['lipici', '🧴', 'lipici']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Fâșiile le tăiem drept, pe o linie trasă cu rigla. Toate au aceeași lățime, ca formele să iasă la fel de înalte pe carton.' },
  { c: 'B', q: { text: 'De ce tăiem toate fâșiile la fel de late?', var: ['forme la fel de înalte', 'ca să se rupă', 'ca să se ude'], corect: 'forme la fel de înalte', bine: 'Corect! Așa toate formele ies la aceeași înălțime.', rau: 'Fâșiile la fel de late dau forme la fel de înalte.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Prindem capătul fâșiei pe bețișor și rulăm strâns, fără grabă, până la capăt. Apoi scoatem ușor bețișorul.', s: { obiecte: coloanaCuv([['r1', '1. Prind capătul pe bețișor'], ['r2', '2. Rulez strâns, până la capăt'], ['r3', '3. Scot ușor bețișorul'], ['r4', '4. Lipesc capătul fâșiei']], 90) } },
  { c: 'B', poza: 'arata', t: 'Dacă lăsăm rola liberă, ea se desface puțin și se face mai mare. Când are mărimea dorită, lipim capătul fâșiei cu un strop de lipici.' },
  { c: 'B', q: { text: 'Ce facem cu capătul fâșiei la final?', var: ['îl lipim', 'îl rupem', 'îl mototolim'], corect: 'îl lipim', bine: 'Bravo! Un strop de lipici ține rola să nu se desfacă.', rau: 'Capătul îl lipim cu un strop de lipici.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima formă este spirala: rola strânsă și lipită. Din ea facem mijlocul unei flori sau ochii unei bufnițe.', s: { obiecte: [{ k: 'spirala', e: '🌀', l: 'spirala', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Picătura: luăm o rolă liberă și o ciupim de o singură parte. Iese o formă ca o picătură de apă. Din picături facem petale.', s: { obiecte: [{ k: 'spirala', e: '🌀', l: 'spirala', x: 180, y: 150, m: 90 }, { k: 'picatura', e: '💧', l: 'picătura', x: 444, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Ochiul: ciupim rola liberă de ambele părți, una în fața celeilalte. Iese o formă ca un ochi sau ca o frunză.', s: { obiecte: rand([['spirala', '🌀', 'spirala'], ['picatura', '💧', 'picătura'], ['ochi', '🍃', 'ochiul']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ciupim rola de o singură parte. Ce formă iese?', var: ['picătura', 'ochiul', 'spirala'], corect: 'picătura', bine: 'Corect! Un singur vârf face picătura.', rau: 'Ciupită de o singură parte, rola devine picătură.' } },
  { c: 'B', q: { text: 'Ciupim rola de ambele părți. Ce formă iese?', var: ['ochiul', 'picătura', 'pătratul'], corect: 'ochiul', bine: 'Bravo! Două vârfuri, unul în fața celuilalt, fac ochiul.', rau: 'Ciupită de ambele părți, rola devine ochi.' } },
  { c: 'C', poza: 'bucuros', t: 'Floarea mea are o spirală galbenă la mijloc, cinci petale picătură și două frunze ochi!', s: { obiecte: [{ k: 'floare', e: '🌼', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Lipim formele pe carton, aproape una de alta. Lucrarea iese în relief și împodobește o felicitare sau o ramă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: rulăm strâns pe bețișor, lipim capătul și ciupim rola ca să facem forme. Spirala, picătura și ochiul ajung în relief pe carton.', s: { obiecte: [], card: { titlu: '⭐ Quilling', randuri: ['Rulez fâșia strâns pe bețișor', 'Spirala · picătura · ochiul', 'Lipesc capătul, apoi lipesc formele pe carton'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Rulăm fâșia pe bețișor. Spirala e rola strânsă, picătura e ciupită de o parte, ochiul e ciupit de ambele părți.' });
  return [
    e('La quilling, fâșiile de hârtie le...', null, 'rulăm', ['pictăm', 'coasem']),
    e('🥢 Fâșia o rulăm pe un...', 'Pe ce rulăm fâșia?', 'bețișor', ['pahar', 'nasture']),
    e('🌀 Rola strânsă și lipită se numește...', 'Cum se numește rola strânsă și lipită?', 'spirală', ['picătură', 'ochi']),
    e('💧 Petalele le facem din forme...', 'Din ce forme facem petalele?', 'picătură', ['pătrat', 'spirală strânsă']),
    e('Rola ciupită de ambele părți se numește...', null, 'ochi', ['picătură', 'cerc']),
    e('O lucrare quilling pe carton este...', null, 'în relief', ['plată', 'din lut']),
  ];
}
