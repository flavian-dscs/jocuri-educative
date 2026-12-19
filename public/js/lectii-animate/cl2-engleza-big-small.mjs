// Limba modernă 1 (engleză), clasa a II-a: Mare sau mic? Lung, scurt, înalt, scund (big, small, long, short, tall; short = scurt și scund). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-big-small', titlu: 'Big or small? Mare, mic, lung, scurt', icon: '🐘', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-mare-mic-lung-scurt'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['This pencil is short', 'The elephant is big', 'The giraffe is tall', 'This pencil is long', 'The mouse is small', 'The boy is short', 'The elephant is', 'A short pencil', 'The giraffe is', 'Big or small', 'The mouse is', 'Dad is tall', 'Very good', 'Well done', 'Hello', 'Short', 'Small', 'long', 'tall', 'Big', 'Yes'];
export const CAPITOLE = ['Pornim', 'Big și small', 'Long și short', 'Tall și short', 'Regula'];

const ELEFANT = { k: 'elefant', e: '🐘', l: 'big', x: 200, y: 130, m: 150 };
const SOARECE = { k: 'soarece', e: '🐭', l: 'small', x: 450, y: 170, m: 50 };
const LUNG = { k: 'lung', w: '▬▬▬▬▬▬▬▬▬▬▶', m: 34, c: '#d97706', l: 'long', x: 312, y: 90 };
const SCURT = { k: 'scurt', w: '▬▬▶', m: 34, c: '#dc2626', l: 'short', x: 312, y: 190 };
const TATA = { k: 'tata', e: '👨', l: 'tall', x: 220, y: 130, m: 150 };
const BAIAT = { k: 'baiat', e: '👦', l: 'short', x: 420, y: 175, m: 70 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi descriem lucrurile în engleză: mari sau mici, lungi sau scurte, înalte sau scunde.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Big înseamnă mare. Small înseamnă mic. Elefantul e mare: The elephant is big. Șoricelul e mic: The mouse is small.', s: { obiecte: [ELEFANT, SOARECE], creta: ['The elephant is big.', 'The mouse is small.'], cretaY: 300 } },
  { c: 'C', poza: 'bucuros', t: 'The elephant is big! The mouse is small!' },
  { c: 'B', q: { text: '🐭 Șoricelul e mic. The mouse is...', rostit: 'Șoricelul e mic. Cum spui mic, în engleză?', var: ['small', 'big', 'long'], corect: 'small', bine: 'Very good! The mouse is small.', rau: 'Mic se spune small: The mouse is small.' }, s: { obiecte: [ELEFANT, { ...SOARECE, lumina: true }], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Long înseamnă lung. Short înseamnă scurt. Creionul de sus e lung: This pencil is long. Cel de jos e scurt: This pencil is short.', s: { obiecte: [LUNG, SCURT], creta: ['This pencil is long.', 'This pencil is short.'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ce înseamnă long?', var: ['lung', 'scurt', 'mic'], corect: 'lung', bine: 'Yes! Long înseamnă lung.', rau: 'Long înseamnă lung, iar short înseamnă scurt.' }, s: { obiecte: [{ ...LUNG, lumina: true }, SCURT], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru oameni, copaci și animale înalte spunem tall, adică înalt. Girafa e înaltă: The giraffe is tall.', s: { obiecte: [{ k: 'girafa', e: '🦒', l: 'tall', x: 312, y: 130, m: 160 }], creta: ['The giraffe is tall.'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Atenție! Short are două sensuri: scurt, pentru lucruri, și scund, pentru oameni. Tata e înalt: Dad is tall. Băiatul e scund: The boy is short.', s: { obiecte: [TATA, BAIAT], creta: ['Dad is tall.', 'The boy is short.'], cretaY: 300 } },
  { c: 'C', poza: 'gandeste', t: 'Deci short înseamnă și scurt, și scund? Un cuvânt cu două sensuri!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ne uităm la ce descriem: un creion short e scurt, iar un copil short e scund.' },
  { c: 'B', q: { text: '🦒 Girafa e foarte înaltă. The giraffe is...', rostit: 'Girafa e foarte înaltă. Ce cuvânt alegi?', var: ['tall', 'short', 'small'], corect: 'tall', bine: 'Well done! The giraffe is tall.', rau: 'Înalt se spune tall: The giraffe is tall.' }, s: { obiecte: [{ k: 'girafa', e: '🦒', x: 312, y: 150, m: 160, lumina: true }], creta: [] } },
  { c: 'B', q: { text: 'The boy is short. Ce înseamnă aici short?', var: ['scund', 'lung', 'mare'], corect: 'scund', bine: 'Very good! Pentru oameni, short înseamnă scund.', rau: 'Când vorbim despre oameni, short înseamnă scund.' }, s: { obiecte: [TATA, { ...BAIAT, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Acum citește cu mine: The elephant is big. The mouse is small. The giraffe is tall.', s: { obiecte: [{ k: 'elefant', e: '🐘', x: 150, y: 90, m: 80 }, { k: 'soarece', e: '🐭', x: 312, y: 90, m: 50 }, { k: 'girafa', e: '🦒', x: 474, y: 90, m: 80 }], creta: ['The elephant is big.', 'The mouse is small.', 'The giraffe is tall.'], cretaY: 220 } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte perechile: big și small, long și short, tall și short. Short înseamnă scurt sau scund.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Big or small?', randuri: ['big: mare, small: mic', 'long: lung, short: scurt', 'tall: înalt, short: scund'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'big: mare, small: mic, long: lung, short: scurt, tall: înalt. Pentru oameni, short înseamnă scund.' });
  return [
    e('🐘 Elefantul e mare. The elephant is...', 'Elefantul e mare. Cum spui mare, în engleză?', 'big', ['small', 'short']),
    e('Small înseamnă...', 'Ce înseamnă small?', 'mic', ['mare', 'lung']),
    e('Long înseamnă...', 'Ce înseamnă long?', 'lung', ['scurt', 'înalt']),
    e('Tall înseamnă...', 'Ce înseamnă tall?', 'înalt', ['scund', 'mic']),
    e('Contrariul lui tall este...', 'Care este contrariul lui tall?', 'short', ['big', 'long']),
    e('A short pencil este un creion...', 'A short pencil. Cum este creionul?', 'scurt', ['lung', 'înalt']),
  ];
}
