// Limba modernă 1 (engleză), clasa I: Cântece, poezii și sărbători (Merry Christmas! Happy Easter! Happy birthday!). Profesor: Feni.
// Cântecele folosite sunt vechi, din domeniul public: „Twinkle, Twinkle, Little Star” (1806) și „Happy Birthday to You”.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-engleza-cantece-sarbatori', titlu: 'Merry Christmas! Cântece și sărbători', icon: '🎄', clasa: 1, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['1-limba-moderna-cantece-sarbatori'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Twinkle, twinkle, little star', 'How I wonder what you are', 'Happy birthday to you', 'Twinkle, twinkle, little', 'Merry Christmas', 'Christmas tree', 'Happy birthday', 'Happy Easter', 'Easter egg', 'Very good', 'Well done', 'Goodbye', 'Hello', 'Santa', 'star', 'tree', 'egg', 'Yes'];
export const CAPITOLE = ['Pornim', 'Crăciunul și Paștele', 'Happy birthday', 'Twinkle, twinkle', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi învățăm urări pentru sărbători și un cântec vechi, în engleză.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'De Crăciun spunem: Merry Christmas! Adică: Crăciun fericit! Bradul este Christmas tree, iar Moș Crăciun este Santa.', s: { obiecte: rand([['brad', '🎄', 'Christmas tree'], ['mos', '🎅', 'Santa']], 120, { m: 100 }), creta: ['Merry Christmas!'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'De Paște spunem: Happy Easter! Adică: Paște fericit! Oul vopsit este Easter egg.', s: { obiecte: rand([['ou', '🥚', 'Easter egg'], ['pui', '🐣']], 120, { m: 100 }), creta: ['Happy Easter!'], cretaY: 280 } },
  { c: 'B', q: { text: '🎄 E Crăciunul. Ce urăm?', rostit: 'E Crăciunul. Ce urăm?', var: ['Merry Christmas!', 'Happy Easter!', 'Goodbye!'], corect: 'Merry Christmas!', bine: 'Very good! Merry Christmas!', rau: 'De Crăciun urăm Merry Christmas!' }, s: { obiecte: [{ k: 'brad', e: '🎄', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', q: { text: '🥚 Ce înseamnă egg?', rostit: 'Ce înseamnă egg?', var: ['ou', 'brad', 'stea'], corect: 'ou', bine: 'Yes! Egg înseamnă ou.', rau: 'Egg înseamnă ou. De Paște avem Easter egg, oul vopsit.' }, s: { obiecte: [{ k: 'ou', e: '🥚', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'De ziua cuiva spunem: Happy birthday! Adică: La mulți ani! Și cântăm: Happy birthday to you!', s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 120, m: 110 }], creta: ['Happy birthday to you!'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Happy birthday to you! Happy birthday to you!' },
  { c: 'B', q: { text: '🎂 E ziua prietenului tău. Ce îi spui?', rostit: 'E ziua prietenului tău. Ce îi spui?', var: ['Happy birthday!', 'Merry Christmas!', 'Happy Easter!'], corect: 'Happy birthday!', bine: 'Well done! Happy birthday!', rau: 'De ziua cuiva spunem Happy birthday!' }, s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 150, m: 120 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un cântec vechi, cântat de copiii din toată lumea: Twinkle, twinkle, little star. Adică: sclipește, sclipește, steluță mică.', s: { obiecte: [{ k: 'stea', e: '⭐', x: 312, y: 110, m: 100 }], creta: ['Twinkle, twinkle, little star,'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Cântecul continuă așa: How I wonder what you are! Adică: tare aș vrea să știu ce ești!', s: { obiecte: [{ k: 'stea', e: '⭐', x: 312, y: 110, m: 100, lumina: true }], creta: ['Twinkle, twinkle, little star,', 'How I wonder what you are!'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Twinkle, twinkle, little star!' },
  { c: 'B', q: { text: '⭐ Ce înseamnă star?', rostit: 'Ce înseamnă star?', var: ['stea', 'lună', 'soare'], corect: 'stea', bine: 'Very good! Star înseamnă stea.', rau: 'Star înseamnă stea.' }, s: { obiecte: [{ k: 'stea', e: '⭐', x: 312, y: 150, m: 120 }], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte urările: Merry Christmas, Happy Easter și Happy birthday. Și cântă Twinkle, twinkle, little star seara, la culcare!', s: { obiecte: [], card: { titlu: '⭐ Sărbători și cântece', randuri: ['Merry Christmas! Happy Easter!', 'Happy birthday to you!', 'Twinkle, twinkle, little star'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Merry Christmas: Crăciun fericit. Happy Easter: Paște fericit. Happy birthday: La mulți ani. star: stea, egg: ou, Christmas tree: brad.' });
  return [
    e('Happy Easter! spunem...', 'Când spunem Happy Easter?', 'de Paște', ['de Crăciun', 'de ziua cuiva']),
    e('Merry Christmas! înseamnă...', 'Ce înseamnă Merry Christmas?', 'Crăciun fericit!', ['La mulți ani!', 'Paște fericit!']),
    e('🎂 De ziua cuiva spunem...', 'Ce spunem de ziua cuiva?', 'Happy birthday!', ['Happy Easter!', 'Merry Christmas!']),
    e('Twinkle, twinkle, little ...', 'Cum continuă cântecul: Twinkle, twinkle, little?', 'star', ['egg', 'tree']),
    e('🎄 Christmas tree este...', 'Ce este Christmas tree?', 'bradul', ['oul', 'tortul']),
    e('🥚 Egg înseamnă...', 'Ce înseamnă egg?', 'ou', ['stea', 'brad']),
  ];
}
