// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: completăm un formular – first name, surname, age, date of
// birth, address, class, hobbies, favourite animal; formularul de bibliotecă și fișa clubului de desen; ordinea zi – lună –
// an; capcanele: first name / surname, age / date of birth, majusculele (capital letters), formularul cerut de un
// necunoscut pe internet; aplicăm: găsim greșelile dintr-un formular și completăm fișa animalului preferat. Toate
// persoanele și adresele sunt inventate. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-formularul-complet', baza: 'cl4-engleza-formularul', titlu: 'Fill in the form: completăm un formular', icon: '📝', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-formularul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hi! I’m Leo Brown. I’m nine. My birthday is on the first of June. I love swimming and music', 'My favourite animal: the dolphin. Colour: grey. It eats fish. It lives in the sea', 'First name: Leo. Surname: Brown. Age: nine. Hobbies: swimming, music', 'First name: Maria. Surname: Popescu', 'Please write in capital letters', 'eight Rose Street, Sunnytown', 'First name, Address, School', 'I love swimming and music', 'What’s your first name?', 'Age: the first of June', 'What are your hobbies?', 'When is your birthday?', 'What’s your address?', 'What’s your surname?', 'My favourite animal', 'the first of June', 'Fill in the form', 'How old are you?', 'reading, drawing', 'capital letters', 'swimming, music', 'It eats bamboo', 'Surname: Brown', 'Date of birth', 'first name', 'First name', 'Age: nine', 'Leo Brown', 'Sunnytown', 'Very good', 'Well done', 'Art Club', 'It’s Ana', 'It’s Pop', 'Address', 'Hobbies', 'I’m ten', 'It eats', 'surname', 'Surname', 'a form', 'Brown', 'Class', 'Hello', 'June', 'nine', 'Age', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const R = (k, w, y, bg = '#fffbea') => et(k, w, 312, y, bg, 22);
// formularul Anei (persoană și adresă inventate)
const FORMULAR = [
  et('antet', '📚 SUNNYTOWN LIBRARY', 312, 30, '#bfdbfe', 26),
  R('f1', 'First name: Ana', 85), R('f2', 'Surname: Pop', 135), R('f3', 'Age: 10', 185),
  R('f4', 'Date of birth: 5 March 2016', 235), R('f5', 'Address: 8 Rose Street, Sunnytown', 285), R('f6', 'Hobbies: reading, drawing', 335),
];
// fișa clubului de desen, cu greșeli
const CLUB = [
  et('antet', '🎨 ART CLUB', 312, 30, '#fecdd3', 26),
  R('c1', 'First name: Popescu', 90, '#fde68a'), R('c2', 'Surname: Maria', 145, '#fde68a'),
  R('c3', 'Age: 12 May 2016', 200, '#fde68a'), R('c4', 'Class: 4B', 255), R('c5', 'Hobbies: painting, music', 310),
];
// fișa animalului preferat
const ANIMAL = [
  ob('ursul', '🐼', '', 90, 60, 60), et('antet', 'MY FAVOURITE ANIMAL', 360, 60, '#bbf7d0', 26),
  R('a1', 'Name: panda', 140), R('a2', 'Colour: black and white', 195), R('a3', 'It eats: bamboo', 250), R('a4', 'It lives in: China', 305),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre formulare. Învățăm ce cere fiecare rând, evităm capcanele și completăm singuri două fișe.', s: { obiecte: [ob('foaie', '📝', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Pe formularele în engleză nu înțeleg niciodată ce trebuie să scriu!' },
  { c: 'B', poza: 'arata', t: 'Nicio grijă! Un formular, a form, are mereu aceleași rânduri. După lecția de azi le vei recunoaște imediat.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite formularul Anei pentru biblioteca din Sunnytown. Ana și orașul ei sunt inventate. Fiecare rând ascunde o întrebare.', s: { obiecte: FORMULAR } },
  { c: 'B', poza: 'arata', t: 'First name este prenumele: Ana. Surname este numele de familie: Pop. Întrebările ascunse sunt: What’s your first name? și What’s your surname?', s: { obiecte: cu(FORMULAR, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Age este vârsta. Întrebarea ascunsă: How old are you? Ana răspunde: I’m ten. Pe formular scrie doar numărul.', s: { obiecte: cu(FORMULAR, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Date of birth este data nașterii. Întrebarea: When is your birthday? Ana s-a născut pe cinci martie, două mii șaisprezece. Ordinea este ziua, luna, anul, ca la noi.', s: { obiecte: cu(FORMULAR, 'f4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Address este adresa. Întrebarea: What’s your address? Adresa Anei este inventată: eight Rose Street, Sunnytown. Numărul stă înaintea străzii.', s: { obiecte: cu(FORMULAR, 'f5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Hobbies sunt pasiunile. Întrebarea: What are your hobbies? Ana scrie: reading, drawing, adică cititul și desenul.', s: { obiecte: cu(FORMULAR, 'f6', { lumina: true }) } },
  { c: 'B', poza: 'gandeste', t: 'Ana a completat formularul la bibliotecă, împreună cu mama ei. Așa facem mereu: adresa adevărată o scriem doar cu părinții sau cu învățătoarea, nu pentru necunoscuți și nu pe internet.', s: { obiecte: [ob('biblio', '📚', '', 200, 140, 110), ob('mama', '👩‍👧', 'cu mama', 424, 140, 100)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', q: { text: 'What’s your surname? Ana răspunde...', rostit: 'What’s your surname? Ce răspunde Ana?', var: ['It’s Pop.', 'It’s Ana.', 'I’m ten.'], corect: 'It’s Pop.', bine: 'Very good! Numele ei de familie este Pop.', rau: 'Surname este numele de familie: Pop. Ana este prenumele.' }, s: { obiecte: cu(FORMULAR, 'f2', { lumina: true }) } },
  { c: 'B', q: { text: 'How old are you? → rândul...', rostit: 'Întrebarea How old are you? se potrivește cu rândul...', var: ['Age', 'Address', 'Surname'], corect: 'Age', bine: 'Well done! Age este vârsta.', rau: 'How old are you? întreabă câți ani ai. Rândul este Age.' }, s: { obiecte: FORMULAR } },
  { c: 'B', q: { text: 'Ce scrie Ana la Date of birth?', rostit: 'Ce scrie Ana la Date of birth?', var: ['ziua, luna și anul nașterii', 'vârsta ei', 'ziua de azi'], corect: 'ziua, luna și anul nașterii', bine: 'Yes! Cinci martie, două mii șaisprezece.', rau: 'Date of birth este data nașterii: ziua, luna și anul.' } },
  { c: 'B', poza: 'arata', t: 'Acum îl ascultăm pe Leo, un băiat inventat, și completăm pentru el. Hi! I’m Leo Brown. I’m nine. My birthday is on the first of June. I love swimming and music.', s: { obiecte: [ob('leo', '👦', 'Leo', 312, 60, 60)], creta: ['First name: ___', 'Surname: ___', 'Age: ___', 'Hobbies: ___'], cretaY: 140 } },
  { c: 'B', q: { text: 'Surname: ___', rostit: 'Ce scrii la Surname pentru Leo?', var: ['Brown', 'Leo', 'June'], corect: 'Brown', bine: 'Very good! Numele de familie este Brown.', rau: 'El este Leo Brown. Prenumele este Leo, iar numele de familie, Brown.' } },
  { c: 'B', q: { text: 'Hobbies: ___', rostit: 'Ce scrii la Hobbies pentru Leo?', var: ['swimming, music', 'nine', 'the first of June'], corect: 'swimming, music', bine: 'Well done! Leo spune: I love swimming and music.', rau: 'Pasiunile lui sunt înotul și muzica: swimming, music.' } },
  { c: 'C', poza: 'bucuros', t: 'First name: Leo. Surname: Brown. Age: nine. Hobbies: swimming, music. Am reușit!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'gandeste', t: 'Prima capcană: la școală, în catalog, scriem întâi numele de familie: Pop Ana. Pe formularul în engleză, la First name scriem prenumele, nu numele de familie!', s: { obiecte: [et('ro', 'Catalog: Pop Ana', 312, 110, '#fde68a', 26), et('en', 'First name: Ana · Surname: Pop', 312, 210, '#bbf7d0', 26)], creta: [] } },
  { c: 'B', q: { text: 'Elena Dinu: ce scrii la First name?', rostit: 'Fata se numește Elena Dinu. Ce scrie la First name?', var: ['Elena', 'Dinu', 'Dinu Elena'], corect: 'Elena', bine: 'Very good! Elena este prenumele: first name.', rau: 'First name este prenumele: Elena. Dinu este numele de familie, surname.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: Age și Date of birth sunt diferite. Age este un singur număr: câți ani ai. Date of birth are ziua, luna și anul.', s: { obiecte: [et('v', 'Age: 10', 200, 150, '#bbf7d0', 28), et('d', 'Date of birth: 5 March 2016', 430, 150, '#bfdbfe', 22)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: uneori formularul cere capital letters, adică litere mari de tipar. Atunci Ana scrie A, N, A, cu litere mari: ANA POP.', s: { obiecte: [et('m', 'Please write in CAPITAL LETTERS', 312, 100, '#fecdd3', 24), et('n', 'ANA POP', 312, 200, '#fffbea', 34)] } },
  { c: 'B', q: { text: 'Formularul spune: Please write in capital letters. Cum scrii?', rostit: 'Formularul spune: Please write in capital letters. Cum scrii numele?', var: ['ANA POP', 'ana pop', 'Ana Pop'], corect: 'ANA POP', bine: 'Well done! capital letters sunt literele mari de tipar.', rau: 'capital letters înseamnă litere mari de tipar: ANA POP.' } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană, cea mai importantă: un site sau un joc te roagă să completezi un formular cu adresa, școala sau telefonul. Asta nu se face fără părinți!', s: { obiecte: [ob('net', '🌐', 'online', 200, 140, 100), ob('stop', '✋', 'stop!', 424, 140, 100)], creta: [] } },
  { c: 'B', q: { text: 'Un joc online îți dă un formular: First name, Address, School. Ce faci?', rostit: 'Un joc online îți dă un formular: First name, Address, School. Ce faci?', var: ['Nu îl completez și îi chem pe părinți.', 'Îl completez repede, ca să joc.', 'Scriu doar adresa și școala.'], corect: 'Nu îl completez și îi chem pe părinți.', bine: 'Foarte bine! Datele tale nu se scriu pe internet fără părinți.', rau: 'Adresa, școala sau telefonul nu se scriu pe internet. Nu completezi nimic și îi chemi pe părinți.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Maria vrea să intre în clubul de desen, Art Club. Fișa ei are greșeli! Rândurile galbene sunt greșite. Hai să le găsim.', s: { obiecte: CLUB } },
  { c: 'B', q: { text: 'Ce e greșit la First name și Surname?', rostit: 'Ce e greșit la First name și Surname?', var: ['Sunt inversate: prenumele este Maria.', 'Nimic, sunt bune.', 'Trebuia scrisă vârsta.'], corect: 'Sunt inversate: prenumele este Maria.', bine: 'Very good! First name: Maria. Surname: Popescu.', rau: 'Maria este prenumele, deci stă la First name. Popescu este numele de familie, Surname.' }, s: { obiecte: cu(CLUB, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', q: { text: 'La Age scrie o dată: 12 May 2016. Ce trebuia scris?', rostit: 'La Age Maria a scris o dată, doisprezece mai, două mii șaisprezece. Ce trebuia scris?', var: ['doar vârsta ei, câți ani are', 'adresa ei', 'clasa ei'], corect: 'doar vârsta ei, câți ani are', bine: 'Well done! Data merge la Date of birth, iar la Age scriem doar câți ani avem.', rau: 'Age cere doar vârsta, un număr. Data stă la Date of birth.' }, s: { obiecte: cu(CLUB, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum o fișă veselă pentru proiectul clasei: My favourite animal. Aici nu scriem nimic despre noi, ci despre animalul preferat. Fișa lui Leo arată așa.', s: { obiecte: ANIMAL } },
  { c: 'B', q: { text: 'Ce scrie Leo la It eats?', rostit: 'Ce scrie Leo la It eats?', var: ['ce mănâncă panda', 'unde trăiește panda', 'ce culoare are panda'], corect: 'ce mănâncă panda', bine: 'Yes! It eats bamboo: panda mănâncă bambus.', rau: 'It eats înseamnă: mănâncă. Panda mănâncă bambus.' }, s: { obiecte: cu(ANIMAL, 'a3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Fișa mea: My favourite animal: the dolphin. Colour: grey. It eats fish. It lives in the sea.' },
  { c: 'B', poza: 'bucuros', t: 'Superb! Acum știi să completezi singur formulare simple. Iar pentru datele tale adevărate, cere mereu ajutorul părinților.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre formulare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fill in the form', randuri: ['First name: prenumele · Surname: numele de familie', 'Age: vârsta, un număr · Date of birth: ziua, luna, anul', 'Address: adresa · Hobbies: pasiunile · Class: clasa', 'capital letters: litere mari de tipar', 'Adresa, școala, telefonul: doar cu părinții, niciodată pe internet.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'First name: prenumele. Surname: numele de familie. Age: vârsta. Date of birth: data nașterii. Address: adresa. Hobbies: pasiunile. Capital letters: litere mari de tipar.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('First name înseamnă...', 'Ce înseamnă First name?', 'prenumele', ['numele de familie', 'adresa']),
    b('Age înseamnă...', 'Ce înseamnă Age?', 'vârsta', ['data nașterii', 'clasa']),
    b('Hobbies înseamnă...', 'Ce înseamnă Hobbies?', 'pasiunile', ['prietenii', 'adresa']),
    // mediu
    e('How old are you? se potrivește cu rândul...', 'Întrebarea How old are you? se potrivește cu rândul...', 'Age', ['Surname', 'Address']),
    e('Matei Rusu: ce scrii la Surname?', 'Băiatul se numește Matei Rusu. Ce scrii la Surname?', 'Rusu', ['Matei', 'Matei Rusu']),
    e('Capital letters înseamnă...', 'Ce înseamnă capital letters?', 'litere mari de tipar', ['litere mici', 'cifre']),
    // de gândire
    e('Care rând este completat greșit?', null, 'Age: the first of June', ['Age: nine', 'Surname: Brown'], 'Age cere doar câți ani ai. Data merge la Date of birth.'),
    e('Cine te poate ajuta la un formular cu adresa ta?', null, 'părinții sau învățătoarea', ['un necunoscut dintr-un joc', 'oricine îți scrie pe internet'], 'Adresa adevărată se scrie doar cu părinții sau cu învățătoarea.'),
  ];
}
