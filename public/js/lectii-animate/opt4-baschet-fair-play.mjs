// Opțional „Educație prin minibaschet”, clasa a IV-a: reguli de comportament și fair-play: comportamentul în lecție,
// în afara lecției și în întreceri, responsabilitățile în echipă, comunicarea civilizată (coechipieri, adversari,
// arbitri, spectatori), medierea conflictelor, acceptarea deciziilor, încurajarea coechipierilor, felicitarea
// adversarilor. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-fair-play', titlu: 'Fair-play: comunicare civilizată, acceptarea deciziilor, felicitarea adversarilor', icon: '🤝', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-fair-play'] };
export const CAPITOLE = ['Pornim', 'Comportamentul', 'Comunicarea', 'Conflicte și decizii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['coech', '🏀', 'coechipierii'], ['adv', '🤝', 'adversarii'], ['arb', '🧑‍⚖️', 'arbitrii'], ['spec', '👏', 'spectatorii']], 170, { m: 76 });
const LOCURI = [
  et('lectie', '🏫 în lecție: ascultăm, așteptăm rândul, avem grijă de materiale', 312, 90, '#bfdbfe', 18),
  et('afara', '🚶 în afara lecției: salutăm, ne ajutăm, păstrăm curățenia', 312, 170, '#bbf7d0', 18),
  et('intrec', '🏆 în întreceri: jucăm corect, respectăm regulile și pe ceilalți', 312, 250, '#fde68a', 18),
];
const VORBE = [
  et('v1', '👍 „Hai că poți!”  „Bravo, frumoasă pasă!”', 312, 80, '#bbf7d0', 20),
  et('v2', '🙋 „Scuze, ești bine?”', 312, 150, '#bbf7d0', 20),
  et('v3', '🤝 „Felicitări, ați jucat bine!”', 312, 220, '#bbf7d0', 20),
  et('v4', '🚫 strigăte, porecle, cuvinte urâte', 312, 300, '#fecaca', 20),
];
const PASI_CONFLICT = [
  et('c1', '1️⃣ ne oprim și respirăm', 312, 80, '#e5e7eb', 21),
  et('c2', '2️⃣ fiecare spune pe rând ce s-a întâmplat', 312, 150, '#e5e7eb', 21),
  et('c3', '3️⃣ căutăm împreună o soluție', 312, 220, '#e5e7eb', 21),
  et('c4', '4️⃣ dacă nu reușim, anunțăm profesorul', 312, 290, '#e5e7eb', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fair-play înseamnă joc cinstit: jucăm ca să câștigăm, dar respectăm regulile și oamenii. Coechipierii, adversarii, arbitrii și spectatorii merită toți respect.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Ce înseamnă fair-play?', var: ['joc cinstit, cu respect pentru reguli și oameni', 'să câștigăm oricum', 'să nu ne pese de reguli'], corect: 'joc cinstit, cu respect pentru reguli și oameni', bine: 'Corect! Câștigăm frumos sau pierdem frumos.', rau: 'Fair-play înseamnă joc cinstit: respectăm regulile și oamenii.' } },

  // Comportamentul
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne purtăm frumos peste tot. În lecție ascultăm profesorul, așteptăm rândul și avem grijă de mingi. În afara lecției salutăm și ne ajutăm. În întreceri jucăm corect.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'În echipă, fiecare are o responsabilitate: să vină pregătit, să-și facă rolul primit, să ajute la strânsul materialelor și să nu-și lase colegii singuri când e greu.', s: { obiecte: cu(LOCURI, 'intrec', { lumina: true }) } },
  { c: 'B', q: { text: 'Lecția s-a terminat și sunt mingi pe jos. Ce faci?', var: ['ajut la strânsul lor', 'plec repede', 'le las altora'], corect: 'ajut la strânsul lor', bine: 'Bravo! E o responsabilitate a echipei.', rau: 'Strângem împreună materialele: e o responsabilitate a fiecăruia.' } },

  // Comunicarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Vorbim civilizat cu toată lumea. Îi încurajăm pe coechipieri, chiar și când greșesc. Dacă am atins urât un adversar, ne cerem scuze. La final, îi felicităm pe adversari.', s: { obiecte: VORBE } },
  { c: 'B', poza: 'arata', t: 'Nu strigăm, nu punem porecle și nu folosim cuvinte urâte. Cu arbitrul vorbim politicos, prin căpitan. Spectatorii încurajează frumos, fără să-i jignească pe jucători sau pe arbitri.', s: { obiecte: cu(VORBE, 'v4', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coechipier ratează un coș ușor. Ce îi spui?', var: ['„Nu-i nimic, data viitoare intră!”', '„Ești slab!”', 'nu-i mai dau mingea'], corect: '„Nu-i nimic, data viitoare intră!”', bine: 'Bravo! Încurajarea îl ajută să încerce din nou.', rau: 'Îi încurajăm pe coechipieri, mai ales când greșesc.' } },
  { c: 'C', poza: 'gandeste', t: 'Când greșesc și eu, îmi place să aud „Hai că poți!”. Așa le spun și eu colegilor!' },
  { c: 'B', q: { text: 'Meciul s-a terminat și ați pierdut. Ce faceți?', var: ['îi felicităm pe adversari', 'plecăm fără să salutăm', 'ne certăm cu arbitrul'], corect: 'îi felicităm pe adversari', bine: 'Corect! Felicitarea adversarilor e fair-play.', rau: 'Fie că pierdem, fie că câștigăm, la final îi felicităm pe adversari.' } },

  // Conflicte și decizii
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori apar certuri. Medierea unui conflict înseamnă să-i ajutăm pe cei certați să se înțeleagă: ne oprim, fiecare spune pe rând ce s-a întâmplat, căutăm o soluție, iar dacă nu reușim, anunțăm profesorul.', s: { obiecte: PASI_CONFLICT } },
  { c: 'B', q: { text: 'Doi colegi se ceartă pe minge. Care e primul pas?', var: ['ne oprim și respirăm', 'strigăm mai tare', 'luăm mingea și fugim'], corect: 'ne oprim și respirăm', bine: 'Bravo! Întâi ne liniștim, apoi vorbim pe rând.', rau: 'Primul pas e să ne oprim și să ne liniștim. Apoi vorbim pe rând.' } },
  { c: 'B', poza: 'arata', t: 'Acceptăm deciziile arbitrilor, chiar dacă nu ne plac. Nu ne certăm și nu facem gesturi urâte. Jocul merge mai departe, iar dacă avem o întrebare, o punem politicos, la o oprire.' },
  { c: 'B', q: { text: 'Arbitrul fluieră un fault pe care tu crezi că nu l-ai făcut. Ce faci?', var: ['accept decizia și joc mai departe', 'mă cert cu arbitrul'], corect: 'accept decizia și joc mai departe', bine: 'Corect! Acceptăm deciziile arbitrilor.', rau: 'Decizia arbitrului se acceptă. Dacă avem o întrebare, o punem politicos, prin căpitan.' } },
  { c: 'B', poza: 'arata', t: 'Dacă un adversar cade, ne oprim și îl ajutăm să se ridice. Dacă îl doare, anunțăm profesorul. Asta e cea mai frumoasă parte a fair-play-ului.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile fair-play-ului.', s: { obiecte: [], card: { titlu: '⭐ Fair-play', randuri: ['Ne purtăm frumos în lecție, în afara ei și la întreceri', 'Vorbim civilizat cu toată lumea', 'Îi încurajăm pe coechipieri', 'Acceptăm deciziile arbitrilor', 'Îi felicităm pe adversari la final'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fair-play înseamnă joc cinstit: vorbim civilizat, îi încurajăm pe coechipieri, acceptăm deciziile arbitrilor, rezolvăm certurile pe rând, cu ajutorul profesorului, și îi felicităm pe adversari.' });
  return [
    e('Fair-play înseamnă joc...', null, 'cinstit', ['dur', 'fără reguli']),
    e('Deciziile arbitrilor le...', null, 'acceptăm', ['certăm', 'ignorăm']),
    e('La final, pe adversari îi...', null, 'felicităm', ['ignorăm', 'jignim']),
    e('🏀 Un coechipier greșește. Noi îl...', 'Ce facem când un coechipier greșește?', 'încurajăm', ['certăm', 'scoatem din joc']),
    e('Într-o ceartă pe care nu o putem rezolva anunțăm...', null, 'profesorul', ['spectatorii', 'pe nimeni']),
    e('Cu arbitrul vorbim...', null, 'politicos', ['strigând', 'urât']),
  ];
}
