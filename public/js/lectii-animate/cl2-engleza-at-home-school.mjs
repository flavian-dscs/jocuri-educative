// Limba modernă 1 (engleză), clasa a II-a: Instrucțiuni pentru grup (Stand up! Sit down! Open your books!) și activitățile mele la școală și acasă (I read, I write, I play, I brush my teeth). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-at-home-school', titlu: 'Stand up! Acasă și la școală', icon: '🏫', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/statuile/', programa: ['2-limba-moderna-acasa-si-la-scoala'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Then I brush my teeth and I go to bed', 'I read and I write', 'I play and I draw', 'Close your books', 'I brush my teeth', 'Open your books', 'I wash my face', 'I read a book', 'I go to bed', 'At school', 'Very good', 'Well done', 'Sit down', 'Stand up', 'At home', 'I write', 'I draw', 'I play', 'I read', 'I sing', 'Listen', 'Hello', 'Teeth', 'Open', 'Yes'];
export const CAPITOLE = ['Pornim', 'Stand up! Sit down!', 'At school', 'At home', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm ce le spune profesorul copiilor din clasă și povestim ce facem la școală și acasă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Profesorul spune clasei: Stand up! Adică: ridicați-vă! Apoi: Sit down! Adică: așezați-vă!', s: { obiecte: rand([['sus', '🧍', 'Stand up!'], ['jos', '🪑', 'Sit down!']], 130, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Open your books! Deschideți cărțile! Close your books! Închideți cărțile! Listen! Ascultați!', s: { obiecte: rand([['deschis', '📖', 'Open your books!'], ['inchis', '📕', 'Close your books!'], ['asculta', '👂', 'Listen!']], 130, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Stand up! Sit down! Ne ridicăm și ne așezăm, ca într-un joc!' },
  { c: 'B', q: { text: 'Profesorul spune: Open your books! Ce facem?', var: ['deschidem cărțile', 'închidem cărțile', 'ne ridicăm'], corect: 'deschidem cărțile', bine: 'Very good! Open înseamnă deschideți.', rau: 'Open your books înseamnă deschideți cărțile.' }, s: { obiecte: [{ k: 'deschis', e: '📖', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: '🪑 Cum spui în engleză: așezați-vă!', rostit: 'Cum spui în engleză: așezați-vă?', var: ['Sit down!', 'Stand up!', 'Listen!'], corect: 'Sit down!', bine: 'Yes! Sit down!', rau: 'Așezați-vă se spune Sit down! Stand up înseamnă ridicați-vă.' }, s: { obiecte: [{ k: 'jos', e: '🪑', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La școală, spunem ce facem: I read, citesc. I write, scriu. I draw, desenez.', s: { obiecte: rand([['citesc', '📖', 'I read'], ['scriu', '✏️', 'I write'], ['desenez', '🎨', 'I draw']], 130, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'În pauză: I play, mă joc. La ora de muzică: I sing, cânt.', s: { obiecte: rand([['joc', '⚽', 'I play'], ['cant', '🎤', 'I sing']], 130, { m: 100 }) } },
  { c: 'B', q: { text: '✏️ Ce înseamnă I write?', rostit: 'Ce înseamnă I write?', var: ['scriu', 'citesc', 'desenez'], corect: 'scriu', bine: 'Well done! I write înseamnă scriu.', rau: 'I write înseamnă scriu. I read înseamnă citesc.' }, s: { obiecte: [{ k: 'scriu', e: '✏️', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acasă, dimineața: I wash my face, mă spăl pe față. I brush my teeth, mă spăl pe dinți.', s: { obiecte: rand([['fata', '🧼', 'I wash my face'], ['dinti', '🪥', 'I brush my teeth']], 130, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Seara: I read a book, citesc o carte. Apoi: I go to bed, mă culc.', s: { obiecte: rand([['carte', '📚', 'I read a book'], ['pat', '🛏️', 'I go to bed']], 130, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Dimineața: I brush my teeth! Seara: I go to bed!' },
  { c: 'B', q: { text: '🪥 Ce faci când spui I brush my teeth?', rostit: 'Ce faci când spui: I brush my teeth?', var: ['mă spăl pe dinți', 'mă culc', 'mă joc'], corect: 'mă spăl pe dinți', bine: 'Very good! Teeth înseamnă dinți.', rau: 'I brush my teeth înseamnă mă spăl pe dinți.' }, s: { obiecte: [{ k: 'dinti', e: '🪥', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Uite cum își povestește Tom ziua: At school, I read and I write. At home, I play and I draw. Then I brush my teeth and I go to bed.', s: { obiecte: [{ k: 'tom', e: '👦', l: 'Tom', x: 560, y: 60, m: 70 }], creta: ['At school, I read and I write.', 'At home, I play and I draw.', 'Then I brush my teeth', 'and I go to bed.'], cretaY: 150 } },
  { c: 'B', q: { text: 'At school înseamnă...', var: ['la școală', 'acasă', 'în parc'], corect: 'la școală', bine: 'Yes! At school: la școală. At home: acasă.', rau: 'At school înseamnă la școală, iar at home înseamnă acasă.' }, s: { obiecte: [{ k: 'scoala', e: '🏫', x: 312, y: 150, m: 120 }], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: Stand up, Sit down, Open your books, pentru clasă. Și spunem ce facem: I read, I write, I play, I brush my teeth.', s: { obiecte: [], card: { titlu: '⭐ At school, at home', randuri: ['Stand up! Sit down! Open your books!', 'At school: I read, I write, I draw.', 'At home: I play, I brush my teeth.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Stand up: ridicați-vă. Sit down: așezați-vă. Open your books: deschideți cărțile. I read: citesc, I write: scriu, I play: mă joc. At school: la școală, at home: acasă.' });
  return [
    e('Stand up! înseamnă...', 'Ce înseamnă Stand up?', 'ridicați-vă', ['așezați-vă', 'ascultați']),
    e('Close your books! înseamnă...', 'Ce înseamnă Close your books?', 'închideți cărțile', ['deschideți cărțile', 'scrieți']),
    e('📖 Cum spui: citesc?', 'Cum spui în engleză: citesc?', 'I read', ['I write', 'I play']),
    e('I play înseamnă...', 'Ce înseamnă I play?', 'mă joc', ['dorm', 'scriu']),
    e('At home înseamnă...', 'Ce înseamnă at home?', 'acasă', ['la școală', 'afară']),
    e('🛏️ Seara mergi la culcare. Spui...', 'Seara mergi la culcare. Ce spui?', 'I go to bed.', ['I write.', 'Stand up!']),
  ];
}
