// Limba și literatura română, clasa a III-a: scriem o scurtă descriere pornind de la întrebări – planul de întrebări,
// cuvintele-cheie pe ciornă, propoziții legate în ordinea planului (cine este, cum arată, ce face, ce simt),
// însușiri și comparații cu „ca”, fără repetări (motanul, el), titlul și verificarea. Texte originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-descrierea-scrisa', titlu: 'Scriem o descriere pornind de la întrebări', icon: '🖊️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-descrierea-scrisa'] };
export const CAPITOLE = ['Pornim', 'Planul de întrebări', 'Scriem descrierea', 'Încearcă tu', 'Regula'];

const INTREBARI = [['q1', 'Pe cine descriu?'], ['q2', 'Cum arată?'], ['q3', 'Ce detalii are?'], ['q4', 'Ce face?'], ['q5', 'Ce simt pentru el?']];
const PLAN = coloanaCuv(INTREBARI, 60, { m: 22, bg: '#fde68a' }, 70);
// ciorna: întrebarea (stânga) și cuvintele-cheie (dreapta)
const CIORNA = [
  ...INTREBARI.map(([k, w], i) => ({ k, w, box: true, bg: '#fde68a', m: 18, x: 140, y: 60 + i * 70 })),
  ...['motanul bunicii, Fulg', 'mare, pufos, alb ca neaua', 'ochi verzi, coadă stufoasă', 'doarme pe pervaz, toarce', 'îmi place să-l ascult'].map((w, i) => ({ k: `c${i}`, w, box: true, m: 18, x: 430, y: 60 + i * 70 })),
];
const TEXT = coloanaCuv([
  ['t1', 'Fulg este motanul bunicii mele.'],
  ['t2', 'Este mare și pufos, alb ca neaua.'],
  ['t3', 'Are ochii verzi ca iarba și o coadă stufoasă.'],
  ['t4', 'Ziua, motanul doarme pe pervaz, la soare.'],
  ['t5', 'Îmi place să-l ascult cum toarce.'],
], 60, { m: 19 }, 70);
const GHIOZDAN = coloanaCuv([
  ['h1', 'Ghiozdanul meu este albastru ca cerul.'],
  ['h2', 'Are trei buzunare și un breloc cu o stea.'],
  ['h3', 'În el țin cărțile, caietele și penarul.'],
  ['h4', 'Îl port cu drag în fiecare zi.'],
], 90, { m: 20, bg: '#bfdbfe' }, 75);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi să descrii cu vorbe un lucru sau o ființă. Azi scriem o descriere scurtă, pornind de la câteva întrebări care ne țin în ordine gândurile.' },
  { c: 'C', poza: 'gandeste', t: 'De unde încep? Am atâtea de spus, că mi se amestecă toate!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pornim de la cinci întrebări. Pe cine descriu? Cum arată? Ce detalii are? Ce face? Ce simt pentru el? Ele sunt planul descrierii.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Pe ciornă scriem doar cuvinte-cheie, câte un răspuns scurt la fiecare întrebare. Eu descriu motanul bunicii, pe Fulg: mare, pufos, alb ca neaua, cu ochi verzi.', s: { obiecte: CIORNA } },
  { c: 'B', q: { text: 'La ce întrebare răspunde „ochi verzi, coadă stufoasă”?', rostit: 'La ce întrebare răspund cuvintele: ochi verzi, coadă stufoasă?', var: ['Ce detalii are?', 'Ce simt pentru el?', 'Pe cine descriu?'], corect: 'Ce detalii are?', bine: 'Bravo! Ochii și coada sunt detalii.', rau: 'Ochii și coada sunt detaliile motanului. Răspund la: Ce detalii are?' }, s: { obiecte: cu(CIORNA, ['q3', 'c2'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, din cuvintele-cheie facem propoziții legate. Citește descrierea lui Fulg.', s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Observă ordinea: întâi aflăm cine este, apoi cum arată, apoi ce face, iar la sfârșit ce simte autorul. Exact ca în plan.', s: { obiecte: cu(TEXT, ['t1', 't5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce comparație găsești în descriere?', var: ['alb ca neaua', 'motanul bunicii', 'pe pervaz'], corect: 'alb ca neaua', bine: 'Corect! Comparația cu ca ne ajută să vedem culoarea. Mai e una: verzi ca iarba.', rau: 'Comparația folosește cuvântul ca: alb ca neaua, verzi ca iarba.' }, s: { obiecte: cu(TEXT, ['t2', 't3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cuvintele care arată cum este ceva fac descrierea vie: pufos, stufoasă. Dar nu repetăm numele de cinci ori. În loc de Fulg, scriem și motanul, el sau prietenul meu blănos.', s: { obiecte: cu(TEXT, 't4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce putem scrie în loc de „Fulg”, ca să nu repetăm?', rostit: 'Ce putem scrie în loc de Fulg, ca să nu repetăm?', var: ['motanul', 'pervazul', 'bunica'], corect: 'motanul', bine: 'Bravo! Motanul, el, prietenul blănos: toate vorbesc despre Fulg.', rau: 'Fulg este un motan, deci putem scrie: motanul sau el.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Descrie un obiect drag, de exemplu ghiozdanul tău. Răspunde pe rând la întrebările planului.', s: { obiecte: [{ k: 'em', e: '🎒', x: 312, y: 200, m: 160 }] } },
  { c: 'C', poza: 'bucuros', t: 'Ghiozdanul meu este albastru ca cerul. Are trei buzunare și un breloc cu o stea. În el țin cărțile, caietele și penarul. Îl port cu drag în fiecare zi.', s: { obiecte: GHIOZDAN } },
  { c: 'B', q: { text: 'Ce propoziție spune ce simte autorul?', var: ['Îl port cu drag.', 'Are trei buzunare.', 'Este albastru.'], corect: 'Îl port cu drag.', bine: 'Perfect! Cu drag arată ce simte autorul pentru ghiozdan.', rau: 'Cuvintele cu drag arată sentimentul: Îl port cu drag în fiecare zi.' }, s: { obiecte: cu(GHIOZDAN, 'h4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, alegem un titlu scurt, care spune ce descriem. Apoi recitim: literă mare la început, punct la sfârșit, diacritice și niciun cuvânt repetat de prea multe ori.', s: { obiecte: coloanaCuv([['v1', 'Prietenul meu blănos'], ['v2', 'Ghiozdanul meu albastru']], 150, { m: 28, bg: '#bbf7d0' }, 110) } },
  { c: 'B', q: { text: 'Ce titlu se potrivește descrierii lui Fulg?', var: ['Prietenul meu blănos', 'O zi la mare', 'Ghiozdanul meu'], corect: 'Prietenul meu blănos', bine: 'Bravo! Titlul ne spune despre cine este descrierea.', rau: 'Descrierea e despre motanul Fulg: Prietenul meu blănos.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o descriere.', s: { obiecte: [], card: { titlu: '⭐ Descrierea scrisă', randuri: ['Plan de întrebări: pe cine, cum arată, ce detalii, ce face, ce simt.', 'Pe ciornă, cuvinte-cheie; apoi propoziții legate, în ordinea planului.', 'Însușiri și comparații cu ca, fără repetări. Titlu scurt și recitim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Descriem în ordinea planului: cine este, cum arată, ce detalii are, ce face, ce simțim.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce scriem pe ciornă?', null, 'cuvinte-cheie', ['tot textul, frumos', 'doar titlul']),
    e('Care este o comparație?', null, 'moale ca puful', ['pisica mea', 'doarme mult'], 'Comparația folosește cuvântul ca.'),
    e('Cu ce începe descrierea?', null, 'cine sau ce este', ['ce simt', 'titlul altui text']),
    e('Ce cuvânt face descrierea vie?', null, 'pufos', ['este', 'și']),
    e('Cum evităm repetarea lui „Fulg”?', 'Cum evităm repetarea numelui Fulg?', 'scriem motanul', ['îl scriem mereu', 'scriem pisica Ana']),
    e('Ce spune ultima propoziție a descrierii?', null, 'ce simte autorul', ['cum îl cheamă', 'ce culoare are']),
  ];
}
