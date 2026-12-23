// Comunicare în limba română, clasa I: Literele K k, Q q, W w, Y y, folosite mai ales în cuvinte venite din alte
// limbi (karate, kilogram, kiwi, watt, yoga, hobby) și în nume (Qatar). Cum se citesc. Profesor: Bipo.
import { FINAL } from './comun.mjs';
import { tiparSiMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-k-q-w-y', titlu: 'Literele K, Q, W și Y', icon: '🥝', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-k-q-w-y'] };
export const CAPITOLE = ['Pornim', 'K k', 'Q q și W w', 'Y y', 'Regula'];

// litera mare și mică, scrisă cu galben; desenele, cu cuvântul pe cartonaș dedesubt
// litera sus: de tipar și, alături, de mână
const litera = (w) => tiparSiMana('L', w, 312, 78, 76, { etichete: false, dx: 95 });
const desene = (lista, y = 190) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y, m: 80 }, { k: `${k}w`, w, box: true, m: 26, x, y: y + 100 }];
});
const PATRU = [['k', 'K k', 120], ['q', 'Q q', 250], ['w', 'W w', 380], ['y', 'Y y', 510]].map(([k, w, x]) => ({ k: `p${k}`, w, box: true, bg: '#fde68a', m: 40, x, y: 150, mana: 'si' })); // de tipar și, dedesubt, de mână

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem patru litere mai rare: K, Q, W și Y.', s: { obiecte: PATRU } },
  { c: 'C', poza: 'gandeste', t: 'De ce sunt rare? Nu le folosim des?' },
  { c: 'B', poza: 'bucuros', t: 'Le găsim mai ales în cuvinte care au venit la noi din alte limbi și în nume din alte țări. Hai să le vedem pe rând!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Litera K mare și litera k mică. O găsim în cuvintele karate, kiwi și kilogram.', s: { obiecte: [...litera('K k'), ...desene([['ka', '🥋', 'karate'], ['ki', '🥝', 'kiwi'], ['kg', '⚖️', 'kilogram']])] } },
  { c: 'B', poza: 'arata', t: 'K se citește ca litera C din cuvântul cal: karate. Iar înainte de i se citește ca grupul chi: kiwi, kilogram.' },
  { c: 'C', poza: 'bucuros', t: 'La magazin am văzut scris kg pe cântar!', s: { obiecte: [{ k: 'kgw', w: '1 kg', box: true, bg: '#bbf7d0', m: 50, x: 312, y: 130 }, { k: 'kge', e: '🍎🍎🍎', x: 312, y: 260, m: 60 }] } },
  { c: 'B', q: { text: '🥋 Cu ce literă începe „karate”?', rostit: 'Cu ce literă începe cuvântul karate?', var: ['K', 'C', 'Q'], corect: 'K', bine: 'Bravo! Karate se scrie cu K, deși se citește ca litera C.', rau: 'Karate este un cuvânt venit din altă limbă. Se scrie cu K.' }, s: { obiecte: [{ k: 'kae', e: '🥋', x: 312, y: 110, m: 110 }, { k: 'kaw', w: '__arate', box: true, m: 34, x: 312, y: 260 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Litera Q mare și litera q mică este cea mai rară. O găsim în nume, ca Qatar, o țară foarte caldă, și în cuvântul quiz, un joc cu întrebări.', s: { obiecte: [...litera('Q q'), ...desene([['qa', '🏜️', 'Qatar'], ['qz', '❓', 'quiz']])] } },
  { c: 'B', poza: 'arata', t: 'Q se citește tot ca litera C. Qatar se citește Catar.' },
  { c: 'B', poza: 'arata', t: 'Litera W mare și litera w mică. În cuvântul kiwi se citește ca litera U. În cuvântul watt, cu care măsurăm puterea unui bec, se citește ca litera V.', s: { obiecte: [...litera('W w'), ...desene([['ki', '🥝', 'kiwi'], ['wa', '💡', 'watt']])] } },
  { c: 'C', poza: 'gandeste', t: 'Kiwi are și K, și W!' },
  { c: 'B', q: { text: '💡 Ce literă lipsește? __att', rostit: 'Ce literă lipsește din cuvântul watt?', var: ['W', 'V', 'U'], corect: 'W', bine: 'Corect! Watt se scrie cu W, chiar dacă se citește ca litera V.', rau: 'Watt se citește ca litera V, dar se scrie cu W.' }, s: { obiecte: [{ k: 'wae', e: '💡', x: 312, y: 110, m: 110 }, { k: 'waw', w: '__att', box: true, m: 34, x: 312, y: 260 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Litera Y mare și litera y mică. O găsim în cuvântul yoga, un fel de gimnastică liniștită, și în cuvântul hobby, adică lucrul care ne place să-l facem în timpul liber.', s: { obiecte: [...litera('Y y'), ...desene([['yo', '🧘', 'yoga'], ['ho', '🎨', 'hobby']])] } },
  { c: 'B', poza: 'arata', t: 'Y se citește ca litera I. Yoga se citește ioga, iar hobby se citește hobi.' },
  { c: 'B', q: { text: '🧘 Cum se citește litera Y în „yoga”?', rostit: 'Cum se citește litera Y în cuvântul yoga?', var: ['ca I', 'ca U', 'ca C'], corect: 'ca I', bine: 'Bravo! Yoga se citește ioga.', rau: 'Y se citește ca litera I: ioga.' }, s: { obiecte: [{ k: 'yoe', e: '🧘', x: 312, y: 110, m: 110 }, { k: 'yow', w: 'yoga', box: true, m: 40, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Care cuvânt are o literă rară?', rostit: 'Care dintre aceste cuvinte are una dintre literele rare: K, Q, W sau Y?', var: ['kiwi', 'pară', 'măr'], corect: 'kiwi', bine: 'Corect! Kiwi are două litere rare: K și W.', rau: 'Uită-te bine: kiwi se scrie cu K și cu W.' }, s: { obiecte: PATRU } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: K, Q, W și Y sunt litere rare. Le găsim în cuvinte venite din alte limbi și în nume.', s: { obiecte: [], card: { mana: 'K k   Q q   W w   Y y', titlu: '⭐ Literele rare', randuri: ['K – karate, kiwi, kilogram', 'Q – Qatar, quiz · W – kiwi, watt', 'Y – yoga, hobby (se citește ca I)'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Literele rare K, Q, W, Y apar în cuvinte venite din alte limbi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🥝 Ce literă lipsește? __iwi', 'Ce literă lipsește de la începutul cuvântului kiwi?', 'K', ['C', 'Q']),
    e('🧘 Ce literă lipsește? __oga', 'Ce literă lipsește de la începutul cuvântului yoga?', 'Y', ['I', 'W']),
    e('Cum se citește litera Q în „Qatar”?', 'Cum se citește litera Q în numele Qatar?', 'ca C', ['ca I', 'ca V']),
    e('Ce înseamnă kg pe cântar?', 'Ce înseamnă literele k și g scrise pe cântar?', 'kilogram', ['kilometru', 'karate']),
    e('Care cuvânt se scrie cu W?', null, 'watt', ['vată', 'urs']),
    e('Ce literă rară are cuvântul „hobby”?', 'Ce literă rară are cuvântul hobby?', 'Y', ['K', 'Q']),
  ];
}
