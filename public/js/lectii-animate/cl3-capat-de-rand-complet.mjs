// Limba și literatura română, clasa a III-a (varianta Completă): despărțirea în silabe la capăt de rând – termenii
// silabă și cratimă; cum procedăm (doar între silabe, cratima la sfârșitul rândului, restul pe rândul următor);
// recapitulăm o consoană și două consoane între vocale; trei consoane (as-pru, fe-reas-tră); perechile cu l și r
// (ti-gru, su-flet); ch și gh sunt o singură consoană (ure-che, ve-ghe); vocalele rostite separat sau împreună
// (po-et, soa-re); i între vocale trece mai departe (ploa-ie, bă-iat); capcane: vocala singură la sfârșitul sau la
// începutul rândului (o-chelari, poezi-e; apă și idee nu se despart), cuvintele de o silabă, numerele și prescurtările,
// locul cratimei; aplicăm: corectăm un text cu trei despărțiri greșite.
// Varianta De bază: cl3-capat-de-rand. Texte originale. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-capat-de-rand-complet', baza: 'cl3-capat-de-rand', titlu: 'Despărțim cuvintele la capăt de rând', icon: '↩️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-despartirea-capat-de-rand'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// rânduri de caiet, unul sub altul
const caiet = (randuri, y = 90, dy = 62, m = 22) => randuri.map(([k, w], i) => ({ k, w, box: true, m, x: 312, y: y + i * dy }));
const coloane = (t1, t2, a, b, m = 30) => [
  { k: 'h1', w: t1, m: 22, c: '#fde68a', x: 160, y: 60 },
  { k: 'h2', w: t2, m: 22, c: '#fde68a', x: 454, y: 60 },
  ...a.map((w, i) => ({ k: `a${i}`, w, box: true, m, x: 160, y: 140 + i * 80 })),
  ...b.map((w, i) => ({ k: `b${i}`, w, box: true, bg: '#bbf7d0', m, x: 454, y: 140 + i * 80 })),
];
const TERMENI = [
  { k: 'pd', w: 'pă-du-re', box: true, bg: '#fde68a', m: 50, x: 312, y: 150 },
  { k: 'ls', w: '↑ o silabă: pă', m: 20, c: '#bbf7d0', x: 200, y: 245 },
  { k: 'lc', w: '↑ cratima', m: 20, c: '#bfdbfe', x: 360, y: 245 },
];
const GRESIT = caiet([
  ['r1', 'Sâmbătă am mers cu bunicul la târ-'],
  ['r2', 'g. Am cumpărat o pâ-'],
  ['r3', 'ine caldă, un ca-'],
  ['r4', 'stron de lut și o cutie ve-'],
  ['r5', 'che, din lemn de nuc.'],
], 75, 62, 22);
const CORECT = caiet([
  ['r1', 'Sâmbătă am mers cu bunicul la'],
  ['r2', 'târg. Am cumpărat o pâi-'],
  ['r3', 'ne caldă, un cas-'],
  ['r4', 'tron de lut și o cutie ve-'],
  ['r5', 'che, din lemn de nuc.'],
], 75, 62, 22).map((o) => ({ ...o, bg: '#bbf7d0' }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să despărțim cuvintele la capăt de rând, după toate regulile. Așa, pagina din caiet arată îngrijit și se citește ușor.' },
  { c: 'C', poza: 'gandeste', t: 'Anul trecut am învățat silabele. Ce mai este nou?' },
  { c: 'B', poza: 'arata', t: 'Destule lucruri! Întâi, doi termeni. Silaba este partea de cuvânt rostită cu o singură deschidere a gurii și are mereu o vocală. Cratima este liniuța pe care o punem între silabe.', s: { obiecte: TERMENI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'La capăt de rând procedăm așa. Despărțim doar între silabe. Punem cratima la sfârșitul rândului. Restul cuvântului trece pe rândul următor, fără altă cratimă.', s: { obiecte: caiet([['c1', 'Bunica a pus pe masă o farfu-'], ['c2', 'rie cu plăcinte calde.']], 140, 90, 24) } },
  { c: 'B', poza: 'arata', t: 'Ne amintim regulile de anul trecut. O consoană între vocale trece la silaba următoare: ma-să, pă-du-re. Două consoane se despart: măr-gea, car-te.', s: { obiecte: randCuv([['w1', 'ma-să'], ['w2', 'măr-gea'], ['w3', 'car-te']], 200, { m: 34 }) } },
  { c: 'B', poza: 'arata', t: 'Prima regulă nouă: trei consoane între vocale. De obicei, prima consoană rămâne, iar celelalte două pleacă la silaba următoare: as-pru, fe-reas-tră.', s: { obiecte: randCuv([['w1', 'as-pru'], ['w2', 'fe-reas-tră']], 200, { m: 38 }) } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: perechile prietene. Când l sau r vin după b, c, d, f, g, p, t sau v, cele două consoane pleacă împreună: ti-gru, ca-pră, co-dru, su-flet.', s: { obiecte: [{ k: 'em', e: '🐯🐐🌲', x: 312, y: 100, m: 70 }, ...randCuv([['w1', 'ti-gru'], ['w2', 'ca-pră'], ['w3', 'co-dru'], ['w4', 'su-flet']], 250, { m: 30, bg: '#bfdbfe' })] } },
  { c: 'B', q: { text: 'Cum despărțim „suflet”?', rostit: 'Cum despărțim în silabe cuvântul suflet?', var: ['su-flet', 'suf-let', 'sufl-et'], corect: 'su-flet', bine: 'Bravo! L vine după f, așa că pleacă amândouă împreună: su-flet.', rau: 'F și l sunt o pereche prietenă și pleacă împreună. Corect este su-flet.' }, s: { obiecte: [{ k: 'em', e: '💛', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'A treia regulă: grupurile ch și gh se citesc ca un singur sunet. De aceea, le socotim o singură consoană și nu le despărțim niciodată: ure-che, ve-ghe, în-ghe-ța.', s: { obiecte: randCuv([['w1', 'ure-che'], ['w2', 've-ghe'], ['w3', 'în-ghe-ța']], 200, { m: 34, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Cum despărțim „ureche” la capăt de rând?', rostit: 'Cum despărțim cuvântul ureche la capăt de rând?', var: ['ure-che', 'urec-he', 'u-reche'], corect: 'ure-che', bine: 'Corect! Ch rămâne întreg. Iar u-reche nu e bine, pentru că lasă litera u singură.', rau: 'Ch este o singură consoană și nu se desparte. Scriem ure, cratimă, iar che pe rândul următor.' }, s: { obiecte: [{ k: 'em', e: '👂', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'A patra regulă: vocalele vecine. Când se rostesc separat, se despart: po-et, le-ul. Când se rostesc împreună, rămân în aceeași silabă: soa-re, pâi-ne, mie-re.', s: { obiecte: coloane('se despart', 'rămân împreună', ['po-et', 'le-ul'], ['soa-re', 'pâi-ne']) } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva: litera i dintre două vocale trece la silaba următoare. Ploa, cratimă, ie. Bă, cratimă, iat. Cre, cratimă, ion.', s: { obiecte: randCuv([['w1', 'ploa-ie'], ['w2', 'bă-iat'], ['w3', 'cre-ion']], 200, { m: 34, bg: '#bfdbfe' }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Cuvântul castravete nu mai încape pe rând. Unde îl despărțim?', s: { obiecte: [{ k: 'em', e: '🥒', x: 312, y: 120, m: 100 }, { k: 'cv', w: 'castravete', box: true, m: 36, x: 312, y: 270 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ca, cratimă, și stravete pe rândul următor?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Între primele două vocale sunt trei consoane: s, t și r. Prima rămâne, deci cas-travete. Sau mai departe: castra-vete. Ca-stravete nu este corect.', s: { obiecte: [{ k: 'em', e: '🥒', x: 312, y: 80, m: 70 }, { k: 'cv', w: 'cas-tra-ve-te', box: true, bg: '#bbf7d0', m: 36, x: 312, y: 200 }, { k: 'cx', w: 'ca-stravete', box: true, tai: true, m: 26, x: 312, y: 310 }] } },
  { c: 'B', q: { text: 'Cum despărțim „albastru”?', rostit: 'Cum despărțim în silabe cuvântul albastru?', var: ['al-bas-tru', 'alb-ast-ru', 'a-lbas-tru'], corect: 'al-bas-tru', bine: 'Perfect! L și b se despart, iar din s, t, r rămâne s și pleacă tr.', rau: 'Două consoane se despart: al. Din trei consoane, prima rămâne: bas, apoi tru. Deci al-bas-tru.' }, s: { obiecte: [{ k: 'em', e: '🔵', x: 312, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Cum despărțim „ploaie”?', rostit: 'Cum despărțim în silabe cuvântul ploaie?', var: ['ploa-ie', 'plo-aie', 'ploai-e'], corect: 'ploa-ie', bine: 'Bravo! Oa se rostește împreună, iar i dintre vocale trece la silaba următoare.', rau: 'Oa se rostește împreună, deci rămâne în prima silabă. I dintre vocale pleacă: ploa-ie.' }, s: { obiecte: [{ k: 'em', e: '🌧️', x: 312, y: 160, m: 110 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: vocala singură. Nu lăsăm o vocală singură nici la sfârșitul rândului, nici la începutul rândului următor. Nu scriem o-chelari, dar nici poezi-e.', s: { obiecte: coloane('greșit', 'corect', ['o-chelari', 'poezi-e'], ['oche-lari', 'poe-zie'], 28) } },
  { c: 'B', poza: 'arata', t: 'De aceea, unele cuvinte nu se despart deloc la capăt de rând. Apă ar lăsa litera a singură. Idee ar lăsa singur fie pe i, fie pe e. Ele trec întregi pe rândul următor.', s: { obiecte: randCuv([['w1', 'apă'], ['w2', 'idee']], 200, { m: 44, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Care despărțire NU e bună la capăt de rând?', rostit: 'Care despărțire nu este bună la capăt de rând?', var: ['ide-e', 'ure-che', 'fereas-tră'], corect: 'ide-e', bine: 'Bravo! Litera e ar rămâne singură la începutul rândului următor. Idee trece întreg.', rau: 'La ide-e, litera e rămâne singură pe rândul următor. Celelalte sunt corecte.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ce nu se desparte. Cuvintele de o singură silabă: pom, ceas, vânt, ploi. Numerele scrise cu cifre și prescurtările, cum sunt km sau kg.', s: { obiecte: randCuv([['w1', 'ceas'], ['w2', 'ploi'], ['w3', '2026'], ['w4', 'km']], 200, { m: 32 }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: locul cratimei. Ea stă la sfârșitul rândului, lipită de silabă. Nu o mutăm la începutul rândului următor.', s: { obiecte: [{ k: 'x1', w: 'pădu / -re', box: true, tai: true, m: 30, x: 180, y: 170 }, { k: 'x2', w: 'pădu- / re', box: true, bg: '#bbf7d0', m: 30, x: 450, y: 170 }] } },
  { c: 'B', q: { text: 'Unde punem cratima când despărțim un cuvânt?', rostit: null, var: ['la sfârșitul rândului', 'la începutul rândului', 'în ambele locuri'], corect: 'la sfârșitul rândului', bine: 'Corect! Cratima de la capătul rândului ne anunță că, dedesubt, cuvântul continuă.', rau: 'Cratima stă doar la sfârșitul rândului, lipită de silabă. Pe rândul următor scriem restul cuvântului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum fii detectiv. În textul acesta, trei cuvinte sunt despărțite greșit la capăt de rând, iar unul este corect. Citește cu atenție.', s: { obiecte: GRESIT } },
  { c: 'B', q: { text: 'Ce cuvânt de o silabă a fost despărțit?', rostit: null, var: ['târg', 'pâine', 'veche'], corect: 'târg', bine: 'Bravo! Târg are o singură silabă. Trece întreg pe rândul următor.', rau: 'Târg are o singură silabă, deci nu se desparte. Trece întreg pe rândul următor.' }, s: { obiecte: cu(GRESIT, ['r1', 'r2'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit și celelalte! Pâine se desparte pâi-ne, iar castron se desparte cas-tron.', s: { obiecte: cu(GRESIT, ['r2', 'r3', 'r4'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iată textul corectat. Veche rămâne cum era: ve, cratimă, che.', s: { obiecte: CORECT } },
  { c: 'B', q: { text: 'De ce era corectă despărțirea ve-che?', rostit: 'De ce era corectă despărțirea cuvântului veche?', var: ['ch nu se desparte', 'are o silabă', 'e rămâne singur'], corect: 'ch nu se desparte', bine: 'Perfect! Ch este o singură consoană și pleacă întreg la silaba următoare: ve-che.', rau: 'Ch se citește ca un singur sunet, deci nu îl despărțim. Corect este ve-che.' }, s: { obiecte: cu(CORECT, ['r4', 'r5'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile despărțirii la capăt de rând.', s: { obiecte: [], card: { titlu: '⭐ La capăt de rând', randuri: ['Despărțim doar între silabe și punem cratima la sfârșitul rândului.', 'Trei consoane: prima rămâne. L și r pleacă împreună cu perechea lor.', 'Ch și gh nu se despart. I dintre vocale trece mai departe: ploa-ie.', 'Nu lăsăm o vocală singură la sfârșitul sau la începutul rândului.', 'Nu despărțim cuvintele de o silabă, numerele și prescurtările.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Despărțim după silabe și nu lăsăm o vocală singură la capăt de rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește liniuța de la sfârșitul rândului?', null, 'cratima', ['virgula', 'punctul']),
    b('Cum despărțim „munte”?', 'Cum despărțim în silabe cuvântul munte?', 'mun-te', ['mu-nte', 'munt-e'], 'Două consoane între vocale se despart.'),
    b('Care cuvânt nu se desparte deloc?', null, 'vânt', ['vântul', 'vânturi'], 'Cuvintele de o silabă nu se despart.'),
    // mediu
    e('Cum despărțim „zebră”?', 'Cum despărțim în silabe cuvântul zebră?', 'ze-bră', ['zeb-ră', 'zebr-ă'], 'R după b: cele două pleacă împreună.'),
    e('Cum despărțim „veghe”?', 'Cum despărțim în silabe cuvântul veghe?', 've-ghe', ['veg-he', 'vegh-e'], 'Gh este o singură consoană și nu se desparte.'),
    e('Cum despărțim „băiat”?', 'Cum despărțim în silabe cuvântul băiat?', 'bă-iat', ['băi-at', 'b-ăiat'], 'I dintre vocale trece la silaba următoare.'),
    // de gândire
    e('Care cuvânt NU se poate despărți la capăt de rând?', 'Care cuvânt nu se poate despărți la capăt de rând?', 'idee', ['ureche', 'castron'], 'Orice despărțire a cuvântului idee lasă o vocală singură.'),
    e('Cum despărțim „umbrelă”?', 'Cum despărțim în silabe cuvântul umbrelă?', 'um-bre-lă', ['umb-re-lă', 'u-mbre-lă'], 'Trei consoane, m, b, r: m rămâne, iar br pleacă împreună.'),
  ];
}
