// Joc și mișcare, clasa a IV-a (varianta Completă): aruncări și prinderi între echipe – mingi moi, încălzirea
// brațelor; aruncarea azvârlită cu o mână (piciorul opus în față, brațul din spate pe lângă cap), la distanță (mingea
// pleacă în sus și înainte), la țintă (privirea pe țintă) și la partener (dozăm forța); aruncarea împinsă cu două
// mâini de la piept; prinderea (mâinile ca o pâlnie, amortizarea spre piept) și prinderea mingii rostogolite; Suveica
// încrucișată (și varianta cu rostogolire), Mingea la căpitan (demarcarea: loc liber, mâna ridicată, toți primesc
// mingea) și Între două focuri (mingea sub nivelul umerilor, prinderea aduce punct, fără eliminare) – variante de clasă;
// capcane (arunc când colegul nu privește, prea tare de aproape, degetele întinse spre minge, smulgerea, jocul de unul
// singur); aplicăm: scorul Suveicii pe trei runde (calcul) și pasele împărțite cinstit. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-aruncare-prindere-echipe-complet', baza: 'cl4-joc-aruncare-prindere-echipe', titlu: 'Aruncări și prinderi între echipe', icon: '🏐', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-joc-miscare-aruncare-prindere-echipe'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['sv', '🔄', 'Suveica încrucișată'], ['mc', '🧢', 'Mingea la căpitan'], ['df', '🏐', 'Între două focuri']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([['i1', 'Rotiri de încheieturi'], ['i2', 'Rotiri de coate și de umeri'], ['i3', 'Pase ușoare, de aproape']], 110, { m: 24, bg: '#dcfce7' }, 76);
const AZV = coloanaCuv([['a1', 'Piciorul opus mâinii în față'], ['a2', 'Brațul pleacă din spate'], ['a3', 'Trece pe lângă cap'], ['a4', 'Mâna urmărește mingea']], 80, { m: 24, bg: '#bfdbfe' }, 66);
const SCOPURI = rand([['d', '📏', 'la distanță: în sus și înainte'], ['t', '🎯', 'la țintă: privesc ținta'], ['p', '🤝', 'la partener: cu măsură']], 180, { m: 80 });
const PRINDERE = [
  ob('p1', '🤲', 'mâinile ca o pâlnie, apoi spre piept', 170, 170, 90),
  ob('p2', '👐', 'rostogolită: palmele ca o lopățică', 454, 170, 90),
];
const SUVEICA = [
  ...[0, 1, 2].map((i) => ({ k: `a${i}`, e: '🧒', m: 46, x: 120 - i * 30, y: 200 })),
  ...[0, 1, 2].map((i) => ({ k: `b${i}`, e: '👧', m: 46, x: 500 + i * 40, y: 200 })),
  ob('minge', '🏐', '', 312, 170, 40),
  { k: 'drum', w: '↪ alerg pe dreapta, la coada coloanei din față', c: '#ffffff', m: 18, x: 312, y: 290 },
  et('A', 'A', 90, 120, '#bfdbfe', 22), et('B', 'B', 540, 120, '#fecaca', 22),
];
const CAPITAN = [
  ob('cerc1', '⭕', '', 60, 200, 90), ob('cap1', '🧢', 'căpitanul Albaștrilor', 60, 200, 40),
  ob('cerc2', '⭕', '', 564, 200, 90), ob('cap2', '👒', 'căpitanul Roșiilor', 564, 200, 40),
  ...[0, 1, 2].map((i) => ({ k: `al${i}`, e: '🔵', m: 34, x: 200 + i * 90, y: i % 2 ? 260 : 140 })),
  ...[0, 1, 2].map((i) => ({ k: `ro${i}`, e: '🔴', m: 34, x: 250 + i * 90, y: i % 2 ? 140 : 260 })),
  ob('minge', '🏐', '', 312, 200, 36),
  ob('liber', '🙋', 'sunt liber!', 380, 330, 40),
];
const FOCURI = [
  et('z1', 'capăt', 70, 40, '#fecaca', 20), et('z2', 'MIJLOC', 312, 40, '#bfdbfe', 20), et('z3', 'capăt', 554, 40, '#fecaca', 20),
  { k: 'l1', w: '┃', c: '#f59e0b', m: 200, x: 160, y: 200 }, { k: 'l2', w: '┃', c: '#f59e0b', m: 200, x: 464, y: 200 },
  ob('r1', '🔴', '', 70, 150, 40), ob('r2', '🔴', '', 70, 250, 40), ob('r3', '🔴', '', 554, 150, 40), ob('r4', '🔴', '', 554, 250, 40),
  ...[0, 1, 2, 3].map((i) => ({ k: `m${i}`, e: '🔵', m: 40, x: 250 + (i % 2) * 120, y: i < 2 ? 140 : 260 })),
  ob('minge', '🏐', 'minge moale', 120, 200, 36),
];
const GRESELI = coloanaCuv([['x1', '❌ arunc când colegul nu privește'], ['x2', '❌ arunc tare de aproape'], ['x3', '❌ prind cu degetele întinse spre minge'], ['x4', '❌ smulg mingea din mâini'], ['x5', '❌ joc doar eu, nu pasez']], 70, { m: 21, bg: '#fee2e2' }, 60);
const SCOR = [et('s0', 'Suveica: pase prinse într-un minut', 312, 45, '#fde68a', 21), ob('ech', '🔄', '', 570, 50, 46)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aruncăm și prindem mingea în echipă, pe larg: învățăm aruncarea azvârlită și cea împinsă, prinderea, apoi jucăm Suveica încrucișată, Mingea la căpitan și Între două focuri.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu arunc mereu cât pot de tare. Așa e cel mai bine, nu?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Forța o potrivim după ce vrem să facem. Dar întâi ne încălzim brațele: rotiri de încheieturi, de coate și de umeri, apoi câteva pase ușoare, de aproape. Și jucăm doar cu mingi moi.', s: { obiecte: INCALZIRE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Aruncarea azvârlită se face cu o mână. Piciorul opus mâinii stă în față. Brațul pleacă din spate, trece pe lângă cap, iar la final mâna urmărește mingea, ca și cum ar arăta drumul ei.', s: { obiecte: AZV } },
  { c: 'B', q: { text: 'Arunci azvârlit cu mâna stângă. Ce picior stă în față?', var: ['dreptul', 'stângul'], corect: 'dreptul', bine: 'Corect! Piciorul opus mâinii, dreptul, ne ține în echilibru.', rau: 'Piciorul opus mâinii care aruncă stă în față. Pentru mâna stângă, acesta e dreptul.' }, s: { obiecte: cu(AZV, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Azvârlim cu trei scopuri. La distanță, mingea pleacă în sus și înainte, nu drept în jos. La țintă privim ținta, nu mâna. La partener aruncăm cu măsură, ca să poată prinde.', s: { obiecte: SCOPURI } },
  { c: 'B', q: { text: 'Arunci la țintă. Unde privești?', var: ['la țintă', 'la mâna mea', 'la colegi'], corect: 'la țintă', bine: 'Bravo! Ochii arată drumul, iar mâna îi urmează.', rau: 'Mâna trimite mingea acolo unde privesc ochii. Privim ținta până pleacă mingea.' }, s: { obiecte: cu(SCOPURI, 't', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aruncarea împinsă se face cu ambele mâini, de la piept. Ținem mingea cu degetele răsfirate, facem un pas spre coleg și împingem brațele până se întind. E cea mai sigură pasă la distanță mică.' },
  { c: 'B', poza: 'arata', t: 'Prinderea: întindem brațele spre minge, cu degetele răsfirate, ca o pâlnie. Când mingea atinge palmele, o tragem spre piept, ca să-i luăm viteza. Mingea rostogolită o prindem aplecați, cu palmele ca o lopățică.', s: { obiecte: PRINDERE } },
  { c: 'B', q: { text: 'De ce tragem mingea spre piept când o prindem?', var: ['ca să-i luăm viteza', 'ca s-o ascundem', 'ca să nu o vadă colegii'], corect: 'ca să-i luăm viteza', bine: 'Corect! Mingea se oprește moale și nu sare din mâini.', rau: 'Mișcarea spre piept îi ia mingii viteza. Așa nu sare din mâini și nu ne lovește degetele.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Suveica încrucișată, în varianta clasei: două coloane stau față în față. Primul din coloana A pasează de la piept primului din coloana B, apoi aleargă pe partea dreaptă și se așază la coada coloanei B.', s: { obiecte: SUVEICA } },
  { c: 'B', poza: 'arata', t: 'Fiecare trece pe rând dintr-o coloană în cealaltă. Într-o rundă de un minut numărăm pasele prinse. A doua rundă o facem cu mingea rostogolită pe jos: o trimitem cu ambele mâini și o prindem aplecați.', s: { obiecte: cu(SUVEICA, 'drum', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce alergăm pe partea dreaptă la Suveică?', var: ['ca să nu stăm în calea mingii', 'ca să ajungem primii', 'așa ne place'], corect: 'ca să nu stăm în calea mingii', bine: 'Corect! Mijlocul rămâne liber pentru minge.', rau: 'Mijlocul e drumul mingii. Alergăm pe dreapta, ca să nu ne lovim de ea.' } },
  { c: 'B', poza: 'arata', t: 'Mingea la căpitan: căpitanul fiecărei echipe stă într-un cerc, la capătul terenului. Coechipierii își pasează mingea și încearcă s-o trimită căpitanului. Când căpitanul o prinde în cerc, echipa primește un punct.', s: { obiecte: CAPITAN } },
  { c: 'B', poza: 'arata', t: 'Secretul echipei e demarcarea: când colegul are mingea, te muți într-un loc liber, departe de adversari, și ridici mâna. Așa el vede unde să paseze. Cu mingea în mână nu alergăm, iar mingea nu se smulge din mâini.', s: { obiecte: cu(CAPITAN, 'liber', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci nu stau lângă adversarul meu, ci fug unde e loc gol și ridic mâna!' },
  { c: 'B', poza: 'arata', t: 'Exact! Și încă o regulă a noastră: punctul se socotește doar dacă mingea a trecut prin mâinile a cel puțin doi coechipieri. Așa toată lumea participă, iar căpitanul se schimbă după fiecare punct.' },
  { c: 'B', q: { text: 'Colegul tău are mingea, iar tu ești lângă un adversar. Ce faci?', var: ['mă mut într-un loc liber și ridic mâna', 'stau lângă adversar', 'îi smulg mingea adversarului'], corect: 'mă mut într-un loc liber și ridic mâna', bine: 'Bravo! Asta e demarcarea: un loc liber și mâna ridicată.', rau: 'Lângă adversar pasa poate fi prinsă de el. Ne mutăm într-un loc liber și ridicăm mâna.' } },
  { c: 'B', poza: 'arata', t: 'Între două focuri este numele unui joc vechi cu mingea. O echipă stă în mijloc, iar cealaltă e împărțită la cele două capete. Cei de la capete își pasează mingea și o trimit, sub nivelul umerilor, spre cei din mijloc.', s: { obiecte: FOCURI } },
  { c: 'B', poza: 'arata', t: 'Cei din mijloc se feresc sau, și mai bine, prind mingea. În varianta noastră nimeni nu iese: o atingere aduce un punct echipei de la capete, iar o minge prinsă aduce un punct echipei din mijloc. După câteva minute, echipele schimbă locurile.', s: { obiecte: cu(FOCURI, ['m0', 'm1', 'm2', 'm3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești în mijloc, iar mingea vine spre tine, la nivelul pieptului. Ce poți face?', var: ['s-o prind, pentru un punct', 'să mă ascund după un coleg', 'să o lovesc cu piciorul înapoi'], corect: 's-o prind, pentru un punct', bine: 'Corect! Prinderea aduce punct echipei tale.', rau: 'Ascunderea după coleg îl poate pune pe el în pericol. Cel mai bine e să prinzi mingea: aduce un punct.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: arunc când colegul nu se uită la mine. Mingea îl poate lovi. Strigăm numele colegului și așteptăm să ne privească. A doua: arunc cu toată forța de aproape. Colegul nu are timp să prindă.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: întind degetele drept spre minge. Mingea lovește vârful degetelor și doare. Corect: degetele răsfirate, palmele spre minge, ca o pâlnie.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău privește în altă parte. Ce faci înainte să pasezi?', var: ['îi strig numele și aștept să mă privească', 'arunc repede, poate prinde', 'arunc mai tare'], corect: 'îi strig numele și aștept să mă privească', bine: 'Corect! Pasa pleacă doar când ne privim în ochi.', rau: 'Mingea aruncată cuiva care nu privește îl poate lovi. Îi strigăm numele și pasăm când ne privește.' } },
  { c: 'B', poza: 'arata', t: 'A patra: smulg mingea din mâinile adversarului sau îl împing. Asta oprește jocul și aduce mingea celeilalte echipe. A cincea: nu pasez niciodată, vreau să joc doar eu. Dar jocul e al echipei întregi.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un adversar ține mingea în mâini. Ce ai voie?', var: ['să aștept pasa și s-o prind din zbor', 'să i-o smulg', 'să-l împing'], corect: 'să aștept pasa și s-o prind din zbor', bine: 'Bravo! Prinzi mingea din zbor, fără să atingi adversarul.', rau: 'Smulgerea și împinsul nu sunt permise. Putem prinde mingea doar din zbor sau de pe jos.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Echipa Albastră a jucat Suveica în trei runde de câte un minut. A prins optsprezece pase în prima rundă, douăzeci și două în a doua și douăzeci și cinci în a treia.', s: { obiecte: SCOR, creta: ['runda 1: 18 pase', 'runda 2: 22 de pase', 'runda 3: 25 de pase'], cretaY: 130 } },
  { c: 'B', q: { text: 'Câte pase a prins echipa în total?', rostit: 'Optsprezece, douăzeci și două și douăzeci și cinci de pase. Câte pase a prins echipa în total?', var: [65, 55, 47], corect: 65, bine: 'Corect! Optsprezece plus douăzeci și două fac patruzeci, plus douăzeci și cinci fac șaizeci și cinci.', rau: 'Adunăm pe rând: optsprezece plus douăzeci și două fac patruzeci, iar patruzeci plus douăzeci și cinci fac șaizeci și cinci.' } },
  { c: 'C', poza: 'bucuros', t: 'Și au prins tot mai multe pase de la o rundă la alta. Se vede că au învățat!', s: { creta: ['18 + 22 + 25 = 65', 'de la 18 la 25: +7 pase'] } },
  { c: 'B', poza: 'arata', t: 'La Mingea la căpitan, după joc, echipa a numărat câte pase a primit fiecare. Un coleg nu primise nicio pasă. Data viitoare, primul lucru e să-l căutăm și pe el din priviri.', s: { creta: [], obiecte: [ob('grup', '🧑‍🤝‍🧑', 'toți primesc mingea', 312, 170, 110)] } },
  { c: 'B', q: { text: 'Un coleg nu a primit nicio pasă tot jocul. Ce facem?', var: ['îi pasăm și lui', 'e treaba lui', 'îl punem rezervă'], corect: 'îi pasăm și lui', bine: 'Corect! Echipa bună îi include pe toți.', rau: 'Fiecare coleg are dreptul să joace. Îl căutăm din priviri și îi pasăm și lui.' } },
  { c: 'B', poza: 'arata', t: 'Acasă poți exersa pasele cu cineva din familie, cu o minge moale, în curte sau într-o cameră fără obiecte care se sparg. Numărați cu voce tare pasele prinse și încercați să bateți propriul record.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum aruncăm, prindem și jucăm cinstit în echipă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Aruncări și prinderi între echipe', randuri: ['Azvârlită: piciorul opus în față, mâna urmărește mingea', 'Împinsă: două mâini, de la piept, cu un pas', 'Prinderea: mâinile ca o pâlnie, mingea spre piept', 'Pasăm doar când colegul ne privește', 'Mingi moi, sub nivelul umerilor; nu smulgem', 'Ne demarcăm și îi includem pe toți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La aruncarea azvârlită piciorul opus stă în față, iar la țintă privim ținta. Aruncarea împinsă e cu două mâini, de la piept. Prindem cu mâinile ca o pâlnie și tragem mingea spre piept. Pasăm doar când colegul ne privește și ne demarcăm într-un loc liber.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Aruncarea împinsă se face cu...', null, 'două mâini, de la piept', ['un picior', 'o mână, de jos']),
    b('La țintă privim...', null, 'ținta', ['mâna', 'podeaua']),
    b('Mingea rostogolită o prindem...', null, 'aplecați, cu palmele ca o lopățică', ['drepți, cu mâinile sus', 'cu capul']),
    // mediu
    e('Ce înseamnă să te demarci?', null, 'să te muți într-un loc liber', ['să stai lângă adversar', 'să ieși din teren'], 'Demarcarea înseamnă să te muți acolo unde nu e niciun adversar și să ridici mâna.'),
    e('La aruncarea la distanță, mingea pleacă...', null, 'în sus și înainte', ['drept în jos', 'înapoi'], 'Ca să zboare departe, mingea pleacă în sus și înainte.'),
    e('🏐 La Între două focuri, ce aduce o minge prinsă de cei din mijloc?', 'La Între două focuri, ce aduce o minge prinsă de cei din mijloc?', 'un punct pentru echipa lor', ['eliminarea lor', 'nimic'], 'În varianta clasei, prinderea mingii aduce un punct echipei din mijloc.'),
    // de gândire
    e('Suveica: 20, 24 și 27 de pase. Câte în total?', 'La Suveică, o echipă a prins douăzeci, douăzeci și patru și douăzeci și șapte de pase. Câte pase în total?', 71, [61, 51], 'Douăzeci plus douăzeci și patru fac patruzeci și patru, iar patruzeci și patru plus douăzeci și șapte fac șaptezeci și unu.'),
    e('Prima rundă: 16 pase. A treia: 25. Cu câte pase a crescut?', 'În prima rundă, șaisprezece pase. În a treia, douăzeci și cinci. Cu câte pase a crescut echipa?', 9, [11, 41], 'Douăzeci și cinci minus șaisprezece fac nouă pase.'),
    e('Două runde, câte 15 pase prinse în fiecare. Câte pase în total?', 'Două runde, câte cincisprezece pase prinse în fiecare. Câte pase în total?', 30, [17, 25], 'De două ori câte cincisprezece fac treizeci de pase.'),
  ];
}
