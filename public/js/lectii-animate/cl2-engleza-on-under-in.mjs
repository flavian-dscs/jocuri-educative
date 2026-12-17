// Limba modernă 1 (engleză), clasa a II-a: Unde este? Pe, sub, în (on, under, in; Where is the cat? It's under the bed.). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-on-under-in', titlu: 'On, under, in: unde este?', icon: '📦', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-pe-sub-in'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['The ball is under the chair', 'The cat is on the chair', 'The book is in the bag', "It's under the bed", "It's under the box", 'Where is my pencil', "It's on the chair", 'Where is the book', 'Where is the cat', "It's in the box", "It's on the bed", "It's on the box", 'under the chair', 'The ball is', 'in the bag', 'on the bag', 'the chair', 'Very good', 'Well done', 'Hello', 'Under', "It's", 'bag', 'box', 'Yes', 'In', 'On'];
export const CAPITOLE = ['Pornim', 'On și under', 'In', 'Where is…?', 'Regula'];

const SCAUN = { k: 'scaun', e: '🪑', l: 'chair', x: 312, y: 160, m: 130 };
const PAT = { k: 'pat', e: '🛏️', l: 'bed', x: 312, y: 150, m: 150 };
const CUTIE = { k: 'cutie', e: '📦', l: 'box', x: 312, y: 170, m: 130 };
const PISICA_PE = { k: 'pisica', e: '🐱', x: 312, y: 70, m: 60 };
const PISICA_SUB = { k: 'pisica', e: '🐱', x: 312, y: 230, m: 50 };
const PISICA_IN = { k: 'pisica', e: '🐱', x: 312, y: 150, m: 50 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi căutăm o pisică prin casă și spunem în engleză unde se ascunde: pe, sub sau în.' },
  { c: 'C', poza: 'bucuros', t: 'Pisicile se ascund peste tot! Hai s-o găsim!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'On înseamnă pe. Pisica stă pe scaun: The cat is on the chair.', s: { obiecte: [SCAUN, PISICA_PE], creta: ['The cat is on the chair.'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm unde e, întrebăm: Where is the cat? Adică: unde e pisica? Răspundem scurt: It\'s on the chair.', s: { obiecte: [SCAUN, PISICA_PE], creta: ['Where is the cat?', "It's on the chair."], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Under înseamnă sub. Acum pisica s-a ascuns sub pat: It\'s under the bed.', s: { obiecte: [PAT, PISICA_SUB], creta: ["It's under the bed."], cretaY: 330 } },
  { c: 'B', q: { text: '🛏️ Pisica e sub pat. Where is the cat?', rostit: 'Pisica e sub pat. Where is the cat?', var: ["It's under the bed.", "It's on the bed.", "It's on the chair."], corect: "It's under the bed.", bine: "Very good! Sub înseamnă under: It's under the bed.", rau: "Pisica e sub pat, iar sub se spune under: It's under the bed." }, s: { obiecte: [PAT, { ...PISICA_SUB, lumina: true }], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'In înseamnă în, adică înăuntru. Pisica a sărit în cutie: It\'s in the box. Cutia se spune box.', s: { obiecte: [CUTIE, PISICA_IN], creta: ["It's in the box."], cretaY: 330 } },
  { c: 'C', poza: 'gandeste', t: 'In seamănă cu în de la noi!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Seamănă, așa că îl ții minte ușor. Dar ai grijă: on înseamnă pe, nu în.' },
  { c: 'B', q: { text: 'Ce înseamnă under?', var: ['sub', 'pe', 'în'], corect: 'sub', bine: 'Yes! Under înseamnă sub.', rau: 'Under înseamnă sub. On înseamnă pe, iar in înseamnă în.' }, s: { obiecte: [], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și lucrurile din clasă au locul lor. The book is in the bag: cartea e în ghiozdan. The ball is under the chair: mingea e sub scaun.', s: { obiecte: [{ k: 'ghiozdan', e: '🎒', l: 'bag', x: 170, y: 140, m: 110 }, { k: 'carte', e: '📖', x: 170, y: 125, m: 45 }, { k: 'scaun', e: '🪑', l: 'chair', x: 454, y: 130, m: 110 }, { k: 'minge', e: '⚽', x: 454, y: 205, m: 40 }], creta: ['The book is in the bag.', 'The ball is under the chair.'], cretaY: 300 } },
  { c: 'B', q: { text: '📖 Where is the book?', rostit: 'Where is the book?', var: ['in the bag', 'on the bag', 'under the chair'], corect: 'in the bag', bine: 'Well done! The book is in the bag.', rau: 'Cartea e în ghiozdan: in the bag.' }, s: { obiecte: [{ k: 'ghiozdan', e: '🎒', l: 'bag', x: 170, y: 140, m: 110 }, { k: 'carte', e: '📖', x: 170, y: 125, m: 45, lumina: true }, { k: 'scaun', e: '🪑', l: 'chair', x: 454, y: 130, m: 110 }, { k: 'minge', e: '⚽', x: 454, y: 205, m: 40 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: "Where is my pencil? Aha! It's in the box!", s: { obiecte: [CUTIE, { k: 'creion', e: '✏️', x: 312, y: 150, m: 50 }] } },
  { c: 'B', q: { text: 'Cum se spune pe, în engleză?', var: ['on', 'under', 'in'], corect: 'on', bine: 'Very good! Pe se spune on: The cat is on the chair.', rau: 'Pe se spune on. Under înseamnă sub, iar in înseamnă în.' }, s: { obiecte: [SCAUN, { ...PISICA_PE, lumina: true }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: on, pe; under, sub; in, în. Întrebăm Where is the cat? și răspundem cu It\'s și locul.', s: { obiecte: [], card: { titlu: '⭐ Where is the cat?', randuri: ['on: pe, under: sub, in: în', "It's on the chair.", "It's under the bed. It's in the box."] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: "on: pe, under: sub, in: în. Where is the cat? înseamnă: unde e pisica? Răspundem: It's on the chair, It's under the bed, It's in the box." });
  return [
    e('On înseamnă...', 'Ce înseamnă on?', 'pe', ['sub', 'în']),
    e('Under înseamnă...', 'Ce înseamnă under?', 'sub', ['pe', 'lângă']),
    e('📦 Pisica e în cutie. Where is the cat?', 'Pisica e în cutie. Where is the cat?', "It's in the box.", ["It's on the box.", "It's under the box."]),
    e('🪑 Mingea e pe scaun. The ball is ... the chair.', 'Mingea e pe scaun. Cum spui pe, în engleză?', 'on', ['in', 'under']),
    e('Where is the cat? înseamnă...', 'Ce înseamnă Where is the cat?', 'Unde e pisica?', ['Cum e pisica?', 'A cui e pisica?']),
    e('🎒 Bag înseamnă...', 'Ce înseamnă bag?', 'ghiozdan', ['scaun', 'cutie']),
  ];
}
