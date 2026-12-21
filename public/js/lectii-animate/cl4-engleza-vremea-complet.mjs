// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: vremea – What’s the weather like?; sunny, cloudy, windy, foggy,
// stormy; It’s raining. It’s snowing.; hot, warm, cool, cold; Is it raining? Yes, it is. No, it isn’t.; vremea în
// anotimpuri (In winter it’s cold.); ce luăm cu noi (Take your umbrella! Put on your coat!); capcanele: It’s nu lipsește
// (It’s sunny, nu Is sunny), sunny și sun, hot și warm; aplicăm: harta vremii din România și jurnalul vremii pe o
// săptămână. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-vremea-complet', baza: 'cl4-engleza-vremea', titlu: 'What’s the weather like? Cum e vremea?', icon: '🌦️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-vremea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Good morning! Today it’s cold and windy. In the evening it’s snowing. Put on your coat and your scarf!', 'In winter it’s cold and it’s snowing. In summer it’s hot and sunny', 'It’s cold. Put on your coat and your scarf!', 'It’s sunny, cloudy, windy, foggy, stormy', 'Is it raining? Yes, it is. No, it isn’t', 'Take your umbrella! Put on your coat!', 'It’s raining. Take your umbrella!', 'It’s snowing. Take your umbrella!', 'It’s sunny. Let’s go to the park!', 'It’s hot. Take your sunglasses!', 'It’s snowing. Put on your coat!', 'It’s sunny and hot. Put on your', 'It’s sunny. Put on your hat!', 'It’s warm. Put on your hat!', 'It’s cold and it’s raining', 'It’s raining. It’s snowing', 'It’s stormy. Stay at home!', 'What’s the weather like in', 'What’s the weather like?', 'Is cold and is raining', 'It’s cold and snowing', 'It’s cloudy and cold', 'It’s cloud and cold', 'It’s cold and windy', 'It’s cool and windy', 'It’s foggy and cold', 'Is cloudy and cold', 'It’s hot and sunny', 'Put on your coat!', 'Yes, it snowing', 'Is it raining?', 'Is it snowing?', 'The sun is hot', 'It’s raining', 'it’s snowing', 'It’s snowing', 'No, it isn’t', 'it’s cloudy', 'It’s cloudy', 'It’s stormy', 'the weather', 'it’s foggy', 'It’s foggy', 'it’s sunny', 'It’s sunny', 'it’s windy', 'It’s windy', 'Yes, it is', 'in autumn', 'in summer', 'It’s cold', 'It’s warm', 'It’s wind', 'No, it is', 'Very good', 'Well done', 'Is windy', 'It’s hot', 'It’s sun', 'stormy', 'foggy', 'Hello', 'scarf', 'sunny', 'coat', 'cold', 'cool', 'It’s', 'warm', 'wind', 'and', 'fog', 'hat', 'hot', 'sun', 'Yes', 'In', 'it'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const VREMEA = [
  ob('sunny', '☀️', 'sunny', 90, 100, 64), ob('cloudy', '☁️', 'cloudy', 237, 100, 64), ob('windy', '💨', 'windy', 386, 100, 64), ob('foggy', '🌫️', 'foggy', 534, 100, 64),
  ob('raining', '🌧️', 'raining', 150, 250, 64), ob('snowing', '🌨️', 'snowing', 312, 250, 64), ob('stormy', '⛈️', 'stormy', 474, 250, 64),
];
// harta vremii (orașele, așezate aproximativ ca pe hartă)
const HARTA = [
  et('titlu', 'Weather in Romania', 312, 30, '#fde68a', 20),
  ob('cluj', '🌨️', 'Cluj', 200, 120, 56), ob('iasi', '☁️', 'Iași', 470, 100, 56), ob('brasov', '💨', 'Brașov', 350, 190, 56),
  ob('timisoara', '🌫️', 'Timișoara', 90, 200, 56), ob('bucuresti', '🌧️', 'București', 400, 290, 56), ob('constanta', '☀️', 'Constanța', 560, 270, 56),
];
// jurnalul vremii pe o săptămână
const JURNAL = [
  ['mon', 'Mon', '☀️'], ['tue', 'Tue', '☁️'], ['wed', 'Wed', '🌧️'], ['thu', 'Thu', '🌧️'], ['fri', 'Fri', '💨'],
].flatMap(([k, z, e], i) => [et(`${k}z`, z, 90 + i * 111, 100, '#fffbea', 22), ob(k, e, '', 90 + i * 111, 180, 60)]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre vreme. Învățăm să spunem cum este vremea, cât de cald sau de frig este și ce luăm cu noi. La sfârșit citim harta vremii.', s: { obiecte: [ob('vreme', '🌦️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Bunicul se uită în fiecare seară la buletinul meteo, ca să știe dacă plouă a doua zi.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine face! Azi vei înțelege și tu un buletin meteo în engleză.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Vremea se spune the weather. Întrebăm: What’s the weather like? Răspundem, de exemplu: It’s sunny. Este însorit. It’s cloudy. Este înnorat. It’s windy. Bate vântul.', s: { obiecte: VREMEA.slice(0, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când e ceață: It’s foggy. Când e furtună, cu tunete și fulgere: It’s stormy.', s: { obiecte: VREMEA.filter((o) => ['foggy', 'stormy'].includes(o.k)).map((o, i) => ({ ...o, x: 200 + i * 224, y: 140, m: 100 })) } },
  { c: 'B', poza: 'arata', t: 'Pentru ce se întâmplă chiar acum spunem: It’s raining. Plouă. It’s snowing. Ninge.', s: { obiecte: VREMEA } },
  { c: 'B', q: { text: '🌫️ Nu se vede nimic pe stradă. What’s the weather like?', rostit: 'Nu se vede nimic pe stradă, totul e alb ca laptele. What’s the weather like?', var: ['It’s foggy.', 'It’s stormy.', 'It’s sunny.'], corect: 'It’s foggy.', bine: 'Very good! Ceața se spune fog, deci It’s foggy.', rau: 'Când e ceață, spunem It’s foggy. stormy înseamnă furtună.' }, s: { obiecte: [ob('foggy', '🌫️', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Temperatura: foarte cald este hot, plăcut și călduț este warm, răcoros este cool, iar frig este cold.', s: { obiecte: [ob('hot', '🥵', 'hot', 90, 140, 70), ob('warm', '🙂', 'warm', 237, 140, 70), ob('cool', '🍃', 'cool', 386, 140, 70), ob('cold', '🥶', 'cold', 534, 140, 70)] } },
  { c: 'B', poza: 'arata', t: 'Le putem lega cu and: It’s cold and windy. Și putem spune vremea din fiecare anotimp: In winter it’s cold and it’s snowing. In summer it’s hot and sunny.', s: { obiecte: [ob('iarna', '🌨️🥶', 'in winter', 200, 110, 70), ob('vara', '☀️🥵', 'in summer', 424, 110, 70)], creta: ['In winter it’s cold.', 'In summer it’s hot and sunny.'], cretaY: 230 } },
  { c: 'B', q: { text: '🍂 In autumn...', rostit: 'Cum e adesea vremea toamna, in autumn?', var: ['It’s cool and windy.', 'It’s hot and sunny.', 'It’s cold and snowing.'], corect: 'It’s cool and windy.', bine: 'Well done! Toamna e adesea răcoare și bate vântul.', rau: 'Toamna e de obicei răcoare, cool, și bate vântul. Căldura mare e vara, iar ninsoarea, iarna.' } },
  { c: 'B', poza: 'arata', t: 'Ca să afli dacă plouă, întrebi: Is it raining? Răspunsurile scurte sunt: Yes, it is. Sau: No, it isn’t.', s: { obiecte: [], creta: ['Is it raining?', 'Yes, it is.', 'No, it isn’t.'], cretaY: 100 } },
  { c: 'B', q: { text: '☀️ Is it raining?', rostit: 'Afară e soare. Is it raining?', var: ['No, it isn’t.', 'Yes, it is.', 'No, it is.'], corect: 'No, it isn’t.', bine: 'Very good! E soare, deci nu plouă: No, it isn’t.', rau: 'Afară e soare și nu plouă, deci răspundem: No, it isn’t.' }, s: { obiecte: [ob('sunny', '☀️', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și ce luăm cu noi? It’s raining. Take your umbrella! It’s cold. Put on your coat and your scarf! It’s sunny. Put on your hat!', s: { obiecte: [ob('u', '☂️', 'umbrella', 130, 140, 80), ob('c', '🧥🧣', 'coat, scarf', 312, 140, 80), ob('h', '👒', 'hat', 494, 140, 80)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu ești prezentatorul meteo, {nume}! Uită-te pe tablă și spune cum este vremea.', s: { obiecte: [ob('a', '🌧️', '', 200, 140, 110), ob('b', '🥶', '', 424, 140, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Is cold and is raining.' },
  { c: 'B', poza: 'arata', t: 'Aproape! În engleză nu uităm cuvântul mic it: It’s cold and it’s raining. La noi spunem doar: este frig. În engleză spunem It’s cold.', s: { obiecte: [et('rau', 'Is cold.', 200, 110, '#fecaca', 32, { tai: true }), et('bine', 'It’s cold. ✔', 424, 110, '#bbf7d0', 32)], creta: ['It’s cold and it’s raining.'], cretaY: 220 } },
  { c: 'B', q: { text: '🌧️ Ce îi spui prietenului care pleacă?', rostit: 'Plouă tare, iar prietenul tău pleacă acasă. Ce îi spui?', var: ['It’s raining. Take your umbrella!', 'It’s sunny. Put on your hat!', 'It’s snowing. Take your umbrella!'], corect: 'It’s raining. Take your umbrella!', bine: 'Well done! Plouă, deci are nevoie de umbrelă.', rau: 'Plouă, deci îi spui: It’s raining. Take your umbrella!' } },
  { c: 'B', q: { text: 'Is it snowing? (afară ninge)', rostit: 'Afară ninge. Is it snowing?', var: ['Yes, it is.', 'No, it isn’t.', 'Yes, it snowing.'], corect: 'Yes, it is.', bine: 'Very good! Ninge, deci: Yes, it is.', rau: 'Afară ninge, deci răspundem scurt: Yes, it is.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană ai văzut-o: nu uităm It’s. Spunem It’s sunny, It’s raining. Fără It’s, propoziția e greșită.', s: { obiecte: [et('bine', 'It’s sunny. ✔', 312, 100, '#bbf7d0', 32), et('rau', 'Is sunny.', 312, 200, '#fecaca', 32, { tai: true })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: sun este soarele, iar sunny înseamnă însorit. Spunem The sun is hot, dar despre vreme spunem It’s sunny, nu It’s sun.', s: { obiecte: [et('sun', '☀️ the sun = soarele', 312, 100, '#fde68a', 28), et('sunny', 'It’s sunny = e însorit', 312, 200, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['It’s windy.', 'It’s wind.', 'Is windy.'], corect: 'It’s windy.', bine: 'Yes! It’s și cuvântul cu Y la sfârșit: It’s windy.', rau: 'Despre vreme spunem It’s windy. wind este vântul, nu cum e vremea.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: hot și warm. hot înseamnă foarte cald, cum e vara la prânz. warm înseamnă plăcut, călduț, cum e o zi frumoasă de primăvară.', s: { obiecte: [ob('hot', '🥵', 'hot: foarte cald', 200, 140, 90), ob('warm', '🌷', 'warm: călduț', 424, 140, 90)] } },
  { c: 'B', q: { text: '🌷 O zi frumoasă de aprilie, nici frig, nici prea cald.', rostit: 'O zi frumoasă de aprilie: nici frig, nici prea cald. Ce spui?', var: ['It’s warm.', 'It’s hot.', 'It’s cold.'], corect: 'It’s warm.', bine: 'Well done! Plăcut și călduț: warm.', rau: 'Când e plăcut, nici frig, nici prea cald, spunem It’s warm. hot înseamnă foarte cald.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată harta vremii în România. Ascultă buletinul: In Cluj it’s snowing. In Iași it’s cloudy. In Brașov it’s windy. In Constanța it’s sunny.', s: { obiecte: HARTA, creta: [] } },
  { c: 'B', q: { text: 'What’s the weather like in București?', rostit: 'What’s the weather like in București? Uită-te pe hartă.', var: ['It’s raining.', 'It’s snowing.', 'It’s foggy.'], corect: 'It’s raining.', bine: 'Very good! La București plouă.', rau: 'Lângă București este un nor cu ploaie: It’s raining.' }, s: { obiecte: cu(HARTA, 'bucuresti', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde e ceață?', rostit: 'În ce oraș e ceață, It’s foggy?', var: ['Timișoara', 'Cluj', 'Constanța'], corect: 'Timișoara', bine: 'Well done! In Timișoara it’s foggy.', rau: 'Ceața are semnul norișorului cenușiu. Este la Timișoara.' }, s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Ana merge la Cluj. Ce îi spui?', var: ['It’s snowing. Put on your coat!', 'It’s sunny. Put on your hat!', 'It’s hot. Take your sunglasses!'], corect: 'It’s snowing. Put on your coat!', bine: 'Yes! La Cluj ninge, deci e nevoie de haină.', rau: 'La Cluj ninge. Ana are nevoie de haină: Put on your coat!' }, s: { obiecte: cu(HARTA, 'cluj', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum ține și tu un jurnal al vremii, cinci zile la rând. Desenează semnul vremii și scrie propoziția. Uite jurnalul Miei.', s: { obiecte: JURNAL, creta: ['Monday: It’s sunny.', 'Wednesday: It’s raining.'], cretaY: 240 } },
  { c: 'B', q: { text: 'În câte zile a plouat, în jurnalul Miei?', var: ['două', 'una', 'trei'], corect: 'două', bine: 'Very good! Miercuri și joi: It’s raining.', rau: 'Caută norul cu ploaie: este miercuri și joi. Deci două zile.' }, s: { obiecte: cu(JURNAL, ['wed', 'thu'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Good morning! Today it’s cold and windy. In the evening it’s snowing. Put on your coat and your scarf!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo, ai fost un prezentator meteo adevărat! N-ai uitat niciun It’s.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre vreme.', s: { obiecte: [], creta: [], card: { titlu: '⭐ What’s the weather like?', randuri: ['It’s sunny, cloudy, windy, foggy, stormy.', 'It’s raining. It’s snowing.', 'hot · warm · cool · cold', 'Is it raining? Yes, it is. No, it isn’t.', 'Take your umbrella! Put on your coat!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Despre vreme spunem mereu It’s: It’s sunny, It’s raining. Hot: foarte cald. Warm: călduț. Cool: răcoros. Cold: frig. Is it raining? Yes, it is. No, it isn’t.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Foggy înseamnă...', 'Ce înseamnă foggy?', 'ceață', ['furtună', 'vânt']),
    b('Stormy înseamnă...', 'Ce înseamnă stormy?', 'furtună', ['ninsoare', 'soare']),
    b('Răcoros se spune...', 'Cum spui în engleză: răcoros?', 'cool', ['hot', 'warm']),
    // mediu
    e('🌨️ Is it snowing? Afară ninge.', 'Afară ninge. Is it snowing?', 'Yes, it is.', ['No, it isn’t.', 'Yes, it snowing.']),
    e('In summer...', 'Cum este de obicei vremea vara, in summer?', 'It’s hot and sunny.', ['It’s cold and snowing.', 'It’s foggy and cold.']),
    e('It’s sunny and hot. Put on your...', 'It’s sunny and hot. Put on your... Ce îți pui?', 'hat', ['coat', 'scarf']),
    // de gândire
    e('Care propoziție e corectă?', null, 'It’s cloudy and cold.', ['Is cloudy and cold.', 'It’s cloud and cold.'], 'Nu uităm It’s, iar înnorat se spune cloudy.'),
    e('⛈️ Afară tună și fulgeră. Ce spui?', null, 'It’s stormy. Stay at home!', ['It’s sunny. Let’s go to the park!', 'It’s warm. Put on your hat!'], 'Când e furtună, stormy, e mai bine să rămânem în casă.'),
  ];
}
