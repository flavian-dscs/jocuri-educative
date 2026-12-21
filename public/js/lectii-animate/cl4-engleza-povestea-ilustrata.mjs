// Limba modernă 1 (engleză), clasa a IV-a: Personajele unei povești ilustrate – Goldilocks and the Three Bears, poveste
// populară din domeniul public (Who is in the story? Goldilocks, Daddy Bear, Mummy Bear, Baby Bear; big, little; hungry,
// tired, sad; She eats Baby Bear’s porridge.; Where is Goldilocks? She’s in Baby Bear’s bed.; textul cu spații de completat
// și întrebări simple despre poveste). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-povestea-ilustrata', titlu: 'Goldilocks: personajele unei povești ilustrate', icon: '🐻', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-povestea-ilustrata'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['The bears come home. Baby Bear is sad. My porridge! My chair! And look... Goldilocks is in my bed!', 'Goldilocks is a little girl. She’s got golden hair. Baby Bear is little and sad', 'Goldilocks goes into the house. She is hungry. She eats Baby Bear’s porridge', 'The three bears live in a house in the forest. They go for a walk', 'She sits on Baby Bear’s chair. Oh no! The chair breaks', 'Who is in the story? Goldilocks and the three bears', 'Where is Goldilocks? She’s in Baby Bear’s bed', 'She is tired. She sleeps in Baby Bear’s bed', 'Daddy Bear is big. Baby Bear is little', 'Goldilocks is... She sleeps in the bed', 'Goldilocks wakes up. She runs home!', 'Goldilocks and the three bears', 'Goldilocks and the Three Bears', 'She eats Baby Bear’s porridge', 'She’s in Baby Bear’s bed', 'Little Red Riding Hood', 'My porridge! My chair!', 'Goldilocks is hungry', 'Where is Goldilocks?', 'Who is in the story?', 'Baby Bear is little', 'She’s in the forest', 'A king and a queen', 'She’s on the chair', 'Daddy Bear is big', 'Baby Bear is sad', 'Who is little?', 'Daddy Bear is', 'Daddy Bear’s', 'Mummy Bear’s', 'Baby Bear’s', 'Daddy Bear', 'Goldilocks', 'Mummy Bear', 'Baby Bear', 'Very good', 'Well done', 'porridge', 'hungry', 'little', 'Hello', 'tired', 'big', 'sad', 'Yes'];
export const CAPITOLE = ['Pornim', 'Personajele', 'Povestea', 'Completăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const URSI = [ob('tata', '🐻', 'Daddy Bear', 150, 150, 110), ob('mama', '🐻', 'Mummy Bear', 330, 165, 80), ob('pui', '🐻', 'Baby Bear', 490, 180, 52)];
const PERSONAJE = [ob('gold', '👧🏼', 'Goldilocks', 90, 160, 80), ...URSI.map((o, i) => ({ ...o, x: 230 + i * 140 }))];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi citim o poveste ilustrată în engleză și descoperim personajele ei.', s: { obiecte: [ob('carte', '📖', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu povestea cu Bucle Aurii și cei trei urși! Mi-a citit-o bunica.' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Chiar pe ea o citim, în engleză! Fetița se numește Goldilocks, adică Bucle Aurii, pentru că are părul galben ca aurul.', s: { obiecte: [ob('gold', '👧🏼', 'Goldilocks', 312, 140, 130)] } },
  { c: 'B', poza: 'arata', t: 'Mai sunt trei urși. Tatăl urs este Daddy Bear. El este mare: big. Mama ursoaică este Mummy Bear. Iar ursulețul este Baby Bear. El este mic: little.', s: { obiecte: URSI } },
  { c: 'B', poza: 'arata', t: 'Când întrebăm cine este în poveste, spunem: Who is in the story? Răspunsul: Goldilocks and the three bears.', s: { obiecte: PERSONAJE, creta: [] } },
  { c: 'B', q: { text: 'Who is little?', rostit: 'Who is little? Cine este mic?', var: ['Baby Bear', 'Daddy Bear', 'Mummy Bear'], corect: 'Baby Bear', bine: 'Very good! Ursulețul este mic: Baby Bear is little.', rau: 'little înseamnă mic. Cel mai mic urs este ursulețul, Baby Bear.' }, s: { obiecte: URSI } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă începutul: The three bears live in a house in the forest. They go for a walk. Urșii locuiesc într-o căsuță în pădure și pleacă la plimbare.', s: { obiecte: [ob('casa', '🏠', '', 230, 140, 110), ob('padure', '🌲🌲', '', 430, 140, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Goldilocks goes into the house. She is hungry. She eats Baby Bear’s porridge. Bucle Aurii intră în casă. Îi este foame și mănâncă terciul ursulețului.', s: { obiecte: [ob('gold', '👧🏼', 'hungry', 200, 140, 100), ob('terci', '🥣', 'porridge', 424, 140, 100)] } },
  { c: 'B', poza: 'arata', t: 'She sits on Baby Bear’s chair. Oh no! The chair breaks. Apoi: She is tired. She sleeps in Baby Bear’s bed. Este obosită și adoarme în patul ursulețului.', s: { obiecte: [ob('scaun', '🪑', 'the chair breaks', 200, 140, 100), ob('pat', '🛏️', 'tired', 424, 140, 100)] } },
  { c: 'B', q: { text: 'Goldilocks is hungry. Ce face ea?', rostit: 'Goldilocks is hungry. Ce face ea?', var: ['Mănâncă terciul ursulețului.', 'Doarme în pădure.', 'Merge la plimbare.'], corect: 'Mănâncă terciul ursulețului.', bine: 'Well done! hungry înseamnă înfometat, iar porridge este terciul.', rau: 'Când îi este foame, hungry, Bucle Aurii mănâncă terciul ursulețului: She eats Baby Bear’s porridge.' } },
  { c: 'B', poza: 'arata', t: 'The bears come home. Baby Bear is sad. My porridge! My chair! And look... Goldilocks is in my bed!', s: { obiecte: [ob('pui', '🐻', 'sad', 200, 140, 100), ob('gold', '😴', 'in the bed', 424, 140, 100)] } },
  { c: 'B', q: { text: 'Why is Baby Bear sad?', rostit: 'De ce este ursulețul trist, sad?', var: ['Terciul lui a fost mâncat și scaunul e rupt.', 'Plouă afară.', 'A pierdut mingea.'], corect: 'Terciul lui a fost mâncat și scaunul e rupt.', bine: 'Very good! Și tu ai fi trist dacă cineva ți-ar strica scaunul.', rau: 'Ursulețul strigă: My porridge! My chair! Terciul lui a fost mâncat și scaunul s-a rupt.' } },
  { c: 'B', q: { text: 'Where is Goldilocks?', rostit: 'Where is Goldilocks? când se întorc urșii acasă?', var: ['She’s in Baby Bear’s bed.', 'She’s in the forest.', 'She’s on the chair.'], corect: 'She’s in Baby Bear’s bed.', bine: 'Well done! Doarme în patul ursulețului.', rau: 'Bucle Aurii a adormit în patul ursulețului: She’s in Baby Bear’s bed.' } },
  { c: 'B', poza: 'arata', t: 'Goldilocks wakes up. She runs home! Bucle Aurii se trezește, se sperie și fuge acasă. Iar urșii își fac alt terci, cald și bun.', s: { obiecte: [ob('gold', '🏃‍♀️', 'runs home', 312, 140, 110)] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Acum completăm propoziții despre poveste. Pe tablă lipsește un cuvânt. Alege-l din cele două: big sau little.', s: { obiecte: [ob('pui', '🐻', '', 312, 80, 60)], creta: ['Baby Bear is ___ and sad.', 'big / little'], cretaY: 170 } },
  { c: 'B', q: { text: 'Daddy Bear is ___.', rostit: 'Completează: Daddy Bear is...', var: ['big', 'little'], corect: 'big', bine: 'Yes! Tatăl urs este mare: Daddy Bear is big.', rau: 'Tatăl urs este cel mai mare: big. little înseamnă mic.' }, s: { creta: [], obiecte: URSI } },
  { c: 'B', q: { text: 'Goldilocks is ___. She sleeps in the bed.', rostit: 'Completează: Goldilocks is... She sleeps in the bed.', var: ['tired', 'hungry', 'big'], corect: 'tired', bine: 'Very good! Când ești obosit, tired, dormi.', rau: 'Ea doarme, deci este obosită: tired. hungry înseamnă că îi e foame.' } },
  { c: 'C', poza: 'bucuros', t: 'Goldilocks is a little girl. She’s got golden hair. Baby Bear is little and sad.' },
  { c: 'B', poza: 'arata', t: 'Bucle Aurii a intrat într-o casă străină fără să întrebe. Era mai bine să bată la ușă și să aștepte. Iar la sfârșit, poate și-a cerut iertare ursulețului!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte personajele și cuvintele din poveste.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Goldilocks and the Three Bears', randuri: ['Who is in the story? Goldilocks and the three bears.', 'Daddy Bear is big. Baby Bear is little.', 'hungry: înfometat · tired: obosit · sad: trist', 'Where is Goldilocks? She’s in Baby Bear’s bed.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Goldilocks: Bucle Aurii. Daddy Bear: tatăl urs. Mummy Bear: mama ursoaică. Baby Bear: ursulețul. Big: mare. Little: mic. Hungry: înfometat. Tired: obosit. Sad: trist. Porridge: terci.' });
  return [
    e('Tired înseamnă...', 'Ce înseamnă tired?', 'obosit', ['trist', 'înfometat']),
    e('Porridge înseamnă...', 'Ce înseamnă porridge?', 'terci', ['scaun', 'pădure']),
    e('Big înseamnă...', 'Ce înseamnă big?', 'mare', ['mic', 'trist']),
    e('Who is in the story?', 'Who is in the story? Care este răspunsul?', 'Goldilocks and the three bears.', ['Little Red Riding Hood.', 'A king and a queen.']),
    e('Goldilocks sleeps in ... bed.', 'În patul cui doarme Bucle Aurii?', 'Baby Bear’s', ['Daddy Bear’s', 'Mummy Bear’s']),
    e('Baby Bear is sad înseamnă...', 'Ce înseamnă Baby Bear is sad?', 'Ursulețul este trist.', ['Ursulețul este mic.', 'Ursulețul este obosit.']),
  ];
}
