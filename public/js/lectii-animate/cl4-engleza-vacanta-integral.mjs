// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): vacanța — unde mergem și ce facem; toată lecția de la
// școală, spusă concis. Ce știm deja: summer, winter, my family, my grandparents, swim, play. Unde mergem: holiday, to the
// seaside, to the mountains, to the countryside, to a summer camp; Where do you go on holiday? I go to the seaside.
// Cu cine și cum: Who do you go with? I go with my family.; How do you travel? By car, by train, by bus, by plane; on foot.
// Ce facem: la mare (swim, build sandcastles, play on the beach), la munte (walk in the forest, ski, make a snowman), la
// țară (feed the animals, ride a horse, go fishing), peste tot (take photos). Vacanța în anotimpuri: In summer I go to the
// seaside. In winter we ski.; bagajul (a suitcase, a swimsuit, sun cream, a hat, gloves, a scarf). Capcane: by car (nu
// with car), the mountains la plural, on holiday. Desenul animat fără subtitrare (CS 1.3), cu personaje inventate (Pip și
// Lola), și sfatul de ascultare. Aplicăm: vacanța visată și vederea Miei. Variantele De bază și Completă:
// cl4-engleza-vacanta(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-vacanta-integral', baza: 'cl4-engleza-vacanta', titlu: 'Holidays: vacanța, unde mergem și ce facem', icon: '🏖️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-vacanta'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Lola: Hi, Pip! Where do you go on holiday? Pip: I go to the seaside with my grandpa. We travel by train. I swim and I take photos. Lola: Wow! I go to the countryside. I feed the ducks and I ride a horse!', 'Hello from the mountains! I’m on holiday with my family. We walk in the forest and we take photos. It’s great! Love, Mia', 'On holiday I go to the seaside with my family. We travel by car. We swim, we build sandcastles and we take photos!', 'In summer I go to the countryside. I help my grandma and I play with the cat', 'How do you travel? By car, by train, by bus, by plane, on foot', 'In summer I go to the seaside. We swim and build sandcastles', 'We swim. We build sandcastles. We ski. We feed the animals', 'I go to the mountain with my family. We travel with car', 'I go to the mountains with my family. We travel by car', 'In summer I go to the seaside. In winter we ski', 'Where do you go on holiday? I go to the seaside', 'In holiday I go to the mountain with train', 'On holiday I go to the mountain with train', 'On holiday I go to the mountains by train', 'In winter we go to the mountains. We ski', 'We walk in the forest and we take photos', 'Who do you go with? I go with my family', 'I feed the ducks and I ride a horse', 'I go to the seaside with my grandpa', 'We go to the countryside with car', 'We go at the countryside by car', 'We go to the countryside by car', 'I swim and I build sandcastles', 'Where does Pip go on holiday?', 'Where do you go on holiday?', 'I ski and I make a snowman', 'Hello from the mountains!', 'I go with my grandparents', 'We ski and make a snowman', 'a swimsuit and sun cream', 'I go by my grandparents', 'I go to my grandparents', 'ski and make a snowman', 'I go to the mountains', 'We walk in the forest', 'Who does Pip go with?', 'How does Pip travel?', 'I go to the mountain', 'We build sandcastles', 'We play on the beach', 'We travel with plane', 'We travel with train', 'with my grandparents', 'I go to the seaside', 'I go with my family', 'We feed the animals', 'Who do you go with?', 'gloves and a scarf', 'How do you travel?', 'I feed the animals', 'to the countryside', 'We are on holiday!', 'We travel by plane', 'We travel by train', 'build sandcastles', 'I travel with bus', 'We are at holiday', 'We are in holiday', 'We are on holiday', 'We make a snowman', 'to a summer camp', 'to the mountains', 'Where do you go?', 'I travel by bus', 'I travel on bus', 'my grandparents', 'swim in the sea', 'the countryside', 'We go with foot', 'with my grandpa', 'I ride a horse', 'to the seaside', 'We take photos', 'a summer camp', 'the mountains', 'We go by foot', 'We go fishing', 'We go on foot', 'grandparents', 'sandcastles', 'take photos', 'the seaside', 'a suitcase', 'a swimsuit', 'on holiday', 'in winter', 'my family', 'sun cream', 'Very good', 'Well done', 'by plane', 'by train', 'with car', 'a scarf', 'grandma', 'grandpa', 'holiday', 'on foot', 'We swim', 'a coat', 'by bus', 'by car', 'gloves', 'summer', 'We ski', 'winter', 'a hat', 'Hello', 'plane', 'train', 'camp', 'feed', 'play', 'swim', 'with', 'Yes', 'by', 'on', 'to'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Unde mergem', 'Cu cine și cum călătorim', 'Ce facem în vacanță', 'Vacanța în anotimpuri', 'Capcane', 'Desenul animat', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const LOCURI = [ob('mare', '🏖️', 'the seaside', 90, 140, 70), ob('munte', '⛰️', 'the mountains', 237, 140, 70, { cls: 'ingust' }), ob('tara', '🐄', 'the countryside', 386, 140, 70, { cls: 'ingust' }), ob('tabara', '⛺', 'a summer camp', 534, 140, 70, { cls: 'ingust' })];
const DRUM = [ob('car', '🚗', 'by car', 90, 140, 70), ob('train', '🚆', 'by train', 237, 140, 70), ob('bus', '🚌', 'by bus', 386, 140, 70), ob('plane', '✈️', 'by plane', 534, 140, 70)];
const DESEN = [ob('ecran', '📺', '', 312, 60, 60), ob('pip', '🐧', 'Pip', 200, 190, 100), ob('lola', '🐸', 'Lola', 424, 190, 100)];
const VEDERE = ['Hello from the mountains!', 'I’m on holiday with my family.', 'We walk in the forest', 'and we take photos.', 'It’s great! Love, Mia'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre vacanță: unde mergem, cu cine, cum călătorim și ce facem acolo. Apoi ne uităm la un desen animat în engleză, fără subtitrare.', s: { obiecte: [ob('v', '🏖️⛰️', '', 312, 150, 110)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Vara trecută am fost la munte, cu trenul! Și am văzut o căprioară.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Anotimpurile în care avem vacanță: summer, vara, și winter, iarna. Familia: my family și my grandparents, bunicii mei. Și verbele swim, a înota, și play, a se juca.', s: { obiecte: [ob('summer', '☀️', 'summer', 130, 110, 70), ob('winter', '❄️', 'winter', 312, 110, 70), ob('fam', '👨‍👩‍👧', 'my family', 494, 110, 70), ob('swim', '🏊', 'swim', 220, 250, 60), ob('play', '⚽', 'play', 404, 250, 60)], creta: [] } },
  { c: 'B', q: { text: 'My grandparents înseamnă...', rostit: 'Ce înseamnă my grandparents?', var: ['bunicii mei', 'părinții mei', 'prietenii mei'], corect: 'bunicii mei', bine: 'Very good! grandparents sunt bunicii.', rau: 'my grandparents înseamnă bunicii mei: grandma și grandpa.' } },

  // Unde mergem
  { cap: 2, c: 'B', poza: 'arata', t: 'Vacanța se spune holiday. Unde mergem? La mare: to the seaside. La munte: to the mountains. La țară, de exemplu la bunici: to the countryside. Sau într-o tabără de vară: to a summer camp.', s: { obiecte: LOCURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: Where do you go on holiday? Unde mergi în vacanță? Răspundem: I go to the seaside. Merg la mare.', s: { obiecte: [], creta: ['Where do you go on holiday?', 'I go to the seaside.'], cretaY: 120 } },
  { c: 'B', q: { text: '⛰️ I go to the mountains înseamnă...', rostit: 'Ce înseamnă I go to the mountains?', var: ['Merg la munte.', 'Merg la mare.', 'Merg la țară.'], corect: 'Merg la munte.', bine: 'Well done! the mountains sunt munții: merg la munte.', rau: 'I go to the mountains înseamnă merg la munte. La mare este to the seaside.' }, s: { obiecte: LOCURI, creta: [] } },
  { c: 'B', q: { text: '⛺ A summer camp înseamnă...', rostit: 'Ce înseamnă a summer camp?', var: ['o tabără de vară', 'o plajă', 'un hotel la munte'], corect: 'o tabără de vară', bine: 'Very good! camp este tabăra, iar summer, vara.', rau: 'a summer camp înseamnă o tabără de vară.' } },

  // Cu cine și cum călătorim
  { cap: 3, c: 'B', poza: 'arata', t: 'Întrebăm cu cine mergi: Who do you go with? Răspundem cu with: I go with my family. I go with my grandparents.', s: { obiecte: [ob('fam', '👨‍👩‍👧', 'with my family', 200, 110, 90), ob('bunici', '👵👴', 'with my grandparents', 424, 110, 90, { cls: 'ingust' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și cum călătorim: How do you travel? Răspundem cu by: by car, cu mașina; by train, cu trenul; by bus, cu autobuzul; by plane, cu avionul.', s: { obiecte: DRUM } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mergem pe jos până la lac?' },
  { c: 'B', poza: 'arata', t: 'Atunci spui on foot: We go on foot. Mergem pe jos. Este singurul fel de a călători fără by!', s: { obiecte: [ob('pejos', '🚶', 'on foot', 312, 130, 110)] } },
  { c: 'B', q: { text: '🚆 Cum spui: Călătorim cu trenul.', rostit: 'Cum spui în engleză: Călătorim cu trenul.', var: ['We travel by train.', 'We travel by plane.', 'We travel with train.'], corect: 'We travel by train.', bine: 'Very good! Trenul este train: by train.', rau: 'Trenul se spune train, iar cu trenul, by train.' }, s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Who do you go with?', rostit: 'Mergi în vacanță cu bunicii. Who do you go with?', var: ['I go with my grandparents.', 'I go by my grandparents.', 'I go to my grandparents.'], corect: 'I go with my grandparents.', bine: 'Well done! Cu cine: with my grandparents.', rau: 'La întrebarea cu cine, răspundem cu with: I go with my grandparents.' } },

  // Ce facem în vacanță
  { cap: 4, c: 'B', poza: 'arata', t: 'La mare: We swim. Înotăm. We build sandcastles. Construim castele de nisip. We play on the beach. Ne jucăm pe plajă.', s: { obiecte: [ob('a', '🏊', 'swim', 130, 130, 76), ob('b', '🏰', 'build sandcastles', 312, 130, 76, { cls: 'ingust' }), ob('c', '🏖️', 'play on the beach', 494, 130, 76, { cls: 'ingust' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La munte, vara: We walk in the forest. Ne plimbăm prin pădure. Iarna: We ski. Schiem. We make a snowman. Facem un om de zăpadă.', s: { obiecte: [ob('a', '🌲', 'walk in the forest', 130, 130, 76, { cls: 'ingust' }), ob('b', '⛷️', 'ski', 312, 130, 76), ob('c', '⛄', 'make a snowman', 494, 130, 76, { cls: 'ingust' })] } },
  { c: 'B', poza: 'arata', t: 'La țară: We feed the animals. Hrănim animalele. I ride a horse. Călăresc un cal. We go fishing. Mergem la pescuit. Și peste tot: We take photos. Facem poze.', s: { obiecte: [ob('a', '🐔', 'feed the animals', 90, 130, 56, { cls: 'ingust' }), ob('b', '🐴', 'ride a horse', 237, 130, 56), ob('c', '🎣', 'go fishing', 386, 130, 56), ob('d', '📷', 'take photos', 534, 130, 56)] } },
  { c: 'C', poza: 'bucuros', t: 'In summer I go to the countryside. I help my grandma and I play with the cat.' },
  { c: 'B', q: { text: '🐔 We feed the animals înseamnă...', rostit: 'Ce înseamnă We feed the animals?', var: ['Hrănim animalele.', 'Desenăm animalele.', 'Fotografiem animalele.'], corect: 'Hrănim animalele.', bine: 'Well done! feed înseamnă a hrăni.', rau: 'feed înseamnă a hrăni: Hrănim animalele. Pozele sunt take photos.' } },
  { c: 'B', q: { text: '🏖️ Ce faci la mare?', rostit: 'Ești la mare. Ce faci?', var: ['I swim and I build sandcastles.', 'I ski and I make a snowman.', 'I feed the animals.'], corect: 'I swim and I build sandcastles.', bine: 'Very good! La mare înotăm și facem castele de nisip.', rau: 'La mare înotăm și construim castele: I swim and I build sandcastles.' } },

  // Vacanța în anotimpuri
  { cap: 5, c: 'B', poza: 'arata', t: 'Avem vacanță vara, dar și iarna. Vara: In summer I go to the seaside. We swim and build sandcastles. Iarna: In winter we go to the mountains. We ski.', s: { obiecte: [ob('vara', '☀️🏖️', 'in summer', 200, 100, 80), ob('iarna', '❄️⛷️', 'in winter', 424, 100, 80)], creta: ['In summer I go to the seaside.', 'In winter we go to the mountains.'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Și ce punem în bagaj? Valiza este a suitcase. Vara: a swimsuit, costumul de baie; a hat; și sun cream, crema de soare. Iarna: a coat, gloves și a scarf.', s: { obiecte: [ob('valiza', '🧳', 'a suitcase', 312, 70, 64), ob('costum', '🩱', 'a swimsuit', 130, 200, 60), ob('crema', '🧴', 'sun cream', 312, 200, 60), ob('manusi', '🧤', 'gloves', 494, 200, 60)], creta: [] } },
  { c: 'B', q: { text: '❄️ In winter we...', rostit: 'Ce facem iarna, la munte, in winter?', var: ['ski and make a snowman', 'swim in the sea', 'build sandcastles'], corect: 'ski and make a snowman', bine: 'Very good! Iarna, la munte, schiem și facem un om de zăpadă.', rau: 'Iarna e zăpadă: We ski and make a snowman. Înotul și castelele sunt vara, la mare.' } },
  { c: 'B', q: { text: '🧳 Ce pui în valiză pentru mare?', rostit: 'Mergi la mare. Ce pui în valiză?', var: ['a swimsuit', 'gloves', 'a scarf'], corect: 'a swimsuit', bine: 'Well done! La mare ai nevoie de costum de baie.', rau: 'La mare înotăm, deci luăm costumul de baie: a swimsuit. Mănușile și fularul sunt pentru iarnă.' } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: la noi spunem cu mașina, cu trenul. În engleză spunem by: by car, by train. Nu spunem with car.', s: { obiecte: [et('b', 'by car ✔', 200, 120, '#bbf7d0', 32), et('r', 'with car', 424, 120, '#fecaca', 32, { tai: true })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'I go to the mountain with my family. We travel with car.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Aici e a doua capcană: spunem the mountains, la plural, chiar dacă la noi zicem la munte. Și by car. Corect: I go to the mountains with my family. We travel by car.', s: { obiecte: [et('r1', 'with car', 200, 100, '#fecaca', 30, { tai: true }), et('b1', 'by car ✔', 424, 100, '#bbf7d0', 30), et('r2', 'the mountain', 200, 200, '#fecaca', 30, { tai: true }), et('b2', 'the mountains ✔', 424, 200, '#bbf7d0', 30)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: în vacanță se spune on holiday, cu on. We are on holiday! Suntem în vacanță! Iar înaintea locului în care mergem punem to: to the seaside.', s: { obiecte: [et('b', 'on holiday ✔', 200, 120, '#bbf7d0', 32), et('r', 'in holiday', 424, 120, '#fecaca', 32, { tai: true })] } },
  { c: 'B', q: { text: '✈️ Cum spui: Călătorim cu avionul.', rostit: 'Cum spui în engleză: Călătorim cu avionul.', var: ['We travel by plane.', 'We travel with plane.', 'We travel by train.'], corect: 'We travel by plane.', bine: 'Yes! Avionul este plane, iar cu avionul, by plane.', rau: 'Cu avionul se spune by plane. Nu folosim with.' } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['On holiday I go to the mountains by train.', 'In holiday I go to the mountain with train.', 'On holiday I go to the mountain with train.'], corect: 'On holiday I go to the mountains by train.', bine: 'Well done! Ai evitat toate cele trei capcane.', rau: 'Corect: on holiday, the mountains la plural și by train.' } },

  // Desenul animat
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum ne uităm la un desen animat fără subtitrare. Un sfat: privește imaginile și ascultă cuvintele pe care le știi deja. Personajele sunt inventate: Pip, un pinguin, și Lola, o broscuță.', s: { obiecte: DESEN, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lola: Hi, Pip! Where do you go on holiday? Pip: I go to the seaside with my grandpa. We travel by train. I swim and I take photos. Lola: Wow! I go to the countryside. I feed the ducks and I ride a horse!', s: { obiecte: [ob('pip', '🐧', 'Pip', 150, 60, 56), ob('lola', '🐸', 'Lola', 474, 60, 56)], creta: ['— Where do you go on holiday?', '— I go to the seaside with my grandpa.', '   We travel by train. I swim and I take photos.', '— I go to the countryside.', '   I feed the ducks and I ride a horse!'], cretaY: 120 } },
  { c: 'B', q: { text: 'Where does Pip go on holiday?', rostit: 'Where does Pip go on holiday? Unde merge Pip?', var: ['la mare', 'la munte', 'la țară'], corect: 'la mare', bine: 'Very good! Pip spune: I go to the seaside.', rau: 'Pip spune: I go to the seaside. Adică la mare.' } },
  { c: 'B', q: { text: 'How does Pip travel?', rostit: 'How does Pip travel? Cum călătorește Pip?', var: ['cu trenul', 'cu mașina', 'cu avionul'], corect: 'cu trenul', bine: 'Well done! We travel by train.', rau: 'Pip spune: We travel by train. Adică cu trenul.' } },
  { c: 'B', q: { text: 'Who does Pip go with?', rostit: 'Who does Pip go with? Cu cine merge Pip?', var: ['cu bunicul', 'cu Lola', 'cu mama'], corect: 'cu bunicul', bine: 'Very good! with my grandpa: cu bunicul.', rau: 'Pip spune: I go to the seaside with my grandpa. Cu bunicul.' } },
  { c: 'B', q: { text: 'Ce face Lola la țară?', var: ['hrănește rățuștele și călărește', 'înoată și face poze', 'schiază și face un om de zăpadă'], corect: 'hrănește rățuștele și călărește', bine: 'Yes! I feed the ducks and I ride a horse.', rau: 'Lola spune: I feed the ducks and I ride a horse. Hrănește rățuștele și călărește un cal.' }, s: { creta: [], obiecte: DESEN } },
  { c: 'B', poza: 'bucuros', t: 'Ai înțeles tot, fără subtitrare! Când te uiți la desene în engleză, ascultă cuvintele pe care le știi: așa înțelegi tot mai mult.' },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum imaginează-ți vacanța visată și povestește-o după planul de pe tablă.', s: { obiecte: [], creta: ['On holiday I go to ___.', 'I go with ___.', 'We travel by ___.', 'We ___ and we ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'On holiday I go to the seaside with my family. We travel by car. We swim, we build sandcastles and we take photos!' },
  { c: 'B', poza: 'arata', t: 'Din vacanță, poți trimite o vedere unui prieten. Ascultă vederea Miei: Hello from the mountains! I’m on holiday with my family. We walk in the forest and we take photos. It’s great! Love, Mia', s: { obiecte: [ob('vedere', '🏔️', '', 575, 40, 44)], creta: VEDERE, cretaY: 70 } },
  { c: 'B', q: { text: 'Unde este Mia în vacanță?', var: ['la munte', 'la mare', 'într-o tabără'], corect: 'la munte', bine: 'Very good! Hello from the mountains!', rau: 'Mia scrie: Hello from the mountains! Deci este la munte.' }, s: { obiecte: [], creta: VEDERE, cretaY: 70 } },
  { c: 'B', q: { text: 'Ce face Mia în vacanță?', var: ['se plimbă prin pădure și face poze', 'înoată și construiește castele', 'hrănește animalele'], corect: 'se plimbă prin pădure și face poze', bine: 'Well done! We walk in the forest and we take photos.', rau: 'Mia scrie: We walk in the forest and we take photos. Se plimbă prin pădure și face poze.' } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus unde mergi, cu cine, cum călătorești și ce faceți. La mare, nu uita de pălărie și de crema de soare!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Where do you go on holiday? I go to the seaside.', 'the seaside, the mountains, the countryside, a summer camp', 'Who do you go with? I go with my family.', 'How do you travel? By car, by train, by bus, by plane, on foot.', 'We swim. We build sandcastles. We ski. We feed the animals.', 'In summer I go to the seaside. In winter we ski.', 'on holiday · by car · the mountains'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['holiday: vacanță', 'the seaside: marea, malul mării', 'the countryside: țara, satul', 'sandcastles: castele de nisip', 'a suitcase: o valiză · a swimsuit: un costum de baie'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Where do you go on holiday? – I go to the seaside / to the mountains / to the countryside / to a summer camp.',
    'Who do you go with? – I go with my family. (with = cu cine)',
    'How do you travel? – By car, by train, by bus, by plane. Pe jos: on foot.',
    'La mare: We swim. We build sandcastles. La munte: We walk in the forest. We ski. We make a snowman.',
    'La țară: We feed the animals. I ride a horse. We go fishing. Peste tot: We take photos.',
    'In summer I go to the seaside. In winter we go to the mountains. We are on holiday!',
  ],
  cuvinte: [
    { cuvant: 'holiday', sens: 'vacanță' },
    { cuvant: 'the seaside', sens: 'marea, malul mării' },
    { cuvant: 'the countryside', sens: 'țara, satul' },
    { cuvant: 'a summer camp', sens: 'o tabără de vară' },
    { cuvant: 'feed', sens: 'a hrăni' },
    { cuvant: 'a suitcase', sens: 'o valiză' },
  ],
  intrebari: [
    { q: 'Cum spui: Merg la munte cu trenul.', r: 'I go to the mountains by train.' },
    { q: 'Ce înseamnă We build sandcastles?', r: 'Construim castele de nisip.' },
    { q: 'Răspunde: Who do you go with on holiday?', r: 'De exemplu: I go with my family.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'On holiday: în vacanță. By car, by train, by plane: cu mașina, cu trenul, cu avionul. The mountains, la plural. Who do you go with? I go with my family.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('The seaside înseamnă...', 'Ce înseamnă the seaside?', 'marea', ['muntele', 'satul'], 'Seaside: malul mării, marea.'),
    e('Take photos înseamnă...', 'Ce înseamnă take photos?', 'facem poze', ['mergem la pescuit', 'călărim']),
    e('Cu mașina se spune...', 'Cum spui în engleză: cu mașina?', 'by car', ['with car', 'by plane']),
    e('Holiday înseamnă...', 'Ce înseamnă holiday?', 'vacanță', ['școală', 'excursie la oraș'], 'On holiday: în vacanță.'),
    // mediu
    e('Cum întrebi cu cine merge cineva în vacanță?', null, 'Who do you go with?', ['Where do you go?', 'How do you travel?']),
    e('🎣 We go fishing înseamnă...', 'Ce înseamnă We go fishing?', 'Mergem la pescuit.', ['Hrănim peștii.', 'Înotăm cu peștii.']),
    e('Cum spui: Merg la munte.', 'Cum spui în engleză: Merg la munte.', 'I go to the mountains.', ['I go to the mountain.', 'I go to the seaside.']),
    e('🚶 Cum spui: Mergem pe jos.', 'Cum spui în engleză: Mergem pe jos.', 'We go on foot.', ['We go by foot.', 'We go with foot.'], 'Pe jos: on foot, fără by.'),
    e('Ce pui în valiză pentru munte, iarna?', null, 'gloves and a scarf', ['a swimsuit and sun cream', 'sandcastles'], 'Iarna e frig: mănuși și fular.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'We go to the countryside by car.', ['We go to the countryside with car.', 'We go at the countryside by car.'], 'Spunem by car și to the countryside.'),
    e('Iarna, la munte, ce NU faci?', null, 'We build sandcastles.', ['We ski.', 'We make a snowman.'], 'Castelele de nisip le facem vara, la mare.'),
    e('Care propoziție e corectă?', null, 'We are on holiday.', ['We are in holiday.', 'We are at holiday.'], 'În vacanță: on holiday.'),
    e('How do you travel? Mergi cu autobuzul.', 'How do you travel? Mergi cu autobuzul. Ce răspunzi?', 'I travel by bus.', ['I travel with bus.', 'I travel on bus.'], 'Cu autobuzul: by bus.'),
  ];
}
