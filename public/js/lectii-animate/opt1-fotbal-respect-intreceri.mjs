// Ora de fotbal (opțional), clasa I: Respect în întreceri – jucăm în fața colegilor și a suporterilor, acasă și pe
// terenul adversarilor; respectăm regulile; respect față de coechipieri, adversari, arbitri și spectatori (salutul,
// strângerea mâinii, acceptarea deciziei arbitrului, aplauzele, emoțiile dinaintea meciului). Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-respect-intreceri', titlu: 'Respect în întreceri', icon: '🏆', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-respect-in-intreceri'] };
export const CAPITOLE = ['Pornim', 'Coechipieri și adversari', 'Arbitrul', 'Spectatorii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['coech', '🔵', 'coechipierii'], ['adv', '🔴', 'adversarii'], ['arb', '🟨', 'arbitrul'], ['spect', '👏', 'spectatorii']], 170, { m: 80 });
const ECHIPE = [
  ob('a', '🔵', 'echipa mea', 150, 160, 90),
  ob('mana', '🤝', 'ne dăm mâna', 312, 160, 80),
  ob('b', '🔴', 'adversarii', 474, 160, 90),
  et('nu', 'adversarul nu e dușman, e partener de joc', 312, 310, '#bbf7d0', 19),
];
const ARBITRU = [
  ob('arbitru', '🧑‍⚖️', 'arbitrul', 200, 170, 110),
  ob('fluier', '📣', 'fluierul', 430, 170, 80),
  et('dec', 'acceptăm decizia lui', 312, 320, '#fde68a', 21),
];
const TRIBUNA = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `s${i}`, e: ['👨', '👩', '👧', '👴', '👦'][i], m: 50, x: 112 + i * 100, y: 90 })),
  et('trib', 'spectatorii: părinți, colegi, prieteni', 312, 170, '#bfdbfe', 19),
  ob('teren', '⚽', 'jucăm frumos pentru ei', 312, 270, 60),
];
const LOCURI = [
  ob('acasa', '🏫', 'acasă: terenul nostru', 170, 170, 100),
  ob('depl', '🚌', 'în deplasare: terenul lor', 454, 170, 100),
  et('la', 'suntem oaspeți buni și gazde bune', 312, 320, '#fde68a', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi vorbim despre întreceri. La un meci sunt mulți oameni: coechipierii, adversarii, arbitrul și spectatorii.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Pe toți îi respectăm. Respectul face din fotbal un joc frumos.' },

  // Coechipieri și adversari
  { cap: 1, c: 'B', poza: 'arata', t: 'Coechipierii sunt colegii din echipa mea. Ne pasăm mingea, ne încurajăm și nu ne certăm când greșim.', s: { obiecte: cu(ECHIPE, 'a', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adversarii sunt copiii din cealaltă echipă. Fără ei nu am avea meci! Îi salutăm la început și le dăm mâna la final.', s: { obiecte: cu(ECHIPE, ['mana', 'nu'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un adversar a căzut lângă tine. Ce faci?', var: ['îl ajut să se ridice', 'râd de el', 'trec pe lângă el'], corect: 'îl ajut să se ridice', bine: 'Bravo! Asta înseamnă fair-play.', rau: 'Îl ajutăm să se ridice. Adversarul e partenerul nostru de joc.' } },
  { c: 'B', poza: 'arata', t: 'Când câștigăm, ne bucurăm, dar nu râdem de adversari. Când pierdem, îi felicităm pe ceilalți și învățăm pentru data viitoare.' },
  { c: 'B', q: { text: 'Echipa ta a pierdut meciul. Ce faci?', var: ['îi felicit pe adversari', 'plec supărat fără să salut', 'arunc mingea'], corect: 'îi felicit pe adversari', bine: 'Corect! Și data viitoare încercăm din nou.', rau: 'Când pierdem, îi felicităm pe adversari și învățăm din meci.' } },

  // Arbitrul
  { cap: 2, c: 'B', poza: 'arata', t: 'Arbitrul are grijă ca toată lumea să respecte regulile. El fluieră când e fault sau când mingea iese din joc.', s: { obiecte: ARBITRU } },
  { c: 'B', poza: 'arata', t: 'Acceptăm decizia arbitrului, chiar dacă nu ne place. Nu strigăm la el și nu ne certăm cu el.', s: { obiecte: cu(ARBITRU, 'dec', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă arbitrul greșește?' },
  { c: 'B', poza: 'bucuros', t: 'Și arbitrii pot greși, ca noi toți. Rămânem calmi și jucăm mai departe. Căpitanul poate vorbi frumos cu el.' },
  { c: 'B', q: { text: 'Arbitrul a fluierat fault. Tu nu ești de acord. Ce faci?', var: ['accept decizia și joc mai departe', 'strig la arbitru', 'ies de pe teren'], corect: 'accept decizia și joc mai departe', bine: 'Bravo! Respecți arbitrul și regulile.', rau: 'Acceptăm decizia arbitrului și jucăm mai departe, calm.' } },

  // Spectatorii
  { cap: 3, c: 'B', poza: 'arata', t: 'Spectatorii sunt cei care ne privesc: părinți, colegi, prieteni. Unii ne susțin pe noi, alții pe adversari.', s: { obiecte: TRIBUNA } },
  { c: 'B', poza: 'arata', t: 'Înainte de meci, în fața lor, putem avea emoții. E normal! Respirăm adânc și ne gândim la ce am exersat.' },
  { c: 'B', poza: 'arata', t: 'Jucăm acasă, pe terenul nostru, sau în deplasare, pe terenul adversarilor. Oriunde am fi, respectăm regulile și oamenii.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Jucăm pe terenul adversarilor. Cum ne purtăm?', var: ['frumos, ca niște oaspeți buni', 'urât, nu e terenul nostru', 'nu salutăm pe nimeni'], corect: 'frumos, ca niște oaspeți buni', bine: 'Corect! Respectul nu depinde de teren.', rau: 'Pe orice teren ne purtăm frumos și respectăm regulile.' } },
  { c: 'B', q: { text: 'La final, ce facem pentru spectatori?', var: ['îi salutăm și le mulțumim', 'ne strâmbăm la ei', 'nu ne uităm la ei'], corect: 'îi salutăm și le mulțumim', bine: 'Bravo! Ei au venit pentru noi.', rau: 'La final îi salutăm pe spectatori și le mulțumim.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arătăm respect în întreceri.', s: { obiecte: [], card: { titlu: '⭐ Respect în întreceri', randuri: ['Coechipierii: ne încurajăm, nu ne certăm', 'Adversarii: îi salutăm și le dăm mâna', 'Arbitrul: îi acceptăm decizia', 'Spectatorii: îi salutăm la final', 'Acasă sau în deplasare, respectăm regulile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Respectăm coechipierii, adversarii, arbitrul și spectatorii. Salutăm, dăm mâna la final, acceptăm decizia arbitrului și respectăm regulile, acasă sau în deplasare.' });
  return [
    e('🤝 La finalul meciului, adversarilor le...', 'Ce facem cu adversarii la finalul meciului?', 'dăm mâna', ['întoarcem spatele', 'strigăm']),
    e('Decizia arbitrului o...', null, 'acceptăm', ['contestăm strigând', 'ignorăm']),
    e('Coechipierii sunt...', null, 'colegii din echipa mea', ['copiii din cealaltă echipă', 'spectatorii']),
    e('Când câștigăm, noi...', null, 'ne bucurăm fără să râdem de alții', ['râdem de adversari', 'plecăm fără să salutăm']),
    e('👏 Spectatorii sunt cei care...', 'Cine sunt spectatorii?', 'ne privesc la meci', ['fluieră faulturile', 'apără poarta']),
    e('Înainte de meci am emoții. Ce fac?', null, 'respir adânc', ['fug acasă', 'mă cert cu colegii']),
  ];
}
