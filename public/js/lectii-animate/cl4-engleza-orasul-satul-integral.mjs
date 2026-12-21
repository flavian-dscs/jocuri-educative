// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): orașul și satul meu – toată lecția de la școală, spusă
// concis. Ce știm deja: There is / There are, next to, behind, in front of, between. Locurile din oraș: a city, a town,
// a village; a school, a hospital, a shop, a park, a station, a library, a museum, a cinema, a post office, a police
// station, a playground, a swimming pool, a bus stop; ce facem acolo (We read books at the library.). Locurile de la sat:
// a farm, a river, a bridge, fields, a forest, a hill, a lake, a church; descrierea: big, small, busy, quiet, old, new,
// beautiful. Ce este și ce lipsește: There is / There are, There isn’t / There aren’t any, Is there…? Are there any…?
// cu răspunsurile scurte. Unde se află: near, opposite, next to, between; Where’s the park? It’s next to the school.
// Capcane: library / bookshop, station / bus stop, There is + un lucru, Yes, there is (nu it is). Aplicăm: satul Mariei,
// harta orașului inventat Sunnytown și descrierea localității mele. Persoanele și orașul sunt inventate.
// Variantele De bază și Completă: cl4-engleza-orasul-satul(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-orasul-satul-integral', baza: 'cl4-engleza-orasul-satul', titlu: 'My town, my village: clădiri și locuri', icon: '🏙️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-orasul-satul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['I live in a town. It’s big and busy. There is a big park and there are three schools. There isn’t a museum, but there is a library. My school is opposite the library', 'I live in a village. It’s small and quiet. There is a school and a shop. There isn’t a cinema. There is a river and a big forest. My grandma’s farm is near the river', 'There is a big park in my town. There are two shops in my village', 'There is a park. There are two shops. There isn’t a cinema', 'My town is big and busy. My village is small and quiet', 'Is there a museum? Yes, there is. No, there isn’t', 'Yes, there is a river. No, there is not cinema', 'There are a river and there is two bridges', 'There is a river and there are two bridges', 'Is there a swimming pool in your village?', 'There are two parks and there is a museum', 'There are two schools and there is a park', 'There is a river and there is two bridges', 'There is two parks and there are a museum', 'There is two schools and there are a park', 'There are two park and there is a museum', 'There are two school and there is a park', 'It’s between the school and the library', 'It’s between the hospital and the shop', 'Is there a cinema in Maria’s village?', 'Is there a river? Is there a cinema?', 'It’s between the school and the park', 'There is a shop. There are two shops', 'My grandma’s farm is near the river', 'There aren’t a cinema in my village', 'The station is opposite the cinema', 'There isn’t a cinema in my village', 'Are there any shops in your town?', 'between the hospital and the shop', 'The library is opposite the shop', 'It isn’t a cinema in my village', 'Is there a park in your town?', 'My village is small and quiet', 'The shop is near the station', 'We read books at the library', 'We watch films at the cinema', 'My village is big and busy', 'There aren’t any big shops', 'It’s opposite the library', 'My village small is quiet', 'It’s next to the station', 'It’s opposite the cinema', 'Where’s the post office?', 'My town is big and busy', 'There are three schools', 'We buy food at the shop', 'It’s next to the park', 'Are there any shops?', 'There isn’t a cinema', 'There are two parks', 'Where’s the school?', 'at the post office', 'Is there a cinema?', 'to the post office', 'there is a museum', 'Where’s the park?', 'a police station', 'I live in a town', 'No, there aren’t', 'There aren’t any', 'a quiet village', 'a swimming pool', 'at the bus stop', 'at the hospital', 'No, there isn’t', 'small and quiet', 'to the bookshop', 'at the library', 'at the station', 'to the library', 'Yes, there are', 'a post office', 'at the cinema', 'at the museum', 'Yes, there is', 'a playground', 'big and busy', 'No, it isn’t', 'the hospital', 'at the shop', 'in a museum', 'in front of', 'the library', 'the station', 'There isn’t', 'a bookshop', 'a bus stop', 'a hospital', 'Yes, it is', 'a library', 'a station', 'a village', 'Are there', 'beautiful', 'on a farm', 'There are', 'Very good', 'Well done', 'a bridge', 'a church', 'a cinema', 'a forest', 'a museum', 'a school', 'bookshop', 'Is there', 'opposite', 'swimming', 'there is', 'There is', 'a river', 'between', 'library', 'next to', 'a city', 'a farm', 'a hill', 'a lake', 'a park', 'a shop', 'a town', 'behind', 'fields', 'Hello', 'quiet', 'there', 'under', 'busy', 'It’s', 'near', 'new', 'old', 'Yes', 'it'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Locurile din oraș', 'Locurile de la sat', 'Ce este și ce lipsește', 'Unde se află', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const ING = { cls: 'ingust' };
const ORAS = [
  ob('school', '🏫', 'a school', 90, 100, 56), ob('hospital', '🏥', 'a hospital', 237, 100, 56), ob('shop', '🏪', 'a shop', 386, 100, 56), ob('park', '🌳', 'a park', 534, 100, 56),
  ob('station', '🚉', 'a station', 150, 250, 56), ob('library', '📚', 'a library', 312, 250, 56), ob('museum', '🏛️', 'a museum', 474, 250, 56),
];
const NOI = [
  ob('cinema', '🎬', 'a cinema', 90, 100, 56), ob('post', '📮', 'a post office', 237, 100, 56, ING), ob('police', '🚓', 'a police station', 386, 100, 56, ING), ob('play', '🛝', 'a playground', 534, 100, 56, ING),
  ob('pool', '🏊', 'a swimming pool', 200, 250, 56, ING), ob('bus', '🚏', 'a bus stop', 424, 250, 56),
];
const SAT = [ob('farm', '🐄', 'a farm', 80, 150, 56), ob('river', '🏞️', 'a river', 196, 150, 56), ob('bridge', '🌉', 'a bridge', 312, 150, 56), ob('fields', '🌾', 'fields', 428, 150, 56), ob('forest', '🌲', 'a forest', 544, 150, 56)];
// harta orașului inventat Sunnytown: două rânduri de clădiri, cu strada la mijloc
const HARTA = [
  et('strada', '══════════ Main Street ══════════', 312, 180, '#e5e7eb', 18),
  ob('school', '🏫', 'school', 90, 100, 54), ob('park', '🌳', 'park', 220, 100, 54), ob('library', '📚', 'library', 390, 100, 54), ob('cinema', '🎬', 'cinema', 530, 100, 54),
  ob('hospital', '🏥', 'hospital', 90, 270, 54), ob('post', '📮', 'post office', 220, 270, 54), ob('shop', '🏪', 'shop', 390, 270, 54), ob('station', '🚉', 'station', 530, 270, 54),
];
const MARIA = ['I live in a village. It’s small and quiet.', 'There is a school and a shop.', 'There isn’t a cinema.', 'There is a river and a big forest.', 'My grandma’s farm is near the river.'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre oraș și sat: clădirile și locurile, ce facem acolo, cum spunem ce există și ce lipsește, unde se află fiecare loc și cum descriem localitatea noastră.', s: { obiecte: [ob('oras', '🏙️', '', 200, 140, 110), ob('sat', '🏡', '', 424, 140, 110)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu locuiesc la oraș, dar vara merg la bunici, la sat. Acolo e un râu și o pădure mare!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Din lecția despre cameră știi There is pentru un lucru și There are pentru mai multe. Și știi cuvintele care arată locul: next to, lângă; behind, în spatele; in front of, în fața; between, între.', s: { obiecte: [], creta: ['There is a lamp. There are two posters.', 'next to · behind', 'in front of · between'], cretaY: 100 } },
  { c: 'B', q: { text: 'Next to înseamnă...', rostit: 'Ce înseamnă next to?', var: ['lângă', 'sub', 'în spatele'], corect: 'lângă', bine: 'Very good! next to înseamnă lângă.', rau: 'next to înseamnă lângă. În spatele este behind, iar sub este under.' } },
  { c: 'B', q: { text: 'Between înseamnă...', rostit: 'Ce înseamnă between?', var: ['între', 'în fața', 'deasupra'], corect: 'între', bine: 'Well done! between înseamnă între, la mijloc.', rau: 'between înseamnă între. În fața se spune in front of.' } },

  // Locurile din oraș
  { cap: 2, c: 'B', poza: 'arata', t: 'Un oraș mare se spune a city, un oraș mai mic, a town, iar satul, a village. Spunem unde locuim așa: I live in a town. Locuiesc într-un oraș.', s: { obiecte: [ob('city', '🌆', 'a city', 130, 120, 90), ob('town', '🏙️', 'a town', 312, 120, 80), ob('village', '🏡', 'a village', 494, 120, 80)], creta: ['I live in a town.'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Orașul are multe clădiri. Școala este a school. Spitalul, a hospital. Magazinul, a shop. Parcul, a park.', s: { obiecte: ORAS.slice(0, 4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Gara, de unde pleacă trenurile, este a station. Biblioteca, de unde împrumutăm cărți, este a library. Muzeul este a museum.', s: { obiecte: ORAS } },
  { c: 'B', q: { text: '📚 A library înseamnă...', rostit: 'Ce înseamnă a library?', var: ['o bibliotecă', 'o librărie', 'un laborator'], corect: 'o bibliotecă', bine: 'Very good! a library este biblioteca, unde împrumutăm cărți.', rau: 'a library seamănă cu librăria, dar înseamnă bibliotecă: acolo împrumutăm cărți.' }, s: { obiecte: [ob('library', '📚', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Încă șase locuri: a cinema, cinematograful; a post office, poșta; a police station, secția de poliție; a playground, locul de joacă; a swimming pool, piscina; a bus stop, stația de autobuz.', s: { obiecte: NOI } },
  { c: 'B', poza: 'arata', t: 'Fiecare loc are rostul lui. We read books at the library. Citim cărți la bibliotecă. We buy food at the shop. Cumpărăm mâncare de la magazin. We watch films at the cinema. Vedem filme la cinematograf.', s: { obiecte: [ob('a', '📚', 'library', 130, 110, 70), ob('b', '🏪', 'shop', 312, 110, 70), ob('c', '🎬', 'cinema', 494, 110, 70)], creta: ['We read books at the library.', 'We buy food at the shop.', 'We watch films at the cinema.'], cretaY: 220 } },
  { c: 'B', q: { text: '🎬 Unde vezi un film?', rostit: 'Unde vezi un film?', var: ['at the cinema', 'at the hospital', 'at the post office'], corect: 'at the cinema', bine: 'Well done! Filmele le vedem la cinematograf: at the cinema.', rau: 'Filmele le vedem la cinematograf: at the cinema. La poștă trimitem scrisori.' }, s: { obiecte: NOI, creta: [] } },
  { c: 'B', q: { text: '🏊 A swimming pool înseamnă...', rostit: 'Ce înseamnă a swimming pool?', var: ['o piscină', 'un loc de joacă', 'o gară'], corect: 'o piscină', bine: 'Yes! swimming înseamnă înot, iar a swimming pool este piscina.', rau: 'a swimming pool este piscina. Locul de joacă este a playground.' } },

  // Locurile de la sat
  { cap: 3, c: 'B', poza: 'arata', t: 'La sat găsim: a farm, o fermă; a river, un râu; a bridge, un pod; fields, câmpuri; și a forest, o pădure.', s: { obiecte: SAT, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mai găsim a hill, un deal, și a lake, un lac. Și satul are clădiri: a school, a shop și a church, biserica.', s: { obiecte: [ob('hill', '⛰️', 'a hill', 130, 140, 80), ob('lake', '🏞️', 'a lake', 312, 140, 80), ob('church', '⛪', 'a church', 494, 140, 80)] } },
  { c: 'B', poza: 'arata', t: 'Cum sunt orașul și satul? My town is big and busy. Orașul meu e mare și aglomerat. My village is small and quiet. Satul meu e mic și liniștit. Mai spunem old, vechi; new, nou; și beautiful, frumos.', s: { obiecte: [ob('oras', '🏙️', 'big, busy', 200, 110, 90), ob('sat', '🏡', 'small, quiet', 424, 110, 90)], creta: ['old · new · beautiful'], cretaY: 260 } },
  { c: 'B', q: { text: '🐄🐔 Unde găsești vaci și găini?', rostit: 'Unde găsești vaci și găini?', var: ['on a farm', 'in a museum', 'at the station'], corect: 'on a farm', bine: 'Very good! La fermă: on a farm.', rau: 'Vacile și găinile trăiesc la fermă: on a farm.' }, s: { obiecte: [ob('farm', '🐄🐔', '', 312, 150, 110)], creta: [] } },
  { c: 'B', q: { text: 'Quiet înseamnă...', rostit: 'Ce înseamnă quiet?', var: ['liniștit', 'aglomerat', 'mare'], corect: 'liniștit', bine: 'Well done! a quiet village este un sat liniștit.', rau: 'quiet înseamnă liniștit. Aglomerat se spune busy.' } },
  { c: 'C', poza: 'bucuros', t: 'Satul bunicilor este small and quiet. Orașul meu este big and busy!' },

  // Ce este și ce lipsește
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce se află într-un loc spunem cu There is, pentru unul, și There are, pentru mai multe: There is a big park in my town. There are two shops in my village.', s: { obiecte: [ob('park', '🌳', '', 200, 100, 80), ob('s1', '🏪', '', 400, 100, 64), ob('s2', '🏪', '', 470, 100, 64)], creta: ['There is a big park in my town.', 'There are two shops in my village.'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Când ceva lipsește, spunem There isn’t: There isn’t a cinema in my village. La mai multe spunem There aren’t any: There aren’t any big shops. Nu sunt magazine mari.', s: { obiecte: [], creta: ['There isn’t a cinema.', 'There aren’t any big shops.'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Ca să întrebi, schimbi ordinea: Is there a cinema? Răspunzi: Yes, there is. sau No, there isn’t. Pentru mai multe: Are there any shops? Yes, there are. sau No, there aren’t.', s: { obiecte: [], creta: ['Is there a cinema?', 'Yes, there is. / No, there isn’t.', 'Are there any shops?', 'Yes, there are. / No, there aren’t.'], cretaY: 80 } },
  { c: 'B', q: { text: 'There ... three schools in my town.', rostit: 'În orașul meu sunt trei școli. Alegi There is sau There are?', var: ['There are', 'There is'], corect: 'There are', bine: 'Yes! Școlile sunt mai multe: There are three schools.', rau: 'Sunt trei școli, mai multe, deci spunem There are three schools.' }, s: { obiecte: [ob('s', '🏫🏫🏫', '', 312, 150, 80)], creta: [] } },
  { c: 'B', q: { text: 'Is there a swimming pool in your village? Nu este.', rostit: 'Is there a swimming pool in your village? Nu este. Ce răspunzi?', var: ['No, there isn’t.', 'No, it isn’t.', 'Yes, there is.'], corect: 'No, there isn’t.', bine: 'Very good! La Is there răspundem cu there: No, there isn’t.', rau: 'Întrebarea începe cu Is there, deci răspundem: No, there isn’t.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Are there any shops in your town? Da, sunt.', rostit: 'Are there any shops in your town? Da, sunt. Ce răspunzi?', var: ['Yes, there are.', 'Yes, there is.', 'No, there aren’t.'], corect: 'Yes, there are.', bine: 'Well done! Magazinele sunt mai multe: Yes, there are.', rau: 'Întrebarea este Are there, pentru mai multe, deci răspunzi: Yes, there are.' } },

  // Unde se află
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, unde se află locurile. Două cuvinte noi. near înseamnă aproape de: The shop is near the station. Iar opposite înseamnă vizavi, peste drum: The library is opposite the shop.', s: { obiecte: cu(HARTA, ['library', 'shop'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Iată harta orașului inventat Sunnytown. Ca să afli unde este un loc, întrebi: Where’s the park? Răspunzi cu It’s: It’s between the school and the library.', s: { obiecte: cu(HARTA, 'park', { lumina: true }) } },
  { c: 'B', q: { text: 'Where’s the school?', rostit: 'Where’s the school? Uită-te pe hartă.', var: ['It’s next to the park.', 'It’s next to the station.', 'It’s opposite the cinema.'], corect: 'It’s next to the park.', bine: 'Well done! Școala este chiar lângă parc.', rau: 'Pe hartă, școala stă chiar lângă parc: It’s next to the park.' }, s: { obiecte: cu(HARTA, 'school', { lumina: true }) } },
  { c: 'B', q: { text: 'What’s opposite the cinema?', rostit: 'Ce se află vizavi de cinematograf, peste stradă?', var: ['the station', 'the library', 'the hospital'], corect: 'the station', bine: 'Very good! The station is opposite the cinema.', rau: 'Peste stradă de cinematograf, jos, este gara: the station.' }, s: { obiecte: cu(HARTA, 'cinema', { lumina: true }) } },
  { c: 'B', q: { text: 'Where’s the post office?', rostit: 'Where’s the post office?', var: ['It’s between the hospital and the shop.', 'It’s between the school and the park.', 'It’s opposite the library.'], corect: 'It’s between the hospital and the shop.', bine: 'Yes! Poșta stă între spital și magazin.', rau: 'Poșta stă la mijloc, între spital și magazin: between the hospital and the shop.' }, s: { obiecte: cu(HARTA, 'post', { lumina: true }) } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Eu sunt un turist și te întreb despre satul bunicilor tăi: Is there a river? Is there a cinema?', s: { obiecte: [ob('turist', '🧳', '', 312, 140, 100)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Yes, there is a river. No, there is not cinema.' },
  { c: 'B', poza: 'arata', t: 'Bine început! Răspunsul scurt este mai simplu: Yes, there is. și No, there isn’t. Iar propoziția întreagă este: There isn’t a cinema.', s: { obiecte: [et('a', 'Yes, there is.', 200, 100, '#bbf7d0', 28), et('b', 'No, there isn’t.', 424, 100, '#bbf7d0', 28)], creta: ['There isn’t a cinema.'], cretaY: 200 } },
  { c: 'B', q: { text: '🏞️🌉🌉 Ce spui despre satul bunicilor?', rostit: 'În satul bunicilor sunt un râu și două poduri. Ce spui?', var: ['There is a river and there are two bridges.', 'There are a river and there is two bridges.', 'There is a river and there is two bridges.'], corect: 'There is a river and there are two bridges.', bine: 'Well done! Un râu: There is. Două poduri: There are.', rau: 'Pentru un râu spunem There is, iar pentru două poduri, There are.' }, s: { obiecte: [], creta: [] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: library seamănă cu librăria, dar înseamnă bibliotecă, unde împrumutăm cărți. Librăria, unde cumpărăm cărți, este a bookshop.', s: { obiecte: [et('a', '📚 a library = bibliotecă', 312, 100, '#bbf7d0', 28), et('b', '🛒 a bookshop = librărie', 312, 200, '#bfdbfe', 28)] } },
  { c: 'B', q: { text: 'Vrei să împrumuți o carte, gratuit. Unde mergi?', var: ['to the library', 'to the bookshop', 'to the post office'], corect: 'to the library', bine: 'Yes! Cărți de împrumutat găsim la bibliotecă: the library.', rau: 'Cărțile se împrumută de la bibliotecă, the library. La bookshop le cumpărăm.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: a station este gara, pentru trenuri. Stația de autobuz este a bus stop. Așteptăm autobuzul at the bus stop.', s: { obiecte: [ob('a', '🚉', 'a station: gara', 200, 140, 90), ob('b', '🚏', 'a bus stop: stația', 424, 140, 90)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: după There is vine un singur lucru, după There are, mai multe, cu S: There is a shop. There are two shops. Iar la Is there răspunzi cu there, nu cu it: Yes, there is.', s: { obiecte: [et('a', 'There is a shop.', 200, 110, '#bbf7d0', 26), et('b', 'There are two shops.', 424, 110, '#bbf7d0', 26), et('c', 'Yes, there is. ✔', 200, 220, '#bfdbfe', 26), et('d', 'Yes, it is.', 424, 220, '#fecaca', 26, { tai: true })] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['There are two parks and there is a museum.', 'There is two parks and there are a museum.', 'There are two park and there is a museum.'], corect: 'There are two parks and there is a museum.', bine: 'Very good! Două parcuri, cu S: There are two parks. Un muzeu: there is a museum.', rau: 'Pentru două parcuri spunem There are two parks, cu S. Pentru un muzeu, there is.' }, s: { obiecte: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ascultă cum își descrie Maria satul: I live in a village. It’s small and quiet. There is a school and a shop. There isn’t a cinema. There is a river and a big forest. My grandma’s farm is near the river.', s: { obiecte: [ob('maria', '👧', 'Maria', 575, 40, 44)], creta: MARIA, cretaY: 70 } },
  { c: 'B', q: { text: 'Is there a cinema in Maria’s village?', rostit: 'Is there a cinema in Maria’s village?', var: ['No, there isn’t.', 'Yes, there is.'], corect: 'No, there isn’t.', bine: 'Well done! Maria spune: There isn’t a cinema.', rau: 'Maria spune: There isn’t a cinema. Deci: No, there isn’t.' } },
  { c: 'B', q: { text: 'Ce se află aproape de râu, în satul Mariei?', var: ['ferma bunicii', 'școala', 'magazinul'], corect: 'ferma bunicii', bine: 'Very good! My grandma’s farm is near the river.', rau: 'Maria spune: My grandma’s farm is near the river. Ferma bunicii este aproape de râu.' } },
  { c: 'B', poza: 'arata', t: 'Acum descrie orașul sau satul tău, după planul de pe tablă. Poți desena și o hartă mică, cu săgeți și etichete în engleză.', s: { obiecte: [], creta: ['I live in a ___. It’s ___.', 'There is a ___. There are ___.', 'There isn’t a ___.', 'My school is next to the ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'I live in a town. It’s big and busy. There is a big park and there are three schools. There isn’t a museum, but there is a library. My school is opposite the library.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus cum este orașul tău, ce are și ce lipsește și unde se află școala. Poți face și un afiș cu localitatea ta pentru clasă.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['a city, a town, a village · I live in a town.', 'a school, a hospital, a shop, a park, a station, a library, a museum', 'a farm, a river, a bridge, fields, a forest', 'There is a park. There are two shops. There isn’t a cinema.', 'Is there a museum? Yes, there is. No, there isn’t.', 'near: aproape de · opposite: vizavi · next to: lângă', 'My town is big and busy. My village is small and quiet.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['a library: bibliotecă · a bookshop: librărie', 'a station: gară · a bus stop: stație de autobuz', 'a post office: poștă · a playground: loc de joacă', 'busy: aglomerat · quiet: liniștit'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Oraș mare: a city. Oraș: a town. Sat: a village. I live in a village.',
    'În oraș: a school, a hospital, a shop, a park, a station (gară), a library (bibliotecă), a museum, a cinema, a post office.',
    'La sat: a farm (fermă), a river (râu), a bridge (pod), fields (câmpuri), a forest (pădure), a hill (deal).',
    'There is a park. (un lucru) There are two shops. (mai multe, cu S)',
    'There isn’t a cinema. Is there a cinema? – Yes, there is. / No, there isn’t.',
    'Unde se află: next to (lângă), near (aproape de), opposite (vizavi), between (între). Where’s the park? – It’s next to the school.',
    'Descriem: My town is big and busy. My village is small and quiet.',
  ],
  cuvinte: [
    { cuvant: 'a library', sens: 'bibliotecă (librăria este a bookshop)' },
    { cuvant: 'a station', sens: 'gară (stația de autobuz este a bus stop)' },
    { cuvant: 'a post office', sens: 'poștă' },
    { cuvant: 'opposite', sens: 'vizavi, peste drum' },
    { cuvant: 'busy', sens: 'aglomerat' },
    { cuvant: 'quiet', sens: 'liniștit' },
  ],
  intrebari: [
    { q: 'Cum spui: În satul meu sunt două magazine?', r: 'There are two shops in my village.' },
    { q: 'Is there a museum in your village? (nu este)', r: 'No, there isn’t.' },
    { q: 'Ce înseamnă: The shop is opposite the school?', r: 'Magazinul este vizavi de școală.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'A library: bibliotecă. A bookshop: librărie. A station: gară. A bus stop: stație de autobuz. There is pentru un lucru, There are pentru mai multe. Is there…? Yes, there is. No, there isn’t. Near: aproape de. Opposite: vizavi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('A river înseamnă...', 'Ce înseamnă a river?', 'un râu', ['o pădure', 'un câmp']),
    e('A village înseamnă...', 'Ce înseamnă a village?', 'un sat', ['un oraș mare', 'o fermă']),
    e('Spitalul se spune...', 'Cum spui în engleză: spitalul?', 'a hospital', ['a station', 'a museum']),
    e('A bridge înseamnă...', 'Ce înseamnă a bridge?', 'un pod', ['un deal', 'un lac']),
    // mediu
    e('Near înseamnă...', 'Ce înseamnă near?', 'aproape de', ['departe de', 'sub']),
    e('There ... a big forest in my village.', 'Este o pădure mare. Alegi There is sau There are?', 'There is', ['There are'], 'O singură pădure: There is.'),
    e('Is there a park in your town? Este.', 'Is there a park in your town? Este. Ce răspunzi?', 'Yes, there is.', ['Yes, it is.', 'No, there isn’t.']),
    e('Unde cumpărăm mâncare?', null, 'at the shop', ['at the library', 'at the museum'], 'Mâncarea o cumpărăm de la magazin: at the shop.'),
    e('Cum spui: Nu este un cinematograf în satul meu.', 'Cum spui în engleză: Nu este un cinematograf în satul meu.', 'There isn’t a cinema in my village.', ['There aren’t a cinema in my village.', 'It isn’t a cinema in my village.']),
    // de gândire
    e('Librăria, unde cumperi cărți, se spune...', 'Cum spui în engleză: librăria, unde cumperi cărți?', 'a bookshop', ['a library', 'a post office'], 'A library este biblioteca. Librăria este a bookshop.'),
    e('Aștepți autobuzul. Unde ești?', null, 'at the bus stop', ['at the station', 'at the library'], 'Autobuzul îl așteptăm la stație: the bus stop. The station este gara.'),
    e('Care propoziție e corectă?', null, 'There are two schools and there is a park.', ['There is two schools and there are a park.', 'There are two school and there is a park.'], 'Două școli: There are two schools, cu S. Un parc: there is a park.'),
    e('Cum spui: Satul meu este mic și liniștit.', 'Cum spui în engleză: Satul meu este mic și liniștit.', 'My village is small and quiet.', ['My village is big and busy.', 'My village small is quiet.']),
  ];
}
