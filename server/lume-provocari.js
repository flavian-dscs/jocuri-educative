'use strict';
// Lumea Cuburilor: 📜 provocările de construcție (60, pe 6 insule) și 🗝️ comoara zilei.
// Copilul alege o provocare; pe insulă se marchează un loc de construit (serverul ține minte unde era pământul în
// fiecare coloană), iar copilul construiește acolo cum vrea. Serverul verifică regulile pe insula salvată
// (public/js/lume-reguli.mjs: câte cuburi, înălțime, arie, perimetru, fracții colorate, oglindă…), deci nu e un
// singur răspuns bun: orice construcție care respectă regulile e bună. Fiecare provocare are și un exemplu (planul
// desenat, pe care copiii mici îl pot umple cub cu cub), iar unele au a doua stea: ⭐ „Cu mai puține cuburi”.
// Recompensa vine o singură dată pe provocare (cuburi și câțiva bănuți 💰, singura monedă), fără noroc.
// Premiile în cuburi cresc spre provocările grele (Flavian, 29.12.2026: „Da, mărim”): cine face o insulă în ordine are,
// la fiecare provocare, cuburile anume cerute de exemplul ei (iarba, pământul, piatra, nisipul, apa și pătrățelele „#” vin
// de pe insulă). Verificat în test/lume-provocari.test.js, pornind de la cuburile unui copil nou (START din server/lume.js).
const R = require('../public/js/lume-reguli.mjs');

const INSULE = [
  { id: 'numaram', icon: '🔢', nume: 'Numărăm', clasa: 'CP–II', culoare: '#fde68a' },
  { id: 'forme', icon: '🔷', nume: 'Forme și simetrie', clasa: 'CP–III', culoare: '#bfdbfe' },
  { id: 'arii', icon: '📐', nume: 'Arii și perimetre', clasa: 'III–IV', culoare: '#bbf7d0' },
  { id: 'fractii', icon: '🍕', nume: 'Fracții colorate', clasa: 'II–IV', culoare: '#fecaca' },
  { id: 'romania', icon: '🏰', nume: 'România în cuburi', clasa: 'I–IV', culoare: '#e9d5ff' },
  { id: 'animale', icon: '🐾', nume: 'Case pentru animale', clasa: 'CP–III', culoare: '#fed7aa' },
];

// prescurtări pentru reguli
const nr = (n, o) => ({ tip: 'numar', ...(typeof n === 'number' ? { n } : n), ...o });
const inalt = (n) => ({ tip: 'inaltime', ...(typeof n === 'number' ? { n } : n) });
const arie = (n) => ({ tip: 'arie', n });
const perim = (n) => ({ tip: 'perimetru', n });
const forma = (f, o) => ({ tip: 'forma', f, ...o });
const dim = (a, b) => ({ tip: 'dim', a, b });
const fr = (cub, a, b) => ({ tip: 'fractie', cub, a, b });
const oglinda = { tip: 'simetrie' };
const plat = inalt(1);
const ROSU = 12;
const GALBEN = 13;
const ALBASTRU = 14;
const APA = 10;
const turn = (n, rand = '#') => Array.from({ length: n }, () => [rand]);
const perete2 = (rand) => [[rand], [rand]];
const copie = (straturi) => ({ tip: 'copie', orice: true, celule: R.dinStraturi(straturi).map(([x, y, z, v]) => [x, y, z, v]) });

