// Științe ale naturii, clasa a IV-a: Amestecuri și separarea lor – amestecul (două sau mai multe materiale puse împreună,
// fiecare își păstrează însușirile); amestecuri în care vedem părțile (nisip și pietricele, apă cu nisip, ulei și apă)
// și unul în care sarea nu se mai vede; uleiul nu se amestecă cu apa; metodele: cernerea, decantarea, separarea cu
// magnetul (pilitura de fier), filtrarea, evaporarea; experiment cu predicție: filtrarea nu scoate sarea. Siguranță:
// nu gustăm, lucrăm cu un adult. Dizolvarea are lecția ei. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-amestecuri', titlu: 'Amestecuri și separarea amestecurilor', icon: '🧪', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-amestecuri'] };
export const CAPITOLE = ['Pornim', 'Ce este un amestec', 'Sita, așezarea, magnetul', 'Filtrare și evaporare', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const AMESTECURI = [
  ...rand([['a1', '🪨', 'nisip cu pietricele'], ['a2', '🏖️', 'apă cu nisip'], ['a3', '🫒', 'ulei cu apă'], ['a4', '🧂', 'apă cu sare']], 140, { m: 70 }),
  et('a5', 'La unele vedem părțile, la altele nu.', 312, 300, '#fde68a', 22),
];
const ULEI = [
  et('u0', 'paharul, după un minut', 312, 40, '#f8fafc', 20),
  et('u1', '🟡 ulei 🟡 ulei 🟡', 312, 120, '#fde68a', 26),
  et('u2', '💧 apă 💧 apă 💧', 312, 200, '#93c5fd', 26),
  et('u3', 'Uleiul nu se amestecă cu apa: urcă deasupra.', 312, 320, '#f8fafc', 20),
];
const SITA = [
  et('si0', 'CERNEREA', 312, 40, '#fde68a', 26),
  ob('si1', '🪨', 'pietricelele rămân în sită', 170, 160, 90),
  ob('si2', '🏖️', 'nisipul trece prin găuri', 454, 160, 90),
  et('si3', 'Sita oprește bucățile mai mari decât găurile ei.', 312, 320, '#f8fafc', 19),
];
const DECANTARE = [
  ob('d1', '🫙', 'apă tulbure cu nisip', 110, 140, 80),
  ob('d2', '⏳', 'stă liniștită: nisipul se așază', 312, 140, 80),
  ob('d3', '🫗', 'turnăm încet apa de deasupra', 514, 140, 80),
  et('d4', 'DECANTAREA', 312, 310, '#fde68a', 26),
];
const MAGNET = [
  ob('mg1', '🧲', 'magnetul atrage pilitura', 170, 140, 100),
  ob('mg2', '🏖️', 'nisipul rămâne pe loc', 454, 140, 100),
  et('mg3', 'pilitură de fier = firicele mici de fier', 312, 310, '#f8fafc', 20),
];
const FILTRARE = [
  et('fi0', 'FILTRAREA', 312, 40, '#fde68a', 26),
  ob('fi1', '🟫', 'apă cu pământ, tulbure', 110, 150, 70),
  et('fi2', 'pâlnie cu hârtie de filtru', 312, 150, '#f8fafc', 18),
  ob('fi3', '💧', 'dedesubt: apă mai limpede', 514, 150, 70),
  et('fi4', 'Pe hârtie rămân bucățelele de pământ.', 312, 300, '#f8fafc', 20),
];
const PREDICTIE = [
  et('pd0', 'PREDICȚIA: ce cred că se va întâmpla?', 312, 60, '#e9d5ff', 22),
  et('pd1', 'apă sărată ➜ hârtie de filtru ➜ ?', 312, 150, '#f8fafc', 22),
  et('pd2', 'REZULTATUL: ce s-a întâmplat?', 312, 250, '#bbf7d0', 22),
];
const REZULTAT = [...PREDICTIE, et('pd3', 'Pe hârtie nu rămâne nimic: sarea trece cu apa.', 312, 330, '#fecaca', 19)];
const EVAPORARE = [
  ...rand([['e1', '🍽️', 'apă sărată pe farfurie'], ['e2', '☀️', 'apa se evaporă'], ['e3', '💎', 'rămân cristale de sare']], 150, { m: 84 }),
  et('e4', 'EVAPORAREA', 312, 310, '#fde68a', 26),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Salata, pământul din grădină și apa mării au ceva în comun: sunt amestecuri. Azi aflăm ce este un amestec și cum îl desfacem înapoi în părțile lui.' },
  { c: 'C', poza: 'gandeste', t: 'Ieri am vărsat din greșeală orezul peste fasole. Se mai pot despărți?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Un amestec se formează când punem împreună două sau mai multe materiale. Fiecare își păstrează însușirile: fasolea rămâne mare, orezul rămâne mic. De aceea le putem separa, de exemplu alegându-le cu mâna.' },

  // Ce este un amestec
  { cap: 1, c: 'B', poza: 'arata', t: 'În unele amestecuri vedem părțile cu ochiul liber: nisipul cu pietricele, apa cu nisip, uleiul cu apa. În altele, o parte nu se mai vede: în apa sărată, sarea nu se mai vede, dar e tot acolo.', s: { obiecte: AMESTECURI } },
  { c: 'B', poza: 'arata', t: 'Uite un amestec încăpățânat: uleiul cu apa. Oricât le-ai amesteca, uleiul nu se amestecă cu apa. După un minut, urcă deasupra, într-un strat galben.', s: { obiecte: ULEI } },
  { c: 'B', q: { text: 'Turnăm ulei peste apă și amestecăm. Ce vedem după un minut?', var: ['uleiul stă deasupra', 'uleiul dispare', 'apa stă deasupra'], corect: 'uleiul stă deasupra', bine: 'Bravo! Uleiul e mai ușor decât apa și se adună într-un strat deasupra ei.', rau: 'Uleiul nu se amestecă cu apa. Fiind mai ușor, urcă și stă într-un strat deasupra.' }, s: { obiecte: ULEI } },
  { c: 'B', poza: 'arata', t: 'Dar cum știm că sarea e în apă, dacă nu o vedem? Nu o gustăm! În laborator nu gustăm nimic, nici măcar ce pare sare sau zahăr. Aflăm printr-un experiment, la sfârșitul lecției.', s: { obiecte: cu(AMESTECURI, 'a4', { lumina: true }) } },

  // Sita, așezarea, magnetul
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima metodă de separare este cernerea. Sita lasă să treacă bucățile mici și le oprește pe cele mari. Așa curăță bunica făina de cocoloașe, iar constructorul cerne nisipul de pietricele.', s: { obiecte: SITA } },
  { c: 'B', q: { text: 'Avem un amestec de pietricele și nisip. Ce folosim?', var: ['o sită', 'un magnet', 'un termometru'], corect: 'o sită', bine: 'Corect! Pietricelele sunt mai mari decât găurile sitei și rămân în ea.', rau: 'Pietricelele și nisipul au mărimi diferite. Sita oprește pietricelele și lasă nisipul să treacă.' }, s: { obiecte: SITA } },
  { c: 'B', poza: 'arata', t: 'A doua metodă este decantarea. Lăsăm apa tulbure cu nisip să stea liniștită. Nisipul, mai greu, se așază la fund. Apoi turnăm încet apa de deasupra într-un alt vas.', s: { obiecte: DECANTARE } },
  { c: 'B', q: { text: 'Ce se întâmplă cu nisipul din apa lăsată liniștită?', var: ['se așază la fund', 'urcă deasupra', 'se evaporă'], corect: 'se așază la fund', bine: 'Bravo! Nisipul e mai greu decât apa și se așază la fund. Apoi putem turna apa de deasupra.', rau: 'Nisipul e mai greu decât apa, așa că se așază încet la fundul vasului.' }, s: { obiecte: cu(DECANTARE, 'd2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia metodă folosește magnetul. Dacă în nisip s-a amestecat pilitură de fier, adică firicele mici de fier, trecem un magnet pe deasupra. Magnetul atrage pilitura, iar nisipul rămâne pe loc.', s: { obiecte: MAGNET } },
  { c: 'C', poza: 'gandeste', t: 'Atunci pot scoate cu magnetul și sarea din nisip?' },
  { c: 'B', poza: 'arata', t: 'Nu. Magnetul atrage doar fierul și câteva alte metale, nu și sarea sau nisipul. Fiecare metodă merge doar la anumite amestecuri. Alegem metoda după însușirea care deosebește părțile: mărimea, greutatea sau atracția magnetului.' },

  // Filtrare și evaporare
  { cap: 3, c: 'B', poza: 'arata', t: 'A patra metodă este filtrarea. Turnăm apa tulbure, cu pământ, printr-o pâlnie în care am pus hârtie de filtru. Bucățelele de pământ rămân pe hârtie, iar dedesubt curge apă mai limpede. Dar nu o bem: microbii trec prin filtru.', s: { obiecte: FILTRARE } },
  { c: 'B', q: { text: 'Ce rămâne pe hârtia de filtru?', var: ['bucățelele de pământ', 'apa', 'nimic'], corect: 'bucățelele de pământ', bine: 'Corect! Filtrul lasă apa să treacă și oprește bucățelele solide.', rau: 'Apa trece prin hârtie. Bucățelele de pământ sunt prea mari și rămân pe filtru.' }, s: { obiecte: FILTRARE } },
  { c: 'B', poza: 'arata', t: 'Acum un experiment cu predicție. Un cercetător spune întâi ce crede că se va întâmpla, apoi verifică. Filtrăm apă sărată. Rămâne sarea pe hârtie?', s: { obiecte: PREDICTIE } },
  { c: 'C', poza: 'gandeste', t: 'Cred că sarea rămâne pe hârtie, la fel ca pământul.' },
  { c: 'B', poza: 'arata', t: 'Hai să verificăm! Pe hârtie nu rămâne nimic: sarea trece prin filtru împreună cu apa. Predicția nu s-a potrivit, și e în regulă, așa învățăm. Filtrarea nu scoate sarea din apă.', s: { obiecte: REZULTAT } },
  { c: 'B', poza: 'arata', t: 'Pentru sare folosim evaporarea: punem apa sărată pe o farfurie, la soare. Apa se evaporă, iar pe farfurie rămân cristale albe de sare. Iată dovada că sarea era acolo! În țările calde, așa se scoate sare din apa mării, în bazine mari.', s: { obiecte: EVAPORARE } },
  { c: 'B', q: { text: 'Cum scoți sarea din apa sărată?', var: ['prin evaporare', 'prin filtrare', 'cu un magnet'], corect: 'prin evaporare', bine: 'Bravo! Apa pleacă în aer, iar sarea rămâne pe farfurie.', rau: 'Sarea trece prin filtru și nu e atrasă de magnet. O scoatem lăsând apa să se evapore.' }, s: { obiecte: EVAPORARE } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pentru fiecare amestec aleg metoda potrivită.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este un amestec și cum îl separăm.', s: { obiecte: [], card: { titlu: '⭐ Amestecuri și separare', randuri: ['Amestecul: două sau mai multe materiale puse împreună.', 'Cernerea: sita oprește bucățile mari.', 'Decantarea: lăsăm să se așeze, apoi turnăm încet.', 'Filtrarea oprește pământul și nisipul, dar nu și sarea.', 'Evaporarea scoate sarea, magnetul scoate fierul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cernerea oprește bucățile mari. Decantarea așază nisipul la fund. Filtrarea oprește bucățelele solide. Evaporarea scoate sarea. Magnetul scoate fierul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este un amestec?', null, 'materiale puse împreună', ['un singur material', 'un fel de apă'], 'Un amestec are două sau mai multe materiale, care își păstrează însușirile.'),
    e('Ce metodă folosește o sită?', null, 'cernerea', ['filtrarea', 'evaporarea'], 'Sita oprește bucățile mari și lasă să treacă bucățile mici: cernere.'),
    e('Uleiul turnat în apă:', null, 'se ridică deasupra', ['se amestecă cu apa', 'dispare'], 'Uleiul nu se amestecă cu apa. Stă într-un strat deasupra ei.'),
    e('Ce oprește hârtia de filtru?', null, 'nisipul din apă', ['sarea din apă', 'apa'], 'Filtrul oprește bucățelele solide, ca nisipul. Sarea trece cu apa.'),
    e('După ce apa sărată se evaporă, pe farfurie rămâne:', null, 'sarea', ['nisipul', 'nimic'], 'Apa pleacă în aer, iar sarea rămâne sub formă de cristale.'),
    e('Ce atrage magnetul?', null, 'pilitura de fier', ['nisipul', 'sarea'], 'Magnetul atrage fierul. Nisipul și sarea rămân pe loc.'),
  ];
}
