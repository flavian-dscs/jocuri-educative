// Limba modernă 1 (engleză), clasa a IV-a: Zilele săptămânii, lunile și anotimpurile (Monday… Sunday, the weekend;
// What day is it today? It’s Monday.; January… December; My birthday is in May.; spring, summer, autumn, winter;
// on Monday, in May, in summer; zilele și lunile cu literă mare). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-zile-luni-anotimpuri', titlu: 'Days, months, seasons: zilele, lunile, anotimpurile', icon: '📅', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-zile-luni-anotimpuri'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'July, August, September, October, November, December', 'Monday, Tuesday, Wednesday, Thursday, Friday', 'January, February, March, April, May, June', 'My birthday is in May. It’s in spring!', 'In summer we go to the seaside', 'September, October, November', 'December, January, February', 'In winter we make a snowman', 'On Monday I go to school', 'My birthday is in July', 'My birthday is in June', 'My birthday is on July', 'Days, months, seasons', 'Monday I go to school', 'My birthday is in May', 'What day is it today?', 'Friday and Saturday', 'Saturday and Sunday', 'June, July, August', 'March, April, May', 'Sunday and Monday', 'It’s Monday', 'the weekend', 'in summer', 'on Monday', 'September', 'Very good', 'Well done', 'December', 'November', 'Saturday', 'Thursday', 'in July', 'January', 'October', 'Tuesday', 'August', 'autumn', 'Friday', 'in May', 'Monday', 'spring', 'summer', 'Sunday', 'winter', 'April', 'Hello', 'March', 'July', 'May', 'Yes', 'in', 'In', 'on', 'On'];
export const CAPITOLE = ['Pornim', 'Zilele', 'Lunile', 'Anotimpurile', 'Regula'];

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

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm zilele săptămânii, lunile anului și anotimpurile, în engleză.', s: { obiecte: [ob('cal', '📅', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu că ziua mea de naștere e în mai! Dar cum se spune mai în engleză?' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Săptămâna are șapte zile: Monday, Tuesday, Wednesday, Thursday, Friday, apoi Saturday și Sunday. Sâmbăta și duminica formează împreună the weekend.', s: { obiecte: ZILE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: What day is it today? Ce zi este azi? Răspundem: It’s Monday. Iar când spunem ce facem într-o zi, folosim on: On Monday I go to school.', s: { obiecte: [], creta: ['What day is it today?', 'It’s Monday.', 'On Monday I go to school.'], cretaY: 100 } },
  { c: 'B', q: { text: 'Ziua de după Monday este...', rostit: 'Care zi vine după Monday?', var: ['Tuesday', 'Thursday', 'Sunday'], corect: 'Tuesday', bine: 'Very good! După luni vine marți: Tuesday.', rau: 'După Monday, luni, vine Tuesday, marți. Thursday este joi.' }, s: { obiecte: ZILE, creta: [] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Anul are douăsprezece luni. Seamănă mult cu lunile noastre: January, February, March, April, May, June.', s: { obiecte: LUNI.slice(0, 6), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și celelalte șase: July, August, September, October, November, December.', s: { obiecte: LUNI } },
  { c: 'B', poza: 'arata', t: 'Pentru o lună folosim in: My birthday is in May. Ziua mea este în mai. Atenție: în engleză, zilele și lunile se scriu mereu cu literă mare!', s: { obiecte: [ob('tort', '🎂', '', 312, 100, 100)], creta: ['My birthday is in May.'], cretaY: 230 } },
  { c: 'B', q: { text: 'Decembrie se spune...', rostit: 'Cum spui în engleză: decembrie?', var: ['December', 'November', 'September'], corect: 'December', bine: 'Well done! Decembrie este December.', rau: 'Decembrie este December. November este noiembrie.' }, s: { obiecte: LUNI } },
  { c: 'B', q: { text: 'Cum spui: Ziua mea este în iulie.', rostit: 'Cum spui în engleză: Ziua mea este în iulie.', var: ['My birthday is in July.', 'My birthday is on July.', 'My birthday is in June.'], corect: 'My birthday is in July.', bine: 'Very good! La lună folosim in: in July.', rau: 'Iulie este July, iar la lună folosim in: My birthday is in July.' }, s: { obiecte: [ob('tort', '🎂', '', 312, 150, 120)] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Anotimpurile: primăvara este spring, vara este summer, toamna este autumn, iar iarna, winter.', s: { obiecte: [ob('spring', '🌷', 'spring', 90, 150, 80), ob('summer', '☀️', 'summer', 237, 150, 80), ob('autumn', '🍂', 'autumn', 386, 150, 80), ob('winter', '❄️', 'winter', 534, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'La noi, primăvara are lunile March, April, May. Vara: June, July, August. Toamna: September, October, November. Iarna: December, January, February.', s: { obiecte: ANOTIMPURI } },
  { c: 'B', poza: 'arata', t: 'Și la anotimpuri folosim in: In winter we make a snowman. Iarna facem un om de zăpadă. In summer we go to the seaside. Vara mergem la mare.', s: { obiecte: [ob('om', '⛄', 'in winter', 200, 140, 100), ob('mare', '🏖️', 'in summer', 424, 140, 100)] } },
  { c: 'B', q: { text: 'În ce anotimp este October?', rostit: 'În ce anotimp este luna October?', var: ['autumn', 'spring', 'winter'], corect: 'autumn', bine: 'Yes! Octombrie este toamna: autumn.', rau: 'Octombrie este o lună de toamnă, iar toamna se spune autumn.' }, s: { obiecte: ANOTIMPURI } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: My birthday is in May. It’s in spring!' },
  { c: 'B', q: { text: 'Ce zile formează the weekend?', rostit: 'Ce zile formează the weekend?', var: ['Saturday and Sunday', 'Friday and Saturday', 'Sunday and Monday'], corect: 'Saturday and Sunday', bine: 'Well done! Sâmbăta și duminica sunt the weekend.', rau: 'the weekend înseamnă sâmbăta și duminica: Saturday and Sunday.' }, s: { obiecte: ZILE } },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte zilele, lunile, anotimpurile și cuvintele mici dinaintea lor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Days, months, seasons', randuri: ['Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'Lunile, de la January la December, se scriu cu literă mare.', 'spring, summer, autumn, winter', 'on Monday · in May · in summer'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Spring: primăvara. Summer: vara. Autumn: toamna. Winter: iarna. On cu zilele, in cu lunile și anotimpurile.' });
  return [
    e('Friday înseamnă...', 'Ce înseamnă Friday?', 'vineri', ['joi', 'sâmbătă']),
    e('Winter înseamnă...', 'Ce înseamnă winter?', 'iarna', ['vara', 'toamna']),
    e('Martie se spune...', 'Cum spui în engleză: martie?', 'March', ['May', 'April']),
    e('Ziua dinainte de Sunday este...', 'Care zi vine înainte de Sunday?', 'Saturday', ['Monday', 'Friday']),
    e('... Monday I go to school.', 'Completează: ... Monday I go to school. Alegi On sau In?', 'On', ['In']),
    e('August este o lună de...', 'Luna August este...', 'summer', ['winter', 'spring']),
  ];
}
