// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: feluri de mâncare și obiceiuri în familie – mâncăruri (soup,
// chicken, rice, salad, fish, potatoes, pancakes, vegetables, fruit) și băuturi (milk, juice, tea, water); breakfast, lunch,
// dinner; What do you have for lunch? I have soup and chicken.; We have lunch at one o’clock.; obiceiurile familiei (On
// Sundays we have lunch with grandma. We set the table. Enjoy your meal!); capcanele: dinner este cina, I have pentru
// mâncare și băutură, On Sundays cu majusculă și S; aplicăm: obiceiurile familiei lui Leo și ale familiei mele. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-mancare-obiceiuri-complet', baza: 'cl4-engleza-mancare-obiceiuri', titlu: 'Food and family: mâncare și obiceiuri', icon: '🍲', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-mancare-obiceiuri'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['For breakfast we have cereal and milk. We have lunch at one o’clock: soup and fish. We have dinner at seven. On Sundays we have lunch with grandma', 'For breakfast I have bread, honey and tea. We have dinner at seven o’clock. On Sundays we have lunch with grandma. She makes soup and pancakes!', 'On Sundays we have lunch with grandma. Enjoy your meal!', 'What do you have for lunch? I have soup and chicken', 'For breakfast I eat pancakes and I eat milk', 'For breakfast I have pancakes and milk', 'On Sundays we have lunch with grandma', 'For breakfast I have eggs and milk', 'We have breakfast at seven o’clock', 'We have dinner at seven o’clock', 'We have lunch at seven o’clock', 'On Saturdays we have pancakes', 'On Saturdays we have potatoes', 'We have dinner at one o’clock', 'What do they have for dinner?', 'On saturday we have pancakes', 'We have lunch at one o’clock', 'On Sundays we have pancakes', 'Sundays: lunch with grandma', 'What do you have for lunch?', 'On sunday we have pancakes', 'On Fridays we have pizza', 'I have soup and chicken', 'I have salad and juice', 'On Sundays we eat milk', 'I eat juice and salad', 'I have rice and fish', 'I have soup and fish', 'I have soup and tea', 'We wash our hands', 'Enjoy your meal!', 'We set the table', 'cereal and milk', 'Food and family', 'How much is it?', 'pasta and salad', 'Thank you, mum!', 'at one o’clock', 'Good morning!', 'Here you are!', 'soup and fish', 'I have salad', 'On Saturdays', 'Good night!', 'I have tea', 'On Sundays', 'Thank you!', 'vegetables', 'breakfast', 'Very good', 'Well done', 'Goodbye!', 'pancakes', 'potatoes', 'chicken', 'dinner', 'I have', 'fruit', 'Hello', 'juice', 'lunch', 'salad', 'water', 'fish', 'milk', 'rice', 'soup', 'tea', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 26, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const MANCARE = [
  ob('soup', '🍲', 'soup', 90, 100, 60), ob('chicken', '🍗', 'chicken', 237, 100, 60), ob('rice', '🍚', 'rice', 386, 100, 60), ob('salad', '🥗', 'salad', 534, 100, 60),
  ob('fish', '🐟', 'fish', 150, 250, 60), ob('potatoes', '🥔', 'potatoes', 312, 250, 60), ob('pancakes', '🥞', 'pancakes', 474, 250, 60),
];
const BAUTURI = [ob('milk', '🥛', 'milk', 90, 140, 64), ob('juice', '🧃', 'juice', 237, 140, 64), ob('tea', '🍵', 'tea', 386, 140, 64), ob('water', '💧', 'water', 534, 140, 64)];
const MESE = [ob('b', '🌅', 'breakfast', 120, 110, 76), ob('l', '☀️', 'lunch', 312, 110, 76), ob('d', '🌙', 'dinner', 504, 110, 76)];
// tabelul cu obiceiurile familiei lui Leo
const LEO = [
  et('t', 'Leo’s family', 312, 36, '#fde68a', 24),
  et('r1', '🌅 breakfast · 7:30 · cereal and milk', 312, 100, '#fffbea', 20), et('r2', '☀️ lunch · 1:00 · soup and fish', 312, 160, '#fffbea', 20),
  et('r3', '🌙 dinner · 7:00 · pasta and salad', 312, 220, '#fffbea', 20), et('r4', '🥞 Sundays: lunch with grandma', 312, 280, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre mâncare și obiceiurile de la masă. Învățăm felurile de mâncare, băuturile, mesele zilei și povestim ce obiceiuri are familia noastră.', s: { obiecte: [ob('masa', '🍽️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Duminica mergem la bunica, iar ea face cea mai bună supă din lume!' },
  { c: 'B', poza: 'arata', t: 'Ce obicei frumos! La sfârșitul lecției îl vei putea povesti în engleză.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Supa este soup, puiul gătit este chicken, orezul este rice, iar salata, salad. Peștele este fish, cartofii sunt potatoes, iar clătitele, pancakes.', s: { obiecte: MANCARE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Legumele se spun vegetables, iar fructele, fruit. Medicii spun că e bine să mâncăm în fiecare zi și legume, și fructe.', s: { obiecte: [ob('veg', '🥕🥦🍅', 'vegetables', 200, 140, 64), ob('fruit', '🍎🍌🍐', 'fruit', 424, 140, 64)] } },
  { c: 'B', poza: 'arata', t: 'Și băuturile: laptele este milk, sucul este juice, ceaiul este tea, iar apa este water.', s: { obiecte: BAUTURI } },
  { c: 'B', q: { text: '🧃 Juice înseamnă...', rostit: 'Ce înseamnă juice?', var: ['suc', 'ceai', 'lapte'], corect: 'suc', bine: 'Very good! juice este sucul.', rau: 'juice înseamnă suc. Ceaiul este tea, iar laptele, milk.' }, s: { obiecte: [ob('juice', '🧃', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Avem trei mese pe zi: micul dejun, breakfast; prânzul, lunch; și cina, dinner.', s: { obiecte: MESE } },
  { c: 'B', poza: 'arata', t: 'Ca să spunem ce mâncăm sau ce bem, folosim I have: For breakfast I have eggs and milk. Întrebăm: What do you have for lunch? Răspundem: I have soup and chicken.', s: { obiecte: [], creta: ['For breakfast I have eggs and milk.', 'What do you have for lunch?', 'I have soup and chicken.'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Spunem și ora mesei: We have lunch at one o’clock. Luăm prânzul la ora unu. We have dinner at seven o’clock.', s: { obiecte: [ob('ceas', '🕐', '', 312, 100, 90)], creta: ['We have lunch at one o’clock.', 'We have dinner at seven o’clock.'], cretaY: 210 } },
  { c: 'B', q: { text: '☀️🍲🐟 What do you have for lunch?', rostit: 'La prânz mănânci supă și pește. What do you have for lunch?', var: ['I have soup and fish.', 'I have soup and chicken.', 'I have rice and fish.'], corect: 'I have soup and fish.', bine: 'Well done! Supă și pește: soup and fish.', rau: 'Supa este soup, iar peștele, fish: I have soup and fish.' } },
  { c: 'B', poza: 'arata', t: 'Acum obiceiurile. Ce facem regulat spunem cu ziua la plural: On Sundays we have lunch with grandma. On Fridays we have pizza.', s: { obiecte: [ob('bunica', '👵', 'grandma', 200, 110, 90), ob('pizza', '🍕', 'Fridays', 424, 110, 90)], creta: ['On Sundays we have lunch with grandma.'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Alte obiceiuri bune: We wash our hands. Ne spălăm pe mâini. We set the table. Punem masa. Iar înainte să mâncăm, spunem: Enjoy your meal! Poftă bună!', s: { obiecte: [ob('maini', '🧼', 'wash our hands', 120, 120, 70), ob('masa', '🍽️', 'set the table', 312, 120, 70), ob('pofta', '😋', 'Enjoy your meal!', 504, 120, 70)], creta: [] } },
  { c: 'B', q: { text: 'Cum spui Poftă bună! în engleză?', rostit: 'Cum spui în engleză: Poftă bună!', var: ['Enjoy your meal!', 'Good morning!', 'Here you are!'], corect: 'Enjoy your meal!', bine: 'Very good! Enjoy your meal! înseamnă Poftă bună!', rau: 'Poftă bună se spune Enjoy your meal!' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu povestești, {nume}. Spune-mi ce mănânci la micul dejun. Pe tablă ai niște idei.', s: { obiecte: [ob('i1', '🥚', 'eggs', 90, 130, 60), ob('i2', '🍞', 'bread', 237, 130, 60), ob('i3', '🥞', 'pancakes', 386, 130, 60), ob('i4', '🥛', 'milk', 534, 130, 60)] } },
  { c: 'C', poza: 'gandeste', t: 'For breakfast I eat pancakes and I eat milk.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Laptele nu-l mâncăm, îl bem. Ca să fie simplu, în engleză folosim I have și pentru mâncare, și pentru băutură: For breakfast I have pancakes and milk.', s: { obiecte: [et('rau', 'I eat milk', 312, 100, '#fecaca', 30, { tai: true }), et('bine', 'I have pancakes and milk ✔', 312, 200, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: '🌙 Ce spui despre cina de acasă?', rostit: 'Seara, acasă, mănânci cartofi și pește la ora șapte. Ce spui?', var: ['We have dinner at seven o’clock.', 'We have breakfast at seven o’clock.', 'We have lunch at one o’clock.'], corect: 'We have dinner at seven o’clock.', bine: 'Well done! Masa de seară este dinner.', rau: 'Masa de seară este dinner: We have dinner at seven o’clock.' } },
  { c: 'B', q: { text: 'Mama a pus pe masă supa. Ce spui înainte să mănânci?', var: ['Enjoy your meal!', 'Goodbye!', 'How much is it?'], corect: 'Enjoy your meal!', bine: 'Very good! Și, după masă, spui: Thank you, mum!', rau: 'Înainte de masă spunem Enjoy your meal!, adică Poftă bună!' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: dinner sună puțin ca dejun, dar înseamnă cina, masa de seară. Prânzul este lunch.', s: { obiecte: [et('d', '🌙 dinner = cina', 312, 100, '#bfdbfe', 32), et('l', '☀️ lunch = prânzul', 312, 200, '#fde68a', 32)] } },
  { c: 'B', q: { text: 'Dinner înseamnă...', rostit: 'Ce înseamnă dinner?', var: ['cina', 'prânzul', 'micul dejun'], corect: 'cina', bine: 'Yes! dinner este cina, masa de seară.', rau: 'dinner înseamnă cina, masa de seară. Prânzul este lunch.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană o știi deja: I have merge și cu mâncare, și cu băutură. I have tea. Beau ceai. I have salad. Mănânc salată.', s: { obiecte: [ob('tea', '🍵', 'I have tea.', 200, 140, 90), ob('salad', '🥗', 'I have salad.', 424, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zilele săptămânii se scriu cu literă mare, iar când e un obicei, punem S: On Sundays, adică în fiecare duminică.', s: { obiecte: [et('bine', 'On Sundays ✔', 312, 100, '#bbf7d0', 32), et('rau', 'on sunday', 312, 200, '#fecaca', 32, { tai: true })] } },
  { c: 'B', q: { text: 'În fiecare sâmbătă mâncăm clătite.', rostit: 'Cum spui în engleză: În fiecare sâmbătă mâncăm clătite.', var: ['On Saturdays we have pancakes.', 'On saturday we have pancakes.', 'On Saturdays we have potatoes.'], corect: 'On Saturdays we have pancakes.', bine: 'Well done! Majusculă, S la sfârșitul zilei și clătitele: pancakes.', rau: 'Ziua are majusculă și S: On Saturdays. Clătitele sunt pancakes.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Leo a făcut un tabel cu obiceiurile familiei lui. Ascultă: For breakfast we have cereal and milk. We have lunch at one o’clock: soup and fish. We have dinner at seven. On Sundays we have lunch with grandma.', s: { obiecte: LEO, creta: [] } },
  { c: 'B', q: { text: 'La ce oră ia familia lui Leo prânzul?', var: ['la ora unu', 'la ora șapte', 'la șapte și jumătate'], corect: 'la ora unu', bine: 'Very good! at one o’clock: la ora unu.', rau: 'Leo spune: We have lunch at one o’clock. Adică la ora unu.' }, s: { obiecte: cu(LEO, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'What do they have for dinner?', rostit: 'What do they have for dinner? Uită-te în tabel.', var: ['pasta and salad', 'soup and fish', 'cereal and milk'], corect: 'pasta and salad', bine: 'Well done! La cină mănâncă paste și salată.', rau: 'Pe rândul cu dinner scrie: pasta and salad.' }, s: { obiecte: cu(LEO, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face familia lui Leo duminica?', var: ['ia prânzul la bunica', 'mănâncă pizza', 'ia cina la restaurant'], corect: 'ia prânzul la bunica', bine: 'Yes! On Sundays we have lunch with grandma.', rau: 'Pe ultimul rând scrie: Sundays: lunch with grandma. Adică iau prânzul la bunica.' }, s: { obiecte: cu(LEO, 'r4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum fă și tu un tabel pentru familia ta: ce mâncați, la ce oră și ce obicei frumos aveți. Apoi povestește după model.', s: { obiecte: [], creta: ['For breakfast I have ___.', 'We have lunch at ___ o’clock.', 'We have ___ for dinner.', 'On ___s we ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'For breakfast I have bread, honey and tea. We have dinner at seven o’clock. On Sundays we have lunch with grandma. She makes soup and pancakes!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus ce mâncați, la ce oră și ce obicei aveți. Iar duminica, la bunica, poți spune și tu: Enjoy your meal!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre mâncare și obiceiuri.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Food and family', randuri: ['soup, chicken, rice, fish, potatoes, pancakes, vegetables, fruit', 'milk, juice, tea, water', 'breakfast · lunch · dinner: cina', 'What do you have for lunch? I have soup and chicken.', 'On Sundays we have lunch with grandma. Enjoy your meal!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Breakfast: micul dejun. Lunch: prânzul. Dinner: cina. I have: mănânc sau beau. On Sundays: în fiecare duminică. Enjoy your meal: poftă bună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Vegetables înseamnă...', 'Ce înseamnă vegetables?', 'legume', ['fructe', 'băuturi']),
    b('Ceaiul se spune...', 'Cum spui în engleză: ceaiul?', 'tea', ['juice', 'water']),
    b('Chicken înseamnă...', 'Ce înseamnă chicken, la masă?', 'carne de pui', ['pește', 'orez']),
    // mediu
    e('Cum spui: Luăm prânzul la ora unu.', 'Cum spui în engleză: Luăm prânzul la ora unu.', 'We have lunch at one o’clock.', ['We have dinner at one o’clock.', 'We have lunch at seven o’clock.']),
    e('🥗🧃 What do you have for lunch?', 'La prânz mănânci salată și bei suc. What do you have for lunch?', 'I have salad and juice.', ['I have soup and tea.', 'I eat juice and salad.']),
    e('Poftă bună! se spune...', 'Cum spui în engleză: Poftă bună!', 'Enjoy your meal!', ['Thank you!', 'Good night!']),
    // de gândire
    e('Care propoziție e corectă?', null, 'On Sundays we have pancakes.', ['On sunday we have pancakes.', 'On Sundays we eat milk.'], 'Ziua cu majusculă și S pentru obicei. Laptele îl bem, deci spunem I have milk.'),
    e('Dinner este masa de...', 'Când luăm masa numită dinner?', 'seară', ['prânz', 'dimineață'], 'Dinner este cina. Prânzul este lunch, iar micul dejun, breakfast.'),
  ];
}
