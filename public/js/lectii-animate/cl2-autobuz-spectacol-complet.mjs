// Comunicare în limba română, clasa a II-a (varianta Completă): cum ne purtăm și ce spunem în autobuz și la spectacol,
// pe larg – locul public, călătorul și spectatorul; în stație pe trotuar, întâi coboară ceilalți, rucsacul în mână,
// validăm biletul, ne ținem de bară, vorbim încet, departe de uși; locurile pentru cei care au nevoie; cuvintele
// călătorului (Poftiți, luați loc!; Mulțumesc, stau bine în picioare; Mă scuzați, coborâți?; Îmi cer scuze!; cerem o
// informație); după ce coborâm nu traversăm prin fața autobuzului; la teatru: garderoba, biletul cu rândul și locul,
// trecem printre scaune, gongul, cortina, liniștea, antractul, aplauzele; capcane: pozele și filmările, comentariile tare.
// Varianta De bază: cl2-autobuz-spectacol. Situații originale. Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-autobuz-spectacol-complet', baza: 'cl2-autobuz-spectacol', titlu: 'Cum ne purtăm în autobuz și la spectacol', icon: '🚌', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-comportarea-autobuz-spectacol'] };
export const CAPITOLE = ['Pornim', 'În autobuz', 'Cuvinte de călător', 'La spectacol', 'Capcane', 'Regula'];

