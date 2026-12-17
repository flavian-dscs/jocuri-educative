// Matematică și explorarea mediului, clasa pregătitoare: Mișcarea corpurilor și schimbarea formei – deformare, rupere. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-deformare', titlu: 'Se îndoaie, se turtește, se rupe: forma lucrurilor se schimbă', icon: '🧽', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-deformare-rupere'] };
export const CAPITOLE = ['Pornim', 'Își schimbă forma', 'Se rup', 'Avem grijă', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vedem cum își schimbă lucrurile forma: se îndoaie, se turtesc sau se rup.' },
  { c: 'C', poza: 'bucuros', t: 'Plastilina mea își schimbă forma cum vreau eu!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Așa e! Când apăsăm plastilina, se turtește. Când strângem un burete, se face mic. Când umflăm un balon, se face mare.', s: { obiecte: rand([['a', '🧽', 'buretele'], ['b', '🎈', 'balonul'], ['c', '🥎', 'mingea moale']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Unele lucruri își schimbă forma și apoi revin, ca buretele sau mingea moale. Altele rămân schimbate, ca plastilina sau o foaie mototolită.', s: { obiecte: [{ k: 'a', e: '🧽', l: 'revine', x: 200, y: 150, m: 90 }, { k: 'd', e: '📄', l: 'rămâne mototolită', x: 424, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Ce revine la forma lui după ce îl strângem?', var: ['buretele', 'plastilina', 'foaia mototolită'], corect: 'buretele', bine: 'Bravo! Buretele revine la forma lui.', rau: 'Plastilina și foaia rămân schimbate. Buretele revine.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă tragem sau apăsăm prea tare, unele lucruri se rup: foaia de hârtie, ața, vârful creionului.', s: { obiecte: rand([['h', '📄', 'hârtia'], ['t', '🧵', 'ața'], ['k', '✏️', 'vârful creionului']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Ce se rupe ușor dacă tragem de el?', var: ['o foaie de hârtie', 'o piatră', 'o lingură de metal'], corect: 'o foaie de hârtie', bine: 'Corect! Hârtia se rupe ușor.', rau: 'Piatra și lingura sunt tari. Hârtia se rupe ușor.' } },
  { c: 'B', q: { text: '📄 Mototolim o foaie de hârtie. Ce se întâmplă?', rostit: 'Mototolim o foaie de hârtie. Ce se întâmplă?', var: ['își schimbă forma', 'se transformă în apă', 'devine piatră'], corect: 'își schimbă forma', bine: 'Bravo! Foaia își schimbă forma și rămâne șifonată.', rau: 'Foaia mototolită își schimbă forma.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'De aceea avem grijă de lucruri: nu trântim jucăriile, nu rupem cărțile și nu apăsăm prea tare pe creion.', s: { obiecte: rand([['g1', '📚', 'cărți întregi'], ['g2', '🧸', 'jucării îngrijite']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am grijă de cărțile mele și nu le rup!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: lucrurile se pot îndoi, turti sau strânge. Unele revin, altele rămân schimbate, iar dacă forțăm prea tare, se rup.', s: { obiecte: [], card: { titlu: '⭐ Forma lucrurilor', randuri: ['Se îndoaie, se turtesc, se strâng.', 'Unele revin, altele rămân schimbate.', 'Dacă forțăm prea tare, se rup.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Când apăsăm, tragem sau strângem, forma lucrurilor se schimbă.' });
  return [
    e('Apăsăm plastilina. Ea:', 'se turtește', ['zboară', 'se face apă']),
    e('Strângem un burete și îi dăm drumul. El:', 'revine la forma lui', ['rămâne mic pentru totdeauna']),
    e('Ce se poate rupe dacă tragem tare?', 'ața', ['piatra', 'muntele']),
    e('Ce se face mai mare când îl umflăm?', '🎈 balonul', ['🪨 piatra', '🔨 ciocanul']),
    e('O cutie de suc strivită:', 'rămâne turtită', ['revine singură']),
    e('Cum ne purtăm cu cărțile?', 'avem grijă să nu le rupem', ['le rupem paginile']),
  ];
}
