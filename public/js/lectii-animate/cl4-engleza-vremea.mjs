// Limba modernă 1 (engleză), clasa a IV-a: Cum e vremea? (the weather; What’s the weather like? It’s sunny. It’s cloudy.
// It’s windy. It’s raining. It’s snowing.; hot, warm, cold: It’s cold and windy.; ce luăm cu noi: Take your umbrella!
// Put on your coat!; un buletin meteo scurt). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-vremea', titlu: 'What’s the weather like? Cum e vremea?', icon: '🌦️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-vremea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Good morning! Today it’s cloudy and cold. In the evening it’s raining. Take your umbrella!', 'It’s sunny and warm. I can play in the park!', 'Take your umbrella! Put on your coat!', 'It’s hot and sunny. Put on your hat!', 'It’s sunny. It’s cloudy. It’s windy', 'It’s raining. Take your umbrella!', 'It’s cold. Put on your coat!', 'It’s raining. It’s snowing', 'Today it’s cloudy and cold', 'What’s the weather like?', 'It’s cloudy and raining', 'It’s raining. Take your', 'It’s cold. Put on your', 'It’s cold and snowing', 'It’s warm and raining', 'What day is it today?', 'It’s cold and windy', 'Take your umbrella!', 'It’s hot and sunny', 'cold and snowing', 'What time is it?', 'cloudy and cold', 'It’s raining', 'It’s snowing', 'It’s cloudy', 'the weather', 'It’s sunny', 'It’s windy', 'sunglasses', 'It’s cold', 'It’s warm', 'Very good', 'Well done', 'It’s hot', 'umbrella', 'sandals', 'snowing', 'cloudy', 'Hello', 'windy', 'coat', 'cold', 'warm', 'wind', 'and', 'hat', 'hot'];
export const CAPITOLE = ['Pornim', 'Cum e vremea?', 'Cald și frig', 'Ce luăm cu noi', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const VREMEA = [
  ob('sunny', '☀️', 'sunny', 130, 100, 70), ob('cloudy', '☁️', 'cloudy', 312, 100, 70), ob('windy', '💨', 'windy', 494, 100, 70),
  ob('raining', '🌧️', 'raining', 220, 250, 70), ob('snowing', '🌨️', 'snowing', 404, 250, 70),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi vorbim despre vreme. Învățăm să întrebăm cum este vremea și să răspundem în engleză.', s: { obiecte: [ob('vreme', '🌦️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Azi-dimineață a plouat, iar acum e soare. Vremea se schimbă repede!' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Vremea se spune the weather. Întrebăm: What’s the weather like? Cum este vremea? Când e soare, răspundem: It’s sunny.', s: { obiecte: [ob('sunny', '☀️', 'sunny', 312, 100, 110)], creta: ['What’s the weather like?', 'It’s sunny.'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Când cerul e plin de nori: It’s cloudy. Când bate vântul: It’s windy.', s: { obiecte: VREMEA.slice(0, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când plouă: It’s raining. Când ninge: It’s snowing.', s: { obiecte: VREMEA } },
  { c: 'B', q: { text: '🌧️ What’s the weather like?', rostit: 'Uită-te pe fereastră: plouă. What’s the weather like?', var: ['It’s raining.', 'It’s snowing.', 'It’s sunny.'], corect: 'It’s raining.', bine: 'Very good! Plouă: It’s raining.', rau: 'Când plouă, spunem It’s raining. It’s snowing înseamnă că ninge.' }, s: { obiecte: [ob('raining', '🌧️', '', 312, 150, 130)] } },
  { c: 'B', q: { text: '💨 Windy înseamnă...', rostit: 'Ce înseamnă It’s windy?', var: ['bate vântul', 'este ceață', 'este soare'], corect: 'bate vântul', bine: 'Well done! windy vine de la wind, vânt.', rau: 'It’s windy înseamnă că bate vântul. Soarele este în It’s sunny.' }, s: { obiecte: [ob('windy', '💨', '', 312, 150, 130)] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Spunem și cât de cald este. Foarte cald: It’s hot. Plăcut, călduț: It’s warm. Frig: It’s cold.', s: { obiecte: [ob('hot', '🥵', 'hot', 130, 140, 90), ob('warm', '🙂', 'warm', 312, 140, 90), ob('cold', '🥶', 'cold', 494, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'Putem spune două lucruri deodată, cu and: It’s cold and windy. Este frig și bate vântul. It’s hot and sunny. Este cald și e soare.', s: { obiecte: [ob('a', '🥶💨', '', 200, 110, 80), ob('b', '🥵☀️', '', 424, 110, 80)], creta: ['It’s cold and windy.', 'It’s hot and sunny.'], cretaY: 230 } },
  { c: 'B', q: { text: '🌨️🥶 Ce spui iarna, când ninge și e frig?', rostit: 'Ce spui iarna, când ninge și e frig?', var: ['It’s cold and snowing.', 'It’s hot and sunny.', 'It’s warm and raining.'], corect: 'It’s cold and snowing.', bine: 'Very good! Frig și ninsoare: cold and snowing.', rau: 'Frig se spune cold, iar ninge, snowing: It’s cold and snowing.' }, s: { obiecte: [ob('iarna', '🌨️🥶', '', 312, 150, 110)] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Vremea ne spune ce să luăm cu noi. It’s raining. Take your umbrella! Plouă. Ia-ți umbrela! It’s cold. Put on your coat! E frig. Pune-ți haina!', s: { obiecte: [ob('umbrela', '☂️', 'umbrella', 200, 140, 100), ob('haina', '🧥', 'coat', 424, 140, 100)] } },
  { c: 'B', poza: 'arata', t: 'Iar vara: It’s hot and sunny. Put on your hat! E cald și e soare. Pune-ți pălăria!', s: { obiecte: [ob('soare', '☀️', '', 200, 140, 100), ob('palarie', '👒', 'hat', 424, 140, 100)] } },
  { c: 'B', q: { text: '🌧️ It’s raining. Take your...', rostit: 'It’s raining. Take your... Ce iei cu tine?', var: ['umbrella', 'sunglasses', 'hat'], corect: 'umbrella', bine: 'Well done! Când plouă, luăm umbrela: Take your umbrella!', rau: 'Când plouă, avem nevoie de umbrelă: umbrella.' } },
  { c: 'B', poza: 'arata', t: 'Ascultă buletinul meteo de azi: Good morning! Today it’s cloudy and cold. In the evening it’s raining. Take your umbrella!', s: { obiecte: [ob('tv', '📺', '', 575, 45, 50)], creta: ['Good morning!', 'Today it’s cloudy and cold.', 'In the evening it’s raining.', 'Take your umbrella!'], cretaY: 80 } },
  { c: 'B', q: { text: 'Cum este vremea azi, după buletin?', var: ['înnorat și frig', 'însorit și cald', 'ninge și e frig'], corect: 'înnorat și frig', bine: 'Very good! cloudy and cold: înnorat și frig.', rau: 'Buletinul spune: Today it’s cloudy and cold. Adică înnorat și frig.' } },
  { c: 'C', poza: 'bucuros', t: 'La noi azi: It’s sunny and warm. I can play in the park!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte întrebarea despre vreme și răspunsurile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ What’s the weather like?', randuri: ['It’s sunny. It’s cloudy. It’s windy.', 'It’s raining. It’s snowing.', 'hot · warm · cold: It’s cold and windy.', 'Take your umbrella! Put on your coat!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sunny: însorit. Cloudy: înnorat. Windy: bate vântul. It’s raining: plouă. It’s snowing: ninge. Hot: foarte cald. Warm: călduț. Cold: frig.' });
  return [
    e('Cloudy înseamnă...', 'Ce înseamnă cloudy?', 'înnorat', ['însorit', 'ceață']),
    e('It’s snowing înseamnă...', 'Ce înseamnă It’s snowing?', 'ninge', ['plouă', 'bate vântul']),
    e('Frig se spune...', 'Cum spui în engleză: este frig?', 'It’s cold.', ['It’s hot.', 'It’s warm.']),
    e('Cum întrebi cum este vremea?', null, 'What’s the weather like?', ['What time is it?', 'What day is it today?']),
    e('☀️🥵 Vara, la mare.', 'Vara, la mare, e soare și foarte cald. Ce spui?', 'It’s hot and sunny.', ['It’s cold and windy.', 'It’s cloudy and raining.']),
    e('It’s cold. Put on your...', 'It’s cold. Put on your... Ce îți pui?', 'coat', ['sunglasses', 'sandals']),
  ];
}
