// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): origami (ori = a îndoi, kami = hârtie; doar îndoim,
// pornind de la un pătrat), pătratul scos dintr-o foaie dreptunghiulară, îndoitura pe mijloc și pe diagonală, îndoitura
// vale și îndoitura munte (și cum sunt desenate în scheme); tangramul: exact 7 piese tăiate dintr-un pătrat (2 triunghiuri
// mari, 1 mijlociu, 2 mici, 1 pătrat, 1 paralelogram), două triunghiuri mici formează pătratul; exersăm: căpșorul de cățel
// și o figură de tangram; capcane (colțuri nepotrivite, piesă uitată, piese suprapuse, paralelogramul întors pe dos);
// aplicăm: arcul din fâșii împletite. Varianta De bază: cl2-arte-origami-tangram. Profesor: Penso.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-origami-tangram-complet', baza: 'cl2-arte-origami-tangram', titlu: 'Origami și tangram', icon: '🔺', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-origami-tangram'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const linie = (k, w, x, y, l) => ({ k, w, l, x, y, m: 40, c: '#b91c1c' });
const ORIGAMI = randCuv([['ori', 'ori = a îndoi'], ['kami', 'kami = hârtie']], 110, { bg: '#fde68a', m: 28 });
const FOAIE = rand([['foaie', '📄', 'foaie dreptunghiulară'], ['sag', '➡️', 'îndoi un colț, tai fâșia'], ['patrat', '🟧', 'pătrat']], 150, { m: 80 });
const INDOIRI = [
  { k: 'patrat', e: '🟧', l: 'pătratul', x: 312, y: 70, m: 70 },
  { k: 'mij', w: 'pe mijloc: margine peste margine', box: true, m: 20, x: 160, y: 200 },
  { k: 'diag', w: 'pe diagonală: colț peste colț', box: true, m: 20, x: 464, y: 200 },
  { k: 'drept', w: '▬', l: 'dreptunghi', c: '#f97316', m: 60, x: 160, y: 300 },
  { k: 'tri', e: '🔺', l: 'triunghi', m: 60, x: 464, y: 300 },
];
const VALE_MUNTE = rand([['vale', '🏞️', 'îndoitura vale: pliul adâncit'], ['munte', '⛰️', 'îndoitura munte: pliul ridicat']], 150, { m: 100 });
const SCHEMA = [linie('lv', '– – – – – –', 170, 150, 'vale: linie întreruptă'), linie('lm', '–·–·–·–', 454, 150, 'munte: linie și punct')];
// tangramul: rândul de sus are cele 5 triunghiuri (mărimi diferite), rândul de jos pătratul și paralelogramul
const PIESE = [
  { k: 'tm1', e: '🔺', l: 'mare', m: 90, x: 92, y: 100 },
  { k: 'tm2', e: '🔺', l: 'mare', m: 90, x: 202, y: 100 },
  { k: 'tmj', e: '🔺', l: 'mijlociu', m: 66, x: 312, y: 100 },
  { k: 'tmc1', e: '🔺', l: 'mic', m: 44, x: 422, y: 100 },
  { k: 'tmc2', e: '🔺', l: 'mic', m: 44, x: 532, y: 100 },
  { k: 'pp', e: '🟪', l: 'pătrat', m: 56, x: 230, y: 240 },
  { k: 'par', w: '▰', l: 'paralelogram', c: '#22c55e', m: 70, x: 394, y: 240 },
];
const MICI = [
  { k: 'tmc1', e: '🔺', l: 'mic', m: 60, x: 160, y: 150 },
  { k: 'plus', w: '+', m: 50, x: 250, y: 150 },
  { k: 'tmc2', e: '🔺', l: 'mic', m: 60, x: 340, y: 150 },
  { k: 'egal', w: '=', m: 50, x: 420, y: 150 },
  { k: 'pp', e: '🟪', l: 'pătratul', m: 70, x: 510, y: 150 },
];
const CATEL = coloanaCuv([['c1', '1. Îndoi pătratul pe diagonală'], ['c2', '2. Îndoi colțurile în jos: urechile'], ['c3', '3. Ridic puțin vârful: botul'], ['c4', '4. Desenez ochii și nasul']], 80, { m: 22 }, 72);
const CAPCANE = coloanaCuv([['k1', 'colțuri care nu se întâlnesc'], ['k2', 'o piesă uitată pe masă'], ['k3', 'piese puse una peste alta'], ['k4', 'paralelogramul pe fața greșită']], 80, { m: 22, bg: '#fee2e2' }, 72);
const ARC = rand([['f1', '🟥', 'fâșia 1'], ['f2', '🟨', 'fâșia 2'], ['om', '🧍', 'omuleț cu mâini din arcuri']], 150, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi lucrăm pe larg cu hârtia. O îndoim la origami, o tăiem pentru tangram și o împletim într-un arc.' },
  { c: 'B', poza: 'arata', t: 'Cuvântul origami vine din limba japoneză. Ori înseamnă a îndoi, iar kami înseamnă hârtie. La origami doar îndoim hârtia, fără foarfecă și fără lipici.', s: { obiecte: ORIGAMI } },
  { c: 'B', poza: 'arata', t: 'Pornim aproape mereu de la o foaie pătrată. Dacă avem o foaie dreptunghiulară, îndoim un colț până la marginea opusă și tăiem fâșia care rămâne. Folosim o foarfecă cu vârf rotund.', s: { obiecte: FOAIE } },
  { c: 'B', q: { text: 'La origami, hârtia doar o...', var: ['îndoim', 'lipim', 'tăiem'], corect: 'îndoim', bine: 'Corect! Origami înseamnă chiar a îndoi hârtia. Foarfeca și lipiciul nu intră în joc.', rau: 'Origami vine de la cuvintele japoneze pentru a îndoi și hârtie. Hârtia doar o îndoim.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pătratul se poate îndoi în două feluri. Pe mijloc, aducem o margine peste margine, iar pătratul devine un dreptunghi. Pe diagonală, aducem un colț peste colțul opus, iar pătratul devine un triunghi.', s: { obiecte: INDOIRI } },
  { c: 'B', q: { text: 'Aducem un colț al pătratului peste colțul opus. Ce formă iese?', var: ['un triunghi', 'un dreptunghi', 'un cerc'], corect: 'un triunghi', bine: 'Bravo! Îndoit pe diagonală, pătratul devine un triunghi.', rau: 'Colț peste colț înseamnă îndoitură pe diagonală. Iese un triunghi. Margine peste margine ar fi dat un dreptunghi.' }, s: { obiecte: cu(INDOIRI, ['diag', 'tri'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Îndoiturile au și nume. La îndoitura vale, hârtia se îndoaie spre noi, iar pliul se adâncește, ca o vale între dealuri. Pliul este linia îndoiturii.', s: { obiecte: cu(VALE_MUNTE, 'vale', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La îndoitura munte, hârtia se îndoaie în spate, iar pliul se ridică, ca un munte. De fapt, este o îndoitură vale văzută de pe cealaltă față a foii.', s: { obiecte: cu(VALE_MUNTE, 'munte', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În desenele care arată pașii de origami, îndoiturile au semne. Linia întreruptă înseamnă îndoitura vale. Linia cu liniuțe și puncte înseamnă îndoitura munte.', s: { obiecte: SCHEMA } },
  { c: 'B', q: { text: 'Întorci foaia pe cealaltă față. Îndoitura vale devine...', var: ['munte', 'vale', 'diagonală'], corect: 'munte', bine: 'Corect! Aceeași îndoitură e vale pe o față și munte pe cealaltă.', rau: 'Valea de pe o față se vede ca un munte pe cealaltă față a foii.' }, s: { obiecte: VALE_MUNTE } },
  { c: 'B', poza: 'arata', t: 'Acum tangramul. Este un joc vechi, din China. Are exact șapte piese, tăiate dintr-un singur pătrat.', s: { obiecte: PIESE } },
  { c: 'B', poza: 'arata', t: 'Să le numărăm. Sunt cinci triunghiuri: două mari, unul mijlociu și două mici. Apoi un pătrat și un paralelogram. Cinci și cu două fac șapte.', s: { creta: ['5 triunghiuri + 1 pătrat + 1 paralelogram = 7 piese'], cretaY: 345 } },
  { c: 'B', q: { text: 'Câte triunghiuri mici are tangramul?', var: ['două', 'cinci', 'unul'], corect: 'două', bine: 'Bravo! Are două triunghiuri mici, două mari și unul mijlociu.', rau: 'Triunghiurile mici sunt două. În total sunt cinci triunghiuri: două mari, unul mijlociu și două mici.' }, s: { obiecte: cu(PIESE, ['tmc1', 'tmc2'], { lumina: true }), creta: ['5 triunghiuri + 1 pătrat + 1 paralelogram = 7 piese'], cretaY: 345 } },
  { c: 'B', poza: 'arata', t: 'Paralelogramul are patru laturi, dar e înclinat, ca un pătrat împins într-o parte. Laturile care stau față în față sunt la fel de lungi.', s: { obiecte: cu(PIESE, 'par', { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Uite un secret: două triunghiuri mici, puse lipite, formează pătratul. Așezate altfel, ele pot forma și triunghiul mijlociu sau paralelogramul.', s: { obiecte: MICI } },
  { c: 'B', q: { text: 'Ce piesă formăm din două triunghiuri mici?', var: ['pătratul', 'un triunghi mare', 'un cerc'], corect: 'pătratul', bine: 'Corect! Două triunghiuri mici, lipite pe latura lungă, fac pătratul.', rau: 'Două triunghiuri mici formează pătratul. Un triunghi mare e mult mai mare, cât patru triunghiuri mici.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem împreună căpșorul de cățel. Îndoim pătratul pe diagonală și ținem vârful în jos. Apoi îndoim în jos colțurile de sus: sunt urechile.', s: { obiecte: CATEL } },
  { c: 'C', poza: 'gandeste', t: 'Urechile mele nu ies la fel. Una e mare, alta e mică.', s: { obiecte: cu(CATEL, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Asta se întâmplă când colțurile nu se întâlnesc exact. Potrivim întâi colțurile și le ținem cu degetul. Abia apoi trecem cu unghia peste pliu.' },
  { c: 'B', poza: 'arata', t: 'Acum facem un tangram. Un adult ne ajută să trasăm liniile cu rigla pe un pătrat de carton. Tăiem pe linii și numărăm piesele: trebuie să fie șapte.', s: { obiecte: PIESE } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut o pisică! Am folosit toate cele șapte piese.', s: { obiecte: rand([['pisica', '🐈', 'pisica'], ['rata', '🦆', 'rața'], ['casa', '🏠', 'casa']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Care este regula tangramului?', var: ['toate piesele, nesuprapuse', 'doar triunghiurile', 'piesele suprapuse'], corect: 'toate piesele, nesuprapuse', bine: 'Bravo! Folosim toate cele șapte piese. Ele se ating, dar nu se acoperă.', rau: 'La tangram folosim toate cele șapte piese, una lângă alta, fără să le suprapunem.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană o știi deja: colțurile care nu se întâlnesc. Hârtia îndoită strâmb sau mototolită nu mai face pliuri curate.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: o piesă uitată. Dacă rămâne una pe masă, figura de tangram nu e gata. A treia capcană: piesele puse una peste alta. Ele se ating, dar nu se acoperă.', s: { obiecte: cu(CAPCANE, ['k2', 'k3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: paralelogramul. Dacă nu se potrivește, îl întoarcem pe cealaltă față. Atunci se înclină în partea cealaltă. Triunghiurile și pătratul arată la fel pe ambele fețe.', s: { obiecte: cu(CAPCANE, 'k4', { lumina: true }) } },
  { c: 'B', q: { text: 'Paralelogramul nu se potrivește în figură. Ce încercăm?', var: ['îl întoarcem pe dos', 'îl tăiem', 'îl punem deasupra'], corect: 'îl întoarcem pe dos', bine: 'Corect! Întors pe cealaltă față, paralelogramul se înclină invers și se potrivește.', rau: 'Piesele nu se taie și nu se suprapun. Paralelogramul îl întoarcem pe dos, ca să se încline invers.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hârtia se poate și împleti. Lipim două fâșii lungi, de culori diferite, în formă de colț. Apoi le îndoim pe rând, una peste alta, până la capăt.', s: { obiecte: ARC } },
  { c: 'B', poza: 'arata', t: 'Lipim capetele și întindem împletitura. Iese un arc care sare ca o scăriță. Din arcuri facem mâinile și picioarele unui omuleț.' },
  { c: 'B', q: { text: 'Cum îndoim cele două fâșii?', var: ['pe rând, una peste alta', 'amândouă deodată', 'nu le îndoim'], corect: 'pe rând, una peste alta', bine: 'Bravo! Pe rând, una peste alta, și fâșiile se împletesc într-un arc.', rau: 'Fâșiile se îndoaie pe rând, una peste alta. Așa se împletesc și fac arcul.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre origami și tangram.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Origami și tangram', randuri: ['Origami: doar îndoim hârtia', 'Vale: pliul adâncit · Munte: pliul ridicat', 'Tangram: 7 piese dintr-un pătrat', '5 triunghiuri, un pătrat, un paralelogram', 'Toate piesele, fără să le suprapunem'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Tangramul are șapte piese: cinci triunghiuri, un pătrat și un paralelogram. La vale pliul se adâncește, la munte se ridică.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🧩 Câte piese are tangramul?', 'Câte piese are tangramul?', 'șapte', ['cinci', 'zece']),
    b('La origami, hârtia doar o...', null, 'îndoim', ['tăiem', 'lipim'], 'Origami înseamnă a îndoi hârtia.'),
    b('Piesele tangramului se taie dintr-un...', null, 'pătrat', ['cerc', 'triunghi']),
    // mediu
    e('🔺 Câte triunghiuri are tangramul în total?', 'Câte triunghiuri are tangramul în total?', 'cinci', ['două', 'șapte'], 'Două mari, unul mijlociu și două mici.'),
    e('Pliul care se ridică, ca un vârf, face îndoitura...', null, 'munte', ['vale', 'diagonală']),
    e('Pătratul îndoit pe mijloc, margine peste margine, devine un...', null, 'dreptunghi', ['triunghi', 'cerc'], 'Pe diagonală iese triunghiul, pe mijloc iese dreptunghiul.'),
    // de gândire
    e('Două triunghiuri mici ale tangramului pot forma...', null, 'pătratul', ['un triunghi mare', 'un cerc'], 'Un triunghi mare e cât patru triunghiuri mici.'),
    e('Ce piesă se înclină invers când o întorci pe dos?', null, 'paralelogramul', ['pătratul', 'triunghiul mic'], 'Triunghiurile și pătratul arată la fel pe ambele fețe.'),
  ];
}
