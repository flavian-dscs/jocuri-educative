// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: vacanța – holiday; the seaside, the mountains, the countryside,
// a summer camp; Where do you go on holiday? I go to the mountains.; Who do you go with? I go with my family.; How do you
// travel? By car, by train, by plane.; activități (swim, build sandcastles, ski, make a snowman, walk in the forest, feed the
// animals, ride a horse, go fishing, take photos); capcanele: by car (nu with car), the mountains la plural, on holiday;
// aplicăm: un desen animat fără subtitrare, cu personaje inventate (Pip și Lola), și planul vacanței visate. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-vacanta-complet', baza: 'cl4-engleza-vacanta', titlu: 'Holidays: vacanța, unde mergem și ce facem', icon: '🏖️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-vacanta'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Lola: Hi, Pip! Where do you go on holiday? Pip: I go to the seaside with my grandpa. We travel by train. Lola: Wow! I go to the countryside. I feed the ducks and I ride a horse!', 'On holiday I go to the seaside with my family. We travel by car. We swim, we build sandcastles and we take photos!', 'I go to the mountain with my family. We travel with car', 'I go to the mountains with my family. We travel by car', 'We swim. We ski. We feed the animals. We take photos', 'We swim. We build sandcastles. We play on the beach', 'Where do you go on holiday? I go to the mountains', 'Where do you go on holiday? How do you travel?', 'How do you travel? By car, by train, by plane', 'In holiday I go to the mountain with train', 'On holiday I go to the mountain with train', 'On holiday I go to the mountains by train', 'Who do you go with? I go with my family', 'I feed the ducks and I ride a horse', 'I go to the seaside with my grandpa', 'We go to the countryside with car', 'We go at the countryside by car', 'We go to the countryside by car', 'I swim and I build sandcastles', 'in the mountains, in winter', 'Where do you go on holiday?', 'I ski and I make a snowman', 'at the seaside, in summer', 'I go with my grandparents', 'We ski. We make a snowman', 'I go by my grandparents', 'I go to my grandparents', 'I go to the mountains', 'We walk in the forest', 'Who does Pip go with?', 'How does Pip travel?', 'I go to the mountain', 'We build sandcastles', 'We travel with plane', 'with my grandparents', 'I go to the seaside', 'I go with my family', 'We feed the animals', 'Who do you go with?', 'How do you travel?', 'I feed the animals', 'to the countryside', 'We are on holiday!', 'We travel by plane', 'We travel by train', 'We make a snowman', 'to a summer camp', 'to the mountains', 'We travel by car', 'Where do you go?', 'the countryside', 'with my grandpa', 'I ride a horse', 'to the seaside', 'We take photos', 'a summer camp', 'the mountains', 'We go fishing', 'on the beach', 'take photos', 'the seaside', 'on holiday', 'Very good', 'Well done', 'by plane', 'by train', 'Holidays', 'with car', 'holiday', 'by car', 'We ski', 'Hello', 'plane', 'train', 'feed', 'with', 'Yes', 'by', 'on'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const LOCURI = [ob('mare', '🏖️', 'the seaside', 90, 140, 70), ob('munte', '⛰️', 'the mountains', 237, 140, 70), ob('tara', '🐄', 'the countryside', 386, 140, 70), ob('tabara', '⛺', 'a summer camp', 534, 140, 70)];
const DRUM = [ob('car', '🚗', 'by car', 130, 140, 80), ob('train', '🚆', 'by train', 312, 140, 80), ob('plane', '✈️', 'by plane', 494, 140, 80)];
const DESEN = [ob('ecran', '📺', '', 312, 60, 60), ob('pip', '🐧', 'Pip', 200, 190, 100), ob('lola', '🐸', 'Lola', 424, 190, 100)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre vacanță: unde mergem, cu cine, cum călătorim și ce facem acolo. Apoi ne uităm la un desen animat în engleză.', s: { obiecte: [ob('v', '🏖️⛰️', '', 312, 150, 110)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Vara trecută am fost la munte, cu trenul! Și am văzut o căprioară.' },
  { c: 'B', poza: 'arata', t: 'Ce frumos! După lecția de azi, vei putea povesti asta în engleză.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Vacanța se spune holiday. Unde mergem? to the seaside, la mare; to the mountains, la munte; to the countryside, la țară; sau la o tabără de vară, to a summer camp.', s: { obiecte: LOCURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: Where do you go on holiday? Răspundem: I go to the mountains. Și cu cine: Who do you go with? I go with my family. Merg cu familia.', s: { obiecte: [], creta: ['Where do you go on holiday?', 'I go to the mountains.', 'Who do you go with?', 'I go with my family.'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Cum călătorim? How do you travel? Răspundem cu by: by car, cu mașina; by train, cu trenul; by plane, cu avionul.', s: { obiecte: DRUM, creta: [] } },
  { c: 'B', q: { text: '🚆 Cum spui: Merg cu trenul.', rostit: 'Cum spui în engleză: Călătorim cu trenul.', var: ['We travel by train.', 'We travel by plane.', 'We travel by car.'], corect: 'We travel by train.', bine: 'Very good! Trenul este train: by train.', rau: 'Trenul se spune train, iar cu trenul, by train.' }, s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'La mare: We swim. We build sandcastles. We play on the beach. La munte, iarna: We ski. We make a snowman. Vara: We walk in the forest.', s: { obiecte: [ob('a', '🏊', 'swim', 90, 110, 56), ob('b', '🏰', 'build sandcastles', 237, 110, 56), ob('c', '⛷️', 'ski', 386, 110, 56), ob('d', '🌲', 'walk in the forest', 534, 110, 56)] } },
  { c: 'B', poza: 'arata', t: 'La țară: We feed the animals. Hrănim animalele. I ride a horse. Călăresc un cal. We go fishing. Mergem la pescuit. Și peste tot: We take photos. Facem poze.', s: { obiecte: [ob('a', '🐔', 'feed the animals', 90, 130, 56), ob('b', '🐴', 'ride a horse', 237, 130, 56), ob('c', '🎣', 'go fishing', 386, 130, 56), ob('d', '📷', 'take photos', 534, 130, 56)] } },
  { c: 'B', q: { text: '🐔 We feed the animals înseamnă...', rostit: 'Ce înseamnă We feed the animals?', var: ['Hrănim animalele.', 'Desenăm animalele.', 'Fotografiem animalele.'], corect: 'Hrănim animalele.', bine: 'Well done! feed înseamnă a hrăni.', rau: 'feed înseamnă a hrăni: Hrănim animalele. Pozele sunt take photos.' } },
  { c: 'B', q: { text: 'Unde poți face un om de zăpadă?', var: ['in the mountains, in winter', 'at the seaside, in summer', 'on the beach'], corect: 'in the mountains, in winter', bine: 'Very good! Iarna, la munte, e zăpadă.', rau: 'Omul de zăpadă se face iarna, când ninge, de exemplu la munte: in the mountains, in winter.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Eu te întreb: Where do you go on holiday? How do you travel?', s: { obiecte: [ob('valiza', '🧳', '', 312, 140, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'I go to the mountain with my family. We travel with car.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Două lucruri mici: spunem the mountains, la plural, și by car, nu with car. Corect: I go to the mountains with my family. We travel by car.', s: { obiecte: [et('r1', 'with car', 200, 100, '#fecaca', 30, { tai: true }), et('b1', 'by car ✔', 424, 100, '#bbf7d0', 30), et('r2', 'the mountain', 200, 200, '#fecaca', 30, { tai: true }), et('b2', 'the mountains ✔', 424, 200, '#bbf7d0', 30)] } },
  { c: 'B', q: { text: 'Who do you go with?', rostit: 'Mergi în vacanță cu bunicii. Who do you go with?', var: ['I go with my grandparents.', 'I go by my grandparents.', 'I go to my grandparents.'], corect: 'I go with my grandparents.', bine: 'Well done! Cu cine: with my grandparents.', rau: 'La întrebarea cu cine, răspundem cu with: I go with my grandparents.' } },
  { c: 'B', q: { text: '🏖️ Ce faci la mare?', rostit: 'Ești la mare. Ce faci?', var: ['I swim and I build sandcastles.', 'I ski and I make a snowman.', 'I feed the animals.'], corect: 'I swim and I build sandcastles.', bine: 'Very good! La mare înotăm și facem castele de nisip.', rau: 'La mare înotăm și construim castele: I swim and I build sandcastles.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: la noi spunem cu mașina, cu trenul. În engleză spunem by: by car, by train, by plane. Nu spunem with car.', s: { obiecte: [et('b', 'by car ✔', 200, 120, '#bbf7d0', 32), et('r', 'with car', 424, 120, '#fecaca', 32, { tai: true })] } },
  { c: 'B', q: { text: '✈️ Cum spui: Mergem cu avionul.', rostit: 'Cum spui în engleză: Călătorim cu avionul.', var: ['We travel by plane.', 'We travel with plane.', 'We travel by train.'], corect: 'We travel by plane.', bine: 'Yes! Avionul este plane, iar cu avionul, by plane.', rau: 'Cu avionul se spune by plane. Nu folosim with.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: la noi spunem la munte, la singular. În engleză spunem the mountains, la plural: I go to the mountains.', s: { obiecte: [et('b', 'the mountains ✔', 312, 120, '#bbf7d0', 32)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: în vacanță se spune on holiday, cu on. Where do you go on holiday? We are on holiday! Suntem în vacanță!', s: { obiecte: [et('b', 'on holiday ✔', 200, 120, '#bbf7d0', 32), et('r', 'in holiday', 424, 120, '#fecaca', 32, { tai: true })] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['On holiday I go to the mountains by train.', 'In holiday I go to the mountain with train.', 'On holiday I go to the mountain with train.'], corect: 'On holiday I go to the mountains by train.', bine: 'Well done! Ai evitat toate cele trei capcane.', rau: 'Corect: on holiday, the mountains la plural și by train.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ne uităm la un desen animat fără subtitrare. Personajele sunt inventate: Pip, un pinguin, și Lola, o broscuță. Ascultă până la capăt, apoi îți pun întrebări.', s: { obiecte: DESEN } },
  { c: 'B', poza: 'arata', t: 'Lola: Hi, Pip! Where do you go on holiday? Pip: I go to the seaside with my grandpa. We travel by train. Lola: Wow! I go to the countryside. I feed the ducks and I ride a horse!', s: { obiecte: [ob('pip', '🐧', 'Pip', 150, 60, 56), ob('lola', '🐸', 'Lola', 474, 60, 56)], creta: ['— Where do you go on holiday?', '— I go to the seaside with my grandpa.', '   We travel by train.', '— I go to the countryside.', '   I feed the ducks and I ride a horse!'], cretaY: 120 } },
  { c: 'B', q: { text: 'Who does Pip go with?', rostit: 'Who does Pip go with? Cu cine merge Pip?', var: ['cu bunicul', 'cu Lola', 'cu mama'], corect: 'cu bunicul', bine: 'Very good! with my grandpa: cu bunicul.', rau: 'Pip spune: I go to the seaside with my grandpa. Cu bunicul.' } },
  { c: 'B', q: { text: 'How does Pip travel?', rostit: 'How does Pip travel? Cum călătorește Pip?', var: ['cu trenul', 'cu mașina', 'cu avionul'], corect: 'cu trenul', bine: 'Well done! We travel by train.', rau: 'Pip spune: We travel by train. Adică cu trenul.' } },
  { c: 'B', q: { text: 'Ce face Lola la țară?', var: ['hrănește rățuștele și călărește', 'înoată și face castele', 'schiază și face un om de zăpadă'], corect: 'hrănește rățuștele și călărește', bine: 'Yes! I feed the ducks and I ride a horse.', rau: 'Lola spune: I feed the ducks and I ride a horse. Hrănește rățuștele și călărește un cal.' }, s: { creta: [], obiecte: DESEN } },
  { c: 'B', poza: 'arata', t: 'Ai înțeles tot, fără subtitrare! Acum imaginează-ți vacanța visată și povestește-o după planul de pe tablă.', s: { obiecte: [], creta: ['On holiday I go to ___.', 'I go with ___.', 'We travel by ___.', 'We ___ and we ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'On holiday I go to the seaside with my family. We travel by car. We swim, we build sandcastles and we take photos!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus unde mergi, cu cine, cum călătorești și ce faceți. Iar la mare, nu uita de pălărie și de cremă de soare!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre vacanță.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Holidays', randuri: ['Where do you go on holiday? I go to the mountains.', 'the seaside, the mountains, the countryside, a summer camp', 'Who do you go with? I go with my family.', 'How do you travel? By car, by train, by plane.', 'We swim. We ski. We feed the animals. We take photos.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'On holiday: în vacanță. By car, by train, by plane: cu mașina, cu trenul, cu avionul. The mountains, la plural. Who do you go with? I go with my family.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('A summer camp înseamnă...', 'Ce înseamnă a summer camp?', 'o tabără de vară', ['o plajă', 'un munte']),
    b('Take photos înseamnă...', 'Ce înseamnă take photos?', 'facem poze', ['mergem la pescuit', 'călărim']),
    b('Cu mașina se spune...', 'Cum spui în engleză: cu mașina?', 'by car', ['with car', 'by plane']),
    // mediu
    e('Cum întrebi cu cine merge cineva în vacanță?', null, 'Who do you go with?', ['Where do you go?', 'How do you travel?']),
    e('🎣 We go fishing înseamnă...', 'Ce înseamnă We go fishing?', 'Mergem la pescuit.', ['Hrănim peștii.', 'Înotăm cu peștii.']),
    e('Cum spui: Merg la munte.', 'Cum spui în engleză: Merg la munte.', 'I go to the mountains.', ['I go to the mountain.', 'I go to the seaside.']),
    // de gândire
    e('Care propoziție e corectă?', null, 'We go to the countryside by car.', ['We go to the countryside with car.', 'We go at the countryside by car.'], 'Spunem by car și to the countryside.'),
    e('Iarna, la munte, ce NU faci?', null, 'We build sandcastles.', ['We ski.', 'We make a snowman.'], 'Castelele de nisip le facem vara, la mare.'),
  ];
}
