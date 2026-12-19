// Limba modernă 1 (engleză), clasa a II-a, varianta Completă: instrucțiuni pentru grup – All the boys / All the girls /
// All the children (stand up, sit down, raise your hands, hands down, take a notebook); pantomima cu Let’s… (play on
// the computer, draw a big elephant, eat pizza, drink some juice); activitățile mele la școală (I read, I write,
// I count, I sing) și acasă (I get up, I help my mum, I play with my toys, I watch cartoons, I go to bed); ziua Anei;
// capcanele: Stand up sau Raise your hands, read sau write, cui îi vorbește profesorul. Profesor: Feni.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-at-home-school-complet', baza: 'cl2-engleza-at-home-school', titlu: 'Stand up! Acasă și la școală', icon: '🏫', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/statuile/', programa: ['2-limba-moderna-acasa-si-la-scoala'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['At school: I read, I write, I count', 'All the children, take a notebook', 'All the girls, raise your hands', 'All the boys, raise your hands', 'At school, I read and I count', 'At school, I write and I sing', 'I get up and I brush my teeth', 'At home, I play with my toys', 'All the children, sit down', 'Let’s play on the computer', 'Let’s draw a big elephant', 'All the girls, sit down', 'All the girls, stand up', 'All the boys, sit down', 'All the boys, stand up', 'At home, I help my mum', 'At home: I help my mum', 'Let’s drink some juice', 'I play with my toys', 'At school, I read', 'All the children', 'I brush my teeth', 'I watch cartoons', 'Raise your hands', 'Then I go to bed', 'Let’s eat pizza', 'one, two, three', 'Open your books', 'Take a notebook', 'I wash my face', 'All the girls', 'I help my mum', 'All the boys', 'I go to bed', 'Hands down', 'Let’s play', 'Very good', 'Well done', 'I get up', 'Sit down', 'Stand up', 'I count', 'I write', 'I read', 'I sing', 'Drink', 'Girls', 'Hands', 'Hello', 'juice', 'Let’s', 'Write', 'Boys', 'Read', 'Eat', 'Yes'];
export const CAPITOLE = ['Pornim', 'Toată clasa', 'Let’s play!', 'Ziua mea', 'Capcane', 'Regula'];

