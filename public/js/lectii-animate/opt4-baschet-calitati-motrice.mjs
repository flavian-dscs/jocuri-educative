// Opțional „Educație prin minibaschet”, clasa a IV-a: corpul pregătit pentru minibaschet (mușchii tonifiați, capacitatea
// vitală, gleznele și genunchii stabili, revenirea după efort scurt și intens) și calitățile motrice: viteza pe lungimea
// terenului, forța generală și explozivă, manevrarea mingii, ambidextria, echilibrul, rezistența, mobilitatea. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-calitati-motrice', titlu: 'Viteză, forță, ambidextrie și echilibru pentru minibaschet', icon: '🏀', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-calitati-motrice'] };
export const CAPITOLE = ['Pornim', 'Corpul pregătit', 'Viteza și forța', 'Mingea și echilibrul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['v', '⚡', 'viteză'], ['f', '💪', 'forță'], ['a', '🤲', 'ambele mâini'], ['e', '🧘', 'echilibru']], 170, { m: 80 });
const CORP = [
  et('mu', '💪 mușchi tonifiați, de la gât la glezne', 312, 70, '#bbf7d0', 21),
  et('pl', '🫁 plămâni cu aer mult: capacitatea vitală', 312, 140, '#bfdbfe', 21),
  et('gl', '🦵 glezne și genunchi stabili', 312, 210, '#fde68a', 21),
  et('rv', '⏱️ revenim repede după un sprint', 312, 280, '#fecaca', 21),
];
const TEREN = [
  { k: 'teren', w: '▭', c: '#f59e0b', m: 220, x: 312, y: 200 },
  { k: 'c1', e: '🥅', x: 70, y: 200, m: 40 }, { k: 'c2', e: '🥅', x: 554, y: 200, m: 40 },
  { k: 'copil', e: '🏃', x: 120, y: 200, m: 60 },
  { k: 'sag', w: '⟶ de la un coș la celălalt', c: '#ffffff', m: 20, x: 312, y: 320 },
];
const FORTA = [
  et('fg', 'forța generală: brațe, picioare, abdomen, spate', 312, 110, '#bbf7d0', 20),
  et('fe', 'forța explozivă: o săritură sau o pornire bruscă', 312, 200, '#fecaca', 20),
  { k: 'sar', e: '🤾', x: 312, y: 300, m: 70 },
];
const MINGE = [
  { k: 'md', e: '🏀', l: 'mâna dreaptă', x: 180, y: 160, m: 70 },
  { k: 'ms', e: '🏀', l: 'mâna stângă', x: 444, y: 160, m: 70 },
  et('amb', 'ambidextrie = lucrez bine cu ambele mâini', 312, 290, '#bfdbfe', 21),
];
const ECHILIBRU = rand([['ech', '🦩', 'echilibru pe un picior'], ['rez', '🏃‍♀️', 'rezistență: alerg ușor, mult'], ['mob', '🙆', 'mobilitate: spate și umeri']], 180, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un jucător de minibaschet aleargă, sare, pasează și driblează cu ambele mâini. Azi aflăm ce calități are nevoie corpul lui și cum le antrenăm la ora de sport.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Calitățile motrice sunt „puterile” corpului în mișcare: viteza, forța, îndemânarea, echilibrul, rezistența și mobilitatea. Toate se dezvoltă cu exerciții făcute des, puțin câte puțin.' },
  { c: 'B', q: { text: 'Cum se dezvoltă calitățile motrice?', var: ['cu exerciții făcute des, puțin câte puțin', 'o singură dată, cu toată puterea', 'stând pe bancă și privind'], corect: 'cu exerciții făcute des, puțin câte puțin', bine: 'Corect! Corpul învață pas cu pas, din antrenamente dese.', rau: 'Nicio calitate nu vine dintr-o dată. O dezvoltăm cu exerciții dese, potrivite vârstei noastre.' } },

  // Corpul pregătit
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, corpul trebuie să fie pregătit. Mușchii tonifiați, adică puternici și bine întreținuți, ne țin drepți și ne ajută să sărim. Îi lucrăm pe toți: gâtul, brațele, abdomenul, spatele și picioarele.', s: { obiecte: cu(CORP, 'mu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Capacitatea vitală înseamnă cât aer pot primi și da plămânii. Alergarea ușoară și respirația adâncă o măresc. Cu mai mult aer, obosim mai greu în meci.', s: { obiecte: cu(CORP, 'pl', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Gleznele și genunchii lucrează mult la baschet: frânăm, sărim, aterizăm. Îi facem stabili cu exerciții de echilibru și cu sărituri mici, aterizând pe vârfuri, cu genunchii ușor îndoiți.', s: { obiecte: cu(CORP, 'gl', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură, ca să ne protejăm genunchii?', var: ['pe vârfuri, cu genunchii ușor îndoiți', 'pe călcâie, cu genunchii întinși', 'pe un singur picior, țeapăn'], corect: 'pe vârfuri, cu genunchii ușor îndoiți', bine: 'Bravo! Genunchii îndoiți preiau șocul ca niște arcuri.', rau: 'Picioarele întinse primesc tot șocul. Aterizăm pe vârfuri, cu genunchii ușor îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'La baschet sunt multe eforturi scurte și foarte intense: un sprint, o săritură la coș. Apoi trebuie să ne revenim repede. Respirăm adânc, ne mișcăm ușor și suntem gata din nou.', s: { obiecte: cu(CORP, 'rv', { lumina: true }) } },

  // Viteza și forța
  { cap: 2, c: 'B', poza: 'arata', t: 'Viteza ne ajută să ajungem primii la minge. La minibaschet alergăm des pe toată lungimea terenului, de la un coș la celălalt. De aceea ne antrenăm cu sprinturi scurte, pe distanța terenului.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Există și viteza de reacție: pornim repede la un semnal, la fluier sau când vedem mingea. Un exercițiu bun: stăm în poziția de start și pornim la bătaia din palme a profesorului.', s: { obiecte: cu(TEREN, 'copil', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce distanță alergăm des la minibaschet?', var: ['pe lungimea terenului', 'câțiva kilometri', 'doar un pas'], corect: 'pe lungimea terenului', bine: 'Corect! De la un coș la celălalt, în atac și în apărare.', rau: 'Jocul se mută de la un coș la celălalt, așa că antrenăm viteza pe lungimea terenului.' } },
  { c: 'B', poza: 'arata', t: 'Forța generală o lucrăm cu exerciții pentru tot corpul: genuflexiuni, flotări ușoare, abdomene, ridicări de picioare. Forța explozivă e puterea de a sări sus sau de a porni brusc, dintr-o dată.', s: { obiecte: FORTA } },
  { c: 'C', poza: 'gandeste', t: 'Deci când sar la recuperare după coș, folosesc forța explozivă!' },
  { c: 'B', q: { text: 'Săritura sus, după minge, cere mai ales...', var: ['forță explozivă', 'mobilitate', 'răbdare'], corect: 'forță explozivă', bine: 'Exact! Forța explozivă ne aruncă sus dintr-o dată.', rau: 'Când sărim brusc, folosim forța explozivă a picioarelor.' } },

  // Mingea și echilibrul
  { cap: 3, c: 'B', poza: 'arata', t: 'Capacitățile coordinative ne ajută să manevrăm mingea: s-o rotim în jurul corpului, s-o trecem dintr-o mână în alta, s-o driblăm fără să ne uităm la ea.', s: { obiecte: MINGE } },
  { c: 'B', poza: 'arata', t: 'Ambidextria înseamnă să lucrăm bine cu ambele mâini. Avem o mână îndemânatică și una neîndemânatică. Un jucător bun le antrenează pe amândouă, ca să poată dribla și pasa în orice parte.', s: { obiecte: cu(MINGE, 'amb', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă ambidextrie?', var: ['lucrăm bine cu ambele mâini', 'folosim doar mâna dreaptă', 'alergăm cu spatele'], corect: 'lucrăm bine cu ambele mâini', bine: 'Corect! Așa putem dribla și pasa în ambele părți.', rau: 'Ambidextria înseamnă să folosim la fel de bine ambele mâini.' } },
  { c: 'B', poza: 'arata', t: 'Echilibrul ne ține pe picioare când frânăm brusc sau când aterizăm după o săritură. Rezistența ne lasă să jucăm tot meciul fără să obosim prea tare: o lucrăm cu alergare ușoară, mai lungă. Mobilitatea spatelui și a umerilor ne ajută la pase și aruncări.', s: { obiecte: ECHILIBRU } },
  { c: 'B', q: { text: 'Cum antrenăm rezistența?', var: ['cu alergare ușoară, mai lungă', 'cu un singur sprint', 'stând nemișcați'], corect: 'cu alergare ușoară, mai lungă', bine: 'Bravo! Ritm liniștit, timp mai lung, și inima se întărește.', rau: 'Rezistența vine din efort ușor și mai lung, de exemplu alergare liniștită.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce are nevoie corpul unui jucător de minibaschet.', s: { obiecte: [], card: { titlu: '⭐ Calitățile jucătorului de minibaschet', randuri: ['Viteză pe lungimea terenului și reacție rapidă', 'Forță generală și forță explozivă pentru sărituri', 'Lucrăm cu ambele mâini: ambidextrie', 'Echilibru, glezne și genunchi stabili', 'Rezistență și revenire rapidă după efort'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Viteza ne duce primii la minge, forța explozivă ne ajută să sărim, ambidextria înseamnă să lucrăm cu ambele mâini, echilibrul ne ține pe picioare, iar rezistența ne lasă să jucăm tot meciul.' });
  return [
    e('Să pornim repede la fluier înseamnă viteză de...', null, 'reacție', ['somn', 'scris']),
    e('Lucrăm bine cu ambele mâini. Asta se numește...', null, 'ambidextrie', ['rezistență', 'mobilitate']),
    e('Aterizăm după săritură cu genunchii...', null, 'ușor îndoiți', ['întinși, țepeni', 'lipiți de piept']),
    e('Capacitatea vitală arată cât aer primesc...', null, 'plămânii', ['mușchii', 'pantofii']),
    e('Rezistența o lucrăm cu alergare...', null, 'ușoară, mai lungă', ['de o secundă', 'cu spatele']),
    e('🏀 Mâna cu care driblez mai greu este mâna...', 'Cum se numește mâna cu care driblez mai greu?', 'neîndemânatică', ['îndemânatică', 'de rezervă']),
  ];
}
