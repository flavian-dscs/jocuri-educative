// Educație pentru sănătate (opțional), clasa I: Cine sunt eu? Locul meu în colectiv (autocunoașterea; eu și ceilalți). Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-eu-si-ceilalti', titlu: 'Cine sunt eu? Locul meu în colectiv', icon: '⭐', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-eu-si-ceilalti'] };
export const CAPITOLE = ['Pornim', 'Cine sunt eu', 'Ce simt', 'Eu și colegii', 'Regula'];

const r = (items, m = 80) => ({ obiecte: rand(items, 160, { m }) });
const EMOTII = rand([['b', '😊', 'bucurie'], ['t', '😢', 'tristețe'], ['f', '😨', 'frică'], ['u', '😠', 'furie']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Sănătatea înseamnă și să te simți bine cu tine și cu ceilalți. Azi vorbim despre tine!', s: r([['s', '⭐', '']], 130) },
  { c: 'C', poza: 'gandeste', t: 'Despre mine? Ce să spun?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare om este unic: nu există altul exact la fel. Ai un nume, o înfățișare, lucruri care îți plac și lucruri la care te pricepi.', s: r([['o', '🪞', 'cum arăt'], ['p', '❤️', 'ce îmi place'], ['s', '🌟', 'la ce mă pricep']], 85) },
  { c: 'B', poza: 'arata', t: 'Să te cunoști pe tine înseamnă să știi ce îți place, ce faci bine și ce vrei să înveți.' },
  { c: 'C', poza: 'bucuros', t: 'Mie îmi place să desenez și mă pricep să alerg repede!' },
  { c: 'B', q: { text: 'Ce înseamnă că fiecare om este unic?', var: ['nu există altul exact ca el', 'toți suntem la fel', 'nimeni nu se pricepe la nimic'], corect: 'nu există altul exact ca el', bine: 'Bravo! Și tu ești unic.', rau: 'Fiecare om e diferit. Unic înseamnă că nu există altul exact ca el.' } },
  { c: 'B', poza: 'arata', t: 'Și când greșim, suntem la fel de valoroși. Greșelile ne ajută să învățăm.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Toți avem emoții: bucurie, tristețe, frică, furie. Toate sunt firești. E bine să știm ce simțim și să o spunem.', s: { obiecte: EMOTII } },
  { c: 'B', poza: 'arata', t: 'Când ești supărat, poți respira adânc, poți număra încet până la zece și poți vorbi cu un adult sau cu un prieten.', s: { obiecte: cu(EMOTII, 'u', { lumina: true }) } },
  { c: 'B', q: { text: 'Ești supărat. Ce te poate ajuta?', var: ['să respir adânc și să vorbesc cu cineva', 'să lovesc pe cineva', 'să țip la colegi'], corect: 'să respir adânc și să vorbesc cu cineva', bine: 'Corect! Respirația și vorba bună te liniștesc.', rau: 'Când lovim sau țipăm, supărarea crește. Ne ajută să respirăm adânc și să vorbim cu cineva.' }, s: { obiecte: EMOTII } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu suntem singuri. Facem parte din familie, din clasă și din grupul de prieteni. Un astfel de grup se numește colectiv.', s: r([['f', '👨‍👩‍👧', 'familia'], ['c', '🏫', 'clasa'], ['p', '🤝', 'prietenii']], 90) },
  { c: 'B', poza: 'arata', t: 'În clasă, fiecare are locul lui. Unul citește frumos, altul desenează, altul ajută. Împreună formăm o echipă.', s: r([['c', '📖', 'citește'], ['d', '🎨', 'desenează'], ['a', '🙋', 'ajută']], 90) },
  { c: 'B', poza: 'arata', t: 'Ca să ne fie bine tuturor, respectăm regulile: ne ascultăm unii pe alții, vorbim frumos, ne ajutăm și cerem iertare când greșim.', s: r([['a', '👂', 'ascultăm'], ['v', '💬', 'vorbim frumos'], ['j', '🤝', 'ne ajutăm']], 90) },
  { c: 'B', q: { text: 'Ce este colectivul?', var: ['grupul din care fac parte, cum e clasa', 'o jucărie', 'o singură persoană'], corect: 'grupul din care fac parte, cum e clasa', bine: 'Bravo! Clasa ta este un colectiv.', rau: 'Colectivul e un grup de oameni care stau și lucrează împreună, cum e clasa ta.' } },
  { c: 'B', q: { text: 'Un coleg nou stă singur în pauză. Ce faci?', var: ['îl invit să se joace cu noi', 'râd de el', 'nu-l bag în seamă'], corect: 'îl invit să se joace cu noi', bine: 'Perfect! Așa se simte și el parte din clasă.', rau: 'Un coleg nou se simte singur. Îl invităm la joacă, ca să-și găsească locul în clasă.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare copil e diferit și toți merităm respect. Nu râdem de nimeni pentru cum arată sau cum vorbește.' },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează-te pe o foaie, în mijlocul unei stele mari. Pe brațele stelei, desenează ce îți place, la ce te pricepi și cine sunt prietenii tăi.', s: r([['s', '⭐', 'steaua mea'], ['c', '🖍️', '']], 110) },
  { c: 'C', poza: 'bucuros', t: 'Pe steaua mea am desenat o pensulă, o minge, familia mea și pe colegul meu de bancă!' },
  { c: 'B', q: { text: 'Colegul tău a greșit la tablă. Ce îi spui?', var: ['Nu-i nimic, încearcă din nou!', 'Ha-ha, ai greșit!'], corect: 'Nu-i nimic, încearcă din nou!', bine: 'Bravo! O vorbă bună îl ajută să învețe.', rau: 'Toți greșim uneori. O vorbă bună îl ajută pe coleg să încerce din nou.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: tu ești important, la fel ca fiecare coleg!', s: { obiecte: [], card: { titlu: '⭐ Eu și ceilalți', randuri: ['Sunt unic și valoros', 'Îmi cunosc emoțiile și le spun', 'Fac parte din familie, clasă, grup de prieteni', 'Respect, ajutor, vorbe frumoase'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Fiecare e unic și valoros. Ne spunem emoțiile, ne ajutăm și ne respectăm în colectiv.' });
  return [
    e('Fiecare copil este...', 'unic', ['la fel cu toți', 'fără calități']),
    e('😢 Când sunt trist, pot...', 'să vorbesc cu un adult sau cu un prieten', ['să lovesc', 'să stric jucării']),
    e('🏫 Colectivul meu de la școală este...', 'clasa mea', ['magazinul', 'parcul gol']),
    e('Greșelile ne ajută să...', 'învățăm', ['ne fie rușine mereu', 'renunțăm']),
    e('Un coleg nou e singur. Ce faci?', 'îl invit la joacă', ['râd de el', 'plec']),
    e('Când am greșit față de cineva...', 'cer iertare', ['mă ascund', 'râd']),
    e('😠 Furia se liniștește dacă...', 'respir adânc', ['țip la toți', 'trântesc ușa']),
    e('În clasă vorbim...', 'pe rând, frumos', ['toți deodată', 'țipând']),
    e('Toți copiii merită...', 'respect', ['să fie certați', 'să fie lăsați deoparte']),
  ];
}
