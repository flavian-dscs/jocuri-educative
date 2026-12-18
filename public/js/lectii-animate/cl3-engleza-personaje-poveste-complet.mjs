// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: personaje de poveste – cine sunt (king, queen, prince,
// princess, knight; fairy, witch, dragon, giant, wolf), unde stau (castle, forest, tower, cave), cum arată și cum sunt
// (perechi de adjective: big/small, tall/short, old/young, good/bad, plus kind, brave; eyes, hair, nose, ears, wings);
// He’s / She’s / It’s (este) și He’s got / She’s got / It’s got (are); Who is it?; Once upon a time… The end.;
// capcanele: She’s old, nu She’s got old; adjectivul înaintea cuvântului și fără S (a green dragon, big eyes);
// he, she sau it; în knight, K nu se aude; aplicăm: o poveste originală, The Little Green Dragon, cu întrebări de
// înțelegere. Personajele și povestea sunt inventate. Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-personaje-poveste-complet', baza: 'cl3-engleza-personaje-poveste', titlu: 'Once upon a time: personaje de poveste', icon: '🏰', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-personaje-de-poveste'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Once upon a time, there is a little green dragon', 'The little dragon is small, so it can go in', 'King, queen, prince, princess, knight', 'a fairy, a witch, a dragon, a giant', 'The queen, the princess, the witch', 'It’s got big eyes and small wings', 'You are small, but you are brave', 'there is a little green dragon', 'fairy, witch, dragon, giant', 'The witch has got my crown', 'What colour is the dragon', 'a king, a queen, a fairy', 'Thank you, little dragon', 'She’s got long red hair', 'The Little Green Dragon', 'good, bad, kind, brave', 'Princess Lila is brave', 'Fairy tale characters', 'She’s got a long nose', 'The princess is young', 'Who has got the crown', 'She’s got blues eyes', 'She’s small and kind', 'It’s small and kind', 'She’s got blue eyes', 'She’s got long hair', 'The window is small', 'It’s big and green', 'He’s got big ears', 'Here is the crown', 'he has got wings', 'He’s got a crown', 'Once upon a time', 'The queen is old', 'a greens dragon', 'She’s blue eyes', 'She’s got wings', 'The king is old', 'a dragon green', 'A green dragon', 'He’s got wings', 'He’s got young', 'It’s got wings', 'He’s got tall', 'long red hair', 'She’s got old', 'a bads witch', 'the princess', 'a bad witch', 'a witch bad', 'She’s wings', 'She’s young', 'tall, short', 'Big, small', 'he is tall', 'He’s young', 'It’s small', 'old, young', 'She’s tall', 'the dragon', 'the prince', 'bigs eyes', 'He’s tall', 'long hair', 'She’s got', 'She’s old', 'the fairy', 'the giant', 'the queen', 'the witch', 'Very good', 'Well done', 'Who is it', 'a castle', 'a dragon', 'a forest', 'a knight', 'big eyes', 'He’s got', 'He’s old', 'the king', 'the wolf', 'a tower', 'he, she', 'The end', 'a cave', 'a wolf', 'knight', 'black', 'brave', 'green', 'he is', 'Hello', 'night', 'She’s', 'short', 'small', 'wings', 'young', 'ears', 'eyes', 'good', 'hair', 'He’s', 'Help', 'kind', 'nose', 'tall', 'bad', 'big', 'got', 'old', 'red', 'she', 'Yes', 'he', 'it'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const p = (k, e, l, x, y, m = 90, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const cuv = (k, w, x, y, bg = '#ffffff', alt = {}) => ({ k, w, box: true, bg, m: 26, x, y, ...alt });
// personajele poveștii noastre
const DRAGON = p('dragon', '🐉', 'the little green dragon', 150, 120, 70);
const LILA = p('printesa', '👸', 'Princess Lila', 312, 110, 90);
const REGE = p('rege', '🫅', 'the king', 480, 110, 90);
const TURN = p('turn', '🗼', '', 470, 150, 160);
const VRAJITOARE = p('vrajitoare', '🧙‍♀️', 'the witch', 470, 60, 60);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre personajele de poveste: cine sunt, cum arată și cum le descriem în engleză. La final citim împreună o poveste nouă.', s: { obiecte: [p('castel', '🏰', '', 200, 150, 140), p('carte', '📖', '', 430, 150, 120)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja câteva personaje: a king, a queen, a fairy și a dragon!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Poveștile în engleză încep cu Once upon a time, a fost odată. Și se termină cu The end, adică sfârșit. Între ele, personajele sunt descrise cu multe adjective.', s: { obiecte: [p('carte', '📖', '', 312, 110, 120)], creta: ['Once upon a time...', '... The end.'], cretaY: 250 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Recapitulăm oamenii de la castel: the king, regele; the queen, regina; the prince, prințul; the princess, prințesa. Lângă ei stă a knight, un cavaler, cu scut și sabie.', s: { obiecte: rand([['rege', '🫅', 'the king'], ['regina', '👑', 'the queen'], ['print', '🤴', 'the prince'], ['printesa', '👸', 'the princess'], ['cavaler', '🛡️', 'a knight']], 140, { m: 70 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Apoi personajele fermecate și cele din pădure: a fairy, a witch, a dragon, a giant și a wolf. Le-ai cunoscut în lecția scurtă.', s: { obiecte: rand([['zana', '🧚', 'a fairy'], ['vrajitoare', '🧙‍♀️', 'a witch'], ['dragon', '🐉', 'a dragon'], ['urias', '🧌', 'a giant'], ['lup', '🐺', 'a wolf']], 140, { m: 70 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Poveștile au și locuri: a castle, un castel; a forest, o pădure; a tower, un turn; a cave, o peșteră. Dragonii stau adesea într-o peșteră.', s: { obiecte: rand([['castel', '🏰', 'a castle'], ['padure', '🌲', 'a forest'], ['turn', '🗼', 'a tower'], ['pestera', '🕳️', 'a cave']], 140, { m: 80 }), creta: [] } },
  { c: 'B', q: { text: '🗼 A tower este...', rostit: 'Ce înseamnă a tower?', var: ['un turn', 'o peșteră', 'o pădure'], corect: 'un turn', bine: 'Very good! a tower este un turn. Peștera este a cave, iar pădurea este a forest.', rau: 'a tower înseamnă un turn. a cave este peștera, a forest este pădurea.' }, s: { obiecte: [p('turn', '🗼', '', 312, 150, 150)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să descriem, folosim adjective în perechi: big și small, mare și mic; tall și short, înalt și scund; old și young, bătrân și tânăr.', s: { obiecte: [cuv('a1', 'big ↔ small', 312, 80), cuv('a2', 'tall ↔ short', 312, 160), cuv('a3', 'old ↔ young', 312, 240)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru felul în care se poartă: good, bun; bad, rău; kind, blând și bun la suflet; brave, curajos.', s: { obiecte: [cuv('a4', 'good ↔ bad', 312, 90), cuv('a5', 'kind', 220, 190, '#bbf7d0'), cuv('a6', 'brave', 404, 190, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și părțile pe care le descriem: eyes, ochi; hair, păr; nose, nas; ears, urechi. Dragonii și zânele au și wings, aripi.', s: { obiecte: [cuv('c1', '👀 eyes', 110, 110), cuv('c2', '💇 hair', 260, 110), cuv('c3', '👃 nose', 400, 110), cuv('c4', '👂 ears', 530, 110), cuv('c5', '🪽 wings', 312, 220)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cu He’s și She’s spunem cum este cineva. He’s înseamnă he is, el este. The king is old: He’s old. The princess is young: She’s young.', s: { obiecte: [p('rege', '🫅', 'old', 200, 110, 100), p('printesa', '👸', 'young', 424, 110, 100)], creta: ["He's old.  = el este bătrân", "She's young.  = ea este tânără"], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Cu He’s got și She’s got spunem ce are cineva. She’s got long hair: are părul lung. He’s got a crown: are o coroană.', s: { obiecte: [p('printesa', '👸', 'long hair', 200, 110, 100), p('rege', '🫅', 'a crown', 424, 110, 100)], creta: ["She's got long hair.  = are", "He's got a crown.  = are"], cretaY: 250 } },
  { c: 'B', q: { text: '👑 The queen is old. Cum este regina?', rostit: 'The queen is old. Cum este regina?', var: ['bătrână', 'tânără', 'scundă'], corect: 'bătrână', bine: 'Yes! old înseamnă bătrân. Opusul lui este young, tânăr.', rau: 'old înseamnă bătrân sau bătrână. Tânără se spune young, iar scundă se spune short.' }, s: { obiecte: [p('regina', '👑', '', 312, 150, 140)], creta: [] } },
  { c: 'B', q: { text: 'Ce înseamnă She’s got long hair?', var: ['Are părul lung.', 'Este înaltă.', 'Are urechi lungi.'], corect: 'Are părul lung.', bine: 'Well done! She’s got înseamnă ea are, iar long hair înseamnă păr lung.', rau: 'She’s got înseamnă ea are. Hair este părul, ears sunt urechile.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Pe tablă este uriașul. El este înalt și are urechi mari. Descrie-l în engleză.', s: { obiecte: [p('urias', '🧌', '', 312, 120, 160), cuv('i1', 'înalt', 170, 300, '#fde68a'), cuv('i2', 'urechi mari', 454, 300, '#fde68a')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'He’s tall. He’s got big ears!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum descrie vrăjitoarea. Ea este bătrână și are un nas lung.', s: { obiecte: [p('vrajitoare', '🧙‍♀️', '', 312, 120, 160), cuv('i1', 'bătrână', 170, 300, '#fde68a'), cuv('i2', 'nas lung', 454, 300, '#fde68a')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'She’s got old!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Când spunem cum este, folosim She’s, fără got: She’s old. Got apare doar când spunem ce are: She’s got a long nose.', s: { obiecte: [p('vrajitoare', '🧙‍♀️', '', 312, 80, 90)], creta: ["She's old. ✓", "She's got old. ✗", "She's got a long nose. ✓"], cretaY: 180 } },
  { c: 'B', q: { text: '🤴 Prințul este tânăr. Ce spui?', rostit: 'Prințul este tânăr. Ce spui?', var: ['He’s young.', 'He’s got young.', 'She’s young.'], corect: 'He’s young.', bine: 'Very good! Spunem cum este prințul, deci fără got. Și e băiat, deci He’s young.', rau: 'Prințul este băiat, deci he. Spunem cum este, fără got: He’s young.' }, s: { obiecte: [p('print', '🤴', '', 312, 150, 140)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: He’s poate ascunde două cuvinte diferite. He’s tall înseamnă he is tall, el este înalt. He’s got wings înseamnă he has got wings, el are aripi. Cuvântul got ne arată că e vorba de ce are.', s: { obiecte: [], creta: ["He's tall.  =  He is tall.", "He's got wings.  =  He has got wings."], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: adjectivul stă înaintea cuvântului, ca la culori. A green dragon înseamnă un dragon verde. Și adjectivul nu primește S: big eyes, nu bigs eyes.', s: { obiecte: [p('dragon', '🐉', 'a green dragon', 312, 100, 100)], creta: ['a green dragon ✓   a dragon green ✗', 'big eyes ✓   bigs eyes ✗'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: he, she sau it. The king și the prince sunt he. The queen, the princess, the witch și the fairy sunt she. Pentru dragoni, lupi și alte animale spunem it.', s: { obiecte: [p('rege', '🫅', 'he', 130, 120, 80), p('zana', '🧚', 'she', 312, 120, 80), p('lup', '🐺', 'it', 494, 120, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O capcană la citit: în cuvântul knight, litera K de la început nu se aude. Ascultă: knight. Se aude la fel ca night, care înseamnă noapte.', s: { obiecte: [p('cavaler', '🛡️', '', 312, 100, 100), cuv('k', 'knight  →  K nu se aude', 312, 250, '#fde68a', { m: 30 })], creta: [] } },
  { c: 'B', q: { text: '🐉 Cum spui: un dragon verde?', rostit: 'Cum spui: un dragon verde?', var: ['a green dragon', 'a dragon green', 'a greens dragon'], corect: 'a green dragon', bine: 'Well done! Întâi adjectivul, apoi personajul: a green dragon. Fără S la adjectiv.', rau: 'Adjectivul vine primul și nu primește S: a green dragon.' }, s: { obiecte: [p('dragon', '🐉', '', 312, 150, 140)], creta: [] } },
  { c: 'B', q: { text: '🧚 Zâna are aripi. Ce spui?', rostit: 'Zâna are aripi. Ce spui?', var: ['She’s got wings.', 'He’s got wings.', 'She’s wings.'], corect: 'She’s got wings.', bine: 'Very good! Zâna e she, iar pentru ce are folosim got: She’s got wings.', rau: 'Zâna este she. Pentru ce are cineva, punem got: She’s got wings.' }, s: { obiecte: [p('zana', '🧚', '', 312, 150, 140)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum citim o poveste nouă, scrisă de noi: The Little Green Dragon. Once upon a time, there is a little green dragon. It’s small and kind. It’s got big eyes and small wings.', s: { obiecte: [{ ...DRAGON, x: 312, y: 100, m: 100 }], creta: ['Once upon a time, there is a little green dragon.', "It's small and kind.", "It's got big eyes and small wings."], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Într-o zi, vrăjitoarea cea rea fură coroana regelui și zboară cu ea în turnul ei înalt. Regele strigă: Help! The witch has got my crown!', s: { obiecte: [p('rege', '🫅', 'the king', 150, 150, 100), TURN, VRAJITOARE, p('coroana', '👑', '', 470, 110, 40)], creta: ['The king: Help! The witch has got my crown!'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Princess Lila is brave. She’s got long red hair. Ea pleacă spre turn împreună cu micul dragon. Ușa turnului e încuiată, iar fereastra e foarte mică: The window is small.', s: { obiecte: [{ ...LILA, x: 120, y: 150 }, { ...DRAGON, x: 250, y: 180, l: '' }, TURN, p('fereastra', '🪟', 'small', 470, 120, 30)], creta: ['Princess Lila is brave.', "She's got long red hair."], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Fereastra e mică, dar și dragonul e mic! The little dragon is small, so it can go in. Dragonul intră pe fereastră, ia coroana și i-o dă prințesei: Here is the crown!', s: { obiecte: [{ ...LILA, x: 120, y: 150 }, TURN, { ...DRAGON, x: 470, y: 120, m: 40, l: '' }, p('coroana', '👑', '', 300, 160, 50)], creta: ['Here is the crown!'], cretaY: 320 } },
  { c: 'B', poza: 'bucuros', t: 'Regele e fericit: Thank you, little dragon! You are small, but you are brave! Iar povestea se termină așa cum am învățat: The end.', s: { obiecte: [{ ...REGE, l: 'the king' }, LILA, { ...DRAGON, x: 150, y: 140 }, p('coroana', '👑', '', 480, 50, 40)], creta: ['Thank you, little dragon!', 'You are small, but you are brave!', 'The end.'], cretaY: 250 } },
  { c: 'B', q: { text: 'Who has got the crown at first? Cine are coroana, la început?', rostit: 'Who has got the crown? Cine are coroana, la început?', var: ['the witch', 'the princess', 'the giant'], corect: 'the witch', bine: 'Very good! Regele strigă: Help! The witch has got my crown!', rau: 'La început, vrăjitoarea fură coroana: The witch has got my crown!' } },
  { c: 'B', q: { text: 'What colour is the dragon?', rostit: 'What colour is the dragon? Ce culoare are dragonul?', var: ['green', 'red', 'black'], corect: 'green', bine: 'Yes! Povestea se numește The Little Green Dragon: dragonul este verde.', rau: 'Dragonul este verde, green: there is a little green dragon. Roșu este părul prințesei: long red hair.' } },
  { c: 'B', q: { text: 'De ce poate dragonul să intre în turn?', var: ['pentru că e mic', 'pentru că e mare', 'pentru că e rău'], corect: 'pentru că e mic', bine: 'Well done! The window is small, iar dragonul e și el small. Încape pe fereastră!', rau: 'Fereastra e mică, iar dragonul e mic: It’s small. De aceea încape pe fereastră.' }, s: { obiecte: [TURN, { ...DRAGON, x: 470, y: 120, m: 40, l: '' }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: cu He’s și She’s spunem cum este cineva, iar cu He’s got și She’s got spunem ce are. Adjectivul stă înainte și nu primește S. Iar poveștile încep cu Once upon a time.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fairy tale characters', randuri: ['king, queen, prince, princess, knight · fairy, witch, dragon, giant', 'big, small · tall, short · old, young · good, bad, kind, brave', 'She’s young: este. She’s got long hair: are.', 'A green dragon: adjectivul stă înainte, fără S.', 'Once upon a time… The end.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'King: rege, queen: regină, knight: cavaler. Tall: înalt, short: scund, old: bătrân, young: tânăr, kind: blând, brave: curajos. He’s, she’s: este. He’s got, she’s got: are.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🛡️ A knight este...', 'Ce înseamnă a knight?', 'un cavaler', ['un rege', 'un uriaș']),
    b('Young înseamnă...', 'Ce înseamnă young?', 'tânăr', ['bătrân', 'înalt']),
    b('🌲 A forest este...', 'Ce înseamnă a forest?', 'o pădure', ['un castel', 'o peșteră']),
    // mediu
    e('Cum spui: o vrăjitoare rea?', null, 'a bad witch', ['a witch bad', 'a bads witch'], 'Adjectivul stă înainte și nu primește S: a bad witch.'),
    e('🧌 Uriașul este înalt. Ce spui?', 'Uriașul este înalt. Ce spui?', 'He’s tall.', ['He’s got tall.', 'She’s tall.'], 'Spunem cum este, deci fără got. Uriașul e he: He’s tall.'),
    e('👸 Prințesa are ochi albaștri. Ce spui?', 'Prințesa are ochi albaștri. Ce spui?', 'She’s got blue eyes.', ['She’s blue eyes.', 'She’s got blues eyes.'], 'Pentru ce are, folosim got. Culoarea stă înainte, fără S: She’s got blue eyes.'),
    // de gândire
    e('It’s big and green. It’s got wings. Who is it?', 'It’s big and green. It’s got wings. Who is it?', 'the dragon', ['the fairy', 'the wolf'], 'Mare, verde și cu aripi: dragonul. Zâna e mică, iar lupul nu are aripi.'),
    e('She’s small and kind. She’s got wings. Who is it?', 'She’s small and kind. She’s got wings. Who is it?', 'the fairy', ['the witch', 'the giant'], 'Mică, bună la suflet și cu aripi: zâna. Uriașul e mare, iar vrăjitoarea e rea.'),
  ];
}
