// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): feluri de mâncare și obiceiuri în familie — toată lecția de
// la școală, spusă concis. Ce știm deja: fructele (an apple, a banana), I like, ora (one o’clock), familia. Mâncarea: soup,
// meat, chicken, fish, rice, potatoes, pasta, salad, bread, cheese, eggs, pancakes, vegetables, fruit; pluralul (one egg,
// two eggs, potatoes). Băuturile: milk, juice, tea, water; I’m hungry. I’m thirsty. Can I have some water, please? Here
// you are. Mesele: breakfast, lunch, dinner; What do you have for lunch? I have soup and chicken.; We have lunch at one
// o’clock. Ce ne place: I like fish. I don’t like cheese. Do you like…? Yes, I do. No, I don’t. My favourite food is pasta.
// Obiceiuri: On Sundays we have lunch with grandma. We wash our hands. We set the table. Enjoy your meal! We eat together.
// Capcane: dinner = cina, I have și pentru băutură, On Sundays cu majusculă și S, I don’t like (nu I no like).
// Aplicăm: tabelul familiei lui Leo și tabelul familiei mele. Variantele De bază și Completă:
// cl4-engleza-mancare-obiceiuri(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-mancare-obiceiuri-integral', baza: 'cl4-engleza-mancare-obiceiuri', titlu: 'Food and family: mâncare și obiceiuri', icon: '🍲', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-mancare-obiceiuri'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['For breakfast we have cereal and milk. We have lunch at one o’clock: soup and fish. We have dinner at seven: pasta and salad. On Sundays we have lunch with grandma', 'For breakfast I have bread, cheese and tea. We have dinner at seven o’clock. I like fish, but I don’t like rice. On Sundays we have lunch with grandma!', 'I like fish. I don’t like cheese. Do you like fish? Yes, I do', 'On Sundays we have lunch with grandma. Enjoy your meal!', 'soup, meat, chicken, fish, rice, potatoes, pasta, salad', 'What do you have for lunch? I have soup and chicken', 'bread, cheese, eggs, pancakes, vegetables, fruit', 'On Sundays we have lunch with grandma', 'For breakfast I have eggs and milk', 'We have dinner at seven o’clock', 'Can I have some juice, please?', 'Can I have some water, please?', 'We have lunch at seven o’clock', 'On Saturdays we have pancakes', 'On Saturdays we have potatoes', 'We have dinner at one o’clock', 'What do they have for dinner?', 'On saturday we have pancakes', 'We have lunch at one o’clock', 'On Sundays we have pancakes', 'What do you have for lunch?', 'What’s your favourite food?', 'My favourite food is pasta', 'On sunday we have pancakes', 'I have soup and chicken', 'I’m hungry. I’m thirsty', 'milk, juice, tea, water', 'On Fridays we have fish', 'I have salad and juice', 'On Sundays we eat milk', 'Do you like pancakes?', 'I eat juice and salad', 'I have rice and fish', 'I have soup and fish', 'Here you are, juice', 'I don’t like cheese', 'I have soup and tea', 'lunch with grandma', 'Do you like fish?', 'I don’t like fish', 'I don’t like rice', 'I’m water, please', 'We wash our hands', 'Enjoy your meal!', 'I no like cheese', 'It’s one o’clock', 'We say thank you', 'We set the table', 'cereal and milk', 'I not like rice', 'pasta and salad', 'We eat together', 'at one o’clock', 'I no like fish', 'I no like rice', 'Good morning!', 'Here you are!', 'I help my mum', 'I like apples', 'set the table', 'soup and fish', 'Here you are', 'I don’t like', 'On Saturdays', 'Do you like', 'I have milk', 'I like fish', 'I’m thirsty', 'No, I don’t', 'Yes, I like', 'Can I have', 'I eat milk', 'I’m hungry', 'On Sundays', 'Thank you!', 'vegetables', 'an orange', 'breakfast', 'Very good', 'Well done', 'Yes, I do', 'a banana', 'an apple', 'No, I no', 'pancakes', 'potatoes', 'two eggs', 'chicken', 'grandma', 'grandpa', 'one egg', 'thirsty', 'cheese', 'dinner', 'Do you', 'hungry', 'I have', 'I like', 'Juice!', 'please', 'potato', 'Sunday', 'Water!', 'bread', 'don’t', 'fruit', 'Hello', 'juice', 'lunch', 'pasta', 'salad', 'water', 'eggs', 'fish', 'meat', 'milk', 'rice', 'soup', 'dad', 'mum', 'tea', 'Yes', 'at'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Feluri de mâncare', 'Băuturi', 'Mesele zilei', 'Ce ne place', 'Obiceiuri în familie', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const FELURI = [
  ob('soup', '🍲', 'soup', 90, 100, 60), ob('meat', '🥩', 'meat', 237, 100, 60), ob('chicken', '🍗', 'chicken', 386, 100, 60), ob('fish', '🐟', 'fish', 534, 100, 60),
  ob('rice', '🍚', 'rice', 90, 250, 60), ob('potatoes', '🥔', 'potatoes', 237, 250, 60), ob('pasta', '🍝', 'pasta', 386, 250, 60), ob('salad', '🥗', 'salad', 534, 250, 60),
];
const DIMINEATA = [ob('bread', '🍞', 'bread', 90, 120, 60), ob('cheese', '🧀', 'cheese', 237, 120, 60), ob('eggs', '🥚', 'eggs', 386, 120, 60), ob('pancakes', '🥞', 'pancakes', 534, 120, 60)];
const BAUTURI = [ob('milk', '🥛', 'milk', 90, 120, 64), ob('juice', '🧃', 'juice', 237, 120, 64), ob('tea', '🍵', 'tea', 386, 120, 64), ob('water', '💧', 'water', 534, 120, 64)];
const MESE = [ob('b', '🌅', 'breakfast', 120, 110, 76), ob('l', '☀️', 'lunch', 312, 110, 76), ob('d', '🌙', 'dinner', 504, 110, 76)];
// tabelul cu obiceiurile familiei lui Leo
const LEO = [
  et('t', 'Leo’s family', 312, 36, '#fde68a', 24),
  et('r1', '🌅 breakfast · 7:30 · cereal and milk', 312, 100, '#fffbea', 20), et('r2', '☀️ lunch · 1:00 · soup and fish', 312, 160, '#fffbea', 20),
  et('r3', '🌙 dinner · 7:00 · pasta and salad', 312, 220, '#fffbea', 20), et('r4', '🥞 Sundays: lunch with grandma', 312, 280, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre mâncare: felurile de mâncare, băuturile, mesele zilei, ce ne place și obiceiurile de la masă din familie.', s: { obiecte: [ob('masa', '🍽️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Duminica mergem la bunica, iar ea face cea mai bună supă din lume!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Fructele: an apple, un măr; a banana, o banană; an orange, o portocală. Și cum spui ce îți place: I like apples.', s: { obiecte: [ob('mar', '🍎', 'an apple', 140, 110, 76), ob('banana', '🍌', 'a banana', 312, 110, 76), ob('portocala', '🍊', 'an orange', 484, 110, 76)], creta: ['I like apples.'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Mai știi să spui ora: It’s one o’clock. Este ora unu. Și familia: mum, dad, grandma, grandpa. Le folosim pe toate azi.', s: { obiecte: [ob('ceas', '🕐', '1:00', 110, 110, 70), ob('mum', '👩', 'mum', 240, 110, 64), ob('dad', '👨', 'dad', 350, 110, 64), ob('gma', '👵', 'grandma', 460, 110, 64), ob('gpa', '👴', 'grandpa', 570, 110, 56)], creta: [] } },
  { c: 'B', q: { text: 'Grandma înseamnă...', rostit: 'Ce înseamnă grandma?', var: ['bunica', 'mama', 'sora'], corect: 'bunica', bine: 'Very good! grandma este bunica, iar grandpa, bunicul.', rau: 'grandma înseamnă bunica. Mama este mum.' } },

  // Feluri de mâncare
  { cap: 2, c: 'B', poza: 'arata', t: 'Supa este soup. Carnea este meat, iar carnea de pui, chicken. Peștele este fish.', s: { obiecte: FELURI.slice(0, 4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lângă ele punem orezul, rice; cartofii, potatoes; pastele, pasta; sau salata, salad.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Dimineața mâncăm adesea pâine, bread; brânză, cheese; ouă, eggs; sau clătite, pancakes.', s: { obiecte: DIMINEATA } },
  { c: 'B', poza: 'arata', t: 'Două cuvinte adună multe alimente: legumele sunt vegetables, iar fructele, fruit. E sănătos să mâncăm din amândouă în fiecare zi.', s: { obiecte: [ob('veg', '🥕🥦🍅', 'vegetables', 200, 140, 64), ob('fruit', '🍎🍌🍐', 'fruit', 424, 140, 64)] } },
  { c: 'C', poza: 'gandeste', t: 'De ce spunem eggs și potatoes, cu S la sfârșit?' },
  { c: 'B', poza: 'arata', t: 'Pentru că sunt mai multe. Ca la cele mai multe cuvinte, la plural adăugăm S: one egg, two eggs. La potato adăugăm E și S: potatoes.', s: { obiecte: [], creta: ['one egg → two eggs', 'one potato → two potatoes'], cretaY: 120 } },
  { c: 'B', q: { text: '🧀 Cheese înseamnă...', rostit: 'Ce înseamnă cheese?', var: ['brânză', 'pâine', 'ouă'], corect: 'brânză', bine: 'Well done! cheese este brânza. Pâinea este bread.', rau: 'cheese înseamnă brânză. Pâinea este bread, iar ouăle, eggs.' }, s: { obiecte: [ob('cheese', '🧀', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: '🐟 Peștele se spune...', rostit: 'Cum spui în engleză: peștele?', var: ['fish', 'meat', 'chicken'], corect: 'fish', bine: 'Very good! Peștele este fish.', rau: 'Peștele este fish. meat este carnea, iar chicken, carnea de pui.' }, s: { obiecte: [ob('fish', '🐟', '', 312, 150, 130)] } },

  // Băuturi
  { cap: 3, c: 'B', poza: 'arata', t: 'Și băuturile: laptele este milk, sucul este juice, ceaiul este tea, iar apa este water.', s: { obiecte: BAUTURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când ți-e foame, spui: I’m hungry. Când ți-e sete: I’m thirsty. Ca să ceri politicos: Can I have some water, please? Ți se răspunde: Here you are. Poftim. Iar tu spui: Thank you!', s: { obiecte: [ob('foame', '😋', 'hungry', 200, 80, 64), ob('sete', '🥤', 'thirsty', 424, 80, 64)], creta: ['Can I have some water, please?', 'Here you are.', 'Thank you!'], cretaY: 180 } },
  { c: 'B', q: { text: 'I’m thirsty. Ce îți trebuie?', rostit: 'I’m thirsty. Ce îți trebuie?', var: ['water', 'bread', 'cheese'], corect: 'water', bine: 'Very good! thirsty înseamnă însetat, deci vrei apă.', rau: 'I’m thirsty înseamnă mi-e sete. Îți trebuie apă: water.' } },
  { c: 'B', q: { text: '🧃 Cum ceri politicos suc?', rostit: 'Cum ceri politicos suc, în engleză?', var: ['Can I have some juice, please?', 'Juice!', 'Here you are, juice.'], corect: 'Can I have some juice, please?', bine: 'Well done! Cu please, cererea e politicoasă.', rau: 'Cerem politicos cu Can I have și please: Can I have some juice, please?' } },

  // Mesele zilei
  { cap: 4, c: 'B', poza: 'arata', t: 'Avem trei mese pe zi. Micul dejun este breakfast, prânzul este lunch, iar cina este dinner.', s: { obiecte: MESE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să spui ce mănânci sau ce bei, folosești I have: For breakfast I have eggs and milk. Întrebăm: What do you have for lunch? Răspundem: I have soup and chicken.', s: { obiecte: [], creta: ['For breakfast I have eggs and milk.', 'What do you have for lunch?', 'I have soup and chicken.'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Spunem și ora mesei, cu at: We have lunch at one o’clock. Luăm prânzul la ora unu. We have dinner at seven o’clock.', s: { obiecte: [ob('ceas', '🕐', '', 312, 90, 90)], creta: ['We have lunch at one o’clock.', 'We have dinner at seven o’clock.'], cretaY: 200 } },
  { c: 'B', q: { text: '🌙 Cina se spune...', rostit: 'Cum spui în engleză: cina, masa de seară?', var: ['dinner', 'lunch', 'breakfast'], corect: 'dinner', bine: 'Very good! Cina este dinner.', rau: 'Cina este dinner. lunch este prânzul, iar breakfast, micul dejun.' }, s: { obiecte: MESE, creta: [] } },
  { c: 'B', q: { text: '☀️🍲🐟 What do you have for lunch?', rostit: 'La prânz mănânci supă și pește. What do you have for lunch?', var: ['I have soup and fish.', 'I have soup and chicken.', 'I have rice and fish.'], corect: 'I have soup and fish.', bine: 'Well done! Supă și pește: soup and fish.', rau: 'Supa este soup, iar peștele, fish: I have soup and fish.' } },

  // Ce ne place
  { cap: 5, c: 'B', poza: 'arata', t: 'Ce ne place spunem cu I like: I like fish. Ce nu ne place, cu I don’t like: I don’t like cheese. Iar mâncarea preferată: My favourite food is pasta.', s: { obiecte: [ob('da', '👍', 'I like', 200, 90, 70), ob('nu', '👎', 'I don’t like', 424, 90, 70)], creta: ['I like fish.', 'I don’t like cheese.', 'My favourite food is pasta.'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: Do you like fish? Răspundem scurt: Yes, I do. sau No, I don’t. Și întrebăm: What’s your favourite food?', s: { obiecte: [], creta: ['Do you like fish?', 'Yes, I do. / No, I don’t.', 'What’s your favourite food?'], cretaY: 100 } },
  { c: 'C', poza: 'gandeste', t: 'I no like cheese.' },
  { c: 'B', poza: 'arata', t: 'Aproape! În engleză, nu-ul din fața verbului se spune don’t: I don’t like cheese. Nu îmi place brânza.', s: { obiecte: [et('rau', 'I no like cheese.', 312, 100, '#fecaca', 28, { tai: true }), et('bine', 'I don’t like cheese. ✔', 312, 200, '#bbf7d0', 28)], creta: [] } },
  { c: 'B', q: { text: '🥞 Do you like pancakes? Îți plac.', rostit: 'Do you like pancakes? Îți plac mult. Ce răspunzi?', var: ['Yes, I do.', 'No, I don’t.', 'Yes, I like.'], corect: 'Yes, I do.', bine: 'Very good! La Do you like răspundem scurt: Yes, I do.', rau: 'Întrebarea începe cu Do you, deci răspunsul scurt este Yes, I do.' }, s: { obiecte: [ob('pancakes', '🥞', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: 'Cum spui: Nu îmi place peștele.', rostit: 'Cum spui în engleză: Nu îmi place peștele.', var: ['I don’t like fish.', 'I no like fish.', 'I like fish.'], corect: 'I don’t like fish.', bine: 'Well done! Nu-ul este don’t.', rau: 'Spunem nu cu don’t: I don’t like fish.' } },

  // Obiceiuri în familie
  { cap: 6, c: 'B', poza: 'arata', t: 'Fiecare familie are obiceiurile ei. Ce facem regulat spunem cu ziua la plural: On Sundays we have lunch with grandma. Duminica luăm prânzul la bunica. On Fridays we have fish.', s: { obiecte: [ob('bunica', '👵', 'grandma', 200, 110, 90), ob('peste', '🐟', 'Fridays', 424, 110, 90)], creta: ['On Sundays we have lunch with grandma.'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Înainte de masă: We wash our hands. Ne spălăm pe mâini. We set the table. Punem masa. Când începem să mâncăm, spunem: Enjoy your meal! Poftă bună!', s: { obiecte: [ob('maini', '🧼', 'wash our hands', 120, 120, 70), ob('masa', '🍽️', 'set the table', 312, 120, 70), ob('pofta', '😋', 'Enjoy your meal!', 504, 120, 70)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La masă: We eat together. Mâncăm împreună. După masă: We say thank you. Mulțumim. I help my mum. O ajut pe mama.', s: { obiecte: [ob('impreuna', '👨‍👩‍👧', 'eat together', 200, 120, 90), ob('ajut', '🧽', 'help my mum', 424, 120, 90)] } },
  { c: 'B', q: { text: 'Cum spui Poftă bună! în engleză?', rostit: 'Cum spui în engleză: Poftă bună!', var: ['Enjoy your meal!', 'Good morning!', 'Here you are!'], corect: 'Enjoy your meal!', bine: 'Very good! Enjoy your meal! înseamnă Poftă bună!', rau: 'Poftă bună se spune Enjoy your meal! Here you are înseamnă poftim.' }, s: { obiecte: [ob('pofta', '😋', '', 312, 150, 130)] } },
  { c: 'B', q: { text: 'We set the table înseamnă...', rostit: 'Ce înseamnă We set the table?', var: ['Punem masa.', 'Strângem vasele.', 'Ne spălăm pe mâini.'], corect: 'Punem masa.', bine: 'Well done! set the table: punem masa.', rau: 'We set the table înseamnă punem masa. Pe mâini ne spălăm: We wash our hands.' } },
  { c: 'B', q: { text: 'On Sundays înseamnă...', rostit: 'Ce înseamnă On Sundays?', var: ['în fiecare duminică', 'doar duminica aceasta', 'în fiecare zi'], corect: 'în fiecare duminică', bine: 'Yes! S-ul de la sfârșit arată un obicei: în fiecare duminică.', rau: 'Sunday este duminica. Cu S, On Sundays înseamnă în fiecare duminică.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: dinner sună puțin ca dejun, dar înseamnă cina, masa de seară. Prânzul este lunch.', s: { obiecte: [et('d', '🌙 dinner = cina', 312, 100, '#bfdbfe', 32), et('l', '☀️ lunch = prânzul', 312, 200, '#fde68a', 32)], creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: în engleză folosim I have și pentru mâncare, și pentru băutură. Laptele nu-l mâncăm, deci nu spunem I eat milk. Spunem: I have milk.', s: { obiecte: [et('rau', 'I eat milk.', 312, 100, '#fecaca', 30, { tai: true }), et('bine', 'I have milk. ✔', 312, 200, '#bbf7d0', 30)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: zilele se scriu cu literă mare, iar pentru un obicei punem S: On Sundays, în fiecare duminică.', s: { obiecte: [et('bine', 'On Sundays ✔', 312, 100, '#bbf7d0', 32), et('rau', 'on sunday', 312, 200, '#fecaca', 32, { tai: true })] } },
  { c: 'B', q: { text: 'Dinner înseamnă...', rostit: 'Ce înseamnă dinner?', var: ['cina', 'prânzul', 'micul dejun'], corect: 'cina', bine: 'Yes! dinner este cina, masa de seară.', rau: 'dinner înseamnă cina, masa de seară. Prânzul este lunch.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: 'În fiecare sâmbătă mâncăm clătite.', rostit: 'Cum spui în engleză: În fiecare sâmbătă mâncăm clătite.', var: ['On Saturdays we have pancakes.', 'On saturday we have pancakes.', 'On Saturdays we have potatoes.'], corect: 'On Saturdays we have pancakes.', bine: 'Well done! Majusculă, S la sfârșitul zilei și clătitele: pancakes.', rau: 'Ziua are majusculă și S: On Saturdays. Clătitele sunt pancakes.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Leo a făcut un tabel cu obiceiurile familiei lui. Ascultă: For breakfast we have cereal and milk. We have lunch at one o’clock: soup and fish. We have dinner at seven: pasta and salad. On Sundays we have lunch with grandma.', s: { obiecte: LEO, creta: [] } },
  { c: 'B', q: { text: 'La ce oră ia familia lui Leo prânzul?', var: ['la ora unu', 'la ora șapte', 'la șapte și jumătate'], corect: 'la ora unu', bine: 'Very good! at one o’clock: la ora unu.', rau: 'Leo spune: We have lunch at one o’clock. Adică la ora unu.' }, s: { obiecte: cu(LEO, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'What do they have for dinner?', rostit: 'What do they have for dinner? Uită-te în tabel.', var: ['pasta and salad', 'soup and fish', 'cereal and milk'], corect: 'pasta and salad', bine: 'Well done! La cină mănâncă paste și salată.', rau: 'Pe rândul cu dinner scrie: pasta and salad.' }, s: { obiecte: cu(LEO, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face familia lui Leo duminica?', var: ['ia prânzul la bunica', 'mănâncă clătite', 'ia cina în oraș'], corect: 'ia prânzul la bunica', bine: 'Yes! On Sundays we have lunch with grandma.', rau: 'Pe ultimul rând scrie că duminica iau prânzul la bunica: lunch with grandma.' }, s: { obiecte: cu(LEO, 'r4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău. Fă un tabel pentru familia ta: ce mâncați, la ce oră, ce îți place și ce obicei frumos aveți. Apoi povestește după model.', s: { obiecte: [], creta: ['For breakfast I have ___.', 'We have lunch at ___ o’clock.', 'I like ___. I don’t like ___.', 'On ___s we ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'For breakfast I have bread, cheese and tea. We have dinner at seven o’clock. I like fish, but I don’t like rice. On Sundays we have lunch with grandma!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus ce mâncați, la ce oră, ce îți place și ce obicei aveți. Iar duminica, la bunica, poți spune: Enjoy your meal!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['soup, meat, chicken, fish, rice, potatoes, pasta, salad', 'bread, cheese, eggs, pancakes, vegetables, fruit', 'milk, juice, tea, water · I’m hungry. I’m thirsty.', 'breakfast: micul dejun · lunch: prânzul · dinner: cina', 'What do you have for lunch? I have soup and chicken.', 'I like fish. I don’t like cheese. Do you like fish? Yes, I do.', 'On Sundays we have lunch with grandma. Enjoy your meal!'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['meat: carne · bread: pâine · cheese: brânză', 'hungry: flămând · thirsty: însetat', 'set the table: a pune masa', 'Can I have some water, please? Here you are.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Mâncarea: soup (supă), meat (carne), chicken (pui), fish (pește), rice (orez), potatoes (cartofi), pasta (paste), salad (salată), bread (pâine), cheese (brânză), eggs (ouă), pancakes (clătite).',
    'Băuturile: milk (lapte), juice (suc), tea (ceai), water (apă). I’m hungry = mi-e foame. I’m thirsty = mi-e sete.',
    'Mesele zilei: breakfast (micul dejun), lunch (prânzul), dinner (cina). We have lunch at one o’clock.',
    'What do you have for lunch? – I have soup and chicken. (I have = mănânc sau beau)',
    'I like fish. I don’t like cheese. Do you like fish? – Yes, I do. / No, I don’t.',
    'Obiceiuri: On Sundays we have lunch with grandma. We wash our hands. We set the table.',
    'Politicos: Can I have some water, please? – Here you are. Înainte de masă: Enjoy your meal! (Poftă bună!)',
  ],
  cuvinte: [
    { cuvant: 'vegetables / fruit', sens: 'legume / fructe' },
    { cuvant: 'hungry / thirsty', sens: 'flămând / însetat' },
    { cuvant: 'breakfast, lunch, dinner', sens: 'micul dejun, prânzul, cina' },
    { cuvant: 'set the table', sens: 'a pune masa' },
    { cuvant: 'Enjoy your meal!', sens: 'Poftă bună!' },
    { cuvant: 'favourite', sens: 'preferat' },
  ],
  intrebari: [
    { q: 'Ce înseamnă dinner?', r: 'Cina, masa de seară.' },
    { q: 'Răspunde: What do you have for breakfast?', r: 'De exemplu: I have bread and milk.' },
    { q: 'Cum spui: Nu îmi place brânza.', r: 'I don’t like cheese.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Breakfast: micul dejun. Lunch: prânzul. Dinner: cina. I have: mănânc sau beau. I don’t like: nu îmi place. On Sundays: în fiecare duminică. Enjoy your meal: poftă bună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Rice înseamnă...', 'Ce înseamnă rice?', 'orez', ['pește', 'supă'], 'Rice este orezul, boabele albe.'),
    e('Bread înseamnă...', 'Ce înseamnă bread?', 'pâine', ['brânză', 'unt'], 'Bread este pâinea.'),
    e('Ceaiul se spune...', 'Cum spui în engleză: ceaiul?', 'tea', ['juice', 'water'], 'Tea: ceai. Juice: suc. Water: apă.'),
    e('Lunch înseamnă...', 'Ce înseamnă lunch?', 'prânzul', ['cina', 'micul dejun']),
    // mediu
    e('I’m hungry înseamnă...', 'Ce înseamnă I’m hungry?', 'Mi-e foame.', ['Mi-e sete.', 'Mi-e frig.'], 'Hungry: flămând. Thirsty: însetat.'),
    e('🥗🧃 What do you have for lunch?', 'La prânz mănânci salată și bei suc. What do you have for lunch?', 'I have salad and juice.', ['I have soup and tea.', 'I eat juice and salad.']),
    e('Do you like fish? Nu-ți place.', 'Do you like fish? Nu-ți place peștele. Ce răspunzi?', 'No, I don’t.', ['Yes, I do.', 'No, I no.'], 'La Do you like răspundem: Yes, I do. sau No, I don’t.'),
    e('Poftă bună! se spune...', 'Cum spui în engleză: Poftă bună!', 'Enjoy your meal!', ['Thank you!', 'Here you are!']),
    e('Cum ceri politicos apă?', null, 'Can I have some water, please?', ['Water!', 'I’m water, please.'], 'Cerem cu Can I have și please.'),
    // de gândire
    e('Cum spui: Luăm prânzul la ora unu.', 'Cum spui în engleză: Luăm prânzul la ora unu.', 'We have lunch at one o’clock.', ['We have dinner at one o’clock.', 'We have lunch at seven o’clock.']),
    e('Care propoziție e corectă?', null, 'On Sundays we have pancakes.', ['On sunday we have pancakes.', 'On Sundays we eat milk.'], 'Ziua cu majusculă și S pentru obicei. Laptele îl bem, deci spunem I have milk.'),
    e('Care propoziție e corectă?', null, 'I don’t like rice.', ['I no like rice.', 'I not like rice.'], 'Nu-ul din fața verbului este don’t.'),
    e('Dinner este masa de...', 'Când luăm masa numită dinner?', 'seară', ['prânz', 'dimineață'], 'Dinner este cina. Prânzul este lunch, iar micul dejun, breakfast.'),
  ];
}
