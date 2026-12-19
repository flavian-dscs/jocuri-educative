// Comunicare în limba română, clasa a II-a (varianta Completă): scrierea cu cratimă a formelor într-un, într-o, dintr-un,
// dintr-o – cum se nasc (în / din + un / o, apare r), cratima (liniuța de unire), î de la începutul cuvântului; alegem
// un sau o (proba: un copac, o casă) și în sau din (unde este / de unde vine); capcane: forme lipite sau despărțite,
// cuvintele care încep cu o (un ou, o oală), litera mare la început de propoziție, frații printr-un, printr-o;
// aplicăm: corectăm un text despre o excursie. Varianta De bază: cl2-intr-un-dintr-un. Texte originale. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-intr-un-dintr-un-complet', baza: 'cl2-intr-un-dintr-un', titlu: 'Într-un, într-o, dintr-un, dintr-o', icon: '🧺', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-intr-un-dintr-un'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Un sau o? În sau din?', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const card = (k, w, x, y, m = 26, alt = {}) => ({ k, w, box: true, m, x, y, ...alt });
const emo = (k, e, x = 312, y = 80, m = 70) => ({ k, e, x, y, m });

// „în + un ➜ într-un”: două cuvinte mici care se lipesc
const lipire = (k, a, b, rez, y, alt = {}) => [
  card(`${k}a`, `${a} + ${b}`, 200, y, 30),
  { k: `${k}s`, w: '➜', m: 32, x: 332, y },
  card(`${k}r`, rez, 450, y, 32, { bg: GALBEN, ...alt }),
];
const PATRU = [...lipire('l1', 'în', 'un', 'într-un', 60), ...lipire('l2', 'în', 'o', 'într-o', 140), ...lipire('l3', 'din', 'un', 'dintr-un', 220), ...lipire('l4', 'din', 'o', 'dintr-o', 300)];
const ARATA4 = [card('a1', 'într-un', 160, 140, 34, { bg: GALBEN }), card('a2', 'într-o', 464, 140, 34, { bg: GALBEN }), card('a3', 'dintr-un', 160, 260, 34, { bg: ALBASTRU }), card('a4', 'dintr-o', 464, 260, 34, { bg: ALBASTRU })];
const doua = (e, a, b, alta = {}, altb = {}) => [emo('pe', e, 312, 75, 70), card('pw', a, 312, 195, 28, alta), card('pw2', b, 312, 290, 28, altb)];
const PROBA = [
  card('u1', 'un copac', 170, 70, 26), { k: 'us', w: '➜', m: 28, x: 312, y: 70 }, card('u2', 'într-un copac', 455, 70, 26, { bg: GALBEN }),
  card('o1', 'o casă', 170, 150, 26), { k: 'os', w: '➜', m: 28, x: 312, y: 150 }, card('o2', 'într-o casă', 455, 150, 26, { bg: GALBEN }),
  card('i1', 'Unde este? ➜ în', 170, 270, 24, { bg: VERDE }), card('i2', 'De unde vine? ➜ din', 455, 270, 24, { bg: ALBASTRU }),
];
// textul cu greșeli și varianta corectată
const rand = (k, w, y, alt = {}) => ({ k, w, m: 20, c: '#fff', x: 312, y, ...alt });
const TEXT = [
  { k: 'tt', w: 'Excursia', m: 28, c: GALBEN, x: 312, y: 40 },
  rand('r0', 'Într-o dimineață, clasa noastră a plecat la munte.', 115),
  rand('r1', 'Am dormit întro cabană de lemn.', 180),
  rand('r2', 'Dintrun brad a sărit o veveriță.', 245),
  rand('r3', 'Am băut apă rece dintr-un izvor.', 310),
];
const OK = { c: '#86efac' };
const T1 = cu(TEXT, 'r1', { w: 'Am dormit într-o cabană de lemn.', ...OK });
const T2 = cu(T1, 'r2', { w: 'Dintr-un brad a sărit o veveriță.', ...OK });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm pe larg cu patru cuvinte mici: într-un, într-o, dintr-un și dintr-o. Aflăm cum se nasc, cum le scriem și cum îl alegem pe cel potrivit.', s: { obiecte: ARATA4 } },
  { c: 'C', poza: 'gandeste', t: 'Le spun des, dar nu știu cum se scriu.' },
  { c: 'B', poza: 'arata', t: 'Ascultă: Cățelul doarme într-un coș. Spunem într-un dintr-o suflare, ca pe un singur cuvânt. Dar el este făcut, de fapt, din două cuvinte mici.', s: { obiecte: [emo('pe', '🐶🧺', 312, 110, 90), card('pw', 'Cățelul doarme într-un coș.', 312, 270, 28)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul: în și un. Când le lipim, apare litera r, ca să le rostim mai ușor. Între ele punem o liniuță mică: într-un.', s: { obiecte: lipire('l1', 'în', 'un', 'într-un', 160, { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Liniuța aceasta se numește cratimă. Ea unește două cuvinte pe care le rostim împreună. Ai mai întâlnit-o la s-a și s-au.', s: { obiecte: [{ k: 'cr', w: '-', m: 110, c: GALBEN, x: 312, y: 110, l: 'cratima' }, card('c1', 's-a', 180, 280, 34), card('c2', 'într-un', 312, 280, 34, { bg: GALBEN }), card('c3', 's-au', 444, 280, 34)] } },
  { c: 'B', poza: 'arata', t: 'La fel se lipesc și celelalte. În și o fac într-o. Din și un fac dintr-un. Din și o fac dintr-o.', s: { obiecte: PATRU } },
  { c: 'C', poza: 'gandeste', t: 'Deci toate patru au litera r și cratima!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și încă ceva: într-un și într-o încep cu î din i, pentru că sunetul î stă la începutul cuvântului.', s: { obiecte: [card('ii', 'Î î', 312, 100, 60, { bg: GALBEN }), card('a1', 'într-un', 200, 260, 34), card('a2', 'într-o', 424, 260, 34)] } },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', rostit: null, var: ['întrun', 'într un', 'într-un'], corect: 'într-un', bine: 'Bravo! Într-un: lipit, cu î la început și cu cratimă între r și un.', rau: 'Se scrie într-un: cu î la început, apoi cratima, între r și un. Nici lipit, nici despărțit.' }, s: { obiecte: [emo('pe', '✏️', 312, 160, 120)] } },

  // Un sau o? În sau din?
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum alegem între un și o? Facem proba: spunem cuvântul care urmează cu un sau cu o. Un copac, deci într-un copac. O casă, deci într-o casă.', s: { obiecte: PROBA.filter((o) => !['i1', 'i2'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Acum alegem între în și din. În arată unde se află ceva: copilul stă într-o barcă. Din arată de unde vine sau de unde iese: copilul coboară dintr-o barcă.', s: { obiecte: doua('🧒⛵', 'Copilul stă într-o barcă.', 'Copilul coboară dintr-o barcă.', { bg: VERDE }, { bg: ALBASTRU }) } },
  { c: 'B', poza: 'arata', t: 'Deci ne punem două întrebări. Prima: spunem un sau o? A doua: unde este sau de unde vine?', s: { obiecte: PROBA } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: Ursul doarme într-o bârlog.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Facem proba: spunem un bârlog, nu o bârlog. Deci ursul doarme într-un bârlog.', s: { obiecte: [emo('pe', '🐻💤', 312, 80, 70), card('pw', 'Ursul doarme într-o bârlog.', 312, 195, 28, { bg: ROSU, tai: true }), card('pw2', 'Ursul doarme într-un bârlog.', 312, 290, 28, { bg: VERDE })] } },
  { c: 'B', q: { text: 'Albina a ieșit … stup.', rostit: 'Ce cuvânt lipsește: albina a ieșit, ceva, stup?', var: ['într-un', 'dintr-un', 'dintr-o'], corect: 'dintr-un', bine: 'Bravo! Spunem un stup. Albina iese de acolo, deci din. Împreună: dintr-un stup.', rau: 'Spunem un stup, iar albina iese din el. Deci scriem: dintr-un stup.' }, s: { obiecte: [emo('pe', '🐝', 312, 100, 90), card('pw', 'Albina a ieșit … stup.', 312, 260, 30)] } },
  { c: 'B', q: { text: 'Bunica pune florile … vază.', rostit: 'Ce cuvânt lipsește: bunica pune florile, ceva, vază?', var: ['într-o', 'dintr-o', 'într-un'], corect: 'într-o', bine: 'Corect! Spunem o vază, iar florile stau în ea. Deci: într-o vază.', rau: 'Spunem o vază, nu un vază. Florile stau înăuntru, deci în. Împreună: într-o vază.' }, s: { obiecte: [emo('pe', '👵💐', 312, 100, 90), card('pw', 'Bunica pune florile … vază.', 312, 260, 30)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cratima uitată sau pusă greșit. Nu scriem lipit, nici despărțit, nici cu cratima în alt loc. Doar așa: într-un.', s: { obiecte: [card('g1', 'întrun', 140, 120, 30, { bg: ROSU, tai: true }), card('g2', 'într un', 312, 120, 30, { bg: ROSU, tai: true }), card('g3', 'în tr-un', 484, 120, 30, { bg: ROSU, tai: true }), card('g4', 'într-un', 312, 270, 40, { bg: VERDE })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvintele care încep cu sunetul o. Spunem un ou, nu o ou. Deci puiul a ieșit dintr-un ou. Dar spunem o oală, deci supa fierbe într-o oală.', s: { obiecte: [emo('pe', '🐣🍲', 312, 70, 64), card('g1', 'dintr-o ou', 160, 180, 28, { bg: ROSU, tai: true }), card('g2', 'dintr-un ou', 464, 180, 28, { bg: VERDE }), card('g3', 'într-o oală', 312, 290, 28, { bg: VERDE })] } },
  { c: 'B', q: { text: 'Tata a scos apă … fântână.', rostit: 'Ce cuvânt lipsește: tata a scos apă, ceva, fântână?', var: ['dintr-o', 'dintr-un', 'într-o'], corect: 'dintr-o', bine: 'Bravo! Spunem o fântână, iar apa iese de acolo. Deci: dintr-o fântână.', rau: 'Spunem o fântână. Apa vine de acolo, deci din. Împreună: dintr-o fântână.' }, s: { obiecte: [emo('pe', '👨🪣', 312, 100, 90), card('pw', 'Tata a scos apă … fântână.', 312, 260, 30)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: litera mare. La începutul propoziției scriem cu literă mare: Într-o zi a nins mult. Dintr-un păr a căzut o pară.', s: { obiecte: doua('❄️🍐', 'Într-o zi a nins mult.', 'Dintr-un păr a căzut o pară.', { bg: GALBEN }, { bg: GALBEN }) } },
  { c: 'B', q: { text: 'Cum începe corect propoziția? … seară am privit stelele.', rostit: 'Cum începe corect propoziția: ceva, seară am privit stelele? Alege varianta scrisă corect.', var: ['într-o seară', 'Într-o seară', 'Întro seară'], corect: 'Într-o seară', bine: 'Perfect! La început de propoziție, literă mare. Apoi cratima și o, pentru că spunem o seară.', rau: 'Propoziția începe cu literă mare: Într-o seară. Și nu uităm cratima.' }, s: { obiecte: [emo('pe', '🌙⭐', 312, 100, 90), card('pw', '… seară am privit stelele.', 312, 260, 30)] } },
  { c: 'B', poza: 'bucuros', t: 'Și o surpriză: cuvintele noastre mai au doi frați. Prin și un fac printr-un. Prin și o fac printr-o. Vântul intră printr-o fereastră deschisă.', s: { obiecte: [...lipire('l1', 'prin', 'un', 'printr-un', 70), ...lipire('l2', 'prin', 'o', 'printr-o', 160), card('pw', 'Vântul intră printr-o fereastră deschisă.', 312, 290, 24)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum fii detectiv! Ioana a scris despre excursia clasei. În text sunt două greșeli cu cuvintele noastre. Citește fiecare rând.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Cum scriem corect în al doilea rând? Am dormit … cabană de lemn.', rostit: 'Cum scriem corect în al doilea rând: am dormit, ceva, cabană de lemn?', var: ['într-o', 'întro', 'într-un'], corect: 'într-o', bine: 'Bravo! Spunem o cabană, deci într-o, cu cratimă.', rau: 'Spunem o cabană, deci într-o. Ioana a uitat cratima.' }, s: { obiecte: cu(TEXT, 'r1', { lumina: true, c: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Am corectat: Am dormit într-o cabană de lemn. Și al treilea rând are o greșeală. Spunem un brad, iar veverița sare din el.', s: { obiecte: cu(T1, 'r2', { lumina: true, c: GALBEN }) } },
  { c: 'B', q: { text: 'Cum scriem începutul celui de-al treilea rând?', rostit: null, var: ['Dintr-un brad', 'dintr-un brad', 'Dintr-o brad'], corect: 'Dintr-un brad', bine: 'Perfect! Literă mare la început, cratimă și un, pentru că spunem un brad.', rau: 'Propoziția începe cu literă mare. Spunem un brad, deci: Dintr-un brad, cu cratimă.' } },
  { c: 'B', poza: 'bucuros', t: 'Gata, textul este corect! Primul și ultimul rând erau corecte de la început: într-o dimineață și dintr-un izvor.', s: { obiecte: cu(T2, ['r0', 'r3'], OK) } },
  { c: 'C', poza: 'bucuros', t: 'Un brad, dintr-un brad. O cabană, într-o cabană!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum se scriu cuvintele mici, lipite.', s: { obiecte: [], card: { titlu: '⭐ Într-un, într-o, dintr-un, dintr-o', randuri: ['În și un: într-un. În și o: într-o.', 'Din și un: dintr-un. Din și o: dintr-o.', 'Le scriem mereu cu cratimă, liniuța de unire.', 'Proba: spunem un copac sau o casă?', 'În: unde este. Din: de unde vine sau iese.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul care urmează cu un sau cu o. Scriem mereu cu cratimă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care cuvânt este scris corect?', null, 'dintr-un', ['dintrun', 'din tr-un'], 'Din și un se lipesc cu cratimă: dintr-un.'),
    b('Copiii se joacă … parc.', 'Ce cuvânt lipsește: copiii se joacă, ceva, parc?', 'într-un', ['într-o', 'dintr-o'], 'Spunem un parc, iar copiii sunt în el.'),
    b('Am luat o bomboană … pungă.', 'Ce cuvânt lipsește: am luat o bomboană, ceva, pungă?', 'dintr-o', ['dintr-un', 'într-un'], 'Spunem o pungă, iar bomboana iese din ea.'),
    // mediu
    e('Puiul de rață a ieșit … ou.', 'Ce cuvânt lipsește: puiul de rață a ieșit, ceva, ou?', 'dintr-un', ['dintr-o', 'într-o'], 'Spunem un ou, nu o ou. Puiul iese din el.'),
    e('Supa fierbe … oală.', 'Ce cuvânt lipsește: supa fierbe, ceva, oală?', 'într-o', ['într-un', 'dintr-o'], 'Spunem o oală, iar supa este în ea.'),
    e('Cum începe corect propoziția? … cuib a zburat o vrabie.', 'Cum începe corect propoziția: ceva, cuib a zburat o vrabie? Alege varianta scrisă corect.', 'Dintr-un', ['dintr-un', 'Dintrun'], 'La început de propoziție, literă mare. Și nu uităm cratima.'),
    // de gândire
    e('Pisica a sărit … geam deschis.', 'Ce cuvânt lipsește: pisica a sărit, ceva, geam deschis?', 'printr-un', ['printr-o', 'dintr-o'], 'Prin și un fac printr-un. Spunem un geam.'),
    e('Ana a luat o carte … dulap și a pus-o … cutie. Ce scriem, în ordine?', 'Ana a luat o carte, ceva, dulap și a pus-o, ceva, cutie. Ce scriem, în ordine?', 'dintr-un, într-o', ['într-un, dintr-o', 'dintr-o, într-un'], 'Un dulap: cartea iese din el. O cutie: cartea intră în ea.'),
  ];
}
