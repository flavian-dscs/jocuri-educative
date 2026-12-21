// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): zilele săptămânii, lunile și anotimpurile — toată lecția
// de la școală, spusă concis. Ce știm deja: numerele (seven, twelve), I go to school. Zilele: a week, Monday… Sunday,
// zilele de școală și the weekend, day în fiecare nume (Sunday de la sun, Monday de la moon); What day is it today? It’s
// Monday. today, tomorrow: Tomorrow is Tuesday.; How many days are there in a week? Lunile: a year, January… December;
// When is your birthday? My birthday is in May. Anotimpurile: a season, spring, summer, autumn, winter, lunile fiecăruia,
// ce facem în fiecare (In winter we make a snowman.), What’s your favourite season? On și in: on Monday, on Mondays (în
// fiecare luni), in May, in winter. Capcane: literă mare la zile și luni, nu la anotimpuri; Tuesday sau Thursday; autumn
// (în America: fall). Aplicăm: orarul lui Tom și calendarul zilelor de naștere. Variantele De bază și Completă:
// cl4-engleza-zile-luni-anotimpuri(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-zile-luni-anotimpuri-integral', baza: 'cl4-engleza-zile-luni-anotimpuri', titlu: 'Days, months, seasons: zilele, lunile, anotimpurile', icon: '📅', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-zile-luni-anotimpuri'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['In spring the flowers grow. In summer we go to the seaside. In autumn we go back to school. In winter we make a snowman', 'My birthday is in November. It’s in autumn. My favourite season is summer. On Saturdays I play with my friends!', 'January, February, March, April, May, June, July, August, September, October, November, December', 'On Mondays I have Maths and English. On Tuesdays I have Romanian and Music', 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'What day is it today? It’s Monday. Tomorrow is Tuesday', 'July, August, September, October, November, December', 'When is your birthday? My birthday is in May', 'January, February, March, April, May, June', 'In april I go to the park on sundays', 'In April I go to the park on sundays', 'In April I go to the park on Sundays', 'How many days are there in a week?', 'I go to school. I play in the park', 'In summer we go to the seaside', 'My favourite season is summer', 'My favourite season is Summer', 'My favourite Season is summer', 'My favourite season is winter', 'What’s your favourite season?', 'September, October, November', 'December, January, February', 'on Mondays and on Thursdays', 'My birthday is in January', 'My birthday is in October', 'My birthday is on January', 'My birthday is... October', 'On Mondays I have English', 'summer we swim in the sea', 'My birthday is in autumn', 'My birthday is in spring', 'My birthday is on autumn', 'On Monday I go to school', 'Tuesday: Romanian, Music', 'I have Music... Fridays', 'My birthday is in July', 'My birthday is in June', 'My birthday is on July', 'When is your birthday?', 'In Fridays I have Art', 'My birthday is in May', 'On fridays I have Art', 'On Fridays I have Art', 'What day is it today?', 'There are seven days', 'Friday and Saturday', 'Saturday and Sunday', 'Tomorrow is Tuesday', 'June, July, August', 'My birthday is in…', 'Tomorrow is Friday', 'go back to school', 'go to the seaside', 'March, April, May', 'Sunday and Monday', 'Today is Saturday', 'Today is Thursday', 'How old are you?', 'It’s in autumn', 'make a snowman', 'on Thursdays', 'a timetable', 'It’s Monday', 'on Tuesdays', 'the weekend', 'a birthday', 'on Fridays', 'on Mondays', 'favourite', 'in spring', 'in summer', 'In summer', 'in winter', 'on Monday', 'timetable', 'Very good', 'Wednesday', 'Well done', 'a season', 'December', 'February', 'Saturday', 'Thursday', 'tomorrow', 'English', 'January', 'October', 'Sundays', 'Tuesday', 'a week', 'a year', 'autumn', 'Friday', 'in May', 'Monday', 'spring', 'summer', 'Sunday', 'twelve', 'winter', 'April', 'Hello', 'March', 'Music', 'seven', 'today', 'fall', 'July', 'June', 'moon', 'day', 'May', 'sun', 'two', 'Yes', 'in', 'In', 'on', 'On'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Zilele săptămânii', 'Azi și mâine', 'Lunile anului', 'Anotimpurile', 'On și in', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre timp: zilele săptămânii, lunile anului, anotimpurile și cuvintele mici care stau în fața lor.', s: { obiecte: [ob('cal', '📅', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu că ziua mea de naștere e primăvara. Dar cum se spune asta în engleză?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Numerele: seven, șapte, și twelve, doisprezece. Și cum spui ce faci de obicei: I go to school. I play in the park.', s: { obiecte: [et('n7', '7 · seven', 200, 100, '#bfdbfe', 28), et('n12', '12 · twelve', 424, 100, '#bfdbfe', 28)], creta: ['I go to school.', 'I play in the park.'], cretaY: 200 } },
  { c: 'B', q: { text: 'Twelve înseamnă...', rostit: 'Ce înseamnă twelve?', var: ['doisprezece', 'douăzeci', 'doi'], corect: 'doisprezece', bine: 'Very good! twelve este doisprezece. Câte luni are anul? Exact doisprezece!', rau: 'twelve înseamnă doisprezece. Doi este two.' } },

  // Zilele săptămânii
  { cap: 2, c: 'B', poza: 'arata', t: 'Săptămâna se spune a week și are șapte zile: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.', s: { obiecte: ZILE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'De luni până vineri mergem la școală. Sâmbăta și duminica formează împreună the weekend, sfârșitul de săptămână.', s: { obiecte: cu(ZILE, ['sat', 'sun', 'wk'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Cum țin minte atâtea nume lungi?' },
  { c: 'B', poza: 'arata', t: 'Toate se termină cu day, adică zi. Unele au o poveste: Sunday vine de la sun, soarele, iar Monday, de la moon, luna de pe cer.', s: { obiecte: [ob('soare', '☀️', 'Sunday', 200, 130, 90), ob('luna', '🌙', 'Monday', 424, 130, 90)], creta: [] } },
  { c: 'B', q: { text: 'Ziua de după Wednesday este...', rostit: 'Care zi vine după Wednesday?', var: ['Thursday', 'Tuesday', 'Friday'], corect: 'Thursday', bine: 'Very good! După miercuri vine joi: Thursday.', rau: 'După miercuri, Wednesday, vine joi: Thursday.' }, s: { obiecte: ZILE } },
  { c: 'B', q: { text: 'Ce zile formează the weekend?', rostit: 'Ce zile formează the weekend?', var: ['Saturday and Sunday', 'Friday and Saturday', 'Sunday and Monday'], corect: 'Saturday and Sunday', bine: 'Well done! Sâmbăta și duminica.', rau: 'Sfârșitul de săptămână înseamnă sâmbăta și duminica: Saturday and Sunday.' } },

  // Azi și mâine
  { cap: 3, c: 'B', poza: 'arata', t: 'Întrebăm: What day is it today? Ce zi este azi? Răspundem: It’s Monday. Azi este today, iar mâine este tomorrow: Tomorrow is Tuesday.', s: { obiecte: [], creta: ['What day is it today?', 'It’s Monday.', 'Tomorrow is Tuesday.'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Mai întrebăm: How many days are there in a week? Câte zile are o săptămână? Răspundem: There are seven days.', s: { obiecte: [], creta: ['How many days are there in a week?', 'There are seven days.'], cretaY: 120 } },
  { c: 'B', q: { text: 'Today is Thursday. Tomorrow is...', rostit: 'Today is Thursday. Ce zi este tomorrow?', var: ['Friday', 'Wednesday', 'Tuesday'], corect: 'Friday', bine: 'Very good! După joi vine vineri: Tomorrow is Friday.', rau: 'Azi este joi, Thursday, deci mâine este vineri: Friday.' }, s: { obiecte: ZILE, creta: [] } },
  { c: 'B', q: { text: 'Tomorrow înseamnă...', rostit: 'Ce înseamnă tomorrow?', var: ['mâine', 'azi', 'ieri'], corect: 'mâine', bine: 'Well done! tomorrow este mâine, iar today, azi.', rau: 'tomorrow înseamnă mâine. Azi este today.' } },

  // Lunile anului
  { cap: 4, c: 'B', poza: 'arata', t: 'Anul se spune a year și are douăsprezece luni. Primele șase: January, February, March, April, May, June.', s: { obiecte: LUNI.slice(0, 6), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și celelalte șase: July, August, September, October, November, December. Seamănă mult cu lunile noastre!', s: { obiecte: LUNI } },
  { c: 'B', poza: 'arata', t: 'Ca să afli când e ziua cuiva, întrebi: When is your birthday? Răspunsul: My birthday is in May. Ziua mea este în mai.', s: { obiecte: [ob('tort', '🎂', '', 312, 100, 100)], creta: ['When is your birthday?', 'My birthday is in May.'], cretaY: 220 } },
  { c: 'B', q: { text: 'Februarie se spune...', rostit: 'Cum spui în engleză: februarie?', var: ['February', 'January', 'December'], corect: 'February', bine: 'Well done! Februarie este February.', rau: 'Februarie este February. January este ianuarie.' }, s: { obiecte: LUNI, creta: [] } },
  { c: 'B', q: { text: 'Cum spui: Ziua mea este în iulie.', rostit: 'Cum spui în engleză: Ziua mea este în iulie.', var: ['My birthday is in July.', 'My birthday is in June.', 'My birthday is on July.'], corect: 'My birthday is in July.', bine: 'Very good! Iulie este July, iar cu luna folosim in.', rau: 'Iulie se spune July, iar înaintea lunii punem in: My birthday is in July.' } },

  // Anotimpurile
  { cap: 5, c: 'B', poza: 'arata', t: 'Anotimpul se spune a season. Primăvara este spring, vara este summer, toamna este autumn, iar iarna, winter.', s: { obiecte: [ob('spring', '🌷', 'spring', 90, 150, 80), ob('summer', '☀️', 'summer', 237, 150, 80), ob('autumn', '🍂', 'autumn', 386, 150, 80), ob('winter', '❄️', 'winter', 534, 150, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La noi, fiecare anotimp are trei luni. Primăvara: March, April, May. Vara: June, July, August. Toamna: September, October, November. Iarna: December, January, February.', s: { obiecte: ANOTIMPURI } },
  { c: 'B', poza: 'arata', t: 'Spunem și ce facem în fiecare anotimp: In spring the flowers grow. In summer we go to the seaside. In autumn we go back to school. In winter we make a snowman.', s: { obiecte: [ob('a', '🌷', 'spring', 90, 130, 64), ob('b', '🏖️', 'summer', 237, 130, 64), ob('c', '🎒', 'autumn', 386, 130, 64), ob('d', '⛄', 'winter', 534, 130, 64)] } },
  { c: 'B', poza: 'arata', t: 'Și întrebăm despre anotimpul preferat: What’s your favourite season? Răspundem: My favourite season is winter.', s: { obiecte: [ob('d', '⛄', '', 312, 100, 90)], creta: ['What’s your favourite season?', 'My favourite season is winter.'], cretaY: 210 } },
  { c: 'B', q: { text: 'În ce anotimp este October?', rostit: 'În ce anotimp este luna October?', var: ['autumn', 'spring', 'winter'], corect: 'autumn', bine: 'Yes! Octombrie este toamna: autumn.', rau: 'Octombrie este o lună de toamnă, iar toamna se spune autumn.' }, s: { obiecte: ANOTIMPURI, creta: [] } },
  { c: 'B', q: { text: 'In summer we...', rostit: 'Ce facem vara, in summer?', var: ['go to the seaside', 'make a snowman', 'go back to school'], corect: 'go to the seaside', bine: 'Well done! Vara mergem la mare.', rau: 'Vara mergem la mare: In summer we go to the seaside. Omul de zăpadă îl facem iarna.' } },

  // On și in
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum, cuvintele mici. Cu zilele folosim on: On Monday I go to school. Cu lunile și anotimpurile folosim in: in May, in winter.', s: { obiecte: [et('on', 'on + Monday', 200, 110, '#bfdbfe', 30), et('in', 'in + May, winter', 424, 110, '#fde68a', 30)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru ce facem în fiecare săptămână, punem S la zi: On Mondays I have English. Adică în fiecare luni am engleză.', s: { obiecte: [], creta: ['On Monday: lunea aceasta', 'On Mondays: în fiecare luni'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'My birthday is on January.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Ianuarie este o lună, deci in: My birthday is in January. Cuvântul on îl păstrăm pentru zile.', s: { obiecte: [et('rau', 'on January', 200, 100, '#fecaca', 30, { tai: true }), et('bine', 'in January ✔', 424, 100, '#bbf7d0', 30), et('zi', 'on Monday ✔', 312, 210, '#bfdbfe', 30)], creta: [] } },
  { c: 'B', q: { text: '... summer we swim in the sea.', rostit: 'Completează: ... summer we swim in the sea. Alegi In sau On?', var: ['In', 'On'], corect: 'In', bine: 'Well done! Cu anotimpurile folosim in: In summer.', rau: 'Vara este un anotimp, iar cu anotimpurile folosim in: In summer.' } },
  { c: 'B', q: { text: 'I have Music ... Fridays.', rostit: 'Completează: I have Music... Fridays. Alegi on sau in?', var: ['on', 'in'], corect: 'on', bine: 'Very good! Cu zilele folosim on: on Fridays, în fiecare vineri.', rau: 'Vinerea este o zi, iar cu zilele folosim on: on Fridays.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană e la scris. Zilele și lunile se scriu mereu cu literă mare: Monday, May. Anotimpurile însă se scriu cu literă mică: summer.', s: { obiecte: [et('a', 'Monday, May ✔', 200, 100, '#bbf7d0', 28), et('b', 'monday, may', 424, 100, '#fecaca', 28, { tai: true }), et('c', 'summer, winter ✔', 312, 210, '#bbf7d0', 28)], creta: [] } },
  { c: 'B', q: { text: 'Care este scris corect?', var: ['In April I go to the park on Sundays.', 'In april I go to the park on sundays.', 'In April I go to the park on sundays.'], corect: 'In April I go to the park on Sundays.', bine: 'Yes! Luna și ziua au literă mare.', rau: 'Și luna, April, și ziua, Sundays, se scriu cu literă mare.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană e pentru urechi: Tuesday și Thursday sună asemănător. Tuesday este marți, iar Thursday, cu sunetul moale de la început, este joi.', s: { obiecte: [et('tue', 'Tuesday = marți', 200, 130, '#bfdbfe', 28), et('thu', 'Thursday = joi', 424, 130, '#fecdd3', 28)] } },
  { c: 'B', q: { text: 'Thursday înseamnă...', rostit: 'Ce înseamnă Thursday?', var: ['joi', 'marți', 'miercuri'], corect: 'joi', bine: 'Very good! Thursday este joi.', rau: 'Thursday înseamnă joi. Marți este Tuesday.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: toamna, autumn, se termină cu litera N, care se scrie, dar nu se aude. Dacă auzi fall, tot toamna este: așa îi spun americanii.', s: { obiecte: [et('a', '🍂 autumn', 312, 110, '#fed7aa', 32), et('b', 'American English: fall', 312, 210, '#fffbea', 24)] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată o parte din orarul lui Tom, adică timetable. Ascultă: On Mondays I have Maths and English. On Tuesdays I have Romanian and Music. Ora de sport apare pe orar cu literele P și E.', s: { obiecte: ORAR, creta: [] } },
  { c: 'B', q: { text: 'When does Tom have Music?', rostit: 'În ce zi are Tom muzică, Music?', var: ['on Tuesdays', 'on Thursdays', 'on Fridays'], corect: 'on Tuesdays', bine: 'Well done! Marțea are română și muzică.', rau: 'Pe orar scrie: Tuesday: Romanian, Music. Deci on Tuesdays.' }, s: { obiecte: cu(ORAR, 'o2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte zile pe săptămână are Tom engleză, după orar?', var: ['două', 'una', 'trei'], corect: 'două', bine: 'Yes! on Mondays and on Thursdays.', rau: 'Caută English pe orar: luni și joi. Deci două zile.' }, s: { obiecte: cu(ORAR, ['o1', 'o4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum facem calendarul zilelor de naștere din clasă. Fiecare copil spune: My birthday is in… Uite câțiva colegi.', s: { obiecte: ZN, creta: [] } },
  { c: 'B', q: { text: 'Whose birthday is in spring?', rostit: 'Ziua cui este primăvara, in spring?', var: ['Ana și Ema', 'Dan și Leo', 'Mia'], corect: 'Ana și Ema', bine: 'Very good! May și April sunt luni de primăvară.', rau: 'Primăvara are lunile March, April, May. Ana e născută în May, iar Ema, în April.' }, s: { obiecte: ZN } },
  { c: 'B', q: { text: 'Dan: My birthday is in October. It’s in...', rostit: 'Dan spune: My birthday is in October. În ce anotimp este?', var: ['autumn', 'summer', 'winter'], corect: 'autumn', bine: 'Well done! Octombrie este toamna: It’s in autumn.', rau: 'Octombrie este o lună de toamnă: It’s in autumn.' }, s: { obiecte: cu(ZN, 'dan', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'My birthday is in November. It’s in autumn. My favourite season is summer. On Saturdays I play with my friends!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai pus in la lună și la anotimp și on la zile. Acasă poți face un calendar cu zilele de naștere din familie.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'the weekend: Saturday și Sunday', 'What day is it today? It’s Monday. Tomorrow is Tuesday.', 'January, February, March, April, May, June, July, August, September, October, November, December', 'spring, summer, autumn, winter: cu literă mică', 'When is your birthday? My birthday is in May.', 'on Monday, on Mondays · in May, in winter'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['a week: o săptămână · a year: un an', 'today: azi · tomorrow: mâine', 'a season: un anotimp · favourite: preferat', 'a birthday: o zi de naștere · a timetable: un orar'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Zilele săptămânii (a week): Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Saturday + Sunday = the weekend.',
    'What day is it today? – It’s Monday. Tomorrow is Tuesday. (today = azi, tomorrow = mâine)',
    'Lunile anului (a year): January, February, March, April, May, June, July, August, September, October, November, December.',
    'Anotimpurile: spring (March, April, May), summer (June, July, August), autumn (September, October, November), winter (December, January, February).',
    'When is your birthday? – My birthday is in May. What’s your favourite season? – My favourite season is winter.',
    'On + zi: on Monday; on Mondays = în fiecare luni. In + lună sau anotimp: in May, in winter.',
    'Zilele și lunile se scriu cu literă mare; anotimpurile, cu literă mică. Tuesday = marți, Thursday = joi.',
  ],
  cuvinte: [
    { cuvant: 'a week', sens: 'o săptămână' },
    { cuvant: 'a year', sens: 'un an' },
    { cuvant: 'a season', sens: 'un anotimp' },
    { cuvant: 'today / tomorrow', sens: 'azi / mâine' },
    { cuvant: 'birthday', sens: 'zi de naștere' },
    { cuvant: 'timetable', sens: 'orar' },
  ],
  intrebari: [
    { q: 'Today is Friday. Ce zi este tomorrow?', r: 'Saturday (sâmbătă).' },
    { q: 'Completează: My birthday is ___ June.', r: 'in: My birthday is in June.' },
    { q: 'În ce anotimp sunt December, January și February?', r: 'În winter (iarna).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'On cu zilele: on Monday. In cu lunile și anotimpurile: in May, in winter. Zilele și lunile se scriu cu literă mare. Tuesday: marți. Thursday: joi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Monday înseamnă...', 'Ce înseamnă Monday?', 'luni', ['marți', 'duminică'], 'Monday este prima zi de școală a săptămânii: lunea.'),
    e('Autumn înseamnă...', 'Ce înseamnă autumn?', 'toamna', ['primăvara', 'iarna'], 'Spring: primăvara. Summer: vara. Autumn: toamna. Winter: iarna.'),
    e('Iunie se spune...', 'Cum spui în engleză: iunie?', 'June', ['July', 'January'], 'June: iunie. July: iulie.'),
    e('Tomorrow înseamnă...', 'Ce înseamnă tomorrow?', 'mâine', ['azi', 'ieri'], 'Today: azi. Tomorrow: mâine.'),
    // mediu
    e('Today is Saturday. Tomorrow is...', 'Today is Saturday. Ce zi este tomorrow?', 'Sunday', ['Friday', 'Monday'], 'După sâmbătă vine duminica.'),
    e('Cum întrebi când e ziua cuiva?', null, 'When is your birthday?', ['How old are you?', 'What day is it today?']),
    e('My birthday is ... October.', 'Completează: My birthday is... October. Alegi in sau on?', 'in', ['on']),
    e('Câte zile are săptămâna?', 'Câte zile are a week?', 'șapte', ['cinci', 'douăsprezece'], 'There are seven days in a week.'),
    e('În ce anotimp este luna March?', 'În ce anotimp este luna March?', 'spring', ['winter', 'summer'], 'Primăvara: March, April, May.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'On Fridays I have Art.', ['In Fridays I have Art.', 'On fridays I have Art.'], 'Cu zilele folosim on, iar ziua se scrie cu literă mare.'),
    e('Ziua lui Dan e în octombrie. Ce spune Dan?', null, 'My birthday is in autumn.', ['My birthday is in spring.', 'My birthday is on autumn.'], 'Octombrie este o lună de toamnă, autumn, iar cu anotimpurile folosim in.'),
    e('Care este scris corect?', null, 'My favourite season is summer.', ['My favourite season is Summer.', 'My favourite Season is summer.'], 'Anotimpurile se scriu cu literă mică.'),
    e('Thursday este ziua de după...', 'Ziua Thursday vine după...', 'Wednesday', ['Tuesday', 'Friday'], 'Thursday este joi. Înainte de joi vine miercuri: Wednesday.'),
  ];
}
