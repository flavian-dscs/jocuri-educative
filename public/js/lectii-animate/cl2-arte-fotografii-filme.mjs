// Arte vizuale și abilități practice, clasa a II-a: acordul pentru fotografii și filme, cadrul larg și prim-planul,
// sunetul și muzica unui film, emoția și mesajul unui film; timpul limitat la ecran. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-fotografii-filme', titlu: 'Fotografii și filme: ce ne transmit', icon: '🎬', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-fotografii-filme'] };
export const CAPITOLE = ['Pornim', 'Cadrul', 'Sunetul', 'Ce ne transmite', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja să faci o poză frumoasă și un film scurt. Azi aflăm cum ne vorbește un film: prin cadre, prin sunet și prin poveste.' },
  { c: 'B', poza: 'arata', t: 'Regula rămâne: fotografiem și filmăm o persoană doar dacă este de acord. Pozele și filmele cu copii le arătăm altora numai cu voia părinților.', s: { obiecte: coloanaCuv([['r1', '✋ Întreb: ești de acord?'], ['r2', '👨‍👩‍👧 Arăt altora doar cu voia părinților']], 130) } },
  { c: 'B', q: { text: 'Vrem să filmăm un prieten. Ce facem întâi?', var: ['îl întrebăm', 'filmăm pe ascuns', 'îl punem pe internet'], corect: 'îl întrebăm', bine: 'Corect! Filmăm doar dacă prietenul este de acord.', rau: 'Întâi îl întrebăm dacă este de acord.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cadrul este ce vedem pe ecran într-un moment. Cadrul larg arată tot locul. Prim-planul arată de aproape chipul unui personaj, ca să îi vedem emoția.', s: { obiecte: [{ k: 'larg', e: '🏞️', l: 'cadru larg', x: 180, y: 150, m: 110 }, { k: 'prim', e: '😢', l: 'prim-plan', x: 444, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Vrem să se vadă că personajul plânge. Ce cadru alegem?', var: ['prim-planul', 'cadrul larg', 'ecranul negru'], corect: 'prim-planul', bine: 'Bravo! De aproape vedem lacrimile și emoția.', rau: 'Emoția se vede de aproape, în prim-plan.' } },
  { c: 'B', poza: 'arata', t: 'Un film e făcut din multe cadre, puse unul după altul. Le așezăm în ordine, ca să spunem o poveste cu început, mijloc și sfârșit.', s: { obiecte: rand([['c1', '🎞️', 'început'], ['c2', '🎞️', 'mijloc'], ['c3', '🎞️', 'sfârșit']], 150, { m: 80 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și sunetul ne spune multe! Muzica veselă și rapidă ne face să zâmbim. Muzica lentă ne întristează, iar cea gravă și apăsată ne pregătește pentru un pericol.', s: { obiecte: rand([['vesela', '🎵', 'veselă'], ['lenta', '🎻', 'lentă'], ['grava', '🥁', 'apăsată']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Mai sunt vocile personajelor și zgomotele: ușa care scârțâie, ploaia, pașii. Ele ne spun ce se întâmplă, chiar dacă nu vedem.' },
  { c: 'C', poza: 'gandeste', t: 'Când apare lupul în desenul animat, muzica devine groasă și apăsată!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Muzica ne pregătește pentru pericol, uneori chiar înainte să vedem lupul.' },
  { c: 'B', q: { text: 'Ce muzică se potrivește la o petrecere din film?', var: ['veselă și rapidă', 'tristă și lentă', 'fără niciun sunet'], corect: 'veselă și rapidă', bine: 'Corect! Muzica veselă ne arată că e bucurie.', rau: 'La petrecere se potrivește o muzică veselă și rapidă.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După un film ne punem trei întrebări. Ce s-a întâmplat? Ce am simțit: bucurie, teamă, tristețe? Ce ne învață filmul? Acesta este mesajul.', s: { obiecte: coloanaCuv([['i1', 'Ce s-a întâmplat?'], ['i2', 'Ce am simțit?'], ['i3', 'Ce ne învață filmul?']], 110) } },
  { c: 'B', poza: 'arata', t: 'De exemplu, un film scurt arată un copil care ajută un cățel pierdut să își găsească stăpânul. La final simțim bucurie. Mesajul este: e frumos să îi ajutăm pe alții.', s: { obiecte: rand([['copil', '🧒'], ['catel', '🐕'], ['inima', '❤️']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Care este mesajul filmului despre cățelul pierdut?', var: ['e frumos să ajutăm', 'cățeii sunt mari', 'ploaia e udă'], corect: 'e frumos să ajutăm', bine: 'Bravo! Mesajul este ce ne învață filmul.', rau: 'Mesajul filmului este că e frumos să îi ajutăm pe alții.' } },
  { c: 'C', poza: 'bucuros', t: 'Putem face și noi un film scurt cu un mesaj, de exemplu despre prietenie!' },
  { c: 'B', poza: 'arata', t: 'Da! Și ținem minte: ecranul are timpul lui. Ne uităm puțin, alături de un adult, apoi ieșim la joacă și ne odihnim ochii.' },
  { c: 'B', q: { text: 'Cât stăm în fața ecranului?', var: ['puțin, cu pauze', 'toată ziua', 'toată noaptea'], corect: 'puțin, cu pauze', bine: 'Corect! Puțin timp la ecran și multă joacă afară.', rau: 'La ecran stăm puțin și facem pauze pentru ochi.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cerem acordul înainte de poze și filme. Cadrul larg arată locul, prim-planul arată emoția, iar muzica și povestea ne transmit un mesaj.', s: { obiecte: [], card: { titlu: '⭐ Ce ne transmite un film', randuri: ['Cer acordul înainte de poze și filme', 'Cadrul larg arată locul, prim-planul arată emoția', 'Muzica și povestea transmit emoția și mesajul', 'La ecran: puțin timp, cu pauze'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cerem acordul. Cadrul larg arată locul, prim-planul arată emoția. Muzica ne spune ce simțim. Mesajul e ce ne învață filmul.' });
  return [
    e('📷 Înainte să filmăm pe cineva, cerem...', 'Ce cerem înainte să filmăm pe cineva?', 'acordul', ['o bomboană', 'liniște']),
    e('Cadrul care arată de aproape chipul unui personaj este...', null, 'prim-planul', ['cadrul larg', 'decorul']),
    e('🏞️ Cadrul care arată tot locul este...', 'Cum se numește cadrul care arată tot locul?', 'cadrul larg', ['prim-planul', 'afișul']),
    e('🎵 Când auzim muzică veselă și rapidă, de obicei...', 'Ce facem de obicei când auzim muzică veselă și rapidă?', 'zâmbim', ['plângem', 'adormim']),
    e('Ce ne învață un film se numește...', null, 'mesajul', ['cadrul', 'zgomotul']),
    e('În fața ecranului stăm...', null, 'puțin, cu pauze', ['toată ziua', 'fără pauze']),
  ];
}
