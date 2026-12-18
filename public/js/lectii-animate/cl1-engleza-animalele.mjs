// Limba modernă 1 (engleză), clasa I: Animalele preferate (cow, pig, duck, horse, lion, monkey, elephant; My favourite animal is…). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-engleza-animalele', titlu: 'My favourite animal: animalele preferate', icon: '🐼', clasa: 1, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['1-limba-moderna-animalele-preferate'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My favourite animal is the monkey', 'My favourite animal is the horse', 'My favourite animal is the lion', "What's your favourite animal", 'My favourite animal is the', 'favourite', 'Very good', 'Well done', 'elephant', 'monkey', 'Hello', 'horse', 'lion', 'duck', 'cow', 'pig', 'Yes'];
export const CAPITOLE = ['Pornim', 'La fermă', 'Animalele sălbatice', 'My favourite animal', 'Regula'];

const FERMA = rand([['vaca', '🐮', 'cow'], ['porc', '🐷', 'pig'], ['rata', '🦆', 'duck'], ['cal', '🐴', 'horse']], 130, { m: 80 });
const SALBATICE = rand([['leu', '🦁', 'lion'], ['maimuta', '🐒', 'monkey'], ['elefant', '🐘', 'elephant']], 130, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi vorbim despre animale, în engleză, și spunem care este animalul nostru preferat.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mergem la fermă! Vaca este cow. Porcul este pig. Rața este duck. Calul este horse.', s: { obiecte: FERMA } },
  { c: 'C', poza: 'bucuros', t: 'Cow, pig, duck, horse!' },
  { c: 'B', q: { text: '🐷 Cum se spune porc în engleză?', rostit: 'Cum se spune porc în engleză?', var: ['pig', 'cow', 'duck'], corect: 'pig', bine: 'Very good! Pig!', rau: 'Porcul se spune pig.' }, s: { obiecte: [{ k: 'porc', e: '🐷', x: 312, y: 150, m: 120, lumina: true }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum mergem în junglă și în savană. Leul este lion. Maimuța este monkey. Elefantul este elephant.', s: { obiecte: SALBATICE } },
  { c: 'B', q: { text: '🐒 Ce înseamnă monkey?', rostit: 'Ce înseamnă monkey?', var: ['maimuță', 'leu', 'elefant'], corect: 'maimuță', bine: 'Yes! Monkey este maimuța.', rau: 'Monkey înseamnă maimuță.' }, s: { obiecte: [{ k: 'maimuta', e: '🐒', x: 312, y: 150, m: 120, lumina: true }] } },
  { c: 'B', q: { text: '🐘 Cum se spune elefant în engleză?', rostit: 'Cum se spune elefant în engleză?', var: ['elephant', 'lion', 'horse'], corect: 'elephant', bine: 'Very good! Elephant!', rau: 'Elefantul se spune elephant.' }, s: { obiecte: [{ k: 'elefant', e: '🐘', x: 312, y: 150, m: 120, lumina: true }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Favourite înseamnă preferat. Ca să întrebăm care e animalul preferat al cuiva, spunem: What\'s your favourite animal?', s: { obiecte: SALBATICE, creta: ["What's your favourite animal?"], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Și răspundem: My favourite animal is the lion. Adică: animalul meu preferat este leul.', s: { obiecte: [{ k: 'leu', e: '🦁', l: 'lion', x: 312, y: 120, m: 110 }], creta: ['My favourite animal is the lion.'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'My favourite animal is the monkey!' },
  { c: 'B', poza: 'bucuros', t: 'Well done! Maimuțele sunt vesele și se cațără în copaci.', s: { obiecte: [{ k: 'maimuta', e: '🐒', l: 'monkey', x: 312, y: 120, m: 110 }], creta: [] } },
  { c: 'B', q: { text: '🐴 Îți place cel mai mult calul. My favourite animal is the...', rostit: 'Îți place cel mai mult calul. Cum termini: My favourite animal is the?', var: ['horse', 'cow', 'duck'], corect: 'horse', bine: 'Very good! My favourite animal is the horse.', rau: 'Calul se spune horse: My favourite animal is the horse.' }, s: { obiecte: [{ k: 'cal', e: '🐴', x: 312, y: 150, m: 120, lumina: true }], creta: [] } },
  { c: 'B', q: { text: 'Ce înseamnă favourite?', var: ['preferat', 'mare', 'mic'], corect: 'preferat', bine: 'Yes! Favourite înseamnă preferat.', rau: 'Favourite înseamnă preferat.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cow, pig, duck, horse la fermă; lion, monkey, elephant în sălbăticie. Și spunem: My favourite animal is the, plus animalul.', s: { obiecte: [], card: { titlu: '⭐ Animals', randuri: ['cow, pig, duck, horse', 'lion, monkey, elephant', 'My favourite animal is the…'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'cow: vacă, pig: porc, duck: rață, horse: cal, lion: leu, monkey: maimuță, elephant: elefant. Favourite: preferat.' });
  return [
    e('🐮 Vaca se spune...', 'Cum se spune vaca în engleză?', 'cow', ['pig', 'horse']),
    e('🦆 Duck înseamnă...', 'Ce înseamnă duck?', 'rață', ['cal', 'leu']),
    e('🦁 Leul se spune...', 'Cum se spune leul în engleză?', 'lion', ['monkey', 'elephant']),
    e('Horse înseamnă...', 'Ce înseamnă horse?', 'cal', ['porc', 'vacă']),
    e('Favourite înseamnă...', 'Ce înseamnă favourite?', 'preferat', ['urât', 'mic']),
    e('🐘 Elephant trăiește...', 'Unde trăiește elephant: la fermă sau în sălbăticie?', 'în sălbăticie', ['la fermă']),
  ];
}
