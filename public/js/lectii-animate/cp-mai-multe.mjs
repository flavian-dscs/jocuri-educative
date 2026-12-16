// Matematică și explorarea mediului, clasa pregătitoare: Mai multe, mai puține, tot atâtea. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-mai-multe', titlu: 'Mai multe, mai puține, tot atâtea', icon: '⚖️', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-mai-multe-mai-putine'] };
export const CAPITOLE = ['Pornim', 'Perechi', 'Tot atâtea', 'Regula'];

// două rânduri unul sub altul, cu aceeași distanță, ca să se vadă perechile
const GAP = 100;
const rand2 = (p, e, n, y, { lumina = [] } = {}) =>
  Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, x: 112 + i * GAP, y, m: 66, lumina: lumina.includes(i) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm grupuri: unde sunt mai multe și unde sunt mai puține.' },
  { c: 'C', poza: 'gandeste', t: 'Și cum îmi dau seama, fără să număr?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Facem perechi! Uite câinii și oasele. Fiecare câine primește un os.', s: { obiecte: [...rand2('c', '🐶', 4, 110), ...rand2('o', '🦴', 3, 240)] } },
  { c: 'B', poza: 'arata', t: 'Un câine a rămas fără os. Deci sunt mai mulți câini decât oase.', s: { obiecte: [...rand2('c', '🐶', 4, 110, { lumina: [3] }), ...rand2('o', '🦴', 3, 240)] } },
  { c: 'C', poza: 'bucuros', t: 'Și oasele sunt mai puține decât câinii!' },
  { c: 'B', q: { text: 'Unde sunt mai multe animale?', rostit: 'Uite pisicile și șoriceii. Unde sunt mai multe animale?', var: ['🐱', '🐭'], corect: '🐱', bine: 'Bravo! Sunt mai multe pisici. Două pisici au rămas fără pereche.', rau: 'Facem perechi: două pisici rămân fără șoricel. Deci sunt mai multe pisici.' }, s: { obiecte: [...rand2('p', '🐱', 5, 110), ...rand2('s', '🐭', 3, 240)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori fiecare are pereche și nu rămâne nimeni singur. Atunci spunem: tot atâtea.', s: { obiecte: [...rand2('a', '🐝', 4, 110), ...rand2('f', '🌸', 4, 240)] } },
  { c: 'C', poza: 'bucuros', t: 'Fiecare albină are floarea ei! Sunt tot atâtea!' },
  { c: 'B', q: { text: 'Unde sunt mai puține fructe?', rostit: 'Mere sau pere? Unde sunt mai puține fructe?', var: ['🍎', '🍐'], corect: '🍎', bine: 'Corect! Sunt mai puține mere: doar două.', rau: 'Sunt doar două mere și cinci pere. Mai puține sunt merele.' }, s: { obiecte: [...rand2('m', '🍎', 2, 110), ...rand2('r', '🍐', 5, 240)] } },
  { c: 'B', q: { text: 'Copii și scaune: sunt tot atâtea?', rostit: 'Copiii și scaunele: sunt tot atâtea?', var: ['da', 'nu'], corect: 'da', bine: 'Da! Fiecare copil are un scaun. Sunt tot atâtea.', rau: 'Uite: fiecare copil are scaunul lui. Sunt tot atâtea.' }, s: { obiecte: [...rand2('k', '🧒', 3, 110), ...rand2('y', '🪑', 3, 240)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: facem perechi. Unde rămân lucruri fără pereche, acolo sunt mai multe.', s: { obiecte: [], card: { titlu: '⭐ Comparăm grupuri', randuri: ['Facem perechi: unul cu unul.', 'Rămân fără pereche: sunt mai multe.', 'Nu rămâne niciunul: tot atâtea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă perechi. Unde rămân fără pereche, sunt mai multe.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Mai multe? 🐸 🐸 🐸 | 🐟 🐟', 'Unde sunt mai multe: broaște sau pești?', '🐸', ['🐟']),
    e('Mai puține? 🚗 🚗 | 🚲 🚲 🚲 🚲', 'Unde sunt mai puține: mașini sau biciclete?', '🚗', ['🚲']),
    e('Tot atâtea? 🍪 🍪 🍪 | 🥛 🥛 🥛', 'Fursecuri și pahare cu lapte: sunt tot atâtea?', 'da', ['nu'], 'Fiecare fursec are paharul lui: tot atâtea.'),
    e('Mai multe? ⭐ ⭐ ⭐ ⭐ ⭐ | 🌙 🌙 🌙 🌙', 'Unde sunt mai multe: stele sau luni?', '⭐', ['🌙']),
    e('Mai mare: 4 sau 7?', 'Care număr este mai mare: patru sau șapte?', 7, [4], 'Numărând, șapte vine după patru: e mai mare.'),
    e('Mai mic: 6 sau 2?', 'Care număr este mai mic: șase sau doi?', 2, [6], 'Doi vine înainte de șase: e mai mic.'),
  ];
}
