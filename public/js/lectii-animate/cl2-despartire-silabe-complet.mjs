// Comunicare în limba română, clasa a II-a (varianta Completă): despărțirea cuvintelor în silabe la capăt de rând –
// de ce despărțim (cuvântul nu mai încape pe rând), termenii silabă și cratimă; fiecare silabă are o vocală, câte
// vocale auzim, atâtea silabe; o consoană între vocale trece la silaba următoare (pă-du-re), două consoane se despart
// (car-te); ch și gh nu se despart (ra-che-tă); oa, ea, ia, ie rostite împreună rămân în aceeași silabă (soa-re);
// capcane: vocala lăsată singură la capăt de rând (apă, ele-fant), cuvintele de o silabă, locul cratimei;
// aplicăm: corectăm un bilet. Texte originale. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-despartire-silabe-complet', baza: 'cl2-despartire-silabe', titlu: 'Despărțim cuvintele în silabe', icon: '✂️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-despartirea-capat-de-rand'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const VERDE = '#bbf7d0', ROSU = '#fecaca', GALBEN = '#fde68a';
// silabele pe cartonașe, cu cratime între ele, iar desenul deasupra
const silabe = (k, e, lista, y = 260, bg) => {
  const items = lista.flatMap((s, i) => (i ? ['-', s] : [s]));
  const l = items.map((w) => (w === '-' ? 24 : w.length * 20 + 30)), tot = l.reduce((a, b) => a + b, 0) + 8 * (items.length - 1);
  let x = 312 - tot / 2;
  return [{ k: `${k}e`, e, x: 312, y: 110, m: 100 }, ...items.map((w, i) => { const o = w === '-' ? { k: `${k}d${i}`, w: '-', m: 40, c: '#fff', x: Math.round(x + l[i] / 2), y } : { k: `${k}s${i}`, w, box: true, bg, m: 34, x: Math.round(x + l[i] / 2), y }; x += l[i] + 8; return o; })];
};
// rândurile unui caiet, aliniate la stânga (x = centrul textului)
const caiet = (p, randuri, y0 = 80, dy = 62, m = 22) =>
  randuri.map(([w, alt = {}], i) => ({ k: `${p}${i}`, w, m, c: '#fff', x: Math.round(40 + (w.length * m * 0.55) / 2), y: y0 + i * dy, ...alt }));
