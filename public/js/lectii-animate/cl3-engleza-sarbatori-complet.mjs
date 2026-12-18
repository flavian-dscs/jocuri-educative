// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: sărbători în familie – petrecerea de ziua de naștere
// (birthday cake, candles, balloons, presents; We play games. We eat cake. We open the presents. Here is your present!
// Thank you!); When is your birthday? My birthday is in May. How old are you? I’m nine.; lunile, cu in (in May) și
// zilele, cu on (on Saturday); Crăciunul: Christmas Eve, Christmas Day, We decorate the Christmas tree, lights, a star,
// snow, We make a snowman, We sing carols, Father Christmas / Santa; capcanele: candles sau carols, a present – two
// presents, Happy birthday sau Merry Christmas; aplicăm: invitația Miei la petrecere și textul lui Leo despre
// Crăciunul în familia lui. Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-sarbatori-complet', baza: 'cl3-engleza-sarbatori', titlu: 'Birthday and Christmas: sărbători în familie', icon: '🎄', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-sarbatori-in-familie'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['On Christmas Eve, we decorate the tree. We sing carols. On Christmas Day, I open my presents. I love Christmas!', 'Come to my birthday party! It is on Saturday, at three o’clock. We play games and eat cake! Love, Mia.', 'My birthday is in March! We play games and we eat cake!', 'On Christmas Eve, we decorate the tree and sing carols.', 'a birthday party: cake, candles, balloons, presents', 'We play games. We eat cake. We open the presents.', 'When is your birthday? My birthday is in May.', 'I love Christmas too! Merry Christmas, Leo!', 'On Christmas Eve, we decorate the tree', 'Happy birthday! Merry Christmas!', 'We decorate the Christmas tree', 'How old are you? I’m nine.', 'My birthday is in October.', 'on: on Saturday, on Sunday', 'My birthday is on March!', 'My birthday is in July.', 'My birthday is in June.', 'My birthday is in March', 'My birthday is on July.', 'a candle, nine candles', 'Birthday and Christmas', 'My birthday is in May.', 'When is your birthday?', 'Blow out the candles!', 'Here is your present!', 'We open the presents', 'in May, in October', 'It is on Saturday', 'We make a snowman', 'a birthday party', 'at three o’clock', 'Father Christmas', 'How old are you?', 'On Christmas Eve', 'a birthday cake', 'Merry Christmas', 'on: on Saturday', 'Happy birthday', 'three presents', 'We sing carols', 'Christmas Day', 'Christmas Eve', 'three present', 'We play games', 'nine candles', 'three carols', 'I’m in May.', 'in Saturday', 'nine candle', 'nine carols', 'on Saturday', 'We eat cake', 'in: in May', 'Thank you!', 'a present', 'Christmas', 'I’m nine.', 'Love, Mia', 'Very good', 'Well done', 'balloons', 'December', 'I’m ten.', 'in March', 'on March', 'presents', 'Saturday', 'candles', 'October', 'snowman', 'a star', 'carols', 'lights', 'on May', 'Hello', 'Santa', 'make', 'open', 'snow', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const PETRECERE = rand([['tort', '🎂', 'birthday cake'], ['lumanari', '🕯️', 'candles'], ['baloane', '🎈', 'balloons'], ['cadouri', '🎁', 'presents']], 110, { m: 90 });
const CRACIUN = rand([['lumini', '✨', 'lights'], ['stea', '⭐', 'a star'], ['zapada', '❄️', 'snow'], ['om', '⛄', 'snowman']], 110, { m: 90 });
const bun = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#bbf7d0', m: 32, x: 312, y, ...alt });
const gresit = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fecdd3', tai: true, m: 32, x: 312, y, ...alt });
// invitația Miei și textul lui Leo (texte originale)
const INVITATIA = ['Come to my birthday party!', 'It is on Saturday,', "at three o'clock.", 'We play games and eat cake!', 'Love, Mia'];
const LEO = ['On Christmas Eve, we decorate the tree.', 'We sing carols.', 'On Christmas Day, I open my presents.', 'I love Christmas!'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre sărbătorile în familie: ziua de naștere și Crăciunul. Învățăm cuvinte noi și povestim ce facem la aceste sărbători.', s: { obiecte: [{ k: 'tort', e: '🎂', x: 200, y: 150, m: 120 }, { k: 'brad', e: '🎄', x: 424, y: 150, m: 120 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Happy birthday! Merry Christmas! Pe acestea le știu!' },
  { c: 'B', poza: 'arata', t: 'Bravo! Azi mergem mai departe. Spunem când e ziua noastră, invităm prieteni la petrecere și povestim cum e Crăciunul la noi acasă.', s: { obiecte: [{ k: 'tort', e: '🎂', l: 'ziua noastră', x: 130, y: 150, m: 90 }, { k: 'invit', e: '💌', l: 'invitația', x: 312, y: 150, m: 90 }, { k: 'brad', e: '🎄', l: 'Crăciunul', x: 494, y: 150, m: 90 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim petrecerea, a birthday party. Tortul este a birthday cake, lumânările sunt candles, baloanele sunt balloons, iar cadourile sunt presents.', s: { obiecte: PETRECERE, creta: ['a birthday party'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'La petrecere facem multe lucruri. We play games: ne jucăm. We eat cake: mâncăm tort. We open the presents: deschidem cadourile.', s: { obiecte: rand([['joc', '🎲', 'play games'], ['tort', '🎂', 'eat cake'], ['cadouri', '🎁', 'open the presents']], 100, { m: 90 }), creta: ['We play games.', 'We eat cake.', 'We open the presents.'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Când îi dai cadoul sărbătoritului, spui: Here is your present! Adică: poftim cadoul tău! El îți răspunde: Thank you!', s: { obiecte: [{ k: 'cadouri', e: '🎁', x: 312, y: 110, m: 110 }], creta: ['Here is your present!', 'Thank you!'], cretaY: 230 } },
  { c: 'B', q: { text: 'We open the presents. înseamnă...', rostit: 'Ce înseamnă We open the presents?', var: ['deschidem cadourile', 'mâncăm tortul', 'ne jucăm'], corect: 'deschidem cadourile', bine: 'Very good! open înseamnă a deschide, iar presents sunt cadourile.', rau: 'open înseamnă a deschide. We open the presents: deschidem cadourile.' }, s: { obiecte: [{ k: 'cadouri', e: '🎁', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să afli când e ziua cuiva, întrebi: When is your birthday? Răspunzi cu luna: My birthday is in May. Iar vârsta o întrebi așa: How old are you? I’m nine.', s: { obiecte: [{ k: 'calendar', e: '📅', x: 560, y: 60, m: 64 }], creta: ['When is your birthday?', 'My birthday is in May.', 'How old are you?', "I'm nine."], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Luna o spunem așa: in May, in October. Iată toate cele douăsprezece luni. Fiecare se scrie cu literă mare.', s: { obiecte: [{ k: 'calendar', e: '📅', x: 560, y: 60, m: 64 }], creta: ['January, February, March, April,', 'May, June, July, August,', 'September, October,', 'November, December'], cretaY: 110 } },
  { c: 'B', q: { text: 'My birthday is in October. Când este ziua?', rostit: 'My birthday is in October. Când este ziua?', var: ['în octombrie', 'în august', 'în decembrie'], corect: 'în octombrie', bine: 'Well done! October este octombrie. Seamănă mult cu cuvântul nostru.', rau: 'October înseamnă octombrie. Decembrie se spune December.' }, s: { obiecte: [{ k: 'calendar', e: '📅', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum Crăciunul, Christmas. Seara dinainte se numește Christmas Eve, Ajunul Crăciunului. Atunci împodobim bradul: We decorate the Christmas tree.', s: { obiecte: [{ k: 'brad', e: '🎄', x: 312, y: 110, m: 130 }], creta: ['Christmas Eve', 'We decorate the Christmas tree.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pe brad punem luminițe, lights, și în vârf o stea, a star. Afară e zăpadă, snow, iar copiii fac un om de zăpadă: We make a snowman.', s: { obiecte: CRACIUN, creta: ['We make a snowman.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Seara cântăm colinde: We sing carols. Moș Crăciun, Father Christmas sau Santa, lasă cadouri sub brad. A doua zi, Christmas Day, toată familia stă împreună.', s: { obiecte: rand([['brad', '🎄', 'Christmas tree'], ['mos', '🎅', 'Father Christmas'], ['cadouri', '🎁', 'presents']], 110, { m: 90 }), creta: ['We sing carols.', 'Christmas Day'], cretaY: 250 } },
  { c: 'B', q: { text: 'Christmas Eve înseamnă...', rostit: 'Ce înseamnă Christmas Eve?', var: ['Ajunul Crăciunului', 'ziua de naștere', 'Anul Nou'], corect: 'Ajunul Crăciunului', bine: 'Very good! Christmas Eve este seara dinaintea Crăciunului, Ajunul.', rau: 'Christmas Eve este Ajunul Crăciunului, seara când împodobim bradul.' }, s: { obiecte: [{ k: 'brad', e: '🎄', x: 312, y: 150, m: 130 }], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Mia te întreabă: When is your birthday? Ce îi răspunzi, dacă ziua ta e în martie?', s: { obiecte: [{ k: 'mia', e: '👧', l: 'Mia', x: 312, y: 100, m: 100 }], creta: ['When is your birthday?'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'My birthday is on March!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Cu lunile spunem in March, nu on March: My birthday is in March. Cu zilele săptămânii spunem on: on Saturday, on Sunday.', s: { obiecte: [gresit('g1', 'on March', 70), bun('g2', 'in March', 160), bun('g3', 'on Saturday', 250)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'My birthday is in March! We play games and we eat cake!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Acum povestește-i Miei ce faceți iarna, de Crăciun.', s: { obiecte: CRACIUN, creta: [] } },
  { c: 'B', q: { text: '⛄ Cum spui: facem un om de zăpadă?', rostit: 'Cum spui în engleză: facem un om de zăpadă?', var: ['We make a snowman.', 'We sing carols.', 'We eat cake.'], corect: 'We make a snowman.', bine: 'Yes! make înseamnă a face, iar snowman este omul de zăpadă.', rau: 'Facem un om de zăpadă se spune: We make a snowman.' }, s: { obiecte: [{ k: 'om', e: '⛄', x: 312, y: 150, m: 130 }], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: candles și carols încep la fel. Candles sunt lumânările de pe tort. Carols sunt colindele pe care le cântăm.', s: { obiecte: [{ k: 'lumanari', e: '🕯️', l: 'candles', x: 170, y: 150, m: 110 }, { k: 'colinde', e: '🎶', l: 'carols', x: 454, y: 150, m: 110 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un singur cadou este a present. Mai multe cadouri sunt presents, cu litera S la final. La fel: a candle, nine candles.', s: { obiecte: [{ k: 'cadouri', e: '🎁', l: 'a present', x: 170, y: 110, m: 90 }, { k: 'multe', e: '🎁🎁🎁', l: 'presents', x: 454, y: 110, m: 70 }], creta: ['a candle, nine candles'], cretaY: 250 } },
  { c: 'B', q: { text: '🎂 Pe tort sunt nouă lumânări. Cum spui?', rostit: 'Pe tort sunt nouă lumânări. Cum spui în engleză?', var: ['nine candles', 'nine candle', 'nine carols'], corect: 'nine candles', bine: 'Very good! Sunt mai multe lumânări, deci candles, cu litera S.', rau: 'Lumânările sunt candles, cu S, pentru că sunt mai multe: nine candles. Carols sunt colindele.' }, s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană este urarea. De ziua cuiva spunem Happy birthday! De Crăciun spunem Merry Christmas! Nu amestecăm urările.', s: { obiecte: [bun('g1', 'Happy birthday!', 80), bun('g2', 'Merry Christmas!', 170), gresit('g3', 'Merry birthday!', 260)], creta: [] } },
  { c: 'B', q: { text: '🎄 E seara de Crăciun. Ce urăm familiei?', rostit: 'E seara de Crăciun. Ce urăm familiei?', var: ['Merry Christmas!', 'Happy birthday!', 'Blow out the candles!'], corect: 'Merry Christmas!', bine: 'Well done! De Crăciun urăm Merry Christmas, Crăciun fericit!', rau: 'De Crăciun urăm Merry Christmas. Happy birthday spunem de ziua cuiva.' }, s: { obiecte: [{ k: 'brad', e: '🎄', x: 312, y: 150, m: 130 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Mia trimite prietenilor o invitație: Come to my birthday party! It is on Saturday, at three o’clock. We play games and eat cake! Love, Mia.', s: { obiecte: [{ k: 'invit', e: '💌', x: 560, y: 60, m: 64 }], creta: INVITATIA, cretaY: 70 } },
  { c: 'B', q: { text: 'Când este petrecerea Miei?', var: ['sâmbătă', 'duminică', 'luni'], corect: 'sâmbătă', bine: 'Very good! on Saturday înseamnă sâmbătă.', rau: 'Mia scrie: It is on Saturday. Saturday înseamnă sâmbătă.' } },
  { c: 'B', q: { text: 'La ce oră începe petrecerea?', var: ['la ora trei', 'la ora cinci', 'la ora nouă'], corect: 'la ora trei', bine: 'Yes! at three o’clock înseamnă la ora trei.', rau: 'Mia scrie: at three o’clock. Adică la ora trei.' } },
  { c: 'B', poza: 'arata', t: 'Leo povestește cum e Crăciunul în familia lui: On Christmas Eve, we decorate the tree. We sing carols. On Christmas Day, I open my presents. I love Christmas!', s: { obiecte: [{ k: 'leo', e: '👦', l: 'Leo', x: 560, y: 60, m: 64 }], creta: LEO, cretaY: 90 } },
  { c: 'B', q: { text: 'Când împodobește Leo bradul?', var: ['în Ajunul Crăciunului', 'de ziua lui', 'vara'], corect: 'în Ajunul Crăciunului', bine: 'Well done! On Christmas Eve, în Ajunul Crăciunului.', rau: 'Leo scrie: On Christmas Eve, we decorate the tree. Adică în Ajunul Crăciunului.' } },
  { c: 'C', poza: 'bucuros', t: 'I love Christmas too! Merry Christmas, Leo!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată pe scurt ce am învățat. Cu aceste cuvinte poți povesti despre sărbătorile din familia ta!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Birthday and Christmas', randuri: ['a birthday party: cake, candles, balloons, presents', 'We play games. We eat cake. We open the presents.', 'When is your birthday? My birthday is in May.', 'Lunile cu in: in May. Zilele cu on: on Saturday.', 'On Christmas Eve, we decorate the tree and sing carols.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Candles: lumânări. Carols: colinde. Presents: cadouri. Lunile cu in: in May. Zilele cu on: on Saturday. Christmas Eve: Ajunul Crăciunului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('⭐ A star înseamnă...', 'Ce înseamnă a star?', 'o stea', ['un brad', 'o lumânare'], 'Steaua din vârful bradului este a star.'),
    b('⛄ Snowman înseamnă...', 'Ce înseamnă snowman?', 'om de zăpadă', ['Moș Crăciun', 'zăpadă'], 'Snow este zăpada, iar snowman este omul de zăpadă.'),
    b('We play games. înseamnă...', 'Ce înseamnă We play games?', 'Ne jucăm.', ['Mâncăm tort.', 'Cântăm colinde.'], 'Play înseamnă a se juca, iar games sunt jocurile.'),
    // mediu
    e('Ziua ta e în iulie. Ce spui?', null, 'My birthday is in July.', ['My birthday is on July.', 'My birthday is in June.'], 'Iulie este July, iar cu lunile folosim in.'),
    e('🎁 Cum spui: trei cadouri?', 'Cum spui în engleză: trei cadouri?', 'three presents', ['three present', 'three carols'], 'Mai multe cadouri: presents, cu S la final.'),
    e('Christmas Day înseamnă...', 'Ce înseamnă Christmas Day?', 'ziua de Crăciun', ['Ajunul Crăciunului', 'Anul Nou'], 'Christmas Eve este Ajunul, iar Christmas Day este ziua de Crăciun.'),
    // de gândire
    e('💌 Petrecerea e sâmbătă. Ce scrii în invitație?', 'Petrecerea e sâmbătă. Ce scrii în invitație?', 'on Saturday', ['in Saturday', 'on May'], 'Cu zilele săptămânii folosim on: on Saturday.'),
    e('How old are you? Ai zece ani. Ce răspunzi?', 'How old are you? Ai zece ani. Ce răspunzi?', 'I’m ten.', ['I’m in May.', 'I’m nine.'], 'How old are you întreabă vârsta. Răspundem: I’m ten.'),
  ];
}
