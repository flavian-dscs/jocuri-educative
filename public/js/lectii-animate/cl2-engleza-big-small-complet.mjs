// Limba modernă 1 (engleză), clasa a II-a, varianta Completă: perechile de contrarii big – small, long – short,
// tall – short (short = scurt pentru lucruri, scund pentru oameni); very (foarte); cuvântul de descriere stă înaintea
// lucrului (a small dog, a big elephant); întrebăm Is it big or small? Is the mouse big? No, it isn’t.; capcanele:
// tall sau long, big și small nu primesc S (two big dogs); aplicăm: ghicitori cu animale (It’s very tall. It’s got
// a long neck.) și numărăm mingi mari și mici (How many small balls?). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-big-small-complet', baza: 'cl2-engleza-big-small', titlu: 'Big or small? Mare, mic, lung, scurt', icon: '🐘', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-mare-mic-lung-scurt'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Three big balls and seven small balls', 'The elephant is very big', 'The ant is very small', 'The tree is very tall', 'How many small balls', 'Is the giraffe short', 'It’s got a long neck', 'It’s got a long nose', 'Is the giraffe tall', 'The elephant is big', 'The giraffe is tall', 'How many big balls', 'Is it big or small', 'The mouse is small', 'seven small balls', 'The snake is long', 'The worm is short', 'a small elephant', 'Is the mouse big', 'The boy is short', 'The tree is tall', 'an elephant big', 'Three big balls', 'a big elephant', 'A short pencil', 'It’s very tall', 'It’s very big', 'two bigs dogs', 'a long snake', 'a small ball', 'Big or small', 'No, it isn’t', 'two big dogs', 'A dog small', 'a long neck', 'a long nose', 'A short boy', 'a small dog', 'a tall tree', 'Dad is tall', 'two big dog', 'a big ball', 'big, small', 'It’s small', 'What is it', 'Yes, it is', 'a big dog', 'Is it big', 'Very good', 'Very tall', 'Well done', 'Very big', 'eight', 'Hello', 'seven', 'short', 'small', 'dogs', 'five', 'Long', 'Neck', 'Nose', 'tall', 'very', 'Big', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ELEFANT = { k: 'elefant', e: '🐘', l: 'big', x: 200, y: 130, m: 150 };
const SOARECE = { k: 'soarece', e: '🐭', l: 'small', x: 450, y: 170, m: 50 };
const SARPE = { k: 'sarpe', e: '🐍', l: 'long', x: 200, y: 140, m: 140 };
const RAMA = { k: 'rama', e: '🪱', l: 'short', x: 450, y: 170, m: 50 };
const GIRAFA = { k: 'girafa', e: '🦒', l: 'tall', x: 200, y: 130, m: 160 };
const COPAC = { k: 'copac', e: '🌳', l: 'tall', x: 440, y: 130, m: 160 };
const TATA = { k: 'tata', e: '👨', l: 'tall', x: 220, y: 130, m: 150 };
const BAIAT = { k: 'baiat', e: '👦', l: 'short', x: 420, y: 175, m: 70 };
const cart = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 26, x, y, ...alt });
// ghicitorile: trei animale
const ZOO = [{ k: 'elefant', e: '🐘', x: 140, y: 130, m: 110 }, { k: 'soarece', e: '🐭', x: 312, y: 160, m: 50 }, { k: 'girafa', e: '🦒', x: 484, y: 120, m: 130 }];
// mingi de numărat: cele mici, în rânduri de câte cinci
const MINGI = [
  ...[150, 312, 474].map((x, i) => ({ k: `mare${i}`, e: '⚽', x, y: 80, m: 80 })),
  { k: 'mici1', e: '⚽⚽⚽⚽⚽', x: 312, y: 200, m: 34 },
  { k: 'mici2', e: '⚽⚽', x: 312, y: 255, m: 34 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre cum descriem lucrurile: mari sau mici, lungi sau scurte, înalte sau scunde.', s: { obiecte: [{ k: 'elefant', e: '🐘', x: 250, y: 140, m: 150 }, { k: 'soarece', e: '🐭', x: 420, y: 190, m: 50 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să spun în engleză cât de mare e un elefant?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Cuvintele de azi merg în perechi, ca doi prieteni opuși: mare și mic, lung și scurt, înalt și scund.', s: { obiecte: [{ k: 'elefant', e: '🐘', x: 110, y: 130, m: 90 }, { k: 'soarece', e: '🐭', x: 200, y: 150, m: 36 }, { k: 'sarpe', e: '🐍', x: 300, y: 130, m: 90 }, { k: 'rama', e: '🪱', x: 380, y: 150, m: 36 }, { k: 'girafa', e: '🦒', x: 470, y: 120, m: 110 }, { k: 'baiat', e: '👦', x: 550, y: 160, m: 40 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Big înseamnă mare, iar small înseamnă mic. Elefantul e mare: The elephant is big. Șoricelul e mic: The mouse is small.', s: { obiecte: [ELEFANT, SOARECE], creta: ['The elephant is big.', 'The mouse is small.'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Long înseamnă lung, iar short înseamnă scurt. Șarpele e lung: The snake is long. Râma e scurtă: The worm is short.', s: { obiecte: [SARPE, RAMA], creta: ['The snake is long.', 'The worm is short.'], cretaY: 290 } },
  { c: 'B', q: { text: '🐍 Șarpele e lung. The snake is...', rostit: 'Șarpele e lung. Cum spui lung, în engleză?', var: ['long', 'short', 'small'], corect: 'long', bine: 'Very good! Lung se spune long: The snake is long.', rau: 'Lung se spune long. Short înseamnă scurt: The snake is long.' }, s: { obiecte: [{ ...SARPE, lumina: true }, RAMA], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru ce crește în sus, ca girafa, copacul sau oamenii, spunem tall, adică înalt. The giraffe is tall. The tree is tall.', s: { obiecte: [GIRAFA, COPAC], creta: ['The giraffe is tall.', 'The tree is tall.'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Opusul lui tall este tot short, dar aici înseamnă scund. Tata e înalt: Dad is tall. Băiatul e scund: The boy is short.', s: { obiecte: [TATA, BAIAT], creta: ['Dad is tall.', 'The boy is short.'], cretaY: 290 } },
  { c: 'B', q: { text: 'The boy is short. Ce înseamnă aici short?', var: ['scund', 'lung', 'mare'], corect: 'scund', bine: 'Very good! Când vorbim despre oameni, short înseamnă scund.', rau: 'Când vorbim despre oameni, short înseamnă scund. Opusul lui este tall, înalt.' }, s: { obiecte: [TATA, { ...BAIAT, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când ceva e foarte mare sau foarte mic, punem înainte very. Very înseamnă foarte. The elephant is very big. The ant is very small.', s: { obiecte: [{ ...ELEFANT, l: 'very big' }, { k: 'furnica', e: '🐜', l: 'very small', x: 450, y: 185, m: 30 }], creta: ['The elephant is very big.', 'The ant is very small.'], cretaY: 290 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Cuvântul de descriere poate sta chiar lângă lucru: a big ball, o minge mare; a small ball, o minge mică. În engleză, el vine primul.', s: { obiecte: [{ k: 'minge1', e: '⚽', l: 'a big ball', x: 200, y: 140, m: 130 }, { k: 'minge2', e: '⚽', l: 'a small ball', x: 440, y: 170, m: 50 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Pe tablă e un câine mic. Cum spui în engleză: un câine mic?', s: { obiecte: [{ k: 'caine', e: '🐶', x: 312, y: 160, m: 60 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'A dog small!' },
  { c: 'B', poza: 'arata', t: 'Aproape! În română spunem câine mic, dar în engleză small vine înainte: a small dog.', s: { obiecte: [{ k: 'caine', e: '🐶', x: 312, y: 70, m: 50 }, cart('gresit', 'a dog small', 312, 170, { tai: true }), cart('corect', 'a small dog', 312, 260, { bg: '#bbf7d0', lumina: true })], creta: [] } },
  { c: 'B', q: { text: '🐘 Cum spui: un elefant mare?', rostit: 'Cum spui în engleză: un elefant mare?', var: ['a big elephant', 'an elephant big', 'a small elephant'], corect: 'a big elephant', bine: 'Well done! Big vine înainte: a big elephant.', rau: 'Mare se spune big și vine înaintea lucrului: a big elephant.' }, s: { obiecte: [{ k: 'elefant', e: '🐘', x: 312, y: 150, m: 150, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem și întreba: Is it big or small? Adică: e mare sau mic? Răspundem: It’s small. Sau: Is the giraffe tall? Yes, it is.', s: { obiecte: [{ k: 'soarece', e: '🐭', x: 230, y: 80, m: 50 }, { k: 'girafa', e: '🦒', x: 400, y: 75, m: 90 }], creta: ['Is it big or small?', "It's small.", 'Is the giraffe tall?', 'Yes, it is.'], cretaY: 160 } },
  { c: 'B', q: { text: '🐭 Is the mouse big?', rostit: 'Is the mouse big?', var: ['No, it isn’t.', 'Yes, it is.'], corect: 'No, it isn’t.', bine: 'Very good! Șoricelul nu e mare: No, it isn’t. It’s small.', rau: 'Șoricelul e mic, nu mare. Răspundem: No, it isn’t. It’s small.' }, s: { obiecte: [{ k: 'soarece', e: '🐭', x: 312, y: 160, m: 70, lumina: true }], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: short are două sensuri. A short pencil este un creion scurt. A short boy este un băiat scund. Ne uităm la ce descriem.', s: { obiecte: [{ k: 'creion', e: '✏️', l: 'a short pencil: scurt', x: 170, y: 150, m: 60 }, { ...BAIAT, l: 'a short boy: scund', x: 454, y: 150, m: 80 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: tall sau long? Tall e pentru ce stă drept, în sus: a tall tree. Long e pentru ce se întinde în lungime: a long snake.', s: { obiecte: [{ ...COPAC, l: 'a tall tree', x: 170 }, { ...SARPE, l: 'a long snake', x: 454, y: 150 }], creta: [] } },
  { c: 'B', q: { text: '🌳 Copacul e foarte înalt. The tree is very...', rostit: 'Copacul e foarte înalt. Ce cuvânt alegi?', var: ['tall', 'long', 'small'], corect: 'tall', bine: 'Yes! Copacul crește în sus, deci e tall: The tree is very tall.', rau: 'Copacul crește în sus, deci spunem tall, înalt. Long e pentru ce e lung, ca șarpele.' }, s: { obiecte: [{ ...COPAC, x: 312, l: '', lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: big, small sau long nu se schimbă niciodată. Spunem two big dogs, nu two bigs dogs. Doar dogs primește S, pentru că sunt mai mulți câini.', s: { obiecte: [{ k: 'caini', e: '🐕🐕', x: 312, y: 70, m: 70 }, cart('gresit', 'two bigs dogs', 312, 180, { tai: true }), cart('corect', 'two big dogs', 312, 270, { bg: '#bbf7d0', lumina: true })], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ghicitori de la grădina zoologică! Eu descriu un animal, iar tu ghicești care este. Ascultă cu atenție.', s: { obiecte: ZOO, creta: [] } },
  { c: 'B', q: { text: 'It’s very big. It’s got a long nose. What is it?', rostit: 'It’s very big. It’s got a long nose. What is it?', var: ['elefantul', 'șoricelul', 'girafa'], corect: 'elefantul', bine: 'Well done! Elefantul e foarte mare și are nasul lung, trompa. Nose înseamnă nas.', rau: 'Very big înseamnă foarte mare, iar a long nose înseamnă un nas lung. Este elefantul.' } },
  { c: 'B', q: { text: 'It’s very tall. It’s got a long neck. What is it?', rostit: 'It’s very tall. It’s got a long neck. What is it?', var: ['girafa', 'elefantul', 'șoricelul'], corect: 'girafa', bine: 'Very good! Girafa e foarte înaltă și are gâtul lung. Neck înseamnă gât.', rau: 'Very tall înseamnă foarte înaltă, iar a long neck înseamnă un gât lung. Este girafa.' } },
  { c: 'B', poza: 'arata', t: 'Acum numărăm! Pe tablă sunt mingi mari și mingi mici. How many big balls? Three big balls. Acum numără tu mingile mici.', s: { obiecte: MINGI, creta: [] } },
  { c: 'B', q: { text: 'How many small balls?', rostit: 'How many small balls? Numără mingile mici.', var: ['seven', 'five', 'eight'], corect: 'seven', bine: 'Well done! Un rând de cinci și încă două fac șapte: seven small balls.', rau: 'Numără pe rânduri: sus sunt cinci mingi mici, jos încă două. Cinci și cu două fac șapte: seven.' }, s: { obiecte: MINGI.map((o) => (o.k.startsWith('mici') ? { ...o, lumina: true } : o)), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Three big balls and seven small balls!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte perechile: big și small, long și short, tall și short. Short înseamnă scurt sau scund. Cuvântul de descriere vine înainte: a small dog.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Big or small?', randuri: ['big: mare · small: mic', 'long: lung · short: scurt', 'tall: înalt · short: scund', 'a small dog · very big', 'Is it big? Yes, it is. No, it isn’t.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'big: mare, small: mic, long: lung, short: scurt, tall: înalt. Pentru oameni, short înseamnă scund. Very înseamnă foarte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Big înseamnă...', 'Ce înseamnă big?', 'mare', ['mic', 'lung']),
    b('Small înseamnă...', 'Ce înseamnă small?', 'mic', ['mare', 'înalt']),
    b('🐍 Șarpele e lung. The snake is...', 'Șarpele e lung. Cum spui lung, în engleză?', 'long', ['tall', 'big']),
    // mediu
    e('Contrariul lui long este...', 'Care este contrariul lui long?', 'short', ['small', 'tall'], 'Long înseamnă lung, iar contrariul este short, scurt.'),
    e('Very big înseamnă...', 'Ce înseamnă very big?', 'foarte mare', ['puțin mare', 'foarte mic'], 'Very înseamnă foarte, iar big înseamnă mare.'),
    e('🦒 Is the giraffe short?', 'Is the giraffe short?', 'No, it isn’t.', ['Yes, it is.'], 'Girafa e înaltă, nu scundă: No, it isn’t. It’s tall.'),
    // de gândire
    e('🐶 Cum spui: un câine mic?', 'Cum spui în engleză: un câine mic?', 'a small dog', ['a dog small', 'a big dog'], 'Cuvântul de descriere vine înainte: a small dog.'),
    e('Care e corect?', null, 'two big dogs', ['two bigs dogs', 'two big dog'], 'Big nu primește S. Doar dogs primește S, pentru că sunt mai mulți câini.'),
  ];
}
