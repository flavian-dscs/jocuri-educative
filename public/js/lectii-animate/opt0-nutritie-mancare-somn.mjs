// Educație nutrițională (opțional), clasa pregătitoare: Ce mâncăm seara, ca să dormim bine. Profesor: Labo.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-mancare-somn', titlu: 'Ce mâncăm seara, ca să dormim bine', icon: '🌙', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-mancare-si-somn'] };
export const CAPITOLE = ['Pornim', 'Bune pentru seară', 'Mai bine nu seara', 'Regula'];

const box = (k, w, x, y = 150, alt = {}) => ({ k, box: true, w, bg: '#ede7f6', c: '#4527a0', x, y, m: 28, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce mâncăm seara, ca să dormim bine.' },
  { c: 'C', poza: 'gandeste', t: 'Mâncarea are legătură cu somnul?' },
  { c: 'B', poza: 'arata', t: 'Da! Unele alimente ne liniștesc. Altele ne țin treji.', s: { obiecte: rand([['luna', '🌙'], ['somn', '😴']], 150, { m: 110 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Seara sunt bune laptele, iaurtul și banana. Ne ajută să ne liniștim.', s: { obiecte: rand([['lapte', '🥛', 'lapte'], ['iaurt', '🥣', 'iaurt'], ['banana', '🍌', 'banană']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Bune sunt și nucile, migdalele, semințele și spanacul. Ele ajută corpul să se odihnească.', s: { obiecte: [box('nuci', 'nuci', 100), box('migdale', 'migdale', 250), { k: 'seminte', e: '🌻', l: 'semințe', x: 390, y: 150, m: 70 }, { k: 'spanac', e: '🥬', l: 'spanac', x: 530, y: 150, m: 70 }] } },
  { c: 'B', q: { text: 'Ce e bun seara, înainte de culcare?', var: ['un pahar cu lapte', 'o cafea', 'o băutură energizantă'], corect: 'un pahar cu lapte', bine: 'Corect! Laptele ne ajută să ne liniștim.', rau: 'Laptele, iaurtul și banana sunt bune seara.' }, s: { obiecte: [{ k: 'lapte', e: '🥛', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să beau lapte cald?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Laptele îl încălzește un adult.', s: { obiecte: [{ k: 'lapte', e: '🥛', l: 'lapte cald', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cafeaua și băuturile energizante ne țin treji. Ele nu sunt pentru copii.', s: { obiecte: [{ k: 'cafea', e: '☕', x: 200, y: 150, m: 100, tai: true }, box('energ', 'băuturi energizante', 430, 150, { tai: true })] } },
  { c: 'B', poza: 'arata', t: 'Și ciocolata ne poate ține treji. Seara, e mai bine fără ea.', s: { obiecte: [{ k: 'ciocolata', e: '🍫', l: 'mai bine ziua', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Mâncarea grasă și prăjită e grea pentru burtică. Seara ne împiedică să dormim liniștit.', s: { obiecte: [{ k: 'prajeli', e: '🍟', l: 'grea seara', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce nu bem seara?', var: ['cafea', 'apă', 'lapte'], corect: 'cafea', bine: 'Bravo! Cafeaua ne ține treji.', rau: 'Cafeaua ne ține treji. Ea nu este pentru copii.' }, s: { obiecte: [{ k: 'cafea', e: '☕', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum e bine să fie cina?', var: ['ușoară', 'foarte grasă', 'prăjită'], corect: 'ușoară', bine: 'Corect! O cină ușoară ne ajută să dormim.', rau: 'Seara alegem o cină ușoară, nu grasă sau prăjită.' }, s: { obiecte: [{ k: 'luna', e: '🌙', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Luăm cina mai devreme, nu chiar înainte să ne culcăm.', s: { obiecte: rand([['cina', '🍽️', 'cina'], ['ceas', '🕗', 'apoi'], ['pat', '🛏️', 'somnul']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce gustare e bună seara?', var: ['iaurt cu banană', 'o ciocolată mare', 'cartofi prăjiți'], corect: 'iaurt cu banană', bine: 'Bravo! Iaurtul cu banană e o gustare liniștitoare.', rau: 'Seara alegem iaurt, lapte sau banană.' }, s: { obiecte: rand([['iaurt', '🥣'], ['banana', '🍌']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Desenează pe o foaie o cină ușoară, cu alimente bune pentru somn.', s: { obiecte: [{ k: 'foaie', e: '📝', x: 230, y: 150, m: 100 }, { k: 'creion', e: '🖍️', x: 420, y: 150, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez un iaurt cu banană și o lună zâmbitoare!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi! Noapte bună!', s: { obiecte: [], card: { titlu: '⭐ Seara, ca să dorm bine', randuri: ['Da: lapte, iaurt, banane, nuci', 'Da: spanac, semințe, migdale', 'Nu: cafea, băuturi energizante', 'Seara fără ciocolată și prăjeli'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Seara: lapte, iaurt, banane, nuci. Fără cafea, ciocolată sau prăjeli.' });
  return [
    e('🥛 Seara, laptele ne ajută să...', 'ne liniștim', ['sărim', 'strigăm']),
    e('☕ Cafeaua ne ține...', 'treji', ['adormiți', 'flămânzi']),
    e('🍌 Seara e bună o...', 'banană', ['cafea', 'băutură energizantă']),
    e('Cina e bine să fie...', 'ușoară', ['grasă', 'prăjită']),
    e('Băuturile energizante sunt pentru copii?', 'nu', ['da', 'doar seara']),
    e('Ce e bun pentru somn?', 'iaurtul', ['cafeaua', 'cartofii prăjiți']),
    e('🍫 Ciocolata o mâncăm mai bine...', 'ziua', ['seara, în pat', 'noaptea']),
    e('Care aliment e bun seara?', 'migdalele', ['cafeaua', 'prăjelile']),
    e('🍟 Mâncarea prăjită, seara, e...', 'grea pentru burtică', ['bună pentru somn', 'ușoară ca fulgul']),
  ];
}
