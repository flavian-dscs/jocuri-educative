// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): cum e vremea — toată lecția de la școală, spusă concis.
// Ce știm deja: anotimpurile, hainele (a coat, a hat). Vremea: the weather, What’s the weather like? It’s sunny.; cuvintele
// făcute cu Y (sun – sunny, cloud – cloudy, wind – windy, fog – foggy, storm – stormy); rain, snow: It’s raining. It’s
// snowing. (și rainy, snowy), a rainbow; legăm cu and: It’s cloudy and windy. Temperatura: hot, warm, cool, cold; vremea
// în fiecare anotimp. Întrebări: Is it raining? Yes, it is. No, it isn’t. Is it cold? Ce luăm cu noi: Take your umbrella!
// Put on your coat, your scarf and your gloves! Put on your hat and your sunglasses! Capcane: It’s nu lipsește, sun și
// sunny, hot și warm. Aplicăm: harta vremii din România, jurnalul vremii, buletinul meteo. Variantele De bază și Completă:
// cl4-engleza-vremea(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-vremea-integral', baza: 'cl4-engleza-vremea', titlu: 'What’s the weather like? Cum e vremea?', icon: '🌦️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-vremea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['In spring it’s warm. In summer it’s hot and sunny. In autumn it’s cool and windy. In winter it’s cold and it’s snowing', 'Good morning! Today it’s cold and windy. In the evening it’s snowing. Put on your coat and your scarf!', 'In winter it’s cold. In summer it’s hot and sunny', 'Put on your coat, your scarf and your gloves!', 'It’s sunny, but it’s cold. Put on your coat!', 'It’s sunny, cloudy, windy, foggy, stormy', 'Is it raining? Yes, it is. No, it isn’t', 'Take your umbrella! Put on your coat!', 'Put on your hat and your sunglasses!', 'What’s the weather like? It’s sunny', 'It’s raining. Take your umbrella!', 'It’s sunny. Let’s go to the park!', 'It’s sunny. Take your sunglasses!', 'It’s hot. Take your sunglasses!', 'It’s snowing. Put on your coat!', 'It’s sunny and hot. Put on your', 'spring, summer, autumn, winter', 'It’s cold. Put on your scarf!', 'It’s sunny. Put on your hat!', 'It’s raining and it’s windy', 'It’s warm. Put on your hat!', 'It’s cold and it’s raining', 'It’s hot. Put on your hat!', 'It’s raining. It’s snowing', 'It’s stormy. Stay at home!', 'What’s the weather like in', 'No, it isn’t. It’s cloudy', 'What’s the weather like?', 'It’s raining. Take your', 'No, it isn’t. It’s cold', 'Is cold and is raining', 'It’s snowing and foggy', 'It’s cloudy and windy', 'It’s cold and snowing', 'It’s windy and cloudy', 'What day is it today?', 'Is it hot in winter?', 'It’s cloudy and cold', 'No, it is. It’s cold', 'Yes, it is. It’s hot', 'It’s cloud and cold', 'It’s cool and windy', 'It’s foggy and cold', 'Take your umbrella!', 'Is cloudy and cold', 'Is it sunny today?', 'It’s hot and sunny', 'It’s sunny and hot', 'Put on your coat!', 'What’s your name?', 'It’s sunny today', 'Yes, it snowing', 'Is it raining?', 'Is it snowing?', 'Is sunny today', 'It’s sun today', 'It’s raining', 'it’s snowing', 'It’s snowing', 'No, it isn’t', 'Yes, it cold', 'a rainy day', 'a snowy day', 'an umbrella', 'Is it cold?', 'it’s cloudy', 'It’s cloudy', 'It’s stormy', 'the weather', 'it’s foggy', 'It’s foggy', 'it’s sunny', 'It’s sunny', 'it’s windy', 'It’s windy', 'sunglasses', 'Yes, it is', 'a rainbow', 'in autumn', 'in summer', 'It’s cold', 'It’s snow', 'It’s warm', 'It’s wind', 'No, it is', 'Very good', 'Well done', 'Is windy', 'It’s hot', 'It’s sun', 'umbrella', 'a cloud', 'a scarf', 'a storm', 'a coat', 'autumn', 'cloudy', 'gloves', 'stormy', 'summer', 'winter', 'a hat', 'cloud', 'foggy', 'Hello', 'storm', 'sunny', 'windy', 'coat', 'cold', 'cool', 'It’s', 'rain', 'snow', 'warm', 'wind', 'and', 'but', 'fog', 'hat', 'hot', 'sun', 'Yes', 'In', 'it'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cum e vremea', 'Plouă, ninge', 'Cald sau frig', 'Întrebăm despre vreme', 'Ce luăm cu noi', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// cuvintele cu Y: din ce e pe cer, cum e vremea
const CU_Y = [
  et('a', '☀️ sun → sunny', 170, 80, '#fde68a', 24), et('b', '☁️ cloud → cloudy', 454, 80, '#e5e7eb', 24),
  et('c', '💨 wind → windy', 170, 170, '#bfdbfe', 24), et('d', '🌫️ fog → foggy', 454, 170, '#e5e7eb', 24),
  et('e', '⛈️ storm → stormy', 312, 260, '#ddd6fe', 24),
];
const TEMP = [ob('hot', '🥵', 'hot', 90, 140, 70), ob('warm', '🙂', 'warm', 237, 140, 70), ob('cool', '🍃', 'cool', 386, 140, 70), ob('cold', '🥶', 'cold', 534, 140, 70)];
// harta vremii (orașele, așezate aproximativ ca pe hartă)
const HARTA = [
  et('titlu', 'Weather in Romania', 312, 30, '#fde68a', 20),
  ob('cluj', '🌨️', 'Cluj', 200, 120, 56), ob('iasi', '☁️', 'Iași', 470, 100, 56), ob('brasov', '💨', 'Brașov', 350, 190, 56),
  ob('timisoara', '🌫️', 'Timișoara', 90, 200, 56), ob('bucuresti', '🌧️', 'București', 400, 290, 56), ob('constanta', '☀️', 'Constanța', 560, 270, 56),
];
// jurnalul vremii pe cinci zile
const JURNAL = [
  ['mon', 'Monday', '☀️'], ['tue', 'Tuesday', '☁️'], ['wed', 'Wednesday', '🌧️'], ['thu', 'Thursday', '🌧️'], ['fri', 'Friday', '💨'],
].flatMap(([k, z, e], i) => [et(`${k}z`, z, 72 + i * 120, 100, '#fffbea', 16), ob(k, e, '', 72 + i * 120, 180, 60)]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre vreme: cum o descriem, cât de cald sau de frig este, cum întrebăm despre ea și ce luăm cu noi.', s: { obiecte: [ob('vreme', '🌦️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Bunicul se uită în fiecare seară la buletinul meteo, ca să știe dacă plouă a doua zi.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Anotimpurile: spring, summer, autumn, winter. Și câteva haine: a coat, o haină groasă, și a hat, o pălărie sau o căciulă.', s: { obiecte: [ob('spring', '🌷', 'spring', 90, 100, 60), ob('summer', '☀️', 'summer', 237, 100, 60), ob('autumn', '🍂', 'autumn', 386, 100, 60), ob('winter', '❄️', 'winter', 534, 100, 60), ob('coat', '🧥', 'a coat', 200, 250, 64), ob('hat', '👒', 'a hat', 424, 250, 64)], creta: [] } },
  { c: 'B', q: { text: 'Winter înseamnă...', rostit: 'Ce înseamnă winter?', var: ['iarna', 'vara', 'toamna'], corect: 'iarna', bine: 'Very good! winter este iarna.', rau: 'winter înseamnă iarna. Vara este summer, iar toamna, autumn.' } },

  // Cum e vremea
  { cap: 2, c: 'B', poza: 'arata', t: 'Vremea se spune the weather. Întrebăm: What’s the weather like? Cum este vremea? Răspundem mereu cu It’s: It’s sunny. Este însorit.', s: { obiecte: [ob('sunny', '☀️', 'It’s sunny.', 312, 120, 110)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Multe cuvinte despre vreme se fac dintr-un alt cuvânt, cu Y la sfârșit. Soarele, sun, dă sunny. Norul, cloud, dă cloudy, înnorat. Vântul, wind, dă windy: bate vântul.', s: { obiecte: CU_Y.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'La fel, ceața, fog, dă foggy: It’s foggy. E ceață. Iar furtuna, storm, dă stormy: It’s stormy. E furtună, cu tunete și fulgere.', s: { obiecte: CU_Y } },
  { c: 'B', q: { text: '☁️ What’s the weather like?', rostit: 'Cerul e plin de nori. What’s the weather like?', var: ['It’s cloudy.', 'It’s sunny.', 'It’s windy.'], corect: 'It’s cloudy.', bine: 'Well done! Norul este cloud, deci It’s cloudy.', rau: 'Când cerul e plin de nori, spunem It’s cloudy. sunny înseamnă însorit.' }, s: { obiecte: [ob('cloudy', '☁️', '', 312, 150, 130)] } },
  { c: 'B', q: { text: '🌫️ Nu se vede nimic pe stradă. What’s the weather like?', rostit: 'Nu se vede nimic pe stradă, totul e alb ca laptele. What’s the weather like?', var: ['It’s foggy.', 'It’s stormy.', 'It’s sunny.'], corect: 'It’s foggy.', bine: 'Very good! Ceața se spune fog, deci It’s foggy.', rau: 'Când e ceață, spunem It’s foggy. stormy înseamnă furtună.' }, s: { obiecte: [ob('foggy', '🌫️', '', 312, 150, 130)] } },

  // Plouă, ninge
  { cap: 3, c: 'B', poza: 'arata', t: 'Ploaia este rain, iar zăpada, snow. Când se întâmplă chiar acum, spunem: It’s raining. Plouă. It’s snowing. Ninge.', s: { obiecte: [ob('raining', '🌧️', 'It’s raining.', 200, 130, 100), ob('snowing', '🌨️', 'It’s snowing.', 424, 130, 100)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O zi ploioasă este a rainy day, iar una cu multă zăpadă, a snowy day. După ploaie, uneori apare pe cer curcubeul: a rainbow.', s: { obiecte: [ob('rainy', '☔', 'a rainy day', 130, 130, 80), ob('snowy', '⛄', 'a snowy day', 312, 130, 80), ob('rainbow', '🌈', 'a rainbow', 494, 130, 80)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă afară plouă și bate vântul în același timp?' },
  { c: 'B', poza: 'arata', t: 'Legi cele două cu and, adică și: It’s raining and it’s windy. Sau mai scurt: It’s cloudy and windy.', s: { obiecte: [ob('a', '🌧️', '', 230, 100, 80), ob('b', '💨', '', 394, 100, 80)], creta: ['It’s raining and it’s windy.', 'It’s cloudy and windy.'], cretaY: 200 } },
  { c: 'B', q: { text: '🌨️ Afară ninge chiar acum.', rostit: 'Afară ninge chiar acum. Ce spui?', var: ['It’s snowing.', 'It’s raining.', 'It’s snow.'], corect: 'It’s snowing.', bine: 'Very good! Ninge acum: It’s snowing.', rau: 'Pentru ninsoarea de acum spunem It’s snowing. snow este doar zăpada.' }, s: { obiecte: [ob('s', '🌨️', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: '🌈 A rainbow înseamnă...', rostit: 'Ce înseamnă a rainbow?', var: ['un curcubeu', 'o ploaie', 'un nor'], corect: 'un curcubeu', bine: 'Well done! a rainbow este curcubeul de după ploaie.', rau: 'a rainbow înseamnă un curcubeu. Ploaia este rain, iar norul, a cloud.' } },

  // Cald sau frig
  { cap: 4, c: 'B', poza: 'arata', t: 'Temperatura: foarte cald este hot, plăcut și călduț este warm, răcoros este cool, iar frig este cold.', s: { obiecte: TEMP, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Așa e de obicei vremea la noi, în fiecare anotimp: In spring it’s warm. In summer it’s hot and sunny. In autumn it’s cool and windy. In winter it’s cold and it’s snowing.', s: { obiecte: [], creta: ['In spring it’s warm.', 'In summer it’s hot and sunny.', 'In autumn it’s cool and windy.', 'In winter it’s cold and it’s snowing.'], cretaY: 80 } },
  { c: 'B', q: { text: '🥶 Cold înseamnă...', rostit: 'Ce înseamnă cold?', var: ['frig', 'cald', 'răcoros'], corect: 'frig', bine: 'Very good! It’s cold: e frig.', rau: 'cold înseamnă frig. Cald este hot sau warm, iar răcoros, cool.' }, s: { obiecte: [ob('cold', '🥶', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: '🍂 In autumn...', rostit: 'Cum e adesea vremea toamna, in autumn?', var: ['It’s cool and windy.', 'It’s hot and sunny.', 'It’s cold and snowing.'], corect: 'It’s cool and windy.', bine: 'Well done! Toamna e adesea răcoare și bate vântul.', rau: 'Toamna e de obicei răcoare, cool, și bate vântul. Căldura mare e vara, iar ninsoarea, iarna.' } },

  // Întrebăm despre vreme
  { cap: 5, c: 'B', poza: 'arata', t: 'Ca să afli dacă plouă, întrebi: Is it raining? Răspunsurile scurte sunt: Yes, it is. sau No, it isn’t.', s: { obiecte: [], creta: ['Is it raining?', 'Yes, it is.', 'No, it isn’t.'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'La fel cu celelalte: Is it cold? Yes, it is. Is it sunny today? No, it isn’t. It’s cloudy.', s: { obiecte: [], creta: ['Is it cold? Yes, it is.', 'Is it sunny today?', 'No, it isn’t. It’s cloudy.'], cretaY: 100 } },
  { c: 'B', q: { text: '☀️ Is it raining?', rostit: 'Afară e soare. Is it raining?', var: ['No, it isn’t.', 'Yes, it is.', 'No, it is.'], corect: 'No, it isn’t.', bine: 'Very good! E soare, deci nu plouă: No, it isn’t.', rau: 'Afară e soare și nu plouă, deci răspundem: No, it isn’t.' }, s: { obiecte: [ob('sunny', '☀️', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: '❄️ Is it cold?', rostit: 'Iarna, afară e ger. Is it cold?', var: ['Yes, it is.', 'No, it isn’t.', 'Yes, it cold.'], corect: 'Yes, it is.', bine: 'Well done! E ger, deci: Yes, it is.', rau: 'Când e ger, răspundem scurt: Yes, it is.' }, s: { obiecte: [ob('ger', '❄️', '', 312, 150, 130)] } },

  // Ce luăm cu noi
  { cap: 6, c: 'B', poza: 'arata', t: 'Vremea ne spune ce să luăm cu noi. Umbrela este an umbrella. It’s raining. Take your umbrella! Plouă. Ia-ți umbrela!', s: { obiecte: [ob('u', '☂️', 'an umbrella', 312, 130, 110)], creta: ['It’s raining. Take your umbrella!'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Când e frig: Put on your coat, your scarf and your gloves! Pune-ți haina, fularul și mănușile. Când e soare și cald: Put on your hat and your sunglasses! Pune-ți pălăria și ochelarii de soare.', s: { obiecte: [ob('c', '🧥', 'coat', 90, 130, 64), ob('s', '🧣', 'scarf', 237, 130, 64), ob('g', '🧤', 'gloves', 386, 130, 64), ob('o', '🕶️', 'sunglasses', 534, 130, 64)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă iarna e soare, dar e ger?' },
  { c: 'B', poza: 'arata', t: 'Atunci spui cu but, adică dar: It’s sunny, but it’s cold. Put on your coat! Soarele de iarnă nu încălzește prea tare.', s: { obiecte: [ob('a', '☀️', '', 230, 100, 80), ob('b', '🥶', '', 394, 100, 80)], creta: ['It’s sunny, but it’s cold.', 'Put on your coat!'], cretaY: 200 } },
  { c: 'B', q: { text: '🌧️ It’s raining. Take your...', rostit: 'It’s raining. Take your... Ce iei cu tine?', var: ['umbrella', 'sunglasses', 'hat'], corect: 'umbrella', bine: 'Very good! Când plouă, luăm umbrela.', rau: 'Când plouă, luăm umbrela: Take your umbrella!' } },
  { c: 'B', q: { text: '❄️ Ce îi spui prietenului, iarna?', rostit: 'E iarnă, iar prietenul tău iese afară. Ce îi spui?', var: ['It’s cold. Put on your scarf!', 'It’s hot. Put on your hat!', 'It’s sunny. Take your sunglasses!'], corect: 'It’s cold. Put on your scarf!', bine: 'Well done! Iarna e frig, deci fularul e de folos.', rau: 'Iarna e frig: It’s cold. Put on your scarf!' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: nu uităm It’s. La noi spunem doar: plouă, e frig. În engleză spunem mereu It’s raining, It’s cold.', s: { obiecte: [et('bine', 'It’s cold. ✔', 312, 100, '#bbf7d0', 32), et('rau', 'Is cold.', 312, 200, '#fecaca', 32, { tai: true })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Is cold and is raining.' },
  { c: 'B', poza: 'arata', t: 'Ai uitat cuvântul mic it! Corect: It’s cold and it’s raining.', s: { obiecte: [], creta: ['It’s cold and it’s raining.'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: sun este soarele, iar sunny înseamnă însorit. Despre vreme spunem It’s sunny, nu It’s sun. La fel: It’s windy, nu It’s wind.', s: { obiecte: [et('sun', '☀️ the sun = soarele', 312, 100, '#fde68a', 28), et('sunny', 'It’s sunny = e însorit', 312, 200, '#bbf7d0', 28)], creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: hot și warm. hot înseamnă foarte cald, ca vara la prânz. warm înseamnă plăcut, călduț, ca o zi frumoasă de primăvară.', s: { obiecte: [ob('hot', '🥵', 'hot: foarte cald', 200, 140, 90), ob('warm', '🌷', 'warm: călduț', 424, 140, 90)] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['It’s windy.', 'It’s wind.', 'Is windy.'], corect: 'It’s windy.', bine: 'Yes! It’s și cuvântul cu Y la sfârșit: It’s windy.', rau: 'Despre vreme spunem It’s windy. wind este vântul, nu cum e vremea.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: '🌷 O zi frumoasă de aprilie, nici frig, nici prea cald.', rostit: 'O zi frumoasă de aprilie: nici frig, nici prea cald. Ce spui?', var: ['It’s warm.', 'It’s hot.', 'It’s cold.'], corect: 'It’s warm.', bine: 'Well done! Plăcut și călduț: warm.', rau: 'Când e plăcut, nici frig, nici prea cald, spunem It’s warm. hot înseamnă foarte cald.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată harta vremii în România. Ascultă buletinul: In Cluj it’s snowing. In Iași it’s cloudy. In Brașov it’s windy. In Constanța it’s sunny.', s: { obiecte: HARTA, creta: [] } },
  { c: 'B', q: { text: 'What’s the weather like in București?', rostit: 'What’s the weather like in București? Uită-te pe hartă.', var: ['It’s raining.', 'It’s snowing.', 'It’s foggy.'], corect: 'It’s raining.', bine: 'Very good! La București plouă.', rau: 'Lângă București este un nor cu ploaie: It’s raining.' }, s: { obiecte: cu(HARTA, 'bucuresti', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde e ceață?', rostit: 'În ce oraș e ceață, It’s foggy?', var: ['Timișoara', 'Cluj', 'Constanța'], corect: 'Timișoara', bine: 'Well done! In Timișoara it’s foggy.', rau: 'Ceața are semnul norișorului cenușiu. Este la Timișoara.' }, s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Ana merge la Cluj. Ce îi spui?', var: ['It’s snowing. Put on your coat!', 'It’s sunny. Put on your hat!', 'It’s hot. Take your sunglasses!'], corect: 'It’s snowing. Put on your coat!', bine: 'Yes! La Cluj ninge, deci e nevoie de haină.', rau: 'La Cluj ninge. Ana are nevoie de haină: Put on your coat!' }, s: { obiecte: cu(HARTA, 'cluj', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum ține și tu un jurnal al vremii, cinci zile la rând. Desenează semnul vremii și scrie propoziția. Uite jurnalul Miei.', s: { obiecte: JURNAL, creta: ['Monday: It’s sunny.', 'Wednesday: It’s raining.'], cretaY: 240 } },
  { c: 'B', q: { text: 'În câte zile a plouat, în jurnalul Miei?', var: ['două', 'una', 'trei'], corect: 'două', bine: 'Very good! Miercuri și joi: It’s raining.', rau: 'Caută norul cu ploaie: este miercuri și joi. Deci două zile.' }, s: { obiecte: cu(JURNAL, ['wed', 'thu'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Good morning! Today it’s cold and windy. In the evening it’s snowing. Put on your coat and your scarf!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo, ai fost un prezentator meteo adevărat! N-ai uitat niciun It’s.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['What’s the weather like? It’s sunny.', 'It’s sunny, cloudy, windy, foggy, stormy.', 'It’s raining. It’s snowing. · a rainbow', 'hot · warm · cool · cold', 'Is it raining? Yes, it is. No, it isn’t.', 'Take your umbrella! Put on your coat!', 'In winter it’s cold. In summer it’s hot and sunny.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['the weather: vremea', 'fog: ceața · a storm: o furtună', 'a rainbow: un curcubeu', 'an umbrella: o umbrelă · gloves: mănuși', 'a scarf: un fular · sunglasses: ochelari de soare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Întrebăm: What’s the weather like? Răspundem mereu cu It’s: It’s sunny.',
    'Cuvintele cu Y: sun → sunny (însorit), cloud → cloudy (înnorat), wind → windy (bate vântul), fog → foggy (ceață), storm → stormy (furtună).',
    'Ce se întâmplă acum: It’s raining (plouă). It’s snowing (ninge). Legăm cu and: It’s cold and windy.',
    'Temperatura: hot (foarte cald), warm (călduț), cool (răcoros), cold (frig).',
    'Is it raining? – Yes, it is. / No, it isn’t.',
    'Ce luăm: Take your umbrella! Put on your coat, your scarf and your gloves! Put on your hat and your sunglasses!',
    'In winter it’s cold and it’s snowing. In summer it’s hot and sunny.',
  ],
  cuvinte: [
    { cuvant: 'the weather', sens: 'vremea' },
    { cuvant: 'a cloud / cloudy', sens: 'un nor / înnorat' },
    { cuvant: 'fog / foggy', sens: 'ceață / cețos' },
    { cuvant: 'a rainbow', sens: 'un curcubeu' },
    { cuvant: 'an umbrella', sens: 'o umbrelă' },
    { cuvant: 'gloves, a scarf', sens: 'mănuși, un fular' },
  ],
  intrebari: [
    { q: 'Cum întrebi în engleză cum este vremea?', r: 'What’s the weather like?' },
    { q: 'Afară plouă. Ce spui?', r: 'It’s raining. Take your umbrella!' },
    { q: 'Ce înseamnă warm și ce înseamnă hot?', r: 'warm = călduț, plăcut; hot = foarte cald.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Despre vreme spunem mereu It’s: It’s sunny, It’s raining. Hot: foarte cald. Warm: călduț. Cool: răcoros. Cold: frig. Is it raining? Yes, it is. No, it isn’t.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Sunny înseamnă...', 'Ce înseamnă sunny?', 'însorit', ['înnorat', 'ploios'], 'Sun este soarele, iar sunny înseamnă însorit.'),
    e('Foggy înseamnă...', 'Ce înseamnă foggy?', 'ceață', ['furtună', 'vânt'], 'Fog: ceață. Foggy: e ceață.'),
    e('Răcoros se spune...', 'Cum spui în engleză: răcoros?', 'cool', ['hot', 'warm']),
    e('Umbrela se spune...', 'Cum spui în engleză: umbrela?', 'an umbrella', ['a scarf', 'a rainbow'], 'Umbrella: umbrelă. Scarf: fular. Rainbow: curcubeu.'),
    // mediu
    e('🌨️ Is it snowing? Afară ninge.', 'Afară ninge. Is it snowing?', 'Yes, it is.', ['No, it isn’t.', 'Yes, it snowing.']),
    e('In summer...', 'Cum este de obicei vremea vara, in summer?', 'It’s hot and sunny.', ['It’s cold and snowing.', 'It’s foggy and cold.']),
    e('It’s sunny and hot. Put on your...', 'It’s sunny and hot. Put on your... Ce îți pui?', 'hat', ['coat', 'gloves'], 'Când e soare și cald, ne punem pălăria.'),
    e('Cum întrebi cum este vremea?', null, 'What’s the weather like?', ['What day is it today?', 'What’s your name?']),
    e('💨☁️ Bate vântul și e înnorat.', 'Bate vântul și e înnorat. Ce spui?', 'It’s windy and cloudy.', ['It’s sunny and hot.', 'It’s snowing and foggy.']),
    // de gândire
    e('Care propoziție e corectă?', null, 'It’s cloudy and cold.', ['Is cloudy and cold.', 'It’s cloud and cold.'], 'Nu uităm It’s, iar înnorat se spune cloudy.'),
    e('⛈️ Afară tună și fulgeră. Ce spui?', null, 'It’s stormy. Stay at home!', ['It’s sunny. Let’s go to the park!', 'It’s warm. Put on your hat!'], 'Când e furtună, stormy, e mai bine să rămânem în casă.'),
    e('Care propoziție e corectă?', null, 'It’s sunny today.', ['It’s sun today.', 'Is sunny today.'], 'Despre vreme: It’s și cuvântul cu Y: sunny.'),
    e('Is it hot in winter?', 'Iarna, la noi: Is it hot in winter?', 'No, it isn’t. It’s cold.', ['Yes, it is. It’s hot.', 'No, it is. It’s cold.'], 'Iarna e frig, deci răspundem No, it isn’t.'),
  ];
}
