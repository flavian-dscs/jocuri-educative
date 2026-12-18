// Limba modernă 1 (engleză), clasa a III-a: Personaje din desene animate: urmărim și înțelegem (a robot, a pirate, a superhero, a clever cat; can, can't; Can it jump? Yes, it can. No, it can't.; un episod scurt cu personaje inventate: Max, supereroul, și Robo, robotul). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-desene-animate', titlu: 'Cartoons: personaje din desene animate', icon: '📺', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-personaje-din-filme'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['a robot, a pirate, a superhero, a clever cat', 'Can it jump? Yes, it can. No, it can’t.', 'Help! The cat is in the tree!', 'I can swim! I can’t fly.', 'The superhero can’t fly.', 'Don’t worry! I can fly!', 'The cat is in the tree!', 'The superhero can swim.', 'The cat is in the tree', 'The superhero can fly.', 'The robot can’t swim.', 'The superhero can fly', 'The robot can’t fly.', 'Can the robot swim?', 'The robot can fly.', 'Can the cat jump?', 'The cat can jump', 'Thank you, Max!', 'I can’t climb.', 'Can you swim?', 'I can’t climb', 'No, it can’t.', 'a clever cat', 'Can it jump?', 'No, I can’t.', 'No, it can’t', 'Yes, it can.', 'a funny dog', 'a superhero', 'Don’t worry', 'Yes, I can.', 'Yes, it can', 'Yes, it is.', 'Very good', 'Well done', 'a pirate', 'cartoons', 'a robot', 'can fly', 'can’t', 'Hello', 'Help!', 'Help', 'can', 'Yes'];
export const CAPITOLE = ['Pornim', 'Personajele', "Can, can't", 'Urmărim un episod', 'Regula'];

