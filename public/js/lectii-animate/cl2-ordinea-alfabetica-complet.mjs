// Comunicare în limba română, clasa a II-a (varianta Completă): alfabetul limbii române (31 de litere) și locul
// literelor cu diacritice (A, Ă, Â; I, Î; S, Ș; T, Ț); ordinea alfabetică după prima, a doua și a treia literă;
// capcane: Ă și Â sunt litere diferite, cuvântul scurt de la începutul altuia vine primul (cer, cerc), lungimea și
// litera mare nu contează; aplicăm: dicționarul, catalogul, lista pentru excursie. Ordonările sunt verificate cu un
// script (alfabetul românesc și Intl.Collator „ro”). Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-ordinea-alfabetica-complet', baza: 'cl2-ordinea-alfabetica', titlu: 'Ordinea alfabetică', icon: '🔠', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-alfabetul-ordinea-alfabetica'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
// alfabetul limbii române, pe patru rânduri; literele cu diacritice sunt colorate
const LITERE = 'A Ă Â B C D E F G H I Î J K L M N O P Q R S Ș T Ț U V W X Y Z'.split(' ');
const DIACRITICE = ['Ă', 'Â', 'Î', 'Ș', 'Ț'];
const alfabet = (lum = false) => LITERE.map((w, i) => ({
  k: `L${i}`, w, box: true, m: 28, x: 52 + (i % 8) * 74, y: 70 + Math.floor(i / 8) * 85,
  ...(DIACRITICE.includes(w) ? { bg: GALBEN, lumina: lum } : {}),
}));
// cuvinte așezate pe rând, în ordinea dată; deasupra fiecăruia, literele după care ordonăm
// items: [cheie, cuvânt, litere, emoji?]
const sir = (items, { lum = [], y = 250 } = {}) =>
  items.flatMap(([k, w, lit, e], i) => {
    const x = Math.round((624 * (i + 1)) / (items.length + 1));
    return [
      ...(e ? [{ k: `${k}e`, e, x, y: y - 160, m: 56 }] : []),
      { k: `${k}l`, w: lit, box: true, bg: GALBEN, m: 26, x, y: y - 80, lumina: lum.includes(k) },
      { k, w, box: true, m: 26, x, y },
    ];
  });
