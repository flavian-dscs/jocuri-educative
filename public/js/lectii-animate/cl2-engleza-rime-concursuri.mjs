// Limba modernă 1 (engleză), clasa a II-a: Cântece, rime trăsnite și concursuri: rima „Hickory Dickory Dock”, cuvinte care rimează și un mini-concurs de cuvinte. Profesor: Feni.
// Rima folosită e veche (secolul al XVIII-lea), din domeniul public; păstrăm doar primele versuri.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-rime-concursuri', titlu: 'Hickory Dickory Dock: rime și concursuri', icon: '🕰️', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-cantece-rime-concursuri'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hickory, dickory, dock, the mouse ran up the clock', 'The mouse ran up the clock', 'Hickory, dickory, dock', 'The clock struck one', 'the mouse ran down', 'Hickory, dickory', 'The clock struck', 'Very good', 'Well done', 'Rhymes', 'Clock', 'Hello', 'house', 'mouse', 'dock', 'down', 'Bed', 'cat', 'dog', 'hat', 'one', 'red', 'two', 'Yes', 'up'];
export const CAPITOLE = ['Pornim', 'Hickory Dickory Dock', 'Cuvinte care rimează', 'Concursul', 'Regula'];

const CEAS = { k: 'ceas', e: '🕰️', x: 312, y: 72, m: 100 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm o rimă veche despre un șoricel și un ceas, apoi facem un concurs de cuvinte!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Rima e foarte veche, din Anglia. Ascultă: Hickory, dickory, dock, the mouse ran up the clock. Adică: șoricelul s-a urcat pe ceas.', s: { obiecte: [CEAS, { k: 'soarece', e: '🐭', x: 372, y: 32, m: 40 }], creta: ['Hickory, dickory, dock,', 'The mouse ran up the clock.'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Mai departe: The clock struck one, the mouse ran down. Adică: ceasul a bătut ora unu, iar șoricelul a fugit jos.', s: { obiecte: [CEAS, { k: 'soarece', e: '🐭', x: 380, y: 118, m: 40 }], creta: ['Hickory, dickory, dock,', 'The mouse ran up the clock.', 'The clock struck one,', 'The mouse ran down…'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Hickory, dickory, dock! Sună ca tic-tacul unui ceas!' },
  { c: 'B', q: { text: '🐭 The mouse ran up the clock. Unde s-a urcat șoricelul?', rostit: 'The mouse ran up the clock. Unde s-a urcat șoricelul?', var: ['pe ceas', 'pe masă', 'în cutie'], corect: 'pe ceas', bine: 'Very good! Clock înseamnă ceas.', rau: 'Clock înseamnă ceas: șoricelul s-a urcat pe ceas.' }, s: { obiecte: [{ ...CEAS, y: 150, m: 150 }, { k: 'soarece', e: '🐭', x: 380, y: 70, m: 50, lumina: true }], creta: [] } },
  { c: 'B', q: { text: 'Ce înseamnă up și down?', var: ['sus și jos', 'stânga și dreapta', 'aici și acolo'], corect: 'sus și jos', bine: 'Yes! Up înseamnă sus, iar down înseamnă jos.', rau: 'Up înseamnă sus, down înseamnă jos: șoricelul urcă și coboară.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În rimă, cuvintele de la final se potrivesc: dock și clock se termină la fel. Așa se face o rimă!', s: { obiecte: randCuv([['r1', 'dock'], ['r2', 'clock']], 150, { m: 40 }) } },
  { c: 'B', poza: 'arata', t: 'Mai găsim perechi care rimează: cat și hat, adică pisică și pălărie. Bed și red, adică pat și roșu.', s: { obiecte: [{ k: 'r1', e: '🐱', l: 'cat', x: 130, y: 120, m: 80 }, { k: 'r2', e: '🎩', l: 'hat', x: 250, y: 120, m: 80 }, { k: 'r3', e: '🛏️', l: 'bed', x: 380, y: 120, m: 80 }, { k: 'r4', e: '🟥', l: 'red', x: 500, y: 120, m: 70 }] } },
  { c: 'B', q: { text: 'Ce cuvânt rimează cu cat?', var: ['hat', 'dog', 'bed'], corect: 'hat', bine: 'Well done! Cat și hat rimează.', rau: 'Cat rimează cu hat: amândouă se termină la fel.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, concursul de cuvinte! Eu spun un cuvânt în română, tu spui repede cuvântul în engleză. Prima rundă: cum se spune ceas?', s: { obiecte: [{ k: 'cupa', e: '🏆', x: 312, y: 110, m: 100 }, { k: 'ceas', e: '🕰️', x: 312, y: 240, m: 70 }] } },
  { c: 'C', poza: 'bucuros', t: 'Clock! Ca în rimă!' },
  { c: 'B', q: { text: '🐭 A doua rundă! Cum se spune șoarece?', rostit: 'A doua rundă! Cum se spune șoarece?', var: ['mouse', 'clock', 'house'], corect: 'mouse', bine: 'Very good! Mouse!', rau: 'Șoarecele se spune mouse.' }, s: { obiecte: [{ k: 'cupa', e: '🏆', x: 312, y: 110, m: 100 }, { k: 'ceas', e: '🐭', x: 312, y: 240, m: 70 }] } },
  { c: 'B', q: { text: '🎩 A treia rundă! Ce înseamnă hat?', rostit: 'A treia rundă! Ce înseamnă hat?', var: ['pălărie', 'pisică', 'pat'], corect: 'pălărie', bine: 'Yes! Hat înseamnă pălărie.', rau: 'Hat înseamnă pălărie. Cat înseamnă pisică.' }, s: { obiecte: [{ k: 'cupa', e: '🏆', x: 312, y: 110, m: 100 }, { k: 'ceas', e: '🎩', x: 312, y: 240, m: 70 }] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo pentru concurs! Acasă poți face și tu unul cu familia: cine spune mai multe cuvinte în engleză câștigă!', s: { obiecte: [{ k: 'cupa', e: '🏆', x: 312, y: 150, m: 130, lumina: true }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: rima are cuvinte care se termină la fel, ca dock și clock, cat și hat. Spune Hickory, dickory, dock cu ritm, ca tic-tacul ceasului!', s: { obiecte: [], card: { titlu: '⭐ Rhymes', randuri: ['Hickory, dickory, dock,', 'The mouse ran up the clock.', 'dock și clock, cat și hat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hickory, dickory, dock, the mouse ran up the clock. Clock: ceas, mouse: șoarece, up: sus, down: jos. Dock rimează cu clock, cat cu hat, bed cu red.' });
  return [
    e('🕰️ Clock înseamnă...', 'Ce înseamnă clock?', 'ceas', ['casă', 'pisică']),
    e('🐭 Mouse înseamnă...', 'Ce înseamnă mouse?', 'șoarece', ['pisică', 'ceas']),
    e('The clock struck ...', 'Cum continuă rima: The clock struck?', 'one', ['two', 'down']),
    e('Ce rimează cu bed?', null, 'red', ['hat', 'cat']),
    e('Hickory, dickory, ...', 'Cum continuă rima: Hickory, dickory?', 'dock', ['clock', 'cat']),
    e('Down înseamnă...', 'Ce înseamnă down?', 'jos', ['sus', 'departe']),
  ];
}
