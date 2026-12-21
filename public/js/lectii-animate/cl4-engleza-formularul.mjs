// Limba modernă 1 (engleză), clasa a IV-a: completăm un formular simplu – first name, surname, age, date of birth,
// address, hobbies; formularul de înscriere la bibliotecă; datele aparțin unei persoane inventate (Ana Pop, eight Rose
// Street, Sunnytown); siguranța: adresa adevărată se scrie doar pe formulare completate cu părinții sau cu învățătoarea,
// niciodată pentru necunoscuți sau pe internet. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-formularul', titlu: 'Fill in the form: completăm un formular', icon: '📝', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-formularul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My first name is Leo. My surname is Brown. I’m nine. I like football', 'First name: Leo. Surname: Brown. Age: nine. Hobbies: football', 'eight Rose Street, Sunnytown', 'What’s your first name?', 'My first name is Leo', 'What’s your surname?', 'the fifth of March', 'Sunnytown Library', 'Fill in the form', 'reading, drawing', 'I like football', 'Date of birth', 'first name', 'First name', 'Very good', 'Well done', 'football', 'Address', 'Hobbies', 'I’m ten', 'Surname', 'a form', 'Brown', 'Hello', 'nine', 'Age', 'Yes'];
export const CAPITOLE = ['Pornim', 'Numele', 'Vârsta și adresa', 'Completăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// formularul Anei (persoană inventată), rând cu rând
const R = (k, w, y, bg = '#fffbea') => et(k, w, 312, y, bg, 22);
const ANTET = et('antet', '📚 SUNNYTOWN LIBRARY', 312, 30, '#bfdbfe', 26);
const F_PRENUME = R('f1', 'First name: Ana', 85);
const F_NUME = R('f2', 'Surname: Pop', 135);
const F_VARSTA = R('f3', 'Age: 10', 185);
const F_DATA = R('f4', 'Date of birth: 5 March 2016', 235);
const F_ADRESA = R('f5', 'Address: 8 Rose Street, Sunnytown', 285);
const F_HOBBY = R('f6', 'Hobbies: reading, drawing', 335);
const FORMULAR = [ANTET, F_PRENUME, F_NUME, F_VARSTA, F_DATA, F_ADRESA, F_HOBBY];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm să completăm un formular în engleză. Formularul, a form, este o foaie cu rânduri pe care scriem datele noastre.', s: { obiecte: [ob('foaie', '📝', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să mă înscriu la biblioteca din oraș. Acolo am primit un formular!' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Uite formularul Anei pentru o bibliotecă: Sunnytown Library. Ana este un personaj inventat, la fel ca orașul ei. Primul rând: First name. Acolo scriem prenumele: Ana.', s: { obiecte: [ANTET, F_PRENUME] } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând: Surname. Acolo scriem numele de familie: Pop. În engleză, prenumele stă de obicei înainte: Ana Pop.', s: { obiecte: [ANTET, F_PRENUME, F_NUME] } },
  { c: 'B', q: { text: 'Mă numesc Radu Ionescu. Ce scriu la Surname?', rostit: 'Mă numesc Radu Ionescu. Ce scriu la Surname?', var: ['Ionescu', 'Radu', 'Radu Ionescu'], corect: 'Ionescu', bine: 'Very good! Surname este numele de familie: Ionescu.', rau: 'Surname este numele de familie, Ionescu. Radu este prenumele, first name.' } },
  { c: 'B', poza: 'arata', t: 'Pe formular, întrebările sunt ascunse în cuvinte. First name înseamnă: What’s your first name? Iar Surname înseamnă: What’s your surname?' },

  { cap: 2, c: 'B', poza: 'arata', t: 'Rândul Age cere vârsta. Ana are zece ani: I’m ten. Pe formular scriem doar numărul.', s: { obiecte: [ANTET, F_PRENUME, F_NUME, F_VARSTA] } },
  { c: 'B', poza: 'arata', t: 'Date of birth înseamnă data nașterii. Ana s-a născut pe cinci martie, două mii șaisprezece. Scriem întâi ziua, apoi luna, apoi anul: the fifth of March.', s: { obiecte: [ANTET, F_PRENUME, F_NUME, F_VARSTA, F_DATA] } },
  { c: 'B', q: { text: 'Ce scrii la Age?', rostit: 'Ce scrii la rândul Age?', var: ['vârsta', 'adresa', 'prenumele'], corect: 'vârsta', bine: 'Well done! Age înseamnă vârstă: I’m ten.', rau: 'Age cere vârsta, câți ani ai. Ana scrie zece.' } },
  { c: 'B', poza: 'arata', t: 'Address cere adresa: eight Rose Street, Sunnytown. Este o adresă inventată. Ultimul rând, Hobbies, cere pasiunile: reading, drawing, adică cititul și desenul.', s: { obiecte: FORMULAR } },
  { c: 'B', poza: 'gandeste', t: 'Foarte important! Adresa ta adevărată o scrii doar pe formulare completate împreună cu părinții sau cu învățătoarea, de exemplu la bibliotecă sau la școală. Nu o scrii niciodată pentru un necunoscut sau pe internet.', s: { obiecte: [ob('lacat', '🔒', '', 200, 140, 110), ob('parinti', '👨‍👩‍👧', 'cu părinții', 424, 140, 100)] } },
  { c: 'B', q: { text: 'Un joc de pe internet îți cere: Address. Ce faci?', rostit: 'Un joc de pe internet îți cere: Address. Ce faci?', var: ['Nu scriu nimic și le spun părinților.', 'Scriu adresa mea adevărată.', 'Scriu adresa bunicii.'], corect: 'Nu scriu nimic și le spun părinților.', bine: 'Foarte bine! Pe internet nu scriem adresa nimănui. Părinții te ajută.', rau: 'Adresa ta sau a familiei nu se scrie pe internet. Nu completezi și le spui părinților.' } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Acum completează tu formularul lui Leo, un băiat inventat. Ascultă-l: My first name is Leo. My surname is Brown. I’m nine. I like football.', s: { obiecte: [ob('leo', '👦', 'Leo', 312, 70, 70)], creta: ['First name: ___', 'Surname: ___', 'Age: ___', 'Hobbies: ___'], cretaY: 150 } },
  { c: 'B', q: { text: 'First name: ___', rostit: 'Ce scrii la First name pentru Leo?', var: ['Leo', 'Brown', 'football'], corect: 'Leo', bine: 'Yes! Prenumele lui este Leo.', rau: 'El spune: My first name is Leo. Brown este numele de familie.' } },
  { c: 'B', q: { text: 'Hobbies: ___', rostit: 'Ce scrii la Hobbies pentru Leo?', var: ['football', 'nine', 'Brown'], corect: 'football', bine: 'Very good! Leo spune: I like football.', rau: 'Hobbies cere ce îți place să faci. Leo spune: I like football.' } },
  { c: 'C', poza: 'bucuros', t: 'First name: Leo. Surname: Brown. Age: nine. Hobbies: football. Gata formularul!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte rândurile unui formular.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fill in the form', randuri: ['First name: prenumele · Surname: numele de familie', 'Age: vârsta · Date of birth: data nașterii', 'Address: adresa · Hobbies: pasiunile', 'Adresa adevărată: doar pe formulare cu părinții sau cu învățătoarea, nu pe internet.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'First name: prenumele. Surname: numele de familie. Age: vârsta. Date of birth: data nașterii. Address: adresa. Hobbies: pasiunile. Adresa adevărată nu se scrie pe internet.' });
  return [
    e('Surname înseamnă...', 'Ce înseamnă Surname?', 'numele de familie', ['prenumele', 'vârsta']),
    e('Date of birth înseamnă...', 'Ce înseamnă Date of birth?', 'data nașterii', ['adresa', 'ziua de azi']),
    e('Mia Stan: ce scrii la First name?', 'Fata se numește Mia Stan. Ce scrii la First name?', 'Mia', ['Stan', 'Mia Stan']),
    e('Age: ___ (Ana are zece ani)', 'Ana are zece ani. Ce scrii la Age?', 'zece', ['cinci martie', 'Pop']),
    e('Ce cere rândul Hobbies?', 'Ce cere rândul Hobbies?', 'ce îți place să faci', ['unde locuiești', 'când te-ai născut']),
    e('Unde poți scrie adresa ta adevărată?', null, 'pe formularul de la bibliotecă, completat cu părinții', ['într-un joc de pe internet', 'pentru un necunoscut care o cere']),
  ];
}