// lista pentru excursie, pe o coloană; ordinea dată de chei
const ELEVI = { al: 'Alexia', an: 'Andrei', bo: 'Bogdan', mr: 'Mara', mt: 'Matei' };
const lista = (chei, numerotat = false, lum = []) => chei.map((k, i) => ({ k, w: numerotat ? `${i + 1}. ${ELEVI[k]}` : ELEVI[k], box: true, m: 26, x: 312, y: 70 + i * 66, ...(numerotat ? { bg: VERDE } : {}), lumina: lum.includes(k) }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm ordinea alfabetică mai pe larg. Mergem până la a treia literă și aflăm unde stau literele cu semne, ca Ă, Î sau Ș.' },
  { c: 'C', poza: 'gandeste', t: 'Ordinea alfabetică e ca în dicționar, nu?' },
  { c: 'B', poza: 'arata', t: 'Da! Întâi ne amintim alfabetul limbii române. Are treizeci și una de litere, de la A până la Z.', s: { obiecte: alfabet() } },
  { c: 'B', poza: 'arata', t: 'Uită-te la literele colorate. Semnele de pe ele se numesc diacritice. Fiecare literă cu semn vine imediat după litera fără semn: după A vin Ă și Â, după I vine Î, după S vine Ș, iar după T vine Ț.', s: { obiecte: alfabet(true) } },
  { c: 'B', q: { text: 'Ce literă vine imediat după S?', rostit: null, var: ['Ș', 'T', 'R'], corect: 'Ș', bine: 'Bravo! După S vine Ș, apoi T.', rau: 'După S vine Ș, litera cu virgulă dedesubt. Abia apoi vine T.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să ordonăm cuvintele, ne uităm întâi la prima literă. Lămâie, ardei, varză: primele litere sunt L, A și V. Ordinea este: ardei, lămâie, varză.', s: { obiecte: sir([['w1', 'ardei', 'A', '🫑'], ['w2', 'lămâie', 'L', '🍋'], ['w3', 'varză', 'V', '🥬']], { lum: ['w1', 'w2', 'w3'] }) } },
  { c: 'B', poza: 'arata', t: 'Dacă prima literă este aceeași, ne uităm la a doua. Cal, cuib, ceas: a doua literă este A, U și E. Ordinea este: cal, ceas, cuib.', s: { obiecte: sir([['w1', 'cal', 'c a', '🐴'], ['w2', 'ceas', 'c e', '⏰'], ['w3', 'cuib', 'c u', '🪺']], { lum: ['w1', 'w2', 'w3'] }) } },
  { c: 'B', poza: 'arata', t: 'Și dacă și a doua literă este aceeași? Mergem la a treia! Carte, casă, cană: a treia literă este R, S și N. Ordinea este: cană, carte, casă.', s: { obiecte: sir([['w1', 'cană', 'c a n', '☕'], ['w2', 'carte', 'c a r', '📕'], ['w3', 'casă', 'c a s', '🏠']], { lum: ['w1', 'w2', 'w3'] }) } },
  { c: 'B', q: { text: 'Care cuvânt este primul în ordine alfabetică: pară, pană, pasăre?', rostit: null, var: ['pană', 'pară', 'pasăre'], corect: 'pană', bine: 'Corect! Toate încep cu P și A. A treia literă este N, R și S. Litera N vine prima, deci pană.', rau: 'Toate încep cu P și A, așa că ne uităm la a treia literă: N, R, S. Litera N vine prima, deci pană.' }, s: { obiecte: [{ k: 'leg', e: '🪶🍐🐦', x: 312, y: 170, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Literele cu semne au și ele locul lor. Sac, șarpe, tată, țară. S vine înaintea lui Ș, iar T vine înaintea lui Ț. Deci ordinea este chiar aceasta.', s: { obiecte: sir([['w1', 'sac', 'S'], ['w2', 'șarpe', 'Ș'], ['w3', 'tată', 'T'], ['w4', 'țară', 'Ț']], { lum: ['w2', 'w4'] }) } },
  { c: 'B', q: { text: 'Care cuvânt este primul în ordine alfabetică: șoarece sau soare?', rostit: null, var: ['soare', 'șoarece'], corect: 'soare', bine: 'Bravo! Soare începe cu S, iar șoarece cu Ș. Litera S vine înaintea lui Ș.', rau: 'Soare începe cu S, iar șoarece începe cu Ș. Litera S vine înaintea lui Ș, deci soare este primul.' }, s: { obiecte: [{ k: 'leg', e: '☀️🐭', x: 312, y: 170, m: 100 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Ordonăm numele a patru colegi: Ștefan, Sara, Tudor, Sorin.', s: { obiecte: sir([['st', 'Ștefan', 'Ș'], ['sa', 'Sara', 'S a'], ['tu', 'Tudor', 'T'], ['so', 'Sorin', 'S o']]) } },
  { c: 'C', poza: 'gandeste', t: 'Încerc: Sara, Ștefan, Sorin, Tudor?', s: { obiecte: sir([['sa', 'Sara', 'S a'], ['st', 'Ștefan', 'Ș'], ['so', 'Sorin', 'S o'], ['tu', 'Tudor', 'T']]) } },
  { c: 'B', poza: 'arata', t: 'Aproape! Ș este altă literă și vine după S. Întâi punem numele cu S, Sara și Sorin, iar la a doua literă A vine înaintea lui O. Apoi vine Ștefan și, la sfârșit, Tudor.', s: { obiecte: sir([['sa', 'Sara', 'S a'], ['so', 'Sorin', 'S o'], ['st', 'Ștefan', 'Ș'], ['tu', 'Tudor', 'T']], { lum: ['sa', 'so', 'st', 'tu'] }) } },
  { c: 'B', q: { text: 'Care cuvânt este ultimul în ordine alfabetică: inel, înger, iarnă?', rostit: null, var: ['înger', 'inel', 'iarnă'], corect: 'înger', bine: 'Corect! Înger începe cu Î, care vine după I. Ordinea este: iarnă, inel, înger.', rau: 'Iarnă și inel încep cu I, iar înger începe cu Î, care vine după I. Deci înger este ultimul.' }, s: { obiecte: [{ k: 'leg', e: '💍👼❄️', x: 312, y: 170, m: 90 }] } },
  { c: 'B', q: { text: 'Care cuvânt este primul în ordine alfabetică: brânză, brad, broască?', rostit: null, var: ['brad', 'brânză', 'broască'], corect: 'brad', bine: 'Bravo! Toate încep cu B și R. A treia literă este A, Â și O. Litera A vine prima, deci brad.', rau: 'Toate încep cu B și R, așa că ne uităm la a treia literă: A, Â, O. Litera A vine prima, deci brad.' }, s: { obiecte: [{ k: 'leg', e: '🧀🌲🐸', x: 312, y: 170, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Când literele sunt la fel, merg mai departe, literă cu literă!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: A, Ă și Â sunt litere diferite. Mare, mărar, mâner: toate încep cu M, iar a doua literă este A, Ă și Â, chiar în această ordine.', s: { obiecte: sir([['w1', 'mare', 'm a', '🌊'], ['w2', 'mărar', 'm ă', '🌿'], ['w3', 'mâner', 'm â', '🚪']], { lum: ['w1', 'w2', 'w3'] }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un cuvânt scurt care se află la începutul altuia. Cer și cerc. După cer nu mai urmează nicio literă, deci cer vine primul.', s: { obiecte: [{ k: 'c1', w: 'cer', box: true, bg: VERDE, m: 34, x: 200, y: 200, l: '1' }, { k: 'c2', w: 'cerc', box: true, m: 34, x: 424, y: 200, l: '2' }] } },
  { c: 'B', q: { text: 'Care cuvânt este primul în ordine alfabetică: pomi sau pom?', rostit: null, var: ['pom', 'pomi'], corect: 'pom', bine: 'Corect! Pom se află la începutul lui pomi și se termină mai repede, deci vine primul.', rau: 'Pom și pomi au aceleași prime litere. Pom se termină mai repede, deci vine primul.' }, s: { obiecte: [{ k: 'c1', e: '🌳', x: 200, y: 180, m: 100 }, { k: 'c2', e: '🌳🌳', x: 424, y: 180, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu contează cât de lung este cuvântul și nici litera mare. Elefant vine înaintea lui urs, chiar dacă e mai lung. Iar Bogdan vine înaintea lui casă: B mare tot B este.', s: { obiecte: [{ k: 'c1', w: 'elefant', box: true, bg: VERDE, m: 28, x: 180, y: 130, l: '1' }, { k: 'c2', w: 'urs', box: true, m: 28, x: 444, y: 130, l: '2' }, { k: 'c3', w: 'Bogdan', box: true, bg: VERDE, m: 28, x: 180, y: 280, l: '1' }, { k: 'c4', w: 'casă', box: true, m: 28, x: 444, y: 280, l: '2' }] } },
  { c: 'B', q: { text: 'Care cuvânt este ultimul în ordine alfabetică: țânțar, tobă, șoim?', rostit: null, var: ['țânțar', 'tobă', 'șoim'], corect: 'țânțar', bine: 'Bravo! Ordinea este: șoim, tobă, țânțar. Ș vine înaintea lui T, iar Ț vine după T.', rau: 'Ș vine înaintea lui T, iar Ț vine după T. Ordinea este: șoim, tobă, țânțar. Deci țânțar este ultimul.' }, s: { obiecte: [{ k: 'leg', e: '🦟🥁🦅', x: 312, y: 170, m: 90 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La ce ne folosește? În dicționar, cuvintele sunt în ordine alfabetică. Cuvântul vultur nu îl cauți la început, ci spre sfârșit, la litera V.', s: { obiecte: [{ k: 'dic', e: '📖', x: 200, y: 170, m: 120, l: 'dicționarul' }, { k: 'v', w: 'V', box: true, bg: GALBEN, m: 50, x: 424, y: 150, lumina: true }, { k: 'vw', w: 'vultur', box: true, m: 28, x: 424, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Ordinea alfabetică o găsim și în catalog, la bibliotecă sau în agenda telefonului. Hai să facem lista pentru excursie: Matei, Alexia, Mara, Bogdan, Andrei.', s: { obiecte: lista(['mt', 'al', 'mr', 'bo', 'an']) } },
  { c: 'B', q: { text: 'Cine este al doilea pe listă, în ordine alfabetică?', rostit: null, var: ['Andrei', 'Alexia', 'Bogdan'], corect: 'Andrei', bine: 'Corect! Alexia și Andrei încep cu A. A doua literă este L și N, deci Alexia e prima, iar Andrei al doilea.', rau: 'Alexia și Andrei încep cu A. A doua literă: L vine înaintea lui N. Deci Alexia e prima, iar Andrei al doilea.' } },
  { c: 'B', poza: 'arata', t: 'Lista corectă: Alexia, Andrei, Bogdan, Mara, Matei. La Mara și Matei am mers până la a treia literă: R vine înaintea lui T.', s: { obiecte: lista(['al', 'an', 'bo', 'mr', 'mt'], true, ['mr', 'mt']) } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot face orice listă în ordine alfabetică!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum punem cuvintele în ordine alfabetică.', s: { obiecte: [], card: { titlu: '⭐ Ordinea alfabetică', randuri: ['Alfabetul limbii române are treizeci și una de litere.', 'Ă și Â vin după A, Î după I, Ș după S, Ț după T.', 'Ne uităm la prima literă. Dacă e aceeași, la a doua, apoi la a treia.', 'Cuvântul scurt de la începutul altuia vine primul: cer, cerc.', 'Așa sunt așezate cuvintele în dicționar și numele în catalog.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Compară prima literă. Dacă e aceeași, compară a doua, apoi a treia.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care cuvânt este primul în ordine alfabetică?', 'albină', ['vapor', 'măr']),
    b('Ce literă vine imediat după T?', 'Ț', ['U', 'S'], 'Literele cu semne vin imediat după litera fără semn.'),
    b('Care cuvânt este ultimul în ordine alfabetică?', 'zmeu', ['iepure', 'gâscă'], 'Litera Z este ultima din alfabet.'),
    // mediu
    e('Care cuvânt este primul în ordine alfabetică?', 'masă', ['mătură', 'mâner'], 'A vine înaintea lui Ă, iar Ă vine înaintea lui Â.'),
    e('Care cuvânt este primul în ordine alfabetică?', 'sobă', ['soră', 'școală'], 'Ș vine după S. La sobă și soră, ne uităm la a treia literă.'),
    e('Care cuvânt este ultimul în ordine alfabetică?', 'înot', ['iarbă', 'inimă'], 'Î vine după I.'),
    // de gândire
    e('Care cuvânt este primul în ordine alfabetică?', 'urs', ['ursuleț', 'urzică'], 'Cuvântul scurt aflat la începutul altuia vine primul.'),
    e('Dana, Corina, Dan, Cosmin: cine este al treilea în ordine alfabetică?', 'Dan', ['Dana', 'Cosmin'], 'Ordonează toate numele, apoi numără. Dan se află la începutul lui Dana.'),
  ];
}
