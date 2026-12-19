// Limba modernă 1 (engleză), clasa a III-a: Sărbători în familie: ziua de naștere și Crăciunul (birthday party, cake, candles, balloons, presents; When is your birthday? My birthday is in May.; We decorate the Christmas tree, we sing carols, Father Christmas). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-sarbatori', titlu: 'Birthday and Christmas: sărbători în familie', icon: '🎄', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-sarbatori-in-familie'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['At Christmas, my family is at home. We decorate the tree and we sing carols. Santa brings presents!', 'We decorate the Christmas tree and sing carols.', 'When is your birthday? My birthday is in May.', 'Merry Christmas, Mum! Merry Christmas, Dad!', 'birthday cake, candles, balloons, presents', 'My birthday is in June! I’m nine today!', 'Happy birthday! Merry Christmas!', 'We decorate the Christmas tree.', 'We decorate the Christmas tree', 'We blow out the candles.', 'My birthday is in June.', 'Birthday and Christmas', 'Happy birthday in May.', 'Happy birthday to you!', 'My birthday is in May.', 'When is your birthday?', 'Blow out the candles!', 'My birthday is in May', 'When is your birthday', 'Blow out the candles', 'a birthday party', 'Father Christmas', 'a birthday cake', 'Merry Christmas', 'We sing carols.', 'Christmas tree', 'We sing carols', 'Very good', 'Well done', 'balloons', 'December', 'decorate', 'presents', 'candles', 'January', 'carols', 'Hello', 'March', 'Santa', 'June', 'When', 'May', 'Yes'];
export const CAPITOLE = ['Pornim', 'Birthday party', 'When is your birthday?', 'Christmas', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi vorbim despre două sărbători pe care le petrecem cu familia: ziua de naștere și Crăciunul.' },
  { c: 'C', poza: 'bucuros', t: 'Ce bine! Crăciunul e sărbătoarea mea preferată!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'De ziua de naștere facem o petrecere: a birthday party. Avem un tort, a birthday cake, cu lumânări, candles.', s: { obiecte: rand([['tort', '🎂', 'birthday cake'], ['lumanari', '🕯️', 'candles']], 130, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Mai avem baloane, balloons, și cadouri, presents.', s: { obiecte: rand([['tort', '🎂', 'birthday cake'], ['baloane', '🎈', 'balloons'], ['cadouri', '🎁', 'presents']], 130, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Toți cântă Happy birthday to you! Apoi sărbătoritul suflă în lumânări. Prietenii strigă: Blow out the candles! Suflă în lumânări!', s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 130, m: 140 }], creta: ['Blow out the candles!'], cretaY: 300 } },
  { c: 'B', q: { text: '🎁 Presents înseamnă...', rostit: 'Ce înseamnă presents?', var: ['cadouri', 'baloane', 'lumânări'], corect: 'cadouri', bine: 'Very good! presents sunt cadourile.', rau: 'presents înseamnă cadouri. Baloanele sunt balloons, lumânările sunt candles.' }, s: { obiecte: [{ k: 'cadouri', e: '🎁', x: 312, y: 150, m: 130 }], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să afli când e ziua cuiva, întrebi: When is your birthday? Când este ziua ta? Răspunsul: My birthday is in May. Ziua mea este în mai.', s: { obiecte: [{ k: 'calendar', e: '📅', x: 312, y: 110, m: 100 }], creta: ['When is your birthday?', 'My birthday is in May.'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Lunile în engleză seamănă cu cele românești, dar se scriu mereu cu literă mare: January, March, May, June, December.', s: { obiecte: [{ k: 'calendar', e: '📅', x: 560, y: 60, m: 60 }], creta: ['January, February, March, April,', 'May, June, July, August,', 'September, October,', 'November, December'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'My birthday is in June! I’m nine today!' },
  { c: 'B', q: { text: 'When is your birthday? înseamnă...', rostit: 'Ce înseamnă When is your birthday?', var: ['Când e ziua ta?', 'Câți ani ai?', 'Unde e petrecerea?'], corect: 'Când e ziua ta?', bine: 'Well done! When înseamnă când.', rau: 'When is your birthday? înseamnă: când e ziua ta?' }, s: { obiecte: [{ k: 'calendar', e: '📅', x: 312, y: 150, m: 120 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'De Crăciun, toată familia împodobește bradul: We decorate the Christmas tree.', s: { obiecte: [{ k: 'brad', e: '🎄', x: 312, y: 120, m: 140 }], creta: ['We decorate the Christmas tree.'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Copiii cântă colinde: We sing carols. Iar Moș Crăciun, Father Christmas, sau mai simplu Santa, aduce cadouri sub brad.', s: { obiecte: rand([['brad', '🎄', 'Christmas tree'], ['mos', '🎅', 'Father Christmas'], ['cadouri', '🎁', 'presents']], 130, { m: 100 }), creta: ['We sing carols.'], cretaY: 300 } },
  { c: 'B', q: { text: '🎄 Cum spui: împodobim bradul?', rostit: 'Cum spui în engleză: împodobim bradul?', var: ['We decorate the Christmas tree.', 'We blow out the candles.', 'We sing carols.'], corect: 'We decorate the Christmas tree.', bine: 'Yes! decorate înseamnă a împodobi.', rau: 'Împodobim bradul se spune: We decorate the Christmas tree.' }, s: { obiecte: [{ k: 'brad', e: '🎄', x: 312, y: 150, m: 140 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ana povestește cum e Crăciunul la ea acasă: At Christmas, my family is at home. We decorate the tree and we sing carols. Santa brings presents!', s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana', x: 560, y: 60, m: 70 }], creta: ['At Christmas, my family is at home.', 'We decorate the tree', 'and we sing carols.', 'Santa brings presents!'], cretaY: 100 } },
  { c: 'B', q: { text: 'Ce face familia Anei de Crăciun?', var: ['cântă colinde', 'suflă în lumânări', 'merge la mare'], corect: 'cântă colinde', bine: 'Very good! We sing carols, cântăm colinde.', rau: 'Ana spune: We sing carols. Adică: cântăm colinde.' } },
  { c: 'C', poza: 'bucuros', t: 'Merry Christmas, Mum! Merry Christmas, Dad!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la ziua de naștere avem tort, lumânări, baloane și cadouri. De Crăciun împodobim bradul și cântăm colinde.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Birthday and Christmas', randuri: ['birthday cake, candles, balloons, presents', 'When is your birthday? My birthday is in May.', 'We decorate the Christmas tree and sing carols.', 'Happy birthday! Merry Christmas!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Candles: lumânări. Balloons: baloane. Presents: cadouri. Carols: colinde. Father Christmas sau Santa: Moș Crăciun. When is your birthday: când e ziua ta?' });
  return [
    e('Candles înseamnă...', 'Ce înseamnă candles?', 'lumânări', ['baloane', 'cadouri']),
    e('🎈 Balloons înseamnă...', 'Ce înseamnă balloons?', 'baloane', ['tort', 'colinde']),
    e('Carols înseamnă...', 'Ce înseamnă carols?', 'colinde', ['cadouri', 'brazi']),
    e('Blow out the candles! înseamnă...', 'Ce înseamnă Blow out the candles?', 'Suflă în lumânări!', ['Aprinde lumânările!', 'Taie tortul!']),
    e('Ziua ta e în mai. Ce răspunzi?', 'When is your birthday? Ziua ta e în mai. Ce răspunzi?', 'My birthday is in May.', ['My birthday is in June.', 'Happy birthday in May.']),
    e('Moș Crăciun se spune...', 'Cum se spune Moș Crăciun, în engleză?', 'Father Christmas', ['Merry Christmas', 'Christmas tree']),
  ];
}
