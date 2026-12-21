// Educație civică, clasa a IV-a: Apartenența locală – tradiții locale. Tradiția: obicei transmis din generație în
// generație; tradițiile locale diferă de la o zonă la alta: portul popular, meșteșugurile (ceramica de Horezu, ouăle
// încondeiate din Bucovina, porțile sculptate din Maramureș), hora, obiceiurile de peste an; tradițiile ne leagă de
// comunitate; le păstrăm învățând de la bunici; respectăm tradițiile altor zone și ale altor comunități. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-traditii-locale', titlu: 'Tradiții locale', icon: '🧺', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-traditii-locale'] };
export const CAPITOLE = ['Pornim', 'Ce este o tradiție', 'Tradițiile locului', 'Păstrăm și respectăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🧺', '', 160, 150, 110), ob('s2', '🏺', '', 312, 150, 110), ob('s3', '🥚', '', 464, 150, 110)];
const GENERATII = [ob('g1', '👵', 'bunica', 120, 130, 100), { k: 'g2', w: '➜', m: 44, x: 216, y: 130 }, ob('g3', '👩', 'mama', 312, 130, 100), { k: 'g4', w: '➜', m: 44, x: 408, y: 130 }, ob('g5', '🧒', 'copilul', 504, 130, 100),
  et('g6', 'Tradiția trece din generație în generație.', 312, 280, '#fde68a', 20)];
const LOCALE = [ob('l1', '👗', 'portul popular', 110, 120, 80), ob('l2', '🏺', 'ceramica', 250, 120, 80), ob('l3', '🥚', 'ouă încondeiate', 390, 120, 80), ob('l4', '💃', 'hora', 530, 120, 80),
  et('l5', 'Fiecare zonă le are pe ale ei.', 312, 270, '#bbf7d0', 22)];
