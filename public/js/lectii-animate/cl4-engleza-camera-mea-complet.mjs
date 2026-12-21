// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: descriem camera – obiectele (bed, desk, chair, lamp, wardrobe,
// shelf, window, door, toy box); culorile și mărimea (My bed is blue. My room is small.); What colour is the wardrobe?
// It’s orange.; unde se află: on, in, under, next to, behind; capcanele: culoarea înaintea obiectului (a blue bed),
// acordul (The book is / The books are), It’s pentru un lucru și They’re pentru mai multe; aplicăm: camera lui Leo,
// desenul camerei mele, adevărate sau visate, și descrierea lui. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-camera-mea-complet', baza: 'cl4-engleza-camera-mea', titlu: 'My room: obiecte, culori, unde se află', icon: '🛏️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-camera-mea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['This is my room. My bed is green. There is a big window. The desk is next to the window. My books are on the shelf and my ball is under the bed', 'This is my room. My bed is purple. The big wardrobe is next to the door. My cat is on the bed and my toys are in the toy box!', 'Where’s the ball? It’s in the box. Where are the books? They’re on the shelf', 'The book is on the shelf. The books are on the shelf', 'Where are the books? They’re on the shelf', 'My room is small. My wardrobe is big', 'The red chair is next to the desk', 'Where’s the ball? It’s in the box', 'The books green are on the shelf', 'The green books are on the shelf', 'The green lamp is under the desk', 'The green books is on the shelf', 'The teddy bear is under the bed', 'The desk is next to the window', 'The chair is next to the desk', 'The green lamp is on the desk', 'What colour is it? It’s green', 'The blue lamp is on the desk', 'What colour is the wardrobe?', 'The lamp is under the shelf', 'The books are on the shelf', 'The cat is behind the door', 'What colour is your desk?', 'my ball is under the bed', 'The book is on the shelf', 'The lamp is in the shelf', 'The lamp is on the shelf', 'The lamp is in the desk', 'The lamp is on the desk', 'They’re in the wardrobe', 'They’re on the wardrobe', 'They’re under the shelf', 'Where’s the teddy bear?', 'My toys are in the box', 'The ball is in the box', 'Where is the wardrobe?', 'It’s next to the lamp', 'My toy are in the box', 'My toys is in the box', 'They’re under the bed', 'What is the wardrobe?', 'It’s in the wardrobe', 'They’re in the shelf', 'They’re on the shelf', 'Where are the books?', 'It’s behind the bed', 'Where are my shoes?', 'Where are my socks?', 'Where’s Leo’s ball?', 'It’s under the bed', 'It’s under the box', 'next to the window', 'They’re on the bed', 'It’s on the shelf', 'Where’s the ball?', 'The chair is red', 'a yellow chairs', 'It’s in the box', 'It’s on the bed', 'My bed is green', 'a big wardrobe', 'a chair yellow', 'a wardrobe big', 'a yellow chair', 'My bed is blue', 'under the bed', 'on the shelf', 'It’s orange', 'It’s yellow', 'My toys are', 'on the desk', 'a bed blue', 'a blue bed', 'a wardrobe', 'in the box', 'It’s brown', 'a toy box', 'Very good', 'Well done', 'a window', 'wardrobe', 'a chair', 'a shelf', 'My room', 'next to', 'They’re', 'a desk', 'a door', 'a lamp', 'behind', 'colour', 'orange', 'window', 'a bed', 'chair', 'green', 'Hello', 'shelf', 'under', 'desk', 'door', 'It’s', 'lamp', 'toys', 'bed', 'Yes', 'in', 'on'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const et = (k, w, x, y, bg = '#fffbea', m = 26, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre camera noastră. Învățăm obiectele, culorile și cuvintele care arată unde stă fiecare lucru.', s: { obiecte: CAMERA, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi doresc o cameră nouă, cu un pat ca o rachetă!' },
  { c: 'B', poza: 'arata', t: 'Ce idee frumoasă! La sfârșitul lecției îți vei desena camera, pe cea adevărată sau pe cea visată, și o vei descrie în engleză.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Patul se spune a bed. Biroul la care îți faci temele se spune a desk, iar scaunul, a chair.', s: { obiecte: OBIECTE.slice(0, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lampa este a lamp, dulapul pentru haine este a wardrobe, iar raftul pentru cărți este a shelf.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Orice cameră are a door, o ușă, și, de obicei, a window, o fereastră. Jucăriile le ținem într-o cutie: a toy box.', s: { obiecte: [ob('usa', '🚪', 'a door', 130, 140, 100), ob('fereastra', '🪟', 'a window', 312, 140, 100), ob('cutie', '📦', 'a toy box', 494, 140, 100)] } },
  { c: 'B', q: { text: '🪟 Fereastra se spune...', rostit: 'Cum spui în engleză: fereastra?', var: ['a window', 'a door', 'a wardrobe'], corect: 'a window', bine: 'Very good! Fereastra este a window.', rau: 'Fereastra este a window. a door este ușa, iar a wardrobe este dulapul.' } },
  { c: 'B', poza: 'arata', t: 'Acum spunem culorile. My bed is blue. Patul meu este albastru. The chair is red. Scaunul este roșu. Putem spune și mărimea: My room is small. My wardrobe is big.', s: { obiecte: [img('pat', PAT('#60a5fa'), 'blue', 200, 120, 170, 119), img('scaun', SCAUN('#ef4444'), 'red', 440, 120, 90, 93)], creta: ['My bed is blue.', 'The chair is red.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Ca să afli culoarea, întrebi: What colour is your desk? Răspunsul: It’s brown. Cuvântul colour înseamnă culoare.', s: { obiecte: [img('birou', BIROU(LEMN), '', 312, 110, 150, 93)], creta: ['What colour is your desk?', 'It’s brown.'], cretaY: 230 } },
  { c: 'B', q: { text: 'What colour is the wardrobe?', rostit: 'What colour is the wardrobe?', var: ['It’s orange.', 'It’s brown.', 'It’s yellow.'], corect: 'It’s orange.', bine: 'Well done! Dulapul este portocaliu: It’s orange.', rau: 'Dulapul de pe tablă este portocaliu, adică orange: It’s orange.' }, s: { obiecte: [img('dulap', DULAP('#f59e0b'), '', 312, 150, 100, 143)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum, unde stau lucrurile? on înseamnă pe: The lamp is on the desk. in înseamnă în: The ball is in the box. under înseamnă sub: The teddy bear is under the bed.', s: { obiecte: cu(CAMERA, ['lampa', 'minge', 'urs'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'next to înseamnă lângă: The chair is next to the desk. Iar behind înseamnă în spatele: The cat is behind the door. Pisica e în spatele ușii.', s: { obiecte: [ob('usa', '🚪', '', 300, 150, 130), ob('pisica', '🐱', '', 360, 200, 44), ob('scaun', '🪑', 'next to', 500, 170, 70)] } },
  { c: 'B', q: { text: 'Where’s the teddy bear?', rostit: 'Where’s the teddy bear? Caută-l în camera de pe tablă.', var: ['It’s under the bed.', 'It’s on the bed.', 'It’s behind the bed.'], corect: 'It’s under the bed.', bine: 'Very good! Ursulețul este sub pat: under the bed.', rau: 'Ursulețul stă sub pat. Sub se spune under: It’s under the bed.' }, s: { obiecte: CAMERA } },
  { c: 'B', q: { text: 'Where’s the ball?', rostit: 'Where’s the ball?', var: ['It’s in the box.', 'It’s under the box.', 'It’s next to the lamp.'], corect: 'It’s in the box.', bine: 'Well done! Mingea este în cutie: in the box.', rau: 'Mingea stă înăuntru, în cutie: It’s in the box.' }, s: { obiecte: cu(CAMERA, 'cutie', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Uită-te la camera de pe tablă și spune-mi unde este lampa.', s: { obiecte: CAMERA } },
  { c: 'C', poza: 'gandeste', t: 'The lamp is in the desk.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Lampa stă deasupra biroului, deci este pe el: The lamp is on the desk. Cuvântul in îl folosim pentru ce stă înăuntru, ca mingea în cutie sau hainele în dulap.', s: { obiecte: [et('bine', 'on the desk ✔', 200, 80, '#bbf7d0'), et('rau', 'in the desk', 424, 80, '#fecaca', 26, { tai: true }), ob('lampa', '💡', 'on', 200, 200, 70), ob('cutie', '📦', 'in', 424, 200, 70)] } },
  { c: 'B', q: { text: '📚 Where are the books?', rostit: 'Where are the books? Cărțile stau pe raft.', var: ['They’re on the shelf.', 'They’re in the shelf.', 'They’re under the shelf.'], corect: 'They’re on the shelf.', bine: 'Very good! Cărțile stau pe raft: on the shelf. Pentru mai multe lucruri spunem They’re.', rau: 'Cărțile stau deasupra raftului, deci pe el: They’re on the shelf.' }, s: { obiecte: cu(CAMERA, 'raft', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Putem spune mai multe lucruri deodată: culoarea și locul. The red chair is next to the desk. Scaunul roșu este lângă birou.', s: { obiecte: cu(CAMERA, 'scaun', { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'Care propoziție descrie lampa?', var: ['The green lamp is on the desk.', 'The green lamp is under the desk.', 'The blue lamp is on the desk.'], corect: 'The green lamp is on the desk.', bine: 'Well done! Lampa este verde și stă pe birou.', rau: 'Lampa de pe tablă este verde, green, și stă pe birou, on the desk.' }, s: { obiecte: cu(CAMERA, 'lampa', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: în engleză, culoarea stă înaintea obiectului. Spunem a blue bed, nu a bed blue. La noi e invers: un pat albastru.', s: { obiecte: [et('bine', 'a blue bed ✔', 312, 100, '#bbf7d0', 30), et('rau', 'a bed blue', 312, 200, '#fecaca', 30, { tai: true })], creta: [] } },
  { c: 'B', q: { text: 'Un dulap mare se spune...', rostit: 'Cum spui în engleză: un dulap mare?', var: ['a big wardrobe', 'a wardrobe big'], corect: 'a big wardrobe', bine: 'Yes! Întâi cum este, apoi obiectul: a big wardrobe.', rau: 'În engleză spunem întâi cum este, apoi obiectul: a big wardrobe.' }, s: { obiecte: [img('dulap', DULAP('#f59e0b'), '', 312, 150, 100, 143)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un lucru sau mai multe. Pentru o carte: The book is on the shelf. Pentru mai multe cărți: The books are on the shelf.', s: { obiecte: [ob('c1', '📕', '', 200, 100, 80), ob('c2', '📚', '', 424, 100, 80)], creta: ['The book is on the shelf.', 'The books are on the shelf.'], cretaY: 220 } },
  { c: 'B', q: { text: '🧸🚗🪀 Jucăriile mele sunt în cutie.', rostit: 'Jucăriile mele sunt în cutie. Cum spui în engleză?', var: ['My toys are in the box.', 'My toys is in the box.', 'My toy are in the box.'], corect: 'My toys are in the box.', bine: 'Very good! Jucăriile sunt mai multe, deci My toys are, cu S la toys.', rau: 'Jucăriile sunt mai multe, deci spunem My toys are in the box.' }, s: { obiecte: [ob('j', '🧸🚗🪀', '', 312, 150, 70)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: răspunsul. Pentru un lucru spunem It’s: Where’s the ball? It’s in the box. Pentru mai multe spunem They’re: Where are the books? They’re on the shelf.', s: { obiecte: [], creta: ['Where’s the ball?', 'It’s in the box.', 'Where are the books?', 'They’re on the shelf.'], cretaY: 80 } },
  { c: 'B', q: { text: '👟👟 Where are my shoes?', rostit: 'Where are my shoes? Pantofii sunt sub pat.', var: ['They’re under the bed.', 'It’s under the bed.', 'They’re on the bed.'], corect: 'They’re under the bed.', bine: 'Well done! Pantofii sunt doi, deci They’re, iar sub pat este under the bed.', rau: 'Pantofii sunt mai mulți, deci răspundem cu They’re: They’re under the bed.' }, s: { obiecte: [img('pat', PAT('#60a5fa'), '', 312, 150, 220, 154), ob('pantofi', '👟👟', '', 300, 205, 40)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Leo și-a desenat camera și a descris-o. Ascultă: This is my room. My bed is green. There is a big window. The desk is next to the window. My books are on the shelf and my ball is under the bed.', s: { obiecte: [ob('leo', '👦', 'Leo', 575, 40, 44)], creta: ['This is my room. My bed is green.', 'There is a big window.', 'The desk is next to the window.', 'My books are on the shelf', 'and my ball is under the bed.'], cretaY: 70 } },
  { c: 'B', q: { text: 'Ce culoare are patul lui Leo?', var: ['verde', 'albastru', 'roșu'], corect: 'verde', bine: 'Very good! My bed is green: patul lui e verde.', rau: 'Leo scrie: My bed is green. green înseamnă verde.' } },
  { c: 'B', q: { text: 'Unde este biroul lui Leo?', var: ['lângă fereastră', 'sub fereastră', 'lângă pat'], corect: 'lângă fereastră', bine: 'Yes! next to the window: lângă fereastră.', rau: 'Leo scrie: The desk is next to the window. next to înseamnă lângă.' } },
  { c: 'B', q: { text: 'Where’s Leo’s ball?', rostit: 'Where’s Leo’s ball?', var: ['It’s under the bed.', 'It’s on the shelf.', 'They’re under the bed.'], corect: 'It’s under the bed.', bine: 'Well done! O singură minge, deci It’s, iar locul ei este sub pat.', rau: 'Leo scrie: my ball is under the bed. O singură minge: It’s under the bed.' } },
  { c: 'B', poza: 'arata', t: 'Acum desenează-ți camera, adevărată sau visată. Poți face și un colaj, cu poze decupate din reviste vechi. Apoi descrie-o după planul de pe tablă.', s: { obiecte: [], creta: ['This is my room.', 'My bed is ___.', 'The ___ is on / in / under the ___.', 'The ___ is next to the ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'Camera mea visată: This is my room. My bed is purple. The big wardrobe is next to the door. My cat is on the bed and my toys are in the toy box!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus culorile, ai pus culoarea înaintea obiectului și ai arătat unde stă fiecare lucru. Arată-le desenul și celor de acasă!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat. Cu aceste cuvinte poți descrie orice cameră, în engleză!', s: { obiecte: [], creta: [], card: { titlu: '⭐ My room', randuri: ['bed, desk, chair, lamp, wardrobe, shelf, window, door', 'What colour is it? It’s green. · a blue bed', 'on: pe · in: în · under: sub · next to: lângă · behind: în spatele', 'The book is on the shelf. The books are on the shelf.', 'Where’s the ball? It’s in the box. Where are the books? They’re on the shelf.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'On: pe. In: în. Under: sub. Next to: lângă. Behind: în spatele. Culoarea stă înaintea obiectului: a blue bed. Un lucru: is, It’s. Mai multe: are, They’re.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Desk înseamnă...', 'Ce înseamnă desk?', 'birou', ['dulap', 'raft']),
    b('Behind înseamnă...', 'Ce înseamnă behind?', 'în spatele', ['sub', 'lângă']),
    b('Ușa se spune...', 'Cum spui în engleză: ușa?', 'a door', ['a window', 'a shelf']),
    // mediu
    e('Un scaun galben se spune...', 'Cum spui în engleză: un scaun galben?', 'a yellow chair', ['a chair yellow', 'a yellow chairs']),
    e('Cum întrebi ce culoare are dulapul?', null, 'What colour is the wardrobe?', ['Where is the wardrobe?', 'What is the wardrobe?']),
    e('Lampa e pe raft.', 'Lampa e pe raft. Cum spui în engleză?', 'The lamp is on the shelf.', ['The lamp is in the shelf.', 'The lamp is under the shelf.']),
    // de gândire
    e('🧦🧦 Where are my socks? Sunt în dulap.', 'Where are my socks? Șosetele sunt în dulap.', 'They’re in the wardrobe.', ['It’s in the wardrobe.', 'They’re on the wardrobe.'], 'Șosetele sunt mai multe, deci They’re. În dulap: in the wardrobe.'),
    e('Care propoziție e corectă?', null, 'The green books are on the shelf.', ['The books green are on the shelf.', 'The green books is on the shelf.'], 'Culoarea stă înaintea obiectului, iar pentru mai multe cărți spunem are.'),
  ];
}
