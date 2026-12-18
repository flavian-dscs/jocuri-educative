// Dezvoltare personală, clasa pregătitoare: Obiectele mele de igienă și spălarea mâinilor. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-obiecte-igiena', titlu: 'Săpunul, periuța și prosopul: ne spălăm pe mâini', icon: '🧼', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-obiecte-de-igiena'] };
export const CAPITOLE = ['Pornim', 'Obiectele de igienă', 'Spălatul pe mâini', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Ghici ghicitoarea mea: face spumă, miroase frumos și ne curăță mâinile. Ce este?' },
  { c: 'C', poza: 'bucuros', t: 'Săpunul!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Săpunul este un obiect de igienă. Mai avem periuța și pasta de dinți, pieptenele și prosopul.', s: { obiecte: rand([['sapun', '🧼', 'săpun'], ['periuta', '🪥', 'periuță'], ['pieptene', '🪮', 'pieptene'], ['prosop', '🧻', 'prosop']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare are obiectele lui de igienă. Periuța și prosopul nu le împrumutăm altora.' },
  { c: 'B', q: { text: 'Cu ce ne spălăm pe dinți?', var: ['cu periuța', 'cu pieptenele', 'cu prosopul'], corect: 'cu periuța', bine: 'Bravo! Dinții îi spălăm cu periuța și pasta.', rau: 'Dinții îi spălăm cu periuța.' }, s: { obiecte: [{ k: 'd', e: '🦷', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne spălăm pe mâini înainte de masă și după ce mergem la toaletă. Iată pașii:', s: { obiecte: coloanaCuv([['p1', '1. ud mâinile'], ['p2', '2. săpun și spumă'], ['p3', '3. clătesc'], ['p4', '4. mă șterg cu prosopul']], 110, {}, 66) } },
  { c: 'B', poza: 'arata', t: 'Spuma o frecăm bine, cât cântăm o mică melodie: între degete, pe palme și pe unghii.' },
  { c: 'B', q: { text: 'Când ne spălăm pe mâini?', var: ['înainte de masă', 'doar duminica', 'niciodată'], corect: 'înainte de masă', bine: 'Corect! Și după toaletă.', rau: 'Ne spălăm pe mâini înainte de masă și după toaletă.' }, s: { obiecte: [{ k: 'd', e: '🍽️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce facem după ce ne clătim mâinile?', var: ['ne ștergem cu prosopul', 'le băgăm în noroi', 'ne pieptănăm'], corect: 'ne ștergem cu prosopul', bine: 'Da! Mâinile curate le ștergem cu prosopul.', rau: 'După clătit, ne ștergem cu prosopul.' }, s: { obiecte: [{ k: 'd', e: '🧻', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: mâinile curate ne feresc de microbi și de boli.', s: { obiecte: [], card: { titlu: '⭐ Mâini curate', randuri: ['Înainte de masă', 'După toaletă', 'Apă, săpun, prosop'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne spălăm cu apă și săpun, ne ștergem cu prosopul, dinții îi spălăm cu periuța.' });
  return [
    e('🪮 Cu pieptenele...', 'Ce facem cu pieptenele?', 'ne pieptănăm', ['ne spălăm pe dinți', 'ne ștergem']),
    e('🧼 Ce face spumă pe mâini?', 'Ce face spumă pe mâini?', 'săpunul', ['prosopul', 'pieptenele']),
    e('Periuța mea de dinți o împrumut?', null, 'nu, e doar a mea', ['da, oricui', 'da, colegului']),
    e('Ai fost la toaletă. Acum...', null, 'mă spăl pe mâini', ['mănânc imediat', 'mă joc']),
    e('Primul pas la spălat:', 'Care este primul pas la spălatul pe mâini?', 'ud mâinile', ['mă șterg', 'clătesc spuma']),
  ];
}
