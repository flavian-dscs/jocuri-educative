// Dezvoltare personală, clasa a II-a (varianta Completă): Respect, cooperare și compromis, pe larg – respectul (definiția,
// cuvintele magice, lucrurile altora, spațiul fiecăruia); cooperarea (scopul comun, pașii unei echipe bune, rolul);
// compromisul (fiecare cedează puțin; pașii: spun ce vreau, ascult, căutăm împreună; soluții: pe rând, împărțim, ceva nou);
// exersăm pe macheta parcului (roluri, ne ajutăm, un coleg care folosește un scaun cu rotile lucrează alături de toți)
// și pe desenul cu o singură foaie; capcanele (respect nu înseamnă să fim mereu de acord, nu cedează mereu același,
// la pericol nu există compromis, jocul cinstit); aplicăm: împărțim cinstit creioanele (10 : 2). Profesor: Inimi.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-respect-cooperare-complet', baza: 'cl2-dp-respect-cooperare', titlu: 'Respect, cooperare și compromis', icon: '🤝', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-respectul-cooperarea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

const TREI = randCuv([['respect', 'respect'], ['cooperare', 'cooperare'], ['compromis', 'compromis']], 60, { m: 28 });
const MAGICE = [et('mg1', 'te rog', 200, 130, '#fbcfe8', 30), et('mg2', 'mulțumesc', 424, 130, '#fbcfe8', 30), et('mg3', 'scuze', 200, 240, '#fbcfe8', 30), et('mg4', 'poftim', 424, 240, '#fbcfe8', 30)];
const ECHIPA = coloanaCuv([
  ['e1', '🎯 stabilim scopul'],
  ['e2', '✂️ împărțim sarcinile'],
  ['e3', '🤝 ne ajutăm'],
  ['e4', '👂 ascultăm toate ideile'],
  ['e5', '🎉 Noi am reușit!'],
], 60, { m: 22, bg: '#bbf7d0' }, 66);
const PASI_COMPROMIS = coloanaCuv([
  ['c1', '1. spun ce vreau'],
  ['c2', '2. ascult ce vrea celălalt'],
  ['c3', '3. căutăm împreună o soluție'],
], 70, { m: 22, bg: '#fde68a' }, 66);
const SOLUTII = randCuv([['so1', 'pe rând'], ['so2', 'împărțim'], ['so3', 'ceva nou']], 300, { m: 24, bg: '#bbf7d0' });
const ROLURI = rand([['io', '🌳', 'Ioana: copacii'], ['lu', '🛤️', 'Luca: aleea'], ['el', '🪑', 'Eliza: băncile'], ['ra', '💧', 'Rareș: lacul']], 150, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm pe larg despre respect, cooperare și compromis, trei lucruri care ne ajută să trăim bine împreună.', s: { obiecte: [...TREI, { k: 'mn', e: '🤝', x: 312, y: 230, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri, la joacă, ne-am certat pentru minge. Puteam să facem altfel?', s: { obiecte: [{ k: 'mn', e: '⚽', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Sigur că da! Certurile i se întâmplă oricui. Azi învățăm cum să ne înțelegem fără să ne rănim, chiar și când vrem lucruri diferite.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Respectul înseamnă să ne purtăm cu ceilalți așa cum ne-ar plăcea să se poarte ei cu noi. Îl arătăm prin vorbe, prin fapte și prin felul în care ascultăm.', s: { obiecte: [...cu(TREI, 'respect', { lumina: true, bg: '#fbcfe8' }), et('def', 'Mă port cum aș vrea să se poarte alții cu mine.', 312, 230, '#fbcfe8', 20)] } },
  { c: 'B', poza: 'arata', t: 'Vorbele respectului sunt cuvintele magice: te rog, mulțumesc, scuze, poftim. Le spunem colegilor, adulților și fraților mai mici.', s: { obiecte: MAGICE } },
  { c: 'B', poza: 'arata', t: 'Respectăm și lucrurile altora: cerem voie, avem grijă de ele și le dăm înapoi întregi. Și respectăm spațiul fiecăruia: nu împingem, nu tragem de haine și nu îmbrățișăm pe cine nu vrea.', s: { obiecte: rand([['voie', '🙋', 'cer voie'], ['grija', '📚', 'am grijă de lucruri'], ['spatiu', '↔️', 'spațiul fiecăruia']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ai călcat din greșeală pe penarul colegului. Ce spui?', var: ['Scuze, n-am vrut!', 'Nu e treaba mea.', 'nimic'], corect: 'Scuze, n-am vrut!', bine: 'Bravo! Când greșim, ne cerem scuze. Iar dacă s-a stricat ceva, încercăm să reparăm.', rau: 'Chiar dacă a fost din greșeală, ne cerem scuze: Scuze, n-am vrut! Așa arătăm respect.' }, s: { obiecte: [{ k: 'pen', e: '✏️', l: 'penarul colegului', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Cooperarea înseamnă să lucrăm împreună pentru același scop. Scopul este ce vrem să obținem toți. De exemplu, un castel din cuburi sau un afiș pentru clasă.', s: { obiecte: [...cu(TREI, 'cooperare', { lumina: true, bg: '#bbf7d0' }), { k: 'cast', e: '🏰', l: 'scopul: un castel din cuburi', x: 312, y: 220, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'O echipă bună stabilește scopul și împarte sarcinile. Membrii ei se ajută și ascultă toate ideile. La final, se bucură împreună: Noi am reușit!', s: { obiecte: ECHIPA } },
  { c: 'B', q: { text: 'Ce este scopul unei echipe?', var: ['ce vrem să obținem', 'cine e șeful', 'o ceartă'], corect: 'ce vrem să obținem', bine: 'Corect! Scopul este ce vrea să obțină toată echipa, de exemplu un castel sau un afiș.', rau: 'Scopul este ce vrem să obținem împreună. Când toți știu scopul, lucrează în aceeași direcție.' }, s: { obiecte: cu(ECHIPA, 'e1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Compromisul înseamnă că fiecare cedează puțin, ca să găsim o soluție bună pentru amândoi. Ca să ajungem la el, spunem ce vrem, ascultăm ce vrea celălalt și căutăm împreună o soluție.', s: { obiecte: [...cu(TREI, 'compromis', { lumina: true, bg: '#fde68a' }).map((o) => ({ ...o, y: 30, m: 22 })), ...PASI_COMPROMIS.map((o) => ({ ...o, y: o.y + 40 }))] } },
  { c: 'B', poza: 'arata', t: 'Soluțiile care ajută des sunt trei. Pe rând: întâi unul, apoi celălalt. Împărțim: fiecare primește o parte. Sau alegem ceva nou, care ne place amândurora.', s: { obiecte: [...PASI_COMPROMIS, ...SOLUTII] } },
  { c: 'B', q: { text: 'Sami și Irina vor același leagăn. Ce compromis găsesc?', var: ['se dau pe rând', 'se împing', 'se ceartă'], corect: 'se dau pe rând', bine: 'Bravo! Pe rând, fiecare se bucură de leagăn, iar cel care așteaptă poate număra împingerile.', rau: 'Un compromis bun este pe rând: întâi unul, apoi celălalt. Împinsul și cearta nu rezolvă nimic.' }, s: { obiecte: [{ k: 'leg', e: '🛝', l: 'un singur leagăn', x: 312, y: 150, m: 120 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm. Ioana, Luca, Eliza și Rareș fac macheta parcului. Trebuie făcuți copacii, aleea, băncile și lacul. Cum își împart treaba?', s: { obiecte: [{ k: 'parc', e: '🏞️', l: 'macheta parcului', x: 312, y: 120, m: 110 }, ...randCuv([['t1', 'copacii'], ['t2', 'aleea'], ['t3', 'băncile'], ['t4', 'lacul']], 290, { m: 22, bg: '#e0f2fe' })] } },
  { c: 'C', poza: 'gandeste', t: 'Fiecare alege ce îi place. Ioana face copacii, Luca aleea, Eliza băncile, iar Rareș lacul. Cine termină mai repede îi ajută pe ceilalți.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Fiecare are un rol, adică o parte de care se ocupă. Iar ideea ta e minunată: cine termină îi ajută pe ceilalți.', s: { obiecte: [...ROLURI, et('rol', 'Rolul: partea de care mă ocup.', 312, 310, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Rareș folosește un scaun cu rotile și nu ajunge la raftul de sus. Echipa îi aduce materialele pe masă, iar el lucrează la lac, ca toți ceilalți. Și asta este cooperare.', s: { obiecte: [{ k: 'ra', e: '🧑‍🦽', l: 'Rareș', x: 200, y: 150, m: 100 }, { k: 'raft', e: '📦', l: 'materialele, aduse pe masă', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Eliza nu știe cum să lipească băncile. Ce face echipa?', var: ['îi arată cum', 'râde de ea', 'face totul fără ea'], corect: 'îi arată cum', bine: 'Corect! Cine știe îi arată celuilalt. Așa toți învață și toți lucrează.', rau: 'În cooperare ne ajutăm: îi arătăm Elizei cum se lipesc băncile, apoi ea continuă singură.' }, s: { obiecte: [{ k: 'el', e: '🪑', l: 'băncile Elizei', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Acum un compromis. Tu vrei să desenezi un dragon, iar colegul vrea un castel. Aveți o singură foaie. Ce faceți?', s: { obiecte: [{ k: 'dr', e: '🐉', l: 'tu', x: 170, y: 140, m: 100 }, { k: 'cast', e: '🏰', l: 'colegul', x: 454, y: 140, m: 100 }, { k: 'foaie', e: '📄', l: 'o singură foaie', x: 312, y: 290, m: 70 }] } },
  { c: 'C', poza: 'bucuros', t: 'Desenăm un castel păzit de un dragon! Așa avem amândoi ce ne place.', s: { obiecte: [{ k: 'cast', e: '🏰', x: 270, y: 140, m: 110 }, { k: 'dr', e: '🐉', x: 370, y: 140, m: 90 }, et('idee', 'Un castel păzit de un dragon!', 312, 300, '#bbf7d0', 24)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Minunat, ați ales ceva nou! Prima capcană: respect nu înseamnă să fim mereu de acord. Altă părere o spunem calm: Eu cred altfel. Respectul stă în felul în care o spunem.', s: { obiecte: [et('p1', '😠 Ce idee proastă!', 312, 110, '#fecaca', 26), et('p2', '🙂 Eu cred altfel. Uite de ce.', 312, 240, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să cedezi mereu tu sau să cedeze mereu același coleg. Asta nu e compromis. Dacă azi alege colegul, data viitoare alegi tu.', s: { obiecte: [{ k: 'cal', e: '📅', x: 312, y: 110, m: 100 }, et('az', 'azi alegi tu', 190, 270, '#e0f2fe', 26), et('mi', 'mâine aleg eu', 434, 270, '#e0f2fe', 26)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: la lucruri periculoase sau urâte nu facem compromis. Dacă cineva îți cere ceva ce te pune în pericol sau rănește pe altcineva, spui nu și ceri ajutorul unui adult.', s: { obiecte: [{ k: 'stop', e: '🛑', l: 'aici spun nu', x: 312, y: 130, m: 110 }, et('aj', 'Cer ajutorul unui adult.', 312, 300, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Un coleg zice: Dacă ții la mine, sari de pe zid! Ce faci?', var: ['spun nu', 'sar', 'îl împing'], corect: 'spun nu', bine: 'Bravo! Un prieten adevărat nu-ți cere să te pui în pericol. Spui nu și, dacă insistă, spui unui adult.', rau: 'Săritul de pe zid e periculos. Aici nu există compromis: spunem nu și cerem ajutorul unui adult.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: la joc, câștigul nu e totul. Respectăm regulile, nu trișăm, iar la final felicităm cealaltă echipă. Asta înseamnă joc cinstit.', s: { obiecte: rand([['reg', '📋', 'respectăm regulile'], ['cin', '🙅', 'nu trișăm'], ['fel', '👏', 'felicităm']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Echipa ta a pierdut la ștafetă. Ce faci?', var: ['felicit câștigătorii', 'mă supăr pe toți', 'spun că au trișat'], corect: 'felicit câștigătorii', bine: 'Foarte frumos! E firesc să-ți pară rău, dar îi feliciți pe ceilalți. Data viitoare poate câștigă echipa ta.', rau: 'E firesc să ne pară rău când pierdem. Dar jocul cinstit înseamnă să-i felicităm pe câștigători.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Doi colegi primesc zece creioane colorate pentru un afiș. Vor să le împartă cinstit, ca fiecare să aibă la fel. Câte primește fiecare?', s: { obiecte: [{ k: 'cr', e: '✏️✏️✏️✏️✏️✏️✏️✏️✏️✏️', x: 312, y: 80, m: 40 }, { k: 'k1', e: '🧒', x: 170, y: 200, m: 90 }, { k: 'k2', e: '🧒', x: 454, y: 200, m: 90 }], creta: ['10 : 2 = ?'], cretaY: 320 } },
  { c: 'B', q: { text: '10 : 2 = ?', rostit: 'Zece creioane împărțite la doi colegi. Câte primește fiecare?', var: [5, 2, 8], corect: 5, bine: 'Corect! Zece împărțit la doi egal cinci. Fiecare primește cinci creioane și nimeni nu se simte lăsat deoparte.', rau: 'Împărțim cinstit: zece împărțit la doi egal cinci. Fiecare primește cinci creioane.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă amândoi vrem creionul roșu? Îl folosim pe rând: întâi unul colorează o floare, apoi celălalt.', s: { obiecte: [{ k: 'rosu', e: '🖍️', l: 'creionul roșu, pe rând', x: 312, y: 160, m: 120 }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: cu respect, cooperare și compromis ne înțelegem bine cu toți.', s: { obiecte: [], card: { titlu: '⭐ Respect, cooperare, compromis', randuri: ['Respect: vorbesc frumos, cer voie, ascult.', 'Cooperare: lucrăm împreună pentru un scop.', 'Fiecare are un rol și ne ajutăm.', 'Compromis: fiecare cedează puțin.', 'La pericol nu fac compromis: spun nu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Respect: vorbim frumos și cerem voie. Cooperare: lucrăm împreună pentru un scop. Compromis: fiecare cedează puțin.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce spunem când primim ceva?', null, 'mulțumesc', ['nimic', 'mai vreau'], 'Mulțumesc este unul dintre cuvintele magice.'),
    b('Vrei guma colegei de bancă. Ce faci?', null, 'îi cer voie', ['o iau direct', 'o ascund'], 'Lucrurile altora le luăm doar după ce cerem voie.'),
    b('Cooperarea înseamnă...', null, 'să lucrăm împreună', ['să ne certăm', 'să lucrez doar eu']),
    // mediu
    e('Când fiecare cedează puțin, avem...', null, 'un compromis', ['o ceartă', 'un câștigător'], 'Compromisul înseamnă că fiecare cedează puțin, ca să fie bine pentru amândoi.'),
    e('Ce este scopul unei echipe?', null, 'ce vrem să obținem', ['cine e șeful', 'numele echipei'], 'Scopul este ce vrea să obțină toată echipa.'),
    e('Trei colegi împart cinstit 15 cartonașe. Câte primește fiecare?', 'Trei colegi împart cinstit cincisprezece cartonașe. Câte primește fiecare?', 5, [3, 12], 'Cincisprezece împărțit la trei egal cinci.'),
    // de gândire
    e('Colegul are altă părere. Ce îi spui?', null, 'Eu cred altfel.', ['Taci!', 'Pleacă de aici!'], 'Putem să nu fim de acord și totuși să vorbim cu respect.'),
    e('Un coleg îți cere să strici desenul altcuiva. Ce faci?', null, 'spun nu', ['fac un compromis', 'îl ajut'], 'La lucruri urâte sau periculoase nu facem compromis: spunem nu.'),
  ];
}
