// Limba modernă 1 (engleză), clasa a III-a: Personaje de poveste: cine sunt și cum arată (king, queen, prince, princess, fairy, witch, dragon, giant, wolf; good, bad; Little Red Riding Hood, poveste populară din domeniul public; Who is it?). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-personaje-poveste', titlu: 'Once upon a time: personaje de poveste', icon: '🏰', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-personaje-de-poveste'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Little Red Riding Hood is a little girl. She’s got a red hood.', 'The wolf is big and bad. He’s got big eyes and big teeth.', 'He’s big and green. He’s got wings. Who is it?', 'She’s got a black hat and a long nose.', 'The fairy is good. The witch is bad.', 'fairy, witch, dragon, giant, wolf', 'The fairy is small and beautiful.', 'Grandma, what big eyes you have!', 'The giant is very big and tall.', 'king, queen, prince, princess', 'The fairy has got big teeth.', 'The wolf has got small eyes.', 'The wolf has got big teeth.', 'The wolf is big and bad', 'Little Red Riding Hood', 'She’s got a red hood.', 'The fairy is good', 'Once upon a time', 'The Red Princess', 'Little Red Hat', 'a princess', 'the dragon', 'Who is it?', 'beautiful', 'She’s got', 'the fairy', 'the queen', 'the witch', 'Very good', 'Well done', 'a dragon', 'a prince', 'He’s got', 'princess', 'the king', 'the wolf', 'a fairy', 'a giant', 'a queen', 'a witch', 'a king', 'dragon', 'prince', 'fairy', 'giant', 'Hello', 'queen', 'small', 'teeth', 'wings', 'witch', 'good', 'king', 'bad', 'big', 'Yes'];
export const CAPITOLE = ['Pornim', 'Cine sunt', 'Cum arată', 'Little Red Riding Hood', 'Regula'];

