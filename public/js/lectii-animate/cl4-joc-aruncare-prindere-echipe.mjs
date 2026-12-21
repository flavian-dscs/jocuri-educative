// Joc și mișcare, clasa a IV-a: aruncări și prinderi între echipe: mingi moi și încălzire; aruncarea azvârlită cu
// o mână (piciorul opus în față), la distanță, la țintă și la partener; aruncarea împinsă cu două mâini de la piept;
// prinderea mingii pasate și a mingii rostogolite; Suveica încrucișată, Mingea la căpitan și Între două focuri, în
// variante de clasă, fără eliminare, cu mingea trimisă sub nivelul umerilor. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-aruncare-prindere-echipe', titlu: 'Aruncări și prinderi între echipe', icon: '🏐', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-joc-miscare-aruncare-prindere-echipe'] };
export const CAPITOLE = ['Pornim', 'Aruncăm și prindem', 'Suveica încrucișată', 'Jocuri pe echipe', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['sv', '🔄', 'Suveica încrucișată'], ['mc', '🧢', 'Mingea la căpitan'], ['df', '🏐', 'Între două focuri']], 170, { m: 90 });
const ARUNCARI = [
  et('az', 'azvârlită: cu o mână, de deasupra umărului', 312, 90, '#bfdbfe', 21),
  et('az2', 'la distanță · la țintă · la partener', 312, 150, '#eff6ff', 19),
  et('im', 'împinsă: cu două mâini, de la piept', 312, 240, '#bbf7d0', 21),
];
const PRINDERE = [
  ob('p1', '🤲', 'mingea pasată: o tragem spre piept', 170, 170, 90),
  ob('p2', '👐', 'mingea rostogolită: palmele ca o lopățică', 454, 170, 90),
];
const SUVEICA = [
  ...[0, 1, 2].map((i) => ({ k: `a${i}`, e: '🧒', m: 46, x: 90 - i * 30 + 30, y: 200 })),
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
];
const FOCURI = [
  et('z1', 'capăt', 70, 40, '#fecaca', 20), et('z2', 'MIJLOC', 312, 40, '#bfdbfe', 20), et('z3', 'capăt', 554, 40, '#fecaca', 20),
  { k: 'l1', w: '┃', c: '#f59e0b', m: 200, x: 160, y: 200 }, { k: 'l2', w: '┃', c: '#f59e0b', m: 200, x: 464, y: 200 },
  ob('r1', '🔴', '', 70, 150, 40), ob('r2', '🔴', '', 70, 250, 40), ob('r3', '🔴', '', 554, 150, 40), ob('r4', '🔴', '', 554, 250, 40),
  ...[0, 1, 2, 3].map((i) => ({ k: `m${i}`, e: '🔵', m: 40, x: 250 + (i % 2) * 120, y: i < 2 ? 140 : 260 })),
  ob('minge', '🏐', 'minge moale', 120, 200, 36),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aruncăm și prindem mingea în echipă: la Suveica încrucișată, la Mingea la căpitan și la Între două focuri. Mingea ne ascultă, dacă știm cum s-o trimitem.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'La clasă jucăm cu mingi moi, de burete sau de cauciuc ușor. Ne încălzim brațele: rotim încheieturile, coatele și umerii. Și ne uităm mereu la colegul căruia îi trimitem mingea.' },
  { c: 'B', q: { text: 'Cu ce minge jucăm jocurile de aruncare la clasă?', var: ['cu o minge moale', 'cu o minge grea, medicinală', 'cu o minge tare, de piele'], corect: 'cu o minge moale', bine: 'Corect! Mingea moale nu lovește dureros pe nimeni.', rau: 'O minge grea sau tare poate lovi dureros. În jocurile de aruncare folosim mingi moi.' } },

  // Aruncăm și prindem
  { cap: 1, c: 'B', poza: 'arata', t: 'Aruncarea azvârlită se face cu o mână, de deasupra umărului. Dacă arunci cu mâna dreaptă, piciorul stâng stă în față. Brațul pleacă din spate, trece pe lângă cap, iar mingea zboară departe.', s: { obiecte: cu(ARUNCARI, ['az'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O folosim la distanță, la țintă sau spre un partener. Spre partener nu aruncăm cu toată forța, ci atât cât să poată prinde ușor.', s: { obiecte: cu(ARUNCARI, ['az2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aruncarea împinsă se face cu ambele mâini, de la piept: facem un pas spre coleg și împingem brațele înainte, până se întind. Este pasa sigură, pentru distanțe scurte.', s: { obiecte: cu(ARUNCARI, ['im'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arunci azvârlit cu mâna dreaptă. Ce picior stă în față?', var: ['stângul', 'dreptul'], corect: 'stângul', bine: 'Corect! Piciorul opus mâinii care aruncă stă în față și ne ține în echilibru.', rau: 'La aruncarea azvârlită, piciorul opus mâinii stă în față. Pentru mâna dreaptă, acesta e stângul.' } },
  { c: 'B', poza: 'arata', t: 'Prinderea: privim mingea până ajunge în palme și o tragem ușor spre piept. Mingea rostogolită pe jos o prindem aplecați, cu palmele lipite ca o lopățică și degetele în jos.', s: { obiecte: PRINDERE } },
  { c: 'B', q: { text: 'Mingea vine rostogolită pe jos. Cum o prinzi?', var: ['aplecat, cu palmele ca o lopățică', 'drept, cu mâinile sus', 'cu o singură mână, din fugă'], corect: 'aplecat, cu palmele ca o lopățică', bine: 'Bravo! Palmele lipite, degetele în jos, și mingea nu trece printre picioare.', rau: 'Mingea rostogolită o prindem aplecați, cu ambele palme lipite ca o lopățică.' }, s: { obiecte: cu(PRINDERE, 'p2', { lumina: true }) } },

  // Suveica încrucișată
  { cap: 2, c: 'B', poza: 'arata', t: 'La Suveica încrucișată, în varianta clasei, două coloane stau față în față, la câțiva metri. Primul din coloana A îi trimite mingea primului din coloana B, apoi aleargă pe partea dreaptă și se așază la coada coloanei B.', s: { obiecte: SUVEICA } },
  { c: 'B', poza: 'arata', t: 'Așa, fiecare trece pe rând dintr-o coloană în cealaltă, de aceea suveica e încrucișată. Echipa numără pasele prinse într-un minut. Mingea scăpată nu e o rușine: o ridicăm și continuăm.', s: { obiecte: cu(SUVEICA, 'drum', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și alerg mereu pe partea dreaptă, ca să nu-mi iasă mingea în cale!' },
  { c: 'B', q: { text: 'La Suveica încrucișată, după ce ai pasat...', var: ['alerg la coada coloanei din față', 'rămân pe loc', 'mă așez jos'], corect: 'alerg la coada coloanei din față', bine: 'Corect! Pe partea dreaptă, la coada coloanei din față.', rau: 'După pasă alergăm pe partea dreaptă și ne așezăm la coada coloanei din față.' } },

  // Jocuri pe echipe
  { cap: 3, c: 'B', poza: 'arata', t: 'La Mingea la căpitan, fiecare echipă are un căpitan care stă într-un cerc, la capătul terenului. Coechipierii își pasează mingea și încearcă s-o trimită căpitanului. Când căpitanul o prinde în cerc, echipa primește un punct.', s: { obiecte: CAPITAN } },
  { c: 'B', poza: 'arata', t: 'Reguli de clasă: cu mingea în mână nu alergăm, ci o pasăm repede. Adversarii pot prinde mingea din zbor, dar nu o smulg din mâini și nu împing. Căpitanul se schimbă după fiecare punct.', s: { obiecte: cu(CAPITAN, 'minge', { lumina: true }) } },
  { c: 'B', q: { text: 'La Mingea la căpitan ai prins mingea. Ce faci?', var: ['o pasez unui coechipier liber', 'alerg cu ea până la căpitan', 'o țin cât mai mult'], corect: 'o pasez unui coechipier liber', bine: 'Corect! Pasele rapide duc mingea la căpitan.', rau: 'Cu mingea în mână nu alergăm. O pasăm repede unui coechipier liber.' } },
  { c: 'B', poza: 'arata', t: 'Între două focuri este numele unui joc vechi cu mingea. O echipă stă în mijloc, iar cealaltă e împărțită la cele două capete. Cei de la capete trimit mingea moale sub nivelul umerilor, ca să-i atingă pe cei din mijloc.', s: { obiecte: FOCURI } },
  { c: 'B', poza: 'arata', t: 'Cei din mijloc se feresc sau prind mingea. În varianta noastră nimeni nu iese: o atingere aduce un punct echipei de la capete, iar o minge prinsă aduce un punct echipei din mijloc. Apoi echipele schimbă locurile.' },
  { c: 'B', q: { text: 'La Între două focuri, unde trimitem mingea?', var: ['sub nivelul umerilor', 'spre cap', 'oriunde, cât mai tare'], corect: 'sub nivelul umerilor', bine: 'Corect! Mingea moale, trimisă sub nivelul umerilor, nu lovește capul nimănui.', rau: 'Spre cap nu trimitem niciodată mingea. Țintim sub nivelul umerilor, cu o minge moale.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum aruncăm și prindem în echipă, în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Aruncări și prinderi', randuri: ['Azvârlită: o mână, piciorul opus în față', 'Împinsă: două mâini, de la piept', 'Prindem cu privirea pe minge, o tragem spre piept', 'Mingi moi, mereu sub nivelul umerilor', 'Nu smulgem, nu împingem; nimeni nu iese din joc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Aruncarea azvârlită se face cu o mână, cu piciorul opus în față; cea împinsă, cu două mâini, de la piept. Prindem privind mingea și o tragem spre piept. Jucăm cu mingi moi și trimitem mingea sub nivelul umerilor.' });
  return [
    e('Aruncarea împinsă se face cu...', null, 'două mâini, de la piept', ['o mână, de deasupra capului', 'piciorul']),
    e('La aruncarea azvârlită cu mâna stângă, în față stă piciorul...', null, 'drept', ['stâng']),
    e('Mingea rostogolită o prindem cu palmele...', null, 'ca o lopățică', ['ridicate sus', 'la spate']),
    e('La Mingea la căpitan, cu mingea în mână...', null, 'nu alergăm', ['alergăm cât vrem', 'ne ascundem']),
    e('🏐 La Între două focuri, în varianta clasei, cine e atins...', 'La Între două focuri, în varianta clasei, ce se întâmplă cu cel atins?', 'rămâne în joc', ['iese din joc', 'pleacă acasă']),
    e('La Suveica încrucișată, după pasă alergăm pe partea...', null, 'dreaptă', ['stângă', 'mijlocului']),
  ];
}
