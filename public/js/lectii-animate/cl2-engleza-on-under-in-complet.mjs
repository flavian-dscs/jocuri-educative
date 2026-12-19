// Limba modernă 1 (engleză), clasa a II-a, varianta Completă: unde este? on (pe), under (sub), in (în); întrebarea
// Where is the cat? și răspunsul scurt It’s in the box (It’s ține locul lucrului); întrebarea cu da sau nu: Is the book
// in the bag? Yes, it is. No, it isn’t.; capcanele: nu uităm is și the (The cat is under the bed), on (deasupra) sau in
// (înăuntru); aplicăm: facem ordine în cameră după instrucțiuni cu Put (Put the book in the bag). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-on-under-in-complet', baza: 'cl2-engleza-on-under-in', titlu: 'On, under, in: unde este?', icon: '📦', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-pe-sub-in'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Put the ball under the chair', 'Put the pencil on the book', 'The cat is under the chair', 'in the box, under the bed', 'Put the pencil in the box', 'The ball is under the bed', 'Is the cat under the bed', 'The book is on the chair', 'The cat is under the bed', 'Put the book in the bag', 'The cat is on the chair', 'Is the book in the bag', 'The ball is in the box', 'The ball is on the box', 'The ball under the bed', 'The ball is under bed', 'The book on the chair', 'The cat is in the box', 'The cat under the bed', 'It’s under the chair', 'The book is on chair', 'It’s under the bag', 'It’s under the bed', 'It’s under the box', 'Where is my pencil', 'It’s on the chair', 'Where is the ball', 'Where is the book', 'Is it in the box', 'Where is the cat', 'It’s in the bag', 'It’s in the box', 'It’s on the bag', 'It’s on the bed', 'It’s on the box', 'No, it isn’t', 'on the chair', 'in the box', 'on the box', 'Yes, it is', 'Very good', 'Well done', 'on chair', 'Hello', 'Under', 'It’s', 'bag', 'box', 'Put', 'the', 'Yes', 'In', 'is', 'On'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const SCAUN = { k: 'scaun', e: '🪑', l: 'chair', x: 312, y: 160, m: 130 };
const PAT = { k: 'pat', e: '🛏️', l: 'bed', x: 312, y: 150, m: 150 };
const CUTIE = { k: 'cutie', e: '📦', l: 'box', x: 312, y: 170, m: 130 };
const PISICA_PE = { k: 'pisica', e: '🐱', x: 312, y: 70, m: 60 };
const PISICA_SUB = { k: 'pisica', e: '🐱', x: 312, y: 240, m: 50 };
const PISICA_IN = { k: 'pisica', e: '🐱', x: 312, y: 160, m: 50 };
const GHIOZDAN = { k: 'ghiozdan', e: '🎒', l: 'bag', x: 312, y: 150, m: 130 };
const cart = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 26, x, y, ...alt });
// camera de pus în ordine
const CAMERA = [
  { k: 'ghiozdan', e: '🎒', l: 'bag', x: 110, y: 140, m: 100 },
  { k: 'scaun', e: '🪑', l: 'chair', x: 312, y: 130, m: 100 },
  { k: 'cutie', e: '📦', l: 'box', x: 514, y: 150, m: 100 },
];
const CARTE_JOS = { k: 'carte', e: '📖', x: 200, y: 280, m: 44 };
const MINGE_JOS = { k: 'minge', e: '⚽', x: 312, y: 280, m: 44 };
const CREION_JOS = { k: 'creion', e: '✏️', x: 424, y: 280, m: 44 };
const CARTE_IN = { k: 'carte', e: '📖', x: 110, y: 135, m: 40 };
const MINGE_SUB = { k: 'minge', e: '⚽', x: 312, y: 205, m: 40 };
const CREION_IN = { k: 'creion', e: '✏️', x: 514, y: 150, m: 40 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre locul lucrurilor. Spunem în engleză unde stă ceva: pe, sub sau în.', s: { obiecte: [{ k: 'titlu', e: '📦', x: 312, y: 150, m: 130 }, { k: 'pisica', e: '🐱', x: 312, y: 60, m: 60 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi caut mereu creionul și mingea. Așa o să le găsesc mai repede!' },
  { c: 'B', poza: 'arata', t: 'Exact! Cuvintele de azi sunt mici, dar ne ajută mult. Cu ele spunem unde e pisica, unde e mingea sau unde e cartea.', s: { obiecte: [{ k: 'pisica', e: '🐱', l: 'cat', x: 150, y: 150, m: 90 }, { k: 'minge', e: '⚽', l: 'ball', x: 312, y: 150, m: 90 }, { k: 'carte', e: '📖', l: 'book', x: 474, y: 150, m: 90 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'On înseamnă pe. Pisica stă pe scaun: The cat is on the chair.', s: { obiecte: [SCAUN, PISICA_PE], creta: ['The cat is on the chair.'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Under înseamnă sub. Pisica a coborât și s-a ascuns sub scaun: The cat is under the chair.', s: { obiecte: [SCAUN, PISICA_SUB], creta: ['The cat is under the chair.'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'In înseamnă în, adică înăuntru. Acum pisica a sărit în cutie: The cat is in the box. Cutia se spune box.', s: { obiecte: [CUTIE, PISICA_IN], creta: ['The cat is in the box.'], cretaY: 340 } },
  { c: 'B', q: { text: 'Ce înseamnă under?', var: ['sub', 'pe', 'în'], corect: 'sub', bine: 'Yes! Under înseamnă sub: The cat is under the chair.', rau: 'Under înseamnă sub. On înseamnă pe, iar in înseamnă în.' }, s: { obiecte: [SCAUN, { ...PISICA_SUB, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm unde e ceva, întrebăm: Where is the cat? Adică: unde e pisica? Răspundem: It’s in the box.', s: { obiecte: [CUTIE, PISICA_IN], creta: ['Where is the cat?', "It's in the box."], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Răspunsul lung este The cat is in the box. Răspunsul scurt este It’s in the box. It’s ține locul pisicii, ca să nu repetăm cuvântul.', s: { obiecte: [CUTIE, PISICA_IN], creta: ['The cat is in the box.', "It's in the box."], cretaY: 310 } },
  { c: 'B', q: { text: '🛏️ Mingea e sub pat. Where is the ball?', rostit: 'Mingea e sub pat. Where is the ball?', var: ['It’s under the bed.', 'It’s on the bed.', 'It’s in the box.'], corect: 'It’s under the bed.', bine: 'Very good! Sub se spune under: It’s under the bed.', rau: 'Mingea e sub pat, iar sub se spune under: It’s under the bed.' }, s: { obiecte: [PAT, { k: 'minge', e: '⚽', x: 312, y: 245, m: 45, lumina: true }], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Uită-te unde e mingea și spune în engleză.', s: { obiecte: [CUTIE, { k: 'minge', e: '⚽', x: 312, y: 70, m: 55 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'The ball is in the box!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Uită-te bine: mingea nu e înăuntru, ci deasupra cutiei. Deci e pe cutie: The ball is on the box.', s: { obiecte: [CUTIE, { k: 'minge', e: '⚽', x: 312, y: 70, m: 55, lumina: true }], creta: ['The ball is on the box.'], cretaY: 340 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! In e înăuntru, on e deasupra. The ball is on the box.' },
  { c: 'B', q: { text: '🎒 Cartea e în ghiozdan. Where is the book?', rostit: 'Cartea e în ghiozdan. Where is the book?', var: ['It’s in the bag.', 'It’s on the bag.', 'It’s under the bag.'], corect: 'It’s in the bag.', bine: 'Well done! Cartea e înăuntru, deci spunem in: It’s in the bag.', rau: 'Cartea e înăuntru, în ghiozdan. Ghiozdanul se spune bag: It’s in the bag.' }, s: { obiecte: [GHIOZDAN, { k: 'carte', e: '📖', x: 312, y: 150, m: 45, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem întreba și altfel, cu răspuns da sau nu: Is the book in the bag? Răspundem: Yes, it is. Sau: No, it isn’t.', s: { obiecte: [{ ...GHIOZDAN, x: 312, y: 90, m: 100 }, { k: 'carte', e: '📖', x: 312, y: 90, m: 40 }], creta: ['Is the book in the bag?', 'Yes, it is.', "No, it isn't."], cretaY: 220 } },
  { c: 'B', q: { text: '🐱 Pisica e pe pat. Is the cat under the bed?', rostit: 'Pisica e pe pat. Is the cat under the bed?', var: ['No, it isn’t.', 'Yes, it is.'], corect: 'No, it isn’t.', bine: 'Very good! Pisica nu e sub pat, ci pe pat: No, it isn’t. It’s on the bed.', rau: 'Pisica stă pe pat, nu sub pat. Răspundem: No, it isn’t. It’s on the bed.' }, s: { obiecte: [PAT, { k: 'pisica', e: '🐱', x: 312, y: 75, m: 60, lumina: true }], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu uităm cuvântul is. Nu spunem The cat under the bed. Spunem The cat is under the bed.', s: { obiecte: [cart('gresit', 'The cat under the bed.', 312, 110, { tai: true }), cart('corect', 'The cat is under the bed.', 312, 220, { bg: '#bbf7d0', lumina: true })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: înaintea lucrului punem the. Spunem on the chair, nu on chair. La fel: in the box, under the bed.', s: { obiecte: [cart('gresit', 'on chair', 170, 110, { tai: true }), cart('corect', 'on the chair', 454, 110, { bg: '#bbf7d0' }), cart('alt1', 'in the box', 170, 230), cart('alt2', 'under the bed', 454, 230)], creta: [] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['The book is on the chair.', 'The book on the chair.', 'The book is on chair.'], corect: 'The book is on the chair.', bine: 'Yes! Nu lipsește niciun cuvânt: The book is on the chair.', rau: 'Nu uităm niciun cuvânt. Propoziția întreagă este: The book is on the chair.' }, s: { obiecte: [{ k: 'scaun', e: '🪑', x: 312, y: 170, m: 120 }, { k: 'carte', e: '📖', x: 312, y: 85, m: 50 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: on sau in? Ce stă deasupra e on, ce stă înăuntru e in. Mingea pe cutie: on the box. Mingea în cutie: in the box.', s: { obiecte: [{ k: 'c1', e: '📦', l: 'on the box', x: 170, y: 190, m: 110 }, { k: 'minge', e: '⚽', x: 170, y: 105, m: 45 }, { k: 'c2', e: '📦', l: 'in the box', x: 454, y: 190, m: 110 }, { k: 'minge2', e: '⚽', x: 454, y: 185, m: 40 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem ordine în cameră! Put înseamnă pune. Ascultă: Put the book in the bag. Pune cartea în ghiozdan.', s: { obiecte: [...CAMERA, CARTE_IN, MINGE_JOS, CREION_JOS], creta: ['Put the book in the bag.'], cretaY: 360 } },
  { c: 'B', poza: 'arata', t: 'Acum mingea: Put the ball under the chair. Pune mingea sub scaun.', s: { obiecte: [...CAMERA, CARTE_IN, MINGE_SUB, CREION_JOS], creta: ['Put the ball under the chair.'], cretaY: 360 } },
  { c: 'B', q: { text: '✏️ Put the pencil in the box. Unde pui creionul?', rostit: 'Put the pencil in the box. Unde pui creionul?', var: ['în cutie', 'pe cutie', 'sub cutie'], corect: 'în cutie', bine: 'Well done! In the box: înăuntru, în cutie.', rau: 'In înseamnă în, înăuntru. Pui creionul în cutie.' }, s: { obiecte: [...CAMERA, CARTE_IN, MINGE_SUB, { ...CREION_JOS, lumina: true }], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum fiecare lucru e la locul lui. Camera e în ordine.', s: { obiecte: [...CAMERA, CARTE_IN, MINGE_SUB, CREION_IN], creta: [] } },
  { c: 'B', q: { text: '⚽ Where is the ball?', rostit: 'Where is the ball? Uită-te în cameră.', var: ['It’s under the chair.', 'It’s on the chair.', 'It’s in the bag.'], corect: 'It’s under the chair.', bine: 'Very good! Mingea e sub scaun: It’s under the chair.', rau: 'Mingea e sub scaun, iar sub se spune under: It’s under the chair.' }, s: { obiecte: [...CAMERA, CARTE_IN, { ...MINGE_SUB, lumina: true }, CREION_IN], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Where is my pencil? It’s in the box! Acum îmi găsesc ușor lucrurile.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: on, pe; under, sub; in, în. Întrebăm Where is the ball? și răspundem cu It’s și locul. Și spunem propoziția întreagă: The cat is on the chair.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Where is the cat?', randuri: ['on: pe · under: sub · in: în', 'Where is the ball? It’s under the bed.', 'Is it in the box? Yes, it is. No, it isn’t.', 'Spunem tot: The cat is on the chair.', 'Put the book in the bag.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'on: pe, under: sub, in: în. Where is the cat? înseamnă: unde e pisica? Răspundem: It’s in the box. Nu uităm is și the.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('On înseamnă...', 'Ce înseamnă on?', 'pe', ['sub', 'în']),
    b('In înseamnă...', 'Ce înseamnă in?', 'în', ['pe', 'sub']),
    b('📦 Pisica e în cutie. Where is the cat?', 'Pisica e în cutie. Where is the cat?', 'It’s in the box.', ['It’s on the box.', 'It’s under the box.']),
    // mediu
    e('🛏️ Mingea e sub pat. The ball is ... the bed.', 'Mingea e sub pat. Ce cuvânt alegi?', 'under', ['on', 'in'], 'Sub se spune under: The ball is under the bed.'),
    e('Where is the book? înseamnă...', 'Ce înseamnă: Where is the book?', 'Unde e cartea?', ['Ce e cartea?', 'A cui e cartea?'], 'Where is înseamnă: unde e. Book înseamnă carte.'),
    e('🎒 Cartea e pe ghiozdan. Is the book in the bag?', 'Cartea e pe ghiozdan. Is the book in the bag?', 'No, it isn’t.', ['Yes, it is.'], 'Cartea nu e înăuntru, ci deasupra. Răspundem: No, it isn’t. It’s on the bag.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'The ball is under the bed.', ['The ball under the bed.', 'The ball is under bed.'], 'Nu uităm is și the: The ball is under the bed.'),
    e('Put the pencil on the book. înseamnă...', 'Ce înseamnă: Put the pencil on the book?', 'Pune creionul pe carte.', ['Pune creionul în carte.', 'Pune cartea pe creion.'], 'Put înseamnă pune, iar on înseamnă pe. Pencil este creionul, book este cartea.'),
  ];
}