const CASTEL = rand([['rege', '🫅', 'a king'], ['regina', '👑', 'a queen'], ['print', '🤴', 'a prince'], ['printesa', '👸', 'a princess']], 120, { m: 80 });
const MAGIE = rand([['zana', '🧚', 'a fairy'], ['vrajitoare', '🧙‍♀️', 'a witch'], ['dragon', '🐉', 'a dragon'], ['urias', '🧌', 'a giant']], 130, { m: 80 });
const SCUFITA = { k: 'scufita', e: '👧', l: 'Little Red Riding Hood', x: 180, y: 110, m: 100 };
const LUP = { k: 'lup', e: '🐺', l: 'the wolf', x: 444, y: 110, m: 100 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi intrăm în lumea poveștilor: cunoaștem personaje și spunem în engleză cum arată. Poveștile englezești încep cu Once upon a time, a fost odată.' },
  { c: 'C', poza: 'bucuros', t: 'Îmi plac poveștile cu dragoni și castele!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În castel locuiesc regele, a king, și regina, a queen. Fiul lor este prințul, a prince, iar fiica lor este prințesa, a princess.', s: { obiecte: CASTEL } },
  { c: 'B', poza: 'arata', t: 'Apoi personajele fermecate: zâna, a fairy; vrăjitoarea, a witch; dragonul, a dragon; și uriașul, a giant.', s: { obiecte: MAGIE } },
  { c: 'B', q: { text: '🧙‍♀️ A witch este...', rostit: 'Ce înseamnă a witch?', var: ['o vrăjitoare', 'o zână', 'o regină'], corect: 'o vrăjitoare', bine: 'Very good! a witch, o vrăjitoare. Zâna este a fairy.', rau: 'a witch este o vrăjitoare. Zâna este a fairy, regina este a queen.' }, s: { obiecte: [{ k: 'vrajitoare', e: '🧙‍♀️', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Personajele le descriem cu cuvinte pe care le știm deja: The giant is very big and tall. The fairy is small and beautiful. beautiful înseamnă frumoasă.', s: { obiecte: [{ k: 'urias', e: '🧌', l: 'big and tall', x: 200, y: 140, m: 140 }, { k: 'zana', e: '🧚', l: 'small and beautiful', x: 444, y: 170, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Unele personaje sunt bune, good, altele sunt rele, bad. The fairy is good. The witch is bad.', s: { obiecte: [{ k: 'zana', e: '🧚', l: 'good', x: 200, y: 130, m: 100 }, { k: 'vrajitoare', e: '🧙‍♀️', l: 'bad', x: 424, y: 130, m: 100 }], creta: ['The fairy is good.', 'The witch is bad.'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Vrăjitoarea are o pălărie neagră și un nas lung: She’s got a black hat and a long nose.', s: { obiecte: [{ k: 'vrajitoare', e: '🧙‍♀️', x: 312, y: 120, m: 130 }], creta: ["She's got a black hat", 'and a long nose.'], cretaY: 280 } },
  { c: 'B', q: { text: 'Care personaj este good?', rostit: 'Care personaj este good?', var: ['the fairy', 'the witch', 'the wolf'], corect: 'the fairy', bine: 'Well done! The fairy is good, zâna este bună.', rau: 'Zâna este cea bună: The fairy is good. Vrăjitoarea și lupul sunt bad.' }, s: { creta: [], obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cunoști povestea Scufiței Roșii? E o poveste populară, foarte veche. În engleză se numește Little Red Riding Hood.', s: { obiecte: [SCUFITA, { k: 'casa', e: '🏡', x: 444, y: 120, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Scufița este o fetiță care poartă o glugă roșie: Little Red Riding Hood is a little girl. She’s got a red hood.', s: { obiecte: [SCUFITA], creta: ['She is a little girl.', "She's got a red hood."], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'În pădure, ea întâlnește lupul: The wolf is big and bad. He’s got big eyes and big teeth. teeth înseamnă dinți.', s: { obiecte: [SCUFITA, LUP, { k: 'brad', e: '🌲🌲', x: 312, y: 60, m: 50 }], creta: ['The wolf is big and bad.', "He's got big eyes and big teeth."], cretaY: 270 } },
  { c: 'C', poza: 'gandeste', t: 'Și Scufița se miră: Grandma, what big eyes you have!' },
  { c: 'B', q: { text: 'Cine are o glugă roșie?', var: ['Little Red Riding Hood', 'the wolf', 'the queen'], corect: 'Little Red Riding Hood', bine: 'Very good! She’s got a red hood.', rau: 'Scufița Roșie are glugă roșie: Little Red Riding Hood!' }, s: { obiecte: [SCUFITA, LUP], creta: [] } },
  { c: 'B', q: { text: 'The wolf is big and bad. Cum este lupul?', rostit: 'The wolf is big and bad. Cum este lupul?', var: ['mare și rău', 'mic și bun', 'mare și bun'], corect: 'mare și rău', bine: 'Yes! big, mare, și bad, rău.', rau: 'big înseamnă mare, iar bad înseamnă rău. Lupul e mare și rău.' }, s: { obiecte: [{ ...LUP, x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Acum un joc de ghicit! Eu descriu un personaj, tu ghicești cine e. Întrebarea este: Who is it? Cine este?' },
  { c: 'B', q: { text: 'He’s big and green. He’s got wings. Who is it?', rostit: 'He’s big and green. He’s got wings. Who is it?', var: ['the dragon', 'the king', 'the wolf'], corect: 'the dragon', bine: 'Well done! wings înseamnă aripi. E dragonul!', rau: 'wings înseamnă aripi. Mare, verde și cu aripi: e dragonul, the dragon.' }, s: { obiecte: [{ k: 'ghici', e: '❓', x: 312, y: 150, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte personajele: king, queen, prince, princess, fairy, witch, dragon, giant. Le descriem cu big, small, good, bad și cu He’s got, She’s got.', s: { obiecte: [], card: { titlu: '⭐ Personaje de poveste', randuri: ['king, queen, prince, princess', 'fairy, witch, dragon, giant, wolf', 'The fairy is good. The witch is bad.', 'The wolf has got big teeth.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'King: rege, queen: regină, prince: prinț, princess: prințesă. Fairy: zână, witch: vrăjitoare, giant: uriaș. Good: bun, bad: rău. Little Red Riding Hood: Scufița Roșie.' });
  return [
    e('A queen este...', 'Ce înseamnă a queen?', 'o regină', ['o prințesă', 'o zână']),
    e('A giant este...', 'Ce înseamnă a giant?', 'un uriaș', ['un dragon', 'un rege']),
    e('🧚 Fairy înseamnă...', 'Ce înseamnă fairy?', 'zână', ['vrăjitoare', 'prințesă']),
    e('Bad înseamnă...', 'Ce înseamnă bad?', 'rău', ['bun', 'mare']),
    e('Scufița Roșie se numește în engleză...', 'Cum se numește Scufița Roșie, în engleză?', 'Little Red Riding Hood', ['Little Red Hat', 'The Red Princess']),
    e('🐺 Lupul are dinți mari.', 'Lupul are dinți mari. Ce spui?', 'The wolf has got big teeth.', ['The wolf has got small eyes.', 'The fairy has got big teeth.']),
  ];
}
