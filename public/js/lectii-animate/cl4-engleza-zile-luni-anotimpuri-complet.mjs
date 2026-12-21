// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: zilele, lunile și anotimpurile – Monday… Sunday, the weekend,
// today, tomorrow; What day is it today? It’s Monday. Tomorrow is Tuesday.; January… December; When is your birthday?
// My birthday is in May.; spring, summer, autumn, winter și lunile lor; on Monday / on Mondays, in May, in summer;
// capcanele: literă mare la zile și luni (nu la anotimpuri), on cu zilele și in cu lunile și anotimpurile, Tuesday sau
// Thursday; aplicăm: orarul lui Tom și calendarul zilelor de naștere din clasă. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-zile-luni-anotimpuri-complet', baza: 'cl4-engleza-zile-luni-anotimpuri', titlu: 'Days, months, seasons: zilele, lunile, anotimpurile', icon: '📅', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-zile-luni-anotimpuri'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['January, February, March, April, May, June, July, August, September, October, November, December', 'My birthday is in November. It’s in autumn. On Saturdays I play with my friends!', 'On Mondays I have Maths and English. On Wednesdays I have Science and PE', 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'What day is it today? It’s Monday. Tomorrow is Tuesday', 'When is your birthday? My birthday is in May', 'In april I go to the park on sundays', 'In April I go to the park on sundays', 'In April I go to the park on Sundays', 'In autumn we go back to school', 'on Mondays and on Thursdays', 'In spring the flowers grow', 'My birthday is in January', 'My birthday is on January', 'My birthday is... October', 'On Mondays I have English', 'summer we swim in the sea', 'My birthday is in autumn', 'My birthday is in spring', 'My birthday is on autumn', 'Tuesday: Romanian, Music', 'When is your birthday?', 'Days, months, seasons', 'In Fridays I have Art', 'My birthday is in May', 'On fridays I have Art', 'On Fridays I have Art', 'What day is it today?', 'Tomorrow is Tuesday', 'My birthday is in…', 'Physical Education', 'Tomorrow is Friday', 'March, April, May', 'Today is Saturday', 'Today is Thursday', 'How old are you?', 'It’s in winter', 'It’s Wednesday', 'It’s Thursday', 'It’s Tuesday', 'on Thursdays', 'It’s Monday', 'on Tuesdays', 'the weekend', 'June, July', 'on Fridays', 'on Mondays', 'in spring', 'In summer', 'in winter', 'on Friday', 'on Monday', 'timetable', 'Very good', 'Wednesday', 'Well done', 'December', 'February', 'in March', 'Thursday', 'tomorrow', 'English', 'January', 'Sundays', 'Tuesday', 'August', 'autumn', 'Friday', 'in May', 'Monday', 'spring', 'summer', 'Sunday', 'winter', 'April', 'Hello', 'Music', 'July', 'June', 'May', 'Yes', 'in', 'In', 'on', 'On'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 22, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const ZILE = [
  et('mon', 'Monday', 90, 90), et('tue', 'Tuesday', 237, 90), et('wed', 'Wednesday', 386, 90), et('thu', 'Thursday', 534, 90),
  et('fri', 'Friday', 150, 190), et('sat', 'Saturday', 312, 190, '#bbf7d0'), et('sun', 'Sunday', 474, 190, '#bbf7d0'),
  et('wk', 'Saturday + Sunday = the weekend', 312, 290, '#bbf7d0', 20),
];
const NUME_LUNI = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const LUNI = NUME_LUNI.map((n, i) => et(`l${i}`, n, 90 + (i % 4) * 148, 80 + Math.floor(i / 4) * 90, '#fffbea', 20));
const ANOTIMPURI = [
  et('spring', '🌷 spring: March, April, May', 312, 70, '#bbf7d0', 22), et('summer', '☀️ summer: June, July, August', 312, 145, '#fde68a', 22),
  et('autumn', '🍂 autumn: September, October, November', 312, 220, '#fed7aa', 22), et('winter', '❄️ winter: December, January, February', 312, 295, '#bfdbfe', 22),
];
// orarul lui Tom (o parte din el)
const ORAR = [
  et('t', 'Tom’s timetable', 312, 34, '#fde68a', 22),
  et('o1', 'Monday: Maths, English', 312, 95, '#fffbea', 22), et('o2', 'Tuesday: Romanian, Music', 312, 150, '#fffbea', 22),
  et('o3', 'Wednesday: Science, PE', 312, 205, '#fffbea', 22), et('o4', 'Thursday: English, Art', 312, 260, '#fffbea', 22), et('o5', 'Friday: Maths, Romanian', 312, 315, '#fffbea', 22),
];
// zilele de naștere din clasă
const ZN = [ob('ana', '👧', 'Ana: May', 120, 110, 60), ob('dan', '👦', 'Dan: October', 312, 110, 60), ob('mia', '👧', 'Mia: January', 504, 110, 60), ob('leo', '👦', 'Leo: July', 216, 250, 60), ob('ema', '👧', 'Ema: April', 408, 250, 60)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre timp: zilele săptămânii, lunile anului și anotimpurile. La sfârșit citim un orar și facem calendarul zilelor de naștere din clasă.', s: { obiecte: [ob('cal', '📅', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Unele zile le știu din clasa a treia! Monday și Friday!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Azi le punem pe toate în ordine și învățăm cum le folosim în propoziții.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Zilele săptămânii sunt: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Sâmbăta și duminica formează the weekend.', s: { obiecte: ZILE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: What day is it today? Ce zi este azi? Răspundem: It’s Monday. Ziua de mâine este tomorrow: Tomorrow is Tuesday.', s: { obiecte: [], creta: ['What day is it today?', 'It’s Monday.', 'Tomorrow is Tuesday.'], cretaY: 100 } },
  { c: 'B', q: { text: 'Today is Thursday. Tomorrow is...', rostit: 'Today is Thursday. Ce zi este tomorrow?', var: ['Friday', 'Wednesday', 'Tuesday'], corect: 'Friday', bine: 'Very good! După joi vine vineri: Tomorrow is Friday.', rau: 'Azi este joi, Thursday, deci mâine este vineri: Friday.' }, s: { obiecte: ZILE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lunile anului seamănă mult cu ale noastre: January, February, March, April, May, June, July, August, September, October, November, December.', s: { obiecte: LUNI } },
  { c: 'B', poza: 'arata', t: 'Ca să afli când e ziua cuiva, întrebi: When is your birthday? Răspunsul: My birthday is in May. Pentru o lună folosim in.', s: { obiecte: [ob('tort', '🎂', '', 312, 100, 100)], creta: ['When is your birthday?', 'My birthday is in May.'], cretaY: 220 } },
  { c: 'B', q: { text: 'Februarie se spune...', rostit: 'Cum spui în engleză: februarie?', var: ['February', 'January', 'December'], corect: 'February', bine: 'Well done! Februarie este February.', rau: 'Februarie este February. January este ianuarie.' }, s: { obiecte: LUNI } },
  { c: 'B', poza: 'arata', t: 'Anotimpurile sunt: spring, primăvara; summer, vara; autumn, toamna; și winter, iarna. Fiecare are câte trei luni.', s: { obiecte: ANOTIMPURI } },
  { c: 'B', poza: 'arata', t: 'Cu anotimpurile folosim tot in: In spring the flowers grow. Primăvara cresc florile. In autumn we go back to school. Toamna ne întoarcem la școală.', s: { obiecte: [ob('flori', '🌷', 'in spring', 200, 140, 100), ob('scoala', '🎒', 'in autumn', 424, 140, 100)] } },
  { c: 'B', q: { text: 'În ce anotimp sunt lunile June, July și August?', rostit: 'În ce anotimp sunt lunile June, July și August?', var: ['summer', 'spring', 'autumn'], corect: 'summer', bine: 'Yes! June, July și August sunt lunile de vară: summer.', rau: 'Acestea sunt lunile de vară, iar vara se spune summer.' }, s: { obiecte: ANOTIMPURI } },
  { c: 'B', poza: 'arata', t: 'Pentru ce facem în fiecare săptămână, punem S la zi: On Mondays I have English. Adică în fiecare luni am engleză.', s: { obiecte: [], creta: ['On Monday: lunea aceasta', 'On Mondays: în fiecare luni'], cretaY: 120 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Eu te întreb: When is your birthday? Răspunde ca Mia, care s-a născut iarna, în ianuarie.', s: { obiecte: [ob('mia', '👧', 'Mia', 312, 140, 110)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'My birthday is on January.' },
  { c: 'B', poza: 'arata', t: 'Aproape! La lună folosim in, nu on: My birthday is in January. Cuvântul on îl păstrăm pentru zile: on Monday.', s: { obiecte: [et('rau', 'on January', 200, 100, '#fecaca', 30, { tai: true }), et('bine', 'in January ✔', 424, 100, '#bbf7d0', 30), et('zi', 'on Monday ✔', 312, 210, '#bfdbfe', 30)] } },
  { c: 'B', q: { text: 'Mia: My birthday is in January. It’s in...', rostit: 'Mia spune: My birthday is in January. În ce anotimp este?', var: ['winter', 'spring', 'summer'], corect: 'winter', bine: 'Well done! Ianuarie este iarna: It’s in winter.', rau: 'Ianuarie este o lună de iarnă: It’s in winter.' }, s: { obiecte: ANOTIMPURI } },
  { c: 'B', q: { text: 'What day is it today? (azi e miercuri)', rostit: 'What day is it today? Azi este miercuri.', var: ['It’s Wednesday.', 'It’s Thursday.', 'It’s Tuesday.'], corect: 'It’s Wednesday.', bine: 'Very good! Miercuri este Wednesday.', rau: 'Miercuri se spune Wednesday. Thursday este joi, iar Tuesday este marți.' }, s: { obiecte: ZILE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană e la scris. În engleză, zilele și lunile se scriu cu literă mare: Monday, May. Anotimpurile însă se scriu cu literă mică: summer.', s: { obiecte: [et('a', 'Monday, May ✔', 200, 100, '#bbf7d0', 28), et('b', 'monday, may', 424, 100, '#fecaca', 28, { tai: true }), et('c', 'summer, winter ✔', 312, 210, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Care este scris corect?', var: ['In April I go to the park on Sundays.', 'In april I go to the park on sundays.', 'In April I go to the park on sundays.'], corect: 'In April I go to the park on Sundays.', bine: 'Yes! Luna și ziua au literă mare.', rau: 'Și luna, April, și ziua, Sundays, se scriu cu literă mare.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvântul mic din față. Cu zilele folosim on: on Friday. Cu lunile și anotimpurile folosim in: in March, in winter.', s: { obiecte: [et('on', 'on + Friday', 200, 110, '#bfdbfe', 30), et('in', 'in + March, winter', 424, 110, '#fde68a', 30)] } },
  { c: 'B', q: { text: '... summer we swim in the sea.', rostit: 'Completează: ... summer we swim in the sea. Alegi In sau On?', var: ['In', 'On'], corect: 'In', bine: 'Well done! Cu anotimpurile folosim in: In summer.', rau: 'Vara este un anotimp, iar cu anotimpurile folosim in: In summer.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e pentru urechi: Tuesday și Thursday sună asemănător. Tuesday este marți, iar Thursday, cu sunetul acela moale la început, este joi.', s: { obiecte: [et('tue', 'Tuesday = marți', 200, 130, '#bfdbfe', 28), et('thu', 'Thursday = joi', 424, 130, '#fecdd3', 28)] } },
  { c: 'B', q: { text: 'Thursday înseamnă...', rostit: 'Ce înseamnă Thursday?', var: ['joi', 'marți', 'miercuri'], corect: 'joi', bine: 'Very good! Thursday este joi.', rau: 'Thursday înseamnă joi. Marți este Tuesday.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată o parte din orarul lui Tom, adică timetable. Ascultă: On Mondays I have Maths and English. On Wednesdays I have Science and PE. Ora de sport apare pe orar cu literele P și E, de la Physical Education.', s: { obiecte: ORAR, creta: [] } },
  { c: 'B', q: { text: 'When does Tom have Music?', rostit: 'În ce zi are Tom muzică, Music?', var: ['on Tuesdays', 'on Thursdays', 'on Fridays'], corect: 'on Tuesdays', bine: 'Well done! Marțea are română și muzică.', rau: 'Pe orar scrie: Tuesday: Romanian, Music. Deci on Tuesdays.' }, s: { obiecte: cu(ORAR, 'o2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte zile pe săptămână are Tom engleză, după orar?', var: ['două', 'una', 'trei'], corect: 'două', bine: 'Yes! on Mondays and on Thursdays.', rau: 'Caută English pe orar: luni și joi. Deci două zile.' }, s: { obiecte: cu(ORAR, ['o1', 'o4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum facem calendarul zilelor de naștere din clasă. Fiecare copil spune: My birthday is in… Uite câțiva colegi.', s: { obiecte: ZN, creta: [] } },
  { c: 'B', q: { text: 'Whose birthday is in spring?', rostit: 'Ziua cui este primăvara, in spring?', var: ['Ana și Ema', 'Dan și Leo', 'Mia'], corect: 'Ana și Ema', bine: 'Very good! May și April sunt luni de primăvară.', rau: 'Primăvara are lunile March, April, May. Ana e născută în May, iar Ema, în April.' }, s: { obiecte: ZN } },
  { c: 'C', poza: 'bucuros', t: 'My birthday is in November. It’s in autumn. On Saturdays I play with my friends!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai pus in la lună și la anotimp și on la zile. Acasă, poți face un calendar cu zilele de naștere din familie.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre zile, luni și anotimpuri.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Days, months, seasons', randuri: ['Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'What day is it today? It’s Monday. Tomorrow is Tuesday.', 'When is your birthday? My birthday is in May.', 'spring, summer, autumn, winter: cu literă mică', 'on Monday, on Mondays · in May, in winter'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'On cu zilele: on Monday. In cu lunile și anotimpurile: in May, in winter. Zilele și lunile se scriu cu literă mare. Tuesday: marți. Thursday: joi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Tomorrow înseamnă...', 'Ce înseamnă tomorrow?', 'mâine', ['azi', 'ieri']),
    b('Autumn înseamnă...', 'Ce înseamnă autumn?', 'toamna', ['primăvara', 'iarna']),
    b('Iunie se spune...', 'Cum spui în engleză: iunie?', 'June', ['July', 'January']),
    // mediu
    e('Cum întrebi când e ziua cuiva?', null, 'When is your birthday?', ['How old are you?', 'What day is it today?']),
    e('Today is Saturday. Tomorrow is...', 'Today is Saturday. Ce zi este tomorrow?', 'Sunday', ['Friday', 'Monday']),
    e('My birthday is ... October.', 'Completează: My birthday is... October. Alegi in sau on?', 'in', ['on']),
    // de gândire
    e('Care propoziție e corectă?', null, 'On Fridays I have Art.', ['In Fridays I have Art.', 'On fridays I have Art.'], 'Cu zilele folosim on, iar ziua se scrie cu literă mare.'),
    e('Ziua lui Dan e în octombrie. Ce spune Dan?', null, 'My birthday is in autumn.', ['My birthday is in spring.', 'My birthday is on autumn.'], 'Octombrie este o lună de toamnă, autumn, iar cu anotimpurile folosim in.'),
  ];
}
