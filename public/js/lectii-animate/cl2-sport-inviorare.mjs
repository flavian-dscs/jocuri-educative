// Educație fizică, clasa a II-a: Gimnastica de înviorare: pregătim camera (aer, loc liber), complexul meu zilnic
// de șase exerciții, de sus în jos, și ce facem după înviorare. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-inviorare', titlu: 'Gimnastica de înviorare: complexul meu', icon: '🌅', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['2-educatie-fizica-gimnastica-de-inviorare'] };
export const CAPITOLE = ['Pornim', 'Pregătim camera', 'Complexul meu', 'După înviorare', 'Regula'];

const COMPLEX = coloanaCuv([['x1', 'Întinderea, ca pisica'], ['x2', 'Capul: aplecări ușoare'], ['x3', 'Brațele: cercuri mari'], ['x4', 'Trunchiul: aplecări laterale'], ['x5', 'Picioarele: genuflexiuni'], ['x6', 'Mers pe loc și respirație']], 45, { m: 22 }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am învățat complexul de la ora de sport. Azi îți alcătuiești propriul complex de înviorare, pentru fiecare dimineață.', s: { obiecte: [{ k: 'd', e: '🌅', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Gimnastica de înviorare durează cam cinci minute. Trezește mușchii, inima și mintea, ca să începem ziua cu poftă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi deschidem fereastra, ca să intre aer proaspăt. Apoi ne facem loc: întindem brațele lateral și ne rotim încet. Dacă nu atingem nimic, avem loc.', s: { obiecte: rand([['geam', '🪟', 'aer proaspăt'], ['loc', '🙆', 'loc liber']], 170, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Toate exercițiile le facem pe loc, pe covor, departe de mobilă și de colțuri. Ne îmbrăcăm lejer, cu haine care nu strâng.', s: { obiecte: rand([['loc', '🙆', 'pe loc'], ['covor', '🟫', 'pe covor'], ['nu', '🚫', 'departe de mobilă']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum verificăm că avem destul loc?', var: ['întindem brațele lateral', 'ne uităm pe geam', 'închidem ochii'], corect: 'întindem brațele lateral', bine: 'Corect! Dacă nu atingem nimic, avem loc.', rau: 'Întindem brațele lateral și ne rotim încet. Dacă nu atingem nimic, avem loc.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Complexul meu are șase exerciții, de sus în jos. Pe fiecare îl repetăm de patru ori, numărând timpii.', s: { obiecte: COMPLEX } },
  { c: 'B', poza: 'arata', t: 'Începem cu o întindere, ca pisica după somn: ne ridicăm pe vârfuri și întindem brațele spre tavan. Apoi aplecăm capul ușor înainte și înapoi, fără grabă.', s: { obiecte: cu(COMPLEX, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru brațe facem cercuri mari, înainte și înapoi. Pentru trunchi, cu mâinile pe șolduri, ne aplecăm spre stânga, revenim, apoi spre dreapta.', s: { obiecte: cu(COMPLEX, ['x3', 'x4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'La genuflexiuni mă las ca pe un scaun nevăzut!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Spatele drept, călcâiele pe podea, iar genunchii merg în direcția vârfurilor.', s: { obiecte: cu(COMPLEX, 'x5', { lumina: true }) } },
  { c: 'B', q: { text: 'La genuflexiuni, unde stau călcâiele?', var: ['pe podea', 'în aer', 'pe scaun'], corect: 'pe podea', bine: 'Bravo! Călcâiele rămân lipite de podea.', rau: 'La genuflexiuni călcâiele stau pe podea, iar spatele rămâne drept.' } },
  { c: 'B', poza: 'arata', t: 'La final, mers pe loc cu genunchii sus. Apoi respirăm adânc: brațele sus, inspir pe nas; brațele jos, expir pe gură.', s: { obiecte: cu(COMPLEX, 'x6', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce încheiem complexul de înviorare?', var: ['mers și respirație', 'sărituri pe pat', 'o cursă prin casă'], corect: 'mers și respirație', bine: 'Corect! Ne liniștim respirația și suntem gata de zi.', rau: 'Încheiem cu mers pe loc și respirație adâncă.' }, s: { obiecte: COMPLEX } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După înviorare ne spălăm pe față cu apă răcoroasă și bem un pahar cu apă. Apoi vine micul dejun!', s: { obiecte: rand([['apa', '🚿', 'apă pe față'], ['pahar', '🥛', 'un pahar cu apă'], ['dejun', '🥣', 'micul dejun']], 170, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă într-o dimineață mă doare ceva?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci nu faci exercițiile și îi spui unui adult. Înviorarea trebuie să ne facă bine, nu să ne doară.' },
  { c: 'B', q: { text: 'Cât durează gimnastica de înviorare?', var: ['cam cinci minute', 'o oră', 'toată dimineața'], corect: 'cam cinci minute', bine: 'Bravo! Puțin, dar în fiecare zi.', rau: 'Înviorarea durează cam cinci minute, în fiecare dimineață.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: aerisim camera, ne facem loc și facem complexul de sus în jos, în fiecare dimineață.', s: { obiecte: [], card: { titlu: '⭐ Înviorarea', randuri: ['Aerisesc camera, îmi fac loc', 'Șase exerciții, de sus în jos, pe loc', 'Apoi apă pe față și un pahar cu apă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dimineața aerisim camera, ne facem loc și facem pe loc complexul de înviorare, de sus în jos: întindere, cap, brațe, trunchi, picioare, mers și respirație.' });
  return [
    e('🪟 Înainte de înviorare, deschidem...', 'Ce deschidem înainte de înviorare?', 'fereastra', ['frigiderul', 'televizorul']),
    e('Exercițiile de înviorare le facem...', null, 'pe loc, pe covor', ['pe pat', 'pe masă']),
    e('Complexul de înviorare începe cu...', null, 'o întindere', ['genuflexiuni', 'sărituri']),
    e('După brațe, lucrăm...', null, 'trunchiul', ['capul', 'respirația']),
    e('🐈 Ne întindem spre tavan, ca...', 'Ne întindem spre tavan, ca cine?', 'pisica după somn', ['un pește', 'o broască']),
    e('Dacă dimineața ne doare ceva, înviorarea...', null, 'nu o facem', ['o facem dublă', 'o facem repede']),
  ];
}
