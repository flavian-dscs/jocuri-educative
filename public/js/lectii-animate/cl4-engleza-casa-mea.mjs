// Limba modernă 1 (engleză), clasa a IV-a: Casa mea: camerele (house, flat; kitchen, bedroom, bathroom, living room;
// There is a kitchen. There are three rooms in my house.; Where’s mum? She’s in the kitchen.; prezentarea casei). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-casa-mea', titlu: 'My house: camerele casei', icon: '🏠', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-casa-mea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['This is my house. There are four rooms: a kitchen, a living room, a bedroom and a bathroom. I like my bedroom!', 'This is my flat. There are three rooms. My bedroom is small, but I love it!', 'There is a kitchen. There are two bedrooms', 'There are three rooms in my house', 'Where’s mum? She’s in the kitchen', 'He’s in the living room', 'There are two bathrooms', 'There are two bedrooms', 'He’s in the bathroom', 'She’s in the kitchen', 'There are four rooms', 'He’s in the bedroom', 'He’s in the kitchen', 'There is a kitchen', 'I live in a house', 'I live in a flat', 'in the bathroom', 'the living room', 'I like my flat', 'in the bedroom', 'in the kitchen', 'the bathroom', 'Where’s dad?', 'Where’s mum?', 'Where’s Tom?', 'living room', 'the bedroom', 'the kitchen', 'There are', 'Very good', 'Well done', 'bathroom', 'bedrooms', 'My house', 'There is', 'bedroom', 'kitchen', 'Hello', 'house', 'flat', 'four', 'room', 'Bed', 'Yes'];
export const CAPITOLE = ['Pornim', 'Camerele', 'There is, there are', 'Casa mea', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const CAMERE = [ob('kitchen', '🍳', 'kitchen', 90, 140, 70), ob('bedroom', '🛏️', 'bedroom', 237, 140, 70), ob('bathroom', '🛁', 'bathroom', 386, 140, 70), ob('living', '🛋️', 'living room', 534, 140, 70)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi te invit la mine acasă. Învățăm cum se numesc camerele în engleză și cum ne prezentăm casa.', s: { obiecte: [ob('casa', '🏠', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu locuiesc la bloc, la etajul patru. Oare cum se spune în engleză?' },
  { c: 'B', poza: 'arata', t: 'Casa se spune house. Locuința dintr-un bloc, apartamentul, se spune flat. Spunem: I live in a house. Sau: I live in a flat.', s: { obiecte: [ob('casa', '🏠', 'a house', 200, 120, 100), ob('bloc', '🏢', 'a flat', 424, 120, 100)], creta: ['I live in a house.', 'I live in a flat.'], cretaY: 240 } },

  { cap: 1, c: 'B', poza: 'arata', t: 'Acum intrăm în casă. Bucătăria este the kitchen. Aici gătim și, de multe ori, mâncăm.', s: { obiecte: [ob('kitchen', '🍳', 'the kitchen', 312, 140, 120)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dormitorul este the bedroom. Bed înseamnă pat, iar room înseamnă cameră. Deci dormitorul este camera cu pat!', s: { obiecte: [ob('bedroom', '🛏️', 'the bedroom', 312, 120, 120)], creta: ['bed + room = bedroom'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Baia este the bathroom. Sufrageria, camera în care stăm toți împreună, este the living room.', s: { obiecte: CAMERE, creta: [] } },
  { c: 'B', q: { text: '🛁 Bathroom înseamnă...', rostit: 'Ce înseamnă bathroom?', var: ['baia', 'bucătăria', 'dormitorul'], corect: 'baia', bine: 'Very good! bathroom este baia.', rau: 'bathroom este baia. Bucătăria este kitchen, iar dormitorul este bedroom.' }, s: { obiecte: [ob('bathroom', '🛁', '', 312, 150, 130)] } },
  { c: 'B', q: { text: 'Unde gătim?', var: ['in the kitchen', 'in the bedroom', 'in the bathroom'], corect: 'in the kitchen', bine: 'Well done! Gătim în bucătărie: in the kitchen.', rau: 'Gătim în bucătărie, adică in the kitchen. bedroom este dormitorul.' }, s: { obiecte: CAMERE } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Când spunem ce se află în casă, folosim There is pentru un singur lucru: There is a kitchen. Este o bucătărie.', s: { obiecte: [ob('kitchen', '🍳', '', 312, 110, 100)], creta: ['There is a kitchen.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pentru mai multe lucruri folosim There are: There are two bedrooms. Sunt două dormitoare. Mai multe camere primesc la sfârșit litera S: bedrooms.', s: { obiecte: [ob('b1', '🛏️', '', 230, 110, 90), ob('b2', '🛏️', '', 394, 110, 90)], creta: ['There are two bedrooms.'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'There are three rooms in my house: o bucătărie, un dormitor și o baie!' },
  { c: 'B', q: { text: 'There ... two bathrooms.', rostit: 'Sunt două băi. Alegi There is sau There are?', var: ['There are', 'There is'], corect: 'There are', bine: 'Yes! Băile sunt două, deci There are two bathrooms.', rau: 'Sunt două băi, mai multe, deci spunem There are two bathrooms.' }, s: { obiecte: [ob('b1', '🛁', '', 230, 130, 90), ob('b2', '🛁', '', 394, 130, 90)], creta: [] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Acum îți prezint casa mea. Ascultă: This is my house. There are four rooms: a kitchen, a living room, a bedroom and a bathroom. I like my bedroom!', s: { obiecte: [ob('casa', '🏠', '', 570, 50, 60)], creta: ['This is my house.', 'There are four rooms:', 'a kitchen, a living room,', 'a bedroom and a bathroom.', 'I like my bedroom!'], cretaY: 70 } },
  { c: 'B', q: { text: 'Câte camere sunt în casa lui Feni?', var: ['patru', 'trei', 'cinci'], corect: 'patru', bine: 'Very good! There are four rooms: patru camere.', rau: 'Feni spune: There are four rooms. four înseamnă patru.' } },
  { c: 'B', poza: 'arata', t: 'Ca să afli unde este cineva în casă, întrebi: Where’s mum? Unde e mama? Răspunsul: She’s in the kitchen. Este în bucătărie.', s: { obiecte: [ob('mama', '👩', 'mum', 200, 120, 100), ob('kitchen', '🍳', 'the kitchen', 424, 120, 100)], creta: ['Where’s mum?', 'She’s in the kitchen.'], cretaY: 250 } },
  { c: 'B', q: { text: '🛏️ Tom doarme. Where’s Tom?', rostit: 'Tom doarme. Where’s Tom?', var: ['He’s in the bedroom.', 'He’s in the kitchen.', 'He’s in the bathroom.'], corect: 'He’s in the bedroom.', bine: 'Well done! Dormim în dormitor: He’s in the bedroom.', rau: 'Tom doarme, deci este în dormitor: He’s in the bedroom.' }, s: { obiecte: [ob('tom', '😴', 'Tom', 312, 150, 120)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'This is my flat. There are three rooms. My bedroom is small, but I love it!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: house și flat, apoi camerele. Pentru un lucru spunem There is, pentru mai multe, There are.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My house', randuri: ['house: casă · flat: apartament', 'kitchen, bedroom, bathroom, living room', 'There is a kitchen. There are two bedrooms.', 'Where’s mum? She’s in the kitchen.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Kitchen: bucătăria. Bedroom: dormitorul. Bathroom: baia. Living room: sufrageria. There is pentru un lucru, There are pentru mai multe.' });
  return [
    e('Kitchen înseamnă...', 'Ce înseamnă kitchen?', 'bucătăria', ['baia', 'sufrageria']),
    e('Living room înseamnă...', 'Ce înseamnă living room?', 'sufrageria', ['dormitorul', 'grădina']),
    e('Dormitorul se spune...', 'Cum spui în engleză: dormitorul?', 'bedroom', ['bathroom', 'kitchen']),
    e('There ... three bedrooms.', 'Sunt trei dormitoare. Alegi There is sau There are?', 'There are', ['There is']),
    e('Cum spui: Locuiesc într-un apartament.', 'Cum spui în engleză: Locuiesc într-un apartament.', 'I live in a flat.', ['I live in a house.', 'I like my flat.']),
    e('🛋️ Where’s dad? Tata e în sufragerie.', 'Where’s dad? Tata e în sufragerie.', 'He’s in the living room.', ['He’s in the bathroom.', 'She’s in the kitchen.']),
  ];
}
