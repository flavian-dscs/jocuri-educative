// Limba modernă 1 (engleză), clasa a IV-a: Cum ajung la...? Indicații de orientare și harta comorii (left, right; Go straight
// on. Turn left. Turn right. Stop! Take five steps.; săgețile pe harta comorii: Where is the treasure? It’s under the tree.;
// Excuse me, how do I get to the park? Go straight on and turn left. The park is on the right.). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-indicatii-de-orientare', titlu: 'Turn left! Indicații și harta comorii', icon: '🗺️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-indicatii-de-orientare'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Go straight on. Take three steps. Turn right. Take two steps. Stop!', 'Go straight on. Turn right. Take three steps. It’s under the chair!', 'Excuse me, how do I get to the park? It’s on the right', 'Go straight on and turn left. The park is on the right', 'Go straight on. Turn left. Turn right. Stop!', 'Where is the treasure? It’s under the tree', 'Excuse me, how do I get to the museum?', 'Excuse me, how do I get to the park?', 'The treasure is under the tree', 'How do I get to the station?', 'Turn right. Take four steps', 'Turn left. Take five steps', 'Turn left. Take four steps', 'What’s the weather like?', 'How old is the station?', 'The shop is on the left', 'Where is the treasure?', 'It’s behind the rock', 'It’s under the tree', 'Where do you live?', 'It’s in the river', 'Take three steps', 'how do I get to', 'Take five steps', 'Take four steps', 'Go straight on', 'Take two steps', 'under the tree', 'on the right', 'on the left', 'straight on', 'Turn left!', 'Turn right', 'Excuse me', 'Turn left', 'Very good', 'Well done', 'Hello', 'right', 'Stop!', 'left', 'step', 'Stop'];
export const CAPITOLE = ['Pornim', 'Indicațiile', 'Harta comorii', 'Cum ajung la...?', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// harta comorii: pornim de la steag, trei pași în sus, apoi doi pași la dreapta, până la copac
const HARTA = [
  et('titlu', 'TREASURE MAP', 312, 30, '#fde68a', 22),
  ob('start', '🚩', 'start', 152, 320, 40), ob('copac', '🌳', 'tree', 312, 115, 64), ob('comoara', '💰', '', 312, 152, 26),
  ob('piatra', '🪨', 'rock', 480, 140, 50), ob('rau', '🌊', 'river', 480, 290, 50), ob('casa', '🏚️', 'old house', 312, 290, 50),
];
const SAGETI = [
  ob('s1', '⬆️', '', 152, 290, 30), ob('s2', '⬆️', '', 152, 230, 30), ob('s3', '⬆️', '', 152, 170, 30),
  ob('s4', '➡️', '', 200, 140, 30), ob('s5', '➡️', '', 260, 140, 30),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi devenim exploratori! Învățăm să dăm și să urmăm indicații în engleză, apoi căutăm o comoară pe hartă.', s: { obiecte: [ob('harta', '🗺️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'O comoară? Abia aștept s-o găsesc!' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi: left înseamnă stânga, iar right înseamnă dreapta. Ridică mâna stângă: left! Acum mâna dreaptă: right!', s: { obiecte: [ob('st', '⬅️', 'left', 200, 140, 100), ob('dr', '➡️', 'right', 424, 140, 100)] } },
  { c: 'B', poza: 'arata', t: 'Mergi înainte se spune Go straight on. Ia-o la stânga: Turn left. Ia-o la dreapta: Turn right. Iar când trebuie să te oprești: Stop!', s: { obiecte: [ob('a', '⬆️', 'Go straight on.', 90, 140, 64), ob('b', '⬅️', 'Turn left.', 237, 140, 64), ob('c', '➡️', 'Turn right.', 386, 140, 64), ob('d', '🛑', 'Stop!', 534, 140, 64)] } },
  { c: 'B', q: { text: '➡️ Turn right înseamnă...', rostit: 'Ce înseamnă Turn right?', var: ['Ia-o la dreapta.', 'Ia-o la stânga.', 'Mergi înainte.'], corect: 'Ia-o la dreapta.', bine: 'Very good! right înseamnă dreapta.', rau: 'right înseamnă dreapta, deci Turn right înseamnă Ia-o la dreapta.' }, s: { obiecte: [ob('c', '➡️', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Spunem și câți pași facem: Take five steps. Fă cinci pași. Take two steps. Fă doi pași. step înseamnă pas.', s: { obiecte: [ob('pasi', '👣', '', 312, 110, 100)], creta: ['Take five steps.', 'Take two steps.'], cretaY: 230 } },
  { c: 'B', q: { text: '⬆️ Cum spui: Mergi înainte.', rostit: 'Cum spui în engleză: Mergi înainte.', var: ['Go straight on.', 'Turn left.', 'Stop!'], corect: 'Go straight on.', bine: 'Well done! straight on înseamnă drept înainte.', rau: 'Mergi înainte se spune Go straight on. Turn left înseamnă la stânga.' }, s: { obiecte: [ob('a', '⬆️', '', 312, 150, 130)] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Iată harta comorii! Pornim de la steag. Ascultă indicațiile: Go straight on. Take three steps. Turn right. Take two steps. Stop!', s: { obiecte: HARTA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desenăm săgețile pe hartă: trei săgeți în sus, pentru cei trei pași înainte, apoi două săgeți spre dreapta. Am ajuns la copac! The treasure is under the tree. Comoara e sub copac.', s: { obiecte: [...HARTA.map((o) => (o.k === 'comoara' ? { ...o, lumina: true } : o)), ...SAGETI] } },
  { c: 'B', q: { text: 'Where is the treasure?', rostit: 'Where is the treasure? Unde este comoara?', var: ['It’s under the tree.', 'It’s behind the rock.', 'It’s in the river.'], corect: 'It’s under the tree.', bine: 'Very good! Comoara este sub copac: under the tree.', rau: 'Săgețile ne-au dus la copac, iar comoara stă sub el: It’s under the tree.' } },
  { c: 'B', q: { text: '⬅️ 👣👣👣👣 Ce indicație este?', rostit: 'Săgeata arată spre stânga, iar dedesubt sunt patru pași. Ce indicație este?', var: ['Turn left. Take four steps.', 'Turn right. Take four steps.', 'Turn left. Take five steps.'], corect: 'Turn left. Take four steps.', bine: 'Well done! Stânga și patru pași.', rau: 'Săgeata spre stânga înseamnă Turn left, iar patru pași, Take four steps.' }, s: { obiecte: [ob('a', '⬅️', '', 312, 100, 100), ob('b', '👣👣👣👣', '', 312, 220, 50)] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'În oraș, când nu știm drumul, întrebăm politicos: Excuse me, how do I get to the park? Scuzați-mă, cum ajung la parc? Răspunsul: Go straight on and turn left. The park is on the right.', s: { obiecte: [], creta: ['Excuse me,', 'how do I get to the park?', 'Go straight on and turn left.', 'The park is on the right.'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Atenție: Turn right îți spune încotro să mergi. on the right îți spune unde se află locul: pe dreapta. La fel: on the left, pe stânga.', s: { obiecte: [ob('a', '➡️', 'Turn right.', 200, 140, 90), ob('b', '🌳', 'on the right', 424, 140, 90)], creta: [] } },
  { c: 'B', q: { text: 'Cum întrebi politicos drumul spre muzeu?', var: ['Excuse me, how do I get to the museum?', 'Where do you live?', 'What’s the weather like?'], corect: 'Excuse me, how do I get to the museum?', bine: 'Very good! Excuse me este politicos, iar how do I get to înseamnă cum ajung la.', rau: 'Drumul îl întrebăm așa: Excuse me, how do I get to the museum?' } },
  { c: 'B', poza: 'arata', t: 'Un sfat important: pe stradă, drumul îl întrebi doar împreună cu un adult din familie sau de la oameni de încredere, ca un polițist ori un vânzător dintr-un magazin.', s: { obiecte: [ob('p', '👮', '', 312, 140, 110)] } },
  { c: 'C', poza: 'bucuros', t: 'Am ascuns o surpriză pentru tine: Go straight on. Turn right. Take three steps. It’s under the chair!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte indicațiile de orientare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Turn left!', randuri: ['left: stânga · right: dreapta', 'Go straight on. Turn left. Turn right. Stop!', 'Take five steps. · Where is the treasure? It’s under the tree.', 'Excuse me, how do I get to the park? It’s on the right.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Left: stânga. Right: dreapta. Go straight on: mergi înainte. Turn left: ia-o la stânga. Turn right: ia-o la dreapta. Take five steps: fă cinci pași. On the right: pe dreapta.' });
  return [
    e('Left înseamnă...', 'Ce înseamnă left?', 'stânga', ['dreapta', 'înainte']),
    e('Stop! înseamnă...', 'Ce înseamnă Stop?', 'Oprește-te!', ['Pornește!', 'Întoarce-te!']),
    e('Cum spui: Ia-o la stânga.', 'Cum spui în engleză: Ia-o la stânga.', 'Turn left.', ['Turn right.', 'Go straight on.']),
    e('Take three steps înseamnă...', 'Ce înseamnă Take three steps?', 'Fă trei pași.', ['Urcă trei trepte.', 'Ia trei pietre.']),
    e('The shop is on the left înseamnă...', 'Ce înseamnă The shop is on the left?', 'Magazinul este pe stânga.', ['Magazinul este pe dreapta.', 'Magazinul este închis.']),
    e('Cum ajung la...? se spune...', 'Cum spui în engleză: Cum ajung la gară?', 'How do I get to the station?', ['Where do you live?', 'How old is the station?']),
  ];
}
