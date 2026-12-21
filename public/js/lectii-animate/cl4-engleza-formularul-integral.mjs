// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): completăm un formular – toată lecția de la școală, spusă
// concis. Ce știm deja: What’s your name? How old are you? I’m ten., lunile, pasiunile. Ce este un formular: a form, fill
// in the form, unde îl găsim, completarea cu părinții. Rândurile: First name, Surname, Age, Date of birth (zi – lună – an),
// Address (numărul înaintea străzii), Hobbies, Class. Întrebările ascunse: What’s your first name / surname? How old are
// you? When’s your birthday? Where do you live? What are your hobbies?; formularul lui Leo, completat după ce îl ascultăm.
// Alte formulare: fișa clubului, căsuțele de bifat (tick), formularul de hotel sau actul de identitate (Nationality,
// Country, Signature), fișa animalului preferat. Capcane: first name / surname, age / date of birth, capital letters,
// formularul cerut pe internet. Aplicăm: găsim greșelile din fișa Mariei, formularul meu de la bibliotecă.
// Toate persoanele și adresele sunt inventate. Variantele De bază și Completă: cl4-engleza-formularul(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-formularul-integral', baza: 'cl4-engleza-formularul', titlu: 'Fill in the form: completăm un formular', icon: '📝', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-formularul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hi! I’m Leo Brown. I’m nine. My birthday is on the first of June. I love swimming and music', 'First name: Ioana. Surname: Stan. Age: ten. Hobbies: dancing, reading', 'First name: Leo. Surname: Brown. Age: nine. Hobbies: swimming, music', 'When’s your birthday? Where do you live?', 'What’s your surname? How old are you?', 'First name: Maria. Surname: Popescu', 'Please write in capital letters', 'eight Rose Street, Sunnytown', 'First name, Address, School', 'I love swimming and music', '3 Lake Street, Sunnytown', 'Street Lake 3, Sunnytown', 'Sunnytown, 3 Street Lake', 'What’s your first name?', 'Age: the first of June', 'What are your hobbies?', 'When’s your birthday?', 'What’s your address?', 'What’s your surname?', 'My favourite animal', 'Where do you live?', 'eight Rose Street', 'the first of June', 'What’s your name?', 'fill in the form', 'Fill in the form', 'How old are you?', 'reading, drawing', 'capital letters', 'swimming, music', 'It eats bamboo', 'My name is Ana', 'Surname: Brown', '8 Rose Street', 'Can you swim?', 'Date of birth', 'Rose Street 8', 'Street Rose 8', 'tick the box', 'Tick the box', 'Nationality', 'first name', 'First name', 'Age: nine', 'Bucharest', 'Leo Brown', 'Signature', 'Sunnytown', 'Very good', 'Well done', 'Art Club', 'birthday', 'I’m fine', 'Romanian', 'swimming', 'Address', 'Country', 'drawing', 'English', 'fill in', 'Hobbies', 'I’m ten', 'It eats', 'reading', 'Romania', 'surname', 'Surname', 'a form', 'Friday', 'Brown', 'Class', 'Hello', 'March', 'June', 'nine', 'Age', 'May', 'Yes'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este un formular', 'Rândurile formularului', 'Întrebările ascunse', 'Alte formulare', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const R = (k, w, y, bg = '#fffbea') => et(k, w, 312, y, bg, 22);
// formularul Anei (persoană și adresă inventate)
const FORMULAR = [
  et('antet', '📚 SUNNYTOWN LIBRARY', 312, 30, '#bfdbfe', 26),
  R('f1', 'First name: Ana', 85), R('f2', 'Surname: Pop', 135), R('f3', 'Age: 10', 185),
  R('f4', 'Date of birth: 5 March 2016', 235), R('f5', 'Address: 8 Rose Street, Sunnytown', 285), R('f6', 'Hobbies: reading, drawing', 335),
];
// fișa clubului de înot, cu căsuțe de bifat
const INOT = [
  et('antet', '🏊 SWIMMING CLUB', 312, 30, '#bfdbfe', 26),
  R('i1', 'First name: Leo · Surname: Brown', 95), R('i2', 'Class: 3A', 150),
  R('i3', 'Can you swim?  Yes ☑   No ☐', 215, '#bbf7d0'), R('i4', 'Day:  Monday ☐   Friday ☑', 280, '#bbf7d0'),
];
// fișa de la hotel (persoană inventată)
const HOTEL = [
  et('antet', '🏨 HOTEL FORM', 312, 30, '#fde68a', 26),
  R('h1', 'Surname: Ionescu · First name: Dan', 95), R('h2', 'Nationality: Romanian', 150),
  R('h3', 'Country: Romania', 205), R('h4', 'Date of birth: 2 July 1985', 260), R('h5', 'Signature: D. Ionescu', 315),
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre formulare: ce cere fiecare rând, ce întrebare se ascunde în spatele lui, ce formulare întâlnim și ce date scriem doar împreună cu părinții.', s: { obiecte: [ob('foaie', '📝', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Pe formularele în engleză nu înțeleg niciodată ce trebuie să scriu!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Nicio grijă! Întâi, ce știi deja. What’s your name? My name is Ana. How old are you? I’m ten. Știi lunile anului, ca March, martie. Și pasiunile: reading, cititul; drawing, desenul; swimming, înotul.', s: { obiecte: [], creta: ['What’s your name? My name is Ana.', 'How old are you? I’m ten.', 'reading · drawing · swimming'], cretaY: 100 } },
  { c: 'B', q: { text: 'How old are you?', rostit: 'Ce răspunzi la How old are you?', var: ['I’m ten.', 'My name is Ana.', 'I’m fine.'], corect: 'I’m ten.', bine: 'Very good! Întrebarea cere vârsta: I’m ten.', rau: 'How old are you? întreabă câți ani ai. Răspunzi: I’m ten.' } },
  { c: 'B', q: { text: 'March înseamnă...', rostit: 'Ce înseamnă March?', var: ['martie', 'mai', 'marți'], corect: 'martie', bine: 'Well done! March este luna martie.', rau: 'March este luna martie. Mai este May.' }, s: { creta: [] } },

  // Ce este un formular
  { cap: 2, c: 'B', poza: 'arata', t: 'Un formular se spune a form. Când scriem în el, îl completăm: fill in the form. Formulare găsim la bibliotecă, la un club, la medic sau la hotel.', s: { obiecte: [ob('a', '📚', 'library', 90, 140, 60), ob('b', '🎨', 'club', 237, 140, 60), ob('c', '🩺', 'doctor', 386, 140, 60), ob('d', '🏨', 'hotel', 534, 140, 60)], creta: ['fill in the form'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Uite formularul Anei pentru biblioteca din Sunnytown. Ana și orașul ei sunt inventate. Fiecare rând are un nume, iar după două puncte scriem răspunsul.', s: { obiecte: FORMULAR, creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'Ana a completat formularul la bibliotecă, împreună cu mama ei. Așa facem mereu: datele noastre adevărate le scriem doar cu părinții sau cu învățătoarea.', s: { obiecte: [ob('biblio', '📚', '', 200, 140, 110), ob('mama', '👩‍👧', 'cu mama', 424, 140, 100)] } },
  { c: 'B', q: { text: 'Fill in the form înseamnă...', rostit: 'Ce înseamnă Fill in the form?', var: ['Completează formularul.', 'Citește povestea.', 'Desenează harta.'], corect: 'Completează formularul.', bine: 'Yes! a form este formularul, iar fill in înseamnă a completa.', rau: 'Fill in the form înseamnă Completează formularul.' } },

  // Rândurile formularului
  { cap: 3, c: 'B', poza: 'arata', t: 'First name este prenumele: Ana. Surname este numele de familie: Pop.', s: { obiecte: cu(FORMULAR, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Age este vârsta: zece. Date of birth este data nașterii: cinci martie, două mii șaisprezece. Ordinea este ziua, luna, anul, ca la noi.', s: { obiecte: cu(FORMULAR, ['f3', 'f4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Address este adresa: eight Rose Street, Sunnytown. În engleză, numărul casei stă înaintea străzii, iar orașul vine la sfârșit.', s: { obiecte: cu(FORMULAR, 'f5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Hobbies sunt pasiunile: reading, drawing. Pe alte formulare mai găsim Class, clasa în care ești.', s: { obiecte: cu(FORMULAR, 'f6', { lumina: true }) } },
  { c: 'B', q: { text: 'Surname înseamnă...', rostit: 'Ce înseamnă Surname?', var: ['numele de familie', 'prenumele', 'porecla'], corect: 'numele de familie', bine: 'Very good! La Ana, Surname este Pop.', rau: 'Surname este numele de familie: Pop. Prenumele este First name.' }, s: { obiecte: FORMULAR } },
  { c: 'B', q: { text: 'Ce scrii la Date of birth?', rostit: 'Ce scrii la Date of birth?', var: ['ziua, luna și anul nașterii', 'vârsta', 'ziua de azi'], corect: 'ziua, luna și anul nașterii', bine: 'Well done! Data nașterii: ziua, luna și anul.', rau: 'Date of birth este data nașterii: ziua, luna și anul.' } },
  { c: 'B', q: { text: 'Cum scrii adresa corect?', var: ['8 Rose Street', 'Rose Street 8', 'Street Rose 8'], corect: '8 Rose Street', bine: 'Yes! În engleză, numărul stă înaintea străzii.', rau: 'În engleză, numărul casei stă înaintea străzii: eight Rose Street.' } },

  // Întrebările ascunse
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare rând ascunde o întrebare. What’s your first name? What’s your surname? How old are you? When’s your birthday? Where do you live? sau What’s your address? Și: What are your hobbies?', s: { obiecte: [], creta: ['First name → What’s your first name?', 'Age → How old are you?', 'Date of birth → When’s your birthday?', 'Address → Where do you live?', 'Hobbies → What are your hobbies?'], cretaY: 70 } },
  { c: 'B', q: { text: 'Where do you live? se potrivește cu rândul...', rostit: 'Întrebarea Where do you live? se potrivește cu rândul...', var: ['Address', 'Age', 'Hobbies'], corect: 'Address', bine: 'Very good! Unde locuiești: adresa, Address.', rau: 'Where do you live? întreabă unde locuiești. Rândul este Address.' } },
  { c: 'B', q: { text: 'When’s your birthday? se potrivește cu rândul...', rostit: 'Întrebarea When’s your birthday? se potrivește cu rândul...', var: ['Date of birth', 'Age', 'Surname'], corect: 'Date of birth', bine: 'Well done! Ziua de naștere ne duce la data nașterii.', rau: 'birthday este ziua de naștere. Rândul este Date of birth.' } },
  { c: 'B', poza: 'arata', t: 'Acum îl ascultăm pe Leo, un băiat inventat, și completăm pentru el. Hi! I’m Leo Brown. I’m nine. My birthday is on the first of June. I love swimming and music.', s: { obiecte: [ob('leo', '👦', 'Leo', 312, 60, 60)], creta: ['First name: ___', 'Surname: ___', 'Age: ___', 'Hobbies: ___'], cretaY: 140 } },
  { c: 'B', q: { text: 'Surname: ___', rostit: 'Ce scrii la Surname pentru Leo?', var: ['Brown', 'Leo', 'June'], corect: 'Brown', bine: 'Very good! Numele de familie este Brown.', rau: 'El este Leo Brown. Prenumele este Leo, iar numele de familie, Brown.' } },
  { c: 'B', q: { text: 'Hobbies: ___', rostit: 'Ce scrii la Hobbies pentru Leo?', var: ['swimming, music', 'nine', 'the first of June'], corect: 'swimming, music', bine: 'Well done! Leo spune: I love swimming and music.', rau: 'Pasiunile lui sunt înotul și muzica: swimming, music.' } },
  { c: 'C', poza: 'bucuros', t: 'First name: Leo. Surname: Brown. Age: nine. Hobbies: swimming, music. Am reușit!' },

  // Alte formulare
  { cap: 5, c: 'B', poza: 'arata', t: 'Leo s-a înscris și la clubul de înot. Pe fișa lui sunt căsuțe. Pui un semn în căsuța potrivită, adică bifezi. În engleză: tick the box. Leo a bifat Yes la întrebarea Can you swim?', s: { obiecte: INOT, creta: [] } },
  { c: 'B', q: { text: 'În ce zi merge Leo la înot?', var: ['vineri', 'luni', 'în fiecare zi'], corect: 'vineri', bine: 'Very good! Leo a bifat Friday, vineri.', rau: 'Uită-te la căsuța bifată: Friday, adică vineri.' }, s: { obiecte: cu(INOT, 'i4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La hotel sau pe un act de identitate, rândurile sunt asemănătoare. În plus găsim Nationality, cetățenia: Romanian, român; Country, țara: Romania; și Signature, semnătura. Fișa aceasta este a unui adult inventat.', s: { obiecte: HOTEL } },
  { c: 'B', q: { text: 'Nationality pentru un copil din România...', rostit: 'Ce scrie la Nationality un copil din România?', var: ['Romanian', 'Romania', 'English'], corect: 'Romanian', bine: 'Well done! Cetățenia: Romanian. Țara este Romania.', rau: 'La Nationality scriem cetățenia: Romanian. Romania este țara, la rândul Country.' }, s: { obiecte: cu(HOTEL, ['h2', 'h3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele fișe sunt doar pentru proiecte, ca My favourite animal. Aici nu scriem nimic despre noi, ci despre animalul preferat. Fișa lui Leo arată așa.', s: { obiecte: ANIMAL } },
  { c: 'B', q: { text: 'Ce scrie Leo la It eats?', rostit: 'Ce scrie Leo la It eats?', var: ['ce mănâncă panda', 'unde trăiește panda', 'ce culoare are panda'], corect: 'ce mănâncă panda', bine: 'Yes! It eats bamboo: panda mănâncă bambus.', rau: 'It eats înseamnă: mănâncă. Panda mănâncă bambus.' }, s: { obiecte: cu(ANIMAL, 'a3', { lumina: true }) } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: la școală, în catalog, scriem întâi numele de familie: Pop Ana. Pe formularul în engleză, la First name scriem prenumele, nu numele de familie!', s: { obiecte: [et('ro', 'Catalog: Pop Ana', 312, 110, '#fde68a', 26), et('en', 'First name: Ana · Surname: Pop', 312, 210, '#bbf7d0', 26)], creta: [] } },
  { c: 'B', q: { text: 'Elena Dinu: ce scrii la First name?', rostit: 'Fata se numește Elena Dinu. Ce scrie la First name?', var: ['Elena', 'Dinu', 'Dinu Elena'], corect: 'Elena', bine: 'Very good! Elena este prenumele: first name.', rau: 'First name este prenumele: Elena. Dinu este numele de familie, surname.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: Age și Date of birth sunt diferite. Age este un singur număr: câți ani ai. Date of birth are ziua, luna și anul.', s: { obiecte: [et('v', 'Age: 10', 200, 150, '#bbf7d0', 28), et('d', 'Date of birth: 5 March 2016', 430, 150, '#bfdbfe', 22)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: uneori formularul cere capital letters, adică litere mari de tipar. Atunci Ana scrie totul cu litere mari: ANA POP.', s: { obiecte: [et('m', 'Please write in CAPITAL LETTERS', 312, 100, '#fecdd3', 24), et('n', 'ANA POP', 312, 200, '#fffbea', 34)] } },
  { c: 'B', q: { text: 'Formularul spune: Please write in capital letters. Cum scrii?', rostit: 'Formularul spune: Please write in capital letters. Cum scrii numele?', var: ['ANA POP', 'ana pop', 'Ana Pop'], corect: 'ANA POP', bine: 'Well done! capital letters sunt literele mari de tipar.', rau: 'capital letters înseamnă litere mari de tipar: ANA POP.' } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană, cea mai importantă: un site sau un joc te roagă să completezi un formular cu adresa, școala sau telefonul. Asta nu se face fără părinți!', s: { obiecte: [ob('net', '🌐', 'online', 200, 140, 100), ob('stop', '✋', 'stop!', 424, 140, 100)], creta: [] } },
  { c: 'B', q: { text: 'Un joc online îți dă un formular: First name, Address, School. Ce faci?', rostit: 'Un joc online îți dă un formular: First name, Address, School. Ce faci?', var: ['Nu îl completez și îi chem pe părinți.', 'Îl completez repede, ca să joc.', 'Scriu doar adresa și școala.'], corect: 'Nu îl completez și îi chem pe părinți.', bine: 'Foarte bine! Datele tale nu se scriu pe internet fără părinți.', rau: 'Adresa, școala sau telefonul nu se scriu pe internet. Nu completezi nimic și îi chemi pe părinți.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Maria vrea să intre în clubul de desen, Art Club. Fișa ei are greșeli! Rândurile galbene sunt greșite. Hai să le găsim.', s: { obiecte: CLUB } },
  { c: 'B', q: { text: 'Ce e greșit la First name și Surname?', rostit: 'Ce e greșit la First name și Surname?', var: ['Sunt inversate: prenumele este Maria.', 'Nimic, sunt bune.', 'Trebuia scrisă vârsta.'], corect: 'Sunt inversate: prenumele este Maria.', bine: 'Very good! First name: Maria. Surname: Popescu.', rau: 'Maria este prenumele, deci stă la First name. Popescu este numele de familie, Surname.' }, s: { obiecte: cu(CLUB, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', q: { text: 'La Age scrie o dată: 12 May 2016. Ce trebuia scris?', rostit: 'La Age Maria a scris o dată, doisprezece mai, două mii șaisprezece. Ce trebuia scris?', var: ['doar vârsta ei, câți ani are', 'adresa ei', 'clasa ei'], corect: 'doar vârsta ei, câți ani are', bine: 'Well done! Data merge la Date of birth, iar la Age scriem doar câți ani avem.', rau: 'Age cere doar vârsta, un număr. Data stă la Date of birth.' }, s: { obiecte: cu(CLUB, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum completează și tu, în caiet, formularul bibliotecii. Adresa o scrii doar dacă te ajută părinții sau învățătoarea.', s: { obiecte: [], creta: ['First name: ___', 'Surname: ___', 'Age: ___', 'Date of birth: ___', 'Hobbies: ___'], cretaY: 70 } },
  { c: 'C', poza: 'bucuros', t: 'First name: Ioana. Surname: Stan. Age: ten. Hobbies: dancing, reading. Adresa am scris-o cu mama.' },
  { c: 'B', poza: 'bucuros', t: 'Superb! Acum știi să completezi singur formulare simple. Iar pentru datele tale adevărate, cere mereu ajutorul părinților.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['a form: formular · fill in the form: completează formularul', 'First name: prenumele · Surname: numele de familie', 'Age: vârsta, un număr · Date of birth: ziua, luna, anul', 'Address: adresa, cu numărul înaintea străzii', 'Hobbies: pasiunile · Class: clasa · tick the box: bifează', 'capital letters: litere mari de tipar', 'Adresa, școala, telefonul: doar cu părinții, niciodată pe internet.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Nationality: cetățenia · Country: țara', 'Signature: semnătura · birthday: ziua de naștere', 'What’s your surname? How old are you?', 'When’s your birthday? Where do you live?'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'A form = un formular. Fill in the form = completează formularul.',
    'First name = prenumele (Ana). Surname = numele de familie (Pop).',
    'Age = vârsta (10). Date of birth = data nașterii: ziua, luna, anul (5 March 2016).',
    'Address = adresa: numărul stă înaintea străzii (8 Rose Street, Sunnytown).',
    'Hobbies = pasiunile. Class = clasa. Nationality = cetățenia (Romanian). Signature = semnătura.',
    'Întrebările ascunse: What’s your surname? How old are you? When’s your birthday? Where do you live?',
    'Capital letters = litere mari de tipar. Datele adevărate le scriem doar cu părinții, niciodată pe internet.',
  ],
  cuvinte: [
    { cuvant: 'a form', sens: 'un formular' },
    { cuvant: 'surname', sens: 'numele de familie' },
    { cuvant: 'date of birth', sens: 'data nașterii' },
    { cuvant: 'address', sens: 'adresa' },
    { cuvant: 'capital letters', sens: 'litere mari de tipar' },
    { cuvant: 'signature', sens: 'semnătura' },
  ],
  intrebari: [
    { q: 'Mihai Rusu: ce scrii la Surname?', r: 'Rusu' },
    { q: 'Ce întrebare se ascunde în rândul Age?', r: 'How old are you?' },
    { q: 'Cum scrii în engleză adresa: strada Lalelelor nr. 5? (Tulip Street)', r: '5 Tulip Street' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'First name: prenumele. Surname: numele de familie. Age: vârsta. Date of birth: data nașterii. Address: adresa. Hobbies: pasiunile. Nationality: cetățenia. Capital letters: litere mari de tipar.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('First name înseamnă...', 'Ce înseamnă First name?', 'prenumele', ['numele de familie', 'adresa']),
    e('Age înseamnă...', 'Ce înseamnă Age?', 'vârsta', ['data nașterii', 'clasa']),
    e('Hobbies înseamnă...', 'Ce înseamnă Hobbies?', 'pasiunile', ['prietenii', 'adresa']),
    e('A form înseamnă...', 'Ce înseamnă a form?', 'un formular', ['o fermă', 'o fotografie']),
    // mediu
    e('How old are you? se potrivește cu rândul...', 'Întrebarea How old are you? se potrivește cu rândul...', 'Age', ['Surname', 'Address']),
    e('Matei Rusu: ce scrii la Surname?', 'Băiatul se numește Matei Rusu. Ce scrii la Surname?', 'Rusu', ['Matei', 'Matei Rusu']),
    e('Capital letters înseamnă...', 'Ce înseamnă capital letters?', 'litere mari de tipar', ['litere mici', 'cifre']),
    e('Signature înseamnă...', 'Ce înseamnă Signature?', 'semnătura', ['cetățenia', 'data nașterii']),
    e('Tick the box înseamnă...', 'Ce înseamnă Tick the box?', 'Bifează căsuța.', ['Desenează o cutie.', 'Scrie adresa.']),
    // de gândire
    e('Care rând este completat greșit?', null, 'Age: the first of June', ['Age: nine', 'Surname: Brown'], 'Age cere doar câți ani ai. Data merge la Date of birth.'),
    e('Care adresă este scrisă ca în engleză?', null, '3 Lake Street, Sunnytown', ['Street Lake 3, Sunnytown', 'Sunnytown, 3 Street Lake'], 'În engleză, numărul stă înaintea străzii, iar orașul la sfârșit.'),
    e('Nationality pentru un copil din România este...', 'Ce scrie la Nationality un copil din România?', 'Romanian', ['Romania', 'Bucharest'], 'Nationality este cetățenia: Romanian. Țara este Romania.'),
    e('Cine te poate ajuta la un formular cu adresa ta?', null, 'părinții sau învățătoarea', ['un necunoscut dintr-un joc', 'oricine îți scrie pe internet'], 'Adresa adevărată se scrie doar cu părinții sau cu învățătoarea.'),
  ];
}