// id, insula, icon, titlu, clasa, text, reguli, ex (exemplul, pe straturi), premiu; opțional: stea (cel mult atâtea
// cuburi pentru a doua stea) + stea_ex (o soluție cu atâtea cuburi, doar pentru teste), animale, muzeu, fantoma
const PROVOCARI = [
  // ---------- 🔢 Numărăm ----------
  { id: 'turn', insula: 'numaram', icon: '🗼', titlu: 'Turnul de 5', clasa: 'CP', text: 'Pune 5 cuburi unul peste altul. Numără-le cu voce tare: 1, 2, 3, 4, 5!',
    reguli: [nr(5), inalt(5), arie(1)], ex: turn(5), premiu: { cuburi: { 20: 4, 7: 3 }, bani: 1 } },
  { id: 'gradina', insula: 'numaram', icon: '🌸', titlu: 'Grădina cu 4 flori', clasa: 'CP', text: 'Plantează 4 flori pe un rând. Florile se pun pe pământ sau pe iarbă.',
    reguli: [nr(4, { cub: 20 }), nr(4), forma('linie')], ex: [['FFFF']], premiu: { cuburi: { 7: 3 }, bani: 1 }, animale: ['purcel'] },
  { id: 'scara', insula: 'numaram', icon: '🪜', titlu: 'Scara 1, 2, 3, 4', clasa: 'CP–I', text: 'Fă o scară: o treaptă de 1 cub, apoi de 2, de 3 și de 4. Fiecare treaptă e cu un cub mai înaltă!',
    reguli: [{ tip: 'trepte', pas: 1, n: 4 }], ex: [['####'], [' ###'], ['  ##'], ['   #']], premiu: { cuburi: { 18: 2, 7: 4 }, bani: 1 } },
  { id: 'turn10', insula: 'numaram', icon: '🔟', titlu: 'Turnul de 10', clasa: 'I', text: 'Un turn de 10 cuburi: câte degete ai la mâini. Când ai 10 cuburi, ai o zece!',
    reguli: [nr(10), inalt(10), arie(1)], ex: turn(10), premiu: { cuburi: { 7: 8 }, bani: 1 } },
  { id: 'turnuri', insula: 'numaram', icon: '🏙️', titlu: '3 turnuri de câte 4', clasa: 'I', text: 'Construiește 3 turnuri, fiecare înalt de 4 cuburi, cu loc liber între ele. Câte cuburi ai pus în total?',
    reguli: [{ tip: 'bucati', n: 3, fiecare: [inalt(4), arie(1)] }], ex: turn(4, '#.#.#'), premiu: { cuburi: { 8: 6 }, bani: 2 } },
  { id: 'randuri', insula: 'numaram', icon: '🖐️', titlu: 'Trei rânduri de câte 5', clasa: 'I', text: 'Fă pe jos 3 rânduri, fiecare cu 5 cuburi, cu loc liber între ele. 5 + 5 + 5 = ?',
    reguli: [{ tip: 'bucati', n: 3, fiecare: [nr(5), forma('linie'), plat] }], ex: [['#####', '', '#####', '', '#####']], premiu: { cuburi: { 12: 3, 13: 3, 14: 3 }, bani: 2 } },
  { id: 'zeci', insula: 'numaram', icon: '🔢', titlu: 'Numărul 13 din cuburi', clasa: 'I–II', text: 'O zece și 3 unități: fă un turn de 10 cuburi și, separat de el, 3 cuburi singure.',
    reguli: [{ tip: 'bucati', marimi: [10, 1, 1, 1] }], ex: [['#.#', '', '#.#'], ...turn(9)], premiu: { cuburi: { 7: 6 }, bani: 2 } },
  { id: 'grupe', insula: 'numaram', icon: '✖️', titlu: 'De 4 ori câte 2', clasa: 'II', text: 'Fă 4 grupe de câte 2 cuburi, cu loc liber între ele. 4 × 2 = ?',
    reguli: [{ tip: 'bucati', n: 4, fiecare: [nr(2)] }], ex: [['##.##', '', '##.##']], premiu: { cuburi: { 12: 2, 14: 2, 8: 6 }, bani: 2 } },
  { id: 'scara2', insula: 'numaram', icon: '🪜', titlu: 'Scara din 2 în 2', clasa: 'II', text: 'Fă o scară cu trepte de 2, de 4 și de 6 cuburi. Numără din 2 în 2!',
    reguli: [{ tip: 'trepte', pas: 2, n: 3 }], ex: [['###'], ['###'], [' ##'], [' ##'], ['  #'], ['  #']], premiu: { cuburi: { 14: 4, 7: 6 }, bani: 2 } },
  { id: 'piramida', insula: 'numaram', icon: '🔺', titlu: 'Piramida 9, 4, 1', clasa: 'II', text: 'Jos un pătrat de 3 pe 3, peste el unul de 2 pe 2, iar sus un singur cub. Câte cuburi are piramida?',
    reguli: [{ tip: 'pe_straturi', n: [9, 4, 1] }, forma('patrat', { y: 0 }), forma('patrat', { y: 1 })], ex: [['###', '###', '###'], ['##', '##'], ['#']], premiu: { cuburi: { 15: 1, 8: 6, 7: 6 }, bani: 2 } },

  // ---------- 🔷 Forme și simetrie ----------
  { id: 'patrat', insula: 'forme', icon: '🟩', titlu: 'Pătratul', clasa: 'CP', text: 'Fă pe jos un pătrat cu latura de 3 cuburi. Mijlocul rămâne gol. Câte cuburi ai folosit?',
    reguli: [forma('contur-patrat'), dim(3, 3), plat], ex: [['###', '#.#', '###']], premiu: { cuburi: { 20: 4, 7: 4 }, bani: 1 } },
  { id: 'litera-h', insula: 'forme', icon: '🔠', titlu: 'Litera H', clasa: 'CP–I', text: 'Construiește litera H în picioare, ca pe plan: doi stâlpi și o bară la mijloc.',
    reguli: [copie([['#.#'], ['###'], ['#.#']])], ex: [['#.#'], ['###'], ['#.#']], premiu: { cuburi: { 13: 3, 7: 4 }, bani: 1 } },
  { id: 'dreptunghi', insula: 'forme', icon: '▭', titlu: 'Dreptunghiul de 2 pe 4', clasa: 'I', text: 'Fă pe jos un dreptunghi plin, de 2 cuburi pe 4 cuburi.',
    reguli: [forma('dreptunghi'), dim(2, 4), plat], ex: [['####', '####']], premiu: { cuburi: { 12: 3, 13: 3 }, bani: 1 } },
  { id: 'plus', insula: 'forme', icon: '➕', titlu: 'Semnul plus', clasa: 'I', text: 'Fă pe jos semnul plus din 5 cuburi, ca pe plan.',
    reguli: [copie([['.#.', '###', '.#.']])], ex: [['.#.', '###', '.#.']], premiu: { cuburi: { 14: 2, 8: 4 }, bani: 1 } },
  { id: 'rama', insula: 'forme', icon: '🖼️', titlu: 'Rama de 4 pe 3', clasa: 'II', text: 'O ramă e un dreptunghi cu mijlocul gol. Fă una pe jos, de 4 pe 3 cuburi.',
    reguli: [forma('contur'), dim(4, 3), plat], ex: [['####', '#..#', '####']], premiu: { cuburi: { 9: 3, 7: 4 }, bani: 1 } },
  { id: 'cub', insula: 'forme', icon: '🧊', titlu: 'Cubul de 2 pe 2 pe 2', clasa: 'II', text: 'Fă un cub mare din cuburi mici: 2 în față, 2 în lateral, 2 în sus. De câte cuburi mici ai nevoie?',
    reguli: [forma('plin'), dim(2, 2), inalt(2)], ex: [['##', '##'], ['##', '##']], premiu: { cuburi: { 8: 6 }, bani: 2 } },
  { id: 'triunghi', insula: 'forme', icon: '🔺', titlu: 'Triunghiul în oglindă', clasa: 'II', text: 'Un perete în formă de triunghi: jos 5 cuburi, apoi 3, sus 1. Partea din stânga e ca partea din dreapta, în oglindă.',
    reguli: [{ tip: 'pe_straturi', n: [5, 3, 1] }, forma('linie'), oglinda], ex: [['#####'], [' ### '], ['  #  ']], premiu: { cuburi: { 13: 4, 12: 4 }, bani: 2 } },
  { id: 'fluture', insula: 'forme', icon: '🦋', titlu: 'Fluturele în oglindă', clasa: 'II', text: 'Fă un fluture în picioare: aripa din dreapta e la fel ca aripa din stânga, ca în oglindă. Folosește cel puțin 3 feluri de cuburi.',
    reguli: [oglinda, { tip: 'culori', min: 3 }, nr({ min: 9 })], ex: [[' GKG '], ['GRKRG'], [' RKR ']], premiu: { cuburi: { 12: 4, 13: 4, 7: 8 }, bani: 2 } },
  { id: 'zid-oglinda', insula: 'forme', icon: '🧱', titlu: 'Zidul în oglindă', clasa: 'III', text: 'Fă un perete plin, lung de 5 și înalt de 3, cu un model colorat care se vede la fel în oglindă.',
    reguli: [forma('perete'), arie(5), inalt(3), oglinda, { tip: 'culori', min: 2 }], ex: [['RSSSR'], ['SGGGS'], ['RSSSR']], premiu: { cuburi: { 14: 3, 7: 12, 9: 2 }, bani: 2 } },
  { id: 'casa-oglinda', insula: 'forme', icon: '🏡', titlu: 'Casa în oglindă', clasa: 'III', text: 'Construiește o căsuță cu o cameră, o intrare și acoperiș, la fel în stânga și în dreapta, ca în oglindă.',
    reguli: [oglinda, { tip: 'camera' }], ex: [['###', '#.#', '#.#'], ['###', '#.#', '###'], ['###', '###', '###']],
    stea: 12, stea_ex: [['###', '#.#', '#.#'], ['', '###']], premiu: { cuburi: { 19: 2, 9: 4, 8: 12 }, bani: 2 } },

  // ---------- 📐 Arii și perimetre ----------
  { id: 'arie9', insula: 'arii', icon: '🟩', titlu: 'Pătratul cu aria 9', clasa: 'III', text: 'Aria e numărul de pătrățele acoperite. Fă pe jos un pătrat plin cu aria 9. Cât e latura lui?',
    reguli: [forma('patrat'), arie(9), plat], ex: [['###', '###', '###']], premiu: { cuburi: { 7: 6, 20: 2 }, bani: 1 } },
  { id: 'perim8', insula: 'arii', icon: '🔲', titlu: 'Pătratul cu perimetrul 8', clasa: 'III', text: 'Perimetrul e ocolul formei: numără laturile de cub de pe margine. Fă pe jos un pătrat plin cu perimetrul 8.',
    reguli: [forma('patrat'), perim(8), plat], ex: [['##', '##']], premiu: { cuburi: { 7: 6 }, bani: 1 } },
  { id: 'gradina12', insula: 'arii', icon: '🌷', titlu: 'Grădina cu aria 12', clasa: 'III', text: 'Fă pe jos o grădină în formă de dreptunghi, cu aria 12. Sunt mai multe feluri: găsește unul!',
    reguli: [forma('dreptunghi'), arie(12), plat], ex: [['####', '####', '####']], premiu: { cuburi: { 20: 4, 8: 6 }, bani: 2 } },
  { id: 'tarc12', insula: 'arii', icon: '🐐', titlu: 'Țarcul cu perimetrul 12', clasa: 'III', text: 'Fă pe jos o formă dintr-o singură bucată, cu perimetrul 12. Sunt multe forme bune: încearcă!',
    reguli: [perim(12), { tip: 'bucati', n: 1 }, plat], ex: [['###', '###', '###']], stea: 5, stea_ex: [['#####']], premiu: { cuburi: { 5: 3, 7: 6 }, bani: 2 } },
  { id: 'perim10', insula: 'arii', icon: '📏', titlu: 'Dreptunghiul cu perimetrul 10', clasa: 'III', text: 'Fă pe jos un dreptunghi plin cu perimetrul 10.',
    reguli: [forma('dreptunghi'), perim(10), plat], ex: [['###', '###']], stea: 4, stea_ex: [['####']], premiu: { cuburi: { 8: 6 }, bani: 2 } },
  { id: 'podea', insula: 'arii', icon: '🟫', titlu: 'Podeaua de 3 pe 5', clasa: 'III', text: 'Acoperă o podea de 3 pe 5 cuburi. Câte cuburi îți trebuie? 3 × 5 = ?',
    reguli: [forma('dreptunghi'), dim(3, 5), plat], ex: [['#####', '#####', '#####']], premiu: { cuburi: { 7: 10 }, bani: 2 } },
  { id: 'doua-camere', insula: 'arii', icon: '🚪', titlu: 'Aceeași arie, alt perimetru', clasa: 'IV', text: 'Fă pe jos două camere separate, cu aceeași arie, dar cu perimetre diferite.',
    reguli: [{ tip: 'bucati', n: 2, la_fel: ['arie'], diferit: ['perimetru'] }, plat], ex: [['##.#', '##.#', '...#', '...#']], premiu: { cuburi: { 12: 3, 14: 3, 8: 6 }, bani: 2 } },
  { id: 'arie-max', insula: 'arii', icon: '🏆', titlu: 'Cea mai mare arie', clasa: 'IV', text: 'Dintre toate formele cu perimetrul 12, care are aria cea mai mare? Construiește-o pe jos!',
    reguli: [perim(12), arie(9), plat], ex: [['###', '###', '###']], premiu: { cuburi: { 13: 3, 7: 8 }, bani: 2 } },
  { id: 'arie-dubla', insula: 'arii', icon: '✌️', titlu: 'Aria de două ori mai mare', clasa: 'IV', text: 'Fă pe jos un dreptunghi cu aria 4 și, separat, unul cu aria de două ori mai mare.',
    reguli: [{ tip: 'bucati', marimi: [4, 8], fiecare: [forma('dreptunghi')] }, plat], ex: [['##.##', '##.##', '...##', '...##']], premiu: { cuburi: { 12: 3, 13: 3, 8: 8 }, bani: 2 } },
  { id: 'cutia12', insula: 'arii', icon: '📦', titlu: 'Cutia din 12 cuburi', clasa: 'IV', text: 'Fă o cutie plină, înaltă de 2 cuburi, din exact 12 cuburi. Cât e de lungă și cât e de lată?',
    reguli: [forma('plin'), nr(12), inalt(2)], ex: [['###', '###'], ['###', '###']], premiu: { cuburi: { 8: 10, 7: 8 }, bani: 2 } },

  // ---------- 🍕 Fracții colorate (pereți) ----------
  { id: 'turn-jumatate', insula: 'fractii', icon: '🗼', titlu: 'Turnul pe jumătate albastru', clasa: 'II', text: 'Fă un turn înalt de cel puțin 4 cuburi, cu jumătate din cuburi albastre.',
    reguli: [arie(1), inalt({ min: 4 }), fr(ALBASTRU, 1, 2)], ex: [['A'], ['A'], ['#'], ['#']], premiu: { cuburi: { 14: 3, 12: 3 }, bani: 1 } },
  { id: 'jumatate', insula: 'fractii', icon: '🟥', titlu: 'Jumătate roșie', clasa: 'II–III', text: 'Fă un perete plin și pune cuburi roșii pe jumătate din el.',
    reguli: [forma('perete'), fr(ROSU, 1, 2)], ex: [['RR#'], ['R##']], stea: 4, stea_ex: perete2('R#'), premiu: { cuburi: { 12: 4, 13: 2 }, bani: 1 } },
  { id: 'sfert', insula: 'fractii', icon: '🟨', titlu: 'Un sfert galben', clasa: 'III', text: 'Fă un perete plin și pune cuburi galbene pe un sfert din el.',
    reguli: [forma('perete'), fr(GALBEN, 1, 4)], ex: perete2('G###'), stea: 4, stea_ex: [['G#'], ['##']], premiu: { cuburi: { 13: 4, 14: 2 }, bani: 1 } },
  { id: 'treime', insula: 'fractii', icon: '🟦', titlu: 'O treime albastră', clasa: 'III', text: 'Fă un perete plin și pune cuburi albastre pe o treime din el.',
    reguli: [forma('perete'), fr(ALBASTRU, 1, 3)], ex: perete2('A##'), premiu: { cuburi: { 14: 4, 12: 3 }, bani: 1 } },
  { id: 'jumatate-sfert', insula: 'fractii', icon: '🍕', titlu: 'O jumătate roșie, un sfert galben', clasa: 'III', text: 'Un perete plin: o jumătate roșie, un sfert galben, iar restul din alt cub.',
    reguli: [forma('perete'), fr(ROSU, 1, 2), fr(GALBEN, 1, 4)], ex: perete2('RRG#'), stea: 4, stea_ex: [['RG'], ['R#']], premiu: { cuburi: { 12: 4, 13: 4, 14: 2 }, bani: 2 } },
  { id: 'treimi', insula: 'fractii', icon: '🎨', titlu: 'Trei treimi', clasa: 'III', text: 'Un perete plin cu o treime roșie, o treime galbenă și o treime albastră.',
    reguli: [forma('perete'), fr(ROSU, 1, 3), fr(GALBEN, 1, 3), fr(ALBASTRU, 1, 3)], ex: perete2('RGA'), premiu: { cuburi: { 12: 4, 13: 3, 14: 4 }, bani: 2 } },
  { id: 'sferturi', insula: 'fractii', icon: '🧩', titlu: 'Patru sferturi', clasa: 'IV', text: 'Un perete plin: un sfert roșu, un sfert galben, un sfert albastru, iar ultimul sfert din alt cub.',
    reguli: [forma('perete'), fr(ROSU, 1, 4), fr(GALBEN, 1, 4), fr(ALBASTRU, 1, 4)], ex: perete2('RGA#'), stea: 4, stea_ex: [['RG'], ['A#']], premiu: { cuburi: { 12: 4, 13: 4, 14: 3 }, bani: 2 } },
  { id: 'doua-treimi', insula: 'fractii', icon: '🌕', titlu: 'Două treimi galbene', clasa: 'IV', text: 'Fă un perete plin și pune cuburi galbene pe două treimi din el.',
    reguli: [forma('perete'), fr(GALBEN, 2, 3)], ex: perete2('GG#'), premiu: { cuburi: { 13: 4, 12: 6 }, bani: 2 } },
  { id: 'trei-sferturi', insula: 'fractii', icon: '🍰', titlu: 'Trei sferturi roșii', clasa: 'IV', text: 'Fă un perete plin și pune cuburi roșii pe trei sferturi din el.',
    reguli: [forma('perete'), fr(ROSU, 3, 4)], ex: perete2('RRR#'), stea: 4, stea_ex: [['RR'], ['R#']], premiu: { cuburi: { 12: 6, 13: 6 }, bani: 2 } },
  { id: 'cincime', insula: 'fractii', icon: '🖐️', titlu: 'Podeaua cu o cincime galbenă', clasa: 'IV', text: 'Fă pe jos un dreptunghi plin, cu o cincime din cuburi galbene.',
    reguli: [forma('dreptunghi'), plat, fr(GALBEN, 1, 5)], ex: [['G####', 'G####']], stea: 5, stea_ex: [['G####']], premiu: { cuburi: { 13: 6, 12: 6, 14: 6 }, bani: 2 } },

  // ---------- 🏰 România în cuburi ----------
  { id: 'steag', insula: 'romania', icon: '🇷🇴', titlu: 'Steagul României', clasa: 'I–II', text: 'Steagul are trei dungi egale: albastru, galben și roșu. Fă-l ca un perete, cu dungile în picioare.',
    reguli: [{ tip: 'dungi', culori: [ALBASTRU, GALBEN, ROSU] }], ex: perete2('AGR'), premiu: { cuburi: { 14: 3, 17: 2 }, bani: 2 } },
  { id: 'far', insula: 'romania', icon: '🏮', titlu: 'Farul de la Marea Neagră', clasa: 'I–II', text: 'Farul e un turn înalt, cu o lampă sus, care luminează noaptea pentru corăbii. Fă unul înalt de cel puțin 6 cuburi.',
    reguli: [inalt({ min: 6 }), { tip: 'varf', cub: 17 }], ex: [...turn(5), ['L']], premiu: { cuburi: { 17: 3, 7: 6 }, bani: 1 } },
  { id: 'pod', insula: 'romania', icon: '🌉', titlu: 'Podul cu doi stâlpi', clasa: 'II', text: 'Fă doi stâlpi și, peste ei, un pod lung. Pe sub pod trebuie să rămână loc de trecut: cel puțin 5 locuri.',
    reguli: [{ tip: 'pe_sub', min: 5 }, { tip: 'bucati', n: 1 }], ex: [['#     #'], ['#     #'], ['#######']], stea: 9, stea_ex: [['#     #'], ['#######']],
    premiu: { cuburi: { 7: 8, 5: 4 }, bani: 1 }, muzeu: { sala: 'arheologie', exponat: 'podul-lui-apolodor' } },
  { id: 'fantana', insula: 'romania', icon: '🪣', titlu: 'Fântâna cu cumpănă', clasa: 'II', text: 'Fă o fântână: apă la mijloc, cu cuburi de jur împrejur, și lângă ea un stâlp înalt de cel puțin 3 cuburi.',
    reguli: [{ tip: 'inconjurat', cub: APA }, inalt({ min: 3 })], ex: [['PPPT', 'PWP', 'PPP'], ['   T'], ['   T']], premiu: { cuburi: { 5: 6, 7: 4, 3: 4 }, bani: 2 },
    muzeu: { sala: 'satul', exponat: 'fantana-cu-cumpana' } },
  { id: 'poarta', insula: 'romania', icon: '🚧', titlu: 'Poarta de lemn', clasa: 'III', text: 'O poartă mare, ca în Maramureș: doi stâlpi înalți și o grindă sus, doar din lemn. Pe sub ea trece carul cu fân!',
    reguli: [{ tip: 'doar', cub: [5, 7] }, { tip: 'pe_sub', min: 2 }, inalt({ min: 4 }), { tip: 'bucati', n: 1 }], ex: [['T..T'], ['T..T'], ['T..T'], ['SSSS']],
    premiu: { cuburi: { 5: 6, 7: 6, 13: 2 }, bani: 2 }, muzeu: { sala: 'satul', exponat: 'poarta-maramureseana' } },
  { id: 'patul', insula: 'romania', icon: '🌽', titlu: 'Pătulul pe picioare', clasa: 'III', text: 'Pătulul ține porumbul sus, pe picioare, ca să nu ajungă șoarecii la el. Fă o podea ridicată pe stâlpi, cu cel puțin 4 locuri goale dedesubt.',
    reguli: [{ tip: 'pe_sub', min: 4 }, inalt({ min: 2 }), { tip: 'bucati', n: 1 }], ex: [['#.#', '...', '#.#'], ['###', '###', '###']],
    premiu: { cuburi: { 7: 8, 13: 2, 9: 4 }, bani: 2 }, muzeu: { sala: 'satul', exponat: 'patulul' } },
  { id: 'casa-taraneasca', insula: 'romania', icon: '🏠', titlu: 'Casa țărănească', clasa: 'III', text: 'Casa de la țară are pereți, o intrare, ferestre și acoperiș. Fă una cu o cameră și cel puțin o fereastră de sticlă.',
    reguli: [{ tip: 'camera' }, nr({ min: 1 }, { cub: 9 })], ex: [['###', '#.#', '#.#'], ['#K#', '#.#', '###'], ['###', '###', '###']],
    premiu: { cuburi: { 9: 4, 19: 1, 7: 10 }, bani: 2 }, muzeu: { sala: 'satul', exponat: 'casa-taraneasca' } },
  { id: 'moara', insula: 'romania', icon: '🌊', titlu: 'Moara de apă', clasa: 'III', text: 'Moara stă lângă un pârâu. Fă o căsuță cu o cameră și, lângă ea, cel puțin 3 cuburi de apă.',
    reguli: [{ tip: 'camera' }, nr({ min: 3 }, { cub: APA })], ex: [['###W', '#.#W', '#.#W'], ['###', '#.#', '###'], ['###', '###', '###']],
    premiu: { cuburi: { 5: 6, 7: 6, 3: 10 }, bani: 2 }, muzeu: { sala: 'satul', exponat: 'moara-de-apa' } },
  { id: 'cetate', insula: 'romania', icon: '🏰', titlu: 'Cetatea dacică', clasa: 'IV', text: 'Dacii își făceau cetăți cu ziduri de piatră. Fă un zid de jur împrejur, înalt de cel puțin 2 cuburi, cu cel puțin 12 cuburi de piatră și o poartă pe sub care se poate trece.',
    reguli: [forma('contur'), inalt({ min: 2 }), { tip: 'pe_sub', min: 1 }, nr({ min: 12 }, { cub: 3 })], ex: [['PPPP', 'P..P', 'P..P', 'P.PP'], ['PPPP', 'P..P', 'P..P', 'PPPP']],
    premiu: { cuburi: { 5: 12, 7: 12 }, bani: 2 }, muzeu: { sala: 'arheologie', exponat: 'murus-dacicus' } },
  { id: 'casa-lemn', insula: 'romania', icon: '🌲', titlu: 'Casa de lemn cu turn înalt', clasa: 'IV', text: 'În Maramureș, meșterii construiau din lemn clădiri cu acoperiș înalt și un turn subțire. Fă una doar din lemn, cu o cameră, înaltă de cel puțin 6 cuburi.',
    reguli: [{ tip: 'doar', cub: [5, 7, 19] }, { tip: 'camera' }, inalt({ min: 6 })], ex: [['TTT', 'T.T', 'T.T'], ['TTT', 'T.T', 'TTT'], ['SSS', 'SSS', 'SSS'], ['', ' S'], ['', ' S'], ['', ' S']],
    premiu: { cuburi: { 5: 10, 7: 10, 19: 2 }, bani: 2 }, muzeu: { sala: 'satul', exponat: 'sindrila' } },

  // ---------- 🐾 Case pentru animale ----------
  { id: 'casuta', insula: 'animale', icon: '🐱', titlu: 'Căsuța pisicii', clasa: 'CP–I', text: 'Construiește o căsuță: pereți, o intrare și acoperiș. Vine pisicuța să locuiască în ea!',
    reguli: [{ tip: 'camera' }], ex: [['###', '#.#', '#.#'], ['###', '###', '###']], stea: 10, stea_ex: [['###', '#.#', '#.#'], ['', '###']],
    premiu: { cuburi: { 19: 2, 17: 2, 7: 6 }, bani: 2 }, animale: ['pisica'] },
  { id: 'tarc', insula: 'animale', icon: '🐑', titlu: 'Țarcul oilor', clasa: 'I', text: 'Fă pe jos un gard pătrat de 5 pe 5 cuburi, cu mijlocul gol. În țarc vin două oițe!',
    reguli: [forma('contur-patrat'), dim(5, 5), plat], ex: [['#####', '#...#', '#...#', '#...#', '#####']], premiu: { cuburi: { 7: 8 }, bani: 2 }, animale: ['oaie', 'oaie'],
    muzeu: { sala: 'satul', exponat: 'stana' } },
  { id: 'iaz', insula: 'animale', icon: '🦆', titlu: 'Iazul rățelor', clasa: 'I', text: 'Fă un iaz: cel puțin 4 cuburi de apă, cu mal de jur împrejur, ca să nu curgă apa.',
    reguli: [nr({ min: 4 }, { cub: APA }), { tip: 'inconjurat', cub: APA }], ex: [['####', '#WW#', '#WW#', '####']], stea: 12, stea_ex: [[' ## ', '#WW#', '#WW#', ' ## ']],
    premiu: { cuburi: { 8: 6 }, bani: 1 }, animale: ['rata', 'rata'], muzeu: { sala: 'animale', exponat: 'rata-mare' } },
  { id: 'cotet', insula: 'animale', icon: '🐔', titlu: 'Cotețul găinilor', clasa: 'II', text: 'Găinușele dorm într-un coteț. Fă unul cu o cameră în care încap două găinușe: cel puțin 2 locuri goale, sub acoperiș.',
    reguli: [{ tip: 'camera', min: 2 }], ex: [['####', '#..#', '#.##'], ['####', '####', '####']], premiu: { cuburi: { 13: 2, 8: 8, 7: 4 }, bani: 2 }, animale: ['gaina'],
    muzeu: { sala: 'satul', exponat: 'cotetul' } },
  { id: 'vizuina', insula: 'animale', icon: '🦊', titlu: 'Vizuina vulpii', clasa: 'II', text: 'Vulpea își face casa în pământ. Fă o vizuină doar din pământ sau iarbă: o cameră cu o intrare, acoperită.',
    reguli: [{ tip: 'doar', cub: [1, 2] }, { tip: 'camera' }], ex: [['MMM', 'M.M', 'M.M'], ['MMM', 'MMM', 'MMM']], stea: 10, stea_ex: [['MMM', 'M.M', 'M.M'], ['', 'MMM']],
    premiu: { cuburi: { 2: 6, 6: 4, 5: 2 }, bani: 2 }, muzeu: { sala: 'animale', exponat: 'vulpea-rosie' } },
  { id: 'stup', insula: 'animale', icon: '🐝', titlu: 'Stupul albinelor', clasa: 'II', text: 'Albinele locuiesc într-un stup. Fă o cutie plină de 2 pe 2, înaltă de 3 cuburi, cu acoperișul galben.',
    reguli: [forma('plin'), dim(2, 2), inalt(3), { tip: 'varf', cub: GALBEN }], ex: [['##', '##'], ['##', '##'], ['GG', 'GG']], premiu: { cuburi: { 13: 4, 6: 6 }, bani: 2 },
    muzeu: { sala: 'satul', exponat: 'stupul' } },
  { id: 'cuib', insula: 'animale', icon: '🪺', titlu: 'Cuibul berzei', clasa: 'II', text: 'Barza își face cuibul sus, pe un stâlp. Fă un stâlp și, sus de tot, cuibul: o ramă de 3 pe 3, cu mijlocul gol.',
    reguli: [inalt({ min: 5 }), forma('contur-patrat', { y: 'sus' }), { tip: 'bucati', n: 1 }], ex: [['', ' #'], ['', ' #'], ['', ' #'], ['.#.', '###', '.#.'], ['###', '#.#', '###']],
    premiu: { cuburi: { 6: 4, 5: 4, 7: 6 }, bani: 2 }, muzeu: { sala: 'animale', exponat: 'barza-alba' } },
  { id: 'copac', insula: 'animale', icon: '🐿️', titlu: 'Copacul veveriței', clasa: 'II', text: 'Veverița stă sus, în copac. Fă un copac: un trunchi din cel puțin 4 cuburi de lemn, cu frunze sus de tot.',
    reguli: [nr({ min: 4 }, { cub: 5 }), { tip: 'varf', cub: 6 }, inalt({ min: 5 })], ex: [['', ' T'], ['', ' T'], ['', ' T'], ['', ' T'], ['VVV', 'VVV', 'VVV']],
    premiu: { cuburi: { 5: 10, 7: 6 }, bani: 2 }, muzeu: { sala: 'animale', exponat: 'veverita-rosie' } },
  { id: 'baraj', insula: 'animale', icon: '🦫', titlu: 'Barajul castorului', clasa: 'III', text: 'Castorul face un baraj din trunchiuri, ca să oprească apa. Fă un perete doar din trunchiuri și, lipită de el, apă: cel puțin 3 cuburi.',
    reguli: [forma('perete', { cub: 5 }), nr({ min: 3 }, { cub: APA }), { tip: 'bucati', n: 1 }], ex: [['TTTT', 'WWWW'], ['TTTT']], premiu: { cuburi: { 5: 6, 7: 10, 19: 2 }, bani: 2 },
    muzeu: { sala: 'animale', exponat: 'castorul' } },
  { id: 'grajd', insula: 'animale', icon: '🐴', titlu: 'Grajdul calului', clasa: 'III', text: 'Calul e mare: are nevoie de o cameră înaltă de 2 cuburi, cu acoperiș. Fă un grajd pentru el!',
    reguli: [{ tip: 'camera', inalt: 2 }], ex: [['###', '#.#', '#.#'], ['###', '#.#', '#.#'], ['###', '###', '###']], stea: 17, stea_ex: [['###', '#.#', '#.#'], ['###', '#.#', '#.#'], ['', '###']],
    premiu: { cuburi: { 7: 12, 8: 10, 9: 4 }, bani: 2 }, muzeu: { sala: 'satul', exponat: 'grajdul' } },
];

