// Limba modernă 1 (engleză), clasa a IV-a: Orașul și satul meu: clădiri și locuri (a town, a village; a school, a hospital,
// a shop, a station, a library, a museum, a park; a farm, a river, fields, a forest; There is a big park in my town.
// There are two shops.; The school is next to the park. The shop is near the station.). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-orasul-satul', titlu: 'My town, my village: clădiri și locuri', icon: '🏙️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-orasul-satul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['I live in a village. There is a school and a shop. There is a river and a big forest. My grandma’s farm is near the river', 'I live in a town. There is a big park and there is a library. My school is next to the park', 'The school is next to the park. The shop is near the station', 'There is a big park. There are two shops', 'My grandma’s farm is near the river', 'There are two shops in my village', 'The school is next to the park', 'The school is next to the shop', 'The shop is next to the school', 'There is a big park in my town', 'The shop is near the station', 'There are three schools', 'My town, my village', 'at the station', 'in a museum', 'a hospital', 'a library', 'a station', 'a village', 'on a farm', 'There are', 'Very good', 'Well done', 'a forest', 'a museum', 'a school', 'There is', 'a river', 'a farm', 'a park', 'a shop', 'fields', 'Hello', 'near', 'Yes'];
export const CAPITOLE = ['Pornim', 'Orașul', 'Satul', 'There is, there are', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const ORAS = [
  ob('school', '🏫', 'a school', 90, 100, 60), ob('hospital', '🏥', 'a hospital', 237, 100, 60), ob('shop', '🏪', 'a shop', 386, 100, 60), ob('park', '🌳', 'a park', 534, 100, 60),
  ob('station', '🚉', 'a station', 150, 250, 60), ob('library', '📚', 'a library', 312, 250, 60), ob('museum', '🏛️', 'a museum', 474, 250, 60),
];
const SAT = [ob('farm', '🐄', 'a farm', 90, 150, 70), ob('river', '🏞️', 'a river', 237, 150, 70), ob('fields', '🌾', 'fields', 386, 150, 70), ob('forest', '🌲', 'a forest', 534, 150, 70)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem o plimbare prin oraș și prin sat și învățăm cum se numesc clădirile și locurile, în engleză.', s: { obiecte: [ob('oras', '🏙️', 'a town', 200, 140, 110), ob('sat', '🏡', 'a village', 424, 140, 110)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu locuiesc într-un oraș, dar vara merg la bunici, la sat.' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Orașul are multe clădiri. Școala este a school. Spitalul este a hospital. Magazinul este a shop. Iar parcul este a park.', s: { obiecte: ORAS.slice(0, 4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Gara este a station. Biblioteca, de unde împrumutăm cărți, este a library. Muzeul este a museum.', s: { obiecte: ORAS } },
  { c: 'B', q: { text: '📚 A library înseamnă...', rostit: 'Ce înseamnă a library?', var: ['o bibliotecă', 'o librărie', 'un laborator'], corect: 'o bibliotecă', bine: 'Very good! a library este biblioteca, unde împrumutăm cărți.', rau: 'a library seamănă cu librăria, dar înseamnă bibliotecă: acolo împrumutăm cărți, nu le cumpărăm.' }, s: { obiecte: [ob('library', '📚', '', 312, 150, 130)] } },
  { c: 'B', q: { text: '🏥 Spitalul se spune...', rostit: 'Cum spui în engleză: spitalul?', var: ['a hospital', 'a station', 'a shop'], corect: 'a hospital', bine: 'Well done! Spitalul este a hospital.', rau: 'Spitalul este a hospital. a station este gara, iar a shop, magazinul.' }, s: { obiecte: [ob('hospital', '🏥', '', 312, 150, 130)] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Satul se spune a village. La sat găsim a farm, o fermă; a river, un râu; fields, câmpuri; și, adesea, a forest, o pădure.', s: { obiecte: SAT } },
  { c: 'B', q: { text: '🐄🐔 Unde găsești vaci și găini?', rostit: 'Unde găsești vaci și găini?', var: ['on a farm', 'in a museum', 'at the station'], corect: 'on a farm', bine: 'Very good! La fermă: on a farm.', rau: 'Vacile și găinile trăiesc la fermă: on a farm.' }, s: { obiecte: [ob('farm', '🐄🐔', '', 312, 150, 110)] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să spunem ce se află într-un loc, folosim There is pentru un singur lucru: There is a big park in my town. În orașul meu este un parc mare.', s: { obiecte: [ob('park', '🌳', 'a big park', 312, 110, 110)], creta: ['There is a big park in my town.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pentru mai multe lucruri: There are two shops in my village. În satul meu sunt două magazine.', s: { obiecte: [ob('s1', '🏪', '', 230, 110, 90), ob('s2', '🏪', '', 394, 110, 90)], creta: ['There are two shops in my village.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Spunem și unde se află un loc: The school is next to the park. Școala este lângă parc. The shop is near the station. Magazinul este aproape de gară.', s: { obiecte: [ob('school', '🏫', 'school', 150, 110, 80), ob('park', '🌳', 'park', 260, 110, 80), ob('shop', '🏪', 'shop', 400, 110, 80), ob('station', '🚉', 'station', 540, 110, 80)], creta: ['The school is next to the park.', 'The shop is near the station.'], cretaY: 230 } },
  { c: 'B', q: { text: 'There ... three schools in my town.', rostit: 'În orașul meu sunt trei școli. Alegi There is sau There are?', var: ['There are', 'There is'], corect: 'There are', bine: 'Yes! Școlile sunt mai multe, deci There are three schools.', rau: 'Sunt trei școli, mai multe, deci spunem There are three schools.' }, s: { obiecte: [ob('s', '🏫🏫🏫', '', 312, 150, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum își descrie Maria satul: I live in a village. There is a school and a shop. There is a river and a big forest. My grandma’s farm is near the river.', s: { obiecte: [ob('maria', '👧', 'Maria', 575, 45, 50)], creta: ['I live in a village.', 'There is a school and a shop.', 'There is a river and a big forest.', 'My grandma’s farm', 'is near the river.'], cretaY: 70 } },
  { c: 'B', q: { text: 'Ce se află aproape de râu, în satul Mariei?', var: ['ferma bunicii', 'școala', 'magazinul'], corect: 'ferma bunicii', bine: 'Well done! My grandma’s farm is near the river.', rau: 'Maria spune: My grandma’s farm is near the river. Ferma bunicii este aproape de râu.' } },
  { c: 'C', poza: 'bucuros', t: 'I live in a town. There is a big park and there is a library. My school is next to the park.' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte locurile din oraș și din sat și cum le descriem.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My town, my village', randuri: ['a school, a hospital, a shop, a park, a station, a library, a museum', 'a farm, a river, fields, a forest', 'There is a big park. There are two shops.', 'The school is next to the park. The shop is near the station.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'A library: bibliotecă. A station: gară. A hospital: spital. A shop: magazin. A river: râu. A forest: pădure. There is pentru un lucru, There are pentru mai multe. Next to: lângă. Near: aproape de.' });
  return [
    e('A station înseamnă...', 'Ce înseamnă a station?', 'o gară', ['un spital', 'un muzeu']),
    e('A river înseamnă...', 'Ce înseamnă a river?', 'un râu', ['o pădure', 'un câmp']),
    e('Muzeul se spune...', 'Cum spui în engleză: muzeul?', 'a museum', ['a library', 'a park']),
    e('There ... a big forest in my village.', 'Este o pădure mare. Alegi There is sau There are?', 'There is', ['There are']),
    e('Cum spui: Magazinul este lângă școală.', 'Cum spui în engleză: Magazinul este lângă școală.', 'The shop is next to the school.', ['The school is next to the shop.', 'The shop is near the station.']),
    e('Near înseamnă...', 'Ce înseamnă near?', 'aproape de', ['departe de', 'sub']),
  ];
}
