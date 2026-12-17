// Matematică și explorarea mediului, clasa a II-a: Probleme cu una sau două operații de adunare și scădere (până la 1000); cuvintele-cheie. Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-probleme-adunare-scadere', titlu: 'Probleme cu adunări și scăderi', icon: '🧩', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-probleme-adunare-scadere'] };
export const CAPITOLE = ['Pornim', 'Cuvintele-cheie', 'Două operații', 'Încearcă tu', 'Regula'];

const VERDE = '#bbf7d0', ROSU = '#fecaca';
// cuvintele care ne arată operația: în stânga adunăm, în dreapta scădem
const CHEI = [
  ...coloanaCuv([['a0', '+ în total'], ['a1', '+ împreună'], ['a2', '+ cu 5 mai mult']], 110, { bg: VERDE }, 70, 165),
  ...coloanaCuv([['s0', '− rămân'], ['s1', '− cu 5 mai puțin'], ['s2', '− cu cât mai mult?']], 110, { bg: ROSU }, 70, 459),
];
// povestea problemei, pe cartonașe: ce avem la început și ce se întâmplă, pe rând
const poveste = (lista, lum = []) => lista.map(([e, w, bg], i, a) => ({ k: `pv${i}`, w: `${w} ${e}`, box: true, bg, m: 30, x: Math.round((624 * (i + 1)) / (a.length + 1)), y: 80, lumina: lum.includes(i) }));
const LIVADA = [['🍎', '250'], ['🧺', '+ 130', VERDE], ['🛒', '− 300', ROSU]];
const AUTOBUZ = [['🚌', '45'], ['⬇️', '− 12', ROSU], ['⬆️', '+ 20', VERDE]];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme cu numere până la o mie și învățăm cuvintele care ne arată operația.' },
  { c: 'C', poza: 'gandeste', t: 'Cum îmi dau seama dacă trebuie să adun sau să scad?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă cuvintele-cheie! În total, împreună, cu atât mai mult: adunăm. Rămân, cu atât mai puțin: scădem.', s: { obiecte: CHEI } },
  { c: 'B', poza: 'arata', t: 'O bibliotecă are trei sute douăzeci de cărți cu povești. Cărțile despre animale sunt cu o sută cincizeci mai multe. Câte cărți despre animale are biblioteca?', s: { obiecte: CHEI.map((o) => ({ ...o, lumina: o.k === 'a2' })), creta: ['320 + 150 = ?'], cretaY: 330 } },
  { c: 'B', q: { text: '320 + 150 = ?', rostit: 'Cu o sută cincizeci mai multe: adunăm. Trei sute douăzeci plus o sută cincizeci. Cât fac?', var: [470, 170, 460], corect: 470, bine: 'Bravo! Biblioteca are patru sute șaptezeci de cărți despre animale.', rau: 'Adunăm sutele: trei sute plus o sută fac patru sute. Apoi zecile: douăzeci plus cincizeci fac șaptezeci. Patru sute șaptezeci.' } },
  { c: 'B', q: { text: 'Adunăm sau scădem?', rostit: 'Un tren are patru sute de locuri. Trei sute de locuri sunt ocupate. Câte locuri au rămas libere? Adunăm sau scădem?', var: ['scădem', 'adunăm'], corect: 'scădem', bine: 'Corect! Ne întreabă câte rămân, deci scădem: patru sute minus trei sute egal o sută.', rau: 'Cuvântul rămân ne spune să scădem: patru sute minus trei sute egal o sută de locuri libere.' }, s: { obiecte: CHEI.map((o) => ({ ...o, lumina: o.k === 's0' })), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atenție la o capcană! Ana are cincizeci de timbre, iar Dan are optzeci. Cu cât are Dan mai multe? Aici scădem, chiar dacă auzim cuvintele mai mult!', s: { obiecte: CHEI.map((o) => ({ ...o, lumina: o.k === 's2' })), creta: ['80 − 50 = 30'], cretaY: 330 } },
  { c: 'B', q: { text: 'Cu cât este mai mare 90 decât 60?', rostit: 'Cu cât este mai mare nouăzeci decât șaizeci?', var: [30, 150, 60], corect: 30, bine: 'Perfect! Nouăzeci minus șaizeci egal treizeci.', rau: 'Când întrebăm cu cât este mai mare, scădem: nouăzeci minus șaizeci egal treizeci.' }, s: { creta: ['90 − 60 = ?'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, o problemă cu două operații. Într-o livadă s-au cules dimineața două sute cincizeci de mere, iar după-amiaza încă o sută treizeci. Apoi s-au vândut trei sute. Câte mere au rămas?', s: { obiecte: poveste(LIVADA), creta: [] } },
  { c: 'B', q: { text: '250 + 130 = ?', rostit: 'Primul pas: câte mere s-au cules în total? Două sute cincizeci plus o sută treizeci.', var: [380, 120, 370], corect: 380, bine: 'Bravo! În total s-au cules trei sute optzeci de mere.', rau: 'Două sute plus o sută fac trei sute. Cincizeci plus treizeci fac optzeci. Trei sute optzeci.' }, s: { obiecte: poveste(LIVADA, [0, 1]), creta: ['250 + 130 = ?'], cretaY: 190 } },
  { c: 'B', q: { text: '380 − 300 = ?', rostit: 'Al doilea pas: din trei sute optzeci de mere s-au vândut trei sute. Câte au rămas?', var: [80, 680, 180], corect: 80, bine: 'Corect! Au rămas optzeci de mere.', rau: 'Trei sute optzeci minus trei sute: sutele pleacă, rămân optzeci.' }, s: { obiecte: poveste(LIVADA, [2]), creta: ['250 + 130 = 380', '380 − 300 = ?'] } },
  { c: 'B', poza: 'bucuros', t: 'Putem scrie cei doi pași și într-un singur exercițiu. Răspunsul: au rămas optzeci de mere.', s: { creta: ['250 + 130 = 380', '380 − 300 = 80', '!250 + 130 − 300 = 80', 'R: 80 de mere'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum tu, {singur}! Într-un autobuz sunt patruzeci și cinci de călători. La o stație coboară doisprezece și urcă douăzeci. Câți călători sunt acum în autobuz?', s: { obiecte: poveste(AUTOBUZ), creta: [] } },
  { c: 'B', q: { text: '45 − 12 + 20 = ?', rostit: 'Patruzeci și cinci minus doisprezece, apoi plus douăzeci. Câți călători sunt acum?', var: [53, 33, 77], corect: 53, bine: 'Bravo! Patruzeci și cinci minus doisprezece egal treizeci și trei. Treizeci și trei plus douăzeci egal cincizeci și trei.', rau: 'Pas cu pas: patruzeci și cinci minus doisprezece egal treizeci și trei. Apoi treizeci și trei plus douăzeci egal cincizeci și trei.' }, s: { obiecte: poveste(AUTOBUZ, [1, 2]), creta: ['45 − 12 = ?', '… + 20 = ?'], cretaY: 190 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi caut cuvintele-cheie, apoi calculez pas cu pas.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ne spun cuvintele din problemă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunăm sau scădem?', randuri: ['În total, împreună, cu 5 mai mult: adunăm.', 'Rămân, cu 5 mai puțin: scădem.', 'Cu cât este mai mare? Tot scădem.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În total, împreună, cu atât mai mult: adunăm. Rămân, cu atât mai puțin, cu cât este mai mare: scădem.' });
  return [
    e('Ai 200 de lei și cheltui 50. Câți lei îți rămân?', 'Ai două sute de lei și cheltui cincizeci. Câți lei îți rămân?', 150, [250, 100]),
    e('🌻 Ana are 34 de flori. Ion are cu 15 mai multe. Câte flori are Ion?', 'Ana are treizeci și patru de flori. Ion are cu cincisprezece mai multe. Câte flori are Ion?', 49, [19, 39]),
    e('Cu cât este mai mare 500 decât 300?', 'Cu cât este mai mare cinci sute decât trei sute?', 200, [800, 300]),
    e('📚 Pe raft sunt 120 de cărți. Se mai pun 30, apoi se iau 50. Câte sunt?', 'Pe raft sunt o sută douăzeci de cărți. Se mai pun treizeci, apoi se iau cincizeci. Câte cărți sunt pe raft?', 100, [200, 140]),
    e('Ce cuvinte ne spun să adunăm?', null, 'în total', ['rămân', 'cu atât mai puțin']),
    e('300 + 200 − 100 = ?', 'Trei sute plus două sute minus o sută. Cât fac?', 400, [600, 200]),
  ];
}
