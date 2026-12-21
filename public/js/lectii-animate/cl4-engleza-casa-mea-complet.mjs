// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: casa mea – a house, a flat; camerele (kitchen, living room,
// bedroom, bathroom), the hall, the garden; upstairs și downstairs; There is a garden. There are two bedrooms.;
// How many rooms are there?; ce facem în fiecare cameră (We cook in the kitchen.); Where’s Ben? He’s in the garden.;
// capcanele: There is sau There are, pluralul cu S (two rooms), in the kitchen (nu uităm the); aplicăm: casa Anei,
// planul casei mele și prezentarea ei. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-casa-mea-complet', baza: 'cl4-engleza-casa-mea', titlu: 'My house: camerele casei', icon: '🏠', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-casa-mea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My name is Ana. I live in a flat. There are four rooms: a kitchen, a living room, a bathroom and a bedroom. My bedroom is small and yellow. I love my flat!', 'I live in a house. There are five rooms: a kitchen, a living room, two bedrooms and a bathroom. There is a garden, too. My favourite room is the kitchen!', 'We cook in the kitchen. We sleep in the bedroom. We watch TV in the living room', 'The bedroom is upstairs. The kitchen is downstairs', 'How many rooms are there? There are five rooms', 'I live in a flat. My grandma lives in a house', 'There is a garden. There are two bedrooms', 'Where’s Ben? He’s in the garden', 'My bedroom is small and yellow', 'How many rooms are there?', 'The kitchen is downstairs', 'She’s in the living room', 'The bathroom is upstairs', 'The garden is downstairs', 'There are three bedrooms', 'The kitchen is upstairs', 'There are three bedroom', 'There are two bathrooms', 'There is three bedrooms', 'We sleep in the bedroom', 'We sleep in the kitchen', 'There are two bathroom', 'There are two bedrooms', 'There is two bathrooms', 'We cook in the bedroom', 'We cook in the kitchen', 'She’s the living room', 'There are three rooms', 'There is a big garden', 'There is two bedrooms', 'She’s in living room', 'She’s in the kitchen', 'There are five rooms', 'There are four rooms', 'He’s in the kitchen', 'She’s in the garden', 'There is a bathroom', 'There is five rooms', 'He’s in the garden', 'There is a kitchen', 'There is a garden', 'I live in a flat', 'the living room', 'We sleep in the', 'in the kitchen', 'three bedrooms', 'in the garden', 'the bathroom', 'Where’s Ben?', 'Where’s mum?', 'living room', 'one bedroom', 'the bedroom', 'the kitchen', 'downstairs', 'in kitchen', 'the garden', 'There are', 'two rooms', 'Very good', 'Well done', 'bathroom', 'My house', 'one room', 'the hall', 'There is', 'upstairs', 'a house', 'bedroom', 'kitchen', 'a flat', 'garden', 'in the', 'yellow', 'Hello', 'She’s', 'sleep', 'small', 'Bath', 'four', 'hall', 'Bed', 'the', 'Yes', 'in'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 22, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// casa cu etaj: sus dormitoarele și baia, jos bucătăria și sufrageria
const ETAJ = [
  et('sus', 'upstairs', 80, 90, '#bfdbfe', 20), ob('dorm', '🛏️', 'bedroom', 250, 90, 54), ob('baie', '🛁', 'bathroom', 420, 90, 54),
  et('jos', 'downstairs', 80, 220, '#fde68a', 20), ob('buc', '🍳', 'kitchen', 250, 220, 54), ob('suf', '🛋️', 'living room', 420, 220, 54),
];
// casa familiei Brown: cinci camere și grădina
const BROWN = [
  et('titlu', 'The Browns’ house', 312, 34, '#fde68a', 22),
  ob('d1', '🛏️', 'bedroom', 110, 120, 50), ob('d2', '🛏️', 'bedroom', 250, 120, 50), ob('ba', '🛁', 'bathroom', 390, 120, 50),
  ob('bu', '🍳', 'kitchen', 110, 240, 50), ob('su', '🛋️', 'living room', 250, 240, 50), ob('gr', '🌳', 'garden', 520, 180, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre casă. Învățăm camerele, spunem câte sunt și unde se află fiecare. La sfârșit îți prezinți casa ta, în engleză.', s: { obiecte: [ob('casa', '🏠', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu locuiesc la bloc, iar bunica mea are o casă cu grădină, la țară.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Apartamentul de la bloc se spune a flat, iar casa se spune a house. Tu poți spune: I live in a flat. My grandma lives in a house.', s: { obiecte: [ob('bloc', '🏢', 'a flat', 200, 120, 100), ob('casa', '🏡', 'a house', 424, 120, 100)], creta: ['I live in a flat.', 'My grandma lives in a house.'], cretaY: 240 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Bucătăria, unde gătim, este the kitchen. Sufrageria, unde stăm toți împreună, este the living room.', s: { obiecte: [ob('buc', '🍳', 'the kitchen', 200, 140, 110), ob('suf', '🛋️', 'the living room', 424, 140, 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Două camere au nume ușor de ghicit. Bed înseamnă pat, deci camera cu pat este the bedroom, dormitorul. Bath înseamnă cadă, deci camera cu cadă este the bathroom, baia.', s: { obiecte: [ob('dorm', '🛏️', 'the bedroom', 200, 110, 100), ob('baie', '🛁', 'the bathroom', 424, 110, 100)], creta: ['bed + room = bedroom', 'bath + room = bathroom'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Holul de la intrare este the hall. Grădina este the garden. Ea nu este o cameră, e afară, dar ține de casă.', s: { obiecte: [ob('hol', '🚪', 'the hall', 200, 140, 100), ob('gradina', '🌳', 'the garden', 424, 140, 100)], creta: [] } },
  { c: 'B', q: { text: '🌳 Grădina se spune...', rostit: 'Cum spui în engleză: grădina?', var: ['the garden', 'the hall', 'the kitchen'], corect: 'the garden', bine: 'Very good! Grădina este the garden.', rau: 'Grădina este the garden. the hall este holul, iar the kitchen este bucătăria.' }, s: { obiecte: [ob('gradina', '🌳', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unele case au etaj. Sus se spune upstairs, iar jos se spune downstairs. În casa de pe tablă, The bedroom is upstairs. The kitchen is downstairs.', s: { obiecte: ETAJ, creta: [] } },
  { c: 'B', q: { text: 'Unde este baia, în casa de pe tablă?', var: ['upstairs', 'downstairs'], corect: 'upstairs', bine: 'Well done! Baia este sus, lângă dormitor: The bathroom is upstairs.', rau: 'Baia este pe rândul de sus, deci upstairs. Jos, downstairs, sunt bucătăria și sufrageria.' }, s: { obiecte: cu(ETAJ, 'baie', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru un singur lucru spunem There is: There is a garden. Pentru mai multe spunem There are: There are two bedrooms.', s: { obiecte: [ob('gradina', '🌳', '', 150, 110, 80), ob('d1', '🛏️', '', 400, 110, 70), ob('d2', '🛏️', '', 490, 110, 70)], creta: ['There is a garden.', 'There are two bedrooms.'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Ca să afli câte camere are o casă, întrebi: How many rooms are there? Câte camere sunt? Răspunsul: There are five rooms.', s: { obiecte: [], creta: ['How many rooms are there?', 'There are five rooms.'], cretaY: 130 } },
  { c: 'B', q: { text: 'There ... a big garden.', rostit: 'Este o grădină mare. Alegi There is sau There are?', var: ['There is', 'There are'], corect: 'There is', bine: 'Yes! O singură grădină, deci There is a big garden.', rau: 'Grădina este una singură, deci spunem There is a big garden.' }, s: { obiecte: [ob('gradina', '🌳', '', 312, 150, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Spunem și ce facem în fiecare cameră: We cook in the kitchen. We sleep in the bedroom. We watch TV in the living room.', s: { obiecte: [ob('buc', '🍳', 'cook', 120, 100, 70), ob('dorm', '🛏️', 'sleep', 312, 100, 70), ob('tv', '📺', 'watch TV', 504, 100, 70)], creta: ['We cook in the kitchen.', 'We sleep in the bedroom.', 'We watch TV in the living room.'], cretaY: 190 } },
  { c: 'B', q: { text: 'We sleep in the...', rostit: 'Completează: We sleep in the...', var: ['bedroom', 'kitchen', 'garden'], corect: 'bedroom', bine: 'Very good! Dormim în dormitor: We sleep in the bedroom.', rau: 'sleep înseamnă a dormi, iar dormim în dormitor: We sleep in the bedroom.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu ești ghidul, {nume}. Pe tablă este casa familiei Brown. Spune-mi câte dormitoare sunt.', s: { obiecte: BROWN, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'There is two bedrooms.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Dormitoarele sunt două, deci mai multe: There are two bedrooms. Iar There is merge cu un singur lucru: There is a bathroom.', s: { obiecte: cu(BROWN, ['d1', 'd2'], { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'How many rooms are there? (grădina nu e cameră)', rostit: 'How many rooms are there? Ține minte, grădina nu este o cameră.', var: ['There are five rooms.', 'There is five rooms.', 'There are four rooms.'], corect: 'There are five rooms.', bine: 'Well done! Două dormitoare, baia, bucătăria și sufrageria: cinci camere.', rau: 'Numărăm: două dormitoare, baia, bucătăria și sufrageria fac cinci camere. Mai multe camere: There are five rooms.' }, s: { obiecte: BROWN } },
  { c: 'B', poza: 'arata', t: 'Mama lui Ben gătește, iar Ben se joacă afară. Întreb: Where’s Ben? Răspunsul: He’s in the garden.', s: { obiecte: [...BROWN, ob('ben', '👦', 'Ben', 520, 290, 44), ob('mum', '👩‍🍳', 'mum', 170, 290, 44)], creta: [] } },
  { c: 'B', q: { text: 'Where’s mum?', rostit: 'Where’s mum? Uită-te pe tablă.', var: ['She’s in the kitchen.', 'He’s in the kitchen.', 'She’s in the garden.'], corect: 'She’s in the kitchen.', bine: 'Very good! Mama gătește în bucătărie. Pentru o femeie spunem She’s.', rau: 'Mama este în bucătărie, iar pentru mama spunem She’s: She’s in the kitchen.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: There is sau There are. Înainte să vorbești, numără! Un lucru: There is a kitchen. Mai multe: There are three bedrooms.', s: { obiecte: [et('is', 'There is + 1', 170, 90, '#bfdbfe', 28), et('are', 'There are + 2, 3, 4...', 450, 90, '#fde68a', 28)], creta: ['There is a kitchen.', 'There are three bedrooms.'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când sunt mai multe camere, punem S la sfârșit. one room, dar two rooms. one bedroom, dar three bedrooms.', s: { obiecte: [et('r1', 'one room', 170, 100, '#fffbea', 28), et('r2', 'two rooms', 450, 100, '#bbf7d0', 28)], creta: ['one bedroom → three bedrooms'], cretaY: 220 } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['There are three bedrooms.', 'There are three bedroom.', 'There is three bedrooms.'], corect: 'There are three bedrooms.', bine: 'Yes! Mai multe dormitoare: There are și S la sfârșit.', rau: 'Dormitoarele sunt trei, deci There are, iar cuvântul primește S: three bedrooms.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: când spunem unde e cineva, nu uităm cuvântul the. Spunem in the kitchen, in the garden. Nu spunem doar in kitchen.', s: { obiecte: [et('bine', 'in the kitchen ✔', 312, 100, '#bbf7d0', 28), et('rau', 'in kitchen', 312, 200, '#fecaca', 28, { tai: true })], creta: [] } },
  { c: 'B', q: { text: 'Mama e în sufragerie.', rostit: 'Mama e în sufragerie. Cum spui în engleză?', var: ['She’s in the living room.', 'She’s in living room.', 'She’s the living room.'], corect: 'She’s in the living room.', bine: 'Well done! Nu ai uitat nici in, nici the.', rau: 'Spunem in the înainte de cameră: She’s in the living room.' }, s: { obiecte: [ob('suf', '🛋️', '', 312, 150, 120)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ana i-a scris unei prietene din Anglia despre locuința ei. Ascultă: My name is Ana. I live in a flat. There are four rooms: a kitchen, a living room, a bathroom and a bedroom. My bedroom is small and yellow. I love my flat!', s: { obiecte: [ob('ana', '👧', 'Ana', 575, 40, 44)], creta: ['My name is Ana. I live in a flat.', 'There are four rooms: a kitchen,', 'a living room, a bathroom', 'and a bedroom. My bedroom', 'is small and yellow. I love my flat!'], cretaY: 70 } },
  { c: 'B', q: { text: 'Unde locuiește Ana?', var: ['la bloc, într-un apartament', 'într-o casă cu grădină'], corect: 'la bloc, într-un apartament', bine: 'Very good! Ana scrie: I live in a flat.', rau: 'Ana scrie: I live in a flat. a flat este un apartament la bloc.' } },
  { c: 'B', q: { text: 'Câte camere are apartamentul Anei?', var: ['patru', 'trei', 'cinci'], corect: 'patru', bine: 'Yes! There are four rooms.', rau: 'Ana scrie: There are four rooms. four înseamnă patru.' } },
  { c: 'B', q: { text: 'Cum este dormitorul Anei?', var: ['mic și galben', 'mare și galben', 'mic și albastru'], corect: 'mic și galben', bine: 'Well done! small înseamnă mic, iar yellow înseamnă galben.', rau: 'Ana scrie: My bedroom is small and yellow. Adică mic și galben.' } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău. Desenează pe o foaie planul casei tale: câte un pătrat pentru fiecare cameră. Scrie în fiecare pătrat numele camerei, în engleză.', s: { obiecte: [et('p1', 'kitchen', 160, 110, '#fffbea', 24), et('p2', 'bedroom', 460, 110, '#fffbea', 24), et('p3', 'bathroom', 160, 230, '#fffbea', 24), et('p4', 'living room', 460, 230, '#fffbea', 24)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Apoi prezintă-ți casa după planul de pe tablă. Completezi spațiile cu cuvintele tale.', s: { obiecte: [], creta: ['I live in a ___.', 'There are ___ rooms:', '___, ___ and ___.', 'My favourite room is the ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'I live in a house. There are five rooms: a kitchen, a living room, two bedrooms and a bathroom. There is a garden, too. My favourite room is the kitchen!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus câte camere sunt, le-ai numit pe toate și ai spus care îți place cel mai mult. Seara, poți să le arăți și părinților planul tău.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre casă. Cu aceste propoziții îți poți prezenta casa oricui, în engleză!', s: { obiecte: [], creta: [], card: { titlu: '⭐ My house', randuri: ['a house · a flat · upstairs · downstairs', 'kitchen, living room, bedroom, bathroom, hall, garden', 'There is a garden. There are two bedrooms.', 'How many rooms are there? There are five rooms.', 'Where’s Ben? He’s in the garden.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'There is pentru un lucru, There are pentru mai multe. Mai multe camere primesc S: two rooms. Unde e cineva: in the kitchen, in the garden.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Garden înseamnă...', 'Ce înseamnă garden?', 'grădina', ['holul', 'sufrageria'], 'Garden este grădina, afară, lângă casă.'),
    b('Upstairs înseamnă...', 'Ce înseamnă upstairs?', 'sus, la etaj', ['jos, la parter', 'afară'], 'Upstairs: sus. Downstairs: jos.'),
    b('Baia se spune...', 'Cum spui în engleză: baia?', 'bathroom', ['bedroom', 'hall'], 'Bath înseamnă cadă: camera cu cadă este bathroom.'),
    // mediu
    e('There ... a hall.', 'Este un hol. Alegi There is sau There are?', 'There is', ['There are']),
    e('Unde gătim?', null, 'We cook in the kitchen.', ['We cook in the bedroom.', 'We sleep in the kitchen.'], 'Cook înseamnă a găti. Gătim în bucătărie, kitchen.'),
    e('Bucătăria este jos.', 'Bucătăria este jos, la parter. Cum spui în engleză?', 'The kitchen is downstairs.', ['The kitchen is upstairs.', 'The garden is downstairs.'], 'Downstairs înseamnă jos.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'There are two bathrooms.', ['There are two bathroom.', 'There is two bathrooms.']),
    e('🏠 3 dormitoare, o baie, o bucătărie. How many rooms are there?', 'Casa are trei dormitoare, o baie și o bucătărie. How many rooms are there?', 'There are five rooms.', ['There are three rooms.', 'There is five rooms.'], 'Trei dormitoare, o baie și o bucătărie fac cinci camere. Mai multe: There are.'),
  ];
}
