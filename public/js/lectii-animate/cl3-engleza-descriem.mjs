// Limba modernă 1 (engleză), clasa a III-a: Descriem o persoană: prietenul, colegul de bancă (tall, short; long, short, blonde, brown hair; blue, brown, green eyes; He's got, She's got; kind, funny, clever). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-descriem', titlu: 'My best friend: descriem o persoană', icon: '🧑‍🤝‍🧑', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-descriem-o-persoana'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My best friend is Ioana. She’s tall. She’s got long blonde hair and green eyes. She’s kind and funny.', 'She’s short. She’s got long brown hair and blue eyes.', 'He’s tall. He’s got short black hair and green eyes.', 'She’s got long brown hair and blue eyes.', 'My best friend is funny and kind!', 'He’s got short black hair.', 'She’s got long blonde hair', 'She’s got long brown hair.', 'He’s got short black hair', 'He’s got long red hair.', 'He’s tall. She’s short.', 'She’s got short hair.', 'She’s got long hair.', 'He’s got long hair.', 'kind, funny, clever', 'She’s got blue eyes', 'My friend is tall.', 'long blonde hair', 'blonde hair', 'brown eyes', 'brown hair', 'green eyes', 'green hair', 'short hair', 'blue eyes', 'long hair', 'She’s got', 'Very good', 'Well done', 'He’s got', 'has got', 'blonde', 'clever', 'black', 'brown', 'funny', 'Hello', 'She’s', 'short', 'eyes', 'hair', 'He’s', 'kind', 'tall', 'red', 'Yes'];
export const CAPITOLE = ['Pornim', 'Cum arată', "He's got, she's got", 'Cum este', 'Regula'];

