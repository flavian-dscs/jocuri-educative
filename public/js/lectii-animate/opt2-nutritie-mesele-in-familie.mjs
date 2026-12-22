// Educație nutrițională (opțional), clasa a II-a: Mesele în familie, la sărbători și masa festivă. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-mesele-in-familie', titlu: 'Mesele în familie, la sărbători și masa festivă', icon: '🍽️', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-mesele-in-familie-si-sarbatori'] };
export const CAPITOLE = ['Pornim', 'Masa în familie', 'Sărbătorile', 'Masa festivă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const PASTE = rand([['cozonac', '🍞', 'cozonac'], ['drob', '🥧', 'drob'], ['oua', '🥚', 'ouă roșii'], ['miel', '🍖', 'friptură de miel']], 150, { m: 80 });
const CRACIUN = rand([['sarmale', '🥬', 'sarmale'], ['carnati', '🌭', 'cârnați'], ['piftie', '🍮', 'piftie'], ['prajituri', '🍪', 'prăjituri']], 150, { m: 80 });
const MASA = [
  { k: 'farf', e: '🍽️', l: 'farfuria', x: 312, y: 170, m: 110 },
  { k: 'furc', e: '🍴', l: 'furculița', x: 180, y: 170, m: 70 },
  { k: 'cutit', e: '🔪', l: 'cuțitul', x: 430, y: 175, m: 55 },
  { k: 'lingura', e: '🥄', l: 'lingura', x: 500, y: 175, m: 55 },
  { k: 'pahar', e: '🥛', l: 'paharul', x: 470, y: 70, m: 55 },
  { k: 'servetel', e: '🧻', l: 'șervețel', x: 100, y: 170, m: 50 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre mesele în familie, despre mâncărurile de sărbătoare și despre cum așezăm o masă festivă.', s: { obiecte: [{ k: 'masa', e: '🍽️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi place mult când stăm toți la masă, duminica.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Și mie! Masa în familie e un moment în care stăm împreună, povestim și ne bucurăm de mâncare.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Fiecare poate ajuta la pregătire: unul spală legumele, altul pune masa, altul toarnă apa în pahare.', s: { obiecte: rand([['spala', '🥕', 'spală legumele'], ['pune', '🍴', 'pune masa'], ['apa', '💧', 'toarnă apa']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'La masă vorbim pe rând, mâncăm încet și îi spunem mulțumesc celui care a gătit.', s: { obiecte: [et('mult', '🙏 Mulțumesc pentru masă!', 312, 150, '#bbf7d0', 30)] } },
  { c: 'B', q: { text: 'Cum ajuți la masa în familie?', var: ['pun masa și ajut la strâns', 'mă uit la televizor', 'plec imediat de la masă'], corect: 'pun masa și ajut la strâns', bine: 'Bravo! Când ajută toți, masa e mai frumoasă.', rau: 'Putem ajuta: punem masa, turnăm apa și strângem după masă.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La evenimentele din familie, mâncarea are un loc special. La aniversări avem tort cu lumânări. La nunți și la botezuri sunt mese mari, cu multe feluri de mâncare.', s: { obiecte: rand([['tort', '🎂', 'aniversare'], ['nunta', '💐', 'nuntă'], ['botez', '🍼', 'botez']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De Paște, în multe familii se pregătesc cozonac, drob, ouă roșii și friptură de miel.', s: { obiecte: PASTE } },
  { c: 'B', poza: 'arata', t: 'De Crăciun, pe masă apar sarmale, cârnați, piftie și prăjituri.', s: { obiecte: CRACIUN } },
  { c: 'C', poza: 'gandeste', t: 'La noi, de Crăciun, bunica face cele mai bune sarmale!' },
  { c: 'B', poza: 'arata', t: 'Fiecare familie are obiceiurile și rețetele ei, și toate sunt frumoase. La mesele mari, gustăm din toate câte puțin și nu mâncăm până ne doare burtica.', s: { obiecte: [et('putin', '🥄 gustăm câte puțin din toate', 312, 150, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Ce mâncare tradițională se pregătește de Paște?', var: ['drob și ouă roșii', 'pizza', 'înghețată'], corect: 'drob și ouă roșii', bine: 'Corect! Drobul și ouăle roșii sunt mâncăruri de Paște.', rau: 'De Paște se pregătesc cozonac, drob, ouă roșii și friptură de miel.' }, s: { obiecte: PASTE } },
  { c: 'B', q: { text: 'Ce mâncare tradițională apare de Crăciun?', var: ['sarmalele', 'cerealele cu lapte', 'chipsurile'], corect: 'sarmalele', bine: 'Bravo! Sarmalele sunt nelipsite de Crăciun în multe familii.', rau: 'De Crăciun apar sarmale, cârnați, piftie și prăjituri.' }, s: { obiecte: CRACIUN } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O masă festivă se așază cu grijă. Întâi punem o față de masă curată, iar în fața fiecărui loc punem o farfurie.', s: { obiecte: [et('fata', '🟨 fața de masă curată', 312, 300, '#fef3c7'), MASA[0]] } },
  { c: 'B', poza: 'arata', t: 'Furculița stă la stânga farfuriei. Cuțitul și lingura stau la dreapta.', s: { obiecte: cu(MASA, ['furc', 'cutit', 'lingura'], { lumina: true }).slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Paharul stă sus, în dreapta farfuriei. Șervețelul îl punem lângă furculiță.', s: { obiecte: cu(MASA, ['pahar', 'servetel'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde punem furculița?', var: ['la stânga farfuriei', 'în pahar', 'sub masă'], corect: 'la stânga farfuriei', bine: 'Corect! Furculița stă la stânga.', rau: 'Furculița stă la stânga farfuriei, iar cuțitul și lingura la dreapta.' }, s: { obiecte: MASA } },
  { c: 'B', poza: 'arata', t: 'După masă, ajutăm la strâns. Ducem cu grijă farfuriile la bucătărie, câte una, iar resturile le sortăm.', s: { obiecte: rand([['farf', '🍽️', 'câte una'], ['buc', '🚰', 'la bucătărie'], ['rec', '♻️', 'sortăm']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce facem după masa festivă?', var: ['ajutăm la strânsul mesei', 'lăsăm totul pe masă', 'fugim imediat la joacă'], corect: 'ajutăm la strânsul mesei', bine: 'Perfect! Așa îi ajutăm pe cei care au gătit.', rau: 'După masă, ajutăm la strâns: ducem farfuriile cu grijă la bucătărie.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: diseară, ajută la punerea mesei. Așază furculița la stânga, iar cuțitul și lingura la dreapta.', s: { obiecte: MASA } },
  { c: 'C', poza: 'bucuros', t: 'Iar eu împăturesc șervețelele ca pe niște bărcuțe!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Masa în familie', randuri: ['Ajutăm la pregătit, la pus masa și la strâns', 'Paște: cozonac, drob, ouă roșii, miel', 'Crăciun: sarmale, cârnați, piftie, prăjituri', 'Furculița – stânga; cuțitul, lingura – dreapta'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'La masă ajutăm toți. Furculița stă la stânga, cuțitul și lingura la dreapta.' });
  return [
    e('🎂 La aniversări avem de obicei...', 'tort', ['sarmale reci', 'piftie']),
    e('🥚 Ouăle roșii se pregătesc de...', 'Paște', ['ziua școlii', 'Anul Nou']),
    e('🥬 Sarmalele sunt o mâncare tradițională de...', 'Crăciun', ['vară, la plajă', 'micul dejun']),
    e('Drobul se pregătește de...', 'Paște', ['Crăciun', 'ziua mea']),
    e('🍴 Furculița stă...', 'la stânga farfuriei', ['la dreapta farfuriei', 'în pahar']),
    e('🥄 Lingura stă...', 'la dreapta farfuriei', ['sub farfurie', 'pe scaun']),
    e('🥛 Paharul stă...', 'sus, în dreapta', ['jos, pe podea', 'în farfurie']),
    e('La mesele mari, gustăm din toate...', 'câte puțin', ['cât mai mult', 'nimic']),
    e('După masă, ducem farfuriile...', 'cu grijă, câte una', ['toate odată, în fugă', 'sub masă']),
  ];
}
