// Dezvoltare personală, clasa pregătitoare: Cum ne pregătim să învățăm – materialele, atenția, pauza. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-pregatim-invatam', titlu: 'Gata de învățat: materialele, atenția și pauza', icon: '✏️', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-cum-ne-pregatim-sa-invatam'] };
export const CAPITOLE = ['Pornim', 'Pregătim', 'Atenția', 'Pauza'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Știi care e secretul unui școlar isteț? Se pregătește înainte să învețe.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi oprim jocul. Apoi pregătim pe bancă tot ce ne trebuie: caietul, creionul, guma.', s: { obiecte: rand([['caiet', '📒', 'caiet'], ['creion', '✏️', 'creion'], ['guma', '🧽', 'gumă']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce punem pe bancă la ora de scris?', var: ['caietul și creionul', 'mingea', 'tableta cu jocuri'], corect: 'caietul și creionul', bine: 'Bravo! Avem tot ce ne trebuie.', rau: 'La scris ne trebuie caietul și creionul.' }, s: { obiecte: [{ k: 'd', e: '📝', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să fim atenți, ne uităm la doamna învățătoare, ascultăm și facem un singur lucru odată.', s: { obiecte: [{ k: 'd', e: '👀', x: 312, y: 130, m: 120 }, { k: 'w', w: 'Sunt atent', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar acasă, când fac tema, televizorul e pornit...' },
  { c: 'B', poza: 'arata', t: 'Atunci îl oprim! Televizorul și jocurile ne fură atenția. Facem tema într-un loc liniștit.', s: { obiecte: rand([['tv', '📺', 'opresc'], ['sag', '→'], ['carte', '📖', 'învăț']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Ce oprim când facem tema?', var: ['televizorul', 'lampa', 'respirația'], corect: 'televizorul', bine: 'Corect! Așa suntem atenți la temă.', rau: 'Oprim televizorul ca să fim atenți.' }, s: { obiecte: [{ k: 'd', e: '📺', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După ce lucrăm, facem o pauză scurtă: ne întindem, bem apă și respirăm. Apoi continuăm cu forțe noi!', s: { obiecte: coloanaCuv([['p1', '1. lucrez'], ['p2', '2. pauză scurtă'], ['p3', '3. continui']], 130, {}, 70) } },
  { c: 'B', q: { text: 'Ce facem în pauza de învățat?', var: ['ne întindem și bem apă', 'ne culcăm până seara', 'ne certăm'], corect: 'ne întindem și bem apă', bine: 'Da! O pauză scurtă ne odihnește.', rau: 'În pauză ne întindem și bem apă.' } },
  { c: 'B', poza: 'arata', t: 'Ține minte pașii unui școlar isteț.', s: { obiecte: [], card: { titlu: '⭐ Gata de învățat', randuri: ['Pregătesc materialele', 'Sunt atent', 'Fac o pauză scurtă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Oprim jocul, pregătim materialele, suntem atenți, iar după lucru facem o pauză scurtă.' });
  return [
    e('Ce facem înainte de a învăța?', null, 'oprim jocul', ['pornim jocul', 'plecăm afară']),
    e('🧽 Guma o folosim ca să...', 'La ce folosim guma?', 'ștergem', ['scriem', 'lipim']),
    e('Unde facem tema?', null, 'într-un loc liniștit', ['lângă televizor', 'pe scări']),
    e('Am lucrat mult. Acum...', null, 'fac o pauză scurtă', ['mă culc', 'arunc caietul']),
    e('Ca să fiu atent, fac...', null, 'un lucru odată', ['trei lucruri odată', 'nimic']),
  ];
}
