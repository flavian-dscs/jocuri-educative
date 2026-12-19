// Muzică și mișcare, clasa a II-a (varianta Completă): Marcăm ritmul și timpii egali, pe larg: timpul (bătaia egală) și
// ritmul (sunetele lungi și scurte ale versului), instrumentele corpului și bețișoarele, numărătoarea de început
// („unu, doi, trei, patru”), picioarele pe timpi și palmele pe ritm, tempoul ales la început și păstrat; capcanele
// (ne grăbim, piciorul bate silabele, ne oprim la pauză); aplicăm: orchestra clasei pe trei grupe, jocul statuilor. Profesor: Noti.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-marcam-ritmul-complet', baza: 'cl2-muzica-marcam-ritmul', titlu: 'Marcăm ritmul și timpii', icon: '👣', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['2-muzica-marcam-ritmul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const JET = { ta: { w: '━━━━', bg: '#bfdbfe', l: 'ta' }, ti: { w: '━━  ━━', bg: '#fde68a', l: 'ti-ti' }, z: { w: 'Z', bg: '#e9d5ff', l: 'pauză' } };
const sir = (tipuri, y = 170, etichete = [], pref = 'j') => tipuri.map((t, i) => ({ k: `${pref}${i}`, ...JET[t], box: true, m: 30, x: Math.round((624 * (i + 1)) / (tipuri.length + 1)), y, ...(etichete[i] !== undefined ? { l: etichete[i] } : {}) }));
// Timpii: patru pași egali, numerotați.
const TIMPI = (y = 290) => randCuv([['t1', '1'], ['t2', '2'], ['t3', '3'], ['t4', '4']], y, { m: 30, l: '👣' });
// Silabele versului, cu bătăile din palme dedesubt.
const vers = (silabe, palme, y = 120) => randCuv(silabe.map((w, i) => [`s${i}`, w]), y, { m: 28 }).map((o, i) => ({ ...o, l: palme[i] }));
const MELC = (y) => vers(['Melc,', 'melc,', 'co-do', 'belc!'], ['👏', '👏', '👏👏', '👏'], y);
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi învățăm pe larg să marcăm timpii egali ai unui cântec, cu tot corpul. Și vom deosebi bine ritmul de timpi.', s: { obiecte: rand([['i1', '👣', 'pași'], ['i2', '👏', 'palme'], ['i3', '🥢', 'bețișoare']], 170, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Ritmul și timpii nu sunt același lucru?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Când mergi și vorbești deodată, pașii merg egal, ca un ceas: așa sunt timpii. Vorbele curg când repede, când rar: așa e ritmul.', s: { obiecte: rand([['i1', '🚶', 'pașii: egali'], ['i2', '💬', 'vorbele: lungi și scurte']], 170, { m: 90 }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Timpul este o bătaie egală a cântecului. Timpii vin unul după altul, la distanțe egale, ca tic-tacul ceasului sau ca inima care bate liniștit.', s: { obiecte: [{ k: 'ceas', e: '⏰', m: 90, x: 312, y: 110 }, ...TIMPI(280)] } },
  { c: 'B', poza: 'arata', t: 'Ritmul este felul în care curg sunetele lungi și scurte ale versului. Îl scriem cu jetoane: ta, ti-ti și pauză. La Melc, melc, co-do-belc, ritmul este ta, ta, ti-ti, ta.', s: { obiecte: [...sir(['ta', 'ta', 'ti', 'ta'], 120, ['Melc,', 'melc,', 'co-do', 'belc!']), ...TIMPI(280)] } },
  { c: 'B', q: { text: 'Care merg mereu egal, ca un ceas?', var: ['timpii', 'silabele versului'], corect: 'timpii', bine: 'Corect! Timpii sunt egali. Silabele versului sunt când lungi, când scurte.', rau: 'Silabele versului sunt când lungi, când scurte: ele fac ritmul. Timpii merg mereu egal.' } },
  { c: 'B', poza: 'arata', t: 'Timpii îi marcăm cu instrumentele corpului: un pas pe loc, o bătaie ușoară pe bancă, o atingere pe genunchi. Sau cu un obiect, de exemplu două bețișoare.', s: { obiecte: rand([['m1', '🦶', 'pas'], ['m2', '🪵', 'bancă'], ['m3', '🦵', 'genunchi'], ['m4', '🥢', 'bețișoare']], 170, { m: 64 }) } },
  { c: 'B', poza: 'arata', t: 'Ca să pornim toți deodată, cel care conduce numără timpii înainte: unu, doi, trei, patru. Apoi intrăm cu cântecul exact pe timpul următor.', s: { obiecte: [{ k: 'dir', e: '🙋', l: 'dirijorul numără', m: 80, x: 312, y: 100 }, ...TIMPI(250).map((o) => ({ ...o, lumina: true })), { k: 'start', w: 'apoi pornim toți!', m: 24, c: '#fde68a', x: 312, y: 350 }] } },
  { c: 'B', q: { text: 'De ce numără dirijorul patru timpi înainte?', var: ['ca să pornim deodată', 'ca să terminăm', 'ca să tăcem'], corect: 'ca să pornim deodată', bine: 'Corect! Așa toți simt viteza timpilor și pornesc împreună.', rau: 'Numărătoarea de la început ne arată viteza timpilor, ca să pornim toți deodată.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum marcăm două lucruri deodată, la Melc, melc, co-do-belc. Picioarele pășesc pe loc timpii, iar palmele bat ritmul versului.', s: { obiecte: [...MELC(120), ...TIMPI(280)] } },
  { c: 'C', poza: 'gandeste', t: 'Am bătut din palme de patru ori și am pășit de patru ori!' },
  { c: 'B', poza: 'arata', t: 'Pașii sunt corecți: patru timpi. Dar la co-do palmele bat de două ori pe un singur pas. Deci palmele bat de cinci ori, iar picioarele doar de patru ori.', s: { obiecte: cu([...MELC(100), ...TIMPI(220)], ['s2', 't3'], { bg: '#fde68a', lumina: true }), creta: ['palme: 1 + 1 + 2 + 1 = 5', 'pași: 4 timpi'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Încă un vers, inventat de mine: Ploa-ia ca-de, pic, pic! Palmele bat fiecare silabă, iar picioarele pășesc pe loc, egal.', s: { obiecte: [...vers(['Ploa-ia', 'ca-de,', 'pic,', 'pic!'], ['👏👏', '👏👏', '👏', '👏'], 120), ...TIMPI(280), { k: 'nor', e: '🌧️', m: 50, x: 312, y: 40 }], creta: [] } },
  { c: 'B', q: { text: 'Ploaia cade, pic, pic! De câte ori bat palmele?', var: ['de șase ori', 'de patru ori', 'de cinci ori'], corect: 'de șase ori', bine: 'Bravo! Ploa-ia și ca-de au câte două silabe, plus pic și pic: șase bătăi din palme.', rau: 'Palmele bat fiecare silabă: ploa-ia două, ca-de două, pic una, pic una. În total, șase.' } },
  { c: 'B', q: { text: 'Și câți pași facem pe timpi?', var: ['patru', 'șase', 'doi'], corect: 'patru', bine: 'Corect! Patru timpi egali, oricâte silabe ar avea versul.', rau: 'Picioarele merg pe timpi, nu pe silabe. Versul are patru timpi, deci patru pași.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne grăbim fără să vrem. Când cântecul ne place, pașii o iau la fugă. Ascultă-ți colegii și păstrează aceeași viteză până la sfârșit.', s: { obiecte: [{ k: 'ceas', e: '⏰', m: 80, x: 312, y: 110 }, cart('c1', 'aceeași viteză, de la început la sfârșit', 312, 270, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Viteza muzicii se numește tempo, cum ai învățat în clasa întâi. La un cântec de leagăn, timpii sunt rari. La un cântec de joacă, sunt repezi. Dar odată pornit, tempoul rămâne același.', s: { obiecte: [{ k: 'ceas', e: '🧸', l: 'leagăn: timpi rari', m: 80, x: 170, y: 130 }, { k: 'joaca', e: '🏃', l: 'joacă: timpi repezi', m: 80, x: 454, y: 130 }, cart('c1', 'tempoul nu se schimbă la mijloc', 312, 300, '#fde68a')] } },
  { c: 'B', q: { text: 'La jumătatea cântecului, colegii bat timpii tot mai repede. E bine?', var: ['nu, timpii rămân egali', 'da, e mai vesel'], corect: 'nu, timpii rămân egali', bine: 'Corect! Timpii pot fi rari sau repezi, dar rămân egali de la început până la sfârșit.', rau: 'Nu e bine. Tempoul se alege la început, iar timpii rămân egali până la sfârșit.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: picioarele încep să bată ritmul. La co-do, piciorul vrea să facă doi pași. Nu! Piciorul face un singur pas pe timp, oricâte silabe ar fi.', s: { obiecte: cu([...MELC(120), ...TIMPI(280)], ['s2', 't3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ne oprim la pauză. Pe pauză palmele tac, dar picioarele merg mai departe. Timpii nu se opresc în mijlocul cântecului.', s: { obiecte: [...sir(['ta', 'ta', 'ta', 'z'], 120, ['cioc', 'cioc', 'cioc', 'pauză']), ...cu(TIMPI(280), 't4', { lumina: true })] } },
  { c: 'B', q: { text: 'Ta, ta, ta, pauză. Pe pauză, picioarele...', var: ['pășesc mai departe', 'se opresc', 'sar'], corect: 'pășesc mai departe', bine: 'Corect! Pauza tace, dar timpul ei îl marcăm cu pasul.', rau: 'Pe pauză doar palmele tac. Picioarele pășesc mai departe, pentru că timpii nu se opresc.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem orchestra clasei, pe trei grupe. Grupa băncilor bate timpii. Grupa bețișoarelor bate ritmul versului. Grupa cântăreților rostește versul.', s: { obiecte: rand([['g1', '🪵', 'băncile: timpii'], ['g2', '🥢', 'bețișoarele: ritmul'], ['g3', '🗣️', 'cântăreții: versul']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce marchează grupa băncilor?', var: ['timpii egali', 'ritmul versului', 'doar pauzele'], corect: 'timpii egali', bine: 'Corect! Grupa băncilor ține timpii, ca un ceas pentru toată clasa.', rau: 'Grupa băncilor bate timpii egali. Ritmul versului îl bat bețișoarele.' } },
  { c: 'B', poza: 'arata', t: 'Dirijorul numără unu, doi, trei, patru, și pornim cu toții Melc, melc, co-do-belc. Apoi schimbăm grupele, ca fiecare să încerce tot.', s: { obiecte: [...rand([['g1', '🪵', ''], ['g2', '🥢', ''], ['g3', '🗣️', '']], 70, { m: 50 }), ...MELC(180), ...TIMPI(300)] } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la bănci și am ținut timpii egali, chiar și când bețișoarele au bătut de două ori la co-do!' },
  { c: 'B', poza: 'arata', t: 'Și un joc: mergem prin clasă pe timpi. Când muzica tace, înghețăm, dar numărăm timpii în gând. Când pornește, pasul cade exact pe timp.', s: { obiecte: [{ k: 'st', e: '🗿', m: 110, x: 312, y: 170 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum marcăm ritmul și timpii.', s: { obiecte: [], card: { titlu: '⭐ Marcăm ritmul și timpii', randuri: ['Timpul: o bătaie egală, ca ceasul', 'Ritmul: sunetele lungi și scurte ale versului', 'Timpii: cu pași, pe bancă, cu bețișoare', 'Picioarele bat timpii, palmele bat ritmul', 'Timpii rămân egali, chiar și pe pauză'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Timpii sunt bătăile egale ale cântecului, marcate cu pași, pe bancă sau cu bețișoare. Ritmul versului îl bat palmele, pe fiecare silabă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O bătaie egală a cântecului se numește...', null, 'timp', ['strofă', 'pauză']),
    b('Timpii unui cântec sunt...', null, 'egali', ['când lungi, când scurți', 'tot mai repezi']),
    b('Cu ce putem marca timpii?', null, 'cu pași pe loc', ['cu un strigăt', 'cu ochii închiși']),
    // mediu
    e('Picioarele bat timpii. Ce bat palmele?', null, 'ritmul versului', ['tot timpii', 'nimic']),
    e('De câte ori bați din palme la „Bum, bum, toba bate”?', 'De câte ori bați din palme la versul: bum, bum, toba bate?', 'de șase ori', ['de patru ori', 'de cinci ori'], 'Palmele bat fiecare silabă: bum, bum, to-ba, ba-te.'),
    e('Viteza muzicii se numește...', null, 'tempo', ['pauză', 'refren'], 'Tempoul poate fi rar sau repede, dar rămâne același tot cântecul.'),
    // de gândire
    e('Ta, ti-ti, pauză, ta. Câți pași facem pe timpi?', null, 'patru', ['trei', 'cinci'], 'Facem un pas pe fiecare jeton, chiar și pe pauză.'),
    e('Un cântec are 8 timpi. Îl cântăm de 2 ori. Câți pași facem?', 'Un cântec are opt timpi. Îl cântăm de două ori și pășim pe fiecare timp. Câți pași facem?', 16, [8, 10], 'Pășim pe fiecare timp, la fiecare cântare. Adună timpii celor două cântări.'),
  ];
}