const TOM = { k: 'tom', e: '👦🏻', l: 'Tom', x: 150, y: 110, m: 100 };
const ANA = { k: 'ana', e: '👧🏽', l: 'Ana', x: 150, y: 110, m: 100 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm să descriem o persoană în engleză: cel mai bun prieten sau colegul de bancă.' },
  { c: 'C', poza: 'bucuros', t: 'Colegul meu de bancă e cel mai amuzant din clasă!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu înălțimea. Înalt se spune tall, iar scund se spune short. My friend is tall. Prietenul meu e înalt.', s: { obiecte: [{ k: 'inalt', e: '🧍', l: 'tall', x: 200, y: 140, m: 150 }, { k: 'scund', e: '🧍', l: 'short', x: 424, y: 175, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Părul se spune hair. long hair, păr lung; short hair, păr scurt. Iar culoarea: black, negru; brown, șaten; blonde, blond; red, roșcat.', s: { obiecte: [{ k: 'p1', w: 'long hair', box: true, bg: '#fde68a', m: 24, x: 170, y: 80 }, { k: 'p2', w: 'short hair', box: true, bg: '#fde68a', m: 24, x: 454, y: 80 }, { k: 'p3', w: 'black', box: true, bg: '#374151', c: '#ffffff', m: 24, x: 110, y: 200 }, { k: 'p4', w: 'brown', box: true, bg: '#b45309', c: '#ffffff', m: 24, x: 250, y: 200 }, { k: 'p5', w: 'blonde', box: true, bg: '#fde047', m: 24, x: 390, y: 200 }, { k: 'p6', w: 'red', box: true, bg: '#fb923c', m: 24, x: 520, y: 200 }] } },
  { c: 'B', poza: 'arata', t: 'Ochii se spun eyes. blue eyes, ochi albaștri; green eyes, ochi verzi; brown eyes, ochi căprui.', s: { obiecte: [{ k: 'ochi', e: '👀', x: 312, y: 90, m: 90 }, { k: 'o1', w: 'blue eyes', box: true, bg: '#93c5fd', m: 24, x: 140, y: 220 }, { k: 'o2', w: 'green eyes', box: true, bg: '#86efac', m: 24, x: 312, y: 220 }, { k: 'o3', w: 'brown eyes', box: true, bg: '#d6a26a', m: 24, x: 484, y: 220 }] } },
  { c: 'B', q: { text: '👀 Ochi căprui se spune...', rostit: 'Cum spui în engleză: ochi căprui?', var: ['brown eyes', 'blue eyes', 'brown hair'], corect: 'brown eyes', bine: 'Very good! brown eyes, ochi căprui.', rau: 'Ochii sunt eyes, iar căprui se spune brown: brown eyes. hair este părul.' }, s: { obiecte: [{ k: 'ochi', e: '👀', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să spunem ce are cineva, folosim He’s got pentru un băiat și She’s got pentru o fată. Sunt forme scurte de la has got.', s: { obiecte: [{ ...TOM, x: 200 }, { ...ANA, x: 424 }], creta: ["He's got = he has got", "She's got = she has got"], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Uite-o pe Ana: She’s short. She’s got long brown hair and blue eyes.', s: { obiecte: [{ ...ANA, x: 312, y: 80, m: 90 }], creta: ["She's short.", "She's got long brown hair", 'and blue eyes.'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Și acum Tom: He’s tall. He’s got short black hair and green eyes.', s: { obiecte: [{ ...TOM, x: 312, y: 80, m: 90 }], creta: ["He's tall.", "He's got short black hair", 'and green eyes.'], cretaY: 170 } },
  { c: 'B', q: { text: '👦 Care descriere este pentru Tom?', rostit: 'Care descriere este pentru Tom?', var: ['He’s got short black hair.', 'She’s got long brown hair.', 'He’s got long red hair.'], corect: 'He’s got short black hair.', bine: 'Well done! Tom are părul scurt și negru.', rau: 'Tom este băiat și are părul scurt și negru: He’s got short black hair.' }, s: { obiecte: [{ ...TOM, x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', q: { text: 'Vorbim despre Ana: ... got blue eyes.', rostit: 'Vorbim despre Ana, care are ochi albaștri. Alegi He’s sau She’s?', var: ['She’s', 'He’s'], corect: 'She’s', bine: 'Yes! Ana e fată: She’s got blue eyes.', rau: 'Pentru o fată spunem She’s: She’s got blue eyes.' }, s: { obiecte: [{ ...ANA, x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem spune și cum e prietenul ca fire: kind, bun la suflet; funny, amuzant; clever, isteț.', s: { obiecte: [{ k: 'k1', e: '🤗', l: 'kind', x: 156, y: 130, m: 90 }, { k: 'k2', e: '😂', l: 'funny', x: 312, y: 130, m: 90 }, { k: 'k3', e: '🧠', l: 'clever', x: 468, y: 130, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum o descrie Mia pe colega ei de bancă: My best friend is Ioana. She’s tall. She’s got long blonde hair and green eyes. She’s kind and funny.', s: { obiecte: [{ k: 'mia', e: '👧🏼', l: 'Mia', x: 560, y: 60, m: 70 }], creta: ['My best friend is Ioana.', "She's tall.", "She's got long blonde hair", 'and green eyes.', "She's kind and funny."], cretaY: 110 } },
  { c: 'B', q: { text: 'Ce fel de păr are Ioana?', var: ['lung și blond', 'scurt și negru', 'lung și roșcat'], corect: 'lung și blond', bine: 'Very good! long blonde hair, păr lung și blond.', rau: 'Mia scrie: She’s got long blonde hair. Adică păr lung și blond.' } },
  { c: 'C', poza: 'bucuros', t: 'My best friend is funny and kind!' },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău! Gândește-te la colegul de bancă: e tall sau short? Ce păr are? Ce ochi are? Spune totul în engleză!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: spunem înălțimea cu He’s sau She’s, iar părul și ochii cu He’s got sau She’s got. La sfârșit spunem cum e la suflet.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Descriem o persoană', randuri: ['He’s tall. She’s short.', 'She’s got long brown hair and blue eyes.', 'He’s got short black hair.', 'kind, funny, clever'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hair: păr. Eyes: ochi. Tall: înalt, short: scund. He’s got, pentru un băiat; She’s got, pentru o fată. Kind: bun la suflet, funny: amuzant, clever: isteț.' });
  return [
    e('Hair înseamnă...', 'Ce înseamnă hair?', 'păr', ['ochi', 'față']),
    e('Ochi verzi se spune...', 'Cum spui în engleză: ochi verzi?', 'green eyes', ['blue eyes', 'green hair']),
    e('Funny înseamnă...', 'Ce înseamnă funny?', 'amuzant', ['înalt', 'bun la suflet']),
    e('👧 O fată are părul lung.', 'O fată are părul lung. Ce spui?', 'She’s got long hair.', ['He’s got long hair.', 'She’s got short hair.']),
    e('Tall înseamnă...', 'Ce înseamnă tall?', 'înalt', ['scund', 'blond']),
    e('Blonde hair înseamnă...', 'Ce înseamnă blonde hair?', 'păr blond', ['păr roșcat', 'păr negru']),
  ];
}
