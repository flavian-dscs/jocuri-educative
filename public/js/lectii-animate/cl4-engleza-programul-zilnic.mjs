// Limba modernă 1 (engleză), clasa a IV-a: Momentele zilei și programul meu zilnic (in the morning, at noon, in the
// afternoon, in the evening, at night; I get up at seven o’clock. I have breakfast. I go to school at eight. I do my
// homework. I go to bed at nine.; despre el, ea: She gets up. He goes to school.). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-programul-zilnic', titlu: 'My day: momentele zilei și programul meu', icon: '⏰', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-programul-zilnic'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Tom gets up at seven. He goes to school at eight. He plays football in the afternoon. He goes to bed at nine', 'In the morning I get up at seven. I go to school at eight. In the evening I read a book', 'I get up at seven o’clock. I go to school at eight', 'I do my homework. I go to bed at nine', 'I go to school at eight o’clock', 'I go to school at nine o’clock', 'She gets up. He goes to school', 'I go to bed at eight o’clock', 'I go to bed at nine o’clock', 'Mia goes to school at eight', 'He goes to school at eight', 'I get up at eight o’clock', 'I get up at seven o’clock', 'Mia... to school at eight', 'I get up at nine o’clock', 'I go to school at eight', 'I play with my friends', 'Ana... up at seven', 'I do my homework', 'I have breakfast', 'in the afternoon', 'in the evening', 'in the morning', 'I have dinner', 'I get up at…', 'I have lunch', 'I go to bed', 'She gets up', 'go to bed', 'Very good', 'Well done', 'at night', 'He plays', 'homework', 'I get up', 'at noon', 'He goes', 'I play', 'My day', 'eight', 'Hello', 'gets', 'goes', 'get', 'Yes', 'go'];
export const CAPITOLE = ['Pornim', 'Momentele zilei', 'Programul meu', 'El și ea', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const MOMENTE = [
  ob('m', '🌅', 'in the morning', 90, 120, 60), ob('n', '🕛', 'at noon', 200, 240, 60), ob('a', '🌤️', 'in the afternoon', 312, 120, 60),
  ob('e', '🌇', 'in the evening', 424, 240, 60), ob('ni', '🌙', 'at night', 534, 120, 60),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi povestim, în engleză, ce facem într-o zi obișnuită, de dimineață până seara.', s: { obiecte: [ob('ceas', '⏰', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu mă trezesc la ora șapte, dar aș vrea să dorm mai mult!' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Ziua are mai multe momente. Dimineața este in the morning. Amiaza, la ora douăsprezece, este at noon. După-amiaza este in the afternoon.', s: { obiecte: MOMENTE.slice(0, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Seara este in the evening, iar noaptea este at night.', s: { obiecte: MOMENTE } },
  { c: 'B', q: { text: '🌇 In the evening înseamnă...', rostit: 'Ce înseamnă in the evening?', var: ['seara', 'dimineața', 'noaptea'], corect: 'seara', bine: 'Very good! in the evening înseamnă seara.', rau: 'in the evening înseamnă seara. Dimineața este in the morning, iar noaptea, at night.' }, s: { obiecte: [ob('e', '🌇', '', 312, 150, 130)] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Dimineața: I get up at seven o’clock. Mă trezesc la ora șapte. I have breakfast. Iau micul dejun. I go to school at eight. Merg la școală la ora opt.', s: { obiecte: [ob('a', '⏰', 'get up', 130, 110, 70), ob('b', '🥣', 'have breakfast', 312, 110, 70), ob('c', '🏫', 'go to school', 494, 110, 70)], creta: ['I get up at seven o’clock.', 'I go to school at eight.'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'După-amiaza: I have lunch. Iau prânzul. I do my homework. Îmi fac temele. I play with my friends. Mă joc cu prietenii.', s: { obiecte: [ob('a', '🍲', 'have lunch', 130, 130, 70), ob('b', '📚', 'do my homework', 312, 130, 70), ob('c', '⚽', 'play', 494, 130, 70)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Seara: I have dinner. Iau cina. I go to bed at nine o’clock. Mă culc la ora nouă.', s: { obiecte: [ob('a', '🍽️', 'have dinner', 200, 110, 80), ob('b', '🛏️', 'go to bed', 424, 110, 80)], creta: ['I go to bed at nine o’clock.'], cretaY: 240 } },
  { c: 'B', q: { text: 'Cum spui: Mă culc la ora nouă.', rostit: 'Cum spui în engleză: Mă culc la ora nouă.', var: ['I go to bed at nine o’clock.', 'I get up at nine o’clock.', 'I go to school at nine o’clock.'], corect: 'I go to bed at nine o’clock.', bine: 'Well done! go to bed înseamnă mă culc.', rau: 'Mă culc se spune I go to bed. I get up înseamnă mă trezesc.' } },
  { c: 'B', q: { text: '📚✏️ Ce spui după-amiaza, când îți faci temele?', rostit: 'După-amiaza îți faci temele. Ce spui?', var: ['I do my homework.', 'I have breakfast.', 'I go to bed.'], corect: 'I do my homework.', bine: 'Very good! homework înseamnă temele pentru acasă.', rau: 'Îmi fac temele se spune I do my homework.' } },
  { c: 'C', poza: 'gandeste', t: 'In the morning I get up at seven. I go to school at eight. In the evening I read a book.' },

  { cap: 3, c: 'B', poza: 'arata', t: 'Când povestim despre altcineva, verbul primește S. Eu spun I get up, dar despre o fată spun She gets up. I play, dar He plays. La go adăugăm E și S: He goes.', s: { obiecte: [], creta: ['I get up → She gets up', 'I play → He plays', 'I go → He goes'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Ascultă ziua lui Tom: Tom gets up at seven. He goes to school at eight. He plays football in the afternoon. He goes to bed at nine.', s: { obiecte: [ob('tom', '👦', 'Tom', 575, 45, 50)], creta: ['Tom gets up at seven.', 'He goes to school at eight.', 'He plays football', 'in the afternoon.', 'He goes to bed at nine.'], cretaY: 70 } },
  { c: 'B', q: { text: 'La ce oră merge Tom la școală?', var: ['la opt', 'la șapte', 'la nouă'], corect: 'la opt', bine: 'Yes! He goes to school at eight.', rau: 'Tom spune: He goes to school at eight. eight înseamnă opt.' } },
  { c: 'B', q: { text: 'Mia ... to school at eight.', rostit: 'Completează: Mia... to school at eight. Alegi go sau goes?', var: ['goes', 'go'], corect: 'goes', bine: 'Well done! Despre Mia, o fată, spunem goes.', rau: 'Vorbim despre Mia, deci verbul primește E și S: Mia goes to school at eight.' } },
  { c: 'B', poza: 'bucuros', t: 'Acum povestește-i cuiva din familie ziua ta, în engleză. Începe cu: I get up at…' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte momentele zilei și cum povestim programul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My day', randuri: ['in the morning · at noon · in the afternoon · in the evening · at night', 'I get up at seven o’clock. I go to school at eight.', 'I do my homework. I go to bed at nine.', 'Despre el, ea: She gets up. He goes to school.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'In the morning: dimineața. In the afternoon: după-amiaza. In the evening: seara. At night: noaptea. Get up: mă trezesc. Go to bed: mă culc. Despre el sau ea, verbul primește S: she gets up, he goes.' });
  return [
    e('In the morning înseamnă...', 'Ce înseamnă in the morning?', 'dimineața', ['seara', 'la amiază']),
    e('I get up înseamnă...', 'Ce înseamnă I get up?', 'mă trezesc', ['mă culc', 'mă joc']),
    e('Noaptea se spune...', 'Cum spui în engleză: noaptea?', 'at night', ['at noon', 'in the morning']),
    e('Cum spui: Merg la școală la ora opt.', 'Cum spui în engleză: Merg la școală la ora opt.', 'I go to school at eight o’clock.', ['I go to bed at eight o’clock.', 'I get up at eight o’clock.']),
    e('Ana ... up at seven.', 'Completează: Ana... up at seven. Alegi get sau gets?', 'gets', ['get']),
    e('Homework înseamnă...', 'Ce înseamnă homework?', 'temele pentru acasă', ['casa de lângă școală', 'ora de sport']),
  ];
}
