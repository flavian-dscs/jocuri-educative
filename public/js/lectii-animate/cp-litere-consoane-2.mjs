// Comunicare în limba română, clasa pregătitoare: Literele mari și mici de tipar D, V, Z, B, F, G, H, J și literele rare X, K, Q, W, Y. Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cp-litere-consoane-2', titlu: 'Literele de tipar D, V, Z, B, F, G, H, J, X, K, Q, W, Y', icon: '🔠', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-litere-tipar-consoane-2'] };
export const CAPITOLE = ['Pornim', 'D V Z B F G', 'H J', 'Litere rare', 'Regula'];

const X3 = [140, 312, 484];
const trei = (lista) => lista.flatMap(([w, e, l], i) => {
  const x = lista.length === 2 ? [200, 424][i] : X3[i];
  // de tipar sus, aceeași literă de mână dedesubt, apoi desenul
  return [...tiparPesteMana(`L${i}`, w, x, 70, 60, { dy: 80 }), { k: `P${i}`, e, l, x, y: 285, m: 58 }];
});
const mare = (w) => tiparSiMana('L', w, 312, 150, 130);
const poza = (e, l) => [{ k: 'd', e, l, x: 312, y: 150, m: 120 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi terminăm literele de tipar: D, V, Z, B, F, G, H, J și câteva litere rare.' },
  { c: 'C', poza: 'bucuros', t: 'Atunci o să știu toate literele!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'D mare și d mic, ca în delfin. V mare și v mic, ca în vulpe. Z mare și z mic, ca în zebră.', s: { obiecte: trei([['D d', '🐬', 'delfin'], ['V v', '🦊', 'vulpe'], ['Z z', '🦓', 'zebră']]) } },
  { c: 'B', poza: 'arata', t: 'B mare și b mic, ca în balon. F mare și f mic, ca în fluture. G mare și g mic, ca în gogoașă.', s: { obiecte: trei([['B b', '🎈', 'balon'], ['F f', '🦋', 'fluture'], ['G g', '🍩', 'gogoașă']]) } },
  { c: 'B', q: { text: '🦋 Cu ce literă începe cuvântul „fluture”?', rostit: 'Cu ce literă începe cuvântul fluture?', var: ['F', 'V', 'B'], corect: 'F', bine: 'Bravo! Fluture începe cu F.', rau: 'Spune rar: f-lu-tu-re. Primul sunet se scrie cu F.' }, s: { obiecte: poza('🦋', 'fluture') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'H mare și h mic, ca în hartă. J mare și j mic, ca în jucărie.', s: { obiecte: trei([['H h', '🗺️', 'hartă'], ['J j', '🧸', 'jucărie']]) } },
  { c: 'B', poza: 'arata', t: 'Atenție la b, d și p mic! Seamănă, dar burtica stă în altă parte: b are burtica jos în dreapta, d jos în stânga, iar p are codița în jos.', s: { obiecte: randCuv([['b', 'b'], ['d', 'd'], ['p', 'p']], 160, { m: 80, mana: 'si' }) } },
  { c: 'B', q: { text: 'Ce literă este aceasta?', var: ['d', 'b', 'p'], corect: 'd', bine: 'Corect! Este d, cu burtica în stânga.', rau: 'Burtica e în stânga și bastonul în sus: este d.' }, s: { obiecte: mare('d') } },
  { c: 'B', q: { text: '🎈 Cu ce literă începe cuvântul „balon”?', rostit: 'Cu ce literă începe cuvântul balon?', var: ['B', 'D', 'P'], corect: 'B', bine: 'Bravo! Balon începe cu B.', rau: 'Se aude b: balon începe cu B.' }, s: { obiecte: poza('🎈', 'balon') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Literele X, K, Q, W și Y apar mai rar, mai ales în cuvinte venite din alte limbi, ca koala sau yo-yo.', s: { obiecte: [...randCuv([['r1', 'X x'], ['r2', 'K k'], ['r3', 'Q q'], ['r4', 'W w'], ['r5', 'Y y']], 95, { m: 34, mana: 'si' }), { k: 'k', e: '🐨', l: 'koala', x: 220, y: 250, m: 64 }, { k: 'y', e: '🪀', l: 'yo-yo', x: 404, y: 250, m: 64 }] } },
  { c: 'B', q: { text: '🐨 Cu ce literă începe cuvântul „koala”?', rostit: 'Cu ce literă începe cuvântul koala?', var: ['K', 'C', 'Q'], corect: 'K', bine: 'Bravo! Koala se scrie cu K, deși se aude ca c.', rau: 'Koala este un cuvânt venit din altă limbă și se scrie cu K.' }, s: { obiecte: poza('🐨', 'koala') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: acum cunoști toate literele de tipar! Fii atent la b, d și p, care seamănă între ele.', s: { obiecte: [], card: { mana: 'D d  V v  Z z  B b  F f  G g  H h  J j  X x  K k  Q q  W w  Y y', titlu: '⭐ Literele de tipar', randuri: ['D d, V v, Z z, B b, F f, G g, H h, J j', 'Rare: X x, K k, Q q, W w, Y y', 'Atenție la b, d, p!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă primul sunet.' });
  return [
    e('🦊 Cu ce literă începe „vulpe”?', 'Cu ce literă începe cuvântul vulpe?', 'V', ['F', 'B']),
    e('🦓 Cu ce literă începe „zebră”?', 'Cu ce literă începe cuvântul zebră?', 'Z', ['S', 'J']),
    e('🐬 Cu ce literă începe „delfin”?', 'Cu ce literă începe cuvântul delfin?', 'D', ['B', 'P']),
    e('Ce literă mică se potrivește cu G?', 'Ce literă mică se potrivește cu G mare?', 'g', ['q', 'j']),
    e('🗺️ Cu ce literă începe „hartă”?', 'Cu ce literă începe cuvântul hartă?', 'H', ['F', 'J']),
    e('🧸 Cu ce literă începe „jucărie”?', 'Cu ce literă începe cuvântul jucărie?', 'J', ['G', 'Z']),
  ];
}
