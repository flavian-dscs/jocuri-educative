// Comunicare în limba română, clasa pregătitoare: Cuvântul. Fiecare cuvânt înseamnă ceva: potrivim cuvântul
// rostit cu imaginea, descoperim ce înseamnă un cuvânt nou și îl folosim într-o propoziție. Profesor: Bipo.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cp-cuvantul', titlu: 'Fiecare cuvânt înseamnă ceva', icon: '💬', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-cuvantul'] };
export const CAPITOLE = ['Pornim', 'Cuvânt și imagine', 'Cuvinte noi', 'Încearcă tu', 'Regula'];

const unu = (k, e, l) => [{ k, e, l, x: 312, y: 140, m: 130 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi descoperim un secret: fiecare cuvânt pe care îl spunem înseamnă ceva.' },
  { c: 'C', poza: 'gandeste', t: 'Cum adică înseamnă ceva?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când spun cuvântul măr, tu te gândești imediat la un fruct rotund și gustos. Cuvântul măr ne aduce în minte mărul.', s: { obiecte: [...unu('mar', '🍎', 'măr'), ...randCuv([['wm', 'măr']], 290, { m: 36 })] } },
  { c: 'B', poza: 'arata', t: 'Când spun pisică, te gândești la animăluțul care toarce. Când spun minge, te gândești la jucăria rotundă.', s: { obiecte: rand([['p', '🐱', 'pisică'], ['mi', '⚽', 'minge']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Ascultă cuvântul: „umbrelă”. Ce imagine se potrivește?', rostit: 'Ascultă cuvântul umbrelă. Ce imagine se potrivește?', var: ['☂️', '🎩', '🧦'], corect: '☂️', bine: 'Bravo! Umbrela ne apără de ploaie.', rau: 'Umbrela este cea care ne apără de ploaie: ☂️.' }, s: { obiecte: randCuv([['wu', 'umbrelă']], 150, { m: 40 }) } },
  { cap: 2, c: 'B', poza: 'gandeste', t: 'Dar dacă spun pirulu? Te gândești la ceva?', s: { obiecte: randCuv([['wp', 'pirulu']], 150, { m: 40 }) } },
  { c: 'C', poza: 'gandeste', t: 'Nu… nu știu ce este un pirulu!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pirulu nu înseamnă nimic. Este doar un șir de sunete. Un cuvânt adevărat înseamnă ceva.', s: { obiecte: [{ k: 'wp', w: 'pirulu', box: true, m: 40, x: 312, y: 150, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Când auzim un cuvânt nou, întrebăm ce înseamnă. De exemplu, iglu este o căsuță făcută din gheață.', s: { obiecte: [...unu('ig', '🛖', 'iglu'), { k: 'gh', e: '🧊', x: 470, y: 150, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Acum folosim cuvântul nou într-o propoziție: Eschimosul doarme în iglu.', s: { obiecte: [...unu('ig', '🛖', 'iglu'), ...randCuv([['pr', 'Eschimosul doarme în iglu.']], 300, { m: 28 })] } },
  { cap: 3, c: 'B', q: { text: 'Care dintre acestea este un cuvânt adevărat, care înseamnă ceva?', rostit: 'Care dintre acestea este un cuvânt adevărat, care înseamnă ceva?', var: ['lună', 'tuplă', 'rimoc'], corect: 'lună', bine: 'Corect! Luna strălucește noaptea pe cer.', rau: 'Lună este un cuvânt adevărat: luna strălucește noaptea pe cer.' }, s: { obiecte: unu('l', '🌙', '?') } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul „ghiozdan”?', rostit: 'Ce înseamnă cuvântul ghiozdan?', var: ['geanta pentru școală', 'o mâncare', 'o floare'], corect: 'geanta pentru școală', bine: 'Bravo! În ghiozdan îți pui cărțile și creioanele.', rau: 'Ghiozdanul este geanta în care duci cărțile la școală.' }, s: { obiecte: unu('gh', '🎒', 'ghiozdan') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare cuvânt înseamnă ceva. Când auzi un cuvânt nou, întreabă ce înseamnă și folosește-l într-o propoziție.', s: { obiecte: [], card: { titlu: '⭐ Cuvântul', randuri: ['Fiecare cuvânt înseamnă ceva.', 'Cuvânt nou? Întreb ce înseamnă.', 'Îl folosesc într-o propoziție.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te la ce îți aduce în minte cuvântul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce imagine se potrivește cu cuvântul „casă”?', 'Ce imagine se potrivește cu cuvântul casă?', '🏠', ['🚗', '🌳']),
    e('Ce imagine se potrivește cu cuvântul „pește”?', 'Ce imagine se potrivește cu cuvântul pește?', '🐟', ['🐦', '🐢']),
    e('Ce imagine se potrivește cu cuvântul „soare”?', 'Ce imagine se potrivește cu cuvântul soare?', '☀️', ['⭐', '☁️']),
    e('Care este un cuvânt adevărat?', 'Care dintre acestea este un cuvânt adevărat?', 'floare', ['bamuz', 'tirofă'], 'Un cuvânt adevărat înseamnă ceva.'),
    e('Ce înseamnă „pantofi”?', 'Ce înseamnă cuvântul pantofi?', 'îi purtăm în picioare', ['îi mâncăm', 'cântă dimineața']),
    e('Ce înseamnă „brutar”?', 'Ce înseamnă cuvântul brutar?', 'omul care face pâine', ['un fel de pasăre', 'o jucărie']),
  ];
}