// clasele, în ordine (pe fiecare insulă, provocările merg de la ușor la greu)
const CLASE = ['CP', 'CP–I', 'I', 'I–II', 'II', 'II–III', 'III', 'III–IV', 'IV'];

/** Locul de construit: exemplul și câte un cub liber de jur împrejur (cel puțin 4, cel mult 7), plus înălțimea lui. */
function zonaPentru(celule) {
  const m = R.masuri(celule);
  const lat = (n) => Math.max(4, Math.min(7, n + 2));
  return { w: lat(m.w), d: lat(m.d), h: m.h };
}
function defineste(p) {
  const celule = R.dinStraturi(p.ex);
  return { ...p, celule, zona: zonaPentru(celule), fantoma: p.fantoma ?? ['CP', 'CP–I', 'I'].includes(p.clasa) };
}
const DEF = new Map(PROVOCARI.map((p) => [p.id, defineste(p)]));
/** Ce pleacă la telefon: provocările cu exemplul gata desenat (fără soluțiile pentru a doua stea). */
let cuMuzeu = null;
const pentruTelefon = () =>
  (cuMuzeu ??= [...DEF.values()].map(({ ex, stea_ex, ...p }) => {
    if (!p.muzeu) return p;
    // 🏛️ exponatul din Muzeul meu legat de provocare (numele sălii și al exponatului)
    const M = require('./muzeu');
    const sala = M.SALI.find((x) => x.id === p.muzeu.sala);
    const e = sala && (M.exponate(sala.id) || []).find((x) => x.id === p.muzeu.exponat);
    return e ? { ...p, muzeu: { ...p.muzeu, sala_nume: sala.nume, sala_icon: sala.icon, nume: e.nume } } : { ...p, muzeu: undefined };
  }));
