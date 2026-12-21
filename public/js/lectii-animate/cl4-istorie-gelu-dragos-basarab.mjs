// Istorie, clasa a IV-a: Figuri legendare – Gelu, Dragoș, Basarab. Voievodul (conducătorul unui ținut și al oastei);
// legendă și fapt istoric; Gelu, voievodul românilor și slavilor din Transilvania, în cronica „Faptele ungurilor”, scrisă
// de Anonymus; Dragoș din Maramureș și legenda descălecatului (bourul, cățeaua Molda, râul și țara Moldova, capul de bour
// pe stemă), povestită de cronicarul Grigore Ureche; Basarab I, întemeietorul Țării Românești, și Posada (1330), după care
// țara a devenit de sine stătătoare. Fără descrieri de lupte. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-gelu-dragos-basarab', titlu: 'Figuri legendare: Gelu, Dragoș, Basarab', icon: '🛡️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-gelu-dragos-basarab'] };
export const CAPITOLE = ['Pornim', 'Gelu', 'Dragoș', 'Basarab', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🛡️', 'Gelu', 112, 140, 90), ob('s2', '🐂', 'Dragoș', 312, 140, 90), ob('s3', '🦅', 'Basarab', 512, 140, 90), et('s4', 'voievozi din vremuri de demult', 312, 290, '#fde68a', 20)];
const VOIEVOD = [ob('v1', '👑', 'conduce ținutul', 200, 130, 90), ob('v2', '🛡️', 'conduce oastea', 430, 130, 90), et('v3', 'VOIEVOD = conducător al unui ținut', 312, 290, '#fde68a', 20)];
const LEGENDA = [ob('l1', '🐉', 'legendă: poveste cu un sâmbure de adevăr', 170, 130, 80), ob('l2', '📜', 'fapt istoric: dovedit de surse', 460, 130, 80), et('l3', 'în cronici găsim și una, și alta', 312, 290, '#bbf7d0', 20)];
const GELU = [ob('g1', '📜', 'cronica „Faptele ungurilor”', 170, 130, 90), ob('g2', '🛡️', 'Gelu, voievod în Transilvania', 460, 130, 90), et('g3', 'conducea românii și slavii', 312, 290, '#fde68a', 20)];
const DRAGOS = [ob('d1', '🏔️', 'Maramureș', 100, 130, 80), { k: 'd2', w: '➜', x: 210, y: 130, m: 40, c: '#86efac' }, ob('d3', '🐂', 'urmărind un bour', 320, 130, 80), { k: 'd4', w: '➜', x: 430, y: 130, m: 40, c: '#86efac' }, ob('d5', '🏞️', 'râul Moldova', 535, 130, 80), et('d6', 'legenda descălecatului', 312, 290, '#fde68a', 20)];
const MOLDA = [ob('m1', '🐕', 'cățeaua Molda', 112, 130, 80), ob('m2', '🏞️', 'râul Moldova', 312, 130, 80), ob('m3', '🐂', 'capul de bour pe stemă', 512, 130, 80), et('m4', 'de aici, numele țării: MOLDOVA', 312, 290, '#bbf7d0', 20)];
const BASARAB = [ob('b1', '🦅', 'Basarab I', 170, 130, 90), ob('b2', '🏞️', 'între Carpați și Dunăre', 460, 130, 90), et('b3', 'întemeietorul Țării Românești', 312, 290, '#fde68a', 20)];
const POSADA = [ob('p1', '⛰️', 'Posada, 1330', 170, 130, 100), ob('p2', '🏳️', 'țară de sine stătătoare', 460, 130, 90), et('p3', 'Țara Românească nu mai ascultă de alt rege', 312, 290, '#bbf7d0', 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi ne întoarcem cu multe sute de ani în urmă și îi cunoaștem pe trei conducători din vechime: Gelu, Dragoș și Basarab.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Toți trei au fost voievozi. Voievodul era conducătorul unui ținut și al oastei care îl apăra. Mai târziu, conducătorii Țărilor Române au fost numiți și domni.', s: { obiecte: VOIEVOD } },
  { c: 'C', poza: 'gandeste', t: 'Dar de unde știm ce au făcut, dacă au trăit atât de demult?' },
  { c: 'B', poza: 'arata', t: 'Din cronici, adică din cărți vechi, în care se scriau întâmplările importante. Unele povești din ele sunt legende: au un sâmbure de adevăr, dar nu putem dovedi fiecare amănunt. Altele sunt fapte istorice, dovedite de mai multe surse.', s: { obiecte: LEGENDA } },
  { c: 'B', q: { text: 'Ce era un voievod?', var: ['conducătorul unui ținut și al oastei', 'un negustor bogat', 'un scriitor de cronici'], corect: 'conducătorul unui ținut și al oastei', bine: 'Corect! Voievodul conducea ținutul și oastea care îl apăra.', rau: 'Cronicile le scriau cronicarii, iar negoțul îl făceau negustorii. Voievodul conducea ținutul și oastea.' }, s: { obiecte: VOIEVOD } },

  // Gelu
  { cap: 1, c: 'B', poza: 'arata', t: 'Despre Gelu aflăm dintr-o cronică scrisă acum mai bine de opt sute de ani, numită Faptele ungurilor. Autorul ei nu și-a scris numele, așa că îi spunem Anonymus, adică fără nume.', s: { obiecte: GELU } },
  { c: 'B', poza: 'arata', t: 'Cronica spune că în Transilvania trăia un voievod român, Gelu, care conducea românii și slavii din ținutul lui. Când au sosit oștile ungurilor, Gelu și-a apărat cu curaj ținutul.', s: { obiecte: cu(GELU, 'g2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Până la urmă, ungurii au ajuns stăpâni în ținutul lui. Dar cronica ne arată un lucru important: încă de atunci, în Transilvania trăiau români, conduși de voievozii lor.' },
  { c: 'B', q: { text: 'În ce ținut a fost voievod Gelu?', var: ['în Transilvania', 'în Moldova', 'în Dobrogea'], corect: 'în Transilvania', bine: 'Bravo! Gelu conducea românii și slavii din Transilvania.', rau: 'Cronica Faptele ungurilor spune că Gelu a fost voievod în Transilvania.' }, s: { obiecte: GELU } },

  // Dragoș
  { cap: 2, c: 'B', poza: 'arata', t: 'Dragoș era un voievod din Maramureș. Cronicarul Grigore Ureche povestește legenda lui: într-o zi, Dragoș a pornit pe urmele unui bour, un taur sălbatic, mare, cu coarne lungi. L-a urmărit peste munți, până pe valea unui râu.', s: { obiecte: DRAGOS } },
  { c: 'B', poza: 'arata', t: 'Locul i-a plăcut atât de mult, încât a rămas acolo cu oamenii lui. Așezarea într-un ținut nou se numea descălecat. Râul a primit numele cățelei lui Dragoș, Molda, iar ținutul s-a numit Moldova.', s: { obiecte: MOLDA } },
  { c: 'C', poza: 'bucuros', t: 'De aceea are Moldova un cap de bour pe stemă!' },
  { c: 'B', q: { text: 'Ce animal apare pe stema Moldovei, după legenda lui Dragoș?', var: ['capul de bour', 'vulturul', 'leul'], corect: 'capul de bour', bine: 'Corect! Bourul urmărit de Dragoș a ajuns pe stema Moldovei.', rau: 'În legenda lui Dragoș, voievodul urmărește un bour. De aceea, pe stema Moldovei este un cap de bour.' }, s: { obiecte: cu(MOLDA, 'm3', { lumina: true }) } },

  // Basarab
  { cap: 3, c: 'B', poza: 'arata', t: 'Basarab I a unit ținuturile dintre Munții Carpați și Dunăre într-o singură țară: Țara Românească. De aceea i se spune Întemeietorul.', s: { obiecte: BASARAB } },
  { c: 'B', poza: 'arata', t: 'În anul o mie trei sute treizeci, regele Ungariei a venit cu o oaste mare, ca să-l supună. La Posada, într-un loc strâmt între munți, oastea lui Basarab a câștigat. De atunci, Țara Românească a fost o țară de sine stătătoare, care nu mai asculta de alt rege.', s: { obiecte: POSADA } },
  { c: 'B', q: { text: 'Ce țară a întemeiat Basarab I?', var: ['Țara Românească', 'Moldova', 'Transilvania'], corect: 'Țara Românească', bine: 'Bravo! Basarab a unit ținuturile dintre Carpați și Dunăre în Țara Românească.', rau: 'Moldova e legată de Dragoș, iar Transilvania, de Gelu. Basarab a întemeiat Țara Românească.' }, s: { obiecte: BASARAB } },
  { c: 'B', q: { text: 'În ce an a avut loc lupta de la Posada?', rostit: 'În ce an a avut loc lupta de la Posada?', var: [1330, 1600, 1859], corect: 1330, bine: 'Corect! În o mie trei sute treizeci, la Posada, Basarab și-a apărat țara.', rau: 'O mie șase sute e anul lui Mihai Viteazul, iar o mie opt sute cincizeci și nouă, al Unirii Principatelor. Posada a fost în o mie trei sute treizeci.' }, s: { obiecte: cu(POSADA, 'p1', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cei trei voievozi.', s: { obiecte: [], card: { titlu: '⭐ Gelu, Dragoș, Basarab', randuri: ['Voievodul conducea un ținut și oastea lui.', 'Gelu: voievod al românilor din Transilvania.', 'Dragoș: legenda descălecatului în Moldova.', 'Basarab I: întemeietorul Țării Românești; Posada, 1330.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gelu: Transilvania. Dragoș: Moldova. Basarab: Țara Românească.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Din ce ținut a pornit Dragoș?', null, 'din Maramureș', ['din Dobrogea', 'din Oltenia'], 'Legenda spune că Dragoș a venit din Maramureș.'),
    e('Cum se numea cățeaua lui Dragoș, din legendă?', null, 'Molda', ['Bura', 'Grivei'], 'Râul Moldova a primit numele cățelei Molda.'),
    e('Cum îi spunem autorului fără nume al cronicii despre Gelu?', null, 'Anonymus', ['Grigore Ureche', 'Herodot'], 'Anonymus înseamnă fără nume.'),
    e('Ce înseamnă „descălecat” în legendele vechi?', null, 'așezarea într-un ținut nou', ['o cursă de cai', 'o sărbătoare'], 'Voievodul descăleca și se așeza cu oamenii lui într-un loc nou.'),
    e('Cum i se spune lui Basarab I?', null, 'Întemeietorul', ['Viteazul', 'cel Bătrân'], 'Basarab a întemeiat Țara Românească.'),
    e('Între ce se afla Țara Românească?', null, 'între Carpați și Dunăre', ['între Prut și Nistru', 'lângă Marea Nordului'], 'Țara Românească se întindea între Munții Carpați și Dunăre.'),
  ];
}
