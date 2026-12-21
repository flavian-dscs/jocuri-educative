// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): personajele unei povești ilustrate – toată lecția de la
// școală, spusă concis. Ce știm deja: big, little, happy, sad, Daddy, Mummy, he / she. Cum citim o poveste ilustrată: the
// title, the pictures, the characters; Who is in the story? Where is the story? Povestea Goldilocks and the Three Bears
// (poveste populară, din domeniul public): porridge, too hot, too cold, just right, the chair breaks, too hard, too soft,
// she sleeps in Baby Bear’s bed, she runs home. Personajele și cum sunt: a little girl, golden hair, curious, big, kind,
// little; hungry, tired, sad, angry, scared, happy. Întrebări despre text: Who? Where? What?, Is Baby Bear happy? No, he
// isn’t.; textul cu spații de completat. Capcane: he / she, Who / Where, hungry / angry, Baby Bear’s bed. Aplicăm: The
// Little Red Hen (poveste populară): Who will help me? Not I!, busy, lazy; fișa personajului preferat.
// Variantele De bază și Completă: cl4-engleza-povestea-ilustrata(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-povestea-ilustrata-integral', baza: 'cl4-engleza-povestea-ilustrata', titlu: 'Goldilocks: personajele unei povești ilustrate', icon: '🐻', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-povestea-ilustrata'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Name: Baby Bear. He is little and sad. He has got a little chair and a little bed', 'Goldilocks is a little girl. She’s got golden hair. She is curious', 'Goldilocks is hungry. She sleeps in the bed. Baby Bear is sad', 'Who is in the story? Goldilocks and the three bears', 'Someone’s eaten my porridge! My chair is broken!', 'The little red hen is busy. The cat is lazy', 'Baby Bear is happy... has got a little bed', 'The little red hen is... She works all day', 'Goldilocks is... She eats the porridge', 'Where is the house? In the forest', 'Is Baby Bear happy? No, he isn’t', 'They go for a walk in the forest', 'a hen, a cat, a dog and a duck', 'Goldilocks and the three bears', 'Goldilocks and the Three Bears', 'Baby Bear is sad... is little', 'She sleeps in Baby Bear’s bed', 'Someone’s eaten my porridge!', 'Goldilocks is... She sleeps', 'Oh no! The chair breaks!', 'She’s in Baby Bear’s bed', 'She goes into the house', 'a girl and three bears', 'Look! She’s in my bed!', 'Three girls and a bear', 'Is Daddy Bear little?', 'Is Goldilocks a girl?', 'Mummy Bear’s porridge', 'Who is sad? Baby Bear', 'Is Goldilocks tired?', 'Where is Goldilocks?', 'Who is in the story?', 'Baby Bear is little', 'Is Baby Bear happy?', 'She’s in the forest', 'Where is the house?', 'Where is the story?', 'Baby Bear is happy', 'Daddy Bear’s chair', 'Mummy Bear is kind', 'The Little Red Hen', 'Daddy Bear is big', 'She sleeps in the', 'Who will help me?', 'A girl and a cat', 'a hen and a bear', 'Baby Bear is sad', 'It’s just right!', 'Baby Bear’s bed', 'She’s at school', 'It’s too cold!', 'She is curious', 'the characters', 'Who is little?', 'In the forest', 'It’s too hot!', 'No, she isn’t', 'She is hungry', 'She is scared', 'She runs home', 'He is little', 'No, he isn’t', 'She is tired', 'golden hair', 'It’s little', 'Who is big?', 'Yes, she is', 'Daddy Bear', 'Goldilocks', 'in the bed', 'just right', 'Mummy Bear', 'Yes, he is', 'Baby Bear', 'the title', 'Very good', 'Well done', 'It’s big', 'pictures', 'porridge', 'too cold', 'too hard', 'too soft', 'curious', 'too hot', 'forest', 'hungry', 'little', 'Not I!', 'scared', 'Where?', 'angry', 'chair', 'Daddy', 'happy', 'Hello', 'Mummy', 'right', 'tired', 'What?', 'Where', 'busy', 'hard', 'It’s', 'kind', 'lazy', 'soft', 'Who?', 'bed', 'big', 'hot', 'sad', 'she', 'She', 'too', 'Who', 'Yes', 'he', 'He'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cum citim o poveste', 'Povestea', 'Personajele și cum sunt', 'Întrebări despre text', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const ING = { cls: 'ingust' };
const URSI = [ob('tata', '🐻', 'Daddy Bear', 150, 150, 110), ob('mama', '🐻', 'Mummy Bear', 330, 165, 80), ob('pui', '🐻', 'Baby Bear', 490, 180, 52)];
const PERSONAJE = [ob('gold', '👧🏼', 'Goldilocks', 90, 160, 80), ...URSI.map((o, i) => ({ ...o, x: 230 + i * 140 }))];
const BOLURI = [ob('b1', '🥣', 'too hot', 140, 150, 100), ob('b2', '🥣', 'too cold', 312, 150, 80), ob('b3', '🥣', 'just right', 484, 150, 60)];
const PATURI = [ob('p1', '🛏️', 'too hard', 140, 150, 100), ob('p2', '🛏️', 'too soft', 312, 150, 80), ob('p3', '🛏️', 'just right', 484, 150, 60)];
const STARI = [
  ob('h', '😋', 'hungry', 80, 130, 60), ob('t', '😴', 'tired', 196, 130, 60), ob('s', '😢', 'sad', 312, 130, 60),
  ob('a', '😠', 'angry', 428, 130, 60), ob('f', '😨', 'scared', 544, 130, 60), ob('v', '😄', 'happy', 312, 260, 60),
];
const GAINA = [ob('gaina', '🐔', 'the little red hen', 110, 150, 90, ING), ob('pisica', '🐱', 'the cat', 260, 150, 70), ob('caine', '🐶', 'the dog', 390, 150, 70), ob('rata', '🦆', 'the duck', 520, 150, 70)];
const LACUNAR = ['Goldilocks is ___. She eats the porridge.', 'She sleeps in the ___.', 'Baby Bear is ___.'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre o poveste ilustrată în engleză: cum o citim, cine sunt personajele, cum sunt ele și cum răspundem la întrebări despre poveste.', s: { obiecte: [ob('carte', '📖', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Îmi plac poveștile cu animale care vorbesc!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Atunci o să-ți placă! Întâi, ce știi deja. Mărimea: big, mare, și little, mic. Cum se simte cineva: happy, vesel, și sad, trist. Familia: Daddy, tati, și Mummy, mami. Iar pentru o fată spunem she, pentru un băiat, he.', s: { obiecte: [ob('a', '🐘', 'big', 100, 120, 80), ob('b', '🐭', 'little', 230, 130, 50), ob('c', '😄', 'happy', 380, 120, 60), ob('d', '😢', 'sad', 510, 120, 60)], creta: ['she 👧 · he 👦'], cretaY: 260 } },
  { c: 'B', q: { text: 'Little înseamnă...', rostit: 'Ce înseamnă little?', var: ['mic', 'mare', 'vesel'], corect: 'mic', bine: 'Very good! little înseamnă mic, iar big, mare.', rau: 'little înseamnă mic. Mare este big.' } },
  { c: 'B', q: { text: '👧 Despre o fată spunem...', rostit: 'Despre o fată spunem she sau he?', var: ['she', 'he'], corect: 'she', bine: 'Well done! Pentru o fată spunem she.', rau: 'Pentru o fată spunem she. he este pentru un băiat.' } },

  // Cum citim o poveste
  { cap: 2, c: 'B', poza: 'arata', t: 'O poveste ilustrată are un titlu, the title, și imagini, pictures. Înainte să citim, ne uităm la titlu și la imagini și ghicim despre ce e vorba. Titlul de azi: Goldilocks and the Three Bears. Bucle Aurii și cei trei urși.', s: { obiecte: [et('titlu', 'Goldilocks and the Three Bears', 312, 60, '#fde68a', 26), ...PERSONAJE.map((o) => ({ ...o, y: 210 }))], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cei care apar în poveste sunt personajele, the characters. Întrebăm: Who is in the story? Cine este în poveste? Și locul: Where is the story? Unde se petrece? In the forest. În pădure.', s: { obiecte: PERSONAJE, creta: ['Who is in the story?', 'Where is the story? In the forest.'], cretaY: 290 } },
  { c: 'B', q: { text: 'The title înseamnă...', rostit: 'Ce înseamnă the title?', var: ['titlul', 'personajul', 'imaginea'], corect: 'titlul', bine: 'Yes! the title este titlul poveștii.', rau: 'the title este titlul. Personajele sunt the characters, iar imaginile, pictures.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Who is in the story?', rostit: 'Who is in the story?', var: ['Goldilocks and the three bears.', 'A girl and a cat.', 'Three girls and a bear.'], corect: 'Goldilocks and the three bears.', bine: 'Very good! O fetiță și trei urși.', rau: 'În poveste sunt Bucle Aurii și trei urși: Goldilocks and the three bears.' }, s: { obiecte: PERSONAJE } },

  // Povestea
  { cap: 3, c: 'B', poza: 'arata', t: 'Ascultă povestea. Urșii fac un terci, porridge, pentru micul dejun. Terciul este prea fierbinte, așa că pleacă la o plimbare: They go for a walk in the forest.', s: { obiecte: [ob('casa', '🏠', '', 200, 140, 110), ob('padure', '🌲🌲🌲', '', 430, 140, 80)] } },
  { c: 'B', poza: 'arata', t: 'Bucle Aurii găsește căsuța și intră: She goes into the house. Îi este foame: She is hungry. Pe masă sunt trei boluri.', s: { obiecte: BOLURI } },
  { c: 'B', poza: 'arata', t: 'Gustă terciul tatălui: It’s too hot! E prea fierbinte. Terciul mamei: It’s too cold! E prea rece. Terciul ursulețului: It’s just right! E exact cum trebuie. Și îl mănâncă tot!', s: { obiecte: cu(BOLURI, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce porridge mănâncă Goldilocks?', rostit: 'Ce terci mănâncă Bucle Aurii?', var: ['terciul ursulețului, just right', 'terciul tatălui, too hot', 'terciul mamei, too cold'], corect: 'terciul ursulețului, just right', bine: 'Very good! Terciul ursulețului este exact cum trebuie: just right.', rau: 'Ea mănâncă terciul care este exact cum trebuie, just right: al ursulețului.' }, s: { obiecte: cu(BOLURI, 'b3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi se așază pe scăunelul ursulețului. E exact cum trebuie, dar se rupe: Oh no! The chair breaks!', s: { obiecte: [ob('scaun', '🪑', 'The chair breaks!', 312, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Acum este obosită: She is tired. Urcă în dormitor. Patul tatălui: too hard, prea tare. Patul mamei: too soft, prea moale. Patul ursulețului: just right. Și adoarme: She sleeps in Baby Bear’s bed.', s: { obiecte: PATURI } },
  { c: 'B', poza: 'arata', t: 'Urșii se întorc. Ursulețul plânge: Someone’s eaten my porridge! My chair is broken! Este trist: Baby Bear is sad. Apoi o vede: Look! She’s in my bed!', s: { obiecte: [ob('pui', '🐻', 'sad', 200, 140, 100), ob('gold', '😴', 'in the bed', 424, 140, 100)] } },
  { c: 'B', poza: 'arata', t: 'Bucle Aurii se trezește și se sperie: She is scared. Sare din pat și fuge acasă: She runs home. Urșii fac alt terci, iar ursulețul e din nou vesel: Baby Bear is happy.', s: { obiecte: [ob('gold', '🏃‍♀️', 'runs home', 200, 140, 100), ob('pui', '🐻', 'happy', 424, 150, 80)] } },
  { c: 'B', q: { text: 'Daddy Bear’s bed is too ___.', rostit: 'Completează: patul tatălui urs este too...', var: ['hard', 'soft', 'right'], corect: 'hard', bine: 'Well done! Patul tatălui este prea tare: too hard.', rau: 'Patul tatălui este prea tare: too hard. Al mamei este prea moale, too soft.' }, s: { obiecte: cu(PATURI, 'p1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce fuge Bucle Aurii? Urșii nu i-au făcut nimic!' },
  { c: 'B', poza: 'arata', t: 'S-a speriat, pentru că a intrat într-o casă străină fără să întrebe. Când s-a trezit, a văzut trei urși mari lângă pat!' },

  // Personajele și cum sunt
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum personajele. Goldilocks is a little girl. She’s got golden hair. She is curious. Este o fetiță cu părul auriu. Este curioasă: vrea să afle tot.', s: { obiecte: cu(PERSONAJE, 'gold', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urșii sunt o familie. Daddy Bear is big. Tatăl urs este mare. Mummy Bear is kind. Mama ursoaică este blândă. Baby Bear is little. Ursulețul este mic.', s: { obiecte: cu(PERSONAJE, ['tata', 'mama', 'pui'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Personajele simt multe: hungry, înfometat; tired, obosit; sad, trist; angry, supărat; scared, speriat; și happy, vesel.', s: { obiecte: STARI } },
  { c: 'B', q: { text: 'Who is big?', rostit: 'Who is big?', var: ['Daddy Bear', 'Baby Bear', 'Goldilocks'], corect: 'Daddy Bear', bine: 'Well done! Daddy Bear is big.', rau: 'big înseamnă mare. Cel mai mare este tatăl urs, Daddy Bear.' }, s: { obiecte: URSI } },
  { c: 'B', q: { text: '😨 Goldilocks sees the bears. She is...', rostit: 'Bucle Aurii vede urșii lângă pat. Cum este ea?', var: ['scared', 'hungry', 'happy'], corect: 'scared', bine: 'Very good! Este speriată: scared.', rau: 'Când vede trei urși lângă pat, se sperie: She is scared.' }, s: { obiecte: STARI } },

  // Întrebări despre text
  { cap: 5, c: 'B', poza: 'arata', t: 'Despre o poveste întrebăm: Who?, cine; Where?, unde; What?, ce. Și punem întrebări cu da sau nu: Is Baby Bear happy? No, he isn’t. Is Goldilocks tired? Yes, she is.', s: { obiecte: [], creta: ['Who? · Where? · What?', 'Is Baby Bear happy? No, he isn’t.', 'Is Goldilocks tired? Yes, she is.'], cretaY: 100 } },
  { c: 'B', q: { text: 'Is Daddy Bear little?', rostit: 'Is Daddy Bear little?', var: ['No, he isn’t.', 'Yes, he is.', 'No, she isn’t.'], corect: 'No, he isn’t.', bine: 'Very good! Tatăl urs este mare, deci: No, he isn’t.', rau: 'Tatăl urs este mare, nu mic. Este băiat, deci: No, he isn’t.' } },
  { c: 'B', poza: 'arata', t: 'Acum completăm un text scurt despre poveste. Pe tablă lipsesc trei cuvinte.', s: { obiecte: [], creta: LACUNAR, cretaY: 90 } },
  { c: 'B', q: { text: 'Goldilocks is ___. She eats the porridge.', rostit: 'Completează: Goldilocks is... She eats the porridge.', var: ['hungry', 'tired', 'big'], corect: 'hungry', bine: 'Well done! Îi este foame, deci mănâncă.', rau: 'Mănâncă terciul pentru că îi este foame: hungry. tired înseamnă obosită.' } },
  { c: 'B', q: { text: 'She sleeps in the ___.', rostit: 'Completează: She sleeps in the...', var: ['bed', 'chair', 'forest'], corect: 'bed', bine: 'Yes! Doarme în pat: in the bed.', rau: 'Dormim în pat: bed. chair este scaunul.' } },
  { c: 'B', q: { text: 'Where is Goldilocks?', rostit: 'Urșii se întorc acasă. Where is Goldilocks?', var: ['She’s in Baby Bear’s bed.', 'She’s in the forest.', 'She’s at school.'], corect: 'She’s in Baby Bear’s bed.', bine: 'Very good! Doarme în patul ursulețului.', rau: 'Când se întorc urșii, ea doarme în patul cel mic: She’s in Baby Bear’s bed.' }, s: { creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Goldilocks is hungry. She sleeps in the bed. Baby Bear is sad. Am completat tot!' },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: he sau she? Ursulețul este băiat: He is little. Bucle Aurii este fată: She is curious.', s: { obiecte: [ob('gold', '👧🏼', 'she', 200, 150, 100), ob('pui', '🐻', 'he', 424, 150, 100)] } },
  { c: 'B', q: { text: 'Baby Bear is sad. ___ is little.', rostit: 'Completează: Baby Bear is sad... is little.', var: ['He', 'She'], corect: 'He', bine: 'Well done! Ursulețul este băiat, deci He is little.', rau: 'Pentru un băiat spunem he. Ursulețul este băiat: He is little.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: Who sau Where? Who întreabă cine, iar răspunsul este un personaj: Who is sad? Baby Bear. Where întreabă unde, iar răspunsul este un loc: Where is the house? In the forest.', s: { obiecte: [et('a', 'Who? → cine: Baby Bear', 312, 110, '#bfdbfe', 26), et('b', 'Where? → unde: in the forest', 312, 210, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Where is the house?', rostit: 'Where is the house?', var: ['In the forest.', 'Daddy Bear.', 'It’s big.'], corect: 'In the forest.', bine: 'Very good! Where cere un loc: în pădure.', rau: 'Where înseamnă unde. Răspunsul este un loc: In the forest, în pădure.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: hungry și angry sună asemănător. hungry înseamnă înfometat. angry înseamnă supărat, nervos. Tatăl urs strigă supărat: Someone’s eaten my porridge! El este angry.', s: { obiecte: [ob('foame', '😋', 'hungry', 200, 150, 100), ob('nervos', '😠', 'angry', 424, 150, 100)] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: Baby Bear’s bed înseamnă patul ursulețului. Bucățica de la final, apostroful și S, arată al cui este lucrul: Daddy Bear’s chair este scaunul tatălui urs.', s: { obiecte: [], creta: ['Baby Bear’s bed', '= patul ursulețului'], cretaY: 140 } },
  { c: 'B', q: { text: 'Mummy Bear’s porridge înseamnă...', rostit: 'Ce înseamnă Mummy Bear’s porridge?', var: ['terciul mamei ursoaice', 'mama ursoaică mănâncă', 'terciul ursulețului'], corect: 'terciul mamei ursoaice', bine: 'Well done! Terciul este al mamei ursoaice.', rau: 'Bucățica de la final arată al cui este: Mummy Bear’s porridge, terciul mamei ursoaice.' }, s: { creta: [] } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum citim altă poveste ilustrată veche: The Little Red Hen. Găinușa roșie a găsit niște boabe de grâu și vrea să facă pâine. Prietenii ei sunt pisica, câinele și rața.', s: { obiecte: GAINA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ea îi întreabă: Who will help me? Cine mă ajută? Pisica, câinele și rața răspund: Not I! Nu eu! Găinușa muncește singură. The little red hen is busy. The cat is lazy. Găinușa este harnică, pisica este leneșă.', s: { obiecte: cu(GAINA, 'gaina', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Găinușa coace pâinea, iar acum toți vor să mănânce! Dar o mănâncă ea, împreună cu puișorii ei. Data viitoare, prietenii vor ajuta și ei.', s: { obiecte: [ob('paine', '🍞', '', 230, 140, 90), ob('pui', '🐣🐣', '', 420, 150, 70)] } },
  { c: 'B', q: { text: 'Who is in the story?', rostit: 'În povestea cu găinușa: Who is in the story?', var: ['a hen, a cat, a dog and a duck', 'a girl and three bears', 'a hen and a bear'], corect: 'a hen, a cat, a dog and a duck', bine: 'Very good! Găinușa, pisica, câinele și rața.', rau: 'Uită-te la poză: găinușa, pisica, câinele și rața: a hen, a cat, a dog and a duck.' }, s: { obiecte: GAINA } },
  { c: 'B', q: { text: 'The little red hen is ___. She works all day.', rostit: 'Completează: The little red hen is... She works all day.', var: ['busy', 'lazy', 'sad'], corect: 'busy', bine: 'Well done! Găinușa este harnică și ocupată: busy.', rau: 'Găinușa muncește toată ziua, deci este ocupată: busy. Cei leneși, lazy, sunt prietenii ei.' }, s: { obiecte: cu(GAINA, 'gaina', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru proiectul vostru, faceți o fișă a personajului preferat. Desenați-l și scrieți despre el, după modelul de pe tablă.', s: { obiecte: [], creta: ['Name: ___', 'He / She is ___.', 'He / She has got ___.'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Fișa mea: Name: Baby Bear. He is little and sad. He has got a little chair and a little bed.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Și încă un sfat din poveste: nu intrăm niciodată într-o casă străină fără să întrebăm. Bucle Aurii a învățat asta.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['the title: titlul · the characters: personajele', 'Who is in the story? Goldilocks and the three bears.', 'big, little, kind, curious, busy, lazy', 'hungry, tired, sad, angry, scared, happy', 'too hot, too cold, just right', 'Is Baby Bear happy? No, he isn’t.', 'she pentru o fată, he pentru un băiat · Who: cine, Where: unde'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['porridge: terci · golden hair: păr auriu', 'curious: curios · kind: blând', 'hungry: înfometat · angry: supărat · scared: speriat', 'too hard: prea tare · too soft: prea moale'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'O poveste ilustrată are titlu (the title), imagini (pictures) și personaje (the characters).',
    'Who is in the story? – Goldilocks and the three bears. Where is the story? – In the forest.',
    'Goldilocks is a little girl. She’s got golden hair. She is curious.',
    'Daddy Bear is big. Mummy Bear is kind. Baby Bear is little.',
    'Cum se simt: hungry (înfometat), tired (obosit), sad (trist), angry (supărat), scared (speriat), happy (vesel).',
    'Is Baby Bear happy? – No, he isn’t. She pentru o fată, he pentru un băiat.',
    'Baby Bear’s bed = patul ursulețului (’s arată al cui este).',
  ],
  cuvinte: [
    { cuvant: 'the characters', sens: 'personajele' },
    { cuvant: 'porridge', sens: 'terci' },
    { cuvant: 'curious', sens: 'curios' },
    { cuvant: 'hungry', sens: 'înfometat' },
    { cuvant: 'angry', sens: 'supărat' },
    { cuvant: 'scared', sens: 'speriat' },
  ],
  intrebari: [
    { q: 'Who is little in the story?', r: 'Baby Bear.' },
    { q: 'Completează: Goldilocks is tired. ___ sleeps.', r: 'She' },
    { q: 'Ce înseamnă Daddy Bear’s chair?', r: 'Scaunul tatălui urs.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Goldilocks: Bucle Aurii. Big: mare. Little: mic. Hungry: înfometat. Tired: obosit. Sad: trist. Angry: supărat. Scared: speriat. Too hot: prea fierbinte. Just right: exact cum trebuie. Who: cine. Where: unde.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Sad înseamnă...', 'Ce înseamnă sad?', 'trist', ['vesel', 'înfometat']),
    e('Too cold înseamnă...', 'Ce înseamnă too cold?', 'prea rece', ['prea fierbinte', 'exact cum trebuie']),
    e('The characters înseamnă...', 'Ce înseamnă the characters?', 'personajele', ['titlul', 'imaginile']),
    e('Scared înseamnă...', 'Ce înseamnă scared?', 'speriat', ['supărat', 'obosit']),
    // mediu
    e('Goldilocks is ___. She sleeps.', 'Completează: Goldilocks is... She sleeps.', 'tired', ['hungry', 'big']),
    e('Who is little?', 'Who is little?', 'Baby Bear', ['Daddy Bear', 'Mummy Bear']),
    e('Where is the house?', 'Where is the house?', 'In the forest.', ['Baby Bear.', 'It’s little.']),
    e('Mummy Bear’s bed is too ___.', 'Completează: patul mamei ursoaice este too...', 'soft', ['hard', 'hot'], 'Patul tatălui: too hard. Patul mamei: too soft. Patul ursulețului: just right.'),
    e('Is Goldilocks a girl?', 'Is Goldilocks a girl?', 'Yes, she is.', ['Yes, he is.', 'No, she isn’t.'], 'Bucle Aurii este fată: Yes, she is.'),
    // de gândire
    e('Baby Bear is happy. ___ has got a little bed.', 'Completează: Baby Bear is happy... has got a little bed.', 'He', ['She', 'It’s'], 'Pentru un băiat spunem he, pentru o fată spunem she.'),
    e('Daddy Bear’s chair înseamnă...', 'Ce înseamnă Daddy Bear’s chair?', 'scaunul tatălui urs', ['tatăl urs stă pe scaun', 'scaunul ursulețului'], 'Bucățica ’s de la final arată al cui este lucrul.'),
    e('Daddy Bear: Someone’s eaten my porridge! El este...', 'Tatăl urs strigă: Someone’s eaten my porridge! Cum este el?', 'angry', ['hungry', 'happy'], 'Angry înseamnă supărat. Hungry înseamnă înfometat.'),
    e('Who will help me? înseamnă...', 'Ce înseamnă Who will help me?', 'Cine mă ajută?', ['Unde este ajutorul?', 'Te ajut eu!'], 'Who înseamnă cine: Who will help me? Cine mă ajută?'),
  ];
}