const ZONE = [
  et('z1', '🏺 Horezu: ceramica pictată', 312, 70, '#fde68a', 21), et('z2', '🥚 Bucovina: ouăle încondeiate', 312, 145, '#bbf7d0', 21),
  et('z3', '🚪 Maramureș: porțile de lemn sculptat', 312, 220, '#bfdbfe', 21), et('z4', 'Și localitatea ta are tradițiile ei!', 312, 300, '#fecaca', 21),
];
const AN = [ob('a1', '🎶', 'colindul', 110, 130, 80), ob('a2', '🐐', 'jocul caprei', 250, 130, 80), ob('a3', '🎀', 'Mărțișorul', 390, 130, 80), ob('a4', '🎪', 'sărbătoarea satului', 530, 130, 80)];
const PASTRAM = [ob('p1', '👂', 'ascult bunicii', 130, 130, 90), ob('p2', '🙌', 'particip', 312, 130, 90), ob('p3', '🏛️', 'vizitez muzeul', 494, 130, 90)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre tradițiile locale, adică obiceiurile locului în care trăim. Ele ne leagă de oamenii din jurul nostru.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Tradițiile sunt lucruri vechi, de pe vremea bunicilor?' },

  // Ce este o tradiție
  { cap: 1, c: 'B', poza: 'arata', t: 'Multe sunt vechi, dar sunt vii și azi. O tradiție este un obicei păstrat și transmis din generație în generație: de la bunici la părinți, de la părinți la copii.', s: { obiecte: GENERATII } },
  { c: 'B', poza: 'arata', t: 'Bunica o învață pe mama să picteze ouă. Mama îl învață pe copil. Peste ani, copilul îi va învăța pe copiii lui. Așa trăiește o tradiție: cât timp cineva o duce mai departe.', s: { obiecte: cu(GENERATII, 'g6', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este o tradiție?', var: ['un obicei transmis din generație în generație', 'o modă nouă de anul acesta', 'o regulă a jocului'], corect: 'un obicei transmis din generație în generație', bine: 'Corect! Tradiția trece de la bunici la părinți și de la părinți la copii.', rau: 'O modă vine și trece repede. Tradiția este un obicei păstrat de mulți ani și transmis din generație în generație.' } },

  // Tradițiile locului
  { cap: 2, c: 'B', poza: 'arata', t: 'Tradițiile locale sunt cele ale unei localități sau ale unei zone. Ele se văd în portul popular, în meșteșuguri, în cântece și în dansuri, ca hora. Fiecare zonă le are pe ale ei.', s: { obiecte: LOCALE } },
  { c: 'B', poza: 'arata', t: 'De exemplu, la Horezu se face ceramică pictată de mână. În Bucovina se încondeiază ouă cu modele fine. În Maramureș, meșterii sculptează porți mari de lemn.', s: { obiecte: ZONE } },
  { c: 'B', poza: 'arata', t: 'Există și obiceiuri de peste an: colindul și jocul caprei, iarna, Mărțișorul, primăvara, sau sărbătoarea satului, cu horă și târg. În fiecare zonă se fac puțin altfel.', s: { obiecte: AN } },
  { c: 'C', poza: 'bucuros', t: 'La noi, iarna, vin copiii cu capra pe la case! Are o mască cu panglici colorate.' },
  { c: 'B', q: { text: 'Care dintre acestea este un meșteșug tradițional?', var: ['încondeiatul ouălor', 'jocul pe calculator', 'mersul cu trotineta'], corect: 'încondeiatul ouălor', bine: 'Bravo! Încondeiatul ouălor se învață de la meșteri și se păstrează de multe generații.', rau: 'Jocul pe calculator și trotineta sunt noi. Încondeiatul ouălor este un meșteșug tradițional, păstrat de multe generații.' } },
  { c: 'B', q: { text: 'Prin ce se deosebesc tradițiile dintre zone?', var: ['fiecare zonă are obiceiurile ei', 'toate sunt la fel peste tot', 'există doar la oraș'], corect: 'fiecare zonă are obiceiurile ei', bine: 'Corect! Portul, cântecele și meșteșugurile diferă de la o zonă la alta.', rau: 'Tradițiile nu sunt la fel peste tot. Fiecare zonă și fiecare localitate are obiceiurile ei.' }, s: { obiecte: ZONE } },

  // Păstrăm și respectăm
  { cap: 3, c: 'B', poza: 'arata', t: 'De ce sunt importante tradițiile? Pentru că ne arată de unde venim și ne fac să ne simțim acasă. Când toată lumea iese la horă sau la colind, oamenii se simt o comunitate.' },
  { c: 'B', poza: 'arata', t: 'Le păstrăm simplu: îi ascultăm pe bunici, participăm la sărbătorile locului, vizităm muzeul satului sau al orașului și învățăm un meșteșug.', s: { obiecte: PASTRAM } },
  { c: 'B', poza: 'arata', t: 'În țara noastră trăiesc și maghiari, romi, germani, ucraineni, turci și oameni din multe alte comunități. Fiecare are tradiții frumoase. Le respectăm, așa cum dorim să fie respectate și ale noastre.' },
  { c: 'B', q: { text: 'O colegă nouă are altă tradiție de Anul Nou. Ce faci?', var: ['o rog să ne povestească', 'râd că e ciudat', 'îi spun că a mea e mai bună'], corect: 'o rog să ne povestească', bine: 'Foarte frumos! Afli ceva nou, iar ea se simte primită în clasă.', rau: 'Nicio tradiție nu e mai bună decât alta. O rogi să vă povestească și afli ceva nou.' } },
  { c: 'B', poza: 'arata', t: 'Dacă locuiești în altă țară, poți păstra tradițiile familiei tale și poți cunoaște tradițiile locului în care trăiești acum. Ai astfel două comori, nu una.' },
  { c: 'B', q: { text: 'Cum poți păstra o tradiție locală?', var: ['învăț de la bunici și particip', 'o uit, că e veche', 'râd de ea'], corect: 'învăț de la bunici și particip', bine: 'Bravo! Tradiția trăiește cât timp cineva o duce mai departe.', rau: 'Dacă o uităm, tradiția dispare. O păstrăm când învățăm de la bunici și participăm.' }, s: { obiecte: PASTRAM } },
  { c: 'C', poza: 'bucuros', t: 'Duminică o rog pe bunica să mă învețe un cântec vechi din satul ei!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre tradițiile locale.', s: { obiecte: [], card: { titlu: '⭐ Tradițiile locale', randuri: ['Tradiția: obicei transmis din generație în generație.', 'Tradițiile locale: portul, meșteșugurile, cântecele, obiceiurile.', 'Fiecare zonă și fiecare localitate are tradițiile ei.', 'Le păstrăm învățând de la bunici și participând.', 'Respectăm tradițiile altor zone și ale altor comunități.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Tradiția este un obicei transmis din generație în generație. Fiecare zonă are tradițiile ei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('O tradiție se transmite...', null, 'din generație în generație', ['doar într-o zi', 'doar prin televizor']),
    e('Unde se face ceramica pictată tradițională?', null, 'la Horezu', ['la mare', 'în avion'], 'Horezu este cunoscut pentru ceramica pictată de mână.'),
    e('Care este un obicei tradițional de iarnă?', null, 'colindul', ['Mărțișorul', 'culesul cireșelor'], 'Colindul și jocul caprei sunt obiceiuri de iarnă.'),
    e('Care este un obicei de primăvară?', null, 'Mărțișorul', ['colindul', 'Plugușorul'], 'Mărțișorul se dăruiește la începutul primăverii.'),
    e('Un coleg are alte tradiții decât tine. Ce faci?', null, 'le respect și le aflu', ['râd de ele', 'îi spun să renunțe'], 'Respectăm tradițiile altora, așa cum vrem să le fie respectate pe ale noastre.'),
    e('De ce sunt importante tradițiile?', null, 'ne leagă de comunitate', ['sunt la modă', 'ne fac bogați'], 'Tradițiile ne arată de unde venim și ne fac să ne simțim acasă.'),
  ];
}