const scena = (e, w, m = 24) => [{ k: 'em', e, x: 312, y: 120, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const STATIE = [{ k: 'st', e: '🚏', x: 160, y: 160, m: 110, l: 'trotuarul' }, { k: 'bus', e: '🚌', x: 440, y: 160, m: 130 }, { k: 'fr', w: 'Așteptăm pe trotuar, departe de bordură.', box: true, m: 22, x: 312, y: 320 }];
const LOCURI = rand([['l1', '👴', 'bătrâni'], ['l2', '🤰', 'o mămică'], ['l3', '👩‍🍼', 'cu bebeluș'], ['l4', '🧑‍🦽', 'cu dizabilități']], 170, { m: 80 });
const TEATRU = rand([['t1', '🔔', 'gongul'], ['t2', '📵', 'telefon închis'], ['t3', '🎭', 'cortina']], 170, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi facem pe larg drumul spre teatru: din stație, cu autobuzul, până în sala de spectacol. Pe tot drumul învățăm cum ne purtăm și ce spunem.' },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept să văd teatrul de păpuși!' },
  { c: 'B', poza: 'arata', t: 'Autobuzul și teatrul sunt locuri publice, cu mulți oameni care nu ne cunosc. Cine merge cu autobuzul se numește călător. Cine privește un spectacol se numește spectator.', s: { obiecte: rand([['p1', '🚌', 'călătorul'], ['p2', '🎭', 'spectatorul']], 170, { m: 110 }) } },

  // În autobuz
  { cap: 1, c: 'B', poza: 'arata', t: 'În stație așteptăm pe trotuar, departe de marginea străzii. Nu ne jucăm și nu ne împingem. Autobuzul trece foarte aproape de bordură.', s: { obiecte: STATIE } },
  { c: 'B', poza: 'arata', t: 'Când autobuzul oprește, îi lăsăm întâi pe cei care coboară. Apoi urcăm pe rând, fără să ne înghesuim. Rucsacul îl dăm jos din spate și îl ținem în mână, ca să nu lovim pe nimeni.', s: { obiecte: scena('🚌🎒', 'Întâi coboară, apoi urcăm.', 26) } },
  { c: 'B', q: { text: 'Urci într-un autobuz aglomerat, cu rucsacul în spate. Ce faci?', var: ['îl țin în mână', 'îl las în spate', 'îl arunc pe jos'], corect: 'îl țin în mână', bine: 'Bravo! Așa nu lovești pe nimeni când te întorci.', rau: 'Rucsacul din spate îi lovește pe ceilalți. Îl dăm jos și îl ținem în mână.' } },
  { c: 'B', poza: 'arata', t: 'Imediat după ce urcăm, adultul validează biletul sau abonamentul. A valida înseamnă că aparatul arată că am plătit călătoria. Apoi ne ținem de bară sau stăm pe scaun.', s: { obiecte: scena('🎫', 'Validăm biletul imediat.', 26) } },
  { c: 'B', poza: 'arata', t: 'În autobuz vorbim încet și nu ascultăm muzică tare. Nu scoatem mâna pe geam și nu ne sprijinim de uși, pentru că ușile se deschid și se închid automat.', s: { obiecte: rand([['a1', '🤫', 'vorbim încet'], ['a2', '🪟', 'mâinile înăuntru'], ['a3', '🚪', 'departe de uși']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Unele scaune au un semn deasupra. Sunt pentru cei care au nevoie de ele: bătrâni, o mămică ce așteaptă un bebeluș, un părinte cu un copil mic în brațe, o persoană cu dizabilități.', s: { obiecte: LOCURI } },

  // Cuvinte de călător
  { cap: 2, c: 'B', poza: 'arata', t: 'Când oferim locul, ne ridicăm și spunem: Poftiți, vă rog, luați loc! Nu așteptăm să ni se ceară. Ne uităm în jur din când în când.', s: { obiecte: scena('💺', 'Poftiți, vă rog, luați loc!', 26) } },
  { c: 'B', q: { text: 'Un domn în vârstă, cu baston, urcă în autobuz. Toate locurile sunt ocupate. Ce faci?', var: ['îi ofer locul', 'mă prefac că dorm', 'mă uit pe geam'], corect: 'îi ofer locul', bine: 'Bravo! Te ridici și spui: Poftiți, vă rog, luați loc!', rau: 'Bastonul ne arată că domnul are nevoie de loc. Ne ridicăm și i-l oferim.' }, s: { obiecte: [{ k: 'em', e: '👴🦯', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă cineva ne oferă nouă locul, spunem: Mulțumesc frumos! Iar dacă nu avem nevoie de el, refuzăm politicos: Mulțumesc, stau bine în picioare.', s: { obiecte: [{ k: 'r1', w: 'Mulțumesc frumos!', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 130 }, { k: 'r2', w: 'Mulțumesc, stau bine în picioare.', box: true, bg: '#fde68a', m: 24, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să ajungem la ușă prin mulțime, întrebăm: Mă scuzați, coborâți la stația următoare? Dacă persoana nu coboară, ne face loc. Iar dacă am călcat pe cineva din greșeală, spunem: Îmi cer scuze!', s: { obiecte: scena('🚪', 'Mă scuzați, coborâți la următoarea?', 22) } },
  { c: 'B', q: { text: 'Autobuzul frânează și calci pe cineva pe picior. Ce spui?', var: ['Îmi cer scuze!', 'Nu e vina mea!', 'Nimic.'], corect: 'Îmi cer scuze!', bine: 'Corect! Chiar dacă n-am vrut, ne cerem scuze.', rau: 'Când deranjăm pe cineva din greșeală, spunem: Îmi cer scuze!' } },
  { c: 'B', poza: 'arata', t: 'Dacă avem nevoie de o informație, întrebăm politicos un adult: Mă scuzați, la ce stație coborâm pentru teatru? La sfârșit, îi mulțumim.', s: { obiecte: scena('🎭❓', 'La ce stație coborâm, vă rog?', 22) } },
  { c: 'B', poza: 'arata', t: 'După ce coborâm, nu traversăm prin fața autobuzului și nici prin spatele lui, pentru că șoferii nu ne văd. Așteptăm să plece și trecem strada pe trecerea de pietoni.', s: { obiecte: rand([['c1', '🚌', 'nu prin fața lui'], ['c2', '🚸', 'pe trecere']], 170, { m: 110 }) } },
  { c: 'B', q: { text: 'Ai coborât din autobuz, iar teatrul e pe partea cealaltă. Cum traversezi?', var: ['pe trecerea de pietoni', 'prin fața autobuzului', 'în fugă, pe oriunde'], corect: 'pe trecerea de pietoni', bine: 'Bravo! Pe trecere, după ce pleacă autobuzul și cu un adult alături.', rau: 'Prin fața autobuzului șoferii nu ne văd. Traversăm doar pe trecerea de pietoni.' } },

  // La spectacol
  { cap: 3, c: 'B', poza: 'arata', t: 'Am ajuns la teatru! Venim cu puțin timp înainte de început. Lăsăm geaca la garderobă și arătăm biletul la intrare. Pe bilet scrie rândul și locul nostru.', s: { obiecte: [...rand([['g1', '🧥', 'garderoba'], ['g2', '🎟️', 'biletul']], 140, { m: 100 }), { k: 'fr', w: 'Rândul 5, locul 8', box: true, bg: '#fde68a', m: 26, x: 312, y: 310 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă locul nostru e la mijlocul rândului, trecem cu fața spre cei care stau și spunem: Mă scuzați, îmi permiteți să trec? Celor care se ridică să ne lase, le mulțumim.', s: { obiecte: scena('💺💺💺', 'Mă scuzați, îmi permiteți să trec?', 22) } },
  { c: 'B', poza: 'arata', t: 'Înainte de spectacol se aude un sunet, numit gong. El ne anunță că spectacolul începe. Adulții închid telefoanele, luminile se sting și cortina se deschide.', s: { obiecte: TEATRU } },
  { c: 'B', q: { text: 'Ce ne anunță gongul de la teatru?', var: ['că începe spectacolul', 'că e pauză de masă', 'că putem vorbi'], corect: 'că începe spectacolul', bine: 'Corect! La gong ne așezăm repede pe locuri și facem liniște.', rau: 'Gongul ne anunță că spectacolul începe. Ne așezăm și facem liniște.' }, s: { obiecte: cu(TEATRU, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În timpul spectacolului privim și ascultăm în liniște. Nu foșnim pungi, nu lovim scaunul din față și nu ne ridicăm de pe loc. Dacă vrem să spunem ceva, așteptăm pauza.', s: { obiecte: rand([['s1', '🤫', 'liniște'], ['s2', '👀', 'privim'], ['s3', '🪑', 'stăm pe loc']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pauza dintre două părți ale spectacolului se numește antract. Atunci putem ieși, putem bea apă și putem vorbi. La final aplaudăm, ca să le mulțumim actorilor.', s: { obiecte: rand([['s1', '⏸️', 'antract'], ['s3', '👏', 'aplauze']], 170, { m: 110 }) } },
  { c: 'B', q: { text: 'Cum se numește pauza din mijlocul spectacolului?', var: ['antract', 'cortină', 'garderobă'], corect: 'antract', bine: 'Bravo! În antract putem vorbi, ieși puțin și bea apă.', rau: 'Pauza dintre două părți ale spectacolului se numește antract.' } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: telefonul. La spectacol nu filmăm și nu facem poze. Lumina telefonului îi deranjează pe actori și pe ceilalți spectatori.', s: { obiecte: scena('📵📸', 'Fără poze și fără filmări.', 26) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: comentăm cu voce tare. Chiar dacă ne place mult, nu strigăm și nu povestim ce se întâmplă. Despre spectacol vorbim în antract sau după ce ieșim.', s: { obiecte: scena('🤫', 'Vorbim în antract sau după.', 26) } },
  { c: 'B', q: { text: 'Un personaj e foarte amuzant și vrei să-i spui colegului. Când îi spui?', var: ['în antract', 'imediat, tare', 'strigând la actor'], corect: 'în antract', bine: 'Corect! Păstrezi gluma pentru antract, iar ceilalți se bucură de spectacol.', rau: 'În timpul spectacolului tăcem. Îi spunem colegului în antract sau după spectacol.' } },
  { c: 'C', poza: 'bucuros', t: 'La sfârșit am aplaudat mult! Iar în autobuz, spre casă, i-am povestit mamei tot spectacolul, încet.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm în autobuz și la spectacol.', s: { obiecte: [], card: { titlu: '⭐ În autobuz și la spectacol', randuri: ['În stație, pe trotuar. Întâi coboară ceilalți, apoi urcăm.', 'Validăm biletul, ne ținem de bară, vorbim încet.', 'Poftiți, luați loc! Mă scuzați, coborâți? Îmi cer scuze!', 'Traversăm pe trecere, nu prin fața autobuzului.', 'La teatru: garderoba, liniște, antract, aplauze.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În autobuz și la spectacol ne gândim și la ceilalți, vorbim politicos și avem grijă de siguranța noastră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce facem când oprește autobuzul în stație?', null, 'îi lăsăm să coboare', ['urcăm în grabă', 'împingem la ușă'], 'Întâi coboară ceilalți, apoi urcăm noi.'),
    b('Cum vorbim în autobuz?', null, 'încet', ['tare', 'strigând'], 'Vorbim încet, ca să nu-i deranjăm pe ceilalți călători.'),
    b('Ce spui când cineva îți oferă locul?', null, 'Mulțumesc frumos!', ['Era timpul!', 'Nimic.'], 'Mulțumim: Mulțumesc frumos!'),
    // mediu
    e('Cum se numește cel care merge cu autobuzul?', null, 'călător', ['spectator', 'actor'], 'Cine merge cu autobuzul este călător. Cine privește un spectacol este spectator.'),
    e('Ce scrie pe biletul de teatru?', null, 'rândul și locul', ['numele tău', 'adresa ta'], 'Pe bilet scrie rândul și locul unde stăm.'),
    e('Când putem vorbi la teatru?', null, 'în antract', ['în timpul piesei', 'oricând'], 'În timpul spectacolului tăcem. Vorbim în antract, adică în pauză.'),
    // de gândire
    e('Unde traversăm după ce coborâm din autobuz?', null, 'pe trecerea de pietoni', ['prin fața autobuzului', 'prin spatele lui'], 'Prin fața sau prin spatele autobuzului șoferii nu ne văd. Traversăm pe trecere.'),
    e('Vrei o amintire de la spectacol. Ce faci?', null, 'fac o poză după, afară', ['filmez în timpul piesei', 'fac poze cu bliț'], 'În timpul spectacolului nu filmăm și nu facem poze. Le facem după, afară.'),
  ];
}
