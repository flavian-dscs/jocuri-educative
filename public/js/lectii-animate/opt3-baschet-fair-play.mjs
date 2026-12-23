// Opțional „Educație prin minibaschet”, clasa a III-a: reguli de comportament în lecție, în afara lecției și în
// întreceri; responsabilitățile fiecăruia în echipă; respectul față de parteneri, adversari, arbitri și spectatori;
// încurajarea colegilor; comunicarea verbală și nonverbală în joc; rolurile de arbitru și de căpitan de echipă.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-fair-play', titlu: 'Fair-play în minibaschet', icon: '🤝', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-fair-play'] };
export const CAPITOLE = ['În lecție și în întreceri', 'Echipa mea', 'Respect pentru toți', 'Arbitrul și căpitanul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const LOCURI = rand([['lec', '🏫', 'în lecție'], ['afara', '🌳', 'în afara lecției'], ['intr', '🏆', 'în întreceri']], 170, { m: 90 });
const LECTIA = coloanaCuv([['l1', 'ascult fluierul și indicațiile profesorului'], ['l2', 'iau mingea doar când primesc voie'], ['l3', 'aștept rândul la exerciții'], ['l4', 'strâng materialele la final']], 90, { m: 21, bg: '#e0f2fe' }, 72);
const ROLURI = [
  { k: 'ap', e: '🛡️', l: 'îmi păzesc atacantul', m: 70, x: 120, y: 150 },
  { k: 'pa', e: '🏀', l: 'pasez colegului liber', m: 70, x: 312, y: 150 },
  { k: 'in', e: '📣', l: 'îmi încurajez colegii', m: 70, x: 504, y: 150 },
  et('fie', 'fiecare are o sarcină; echipa câștigă împreună', 312, 310, '#dcfce7', 20),
];
const COMUNICARE = [
  et('v', 'verbal: „Aici!”, „Liber!”, „Bravo!”', 312, 80, '#fef3c7', 22),
  { k: 'mana', e: '🙋', l: 'cer mingea', m: 60, x: 120, y: 210 },
  { k: 'deget', e: '👍', l: 'bine lucrat', m: 60, x: 250, y: 210 },
  { k: 'palma', e: '🙌', l: 'bate palma', m: 60, x: 380, y: 210 },
  { k: 'ochi', e: '👀', l: 'privire spre coleg', m: 60, x: 504, y: 210 },
  et('n', 'nonverbal: gesturi și privire', 312, 340, '#e0f2fe', 20),
];
const RESPECT = rand([['par', '🧒', 'colegii'], ['adv', '🎽', 'adversarii'], ['arb', '📣', 'arbitrii'], ['spe', '👏', 'spectatorii']], 170, { m: 80 });
const ARBITRU = [
  { k: 'ar', e: '📣', l: 'arbitrul: fluieră și arată decizia', m: 90, x: 170, y: 160 },
  { k: 'cap', e: '🧢', l: 'căpitanul: vorbește politicos cu arbitrul', m: 90, x: 454, y: 160 },
  et('ac', 'decizia arbitrului se acceptă', 312, 310, '#fde68a', 22),
];
const FINALUL = [
  { k: 'm1', e: '🤝', l: 'ne strângem mâna', m: 90, x: 170, y: 170 },
  { k: 'm2', e: '👏', l: 'felicităm adversarii', m: 90, x: 454, y: 170 },
];

export const PASI = [
  // În lecție și în întreceri
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fair-play înseamnă joc corect: respectăm regulile și oamenii, și când câștigăm, și când pierdem. Azi vedem cum arată fair-play-ul la minibaschet.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'În lecție: ascultăm fluierul și indicațiile profesorului, luăm mingea doar când primim voie, așteptăm rândul la exerciții și strângem materialele la final.', s: { obiecte: LECTIA } },
  { c: 'B', poza: 'arata', t: 'Și în afara lecției, în curte sau în parc, ne jucăm după aceleași reguli. Iar în întreceri, chiar dacă vrem mult să câștigăm, nu înșelăm și nu ne certăm.' },
  { c: 'B', q: { text: 'Profesorul fluieră în timpul exercițiului. Ce faci?', var: ['mă opresc și ascult', 'continui să driblez', 'arunc mingea la coș'], corect: 'mă opresc și ascult', bine: 'Corect! Fluierul înseamnă: oprim și ascultăm.', rau: 'La fluier ne oprim, ținem mingea și ascultăm.' } },

  // Echipa mea
  { cap: 1, c: 'B', poza: 'arata', t: 'În echipă, fiecare are o responsabilitate: unul își păzește atacantul, altul pasează colegului liber, toți se încurajează. Când fiecare își face partea, echipa câștigă împreună.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Comunicăm în joc. Verbal: cuvinte scurte, ca „Aici!”, „Liber!” sau „Bravo!”. Nonverbal: ridicăm mâna ca să cerem mingea, arătăm degetul mare, batem palma, ne uităm la coleg înainte de pasă.', s: { obiecte: COMUNICARE } },
  { c: 'C', poza: 'gandeste', t: 'Și când colegul ratează, îi spun „Nu-i nimic, data viitoare!”' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Încurajarea îl ajută pe coleg să încerce iar. Nu certăm pe nimeni pentru o greșeală.' },
  { c: 'B', q: { text: 'Colegul tău a ratat o aruncare. Ce îi spui?', var: ['„Nu-i nimic, data viitoare!”', '„Din cauza ta pierdem!”', 'nu-i mai pasez niciodată'], corect: '„Nu-i nimic, data viitoare!”', bine: 'Corect! Încurajarea face echipa mai puternică.', rau: 'Îl încurajăm: „Nu-i nimic, data viitoare!”' } },
  { c: 'B', q: { text: 'Ce înseamnă comunicarea nonverbală în joc?', var: ['gesturi și privire, fără cuvinte', 'strigăm cât putem de tare', 'vorbim doar după meci'], corect: 'gesturi și privire, fără cuvinte', bine: 'Bravo! Mâna ridicată sau o privire spun mult.', rau: 'Comunicarea nonverbală înseamnă gesturi și privire, fără cuvinte.' } },

  // Respect pentru toți
  { cap: 2, c: 'B', poza: 'arata', t: 'Respectăm pe toată lumea: colegii de echipă, adversarii, arbitrii și spectatorii. Fără ei n-ar exista meciul.', s: { obiecte: RESPECT } },
  { c: 'B', poza: 'arata', t: 'Dacă un adversar a căzut, ne oprim și îl ajutăm să se ridice. Nu râdem de nimeni. Iar spectatorilor le mulțumim că ne încurajează.' },
  { c: 'B', q: { text: 'Un adversar a căzut lângă tine. Ce faci?', var: ['îl ajut să se ridice', 'trec pe lângă el și râd', 'îi iau mingea și fug'], corect: 'îl ajut să se ridice', bine: 'Corect! Asta este fair-play.', rau: 'Fair-play înseamnă să ajutăm și adversarul care a căzut.' } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul meciului, ne strângem mâna cu adversarii și îi felicităm, oricare ar fi scorul. Cine câștigă nu se laudă, iar cine pierde nu se supără pe ceilalți.', s: { obiecte: FINALUL } },

  // Arbitrul și căpitanul
  { cap: 3, c: 'B', poza: 'arata', t: 'Arbitrul conduce meciul: fluieră, oprește jocul și arată prin semne ce s-a întâmplat. Decizia arbitrului se acceptă, chiar dacă nu ne place. Nu strigăm la arbitru.', s: { obiecte: cu(ARBITRU, ['ar', 'ac'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Căpitanul de echipă își încurajează colegii, salută adversarii și arbitrii la început și la final și, când e nevoie, vorbește politicos cu arbitrul. La ora de sport, fiecare poate fi pe rând căpitan sau arbitru.', s: { obiecte: cu(ARBITRU, 'cap', { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul a fluierat o greșeală pe care tu n-ai văzut-o. Ce faci?', var: ['accept decizia și joc mai departe', 'strig la arbitru', 'părăsesc terenul supărat'], corect: 'accept decizia și joc mai departe', bine: 'Corect! Respectăm decizia arbitrului.', rau: 'Decizia arbitrului se acceptă. Jucăm mai departe, liniștiți.' } },
  { c: 'B', q: { text: 'Cine vorbește politicos cu arbitrul în numele echipei?', var: ['căpitanul', 'spectatorii', 'fiecare jucător, strigând'], corect: 'căpitanul', bine: 'Bravo! Căpitanul vorbește calm, pentru toată echipa.', rau: 'Căpitanul vorbește politicos cu arbitrul, pentru echipă.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile fair-play-ului.', s: { obiecte: [], card: { titlu: '⭐ Fair-play în minibaschet', randuri: ['Ascult fluierul și profesorul', 'Îmi fac partea în echipă și îi încurajez pe colegi', 'Comunic prin cuvinte scurte și gesturi', 'Respect colegii, adversarii, arbitrii, spectatorii', 'Accept decizia arbitrului; la final, strângem mâna'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fair-play: ascultăm profesorul, ne încurajăm colegii, respectăm adversarii, arbitrii și spectatorii, acceptăm decizia arbitrului și strângem mâna la final.' });
  return [
    e('Fair-play înseamnă...', null, 'joc corect și respect', ['câștig cu orice preț', 'joc fără reguli']),
    e('Mâna ridicată în joc înseamnă...', null, '„Pasează-mi!”', ['„Plec acasă!”', '„Nu vreau mingea!”']),
    e('Decizia arbitrului...', null, 'se acceptă', ['se strigă', 'se ignoră']),
    e('La sfârșitul meciului, adversarilor le...', null, 'strângem mâna', ['întoarcem spatele', 'spunem că au jucat urât']),
    e('Căpitanul echipei...', null, 'își încurajează colegii', ['ceartă arbitrul', 'joacă singur']),
    e('Pe rând, la ora de sport, putem fi...', null, 'arbitru sau căpitan', ['doar spectatori', 'antrenori de adulți']),
  ];
}
