// Comunicare în limba română, clasa a II-a (varianta Completă): grupurile de litere ce, ci, ge, gi, che, chi, ghe, ghi
// – de ce: literele c și g au sunet tare înainte de a, o, u, ă, â și sunet moale înainte de e, i; litera h ține sunetul
// tare înainte de e și i; h nu are sunet al lui (ghem: patru litere, trei sunete); grupul stă în aceeași silabă
// (chi-ta-ră, u-re-che, ghi-o-cel); un cuvânt poate avea două grupuri (ghiveci, chiciură); capcane: h pus degeaba
// (casă, nu chasă), h care schimbă cuvântul (ghem, gem), cuvintele care se schimbă la plural (fag, fagi; nuc, nuci;
// ureche, urechi), ce, ci înainte de a, o (ceas, ciorap); aplicăm: completăm un bilet, cu sfatul detectivului.
// Profesor: Bipo.
import { FINAL, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-grupurile-de-litere-complet', baza: 'cl2-grupurile-de-litere', titlu: 'Grupurile de litere: moale sau tare?', icon: '🔤', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-grupurile-de-litere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
// cele opt grupuri: sus cele moi (galben), jos cele tari (verde)
const MOI = randCuv([['ce', 'ce'], ['ci', 'ci'], ['ge', 'ge'], ['gi', 'gi']], 110, { bg: GALBEN, m: 40 });
const TARI = randCuv([['che', 'che'], ['chi', 'chi'], ['ghe', 'ghe'], ['ghi', 'ghi']], 260, { bg: VERDE, m: 40 });
const TABEL = [...MOI, ...TARI, { k: 'eM', w: 'sunet moale', m: 22, c: GALBEN, x: 312, y: 50 }, { k: 'eT', w: 'sunet tare, cu h', m: 22, c: VERDE, x: 312, y: 200 }];
// două coloane de cuvinte: tare în stânga, moale în dreapta
const coloane = (lit, tari, moi) => [
  { k: 'ht', w: `${lit} tare`, m: 24, c: VERDE, x: 170, y: 40 },
  { k: 'hm', w: `${lit} moale`, m: 24, c: GALBEN, x: 454, y: 40 },
  ...tari.map((w, i) => ({ k: `t${i}`, w, box: true, bg: VERDE, m: 28, x: 170, y: 110 + i * 80 })),
  ...moi.map((w, i) => ({ k: `m${i}`, w, box: true, bg: GALBEN, m: 28, x: 454, y: 110 + i * 80 })),
];
// o pereche de cuvinte, cu săgeată între ele
const pereche = (k, a, b, y, alt = {}) => [
  { k: `${k}a`, w: a, box: true, m: 30, x: 170, y, ...alt },
  { k: `${k}s`, w: '➜', m: 34, x: 312, y },
  { k: `${k}b`, w: b, box: true, m: 30, x: 454, y, ...alt },
];
const cuvant = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 110 }, { k: 'qw', w, box: true, m: 36, x: 312, y: 260 }];
// biletul Anei, cu goluri, apoi completat
const BILET = [
  { k: 'b0', w: 'Dragă bunico,', m: 24, c: GALBEN, x: 312, y: 50 },
  { k: 'b1', w: 'Pe lacul din parc e __ață groasă.', box: true, m: 22, x: 312, y: 120 },
  { k: 'b2', w: 'Am primit un __ozdan nou, albastru.', box: true, m: 22, x: 312, y: 190 },
  { k: 'b3', w: 'Te aștept la vară, să culegem __reșe!', box: true, m: 22, x: 312, y: 260 },
  { k: 'b4', w: 'Ana', m: 24, c: GALBEN, x: 480, y: 330 },
];
const BILET_GATA = cu(cu(cu(BILET, 'b1', { w: 'Pe lacul din parc e gheață groasă.', bg: VERDE }), 'b2', { w: 'Am primit un ghiozdan nou, albastru.', bg: VERDE }), 'b3', { w: 'Te aștept la vară, să culegem cireșe!', bg: VERDE });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne facem detectivi ai sunetelor. Recapitulăm cele opt grupuri de litere și aflăm de ce și unde punem litera h.' },
  { c: 'C', poza: 'gandeste', t: 'Știu: ce, ci, ge, gi au sunet moale, iar che, chi, ghe, ghi au sunet tare!', s: { obiecte: TABEL } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Dar un detectiv vrea să afle și de ce. Hai să ascultăm literele c și g în cuvinte diferite.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Litera c are două sunete. În casă, cocoș și cuib, sunetul este tare. În cer și cireașă, sunetul este moale. Literele e și i, puse după c, îl înmoaie.', s: { obiecte: coloane('c', ['casă', 'cocoș', 'cuib'], ['cer', 'cireașă']) } },
  { c: 'B', poza: 'arata', t: 'La fel se întâmplă cu litera g. În gâscă, gol și gură, sunetul este tare. În ger și girafă, sunetul este moale.', s: { obiecte: coloane('g', ['gâscă', 'gol', 'gură'], ['ger', 'girafă']) } },
  { c: 'B', poza: 'arata', t: 'Și dacă vrem sunet tare chiar înainte de e și i? Atunci punem litera h la mijloc. Ea ține sunetul tare: cheie, chitară, ghem, ghindă.', s: { obiecte: coloane('cu h:', ['cheie', 'chitară'], ['ghem', 'ghindă']).map((o) => (o.k === 'hm' ? { ...o, w: 'g tare, cu h', c: VERDE } : o.k === 'ht' ? { ...o, w: 'c tare, cu h' } : { ...o, bg: VERDE })) } },
  { c: 'B', q: { text: 'Înaintea căror litere punem h, ca să păstrăm sunetul tare?', rostit: null, var: ['e și i', 'a și o', 'u și ă'], corect: 'e și i', bine: 'Bravo! Numai e și i înmoaie sunetul. De aceea, numai înaintea lor avem nevoie de h.', rau: 'Înainte de a, o, u, sunetul e tare oricum. Numai e și i îl înmoaie, deci înaintea lor punem h.' } },
  { c: 'B', poza: 'arata', t: 'Litera h nu se aude. Ghem are patru litere: g, h, e, m. Dar auzim doar trei sunete, pentru că h doar ține sunetul tare.', s: { obiecte: [{ k: 'qe', e: '🧶', x: 312, y: 90, m: 90 }, ...randCuv([['l1', 'g'], ['l2', 'h'], ['l3', 'e'], ['l4', 'm']], 250, { m: 44, bg: ALBASTRU }).map((o) => (o.k === 'l2' ? { ...o, bg: '#e2e8f0', c: '#94a3b8', l: 'nu se aude' } : o))] } },
  { c: 'B', q: { text: 'Câte sunete auzim în cuvântul „ghem”?', rostit: 'Câte sunete auzim în cuvântul ghem?', var: ['trei', 'patru', 'cinci'], corect: 'trei', bine: 'Corect! Patru litere, dar trei sunete, pentru că h nu se aude.', rau: 'Ghem are patru litere, dar litera h nu se aude. Auzim trei sunete.' } },
  { c: 'B', poza: 'arata', t: 'Când despărțim în silabe, grupul stă mereu în aceeași silabă: chi-ta-ră, u-re-che, ghi-o-cel. Nu despărțim niciodată litera h de litera dinaintea ei.', s: { obiecte: [{ k: 's1', w: 'chi-ta-ră', box: true, bg: VERDE, m: 36, x: 312, y: 80 }, { k: 's2', w: 'u-re-che', box: true, bg: VERDE, m: 36, x: 312, y: 190 }, { k: 's3', w: 'ghi-o-cel', box: true, bg: VERDE, m: 36, x: 312, y: 300 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Îți arăt un desen, iar tu îmi spui cu ce grup se scrie. Primul: gheață.', s: { obiecte: cuvant('🧊', '__ață') } },
  { c: 'C', poza: 'gandeste', t: 'Gheață... se scrie cu ge!' },
  { c: 'B', poza: 'arata', t: 'Ascultă din nou: gheață. Sunetul este tare, ca în ghem. Fără h am citi geață. Deci scriem cu ghe: gheață.', s: { obiecte: [{ k: 'qe', e: '🧊', x: 312, y: 90, m: 90 }, { k: 'qw', w: 'gheață', box: true, bg: VERDE, m: 36, x: 200, y: 250 }, { k: 'qx', w: 'geață', box: true, bg: ROSU, m: 36, x: 424, y: 250, tai: true }] } },
  { c: 'B', q: { text: '🪴 Cuvântul „ghiveci” are două grupuri de litere. Care sunt?', rostit: 'Cuvântul ghiveci are două grupuri de litere. Care sunt?', var: ['ghi și ci', 'gi și chi', 'ghi și chi'], corect: 'ghi și ci', bine: 'Bravo, detectivule! Ghi la început, cu sunet tare, și ci la sfârșit, cu sunet moale.', rau: 'Ascultă: ghi-ve-ci. La început sunetul e tare, deci ghi. La sfârșit e moale, deci ci.' }, s: { obiecte: cuvant('🪴', 'ghiveci') } },
  { c: 'B', q: { text: '👁️ Ce grup lipsește? o__', rostit: 'Ce grup de litere lipsește din cuvântul ochi?', var: ['chi', 'ci', 'che'], corect: 'chi', bine: 'Corect! Ochi are sunet tare, deci se scrie cu chi.', rau: 'Ascultă: ochi. Sunetul e tare, ca în chitară, deci scriem chi, cu h.' }, s: { obiecte: cuvant('👁️', 'o__') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: h pus degeaba. Înainte de a, o, u, sunetul este tare oricum. Scriem casă, nu chasă. Scriem gură, nu ghură.', s: { obiecte: [...pereche('p1', 'casă', 'chasă', 130, { bg: VERDE }), ...pereche('p2', 'gură', 'ghură', 260, { bg: VERDE })].map((o) => (o.k.endsWith('b') ? { ...o, bg: ROSU, tai: true } : o.k.endsWith('s') ? { ...o, w: '≠' } : o)) } },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', rostit: null, var: ['cocoș', 'chocoș', 'cochoș'], corect: 'cocoș', bine: 'Bravo! După c vine o, iar sunetul e tare fără ajutor. Litera h nu are ce căuta aici.', rau: 'După c vine litera o. Înainte de o sunetul e tare oricum, deci scriem cocoș, fără h.' }, s: { obiecte: [{ k: 'qe', e: '🐓', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: dacă uităm h, putem scrie alt cuvânt. Ghemul de lână se rostogolește. Gemul de căpșuni se mănâncă pe pâine. O singură literă schimbă înțelesul!', s: { obiecte: [{ k: 'g1', e: '🧶', x: 170, y: 110, m: 90 }, { k: 'g1w', w: 'ghem', box: true, bg: VERDE, m: 32, x: 170, y: 250 }, { k: 'g2', e: '🍓', x: 454, y: 110, m: 90 }, { k: 'g2w', w: 'gem', box: true, bg: GALBEN, m: 32, x: 454, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele care se schimbă când sunt mai multe. Un fag, doi fagi. Un nuc, doi nuci. Sunetul devine moale, deci nu scriem h. Dar o ureche, două urechi: sunetul rămâne tare, iar h rămâne.', s: { obiecte: [{ k: 'pe', e: '🌳👂', x: 312, y: 45, m: 50 }, ...pereche('p1', 'fag', 'fagi', 125, { bg: GALBEN }), ...pereche('p2', 'nuc', 'nuci', 215, { bg: GALBEN }), ...pereche('p3', 'ureche', 'urechi', 305, { bg: VERDE })] } },
  { c: 'B', q: { text: 'O mânecă, două …', rostit: 'O mânecă, două, cum? Alege cuvântul scris corect.', var: ['mâneci', 'mânechi', 'mânece'], corect: 'mâneci', bine: 'Bravo! Mâneci, cu ci: sunetul devine moale, deci fără h.', rau: 'Ascultă: mâneci. Sunetul este moale, deci scriem ci, fără h.' }, s: { obiecte: [{ k: 'qe', e: '👕', x: 312, y: 110, m: 100 }, { k: 'qw', w: 'O mânecă, două …', box: true, m: 32, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: uneori, după grup vine a sau o. În ceas, ciorap și geantă, sunetul este tot moale. Literele e și i sunt acolo ca să înmoaie sunetul.', s: { obiecte: [{ k: 'qe', e: '⏰🧦👜', x: 312, y: 90, m: 70 }, ...randCuv([['c1', 'ceas'], ['c2', 'ciorap'], ['c3', 'geantă']], 250, { bg: GALBEN, m: 32 })] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată sfatul detectivului. Spune cuvântul rar. Ascultă sunetul de după c sau g. Dacă e tare și urmează e sau i, pune h. Dacă e moale, nu pune h.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 80, m: 80 }, { k: 'f1', w: 'Spun cuvântul rar.', box: true, bg: ALBASTRU, m: 24, x: 312, y: 180 }, { k: 'f2', w: 'Tare, înainte de e sau i: pun h.', box: true, bg: VERDE, m: 24, x: 312, y: 250 }, { k: 'f3', w: 'Moale: fără h.', box: true, bg: GALBEN, m: 24, x: 312, y: 320 }] } },
  { c: 'B', poza: 'arata', t: 'Acum aplicăm sfatul. Ana i-a scris bunicii un bilet, dar a lăsat trei goluri. Hai să le completăm!', s: { obiecte: BILET } },
  { c: 'C', poza: 'gandeste', t: 'În primul gol pun ghe: gheață, cu sunet tare.', s: { obiecte: cu(BILET, 'b1', { w: 'Pe lacul din parc e gheață groasă.', bg: VERDE }) } },
  { c: 'B', q: { text: 'Ce grup pui în „__ozdan”?', rostit: 'Ce grup de litere pui în cuvântul ghiozdan?', var: ['ghi', 'gi', 'ghe'], corect: 'ghi', bine: 'Bravo! Ghiozdan are sunet tare, iar după el urmează i, deci ghi.', rau: 'Ascultă: ghiozdan. Sunetul e tare și urmează i, deci punem h: ghi.' }, s: { obiecte: cu(cu(BILET, 'b1', { w: 'Pe lacul din parc e gheață groasă.', bg: VERDE }), 'b2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce grup pui în „__reșe”?', rostit: 'Ce grup de litere pui în cuvântul cireșe?', var: ['ci', 'chi', 'ce'], corect: 'ci', bine: 'Corect! Cireșe are sunet moale, deci ci, fără h.', rau: 'Ascultă: cireșe. Sunetul este moale, deci scriem ci, fără h.' }, s: { obiecte: cu(cu(cu(BILET, 'b1', { w: 'Pe lacul din parc e gheață groasă.', bg: VERDE }), 'b2', { w: 'Am primit un ghiozdan nou, albastru.', bg: VERDE }), 'b3', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum biletul este scris corect, iar bunica îl citește fără greutate.', s: { obiecte: BILET_GATA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele opt grupuri și treaba literei h.', s: { obiecte: [], card: { titlu: '⭐ Grupurile de litere', randuri: ['Moale: ce, ci, ge, gi. Cer, cireașă, ger, girafă.', 'Tare, cu h: che, chi, ghe, ghi. Cheie, chitară, ghem, ghindă.', 'Punem h doar înainte de e și i. Scriem casă, nu chasă.', 'Litera h nu se aude, doar ține sunetul tare.', 'Grupul stă în aceeași silabă: u-re-che, ghi-o-cel.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar. Sunet moale: ce, ci, ge, gi. Sunet tare: che, chi, ghe, ghi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('👓 Ce grup lipsește? o__lari', 'Ce grup de litere lipsește din cuvântul ochelari?', 'che', ['ce', 'chi']),
    b('🍄 Ce grup lipsește? __upercă', 'Ce grup de litere lipsește din cuvântul ciupercă?', 'ci', ['chi', 'ce']),
    b('Care cuvânt este scris corect?', null, 'gură', ['ghură', 'giură'], 'Înainte de u, sunetul e tare fără h.'),
    // mediu
    e('Câte litere are cuvântul „cheie”?', 'Câte litere are cuvântul cheie?', 'cinci', ['patru', 'șase'], 'Numără fiecare literă, și pe h, chiar dacă nu se aude.'),
    e('O vacă, două …', 'O vacă, două, cum? Alege cuvântul scris corect.', 'vaci', ['vachi', 'vace'], 'Sunetul devine moale, deci scriem ci, fără h.'),
    e('Care este despărțirea corectă în silabe a cuvântului „ghiocel”?', 'Care este despărțirea corectă în silabe a cuvântului ghiocel?', 'ghi-o-cel', ['g-hi-o-cel', 'gh-io-cel'], 'Grupul de litere stă mereu în aceeași silabă.'),
    // de gândire
    e('Dacă scoți litera h din „ghem”, ce cuvânt obții?', 'Dacă scoți litera h din cuvântul ghem, ce cuvânt obții?', 'gem', ['hem', 'gheme'], 'Fără h, sunetul devine moale și se schimbă cuvântul.'),
    e('Care cuvânt are două grupuri de litere?', null, 'chiciură', ['cireașă', 'ghem'], 'Caută un grup tare și unul moale în același cuvânt.'),
  ];
}
