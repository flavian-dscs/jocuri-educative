// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: orașul și satul – a city, a town, a village; clădiri (a school,
// a hospital, a shop, a park, a station, a library, a museum, a cinema, a post office, a police station, a playground,
// a swimming pool, a bus stop); la sat (a farm, a river, fields, a forest, a bridge); There is a big park. There are two
// shops.; Is there a cinema? Yes, there is. No, there isn’t.; next to, near, opposite; capcanele: a library este biblioteca
// (librăria este a bookshop), a station este gara (stația de autobuz este a bus stop), There is / There isn’t; aplicăm:
// harta orașului și descrierea locului meu. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-orasul-satul-complet', baza: 'cl4-engleza-orasul-satul', titlu: 'My town, my village: clădiri și locuri', icon: '🏙️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-orasul-satul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['I live in a town. There is a big park and there are three schools. There isn’t a museum, but there is a library. My school is opposite the library', 'There is a big park in my town. There are two shops in my village', 'There is a park. There are two shops. There isn’t a museum', 'Is there a cinema? Yes, there is. No, there isn’t', 'Yes, there is a river. No, there is not cinema', 'There are a river and there is two bridges', 'There is a river and there are two bridges', 'Is there a swimming pool in your village?', 'There are two parks and there is a museum', 'There is a river and there is two bridges', 'There is two parks and there are a museum', 'There are two park and there is a museum', 'Is there a river? Is there a cinema?', 'There aren’t a cinema in my village', 'There isn’t a cinema in my village', 'There isn’t a museum in my village', 'The shop is opposite the library', 'It isn’t a cinema in my village', 'The park is next to the school', 'Is there a park in your town?', 'It’s next to the station', 'It’s opposite the cinema', 'It’s next to the school', 'Is there a museum in', 'There isn’t a cinema', 'My town, my village', 'at the post office', 'Is there a cinema?', 'Is there a museum?', 'to the post office', 'Where’s the park?', 'a police station', 'a swimming pool', 'at the bus stop', 'No, there isn’t', 'to the bookshop', 'a shop library', 'at the library', 'at the station', 'to the library', 'a post office', 'Yes, there is', 'a playground', 'No, it isn’t', 'the bus stop', 'the hospital', 'the library', 'the station', 'There isn’t', 'a bookshop', 'a bus stop', 'a hospital', 'the cinema', 'Yes, it is', 'a library', 'a station', 'a village', 'There are', 'Very good', 'Well done', 'a bridge', 'a cinema', 'a forest', 'a museum', 'a school', 'bookshop', 'Is there', 'opposite', 'the shop', 'There is', 'a river', 'library', 'next to', 'a city', 'a farm', 'a park', 'a shop', 'a town', 'fields', 'ground', 'Hello', 'there', 'near', 'play', 'Yes', 'it'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const ORAS = [
  ob('school', '🏫', 'a school', 90, 100, 56), ob('hospital', '🏥', 'a hospital', 237, 100, 56), ob('shop', '🏪', 'a shop', 386, 100, 56), ob('park', '🌳', 'a park', 534, 100, 56),
  ob('station', '🚉', 'a station', 150, 250, 56), ob('library', '📚', 'a library', 312, 250, 56), ob('museum', '🏛️', 'a museum', 474, 250, 56),
];
const NOI = [
  ob('cinema', '🎬', 'a cinema', 90, 100, 56), ob('post', '📮', 'a post office', 237, 100, 56), ob('police', '🚓', 'a police station', 386, 100, 56), ob('play', '🛝', 'a playground', 534, 100, 56),
  ob('pool', '🏊', 'a swimming pool', 200, 250, 56), ob('bus', '🚏', 'a bus stop', 424, 250, 56),
];
// harta orașului Sunnytown: două rânduri de clădiri, cu strada la mijloc
const HARTA = [
  et('strada', '══════════ Main Street ══════════', 312, 180, '#e5e7eb', 18),
  ob('school', '🏫', 'school', 90, 100, 54), ob('park', '🌳', 'park', 220, 100, 54), ob('library', '📚', 'library', 390, 100, 54), ob('cinema', '🎬', 'cinema', 530, 100, 54),
  ob('hospital', '🏥', 'hospital', 90, 270, 54), ob('post', '📮', 'post office', 220, 270, 54), ob('shop', '🏪', 'shop', 390, 270, 54), ob('station', '🚉', 'station', 530, 270, 54),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre oraș și sat. Învățăm clădirile și locurile, spunem unde se află și citim harta unui oraș.', s: { obiecte: [ob('oras', '🏙️', '', 200, 140, 110), ob('sat', '🏡', '', 424, 140, 110)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu locuiesc într-un oraș, dar vara merg la bunici, la sat. Acolo e un râu și o pădure mare!' },
  { c: 'B', poza: 'arata', t: 'Un oraș mare este a city, un oraș mai mic este a town, iar satul este a village. Azi le vizităm pe toate.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'În oraș: a school, școala; a hospital, spitalul; a shop, magazinul; a park, parcul; a station, gara; a library, biblioteca; a museum, muzeul.', s: { obiecte: ORAS, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Încă câteva: a cinema, cinematograful; a post office, poșta; a police station, secția de poliție; a playground, locul de joacă; a swimming pool, piscina; a bus stop, stația de autobuz.', s: { obiecte: NOI } },
  { c: 'B', q: { text: '🛝 A playground înseamnă...', rostit: 'Ce înseamnă a playground?', var: ['un loc de joacă', 'o piscină', 'un parc de mașini'], corect: 'un loc de joacă', bine: 'Very good! play înseamnă a te juca, iar ground, teren.', rau: 'a playground este locul de joacă. Piscina este a swimming pool.' }, s: { obiecte: [ob('play', '🛝', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'La sat găsim: a farm, o fermă; a river, un râu; a bridge, un pod peste râu; fields, câmpuri; și a forest, o pădure.', s: { obiecte: [ob('farm', '🐄', 'a farm', 90, 150, 60), ob('river', '🏞️', 'a river', 200, 150, 60), ob('bridge', '🌉', 'a bridge', 312, 150, 60), ob('fields', '🌾', 'fields', 424, 150, 60), ob('forest', '🌲', 'a forest', 534, 150, 60)] } },
  { c: 'B', poza: 'arata', t: 'Ce este într-un loc spunem cu There is pentru unul și There are pentru mai multe: There is a big park in my town. There are two shops in my village.', s: { obiecte: [], creta: ['There is a big park in my town.', 'There are two shops in my village.'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Ca să afli dacă există un loc, întrebi: Is there a cinema? Este un cinematograf? Răspunzi: Yes, there is. Sau: No, there isn’t.', s: { obiecte: [ob('cinema', '🎬', '', 312, 90, 80)], creta: ['Is there a cinema?', 'Yes, there is.', 'No, there isn’t.'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Unde se află? next to, lângă: The park is next to the school. near, aproape de. Și opposite, vizavi, de partea cealaltă a străzii: The shop is opposite the library.', s: { obiecte: [ob('a', '🏫🌳', 'next to', 130, 130, 64), ob('b', '🏪', 'near', 312, 130, 64), ob('c', '📚 ↔ 🏪', 'opposite', 494, 130, 54)], creta: [] } },
  { c: 'B', q: { text: 'Opposite înseamnă...', rostit: 'Ce înseamnă opposite?', var: ['vizavi', 'lângă', 'în spatele'], corect: 'vizavi', bine: 'Well done! opposite înseamnă de partea cealaltă, vizavi.', rau: 'opposite înseamnă vizavi, de partea cealaltă a străzii. Lângă este next to.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Eu sunt un turist și te întreb despre satul bunicilor tăi: Is there a river? Is there a cinema?', s: { obiecte: [ob('turist', '🧳', '', 312, 140, 100)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Yes, there is a river. No, there is not cinema.' },
  { c: 'B', poza: 'arata', t: 'Bine început! Răspunsul scurt este mai simplu: Yes, there is. Și: No, there isn’t. Iar dacă vrei să spui toată propoziția: There isn’t a cinema.', s: { obiecte: [et('a', 'Yes, there is.', 200, 100, '#bbf7d0', 28), et('b', 'No, there isn’t.', 424, 100, '#bbf7d0', 28)], creta: ['There isn’t a cinema.'], cretaY: 200 } },
  { c: 'B', q: { text: 'Is there a swimming pool in your village? Nu este.', rostit: 'Is there a swimming pool in your village? Nu este. Ce răspunzi?', var: ['No, there isn’t.', 'No, it isn’t.', 'Yes, there is.'], corect: 'No, there isn’t.', bine: 'Very good! La Is there răspundem cu there: No, there isn’t.', rau: 'Întrebarea începe cu Is there, deci răspundem: No, there isn’t.' } },
  { c: 'B', q: { text: '🏞️🌉 Ce spui despre satul bunicilor?', rostit: 'În satul bunicilor sunt un râu și două poduri. Ce spui?', var: ['There is a river and there are two bridges.', 'There are a river and there is two bridges.', 'There is a river and there is two bridges.'], corect: 'There is a river and there are two bridges.', bine: 'Well done! Un râu: There is. Două poduri: There are.', rau: 'Pentru un râu spunem There is, iar pentru două poduri, There are.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: library seamănă cu librăria, dar înseamnă bibliotecă, unde împrumutăm cărți. Librăria, unde cumpărăm cărți, este a bookshop.', s: { obiecte: [et('a', '📚 a library = bibliotecă', 312, 100, '#bbf7d0', 28), et('b', '🛒 a bookshop = librărie', 312, 200, '#bfdbfe', 28)] } },
  { c: 'B', q: { text: 'Vrei să împrumuți o carte, gratuit. Unde mergi?', var: ['to the library', 'to the bookshop', 'to the post office'], corect: 'to the library', bine: 'Yes! Cărți de împrumutat găsim la bibliotecă: the library.', rau: 'Cărțile se împrumută de la bibliotecă, the library. La bookshop le cumpărăm.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: a station este gara, de unde pleacă trenurile. Stația de autobuz este a bus stop.', s: { obiecte: [ob('a', '🚉', 'a station: gara', 200, 140, 90), ob('b', '🚏', 'a bus stop: stația', 424, 140, 90)] } },
  { c: 'B', q: { text: '🚌 Aștepți autobuzul. Unde ești?', var: ['at the bus stop', 'at the station', 'at the post office'], corect: 'at the bus stop', bine: 'Very good! Autobuzul îl așteptăm la stație: the bus stop.', rau: 'Autobuzul oprește la stația de autobuz: the bus stop. the station este gara, pentru trenuri.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: când un loc lipsește, spunem There isn’t: There isn’t a museum in my village. Iar la întrebare nu folosim it, ci there: Is there a museum?', s: { obiecte: [et('a', 'Is there a museum?', 312, 100, '#bfdbfe', 28), et('b', 'No, there isn’t.', 312, 200, '#bbf7d0', 28)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată harta orașului inventat Sunnytown. Pe o parte a străzii sunt școala, parcul, biblioteca și cinematograful. Pe partea cealaltă: spitalul, poșta, magazinul și gara.', s: { obiecte: HARTA, creta: [] } },
  { c: 'B', q: { text: 'Where’s the park?', rostit: 'Where’s the park? Uită-te pe hartă.', var: ['It’s next to the school.', 'It’s next to the station.', 'It’s opposite the cinema.'], corect: 'It’s next to the school.', bine: 'Well done! Parcul este chiar lângă școală.', rau: 'Pe hartă, parcul stă chiar lângă școală: It’s next to the school.' }, s: { obiecte: cu(HARTA, 'park', { lumina: true }) } },
  { c: 'B', q: { text: 'What’s opposite the library?', rostit: 'Ce se află vizavi de bibliotecă, de partea cealaltă a străzii?', var: ['the shop', 'the cinema', 'the hospital'], corect: 'the shop', bine: 'Very good! The shop is opposite the library.', rau: 'Vizavi de bibliotecă, peste stradă, este magazinul: the shop.' }, s: { obiecte: cu(HARTA, 'library', { lumina: true }) } },
  { c: 'B', q: { text: 'Is there a museum in Sunnytown?', rostit: 'Is there a museum in Sunnytown? Caută pe hartă.', var: ['No, there isn’t.', 'Yes, there is.'], corect: 'No, there isn’t.', bine: 'Yes! Pe hartă nu e niciun muzeu: No, there isn’t.', rau: 'Caută bine: pe hartă nu există muzeu. Răspundem: No, there isn’t.' }, s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Acum descrie orașul sau satul tău, după planul de pe tablă. Poți desena și o hartă mică.', s: { obiecte: [], creta: ['I live in a ___.', 'There is a ___.', 'There are ___.', 'There isn’t a ___.', 'My school is next to the ___.'], cretaY: 70 } },
  { c: 'C', poza: 'bucuros', t: 'I live in a town. There is a big park and there are three schools. There isn’t a museum, but there is a library. My school is opposite the library.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus ce este și ce lipsește din orașul tău și ai folosit opposite. Poți face și un afiș cu orașul tău pentru clasă.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre oraș și sat.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My town, my village', randuri: ['a city, a town, a village', 'a library: bibliotecă · a bookshop: librărie · a bus stop: stație', 'There is a park. There are two shops. There isn’t a museum.', 'Is there a cinema? Yes, there is. No, there isn’t.', 'next to: lângă · near: aproape de · opposite: vizavi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'A library: bibliotecă. A bookshop: librărie. A station: gară. A bus stop: stație de autobuz. Is there…? Yes, there is. No, there isn’t. Next to: lângă. Opposite: vizavi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('A bridge înseamnă...', 'Ce înseamnă a bridge?', 'un pod', ['un râu', 'o pădure']),
    b('A post office înseamnă...', 'Ce înseamnă a post office?', 'poșta', ['secția de poliție', 'gara']),
    b('Cinematograful se spune...', 'Cum spui în engleză: cinematograful?', 'a cinema', ['a museum', 'a playground']),
    // mediu
    e('Is there a park in your town? Este.', 'Is there a park in your town? Este. Ce răspunzi?', 'Yes, there is.', ['Yes, it is.', 'No, there isn’t.']),
    e('Librăria se spune...', 'Cum spui în engleză: librăria, unde cumpărăm cărți?', 'a bookshop', ['a library', 'a shop library']),
    e('Cum spui: Nu este un cinematograf în satul meu.', 'Cum spui în engleză: Nu este un cinematograf în satul meu.', 'There isn’t a cinema in my village.', ['There aren’t a cinema in my village.', 'It isn’t a cinema in my village.']),
    // de gândire
    e('Care propoziție e corectă?', null, 'There are two parks and there is a museum.', ['There is two parks and there are a museum.', 'There are two park and there is a museum.'], 'Două parcuri: There are two parks. Un muzeu: there is a museum.'),
    e('Aștepți trenul. Unde ești?', null, 'at the station', ['at the bus stop', 'at the library'], 'Trenurile pleacă din gară: the station.'),
  ];
}
