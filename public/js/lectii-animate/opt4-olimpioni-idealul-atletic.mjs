// Opțional „Viitorii olimpioni”, clasa a IV-a: idealul atletic în Grecia antică (omul „frumos și bun”, excelența,
// echilibrul dintre trup, minte și caracter; gloria, nu banii) și eroii Jocurilor de la Olympia: eroii din legende
// (Heracle, Pelops) și eroii întrecerilor, fără nume de sportivi. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-idealul-atletic', titlu: 'Idealul atletic și eroii de la Olympia', icon: '🏺', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-idealul-atletic-eroii'] };
export const CAPITOLE = ['Pornim', 'Frumos și bun', 'Eroii din legende', 'Eroii întrecerilor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const TREI = [
  ob('trup', '💪', 'trup puternic', 120, 150, 90), ob('minte', '🧠', 'minte ageră', 312, 150, 90), ob('suflet', '💛', 'suflet bun', 504, 150, 90),
  et('frumos', '„frumos și bun” = idealul grecilor', 312, 300, '#fde68a', 22),
];
const SCOALA = [ob('gim', '🤸', 'gimnastică', 140, 160, 80), ob('muz', '🎶', 'muzică și poezie', 312, 160, 80), ob('lit', '📜', 'citit și scris', 484, 160, 80), et('echil', 'echilibru', 312, 290, '#bbf7d0', 24)];
const LEGENDE = [ob('h', '🦁', 'Heracle: putere și curaj', 170, 150, 100), ob('p', '🐎', 'Pelops: cursa de care', 450, 150, 100), et('mit', 'eroi din mituri', 312, 300, '#ddd6fe', 22)];
const EROI = [
  et('e1', '🤼 luptătorul care purta un vițel pe umeri', 312, 80, '#bfdbfe', 20),
  et('e2', '🏃 alergătorul cu 12 cununi în 4 Jocuri', 312, 160, '#bfdbfe', 20),
  et('e3', '🐎 prima femeie pe lista câștigătorilor', 312, 240, '#bfdbfe', 20),
  et('e4', 'au învins muncind și respectând regulile', 312, 320, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm cum își imaginau grecii un om ideal și cine erau eroii Jocurilor de la Olympia.', s: { obiecte: [ob('vas', '🏺', 'vase pictate cu atleți', 200, 160, 110), ob('cununa', '🌿', 'eroii', 430, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Un om ideal era cel mai puternic, nu?' },

  // Frumos și bun
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu doar atât! Grecii admirau omul „frumos și bun”: cu un trup puternic și sănătos, cu o minte ageră și cu un suflet bun. Pentru ei, puterea fără bunătate nu era de admirat.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Ei mai prețuiau excelența: să dai tot ce ai mai bun în tot ce faci. Nu doar în sport, ci și la învățătură, în muzică și în purtarea față de ceilalți.', s: { obiecte: cu(TREI, 'frumos', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum arăta omul ideal pentru grecii antici?', var: ['puternic, isteț și bun la suflet', 'doar cel mai puternic', 'doar cel mai bogat'], corect: 'puternic, isteț și bun la suflet', bine: 'Corect! Trup, minte și suflet, toate trei în echilibru.', rau: 'Puterea sau bogăția singure nu ajungeau. Grecii admirau omul puternic, isteț și bun la suflet.' } },
  { c: 'B', poza: 'arata', t: 'De aceea, băieții greci învățau gimnastică, dar și muzică, poezie, citit și scris. Gimnaziul și palestra erau și locuri unde oamenii stăteau de vorbă și învățau unii de la alții. Romanii au spus mai târziu: minte sănătoasă în corp sănătos.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva important: olimpionii nu primeau bani la Olympia. Premiul era o cunună de frunze. Ei concurau pentru glorie, pentru cinstea lor și a cetății, și ca să fie ținuți minte.', s: { obiecte: [ob('cununa', '🌿', 'cununa', 200, 160, 100), et('glorie', 'glorie, nu bani', 430, 160, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Pentru ce concurau olimpionii antici?', var: ['pentru glorie și cinstea cetății', 'pentru un premiu mare în bani', 'ca să primească o mașină'], corect: 'pentru glorie și cinstea cetății', bine: 'Bravo! O cunună de măslin și gloria valorau pentru ei mai mult decât banii.', rau: 'La Olympia nu se dădeau bani. Atleții concurau pentru glorie și pentru cinstea cetății lor.' } },

  // Eroii din legende
  { cap: 2, c: 'B', poza: 'arata', t: 'Grecii aveau eroi din legende. Heracle era cel mai puternic dintre eroi: legenda spune că a făcut douăsprezece munci grele, cu putere, dar și cu istețime. Pelops a câștigat cursa de care. Atleții voiau să le semene.', s: { obiecte: LEGENDE } },
  { c: 'B', poza: 'arata', t: 'Pe vasele pictate și în statui, atleții apăreau puternici și liniștiți, cu cununa pe cap. Așa arăta, pentru greci, idealul: un om care și-a muncit trupul și mintea.', s: { obiecte: [ob('vas', '🏺', 'vase pictate', 200, 160, 100), ob('statuie', '🗿', 'statui de atleți', 430, 160, 100)] } },
  { c: 'B', q: { text: 'Heracle este un erou...', var: ['din legende', 'despre care avem acte și fotografii', 'al Jocurilor de iarnă'], corect: 'din legende', bine: 'Corect! Heracle e un erou din mituri, pe care atleții voiau să-l imite.', rau: 'Despre Heracle nu avem dovezi. El este un erou din legende.' } },

  // Eroii întrecerilor
  { cap: 3, c: 'B', poza: 'arata', t: 'Au existat și eroi adevărați ai întrecerilor. Despre un luptător dintr-un oraș din sudul Italiei se povestea că purta un vițel pe umeri în fiecare zi. Vițelul creștea, iar el se făcea tot mai puternic. A câștigat de multe ori la Olympia.', s: { obiecte: cu(EROI, 'e1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un alergător din insula Rodos a câștigat douăsprezece cununi, la patru ediții la rând. Iar o prințesă din Sparta a fost prima femeie trecută pe lista câștigătorilor: ea crescuse și pregătise caii care au câștigat cursa de care.', s: { obiecte: cu(EROI, ['e2', 'e3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar cum a ajuns pe listă, dacă femeile nu concurau?' },
  { c: 'B', poza: 'arata', t: 'La cursele de care, câștigătorul era stăpânul cailor, nu cel care ținea frâiele. Așa a câștigat ea. Ce au în comun toți acești eroi? Au muncit ani la rând, n-au renunțat și au învins respectând regulile.', s: { obiecte: cu(EROI, 'e4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se făcea tot mai puternic luptătorul din poveste?', var: ['purtând zilnic un vițel care creștea', 'dormind toată ziua', 'mâncând doar dulciuri'], corect: 'purtând zilnic un vițel care creștea', bine: 'Bravo! Puțin câte puțin, în fiecare zi: așa crește puterea.', rau: 'Puterea vine din antrenament. El purta zilnic un vițel, care creștea odată cu puterea lui.' } },
  { c: 'B', q: { text: 'Ce au în comun eroii de la Olympia?', var: ['muncă, răbdare și respect pentru reguli', 'noroc și atât', 'au trișat fără să fie prinși'], corect: 'muncă, răbdare și respect pentru reguli', bine: 'Corect! Un erou olimpic învinge muncind și jucând cinstit.', rau: 'Norocul nu ajunge, iar trișorii erau pedepsiți. Eroii au avut muncă, răbdare și respect pentru reguli.' } },
  { c: 'B', poza: 'arata', t: 'Și tu poți urma acest ideal: te miști zilnic, înveți cu drag, ești bun cu cei din jur și dai tot ce ai mai bun. Nu trebuie să câștigi o cunună ca să fii un mic olimpion.', s: { obiecte: cu(TREI, ['trup', 'minte', 'suflet'], { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte idealul atletic al grecilor.', s: { obiecte: [], card: { titlu: '⭐ Idealul atletic', randuri: ['Omul „frumos și bun”: trup, minte și suflet', 'Excelența: dai tot ce ai mai bun', 'Olimpionii concurau pentru glorie, nu pentru bani', 'Heracle și Pelops: eroi din legende', 'Eroii adevărați au muncit și au respectat regulile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Grecii admirau omul „frumos și bun”: trup puternic, minte ageră, suflet bun. Eroii de la Olympia au muncit, au avut răbdare și au respectat regulile.' });
  return [
    e('Excelența înseamnă să...', 'dai tot ce ai mai bun', ['câștigi orice ar fi', 'faci totul în grabă']),
    e('Pe lângă sport, băieții greci învățau și...', 'muzică și poezie', ['doar să alerge', 'să conducă mașina']),
    e('La Olympia, olimpionii primeau...', 'o cunună, nu bani', ['un sac de bani', 'o casă nouă']),
    e('Heracle era cunoscut pentru...', 'putere și curaj', ['lene', 'frică']),
    e('Prima femeie pe lista câștigătorilor a câștigat la...', 'cursa de care', ['luptă', 'alergare']),
    e('Un mic olimpion de azi...', 'se mișcă, învață și e bun cu ceilalți', ['stă doar la televizor', 'râde de cei care pierd']),
  ];
}
