// Limba modernă 1 (engleză), clasa pregătitoare: Cântece, rime și mesaje trăsnite. Profesor: Feni.
// Rimele folosite sunt populare, vechi, cântate de copiii din toată lumea.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-engleza-cantece', titlu: 'Rhymes: cântece și rime în engleză', icon: '🎵', clasa: 0, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['0-limba-moderna-cantece-rime'] };
export const STRAINE = ['Rhymes', 'One, two, buckle my shoe', 'Three, four, knock at the door', 'Rain, rain, go away', 'buckle my shoe', 'knock at the door', 'go away', 'shoe', 'door', 'rain', 'Very good', 'Yes', 'Hello', 'Three, four', 'one', 'two', 'three', 'four'];
export const CAPITOLE = ['Pornim', 'Rima cu numere', 'Rima ploii', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Copiii din țările unde se vorbește engleza au rime vechi, ca numărătorile noastre. Azi le învățăm!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: One, two, buckle my shoe. Unu, doi, îmi închei pantoful.', s: { obiecte: [{ k: 'd', e: '👞', x: 312, y: 110, m: 100 }], creta: ['One, two, buckle my shoe.'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Three, four, knock at the door. Trei, patru, bat la ușă.', s: { obiecte: [{ k: 'd', e: '🚪', x: 312, y: 110, m: 100 }], creta: ['Three, four, knock at the door.'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Shoe și two sună la fel! E o rimă!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Rima înseamnă cuvinte care se termină la fel. Two și shoe, four și door.' },
  { c: 'B', q: { text: 'Ce facem la Three, four?', var: ['bat la ușă', 'îmi închei pantoful', 'dorm'], corect: 'bat la ușă', bine: 'Very good! Knock at the door!', rau: 'Three, four, knock at the door: bat la ușă.' }, s: { obiecte: [], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Altă rimă, pentru zilele ploioase: Rain, rain, go away! Ploaie, ploaie, du-te!', s: { obiecte: [{ k: 'd', e: '🌧️', x: 312, y: 110, m: 100 }], creta: ['Rain, rain, go away!'], cretaY: 260 } },
  { c: 'B', q: { text: '🌧️ Ce înseamnă rain?', rostit: 'Ce înseamnă rain?', var: ['ploaie', 'soare', 'zăpadă'], corect: 'ploaie', bine: 'Yes! Rain este ploaia.', rau: 'Rain înseamnă ploaie.' }, s: { obiecte: [{ k: 'd', e: '🌧️', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', q: { text: 'Ce cuvânt rimează cu two?', var: ['shoe', 'door', 'rain'], corect: 'shoe', bine: 'Corect! Two, shoe!', rau: 'Two rimează cu shoe.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: rimele au cuvinte care se termină la fel. Spune-le cu ritm și bate din palme!', s: { obiecte: [], card: { titlu: '⭐ Rhymes', randuri: ['One, two, buckle my shoe', 'Three, four, knock at the door', 'Rain, rain, go away!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Two rimează cu shoe, four cu door. Rain înseamnă ploaie, door înseamnă ușă, shoe înseamnă pantof.' });
  return [
    e('👞 Shoe înseamnă...', 'Ce înseamnă shoe?', 'pantof', ['ușă', 'ploaie']),
    e('🚪 Door înseamnă...', 'Ce înseamnă door?', 'ușă', ['pantof', 'masă']),
    e('Ce rimează cu four?', null, 'door', ['shoe', 'rain']),
    e('Rain, rain, ...', 'Rain, rain, și apoi?', 'go away!', ['buckle my shoe!', 'knock at the door!']),
    e('Cuvintele care se termină la fel fac o...', null, 'rimă', ['ceartă', 'pauză']),
  ];
}
