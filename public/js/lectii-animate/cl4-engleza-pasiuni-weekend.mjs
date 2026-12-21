// Limba modernă 1 (engleză), clasa a IV-a: Pasiunile mele și ce fac în weekend (hobby; swimming, reading, drawing, dancing,
// playing football; I like swimming. I love reading.; What’s your hobby? My hobby is drawing.; I can ride a bike.
// I can’t play the piano.; What do you do at the weekend? On Saturday I play football.). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-pasiuni-weekend', titlu: 'My hobbies: pasiunile mele și weekendul', icon: '⚽', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-pasiuni-weekend'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My hobby is football. I can swim, too. On Saturday I play football with my friends. On Sunday I read and I visit my grandma', 'My hobby is reading. I can ride a bike. At the weekend I go to the park with my family', 'I go to the park. I play with my friends. I watch cartoons', 'What do you do at the weekend? On Saturday I play football', 'On Saturday I play football. On Sunday I visit my grandma', 'What’s your hobby? My hobby is drawing. I like swimming', 'On Saturday I play football with my friends', 'I can ride a bike. I can’t play the piano', 'On Saturday I visit my grandma', 'What do you do at the weekend?', 'On Sunday I visit my grandma', 'On Saturday I play football', 'On Sunday I play football', 'I can’t play the piano', 'My hobby is swimming', 'I can play football', 'I can’t ride a bike', 'My hobby is dancing', 'My hobby is drawing', 'My hobby is reading', 'What’s your hobby?', 'I can ride a bike', 'What’s your name?', 'playing football', 'What time is it?', 'I can swim, too', 'I like swimming', 'at the weekend', 'I love reading', 'watch cartoons', 'ride a bike', 'the weekend', 'I can swim', 'My hobbies', 'Very good', 'Well done', 'swimming', 'a hobby', 'dancing', 'drawing', 'I can’t', 'reading', 'singing', 'I like', 'Hello', 'I can', 'Yes'];
export const CAPITOLE = ['Pornim', 'Pasiunile', 'Ce știu să fac', 'În weekend', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const HOBBY = [
  ob('swim', '🏊', 'swimming', 90, 120, 64), ob('read', '📖', 'reading', 237, 120, 64), ob('draw', '🎨', 'drawing', 386, 120, 64), ob('dance', '💃', 'dancing', 534, 120, 64),
  ob('foot', '⚽', 'playing football', 312, 260, 64),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi vorbim despre pasiunile noastre și despre ce facem în weekend, în engleză.', s: { obiecte: [ob('h', '⚽🎨📖', '', 312, 150, 90)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu adorm seara cu cartea în mână! Îmi place foarte mult să citesc.' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Ce îți place să faci în timpul liber este pasiunea ta: a hobby. Uite câteva: swimming, înotul; reading, cititul; drawing, desenatul; dancing, dansul; playing football, fotbalul.', s: { obiecte: HOBBY, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ce ne place spunem cu I like: I like swimming. Îmi place înotul. Iar dacă ne place foarte, foarte mult: I love reading.', s: { obiecte: [ob('swim', '🏊', '', 200, 110, 90), ob('read', '📖', '', 424, 110, 90)], creta: ['I like swimming.', 'I love reading.'], cretaY: 230 } },
  { c: 'B', q: { text: '🎨 Drawing înseamnă...', rostit: 'Ce înseamnă drawing?', var: ['desenatul', 'dansul', 'cititul'], corect: 'desenatul', bine: 'Very good! drawing înseamnă desenatul.', rau: 'drawing înseamnă desenatul. Dansul este dancing, iar cititul, reading.' }, s: { obiecte: [ob('draw', '🎨', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli pasiunea cuiva, întrebi: What’s your hobby? Care este pasiunea ta? Răspunsul: My hobby is drawing.', s: { obiecte: [], creta: ['What’s your hobby?', 'My hobby is drawing.'], cretaY: 130 } },
  { c: 'B', q: { text: '💃 What’s your hobby?', rostit: 'Îți place foarte mult să dansezi. What’s your hobby?', var: ['My hobby is dancing.', 'My hobby is swimming.', 'My hobby is reading.'], corect: 'My hobby is dancing.', bine: 'Well done! Dansul este dancing.', rau: 'Dansul se spune dancing: My hobby is dancing.' }, s: { obiecte: [ob('dance', '💃', '', 312, 150, 130)], creta: [] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Ce știm să facem spunem cu I can: I can swim. Știu să înot. I can ride a bike. Știu să merg cu bicicleta. I can play football.', s: { obiecte: [ob('a', '🏊', 'I can swim.', 130, 140, 80), ob('b', '🚲', 'I can ride a bike.', 312, 140, 80), ob('c', '⚽', 'I can play football.', 494, 140, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ce nu știm încă spunem cu I can’t: I can’t play the piano. Nu știu să cânt la pian. Dar oricine poate învăța!', s: { obiecte: [ob('pian', '🎹', 'I can’t play the piano.', 312, 140, 110)] } },
  { c: 'B', q: { text: '🚲 Cum spui: Știu să merg cu bicicleta.', rostit: 'Cum spui în engleză: Știu să merg cu bicicleta.', var: ['I can ride a bike.', 'I can’t ride a bike.', 'I can play football.'], corect: 'I can ride a bike.', bine: 'Very good! I can înseamnă știu, pot.', rau: 'Știu se spune I can, iar a merge cu bicicleta, ride a bike: I can ride a bike.' }, s: { obiecte: [ob('b', '🚲', '', 312, 150, 130)] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Sâmbăta și duminica sunt the weekend. Spunem ce facem: On Saturday I play football. On Sunday I visit my grandma.', s: { obiecte: [ob('sat', '⚽', 'Saturday', 200, 110, 90), ob('sun', '👵', 'Sunday', 424, 110, 90)], creta: ['On Saturday I play football.', 'On Sunday I visit my grandma.'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: What do you do at the weekend? Ce faci în weekend? Răspunsuri: I go to the park. I play with my friends. I watch cartoons. Mă uit la desene animate.', s: { obiecte: [ob('a', '🌳', 'go to the park', 130, 140, 80), ob('b', '🧒🧒', 'play with my friends', 312, 140, 80), ob('c', '📺', 'watch cartoons', 494, 140, 80)], creta: [] } },
  { c: 'B', q: { text: 'What do you do at the weekend? înseamnă...', rostit: 'Ce înseamnă What do you do at the weekend?', var: ['Ce faci în weekend?', 'Ce zi este azi?', 'Unde mergi la școală?'], corect: 'Ce faci în weekend?', bine: 'Yes! at the weekend înseamnă în weekend.', rau: 'Întrebarea înseamnă: Ce faci în weekend? the weekend sunt sâmbăta și duminica.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Ascultă ce povestește Dan: My hobby is football. I can swim, too. On Saturday I play football with my friends. On Sunday I read and I visit my grandma.', s: { obiecte: [ob('dan', '👦', 'Dan', 575, 45, 50)], creta: ['My hobby is football. I can swim, too.', 'On Saturday I play football', 'with my friends.', 'On Sunday I read', 'and I visit my grandma.'], cretaY: 70 } },
  { c: 'B', q: { text: 'Ce face Dan sâmbăta?', var: ['joacă fotbal', 'înoată', 'o vizitează pe bunica'], corect: 'joacă fotbal', bine: 'Very good! On Saturday I play football.', rau: 'Dan spune: On Saturday I play football with my friends. Pe bunica o vizitează duminica.' } },
  { c: 'B', q: { text: 'Ce mai știe Dan să facă?', var: ['să înoate', 'să cânte la pian', 'să danseze'], corect: 'să înoate', bine: 'Well done! I can swim, too: știe și să înoate.', rau: 'Dan spune: I can swim, too. Adică știe și să înoate.' } },
  { c: 'C', poza: 'bucuros', t: 'My hobby is reading. I can ride a bike. At the weekend I go to the park with my family.' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim despre pasiuni și despre weekend.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My hobbies', randuri: ['swimming, reading, drawing, dancing, playing football', 'What’s your hobby? My hobby is drawing. I like swimming.', 'I can ride a bike. I can’t play the piano.', 'What do you do at the weekend? On Saturday I play football.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hobby: pasiune. Swimming: înotul. Reading: cititul. Drawing: desenatul. Dancing: dansul. I can: știu, pot. I can’t: nu știu, nu pot. The weekend: sâmbăta și duminica.' });
  return [
    e('Reading înseamnă...', 'Ce înseamnă reading?', 'cititul', ['desenatul', 'înotul']),
    e('I can’t înseamnă...', 'Ce înseamnă I can’t?', 'nu știu, nu pot', ['știu, pot', 'îmi place']),
    e('Înotul se spune...', 'Cum spui în engleză: înotul?', 'swimming', ['dancing', 'singing']),
    e('Cum întrebi care e pasiunea cuiva?', null, 'What’s your hobby?', ['What’s your name?', 'What time is it?']),
    e('Cum spui: Duminica o vizitez pe bunica.', 'Cum spui în engleză: Duminica o vizitez pe bunica.', 'On Sunday I visit my grandma.', ['On Saturday I visit my grandma.', 'On Sunday I play football.']),
    e('📺 Watch cartoons înseamnă...', 'Ce înseamnă watch cartoons?', 'mă uit la desene animate', ['desenez personaje', 'merg la cinema']),
  ];
}
