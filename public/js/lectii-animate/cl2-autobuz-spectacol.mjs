// Comunicare în limba română, clasa a II-a: cum ne purtăm și ce spunem în autobuz (urcăm după ce coboară
// ceilalți, oferim locul, cerem să trecem) și la spectacol (la timp, liniște, trecem printre rânduri, aplaudăm). Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-autobuz-spectacol', titlu: 'Cum ne purtăm în autobuz și la spectacol', icon: '🚌', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-comportarea-autobuz-spectacol'] };
export const CAPITOLE = ['Pornim', 'În autobuz', 'Cuvinte de călător', 'La spectacol', 'Regula'];

const scena = (e, w, m = 26) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const LOCURI = rand([['l1', '👴', 'bătrâni'], ['l2', '🤰', 'o mămică'], ['l3', '👩‍🍼', 'cu bebeluș'], ['l4', '🧑‍🦽', 'cu dizabilități']], 170, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi mergem cu autobuzul la teatru. Pe drum și la spectacol învățăm cum ne purtăm și ce cuvinte folosim.' },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept! N-am mai mers de mult la teatru.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În stație așteptăm pe trotuar, nu pe marginea străzii. Când vine autobuzul, îi lăsăm întâi pe cei care coboară, apoi urcăm.', s: { obiecte: [{ k: 'st', e: '🚏', x: 160, y: 160, m: 110 }, { k: 'bus', e: '🚌', x: 440, y: 160, m: 130 }, { k: 'fr', w: 'Întâi coboară, apoi urcăm.', box: true, m: 26, x: 312, y: 310 }] } },
  { c: 'B', q: { text: 'Autobuzul a oprit în stație. Ce facem întâi?', var: ['îi lăsăm să coboare', 'urcăm în grabă', 'împingem la ușă'], corect: 'îi lăsăm să coboare', bine: 'Bravo! Întâi coboară ceilalți, apoi urcăm noi.', rau: 'Îi lăsăm întâi pe cei care coboară, apoi urcăm.' } },
  { c: 'B', poza: 'arata', t: 'În autobuz ne ținem de bară sau stăm pe scaun. Vorbim încet, ca să nu-i deranjăm pe ceilalți călători. Biletul se validează imediat ce urcăm.', s: { obiecte: scena('🚌🎫', 'Vorbim încet, ne ținem de bară.', 24) } },
  { c: 'B', poza: 'arata', t: 'Scaunele sunt mai ales pentru cei care au nevoie: bătrâni, o mămică ce așteaptă un bebeluș, cineva cu un copil mic în brațe sau o persoană cu dizabilități.', s: { obiecte: LOCURI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când oferim locul, ne ridicăm și spunem: Poftiți, vă rog, luați loc! Iar dacă cineva ne oferă locul nouă, spunem: Mulțumesc frumos!', s: { obiecte: scena('💺', 'Poftiți, vă rog, luați loc!') } },
  { c: 'B', q: { text: 'O bunică urcă și nu mai are loc. Ce spui?', var: ['Poftiți, luați loc!', 'Stau eu aici!', 'Nu mă uit.'], corect: 'Poftiți, luați loc!', bine: 'Bravo! Bunica se bucură de politețea ta.', rau: 'Ne ridicăm și spunem: Poftiți, vă rog, luați loc!' }, s: { obiecte: [{ k: 'em', e: '👵', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă trebuie să cobor, dar e aglomerat la ușă?' },
  { c: 'B', poza: 'arata', t: 'Întrebăm politicos: Mă scuzați, coborâți la stația următoare? Dacă persoana nu coboară, ne lasă să trecem. Nu împingem.', s: { obiecte: scena('🚪', 'Mă scuzați, coborâți la următoarea?', 22) } },
  { c: 'B', q: { text: 'Trebuie să cobori, dar în fața ușii stă un domn. Ce spui?', var: ['Mă scuzați, coborâți?', 'Mută-te!', 'Nimic, împing.'], corect: 'Mă scuzați, coborâți?', bine: 'Corect! Întrebăm politicos și așteptăm.', rau: 'Întrebăm politicos: Mă scuzați, coborâți la stația următoare?' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Am ajuns la teatru! Venim la timp, lăsăm geaca la garderobă, iar adulții își închid telefonul sau îl pun pe silențios.', s: { obiecte: rand([['t1', '🎭', 'teatru'], ['t2', '🧥', 'garderoba'], ['t3', '📵', 'fără telefon']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Dacă locul nostru e la mijlocul rândului, trecem cu fața spre cei care stau și spunem: Mă scuzați, îmi permiteți să trec?', s: { obiecte: scena('💺💺💺', 'Mă scuzați, îmi permiteți?') } },
  { c: 'B', q: { text: 'Cum treci printre scaune spre locul tău?', var: ['Mă scuzați, permiteți?', 'Dați-vă la o parte!', 'Sar peste ei.'], corect: 'Mă scuzați, permiteți?', bine: 'Bravo! Cerem voie și trecem cu grijă.', rau: 'Cerem voie politicos: Mă scuzați, îmi permiteți să trec?' } },
  { c: 'B', poza: 'arata', t: 'În timpul spectacolului tăcem și privim. Nu foșnim pungi și nu lovim scaunul din față. La sfârșit aplaudăm actorii, ca să le mulțumim.', s: { obiecte: rand([['s1', '🤫', 'liniște'], ['s2', '👀', 'privim'], ['s3', '👏', 'aplaudăm']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Spectacolul s-a terminat. Ce facem?', var: ['aplaudăm actorii', 'fluierăm', 'plecăm în fugă'], corect: 'aplaudăm actorii', bine: 'Corect! Aplauzele sunt mulțumirea noastră pentru actori.', rau: 'La final aplaudăm actorii, ca să le mulțumim.' }, s: { obiecte: [{ k: 'em', e: '🎭👏', x: 312, y: 160, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am aplaudat până m-au durut palmele! A fost un spectacol minunat.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm în autobuz și la spectacol.', s: { obiecte: [], card: { titlu: '⭐ În autobuz și la spectacol', randuri: ['Întâi coboară ceilalți, apoi urcăm.', 'Oferim locul: Poftiți, vă rog, luați loc!', 'La spectacol: liniște, iar la final aplauze.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În autobuz și la spectacol ne gândim și la ceilalți și vorbim politicos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde așteptăm autobuzul?', null, 'pe trotuar, în stație', ['pe marginea străzii', 'în mijlocul drumului']),
    e('Cui oferim locul în autobuz?', null, 'unui bătrân', ['unui coleg grăbit', 'nimănui']),
    e('Cum vorbim în autobuz?', null, 'încet', ['foarte tare', 'strigând']),
    e('Ce spui când cineva îți oferă locul?', null, 'Mulțumesc frumos!', ['Era timpul!', 'Nu mă interesează.']),
    e('Ce facem în timpul spectacolului?', null, 'tăcem și privim', ['mâncăm zgomotos', 'vorbim tare']),
    e('Unde lăsăm geaca la teatru?', null, 'la garderobă', ['pe scenă', 'pe jos']),
  ];
}
