// Științe ale naturii, clasa a III-a: Pământul – mediu de viață: aerul (amestec de gaze, oxigenul), solul (nisip, argilă, humus, apă și aer; experimentul cu borcanul), sursele de apă (de suprafață, subterane, sărate și dulci) și folosirea apei; apa potabilă. Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-apa-aer-sol', titlu: 'Apa, aerul și solul. Sursele de apă', icon: '🌍', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-apa-aer-sol'] };
export const CAPITOLE = ['Pornim', 'Aerul', 'Solul', 'Sursele de apă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TREI = rand([['t1', '💧', 'apa'], ['t2', '💨', 'aerul'], ['t3', '🟫', 'solul']], 150, { m: 100 });
// borcanul cu pământ și apă, după ce s-a așezat: straturile de jos în sus
const BORCAN = [
  { k: 'bo', e: '🫙', x: 170, y: 190, m: 190 },
  et('b1', 'humus: plutește sus', 440, 80, '#a3e635'),
  et('b2', 'apă tulbure', 440, 145, '#bfdbfe'),
  et('b3', 'argilă: strat fin', 440, 210, '#fdba74'),
  et('b4', 'nisip', 440, 275, '#fde68a'),
  et('b5', 'pietricele: jos', 440, 340, '#d6d3d1'),
];
const SURSE = [
  et('s0', 'APĂ DULCE', 170, 50, '#bfdbfe', 26), et('s9', 'APĂ SĂRATĂ', 470, 50, '#c7d2fe', 26),
  ...coloanaCuv([['s1', 'izvoare, pâraie, râuri'], ['s2', 'lacuri'], ['s3', 'apă subterană: fântâni'], ['s4', 'ghețari']], 120, { m: 22, bg: '#e0f2fe' }, 70, 170),
  ...coloanaCuv([['s5', 'mări'], ['s6', 'oceane']], 120, { m: 22, bg: '#e0e7ff' }, 70, 470),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Fără apă, aer și sol, pe Pământ n-ar putea trăi nicio plantă, niciun animal și niciun om. Azi le cercetăm pe rând.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Apa și aerul, înțeleg. Dar ce ne dă nouă solul?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Să începem cu aerul. Aerul ne înconjoară peste tot, deși nu îl vedem. El este un amestec de gaze. Unul dintre ele, oxigenul, este cel de care avem nevoie ca să respirăm.', s: { obiecte: [{ k: 'ae', e: '💨', x: 312, y: 130, m: 120 }, et('ae1', 'aerul = amestec de gaze', 312, 260, '#bfdbfe', 26), et('ae2', 'oxigenul: pentru respirație', 312, 330, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Cum știm că aerul există? Un balon se umflă cu aer. Când bate vântul, simțim aerul care se mișcă. Iar dacă scufunzi un pahar gol cu gura în jos, apa nu intră în el, fiindcă paharul e plin cu aer.', s: { obiecte: rand([['x1', '🎈', 'balonul'], ['x2', '🍃', 'vântul'], ['x3', '🥛', 'paharul cu aer']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'De ce gaz din aer avem nevoie ca să respirăm?', var: ['de oxigen', 'de vapori', 'de fum'], corect: 'de oxigen', bine: 'Bravo! Oxigenul din aer ajunge prin plămâni în tot corpul.', rau: 'Respirăm oxigenul din aer. Fumul ne face rău.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Solul este stratul subțire și afânat de la suprafața pământului, în care cresc plantele. Facem un experiment: punem pământ de grădină într-un borcan cu apă și îl agităm.', s: { obiecte: [{ k: 'bo', e: '🫙', x: 312, y: 170, m: 190 }] } },
  { c: 'B', poza: 'arata', t: 'Întâi ies bule mici: era aer în sol. După o zi, se așază straturi. Jos, pietricelele și nisipul, mai sus argila fină. Sus plutesc bucățele de humus, adică resturi de frunze și de viețuitoare putrezite.', s: { obiecte: BORCAN } },
  { c: 'B', q: { text: 'Ce sunt bulele care ies din pământul pus în apă?', var: ['aer', 'nisip', 'humus'], corect: 'aer', bine: 'Corect! Între firișoarele de sol este aer.', rau: 'Bulele sunt de aer. Solul are aer între firișoarele lui.' }, s: { obiecte: BORCAN } },
  { c: 'B', poza: 'arata', t: 'Humusul face solul fertil, adică bogat în hrană pentru plante. În sol trăiesc și multe viețuitoare. Râma sapă tuneluri, prin care intră aerul și apa până la rădăcini.', s: { obiecte: [{ k: 'ra', e: '🪱', l: 'râma afânează solul', x: 200, y: 150, m: 110 }, { k: 'pl', e: '🌱', l: 'planta crește', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce face solul fertil?', var: ['humusul', 'pietrele', 'fumul'], corect: 'humusul', bine: 'Bravo! Humusul, făcut din resturi de plante și animale, hrănește plantele.', rau: 'Solul e fertil datorită humusului, care se formează din resturi putrezite de plante și animale.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, apa. Cea mai mare parte din apa Pământului este sărată, în mări și oceane. Apa dulce e mult mai puțină. O găsim în izvoare, râuri, lacuri, ghețari și sub pământ, în apele subterane.', s: { obiecte: SURSE } },
  { c: 'C', poza: 'gandeste', t: 'Apa din fântâna bunicilor vine de sub pământ?' },
  { c: 'B', poza: 'arata', t: 'Da! Apa de ploaie se strecoară prin sol și se adună sub pământ. Fântâna ajunge până la ea. Izvorul este locul unde apa subterană iese singură la suprafață.', s: { obiecte: rand([['f1', '🌧️', 'ploaia'], ['f2', '⬇️', 'intră în sol'], ['f3', '🪣', 'fântâna, izvorul']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Folosim apa la băut și la gătit, la spălat, la udatul grădinilor și al câmpurilor. Fabricile au nevoie de apă, iar hidrocentralele fac curent electric cu ajutorul ei. Pe râuri și pe mări circulă vapoare.', s: { obiecte: rand([['u1', '🚰', 'băut'], ['u2', '🌾', 'irigații'], ['u3', '⚡', 'curent'], ['u4', '🚢', 'transport']], 150, { m: 72 }) } },
  { c: 'B', poza: 'arata', t: 'Apa bună de băut se numește apă potabilă. Ea este curată și verificată. Apa din râu sau din lac poate arăta limpede, dar poate avea microbi, așa că nu o bem.', s: { obiecte: [{ k: 'po', e: '🚰', l: 'potabilă: o bem', x: 200, y: 150, m: 110 }, { k: 'np', e: '🏞️', l: 'din râu: nu o bem', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Unde găsim apă sărată?', var: ['în mări și oceane', 'în izvoare', 'în fântâni'], corect: 'în mări și oceane', bine: 'Corect! Apa mărilor și a oceanelor este sărată și nu se poate bea.', rau: 'Izvoarele și fântânile au apă dulce. Apa sărată e în mări și oceane.' }, s: { obiecte: SURSE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: apa, aerul și solul sunt mediul nostru de viață. Le folosim zi de zi și avem grijă de ele.', s: { obiecte: [], card: { titlu: '⭐ Apa, aerul, solul', randuri: ['Aerul: un amestec de gaze; respirăm oxigenul.', 'Solul: nisip, argilă, humus, apă și aer; humusul îl face fertil.', 'Apa dulce: izvoare, râuri, lacuri, fântâni. Apa sărată: mări și oceane.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Aerul e un amestec de gaze. Solul are nisip, argilă, humus, apă și aer. Apa dulce e în izvoare, râuri, lacuri; apa sărată, în mări.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este aerul?', 'un amestec de gaze', ['un lichid', 'un metal']),
    e('Ce se așază la fundul borcanului cu pământ și apă?', 'pietricelele', ['humusul', 'bulele de aer'], 'Cele mai grele bucăți, pietricelele și nisipul, se așază jos.'),
    e('Care animal afânează solul?', 'râma', ['broasca', 'vrabia'], 'Râma sapă tuneluri prin care aerul și apa ajung la rădăcini.'),
    e('Locul unde apa iese singură din pământ se numește...', 'izvor', ['lac', 'fântână'], 'Izvorul este locul unde apa subterană iese la suprafață.'),
    e('Cum se numește apa bună de băut?', 'potabilă', ['sărată', 'subterană'], 'Apa potabilă este curată și verificată.'),
    e('Care apă este sărată?', 'apa mării', ['apa izvorului', 'apa fântânii'], 'Mările și oceanele au apă sărată.'),
  ];
}
