// Educație nutrițională (opțional), clasa pregătitoare: Preparăm hrana: de la fructe curățate la gustări sănătoase. Profesor: Labo.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-preparate-simple', titlu: 'Preparăm hrana: de la fructe curățate la gustări sănătoase', icon: '🥗', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-preparate-simple'] };
export const CAPITOLE = ['Pornim', 'Curățăm și tăiem', 'Preparate reci', 'Preparate calde', 'Gustări', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum se pregătește mâncarea.' },
  { c: 'C', poza: 'bucuros', t: 'Super! Eu vreau să fac o salată.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi spălăm mâinile, apoi fructele și legumele.', s: { obiecte: rand([['sapun', '🧼', 'mâini'], ['apa', '🚰', 'fructe']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Banana și portocala se decojesc. Morcovul se curăță de coajă.', s: { obiecte: rand([['banana', '🍌', 'decojim'], ['portocala', '🍊', 'decojim'], ['morcov', '🥕', 'curățăm']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Tăiem doar cu un adult lângă noi. Din portocale stoarse facem suc.', s: { obiecte: [{ k: 'portocala', e: '🍊', x: 200, y: 150, m: 100 }, { k: 'sageata', e: '➡️', x: 312, y: 150, m: 60 }, { k: 'suc', box: true, w: 'suc stors', bg: '#ffe0b2', c: '#e65100', x: 430, y: 150, m: 30 }] } },
  { c: 'B', q: { text: 'Ce facem cu banana înainte s-o mâncăm?', var: ['o decojim', 'o fierbem', 'o prăjim'], corect: 'o decojim', bine: 'Corect! Banana se decojește.', rau: 'Banana o decojim, apoi o mâncăm.' }, s: { obiecte: [{ k: 'banana', e: '🍌', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Preparatele reci nu se gătesc la foc. Așa sunt salatele și sendvișurile.', s: { obiecte: rand([['salata', '🥗', 'salată'], ['sendvis', '🥪', 'sendviș']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Un sendviș: pâine, brânză, roșie și o frunză de salată.', s: { obiecte: rand([['paine', '🍞'], ['branza', '🧀'], ['rosie', '🍅'], ['salata', '🥬']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Care este un preparat rece?', var: ['salata', 'supa', 'omleta'], corect: 'salata', bine: 'Bravo! Salata nu se gătește la foc.', rau: 'Salata și sendvișul sunt preparate reci.' }, s: { obiecte: [{ k: 'salata', e: '🥗', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Preparatele calde le gătește un adult: supă de vită, pui la grătar, păstrăv la cuptor.', s: { obiecte: rand([['supa', '🍲', 'supă'], ['pui', '🍗', 'pui la grătar'], ['pastrav', '🐟', 'păstrăv']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ouăle pot fi fierte tari, fierte moi sau făcute omletă.', s: { obiecte: rand([['tare', '🥚', 'fiert tare'], ['moale', '🥚', 'fiert moale'], ['omleta', '🍳', 'omletă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Din fructe fierte facem compot. Din linte facem supă, iar din fasole, ciorbă.', s: { obiecte: randCuv([['compot', 'compot'], ['linte', 'supă de linte'], ['fasole', 'ciorbă de fasole']], 150, { m: 26 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și ceaiul cum se face?' },
  { c: 'B', poza: 'arata', t: 'Un adult toarnă apă fierbinte peste plante. Așteptăm să se răcească, apoi îl bem.', s: { obiecte: [{ k: 'ceai', e: '🍵', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cine gătește la foc?', var: ['un adult', 'copilul, singur', 'nimeni'], corect: 'un adult', bine: 'Corect! La foc gătește un adult. Noi putem ajuta.', rau: 'Mâncarea caldă o gătește un adult. Noi putem ajuta.' }, s: { obiecte: [{ k: 'oala', e: '🍲', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'O gustare dulce și sănătoasă: iaurt cu fructe sau biscuiți din ovăz cu banane.', s: { obiecte: [{ k: 'iaurt', e: '🥣', l: 'iaurt cu fructe', x: 200, y: 150, m: 90 }, { k: 'biscuiti', e: '🍪', l: 'ovăz și banane', x: 424, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Mai putem gusta brânză proaspătă cu legume sau lapte cu cacao.', s: { obiecte: rand([['branza', '🧀', 'brânză'], ['legume', '🥒', 'legume'], ['cacao', '🥛', 'lapte cu cacao']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce gustare sănătoasă putem face?', var: ['iaurt cu fructe', 'multe bomboane', 'suc cu bule'], corect: 'iaurt cu fructe', bine: 'Bravo! Iaurtul cu fructe e gustos și sănătos.', rau: 'Iaurtul cu fructe este o gustare sănătoasă.' }, s: { obiecte: [{ k: 'iaurt', e: '🥣', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Fă acasă, cu un adult, o salată de fructe: spălăm, decojim, tăiem și amestecăm.', s: { obiecte: rand([['mar', '🍎'], ['banana', '🍌'], ['portocala', '🍊'], ['castron', '🥣']], 150, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac iaurt cu afine și banană!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Preparăm hrana', randuri: ['Spăl, decojesc, tai – cu un adult', 'Reci: salate, sendvișuri', 'Calde: supe, ouă, compot – gătite de un adult', 'Gustare: iaurt cu fructe'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Preparatele reci nu se gătesc. Pe cele calde le gătește un adult.' });
  return [
    e('🍌 Banana o...', 'decojim', ['fierbem', 'prăjim']),
    e('🍊 Din portocale stoarse facem...', 'suc', ['supă', 'pâine']),
    e('🥪 Sendvișul este un preparat...', 'rece', ['fiert', 'copt']),
    e('🍳 Omleta se face din...', 'ouă', ['mere', 'pâine']),
    e('Compotul se face din...', 'fructe', ['carne', 'pâine']),
    e('Ciorba de fasole este un preparat...', 'cald', ['rece', 'crud']),
    e('Când tăiem, lângă noi este...', 'un adult', ['nimeni', 'o pisică']),
    e('🥣 Iaurtul cu fructe este...', 'o gustare sănătoasă', ['un sendviș', 'o ciorbă']),
    e('Înainte să pregătim mâncarea, spălăm...', 'mâinile', ['podeaua', 'pantofii']),
  ];
}
