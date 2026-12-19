// Limba și literatura română, clasa a IV-a: facem predicții – presupunem ce se va întâmpla mai departe într-un text
// audiat, pe baza indiciilor (titlul, faptele de până acum, felul personajelor); spunem predicția cu „Cred că…,
// pentru că…”; verificăm citind mai departe (predicția se confirmă sau facem una nouă); predicția cu indiciu și
// ghicitul la noroc. Texte originale: „Bărcuța lui Vlad” și „Grădina lui Tudor”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-predictii', titlu: 'Ce se va întâmpla mai departe? Facem predicții', icon: '🔮', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-predictii'] };
export const CAPITOLE = ['Pornim', 'Primele indicii', 'Verificăm', 'Indiciu sau noroc?', 'Regula'];

const DEF = [
  { k: 'lupa', e: '🔍', x: 312, y: 110, m: 90 },
  { k: 'def', w: 'Predicția: ce cred că va urma,', box: true, bg: '#fde68a', m: 24, x: 312, y: 240 },
  { k: 'def2', w: 'după indiciile din text.', box: true, bg: '#fde68a', m: 24, x: 312, y: 300 },
];
const TITLU = [
  { k: 'barca', e: '⛵', x: 312, y: 120, m: 110 },
  { k: 'tt', w: 'Bărcuța lui Vlad', box: true, bg: '#bfdbfe', m: 30, x: 312, y: 270 },
];
const titlu = { k: 'tt', w: 'Bărcuța lui Vlad', x: 312, y: 40, m: 26, c: '#fde68a' };
const F1 = [titlu, ...coloanaCuv([
  ['r0', 'Vlad a făcut o bărcuță din hârtie și a scris pe ea: VLAD.'],
  ['r1', 'A pus-o pe pârâul din spatele casei și a privit-o plutind.'],
  ['r2', 'Apa curgea repede, la vale, spre moara bunicului.'],
  ['r3', 'Deodată, bărcuța s-a agățat de o creangă căzută în apă.'],
], 100, { m: 17 }, 60)];
const F2 = [titlu, ...coloanaCuv([
  ['r4', 'Vlad a rupt o nuia lungă și a împins ușor creanga.'],
  ['r5', 'Bărcuța s-a desprins și a pornit iar la vale.'],
  ['r6', 'La moară, bunicul tocmai umplea o găleată din pârâu.'],
], 110, { m: 17 }, 66)];
const F3 = [titlu, ...coloanaCuv([
  ['r7', 'Bunicul a scos din găleată o bărcuță udă, cu un nume pe ea.'],
  ['r8', 'Seara, i-a adus-o lui Vlad, uscată și cu un steag nou.'],
], 140, { m: 17 }, 70), { k: 'steag', e: '🚩', x: 312, y: 320, m: 60 }];
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const FORMULA = [
  { k: 'f1', w: 'Cred că …', l: 'ce va urma', box: true, bg: '#fde68a', m: 30, x: 312, y: 110 },
  { k: 'sag', e: '➕', x: 312, y: 190, m: 40 },
  { k: 'f2', w: 'pentru că …', l: 'indiciul din text', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 270 },
];
const TUDOR = [
  { k: 'fl', e: '🌻', x: 312, y: 70, m: 70 },
  ...coloanaCuv([
    ['t0', 'Tudor a semănat semințe de floarea-soarelui lângă gard.'],
    ['t1', 'În fiecare zi le-a udat și a smuls buruienile din jur.'],
  ], 160, { m: 17 }, 60),
];
const COLEGI = [
  ...TUDOR,
  { k: 'c1', w: 'Ioana: Cred că vor crește flori înalte, pentru că…', box: true, bg: '#bbf7d0', m: 16, x: 312, y: 290 },
  { k: 'c2', w: 'Mihai: Cred că Tudor va primi un cățel.', box: true, bg: '#fecdd3', m: 16, x: 312, y: 350 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi facem predicții: ne gândim ce se va întâmpla mai departe într-o poveste, înainte să aflăm.' },
  { c: 'C', poza: 'gandeste', t: 'Adică ghicim finalul? Se poate ghici o poveste?' },
  { c: 'B', poza: 'arata', t: 'Nu ghicim la noroc. O predicție este o presupunere despre ce va urma, făcută pe baza indiciilor din text. Indiciile sunt ca urmele pe care le caută un detectiv.', s: { obiecte: DEF } },

  // Primele indicii
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul indiciu este chiar titlul. Povestea mea se numește Bărcuța lui Vlad. Doar din titlu, ce crezi că vom afla?', s: { obiecte: TITLU } },
  { c: 'C', poza: 'gandeste', t: 'Cred că Vlad are o bărcuță și se întâmplă ceva cu ea.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine, ai făcut prima predicție! Acum ascultă începutul. Vlad a făcut o bărcuță din hârtie și a scris pe ea numele lui. A pus-o pe pârâul din spatele casei și a privit-o plutind.', s: { obiecte: lumina(F1, ['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Apa curgea repede, la vale, spre moara bunicului. Deodată, bărcuța s-a agățat de o creangă căzută în apă. Aici ne oprim.', s: { obiecte: lumina(F1, ['r2', 'r3']) } },
  { c: 'B', q: { text: 'Ce crezi că va face Vlad acum?', rostit: null, var: ['va încerca s-o elibereze', 'va pleca acasă', 'va arunca bărcuța'], corect: 'va încerca s-o elibereze', bine: 'Bună predicție! Vlad a lucrat la bărcuță și i-a scris numele pe ea. Deci ține la ea și nu o va lăsa acolo.', rau: 'Gândește-te la indicii: Vlad a făcut bărcuța și i-a scris numele pe ea. Ține la ea, deci va încerca s-o elibereze.' }, s: { obiecte: lumina(F1, ['r0', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'O predicție are două părți. Întâi spunem cred că și ce va urma. Apoi spunem pentru că și indiciul din text. Fără a doua parte, predicția este doar ghicit.', s: { obiecte: FORMULA } },
  { c: 'C', poza: 'bucuros', t: 'Cred că Vlad va scoate bărcuța din creangă, pentru că i-a scris numele pe ea.' },

  // Verificăm
  { cap: 2, c: 'B', poza: 'arata', t: 'Să vedem dacă textul îți dă dreptate. Vlad a rupt o nuia lungă și a împins ușor creanga. Bărcuța s-a desprins și a pornit iar la vale.', s: { obiecte: lumina(F2, ['r4', 'r5']) } },
  { c: 'B', poza: 'arata', t: 'Predicția ta s-a confirmat, adică textul ți-a dat dreptate. Ascultă mai departe: la moară, bunicul tocmai umplea o găleată cu apă din pârâu.', s: { obiecte: lumina(F2, 'r6') } },
  { c: 'B', q: { text: 'Ce crezi că se va întâmpla acum?', rostit: null, var: ['bunicul va găsi bărcuța', 'bărcuța se va face mare', 'Vlad va pleca la mare'], corect: 'bunicul va găsi bărcuța', bine: 'Bravo! Ai legat două indicii: bărcuța plutește spre moară, iar bunicul ia apă chiar din pârâu.', rau: 'Leagă indiciile: bărcuța plutește spre moară, iar acolo bunicul ia apă din pârâu. Probabil o va găsi.' }, s: { obiecte: lumina(F2, ['r5', 'r6']) } },
  { c: 'B', poza: 'arata', t: 'Iată finalul. Bunicul a scos din găleată o bărcuță udă, cu un nume pe ea. Seara, i-a adus-o lui Vlad, uscată și cu un steag nou.', s: { obiecte: lumina(F3, ['r7', 'r8']) } },
  { c: 'C', poza: 'bucuros', t: 'Am prezis bine de două ori! Indiciile chiar m-au ajutat.' },
  { c: 'B', poza: 'arata', t: 'Uneori însă textul ne surprinde și predicția nu se confirmă. Nu e nicio greșeală. Ascultăm noile indicii și facem o predicție nouă.' },
  { c: 'B', q: { text: 'Ce faci când textul nu confirmă predicția ta?', rostit: null, var: ['fac o predicție nouă', 'mă opresc din citit', 'schimb textul'], corect: 'fac o predicție nouă', bine: 'Corect! Cititorul bun își potrivește predicția după indiciile noi. Așa citește mai departe cu interes.', rau: 'Nu ne oprim și nu schimbăm textul. Ascultăm indiciile noi și facem o predicție nouă.' } },

  // Indiciu sau noroc?
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum o poveste mai scurtă. Tudor a semănat semințe de floarea-soarelui lângă gard. În fiecare zi le-a udat și a smuls buruienile din jurul lor.', s: { obiecte: TUDOR } },
  { c: 'B', poza: 'arata', t: 'Doi colegi au făcut predicții. Ioana spune: Cred că vor crește flori înalte, pentru că Tudor le îngrijește zilnic. Mihai spune: Cred că Tudor va primi un cățel.', s: { obiecte: COLEGI } },
  { c: 'B', q: { text: 'Care predicție se sprijină pe indicii din text?', rostit: null, var: ['a Ioanei', 'a lui Mihai'], corect: 'a Ioanei', bine: 'Corect! Ioana a pornit de la ce scrie: semințele și grija lui Tudor. Mihai nu are niciun indiciu, a ghicit la noroc.', rau: 'Textul vorbește despre semințe și despre grija lui Tudor, nu despre un cățel. Doar predicția Ioanei are un indiciu.' }, s: { obiecte: cu(COLEGI, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'O carte se numește „Ursulețul care nu putea dormi”. Ce vom afla probabil?', rostit: 'O carte se numește Ursulețul care nu putea dormi. Ce vom afla probabil?', var: ['cum a adormit ursulețul', 'cum se face pâinea', 'cum zboară avionul'], corect: 'cum a adormit ursulețul', bine: 'Bravo! Titlul ne spune care e problema ursulețului. Povestea va arăta, probabil, cum a reușit să adoarmă.', rau: 'Titlul este primul indiciu: ursulețul nu putea dormi. Probabil aflăm cum a reușit, până la urmă, să adoarmă.' }, s: { obiecte: [{ k: 'urs', e: '🐻', x: 312, y: 120, m: 100 }, { k: 'ct', w: 'Ursulețul care nu putea dormi', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 270 }] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem o predicție.', s: { obiecte: [], card: { titlu: '⭐ Facem predicții', randuri: ['Predicția: ce cred că va urma în text.', 'O sprijin pe indicii: titlul, faptele, personajele.', 'Spun ce cred și de ce: cred că, pentru că.', 'Verific citind mai departe.', 'Dacă nu se confirmă, fac o predicție nouă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Predicția spune ce va urma și se sprijină pe indiciile din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o predicție?', null, 'ce cred că va urma', ['ce s-a întâmplat deja', 'titlul textului']),
    e('Pe ce se sprijină o predicție bună?', null, 'pe indiciile din text', ['pe noroc', 'pe ce îmi doresc']),
    e('Cerul s-a întunecat și a început să tune. Mihai e departe de casă, fără umbrelă. Ce urmează probabil?', null, 'Mihai se va uda', ['Mihai va face plajă', 'va ninge cu fulgi mari'], 'Norii și tunetele anunță ploaia.'),
    e('Cu ce cuvinte începem o predicție?', null, 'Cred că', ['A fost odată', 'La sfârșit']),
    e('Predicția ta nu s-a confirmat. Ce faci?', null, 'fac o predicție nouă', ['mă opresc din citit', 'schimb textul'], 'Ascultăm indiciile noi și facem altă predicție.'),
    e('Cartea se numește Puiul de vulpe rătăcit. Ce vom afla probabil?', null, 'cum ajunge puiul acasă', ['cum se coace pâinea', 'cum crește grâul'], 'Titlul este primul indiciu.'),
  ];
}
