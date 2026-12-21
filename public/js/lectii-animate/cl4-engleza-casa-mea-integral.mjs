// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): casa mea — toată lecția de la școală, spusă concis.
// Ce știm deja: numerele, This is my..., familia. Locuința: a house, a flat, a block of flats; big, small, new, old.
// Camerele: kitchen, living room, dining room, bedroom, bathroom (bed + room, bath + room), hall, stairs, garage,
// garden; ce facem în fiecare cameră (We cook in the kitchen.). There is / There’s, There are; pluralul cu S;
// How many rooms are there? Întrebări și negații: Is there a garden? Yes, there is. / No, there isn’t. Are there...?
// Yes, there are. / No, there aren’t. There isn’t a garage. Unde e fiecare: upstairs, downstairs; Where’s mum? She’s in
// the kitchen. He’s in the garden. Where are you? I’m in my bedroom. Capcane: There is sau There are, S la plural,
// in the (nu uităm the), living room în două cuvinte. Aplicăm: scrisoarea Anei, planul casei mele și prezentarea ei.
// Variantele De bază și Completă: cl4-engleza-casa-mea(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-casa-mea-integral', baza: 'cl4-engleza-casa-mea', titlu: 'My house: camerele casei', icon: '🏠', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-casa-mea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My name is Ana. I live in a flat. There are four rooms: a kitchen, a living room, a bathroom and a bedroom. There isn’t a garden. My bedroom is small and yellow. I love my flat!', 'I live in a house. There are five rooms: a kitchen, a living room, two bedrooms and a bathroom. There is a garden, too. My favourite room is the kitchen!', 'We cook in the kitchen. We sleep in the bedroom. We eat in the dining room. We watch TV in the living room', 'The bedroom is upstairs. The kitchen is downstairs', 'Is there a garage? Yes, there is. No, there isn’t', 'How many rooms are there? There are five rooms', 'There is a garden. There are two bedrooms', 'Where’s mum? She’s in the kitchen', 'one, two, three, four, five, six', 'Where’s dad? He’s in the garden', 'My bedroom is small and yellow', 'Are there three bedrooms?', 'How many rooms are there?', 'Are there two bathrooms?', 'My flat is small and new', 'She’s in the living room', 'The bathroom is upstairs', 'There are three bedrooms', 'Are there two kitchens?', 'He’s in the living room', 'There are three bedroom', 'There are two bathrooms', 'There is three bedrooms', 'We sleep in the bedroom', 'We sleep in the kitchen', 'There are two bathroom', 'There are two bedrooms', 'There is two bathrooms', 'We cook in the bedroom', 'We cook in the kitchen', 'She’s the living room', 'There are three rooms', 'There aren’t a garage', 'There is a big garden', 'There is two bedrooms', 'He’s in the bathroom', 'She’s in living room', 'She’s in the bedroom', 'She’s in the kitchen', 'There are five rooms', 'There are four rooms', 'There isn’t a garage', 'There isn’t a garden', 'He’s in the bedroom', 'He’s in the kitchen', 'She’s in the garage', 'There is a bathroom', 'There is five rooms', 'Is there a garden?', 'There is a kitchen', 'I live in a house', 'I’m in my bedroom', 'There is a garage', 'a block of flats', 'I live in a flat', 'No, there aren’t', 'There’s a garden', 'Where’s grandma?', 'My house is old', 'No, there isn’t', 'the dining room', 'the living room', 'We sleep in the', 'I like my flat', 'in the kitchen', 'This is my bag', 'three bedrooms', 'Where are you?', 'Yes, there are', 'in the garden', 'Yes, there is', 'the bathroom', 'Where’s dad?', 'Where’s mum?', 'Where’s Tom?', 'dining room', 'living room', 'the bedroom', 'the kitchen', 'There isn’t', 'downstairs', 'in kitchen', 'the garage', 'the garden', 'the stairs', 'Are there', 'I live in', 'There are', 'Very good', 'Well done', 'bathroom', 'bedrooms', 'the hall', 'There is', 'upstairs', 'a house', 'bedroom', 'brother', 'kitchen', 'There’s', 'a flat', 'garage', 'garden', 'I live', 'in the', 'sister', 'yellow', 'Hello', 'isn’t', 'rooms', 'She’s', 'sleep', 'small', 'three', 'Bath', 'cook', 'five', 'four', 'hall', 'He’s', 'Bed', 'big', 'dad', 'eat', 'mum', 'new', 'old', 'the', 'Yes', 'in', 'my'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'House sau flat', 'Camerele casei', 'There is, there are', 'Întrebăm despre casă', 'Unde e fiecare', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 22, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const CAMERE = [
  ob('buc', '🍳', 'kitchen', 90, 110, 64), ob('suf', '🛋️', 'living room', 237, 110, 64), ob('masa', '🍽️', 'dining room', 386, 110, 64), ob('dorm', '🛏️', 'bedroom', 534, 110, 64),
  ob('baie', '🛁', 'bathroom', 90, 270, 64), ob('hol', '🚪', 'hall', 237, 270, 64), ob('scara', '🪜', 'stairs', 386, 270, 64), ob('garaj', '🚗', 'garage', 534, 270, 64),
];
// casa cu etaj: sus dormitoarele și baia, jos bucătăria și sufrageria
const ETAJ = [
  et('sus', 'upstairs', 80, 90, '#bfdbfe', 20), ob('dorm', '🛏️', 'bedroom', 250, 90, 54), ob('baie', '🛁', 'bathroom', 420, 90, 54),
  et('jos', 'downstairs', 80, 220, '#fde68a', 20), ob('buc', '🍳', 'kitchen', 250, 220, 54), ob('suf', '🛋️', 'living room', 420, 220, 54),
];
// casa familiei Brown: cinci camere și grădina, fără garaj
const BROWN = [
  et('titlu', 'The Browns’ house', 312, 34, '#fde68a', 22),
  ob('d1', '🛏️', 'bedroom', 110, 120, 50), ob('d2', '🛏️', 'bedroom', 250, 120, 50), ob('ba', '🛁', 'bathroom', 390, 120, 50),
  ob('bu', '🍳', 'kitchen', 110, 240, 50), ob('su', '🛋️', 'living room', 250, 240, 50), ob('gr', '🌳', 'garden', 520, 180, 70),
];
const ANA = ['My name is Ana. I live in a flat.', 'There are four rooms: a kitchen,', 'a living room, a bathroom', 'and a bedroom. There isn’t a garden.', 'My bedroom is small and yellow.', 'I love my flat!'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre casă: felul locuinței, camerele, cum spunem ce este în casă, cum întrebăm despre ea și cum ne prezentăm casa, în engleză.', s: { obiecte: [ob('casa', '🏠', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu locuiesc la bloc, la etajul patru. Bunica mea are o casă cu grădină, la țară.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Numerele: one, two, three, four, five, six. Și cum arăți ceva al tău: This is my bag. my înseamnă al meu, a mea.', s: { obiecte: [ob('ghiozdan', '🎒', 'my bag', 312, 90, 80)], creta: ['one, two, three, four, five, six', 'This is my bag.'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Mai știi membrii familiei: mum, mama, dad, tata, brother, fratele, și sister, sora. Azi îi căutăm prin casă!', s: { obiecte: [ob('mum', '👩', 'mum', 120, 150, 80), ob('dad', '👨', 'dad', 260, 150, 80), ob('br', '👦', 'brother', 400, 150, 80), ob('si', '👧', 'sister', 530, 150, 80)], creta: [] } },
  { c: 'B', q: { text: 'Four înseamnă...', rostit: 'Ce înseamnă four?', var: ['patru', 'cinci', 'trei'], corect: 'patru', bine: 'Very good! four înseamnă patru.', rau: 'four înseamnă patru. Trei este three, iar cinci este five.' } },

  // House sau flat
  { cap: 2, c: 'B', poza: 'arata', t: 'Casa se spune a house. Apartamentul de la bloc se spune a flat. Blocul întreg, cu multe apartamente, este a block of flats.', s: { obiecte: [ob('casa', '🏡', 'a house', 160, 140, 100), ob('bloc', '🏢', 'a block of flats', 440, 140, 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să spui unde stai, folosești I live in: I live in a house. I live in a flat. Poți spune și cum este locuința: big, mare, small, mică, new, nouă, old, veche. My flat is small and new.', s: { obiecte: [], creta: ['I live in a house.', 'I live in a flat.', 'big · small · new · old', 'My flat is small and new.'], cretaY: 80 } },
  { c: 'B', q: { text: 'Cum spui: Locuiesc într-un apartament.', rostit: 'Cum spui în engleză: Locuiesc într-un apartament.', var: ['I live in a flat.', 'I live in a house.', 'I like my flat.'], corect: 'I live in a flat.', bine: 'Well done! a flat este apartamentul.', rau: 'Apartamentul este a flat, iar locuiesc este I live: I live in a flat.' }, s: { obiecte: [ob('bloc', '🏢', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: 'My house is old. Ce înseamnă?', rostit: 'My house is old. Ce înseamnă?', var: ['Casa mea este veche.', 'Casa mea este nouă.', 'Casa mea este mică.'], corect: 'Casa mea este veche.', bine: 'Yes! old înseamnă vechi, veche.', rau: 'old înseamnă veche. Nouă este new, iar mică este small.' } },

  // Camerele casei
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum intrăm în casă. Bucătăria, unde gătim, este the kitchen. Sufrageria, unde stăm toți împreună și ne uităm la televizor, este the living room.', s: { obiecte: cu(CAMERE, ['buc', 'suf'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Două camere au nume ușor de ghicit. Bed înseamnă pat, deci camera cu pat este the bedroom, dormitorul. Bath înseamnă cadă, deci camera cu cadă este the bathroom, baia.', s: { obiecte: [ob('dorm', '🛏️', 'the bedroom', 200, 110, 100), ob('baie', '🛁', 'the bathroom', 424, 110, 100)], creta: ['bed + room = bedroom', 'bath + room = bathroom'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Unele case au și o cameră doar pentru masă: the dining room, camera în care luăm masa. Holul de la intrare este the hall, iar scara este the stairs.', s: { obiecte: cu(CAMERE, ['masa', 'hol', 'scara'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Garajul, pentru mașină, este the garage. Grădina este the garden. Ea nu este o cameră, e afară, dar ține de casă.', s: { obiecte: [ob('garaj', '🚗', 'the garage', 200, 140, 100), ob('gradina', '🌳', 'the garden', 424, 140, 100)], creta: [] } },
  { c: 'B', q: { text: '🛁 Bathroom înseamnă...', rostit: 'Ce înseamnă bathroom?', var: ['baia', 'bucătăria', 'dormitorul'], corect: 'baia', bine: 'Very good! bathroom este baia, camera cu cadă.', rau: 'bathroom este baia. Bucătăria este kitchen, iar dormitorul este bedroom.' }, s: { obiecte: [ob('baie', '🛁', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: '🌳 Grădina se spune...', rostit: 'Cum spui în engleză: grădina?', var: ['the garden', 'the garage', 'the hall'], corect: 'the garden', bine: 'Well done! Grădina este the garden. Garajul este the garage.', rau: 'Grădina este the garden. the garage este garajul, iar the hall este holul.' }, s: { obiecte: [ob('gradina', '🌳', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Spunem și ce facem în fiecare cameră: We cook in the kitchen. We sleep in the bedroom. We eat in the dining room. We watch TV in the living room.', s: { obiecte: [ob('buc', '🍳', 'cook', 90, 90, 60), ob('dorm', '🛏️', 'sleep', 237, 90, 60), ob('masa', '🍽️', 'eat', 386, 90, 60), ob('tv', '📺', 'watch TV', 534, 90, 60)], creta: ['We cook in the kitchen.', 'We sleep in the bedroom.', 'We eat in the dining room.', 'We watch TV in the living room.'], cretaY: 180 } },
  { c: 'B', q: { text: 'We sleep in the...', rostit: 'Completează: We sleep in the...', var: ['bedroom', 'kitchen', 'garage'], corect: 'bedroom', bine: 'Very good! Dormim în dormitor: We sleep in the bedroom.', rau: 'sleep înseamnă a dormi, iar dormim în dormitor: We sleep in the bedroom.' } },

  // There is, there are
  { cap: 4, c: 'B', poza: 'arata', t: 'Ca să spui ce se află în casă, folosești There is pentru un singur lucru: There is a kitchen. Este o bucătărie. Pe scurt, spunem și There’s: There’s a garden.', s: { obiecte: [ob('buc', '🍳', '', 200, 110, 90), ob('gradina', '🌳', '', 424, 110, 90)], creta: ['There is a kitchen.', 'There’s a garden.'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Pentru mai multe lucruri folosești There are: There are two bedrooms. Sunt două dormitoare. Când sunt mai multe, cuvântul primește litera S la sfârșit: bedroom, bedrooms.', s: { obiecte: [ob('b1', '🛏️', '', 230, 110, 90), ob('b2', '🛏️', '', 394, 110, 90)], creta: ['There are two bedrooms.', 'one bedroom → two bedrooms'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Ca să afli câte camere are o casă, întrebi: How many rooms are there? Câte camere sunt? Uite casa familiei Brown. Spune-mi câte dormitoare are.', s: { obiecte: BROWN, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'There is two bedrooms.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Dormitoarele sunt două, deci mai multe: There are two bedrooms. Iar There is merge cu un singur lucru: There is a bathroom.', s: { obiecte: cu(BROWN, ['d1', 'd2'], { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'How many rooms are there? (grădina nu e cameră)', rostit: 'How many rooms are there? Ține minte, grădina nu este o cameră.', var: ['There are five rooms.', 'There is five rooms.', 'There are four rooms.'], corect: 'There are five rooms.', bine: 'Well done! Două dormitoare, baia, bucătăria și sufrageria: cinci camere.', rau: 'Numărăm: două dormitoare, baia, bucătăria și sufrageria fac cinci camere. Mai multe camere: There are five rooms.' }, s: { obiecte: BROWN } },
  { c: 'B', q: { text: 'There ... a big garden.', rostit: 'Este o grădină mare. Alegi There is sau There are?', var: ['There is', 'There are'], corect: 'There is', bine: 'Yes! O singură grădină, deci There is a big garden.', rau: 'Grădina este una singură, deci spunem There is a big garden.' }, s: { obiecte: [ob('gradina', '🌳', '', 312, 150, 140)], creta: [] } },

  // Întrebăm despre casă
  { cap: 5, c: 'B', poza: 'arata', t: 'Ca să întrebi dacă există ceva, schimbi ordinea: Is there a garden? Există o grădină? Răspunzi scurt: Yes, there is. sau No, there isn’t. isn’t înseamnă nu este.', s: { obiecte: [ob('gradina', '🌳', '', 312, 80, 80)], creta: ['Is there a garden?', 'Yes, there is.', 'No, there isn’t.'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Pentru mai multe lucruri: Are there two bathrooms? Răspunzi: Yes, there are. sau No, there aren’t. Și poți spune ce lipsește: There isn’t a garage. Nu este garaj.', s: { obiecte: [], creta: ['Are there two bathrooms?', 'Yes, there are.', 'No, there aren’t.', 'There isn’t a garage.'], cretaY: 80 } },
  { c: 'B', q: { text: 'Is there a garden at the Browns’ house?', rostit: 'Uită-te la casa familiei Brown. Is there a garden?', var: ['Yes, there is.', 'No, there isn’t.', 'Yes, there are.'], corect: 'Yes, there is.', bine: 'Very good! Casa are o grădină, deci Yes, there is.', rau: 'Pe tablă se vede o grădină, una singură. Răspunzi: Yes, there is.' }, s: { obiecte: BROWN } },
  { c: 'B', q: { text: 'Are there three bedrooms at the Browns’ house?', rostit: 'Casa familiei Brown are două dormitoare. Are there three bedrooms?', var: ['No, there aren’t.', 'Yes, there are.', 'No, there isn’t.'], corect: 'No, there aren’t.', bine: 'Well done! Sunt doar două, deci No, there aren’t.', rau: 'Dormitoarele sunt doar două, nu trei. La întrebarea cu Are there răspunzi: No, there aren’t.' }, s: { obiecte: cu(BROWN, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Nu este garaj. Cum spui?', rostit: 'Nu este garaj. Cum spui în engleză?', var: ['There isn’t a garage.', 'There is a garage.', 'There aren’t a garage.'], corect: 'There isn’t a garage.', bine: 'Yes! Un singur garaj, care lipsește: There isn’t a garage.', rau: 'Pentru un singur lucru care lipsește spunem There isn’t: There isn’t a garage.' } },

  // Unde e fiecare
  { cap: 6, c: 'B', poza: 'arata', t: 'Unele case au etaj. Sus se spune upstairs, iar jos se spune downstairs. În casa de pe tablă, The bedroom is upstairs. The kitchen is downstairs.', s: { obiecte: ETAJ, creta: [] } },
  { c: 'B', q: { text: 'Unde este baia, în casa de pe tablă?', var: ['upstairs', 'downstairs'], corect: 'upstairs', bine: 'Well done! Baia este sus, lângă dormitor: The bathroom is upstairs.', rau: 'Baia este pe rândul de sus, deci upstairs. Jos, downstairs, sunt bucătăria și sufrageria.' }, s: { obiecte: cu(ETAJ, 'baie', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ca să afli unde e cineva, întrebi: Where’s mum? Unde e mama? She’s in the kitchen. E în bucătărie. Pentru o femeie spunem She’s, pentru un bărbat He’s: Where’s dad? He’s in the garden.', s: { obiecte: [ob('mum', '👩‍🍳', 'mum', 130, 100, 70), ob('buc', '🍳', 'kitchen', 250, 100, 60), ob('dad', '👨', 'dad', 390, 100, 70), ob('gr', '🌳', 'garden', 510, 100, 60)], creta: ['Where’s mum? She’s in the kitchen.', 'Where’s dad? He’s in the garden.'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Dacă cineva te strigă și întreabă Where are you?, răspunzi despre tine: I’m in my bedroom. Sunt în dormitorul meu.', s: { obiecte: [ob('eu', '🙋', '', 312, 100, 90)], creta: ['Where are you?', 'I’m in my bedroom.'], cretaY: 220 } },
  { c: 'B', q: { text: '🛏️ Tom doarme. Where’s Tom?', rostit: 'Tom doarme. Where’s Tom?', var: ['He’s in the bedroom.', 'She’s in the bedroom.', 'He’s in the kitchen.'], corect: 'He’s in the bedroom.', bine: 'Very good! Tom e băiat, deci He’s, și doarme în dormitor.', rau: 'Tom doarme, deci e în dormitor, iar pentru un băiat spunem He’s: He’s in the bedroom.' }, s: { obiecte: [ob('tom', '😴', 'Tom', 312, 150, 120)], creta: [] } },
  { c: 'B', q: { text: '👵📺 Where’s grandma?', rostit: 'Bunica se uită la televizor. Where’s grandma?', var: ['She’s in the living room.', 'He’s in the living room.', 'She’s in the garage.'], corect: 'She’s in the living room.', bine: 'Well done! La televizor ne uităm în sufragerie, iar pentru bunica spunem She’s.', rau: 'Ne uităm la televizor în sufragerie, iar bunica este femeie: She’s in the living room.' }, s: { obiecte: [ob('gma', '👵', 'grandma', 230, 150, 100), ob('tv', '📺', '', 400, 150, 90)], creta: [] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: There is sau There are. Înainte să vorbești, numără! Un lucru: There is a kitchen. Mai multe: There are three bedrooms. Iar cuvântul primește S: rooms, bedrooms.', s: { obiecte: [et('is', 'There is + 1', 170, 90, '#bfdbfe', 28), et('are', 'There are + 2, 3, 4...', 450, 90, '#fde68a', 28)], creta: ['There is a kitchen.', 'There are three bedrooms.'], cretaY: 190 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: când spunem unde e cineva, nu uităm cuvântul the: in the kitchen, in the garden. Nu spunem doar in kitchen.', s: { obiecte: [et('bine', 'in the kitchen ✔', 312, 100, '#bbf7d0', 28), et('rau', 'in kitchen', 312, 200, '#fecaca', 28, { tai: true })], creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană e la scris. bedroom și bathroom se scriu într-un singur cuvânt. Dar living room și dining room se scriu din două cuvinte, despărțite.', s: { obiecte: [et('a', 'bedroom · bathroom', 312, 110, '#bbf7d0', 28), et('b', 'living room · dining room', 312, 210, '#bfdbfe', 28)], creta: [] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['There are three bedrooms.', 'There are three bedroom.', 'There is three bedrooms.'], corect: 'There are three bedrooms.', bine: 'Yes! Mai multe dormitoare: There are și S la sfârșit.', rau: 'Dormitoarele sunt trei, deci There are, iar cuvântul primește S: three bedrooms.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: 'Mama e în sufragerie.', rostit: 'Mama e în sufragerie. Cum spui în engleză?', var: ['She’s in the living room.', 'She’s in living room.', 'She’s the living room.'], corect: 'She’s in the living room.', bine: 'Well done! Nu ai uitat nici in, nici the.', rau: 'Spunem in the înainte de cameră: She’s in the living room.' }, s: { obiecte: [ob('suf', '🛋️', '', 312, 150, 120)], creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ana i-a scris unei prietene din Anglia despre locuința ei. Ascultă: My name is Ana. I live in a flat. There are four rooms: a kitchen, a living room, a bathroom and a bedroom. There isn’t a garden. My bedroom is small and yellow. I love my flat!', s: { obiecte: [ob('ana', '👧', 'Ana', 575, 40, 44)], creta: ANA, cretaY: 60 } },
  { c: 'B', q: { text: 'Câte camere are apartamentul Anei?', var: ['patru', 'trei', 'cinci'], corect: 'patru', bine: 'Yes! There are four rooms.', rau: 'Ana scrie: There are four rooms. four înseamnă patru.' }, s: { obiecte: [], creta: ANA, cretaY: 60 } },
  { c: 'B', q: { text: 'Is there a garden at Ana’s flat?', rostit: 'La apartamentul Anei: Is there a garden?', var: ['No, there isn’t.', 'Yes, there is.', 'No, there aren’t.'], corect: 'No, there isn’t.', bine: 'Very good! Ana scrie: There isn’t a garden.', rau: 'Ana scrie: There isn’t a garden. Deci răspunsul este No, there isn’t.' }, s: { obiecte: [], creta: ANA, cretaY: 60 } },
  { c: 'B', q: { text: 'Cum este dormitorul Anei?', var: ['mic și galben', 'mare și galben', 'mic și albastru'], corect: 'mic și galben', bine: 'Well done! small înseamnă mic, iar yellow înseamnă galben.', rau: 'Ana scrie: My bedroom is small and yellow. Adică mic și galben.' }, s: { obiecte: [], creta: ANA, cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău. Desenează pe o foaie planul casei tale: câte un pătrat pentru fiecare cameră. Scrie în fiecare pătrat numele camerei, în engleză. Apoi prezintă-ți casa după modelul de pe tablă.', s: { obiecte: [], creta: ['I live in a ___.', 'There are ___ rooms: ___.', 'There is / There isn’t a garden.', 'My favourite room is the ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'I live in a house. There are five rooms: a kitchen, a living room, two bedrooms and a bathroom. There is a garden, too. My favourite room is the kitchen!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus felul locuinței, câte camere sunt, le-ai numit pe toate și ai spus care îți place cel mai mult. Arată-le planul și celor de acasă!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['a house · a flat · a block of flats', 'kitchen, living room, dining room, bedroom, bathroom, hall', 'There is a garden. There are two bedrooms.', 'How many rooms are there? There are five rooms.', 'Is there a garage? Yes, there is. No, there isn’t.', 'upstairs: sus · downstairs: jos', 'Where’s mum? She’s in the kitchen.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['the hall: holul · the stairs: scara', 'the garage: garajul · the garden: grădina', 'big: mare · small: mic · new: nou · old: vechi', 'cook: a găti · sleep: a dormi · eat: a mânca'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'a house = o casă; a flat = un apartament; a block of flats = un bloc. I live in a flat.',
    'Camerele: kitchen (bucătăria), living room (sufrageria), dining room (camera de luat masa), bedroom (dormitorul), bathroom (baia), hall (holul).',
    'There is + un singur lucru: There is a garden. There are + mai multe: There are two bedrooms (cu S la sfârșit).',
    'Întrebăm: How many rooms are there? Is there a garden? – Yes, there is. / No, there isn’t.',
    'Are there two bathrooms? – Yes, there are. / No, there aren’t. Ce lipsește: There isn’t a garage.',
    'upstairs = sus, la etaj; downstairs = jos.',
    'Where’s mum? – She’s in the kitchen. Where’s dad? – He’s in the garden. (in the + camera)',
  ],
  cuvinte: [
    { cuvant: 'kitchen', sens: 'bucătărie' },
    { cuvant: 'living room', sens: 'sufragerie, camera de zi' },
    { cuvant: 'bedroom', sens: 'dormitor (bed = pat)' },
    { cuvant: 'bathroom', sens: 'baie (bath = cadă)' },
    { cuvant: 'garage', sens: 'garaj' },
    { cuvant: 'upstairs / downstairs', sens: 'sus, la etaj / jos' },
  ],
  intrebari: [
    { q: 'Cum spui în engleză: Locuiesc într-un apartament?', r: 'I live in a flat.' },
    { q: 'Completează: There ___ three bedrooms.', r: 'There are three bedrooms.' },
    { q: 'Răspunde scurt, dacă ai grădină: Is there a garden?', r: 'Yes, there is. (sau: No, there isn’t.)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'There is pentru un lucru, There are pentru mai multe. Mai multe camere primesc S: two rooms. Unde e cineva: in the kitchen, in the garden.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Kitchen înseamnă...', 'Ce înseamnă kitchen?', 'bucătăria', ['baia', 'sufrageria'], 'În bucătărie gătim: We cook in the kitchen.'),
    e('Garden înseamnă...', 'Ce înseamnă garden?', 'grădina', ['garajul', 'holul'], 'Garden este grădina, afară, lângă casă.'),
    e('Dormitorul se spune...', 'Cum spui în engleză: dormitorul?', 'bedroom', ['bathroom', 'kitchen'], 'Bed înseamnă pat: camera cu pat este bedroom.'),
    e('Upstairs înseamnă...', 'Ce înseamnă upstairs?', 'sus, la etaj', ['jos, la parter', 'afară'], 'Upstairs: sus. Downstairs: jos.'),
    // mediu
    e('There ... a hall.', 'Este un hol. Alegi There is sau There are?', 'There is', ['There are']),
    e('There ... three bedrooms.', 'Sunt trei dormitoare. Alegi There is sau There are?', 'There are', ['There is']),
    e('Unde gătim?', null, 'We cook in the kitchen.', ['We cook in the bedroom.', 'We sleep in the kitchen.'], 'Cook înseamnă a găti. Gătim în bucătărie, kitchen.'),
    e('Is there a garden? Ai grădină.', 'Is there a garden? Ai grădină. Ce răspunzi?', 'Yes, there is.', ['Yes, there are.', 'No, there isn’t.'], 'Pentru un singur lucru: Yes, there is.'),
    e('Where’s dad? Tata e în sufragerie.', 'Where’s dad? Tata e în sufragerie.', 'He’s in the living room.', ['She’s in the living room.', 'He’s in the bathroom.'], 'Pentru tata spunem He’s.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'There are two bathrooms.', ['There are two bathroom.', 'There is two bathrooms.']),
    e('Are there two kitchens? Casa are o bucătărie.', 'Are there two kitchens? Casa are o singură bucătărie. Ce răspunzi?', 'No, there aren’t.', ['Yes, there are.', 'No, there isn’t.'], 'La Are there răspunzi cu there are sau there aren’t.'),
    e('🏠 3 dormitoare, o baie, o bucătărie. How many rooms are there?', 'Casa are trei dormitoare, o baie și o bucătărie. How many rooms are there?', 'There are five rooms.', ['There are three rooms.', 'There is five rooms.'], 'Trei dormitoare, o baie și o bucătărie fac cinci camere. Mai multe: There are.'),
    e('Cum spui: Nu este garaj.', 'Cum spui în engleză: Nu este garaj.', 'There isn’t a garage.', ['There is a garage.', 'There aren’t a garage.'], 'Pentru un singur lucru care lipsește: There isn’t.'),
  ];
}
