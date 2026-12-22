// Educație pentru sănătate (opțional), clasa I: Mă îngrijesc singur – deprinderi care îmi protejează sănătatea. Profesor: Trusi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-ma-ingrijesc-singur', titlu: 'Mă îngrijesc singur: deprinderi care îmi protejează sănătatea', icon: '🪥', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-ma-ingrijesc-singur'] };
export const CAPITOLE = ['Pornim', 'Dimineața', 'Peste zi', 'Seara', 'Regula'];

const r = (items) => ({ obiecte: rand(items, 160, { m: 80 }) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Acum ești școlar și poți face singur multe lucruri pentru sănătatea ta. Azi vedem care sunt.' },
  { c: 'C', poza: 'gandeste', t: 'Acasă mă ajută mereu cineva. Pot să le fac și singur?' },
  { c: 'B', poza: 'arata', t: 'Sigur că poți! Fetele și băieții învață la fel să se îngrijească singuri. Iar când ai nevoie, ceri ajutor unui adult.', s: r([['f', '👧', 'fetele'], ['b', '👦', 'băieții']]) },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dimineața, după ce te trezești, mergi la toaletă. Apoi te speli pe mâini și pe față.', s: r([['t', '🚽', 'toaleta'], ['s', '🧼', 'mâinile'], ['f', '💦', 'fața']]) },
  { c: 'B', poza: 'arata', t: 'Te speli pe dinți, te piepteni și te îmbraci singur, cu haine curate, potrivite vremii de afară.', s: r([['d', '🪥', 'dinții'], ['p', '💇', 'părul'], ['h', '👕', 'hainele']]) },
  { c: 'B', q: { text: 'Afară plouă și e frig. Cum te îmbraci?', var: ['cu haine groase și geacă de ploaie', 'în tricou și sandale', 'în costum de baie'], corect: 'cu haine groase și geacă de ploaie', bine: 'Bravo! Te-ai îmbrăcat potrivit vremii.', rau: 'Când plouă și e frig, avem nevoie de haine groase și de o geacă de ploaie.' }, s: r([['ploaie', '🌧️', ''], ['frig', '🥶', '']]) },
  { c: 'B', poza: 'arata', t: 'Înainte să pleci, îți verifici ghiozdanul: cărțile, caietele, penarul, sticla cu apă și pachețelul.', s: r([['g', '🎒', 'ghiozdan'], ['c', '📚', 'cărți'], ['a', '💧', 'apă'], ['m', '🥪', 'pachețel']]) },
  { cap: 2, c: 'B', poza: 'arata', t: 'La școală, te speli pe mâini înainte de masă și după ce mergi la toaletă.', s: r([['s', '🧼', 'înainte de masă'], ['t', '🚽', 'după toaletă']]) },
  { c: 'B', poza: 'arata', t: 'Obiectele de igienă sunt doar ale tale: periuța de dinți, prosopul și pieptenele. Nu le împrumuți și nu le folosești pe ale altora.', s: r([['d', '🪥', 'doar a mea'], ['p', '🧺', 'prosopul meu'], ['pi', '💇', 'pieptenele meu']]) },
  { c: 'B', q: { text: 'Colegul îți cere pieptenele. Ce faci?', var: ['îi spun frumos că pieptenele e doar al meu', 'i-l dau imediat', 'îl iau pe al lui'], corect: 'îi spun frumos că pieptenele e doar al meu', bine: 'Corect! Pieptenele, periuța și prosopul sunt doar ale noastre.', rau: 'Obiectele de igienă nu se împrumută, ca să nu trecem microbii de la unul la altul. Îi spunem asta frumos.' } },
  { c: 'B', poza: 'arata', t: 'Ascultă-ți corpul! Dacă ți-e sete, bei apă. Dacă ți-e frig, îți pui haina. Dacă ești obosit, te odihnești.', s: r([['a', '💧', 'sete'], ['h', '🧥', 'frig'], ['o', '🛋️', 'oboseală']]) },
  { c: 'B', poza: 'arata', t: 'Corpul tău este al tău. Dacă ceva te sperie sau te face să te simți rău, spui unui adult în care ai încredere.', s: r([['eu', '🧒', ''], ['adult', '🧑‍🏫', 'adult de încredere']]) },
  { c: 'B', q: { text: 'Ce faci înainte de masă?', var: ['mă spăl pe mâini', 'mă joc cu mingea', 'mângâi pisica'], corect: 'mă spăl pe mâini', bine: 'Bravo! Mâinile curate ne apără de microbi.', rau: 'Înainte de masă, ne spălăm pe mâini cu apă și săpun.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Seara faci baie sau duș, te speli pe dinți și îți pregătești hainele pentru a doua zi.', s: r([['b', '🛁', 'baie'], ['d', '🪥', 'dinții'], ['h', '👕', 'hainele de mâine']]) },
  { c: 'B', poza: 'arata', t: 'Hainele murdare le pui la spălat, iar pantofii la aerisit. Apoi te culci la timp.', s: r([['m', '🧺', 'la spălat'], ['p', '👟', 'la aerisit'], ['s', '😴', 'la culcare']]) },
  { c: 'C', poza: 'bucuros', t: 'Seara îmi pregătesc singur hainele. Mă simt mare!' },
  { c: 'B', q: { text: 'Unde pui hainele murdare?', var: ['la spălat', 'sub pat', 'înapoi în dulap'], corect: 'la spălat', bine: 'Perfect! Hainele murdare merg la spălat.', rau: 'Hainele murdare nu se pun lângă cele curate. Le punem la spălat.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează pe o foaie lista ta de dimineață: toaleta, spălatul, dinții, pieptănatul, hainele și ghiozdanul. În fiecare zi, bifează ce ai făcut singur.', s: r([['l', '📋', 'lista mea'], ['v', '✅', 'bifez']]) },
  { c: 'B', q: { text: 'Cine poate învăța să se îngrijească singur?', var: ['și fetele, și băieții', 'doar fetele', 'doar băieții'], corect: 'și fetele, și băieții', bine: 'Corect! Toți copiii pot învăța să se îngrijească singuri.', rau: 'Fetele și băieții învață la fel să se îngrijească singuri.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce poți face singur pentru sănătatea ta!', s: { obiecte: [], card: { titlu: '⭐ Mă îngrijesc singur', randuri: ['Dimineața: mâini, față, dinți, păr, haine', 'Peste zi: mâini curate, apă, haine potrivite', 'Seara: baie, dinți, hainele de mâine', 'Periuța, prosopul, pieptenele – doar ale mele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mă spăl, mă îmbrac potrivit vremii, îmi pregătesc lucrurile și folosesc doar obiectele mele de igienă.' });
  return [
    e('🪥 Periuța de dinți este...', 'doar a mea', ['a toată familia', 'a colegului']),
    e('Dimineața, după toaletă...', 'mă spăl pe mâini', ['mă culc la loc', 'plec imediat']),
    e('☀️ Afară e cald și soare. Ce porți?', 'haine subțiri și o pălărie', ['geacă groasă', 'fular și căciulă']),
    e('Seara îmi pregătesc...', 'hainele pentru a doua zi', ['bomboanele', 'jucăriile pentru noapte']),
    e('🧺 Hainele murdare merg...', 'la spălat', ['în ghiozdan', 'în dulap']),
    e('Și fetele, și băieții...', 'se pot îngriji singuri', ['au nevoie mereu de alții']),
    e('💧 Ți-e sete. Ce faci?', 'beau apă', ['aștept până seara', 'nu beau nimic']),
    e('Ceva te sperie. Cui spui?', 'unui adult de încredere', ['nimănui', 'unui necunoscut']),
    e('Prosopul meu îl folosesc...', 'doar eu', ['cu toată clasa', 'cu vecinul']),
  ];
}
