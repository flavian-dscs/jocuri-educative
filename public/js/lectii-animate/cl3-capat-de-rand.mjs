// Limba și literatura română, clasa a III-a: despărțirea cuvintelor la capăt de rând – cratima la sfârșitul rândului,
// recapitulăm regulile de anul trecut, reguli noi (trei consoane: cas-tron; l și r după b, c, d, f, g, p, t, v pleacă
// împreună: ti-gru, ca-pră; două vocale rostite separat se despart: po-et, dar soa-re rămâne), nu lăsăm o literă
// singură la capăt de rând, cuvintele de o silabă nu se despart; găsim o despărțire greșită într-un text. Profesor: Bipo.
import { FINAL, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-capat-de-rand', titlu: 'Despărțim cuvintele la capăt de rând', icon: '↩️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-despartirea-capat-de-rand'] };
export const CAPITOLE = ['Pornim', 'Ce știm', 'Reguli noi', 'La capăt de rând', 'Regula'];

// rânduri de caiet, unul sub altul
const caiet = (randuri, y = 90, dy = 70, m = 24) => randuri.map(([k, w], i) => ({ k, w, box: true, m, x: 312, y: y + i * dy }));
// două coloane cu cuvinte despărțite
const coloane = (t1, t2, a, b) => [
  { k: 'h1', w: t1, m: 22, c: '#fde68a', x: 160, y: 60 },
  { k: 'h2', w: t2, m: 22, c: '#fde68a', x: 454, y: 60 },
  ...a.map((w, i) => ({ k: `a${i}`, w, box: true, m: 30, x: 160, y: 150 + i * 90 })),
  ...b.map((w, i) => ({ k: `b${i}`, w, box: true, bg: '#bbf7d0', m: 30, x: 454, y: 150 + i * 90 })),
];
const TEXT = caiet([['r1', 'Pisica Mimi doarme pe pe-'], ['r2', 'rnă. Visează un șoa-'], ['r3', 'rece gras și leneș.']], 110, 90, 26);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când scrii în caiet și un cuvânt nu mai încape pe rând, ce faci? Azi învățăm să-l despărțim corect și aflăm câteva reguli noi.' },
  { c: 'C', poza: 'gandeste', t: 'Eu îl înghesui lângă margine. Nu e bine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu înghesuim și nu trecem peste margine. Despărțim cuvântul după silabe, punem cratima la sfârșitul rândului și continuăm pe rândul următor. Pă, cratimă, apoi dure, pe rândul de jos.', s: { obiecte: caiet([['c1', 'Duminică am mers cu bunicii la pă-'], ['c2', 'dure, după ciuperci.']], 140, 90, 22) } },
  { c: 'B', poza: 'arata', t: 'Ne amintim regulile de anul trecut. O consoană între vocale trece la silaba următoare: pă-du-re. Două consoane se despart: car-te, pan-tof.', s: { obiecte: randCuv([['w1', 'pă-du-re'], ['w2', 'car-te'], ['w3', 'pan-tof']], 200, { m: 32 }) } },
  { c: 'B', q: { text: 'Cum putem despărți „fereastră” la capăt de rând?', rostit: 'Cum putem despărți cuvântul fereastră la capăt de rând?', var: ['fe-reastră', 'f-ereastră', 'fer-eastră'], corect: 'fe-reastră', bine: 'Bravo! Fe, apoi reastră pe rândul următor.', rau: 'Fereastră are silabele fe-reas-tră. Putem despărți: fe-reastră.' }, s: { obiecte: [{ k: 'em', e: '🪟', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima regulă nouă. Când între vocale sunt trei consoane, prima rămâne, iar celelalte pleacă împreună: cas-tron, as-pru.', s: { obiecte: randCuv([['w1', 'cas-tron'], ['w2', 'as-pru']], 200, { m: 40 }) } },
  { c: 'B', poza: 'arata', t: 'Dar atenție la perechile prietene! Când l sau r vin după b, c, d, f, g, p, t sau v, cele două consoane pleacă împreună la silaba următoare: ti-gru, ca-pră, co-dru.', s: { obiecte: [{ k: 'em', e: '🐯🐐🌲', x: 312, y: 100, m: 80 }, ...randCuv([['w1', 'ti-gru'], ['w2', 'ca-pră'], ['w3', 'co-dru']], 250, { m: 36, bg: '#bfdbfe' })] } },
  { c: 'B', q: { text: 'Cum despărțim „tigru”?', rostit: 'Cum despărțim în silabe cuvântul tigru?', var: ['ti-gru', 'tig-ru', 'tigr-u'], corect: 'ti-gru', bine: 'Corect! G și r sunt prieteni și pleacă împreună: ti-gru.', rau: 'R vine după g, așa că pleacă amândouă împreună: ti-gru.' }, s: { obiecte: [{ k: 'em', e: '🐯', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'A doua regulă nouă. Când două vocale se rostesc separat, ele se despart: po-et, le-ul. Dar când se rostesc împreună, rămân în aceeași silabă: soa-re, pâi-ne.', s: { obiecte: coloane('se despart', 'rămân împreună', ['po-et', 'le-ul'], ['soa-re', 'pâi-ne']) } },
  { c: 'B', q: { text: 'Cum despărțim „poezie”?', rostit: 'Cum despărțim în silabe cuvântul poezie?', var: ['po-e-zi-e', 'poe-zi-e', 'po-ez-ie'], corect: 'po-e-zi-e', bine: 'Perfect! Po, e, zi, e: patru silabe.', rau: 'Bate din palme: po-e-zi-e. O și e se rostesc separat, deci se despart.' }, s: { obiecte: [{ k: 'em', e: '📜', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Iar la floare, oa se citește împreună, deci scriu floa-re!', s: { obiecte: randCuv([['w1', 'floa-re']], 200, { m: 44, bg: '#bbf7d0' }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La capăt de rând nu lăsăm niciodată o literă singură. Nu scriem a, cratimă, și apoi pă pe rândul următor. Cuvântul apă trece întreg pe rândul de jos.', s: { obiecte: [{ k: 'x1', w: 'a-', box: true, tai: true, m: 40, x: 200, y: 160 }, { k: 'x2', w: 'apă', box: true, bg: '#bbf7d0', m: 40, x: 424, y: 160 }, { k: 'em', e: '💧', x: 312, y: 300, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Cuvintele cu o singură silabă nu se despart deloc: pom, vânt, ceas. Ele trec întregi pe rândul următor.', s: { obiecte: randCuv([['w1', 'pom'], ['w2', 'vânt'], ['w3', 'ceas']], 200, { m: 40 }) } },
  { c: 'B', q: { text: 'Care despărțire NU e bună la capăt de rând?', rostit: 'Care despărțire nu este bună la capăt de rând?', var: ['o-chelari', 'oche-lari', 'ochela-ri'], corect: 'o-chelari', bine: 'Bravo! Litera o ar rămâne singură la capăt de rând.', rau: 'La o-chelari, litera o rămâne singură. Așa nu despărțim.' }, s: { obiecte: [{ k: 'em', e: '👓', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Acum fii detectiv. În textul acesta, un cuvânt este despărțit greșit la capăt de rând. Citește cu atenție.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Ce cuvânt este despărțit greșit?', var: ['pernă', 'șoarece', 'doarme'], corect: 'pernă', bine: 'Bravo! Între e și n sunt două consoane, r și n, care se despart: per-nă.', rau: 'Pernă se desparte per-nă: două consoane între vocale se despart.' }, s: { obiecte: cu(TEXT, ['r1', 'r2'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pe primul rând scriem per, cratimă, iar pe al doilea, nă. Iar șoa-rece era corect!', s: { obiecte: caiet([['r1', 'Pisica Mimi doarme pe per-'], ['r2', 'nă. Visează un șoa-'], ['r3', 'rece gras și leneș.']], 110, 90, 26) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile despărțirii la capăt de rând.', s: { obiecte: [], card: { titlu: '⭐ La capăt de rând', randuri: ['Despărțim după silabe și punem cratima la sfârșitul rândului.', 'Trei consoane: prima rămâne, cas-tron. L și r pleacă cu perechea: ti-gru.', 'Vocalele rostite separat se despart: po-et. Nu lăsăm o literă singură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Despărțim după silabe; nu lăsăm o literă singură la capăt de rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum despărțim „castel”?', 'Cum despărțim în silabe cuvântul castel?', 'cas-tel', ['ca-stel', 'cast-el']),
    e('Cum despărțim „capră”?', 'Cum despărțim în silabe cuvântul capră?', 'ca-pră', ['cap-ră', 'capr-ă'], 'R după p: cele două pleacă împreună.'),
    e('Cum despărțim „aspru”?', 'Cum despărțim în silabe cuvântul aspru?', 'as-pru', ['asp-ru', 'a-spru'], 'Trei consoane: prima rămâne, celelalte pleacă.'),
    e('Cum despărțim „pâine”?', 'Cum despărțim în silabe cuvântul pâine?', 'pâi-ne', ['pâ-i-ne', 'pâin-e']),
    e('Care cuvânt nu se desparte deloc?', null, 'ceas', ['carte', 'pădure'], 'Cuvintele de o silabă nu se despart.'),
    e('Cum despărțim „poet”?', 'Cum despărțim în silabe cuvântul poet?', 'po-et', ['poet', 'p-oet'], 'O și e se rostesc separat, deci se despart.'),
  ];
}
