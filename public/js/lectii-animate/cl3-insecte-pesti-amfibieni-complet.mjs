// Științe ale naturii, clasa a III-a (varianta Completă): Grupele de animale (I) – vertebrate și nevertebrate (coloana
// vertebrală); insectele (cap, torace, abdomen; șase picioare și aripi prinse de torace; două antene; ochi compuși;
// metamorfoza fluturelui: ou, larvă/omidă, pupă/crisalidă, adult); peștii (corp alungit, solzi și strat lunecos,
// înotătoare, vezica înotătoare, branhii, icre); amfibienii (piele goală și umedă, respiră prin plămâni și piele;
// cu coadă și fără coadă; metamorfoza broaștei: icre, mormoloc, picioarele din spate, apoi din față); exersăm
// clasificarea și comparăm peștele cu broasca; capcanele (păianjenul, racul, râma și melcul nu sunt insecte; căluțul
// de mare e pește, steaua de mare nu; broasca țestoasă e reptilă; mormolocul și delfinul nu sunt pești); aplicăm:
// observarea la baltă, cu un adult, fără să prindem sau să rănim animalele. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-insecte-pesti-amfibieni-complet', baza: 'cl3-insecte-pesti-amfibieni', titlu: 'Grupele de animale: insecte, pești, amfibieni', icon: '🐞', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-grupe-animale-nevertebrate-pesti-amfibieni'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 34, c: '#16a34a' });

