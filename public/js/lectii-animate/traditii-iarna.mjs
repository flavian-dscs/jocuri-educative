// Tradiții românești, clasa a II-a: Obiceiuri de iarnă. Profesor: Ursi (replicile înregistrate încă spun „Eu sunt Hori”: se refac odată cu vocile).
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'traditii-iarna', titlu: 'Obiceiuri de iarnă', icon: '🎄', clasa: 2, materie: 'traditii', mascota: 'ursi', catalog: '2-traditii-iarna', joc: '/games/quiz-arena/' };
export const CAPITOLE = ['Pornim', 'Decembrie', 'Anul Nou', 'Regula'];

const zi = (k, e, data, l, x) => ({ k, e, l: `${data} · ${l}`, x, y: 150, m: 86 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Hori. Iarna e plină de obiceiuri frumoase. Hai să le descoperim!' },
  { c: 'C', poza: 'bucuros', t: 'Iarna e anotimpul meu preferat! Vin cadourile!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe șase decembrie vine Moș Nicolae. Seara lustruim ghetuțele, iar dimineața găsim în ele daruri.', s: { obiecte: [zi('nicolae', '👢', '6 dec.', 'Moș Nicolae', 312)] } },
  { c: 'B', poza: 'arata', t: 'Pe douăzeci și cinci decembrie sărbătorim Crăciunul. Împodobim bradul și vine Moș Crăciun.', s: { obiecte: [zi('nicolae', '👢', '6 dec.', 'Moș Nicolae', 156), zi('craciun', '🎄', '25 dec.', 'Crăciunul', 468)] } },
  { c: 'B', poza: 'arata', t: 'De Crăciun, copiii merg cu colindul și cu Steaua, din casă în casă, și primesc colaci, mere și nuci.', s: { obiecte: rand([['steaua', '⭐', 'Steaua'], ['colind', '🎶', 'colinde'], ['colaci', '🥨', 'colaci']], 150, { m: 86 }) } },
  { c: 'B', q: { text: 'Când vine Moș Nicolae?', var: ['pe 6 decembrie', 'pe 25 decembrie', 'pe 1 ianuarie'], corect: 'pe 6 decembrie', bine: 'Corect! Moș Nicolae vine pe 6 decembrie.', rau: 'Moș Nicolae vine pe 6 decembrie.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În ajunul Anului Nou, pe treizeci și unu decembrie, copiii merg cu Plugușorul și urează un an bogat, cu clopoței și bice.', s: { obiecte: [zi('plug', '🔔', '31 dec.', 'Plugușorul', 312)] } },
  { c: 'B', poza: 'arata', t: 'Iar pe întâi ianuarie, dimineața, mergem cu Sorcova, o crenguță împodobită cu flori colorate: Sorcova, vesela, să trăiți, să înfloriți!', s: { obiecte: [zi('plug', '🔔', '31 dec.', 'Plugușorul', 156), zi('sorcova', '💐', '1 ian.', 'Sorcova', 468)] } },
  { c: 'C', poza: 'bucuros', t: 'Sorcova, vesela! Știu și eu!' },
  { c: 'B', q: { text: 'Cu ce obicei mergem pe 1 ianuarie?', var: ['cu Sorcova', 'cu Steaua', 'cu ghetuțele'], corect: 'cu Sorcova', bine: 'Bravo! Pe 1 ianuarie mergem cu Sorcova.', rau: 'Pe 1 ianuarie mergem cu Sorcova.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Ce împodobim de Crăciun?', var: ['bradul', 'ghiozdanul', 'bicicleta'], corect: 'bradul', bine: 'Perfect! De Crăciun împodobim bradul.', rau: 'De Crăciun împodobim bradul.' }, s: { obiecte: [{ k: 'craciun', e: '🎄', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte obiceiurile și păstrează-le, ca bunicii noștri!', s: { obiecte: [], card: { titlu: '⭐ Obiceiuri de iarnă', randuri: ['6 decembrie – Moș Nicolae; 25 decembrie – Crăciunul', 'Colinde și Steaua; 31 decembrie – Plugușorul', '1 ianuarie – Sorcova'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: '6 dec. Moș Nicolae, 25 dec. Crăciunul, 31 dec. Plugușorul, 1 ian. Sorcova.' });
  return [
    e('Când este Crăciunul?', '25 decembrie', ['6 decembrie', '1 martie']),
    e('Când mergem cu Plugușorul?', '31 decembrie', ['25 decembrie', '6 decembrie']),
    e('Ce lustruim pentru Moș Nicolae?', 'ghetuțele', ['bradul', 'sorcova']),
    e('Ce primesc colindătorii?', 'colaci, mere și nuci', ['caiete', 'nimic']),
    e('„Sorcova, vesela...” se spune pe...', '1 ianuarie', ['25 decembrie', '6 decembrie']),
    e('Cu ce obicei se merge de Crăciun?', 'cu Steaua', ['cu Sorcova', 'cu mărțișorul']),
  ];
}