const VOCALE = ['A', 'Ă', 'Â', 'E', 'I', 'Î', 'O', 'U'].map((w, i) => ({ k: `v${i}`, w, box: true, bg: GALBEN, m: 32, x: 60 + i * 72, y: 70 }));
const desen = (k, e) => [{ k, e, x: 312, y: 140, m: 120 }];
const BILET = [
  ['Dragă bunico, mâine venim la voi cu tre-'],
  ['nul. Îți aducem un pepene și bomb-'],
  ['oane. Ana vrea să vadă căluțul cu coama a-'],
  ['lbă. Te pupă Andrei.'],
];
const BILET_BUN = [
  ['Dragă bunico, mâine venim la voi cu tre-', { c: '#86efac' }],
  ['nul. Îți aducem un pepene și bom-', { c: '#86efac' }],
  ['boane. Ana vrea să vadă căluțul cu coama', { c: '#86efac' }],
  ['albă. Te pupă Andrei.', { c: '#86efac' }],
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum despărțim cuvintele în silabe, ca să le scriem corect la capăt de rând.' },
  { c: 'C', poza: 'gandeste', t: 'Știu să bat din palme și să număr silabele. Dar de ce le despărțim când scriem?' },
  { c: 'B', poza: 'arata', t: 'Pentru că uneori un cuvânt nu mai încape pe rând. Atunci scriem o parte, punem o liniuță numită cratimă, iar restul cuvântului trece pe rândul următor. Uite în caietul Mariei.', s: { obiecte: [{ k: 'cai', e: '📒', x: 312, y: 70, m: 70 }, ...caiet('m', [['Azi am mers în pă-', { c: GALBEN }], ['dure cu bunicul.']], 190, 70, 30)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Silaba este o parte de cuvânt pe care o rostim dintr-o singură suflare. Fiecare silabă are cel puțin o vocală, care este inima ei. Vocalele sunt literele de pe tablă.', s: { obiecte: [...VOCALE, ...silabe('cas', '🏠', ['ca', 'să'], 280).map((o) => (o.e ? { ...o, y: 170, m: 90 } : o))] } },
  { c: 'B', poza: 'arata', t: 'Câte bătăi din palme, atâtea silabe. Pom are o silabă. Ca-să are două. Pi-si-că are trei. Te-le-vi-zor are patru!', s: { obiecte: [{ k: 'n1', w: 'pom', box: true, m: 30, x: 312, y: 70, l: '1 silabă' }, { k: 'n2', w: 'ca-să', box: true, m: 30, x: 312, y: 160, l: '2 silabe' }, { k: 'n3', w: 'pi-si-că', box: true, m: 30, x: 312, y: 250, l: '3 silabe' }, { k: 'n4', w: 'te-le-vi-zor', box: true, m: 30, x: 312, y: 340, l: '4 silabe' }] } },
  { c: 'B', q: { text: 'Câte silabe are „fluture”?', rostit: 'Câte silabe are cuvântul fluture?', var: ['trei', 'două', 'patru'], corect: 'trei', bine: 'Bravo! Flu-tu-re: trei bătăi din palme, trei silabe.', rau: 'Bate din palme: flu-tu-re. Sunt trei bătăi, deci trei silabe.' }, s: { obiecte: desen('flu', '🦋') } },
  { c: 'B', poza: 'arata', t: 'Când despărțim, ne uităm la literele dintre vocale. Prima regulă: o singură consoană între două vocale trece la silaba următoare. Pă-du-re, ma-și-nă, bu-ni-că.', s: { obiecte: silabe('pd', '🌲', ['pă', 'du', 're'], 260, VERDE) } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: când între vocale sunt două consoane, ele se despart. Prima rămâne, a doua pleacă la silaba următoare. Car-te, lap-te, pan-tof, mun-te.', s: { obiecte: silabe('ct', '📕', ['car', 'te'], 260, VERDE) } },
  { c: 'B', q: { text: 'Cum despărțim „verde”?', rostit: 'Cum despărțim în silabe cuvântul verde?', var: ['ver-de', 've-rde', 'verd-e'], corect: 'ver-de', bine: 'Corect! Între e și e sunt două consoane, r și d. Se despart: ver-de.', rau: 'Între vocale sunt două consoane, r și d. Prima rămâne, a doua pleacă: ver-de.' }, s: { obiecte: desen('vd', '🍀') } },
  { c: 'B', poza: 'arata', t: 'A treia regulă: grupurile ch și gh se citesc ca un singur sunet. De aceea nu le despărțim niciodată. Ra-che-tă, ghe-te, chi-ta-ră.', s: { obiecte: silabe('rc', '🏸', ['ra', 'che', 'tă'], 260, VERDE) } },
  { c: 'B', poza: 'arata', t: 'A patra regulă: unele vocale vecine se rostesc împreună, dintr-o singură suflare. Oa, ea, ia și ie rămân în aceeași silabă. Soa-re, sea-ră, mie-re.', s: { obiecte: silabe('sr', '☀️', ['soa', 're'], 260, VERDE) } },
  { c: 'B', q: { text: 'Cum despărțim „coadă”?', rostit: 'Cum despărțim în silabe cuvântul coadă?', var: ['coa-dă', 'co-a-dă', 'coad-ă'], corect: 'coa-dă', bine: 'Bravo! Oa se rostește dintr-o suflare și rămâne în aceeași silabă: coa-dă.', rau: 'Oa se rostește împreună, deci nu îl despărțim. Iar d trece mai departe: coa-dă.' }, s: { obiecte: desen('cd', '🦊') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Cuvântul este porumbel. Încearcă tu să-l desparți în silabe.', s: { obiecte: desen('pb', '🕊️') } },
  { c: 'C', poza: 'gandeste', t: 'Por-um-bel?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Între o și u este o singură consoană, r, deci trece mai departe: po-ru. Între u și e sunt două consoane, m și b, care se despart. Corect este po-rum-bel.', s: { obiecte: silabe('pb', '🕊️', ['po', 'rum', 'bel'], 260, VERDE) } },
  { c: 'B', q: { text: 'Cum despărțim „albină”?', rostit: 'Cum despărțim în silabe cuvântul albină?', var: ['al-bi-nă', 'a-lbi-nă', 'alb-i-nă'], corect: 'al-bi-nă', bine: 'Corect! L și b se despart, iar n trece mai departe: al-bi-nă.', rau: 'Între a și i sunt două consoane, l și b: se despart. Între i și ă este doar n, care pleacă: al-bi-nă.' }, s: { obiecte: desen('al', '🐝') } },
  { c: 'B', q: { text: 'Cum despărțim „ghindă”?', rostit: 'Cum despărțim în silabe cuvântul ghindă?', var: ['ghin-dă', 'ghi-ndă', 'g-hin-dă'], corect: 'ghin-dă', bine: 'Bravo! Gh rămâne întreg, iar n și d se despart: ghin-dă.', rau: 'Gh nu se desparte niciodată. Între i și ă sunt două consoane, n și d, care se despart: ghin-dă.' }, s: { obiecte: desen('gh', '🌰') } },
  { c: 'C', poza: 'bucuros', t: 'Acum fac eu unul: bomboană. Bom-boa-nă! M și b se despart, iar oa rămâne împreună.', s: { obiecte: silabe('bb', '🍬', ['bom', 'boa', 'nă'], 260, VERDE) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: la capăt de rând nu lăsăm niciodată o vocală singură. Apă are două silabe, a-pă. Dar nu scriem a la capătul rândului. Cuvântul trece întreg pe rândul următor.', s: { obiecte: [{ k: 'ap', e: '💧', x: 312, y: 70, m: 70 }, ...caiet('a', [['Bem un pahar cu a-', { c: ROSU, tai: true }], ['Bem un pahar cu', { c: '#fff' }], ['apă rece.', { c: '#86efac' }]], 170, 70, 28)] } },
  { c: 'B', poza: 'arata', t: 'La fel la elefant. Are trei silabe: e-le-fant. La capăt de rând nu lăsăm e singur, așa că scriem ele, cratimă, iar fant pe rândul următor.', s: { obiecte: [{ k: 'ap', e: '🐘', x: 312, y: 80, m: 80 }, { k: 'g1', w: 'e-lefant', box: true, bg: ROSU, m: 32, x: 180, y: 250, tai: true }, { k: 'g2', w: 'ele-fant', box: true, bg: VERDE, m: 32, x: 444, y: 250 }] } },
  { c: 'B', q: { text: 'Care despărțire NU e bună la capăt de rând?', rostit: 'Care despărțire nu este bună la capăt de rând?', var: ['o-glindă', 'oglin-dă'], corect: 'o-glindă', bine: 'Corect! O-glindă lasă vocala o singură la capătul rândului. Oglin-dă este bine.', rau: 'O-glindă lasă vocala o singură la capăt de rând, iar asta nu e voie. Oglin-dă este corect.' }, s: { obiecte: desen('og', '🪞') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvintele cu o singură silabă nu se despart deloc. Pom, cal, ceas, zmeu: dacă nu încap, trec întregi pe rândul următor.', s: { obiecte: [{ k: 'u1', w: 'pom', box: true, bg: VERDE, m: 32, x: 120, y: 200, l: '🌳' }, { k: 'u2', w: 'cal', box: true, bg: VERDE, m: 32, x: 250, y: 200, l: '🐴' }, { k: 'u3', w: 'ceas', box: true, bg: VERDE, m: 32, x: 380, y: 200, l: '⏰' }, { k: 'u4', w: 'zmeu', box: true, bg: VERDE, m: 32, x: 510, y: 200, l: '🪁' }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: locul cratimei. Ea stă la sfârșitul rândului, lipită de silabă. Pe rândul următor scriem restul cuvântului, fără altă cratimă.', s: { obiecte: caiet('c', [['Seara ne jucăm cu pi-', { c: '#86efac' }], ['sica.', { c: '#86efac' }], ['Seara ne jucăm cu pi', { c: ROSU, tai: true }], ['-sica.', { c: ROSU, tai: true }]], 90, 70, 28) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum fii detectiv! Andrei i-a scris un bilet bunicii. La capăt de rând a despărțit trei cuvinte. Unul este despărțit corect, iar două sunt greșite.', s: { obiecte: [{ k: 'cai', e: '✉️', x: 312, y: 40, m: 50 }, ...caiet('b', BILET, 110, 65, 20)] } },
  { c: 'B', q: { text: 'Care cuvânt este despărțit corect în bilet?', rostit: null, var: ['tre-nul', 'bomb-oane', 'a-lbă'], corect: 'tre-nul', bine: 'Bravo! Tre-nul este corect: n trece la silaba următoare.', rau: 'Corect este tre-nul. Bomb-oane și a-lbă nu respectă regulile.' }, s: { obiecte: [{ k: 'cai', e: '✉️', x: 312, y: 40, m: 50 }, ...caiet('b', BILET.map(([w], i) => [w, i === 0 ? { c: GALBEN } : {}]), 110, 65, 20)] } },
  { c: 'B', poza: 'arata', t: 'Acum le reparăm pe celelalte. Bomboane: m și b se despart, deci bom-boane. Iar a-lbă lasă vocala a singură, așa că scriem albă întreg pe rândul următor.', s: { obiecte: [{ k: 'cai', e: '✉️', x: 312, y: 40, m: 50 }, ...caiet('b', BILET_BUN, 110, 65, 20)] } },
  { c: 'B', q: { text: 'De ce nu e bine „a-lbă” la capăt de rând?', rostit: 'De ce nu este bine să despărțim cuvântul albă după litera a, la capăt de rând?', var: ['lasă o vocală singură', 'cuvântul e prea scurt'], corect: 'lasă o vocală singură', bine: 'Exact! Vocala a ar rămâne singură la capătul rândului. Putem scrie al-bă sau albă întreg.', rau: 'Vocala a ar rămâne singură la capătul rândului, iar asta nu e voie. Putem scrie al-bă sau albă întreg.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile despărțirii în silabe.', s: { obiecte: [], card: { titlu: '⭐ Despărțirea în silabe', randuri: ['Fiecare silabă are cel puțin o vocală. Câte bătăi din palme, atâtea silabe.', 'O consoană între vocale trece mai departe: pă-du-re.', 'Două consoane între vocale se despart: car-te, pan-tof.', 'Nu despărțim ch, gh și nici oa, ea, ia, ie: ra-che-tă, soa-re.', 'Nu lăsăm o vocală singură la capăt de rând. Cratima stă la sfârșitul rândului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O consoană între vocale trece mai departe; două consoane se despart.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  const d = (emoji, cuv) => [`Cum despărțim? ${emoji} ${cuv}`, `Cum despărțim în silabe cuvântul ${cuv}?`];
  return [
    // ușor
    b('Câte silabe are „măr”?', 'Câte silabe are cuvântul măr?', 'una', ['două', 'trei'], 'Bate din palme: câte bătăi, atâtea silabe.'),
    b(...d('🍒', 'cireașă'), 'ci-rea-șă', ['ci-re-a-șă', 'cir-ea-șă'], 'Ea se rostește dintr-o suflare și rămâne în aceeași silabă.'),
    b(...d('🧢', 'căciulă'), 'că-ciu-lă', ['căc-iu-lă', 'că-ci-u-lă'], 'O consoană între vocale trece mai departe. Ciu se rostește dintr-o suflare.'),
    // mediu
    e('Câte silabe are „televizor”?', 'Câte silabe are cuvântul televizor?', 'patru', ['trei', 'cinci'], 'Bate din palme și numără bătăile.'),
    e(...d('🏰', 'castel'), 'cas-tel', ['ca-stel', 'cast-el']),
    e(...d('👗', 'rochiță'), 'ro-chi-ță', ['roc-hi-ță', 'ro-chiț-ă'], 'Ch nu se desparte niciodată.'),
    // de gândire
    e('Care cuvânt NU se desparte la capăt de rând?', 'Care cuvânt nu se desparte la capăt de rând?', 'ceas', ['castel', 'pădure'], 'Un cuvânt cu o singură silabă trece întreg pe rândul următor.'),
    e('Care despărțire e greșită la capăt de rând?', 'Care despărțire este greșită la capăt de rând?', 'a-ripă', ['ari-pă', 'pă-pușă'], 'Nu lăsăm o vocală singură la capătul rândului.'),
  ];
}
