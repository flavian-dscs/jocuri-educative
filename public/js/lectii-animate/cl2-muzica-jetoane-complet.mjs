// Muzică și mișcare, clasa a II-a (varianta Completă): Sunet lung și sunete scurte pe jetoane, pe larg: durata sunetului,
// bătaia egală ca măsură, jetonul ta (un sunet pe o bătaie) și ti-ti (două sunete pe o bătaie, fiecare cât o jumătate),
// citim de la stânga la dreapta, sunete și bătăi (nu e același număr), dictarea de ritm, capcanele (ti-ti bătut rar devine
// ta, ta; același cuvânt rostit repede sau rar; lung nu înseamnă tare), jocul fructelor și numărătoarea populară
// „Melc, melc, codobelc”. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-jetoane-complet', baza: 'cl2-muzica-jetoane', titlu: 'Ritmul pe jetoane: ta și ti-ti', icon: '🎴', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-lung-scurt-jetoane'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// Jetoanele: 'ta' = o linie lungă, 'ti' = două linii scurte, 'gol' = loc încă necompletat.
const JET = { ta: { w: '━━━━', bg: '#bfdbfe', l: 'ta' }, ti: { w: '━━  ━━', bg: '#fde68a', l: 'ti-ti' }, gol: { w: '?', bg: '#f1f5f9', l: '' } };
const jet = (k, tip, x, y, l) => ({ k, ...JET[tip], box: true, m: 30, x, y, ...(l !== undefined ? { l } : {}) });
// Un șir de jetoane așezate la distanțe egale; `etichete` înlocuiesc citirea de sub jeton.
const sir = (tipuri, y = 170, etichete = [], pref = 'j') => tipuri.map((t, i) => jet(`${pref}${i}`, t, Math.round((624 * (i + 1)) / (tipuri.length + 1)), y, etichete[i]));
// Bătăile egale, numerotate, sub jetoane.
const BATAI = (y = 300, n = 4) => Array.from({ length: n }, (_, i) => ({ k: `b${i}`, w: String(i + 1), l: '👣', m: 26, c: '#fde68a', x: Math.round((624 * (i + 1)) / (n + 1)), y }));
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi lucrăm pe larg cu jetoanele de ritm. Aflăm cât ține un sunet, cum îl scriem pe jeton și cum citim și scriem ritmuri.', s: { obiecte: rand([['i1', '🎴', 'jetoane'], ['i2', '👏', 'palme'], ['i3', '👣', 'pași']], 170, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Un sunet poate să țină mai mult sau mai puțin?' },
  { c: 'B', poza: 'arata', t: 'Da! Trenul fluieră: tuuu! Sunetul ține mult, e lung. Cineva bate la ușă: cioc! Sunetul ține puțin, e scurt. Cât ține un sunet se numește durata sunetului.', s: { obiecte: [...rand([['tren', '🚂', 'tuuu: lung'], ['usa', '🚪', 'cioc: scurt']], 130, { m: 90 }), cart('dur', 'DURATA = cât ține sunetul', 312, 300, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Sirena ambulanței ține mult. Sunetul ei este...', var: ['lung', 'scurt'], corect: 'lung', bine: 'Corect! Un sunet care ține mult are o durată lungă.', rau: 'Sirena ține mult, deci sunetul ei este lung. Bătaia în ușă, cioc, e scurtă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să măsurăm durata, avem nevoie de o bătaie egală. E ca tic-tacul ceasului sau ca pașii tăi când mergi liniștit: unu, doi, trei, patru.', s: { obiecte: [{ k: 'ceas', e: '⏰', m: 90, x: 312, y: 120 }, ...BATAI(280)] } },
  { c: 'B', poza: 'arata', t: 'Jetonul cu o linie lungă se citește ta. Pe el cântăm un singur sunet, care ține o bătaie întreagă. Un pas, un sunet.', s: { obiecte: [jet('a', 'ta', 312, 150, 'ta: un sunet, o bătaie'), { k: 'p1', e: '👣', m: 60, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Jetonul cu două linii scurte se citește ti-ti. Are două sunete scurte, care încap amândouă într-o singură bătaie. Un pas, două sunete repezi.', s: { obiecte: [jet('a', 'ta', 200, 150, 'ta'), jet('b', 'ti', 424, 150, 'ti-ti'), { k: 'p1', e: '👣', m: 60, x: 200, y: 290, l: 'un pas' }, { k: 'p2', e: '👣', m: 60, x: 424, y: 290, l: 'tot un pas' }] } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la un măr tăiat în două. Două jumătăți fac cât un măr întreg. La fel, fiecare ti ține o jumătate de bătaie, iar împreună țin cât un ta.', s: { obiecte: [cart('m1', '½ măr + ½ măr = 1 măr', 312, 110, '#bbf7d0', 26), cart('m2', 'ti + ti = ta', 312, 210, '#fde68a', 30), { k: 'mar', e: '🍎', m: 60, x: 312, y: 320 }] } },
  { c: 'B', q: { text: 'Câte sunete are jetonul ti-ti?', var: ['două', 'unul', 'patru'], corect: 'două', bine: 'Corect! Două sunete scurte, dar o singură bătaie.', rau: 'Ti-ti are două sunete scurte. Amândouă încap într-o singură bătaie.' }, s: { obiecte: [jet('b', 'ti', 312, 170, '?')] } },
  { c: 'B', poza: 'arata', t: 'Citim jetoanele de la stânga la dreapta, ca rândurile din carte. Batem din palme pe fiecare sunet: o dată pe ta, de două ori pe ti-ti.', s: { obiecte: [...sir(['ta', 'ta', 'ti', 'ta'], 150, ['👏', '👏', '👏👏', '👏']), { k: 'sag', w: 'de la stânga la dreapta ➜', m: 24, c: '#fde68a', x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Ta, ta, ti-ti, ta. De câte ori batem din palme?', var: ['de cinci ori', 'de patru ori', 'de trei ori'], corect: 'de cinci ori', bine: 'Bravo! O dată, o dată, de două ori și încă o dată: cinci în total.', rau: 'Batem din palme pe fiecare sunet. Ti-ti are două sunete, deci: o dată, o dată, de două ori, o dată. Cinci în total.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citești tu. Pe tablă sunt patru jetoane. Citește-le cu voce tare și bate din palme.', s: { obiecte: sir(['ti', 'ta', 'ti', 'ta'], 150, ['?', '?', '?', '?']) } },
  { c: 'C', poza: 'gandeste', t: 'Ti-ti, ta, ti-ti, ta! Am bătut din palme de șase ori, deci ritmul are șase bătăi.' },
  { c: 'B', poza: 'arata', t: 'Ai citit și ai bătut perfect! Dar ai numărat sunetele, nu bătăile. Sunt șase sunete, dar doar patru bătăi, câte una pentru fiecare jeton.', s: { obiecte: [...sir(['ti', 'ta', 'ti', 'ta'], 110), ...BATAI(220)], creta: ['sunete: 2 + 1 + 2 + 1 = 6', 'bătăi: 4 jetoane = 4 bătăi'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Acum invers: eu spun, tu scrii cu jetoane. Asta se numește dictare de ritm. Ascultă: bum, bum, bu-bu, bum!', s: { obiecte: [{ k: 'toba', e: '🥁', m: 80, x: 312, y: 90 }, ...sir(['gol', 'gol', 'gol', 'gol'], 240)], creta: [] } },
  { c: 'B', q: { text: 'Ce jetoane scriem pentru: bum, bum, bu-bu, bum?', var: ['ta, ta, ti-ti, ta', 'ti-ti, ta, ta, ta', 'ta, ta, ta, ta'], corect: 'ta, ta, ti-ti, ta', bine: 'Bravo! Bum e un sunet pe o bătaie, deci ta. Bu-bu sunt două sunete repezi, deci ti-ti.', rau: 'Fiecare bum ține o bătaie: ta. Bu-bu are două sunete repezi pe o bătaie: ti-ti. Deci ta, ta, ti-ti, ta.' } },
  { c: 'B', poza: 'bucuros', t: 'Exact așa arată pe tablă. Ai scris prima ta dictare de ritm!', s: { obiecte: [{ k: 'toba', e: '🥁', m: 80, x: 312, y: 90 }, ...sir(['ta', 'ta', 'ti', 'ta'], 240, ['bum', 'bum', 'bu-bu', 'bum'])] } },
  { c: 'B', q: { text: 'Ce jetoane are versul „Bum, bum, toba bate!”?', rostit: 'Ce jetoane are versul: bum, bum, toba bate?', var: ['ta, ta, ti-ti, ti-ti', 'ti-ti, ti-ti, ta, ta', 'ta, ti-ti, ta, ti-ti'], corect: 'ta, ta, ti-ti, ti-ti', bine: 'Corect! Bum, bum țin câte o bătaie, iar to-ba și ba-te se spun repede, câte două silabe pe o bătaie.', rau: 'Bum, bum țin câte o bătaie: ta, ta. To-ba și ba-te au câte două silabe repezi: ti-ti, ti-ti.' }, s: { obiecte: [cart('vers', 'Bum, bum, to-ba ba-te!', 312, 90, '#fde68a', 28), ...sir(['gol', 'gol', 'gol', 'gol'], 240)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: încurcăm sunetele cu bătăile. Ca să afli câte bătăi are un ritm, numără jetoanele. Ca să afli câte sunete are, numără de câte ori bați din palme.', s: { obiecte: [cart('c1', 'Bătăi: numărăm jetoanele', 312, 130, '#bfdbfe', 26), cart('c2', 'Sunete: numărăm bătăile din palme 👏', 312, 240, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: batem ti-ti prea rar. Dacă pui câte o bătaie pe fiecare ti, ai cântat de fapt ta, ta. Ritmul se lungește și nu mai încape.', s: { obiecte: [jet('a', 'ti', 160, 170, 'ti-ti: o bătaie'), { k: 'ne', w: '≠', m: 50, c: '#fca5a5', x: 290, y: 170 }, jet('b', 'ta', 400, 170, 'ta'), jet('c', 'ta', 520, 170, 'ta')] } },
  { c: 'B', q: { text: 'Bați ti-ti rar, câte o bătaie pe fiecare sunet. Ce ai cântat, de fapt?', var: ['ta, ta', 'ti-ti', 'o pauză'], corect: 'ta, ta', bine: 'Corect! Două sunete, fiecare pe câte o bătaie, înseamnă ta, ta. Ti-ti se cântă repede, pe o singură bătaie.', rau: 'Ti-ti are ambele sunete pe o singură bătaie. Dacă le întinzi pe două bătăi, ai cântat ta, ta.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: același cuvânt poate avea ritmuri diferite. Ma-ma, spus repede, dintr-o suflare, e ti-ti. Spus rar, silabă cu silabă, e ta, ta. De aceea, întâi rostim și batem, apoi alegem jetoanele.', s: { obiecte: [{ k: 'r1', w: 'ma-ma, repede:', m: 24, c: '#fde68a', x: 160, y: 120 }, jet('a', 'ti', 420, 120, 'ma-ma'), { k: 'r2', w: 'ma… ma, rar:', m: 24, c: '#fde68a', x: 160, y: 270 }, jet('b', 'ta', 380, 270, 'ma'), jet('c', 'ta', 500, 270, 'ma')] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: linia lungă nu înseamnă sunet tare. Jetonul arată doar cât ține sunetul. Poți cânta un ta foarte încet și un ti-ti foarte tare.', s: { obiecte: [cart('c1', 'lung ≠ tare', 200, 170, '#bfdbfe', 32), cart('c2', 'scurt ≠ încet', 430, 170, '#fde68a', 32)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Jocul fructelor! Un fruct cu o silabă, ca măr, merge pe ta. Un fruct cu două silabe spuse repede, ca pa-ră sau ki-wi, merge pe ti-ti.', s: { obiecte: rand([['f1', '🍎', 'măr: ta'], ['f2', '🍐', 'pa-ră: ti-ti'], ['f3', '🥝', 'ki-wi: ti-ti']], 170, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'La piață strigăm ritmat: Măr, măr, pa-ră, măr! Pe jetoane scriem: ta, ta, ti-ti, ta.', s: { obiecte: [...rand([['f1', '🍎', ''], ['f4', '🍎', ''], ['f2', '🍐', ''], ['f5', '🍎', '']], 100, { m: 60 }), ...sir(['ta', 'ta', 'ti', 'ta'], 250, ['măr', 'măr', 'pa-ră', 'măr'])] } },
  { c: 'B', q: { text: 'Cum scriem: pa-ră, măr, ki-wi, măr?', var: ['ti-ti, ta, ti-ti, ta', 'ta, ti-ti, ta, ti-ti', 'ta, ta, ta, ta'], corect: 'ti-ti, ta, ti-ti, ta', bine: 'Bravo! Pa-ră și ki-wi au câte două silabe repezi, iar măr ține o bătaie.', rau: 'Pa-ră și ki-wi se spun repede, două silabe pe o bătaie: ti-ti. Măr e un singur sunet: ta.' }, s: { obiecte: [...rand([['f2', '🍐', ''], ['f1', '🍎', ''], ['f3', '🥝', ''], ['f4', '🍎', '']], 100, { m: 60 }), ...sir(['gol', 'gol', 'gol', 'gol'], 250)] } },
  { c: 'B', poza: 'arata', t: 'Numărătoarea populară Melc, melc, co-do-belc are același ritm ca strigătul de la piață: ta, ta, ti-ti, ta. Rostește-o, bate din palme și fă câte un pas pe fiecare jeton.', s: { obiecte: [{ k: 'melc', e: '🐌', m: 80, x: 312, y: 90 }, ...sir(['ta', 'ta', 'ti', 'ta'], 250, ['Melc,', 'melc,', 'co-do', 'belc!'])] } },
  { c: 'B', poza: 'arata', t: 'Acasă, încearcă și cu numele din familie. Un nume scurt, ca Dan, e ta. Un nume ca A-na, spus repede, e ti-ti.', s: { obiecte: rand([['n1', '👦', 'Dan: ta'], ['n2', '👧', 'A-na: ti-ti']], 170, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'A-na, Dan, A-na, Dan! Ti-ti, ta, ti-ti, ta. Am scris ritmul numelor!', s: { obiecte: sir(['ti', 'ta', 'ti', 'ta'], 170, ['A-na', 'Dan', 'A-na', 'Dan']) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem ritmul cu jetoane.', s: { obiecte: [], card: { titlu: '⭐ Ta și ti-ti pe jetoane', randuri: ['Durata: cât ține un sunet', 'Ta: o linie lungă, un sunet pe o bătaie', 'Ti-ti: două linii scurte, două sunete pe o bătaie', 'Câte jetoane, atâtea bătăi', 'Citim de la stânga la dreapta'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Jetonul ta are un sunet pe o bătaie. Jetonul ti-ti are două sunete repezi pe o singură bătaie. Bătăile le numărăm după jetoane.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cât ține un sunet se numește...', null, 'durata', ['melodia', 'tăria'], 'Un sunet poate fi lung sau scurt: asta e durata lui.'),
    b('Jetonul cu o linie lungă are...', null, 'un sunet', ['două sunete', 'niciun sunet']),
    b('Jetoanele le citim...', null, 'de la stânga la dreapta', ['de la dreapta la stânga', 'de jos în sus'], 'Citim ca în carte.'),
    // mediu
    e('Câte bătăi au jetoanele ti-ti, ta, ti-ti?', null, 'trei', ['cinci', 'două']),
    e('De câte ori bați din palme pe ti-ti, ti-ti, ta?', null, 'de cinci ori', ['de trei ori', 'de patru ori'], 'Bați din palme pe fiecare sunet: ti-ti are două, ta are unul.'),
    e('Cum scriem „Pa-ră, pa-ră, măr, măr”?', 'Cum scriem cu jetoane: pa-ră, pa-ră, măr, măr?', 'ti-ti, ti-ti, ta, ta', ['ta, ta, ti-ti, ti-ti', 'ta, ta, ta, ta']),
    // de gândire
    e('Bați ti-ti rar, câte o bătaie pe fiecare sunet. Ai cântat...', null, 'ta, ta', ['ti-ti', 'o pauză'], 'Ti-ti are ambele sunete pe o singură bătaie.'),
    e('Un ritm are 4 jetoane și 6 sunete. Câte jetoane ti-ti are?', 'Un ritm are patru jetoane și șase sunete. Câte jetoane ti-ti are?', 'două', ['trei', 'patru'], 'Încearcă: fiecare ti-ti aduce două sunete, fiecare ta aduce unul.'),
  ];
}
