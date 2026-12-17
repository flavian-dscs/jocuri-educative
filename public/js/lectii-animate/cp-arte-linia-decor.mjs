// Arte vizuale și abilități practice, clasa pregătitoare: Desenăm cu linii: linia modulată, repetiția, decorații. Profesor: Penso.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-linia-decor', titlu: 'Desenăm cu linii și decorăm', icon: '〰️', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-linia-modulata-decoratii'] };
export const CAPITOLE = ['Pornim', 'Linia groasă și subțire', 'Repetăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi desenăm doar cu linii și facem decorații frumoase.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dacă apăsăm mai tare, linia iese groasă. Dacă apăsăm ușor, iese subțire. O linie care se îngroașă și se subțiază se numește linie modulată.', s: { obiecte: randCuv([['groasa', '▬ groasă'], ['subtire', '— subțire']], 150) } },
  { c: 'B', q: { text: 'Cum facem o linie groasă?', var: ['apăsăm mai tare', 'nu apăsăm deloc', 'închidem ochii'], corect: 'apăsăm mai tare', bine: 'Corect! Apăsarea face linia mai groasă.', rau: 'Când apăsăm mai tare, linia iese groasă.' } },
  { c: 'B', poza: 'arata', t: 'Cu linia modulată desenăm frunze, petale și valuri, care par vii.', s: { obiecte: rand([['frunza', '🍃'], ['petala', '🌸'], ['val', '🌊']], 150, { m: 90 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când desenăm același semn de mai multe ori, unul după altul, facem o repetiție. Așa apar chenarele și decorațiile.', s: { obiecte: randCuv([['r1', '○ ○ ○ ○'], ['r2', '/\\/\\/\\/\\'], ['r3', '● ○ ● ○']], 150, { m: 26 }) } },
  { c: 'C', poza: 'bucuros', t: 'Ca pe marginea farfuriei de la bunica!' },
  { c: 'B', q: { text: 'Ce urmează în șir: punct, cerc, punct, cerc, punct...', var: ['cerc', 'triunghi', 'stea'], corect: 'cerc', bine: 'Bravo! Ai continuat repetiția.', rau: 'După punct vine cerc: se repetă punct, cerc.' }, s: { obiecte: randCuv([['s', '● ○ ● ○ ● ?']], 150) } },
  { c: 'B', poza: 'arata', t: 'Putem decora un ou, o cană sau o felicitare cu linii, puncte și zigzaguri care se repetă.', s: { obiecte: rand([['ou', '🥚'], ['cana', '☕'], ['felicitare', '💌']], 150, { m: 90 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: apăsăm mai tare pentru linii groase, ușor pentru linii subțiri, și repetăm semnele ca să decorăm.', s: { obiecte: [], card: { titlu: '⭐ Linii și decorații', randuri: ['Tare: linie groasă', 'Ușor: linie subțire', 'Repet semnul: decorație'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Apăsăm tare pentru linie groasă și ușor pentru linie subțire. Repetiția înseamnă același semn, din nou și din nou.' });
  return [
    e('Ca să fac o linie subțire, apăs...', null, 'ușor', ['foarte tare', 'cu pumnul']),
    e('/\\/\\/\\ Zigzagul este o linie...', 'Zigzagul este o linie...', 'frântă', ['dreaptă', 'rotundă']),
    e('Ce urmează: ▲ ● ▲ ● ▲ ...', 'Triunghi, cerc, triunghi, cerc, triunghi. Ce urmează?', 'cerc', ['triunghi', 'pătrat']),
    e('Un chenar e făcut din semne care se...', null, 'repetă', ['șterg', 'ascund']),
    e('🥚 Ce putem decora cu linii și puncte?', 'Ce putem decora cu linii și puncte?', 'un ou', ['o ploaie', 'un vânt']),
  ];
}
