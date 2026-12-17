// Limba modernă 1 (engleză), clasa a II-a: Felicitarea (Happy Birthday! Merry Christmas! Happy Easter! Happy New Year!) și cum se scrie: Dear…, urarea, Love…. Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-felicitarea', titlu: 'Happy Birthday! Scriem o felicitare', icon: '💌', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-felicitarea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Merry Christmas and a Happy New Year', 'Have a great day', 'Merry Christmas', 'Happy Birthday', 'Happy New Year', 'Happy Easter', 'Dear Granny', 'Hello, Tom', 'Love, Tom', 'Very good', 'Well done', 'Dear Ana', 'Dear Mum', 'Dear Tom', 'granny', 'Hello', 'Dear', 'Love', 'Yes'];
export const CAPITOLE = ['Pornim', 'Urările', 'Felicitarea', 'Scriem una', 'Regula'];

const FELICITARE = { k: 'plic', e: '💌', x: 560, y: 90, m: 80 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi scriem o felicitare în engleză, pentru o zi de sărbătoare.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești urările? Happy Birthday: La mulți ani! Merry Christmas: Crăciun fericit! Happy Easter: Paște fericit!', s: { obiecte: rand([['tort', '🎂', 'Happy Birthday!'], ['brad', '🎄', 'Merry Christmas!'], ['ou', '🥚', 'Happy Easter!']], 130, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Mai învățăm una: Happy New Year! Adică: La mulți ani, de Anul Nou! O spunem în noaptea dintre ani, la miezul nopții.', s: { obiecte: [{ k: 'artificii', e: '🎆', l: 'Happy New Year!', x: 312, y: 130, m: 120 }] } },
  { c: 'B', q: { text: '🎆 E noaptea de Anul Nou. Ce urăm?', rostit: 'E noaptea de Anul Nou. Ce urăm?', var: ['Happy New Year!', 'Happy Easter!', 'Merry Christmas!'], corect: 'Happy New Year!', bine: 'Very good! Happy New Year!', rau: 'De Anul Nou urăm Happy New Year!' }, s: { obiecte: [{ k: 'artificii', e: '🎆', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O felicitare are trei părți. Sus scriem cui i-o trimitem: Dear Ana. Adică: dragă Ana.', s: { obiecte: [FELICITARE], creta: ['Dear Ana,'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'La mijloc scriem urarea: Happy Birthday! Putem adăuga: Have a great day! Adică: să ai o zi minunată!', s: { obiecte: [FELICITARE], creta: ['Dear Ana,', 'Happy Birthday!', 'Have a great day!'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Jos ne semnăm: Love, Tom. Adică: cu drag, Tom.', s: { obiecte: [FELICITARE], creta: ['Dear Ana,', 'Happy Birthday!', 'Have a great day!', 'Love, Tom'], cretaY: 60 } },
  { c: 'C', poza: 'gandeste', t: 'Deci întâi Dear și numele, apoi urarea, iar la final Love și numele nostru!' },
  { c: 'B', q: { text: 'Cu ce începe felicitarea?', var: ['Dear Ana', 'Love, Tom', 'Happy Easter!'], corect: 'Dear Ana', bine: 'Well done! Începem cu Dear și numele celui care primește felicitarea.', rau: 'Felicitarea începe cu Dear și numele: Dear Ana.' } },
  { c: 'B', q: { text: 'Ce înseamnă Love, la finalul felicitării?', var: ['cu drag', 'dragă', 'la mulți ani'], corect: 'cu drag', bine: 'Yes! Love, Tom înseamnă cu drag, Tom.', rau: 'La final, Love înseamnă cu drag. Dear înseamnă dragă.' }, s: { obiecte: [FELICITARE], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum scriem o felicitare de Crăciun pentru bunica. Bunica se spune granny. Dear Granny, Merry Christmas and a Happy New Year! Love, Tom.', s: { obiecte: [{ ...FELICITARE, e: '🎄' }], creta: ['Dear Granny,', 'Merry Christmas', 'and a Happy New Year!', 'Love, Tom'], cretaY: 60 } },
  { c: 'C', poza: 'bucuros', t: 'Eu scriu una pentru mama: Dear Mum, Happy Birthday!', s: { obiecte: [{ ...FELICITARE, e: '🎂' }], creta: ['Dear Mum,', 'Happy Birthday!'], cretaY: 60 } },
  { c: 'B', q: { text: '🎄 Felicitare de Crăciun. Dear Granny, ...', rostit: 'O felicitare de Crăciun pentru bunica. Ce urare scrii?', var: ['Merry Christmas!', 'Happy Birthday!', 'Happy Easter!'], corect: 'Merry Christmas!', bine: 'Very good! Dear Granny, Merry Christmas!', rau: 'De Crăciun scriem Merry Christmas!' }, s: { obiecte: [{ ...FELICITARE, e: '🎄' }], creta: [] } },
  { c: 'B', q: { text: 'Cum se termină felicitarea?', var: ['Love, Tom', 'Dear Tom', 'Hello, Tom'], corect: 'Love, Tom', bine: 'Yes! La final scriem Love și numele nostru.', rau: 'Felicitarea se termină cu Love și numele nostru: Love, Tom.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: felicitarea începe cu Dear și numele, apoi scriem urarea, iar la final Love și numele nostru. Fă o felicitare pentru cineva drag!', s: { obiecte: [], card: { titlu: '⭐ Felicitarea', randuri: ['Sus: Dear Ana,', 'La mijloc: Happy Birthday!', 'Jos: Love, Tom'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Happy Birthday: La mulți ani. Merry Christmas: Crăciun fericit. Happy Easter: Paște fericit. Happy New Year: La mulți ani, de Anul Nou. Dear: dragă, Love: cu drag.' });
  return [
    e('Happy New Year! urăm...', 'Când urăm Happy New Year?', 'de Anul Nou', ['de Paște', 'de Crăciun']),
    e('Dear Ana înseamnă...', 'Ce înseamnă Dear Ana?', 'Dragă Ana', ['Cu drag, Ana', 'La revedere, Ana']),
    e('Love, Tom scriem...', 'Unde scriem Love, Tom?', 'la final', ['la început', 'la mijloc']),
    e('🎂 E ziua Anei. Ce urare scrii?', 'E ziua Anei. Ce urare scrii?', 'Happy Birthday!', ['Happy Easter!', 'Merry Christmas!']),
    e('Have a great day! înseamnă...', 'Ce înseamnă Have a great day?', 'O zi minunată!', ['Bună dimineața!', 'Pe mâine!']),
    e('Granny înseamnă...', 'Ce înseamnă granny?', 'bunica', ['mama', 'sora']),
  ];
}
