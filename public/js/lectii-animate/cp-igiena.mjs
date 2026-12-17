// Matematică și explorarea mediului, clasa pregătitoare: Corpul omenesc; igiena corpului. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-igiena', titlu: 'Igiena corpului: mâini curate, dinți curați', icon: '🧼', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-igiena-corpului'] };
export const CAPITOLE = ['Pornim', 'Mâinile', 'Dinții', 'Tot corpul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm cum ne păstrăm corpul curat și sănătos.' },
  { c: 'C', poza: 'bucuros', t: 'Știu! Mă spăl pe mâini!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Așa e! Ne spălăm pe mâini cu apă și săpun: înainte de masă, după toaletă și după joacă. Frecăm palmele, degetele și unghiile.', s: { obiecte: rand([['m1', '🧼', 'săpun'], ['m2', '💧', 'apă'], ['m3', '🙌', 'frecăm bine']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Pe mâini stau microbi atât de mici încât nu-i vedem, dar ne pot îmbolnăvi. Săpunul îi îndepărtează.', s: { obiecte: [{ k: 'mb', e: '🦠', x: 200, y: 150, m: 90 }, { k: 'sp', e: '🧼', x: 424, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Când ne spălăm pe mâini?', var: ['înainte de masă', 'doar duminica', 'niciodată'], corect: 'înainte de masă', bine: 'Bravo! Și înainte de masă, și după joacă, și după toaletă.', rau: 'Ne spălăm pe mâini înainte de masă, după toaletă și după joacă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne spălăm pe dinți dimineața și seara, cu periuța și pasta de dinți, cam două minute.', s: { obiecte: rand([['d1', '🪥', 'periuța'], ['d2', '🦷', 'dintele'], ['d3', '⏱️', 'două minute']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Când ne spălăm pe dinți?', var: ['dimineața și seara', 'o dată pe săptămână', 'niciodată'], corect: 'dimineața și seara', bine: 'Corect! Dimineața și seara, ca dinții să rămână sănătoși.', rau: 'Ne spălăm pe dinți de două ori pe zi: dimineața și seara.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru tot corpul: facem baie sau duș, ne pieptănăm, ne tăiem unghiile și purtăm haine curate.', s: { obiecte: rand([['c1', '🛁', 'baie'], ['c2', '💇', 'pieptănat'], ['c3', '✂️', 'unghii tăiate'], ['c4', '👕', 'haine curate']], 150, { m: 72 }) } },
  { c: 'B', q: { text: 'Ce obiect folosește fiecare doar pentru el?', var: ['periuța de dinți', 'mingea', 'cartea'], corect: 'periuța de dinți', bine: 'Bravo! Periuța, prosopul și pieptenele sunt doar ale noastre.', rau: 'Periuța de dinți nu se împrumută: fiecare o are pe a lui.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu am periuța mea verde și prosopul meu!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un corp curat este un corp sănătos.', s: { obiecte: [], card: { titlu: '⭐ Igiena corpului', randuri: ['Mâini curate: apă și săpun', 'Dinți curați: dimineața și seara', 'Baie, unghii tăiate, haine curate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Apă și săpun pentru mâini, periuță și pastă pentru dinți.' });
  return [
    e('Cu ce ne spălăm pe mâini?', 'cu apă și săpun', ['cu nisip', 'cu pastă de dinți']),
    e('Ce folosim ca să ne spălăm pe dinți?', 'periuța și pasta de dinți', ['pieptenele', 'buretele de vase']),
    e('Când ne spălăm pe mâini?', 'după ce ne jucăm afară', ['înainte să ne murdărim', 'doar seara']),
    e('Ce ne poate îmbolnăvi dacă nu ne spălăm?', 'microbii', ['săpunul', 'apa curată']),
    e('Ce facem când unghiile sunt prea lungi?', 'le tăiem', ['le roadem', 'le lăsăm murdare']),
    e('Prosopul și periuța de dinți sunt:', 'doar ale noastre', ['ale tuturor colegilor', 'pentru împrumutat']),
  ];
}
