// Comunicare în limba română, clasa a II-a (varianta Completă): scriem corect oa, ea, ia, ie, ua, uă – grupul se rostește
// într-o singură silabă (floa-re, sea-ră, ie-pu-re); trucul familiei de cuvinte (poartă, porți; geantă, genți; piatră,
// pietre); eu, el, ea, ei, ele, este, ești, era scrise doar cu e; uă (două, nouă, ouă, plouă, rouă) și ua (ziua, steaua,
// cafeaua); capcane: ea și ia (Ea ia o carte), două și a doua, nouă și a noua, două grupuri în același cuvânt (steaua,
// ploaia); aplicăm: completăm jurnalul Mariei. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-diftongi-complet', baza: 'cl2-diftongi', titlu: 'Scriem corect: oa, ea, ia, ie, ua, uă', icon: '🌷', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-diftongi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const GRUPURI = randCuv([['g1', 'oa'], ['g2', 'ea'], ['g3', 'ia'], ['g4', 'ie'], ['g5', 'ua'], ['g6', 'uă']], 200, { bg: GALBEN, m: 40 });
// perechi de cuvinte din aceeași familie, cu săgeată între ele (până la trei rânduri)
const perechi = (lista, e) => [
  { k: 'pe', e, x: 312, y: 45, m: 50 },
  ...lista.flatMap(([a, b], i) => {
    const y = 130 + i * 95;
    return [
      { k: `p${i}a`, w: a, box: true, bg: GALBEN, m: 30, x: 170, y },
      { k: `p${i}s`, w: '➜', m: 34, x: 312, y },
      { k: `p${i}b`, w: b, box: true, m: 30, x: 454, y },
    ];
  }),
];
const cuvant = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 100 }, { k: 'qw', w, box: true, m: 34, x: 312, y: 260 }];
const corectare = (e, gresit, corect) => [
  { k: 'qe', e, x: 312, y: 90, m: 90 },
  { k: 'gr', w: gresit, box: true, bg: ROSU, m: 32, x: 190, y: 260, tai: true },
  { k: 'gb', w: corect, box: true, bg: VERDE, m: 32, x: 434, y: 260 },
];
// jurnalul Mariei, cu trei goluri
const JURNAL = [
  { k: 'j0', w: 'Jurnalul Mariei', m: 26, c: GALBEN, x: 312, y: 50 },
  ...coloanaCuv([
    ['j1', 'Dimin__ța era rece și cu ceață.'],
    ['j2', 'În parc am cules d__ă castane.'],
    ['j3', 'S__ra am citit o poveste cu bunica.'],
  ], 130, { m: 22 }, 80),
];
const J1 = { w: 'Dimineața era rece și cu ceață.', bg: VERDE };
const J2 = { w: 'În parc am cules două castane.', bg: VERDE };
const J3 = { w: 'Seara am citit o poveste cu bunica.', bg: VERDE };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm cu șase grupuri de vocale: oa, ea, ia, ie, ua și uă. Aflăm cum le scriem fără greșeală, chiar și atunci când se ascund.' },
  { c: 'C', poza: 'gandeste', t: 'Le citesc pe toate. Dar de ce sunt greu de scris?', s: { obiecte: GRUPURI } },
  { c: 'B', poza: 'arata', t: 'Pentru că cele două vocale se rostesc împreună, repede, dintr-o suflare. Urechea aude un singur sunet lung, dar mâna trebuie să scrie două litere.', s: { obiecte: [{ k: 'qe', e: '🌷🌆', x: 312, y: 90, m: 80 }, ...randCuv([['c1', 'floare'], ['c2', 'seară']], 260, { bg: GALBEN, m: 36 })] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul lucru de știut: grupul stă mereu în aceeași silabă. Floa-re, școa-lă, sea-ră, ie-pu-re. Nu despărțim niciodată grupul.', s: { obiecte: coloanaCuv([['s1', 'floa-re'], ['s2', 'școa-lă'], ['s3', 'sea-ră'], ['s4', 'ie-pu-re']], 60, { m: 32, bg: GALBEN }, 90) } },
  { c: 'B', q: { text: 'Care este despărțirea corectă în silabe a cuvântului „școală”?', rostit: 'Care este despărțirea corectă în silabe a cuvântului școală?', var: ['școa-lă', 'șco-a-lă', 'ș-coa-lă'], corect: 'școa-lă', bine: 'Bravo! Grupul oa rămâne întreg, în prima silabă: școa-lă.', rau: 'Grupul oa nu se desparte. Corect este școa-lă, în două silabe.' }, s: { obiecte: cuvant('🏫', 'școală') } },
  { c: 'B', poza: 'arata', t: 'Al doilea lucru: trucul familiei de cuvinte. Când nu știi ce grup scrii, spune cuvântul când sunt mai multe. Floare, flori. Seară, seri.', s: { obiecte: perechi([['floare', 'flori'], ['seară', 'seri']], '🌷🌆') } },
  { c: 'B', poza: 'arata', t: 'Dacă în cuvântul înrudit auzi o, scrii oa. Dacă auzi e, scrii ea. Poartă, porți. Coadă, cozi. Geantă, genți.', s: { obiecte: perechi([['poartă', 'porți'], ['coadă', 'cozi'], ['geantă', 'genți']], '🚪🦊👜') } },
  { c: 'B', q: { text: '🌙 Ce grup lipsește? n__pte', rostit: 'Ce grup de litere lipsește din cuvântul noapte?', var: ['oa', 'ea', 'ua'], corect: 'oa', bine: 'Bravo! O noapte, două nopți. În nopți auzi o, deci scrii oa.', rau: 'Spune cuvântul pentru mai multe: nopți. Auzi o, deci scrii oa: noapte.' }, s: { obiecte: cuvant('🌙', 'n__pte') } },
  { c: 'B', poza: 'arata', t: 'Și grupul ia se poate schimba în ie. O piatră, două pietre. Iarbă, ierburi. Uită-te: ia devine ie.', s: { obiecte: perechi([['piatră', 'pietre'], ['iarbă', 'ierburi']], '🪨🌱') } },
  { c: 'B', poza: 'arata', t: 'Al treilea lucru: cuvintele mici eu, el, ea, ei, ele, ești, este, era. Le rostim cu un i mic la început, dar le scriem doar cu e. Pe acestea le învățăm pe de rost.', s: { obiecte: [...randCuv([['e1', 'eu'], ['e2', 'el'], ['e3', 'ea'], ['e4', 'ei']], 130, { bg: ALBASTRU, m: 32 }), ...randCuv([['e5', 'ele'], ['e6', 'ești'], ['e7', 'este'], ['e8', 'era']], 250, { bg: ALBASTRU, m: 32 })] } },
  { c: 'B', q: { text: 'Tu … colegul meu de bancă.', rostit: 'Cum se scrie cuvântul care lipsește din propoziția: tu ești colegul meu de bancă?', var: ['ești', 'iești'], corect: 'ești', bine: 'Corect! Ești se scrie doar cu e, la fel ca este și era.', rau: 'Ești este unul dintre cuvintele mici care se scriu doar cu e, chiar dacă le rostim cu un i mic.' }, s: { obiecte: cuvant('🧒', 'Tu … colegul meu de bancă.') } },
  { c: 'B', poza: 'arata', t: 'Al patrulea lucru: ua și uă. Uă, cu căciulă, stă la sfârșitul cuvintelor două, nouă, ouă, plouă și rouă.', s: { obiecte: [{ k: 'qe', e: '🥚🌧️', x: 312, y: 70, m: 60 }, ...randCuv([['u1', 'două'], ['u2', 'nouă'], ['u3', 'ouă'], ['u4', 'plouă'], ['u5', 'rouă']], 230, { bg: VERDE, m: 28 })] } },
  { c: 'B', poza: 'arata', t: 'Ua, fără căciulă, apare când vorbim despre un lucru anume. O zi, ziua. O stea, steaua. O cafea, cafeaua.', s: { obiecte: perechi([['o zi', 'ziua'], ['o stea', 'steaua'], ['o cafea', 'cafeaua']], '☀️⭐☕') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Pe tablă e partea casei prin care intră lumina. Ce grup pui în gol?', s: { obiecte: cuvant('🪟', 'fer__stră') } },
  { c: 'C', poza: 'gandeste', t: 'Fereastră... cred că se scrie cu ia: feriastră.' },
  { c: 'B', poza: 'arata', t: 'Folosește trucul familiei! O fereastră, două ferestre. Auzi e, deci scrii ea: fereastră. Grupul ia nu are ce căuta aici.', s: { obiecte: corectare('🪟', 'feriastră', 'fereastră') } },
  { c: 'B', q: { text: '🌅 Ce grup lipsește? dimin__ță', rostit: 'Ce grup de litere lipsește din cuvântul dimineață?', var: ['ea', 'ia', 'oa'], corect: 'ea', bine: 'Bravo! O dimineață, mai multe dimineți. Auzi e, deci scrii ea.', rau: 'Spune: mai multe dimineți. Auzi e, deci scrii ea: dimineață.' }, s: { obiecte: cuvant('🌅', 'dimin__ță') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ea și ia sună la fel! Ea arată o persoană: Ana, mama, sora. Ia arată ce face cineva, de la a lua. Citește: Ea ia o carte.', s: { obiecte: [{ k: 'qe', e: '👧📕', x: 312, y: 80, m: 70 }, { k: 'pr', w: 'Ea ia o carte.', box: true, bg: GALBEN, m: 36, x: 312, y: 200 }, { k: 'l1', w: 'ea: o persoană', box: true, bg: ALBASTRU, m: 22, x: 180, y: 310 }, { k: 'l2', w: 'ia: de la a lua', box: true, bg: VERDE, m: 22, x: 444, y: 310 }] } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Ea ia mingea.', 'Ia ia mingea.', 'Ea ea mingea.'], corect: 'Ea ia mingea.', bine: 'Bravo! Ea este fata, iar ia arată ce face: ia mingea.', rau: 'Primul cuvânt arată persoana, deci scriem ea. Al doilea arată ce face, de la a lua, deci scriem ia.' }, s: { obiecte: [{ k: 'qe', e: '👧⚽', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: două și a doua. Spunem două mere, cu căciulă. Dar a doua zi și clasa a doua, fără căciulă. La fel: nouă baloane, dar a noua oară.', s: { obiecte: [{ k: 'qe', e: '🍎🎈', x: 312, y: 50, m: 50 }, ...coloanaCuv([['n1', 'două mere ➜ a doua zi'], ['n2', 'nouă baloane ➜ a noua oară']], 150, { m: 28, bg: GALBEN }, 110)] } },
  { c: 'B', q: { text: 'Ce lipsește? Sunt în clasa a do__.', rostit: 'Ce grup de litere lipsește din cuvintele: clasa a doua?', var: ['ua', 'uă'], corect: 'ua', bine: 'Corect! A doua arată al câtelea, nu câte sunt. Se scrie fără căciulă.', rau: 'Când spunem a doua, arătăm al câtelea, nu câte sunt. Se scrie ua, fără căciulă: clasa a doua.' }, s: { obiecte: cuvant('🎒', 'Sunt în clasa a do__.') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unele cuvinte au chiar două grupuri. Steaua are ea, apoi ua. Ploaia are oa, apoi ia. Le scriem pe amândouă cu grijă.', s: { obiecte: [{ k: 'qe', e: '⭐🌧️', x: 312, y: 90, m: 80 }, { k: 'd1', w: 'steaua', l: 'ea și ua', box: true, bg: GALBEN, m: 32, x: 190, y: 250 }, { k: 'd2', w: 'ploaia', l: 'oa și ia', box: true, bg: GALBEN, m: 32, x: 434, y: 250 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Maria scrie în jurnal despre o zi de toamnă, dar a lăsat trei goluri. Hai să le completăm!', s: { obiecte: JURNAL } },
  { c: 'C', poza: 'gandeste', t: 'În primul gol pun ea: dimineața, pentru că spunem dimineți.', s: { obiecte: cu(JURNAL, 'j1', J1) } },
  { c: 'B', q: { text: 'Ce grup pui în „d__ă castane”?', rostit: 'Ce grup de litere pui în cuvintele: două castane?', var: ['uă', 'ua'], corect: 'uă', bine: 'Bravo! Două arată câte sunt, deci se scrie cu căciulă, ca nouă și ouă.', rau: 'Aici numărăm castanele: două. Scriem uă, cu căciulă, ca la nouă și ouă.' }, s: { obiecte: cu(cu(JURNAL, 'j1', J1), 'j2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce grup pui în „S__ra”?', rostit: 'Ce grup de litere pui în cuvântul seara?', var: ['ea', 'ia', 'e'], corect: 'ea', bine: 'Corect! Seara, serile. Auzi e, deci scrii ea.', rau: 'Spune: serile. Auzi e, deci scrii ea: seara.' }, s: { obiecte: cu(cu(cu(JURNAL, 'j1', J1), 'j2', J2), 'j3', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Gata! Acum jurnalul Mariei e scris corect. Ai folosit trucul familiei și regula căciulii.', s: { obiecte: cu(cu(cu(JURNAL, 'j1', J1), 'j2', J2), 'j3', J3) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru grupurile de vocale.', s: { obiecte: [], card: { titlu: '⭐ Scriem corect', randuri: ['Grupul stă în aceeași silabă: floa-re, sea-ră.', 'Caută familia cuvântului: floare, flori. Seară, seri.', 'Eu, el, ea, ei, ele, ești, este, era: scriem doar cu e.', 'Ea, o persoană. Ia, de la a lua: Ea ia o carte.', 'Două, nouă, ouă, plouă. Dar: ziua, steaua, a doua.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută un cuvânt din aceeași familie. Eu, el, ea, ești, este se scriu doar cu e.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🌷 Ce grup lipsește? fl__re', 'Ce grup de litere lipsește din cuvântul floare?', 'oa', ['ea', 'ua']),
    b('🐇 Ce grup lipsește? __pure', 'Ce grup de litere lipsește din cuvântul iepure?', 'ie', ['e', 'ia'], 'Iepure se scrie cu i la început. Doar cuvintele mici, ca eu și el, se scriu doar cu e.'),
    b('Care cuvânt este scris corect?', null, 'ești', ['iești']),
    // mediu
    e('Cum despărțim în silabe cuvântul seară?', null, 'sea-ră', ['se-a-ră', 's-ea-ră'], 'Grupul de vocale stă în aceeași silabă.'),
    e('🛞 Ce grup lipsește? o r__tă, două roți', 'Ce grup de litere lipsește din cuvântul roată? Gândește-te la roți.', 'oa', ['ea', 'ua']),
    e('Care propoziție este scrisă corect?', null, 'Ea ia un măr.', ['Ia ia un măr.', 'Ea ea un măr.'], 'Ea arată persoana. Ia arată ce face, de la a lua.'),
    // de gândire
    e('Ce lipsește? A do__ zi a fost senină.', 'Ce grup de litere lipsește din cuvintele: a doua zi?', 'ua', ['uă'], 'A doua arată al câtelea. Se scrie fără căciulă.'),
    e('Ce cuvânt are două grupuri de vocale?', null, 'steaua', ['floare', 'iepure'], 'Caută cuvântul în care găsești două grupuri: unul la mijloc și unul la sfârșit.'),
  ];
}
