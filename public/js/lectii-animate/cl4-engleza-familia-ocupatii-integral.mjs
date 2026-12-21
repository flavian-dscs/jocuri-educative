// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): familia și ocupațiile — toată lecția de la școală, spusă
// concis. Ce știm deja: mum, dad, brother, sister, grandma, grandpa; This is my mum. Familia: parents, grandparents,
// aunt, uncle, cousin; I’ve got a brother. Meseriile (job): a doctor, a nurse, a teacher, a driver, a cook, a farmer,
// a police officer, a vet, a firefighter, a shop assistant, a pilot, a builder, an artist; mimăm (Show me a farmer!).
// Unde lucrează: She works in a hospital. He works on a farm. Întrebăm: What does your mum do? She’s a teacher.
// What do you want to be? I want to be a vet. Vârsta și hobby-urile: How old is she? She’s thirty-eight. He likes
// football. Capcane: a înaintea meseriei, an artist, He’s pentru bărbați și She’s pentru femei, works și likes cu S.
// Aplicăm: familia lui Dan (meserie, vârstă, hobby), interviul cu un coleg, prezentarea familiei mele.
// Variantele De bază și Completă: cl4-engleza-familia-ocupatii(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-familia-ocupatii-integral', baza: 'cl4-engleza-familia-ocupatii', titlu: 'What does your mum do? Familia și meseriile', icon: '👩‍⚕️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-familia-ocupatii'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My mum is a teacher. She’s thirty-eight and she likes reading. My dad is a firefighter. He’s forty and he likes football. My grandma is a cook. She’s sixty-five and she likes gardening', 'My mum is a vet. She works in an animal hospital. My dad is a driver. He likes fishing. I’ve got a sister. She’s six. And I want to be a pilot!', 'How old is he? He’s forty. He likes football', 'She’s a vet. She works in an animal hospital', 'She works in a hospital. He works on a farm', 'What do you want to be? I want to be a vet', 'She’s vet. She work in an animal hospital', 'What does your mum do? She’s a teacher', 'thirty, forty, fifty, sixty, seventy', 'What does your dad do? He’s a driver', 'He’s a vet. She works on a farm', 'I’ve got a brother and a sister', 'What does Dan’s grandma like?', 'My grandma likes gardening', 'My grandpa works on a farm', 'What does your grandpa do?', 'Where does a farmer work?', 'He works in a restaurant', 'How old is your grandma?', 'What does your uncle do?', 'Where does a nurse work?', 'My dad is a firefighter', 'My grandpa... on a farm', 'She works in a hospital', 'What do you want to be?', 'He works in a hospital', 'My aunt... in a school', 'My dad works in a farm', 'My dad works on a farm', 'My sister is an artist', 'Show me a firefighter!', 'What does your mum do?', 'I want to be a pilot!', 'My aunt is ... artist', 'My dad work on a farm', 'My sister is a artist', 'He works in a school', 'How old is your mum?', 'I want to be a pilot', 'I’ve got two cousins', 'My dad likes fishing', 'My sister is artist', 'She likes gardening', 'She works in a shop', 'She works on a farm', 'He works in a farm', 'He works on a farm', 'I want to be a vet', 'I want to be pilot', 'My dad is a farmer', 'She’s thirty-eight', 'Where is your mum?', 'He likes football', 'My dad is a pilot', 'She likes reading', 'Show me a driver!', 'Show me a farmer!', 'a police officer', 'a shop assistant', 'My dad is farmer', 'She’s sixty-five', 'likes gardening', 'My dad a farmer', 'She’s a teacher', 'She’s fifty-six', 'How old is he?', 'She’s a doctor', 'She’s a farmer', 'This is my mum', 'a firefighter', 'He’s a doctor', 'He’s a farmer', 'He’s fourteen', 'She’s sixteen', 'She’s teacher', 'grandparents', 'I want to be', 'She’s a cook', 'thirty-eight', 'He’s a cook', 'He’s doctor', 'She’s forty', 'He’s forty', 'sixty-five', 'a builder', 'a teacher', 'an artist', 'He’s cook', 'on a farm', 'She works', 'Very good', 'Well done', 'a artist', 'a doctor', 'a driver', 'a farmer', 'He likes', 'I’ve got', 'a nurse', 'a pilot', 'brother', 'cousins', 'grandma', 'grandpa', 'parents', 'a cook', 'artist', 'cousin', 'father', 'I like', 'I work', 'mother', 'sister', 'a vet', 'Hello', 'likes', 'She’s', 'sixty', 'uncle', 'works', 'aunt', 'five', 'He’s', 'work', 'dad', 'job', 'mum', 'Yes', 'an', 'on'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Familia mea', 'Meseriile', 'Unde lucrează', 'Întrebăm despre meserii', 'Vârsta și hobby-urile', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 26, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const FAMILIA = [
  ob('mum', '👩', 'mum', 90, 110, 64), ob('dad', '👨', 'dad', 237, 110, 64), ob('br', '👦', 'brother', 386, 110, 64), ob('si', '👧', 'sister', 534, 110, 64),
  ob('gma', '👵', 'grandma', 200, 260, 64), ob('gpa', '👴', 'grandpa', 424, 260, 64),
];
const RUDE = [ob('aunt', '👩‍🦰', 'aunt', 130, 140, 80), ob('uncle', '🧔', 'uncle', 312, 140, 80), ob('cousin', '🧒', 'cousin', 494, 140, 80)];
const MESERII = [
  ob('doctor', '👨‍⚕️', 'a doctor', 90, 90, 58), ob('nurse', '👩‍⚕️', 'a nurse', 237, 90, 58), ob('teacher', '👩‍🏫', 'a teacher', 386, 90, 58), ob('driver', '🚌', 'a driver', 534, 90, 58),
  ob('cook', '🧑‍🍳', 'a cook', 150, 240, 58), ob('farmer', '🧑‍🌾', 'a farmer', 312, 240, 58), ob('police', '👮', 'a police officer', 474, 240, 58, { cls: 'ingust' }),
];
const NOI = [ob('vet', '🐶', 'a vet', 120, 140, 80), ob('fire', '🧑‍🚒', 'a firefighter', 312, 140, 80), ob('shop', '🛒', 'a shop assistant', 504, 140, 80, { cls: 'ingust' })];
const ALTE = [ob('pilot', '🧑‍✈️', 'a pilot', 120, 140, 80), ob('builder', '👷', 'a builder', 312, 140, 80), ob('artist', '🧑‍🎨', 'an artist', 504, 140, 80)];
const LOCURI = [
  ob('spital', '🏥', 'in a hospital', 120, 100, 70, { cls: 'ingust' }), ob('scoala', '🏫', 'in a school', 312, 100, 70), ob('mag', '🏪', 'in a shop', 504, 100, 70),
  ob('rest', '🍽️', 'in a restaurant', 200, 250, 70, { cls: 'ingust' }), ob('ferma', '🚜', 'on a farm', 424, 250, 70),
];
// familia lui Dan
const DAN = [
  ob('mum', '👩‍🏫', 'mum', 90, 80, 56), et('mum1', 'teacher · 38', 90, 150, '#fffbea', 16), et('mum2', 'likes reading', 90, 190, '#bbf7d0', 16),
  ob('dad', '🧑‍🚒', 'dad', 312, 80, 56), et('dad1', 'firefighter · 40', 312, 150, '#fffbea', 16), et('dad2', 'likes football', 312, 190, '#bbf7d0', 16),
  ob('gma', '👵', 'grandma', 534, 80, 56), et('gma1', 'cook · 65', 534, 150, '#fffbea', 16), et('gma2', 'likes gardening', 534, 190, '#bbf7d0', 16),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre familie și meserii: cum se numesc rudele, ce lucrează oamenii și unde, câți ani au, ce le place și cum ne prezentăm familia, în engleză.', s: { obiecte: [ob('familie', '👨‍👩‍👧‍👦', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Mama mea e medic veterinar și are grijă de animale! Tata e șofer.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce meserii frumoase! Întâi, ce știi deja: mum, mama, dad, tata, brother, fratele, sister, sora, grandma, bunica, și grandpa, bunicul. Îi prezinți așa: This is my mum.', s: { obiecte: FAMILIA, creta: [] } },
  { c: 'B', q: { text: 'Grandpa înseamnă...', rostit: 'Ce înseamnă grandpa?', var: ['bunicul', 'bunica', 'fratele'], corect: 'bunicul', bine: 'Very good! grandpa este bunicul, iar grandma este bunica.', rau: 'grandpa înseamnă bunicul. Bunica este grandma, iar fratele este brother.' }, s: { obiecte: FAMILIA } },

  // Familia mea
  { cap: 2, c: 'B', poza: 'arata', t: 'Mama se mai spune mother, iar tata, father. Împreună, ei sunt parents, părinții. Bunicii sunt grandparents.', s: { obiecte: [et('a', 'mum = mother · dad = father', 312, 90, '#fffbea', 26), et('b', 'parents: părinții', 312, 180, '#bbf7d0', 26), et('c', 'grandparents: bunicii', 312, 260, '#bbf7d0', 26)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mătușa este aunt, unchiul este uncle, iar vărul sau verișoara se spune la fel: cousin.', s: { obiecte: RUDE } },
  { c: 'B', poza: 'arata', t: 'Ca să spui ce frați ai, folosești I’ve got, am: I’ve got a brother and a sister. Am un frate și o soră. Sau: I’ve got two cousins.', s: { obiecte: [], creta: ['I’ve got a brother and a sister.', 'I’ve got two cousins.'], cretaY: 130 } },
  { c: 'B', q: { text: 'Aunt înseamnă...', rostit: 'Ce înseamnă aunt?', var: ['mătușa', 'unchiul', 'verișoara'], corect: 'mătușa', bine: 'Well done! aunt este mătușa, iar uncle este unchiul.', rau: 'aunt înseamnă mătușa. Unchiul este uncle, iar verișoara este cousin.' }, s: { obiecte: RUDE } },
  { c: 'B', q: { text: 'Părinții se spune...', rostit: 'Cum spui în engleză: părinții?', var: ['parents', 'grandparents', 'cousins'], corect: 'parents', bine: 'Yes! Mama și tata sunt parents.', rau: 'Părinții sunt parents. grandparents sunt bunicii.' } },

  // Meseriile
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, meseriile. Meseria se spune job. a doctor, medicul; a nurse, asistenta medicală; a teacher, profesorul sau învățătoarea; a driver, șoferul.', s: { obiecte: MESERII.slice(0, 4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mai departe: a cook, bucătarul; a farmer, fermierul, care lucrează cu animalele și pământul; a police officer, polițistul.', s: { obiecte: MESERII } },
  { c: 'B', poza: 'arata', t: 'Medicul veterinar, care îngrijește animalele, este a vet. Pompierul este a firefighter. Vânzătorul dintr-un magazin este a shop assistant.', s: { obiecte: NOI } },
  { c: 'B', poza: 'arata', t: 'Și încă trei: pilotul de avion, a pilot; constructorul, care ridică case, a builder; și artistul, de exemplu pictorul, an artist.', s: { obiecte: ALTE } },
  { c: 'B', q: { text: '🐶 Medicul veterinar se spune...', rostit: 'Cum spui în engleză: medicul veterinar?', var: ['a vet', 'a doctor', 'a farmer'], corect: 'a vet', bine: 'Very good! Medicul care îngrijește animalele este a vet.', rau: 'Medicul pentru animale este a vet. a doctor îngrijește oamenii.' }, s: { obiecte: [ob('vet', '🐶', '', 312, 150, 130)] } },
  { c: 'B', q: { text: 'A builder...', rostit: 'Ce face a builder?', var: ['construiește case', 'pilotează avioane', 'vinde în magazin'], corect: 'construiește case', bine: 'Well done! a builder este constructorul.', rau: 'a builder este constructorul, care ridică case. Pilotul este a pilot.' }, s: { obiecte: [ob('builder', '👷', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Hai să mimăm! Eu spun o meserie, tu faci gestul. Show me a firefighter! Ții furtunul cu apă. Show me a farmer! Mulgi vaca. Show me a driver! Ții volanul.', s: { obiecte: [ob('fire', '🧑‍🚒', 'a firefighter', 130, 140, 80), ob('farmer', '🧑‍🌾', 'a farmer', 312, 140, 80), ob('driver', '🚌', 'a driver', 494, 140, 80)] } },
  { c: 'B', q: { text: 'Colegul mimează: ascultă cu atenție inima cuiva. Cine este?', var: ['a doctor', 'a cook', 'a pilot'], corect: 'a doctor', bine: 'Yes! Medicul ascultă inima: a doctor.', rau: 'Cine ascultă inima unui om este medicul: a doctor.' }, s: { obiecte: [ob('inima', '🩺', '', 312, 150, 120)] } },

  // Unde lucrează
  { cap: 4, c: 'B', poza: 'arata', t: 'Spunem și unde lucrează cineva. She works in a hospital. Lucrează la spital. He works in a school. She works in a shop. He works in a restaurant. Dar la fermă spunem on a farm: He works on a farm.', s: { obiecte: LOCURI, creta: [] } },
  { c: 'B', q: { text: '🏥 Where does a nurse work?', rostit: 'Where does a nurse work?', var: ['She works in a hospital.', 'She works on a farm.', 'She works in a shop.'], corect: 'She works in a hospital.', bine: 'Very good! Asistenta lucrează la spital.', rau: 'Asistenta medicală lucrează la spital: She works in a hospital.' }, s: { obiecte: LOCURI } },
  { c: 'B', q: { text: '🚜 Where does a farmer work?', rostit: 'Where does a farmer work?', var: ['He works on a farm.', 'He works in a farm.', 'He works in a hospital.'], corect: 'He works on a farm.', bine: 'Well done! La fermă spunem on a farm.', rau: 'Fermierul lucrează la fermă, iar aici spunem on: He works on a farm.' }, s: { obiecte: LOCURI } },

  // Întrebăm despre meserii
  { cap: 5, c: 'B', poza: 'arata', t: 'Întrebarea despre meserie este: What does your mum do? Ce meserie are mama ta? Răspunsul: She’s a teacher. Despre tata: What does your dad do? He’s a driver.', s: { obiecte: [], creta: ['What does your mum do?', 'She’s a teacher.', 'What does your dad do?', 'He’s a driver.'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Și despre tine: What do you want to be? Ce vrei să te faci când vei fi mare? Răspunzi: I want to be a vet.', s: { obiecte: [], creta: ['What do you want to be?', 'I want to be a vet.'], cretaY: 130 } },
  { c: 'C', poza: 'bucuros', t: 'I want to be a pilot! Vreau să zbor peste toată lumea!' },
  { c: 'B', q: { text: '🧑‍🌾 What does your grandpa do?', rostit: 'Bunicul lucrează la fermă. What does your grandpa do?', var: ['He’s a farmer.', 'She’s a farmer.', 'He’s a cook.'], corect: 'He’s a farmer.', bine: 'Very good! Bunicul e bărbat, deci He’s, și e fermier.', rau: 'Bunicul lucrează la fermă, deci e fermier, iar pentru el spunem He’s: He’s a farmer.' } },
  { c: 'B', q: { text: 'What do you want to be? înseamnă...', rostit: 'Ce înseamnă What do you want to be?', var: ['Ce vrei să te faci când vei fi mare?', 'Ce meserie are mama ta?', 'Unde lucrezi?'], corect: 'Ce vrei să te faci când vei fi mare?', bine: 'Well done! Răspunzi cu I want to be...', rau: 'What do you want to be? te întreabă ce vrei să te faci când vei fi mare.' } },

  // Vârsta și hobby-urile
  { cap: 6, c: 'B', poza: 'arata', t: 'Ca să afli vârsta, întrebi: How old is your mum? Câți ani are mama ta? She’s thirty-eight. Zecile te ajută: thirty, forty, fifty, sixty, seventy.', s: { obiecte: [], creta: ['How old is your mum?', 'She’s 38 (thirty-eight).', '30 thirty · 40 forty · 50 fifty', '60 sixty · 70 seventy'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Ce îi place cuiva, adică hobby-ul, spui cu likes: He likes football. She likes reading. My grandma likes gardening. Îi place să lucreze în grădină.', s: { obiecte: [ob('fot', '⚽', 'football', 90, 120, 60), ob('cit', '📖', 'reading', 237, 120, 60), ob('gr', '🌷', 'gardening', 386, 120, 60), ob('pes', '🎣', 'fishing', 534, 120, 60)], creta: ['He likes football.', 'She likes reading.'], cretaY: 240 } },
  { c: 'B', q: { text: '👵 65. How old is your grandma?', rostit: 'Bunica are șaizeci și cinci de ani. How old is your grandma?', var: ['She’s sixty-five.', 'She’s fifty-six.', 'She’s sixteen.'], corect: 'She’s sixty-five.', bine: 'Very good! Șaizeci și cinci este sixty-five.', rau: 'Șaizeci este sixty, iar cinci este five: She’s sixty-five.' }, s: { obiecte: [ob('gma', '👵', '65', 312, 150, 120)] } },
  { c: 'B', q: { text: 'My dad likes fishing. Ce înseamnă?', rostit: 'My dad likes fishing. Ce înseamnă?', var: ['Tatălui meu îi place pescuitul.', 'Tata este pescar.', 'Tata gătește pește.'], corect: 'Tatălui meu îi place pescuitul.', bine: 'Yes! likes arată ce îi place cuiva.', rau: 'likes înseamnă îi place. Tatălui meu îi place pescuitul.' }, s: { obiecte: [ob('pes', '🎣', '', 312, 150, 120)] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: în engleză, meseria are mereu înainte un cuvânt mic: a teacher, a cook. Spunem She’s a teacher, nu She’s teacher. La noi spunem doar: este profesoară.', s: { obiecte: [et('bine', 'She’s a teacher. ✔', 312, 100, '#bbf7d0', 30), et('rau', 'She’s teacher.', 312, 200, '#fecaca', 30, { tai: true })] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: când meseria începe cu sunetele a, e, i, o, u, cuvântul mic devine an: an artist. Dar a pilot, a doctor.', s: { obiecte: [et('an', 'an artist', 200, 130, '#bbf7d0', 30), et('a', 'a pilot', 424, 130, '#bfdbfe', 30)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: alegem după persoană. Pentru mama, bunica, mătușa spunem She’s. Pentru tata, bunicul, unchiul spunem He’s.', s: { obiecte: [et('she', 'mum, grandma, aunt → She’s', 312, 100, '#fecdd3', 24), et('he', 'dad, grandpa, uncle → He’s', 312, 200, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: când vorbim despre altcineva, verbul primește S. Eu spun I work, dar despre mama spun She works. La fel: I like, dar He likes.', s: { obiecte: [et('i', 'I work · I like', 200, 110, '#fffbea', 28), et('she', 'She works · He likes', 424, 110, '#bbf7d0', 28)], creta: ['He works on a farm.'], cretaY: 230 } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['My dad is a farmer.', 'My dad is farmer.', 'My dad a farmer.'], corect: 'My dad is a farmer.', bine: 'Very good! Nu ai uitat nimic: My dad is a farmer.', rau: 'Corect este: My dad is a farmer. Nu uităm cuvântul mic dinaintea meseriei.' } },
  { c: 'B', q: { text: '🧑‍🍳 What does your uncle do?', rostit: 'Unchiul e bucătar. What does your uncle do?', var: ['He’s a cook.', 'She’s a cook.', 'He’s cook.'], corect: 'He’s a cook.', bine: 'Well done! Unchiul este bărbat: He’s a cook.', rau: 'Pentru unchi spunem He’s, și nu uităm cuvântul mic dinaintea meseriei: He’s a cook.' } },
  { c: 'B', q: { text: 'My aunt is ... artist.', rostit: 'Completează: My aunt is ... artist.', var: ['an artist', 'a artist'], corect: 'an artist', bine: 'Yes! artist începe cu a, deci an artist.', rau: 'artist începe cu sunetul a, deci spunem an artist.' } },
  { c: 'B', q: { text: 'My grandpa ... on a farm.', rostit: 'Completează: My grandpa... on a farm. Alegi work sau works?', var: ['works', 'work'], corect: 'works', bine: 'Yes! Despre bunic, adică despre el, spunem works, cu S.', rau: 'Vorbim despre bunic, deci verbul primește S: My grandpa works on a farm.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Dan și-a prezentat familia pe o planșă. Ascultă: My mum is a teacher. She’s thirty-eight and she likes reading. My dad is a firefighter. He’s forty and he likes football. My grandma is a cook. She’s sixty-five and she likes gardening.', s: { obiecte: DAN, creta: [] } },
  { c: 'B', q: { text: 'Ce meserie are tatăl lui Dan?', var: ['pompier', 'polițist', 'bucătar'], corect: 'pompier', bine: 'Very good! a firefighter este pompierul.', rau: 'Dan spune: My dad is a firefighter. Adică pompier.' }, s: { obiecte: cu(DAN, 'dad1', { lumina: true }) } },
  { c: 'B', q: { text: 'What does Dan’s grandma like?', rostit: 'What does Dan’s grandma like? Ce îi place bunicii lui Dan?', var: ['grădinăritul', 'cititul', 'fotbalul'], corect: 'grădinăritul', bine: 'Well done! She likes gardening: îi place să lucreze în grădină.', rau: 'Pe planșă scrie: likes gardening. Cititul îi place mamei, iar fotbalul, tatălui.' }, s: { obiecte: cu(DAN, 'gma2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți ani are mama lui Dan?', var: ['treizeci și opt', 'treizeci și trei', 'optzeci și trei'], corect: 'treizeci și opt', bine: 'Yes! thirty-eight: treizeci și opt.', rau: 'Dan spune: She’s thirty-eight. Adică treizeci și opt de ani.' }, s: { obiecte: cu(DAN, 'mum1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum fă un interviu cu un coleg. Pune-i întrebările de pe tablă și notează răspunsurile. Apoi prezintă-ți familia. Dacă cineva din familie nu lucrează acum, e în regulă: poți spune ce îi place.', s: { obiecte: [], creta: ['What does your mum do?', 'Where does she work?', 'How old is your dad?', 'What does he like?'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'My mum is a vet. She works in an animal hospital. My dad is a driver. He likes fishing. I’ve got a sister. She’s six. And I want to be a pilot!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai pus cuvântul mic înaintea meseriilor, ai ales corect între He’s și She’s și ai pus S la works și likes.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['parents · grandparents · aunt · uncle · cousin', 'a doctor, a nurse, a teacher, a driver, a cook, a farmer', 'a police officer, a vet, a firefighter, a shop assistant, an artist', 'What does your mum do? She’s a teacher.', 'She works in a hospital. He works on a farm.', 'How old is he? He’s forty. He likes football.', 'What do you want to be? I want to be a vet.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['job: meserie · works: lucrează', 'a builder: constructor · a pilot: pilot', 'an artist: artistul, pictorul · a shop assistant: vânzătorul', 'likes: îi place · I’ve got: am'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Familia: mum (mother), dad (father), parents (părinții), grandparents (bunicii), aunt (mătușa), uncle (unchiul), cousin (vărul, verișoara).',
    'Meserii: a doctor, a nurse, a teacher, a driver, a cook, a farmer, a police officer, a vet, a firefighter, a shop assistant, a builder, a pilot, an artist.',
    'What does your mum do? – She’s a teacher. What does your dad do? – He’s a driver.',
    'Înaintea meseriei punem a (an înainte de a, e, i, o, u): She’s a nurse. He’s an artist.',
    'Unde lucrează: She works in a hospital. He works on a farm. (despre el, ea: works, cu S)',
    'How old is she? – She’s thirty-eight. Ce îi place: He likes football.',
    'What do you want to be? – I want to be a vet.',
  ],
  cuvinte: [
    { cuvant: 'job', sens: 'meserie' },
    { cuvant: 'parents', sens: 'părinți' },
    { cuvant: 'aunt / uncle', sens: 'mătușă / unchi' },
    { cuvant: 'cousin', sens: 'văr, verișoară' },
    { cuvant: 'firefighter', sens: 'pompier' },
    { cuvant: 'shop assistant', sens: 'vânzător, vânzătoare' },
  ],
  intrebari: [
    { q: 'Cum întrebi în engleză ce meserie are mama cuiva?', r: 'What does your mum do?' },
    { q: 'Completează: My dad is ___ farmer. He ___ on a farm.', r: 'a; works' },
    { q: 'Cum spui: Vreau să fiu medic veterinar?', r: 'I want to be a vet.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înaintea meseriei punem a: She’s a teacher. Pentru femei She’s, pentru bărbați He’s. Despre altcineva: She works, He likes, cu S.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('A nurse înseamnă...', 'Ce înseamnă a nurse?', 'asistentă medicală', ['învățătoare', 'vânzătoare']),
    e('Pompierul se spune...', 'Cum spui în engleză: pompierul?', 'a firefighter', ['a farmer', 'a police officer']),
    e('Uncle înseamnă...', 'Ce înseamnă uncle?', 'unchiul', ['mătușa', 'bunicul'], 'Uncle: unchiul. Aunt: mătușa.'),
    e('A shop assistant lucrează...', 'Unde lucrează a shop assistant?', 'într-un magazin', ['la fermă', 'la spital']),
    // mediu
    e('Cum întrebi ce meserie are mama cuiva?', null, 'What does your mum do?', ['Where is your mum?', 'How old is your mum?']),
    e('👨‍⚕️ What does your grandpa do? Este medic.', 'What does your grandpa do? Bunicul este medic.', 'He’s a doctor.', ['She’s a doctor.', 'He’s doctor.']),
    e('My aunt ... in a school.', 'Completează: My aunt... in a school.', 'works', ['work']),
    e('Bunicii se spune...', 'Cum spui în engleză: bunicii?', 'grandparents', ['parents', 'cousins'], 'Grand + parents: părinții părinților.'),
    e('How old is he? Are patruzeci de ani.', 'How old is he? Are patruzeci de ani.', 'He’s forty.', ['He’s fourteen.', 'She’s forty.'], 'Patruzeci: forty. Paisprezece: fourteen.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'She’s a vet. She works in an animal hospital.', ['She’s vet. She work in an animal hospital.', 'He’s a vet. She works on a farm.'], 'Punem a înaintea meseriei și S la works.'),
    e('Cum spui: Tata lucrează la fermă.', 'Cum spui în engleză: Tata lucrează la fermă.', 'My dad works on a farm.', ['My dad work on a farm.', 'My dad works in a farm.'], 'La fermă spunem on a farm, iar despre tata spunem works, cu S.'),
    e('Cum spui: Sora mea este artistă.', 'Cum spui în engleză: Sora mea este artistă.', 'My sister is an artist.', ['My sister is a artist.', 'My sister is artist.'], 'Artist începe cu a, deci an artist.'),
    e('Cum spui: Vreau să fiu pilot.', 'Cum spui în engleză: Vreau să fiu pilot.', 'I want to be a pilot.', ['I want to be pilot.', 'My dad is a pilot.'], 'I want to be + a + meseria.'),
  ];
}