const PERSONAJE = rand([['robot', '🤖', 'a robot'], ['pirat', '🏴‍☠️', 'a pirate'], ['erou', '🦸', 'a superhero']], 120, { m: 100 });
const MAX = { k: 'erou', e: '🦸', l: 'Max', x: 140, y: 130, m: 100 };
const ROBO = { k: 'robot', e: '🤖', l: 'Robo', x: 300, y: 150, m: 80 };
const COPAC = { k: 'copac', e: '🌳', x: 480, y: 130, m: 150 };
const PISICA = { k: 'pisica', e: '🐈', x: 480, y: 90, m: 50 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi ne uităm la desene animate în engleză: cunoaștem câteva personaje și înțelegem ce spun și ce pot face.' },
  { c: 'C', poza: 'bucuros', t: 'Eu mă uit la desene în fiecare sâmbătă dimineață!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În desenele animate, cartoons, apar des: un robot, a robot; un pirat, a pirate; și un supererou, a superhero.', s: { obiecte: PERSONAJE } },
  { c: 'B', poza: 'arata', t: 'Apar și animale care vorbesc: o pisică isteață, a clever cat, sau un cățel amuzant, a funny dog.', s: { obiecte: rand([['pisica', '🐈', 'a clever cat'], ['catel', '🐕', 'a funny dog']], 130, { m: 110 }) } },
  { c: 'B', q: { text: '🏴‍☠️ A pirate este...', rostit: 'Ce înseamnă a pirate?', var: ['un pirat', 'un robot', 'un supererou'], corect: 'un pirat', bine: 'Very good! a pirate, un pirat.', rau: 'a pirate este un pirat. Supereroul este a superhero.' }, s: { obiecte: [{ k: 'pirat', e: '🏴‍☠️', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să spunem ce poate face un personaj, folosim can: The superhero can fly. Supereroul poate să zboare.', s: { obiecte: [{ k: 'erou', e: '🦸', x: 312, y: 110, m: 120 }], creta: ['The superhero can fly.'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Ce nu poate face, spunem cu can’t: The robot can’t swim. Robotul nu poate să înoate.', s: { obiecte: [{ k: 'robot', e: '🤖', x: 312, y: 110, m: 120 }], creta: ["The robot can't swim."], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Întrebăm cu can la început: Can the cat jump? Poate pisica să sară? Răspundem scurt: Yes, it can sau No, it can’t.', s: { obiecte: [{ k: 'pisica', e: '🐈', x: 312, y: 110, m: 120 }], creta: ['Can the cat jump?', "Yes, it can. No, it can't."], cretaY: 270 } },
  { c: 'C', poza: 'bucuros', t: 'I can swim! I can’t fly.' },
  { c: 'B', q: { text: '🦸 Supereroul zboară. Ce spui?', rostit: 'Supereroul zboară. Ce spui?', var: ['The superhero can fly.', 'The superhero can’t fly.', 'The superhero can swim.'], corect: 'The superhero can fly.', bine: 'Well done! can fly, poate să zboare.', rau: 'Supereroul poate să zboare: The superhero can fly.' }, s: { obiecte: [{ k: 'erou', e: '🦸', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', q: { text: 'Can the robot swim? Robotul nu poate înota.', rostit: 'Can the robot swim? Robotul nu poate înota. Ce răspunzi?', var: ['No, it can’t.', 'Yes, it can.'], corect: 'No, it can’t.', bine: 'Yes! No, it can’t, nu, nu poate.', rau: 'Robotul nu poate, deci răspundem: No, it can’t.' }, s: { obiecte: [{ k: 'robot', e: '🤖', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum urmărim un episod scurt, inventat de noi. Personajele sunt Max, un supererou, și prietenul lui, Robo, un robot.', s: { obiecte: [MAX, ROBO, COPAC] } },
  { c: 'B', poza: 'arata', t: 'Robo strigă: Help! The cat is in the tree! Ajutor! Pisica e în copac și nu poate să coboare!', s: { obiecte: [MAX, ROBO, COPAC, PISICA], creta: ['Robo: Help! The cat is in the tree!'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Robo spune: I can’t climb. Nu pot să mă cațăr. Max răspunde: Don’t worry! I can fly! Nu-ți face griji! Pot să zbor!', s: { obiecte: [MAX, ROBO, COPAC, PISICA], creta: ["Robo: I can't climb.", "Max: Don't worry! I can fly!"], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Max zboară și o coboară. Iar pisica spune: Thank you, Max!', s: { obiecte: [{ ...MAX, x: 400, y: 120 }, ROBO, COPAC, { ...PISICA, x: 330, y: 230 }], creta: ['Cat: Thank you, Max!'], cretaY: 320 } },
  { c: 'B', q: { text: 'Unde este pisica la început?', var: ['în copac', 'în casă', 'pe acoperiș'], corect: 'în copac', bine: 'Very good! The cat is in the tree, pisica e în copac.', rau: 'Robo strigă: The cat is in the tree! Pisica e în copac.' }, s: { obiecte: [MAX, ROBO, COPAC, PISICA], creta: [] } },
  { c: 'B', q: { text: 'Help! înseamnă...', rostit: 'Ce înseamnă Help?', var: ['Ajutor!', 'Mulțumesc!', 'Nu-ți face griji!'], corect: 'Ajutor!', bine: 'Yes! Help! înseamnă ajutor.', rau: 'Help! înseamnă ajutor. Don’t worry înseamnă nu-ți face griji.' } },
  { c: 'B', poza: 'arata', t: 'Un sfat: când te uiți la desene în engleză, nu trebuie să înțelegi fiecare cuvânt. Uită-te la imagini și ascultă cuvintele pe care le știi deja. Așa înțelegi toată povestea!', s: { obiecte: [{ k: 'tv', e: '📺', x: 312, y: 150, m: 140 }], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cu can spunem ce poate face un personaj, iar cu can’t ce nu poate. Întrebăm Can it jump? și răspundem Yes, it can sau No, it can’t.', s: { obiecte: [], card: { titlu: '⭐ Cartoons', randuri: ['a robot, a pirate, a superhero, a clever cat', 'The superhero can fly.', 'The robot can’t swim.', 'Can it jump? Yes, it can. No, it can’t.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Can: poate. Can’t: nu poate. The superhero can fly: supereroul poate să zboare. Help: ajutor. Don’t worry: nu-ți face griji.' });
  return [
    e('Can’t înseamnă...', 'Ce înseamnă can’t?', 'nu poate', ['poate', 'vrea']),
    e('The cat can jump. înseamnă...', 'Ce înseamnă The cat can jump?', 'Pisica poate să sară.', ['Pisica nu poate să sară.', 'Pisica vrea să sară.']),
    e('I can’t climb. înseamnă...', 'Ce înseamnă I can’t climb?', 'Nu pot să mă cațăr.', ['Nu pot să zbor.', 'Nu pot să înot.']),
    e('🤖 Robotul nu poate zbura.', 'Robotul nu poate zbura. Ce spui?', 'The robot can’t fly.', ['The robot can fly.', 'The robot can’t swim.']),
    e('Don’t worry! înseamnă...', 'Ce înseamnă Don’t worry?', 'Nu-ți face griji!', ['Nu te uita!', 'Nu zbura!']),
    e('Can you swim? Știi să înoți.', 'Can you swim? Știi să înoți. Ce răspunzi?', 'Yes, I can.', ['No, I can’t.', 'Yes, it is.']),
  ];
}