// clasa: trei băieți și trei fete, pe două rânduri
const CLASA = (sus = [], alt = {}) => [
  ...['b1', 'b2', 'b3'].map((k, i) => ({ k, e: '👦', x: 110 + i * 90, y: sus.includes('b') ? 120 : 170, m: 60, ...(sus.includes('b') ? alt : {}) })),
  ...['f1', 'f2', 'f3'].map((k, i) => ({ k, e: '👧', x: 334 + i * 90, y: sus.includes('f') ? 120 : 170, m: 60, ...(sus.includes('f') ? alt : {}) })),
  { k: 'banca', w: '🪑 🪑 🪑   🪑 🪑 🪑', m: 40, x: 312, y: 225 },
];
const mare = (k, e, alt = {}) => ({ k, e, x: 312, y: 140, m: 120, ...alt });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre clasă și acasă. Învățăm ce spune profesorul unui grup de copii și povestim ce facem peste zi.', s: { obiecte: rand([['scoala', '🏫', 'At school'], ['casa', '🏠', 'At home']], 140, { m: 110 }), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Stand up! Sit down! Open your books! Pe acestea le știu deja.', s: { obiecte: randCuv([['i1', 'Stand up!'], ['i2', 'Sit down!'], ['i3', 'Open your books!']], 150, { m: 26 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Azi mergem mai departe. Uneori profesorul nu vorbește cu toată clasa, ci doar cu băieții sau doar cu fetele. Trebuie să asculți bine cui îi spune!', s: { obiecte: CLASA(), creta: [] } },

  // Toată clasa
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: All the boys, stand up! Toți băieții se ridică. Boys înseamnă băieți. Fetele rămân pe scaun.', s: { obiecte: CLASA(['b'], { lumina: true }), creta: ['All the boys, stand up!'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Acum: All the boys, sit down! All the girls, stand up! Girls înseamnă fete. Se așază băieții și se ridică fetele.', s: { obiecte: CLASA(['f'], { lumina: true }), creta: ['All the boys, sit down!', 'All the girls, stand up!'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Când vorbește cu toată clasa, profesorul spune: All the children! Adică: toți copiii. All the children, sit down! Toți copiii se așază.', s: { obiecte: CLASA(), creta: ['All the children, sit down!'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Încă două instrucțiuni. Raise your hands! Ridicați mâinile! Apoi: Hands down! Lăsați mâinile jos!', s: { obiecte: rand([['sus', '🙋', 'Raise your hands!'], ['jos', '🧍', 'Hands down!']], 140, { m: 110 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și una pentru ghiozdan: Take a notebook! Luați un caiet. All the children, take a notebook! Fiecare copil ia câte un caiet.', s: { obiecte: [mare('caiet', '📒', { y: 120 })], creta: ['All the children, take a notebook!'], cretaY: 270 } },
  { c: 'B', q: { text: 'All the girls, raise your hands! Cine ridică mâna?', var: ['doar fetele', 'doar băieții', 'toți copiii'], corect: 'doar fetele', bine: 'Very good! Girls înseamnă fete, deci ridică mâna doar fetele.', rau: 'Profesorul a spus All the girls, adică toate fetele. Băieții stau liniștiți.' }, s: { obiecte: CLASA(['f'], { e: '🙋‍♀️' }), creta: [] } },
  { c: 'B', q: { text: '🧒 Toți copiii se ridică. Ce a spus profesorul?', rostit: 'Toți copiii se ridică. Ce a spus profesorul la început?', var: ['All the children', 'All the boys', 'All the girls'], corect: 'All the children', bine: 'Well done! All the children înseamnă toți copiii: și băieții, și fetele.', rau: 'Când se ridică toată clasa, profesorul spune All the children, adică toți copiii.' }, s: { obiecte: CLASA(['b', 'f']), creta: [] } },

  // Let’s play!
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un joc de pantomimă: arătăm cu mâinile și cu corpul, fără vorbe. Când spunem Let’s, îi chemăm pe toți: hai să facem împreună!', s: { obiecte: [mare('masca', '🎭')], creta: ["Let's = hai să"], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Let’s play on the computer! Hai să ne jucăm pe calculator! Mișcăm degetele repede, ca pe tastatură.', s: { obiecte: [mare('masca', '💻')], creta: ["Let's play on the computer!"], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Let’s draw a big elephant! Hai să desenăm un elefant mare! Facem cu mâna un cerc mare în aer, apoi o trompă lungă.', s: { obiecte: [mare('masca', '🐘')], creta: ["Let's draw a big elephant!"], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Let’s eat pizza! Hai să mâncăm pizza! Let’s drink some juice! Hai să bem suc! Ne prefacem că ținem felia și paharul.', s: { obiecte: rand([['pizza', '🍕', "Let's eat pizza!"], ['suc', '🧃', "Let's drink some juice!"]], 140, { m: 100 }), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Let’s draw a big elephant! Uite, fac în aer un elefant uriaș!' },
  { c: 'B', q: { text: '🧃 Colegul se preface că bea dintr-un pahar. Ce spune?', rostit: 'Colegul se preface că bea dintr-un pahar. Ce spune?', var: ['Let’s drink some juice!', 'Let’s eat pizza!', 'Let’s play!'], corect: 'Let’s drink some juice!', bine: 'Yes! Drink înseamnă a bea, iar juice înseamnă suc.', rau: 'Când bem, spunem Let’s drink some juice! Hai să bem suc. Eat înseamnă a mânca.' }, s: { obiecte: [mare('masca', '🥤')], creta: [] } },

  // Ziua mea
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum povestim ce facem noi. La școală: I read, citesc. I write, scriu. I count, număr. I sing, cânt.', s: { obiecte: rand([['citesc', '📖', 'I read'], ['scriu', '✏️', 'I write'], ['numar', '🔢', 'I count'], ['cant', '🎤', 'I sing']], 140, { m: 80 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dimineața, acasă: I get up, mă trezesc și mă dau jos din pat. Apoi: I wash my face și I brush my teeth.', s: { obiecte: rand([['scol', '⏰', 'I get up'], ['fata', '🧼', 'I wash my face'], ['dinti', '🪥', 'I brush my teeth']], 140, { m: 90 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'După școală, acasă: I help my mum, o ajut pe mama. I play with my toys, mă joc cu jucăriile. I watch cartoons, mă uit la desene animate.', s: { obiecte: rand([['ajut', '🧺', 'I help my mum'], ['jucarii', '🧸', 'I play with my toys'], ['desene', '📺', 'I watch cartoons']], 140, { m: 90 }), creta: [] } },
  { c: 'B', q: { text: '🔢 Ce înseamnă I count?', rostit: 'Ce înseamnă I count?', var: ['număr', 'cânt', 'citesc'], corect: 'număr', bine: 'Well done! I count înseamnă număr: one, two, three.', rau: 'I count înseamnă număr. I sing înseamnă cânt, iar I read înseamnă citesc.' }, s: { obiecte: [mare('numar', '🔢')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum își povestește Ana ziua: I get up and I brush my teeth. At school, I read and I count. At home, I help my mum. Then I go to bed.', s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana', x: 560, y: 60, m: 70 }], creta: ['I get up and I brush my teeth.', 'At school, I read and I count.', 'At home, I help my mum.', 'Then I go to bed.'], cretaY: 140 } },
  { c: 'B', q: { text: 'Ce face Ana acasă, după școală?', var: ['o ajută pe mama', 'numără', 'se spală pe dinți'], corect: 'o ajută pe mama', bine: 'Yes! At home, I help my mum: acasă, o ajut pe mama.', rau: 'Ana spune: At home, I help my mum. Adică acasă o ajută pe mama.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum eu! At school, I write and I sing. At home, I play with my toys.', s: { obiecte: [{ k: 'copil', e: '🧒', x: 560, y: 60, m: 70 }], creta: ['At school, I write and I sing.', 'At home, I play with my toys.'], cretaY: 160 } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: Stand up și Raise your hands. Stand up: ne ridicăm în picioare. Raise your hands: ridicăm doar mâinile și rămânem pe scaun.', s: { obiecte: rand([['sus', '🧍', 'Stand up!'], ['mana', '🙋', 'Raise your hands!']], 140, { m: 110 }), creta: [] } },
  { c: 'B', q: { text: '🙋 Raise your hands! Ce facem?', rostit: 'Raise your hands! Ce facem?', var: ['ridicăm mâinile', 'ne ridicăm în picioare', 'deschidem cărțile'], corect: 'ridicăm mâinile', bine: 'Very good! Hands înseamnă mâini. Rămânem pe scaun și ridicăm doar mâinile.', rau: 'Raise your hands înseamnă ridicați mâinile. Ne ridicăm în picioare doar la Stand up.' }, s: { obiecte: [mare('mana', '🙋')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: I read și I write. Read: citim, cu ochii pe carte. Write: scriem, cu creionul pe caiet. Când le spui, arată și cu mâna!', s: { obiecte: rand([['citesc', '📖', 'I read'], ['scriu', '✏️', 'I write']], 140, { m: 110 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ascultă primele cuvinte! All the boys: doar băieții. All the girls: doar fetele. All the children: toată clasa.', s: { obiecte: CLASA(), creta: ['All the boys  ·  All the girls', 'All the children'], cretaY: 290 } },
  { c: 'B', q: { text: 'Profesorul spune: All the boys, sit down! Ce fac fetele?', var: ['rămân cum sunt', 'se așază', 'ridică mâinile'], corect: 'rămân cum sunt', bine: 'Well done! Instrucțiunea a fost doar pentru băieți, boys. Fetele ascultă și rămân cum sunt.', rau: 'Profesorul a spus All the boys, deci doar băieții se așază. Fetele rămân cum sunt.' }, s: { obiecte: CLASA(['f']), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte, {nume}: ascultă cui îi vorbește profesorul, apoi fă ce spune. Și povestește-ți ziua în engleză, acasă, cu familia!', s: { obiecte: [], creta: [], card: { titlu: '⭐ All the children!', randuri: ['All the boys, stand up! All the girls, sit down!', 'Raise your hands! Hands down! Take a notebook!', 'Let’s play! Let’s draw a big elephant!', 'At school: I read, I write, I count.', 'At home: I help my mum. I go to bed.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'All the boys: toți băieții. All the girls: toate fetele. All the children: toți copiii. Raise your hands: ridicați mâinile. Let’s: hai să. I count: număr, I help my mum: o ajut pe mama.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('All the girls înseamnă...', 'Ce înseamnă All the girls?', 'toate fetele', ['toți băieții', 'toți copiii']),
    b('Raise your hands! înseamnă...', 'Ce înseamnă Raise your hands?', 'ridicați mâinile', ['ridicați-vă', 'lăsați mâinile jos']),
    b('📒 Take a notebook! Ce luăm?', 'Take a notebook! Ce luăm?', 'un caiet', ['o carte', 'un creion']),
    // mediu
    e('🐘 Let’s draw a big elephant! Ce facem?', 'Let’s draw a big elephant! Ce facem?', 'desenăm un elefant', ['mâncăm pizza', 'bem suc'], 'Let’s draw înseamnă hai să desenăm. Big elephant: un elefant mare.'),
    e('I help my mum înseamnă...', 'Ce înseamnă I help my mum?', 'o ajut pe mama', ['mă joc', 'mă culc'], 'Help înseamnă a ajuta, iar my mum înseamnă mama mea.'),
    e('⏰ Dimineața te trezești. Ce spui?', 'Dimineața te trezești. Ce spui?', 'I get up.', ['I go to bed.', 'I sing.'], 'Dimineața spunem I get up, iar seara I go to bed.'),
    // de gândire
    e('All the boys, raise your hands! Ce fac fetele?', 'All the boys, raise your hands! Ce fac fetele?', 'rămân cum sunt', ['ridică mâinile', 'se ridică'], 'Ascultă primele cuvinte: All the boys înseamnă doar băieții.'),
    e('Ana: At school, I read. At home, I help my mum. Ce face Ana la școală?', 'Ana spune: At school, I read. At home, I help my mum. Ce face Ana la școală?', 'citește', ['o ajută pe mama', 'se culcă'], 'At school înseamnă la școală, iar I read înseamnă citesc.'),
  ];
}
