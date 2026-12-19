// Limba și literatura română, clasa a III-a (varianta Completă): adjectivul calificativ – definiția exactă (arată
// însușirea unei ființe, a unui lucru sau a unui fenomen al naturii), întrebările cum este? cum sunt? ce fel de?;
// felurile de însușiri (culoare, formă, mărime, gust, miros, fel de a fi, vremea); locul lângă substantiv, mai multe
// adjective pe lângă același substantiv; acordul în gen și număr: adjective cu patru forme (vesel) și cu două
// (mare, verde); scrierea la plural: înalt – înalți, frumos – frumoși, verde – verzi, negru – negri; perechi cu
// sens opus, unele cu „ne-” (atent – neatent); capcane: adjective care nu își schimbă forma (roz, maro, gri), același
// cuvânt substantiv sau adjectiv (roșul – mărul roșu), adjectivul față de verb; aplicăm: găsim adjectivele dintr-un
// text original și descriem un animal. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-adjectivul-complet', baza: 'cl3-adjectivul', titlu: 'Adjectivul: cum este?', icon: '🎨', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-adjectivul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const FULAR = [
  { k: 'em', e: '🧣', x: 312, y: 100, m: 100 },
  { k: 'x1', w: 'Am cumpărat un fular.', box: true, m: 24, x: 312, y: 220 },
  { k: 'x2', w: 'Am cumpărat un fular lung, moale, cu dungi verzi.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 310 },
];
const FELURI = [
  ...[['culoarea', 'verde, albastru'], ['forma', 'rotund, ascuțit'], ['mărimea', 'uriaș, mititel'], ['gustul, mirosul', 'acru, parfumat'], ['felul de a fi', 'harnic, curajos'], ['vremea', 'rece, ploios']].flatMap(([a, b], i) => [
    { k: `f${i}`, w: a, box: true, bg: '#bfdbfe', m: 18, x: 170, y: 45 + i * 63 },
    { k: `g${i}`, w: b, box: true, bg: '#fde68a', m: 18, x: 440, y: 45 + i * 63 },
  ]),
];
// tabelul gen × număr pentru „vesel”
const VESEL = [
  { k: 'h1', w: 'unul', m: 22, c: '#fde68a', x: 250, y: 50 },
  { k: 'h2', w: 'mai mulți', m: 22, c: '#fde68a', x: 480, y: 50 },
  { k: 'v1', e: '👦', x: 70, y: 150, m: 60 },
  { k: 'v2', e: '👧', x: 70, y: 280, m: 60 },
  { k: 'c1', w: 'copil vesel', box: true, bg: '#bfdbfe', m: 22, x: 250, y: 150 },
  { k: 'c2', w: 'copii veseli', box: true, bg: '#bfdbfe', m: 22, x: 480, y: 150 },
  { k: 'c3', w: 'fată veselă', box: true, bg: '#fbcfe8', m: 22, x: 250, y: 280 },
  { k: 'c4', w: 'fete vesele', box: true, bg: '#fbcfe8', m: 22, x: 480, y: 280 },
];
const DOUA_FORME = [
  { k: 'h1', w: 'unul', m: 22, c: '#fde68a', x: 250, y: 50 },
  { k: 'h2', w: 'mai mulți', m: 22, c: '#fde68a', x: 480, y: 50 },
  { k: 'c1', w: 'om mare', box: true, bg: '#bfdbfe', m: 22, x: 250, y: 130 },
  { k: 'c2', w: 'oameni mari', box: true, bg: '#bfdbfe', m: 22, x: 480, y: 130 },
  { k: 'c3', w: 'casă mare', box: true, bg: '#fbcfe8', m: 22, x: 250, y: 210 },
  { k: 'c4', w: 'case mari', box: true, bg: '#fbcfe8', m: 22, x: 480, y: 210 },
  { k: 'c5', w: 'frunză verde', box: true, bg: '#bbf7d0', m: 22, x: 250, y: 300 },
  { k: 'c6', w: 'frunze verzi', box: true, bg: '#bbf7d0', m: 22, x: 480, y: 300 },
];
const SCRIERE = coloanaCuv([
  ['s1', 'înalt → înalți   (t devine ț)'],
  ['s2', 'frumos → frumoși   (s devine ș)'],
  ['s3', 'verde → verzi   (d devine z)'],
  ['s4', 'negru → ochi negri   (un singur i)'],
], 80, { m: 22, bg: '#e0f2fe' }, 80);
const IARNA = coloanaCuv([
  ['t1', 'Dimineața era geroasă și senină.'],
  ['t2', 'Pe derdelușul alb, copiii veseli trăgeau săniuțe roșii.'],
  ['t3', 'Un cățel mic și zburdalnic alerga după ei.'],
], 110, { m: 19 }, 90);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm pe larg cu adjectivul, cuvântul care colorează textele. Aflăm ce arată, cum își schimbă forma și cum îl scriem corect.' },
  { c: 'C', poza: 'gandeste', t: 'Adjectivul răspunde la întrebarea cum este? Asta știu!' },
  { c: 'B', poza: 'arata', t: 'Bine! Hai să vedem de ce avem nevoie de el. Îți spun: am cumpărat un fular. Acum altfel: am cumpărat un fular lung, moale, cu dungi verzi. Pe care ți-l imaginezi mai bine?', s: { obiecte: FULAR } },
  { c: 'C', poza: 'bucuros', t: 'Pe al doilea! Parcă îl văd în fața ochilor, cu dungile lui verzi.', s: { obiecte: cu(FULAR, 'x2', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Adjectivul este partea de vorbire care arată însușirea unei ființe, a unui lucru sau a unui fenomen al naturii. Pentru că arată o calitate, o însușire, se numește adjectiv calificativ.', s: { obiecte: [{ k: 'd1', w: 'Adjectivul arată însușirea', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 110 }, { k: 'd2', w: 'unei ființe, a unui lucru, a unui fenomen.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 170 }, { k: 'd3', w: 'cum este? cum sunt? ce fel de?', box: true, bg: '#fde68a', m: 24, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Îl găsim cu întrebările: cum este? cum sunt? ce fel de? Cum este fularul? Lung și moale. Ce fel de dungi are? Verzi. Lung, moale și verzi sunt adjective.', s: { obiecte: cu(FULAR, 'x2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adjectivul arată multe feluri de însușiri: culoarea, forma, mărimea, gustul, mirosul, felul de a fi al cuiva. Și fenomenele naturii au însușiri: o ploaie rece, un vânt puternic.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Ce însușire arată adjectivul „parfumat”?', rostit: 'Ce însușire arată adjectivul parfumat?', var: ['mirosul', 'culoarea', 'mărimea'], corect: 'mirosul', bine: 'Bravo! O floare parfumată are un miros plăcut.', rau: 'Parfumat ne spune cum miroase ceva. Arată mirosul.' }, s: { obiecte: cu(FELURI, ['f3', 'g3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adjectivul însoțește un substantiv. Cel mai des stă după el: un nor alb. Uneori stă înainte: o veche poveste. Alteori e legat de substantiv prin cuvântul este: Cerul este senin.', s: { obiecte: coloanaCuv([['p1', 'un nor alb'], ['p2', 'o veche poveste'], ['p3', 'Cerul este senin.']], 110, { m: 28 }, 95) } },
  { c: 'B', q: { text: 'Care e adjectivul? „Bunica are o grădină mare.”', rostit: 'Care este adjectivul în propoziția: bunica are o grădină mare?', var: ['mare', 'grădină', 'are'], corect: 'mare', bine: 'Corect! Cum este grădina? Mare.', rau: 'Întrebăm: cum este grădina? Mare. Grădină denumește un loc, iar are arată o acțiune.' }, s: { obiecte: [{ k: 'em', e: '👵🌻', x: 312, y: 110, m: 90 }, { k: 'fr', w: 'Bunica are o grădină mare.', box: true, m: 28, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'Un substantiv poate avea mai multe adjective: o zi senină, caldă și liniștită. Le despărțim prin virgulă, iar pe ultimul îl legăm cu și.', s: { obiecte: [{ k: 'em', e: '☀️', x: 312, y: 110, m: 100 }, { k: 'fr', w: 'o zi senină, caldă și liniștită', box: true, bg: '#fde68a', m: 26, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'Multe adjective au perechi cu sens opus. Unele sunt cuvinte diferite: vesel și trist, harnic și leneș. Altele primesc ne în față: atent și neatent, fericit și nefericit.', s: { obiecte: [...randCuv([['o1', 'vesel'], ['o2', 'harnic'], ['o3', 'atent']], 140, { m: 28, bg: '#fde68a' }), ...randCuv([['o4', 'trist'], ['o5', 'leneș'], ['o6', 'neatent']], 270, { m: 28, bg: '#bfdbfe' })] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Adjectivul se acordă cu substantivul: își potrivește forma după gen și după număr. Adjectivul vesel are patru forme: copil vesel, fată veselă, copii veseli, fete vesele.', s: { obiecte: VESEL } },
  { c: 'B', poza: 'arata', t: 'Nu toate adjectivele au patru forme. Mare are doar două: om mare și casă mare, dar oameni mari și case mari. La fel verde: frunză verde, frunze verzi.', s: { obiecte: DOUA_FORME } },
  { c: 'B', poza: 'arata', t: 'Încearcă tu. Brazii din parc sunt, cum? Folosește adjectivul înalt.', s: { obiecte: [{ k: 'em', e: '🌲🌲🌲', x: 312, y: 150, m: 100 }, { k: 'fr', w: 'Brazii sunt … (înalt)', box: true, m: 28, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Brazii sunt înalți. Îl scriu cu t, la fel ca înalt.' },
  { c: 'B', poza: 'arata', t: 'Ai spus foarte bine! Dar la scris, înainte de i, litera t devine ț: înalți. La fel, s devine ș: frumos, frumoși. Iar d devine z: verde, verzi.', s: { obiecte: SCRIERE } },
  { c: 'B', q: { text: 'Cum scriem corect? Ardeii sunt …', rostit: 'Cum scriem corect? Ardeii sunt, cum? Verde.', var: ['verzi', 'verde', 'verdi'], corect: 'verzi', bine: 'Bravo! La plural, verde devine verzi: litera d se schimbă în z.', rau: 'Ardeii sunt mai mulți, deci folosim pluralul. Verde devine verzi, cu z.' }, s: { obiecte: [{ k: 'em', e: '🫑🫑', x: 312, y: 160, m: 110 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unele adjective nu își schimbă deloc forma. Spunem rochie roz și rochii roz, pantof maro și pantofi maro, nor gri și nori gri.', s: { obiecte: coloanaCuv([['i1', 'rochie roz → rochii roz'], ['i2', 'pantof maro → pantofi maro'], ['i3', 'nor gri → nori gri']], 110, { m: 26, bg: '#fde68a' }, 90) } },
  { c: 'B', q: { text: 'Care adjectiv nu își schimbă forma?', rostit: null, var: ['maro', 'mic', 'vesel'], corect: 'maro', bine: 'Corect! Un ghiozdan maro, două ghiozdane maro: forma rămâne la fel.', rau: 'Mic devine mici, vesel devine veseli. Maro rămâne la fel: un ghiozdan maro, două ghiozdane maro.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: același cuvânt poate fi adjectiv sau substantiv. În mărul roșu, roșu ne spune cum este mărul: e adjectiv. Dar în Îmi place roșul, roșul denumește o culoare: e substantiv.', s: { obiecte: [{ k: 'a1', w: 'mărul roșu: cum este?', box: true, bg: '#fde68a', m: 24, x: 312, y: 130 }, { k: 'a2', w: 'Îmi place roșul: ce?', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'În „Am un fular albastru”, cuvântul albastru este…', rostit: 'În propoziția: am un fular albastru, cuvântul albastru este adjectiv sau substantiv?', var: ['adjectiv', 'substantiv'], corect: 'adjectiv', bine: 'Bravo! Cum este fularul? Albastru. Arată o însușire.', rau: 'Întrebăm: cum este fularul? Albastru. Răspunde la întrebarea cum este?, deci e adjectiv.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu orice cuvânt de lângă un substantiv este adjectiv. În copilul aleargă, cuvântul aleargă spune ce face copilul: este verb. Adjectivul spune cum este cineva, nu ce face.' },
  { c: 'B', q: { text: 'Care cuvânt este adjectiv?', rostit: null, var: ['grăbit', 'grăbește', 'grabă'], corect: 'grăbit', bine: 'Bravo! Grăbit spune cum este cineva: un om grăbit.', rau: 'Grăbește arată ce face cineva, iar graba denumește ceva. Grăbit spune cum este: un om grăbit.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un mic text despre o zi de iarnă. Citește-l și caută adjectivele: cuvintele care ne spun cum sunt lucrurile și ființele.', s: { obiecte: IARNA } },
  { c: 'C', poza: 'gandeste', t: 'În primul rând: geroasă și senină. Ne spun cum era dimineața!', s: { obiecte: cu(IARNA, 't1', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte adjective sunt în rândul al doilea?', rostit: null, var: [3, 2, 4], corect: 3, bine: 'Bravo! Derdelușul alb, copiii veseli, săniuțe roșii: trei adjective.', rau: 'Întrebăm: cum este derdelușul? Alb. Cum sunt copiii? Veseli. Ce fel de săniuțe? Roșii. Sunt trei adjective.' }, s: { obiecte: cu(IARNA, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ultimul rând are două adjective pentru același cățel: mic și zburdalnic. Vezi cât de vie devine scena?', s: { obiecte: cu(IARNA, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău să descrii. Alege un animal și spune cum este, cu cel puțin trei adjective.', s: { obiecte: [{ k: 'em', e: '🐇', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Iepurașul meu este alb, pufos și jucăuș. Are urechi lungi și ochi negri.' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai folosit cinci adjective și toate se potrivesc. Când scrii, ochi negri are un singur i la sfârșit: negri.', s: { obiecte: [{ k: 'em', e: '🐇', x: 312, y: 120, m: 110 }, { k: 'fr', w: 'alb, pufos, jucăuș; urechi lungi, ochi negri', box: true, bg: '#fde68a', m: 20, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Ce formă se potrivește? Iepurașul are o blană …', rostit: 'Ce formă se potrivește? Iepurașul are o blană, cum? Pufos.', var: ['pufoasă', 'pufos', 'pufoase'], corect: 'pufoasă', bine: 'Corect! Blana este una și e de genul feminin: o blană pufoasă.', rau: 'Spunem o blană, deci genul feminin, singular: o blană pufoasă.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este adjectivul.', s: { obiecte: [], card: { titlu: '⭐ Adjectivul calificativ', randuri: ['Arată însușirea unei ființe, a unui lucru sau a unui fenomen.', 'Răspunde la întrebările: cum este? cum sunt? ce fel de?', 'Se acordă cu substantivul în gen și număr: fată veselă, copii veseli.', 'Atenție la scriere: înalți, frumoși, verzi, ochi negri.', 'Unele nu își schimbă forma: roz, maro, gri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adjectivul răspunde la întrebarea: cum este?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care cuvânt este adjectiv?', null, 'liniștit', ['liniște', 'liniștește']),
    e('La ce întrebare răspunde adjectivul?', null, 'cum este?', ['ce face?', 'cine este?']),
    e('Adjectivul din „Vântul rece bate.”', 'Care este adjectivul din propoziția: vântul rece bate?', 'rece', ['vântul', 'bate']),
    // mediu
    e('Fetele sunt …', 'Ce cuvânt se potrivește? Fetele sunt, cum? Harnic.', 'harnice', ['harnic', 'harnici'], 'Fetele sunt mai multe și de genul feminin.'),
    e('Cum scriem corect? Brazii sunt …', 'Cum scriem corect? Brazii sunt, cum? Înalt.', 'înalți', ['înalti', 'înaltă'], 'La plural, înainte de i, litera t devine ț.'),
    e('Opusul lui „fericit” este…', 'Care adjectiv are sens opus cuvântului fericit?', 'nefericit', ['vesel', 'fericită'], 'Unele adjective primesc ne în față și capătă sens opus.'),
    // de gândire
    e('Câte adjective sunt în „un câine mare, negru și blând”?', 'Câte adjective sunt în: un câine mare, negru și blând?', 3, [2, 1], 'Întreabă: cum este câinele?'),
    e('În „Albul zăpezii strălucește”, cuvântul albul este…', 'În propoziția: albul zăpezii strălucește, cuvântul albul este substantiv sau adjectiv?', 'substantiv', ['adjectiv'], 'Albul denumește o culoare. Nu răspunde la întrebarea cum este?'),
  ];
}
