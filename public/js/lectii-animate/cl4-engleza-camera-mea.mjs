// Limba modernă 1 (engleză), clasa a IV-a: Descriem camera mea: obiecte, culori, unde se află (bed, desk, chair, lamp,
// wardrobe, shelf; My bed is blue. What colour is the lamp? It’s green.; on, in, under, next to: The lamp is on the desk.;
// acordul: The book is / The books are; desenul camerei mele și descrierea lui). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-camera-mea', titlu: 'My room: obiecte, culori, unde se află', icon: '🛏️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-camera-mea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My bed is purple. The lamp is on the desk. My cat is on the bed!', 'The book is on the shelf. The books are on the shelf', 'What colour is the lamp? It’s green', 'The teddy bear is under the bed', 'The chair is next to the desk', 'The toys are in the wardrobe', 'The toys are on the wardrobe', 'The ball is next to the box', 'The pencils are on the desk', 'The toys is in the wardrobe', 'The books are on the shelf', 'The cat is under the table', 'The pencils is on the desk', 'What colour is your desk?', 'The book is on the shelf', 'What colour is the lamp?', 'The cat is in the table', 'The cat is on the table', 'The lamp is on the desk', 'What colour is the bed?', 'Where’s the teddy bear?', 'The ball is in the box', 'The ball is on the box', 'It’s next to the lamp', 'It’s under the bed', 'Where is the bed?', 'The chair is red', 'It’s on the bed', 'The pencils are', 'How many beds?', 'My bed is blue', 'under the bed', 'It’s yellow', 'a wardrobe', 'It’s brown', 'It’s green', 'It’s blue', 'Very good', 'Well done', 'wardrobe', 'a chair', 'a shelf', 'My room', 'next to', 'a desk', 'a lamp', 'a bed', 'chair', 'green', 'Hello', 'shelf', 'under', 'desk', 'lamp', 'bed', 'Yes', 'in', 'on'];
export const CAPITOLE = ['Pornim', 'Obiectele', 'Culorile', 'Unde se află', 'Regula'];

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

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi intrăm în camera mea. Învățăm numele obiectelor, culorile lor și spunem unde se află fiecare.', s: { obiecte: CAMERA, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Camera mea e plină de lucruri! Mama îmi spune mereu să fac ordine.' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Patul se spune a bed. Biroul la care îți faci temele se spune a desk, iar scaunul se spune a chair.', s: { obiecte: OBIECTE.slice(0, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lampa este a lamp. Dulapul pentru haine este a wardrobe. Iar raftul de pe perete, cu cărți, este a shelf.', s: { obiecte: OBIECTE } },
  { c: 'B', q: { text: 'Chair înseamnă...', rostit: 'Ce înseamnă chair?', var: ['scaun', 'pat', 'dulap'], corect: 'scaun', bine: 'Very good! a chair este un scaun.', rau: 'chair înseamnă scaun. Patul este bed, iar dulapul este wardrobe.' }, s: { obiecte: [img('scaun', SCAUN('#ef4444'), '', 312, 150, 110, 114)] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spunem și culorile. My bed is blue. Patul meu este albastru. The chair is red. Scaunul este roșu.', s: { obiecte: [img('pat', PAT('#60a5fa'), 'blue', 200, 120, 170, 119), img('scaun', SCAUN('#ef4444'), 'red', 440, 120, 90, 93)], creta: ['My bed is blue.', 'The chair is red.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Ca să afli culoarea unui lucru, întrebi: What colour is your desk? Ce culoare are biroul tău? Răspunsul: It’s brown. Este maro.', s: { obiecte: [img('birou', BIROU(LEMN), '', 312, 110, 150, 93)], creta: ['What colour is your desk?', 'It’s brown.'], cretaY: 230 } },
  { c: 'B', q: { text: 'What colour is the lamp?', rostit: 'What colour is the lamp?', var: ['It’s green.', 'It’s yellow.', 'It’s blue.'], corect: 'It’s green.', bine: 'Well done! Lampa este verde: It’s green.', rau: 'Lampa de pe tablă este verde, adică green: It’s green.' }, s: { obiecte: [img('lampa', LAMPA('#22c55e'), '', 312, 150, 110, 114)], creta: [] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să spunem unde stă un lucru, avem cuvinte mici. on înseamnă pe: The lamp is on the desk. Lampa este pe birou.', s: { obiecte: CAMERA.map((o) => (o.k === 'lampa' ? { ...o, lumina: true } : o)), creta: [] } },
  { c: 'B', poza: 'arata', t: 'in înseamnă în: The ball is in the box. under înseamnă sub: The teddy bear is under the bed.', s: { obiecte: CAMERA.map((o) => (['minge', 'urs'].includes(o.k) ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: '🐱 Pisica stă sub masă.', rostit: 'Pisica stă sub masă. Cum spui în engleză?', var: ['The cat is under the table.', 'The cat is on the table.', 'The cat is in the table.'], corect: 'The cat is under the table.', bine: 'Very good! under înseamnă sub.', rau: 'Sub se spune under: The cat is under the table. on înseamnă pe.' }, s: { obiecte: [img('masa', BIROU('#a16207'), 'a table', 312, 130, 160, 99), ob('pisica', '🐱', '', 300, 150, 50)] } },
  { c: 'B', poza: 'arata', t: 'next to înseamnă lângă: The chair is next to the desk. Scaunul este lângă birou.', s: { obiecte: CAMERA.map((o) => (o.k === 'scaun' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Where’s the teddy bear?', rostit: 'Where’s the teddy bear? Caută-l în camera de pe tablă.', var: ['It’s under the bed.', 'It’s on the bed.', 'It’s next to the lamp.'], corect: 'It’s under the bed.', bine: 'Well done! Ursulețul este sub pat: under the bed.', rau: 'Ursulețul stă sub pat. Sub se spune under: It’s under the bed.' }, s: { obiecte: CAMERA } },
  { c: 'B', poza: 'arata', t: 'Atenție la un lucru sau mai multe! Pentru o carte spunem: The book is on the shelf. Pentru mai multe cărți: The books are on the shelf.', s: { obiecte: [ob('c1', '📕', '', 200, 110, 80), ob('c2', '📚', '', 424, 110, 80)], creta: ['The book is on the shelf.', 'The books are on the shelf.'], cretaY: 230 } },
  { c: 'B', q: { text: '✏️✏️✏️ Creioanele sunt pe birou.', rostit: 'Creioanele sunt pe birou. Cum spui în engleză?', var: ['The pencils are on the desk.', 'The pencils is on the desk.'], corect: 'The pencils are on the desk.', bine: 'Yes! Creioanele sunt mai multe, deci The pencils are.', rau: 'Creioanele sunt mai multe, deci spunem The pencils are on the desk.' }, s: { creta: [], obiecte: [ob('creioane', '✏️✏️✏️', '', 312, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'Acum desenează-ți camera, pe cea adevărată sau pe cea visată. Apoi descrie-o, ca pe tablă.', s: { obiecte: [], creta: ['My bed is ___.', 'The lamp is on the ___.', 'The ___ is next to the ___.', 'My toys are in the ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'Camera mea visată: My bed is purple. The lamp is on the desk. My cat is on the bed!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte obiectele, întrebarea despre culoare și cuvintele mici care arată unde stă un lucru.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My room', randuri: ['bed, desk, chair, lamp, wardrobe, shelf', 'What colour is the lamp? It’s green.', 'on: pe · in: în · under: sub · next to: lângă', 'The book is on the shelf. The books are on the shelf.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'On: pe. In: în. Under: sub. Next to: lângă. Pentru un lucru spunem is, pentru mai multe spunem are: The books are on the shelf.' });
  return [
    e('Wardrobe înseamnă...', 'Ce înseamnă wardrobe?', 'dulap de haine', ['birou', 'raft']),
    e('Lampa se spune...', 'Cum spui în engleză: lampa?', 'a lamp', ['a desk', 'a bed']),
    e('Under înseamnă...', 'Ce înseamnă under?', 'sub', ['pe', 'lângă']),
    e('Mingea e în cutie.', 'Mingea e în cutie. Cum spui în engleză?', 'The ball is in the box.', ['The ball is on the box.', 'The ball is next to the box.']),
    e('Cum întrebi ce culoare are patul?', null, 'What colour is the bed?', ['Where is the bed?', 'How many beds?']),
    e('Jucăriile sunt în dulap.', 'Jucăriile sunt în dulap. Cum spui în engleză?', 'The toys are in the wardrobe.', ['The toys is in the wardrobe.', 'The toys are on the wardrobe.']),
  ];
}
