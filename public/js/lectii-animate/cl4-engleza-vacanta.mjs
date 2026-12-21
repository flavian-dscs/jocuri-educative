// Limba modernă 1 (engleză), clasa a IV-a: Vacanța: unde mergem și ce facem (holiday; the seaside, the mountains,
// the countryside; Where do you go on holiday? I go to the seaside.; We swim and we build sandcastles. In winter we ski.
// We make a snowman.; un scurt desen animat fără subtitrare, cu personaje inventate, și întrebări despre el). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-vacanta', titlu: 'Holidays: vacanța, unde mergem și ce facem', icon: '🏖️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-vacanta'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Lola: Hi, Pip! Where do you go on holiday? Pip: I go to the seaside! I can swim! Lola: I go to the mountains. I can ski!', 'In summer I go to the countryside. I help my grandma and I play with the cat', 'I go to the seaside, to the mountains, to the countryside', 'In winter we ski and we make a snowman', 'We swim and we build sandcastles', 'We swim and we play on the beach', 'Where does Pip go on holiday?', 'We ski and we make a snowman', 'Where do you go on holiday?', 'I go to the countryside', 'I go to the mountains', 'We walk in the forest', 'We build sandcastles', 'We play on the beach', 'I go to the seaside', 'to the countryside', 'We swim in the sea', 'What’s your hobby?', 'Where do you live?', 'build sandcastles', 'We make a snowman', 'to the mountains', 'to the seaside', 'the mountains', 'the seaside', 'I can ski!', 'Very good', 'Well done', 'Holidays', 'holiday', 'castle', 'We ski', 'Hello', 'sand'];
export const CAPITOLE = ['Pornim', 'Unde mergem', 'Ce facem', 'Desenul animat', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const LOCURI = [ob('mare', '🏖️', 'the seaside', 130, 140, 90), ob('munte', '⛰️', 'the mountains', 312, 140, 90), ob('tara', '🐄', 'the countryside', 494, 140, 90)];
const DESEN = [ob('ecran', '📺', '', 312, 70, 70), ob('pip', '🐧', 'Pip', 200, 200, 100), ob('lola', '🐸', 'Lola', 424, 200, 100)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi vorbim despre vacanță: unde mergem și ce facem acolo. La sfârșit ne uităm la un mic desen animat în engleză.', s: { obiecte: [ob('v', '🏖️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept vacanța de vară! Mergem la mare cu toată familia.' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Vacanța se spune holiday. Unde mergem? La mare: to the seaside. La munte: to the mountains. La țară, la bunici: to the countryside.', s: { obiecte: LOCURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: Where do you go on holiday? Unde mergi în vacanță? Răspundem: I go to the seaside. Merg la mare.', s: { obiecte: LOCURI, creta: ['Where do you go on holiday?', 'I go to the seaside.'], cretaY: 240 } },
  { c: 'B', q: { text: '⛰️ I go to the mountains înseamnă...', rostit: 'Ce înseamnă I go to the mountains?', var: ['Merg la munte.', 'Merg la mare.', 'Merg la bunici, la țară.'], corect: 'Merg la munte.', bine: 'Very good! the mountains înseamnă munții.', rau: 'the mountains înseamnă munții, deci: Merg la munte. Marea este the seaside.' }, s: { obiecte: [ob('munte', '⛰️', '', 312, 150, 130)], creta: [] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'La mare: We swim and we build sandcastles. Înotăm și construim castele de nisip. We play on the beach. Ne jucăm pe plajă.', s: { obiecte: [ob('a', '🏊', 'swim', 130, 140, 80), ob('b', '🏰', 'build sandcastles', 312, 140, 80), ob('c', '🏐', 'play on the beach', 494, 140, 80)] } },
  { c: 'B', poza: 'arata', t: 'Iarna, la munte: We ski. Schiem. We make a snowman. Facem un om de zăpadă. Iar vara, la munte, ne plimbăm prin pădure: We walk in the forest.', s: { obiecte: [ob('a', '⛷️', 'ski', 130, 140, 80), ob('b', '⛄', 'make a snowman', 312, 140, 80), ob('c', '🌲', 'walk in the forest', 494, 140, 80)] } },
  { c: 'B', q: { text: '🏰 Build sandcastles înseamnă...', rostit: 'Ce înseamnă build sandcastles?', var: ['construim castele de nisip', 'înotăm în mare', 'schiem pe munte'], corect: 'construim castele de nisip', bine: 'Well done! sand înseamnă nisip, iar castle, castel.', rau: 'build sandcastles înseamnă construim castele de nisip. sand este nisipul.' } },
  { c: 'B', q: { text: '⛷️ Iarna, la munte, ce faci?', rostit: 'Iarna, la munte, ce faci?', var: ['We ski.', 'We swim in the sea.', 'We build sandcastles.'], corect: 'We ski.', bine: 'Very good! Iarna, la munte, schiem: We ski.', rau: 'Iarna, la munte, e zăpadă, deci schiem: We ski. Înotul și castelele de nisip sunt la mare.' } },
  { c: 'C', poza: 'bucuros', t: 'In summer I go to the countryside. I help my grandma and I play with the cat.' },

  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ne uităm la un mic desen animat, fără subtitrare. Personajele sunt inventate: Pip, un pinguin, și Lola, o broscuță. Ascultă cu atenție!', s: { obiecte: DESEN } },
  { c: 'B', poza: 'arata', t: 'Lola: Hi, Pip! Where do you go on holiday? Pip: I go to the seaside! I can swim! Lola: I go to the mountains. I can ski!', s: { obiecte: [ob('pip', '🐧', 'Pip', 150, 90, 64), ob('lola', '🐸', 'Lola', 474, 90, 64)], creta: ['— Where do you go on holiday?', '— I go to the seaside! I can swim!', '— I go to the mountains. I can ski!'], cretaY: 200 } },
  { c: 'B', q: { text: 'Where does Pip go on holiday?', rostit: 'Where does Pip go on holiday? Unde merge Pip?', var: ['la mare', 'la munte', 'la țară'], corect: 'la mare', bine: 'Very good! Pip spune: I go to the seaside.', rau: 'Pip spune: I go to the seaside. Adică la mare. La munte merge Lola.' }, s: { creta: [], obiecte: DESEN } },
  { c: 'B', q: { text: 'Ce știe Lola să facă?', var: ['să schieze', 'să înoate', 'să construiască un om de zăpadă'], corect: 'să schieze', bine: 'Well done! Lola spune: I can ski!', rau: 'Lola spune: I can ski! Adică știe să schieze. Pip știe să înoate.' } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai înțeles desenul animat fără subtitrare. Când te uiți la desene în engleză, ascultă cuvintele pe care le știi deja: așa înțelegi tot mai mult.' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim despre vacanță.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Holidays', randuri: ['Where do you go on holiday?', 'I go to the seaside, to the mountains, to the countryside.', 'We swim and we build sandcastles.', 'In winter we ski and we make a snowman.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Holiday: vacanță. The seaside: marea. The mountains: munții. The countryside: la țară. Swim: a înota. Ski: a schia. Build sandcastles: construim castele de nisip.' });
  return [
    e('The seaside înseamnă...', 'Ce înseamnă the seaside?', 'la mare', ['la munte', 'la țară']),
    e('Holiday înseamnă...', 'Ce înseamnă holiday?', 'vacanță', ['școală', 'plajă']),
    e('Cum întrebi unde merge cineva în vacanță?', null, 'Where do you go on holiday?', ['Where do you live?', 'What’s your hobby?']),
    e('⛄ We make a snowman înseamnă...', 'Ce înseamnă We make a snowman?', 'Facem un om de zăpadă.', ['Schiem pe pârtie.', 'Construim un castel.']),
    e('Cum spui: Merg la bunici, la țară.', 'Cum spui în engleză: Merg la bunici, la țară.', 'I go to the countryside.', ['I go to the seaside.', 'I go to the mountains.']),
    e('🏖️ La mare...', 'Ce facem la mare?', 'We swim and we play on the beach.', ['We ski and we make a snowman.', 'We walk in the forest.']),
  ];
}
