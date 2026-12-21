// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): descriem camera mea — toată lecția de la școală, spusă
// concis. Ce știm deja: bedroom, culorile (red, blue, green, yellow, orange, pink, purple, brown, black, white).
// Obiectele: bed, desk, chair, lamp, wardrobe, shelf, door, window, wall, toy box, carpet, curtains, armchair, poster;
// a și an (an armchair). Culori și mărime: My bed is blue. What colour is your desk? It’s brown. big, small, new, old;
// cuvântul care descrie stă înaintea obiectului (a blue bed, a big wardrobe). Unde se află: on, in, under, next to,
// behind, in front of, between; Where’s the lamp? It’s on the desk. Un lucru sau mai multe: S la plural, The book is /
// The books are, It’s și They’re, There is / There are în camera mea. Capcane: culoarea înaintea obiectului, on sau in,
// an orange chair. Aplicăm: camera lui Leo, desenul sau colajul camerei mele (adevărate sau visate) și descrierea lui.
// Variantele De bază și Completă: cl4-engleza-camera-mea(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-camera-mea-integral', baza: 'cl4-engleza-camera-mea', titlu: 'My room: obiecte, culori, unde se află', icon: '🛏️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-camera-mea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['This is my room. My bed is purple. The big wardrobe is next to the door. There are two posters on the wall. My cat is on the bed and my toys are in the toy box!', 'This is my room. My bed is green. There is a big window. The desk is next to the window. My books are on the shelf and my ball is under the bed', 'Where’s the ball? It’s in the box. Where are the books? They’re on the shelf', 'red, blue, green, yellow, orange, pink, purple, brown, black, white', 'The book is on the shelf. The books are on the shelf', 'The chair is between the lamp and the wardrobe', 'Where are the books? They’re on the shelf', 'It’s between the lamp and the wardrobe', 'My room is small. My wardrobe is big', 'The cat is in front of the window', 'There are two posters on the wall', 'Where’s the ball? It’s in the box', 'The books green are on the shelf', 'The green books are on the shelf', 'The cat is in front of the door', 'The green books is on the shelf', 'The teddy bear is under the bed', 'The desk is next to the window', 'The chair is next to the desk', 'What colour is it? It’s green', 'The cat is behind the window', 'What colour is the wardrobe?', 'The lamp is under the shelf', 'The books are on the shelf', 'The cat is behind the door', 'The lamp is under the desk', 'There is a lamp in my room', 'It’s in front of the door', 'What colour is your desk?', 'my ball is under the bed', 'The book is on the shelf', 'The cat is in the window', 'The lamp is in the shelf', 'The lamp is on the shelf', 'What colour is the lamp?', 'The lamp is in the desk', 'The lamp is on the desk', 'They’re in the wardrobe', 'They’re on the wardrobe', 'Where’s the teddy bear?', 'My toys are in the box', 'The ball is in the box', 'Where is the wardrobe?', 'It’s next to the lamp', 'My toy are in the box', 'My toys is in the box', 'They’re under the bed', 'What is the wardrobe?', 'in front of the door', 'It’s behind the door', 'It’s behind the lamp', 'It’s in the wardrobe', 'It’s on the wardrobe', 'It’s behind the bed', 'It’s under the door', 'Where are my shoes?', 'Where are my socks?', 'Where’s Leo’s ball?', 'an armchair orange', 'an orange armchair', 'It’s under the bed', 'It’s under the box', 'next to the window', 'They’re on the bed', 'Where’s the chair?', 'a orange armchair', 'It’s on the shelf', 'Where’s the ball?', 'Where’s the lamp?', 'It’s on the desk', 'The chair is red', 'Where’s the dog?', 'a yellow chairs', 'an orange chair', 'It’s in the box', 'It’s on the bed', 'My bed is green', 'a big wardrobe', 'a chair yellow', 'a wardrobe big', 'a yellow chair', 'My bed is blue', 'under the bed', 'on the shelf', 'a red chair', 'an armchair', 'an old desk', 'in front of', 'It’s orange', 'It’s yellow', 'My toys are', 'on the desk', 'a armchair', 'a bed blue', 'a blue bed', 'a wardrobe', 'in the box', 'It’s brown', 'It’s green', 'a toy box', 'books are', 'It’s blue', 'Very good', 'Well done', 'a carpet', 'a poster', 'a window', 'armchair', 'curtains', 'It’s red', 'wardrobe', 'a chair', 'a shelf', 'bedroom', 'between', 'next to', 'They’re', 'a book', 'a desk', 'a door', 'a lamp', 'a wall', 'behind', 'colour', 'orange', 'purple', 'window', 'yellow', 'a bed', 'a toy', 'black', 'books', 'brown', 'chair', 'green', 'Hello', 'shelf', 'small', 'under', 'white', 'desk', 'door', 'It’s', 'lamp', 'pink', 'toys', 'bed', 'big', 'new', 'old', 'Yes', 'an', 'in', 'on'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Obiectele din cameră', 'Culori și mărime', 'Unde se află', 'Un lucru sau mai multe', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// mobila, desenată simplu, în culoarea dorită
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LEMN = '#8b5e34';
const PAT = (c) => svg(`<rect x="2" y="2" width="10" height="66" rx="3" fill="${LEMN}"/><rect x="10" y="22" width="86" height="14" rx="4" fill="${c}"/><rect x="14" y="12" width="22" height="12" rx="5" fill="#fff"/><rect x="10" y="36" width="86" height="5" fill="${LEMN}"/><rect x="88" y="36" width="6" height="32" fill="${LEMN}"/>`, 100, 70);
const BIROU = (c) => svg(`<rect x="2" y="8" width="96" height="10" rx="2" fill="${c}"/><rect x="8" y="18" width="8" height="42" fill="${c}"/><rect x="84" y="18" width="8" height="42" fill="${c}"/><rect x="56" y="18" width="28" height="20" fill="${c}" stroke="#0004"/>`, 100, 62);
const SCAUN = (c) => svg(`<rect x="10" y="2" width="8" height="58" fill="${c}"/><rect x="10" y="32" width="40" height="7" fill="${c}"/><rect x="43" y="36" width="7" height="24" fill="${c}"/><rect x="10" y="6" width="24" height="20" rx="3" fill="${c}"/>`, 60, 62);
const LAMPA = (c) => svg(`<polygon points="14,4 46,4 56,30 4,30" fill="${c}"/><rect x="27" y="30" width="6" height="26" fill="#555"/><rect x="14" y="56" width="32" height="6" rx="3" fill="#555"/>`, 60, 62);
const DULAP = (c) => svg(`<rect x="4" y="2" width="72" height="110" rx="4" fill="${c}"/><line x1="40" y1="6" x2="40" y2="108" stroke="#0005" stroke-width="2"/><circle cx="34" cy="58" r="3" fill="#fde68a"/><circle cx="46" cy="58" r="3" fill="#fde68a"/>`, 80, 114);
const RAFT = (c) => svg(`<rect x="10" y="8" width="10" height="32" fill="#ef4444"/><rect x="22" y="12" width="9" height="28" fill="#3b82f6"/><rect x="33" y="6" width="11" height="34" fill="#22c55e"/><rect x="2" y="40" width="116" height="8" fill="${c}"/>`, 120, 50);
const img = (k, src, l, x, y, m, h, alt = {}) => ({ k, img: src, ...(l ? { l } : {}), x, y, m, h, ...alt });
const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 26, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });

