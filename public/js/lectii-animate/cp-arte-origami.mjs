// Arte vizuale și abilități practice, clasa pregătitoare: Origami și tangram: morișca, bărcuța, puzzle-ul. Profesor: Penso.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-origami', titlu: 'Origami și tangram', icon: '⛵', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-origami-tangram-jucarii'] };
export const CAPITOLE = ['Pornim', 'Origami', 'Tangram', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi ne facem singuri jucării din hârtie.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Origami înseamnă să faci figuri doar îndoind hârtia, fără lipici și fără foarfecă. Așa se fac bărcuțe, avioane și coifuri.', s: { obiecte: rand([['barca', '⛵'], ['avion', '✈️'], ['coif', '👑']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce folosim la origami?', var: ['doar hârtie îndoită', 'lipici și cuie', 'plastilină'], corect: 'doar hârtie îndoită', bine: 'Corect! Origami înseamnă doar îndoituri.', rau: 'La origami doar îndoim hârtia.' } },
  { c: 'B', poza: 'arata', t: 'Morișca: un pătrat de hârtie îndoit la colțuri, prins în mijloc. Când sufli, se învârte!', s: { obiecte: [{ k: 'd', e: '🎡', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Bărcuța mea plutește în cadă!' },
  { c: 'B', q: { text: 'Ce face morișca atunci când sufli în ea?', var: ['se învârte', 'cântă', 'se topește'], corect: 'se învârte', bine: 'Bravo! Vântul o învârte.', rau: 'Morișca se învârte când sufli.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Tangramul e un puzzle din șapte piese: triunghiuri, un pătrat și un paralelogram. Din ele facem o pisică, o casă sau o barcă.', s: { obiecte: randCuv([['t', '🔺 triunghiuri'], ['p', '🟦 pătrat']], 150) } },
  { c: 'B', q: { text: 'Din câte piese e făcut tangramul?', var: ['șapte', 'două', 'o sută'], corect: 'șapte', bine: 'Corect! Șapte piese, nicio piesă în plus.', rau: 'Tangramul are șapte piese.' } },
  { c: 'B', poza: 'arata', t: 'Regula tangramului: folosim toate piesele și nu le punem una peste alta.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: îndoim cu grijă și apăsăm pliurile. Cu răbdare, o foaie devine jucărie!', s: { obiecte: [], card: { titlu: '⭐ Jucării din hârtie', randuri: ['Origami: doar îndoim', 'Morișca și bărcuța', 'Tangramul: 7 piese'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Origami înseamnă figuri din hârtie îndoită. Tangramul are 7 piese, pe care le folosim pe toate.' });
  return [
    e('⛵ Bărcuța de hârtie o facem prin...', 'Bărcuța de hârtie o facem cum?', 'îndoire', ['lipire', 'coasere']),
    e('La tangram folosim...', null, 'toate piesele', ['o singură piesă', 'nicio piesă']),
    e('🎡 Ce jucărie se învârte în vânt?', 'Ce jucărie se învârte în vânt?', 'morișca', ['bărcuța', 'coiful']),
    e('Piesele tangramului le punem una peste alta?', null, 'nu', ['da', 'mereu']),
    e('🔺 Multe piese de tangram au forma de...', 'Multe piese de tangram au ce formă?', 'triunghi', ['cerc', 'stea']),
  ];
}
