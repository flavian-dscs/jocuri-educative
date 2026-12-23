// Opțional „Educație prin minibaschet”, clasa a IV-a: oprirea într-un timp (din alergare și din dribling, aterizare
// simultană pe ambele picioare) și pivotarea (piciorul pivot, rotirea pe pingea, pivotarea înainte și înapoi,
// protejarea mingii, legătura cu regula pașilor). Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-oprirea-pivotarea', titlu: 'Oprirea într-un timp și pivotarea', icon: '🛑', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-oprirea-si-pivotarea'] };
export const CAPITOLE = ['Pornim', 'Oprirea într-un timp', 'Piciorul pivot', 'Pivotăm în joc', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['stop', '🛑', 'ne oprim'], ['pivot', '🔄', 'pivotăm'], ['pasa', '🤲', 'pasăm']], 170, { m: 90 });
const OPRIRE = [
  et('o1', '🏃 alergăm sau driblăm spre locul opririi', 312, 60, '#bfdbfe', 21),
  et('o2', '🦘 o săritură joasă, în timp ce prindem mingea', 312, 125, '#fde68a', 21),
  et('o3', '👣👣 aterizăm pe ambele picioare deodată', 312, 190, '#bbf7d0', 21),
  et('o4', '🦵 genunchii îndoiți, mingea la piept, echilibru', 312, 255, '#fecaca', 21),
];
const TALPI = [
  { k: 'st', e: '🦶', l: 'piciorul pivot: stă pe loc', x: 220, y: 180, m: 80 },
  { k: 'dr', e: '🦶', l: 'piciorul liber: pășește', x: 420, y: 180, m: 80 },
  { k: 'cerc', w: '↻ ne rotim pe pingea', c: '#ffffff', m: 20, x: 220, y: 300 },
];
const PIVOT = rand([['ina', '🔄', 'pivotare înainte: pieptul merge primul'], ['ina2', '🔃', 'pivotare înapoi: spatele merge primul']], 170, { m: 80 });
const JOC = [
  { k: 'eu', e: '🧒', l: 'eu, cu mingea', x: 312, y: 200, m: 70 },
  { k: 'ad', e: '🙋', l: 'adversarul', x: 312, y: 80, m: 60 },
  { k: 'col', e: '👧', l: 'colegul liber', x: 520, y: 260, m: 60 },
  { k: 'sag', w: '🔄 pivotez departe de adversar, spre coleg', c: '#ffffff', m: 18, x: 312, y: 350 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un jucător bun știe să alerge repede, dar și să se oprească la timp, fără să cadă și fără să facă pași. Azi învățăm oprirea într-un timp și pivotarea.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'După ce ne-am oprit cu mingea în mâini, nu mai putem merge cu ea. Dar ne putem roti pe un picior, ca să vedem un coleg sau să ferim mingea de adversar. Asta e pivotarea.' },
  { c: 'B', q: { text: 'Ce putem face după ce ne-am oprit cu mingea în mâini?', var: ['să pivotăm, să pasăm sau să aruncăm', 'să alergăm mai departe cu ea', 'să o ducem în brațe până la coș'], corect: 'să pivotăm, să pasăm sau să aruncăm', bine: 'Corect! Mers cu mingea în mâini nu mai e voie.', rau: 'Cu mingea în mâini nu mai mergem: am face pași. Putem pivota, pasa sau arunca.' } },

  // Oprirea într-un timp
  { cap: 1, c: 'B', poza: 'arata', t: 'Oprirea într-un timp: venim alergând sau driblând, facem o săritură joasă și prindem mingea. Aterizăm pe ambele picioare în același timp, ca și cum am face un singur „pac!”.', s: { obiecte: cu(OPRIRE, ['o1', 'o2', 'o3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La aterizare, picioarele sunt depărtate cam cât umerii, genunchii îndoiți, iar mingea stă la piept, ținută cu ambele mâini. Corpul nu se apleacă prea mult înainte, ca să nu ne dezechilibrăm.', s: { obiecte: cu(OPRIRE, 'o4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm la oprirea într-un timp?', var: ['pe ambele picioare deodată', 'întâi pe un picior, apoi pe celălalt', 'pe un singur picior'], corect: 'pe ambele picioare deodată', bine: 'Bravo! Un singur „pac!”, ambele picioare odată.', rau: 'Într-un timp înseamnă că ambele picioare ating podeaua în același moment.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă aterizez pe ambele picioare odată, pot să aleg eu care e piciorul pivot?' },
  { c: 'B', poza: 'arata', t: 'Exact! Acesta e marele avantaj al opririi într-un timp: oricare picior poate deveni pivot. Alegi tu, după unde e adversarul și unde e colegul.' },
  { c: 'B', q: { text: 'După oprirea într-un timp, care picior poate fi pivot?', var: ['oricare dintre ele', 'doar stângul', 'doar dreptul'], corect: 'oricare dintre ele', bine: 'Corect! Am aterizat odată pe amândouă, deci putem alege.', rau: 'Pentru că aterizăm pe ambele deodată, oricare picior poate deveni pivot.' } },

  // Piciorul pivot
  { cap: 2, c: 'B', poza: 'arata', t: 'Piciorul pivot rămâne pe loc: ne rotim pe pingea lui, ca un compas, dar nu îl mutăm din locul lui. Celălalt picior, piciorul liber, pășește în orice direcție, de câte ori vrem.', s: { obiecte: TALPI } },
  { c: 'B', q: { text: 'Ce face piciorul pivot?', var: ['se rotește pe loc, pe pingea', 'pășește oriunde', 'sare în sus'], corect: 'se rotește pe loc, pe pingea', bine: 'Bravo! Ca vârful unui compas.', rau: 'Piciorul pivot nu se mută din loc. Doar se rotește pe pingea.' } },
  { c: 'B', poza: 'arata', t: 'Dacă piciorul pivot se mută din loc sau alunecă pe podea în timp ce ținem mingea, arbitrul fluieră pași, iar mingea trece la adversari.', s: { obiecte: cu(TALPI, 'st', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Avem două feluri de pivotare. Înainte: pieptul merge primul, ne rotim spre față. Înapoi: spatele merge primul, ne rotim spre spate. Amândouă ne ajută să ne întoarcem cu mingea.', s: { obiecte: PIVOT } },
  { c: 'B', q: { text: 'Ce se întâmplă dacă mutăm piciorul pivot din loc?', var: ['facem pași', 'primim un punct', 'nu se întâmplă nimic'], corect: 'facem pași', bine: 'Corect! Mingea trece la echipa adversă.', rau: 'Mutarea piciorului pivot cu mingea în mâini înseamnă pași.' } },

  // Pivotăm în joc
  { cap: 3, c: 'B', poza: 'arata', t: 'În joc, pivotăm ca să ferim mingea de adversar: ne întoarcem, iar corpul ajunge între minge și el. Apoi căutăm un coleg liber și îi pasăm.', s: { obiecte: JOC } },
  { c: 'B', poza: 'arata', t: 'Ținem mingea strâns, aproape de corp, cu coatele puțin în afară. Nu lovim adversarul cu coatele și nu ne aruncăm cu ele spre el: asta ar fi fault.', s: { obiecte: cu(JOC, 'sag', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce pivotăm când un adversar e aproape?', var: ['ca să ferim mingea și să găsim un coleg', 'ca să-l lovim cu cotul', 'ca să ne amețim'], corect: 'ca să ferim mingea și să găsim un coleg', bine: 'Bravo! Corpul devine un scut pentru minge.', rau: 'Pivotăm ca să ferim mingea și să vedem un coleg liber, fără să lovim pe nimeni.' } },
  { c: 'B', poza: 'arata', t: 'Dacă vrem să driblăm după pivotare, mingea trebuie să plece din mână înainte ca piciorul pivot să se ridice de pe podea.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte oprirea și pivotarea.', s: { obiecte: [], card: { titlu: '⭐ Oprirea și pivotarea', randuri: ['Într-un timp: aterizăm pe ambele picioare deodată', 'Genunchii îndoiți, mingea la piept', 'Oricare picior poate deveni pivot', 'Piciorul pivot se rotește pe pingea, nu se mută', 'Pivotăm ca să ferim mingea, fără coate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La oprirea într-un timp aterizăm pe ambele picioare deodată, cu genunchii îndoiți. Apoi oricare picior poate fi pivot. Piciorul pivot se rotește pe pingea și nu se mută, altfel facem pași.' });
  return [
    e('La oprirea într-un timp, picioarele ating podeaua...', null, 'în același timp', ['pe rând', 'deloc']),
    e('Piciorul care stă pe loc când ne rotim se numește...', null, 'pivot', ['liber', 'de rezervă']),
    e('Piciorul pivot se rotește pe...', null, 'pingea', ['călcâi', 'genunchi']),
    e('Dacă mutăm piciorul pivot, cu mingea în mâini, facem...', null, 'pași', ['coș', 'pauză']),
    e('🔄 Când pivotăm, mingea o ținem...', 'Cum ținem mingea când pivotăm?', 'aproape de corp', ['departe, în față', 'cu o mână, sus']),
    e('La pivotarea înapoi, primul merge...', null, 'spatele', ['pieptul', 'mingea']),
  ];
}
