// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: personajele unei povești ilustrate – Goldilocks and the
// Three Bears (poveste populară din domeniul public): Who is in the story? personajele și trăsăturile lor (big, little,
// hungry, tired, sad, happy, curious); too hot, too cold, just right; Where is Goldilocks?; textul cu spații de completat;
// capcanele: he / she, Who / Where, hungry / angry, Baby Bear’s; aplicăm: povestea The Little Red Hen și fișa personajului
// preferat. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-povestea-ilustrata-complet', baza: 'cl4-engleza-povestea-ilustrata', titlu: 'Goldilocks: personajele unei povești ilustrate', icon: '🐻', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-povestea-ilustrata'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Name: Baby Bear. He is little and sad. He has got a little chair and a little bed', 'Goldilocks is a little girl. She’s got golden hair. She is curious', 'Goldilocks is hungry. She sleeps in the bed. Baby Bear is sad', 'Someone’s eaten my porridge! My chair is broken!', 'She is a little girl. She’s got golden hair', 'The little red hen is busy. The cat is lazy', 'Baby Bear is happy... has got a little bed', 'The little red hen is... She works all day', 'He is a little girl. He’s got golden hair', 'Goldilocks is... She eats the porridge', 'Where is the house? In the forest', 'They go for a walk in the forest', 'a hen, a cat, a dog and a duck', 'Goldilocks and the three bears', 'Baby Bear is sad... is little', 'She sleeps in Baby Bear’s bed', 'Someone’s eaten my porridge!', 'Goldilocks is... She sleeps', 'Oh no! The chair breaks!', 'She’s in Baby Bear’s bed', 'She goes into the house', 'The chair is just right', 'a girl and three bears', 'Look! She’s in my bed!', 'Three girls and a bear', 'Mummy Bear’s porridge', 'Who is sad? Baby Bear', 'Where is Goldilocks?', 'Who is in the story?', 'Baby Bear is little', 'She’s in the forest', 'Where is the house?', 'Baby Bear is happy', 'Daddy Bear’s chair', 'Mummy Bear is kind', 'The Little Red Hen', 'Daddy Bear is big', 'She is a big bear', 'She sleeps in the', 'Who will help me?', 'A girl and a cat', 'a hen and a bear', 'Baby Bear is sad', 'It’s just right!', 'Baby Bear’s bed', 'She’s at school', 'It’s too cold!', 'She is curious', 'Who is little?', 'In the forest', 'It’s too hot!', 'She is hungry', 'She runs home', 'He is little', 'She is tired', 'It’s little', 'Who is big?', 'Daddy Bear', 'Goldilocks', 'in the bed', 'just right', 'Mummy Bear', 'Baby Bear', 'Very good', 'Well done', 'It’s big', 'porridge', 'too cold', 'curious', 'too hot', 'forest', 'hungry', 'Hungry', 'little', 'Not I!', 'angry', 'Angry', 'chair', 'happy', 'Hello', 'right', 'tired', 'Where', 'busy', 'cold', 'It’s', 'kind', 'lazy', 'bed', 'big', 'hot', 'sad', 'she', 'She', 'too', 'Who', 'Yes', 'he', 'He'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const URSI = [ob('tata', '🐻', 'Daddy Bear', 150, 150, 110), ob('mama', '🐻', 'Mummy Bear', 330, 165, 80), ob('pui', '🐻', 'Baby Bear', 490, 180, 52)];
const PERSONAJE = [ob('gold', '👧🏼', 'Goldilocks', 90, 160, 80), ...URSI.map((o, i) => ({ ...o, x: 230 + i * 140 }))];
const BOLURI = [ob('b1', '🥣', 'too hot', 140, 150, 100), ob('b2', '🥣', 'too cold', 312, 150, 80), ob('b3', '🥣', 'just right', 484, 150, 60)];
const GAINA = [ob('gaina', '🐔', 'the little red hen', 110, 150, 90), ob('pisica', '🐱', 'the cat', 260, 150, 70), ob('caine', '🐶', 'the dog', 390, 150, 70), ob('rata', '🦆', 'the duck', 520, 150, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre o poveste ilustrată în engleză. Cunoaștem personajele, spunem cum sunt și răspundem la întrebări despre poveste.', s: { obiecte: [ob('carte', '📖', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Îmi plac poveștile cu animale care vorbesc!' },
  { c: 'B', poza: 'arata', t: 'Atunci o să-ți placă povestea de azi: Bucle Aurii și cei trei urși. Este o poveste veche, spusă de bunici copiilor de foarte mulți ani.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când deschidem o carte, întrebăm întâi: Who is in the story? Cine este în poveste? Răspunsul: Goldilocks and the three bears.', s: { obiecte: PERSONAJE } },
  { c: 'B', poza: 'arata', t: 'Goldilocks is a little girl. She’s got golden hair. She is curious. Este o fetiță cu părul auriu. Este curioasă: vrea să afle tot.', s: { obiecte: cu(PERSONAJE, 'gold', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urșii sunt o familie. Daddy Bear is big. Tatăl urs este mare. Mummy Bear is kind. Mama ursoaică este blândă. Baby Bear is little. Ursulețul este mic.', s: { obiecte: cu(PERSONAJE, ['tata', 'mama', 'pui'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urșii fac un terci, porridge, pentru micul dejun. Dar terciul este prea fierbinte. Așa că pleacă la o plimbare prin pădure: They go for a walk in the forest.', s: { obiecte: [ob('casa', '🏠', '', 200, 140, 110), ob('padure', '🌲🌲🌲', '', 430, 140, 80)] } },
  { c: 'B', poza: 'arata', t: 'Bucle Aurii găsește căsuța și intră: She goes into the house. Îi este foame: She is hungry. Pe masă sunt trei boluri.', s: { obiecte: BOLURI } },
  { c: 'B', poza: 'arata', t: 'Gustă terciul tatălui: It’s too hot! E prea fierbinte. Terciul mamei: It’s too cold! E prea rece. Terciul ursulețului: It’s just right! E exact cum trebuie. Și îl mănâncă tot!', s: { obiecte: cu(BOLURI, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi se așază pe scăunelul ursulețului: The chair is just right. Dar scăunelul se rupe: Oh no! The chair breaks!', s: { obiecte: [ob('scaun', '🪑', 'just right', 312, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Acum este obosită: She is tired. Urcă în dormitor și adoarme în patul cel mic: She sleeps in Baby Bear’s bed.', s: { obiecte: [ob('pat', '🛏️', 'tired', 312, 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'Urșii se întorc. Ursulețul plânge: Someone’s eaten my porridge! My chair is broken! Este trist: Baby Bear is sad. Apoi o vede: Look! She’s in my bed!', s: { obiecte: [ob('pui', '🐻', 'sad', 200, 140, 100), ob('gold', '😴', 'in the bed', 424, 140, 100)] } },
  { c: 'B', poza: 'arata', t: 'Bucle Aurii se trezește, se sperie de cei trei urși și fuge acasă: She runs home. Urșii fac alt terci, iar ursulețul este din nou vesel: Baby Bear is happy.', s: { obiecte: [ob('gold', '🏃‍♀️', 'runs home', 200, 140, 100), ob('pui', '🐻', 'happy', 424, 150, 80)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', q: { text: 'Who is in the story?', rostit: 'Who is in the story?', var: ['Goldilocks and the three bears.', 'A girl and a cat.', 'Three girls and a bear.'], corect: 'Goldilocks and the three bears.', bine: 'Very good! O fetiță și trei urși.', rau: 'În poveste sunt Bucle Aurii și trei urși: Goldilocks and the three bears.' }, s: { obiecte: PERSONAJE } },
  { c: 'B', q: { text: 'Who is big?', rostit: 'Who is big?', var: ['Daddy Bear', 'Baby Bear', 'Goldilocks'], corect: 'Daddy Bear', bine: 'Well done! Daddy Bear is big.', rau: 'big înseamnă mare. Cel mai mare este tatăl urs, Daddy Bear.' }, s: { obiecte: URSI } },
  { c: 'B', q: { text: 'Daddy Bear’s porridge is too ___.', rostit: 'Completează: terciul tatălui urs este too...', var: ['hot', 'cold', 'right'], corect: 'hot', bine: 'Yes! It’s too hot! Prea fierbinte.', rau: 'Primul bol, al tatălui, este prea fierbinte: too hot. Al mamei este too cold.' }, s: { obiecte: cu(BOLURI, 'b1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce porridge mănâncă Goldilocks?', rostit: 'Ce terci mănâncă Bucle Aurii?', var: ['terciul ursulețului, just right', 'terciul tatălui, too hot', 'terciul mamei, too cold'], corect: 'terciul ursulețului, just right', bine: 'Very good! Terciul ursulețului este exact cum trebuie: just right.', rau: 'Ea mănâncă terciul care este exact cum trebuie, just right: al ursulețului.' }, s: { obiecte: cu(BOLURI, 'b3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum completăm un text scurt despre poveste. Pe tablă lipsesc trei cuvinte.', s: { obiecte: [], creta: ['Goldilocks is ___.', 'She sleeps in the ___.', 'Baby Bear is ___.'], cretaY: 90 } },
  { c: 'B', q: { text: 'Goldilocks is ___. She eats the porridge.', rostit: 'Completează: Goldilocks is... She eats the porridge.', var: ['hungry', 'tired', 'big'], corect: 'hungry', bine: 'Well done! Îi este foame, deci mănâncă.', rau: 'Mănâncă terciul pentru că îi este foame: hungry. tired înseamnă obosită.' } },
  { c: 'B', q: { text: 'She sleeps in the ___.', rostit: 'Completează: She sleeps in the...', var: ['bed', 'chair', 'forest'], corect: 'bed', bine: 'Yes! Doarme în pat: in the bed.', rau: 'Dormim în pat: bed. chair este scaunul.' } },
  { c: 'B', q: { text: 'Where is Goldilocks?', rostit: 'Where is Goldilocks? când se întorc urșii?', var: ['She’s in Baby Bear’s bed.', 'She’s in the forest.', 'She’s at school.'], corect: 'She’s in Baby Bear’s bed.', bine: 'Very good! Doarme în patul ursulețului.', rau: 'Când se întorc urșii, ea doarme în patul cel mic: She’s in Baby Bear’s bed.' } },
  { c: 'C', poza: 'bucuros', t: 'Goldilocks is hungry. She sleeps in the bed. Baby Bear is sad. Am completat tot!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'gandeste', t: 'Prima capcană: he sau she? Pentru o fată spunem she, pentru un băiat spunem he. Ursulețul este băiat: He is little. Bucle Aurii este fată: She is curious.', s: { obiecte: [ob('gold', '👧🏼', 'she', 200, 150, 100), ob('pui', '🐻', 'he', 424, 150, 100)] } },
  { c: 'B', q: { text: 'Baby Bear is sad. ___ is little.', rostit: 'Completează: Baby Bear is sad... is little.', var: ['He', 'She'], corect: 'He', bine: 'Well done! Ursulețul este băiat, deci He is little.', rau: 'Pentru un băiat spunem he. Ursulețul este băiat: He is little.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: Who sau Where? Who întreabă cine: Who is sad? Baby Bear. Where întreabă unde: Where is the house? In the forest.', s: { obiecte: [], creta: ['Who? → cine', 'Where? → unde'], cretaY: 140 } },
  { c: 'B', q: { text: 'Where is the house?', rostit: 'Where is the house?', var: ['In the forest.', 'Daddy Bear.', 'It’s big.'], corect: 'In the forest.', bine: 'Very good! Where cere un loc: în pădure.', rau: 'Where înseamnă unde. Răspunsul este un loc: In the forest, în pădure.' }, s: { creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: hungry și angry sună asemănător. Hungry înseamnă înfometat. Angry înseamnă supărat, nervos. Bucle Aurii mănâncă pentru că este hungry.', s: { obiecte: [ob('foame', '😋', 'hungry', 200, 150, 100), ob('nervos', '😠', 'angry', 424, 150, 100)] } },
  { c: 'B', q: { text: 'Daddy Bear: Someone’s eaten my porridge! El este...', rostit: 'Tatăl urs strigă: Someone’s eaten my porridge! Cum este el?', var: ['angry', 'hungry', 'happy'], corect: 'angry', bine: 'Yes! Tatăl urs este supărat: angry.', rau: 'Când cineva îți mănâncă terciul, ești supărat: angry. Hungry înseamnă înfometat.' }, s: { obiecte: [ob('tata', '🐻', 'angry', 312, 150, 120)] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: Baby Bear’s bed înseamnă patul ursulețului. Bucățica de la final arată al cui este lucrul: Daddy Bear’s chair este scaunul tatălui urs.', s: { obiecte: [], creta: ['Baby Bear’s bed', '= patul ursulețului'], cretaY: 140 } },
  { c: 'B', q: { text: 'Mummy Bear’s porridge înseamnă...', rostit: 'Ce înseamnă Mummy Bear’s porridge?', var: ['terciul mamei ursoaice', 'mama ursoaică mănâncă', 'terciul ursulețului'], corect: 'terciul mamei ursoaice', bine: 'Well done! Terciul este al mamei ursoaice.', rau: 'Bucățica de la final arată al cui este: Mummy Bear’s porridge, terciul mamei ursoaice.' }, s: { creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum citim o altă poveste ilustrată veche: The Little Red Hen. Găinușa roșie a găsit niște boabe de grâu. Vrea să facă pâine.', s: { obiecte: GAINA } },
  { c: 'B', poza: 'arata', t: 'Ea îi întreabă pe prieteni: Who will help me? Pisica, câinele și rața răspund: Not I! Adică: nu eu! Găinușa muncește singură. The little red hen is busy. The cat is lazy.', s: { obiecte: cu(GAINA, 'gaina', { lumina: true }) } },
  { c: 'B', q: { text: 'Who is in the story?', rostit: 'Who is in the story? în povestea cu găinușa?', var: ['a hen, a cat, a dog and a duck', 'a girl and three bears', 'a hen and a bear'], corect: 'a hen, a cat, a dog and a duck', bine: 'Very good! Găinușa, pisica, câinele și rața.', rau: 'Uită-te la poză: găinușa, pisica, câinele și rața: a hen, a cat, a dog and a duck.' }, s: { obiecte: GAINA } },
  { c: 'B', q: { text: 'The little red hen is ___. She works all day.', rostit: 'Completează: The little red hen is... She works all day.', var: ['busy', 'lazy', 'sad'], corect: 'busy', bine: 'Well done! Găinușa este harnică și ocupată: busy.', rau: 'Găinușa muncește toată ziua, deci este ocupată: busy. Cei leneși, lazy, sunt prietenii ei.' }, s: { obiecte: cu(GAINA, 'gaina', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, găinușa coace pâinea, iar acum toți vor să mănânce! Data viitoare, prietenii ei o vor ajuta. Pentru proiectul vostru, faceți o fișă a personajului preferat.', s: { obiecte: [ob('paine', '🍞', '', 312, 70, 70)], creta: ['Name: ___', 'He / She is ___.', 'He / She has got ___.'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Fișa mea: Name: Baby Bear. He is little and sad. He has got a little chair and a little bed.' },
  { c: 'B', q: { text: 'Care propoziție o descrie corect pe Goldilocks?', var: ['She is a little girl. She’s got golden hair.', 'He is a little girl. He’s got golden hair.', 'She is a big bear.'], corect: 'She is a little girl. She’s got golden hair.', bine: 'Yes! Este fată, deci she, și are părul auriu.', rau: 'Bucle Aurii este fată, deci spunem she: She is a little girl. She’s got golden hair.' }, s: { creta: [], obiecte: [ob('gold', '👧🏼', 'Goldilocks', 312, 150, 120)] } },
  { c: 'B', poza: 'bucuros', t: 'Și încă un sfat din poveste: nu intrăm niciodată într-o casă străină fără să întrebăm. Bucle Aurii a învățat asta, iar acum bate întâi la ușă!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre personajele unei povești.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Who is in the story?', randuri: ['Goldilocks and the three bears · The Little Red Hen', 'big, little, kind, curious, busy, lazy', 'hungry: înfometat · tired: obosit · sad: trist · angry: supărat', 'too hot, too cold, just right', 'she pentru o fată, he pentru un băiat · Who: cine, Where: unde'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Goldilocks: Bucle Aurii. Big: mare. Little: mic. Hungry: înfometat. Tired: obosit. Sad: trist. Angry: supărat. Too hot: prea fierbinte. Just right: exact cum trebuie. Who: cine. Where: unde.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Little înseamnă...', 'Ce înseamnă little?', 'mic', ['mare', 'obosit']),
    b('Too cold înseamnă...', 'Ce înseamnă too cold?', 'prea rece', ['prea fierbinte', 'exact cum trebuie']),
    b('Sad înseamnă...', 'Ce înseamnă sad?', 'trist', ['vesel', 'înfometat']),
    // mediu
    e('Goldilocks is ___. She sleeps.', 'Completează: Goldilocks is... She sleeps.', 'tired', ['hungry', 'big']),
    e('Who is little?', 'Who is little?', 'Baby Bear', ['Daddy Bear', 'Mummy Bear']),
    e('Where is the house?', 'Where is the house?', 'In the forest.', ['Baby Bear.', 'It’s little.']),
    // de gândire
    e('Baby Bear is happy. ___ has got a little bed.', 'Completează: Baby Bear is happy... has got a little bed.', 'He', ['She', 'It’s'], 'Pentru un băiat spunem he, pentru o fată spunem she.'),
    e('Daddy Bear’s chair înseamnă...', 'Ce înseamnă Daddy Bear’s chair?', 'scaunul tatălui urs', ['tatăl urs stă pe scaun', 'scaunul ursulețului'], 'Bucățica de la final arată al cui este lucrul.'),
  ];
}