/** Construcția (cuburile din locul de construit) respectă toate regulile provocării? */
const eGata = (p, celule) => R.eGata(p.reguli, celule);

// 🗝️ comoara zilei: ascunsă sub un cub de iarbă, pământ sau nisip de pe insulă; telefonul arată „cald / rece”
// ce găsești în cufăr (după zi, nu la noroc): [id, câte]
const CUFERE = [[15, 1], [20, 4], [18, 2], [17, 3], [14, 4], [16, 1], [19, 2]];
const NATURAL = new Set([1, 2, 4]);
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const nrZi = (zi) => Math.floor(Date.parse(`${zi}T00:00:00Z`) / 86400000);
/** Locul comorii de azi: un cub natural de la suprafață (cu cer deasupra), ales după copil și zi. */
function locComoara(b, { X, Y, Z }, studentId, zi) {
  const locuri = [];
  for (let x = 1; x < X - 1; x++)
    for (let z = 1; z < Z - 1; z++) {
      let y = Y - 1;
      while (y > 0 && !b[x + z * X + y * X * Z]) y--;
      if (y >= 1 && NATURAL.has(b[x + z * X + y * X * Z])) locuri.push({ x, y, z });
    }
  if (!locuri.length) return null;
  const r = rng((studentId * 7919) ^ (nrZi(zi) * 104729));
  r();
  return locuri[Math.floor(r() * locuri.length)];
}
const cufarZi = (zi) => {
  const [id, n] = CUFERE[((nrZi(zi) % CUFERE.length) + CUFERE.length) % CUFERE.length];
  return { id, n };
};


module.exports = { INSULE, PROVOCARI, CLASE, DEF, pentruTelefon, eGata, zonaPentru, locComoara, cufarZi, CUFERE };
