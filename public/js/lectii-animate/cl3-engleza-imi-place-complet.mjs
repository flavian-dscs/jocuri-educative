// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: ce ne place și ce nu – scara I love it! / I like it. /
// It’s OK. / I don’t like it.; ce ne place să facem (I like drawing, I love reading, swimming); preferatele: What’s your
// favourite food? My favourite food is pizza; Do you like…? Yes, I do. No, I don’t.; capcanele: don’t înainte de like,
// Tom likes / Tom doesn’t like (fără S după doesn’t), pluralul în general (I like dogs); aplicăm: un sondaj în clasă,
// citit dintr-un tabel, și textul unei colege despre ea însăși. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-imi-place-complet', baza: 'cl3-engleza-imi-place', titlu: "I like, I don't like: ce ne place", icon: '👍', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-imi-place-nu-imi-place'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Tom likes pizza, and Ana likes pizza', 'doesn’t: Tom doesn’t like spiders', 'My favourite animal is the horse', 'My favourite animal is the cat', 'My favourite sport is swimming', 'My favourite colour is green', 'What’s your favourite colour', 'My favourite food are pizza', 'like: I don’t like spiders', 'My favourite food is pasta', 'My favourite food is pizza', 'What’s your favourite food', 'Ana doesn’t like swimming', 'Ana doesn’t likes onions', 'Tom doesn’t like spiders', 'Ana doesn’t like onions', 'Ana don’t like swimming', 'He doesn’t like spiders', 'No, I like not spiders', 'Tom doesn’t like pizza', 'Tom don’t like spiders', 'Ana don’t like onions', 'I don’t like swimming', 'I like drawing horses', 'likes: Tom likes cats', 'Tom doesn’t like fish', 'Do you like football', 'Do you like swimming', 'I don’t like spiders', 'I like, I don’t like', 'Do you like spiders', 'I don’t like onions', 'I love strawberries', 'Ana likes swimming', 'I don’t like pizza', 'Tom likes swimming', 'Broccoli? It’s OK', 'I don’t like fish', 'Tom likes drawing', 'Tom likes spiders', 'Ana likes apples', 'Do you like cats', 'Ana like apples', 'Ana likes apple', 'I don’t like it', 'I like swimming', 'I love swimming', 'Ana likes fish', 'I drawing like', 'I like bananas', 'I like drawing', 'I like reading', 'I love animals', 'I love reading', 'My name is Mia', 'No, I like not', 'She likes cats', 'Tom likes cats', 'doesn’t, like', 'drawing, read', 'He likes cats', 'I like apples', 'reading, play', 'doesn’t like', 'I like apple', 'I like pizza', 'I likes dogs', 'I like dogs', 'I like draw', 'I like swim', 'I love cats', 'No, I don’t', 'I like dog', 'favourite', 'I like it', 'I love it', 'Very good', 'Well done', 'Yes, I am', 'Yes, I do', 'a survey', 'swimming', 'doesn’t', 'drawing', 'It’s OK', 'playing', 'reading', 'colour', 'I like', 'don’t', 'Hello', 'horse', 'likes', 'dogs', 'draw', 'like', 'swim', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const cart = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 26, x, y, ...alt });
// scara: cât de mult ne place
const SCARA = [
  cart('s1', "❤️  I love it!", 312, 70, { bg: '#fecdd3' }),
  cart('s2', "👍  I like it.", 312, 140, { bg: '#bbf7d0' }),
  cart('s3', "😐  It's OK.", 312, 210, { bg: '#fde68a' }),
  cart('s4', "👎  I don't like it.", 312, 280, { bg: '#e5e7eb' }),
];
// sondajul: Tom și Ana
const RANDURI = [['pizza', '🍕', [1, 1]], ['fish', '🐟', [0, 1]], ['swimming', '🏊', [1, 0]], ['drawing', '🎨', [0, 1]]];
const TABEL = [
  ob('hTom', '👦', 'Tom', 400, 50, 44),
  ob('hAna', '👧', 'Ana', 530, 50, 44),
  ...RANDURI.flatMap(([w, e, [t, a]], i) => [
    cart(`r-${w}`, `${e}  ${w}`, 170, 135 + i * 62, { m: 24 }),
    ob(`t-${w}`, t ? '✅' : '❌', '', 400, 135 + i * 62, 36),
    ob(`a-${w}`, a ? '✅' : '❌', '', 530, 135 + i * 62, 36),
  ]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre ce ne place. Spunem cât de mult ne place ceva, vorbim despre lucrurile preferate și facem un sondaj în clasă.', s: { obiecte: [ob('titlu', '👍', '', 220, 140, 110), ob('titlu2', '👎', '', 404, 140, 110)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja: I like pizza. I don’t like fish!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Când spui ce-ți place, prietenii te cunosc mai bine. Azi învățăm să spunem mai mult, și despre noi, și despre ei.', s: { obiecte: [ob('eu', '🧒', 'eu', 200, 140, 100), ob('prieteni', '👫', 'prietenii', 424, 140, 100)], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu toate ne plac la fel de mult. I love it! înseamnă ador. I like it. înseamnă îmi place. It’s OK. înseamnă merge. I don’t like it. înseamnă nu-mi place.', s: { obiecte: SCARA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Hai să le folosim la masă. I love strawberries! I like bananas. Broccoli? It’s OK. I don’t like onions.', s: { obiecte: [ob('capsuni', '🍓', 'strawberries ❤️', 90, 140), ob('banane', '🍌', 'bananas 👍', 236, 140), ob('broccoli', '🥦', "broccoli 😐", 388, 140), ob('ceapa', '🧅', 'onions 👎', 534, 140)], creta: [] } },
  { c: 'B', q: { text: '😐 Ce înseamnă It’s OK?', rostit: 'Ce înseamnă It’s OK?', var: ['merge', 'ador', 'nu-mi place'], corect: 'merge', bine: 'Very good! It’s OK înseamnă merge: nici foarte bun, nici rău.', rau: 'It’s OK înseamnă merge. Ador se spune I love it, iar nu-mi place, I don’t like it.' }, s: { obiecte: [ob('broccoli', '🥦', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem spune și ce ne place să facem. După like punem o acțiune cu finalul ing. I like drawing: îmi place să desenez. I love reading: ador să citesc.', s: { obiecte: [ob('desen', '🎨', 'drawing', 140, 140, 90), ob('carte', '📚', 'reading', 312, 140, 90), ob('inot', '🏊', 'swimming', 484, 140, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Uite cum se formează: draw devine drawing, read devine reading, play devine playing. La swim dublăm litera M: swimming.', s: { obiecte: [], creta: ['draw → drawing', 'read → reading', 'play → playing', 'swim → swimming'], cretaY: 80 } },
  { c: 'B', q: { text: '🎨 Îți place să desenezi.', rostit: 'Îți place să desenezi. Ce spui?', var: ['I like drawing.', 'I like draw.', 'I drawing like.'], corect: 'I like drawing.', bine: 'Well done! După like, acțiunea primește finalul ing: drawing.', rau: 'După like punem acțiunea cu ing: I like drawing.' }, s: { obiecte: [ob('desen', '🎨', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lucrul care ne place cel mai mult este preferatul nostru: favourite. Întrebăm: What’s your favourite food? Răspundem: My favourite food is pizza.', s: { obiecte: [ob('pizza', '🍕', '', 312, 80, 90)], creta: ["What's your favourite food?", 'My favourite food is pizza.'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'La fel vorbim despre culori, animale sau sporturi. My favourite colour is green. My favourite animal is the cat. My favourite sport is swimming.', s: { obiecte: [ob('verde', '💚', 'colour', 140, 140, 90), ob('pisica', '🐱', 'animal', 312, 140, 90), ob('inot', '🏊', 'sport', 484, 140, 90)], creta: [] } },
  { c: 'B', q: { text: 'What’s your favourite colour? înseamnă...', rostit: 'Ce înseamnă What’s your favourite colour?', var: ['Care e culoarea ta preferată?', 'Îți place verdele?', 'Ce culoare are?'], corect: 'Care e culoarea ta preferată?', bine: 'Very good! favourite înseamnă preferat, iar colour, culoare.', rau: 'favourite înseamnă preferat. Întrebarea este: care e culoarea ta preferată?' }, s: { obiecte: [ob('culori', '🎨', '', 312, 150, 130)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum te întreb eu, {nume}, iar tu răspunzi în engleză. Do you like swimming?', s: { obiecte: [ob('inot', '🏊', 'swimming', 312, 150, 130)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Yes, I do! I love swimming!' },
  { c: 'B', poza: 'arata', t: 'Super! Întâi ai răspuns scurt, apoi ai spus mai mult. Acum altă întrebare: Do you like spiders?', s: { obiecte: [ob('paianjen', '🕷️', 'spiders', 312, 150, 130)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'No, I like not spiders.' },
  { c: 'B', poza: 'arata', t: 'Aproape! În engleză, nu-mi place se spune cu don’t, pus înainte de like: I don’t like spiders. Răspunsul scurt este: No, I don’t.', s: { obiecte: [cart('gresit', 'I like not spiders.', 312, 80, { tai: true }), cart('corect', "I don't like spiders.", 312, 170, { bg: '#bbf7d0', lumina: true }), ob('paianjen', '🕷️', '', 312, 280, 70)], creta: [] } },
  { c: 'B', q: { text: '⚽ Do you like football? Nu-ți place.', rostit: 'Do you like football? Nu-ți place. Ce răspunzi?', var: ['No, I don’t.', 'No, I like not.', 'Yes, I do.'], corect: 'No, I don’t.', bine: 'Well done! No, I don’t: nu, nu-mi place.', rau: 'Când nu ne place, răspundem scurt: No, I don’t.' }, s: { obiecte: [ob('fotbal', '⚽', '', 312, 150, 130)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană e litera S. Despre mine spun I like. Despre altcineva spun likes: Tom likes cats. She likes cats. He likes cats.', s: { obiecte: [ob('tom', '👦', 'Tom', 200, 80, 80), ob('pisica', '🐱', '', 424, 80, 80)], creta: ['I like cats.', 'Tom likes cats.', 'He likes… She likes…'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Când lui Tom nu-i place ceva, folosim doesn’t: Tom doesn’t like spiders. Atenție: după doesn’t, cuvântul like rămâne fără S.', s: { obiecte: [ob('tom', '👦', 'Tom', 200, 80, 80), ob('paianjen', '🕷️', '', 424, 80, 80)], creta: ["Tom doesn't like spiders. ✔", "Tom doesn't likes spiders. ✘"], cretaY: 210 } },
  { c: 'B', q: { text: '🧅 Anei nu-i place ceapa.', rostit: 'Anei nu-i place ceapa. Ce spui?', var: ['Ana doesn’t like onions.', 'Ana don’t like onions.', 'Ana doesn’t likes onions.'], corect: 'Ana doesn’t like onions.', bine: 'Very good! Despre Ana spunem doesn’t, iar like rămâne fără S.', rau: 'Corect este: Ana doesn’t like onions. Cu doesn’t, like nu mai primește S.' }, s: { obiecte: [ob('ana', '👧', 'Ana', 200, 150, 100), ob('ceapa', '🧅', '', 424, 150, 100)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când spunem că ne plac fructele sau animalele în general, le punem la plural. I like apples. I love cats. Nu spunem I like apple.', s: { obiecte: [cart('corect', 'I like apples.', 200, 120, { bg: '#bbf7d0' }), cart('gresit', 'I like apple.', 424, 120, { tai: true }), ob('mere', '🍎🍎🍎', '', 312, 250, 60)], creta: [] } },
  { c: 'B', q: { text: '🐶 Îți plac câinii.', rostit: 'Îți plac câinii. Ce spui?', var: ['I like dogs.', 'I like dog.', 'I likes dogs.'], corect: 'I like dogs.', bine: 'Yes! dogs la plural, cu S, dar like fără S, pentru că vorbim despre noi.', rau: 'Spunem I like dogs: câinii la plural, iar like fără S, pentru că vorbim despre noi.' }, s: { obiecte: [ob('caini', '🐶🐕', '', 312, 150, 110)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un sondaj, a survey. I-am întrebat pe Tom și pe Ana ce le place. Bifa verde înseamnă likes, iar X-ul roșu înseamnă doesn’t like.', s: { obiecte: TABEL, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Citim primele două rânduri. Tom likes pizza, and Ana likes pizza. Tom doesn’t like fish, dar Ana likes fish.', s: { obiecte: TABEL.map((o) => (/pizza|fish/.test(o.k) ? { ...o, lumina: true } : o)), creta: [] } },
  { c: 'B', q: { text: 'Ce e adevărat despre Tom?', var: ['Tom likes swimming.', 'Tom likes drawing.', 'Tom doesn’t like pizza.'], corect: 'Tom likes swimming.', bine: 'Very good! La swimming, Tom are bifă verde: Tom likes swimming.', rau: 'Uită-te la rândul swimming: Tom are bifă. Deci Tom likes swimming.' }, s: { obiecte: TABEL, creta: [] } },
  { c: 'B', q: { text: 'Ce spunem despre Ana și înot?', var: ['Ana doesn’t like swimming.', 'Ana likes swimming.', 'Ana don’t like swimming.'], corect: 'Ana doesn’t like swimming.', bine: 'Well done! La swimming, Ana are X: Ana doesn’t like swimming.', rau: 'Ana are X la swimming, deci spunem: Ana doesn’t like swimming.' } },
  { c: 'B', poza: 'arata', t: 'Mia a scris în caiet câteva rânduri despre ea. Ascultă: My name is Mia. I love animals. My favourite animal is the horse. I like drawing horses. I don’t like spiders.', s: { obiecte: [ob('mia', '👧', 'Mia', 570, 40, 46)], creta: ['My name is Mia.', 'I love animals.', 'My favourite animal is the horse.', 'I like drawing horses.', "I don't like spiders."], cretaY: 100 } },
  { c: 'B', q: { text: 'Care este animalul preferat al Miei?', var: ['calul', 'pisica', 'păianjenul'], corect: 'calul', bine: 'Very good! My favourite animal is the horse: animalul preferat al Miei este calul.', rau: 'Mia scrie: My favourite animal is the horse. horse înseamnă cal.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum scriu și eu: My favourite food is pasta. I like reading. I don’t like onions!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce trebuie să știi ca să spui ce îți place. Folosește-le ca să-ți cunoști mai bine colegii!', s: { obiecte: [], creta: [], card: { titlu: '⭐ I like, I don’t like', randuri: ['I love it! I like it. It’s OK. I don’t like it.', 'I like drawing. I love swimming.', 'My favourite food is pizza.', 'Do you like spiders? Yes, I do. No, I don’t.', 'Tom likes cats. He doesn’t like spiders.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'I love it: ador. I like it: îmi place. It’s OK: merge. I don’t like it: nu-mi place. După like, acțiunea are ing: I like drawing. Despre altcineva: Tom likes, Tom doesn’t like.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('I love it! înseamnă...', 'Ce înseamnă I love it?', 'ador', ['nu-mi place', 'merge']),
    b('Favourite înseamnă...', 'Ce înseamnă favourite?', 'preferat', ['urât', 'mare']),
    b('Reading înseamnă...', 'Ce înseamnă reading?', 'cititul', ['desenatul', 'înotul']),
    // mediu
    e('🏊 Îți place să înoți.', 'Îți place să înoți. Ce spui?', 'I like swimming.', ['I like swim.', 'I don’t like swimming.'], 'După like, acțiunea primește ing: swimming.'),
    e('🕷️ Lui Tom nu-i plac păianjenii.', 'Lui Tom nu-i plac păianjenii. Ce spui?', 'Tom doesn’t like spiders.', ['Tom don’t like spiders.', 'Tom likes spiders.'], 'Despre Tom spunem doesn’t like, iar like rămâne fără S.'),
    e('What’s your favourite food? Preferi pizza.', 'What’s your favourite food? Mâncarea ta preferată este pizza. Ce răspunzi?', 'My favourite food is pizza.', ['My favourite food are pizza.', 'I don’t like pizza.'], 'Răspundem cu My favourite food is, apoi mâncarea preferată.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'Ana likes apples.', ['Ana like apples.', 'Ana likes apple.'], 'Despre Ana: likes, cu S. Fructele în general: apples, la plural.'),
    e('Do you like cats? Tu adori pisicile.', 'Do you like cats? Tu adori pisicile. Ce răspunzi?', 'Yes, I do. I love cats!', ['No, I don’t. I love cats!', 'Yes, I am. I love cats!'], 'La Do you like răspundem cu do: Yes, I do. Apoi putem spune mai mult: I love cats!'),
  ];
}
