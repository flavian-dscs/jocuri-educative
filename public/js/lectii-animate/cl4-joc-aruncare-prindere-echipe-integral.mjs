// Joc și mișcare, clasa a IV-a (varianta Integrală): aruncări și prinderi între echipe – toată lecția, spusă concis.
// Ce știm deja: mingi moi, încălzirea brațelor, privirea pe minge, rostogolirea și prinderea din clasele mici.
// Aruncarea azvârlită cu o mână (piciorul opus în față, brațul din spate pe lângă cap, mâna urmărește mingea) la
// distanță (în sus și înainte), la țintă (privirea pe țintă) și la partener (dozăm forța, îl strigăm pe nume).
// Aruncarea împinsă cu două mâini de la piept (pasul spre coleg, brațele se întind). Prinderea cu două mâini: mâinile
// ca o pâlnie, amortizarea spre piept; mingea sus (degetele mari apropiate) și jos (degetele mici apropiate); mingea
// rostogolită (aplecați, palmele ca o lopățică). Jocurile din programă, în variante de clasă: Suveica încrucișată,
// Mingea la căpitan (demarcarea), Între două focuri și Vânătorii și rațele (mingea moale, doar sub umeri / la picioare,
// fără eliminare). Capcane; aplicăm: scorul pe runde (calcul) și pasele împărțite cinstit.
// Programa: 4-joc-miscare-aruncare-prindere-echipe (1.2). Variantele De bază și Completă:
// cl4-joc-aruncare-prindere-echipe(-complet). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-aruncare-prindere-echipe-integral', baza: 'cl4-joc-aruncare-prindere-echipe', titlu: 'Aruncări și prinderi între echipe', icon: '🏐', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-joc-miscare-aruncare-prindere-echipe'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Aruncarea azvârlită', 'Aruncarea împinsă', 'Prinderea', 'Jocurile între echipe', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['az', '💪', 'azvârlim'], ['im', '🙌', 'împingem'], ['pr', '🤲', 'prindem']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([['i1', 'Rotiri de încheieturi'], ['i2', 'Rotiri de coate și de umeri'], ['i3', 'Pase ușoare, de aproape'], ['i4', 'Doar mingi moi']], 80, { m: 24, bg: '#dcfce7' }, 66);
const AZV = coloanaCuv([['a1', 'Piciorul opus mâinii în față'], ['a2', 'Brațul pleacă din spate'], ['a3', 'Trece pe lângă cap'], ['a4', 'Mâna urmărește mingea']], 80, { m: 24, bg: '#bfdbfe' }, 66);
const SCOPURI = rand([['d', '📏', 'la distanță: în sus și înainte'], ['t', '🎯', 'la țintă: privesc ținta'], ['p', '🤝', 'la partener: cu măsură']], 180, { m: 80, cls: 'ingust' });
const IMPINSA = coloanaCuv([['p1', 'Mingea la piept, degetele răsfirate'], ['p2', 'Coatele ușor în lateral'], ['p3', 'Un pas spre coleg'], ['p4', 'Brațele se întind, palmele în afară']], 80, { m: 23, bg: '#bbf7d0' }, 66);
const PRINDERE = coloanaCuv([['r1', 'Brațele spre minge, ca o pâlnie'], ['r2', 'Mingea sus: degetele mari apropiate'], ['r3', 'Mingea jos: degetele mici apropiate'], ['r4', 'Tragem mingea spre piept']], 80, { m: 23, bg: '#fde68a' }, 66);
const ROSTOGOL = [ob('rs', '👐', 'palmele ca o lopățică', 200, 170, 90), ob('gn', '🧎', 'aplecat, genunchii îndoiți', 424, 170, 90)];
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
const RATE = [
  { k: 'teren', w: '- - - terenul rațelor - - -', c: '#ffffff', m: 17, x: 312, y: 100 },
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `r${i}`, e: '🦆', m: 40, x: 200 + (i % 3) * 110, y: i < 3 ? 160 : 250 })),
  ob('v1', '🧒', 'vânători', 312, 40, 46), ob('v2', '👧', 'vânători', 312, 345, 46),
];
const GRESELI = coloanaCuv([['x1', '❌ arunc când colegul nu privește'], ['x2', '❌ arunc tare de aproape'], ['x3', '❌ prind cu degetele întinse spre minge'], ['x4', '❌ smulg mingea din mâini'], ['x5', '❌ joc doar eu, nu pasez']], 70, { m: 21, bg: '#fee2e2' }, 60);
const SCOR = [et('s0', 'Suveica: pase prinse într-un minut', 312, 45, '#fde68a', 21), ob('ech', '🔄', '', 570, 50, 46)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm toată lecția despre aruncări și prinderi între echipe: aruncarea azvârlită, aruncarea împinsă de la piept și prinderea. Apoi jucăm Suveica încrucișată, Mingea la căpitan, Între două focuri și Vânătorii și rațele.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu arunc mereu cât pot de tare. Așa e cel mai bine, nu?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Forța o potrivim după ce vrem să facem. Azi afli când aruncăm departe, când precis și când ușor, ca să poată prinde colegul.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi ne încălzim brațele: rotiri de încheieturi, de coate și de umeri, apoi câteva pase ușoare, de aproape. Și jucăm doar cu mingi moi, mai ales când mingea zboară spre colegi.', s: { obiecte: INCALZIRE } },
  { c: 'B', poza: 'arata', t: 'Din clasele mici știi să rostogolești mingea, să o arunci cu două mâini și să o prinzi. Știi și regula de aur: ochii rămân pe minge până ajunge în mâini. Acum aruncăm mai precis și jucăm în echipă.' },
  { c: 'B', q: { text: 'Cu ce fel de mingi jucăm când aruncăm spre colegi?', var: ['cu mingi moi', 'cu mingi grele', 'cu pietre'], corect: 'cu mingi moi', bine: 'Corect! O minge moale nu doare dacă atinge pe cineva.', rau: 'Mingile grele sau tari pot lovi dureros. Spre colegi aruncăm doar mingi moi.' } },
  { c: 'B', q: { text: 'Unde privim când vine mingea spre noi?', var: ['la minge, până ajunge în mâini', 'la colegi', 'în pământ'], corect: 'la minge, până ajunge în mâini', bine: 'Bravo! Ochii urmăresc mingea, iar mâinile o așteaptă.', rau: 'Dacă nu privim mingea, nu știm unde s-o prindem. O urmărim cu ochii până ajunge în mâini.' } },

  // Aruncarea azvârlită
  { cap: 2, c: 'B', poza: 'arata', t: 'Aruncarea azvârlită se face cu o mână. Piciorul opus mâinii stă în față. Brațul pleacă din spate, trece pe lângă cap, iar la final mâna urmărește mingea, ca și cum ar arăta drumul ei.', s: { obiecte: AZV } },
  { c: 'B', q: { text: 'Arunci azvârlit cu mâna stângă. Ce picior stă în față?', var: ['dreptul', 'stângul'], corect: 'dreptul', bine: 'Corect! Piciorul opus mâinii, dreptul, ne ține în echilibru.', rau: 'Piciorul opus mâinii care aruncă stă în față. Pentru mâna stângă, acesta e dreptul.' }, s: { obiecte: cu(AZV, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Azvârlim cu trei scopuri: la distanță, la țintă și la partener. Fiecare are secretul lui.', s: { obiecte: SCOPURI } },
  { c: 'B', poza: 'arata', t: 'La distanță, mingea pleacă în sus și înainte, nu drept în jos și nici drept în sus. Ne ajutăm cu doi, trei pași de elan, iar la final nu călcăm linia de aruncare.', s: { obiecte: cu(SCOPURI, 'd', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La țintă privim ținta, nu mâna: mâna trimite mingea acolo unde privesc ochii. La partener aruncăm cu măsură: îl strigăm pe nume, așteptăm să ne privească și trimitem mingea spre pieptul lui.', s: { obiecte: cu(SCOPURI, ['t', 'p'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arunci la țintă. Unde privești?', var: ['la țintă', 'la mâna mea', 'la colegi'], corect: 'la țintă', bine: 'Bravo! Ochii arată drumul, iar mâna îi urmează.', rau: 'Mâna trimite mingea acolo unde privesc ochii. Privim ținta până pleacă mingea.' }, s: { obiecte: cu(SCOPURI, 't', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să arunci mingea cât mai departe. Cum pleacă ea?', var: ['în sus și înainte', 'drept în jos', 'drept în sus'], corect: 'în sus și înainte', bine: 'Corect! Mingea zboară ca un arc și ajunge departe.', rau: 'Drept în jos cade lângă noi, drept în sus ne cade în cap. Pentru distanță, mingea pleacă în sus și înainte.' }, s: { obiecte: cu(SCOPURI, 'd', { lumina: true }) } },

  // Aruncarea împinsă
  { cap: 3, c: 'B', poza: 'arata', t: 'Aruncarea împinsă se face cu ambele mâini, de la piept. Ținem mingea cu degetele răsfirate, coatele ușor în lateral. Facem un pas spre coleg și împingem brațele până se întind, cu palmele întoarse în afară.', s: { obiecte: IMPINSA } },
  { c: 'C', poza: 'gandeste', t: 'De ce cu două mâini? Cu una arunc mai departe.' },
  { c: 'B', poza: 'arata', t: 'Cu două mâini mingea pleacă mai drept și mai sigur. De aceea pasa de la piept e cea mai potrivită între colegi apropiați: ajunge la pieptul lor, ușor de prins.', s: { obiecte: cu(IMPINSA, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La aruncarea împinsă de la piept, ce facem cu picioarele?', var: ['un pas spre coleg', 'stăm cu picioarele lipite', 'sărim în sus'], corect: 'un pas spre coleg', bine: 'Corect! Pasul dă putere pasei.', rau: 'Facem un pas spre coleg odată cu împingerea brațelor. Pasul dă putere și direcție.' }, s: { obiecte: cu(IMPINSA, 'p3', { lumina: true }) } },

  // Prinderea
  { cap: 4, c: 'B', poza: 'arata', t: 'Prinderea cu două mâini: întindem brațele spre minge, cu degetele răsfirate, ca o pâlnie. Când mingea vine sus, degetele mari sunt apropiate. Când vine jos, apropiem degetele mici.', s: { obiecte: PRINDERE } },
  { c: 'B', poza: 'arata', t: 'Când mingea atinge palmele, o tragem spre piept, ca să-i luăm viteza. Asta se numește amortizare. Așa mingea nu sare din mâini și nu ne lovește degetele.', s: { obiecte: cu(PRINDERE, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce tragem mingea spre piept când o prindem?', var: ['ca să-i luăm viteza', 'ca s-o ascundem', 'ca să nu o vadă colegii'], corect: 'ca să-i luăm viteza', bine: 'Corect! Mingea se oprește moale și nu sare din mâini.', rau: 'Mișcarea spre piept îi ia mingii viteza. Așa nu sare din mâini și nu ne lovește degetele.' } },
  { c: 'B', poza: 'arata', t: 'Mingea rostogolită o prindem aplecați, cu genunchii îndoiți. Punem palmele în calea ei, ca o lopățică, cu degetele spre pământ, și o ridicăm spre piept.', s: { obiecte: ROSTOGOL } },
  { c: 'B', q: { text: 'Mingea vine jos, la nivelul genunchilor. Ce degete apropiem?', var: ['degetele mici', 'degetele mari', 'nu apropiem nimic'], corect: 'degetele mici', bine: 'Bravo! Palmele fac un căuș sub minge.', rau: 'Pentru mingea de jos apropiem degetele mici, ca palmele să facă un căuș. Degetele mari le apropiem la mingea de sus.' }, s: { obiecte: cu(PRINDERE, ['r2', 'r3'], { lumina: true }) } },

  // Jocurile între echipe
  { cap: 5, c: 'B', poza: 'arata', t: 'Suveica încrucișată, în varianta clasei: două coloane stau față în față. Primul din coloana A pasează de la piept primului din coloana B, apoi aleargă pe partea dreaptă și se așază la coada coloanei B.', s: { obiecte: SUVEICA } },
  { c: 'B', poza: 'arata', t: 'Fiecare trece pe rând dintr-o coloană în cealaltă. Într-o rundă de un minut numărăm pasele prinse. A doua rundă o facem cu mingea rostogolită pe jos: o trimitem cu ambele mâini și o prindem aplecați.', s: { obiecte: cu(SUVEICA, 'drum', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce alergăm pe partea dreaptă la Suveică?', var: ['ca să nu stăm în calea mingii', 'ca să ajungem primii', 'așa ne place'], corect: 'ca să nu stăm în calea mingii', bine: 'Corect! Mijlocul rămâne liber pentru minge.', rau: 'Mijlocul e drumul mingii. Alergăm pe dreapta, ca să nu ne lovim de ea.' } },
  { c: 'B', poza: 'arata', t: 'Mingea la căpitan: căpitanul fiecărei echipe stă într-un cerc, la capătul terenului. Coechipierii își pasează mingea și încearcă s-o trimită căpitanului. Când căpitanul o prinde în cerc, echipa primește un punct.', s: { obiecte: CAPITAN } },
  { c: 'B', poza: 'arata', t: 'Secretul e demarcarea: când colegul are mingea, te muți într-un loc liber, departe de adversari, și ridici mâna. Cu mingea în mână nu alergăm, iar mingea nu se smulge din mâini, se prinde doar din zbor.', s: { obiecte: cu(CAPITAN, 'liber', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regula clasei noastre: punctul se socotește doar dacă mingea a trecut prin mâinile a cel puțin doi coechipieri, iar căpitanul se schimbă după fiecare punct. Așa toată lumea participă.' },
  { c: 'B', q: { text: 'Colegul tău are mingea, iar tu ești lângă un adversar. Ce faci?', var: ['mă mut într-un loc liber și ridic mâna', 'stau lângă adversar', 'îi smulg mingea adversarului'], corect: 'mă mut într-un loc liber și ridic mâna', bine: 'Bravo! Asta e demarcarea: un loc liber și mâna ridicată.', rau: 'Lângă adversar, pasa poate fi prinsă de el. Ne mutăm într-un loc liber și ridicăm mâna.' }, s: { obiecte: cu(CAPITAN, 'liber', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Între două focuri: o echipă stă în mijloc, iar cealaltă e împărțită la cele două capete. Cei de la capete își pasează mingea și o trimit, sub nivelul umerilor, spre cei din mijloc.', s: { obiecte: FOCURI } },
  { c: 'B', poza: 'arata', t: 'Cei din mijloc se feresc sau, și mai bine, prind mingea. În varianta noastră nimeni nu iese: o atingere aduce un punct echipei de la capete, o minge prinsă aduce un punct echipei din mijloc. Apoi echipele schimbă locurile.', s: { obiecte: cu(FOCURI, ['m0', 'm1', 'm2', 'm3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești în mijloc, iar mingea vine spre tine, la nivelul pieptului. Ce poți face?', var: ['s-o prind, pentru un punct', 'să mă ascund după un coleg', 'să o lovesc cu piciorul'], corect: 's-o prind, pentru un punct', bine: 'Corect! Prinderea aduce punct echipei tale.', rau: 'Ascunderea după coleg îl poate pune pe el în pericol. Cel mai bine e să prinzi mingea: aduce un punct.' } },
  { c: 'B', poza: 'arata', t: 'Vânătorii și rațele seamănă: rațele stau în teren, iar vânătorii, pe două laturi opuse, își pasează o minge moale și țintesc doar picioarele rațelor. Rața atinsă trece la vânători. Când nu mai sunt rațe, echipele schimbă rolurile.', s: { obiecte: RATE } },
  { c: 'B', q: { text: 'Ești vânător, iar o rață fuge spre dreapta. Unde trimiți mingea?', var: ['puțin înaintea picioarelor ei', 'spre capul ei', 'unde a fost ea înainte'], corect: 'puțin înaintea picioarelor ei', bine: 'Bravo! Ținta se mișcă, deci aruncăm înaintea ei, și doar la picioare.', rau: 'Capul nu e țintă niciodată. Rața fuge, deci trimitem mingea puțin înaintea picioarelor ei.' }, s: { obiecte: RATE } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: arunc când colegul nu se uită la mine. A doua: arunc cu toată forța de aproape. A treia: întind degetele drept spre minge, iar mingea lovește vârful degetelor și doare.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: smulg mingea din mâinile adversarului sau îl împing. Asta oprește jocul și aduce mingea celeilalte echipe. A cincea: nu pasez niciodată, vreau să joc doar eu. Dar jocul e al echipei întregi.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău privește în altă parte. Ce faci înainte să pasezi?', var: ['îi strig numele și aștept să mă privească', 'arunc repede, poate prinde', 'arunc mai tare'], corect: 'îi strig numele și aștept să mă privească', bine: 'Corect! Pasa pleacă doar când ne privim în ochi.', rau: 'Mingea aruncată cuiva care nu privește îl poate lovi. Îi strigăm numele și pasăm când ne privește.' } },
  { c: 'B', q: { text: 'Un adversar ține mingea în mâini. Ce ai voie?', var: ['să aștept pasa și s-o prind din zbor', 'să i-o smulg', 'să-l împing'], corect: 'să aștept pasa și s-o prind din zbor', bine: 'Bravo! Prinzi mingea din zbor, fără să atingi adversarul.', rau: 'Smulgerea și împinsul nu sunt permise. Putem prinde mingea doar din zbor sau de pe jos.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Echipa Albastră a jucat Suveica în trei runde de câte un minut. A prins nouăsprezece pase în prima rundă, douăzeci și una în a doua și douăzeci și șase în a treia.', s: { obiecte: SCOR, creta: ['runda 1: 19 pase', 'runda 2: 21 de pase', 'runda 3: 26 de pase'], cretaY: 130 } },
  { c: 'B', q: { text: 'Câte pase a prins echipa în total?', rostit: 'Nouăsprezece, douăzeci și una și douăzeci și șase de pase. Câte pase a prins echipa în total?', var: [66, 56, 76], corect: 66, bine: 'Corect! Nouăsprezece plus douăzeci și una fac patruzeci, plus douăzeci și șase fac șaizeci și șase.', rau: 'Adunăm pe rând: nouăsprezece plus douăzeci și una fac patruzeci, iar patruzeci plus douăzeci și șase fac șaizeci și șase.' } },
  { c: 'B', q: { text: 'Cu câte pase a prins mai mult în runda 3 decât în runda 1?', rostit: 'Cu câte pase a prins echipa mai mult în runda a treia decât în prima?', var: [7, 5, 45], corect: 7, bine: 'Bravo! Douăzeci și șase minus nouăsprezece fac șapte. Echipa a progresat.', rau: 'Scădem: douăzeci și șase minus nouăsprezece fac șapte pase.' } },
  { c: 'B', poza: 'arata', t: 'La Mingea la căpitan, după joc, echipa a numărat câte pase a primit fiecare. Un coleg nu primise nicio pasă. Data viitoare, primul lucru e să-l căutăm și pe el din priviri.', s: { creta: [], obiecte: [ob('grup', '🧑‍🤝‍🧑', 'toți primesc mingea', 312, 170, 110)] } },
  { c: 'B', poza: 'arata', t: 'Acasă poți exersa pasele cu cineva din familie, cu o minge moale, în curte sau într-o cameră fără obiecte care se sparg. Numărați cu voce tare pasele prinse și încercați să bateți propriul record.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Azvârlită: o mână, piciorul opus în față, mâna urmărește mingea.', 'La distanță: în sus și înainte; la țintă: privesc ținta; la partener: cu măsură.', 'Împinsă: două mâini, de la piept, cu un pas spre coleg.', 'Prinderea: mâinile ca o pâlnie, apoi mingea spre piept.', 'Rostogolită: aplecat, palmele ca o lopățică.', 'Pasăm doar când colegul ne privește; mingi moi, sub umeri.', 'Jocuri: Suveica încrucișată, Mingea la căpitan, Între două focuri, Vânătorii și rațele.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['A azvârli: a arunca cu o mână, cu brațul din spate.', 'Pasă: mingea trimisă unui coechipier.', 'A amortiza: a lua mingii viteza, trăgând-o spre piept.', 'Demarcare: mutarea într-un loc liber, ca să primești mingea.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Aruncarea azvârlită: cu o mână, piciorul opus în față, brațul din spate pe lângă cap, mâna urmărește mingea.',
    'La distanță mingea pleacă în sus și înainte; la țintă privim ținta; la partener aruncăm cu măsură.',
    'Aruncarea împinsă: cu două mâini, de la piept, cu un pas spre coleg; brațele se întind.',
    'Prinderea: brațele spre minge, ca o pâlnie; apoi tragem mingea spre piept (amortizăm).',
    'Mingea sus: apropiem degetele mari; mingea jos: degetele mici. Mingea rostogolită o prindem aplecați.',
    'Pasăm doar când colegul ne privește. Jucăm cu mingi moi, sub nivelul umerilor; nu smulgem mingea.',
    'Jocuri: Suveica încrucișată, Mingea la căpitan, Între două focuri, Vânătorii și rațele.',
  ],
  cuvinte: [
    { cuvant: 'a azvârli', sens: 'a arunca cu o mână, cu brațul pornit din spate' },
    { cuvant: 'pasă', sens: 'mingea trimisă unui coechipier' },
    { cuvant: 'a amortiza', sens: 'a lua mingii viteza, trăgând-o spre piept' },
    { cuvant: 'demarcare', sens: 'mutarea într-un loc liber, ca să primești mingea' },
  ],
  intrebari: [
    { q: 'Arunci cu mâna dreaptă. Ce picior pui în față?', r: 'stângul (piciorul opus mâinii)' },
    { q: 'Ce facem cu mingea imediat după ce ne atinge palmele?', r: 'o tragem spre piept, ca să-i luăm viteza' },
    { q: 'O echipă a prins 15, 18 și 22 de pase. Câte în total?', r: '55 de pase' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Azvârlim cu o mână, cu piciorul opus în față. Împingem cu două mâini de la piept. Prindem cu mâinile ca o pâlnie și tragem mingea spre piept. Pasăm doar când colegul ne privește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Aruncarea împinsă se face...', null, 'cu două mâini, de la piept', ['cu o mână, de sus', 'cu piciorul']),
    e('Spre colegi aruncăm doar mingi...', null, 'moi', ['grele', 'tari']),
    e('La aruncarea la țintă privim...', null, 'ținta', ['mâna', 'pământul']),
    e('Mingea rostogolită o prindem...', null, 'aplecați, cu palmele ca o lopățică', ['din picioare, drepți', 'cu un picior']),
    // mediu
    e('Arunci azvârlit cu mâna dreaptă. În față stă piciorul...', null, 'stâng', ['drept'], 'Piciorul opus mâinii care aruncă stă în față.'),
    e('Mingea vine sus, la nivelul feței. Apropiem degetele...', null, 'mari', ['mici'], 'Pentru mingea de sus apropiem degetele mari; pentru cea de jos, degetele mici.'),
    e('La Suveica încrucișată, după pasă alergi...', null, 'pe dreapta, la coada coloanei din față', ['prin mijloc, după minge', 'înapoi în coloana ta'], 'Mijlocul e al mingii. Alergăm pe lângă, la coada celeilalte coloane.'),
    e('La Mingea la căpitan, a te demarca înseamnă...', null, 'a te muta într-un loc liber', ['a ține mingea mult', 'a sta lângă adversar'], 'Demarcarea: loc liber și mâna ridicată.'),
    e('La Vânătorii și rațele, vânătorii țintesc...', null, 'doar picioarele', ['capul', 'oriunde'], 'Mingea moale se trimite doar spre picioarele rațelor.'),
    e('🏐 La Între două focuri, ce aduce o minge prinsă de cei din mijloc?', 'La Între două focuri, ce aduce o minge prinsă de cei din mijloc?', 'un punct pentru echipa lor', ['eliminarea lor', 'nimic'], 'În varianta clasei, prinderea mingii aduce un punct echipei din mijloc.'),
    // de gândire
    e('Suveica: 20, 24 și 27 de pase. Câte în total?', 'La Suveică, o echipă a prins douăzeci, douăzeci și patru și douăzeci și șapte de pase. Câte pase în total?', 71, [61, 51], 'Douăzeci plus douăzeci și patru fac patruzeci și patru, iar patruzeci și patru plus douăzeci și șapte fac șaptezeci și unu.'),
    e('Prima rundă: 16 pase. A treia: 25. Cu câte pase a crescut?', 'În prima rundă, șaisprezece pase. În a treia, douăzeci și cinci. Cu câte pase a crescut echipa?', 9, [11, 41], 'Douăzeci și cinci minus șaisprezece fac nouă pase.'),
    e('Vrei să trimiți mingea cât mai departe. Cum pleacă?', null, 'în sus și înainte', ['drept în jos', 'drept în sus'], 'Ca să zboare departe, mingea pleacă în sus și înainte, ca un arc.'),
  ];
}
