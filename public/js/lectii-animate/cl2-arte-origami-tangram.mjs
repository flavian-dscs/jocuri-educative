// Arte vizuale și abilități practice, clasa a II-a: îndoitura vale și îndoitura munte, căpșorul de cățel din origami,
// tangramul tăiat dintr-un pătrat (5 triunghiuri, 1 pătrat, 1 paralelogram) și arcul din fâșii împletite. Profesor: Penso.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-origami-tangram', titlu: 'Origami și tangram', icon: '🔺', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-origami-tangram'] };
export const CAPITOLE = ['Pornim', 'Îndoiturile', 'Tangramul', 'Împletim hârtia', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja că la origami doar îndoim hârtia și că tangramul are șapte piese. Azi aflăm secretele lor și ne facem chiar noi un tangram!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La origami avem două feluri de îndoituri. La îndoitura vale, hârtia se îndoaie spre noi și pliul se adâncește, ca o vale. La îndoitura munte, hârtia se îndoaie în spate și pliul se ridică, ca un munte.', s: { obiecte: rand([['vale', '🏞️', 'îndoitura vale'], ['munte', '⛰️', 'îndoitura munte']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'După fiecare îndoitură, trecem cu unghia peste pliu, ca să rămână bine marcat. Colțurile trebuie să se întâlnească exact.' },
  { c: 'B', q: { text: 'Pliul se ridică spre noi, ca un vârf. Ce îndoitură este?', var: ['munte', 'vale', 'răsucire'], corect: 'munte', bine: 'Corect! Pliul ridicat ca un vârf este îndoitura munte.', rau: 'Când pliul se ridică, ca un vârf, avem îndoitura munte.' } },
  { c: 'B', poza: 'arata', t: 'Facem un căpșor de cățel. Îndoim pătratul pe diagonală și iese un triunghi. Îndoim în jos colțurile de sus: sunt urechile. Ridicăm puțin vârful de jos: e botul.', s: { obiecte: [{ k: 'patrat', e: '🟧', x: 180, y: 150, m: 90 }, { k: 'sageata', w: '➜', x: 312, y: 150, m: 50 }, { k: 'catel', e: '🐶', x: 444, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce formă iese când îndoim pătratul pe diagonală?', var: ['un triunghi', 'un cerc', 'un dreptunghi'], corect: 'un triunghi', bine: 'Bravo! Diagonala împarte pătratul în două triunghiuri.', rau: 'Îndoit pe diagonală, pătratul devine un triunghi.' } },
  { c: 'C', poza: 'bucuros', t: 'Cățelul meu are urechi lăsate și un bot mic! Îi desenez ochii.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Tangramul este un joc chinezesc foarte vechi. Toate cele șapte piese se taie dintr-un singur pătrat.', s: { obiecte: [{ k: 'patrat', e: '🟧', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Piesele sunt: cinci triunghiuri, un pătrat și un paralelogram. Triunghiurile sunt două mari, unul mijlociu și două mici.', s: { obiecte: randCuv([['t5', '5 triunghiuri'], ['p1', '1 pătrat'], ['pa', '1 paralelogram']], 130, { m: 26 }), creta: ['triunghiuri: 2 mari · 1 mijlociu · 2 mici'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câte triunghiuri are tangramul?', var: ['cinci', 'două', 'șapte'], corect: 'cinci', bine: 'Corect! Cinci triunghiuri, plus un pătrat și un paralelogram fac șapte piese.', rau: 'Tangramul are cinci triunghiuri. Cu pătratul și paralelogramul, sunt șapte piese.' } },
  { c: 'B', q: { text: 'Piesa cu patru laturi, înclinată ca un pătrat împins într-o parte, este...', var: ['paralelogramul', 'cercul', 'triunghiul'], corect: 'paralelogramul', bine: 'Bravo! Paralelogramul are laturile opuse paralele, dar e înclinat.', rau: 'Piesa înclinată, cu patru laturi, este paralelogramul.' } },
  { c: 'B', poza: 'arata', t: 'Ne facem tangramul nostru. Un adult ne ajută să trasăm liniile cu rigla pe un pătrat de carton. Tăiem pe linii cu foarfeca și colorăm piesele.' },
  { c: 'B', poza: 'arata', t: 'Folosim toate piesele, una lângă alta, fără să le suprapunem. Facem o pisică, o rață sau o casă. Apoi încercăm provocarea: punem piesele la loc, în pătratul de la început!', s: { obiecte: rand([['pisica', '🐈'], ['rata', '🦆'], ['casa', '🏠']], 150, { m: 90 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hârtia se poate și împleti. Lipim două fâșii lungi, de culori diferite, în formă de colț. Apoi le îndoim pe rând, una peste alta, până la capăt.', s: { creta: [], obiecte: rand([['f1', '🟥', 'fâșia 1'], ['f2', '🟨', 'fâșia 2']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Lipim capetele și întindem împletitura: iese un arc de hârtie, care sare ca o scăriță. Din arcuri facem mâinile unui omuleț sau un șarpe săltăreț.' },
  { c: 'B', q: { text: 'Cum îndoim cele două fâșii?', var: ['pe rând, una peste alta', 'amândouă deodată', 'nu le îndoim'], corect: 'pe rând, una peste alta', bine: 'Corect! Pe rând, una peste alta, și iese arcul.', rau: 'Fâșiile se îndoaie pe rând, una peste alta.' } },
  { c: 'C', poza: 'bucuros', t: 'Omulețul meu are mâini și picioare din arcuri de hârtie!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la origami facem îndoituri vale și munte, bine marcate. Tangramul se taie dintr-un pătrat. Fâșiile împletite fac un arc.', s: { obiecte: [], card: { titlu: '⭐ Origami și tangram', randuri: ['Îndoitura vale și îndoitura munte', 'Tangram: 5 triunghiuri, 1 pătrat, 1 paralelogram', 'Fâșii împletite pe rând: arcul de hârtie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La vale pliul se adâncește, la munte se ridică. Tangramul are cinci triunghiuri, un pătrat și un paralelogram, tăiate dintr-un pătrat.' });
  return [
    e('Pliul care se adâncește, ca o vale, face îndoitura...', null, 'vale', ['munte', 'cerc']),
    e('🧩 Câte piese are tangramul?', 'Câte piese are tangramul?', 'șapte', ['cinci', 'zece']),
    e('Piesele tangramului se taie dintr-un...', null, 'pătrat', ['cerc', 'triunghi']),
    e('🔺 Câte triunghiuri mari are tangramul?', 'Câte triunghiuri mari are tangramul?', 'două', ['cinci', 'unul']),
    e('🐶 Pentru căpșorul de cățel, îndoim pătratul pe...', 'Pentru căpșorul de cățel, cum îndoim pătratul?', 'diagonală', ['margine', 'nicăieri']),
    e('Două fâșii îndoite pe rând, una peste alta, fac un...', null, 'arc de hârtie', ['avion', 'coif']),
  ];
}
