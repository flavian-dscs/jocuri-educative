// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: familia și ocupațiile – meseriile (a doctor, a nurse, a teacher,
// a driver, a cook, a farmer, a police officer, a vet, a firefighter, a shop assistant); locul de muncă (She works in a
// hospital. He works on a farm.); What does your mum do? She’s a teacher.; mimăm meseriile (Show me a firefighter!);
// capcanele: a înaintea meseriei (She’s a teacher), He’s pentru bărbați și She’s pentru femei, works cu S pentru el, ea;
// aplicăm: familia lui Dan (meserie, vârstă, hobby), interviul cu un coleg, prezentarea familiei mele. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-familia-ocupatii-complet', baza: 'cl4-engleza-familia-ocupatii', titlu: 'What does your mum do? Familia și meseriile', icon: '👩‍⚕️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-familia-ocupatii'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My mum is a teacher. She’s thirty-eight and she likes reading. My dad is a firefighter. He’s forty and he likes football. My grandma is a cook. She likes gardening', 'My mum is a vet. She works in an animal hospital. My dad is a driver. He likes fishing. My grandpa is a farmer. He works on a farm', 'My mum is a vet. She works in an animal hospital', 'She’s a vet. She works in an animal hospital', 'She works in a hospital. He works on a farm', 'She’s vet. She work in an animal hospital', 'What does your mum do? She’s a teacher', 'What does your dad do? He’s a driver', 'He’s a vet. She works on a farm', 'What does Dan’s grandma like?', 'My grandpa works on a farm', 'What does your grandpa do?', 'Show me a police officer!', 'What does your mum like?', 'What does your uncle do?', 'Where does a nurse work?', 'My dad is a firefighter', 'My grandpa... on a farm', 'She works in a hospital', 'My aunt... in a school', 'My dad works in a farm', 'My dad works on a farm', 'Show me a firefighter!', 'What does your mum do?', 'My dad work on a farm', 'She works in a school', 'He works in a school', 'She likes gardening', 'She works in a shop', 'She works on a farm', 'He works on a farm', 'I work in a school', 'My dad is a farmer', 'She’s thirty-eight', 'Where is your mum?', 'Show me a farmer!', 'a police officer', 'a shop assistant', 'My dad is farmer', 'likes gardening', 'My dad a farmer', 'My mum is a vet', 'She’s a teacher', 'She’s a doctor', 'a firefighter', 'He’s a doctor', 'She’s teacher', 'She’s a cook', 'thirty-eight', 'He’s a cook', 'He’s doctor', 'a teacher', 'He’s cook', 'on a farm', 'Very good', 'Well done', 'a doctor', 'a driver', 'a farmer', 'a nurse', 'a cook', 'a vet', 'Hello', 'She’s', 'works', 'He’s', 'work', 'job', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 26, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const MESERII = [
  ob('doctor', '👨‍⚕️', 'a doctor', 90, 90, 58), ob('nurse', '👩‍⚕️', 'a nurse', 237, 90, 58), ob('teacher', '👩‍🏫', 'a teacher', 386, 90, 58), ob('driver', '🚌', 'a driver', 534, 90, 58),
  ob('cook', '🧑‍🍳', 'a cook', 150, 240, 58), ob('farmer', '🧑‍🌾', 'a farmer', 312, 240, 58), ob('police', '👮', 'a police officer', 474, 240, 58),
];
const NOI = [ob('vet', '🐶', 'a vet', 120, 140, 80), ob('fire', '🧑‍🚒', 'a firefighter', 312, 140, 80), ob('shop', '🛒', 'a shop assistant', 504, 140, 80)];
// familia lui Dan
const DAN = [
  ob('mum', '👩‍🏫', 'mum', 90, 80, 56), et('mum1', 'teacher · 38', 90, 150, '#fffbea', 16), et('mum2', 'likes reading', 90, 190, '#bbf7d0', 16),
  ob('dad', '🧑‍🚒', 'dad', 312, 80, 56), et('dad1', 'firefighter · 40', 312, 150, '#fffbea', 16), et('dad2', 'likes football', 312, 190, '#bbf7d0', 16),
  ob('gma', '👵', 'grandma', 534, 80, 56), et('gma1', 'cook · 65', 534, 150, '#fffbea', 16), et('gma2', 'likes gardening', 534, 190, '#bbf7d0', 16),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre familie și meserii. Aflăm ce lucrează oamenii, unde lucrează și cum ne prezentăm familia, în engleză.', s: { obiecte: [ob('familie', '👨‍👩‍👧‍👦', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Mama mea e medic veterinar și are grijă de animale! Tata e șofer.' },
  { c: 'B', poza: 'arata', t: 'Ce meserii frumoase! Până la sfârșitul lecției vei ști să le spui pe amândouă în engleză și să-i întrebi pe colegi despre familiile lor.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Meseria se spune job. Uite câteva: a doctor, medicul; a nurse, asistenta medicală; a teacher, profesorul sau învățătoarea; a driver, șoferul.', s: { obiecte: MESERII.slice(0, 4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mai departe: a cook, bucătarul; a farmer, fermierul, care lucrează cu animalele și pământul; a police officer, polițistul.', s: { obiecte: MESERII } },
  { c: 'B', poza: 'arata', t: 'Și încă trei: medicul veterinar, care îngrijește animalele, este a vet. Pompierul este a firefighter. Vânzătorul dintr-un magazin este a shop assistant.', s: { obiecte: NOI } },
  { c: 'B', q: { text: '🐶 Medicul veterinar se spune...', rostit: 'Cum spui în engleză: medicul veterinar?', var: ['a vet', 'a doctor', 'a farmer'], corect: 'a vet', bine: 'Very good! Medicul care îngrijește animalele este a vet.', rau: 'Medicul pentru animale este a vet. a doctor îngrijește oamenii.' }, s: { obiecte: [ob('vet', '🐶', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Întrebarea despre meserie este: What does your mum do? Ce meserie are mama ta? Răspunsul: She’s a teacher. Despre tata: What does your dad do? He’s a driver.', s: { obiecte: [], creta: ['What does your mum do?', 'She’s a teacher.', 'What does your dad do?', 'He’s a driver.'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Putem spune și unde lucrează cineva. She works in a hospital. Lucrează la spital. He works in a school. He works on a farm. La fermă spunem on a farm.', s: { obiecte: [ob('spital', '🏥', 'in a hospital', 120, 120, 80), ob('scoala', '🏫', 'in a school', 312, 120, 80), ob('ferma', '🚜', 'on a farm', 504, 120, 80)], creta: [] } },
  { c: 'B', q: { text: 'A firefighter...', rostit: 'Ce face a firefighter?', var: ['stinge incendiile', 'gătește la restaurant', 'îngrijește animalele'], corect: 'stinge incendiile', bine: 'Well done! a firefighter este pompierul.', rau: 'a firefighter este pompierul, care stinge incendiile. Cine îngrijește animalele este a vet.' }, s: { obiecte: [ob('fire', '🧑‍🚒', '', 312, 150, 130)] } },
  { c: 'B', q: { text: '🏥 Where does a nurse work?', rostit: 'Where does a nurse work?', var: ['She works in a hospital.', 'She works on a farm.', 'She works in a shop.'], corect: 'She works in a hospital.', bine: 'Very good! Asistenta lucrează la spital.', rau: 'Asistenta medicală lucrează la spital: She works in a hospital.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să mimăm! Eu spun o meserie, tu faci gestul. Show me a firefighter! Ții furtunul cu apă. Show me a farmer! Mulgi vaca. Show me a police officer! Oprești mașinile cu mâna.', s: { obiecte: [ob('fire', '🧑‍🚒', 'a firefighter', 130, 140, 80), ob('farmer', '🧑‍🌾', 'a farmer', 312, 140, 80), ob('police', '👮', 'a police officer', 494, 140, 80)] } },
  { c: 'B', q: { text: 'Colegul mimează: pune prețul pe produse și dă bonul. Cine este?', var: ['a shop assistant', 'a teacher', 'a cook'], corect: 'a shop assistant', bine: 'Yes! Vânzătorul lucrează în magazin: a shop assistant.', rau: 'Cine lucrează în magazin și dă bonul este vânzătorul: a shop assistant.' }, s: { obiecte: [ob('shop', '🛒', '', 312, 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'Acum tu întrebi, {nume}. Eu sunt Mia, colega ta. Întreabă-mă despre mama mea.', s: { obiecte: [ob('mia', '👧', 'Mia', 312, 150, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'What does your mum do?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine întrebat! My mum is a vet. She works in an animal hospital.' },
  { c: 'B', q: { text: 'Ce meserie are mama Miei?', var: ['medic veterinar', 'asistentă medicală', 'fermier'], corect: 'medic veterinar', bine: 'Well done! a vet este medicul veterinar.', rau: 'Mia spune: My mum is a vet. a vet este medicul veterinar.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: în engleză, meseria are mereu înainte un cuvânt mic: a teacher, a cook. Spunem She’s a teacher, nu She’s teacher. La noi spunem doar: este profesoară.', s: { obiecte: [et('bine', 'She’s a teacher. ✔', 312, 100, '#bbf7d0', 30), et('rau', 'She’s teacher.', 312, 200, '#fecaca', 30, { tai: true })] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['My dad is a farmer.', 'My dad is farmer.', 'My dad a farmer.'], corect: 'My dad is a farmer.', bine: 'Very good! Nu ai uitat nimic: My dad is a farmer.', rau: 'Corect este: My dad is a farmer. Nu uităm cuvântul mic dinaintea meseriei.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: alegem după persoană. Pentru mama, bunica, mătușa spunem She’s. Pentru tata, bunicul, unchiul spunem He’s.', s: { obiecte: [et('she', 'mum, grandma, aunt → She’s', 312, 100, '#fecdd3', 24), et('he', 'dad, grandpa, uncle → He’s', 312, 200, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: '🧑‍🍳 What does your uncle do?', rostit: 'Unchiul e bucătar. What does your uncle do?', var: ['He’s a cook.', 'She’s a cook.', 'He’s cook.'], corect: 'He’s a cook.', bine: 'Well done! Unchiul este bărbat: He’s a cook.', rau: 'Pentru unchi spunem He’s, și nu uităm cuvântul mic dinaintea meseriei: He’s a cook.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: când vorbim despre altcineva, verbul primește S. Eu spun I work in a school, dar despre mama spun She works in a school.', s: { obiecte: [et('i', 'I work', 200, 110, '#fffbea', 32), et('she', 'She works', 424, 110, '#bbf7d0', 32)], creta: ['He works on a farm.'], cretaY: 230 } },
  { c: 'B', q: { text: 'My grandpa ... on a farm.', rostit: 'Completează: My grandpa... on a farm. Alegi work sau works?', var: ['works', 'work'], corect: 'works', bine: 'Yes! Despre bunic, adică despre el, spunem works, cu S.', rau: 'Vorbim despre bunic, deci verbul primește S: My grandpa works on a farm.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Dan și-a prezentat familia pe o planșă. Ascultă: My mum is a teacher. She’s thirty-eight and she likes reading. My dad is a firefighter. He’s forty and he likes football. My grandma is a cook. She likes gardening.', s: { obiecte: DAN, creta: [] } },
  { c: 'B', q: { text: 'Ce meserie are tatăl lui Dan?', var: ['pompier', 'polițist', 'bucătar'], corect: 'pompier', bine: 'Very good! a firefighter este pompierul.', rau: 'Dan spune: My dad is a firefighter. Adică pompier.' }, s: { obiecte: cu(DAN, 'dad1', { lumina: true }) } },
  { c: 'B', q: { text: 'What does Dan’s grandma like?', rostit: 'What does Dan’s grandma like? Ce îi place bunicii lui Dan?', var: ['grădinăritul', 'cititul', 'fotbalul'], corect: 'grădinăritul', bine: 'Well done! She likes gardening: îi place să lucreze în grădină.', rau: 'Pe planșă scrie: likes gardening. Cititul îi place mamei, iar fotbalul, tatălui.' }, s: { obiecte: cu(DAN, 'gma2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți ani are mama lui Dan?', var: ['treizeci și opt', 'treizeci și trei', 'optzeci și trei'], corect: 'treizeci și opt', bine: 'Yes! thirty-eight: treizeci și opt.', rau: 'Dan spune: She’s thirty-eight. Adică treizeci și opt de ani.' }, s: { obiecte: cu(DAN, 'mum1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum fă un interviu cu un coleg. Pune-i întrebările de pe tablă și notează răspunsurile.', s: { obiecte: [], creta: ['What does your mum do?', 'What does your dad do?', 'Where does she work?', 'What does he like?'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Apoi prezintă-ți familia ta, după model. Dacă cineva din familie nu lucrează acum, e în regulă: poți spune ce îi place.', s: { obiecte: [], creta: ['My mum is a ___.', 'She works in a ___.', 'My dad is a ___.', 'He likes ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'My mum is a vet. She works in an animal hospital. My dad is a driver. He likes fishing. My grandpa is a farmer. He works on a farm.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Nu ai uitat cuvântul mic dinaintea meseriilor, ai ales corect între He’s și She’s și ai pus S la works.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre meserii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ What does your mum do?', randuri: ['a doctor, a nurse, a teacher, a driver, a cook, a farmer', 'a police officer, a vet, a firefighter, a shop assistant', 'What does your mum do? She’s a teacher.', 'She works in a hospital. He works on a farm.', 'Meseria are un cuvânt mic înainte: He’s a cook.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înaintea meseriei punem a: She’s a teacher. Pentru femei She’s, pentru bărbați He’s. Despre altcineva: She works, He works, cu S.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('A nurse înseamnă...', 'Ce înseamnă a nurse?', 'asistentă medicală', ['învățătoare', 'vânzătoare']),
    b('Pompierul se spune...', 'Cum spui în engleză: pompierul?', 'a firefighter', ['a farmer', 'a police officer']),
    b('A shop assistant lucrează...', 'Unde lucrează a shop assistant?', 'într-un magazin', ['la fermă', 'la spital']),
    // mediu
    e('Cum întrebi ce meserie are mama cuiva?', null, 'What does your mum do?', ['Where is your mum?', 'What does your mum like?']),
    e('👨‍⚕️ What does your grandpa do? Este medic.', 'What does your grandpa do? Bunicul este medic.', 'He’s a doctor.', ['She’s a doctor.', 'He’s doctor.']),
    e('My aunt ... in a school.', 'Completează: My aunt... in a school.', 'works', ['work']),
    // de gândire
    e('Care propoziție e corectă?', null, 'She’s a vet. She works in an animal hospital.', ['She’s vet. She work in an animal hospital.', 'He’s a vet. She works on a farm.'], 'Punem a înaintea meseriei și S la works.'),
    e('Cum spui: Tata lucrează la fermă.', 'Cum spui în engleză: Tata lucrează la fermă.', 'My dad works on a farm.', ['My dad work on a farm.', 'My dad works in a farm.'], 'La fermă spunem on a farm, iar despre tata spunem works, cu S.'),
  ];
}
