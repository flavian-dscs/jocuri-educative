// Limba modernă 1 (engleză), clasa a IV-a: Feluri de mâncare și obiceiuri în familie (soup, chicken, rice, salad, fish,
// potatoes, pancakes; breakfast, lunch, dinner; What do you have for lunch? I have soup and chicken.; On Sundays we have
// lunch with grandma.; obiceiuri: We eat together. We wash our hands before lunch.). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-mancare-obiceiuri', titlu: 'Food and family: mâncare și obiceiuri', icon: '🍲', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-mancare-obiceiuri'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['For breakfast I have bread and honey. For lunch we have soup and chicken. On Sundays grandma makes pancakes!', 'What do you have for lunch? I have soup and chicken', 'On Sundays we have dinner with grandpa', 'On Mondays we have lunch with grandma', 'On Sundays we have lunch with grandma', 'For breakfast I have eggs and milk', 'On Sundays grandma makes pancakes', 'On Saturdays my dad makes pizza!', 'What do you have for breakfast?', 'We eat together in the evening', 'We wash our hands before lunch', 'What do you have for dinner?', 'What do you have for lunch?', 'I have pancakes and milk', 'I have rice and chicken', 'I have soup and chicken', 'grandma makes pancakes', 'I have fish and chips', 'I have fish and salad', 'I have soup and fish', 'I have soup and rice', 'Where do you live?', 'pancakes and milk', 'What time is it?', 'Food and family', 'wash our hands', 'before lunch', 'on Sundays', 'breakfast', 'Very good', 'Well done', 'pancakes', 'potatoes', 'chicken', 'dinner', 'I have', 'Hello', 'lunch', 'salad', 'fish', 'milk', 'rice', 'soup', 'Yes'];
export const CAPITOLE = ['Pornim', 'Felurile de mâncare', 'Mesele zilei', 'Obiceiuri în familie', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const MANCARE = [
  ob('soup', '🍲', 'soup', 90, 100, 64), ob('chicken', '🍗', 'chicken', 237, 100, 64), ob('rice', '🍚', 'rice', 386, 100, 64), ob('salad', '🥗', 'salad', 534, 100, 64),
  ob('fish', '🐟', 'fish', 150, 250, 64), ob('potatoes', '🥔', 'potatoes', 312, 250, 64), ob('pancakes', '🥞', 'pancakes', 474, 250, 64),
];
const MESE = [ob('b', '🌅', 'breakfast', 120, 120, 80), ob('l', '☀️', 'lunch', 312, 120, 80), ob('d', '🌙', 'dinner', 504, 120, 80)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi vorbim despre mâncare și despre obiceiurile de la masă din familia noastră.', s: { obiecte: [ob('masa', '🍽️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Duminica mergem la bunica, iar ea face cea mai bună supă din lume!' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Supa se spune soup. Puiul gătit se spune chicken, iar orezul, rice.', s: { obiecte: MANCARE.slice(0, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Salata este salad. Peștele este fish. Cartofii sunt potatoes, iar clătitele sunt pancakes.', s: { obiecte: MANCARE } },
  { c: 'B', q: { text: '🥞 Pancakes înseamnă...', rostit: 'Ce înseamnă pancakes?', var: ['clătite', 'cartofi', 'ouă'], corect: 'clătite', bine: 'Very good! pancakes sunt clătitele.', rau: 'pancakes înseamnă clătite. Cartofii sunt potatoes.' }, s: { obiecte: [ob('pancakes', '🥞', '', 312, 150, 130)] } },
  { c: 'B', q: { text: '🍲 Supa se spune...', rostit: 'Cum spui în engleză: supa?', var: ['soup', 'salad', 'rice'], corect: 'soup', bine: 'Well done! Supa este soup.', rau: 'Supa este soup. salad este salata, iar rice este orezul.' }, s: { obiecte: [ob('soup', '🍲', '', 312, 150, 130)] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Avem trei mese pe zi. Micul dejun este breakfast, prânzul este lunch, iar cina este dinner.', s: { obiecte: MESE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să spunem ce mâncăm, folosim I have: For breakfast I have eggs and milk. La micul dejun mănânc ouă și beau lapte.', s: { obiecte: [ob('b', '🌅', 'breakfast', 130, 110, 70), ob('oua', '🥚🥛', '', 400, 110, 80)], creta: ['For breakfast', 'I have eggs and milk.'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: What do you have for lunch? Ce mănânci la prânz? Răspundem: I have soup and chicken.', s: { obiecte: [ob('l', '☀️', 'lunch', 130, 110, 70), ob('pranz', '🍲🍗', '', 400, 110, 80)], creta: ['What do you have for lunch?', 'I have soup and chicken.'], cretaY: 220 } },
  { c: 'B', q: { text: '🌙 Cina se spune...', rostit: 'Cum spui în engleză: cina, masa de seară?', var: ['dinner', 'lunch', 'breakfast'], corect: 'dinner', bine: 'Very good! Cina este dinner.', rau: 'Cina este dinner. lunch este prânzul, iar breakfast, micul dejun.' }, s: { obiecte: MESE, creta: [] } },
  { c: 'B', q: { text: '🥞🥛 What do you have for breakfast?', rostit: 'Dimineața mănânci clătite și bei lapte. What do you have for breakfast?', var: ['I have pancakes and milk.', 'I have soup and fish.', 'I have rice and chicken.'], corect: 'I have pancakes and milk.', bine: 'Well done! Clătite și lapte: pancakes and milk.', rau: 'Clătitele sunt pancakes, iar laptele este milk: I have pancakes and milk.' }, s: { obiecte: [ob('mic', '🥞🥛', '', 312, 150, 110)] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare familie are obiceiurile ei. Duminica se spune on Sundays: On Sundays we have lunch with grandma. Duminica luăm prânzul la bunica.', s: { obiecte: [ob('bunica', '👵', 'grandma', 200, 110, 90), ob('masa', '🍲', 'lunch', 424, 110, 90)], creta: ['On Sundays we have lunch', 'with grandma.'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Alte obiceiuri bune: We wash our hands before lunch. Ne spălăm pe mâini înainte de masă. We eat together in the evening. Seara mâncăm împreună.', s: { obiecte: [ob('maini', '🧼', '', 200, 110, 90), ob('impreuna', '👨‍👩‍👧', '', 424, 110, 90)], creta: ['We wash our hands before lunch.', 'We eat together in the evening.'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'La noi, sâmbăta tata face pizza: On Saturdays my dad makes pizza!' },
  { c: 'B', q: { text: 'We wash our hands before lunch. înseamnă...', rostit: 'Ce înseamnă: We wash our hands before lunch?', var: ['Ne spălăm pe mâini înainte de prânz.', 'Mâncăm împreună la prânz.', 'Spălăm vasele după prânz.'], corect: 'Ne spălăm pe mâini înainte de prânz.', bine: 'Very good! wash our hands: ne spălăm pe mâini.', rau: 'wash our hands înseamnă ne spălăm pe mâini, iar before lunch, înainte de prânz.' } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum povestește Lia: For breakfast I have bread and honey. For lunch we have soup and chicken. On Sundays grandma makes pancakes!', s: { obiecte: [ob('lia', '👧', 'Lia', 575, 40, 44)], creta: ['For breakfast I have bread and honey.', 'For lunch we have soup and chicken.', 'On Sundays grandma', 'makes pancakes!'], cretaY: 80 } },
  { c: 'B', q: { text: 'Ce face bunica Liei duminica?', var: ['clătite', 'supă', 'salată'], corect: 'clătite', bine: 'Yes! grandma makes pancakes: bunica face clătite.', rau: 'Lia spune: On Sundays grandma makes pancakes. pancakes sunt clătite.' } },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte felurile de mâncare, mesele zilei și cum povestim obiceiurile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Food and family', randuri: ['soup, chicken, rice, salad, fish, potatoes, pancakes', 'breakfast: micul dejun · lunch: prânzul · dinner: cina', 'What do you have for lunch? I have soup and chicken.', 'On Sundays we have lunch with grandma.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Breakfast: micul dejun. Lunch: prânzul. Dinner: cina. Soup: supă. Chicken: pui. Rice: orez. Fish: pește. Potatoes: cartofi. Pancakes: clătite. I have: mănânc, beau.' });
  return [
    e('Rice înseamnă...', 'Ce înseamnă rice?', 'orez', ['pește', 'supă']),
    e('Lunch înseamnă...', 'Ce înseamnă lunch?', 'prânzul', ['cina', 'micul dejun']),
    e('Cartofii se spune...', 'Cum spui în engleză: cartofii?', 'potatoes', ['pancakes', 'chicken']),
    e('🐟🥗 What do you have for dinner?', 'La cină mănânci pește și salată. What do you have for dinner?', 'I have fish and salad.', ['I have soup and rice.', 'I have fish and chips.']),
    e('Cum spui: Duminica luăm prânzul la bunica.', 'Cum spui în engleză: Duminica luăm prânzul la bunica.', 'On Sundays we have lunch with grandma.', ['On Sundays we have dinner with grandpa.', 'On Mondays we have lunch with grandma.']),
    e('Cum întrebi ce mănâncă cineva la micul dejun?', null, 'What do you have for breakfast?', ['What time is it?', 'Where do you live?']),
  ];
}