const GRUPE = [
  et('g0', 'ANIMALELE', 312, 45, '#e5e7eb', 28),
  et('g1', 'nevertebrate: fără coloană', 160, 120, '#fde68a', 20),
  et('g2', 'vertebrate: cu coloană', 464, 120, '#bbf7d0', 20),
  ob('g1e', '🐞🐌🕷️🪱', '', 160, 215, 44),
  ob('g2e', '🐟🐸🦎🐦🐄', '', 464, 215, 40),
  et('g1l', 'insecte, păianjeni, melci, râme', 160, 310, '#fef3c7', 16),
  et('g2l', 'pești, amfibieni, reptile, păsări, mamifere', 464, 310, '#dcfce7', 16),
];
const INSECTA = [
  ob('in', '🐜', '', 170, 180, 170),
  et('i1', 'capul: 2 antene, ochi compuși', 455, 80),
  et('i2', 'toracele: 6 picioare, aripi', 455, 180),
  et('i3', 'abdomenul', 455, 280),
];
const FLUTURE = [
  ob('c1', '🥚', 'oul, pe frunză', 75, 160, 64), sag('c1s', 152, 160),
  ob('c2', '🐛', 'larva: omida', 230, 160, 74), sag('c2s', 310, 160),
  et('c3', 'pupa: crisalida', 390, 160, '#e5e7eb', 20), sag('c3s', 470, 160),
  ob('c4', '🦋', 'fluturele', 550, 160, 74),
  et('cm', 'metamorfoză = transformare', 312, 300, '#bbf7d0', 22),
];
const PESTE = [
  ob('pe', '🐟', '', 160, 190, 160),
  ...coloanaCuv([['p1', 'solzi și strat lunecos'], ['p2', 'înotătoare: coada împinge'], ['p3', 'vezica înotătoare: plutește'], ['p4', 'branhii: aer din apă'], ['p5', 'icre, fără coajă']], 60, { m: 20, bg: '#bfdbfe' }, 70, 445),
];
const AMFIBIENI = [
  ob('m1', '🐸', 'fără coadă: broasca, brotăcelul', 170, 140, 110),
  ob('m2', '🦎', 'cu coadă: tritonul, salamandra', 454, 140, 110),
  et('m3', 'piele goală și umedă: respiră și prin ea', 312, 300, '#bbf7d0', 20),
];
const BROASCA = [
  ob('b1', '🫧', 'icrele', 70, 160, 60), sag('b1s', 140, 160),
  et('b2', 'mormolocul', 225, 160, '#bbf7d0', 20), sag('b2s', 310, 160),
  et('b3', 'broscuța cu coadă', 410, 160, '#d9f99d', 20), sag('b3s', 505, 160),
  ob('b4', '🐸', 'broasca', 565, 160, 64),
  et('b5', 'întâi picioarele din spate, apoi cele din față', 312, 300, '#fde68a', 18),
];
const EXERSAM = [ob('x1', '🐝', 'albina', 130, 150, 90), ob('x2', '🐟', 'păstrăvul', 312, 150, 90), ob('x3', '🦎', 'tritonul', 494, 150, 90)];
const XC = [110, 300, 500];
const COMPARA = [
  et('t1', 'peștele', XC[1], 40, '#bfdbfe', 20), et('t2', 'broasca adultă', XC[2], 40, '#bbf7d0', 20),
  ...[['coloană', 'da', 'da'], ['respiră', 'branhii', 'plămâni și piele'], ['pielea', 'solzi', 'umedă, fără solzi'], ['ouăle', 'icre în apă', 'icre în apă'], ['trăiește', 'numai în apă', 'în apă și pe uscat']]
    .flatMap(([a, b, c], i) => [et(`r${i}a`, a, XC[0], 105 + i * 60, '#fde68a', 18), et(`r${i}b`, b, XC[1], 105 + i * 60, '#ffffff', 18), et(`r${i}c`, c, XC[2], 105 + i * 60, '#ffffff', 18)]),
];
const NU_INSECTE = rand([['n1', '🕷️', 'păianjenul: 8 picioare'], ['n2', '🦞', 'racul: 10 picioare'], ['n3', '🪱', 'râma: fără picioare'], ['n4', '🐌', 'melcul: fără picioare']], 160, { m: 66 });
const NUME = [
  et('d1', 'căluțul de mare', 170, 110, '#bfdbfe', 22), et('d1b', 'pește: branhii, înotătoare', 170, 180, '#dcfce7', 18),
  et('d2', 'steaua de mare', 454, 110, '#fecdd3', 22), et('d2b', 'nevertebrat, nu e pește', 454, 180, '#fef3c7', 18),
  ob('d3', '🐢', 'broasca țestoasă: reptilă', 312, 300, 70),
];
const BALTA = [
  ob('l1', '🐞', 'pe o frunză', 110, 120, 70), ob('l2', '🫧', 'mormoloci în apă', 312, 120, 70), ob('l3', '🐸', 'pe mal', 514, 120, 70),
  ob('l4', '🔍', 'lupa', 200, 290, 54), ob('l5', '📓', 'caietul', 424, 290, 54),
];
const FISA = [
  et('f0', 'Fișa de observație: gărgărița', 312, 45, '#e5e7eb', 22),
  ...coloanaCuv([['f1', 'Părțile corpului: 3'], ['f2', 'Picioare: 6'], ['f3', 'Antene: 2, scurte'], ['f4', 'Aripi: 2 tari + 2 subțiri'], ['f5', 'Grupa: INSECTE']], 110, { m: 22, bg: '#f8fafc' }, 58),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Oamenii de știință cunosc peste un milion de feluri de animale. Ca să le poată studia, le-au împărțit în grupe. Azi cercetăm pe larg trei dintre ele: insectele, peștii și amfibienii.' },
  { c: 'C', poza: 'gandeste', t: 'Și cum îți dai seama în ce grupă e un animal? După cât de mare este?' },
  { c: 'B', poza: 'arata', t: 'Nu după mărime, ci după cum e făcut corpul. Prima întrebare a cercetătorului: are animalul coloană vertebrală, adică șira spinării? Pipăie-ți spatele: simți oasele mici, așezate unul sub altul.', s: { obiecte: GRUPE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Animalele cu coloană vertebrală se numesc vertebrate: peștii, amfibienii, reptilele, păsările și mamiferele. Cele fără coloană se numesc nevertebrate: insectele, păianjenii, melcii și râmele.', s: { obiecte: GRUPE } },
  { c: 'B', q: { text: 'Care dintre aceste animale este nevertebrat?', var: ['melcul', 'crapul', 'broasca'], corect: 'melcul', bine: 'Bravo! Melcul nu are oase deloc. Corpul lui moale e apărat de cochilie.', rau: 'Crapul și broasca au coloană vertebrală, deci sunt vertebrate. Melcul are corpul moale, fără oase: este nevertebrat.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cele mai multe nevertebrate sunt insecte. Corpul unei insecte are trei părți: capul, toracele și abdomenul. Toracele este partea din mijloc, ca pieptul nostru.', s: { obiecte: [INSECTA[0], ...INSECTA.slice(1).map((o) => ({ ...o, w: o.w.split(':')[0] }))] } },
  { c: 'B', poza: 'arata', t: 'Pe cap, insecta are două antene, cu care pipăie și miroase. Ochii ei se numesc ochi compuși, pentru că fiecare e făcut din sute sau chiar mii de ochi mici, lipiți unul de altul. Așa vede musca mișcarea din toate părțile.', s: { obiecte: cu(INSECTA, 'i1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De torace sunt prinse cele șase picioare, câte trei de fiecare parte. Tot de torace sunt prinse și aripile. Multe insecte au două perechi de aripi, dar musca are doar o pereche.', s: { obiecte: cu(INSECTA, 'i2', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce parte a corpului sunt prinse picioarele insectei?', var: ['de torace', 'de cap', 'de abdomen'], corect: 'de torace', bine: 'Corect! Toracele, partea din mijloc, poartă cele șase picioare și aripile.', rau: 'Picioarele și aripile sunt prinse de torace, partea din mijloc. Pe cap stau antenele și ochii.' }, s: { obiecte: INSECTA } },
  { c: 'B', poza: 'arata', t: 'Multe insecte se schimbă de tot în timp ce cresc. Fluturele depune ouă pe frunze. Din fiecare ou iese o larvă, omida, care mănâncă frunze și crește repede.', s: { obiecte: cu(FLUTURE.slice(0, 4), ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi omida se învelește și devine pupă, numită la fluture crisalidă. Înăuntru, corpul se transformă, iar din crisalidă iese fluturele cu aripi. O transformare atât de mare se numește metamorfoză.', s: { obiecte: FLUTURE } },
  { c: 'B', poza: 'arata', t: 'Acum trecem la vertebrate. Peștii trăiesc numai în apă. Corpul lor e alungit și ascuțit în față, ca să alunece ușor prin apă. E acoperit cu solzi și cu un strat lunecos.', s: { obiecte: PESTE.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Peștii înoată cu ajutorul înotătoarelor: coada îi împinge înainte, iar celelalte îi ajută să cârmească. Mulți pești au în corp o pungă cu aer, numită vezica înotătoare, care îi ajută să plutească.', s: { obiecte: PESTE.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Peștii respiră prin branhii, așezate de o parte și de alta a capului. Apa intră pe gură și trece prin branhii, care iau din ea aerul dizolvat. Femelele depun în apă ouă mici, fără coajă, numite icre.', s: { obiecte: PESTE } },
  { c: 'B', q: { text: 'Ce îl ajută pe pește să plutească în apă?', var: ['vezica înotătoare', 'branhiile', 'solzii'], corect: 'vezica înotătoare', bine: 'Bravo! Vezica înotătoare e o pungă cu aer. Branhiile îl ajută să respire, iar solzii îi apără corpul.', rau: 'Peștele plutește datorită vezicii înotătoare, o pungă cu aer. Branhiile sunt pentru respirație, iar solzii îi apără corpul.' }, s: { obiecte: cu(PESTE, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Amfibienii își duc viața și în apă, și pe uscat. Pielea lor e goală, fără solzi, și mereu umedă. Prin ea respiră și iau apă. Unii pierd coada când cresc, ca broasca, iar alții o păstrează, ca tritonul.', s: { obiecte: AMFIBIENI } },
  { c: 'B', poza: 'arata', t: 'Broasca depune în apă grămezi de ouă moi, numite tot icre. Din ele ies mormolocii, cu coadă și branhii. Întâi le cresc picioarele din spate, apoi cele din față, iar coada se strânge până dispare.', s: { obiecte: BROASCA } },
  { c: 'B', q: { text: 'Ce picioare îi cresc întâi mormolocului?', var: ['cele din spate', 'cele din față', 'toate deodată'], corect: 'cele din spate', bine: 'Corect! Întâi apar picioarele din spate, apoi cele din față. La sfârșit apar plămânii, iar broscuța iese pe uscat.', rau: 'Mormolocului îi cresc întâi picioarele din spate, apoi cele din față. Coada se strânge, iar broscuța iese pe uscat.' }, s: { obiecte: BROASCA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, ca un cercetător. Pe tablă sunt albina, păstrăvul și tritonul. Spune-mi în ce grupă e fiecare și după ce semn ai recunoscut-o.', s: { obiecte: EXERSAM } },
  { c: 'C', poza: 'gandeste', t: 'Albina are șase picioare și antene, deci e insectă. Păstrăvul are solzi și branhii, deci e pește. Și tritonul tot pește e, pentru că înoată în apă.' },
  { c: 'B', poza: 'arata', t: 'Primele două sunt corecte. Tritonul înoată, dar pielea lui e goală și umedă, fără solzi. Își începe viața în apă, apoi trăiește și pe uscat: este amfibian.', s: { obiecte: cu(EXERSAM, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Hai să comparăm peștele cu broasca adultă. Amândouă au coloană vertebrală și depun icre în apă. Uită-te în tabel ce le deosebește.', s: { obiecte: COMPARA } },
  { c: 'B', q: { text: 'Prin ce respiră broasca adultă, spre deosebire de pește?', var: ['prin plămâni și piele', 'prin branhii', 'prin solzi'], corect: 'prin plămâni și piele', bine: 'Bravo! Peștele respiră prin branhii, iar broasca adultă prin plămâni și prin pielea umedă.', rau: 'Doar mormolocul are branhii, ca peștele. Broasca adultă respiră prin plămâni și prin pielea ei umedă.' }, s: { obiecte: cu(COMPARA, ['r1b', 'r1c'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu orice animal mic este insectă. Păianjenul are opt picioare, corpul din două părți și nu are antene. Racul are zece picioare. Râma și melcul nu au deloc picioare.', s: { obiecte: NU_INSECTE } },
  { c: 'B', q: { text: 'Un animal mic are opt picioare și nu are antene. Este insectă?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Insectele au șase picioare și două antene. Animalul acesta poate fi un păianjen.', rau: 'Nu este insectă. Insectele au șase picioare și două antene, iar el are opt picioare și nicio antenă, ca păianjenul.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: numele ne poate păcăli. Căluțul de mare nu e cal: este un pește, cu branhii și înotătoare. Steaua de mare nu e pește: e un nevertebrat, fără coloană și fără înotătoare.', s: { obiecte: NUME.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Nici broasca țestoasă nu este broască! Are carapace tare și piele uscată, cu solzi, și depune ouă cu coajă pe uscat. Este o reptilă, iar despre reptile învățăm data viitoare.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'În ce grupă este căluțul de mare?', var: ['pești', 'insecte', 'amfibieni'], corect: 'pești', bine: 'Bravo! Căluțul de mare trăiește numai în apă, respiră prin branhii și are înotătoare: e pește.', rau: 'Căluțul de mare respiră prin branhii și are înotătoare. Chiar dacă arată ciudat, este pește.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum mergem la o baltă, împreună cu un adult. Luăm o lupă, un caiet și un creion. Regula cercetătorului: privim și notăm, dar nu prindem animalele și nu le rănim.', s: { obiecte: BALTA } },
  { c: 'B', poza: 'arata', t: 'Pe o frunză stă o gărgăriță. O privim cu lupa, fără s-o atingem, și completăm fișa de observație. Albinele și viespile le privim doar de departe, pentru că pot înțepa.', s: { obiecte: cu(BALTA, 'l1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am numărat șase picioare și două antene scurte. Corpul are trei părți. Deci gărgărița e insectă!', s: { obiecte: FISA } },
  { c: 'B', poza: 'arata', t: 'Exact! Gărgărița are și aripi: cele de deasupra sunt tari și roșii, iar sub ele stau aripile subțiri, cu care zboară. Și e o insectă folositoare, pentru că mănâncă păduchii care strică frunzele plantelor.', s: { obiecte: cu(FISA, 'f4', { lumina: true }) } },
  { c: 'B', q: { text: 'Lângă baltă vedem o libelulă, un mormoloc și o broască. Care este insectă?', var: ['libelula', 'mormolocul', 'broasca'], corect: 'libelula', bine: 'Bravo! Libelula are șase picioare, două antene scurte și patru aripi. Puii ei cresc în apă, dar ea este insectă.', rau: 'Mormolocul și broasca sunt amfibieni. Libelula are șase picioare și patru aripi: este insectă.' }, s: { obiecte: [et('y1', 'libelula', 110, 150, '#bfdbfe', 24), ob('y2', '🫧', 'mormolocul', 312, 150, 80), ob('y3', '🐸', 'broasca', 514, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'De ce contează toate acestea? Broaștele și mormolocii au nevoie de apă curată. Dacă balta se umple de gunoaie, ei nu mai pot trăi acolo. Iar fără broaște, insectele pe care ele le mănâncă se înmulțesc prea mult.', s: { obiecte: [ob('z1', '🐸', 'apă curată', 200, 150, 100), ob('z2', '🚯', 'fără gunoaie', 424, 150, 90)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum recunoaștem aceste trei grupe de animale.', s: { obiecte: [], card: { titlu: '⭐ Insecte, pești, amfibieni', randuri: ['Vertebratele au coloană vertebrală; nevertebratele nu au.', 'Insectele: cap, torace, abdomen; șase picioare; două antene.', 'Fluturele: ou, omidă, crisalidă, fluture. Aceasta e metamorfoza.', 'Peștii: solzi, înotătoare, branhii; depun icre în apă.', 'Amfibienii: piele umedă; mormolocul devine broască.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Insectele au șase picioare și două antene. Peștii au solzi, înotătoare și branhii. Amfibienii au pielea umedă și trăiesc și în apă, și pe uscat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care animal este insectă?', null, 'furnica', ['păianjenul', 'melcul'], 'Furnica are șase picioare și două antene. Păianjenul are opt picioare, iar melcul nu are picioare.'),
    b('Cum se numește larva fluturelui?', null, 'omida', ['mormolocul', 'icra'], 'Din oul fluturelui iese omida. Mormolocul este puiul broaștei.'),
    b('Cum se numesc animalele care au coloană vertebrală?', null, 'vertebrate', ['nevertebrate', 'insecte'], 'Vertebratele au coloană vertebrală, adică șira spinării.'),
    // mediu
    e('Care este ordinea corectă în viața fluturelui?', null, 'ou, omidă, crisalidă, fluture', ['ou, crisalidă, omidă, fluture', 'omidă, ou, fluture, crisalidă'], 'Din ou iese omida, omida devine crisalidă, iar din crisalidă iese fluturele.'),
    e('În ce grupă este tritonul?', null, 'amfibieni', ['pești', 'insecte'], 'Tritonul are pielea umedă, fără solzi, și trăiește și în apă, și pe uscat.'),
    e('Pe ce parte a corpului are insecta antenele?', null, 'pe cap', ['pe torace', 'pe abdomen'], 'Antenele și ochii stau pe cap. Picioarele și aripile sunt prinse de torace.'),
    // de gândire
    e('Un animal are șase picioare și patru aripi, iar puii lui cresc în apă. În ce grupă este?', null, 'insecte', ['pești', 'amfibieni'], 'Șase picioare înseamnă insectă, chiar dacă puii ei trăiesc în apă, ca la libelulă.'),
    e('De ce are nevoie broasca de pielea umedă?', null, 'respiră și prin ea', ['ca să înoate repede', 'ca să sară sus'], 'Broasca adultă respiră prin plămâni, dar și prin pielea ei umedă.'),
  ];
}
