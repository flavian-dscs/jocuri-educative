// Educație civică, clasa a IV-a: Valori morale – altruismul și egoismul. O întâmplare cu o singură bicicletă la bunici;
// egoismul (te gândești doar la tine, nu-ți pasă de ceilalți); altruismul (te gândești și la ceilalți și îi ajuți fără
// să aștepți ceva în schimb, chiar dacă renunți la ceva al tău); exemple; grija de sine nu e egoism; împărțim corect, pe
// rând. Întâmplare originală: „Bicicleta de la bunici”, de Bali. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-altruism-egoism', titlu: 'Altruismul și egoismul', icon: '🤲', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-altruism-egoism'] };
export const CAPITOLE = ['Pornim', 'Egoismul', 'Altruismul', 'Grija de mine și de ceilalți', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const CURTE = [ob('bic', '🚲', 'o singură bicicletă', 150, 140, 110), ob('luca', '🧒', 'Luca', 330, 140, 90), ob('vera', '👧', 'Vera așteaptă', 500, 140, 90)];
const EGO = [et('eg', 'EGOISMUL', 312, 50, '#fecaca', 26), et('e1', 'mă gândesc doar la mine', 312, 130, '#fee2e2', 21), et('e2', 'vreau totul pentru mine', 312, 190, '#fee2e2', 21), et('e3', 'nu-mi pasă că alții așteaptă', 312, 250, '#fee2e2', 21),
  et('e4', 'ego = eu (în latină)', 312, 320, '#e5e7eb', 18)];
const ALTRU = [et('al', 'ALTRUISMUL', 312, 50, '#bbf7d0', 26), et('a1', 'mă gândesc și la ceilalți', 312, 130, '#dcfce7', 21), et('a2', 'ajut fără să cer ceva în schimb', 312, 190, '#dcfce7', 21), et('a3', 'renunț uneori la ceva al meu', 312, 250, '#dcfce7', 21),
  et('a4', 'alter = celălalt (în latină)', 312, 320, '#e5e7eb', 18)];
const EXEMPLE = [ob('x1', '🧸', 'donez jucării', 110, 140, 80), ob('x2', '💺', 'cedez locul', 250, 140, 80), ob('x3', '📘', 'explic lecția', 390, 140, 80), ob('x4', '🍎', 'împart gustarea', 530, 140, 80)];
const ECHILIBRU = [ob('g1', '🛌', 'mă odihnesc', 130, 130, 80), ob('g2', '📒', 'îmi fac temele', 312, 130, 80), ob('g3', '🥗', 'mănânc', 494, 130, 80),
  et('g4', 'Grija de mine nu e egoism.', 312, 270, '#bbf7d0', 22)];
const RAND = [ob('r1', '🚲', '', 140, 140, 90), ob('r2', '⏱️', 'pe rând', 312, 140, 90), ob('r3', '🤝', 'împreună', 484, 140, 90)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre altruism și egoism. Încep cu o întâmplare de la bunici.', s: { obiecte: [ob('in', '🤲', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Verii Luca și Vera și-au petrecut o săptămână la bunici. În curte era o singură bicicletă. Luca a luat-o din prima dimineață și n-a mai dat-o nimănui toată ziua. Vera s-a uitat la el de pe prispă.', s: { obiecte: CURTE } },
  { c: 'C', poza: 'gandeste', t: 'Dar bicicleta era a bunicilor, nu a lui Luca! Vera ar fi vrut și ea să se plimbe.' },

  // Egoismul
  { cap: 1, c: 'B', poza: 'arata', t: 'Așa e. Luca s-a purtat egoist. Egoismul înseamnă să te gândești doar la tine, la ce vrei tu, fără să-ți pese de ceilalți. Cuvântul are la bază latinescul ego, care înseamnă eu.', s: { obiecte: EGO } },
  { c: 'B', poza: 'arata', t: 'Egoismul se vede des: cine ia mereu cea mai mare felie, cine nu dă nimănui mingea, cine vrea să fie mereu primul, cine nu ajută niciodată la curățenie, dar vrea camera curată.', s: { obiecte: cu(EGO, 'e2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care faptă arată egoism?', var: ['iau toate creioanele colorate doar pentru mine', 'împart creioanele cu colegul', 'îi împrumut o carioca'], corect: 'iau toate creioanele colorate doar pentru mine', bine: 'Corect! Cine ia tot pentru el nu se gândește că și ceilalți vor să coloreze.', rau: 'Să împarți și să împrumuți sunt fapte frumoase. Să iei toate creioanele doar pentru tine e egoism.' } },

  // Altruismul
  { cap: 2, c: 'B', poza: 'arata', t: 'Opusul egoismului este altruismul. Altruismul înseamnă să te gândești și la ceilalți și să-i ajuți fără să aștepți ceva în schimb, chiar dacă renunți la ceva al tău. Cuvântul are la bază latinescul alter, adică celălalt.', s: { obiecte: ALTRU } },
  { c: 'B', poza: 'arata', t: 'Exemple de altruism: donezi jucăriile cu care nu te mai joci, cedezi locul în autobuz unui om în vârstă, îi explici lecția unui coleg, împarți gustarea cu cine și-a uitat-o pe a lui.', s: { obiecte: EXEMPLE } },
  { c: 'B', q: { text: 'Ce înseamnă altruismul?', var: ['să-i ajut pe alții fără să cer ceva în schimb', 'să mă gândesc doar la mine', 'să ajut doar pe bani'], corect: 'să-i ajut pe alții fără să cer ceva în schimb', bine: 'Bravo! Altruistul se gândește și la ceilalți.', rau: 'Să te gândești doar la tine este egoism, iar ajutorul pe bani este un târg. Altruismul înseamnă să ajuți fără să ceri ceva în schimb.' } },
  { c: 'B', poza: 'arata', t: 'Înapoi la bunici. Seara, bunicul l-a întrebat pe Luca: Cum crezi că s-a simțit Vera toată ziua? Luca s-a gândit și s-a rușinat. A doua zi, i-a dat Verei bicicleta primul.', s: { obiecte: cu(CURTE, 'vera', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce l-a ajutat pe Luca să se schimbe?', var: ['s-a gândit cum s-a simțit Vera', 'a primit o bicicletă nouă', 'Vera s-a certat cu el'], corect: 's-a gândit cum s-a simțit Vera', bine: 'Exact! Când te pui în locul celuilalt, egoismul se topește.', rau: 'Nu o bicicletă nouă și nici cearta. Luca s-a gândit cum s-a simțit Vera și a înțeles.' } },

  // Nici egoist, nici fără grijă de tine
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Atunci, ca să nu fie egoism, trebuie să dau tot ce am?' },
  { c: 'B', poza: 'arata', t: 'Nu! Să ai grijă de tine nu e egoism: să mănânci, să te odihnești, să-ți faci temele, să spui nu când ceva nu e bine. Altruismul înseamnă să nu-i uiți pe ceilalți, nu să te uiți pe tine.', s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Când e un singur lucru pentru mai mulți, îl folosim pe rând sau împreună. Din a doua zi, Luca și Vera au mers pe rând cu bicicleta, apoi au inventat un joc în doi: unul pedala, celălalt cronometra.', s: { obiecte: RAND } },
  { c: 'B', q: { text: 'E un singur leagăn în parc și sunteți trei copii. Ce e corect?', var: ['ne dăm pe rând', 'stau eu toată ziua', 'îi împing pe ceilalți'], corect: 'ne dăm pe rând', bine: 'Bravo! Așa se bucură toți.', rau: 'Dacă stai toată ziua sau îi împingi pe alții, doar tu te bucuri. Pe rând, se bucură toți.' }, s: { obiecte: RAND } },
  { c: 'B', q: { text: 'Ai obosit și vrei să te odihnești după teme. Este egoism?', var: ['nu, e grijă de mine', 'da, e egoism'], corect: 'nu, e grijă de mine', bine: 'Corect! Odihna e o nevoie, nu egoism.', rau: 'Să te odihnești când ai nevoie nu e egoism. Egoismul înseamnă să nu-ți pese deloc de alții.' } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare când avem o singură minge, propun să facem echipe și să ne jucăm toți!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre altruism și egoism.', s: { obiecte: [], card: { titlu: '⭐ Altruismul și egoismul', randuri: ['Egoismul: mă gândesc doar la mine.', 'Altruismul: mă gândesc și la ceilalți și îi ajut fără răsplată.', 'Mă pun în locul celuilalt: cum se simte?', 'Grija de mine nu e egoism.', 'Ce e pentru mai mulți folosim pe rând sau împreună.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Egoistul se gândește doar la el. Altruistul se gândește și la ceilalți și îi ajută.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care este opusul egoismului?', null, 'altruismul', ['curajul', 'cinstea']),
    e('Cine ia mereu cea mai mare felie de tort este...', null, 'egoist', ['altruist', 'modest']),
    e('Care faptă arată altruism?', null, 'cedez locul unui bătrân', ['îmi păstrez locul și mă prefac că dorm', 'iau locul altuia']),
    e('Ce înseamnă cuvântul latinesc ego?', null, 'eu', ['celălalt', 'prieten'], 'Ego înseamnă eu, iar alter înseamnă celălalt.'),
    e('Un singur joc pentru doi copii. Ce e corect?', null, 'ne jucăm pe rând', ['îl țin doar eu', 'îl ascund'], 'Ce e pentru mai mulți folosim pe rând sau împreună.'),
    e('Să-ți faci temele și să te odihnești este...', null, 'grijă de tine', ['egoism', 'răutate'], 'Grija de tine nu e egoism.'),
  ];
}