const CULORI = [
  ['red', '#fca5a5'], ['blue', '#93c5fd'], ['green', '#86efac'], ['yellow', '#fde047'], ['orange', '#fdba74'],
  ['pink', '#f9a8d4'], ['purple', '#c4b5fd'], ['brown', '#c08457'], ['black', '#374151'], ['white', '#ffffff'],
].map(([w, bg], i) => ({ ...et(`cul${i}`, w, 72 + (i % 5) * 120, i < 5 ? 120 : 220, bg, 22), ...(w === 'black' ? { c: '#ffffff' } : {}) }));
const OBIECTE = [
  img('pat', PAT('#60a5fa'), 'a bed', 110, 100, 150, 105), img('birou', BIROU(LEMN), 'a desk', 312, 110, 140, 87), img('scaun', SCAUN('#ef4444'), 'a chair', 500, 110, 70, 72),
  img('lampa', LAMPA('#22c55e'), 'a lamp', 110, 270, 60, 62), img('dulap', DULAP('#f59e0b'), 'a wardrobe', 312, 265, 64, 91), img('raft', RAFT(LEMN), 'a shelf', 500, 275, 110, 46),
];
// camera, cu lucrurile la locul lor
const CAMERA = [
  img('raft', RAFT(LEMN), '', 130, 70, 120, 50), img('pat', PAT('#60a5fa'), '', 130, 230, 190, 133), ob('urs', '🧸', '', 160, 270, 40),
  img('birou', BIROU(LEMN), '', 380, 250, 150, 93), img('lampa', LAMPA('#22c55e'), '', 340, 186, 56, 58), img('scaun', SCAUN('#ef4444'), '', 500, 255, 70, 72),
  ob('cutie', '📦', '', 570, 120, 54), ob('minge', '⚽', '', 570, 108, 30),
];
const INTRE = [img('lampa', LAMPA('#22c55e'), 'lamp', 140, 160, 70, 72), img('scaun', SCAUN('#ef4444'), 'chair', 312, 160, 80, 83), img('dulap', DULAP('#f59e0b'), 'wardrobe', 484, 150, 76, 108)];
const LEO = ['This is my room. My bed is green.', 'There is a big window.', 'The desk is next to the window.', 'My books are on the shelf', 'and my ball is under the bed.'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre camera noastră: obiectele, culorile și mărimea lor, cuvintele care arată unde stă fiecare lucru și cum descriem o cameră, în engleză.', s: { obiecte: CAMERA, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi doresc o cameră nouă, cu un pat ca o rachetă!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce idee frumoasă! La sfârșit îți vei descrie camera, adevărată sau visată. Întâi, ce știi deja. Dormitorul este bedroom. Și știi culorile: red, blue, green, yellow, orange, pink, purple, brown, black, white.', s: { obiecte: CULORI, creta: [] } },
  { c: 'B', q: { text: 'Purple înseamnă...', rostit: 'Ce înseamnă purple?', var: ['mov', 'roz', 'maro'], corect: 'mov', bine: 'Very good! purple este mov. Roz este pink, iar maro este brown.', rau: 'purple înseamnă mov. Roz este pink, iar maro este brown.' }, s: { obiecte: CULORI } },
  { c: 'B', q: { text: 'Cum spui: alb?', rostit: 'Cum spui în engleză: alb?', var: ['white', 'black', 'yellow'], corect: 'white', bine: 'Well done! Alb este white, iar negru este black.', rau: 'Alb este white. black este negru, iar yellow este galben.' }, s: { obiecte: CULORI } },

  // Obiectele din cameră
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, obiectele. Patul se spune a bed. Biroul la care îți faci temele se spune a desk, iar scaunul, a chair.', s: { obiecte: OBIECTE.slice(0, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lampa este a lamp, dulapul pentru haine este a wardrobe, iar raftul pentru cărți este a shelf.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Orice cameră are a door, o ușă, și, de obicei, a window, o fereastră. Peretele este a wall. Jucăriile le ținem într-o cutie: a toy box.', s: { obiecte: [ob('usa', '🚪', 'a door', 120, 140, 90), ob('fereastra', '🪟', 'a window', 260, 140, 90), ob('perete', '🧱', 'a wall', 390, 140, 90), ob('cutie', '📦', 'a toy box', 520, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'Mai sunt: covorul, a carpet; perdelele, curtains; un afiș pe perete, a poster; și fotoliul, an armchair. Ai auzit? Înaintea cuvintelor care încep cu sunetele a, e, i, o, u, spunem an: an armchair.', s: { obiecte: [ob('covor', '🟫', 'a carpet', 110, 130, 70), ob('perdele', '🪟', 'curtains', 250, 130, 70), ob('afis', '🖼️', 'a poster', 390, 130, 70), ob('fotoliu', '🛋️', 'an armchair', 524, 130, 70)], creta: ['a carpet · a poster', 'an armchair'], cretaY: 240 } },
  { c: 'B', q: { text: '🪟 Fereastra se spune...', rostit: 'Cum spui în engleză: fereastra?', var: ['a window', 'a door', 'a wall'], corect: 'a window', bine: 'Very good! Fereastra este a window.', rau: 'Fereastra este a window. a door este ușa, iar a wall este peretele.' } },
  { c: 'B', q: { text: 'Desk înseamnă...', rostit: 'Ce înseamnă desk?', var: ['birou', 'dulap', 'raft'], corect: 'birou', bine: 'Well done! a desk este biroul la care scrii.', rau: 'desk înseamnă birou. Dulapul este wardrobe, iar raftul este shelf.' }, s: { obiecte: OBIECTE } },
  { c: 'B', q: { text: '... armchair', rostit: 'Cum spui corect: a armchair sau an armchair?', var: ['an armchair', 'a armchair'], corect: 'an armchair', bine: 'Yes! armchair începe cu a, deci spunem an armchair.', rau: 'armchair începe cu sunetul a, deci spunem an armchair.' }, s: { obiecte: [ob('fotoliu', '🛋️', '', 312, 150, 120)] } },

  // Culori și mărime
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum spunem culorile. My bed is blue. Patul meu este albastru. The chair is red. Scaunul este roșu.', s: { obiecte: [img('pat', PAT('#60a5fa'), 'blue', 200, 120, 170, 119), img('scaun', SCAUN('#ef4444'), 'red', 440, 120, 90, 93)], creta: ['My bed is blue.', 'The chair is red.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Ca să afli culoarea, întrebi: What colour is your desk? Ce culoare are biroul tău? Răspunsul: It’s brown. Este maro. Cuvântul colour înseamnă culoare.', s: { obiecte: [img('birou', BIROU(LEMN), '', 312, 110, 150, 93)], creta: ['What colour is your desk?', 'It’s brown.'], cretaY: 230 } },
  { c: 'B', q: { text: 'What colour is the wardrobe?', rostit: 'What colour is the wardrobe?', var: ['It’s orange.', 'It’s brown.', 'It’s yellow.'], corect: 'It’s orange.', bine: 'Well done! Dulapul este portocaliu: It’s orange.', rau: 'Dulapul de pe tablă este portocaliu, adică orange: It’s orange.' }, s: { obiecte: [img('dulap', DULAP('#f59e0b'), '', 312, 150, 100, 143)], creta: [] } },
  { c: 'B', q: { text: 'What colour is the lamp?', rostit: 'What colour is the lamp?', var: ['It’s green.', 'It’s blue.', 'It’s red.'], corect: 'It’s green.', bine: 'Very good! Lampa este verde: It’s green.', rau: 'Lampa de pe tablă este verde, adică green: It’s green.' }, s: { obiecte: [img('lampa', LAMPA('#22c55e'), '', 312, 150, 100, 103)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Spunem și mărimea: big, mare, small, mic. Și dacă e nou sau vechi: new, old. My room is small. My wardrobe is big. Când le punem lângă obiect, stau înaintea lui: a blue bed, a big wardrobe, an old desk.', s: { obiecte: [], creta: ['big · small · new · old', 'My room is small.', 'a blue bed', 'a big wardrobe · an old desk'], cretaY: 80 } },
  { c: 'B', q: { text: 'Un dulap mare se spune...', rostit: 'Cum spui în engleză: un dulap mare?', var: ['a big wardrobe', 'a wardrobe big'], corect: 'a big wardrobe', bine: 'Yes! Întâi cum este, apoi obiectul: a big wardrobe.', rau: 'În engleză spunem întâi cum este, apoi obiectul: a big wardrobe.' }, s: { obiecte: [img('dulap', DULAP('#f59e0b'), '', 312, 150, 100, 143)], creta: [] } },

  // Unde se află
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, unde stau lucrurile? on înseamnă pe: The lamp is on the desk. in înseamnă în: The ball is in the box. under înseamnă sub: The teddy bear is under the bed.', s: { obiecte: cu(CAMERA, ['lampa', 'minge', 'urs'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'next to înseamnă lângă: The chair is next to the desk. Iar behind înseamnă în spatele: The cat is behind the door. Pisica e în spatele ușii.', s: { obiecte: [ob('usa', '🚪', '', 300, 150, 130), ob('pisica', '🐱', '', 360, 200, 44), ob('scaun', '🪑', 'next to', 500, 170, 70)] } },
  { c: 'B', poza: 'arata', t: 'Încă două. in front of înseamnă în fața: The cat is in front of the door. Iar between înseamnă între: The chair is between the lamp and the wardrobe.', s: { obiecte: INTRE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli unde este un lucru, întrebi: Where’s the lamp? Unde e lampa? Răspunzi cu It’s: It’s on the desk. Este pe birou.', s: { obiecte: cu(CAMERA, 'lampa', { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'Where’s the teddy bear?', rostit: 'Where’s the teddy bear? Caută-l în camera de pe tablă.', var: ['It’s under the bed.', 'It’s on the bed.', 'It’s behind the bed.'], corect: 'It’s under the bed.', bine: 'Very good! Ursulețul este sub pat: under the bed.', rau: 'Ursulețul stă sub pat. Sub se spune under: It’s under the bed.' }, s: { obiecte: CAMERA } },
  { c: 'B', q: { text: 'Where’s the ball?', rostit: 'Where’s the ball?', var: ['It’s in the box.', 'It’s under the box.', 'It’s next to the lamp.'], corect: 'It’s in the box.', bine: 'Well done! Mingea este în cutie: in the box.', rau: 'Mingea stă înăuntru, în cutie: It’s in the box.' }, s: { obiecte: cu(CAMERA, 'cutie', { lumina: true }) } },
  { c: 'B', q: { text: '🐶 Where’s the dog?', rostit: 'Where’s the dog? Câinele stă în fața ușii.', var: ['It’s in front of the door.', 'It’s behind the door.', 'It’s under the door.'], corect: 'It’s in front of the door.', bine: 'Yes! În fața ușii: in front of the door.', rau: 'În fața se spune in front of. În spatele se spune behind.' }, s: { obiecte: [ob('usa', '🚪', '', 312, 130, 140), ob('caine', '🐶', '', 312, 260, 60)] } },
  { c: 'B', q: { text: 'Where’s the chair?', rostit: 'Where’s the chair? Uită-te pe tablă.', var: ['It’s between the lamp and the wardrobe.', 'It’s behind the lamp.', 'It’s on the wardrobe.'], corect: 'It’s between the lamp and the wardrobe.', bine: 'Very good! Scaunul stă între lampă și dulap: between.', rau: 'Scaunul stă la mijloc, între lampă și dulap. Între se spune between.' }, s: { obiecte: cu(INTRE, 'scaun', { lumina: true }) } },

  // Un lucru sau mai multe
  { cap: 5, c: 'B', poza: 'arata', t: 'Când sunt mai multe lucruri, cuvântul primește S: a book, books; a toy, toys. Și verbul se schimbă: The book is on the shelf. Dar: The books are on the shelf.', s: { obiecte: [ob('c1', '📕', 'a book', 200, 100, 80), ob('c2', '📚', 'books', 424, 100, 80)], creta: ['The book is on the shelf.', 'The books are on the shelf.'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'La fel la răspuns. Pentru un lucru spunem It’s: Where’s the ball? It’s in the box. Pentru mai multe spunem They’re: Where are the books? They’re on the shelf.', s: { obiecte: [], creta: ['Where’s the ball?', 'It’s in the box.', 'Where are the books?', 'They’re on the shelf.'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Poți spune și ce se află în cameră: There is a lamp in my room. There are two posters on the wall.', s: { obiecte: [img('lampa', LAMPA('#22c55e'), '', 150, 110, 70, 72), ob('a1', '🖼️', '', 360, 100, 60), ob('a2', '🖼️', '', 460, 100, 60)], creta: ['There is a lamp in my room.', 'There are two posters on the wall.'], cretaY: 230 } },
  { c: 'B', q: { text: '🧸🚗🪀 Jucăriile mele sunt în cutie.', rostit: 'Jucăriile mele sunt în cutie. Cum spui în engleză?', var: ['My toys are in the box.', 'My toys is in the box.', 'My toy are in the box.'], corect: 'My toys are in the box.', bine: 'Very good! Jucăriile sunt mai multe, deci My toys are, cu S la toys.', rau: 'Jucăriile sunt mai multe, deci spunem My toys are in the box.' }, s: { obiecte: [ob('j', '🧸🚗🪀', '', 312, 150, 70)], creta: [] } },
  { c: 'B', q: { text: '👟👟 Where are my shoes?', rostit: 'Where are my shoes? Pantofii sunt sub pat.', var: ['They’re under the bed.', 'It’s under the bed.', 'They’re on the bed.'], corect: 'They’re under the bed.', bine: 'Well done! Pantofii sunt doi, deci They’re, iar sub pat este under the bed.', rau: 'Pantofii sunt mai mulți, deci răspundem cu They’re: They’re under the bed.' }, s: { obiecte: [img('pat', PAT('#60a5fa'), '', 312, 150, 220, 154), ob('pantofi', '👟👟', '', 300, 205, 40)], creta: [] } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: în engleză, culoarea stă înaintea obiectului. Spunem a blue bed, nu a bed blue. La noi e invers: un pat albastru.', s: { obiecte: [et('bine', 'a blue bed ✔', 312, 100, '#bbf7d0', 30), et('rau', 'a bed blue', 312, 200, '#fecaca', 30, { tai: true })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Eu, despre lampa mea, aș spune: The lamp is in the desk.' },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană, chiar asta! Lampa stă deasupra biroului, deci este pe el: on the desk. Cuvântul in îl folosim pentru ce stă înăuntru, ca mingea în cutie sau hainele în dulap.', s: { obiecte: [et('bine', 'on the desk ✔', 200, 80, '#bbf7d0'), et('rau', 'in the desk', 424, 80, '#fecaca', 26, { tai: true }), ob('lampa', '💡', 'on', 200, 200, 70), ob('cutie', '📦', 'in', 424, 200, 70)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: când culoarea începe cu sunetul o, ca orange, spunem an: an orange chair. Dar a red chair.', s: { obiecte: [et('a', 'an orange chair', 200, 130, '#fdba74', 28), et('b', 'a red chair', 440, 130, '#fca5a5', 28)] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['The green books are on the shelf.', 'The books green are on the shelf.', 'The green books is on the shelf.'], corect: 'The green books are on the shelf.', bine: 'Yes! Culoarea stă înainte, iar pentru mai multe cărți spunem books are.', rau: 'Culoarea stă înaintea obiectului, iar cărțile sunt mai multe: The green books are on the shelf.' } },
  { c: 'B', q: { text: 'Lampa e pe raft.', rostit: 'Lampa e pe raft. Cum spui în engleză?', var: ['The lamp is on the shelf.', 'The lamp is in the shelf.', 'The lamp is under the shelf.'], corect: 'The lamp is on the shelf.', bine: 'Very good! Pe se spune on.', rau: 'Lampa stă deasupra raftului, deci pe el: on the shelf.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Leo și-a desenat camera și a descris-o. Ascultă: This is my room. My bed is green. There is a big window. The desk is next to the window. My books are on the shelf and my ball is under the bed.', s: { obiecte: [ob('leo', '👦', 'Leo', 575, 40, 44)], creta: LEO, cretaY: 70 } },
  { c: 'B', q: { text: 'Ce culoare are patul lui Leo?', var: ['verde', 'albastru', 'roșu'], corect: 'verde', bine: 'Very good! My bed is green: patul lui e verde.', rau: 'Leo scrie: My bed is green. green înseamnă verde.' }, s: { obiecte: [], creta: LEO, cretaY: 70 } },
  { c: 'B', q: { text: 'Unde este biroul lui Leo?', var: ['lângă fereastră', 'sub fereastră', 'lângă pat'], corect: 'lângă fereastră', bine: 'Yes! next to the window: lângă fereastră.', rau: 'Leo scrie: The desk is next to the window. next to înseamnă lângă.' }, s: { obiecte: [], creta: LEO, cretaY: 70 } },
  { c: 'B', q: { text: 'Where’s Leo’s ball?', rostit: 'Where’s Leo’s ball?', var: ['It’s under the bed.', 'It’s on the shelf.', 'They’re under the bed.'], corect: 'It’s under the bed.', bine: 'Well done! O singură minge, deci It’s, iar locul ei este sub pat.', rau: 'Leo scrie: my ball is under the bed. O singură minge: It’s under the bed.' }, s: { obiecte: [], creta: LEO, cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Acum desenează-ți camera, adevărată sau visată. Poți face și un colaj, cu poze decupate din reviste vechi. Apoi descrie-o după modelul de pe tablă.', s: { obiecte: [], creta: ['This is my room.', 'My bed is ___.', 'The ___ is on / in / under the ___.', 'The ___ is next to the ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'Camera mea visată: This is my room. My bed is purple. The big wardrobe is next to the door. There are two posters on the wall. My cat is on the bed and my toys are in the toy box!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus culorile înaintea obiectelor, ai pus S la lucrurile care sunt mai multe și ai arătat unde stă fiecare lucru. Arată-le desenul și celor de acasă!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['bed, desk, chair, lamp, wardrobe, shelf, window, door', 'What colour is it? It’s green.', 'Culoarea stă înaintea obiectului: a blue bed, a big wardrobe.', 'on: pe · in: în · under: sub · next to: lângă', 'behind: în spatele · in front of: în fața · between: între', 'The book is on the shelf. The books are on the shelf.', 'Where’s the ball? It’s in the box. Where are the books? They’re on the shelf.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['a wall: perete · a carpet: covor · curtains: perdele', 'a poster: afiș · an armchair: fotoliu · a toy box: cutie de jucării', 'colour: culoare · big: mare · small: mic', 'Spunem an înainte de a, e, i, o, u: an armchair, an orange chair.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Obiectele din cameră: bed (pat), desk (birou), chair (scaun), lamp (lampă), wardrobe (dulap), shelf (raft), door (ușă), window (fereastră).',
    'What colour is your desk? – It’s brown. Culoarea și mărimea stau înaintea obiectului: a blue bed, a big wardrobe.',
    'Unde se află: on (pe), in (în), under (sub), next to (lângă), behind (în spatele), in front of (în fața), between (între).',
    'Where’s the lamp? – It’s on the desk. (un lucru)',
    'Where are the books? – They’re on the shelf. (mai multe lucruri, cu S: books)',
    'Un lucru: The book is... Mai multe: The books are...',
    'Înainte de sunetele a, e, i, o, u spunem an: an armchair, an orange chair.',
  ],
  cuvinte: [
    { cuvant: 'wardrobe', sens: 'dulap pentru haine' },
    { cuvant: 'shelf', sens: 'raft' },
    { cuvant: 'armchair', sens: 'fotoliu' },
    { cuvant: 'curtains', sens: 'perdele' },
    { cuvant: 'next to', sens: 'lângă' },
    { cuvant: 'between', sens: 'între' },
  ],
  intrebari: [
    { q: 'Cum spui în engleză: un pat albastru?', r: 'a blue bed' },
    { q: 'Completează: The books ___ on the shelf.', r: 'are' },
    { q: 'Where’s the teddy bear? (ursulețul e sub pat)', r: 'It’s under the bed.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'On: pe. In: în. Under: sub. Next to: lângă. Behind: în spatele. In front of: în fața. Between: între. Culoarea stă înaintea obiectului: a blue bed. Un lucru: is, It’s. Mai multe: are, They’re.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Chair înseamnă...', 'Ce înseamnă chair?', 'scaun', ['pat', 'dulap']),
    e('Behind înseamnă...', 'Ce înseamnă behind?', 'în spatele', ['sub', 'lângă']),
    e('Ușa se spune...', 'Cum spui în engleză: ușa?', 'a door', ['a window', 'a shelf']),
    e('Brown înseamnă...', 'Ce înseamnă brown?', 'maro', ['mov', 'negru'], 'Brown este maro, ca lemnul.'),
    // mediu
    e('Un scaun galben se spune...', 'Cum spui în engleză: un scaun galben?', 'a yellow chair', ['a chair yellow', 'a yellow chairs']),
    e('Cum întrebi ce culoare are dulapul?', null, 'What colour is the wardrobe?', ['Where is the wardrobe?', 'What is the wardrobe?']),
    e('Lampa e pe birou.', 'Lampa e pe birou. Cum spui în engleză?', 'The lamp is on the desk.', ['The lamp is in the desk.', 'The lamp is under the desk.']),
    e('Între se spune...', 'Cum spui în engleză: între?', 'between', ['behind', 'next to']),
    e('Alegi a sau an: ... armchair', 'Cum spui corect: a armchair sau an armchair?', 'an armchair', ['a armchair'], 'Armchair începe cu a, deci an armchair.'),
    // de gândire
    e('🧦🧦 Where are my socks? Sunt în dulap.', 'Where are my socks? Șosetele sunt în dulap.', 'They’re in the wardrobe.', ['It’s in the wardrobe.', 'They’re on the wardrobe.'], 'Șosetele sunt mai multe, deci They’re. În dulap: in the wardrobe.'),
    e('Care propoziție e corectă?', null, 'The green books are on the shelf.', ['The books green are on the shelf.', 'The green books is on the shelf.'], 'Culoarea stă înaintea obiectului, iar pentru mai multe cărți spunem are.'),
    e('Pisica e în fața ferestrei.', 'Pisica e în fața ferestrei. Cum spui în engleză?', 'The cat is in front of the window.', ['The cat is behind the window.', 'The cat is in the window.'], 'În fața: in front of.'),
    e('Un fotoliu portocaliu se spune...', 'Cum spui în engleză: un fotoliu portocaliu?', 'an orange armchair', ['a orange armchair', 'an armchair orange'], 'Orange începe cu o, deci an. Culoarea stă înainte.'),
  ];
}
