// Arte vizuale și abilități practice, clasa I: hașura (linii paralele verticale, orizontale, oblice;
// dese și rare; încrucișată), elementele grafice și decorațiile care pregătesc scrisul. Profesor: Penso.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-arte-hasurare', titlu: 'Hașuri și elemente grafice', icon: '✏️', clasa: 1, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['1-arte-hasurare-caligrafie'] };
export const CAPITOLE = ['Pornim', 'Hașura', 'Elemente grafice', 'Decorăm', 'Regula'];

// un cartonaș cu un model desenat din semne și o etichetă dedesubt
const model = (k, w, l, x, y, alt = {}) => ({ k, w, l, box: true, m: 30, x, y, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi umplem forme cu hașuri și facem decorații care ne pregătesc mâna pentru scris.' },
  { c: 'B', poza: 'arata', t: 'Întâi ținem creionul corect: între degetul mare și arătător, sprijinit pe degetul mijlociu. Nu îl strângem prea tare.', s: { obiecte: rand([['creion', '✏️'], ['mana', '✍️']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Și spatele îl țin drept, cu tălpile pe podea!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hașura înseamnă multe linii trase una lângă alta, la aceeași distanță. Cu ea umplem o formă desenată.', s: { obiecte: [model('vert', '| | | | | |', 'hașură', 312, 150, { m: 40 })] } },
  { c: 'B', poza: 'arata', t: 'Liniile pot fi verticale, de sus în jos, orizontale, de la stânga la dreapta, sau oblice, adică aplecate.', s: { obiecte: [model('vert', '| | | | |', 'verticale', 130, 150), model('oriz', '☰ ☰', 'orizontale', 312, 150), model('obl', '/ / / / /', 'oblice', 494, 150)] } },
  { c: 'B', q: { text: 'Cum sunt așezate liniile unei hașuri?', var: ['una lângă alta', 'încâlcite', 'una peste alta'], corect: 'una lângă alta', bine: 'Corect! Liniile hașurii stau una lângă alta, la aceeași distanță.', rau: 'La hașură, liniile stau una lângă alta, ca dinții unui pieptene.' } },
  { c: 'B', poza: 'arata', t: 'Dacă liniile sunt dese, forma pare mai închisă. Dacă sunt rare, pare mai deschisă. Așa desenăm umbra!', s: { obiecte: [model('dese', '|||||||||||', 'dese: închis', 190, 150), model('rare', '|   |   |   |', 'rare: deschis', 434, 150)] } },
  { c: 'B', poza: 'arata', t: 'Când tragem linii într-o direcție și apoi altele peste ele, în altă direcție, facem hașura încrucișată. Arată ca o plasă.', s: { obiecte: [model('incr', '# # # # #', 'încrucișată', 312, 150, { m: 40 })] } },
  { c: 'B', q: { text: 'Vrem ca norul de ploaie să pară mai închis. Cum tragem liniile?', var: ['mai dese', 'mai rare', 'deloc'], corect: 'mai dese', bine: 'Bravo! Liniile dese fac norul mai închis.', rau: 'Liniile dese întunecă forma, iar cele rare o luminează.' }, s: { obiecte: [{ k: 'nor', e: '🌧️', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ies din contur?' },
  { c: 'B', poza: 'bucuros', t: 'Tragem încet și ne oprim la linia formei. Dacă ieșim puțin, nu-i nimic: data viitoare mâna ascultă mai bine.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Elementele grafice sunt semnele din care se fac literele: punctul, bastonașul, bastonașul cu întoarcere, zala, ovalul și semiovalul.', s: { obiecte: randCuv([['punct', '•'], ['baston', '|'], ['intoarcere', 'ɩ'], ['zala', 'ℓ'], ['oval', 'O'], ['semioval', 'C']], 150, { m: 40 }) } },
  { c: 'B', poza: 'arata', t: 'Când le repetăm în șir, mâna se dezmorțește și scrisul iese mai frumos. Scrisul frumos și îngrijit se numește caligrafie.' },
  { c: 'B', q: { text: 'Ce înseamnă caligrafie?', var: ['scris frumos', 'pictură cu pete', 'modelaj'], corect: 'scris frumos', bine: 'Corect! Caligrafia este scrisul frumos și îngrijit.', rau: 'Caligrafia înseamnă scris frumos.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Din elementele grafice facem decorații: valuri pe o felicitare, bucle pe un ou, zigzaguri pe un fular.', s: { obiecte: rand([['felicitare', '💌'], ['ou', '🥚'], ['fular', '🧣']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut un chenar din bucle pe toată marginea paginii!' },
  { c: 'B', q: { text: 'Ce urmează în chenar: buclă, bastonaș, buclă, bastonaș...', var: ['buclă', 'oval', 'punct'], corect: 'buclă', bine: 'Bravo! Modelul se repetă: buclă, bastonaș.', rau: 'După bastonaș vine din nou bucla.' }, s: { obiecte: [model('chenar', 'ℓ | ℓ | ℓ | ?', 'chenar', 312, 150, { m: 40 })] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: hașura are linii una lângă alta. Elementele grafice, repetate cu răbdare, ne pregătesc pentru scrisul frumos.', s: { obiecte: [], card: { titlu: '⭐ Hașuri și elemente grafice', randuri: ['Hașura: linii una lângă alta', 'Dese: mai închis · Rare: mai deschis', 'Elementele grafice pregătesc scrisul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hașura: linii una lângă alta. Dese = mai închis, rare = mai deschis. Încrucișată = ca o plasă.' });
  return [
    e('Liniile trase una lângă alta, ca să umplem o formă, fac...', null, 'o hașură', ['o pată', 'un colaj']),
    e('Liniile trase de sus în jos sunt...', null, 'verticale', ['orizontale', 'oblice']),
    e('Liniile dese fac forma să pară mai...', null, 'închisă', ['deschisă', 'mare']),
    e('Liniile în două direcții, ca o plasă, fac hașura...', null, 'încrucișată', ['rotundă', 'ruptă']),
    e('✏️ Creionul îl ținem cu...', 'Cu câte degete ținem creionul?', 'trei degete', ['tot pumnul', 'un deget']),
    e('Scrisul frumos și îngrijit se numește...', null, 'caligrafie', ['fotografie', 'modelaj']),
  ];
}
