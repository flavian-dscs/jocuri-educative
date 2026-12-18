// Limba și literatura română, clasa a III-a: adjectivul calificativ – arată însușirea unei ființe sau a unui lucru
// (cum este? cum sunt? ce fel de?): culoare, formă, mărime, gust, fel de a fi; locul lui lângă substantiv;
// se potrivește cu substantivul în gen și număr (harnic, harnică, harnici, harnice); adjective cu sens opus;
// adjectivele fac textul viu; găsim adjectivele dintr-un text original. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-adjectivul', titlu: 'Adjectivul: cum este?', icon: '🎨', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-adjectivul'] };
export const CAPITOLE = ['Pornim', 'Ce arată', 'Se potrivește', 'Textul viu', 'Regula'];

const MAR = [
  { k: 'em', e: '🍎', x: 312, y: 100, m: 110 },
  ...randCuv([['a1', 'roșu'], ['a2', 'rotund'], ['a3', 'dulce'], ['a4', 'zemos']], 260, { m: 28, bg: '#fde68a' }),
];
const FELURI = [
  ...[['culoarea', 'verde, albastru'], ['forma', 'rotund, ascuțit'], ['mărimea', 'uriaș, mititel'], ['gustul', 'acru, dulce'], ['felul de a fi', 'harnic, curajos']].flatMap(([a, b], i) => [
    { k: `f${i}`, w: a, box: true, bg: '#bfdbfe', m: 20, x: 170, y: 50 + i * 72 },
    { k: `g${i}`, w: b, box: true, bg: '#fde68a', m: 20, x: 440, y: 50 + i * 72 },
  ]),
];
// tabelul gen × număr pentru „harnic”
const HARNIC = [
  { k: 'h1', w: 'unul', m: 22, c: '#fde68a', x: 250, y: 50 },
  { k: 'h2', w: 'mai mulți', m: 22, c: '#fde68a', x: 480, y: 50 },
  { k: 'v1', e: '👦', x: 70, y: 150, m: 60 },
  { k: 'v2', e: '👧', x: 70, y: 280, m: 60 },
  { k: 'c1', w: 'băiat harnic', box: true, bg: '#bfdbfe', m: 22, x: 250, y: 150 },
  { k: 'c2', w: 'băieți harnici', box: true, bg: '#bfdbfe', m: 22, x: 480, y: 150 },
  { k: 'c3', w: 'fată harnică', box: true, bg: '#fbcfe8', m: 22, x: 250, y: 280 },
  { k: 'c4', w: 'fete harnice', box: true, bg: '#fbcfe8', m: 22, x: 480, y: 280 },
];
const TOAMNA = coloanaCuv([
  ['t1', 'Era o dimineață rece de toamnă.'],
  ['t2', 'Pe ramurile goale stăteau vrăbii zgribulite.'],
  ['t3', 'Doar un măr roșu strălucea în pom.'],
], 110, { m: 22 }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ai cunoscut substantivul, cuvântul care denumește. Azi îi cunoaștem prietenul cel mai bun, cuvântul care ne spune cum este: adjectivul.' },
  { c: 'C', poza: 'gandeste', t: 'Cuvintele care arată însușiri! Le știu de anul trecut: cum este?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Cuvântul care arată o însușire a unei ființe sau a unui lucru se numește adjectiv. Răspunde la întrebările: cum este? cum sunt? ce fel de? Cum este mărul? Roșu, rotund, dulce, zemos.', s: { obiecte: MAR } },
  { c: 'B', poza: 'arata', t: 'Adjectivul poate arăta culoarea, forma, mărimea, gustul sau felul de a fi al cuiva: harnic, curajos, blând.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Care cuvânt este adjectiv?', var: ['zemos', 'măr', 'mușcă'], corect: 'zemos', bine: 'Bravo! Zemos ne spune cum este mărul.', rau: 'Întrebăm: cum este mărul? Zemos. Acesta este adjectivul.' }, s: { obiecte: cu(MAR, 'a4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adjectivul stă lângă substantivul pe care îl descrie, de obicei după el: o pisică pufoasă. Uneori stă înainte: o frumoasă dimineață. Sau vine după cuvântul este: Pisica este pufoasă.', s: { obiecte: coloanaCuv([['p1', 'o pisică pufoasă'], ['p2', 'o frumoasă dimineață'], ['p3', 'Pisica este pufoasă.']], 110, { m: 28 }, 95) } },
  { c: 'B', q: { text: 'Care este adjectivul? „Ursul brun doarme în bârlog.”', rostit: 'Care este adjectivul în propoziția: ursul brun doarme în bârlog?', var: ['brun', 'ursul', 'doarme'], corect: 'brun', bine: 'Corect! Cum este ursul? Brun.', rau: 'Întrebăm: cum este ursul? Brun. Acesta este adjectivul.' }, s: { obiecte: [{ k: 'em', e: '🐻', x: 312, y: 110, m: 100 }, { k: 'fr', w: 'Ursul brun doarme în bârlog.', box: true, m: 28, x: 312, y: 270 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Adjectivul se potrivește cu substantivul pe care îl descrie. Băiat harnic, dar fată harnică. Băieți harnici, fete harnice. Își schimbă forma după gen și după număr.', s: { obiecte: HARNIC } },
  { c: 'C', poza: 'gandeste', t: 'Deci adjectivul își schimbă haina după substantiv, ca să se potrivească!', s: { obiecte: cu(HARNIC, ['c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Florile sunt …', rostit: 'Ce cuvânt se potrivește? Florile sunt, cum?', var: ['parfumate', 'parfumat', 'parfumată'], corect: 'parfumate', bine: 'Bravo! Florile sunt multe și de genul feminin: parfumate.', rau: 'Florile sunt mai multe, de genul feminin. Spunem: florile sunt parfumate.' }, s: { obiecte: [{ k: 'em', e: '🌸🌼🌷', x: 312, y: 160, m: 100 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Adjectivele fac un text viu. Compară. Am văzut un câine. Sau: Am văzut un câine mic, cu blana creață și cu ochi jucăuși. Pe care ți-l imaginezi mai bine?', s: { obiecte: [{ k: 'x1', w: 'Am văzut un câine.', box: true, m: 24, x: 312, y: 120 }, { k: 'x2', w: 'Am văzut un câine mic, cu blana creață și cu ochi jucăuși.', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Multe adjective au o pereche cu sens opus: mare și mic, cald și rece, vesel și trist, harnic și leneș.', s: { obiecte: [...randCuv([['o1', 'mare'], ['o2', 'cald'], ['o3', 'vesel']], 140, { m: 30, bg: '#fde68a' }), ...randCuv([['o4', 'mic'], ['o5', 'rece'], ['o6', 'trist']], 270, { m: 30, bg: '#bfdbfe' })] } },
  { c: 'B', q: { text: 'Care este opusul lui „harnic”?', rostit: 'Care adjectiv are sens opus cuvântului harnic?', var: ['leneș', 'vesel', 'înalt'], corect: 'leneș', bine: 'Corect! Harnic și leneș au sensuri opuse.', rau: 'Opusul lui harnic este leneș.' } },
  { c: 'B', poza: 'arata', t: 'Acum un mic text despre toamnă. Citește-l și caută cuvintele care ne spun cum sunt lucrurile.', s: { obiecte: TOAMNA } },
  { c: 'B', q: { text: 'Care sunt adjectivele din rândul al doilea?', var: ['goale, zgribulite', 'ramurile, vrăbii', 'stăteau, pe'], corect: 'goale, zgribulite', bine: 'Bravo! Cum sunt ramurile? Goale. Cum sunt vrăbiile? Zgribulite.', rau: 'Întrebăm: cum sunt ramurile? Goale. Cum sunt vrăbiile? Zgribulite.' }, s: { obiecte: cu(TOAMNA, 't2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'În primul rând: dimineață rece. Iar în ultimul rând: măr roșu!', s: { obiecte: cu(TOAMNA, ['t1', 't3'], { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este adjectivul.', s: { obiecte: [], card: { titlu: '⭐ Adjectivul', randuri: ['Arată însușirea unei ființe sau a unui lucru: roșu, dulce, harnic.', 'Răspunde la întrebările: cum este? cum sunt? ce fel de?', 'Se potrivește cu substantivul: băiat harnic, fete harnice.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adjectivul răspunde la întrebarea: cum este?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care cuvânt este adjectiv?', null, 'curajos', ['cavaler', 'luptă']),
    e('Care cuvânt este adjectiv?', null, 'acru', ['lămâie', 'stoarce']),
    e('Adjectivul din „Lacul albastru strălucește.”', 'Care este adjectivul din propoziția: lacul albastru strălucește?', 'albastru', ['lacul', 'strălucește']),
    e('Casa este …', 'Ce cuvânt se potrivește? Casa este, cum?', 'înaltă', ['înalt', 'înalte'], 'Casa este una și e de genul feminin: înaltă.'),
    e('Opusul lui „cald” este…', 'Care adjectiv are sens opus cuvântului cald?', 'rece', ['fierbinte', 'mare']),
    e('Copiii sunt …', 'Ce cuvânt se potrivește? Copiii sunt, cum?', 'veseli', ['vesel', 'veselă']),
  ];
}
