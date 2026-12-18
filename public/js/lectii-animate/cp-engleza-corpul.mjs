// Limba modernă 1 (engleză), clasa pregătitoare: Corpul meu: câteva părți ale corpului. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-engleza-corpul', titlu: 'My body: părțile corpului', icon: '🙂', clasa: 0, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['0-limba-moderna-corpul'] };
export const STRAINE = ['Head, shoulders, knees and toes', 'head', 'eyes', 'nose', 'mouth', 'ears', 'hands', 'shoulders', 'knees', 'toes', 'Touch your nose', 'Very good', 'Yes', 'Hello', 'My body'];
export const CAPITOLE = ['Pornim', 'Fața', 'Mâinile și cântecul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi învățăm cum se numesc părțile corpului în engleză.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Capul este head. Ochii sunt eyes. Nasul este nose. Gura este mouth.', s: { obiecte: [{ k: 'cap', e: '🙂', l: 'head', x: 120, y: 130, m: 80 }, { k: 'ochi', e: '👀', l: 'eyes', x: 250, y: 130, m: 80 }, { k: 'nas', e: '👃', l: 'nose', x: 380, y: 130, m: 80 }, { k: 'gura', e: '👄', l: 'mouth', x: 510, y: 130, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Urechile sunt ears.', s: { obiecte: [{ k: 'ureche', e: '👂', l: 'ears', x: 312, y: 130, m: 110 }] } },
  { c: 'B', q: { text: '👃 Cum se spune nas în engleză?', rostit: 'Cum se spune nas în engleză?', var: ['nose', 'eyes', 'mouth'], corect: 'nose', bine: 'Very good! Nose!', rau: 'Nasul se spune nose.' }, s: { obiecte: [{ k: 'd', e: '👃', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: '👀 Ce sunt eyes?', rostit: 'Ce sunt eyes?', var: ['ochii', 'urechile', 'mâinile'], corect: 'ochii', bine: 'Yes! Eyes sunt ochii.', rau: 'Eyes înseamnă ochii.' }, s: { obiecte: [{ k: 'd', e: '👀', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mâinile sunt hands. Și există un cântec vechi, pe care îl cântă copiii din toată lumea: Head, shoulders, knees and toes. Cap, umeri, genunchi și degete!', s: { obiecte: [{ k: 'maini', e: '🙌', l: 'hands', x: 312, y: 120, m: 100 }], creta: ['Head, shoulders, knees and toes'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Cântăm și atingem fiecare parte!' },
  { c: 'B', q: { text: 'Cum se spune cap în engleză?', var: ['head', 'hands', 'ears'], corect: 'head', bine: 'Very good! Head.', rau: 'Capul se spune head.' }, s: { obiecte: [], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: head, eyes, nose, mouth, ears, hands. Arată-le când le spui!', s: { obiecte: [], card: { titlu: '⭐ My body', randuri: ['head: capul, eyes: ochii', 'nose: nasul, mouth: gura', 'ears: urechile, hands: mâinile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'head: capul, eyes: ochii, nose: nasul, mouth: gura, ears: urechile, hands: mâinile.' });
  return [
    e('👄 Gura se spune...', 'Cum se spune gura în engleză?', 'mouth', ['nose', 'head']),
    e('👂 Urechile se spun...', 'Cum se spun urechile în engleză?', 'ears', ['eyes', 'hands']),
    e('🙌 Hands înseamnă...', 'Ce înseamnă hands?', 'mâinile', ['picioarele', 'ochii']),
    e('Head înseamnă...', 'Ce înseamnă head?', 'capul', ['nasul', 'gura']),
    e('👀 Ochii se spun...', 'Cum se spun ochii în engleză?', 'eyes', ['ears', 'mouth']),
  ];
}
