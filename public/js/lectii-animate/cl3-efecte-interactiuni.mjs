// Științe ale naturii, clasa a III-a: Efectele interacțiunilor – deformarea (elastică, plastică, ruperea; dinamometrul) și schimbarea mișcării (pornire, oprire, viteză, direcție). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-efecte-interactiuni', titlu: 'Efectele interacțiunilor: deformare și mișcare', icon: '⚽', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-efecte-interactiuni'] };
export const CAPITOLE = ['Pornim', 'Deformarea', 'Mișcarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
// arcul dinamometrului, desenat din spire: mai multe spire departe una de alta = arc mai lung
const arc = (k, x, n, dy, l) => [
  { k: `${k}c`, w: '▬', x, y: 60, m: 30, c: '#475569' },
  ...Array.from({ length: n }, (_, i) => ({ k: `${k}${i}`, w: '〰', x, y: 90 + i * dy, m: 30, c: '#64748b' })),
  { k: `${k}g`, e: '🪝', x, y: 90 + n * dy, m: 40 },
  et(`${k}l`, l, x, 340, '#bbf7d0', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Ai aflat că, prin interacțiuni, corpurile se atrag, se împing sau se frânează. Azi vedem ce se schimbă la ele după aceea: efectele interacțiunilor.' },
  { c: 'C', poza: 'gandeste', t: 'Efecte? Adică ce se schimbă la corpuri?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Primul efect este deformarea: corpul își schimbă forma. Strângi un burete, întinzi un elastic, apeși un arc. Toate se deformează.', s: { obiecte: rand([['d1', '🧽', 'buretele'], ['d2', '🎾', 'mingea'], ['d3', '🌀', 'arcul']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Unele corpuri revin la forma lor după ce le lăsăm: buretele, mingea, elasticul, arcul. Spunem că sunt elastice, iar deformarea lor este elastică.', s: { obiecte: [...rand([['d1', '🧽', 'buretele'], ['d2', '🎾', 'mingea'], ['d3', '🌀', 'arcul']], 130, { m: 80 }), et('el', 'deformare elastică: revine la formă', 312, 300, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Altele rămân deformate: plastilina apăsată, o doză strivită, o sârmă îndoită. Aceasta este deformarea plastică. Iar dacă forța e prea mare, corpul se poate rupe sau sparge, ca un pahar de sticlă.', s: { obiecte: [...rand([['p1', '🟠', 'plastilina'], ['p2', '🥫', 'doza strivită'], ['p3', '🍷', 'paharul spart']], 130, { m: 80 }), et('el', 'deformare plastică: rămâne schimbat', 312, 300, '#fecaca', 24)] } },
  { c: 'B', q: { text: 'Ce fel de deformare are plastilina apăsată?', var: ['plastică', 'elastică'], corect: 'plastică', bine: 'Bravo! Plastilina rămâne turtită, nu revine la forma ei. Deformarea este plastică.', rau: 'Plastilina nu revine la forma de dinainte, deci deformarea ei este plastică.' } },
  { c: 'B', poza: 'arata', t: 'Deformarea unui arc ne ajută să măsurăm forțele. Instrumentul se numește dinamometru și are un arc înăuntru. Cu cât tragem mai tare de cârlig, cu atât arcul se lungește mai mult, iar acul arată un număr mai mare.', s: { obiecte: [...arc('x', 200, 3, 34, 'trag puțin'), ...arc('y', 424, 6, 34, 'trag tare')] } },
  { c: 'B', q: { text: 'Tragem mai tare de cârligul dinamometrului. Ce face arcul?', var: ['se lungește mai mult', 'se scurtează', 'rămâne la fel'], corect: 'se lungește mai mult', bine: 'Corect! O forță mai mare lungește arcul mai mult, așa că dinamometrul arată mai mult.', rau: 'Cu cât tragem mai tare, cu atât arcul se lungește mai mult.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea efect este schimbarea mișcării. O minge care stă pe loc pornește când o lovești. O minge care vine spre tine se oprește când o prinzi.', s: { obiecte: rand([['m1', '⚽', 'pornește'], ['m2', '🧤', 'se oprește']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'O interacțiune poate face un corp să meargă mai repede, ca bicicleta când pedalezi mai tare, sau mai încet, ca atunci când frânezi. Poate să-i schimbe și direcția, ca racheta care trimite mingea de tenis înapoi.', s: { obiecte: rand([['v1', '🚲', 'mai repede'], ['v2', '🛑', 'mai încet'], ['v3', '🎾', 'altă direcție']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Portarul prinde mingea. Ce efect are interacțiunea?', var: ['oprirea mingii', 'pornirea mingii', 'ruperea mingii'], corect: 'oprirea mingii', bine: 'Bravo! Mâinile portarului opresc mingea: i se schimbă mișcarea.', rau: 'Mingea venea spre poartă, iar portarul a oprit-o. Efectul este oprirea mingii.' } },
  { c: 'C', poza: 'gandeste', t: 'Și când lovesc mingea cu piciorul, ce se întâmplă: se deformează sau pornește?' },
  { c: 'B', poza: 'arata', t: 'Amândouă! În clipa loviturii, mingea se turtește puțin acolo unde o atinge piciorul, apoi își revine și zboară. Adesea, o interacțiune are ambele efecte deodată.', s: { obiecte: [{ k: 'pc', e: '🦵', x: 180, y: 160, m: 100 }, { k: 'mg', e: '⚽', x: 330, y: 160, m: 90 }, { k: 'sg', w: '➜', x: 470, y: 160, m: 60, c: '#16a34a' }, et('am', 'deformare + mișcare', 312, 300, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'O mașină lovește un stâlp și i se îndoaie bara. Ce efect vedem?', var: ['deformare plastică', 'deformare elastică', 'niciun efect'], corect: 'deformare plastică', bine: 'Corect! Bara rămâne îndoită, nu revine la forma ei, deci deformarea este plastică.', rau: 'Bara nu își revine, rămâne îndoită. Aceasta este o deformare plastică.' } },
  { c: 'B', poza: 'arata', t: 'De aceea purtăm cască pe bicicletă: la o lovitură, casca se deformează și primește ea o parte din lovitură, în locul capului. Iar centura de siguranță din mașină ne oprește corpul încet și sigur.', s: { obiecte: rand([['c1', '⛑️', 'casca'], ['c2', '🚗', 'centura de siguranță']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! O interacțiune poate schimba forma unui corp sau mișcarea lui, uneori pe amândouă.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele două efecte ale interacțiunilor.', s: { obiecte: [], card: { titlu: '⭐ Efectele interacțiunilor', randuri: ['Deformarea: corpul își schimbă forma.', 'Elastică: revine, ca arcul. Plastică: rămâne, ca plastilina.', 'Schimbarea mișcării: pornire, oprire, mai repede, mai încet.', 'Schimbarea direcției de mișcare.', 'Dinamometrul măsoară forța cu ajutorul unui arc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Interacțiunile deformează corpurile sau le schimbă mișcarea: pornire, oprire, viteză, direcție.' });
  return [
    e('Un elastic întins și lăsat liber:', null, 'revine la formă', ['rămâne lung', 'se topește']),
    e('Ce corp are o deformare plastică?', null, 'plastilina apăsată', ['mingea', 'arcul']),
    e('Cu ce instrument măsurăm forța?', null, 'dinamometrul', ['termometrul', 'rigla']),
    e('Pedalezi mai tare. Ce se schimbă?', null, 'viteza bicicletei', ['forma roții', 'culoarea bicicletei']),
    e('Racheta trimite mingea înapoi. Ce s-a schimbat?', null, 'direcția mingii', ['culoarea mingii', 'masa mingii']),
    e('O doză strivită rămâne turtită. Deformarea este:', null, 'plastică', ['elastică']),
  ];
}
