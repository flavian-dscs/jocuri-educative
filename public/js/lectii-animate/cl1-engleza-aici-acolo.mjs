// Limba modernă 1 (engleză), clasa I: Aici, acolo, la stânga, la dreapta (here, there, left, right; Where is the ball? It's here. Turn left!). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-engleza-aici-acolo', titlu: 'Here and there: aici, acolo, stânga, dreapta', icon: '👉', clasa: 1, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['1-limba-moderna-aici-acolo-stanga-dreapta'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['The dog is on the right', 'The cat is on the left', 'Where is the ball', 'on the right', 'right hand', 'on the left', 'Turn right', 'Very good', "It's there", 'Turn left', 'Well done', "It's here", 'Hello', 'right', 'there', 'left', 'here', 'Yes'];
export const CAPITOLE = ['Pornim', 'Here și there', 'Left și right', 'Turn left!', 'Regula'];

const COPIL = { k: 'copil', e: '🧒', x: 140, y: 150, m: 100 };
const MINGE_AICI = { k: 'minge', e: '⚽', l: 'here', x: 250, y: 170, m: 70 };
const MINGE_ACOLO = { k: 'minge', e: '⚽', l: 'there', x: 530, y: 110, m: 50 };
const PISICA = { k: 'pisica', e: '🐱', l: 'left', x: 150, y: 130, m: 100 };
const CAINE = { k: 'caine', e: '🐶', l: 'right', x: 474, y: 130, m: 100 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi învățăm să arătăm în engleză unde sunt lucrurile: aici, acolo, la stânga și la dreapta.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Here înseamnă aici, aproape de noi. Mingea e lângă copil: here!', s: { obiecte: [COPIL, MINGE_AICI] } },
  { c: 'B', poza: 'arata', t: 'There înseamnă acolo, mai departe. Acum mingea s-a rostogolit departe: there!', s: { obiecte: [COPIL, MINGE_ACOLO] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: Where is the ball? Adică: unde e mingea? Răspundem: It\'s here! sau It\'s there!', s: { obiecte: [COPIL, MINGE_ACOLO], creta: ['Where is the ball?', "It's here!  It's there!"], cretaY: 290 } },
  { c: 'B', q: { text: '⚽ Mingea e departe, în curte. Where is the ball?', rostit: 'Mingea e departe, în curte. Where is the ball?', var: ["It's there.", "It's here."], corect: "It's there.", bine: "Very good! E departe, deci It's there.", rau: "Departe înseamnă acolo, adică there: It's there." }, s: { obiecte: [COPIL, { ...MINGE_ACOLO, lumina: true }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: "Mingea e lângă mine. It's here!", s: { obiecte: [COPIL, MINGE_AICI] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Left înseamnă stânga. Right înseamnă dreapta. Ridică mâna dreaptă: right hand!', s: { obiecte: [{ k: 'st', e: '⬅️', l: 'left', x: 180, y: 130, m: 100 }, { k: 'dr', e: '➡️', l: 'right', x: 444, y: 130, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Pe tablă spunem: The cat is on the left. Pisica e la stânga. The dog is on the right. Câinele e la dreapta.', s: { obiecte: [PISICA, CAINE], creta: ['The cat is on the left.', 'The dog is on the right.'], cretaY: 270 } },
  { c: 'B', q: { text: '🐶 Unde e câinele pe tablă?', rostit: 'Unde e câinele pe tablă?', var: ['on the right', 'on the left'], corect: 'on the right', bine: 'Yes! The dog is on the right.', rau: 'Câinele e la dreapta: on the right.' }, s: { obiecte: [PISICA, { ...CAINE, lumina: true }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când mergem, spunem: Turn left! Adică: întoarce-te la stânga. Turn right! Adică: întoarce-te la dreapta.', s: { obiecte: [{ k: 'st', e: '↩️', l: 'Turn left!', x: 180, y: 130, m: 100 }, { k: 'dr', e: '↪️', l: 'Turn right!', x: 444, y: 130, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Turn left! Turn right! E ca un dans!' },
  { c: 'B', q: { text: 'Feni spune: Turn left! Încotro te întorci?', var: ['la stânga', 'la dreapta'], corect: 'la stânga', bine: 'Well done! Left înseamnă stânga.', rau: 'Left înseamnă stânga, deci te întorci la stânga.' } },
  { c: 'B', q: { text: 'Cum se spune aici în engleză?', var: ['here', 'there', 'right'], corect: 'here', bine: 'Very good! Here!', rau: 'Aici se spune here.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: here, aici; there, acolo; left, stânga; right, dreapta. Joacă-te acasă și arată cu mâna!', s: { obiecte: [], card: { titlu: '⭐ Where is it?', randuri: ['here: aici, there: acolo', 'left: stânga, right: dreapta', "It's here! Turn left!"] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'here: aici, there: acolo, left: stânga, right: dreapta. Where is the ball? înseamnă: unde e mingea?' });
  return [
    e('Here înseamnă...', 'Ce înseamnă here?', 'aici', ['acolo', 'sus']),
    e('There înseamnă...', 'Ce înseamnă there?', 'acolo', ['aici', 'jos']),
    e('➡️ Dreapta se spune...', 'Cum se spune dreapta în engleză?', 'right', ['left', 'here']),
    e('⬅️ Stânga se spune...', 'Cum se spune stânga în engleză?', 'left', ['right', 'there']),
    e('Turn right!', 'Turn right! Ce faci?', 'mă întorc la dreapta', ['mă întorc la stânga', 'sar']),
    e('Where is the ball?', 'Where is the ball? Ce înseamnă?', 'Unde e mingea?', ['Ce e asta?', 'Cum te cheamă?']),
  ];
}
