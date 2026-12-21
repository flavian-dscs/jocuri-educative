// Joc și mișcare, clasa a IV-a (varianta Integrală): ștafete cu mers și alergare, cu schimbări de direcție – toată
// lecția, spusă concis. Ce știm deja: încălzirea, alergarea corectă (pe partea din față a tălpii, brațele îndoite,
// privirea înainte), regulile ștafetei (coloana, palma, coada coloanei). Variantele de mers (înainte, pe vârfuri, pe
// călcâie, cu genunchii sus, lateral cu pas adăugat, înapoi privind peste umăr) și schimbarea direcției la semnal.
// Alergarea cu schimbări de direcție (încetinim, coborâm corpul, privim, împingem cu piciorul din afara întoarcerii),
// zigzagul, ocolirea jalonului, întoarcerea la linie. Obstacolele (peste, pe sub, printre) și obiectele (transport,
// punere, culegere). Jocurile din programă, în variante de clasă: Naveta spațială, Vizitiul și doi cai, Figurile
// geometrice, Calculatoarele (consolidează matematica). Capcane; aplicăm: distanța alergată de echipă și echipele egale.
// Programa: 4-joc-miscare-mers-alergare-directie (competențele 1.1 și 1.3). Variantele De bază și Completă:
// cl4-joc-mers-alergare-directie(-complet). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-mers-alergare-directie-integral', baza: 'cl4-joc-mers-alergare-directie', titlu: 'Ștafete cu mers și alergare, cu schimbări de direcție', icon: '🔀', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-joc-miscare-mers-alergare-directie'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Variantele de mers', 'Alergarea cu schimbări de direcție', 'Obstacole și obiecte', 'Jocurile ștafetă', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ms', '🚶', 'mers'], ['al', '🏃', 'alergare'], ['dr', '🔀', 'schimbări de direcție']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([['i1', 'Mers pe vârfuri și pe călcâie'], ['i2', 'Alergare ușoară'], ['i3', 'Rotiri de glezne și genunchi'], ['i4', 'Pendulări ale picioarelor']], 80, { m: 24, bg: '#dcfce7' }, 66);
const ALERGARE = coloanaCuv([['a1', 'Pe partea din față a tălpii'], ['a2', 'Brațele îndoite, pe lângă corp'], ['a3', 'Privirea înainte']], 110, { m: 24, bg: '#bfdbfe' }, 76);
const STAFETA = [
  ...[0, 1, 2, 3].map((i) => ({ k: `e${i}`, e: i % 2 ? '👧' : '🧒', m: 46, x: 70 + i * 50, y: 200 })),
  { k: 'start', w: '┃', c: '#f59e0b', m: 120, x: 260, y: 200, l: 'linia de start' },
  ob('jal', '🔺', 'jalonul', 540, 200, 50),
  { k: 'drum', w: '⟶ dus  ·  ⟵ întors', c: '#ffffff', m: 20, x: 400, y: 120 },
  et('palma', '✋ plec doar după palmă', 312, 320, '#fde68a', 21),
];
const MERS = coloanaCuv([['m1', '⬆️ înainte, cu spatele drept'], ['m2', '🦶 pe vârfuri, pe călcâie'], ['m3', '🦵 cu genunchii sus'], ['m4', '↔️ lateral, cu pas adăugat'], ['m5', '⬇️ înapoi, privind peste umăr']], 70, { m: 23 }, 62);
const SEMNALE = [
  ob('f1', '📣', 'un fluier: ne întoarcem', 170, 160, 80),
  ob('f2', '📣📣', 'două fluiere: mers lateral', 454, 160, 80),
  et('st', 'Semnalele le stabilim înainte de joc', 312, 300, '#bbf7d0', 21),
];
const DIRECTIE = coloanaCuv([['d1', '1. Încetinesc puțin'], ['d2', '2. Îndoi genunchii, cobor corpul'], ['d3', '3. Privesc noua direcție'], ['d4', '4. Împing cu piciorul din afară']], 80, { m: 23 }, 66);
const PICIOR = [et('t', 'Vreau la stânga ⬅️', 312, 60, '#bfdbfe', 24), ob('p', '🦶', 'piciorul drept frânează și împinge', 312, 190, 110)];
const ZIGZAG = [
  et('z', 'alergare în zigzag', 312, 36, '#bbf7d0', 22),
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔺', m: 40, x: 130 + i * 95, y: i % 2 ? 250 : 120 })),
  ob('alerg', '🏃', '', 50, 300, 60),
];
const OBST = rand([['o1', '🚧', 'peste: pas lung'], ['o2', '🪢', 'pe sub: aplecat'], ['o3', '⭕', 'printre: în cercuri']], 180, { m: 80 });
const OBIECTE = rand([['t1', '🤲', 'transport: cu ambele mâini'], ['t2', '⬇️', 'punere: așez, nu arunc'], ['t3', '🧎', 'culegere: îndoi genunchii']], 180, { m: 80, cls: 'ingust' });
const NAVETA = [
  ob('baza', '🌍', 'baza de lansare', 70, 200, 80),
  ...[0, 1, 2].map((i) => ({ k: `c${i}`, e: '⭕', m: 60, x: 250 + i * 130, y: 200 })),
  ob('cub', '📦', 'cuburile', 70, 320, 44),
  ob('om', '🧑‍🚀', '', 170, 110, 60),
];
const VIZITIU = [
  ob('cal1', '🐴', 'calul din stânga', 200, 130, 60), ob('cal2', '🐴', 'calul din dreapta', 424, 130, 60),
  ob('viz', '🤠', 'vizitiul', 312, 260, 64),
  { k: 'h1', w: '╲', c: '#92400e', m: 60, x: 256, y: 195 }, { k: 'h2', w: '╱', c: '#92400e', m: 60, x: 368, y: 195 },
  et('t', 'trei copii, o singură echipă', 312, 40, '#bbf7d0', 21),
];
const FIGURI = [
  et('card', 'PĂTRAT', 312, 40, '#bfdbfe', 28),
  ob('a', '🧒', '', 220, 140, 50), ob('b', '👧', '', 404, 140, 50), ob('c', '🧒', '', 404, 300, 50), ob('d', '👧', '', 220, 300, 50),
  et('v', '4 vârfuri = 4 copii', 312, 220, '#fde68a', 20),
];
const CALC = [
  ob('ech', '🧒', 'echipa', 60, 200, 60),
  ...[0, 1, 2].map((i) => ({ k: `j${i}`, e: '🔺', m: 36, x: 180 + i * 110, y: i % 2 ? 260 : 150 })),
  ob('tabla', '📋', 'tabla cu exerciții', 540, 200, 80),
  et('ex', '72 : 8 = ?', 540, 90, '#fffbea', 22),
];
const GRESELI = coloanaCuv([['x1', '❌ plec înainte de palmă'], ['x2', '❌ ocolesc pe partea greșită'], ['x3', '❌ alerg cu capul în jos'], ['x4', '❌ arunc obiectul în cerc'], ['x5', '❌ mă opresc brusc după sosire'], ['x6', '❌ alerg când jocul cere mers']], 55, { m: 21, bg: '#fee2e2' }, 52);
const ECHIPE = [ob('alb', '🔵', 'echipa Albastră: 5 copii', 170, 110, 70), ob('ros', '🔴', 'echipa Roșie: 4 copii', 454, 110, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm toată lecția despre ștafetele cu mers și alergare, cu schimbări de direcție. Mergem în mai multe feluri, alergăm în zigzag, ocolim, trecem peste obstacole, cărăm obiecte și chiar socotim din mers.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ștafete am făcut și în clasa a treia. Ce e nou acum?' },
  { c: 'B', poza: 'arata', t: 'Acum drumul nu mai e drept: ne schimbăm direcția, la semnal sau printre jaloane. Iar jocurile noastre leagă mișcarea de matematică și de geometrie. Întâi, ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice ștafetă începe cu încălzirea: mers pe vârfuri și pe călcâie, alergare ușoară, rotiri de glezne și de genunchi, pendulări ale picioarelor. Mușchii și gleznele încălzite se lovesc și se răsucesc mai greu.', s: { obiecte: INCALZIRE } },
  { c: 'B', poza: 'arata', t: 'Alergăm corect: pe partea din față a tălpii, cu brațele îndoite din cot, mișcate înainte și înapoi pe lângă corp, și cu privirea înainte, nu în pământ.', s: { obiecte: ALERGARE } },
  { c: 'B', poza: 'arata', t: 'Regulile ștafetei: echipa stă în coloană, în spatele liniei de start. Primul aleargă până la jalon și înapoi, apoi bate palma cu următorul. Cel care a terminat merge la coada coloanei.', s: { obiecte: STAFETA } },
  { c: 'B', q: { text: 'Când pleci în ștafetă?', var: ['după ce colegul îmi bate palma', 'când colegul e aproape', 'când vreau eu'], corect: 'după ce colegul îmi bate palma', bine: 'Corect! Palma este semnalul de plecare.', rau: 'Plecarea înainte de palmă este start greșit. Așteptăm palma colegului.' }, s: { obiecte: cu(STAFETA, 'palma', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum alergăm corect?', var: ['pe partea din față a tălpii, privind înainte', 'pe călcâie, privind în jos', 'cu brațele întinse în lateral'], corect: 'pe partea din față a tălpii, privind înainte', bine: 'Bravo! Așa alergăm ușor și vedem drumul.', rau: 'Alergăm pe partea din față a tălpii, cu brațele îndoite și privirea înainte, ca să vedem drumul.' }, s: { obiecte: ALERGARE } },

  // Variantele de mers
  { cap: 2, c: 'B', poza: 'arata', t: 'Mersul are multe variante. Mergem înainte, cu spatele drept. Mergem pe vârfuri, pe călcâie sau cu genunchii ridicați sus, ca un cocostârc.', s: { obiecte: cu(MERS, ['m1', 'm2', 'm3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mersul lateral se face cu pas adăugat: un picior pășește în lateral, iar celălalt vine lângă el, fără să le încrucișăm. Mersul înapoi îl facem încet, privind din când în când peste umăr.', s: { obiecte: cu(MERS, ['m4', 'm5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La mersul lateral cu pas adăugat, ce face al doilea picior?', var: ['vine lângă primul', 'trece prin fața lui', 'rămâne pe loc'], corect: 'vine lângă primul', bine: 'Corect! Picioarele nu se încrucișează, așa că nu ne împiedicăm.', rau: 'Al doilea picior se adaugă lângă primul. Dacă le încrucișăm, ne putem împiedica.' }, s: { obiecte: cu(MERS, 'm4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În ștafeta cu mers, profesorul spune cum mergem: de exemplu, dus pe vârfuri, întors lateral. Cine începe să alerge se întoarce la locul unde a alergat și reia mersul cerut.', s: { obiecte: MERS } },
  { c: 'B', poza: 'arata', t: 'Ne putem schimba direcția și la semnal. Un fluier înseamnă întoarcere, două fluiere înseamnă mers lateral. Semnalele le stabilim înainte de joc, ca să le știe toată lumea.', s: { obiecte: SEMNALE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă e gălăgie și nu aud fluierul?' },
  { c: 'B', poza: 'arata', t: 'De aceea, în timpul jocului vorbim încet și suntem atenți. Profesorul poate ridica și brațul odată cu fluierul. Iar dacă vezi că toți colegii s-au întors, te întorci și tu, privind în jur.' },
  { c: 'B', q: { text: 'Mergi înapoi într-o ștafetă. Ce faci ca să nu te ciocnești?', var: ['privesc din când în când peste umăr', 'închid ochii', 'merg cât pot de repede'], corect: 'privesc din când în când peste umăr', bine: 'Corect! Mersul înapoi e încet, iar privirea peste umăr ne arată drumul.', rau: 'Când mergem înapoi nu vedem drumul. Mergem încet și privim din când în când peste umăr.' }, s: { obiecte: cu(MERS, 'm5', { lumina: true }) } },

  // Alergarea cu schimbări de direcție
  { cap: 3, c: 'B', poza: 'arata', t: 'Când alergăm repede, corpul vrea să meargă tot înainte. La o schimbare de direcție încetinim puțin, îndoim genunchii și coborâm corpul, privim noua direcție și împingem puternic din picior.', s: { obiecte: DIRECTIE } },
  { c: 'B', poza: 'arata', t: 'Piciorul care frânează și ne împinge este cel din afara întoarcerii. Dacă vrei să o iei la stânga, frânezi și împingi cu piciorul drept.', s: { obiecte: PICIOR } },
  { c: 'B', q: { text: 'Vrei să o iei brusc la dreapta. Cu ce picior frânezi și împingi?', var: ['stângul', 'dreptul'], corect: 'stângul', bine: 'Corect! Piciorul din afara întoarcerii, stângul, te împinge spre dreapta.', rau: 'Frânăm cu piciorul din afara întoarcerii. Pentru o întoarcere la dreapta, acesta e piciorul stâng.' } },
  { c: 'B', poza: 'arata', t: 'În zigzag alergăm printre jaloane așezate pe două rânduri. La fiecare jalon facem o întoarcere mică, fără să-l atingem. Cu cât jaloanele sunt mai apropiate, cu atât pașii sunt mai mici.', s: { obiecte: ZIGZAG } },
  { c: 'B', poza: 'arata', t: 'La ocolire alergăm în jurul jalonului de la capăt: ne apropiem încetinind, facem un arc strâns, cu corpul ușor aplecat spre jalon, și grăbim pasul la ieșire. Toți ocolim prin aceeași parte, cum stabilește regula clasei.', s: { obiecte: cu(ZIGZAG, 'j4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori nu ocolim, ci ne întoarcem la o linie: o atingem cu piciorul sau cu mâna, coborând corpul, și pornim înapoi. Aici întoarcerea e mai bruscă, deci genunchii îndoiți contează și mai mult.' },
  { c: 'B', q: { text: 'De ce ocolim jalonul toți prin aceeași parte?', var: ['ca să nu ne ciocnim', 'ca să fie mai greu', 'nu contează partea'], corect: 'ca să nu ne ciocnim', bine: 'Bravo! Fiecare știe pe unde vine colegul.', rau: 'Dacă unii ocolesc pe dreapta și alții pe stânga, se întâlnesc față în față. Regula comună ne ferește de ciocniri.' }, s: { obiecte: cu(ZIGZAG, 'j4', { lumina: true }) } },

  // Obstacole și obiecte
  { cap: 4, c: 'B', poza: 'arata', t: 'Obstacolele. Peste un obstacol jos trecem cu un pas lung, fără să călcăm pe el. Pe sub o coardă ținută sus de doi colegi trecem aplecați. Printre cercurile de pe jos călcăm doar în cercuri, ca pe pietrele dintr-un pârâu.', s: { obiecte: OBST } },
  { c: 'B', q: { text: 'Un baston stă pe două cuburi, la înălțimea gleznei. Cum treci?', var: ['cu un pas lung peste el', 'călcând pe el', 'îl dau la o parte'], corect: 'cu un pas lung peste el', bine: 'Corect! Un pas lung și privirea înainte, ca peste o băltoacă.', rau: 'Peste obstacolul jos trecem cu un pas lung. Dacă am călca pe el, s-ar putea rostogoli sub talpă.' }, s: { obiecte: cu(OBST, 'o1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ștafetele au și obiecte. Transportul: ducem obiectul cu ambele mâini, aproape de corp. Punerea: îl așezăm în locul cerut, nu îl aruncăm. Culegerea: ne aplecăm îndoind genunchii și luăm obiectul cu mâna.', s: { obiecte: OBIECTE } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă arunc cubul în cerc de la doi pași, câștig timp, nu?' },
  { c: 'B', poza: 'arata', t: 'Pare, dar cubul aruncat sare afară, iar tu trebuie să te întorci după el. Pierzi mai mult timp. Și un obiect aruncat poate lovi un coleg.' },
  { c: 'B', q: { text: 'Cum ne aplecăm să culegem un obiect de pe jos?', var: ['îndoim genunchii', 'cu picioarele întinse', 'ne așezăm pe jos'], corect: 'îndoim genunchii', bine: 'Bravo! Cu genunchii îndoiți ne ridicăm repede și ne păstrăm echilibrul.', rau: 'Ne aplecăm îndoind genunchii. Așa ne ridicăm repede, fără să ne dezechilibrăm.' }, s: { obiecte: cu(OBIECTE, 't3', { lumina: true }) } },

  // Jocurile ștafetă
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, jocurile din programa clasei a patra. Unele leagă mișcarea de alte materii: la Figurile geometrice ne amintim figurile, iar la Calculatoarele socotim. Le jucăm în variante simple, pentru clasă.' },
  { c: 'B', poza: 'arata', t: 'Naveta spațială: fiecare echipă stă în coloană la baza de lansare. Pe drum sunt trei cercuri, ca trei stații spațiale. Primul astronaut ia trei cuburi și pune câte unul în fiecare cerc.', s: { obiecte: NAVETA } },
  { c: 'B', poza: 'arata', t: 'Se întoarce și bate palma cu următorul. Acesta culege cuburile, unul câte unul, și le aduce la bază. Unul pune, următorul culege, până aleargă toată echipa. Câștigă echipa care termină prima, cu toate cuburile la locul lor.', s: { obiecte: cu(NAVETA, ['c0', 'c1', 'c2'], { lumina: true }) } },
  { c: 'B', q: { text: 'La Naveta spațială, ce face al doilea astronaut?', var: ['culege cuburile', 'pune alte cuburi', 'stă la bază'], corect: 'culege cuburile', bine: 'Corect! Primul pune, al doilea culege, apoi se reia.', rau: 'Primul pune cuburile în cercuri, al doilea le culege și le aduce la bază.' } },
  { c: 'B', poza: 'arata', t: 'Vizitiul și doi cai: trei copii aleargă împreună. Doi cai stau în față, unul lângă altul, iar vizitiul, în spate, îi ține de mâini, ca de hățuri. Echipa de trei ocolește jalonul și se întoarce, fără să se desprindă.', s: { obiecte: VIZITIU } },
  { c: 'B', poza: 'arata', t: 'Secretul este ritmul comun. La ocolire, calul din interior face pași mici, iar cel din exterior, pași mari. Dacă mâinile se desprind, echipa se oprește, se prinde din nou și abia apoi pleacă.', s: { obiecte: cu(VIZITIU, ['cal1', 'cal2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vizitiul și doi cai ocolesc jalonul. Care cal face pașii cei mai mari?', var: ['cel din exterior', 'cel din interior', 'fac pași la fel'], corect: 'cel din exterior', bine: 'Corect! Calul din exterior are drumul mai lung, ca pe un cerc mai mare.', rau: 'La ocolire, cel din exterior parcurge un arc mai mare. Ca să rămână alături, face pași mai mari.' }, s: { obiecte: VIZITIU } },
  { c: 'B', poza: 'arata', t: 'Figurile geometrice: alergăm liber prin sală. Când profesorul fluieră și ridică un cartonaș, ne grupăm repede și formăm figura pe jos. Fiecare copil este un vârf al ei. Cine rămâne fără grup este chemat de colegi în mijlocul figurii.', s: { obiecte: FIGURI } },
  { c: 'B', q: { text: 'Cartonașul arată PĂTRAT, iar în sală sunt 20 de copii. Câte grupe se formează?', rostit: 'Cartonașul arată pătrat, iar în sală sunt douăzeci de copii. Câte grupe se formează?', var: [5, 4, 10], corect: 5, bine: 'Bravo! Pătratul are patru vârfuri, iar douăzeci împărțit la patru fac cinci grupe.', rau: 'Fiecare grupă are patru copii, câte unul în fiecare vârf. Douăzeci împărțit la patru fac cinci grupe.' }, s: { obiecte: cu(FIGURI, 'v', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Calculatoarele: alergăm în zigzag până la o tablă cu exerciții. Fiecare rezolvă un exercițiu, scrie rezultatul și se întoarce în fugă să bată palma cu următorul. Echipa primește un punct pentru fiecare rezultat corect.', s: { obiecte: CALC } },
  { c: 'B', q: { text: 'La tabla Calculatoarelor: 72 : 8 = ?', rostit: 'La tabla Calculatoarelor: șaptezeci și doi împărțit la opt fac?', var: [9, 8, 7], corect: 9, bine: 'Corect! Opt ori nouă fac șaptezeci și doi, deci rezultatul e nouă.', rau: 'Ne gândim: opt ori cât fac șaptezeci și doi? Opt ori nouă. Deci rezultatul e nouă.' }, s: { obiecte: cu(CALC, 'ex', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Colegii nu strigă răspunsul de la coadă. Fiecare gândește singur, iar echipa îl încurajează. Un rezultat greșit nu aduce punct, deci merită o clipă de gândire.' },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: plec înainte să-mi bată palma colegul. Este start greșit, iar eu mă întorc la linie. A doua: ocolesc jalonul pe partea greșită și mă ciocnesc cu cel care vine.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: alerg cu capul în jos și nu văd colegii. A patra: arunc obiectul în cerc. A cincea: mă opresc brusc după sosire sau mă trântesc pe jos. A șasea: alerg când jocul cere mers.', s: { obiecte: cu(GRESELI, ['x3', 'x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai bătut palma cu colegul care pleacă. Ce faci?', var: ['încetinesc și merg la coada coloanei, pe lângă ea', 'mă opresc pe loc, pe culoar', 'trec prin fața coloanei'], corect: 'încetinesc și merg la coada coloanei, pe lângă ea', bine: 'Bravo! Culoarul rămâne liber pentru colegii care aleargă.', rau: 'Culoarul de alergare trebuie să rămână liber. Încetinim treptat și mergem la coada coloanei, pe lângă ea.' } },
  { c: 'B', q: { text: 'La ștafeta cu mers pe vârfuri, un coleg începe să alerge. Ce e corect?', var: ['se întoarce și reia mersul pe vârfuri', 'echipa lui câștigă', 'continuă alergând'], corect: 'se întoarce și reia mersul pe vârfuri', bine: 'Corect! Regula e aceeași pentru toți, așa întrecerea e cinstită.', rau: 'Dacă jocul cere mers, nu avem voie să alergăm. Colegul se întoarce unde a început să alerge și reia mersul.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Să socotim. Jalonul e la cincisprezece metri de start, deci un drum dus-întors are treizeci de metri. În echipa Albastră sunt cinci copii, iar fiecare aleargă o dată.', s: { obiecte: ECHIPE, creta: ['dus: 15 m', 'dus-întors: 30 m', 'echipa Albastră: 5 copii'], cretaY: 200 } },
  { c: 'B', q: { text: 'Câți metri aleargă în total echipa Albastră?', rostit: 'Cinci copii aleargă câte treizeci de metri. Câți metri aleargă în total echipa Albastră?', var: [150, 35, 75], corect: 150, bine: 'Corect! Cinci ori treizeci fac o sută cincizeci de metri.', rau: 'Fiecare copil aleargă treizeci de metri. Cinci ori treizeci fac o sută cincizeci de metri.' } },
  { c: 'B', poza: 'arata', t: 'Echipa Roșie are doar patru copii. Ca întrecerea să fie dreaptă, un copil din echipa mai mică aleargă de două ori. Așa ambele echipe parcurg aceeași distanță și nimeni nu iese din joc.', s: { obiecte: cu(ECHIPE, 'ros', { lumina: true }), creta: ['Roșie: 4 copii + 1 drum în plus', '5 × 30 m = 150 m'], cretaY: 220 } },
  { c: 'B', q: { text: 'O echipă are cu un copil mai puțin. Ce e corect?', var: ['un coleg aleargă de două ori', 'echipa mai mică pierde direct', 'scoatem un copil din cealaltă echipă'], corect: 'un coleg aleargă de două ori', bine: 'Corect! Distanța e aceeași și toți rămân în joc.', rau: 'Nu scoatem pe nimeni din joc. Un coleg din echipa mai mică aleargă de două ori și distanța devine egală.' } },
  { c: 'B', poza: 'arata', t: 'Schimbările de direcție le folosești peste tot: la leapșă, în parc, în curtea școlii. Privește mereu înainte de o întoarcere, pentru că poate vine cineva din lateral. Iar o ștafetă poți organiza și tu, cu jaloane din sticle de plastic.', s: { obiecte: [ob('parc', '🌳', 'în parc', 200, 170, 90), ob('curte', '🏫', 'în curtea școlii', 424, 170, 90)], creta: [] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ne încălzim; alergăm pe partea din față a tălpii, privind înainte.', 'Mers: înainte, pe vârfuri, pe călcâie, lateral cu pas adăugat, înapoi privind peste umăr.', 'Întoarcerea: încetinesc, cobor corpul, privesc, împing cu piciorul din afară.', 'Zigzag fără să ating jaloanele; ocolim toți prin aceeași parte.', 'Peste obstacol: pas lung; pe sub: aplecat; obiectele le punem, nu le aruncăm.', 'Jocuri: Naveta spațială, Vizitiul și doi cai, Figurile geometrice, Calculatoarele.', 'Plecăm după palmă; după sosire mergem la coada coloanei.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Ștafetă: întrecere în care colegii aleargă pe rând.', 'Jalon: semn pus pe teren, pe care îl ocolim.', 'Zigzag: drum care schimbă mereu direcția, stânga-dreapta.', 'Pas adăugat: piciorul al doilea vine lângă primul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Înainte de ștafetă ne încălzim: mers pe vârfuri și pe călcâie, alergare ușoară, rotiri de glezne și genunchi.',
    'Alergăm pe partea din față a tălpii, cu brațele îndoite și privirea înainte.',
    'Variante de mers: înainte, pe vârfuri, pe călcâie, cu genunchii sus, lateral cu pas adăugat, înapoi (privind peste umăr).',
    'La schimbarea direcției: încetinim, coborâm corpul, privim noua direcție, împingem cu piciorul din afara întoarcerii.',
    'În zigzag nu atingem jaloanele; jalonul de la capăt îl ocolim toți prin aceeași parte.',
    'Peste obstacol jos: pas lung; pe sub coardă: aplecați. Obiectele le transportăm, le punem și le culegem, nu le aruncăm.',
    'Jocuri: Naveta spațială, Vizitiul și doi cai, Figurile geometrice, Calculatoarele.',
    'Plecăm doar după palmă; echipele inegale devin egale ca efort (un coleg aleargă de două ori).',
  ],
  cuvinte: [
    { cuvant: 'ștafetă', sens: 'întrecere între echipe în care colegii aleargă pe rând' },
    { cuvant: 'jalon', sens: 'semn (con) pus pe teren, pe care îl ocolim' },
    { cuvant: 'zigzag', sens: 'drum care schimbă mereu direcția, stânga-dreapta' },
    { cuvant: 'pas adăugat', sens: 'la mersul lateral, al doilea picior vine lângă primul' },
  ],
  intrebari: [
    { q: 'Vrei să o iei la stânga. Cu ce picior frânezi și împingi?', r: 'cu piciorul drept (cel din afara întoarcerii)' },
    { q: 'Ce faci la Naveta spațială dacă un cub iese din cerc?', r: 'mă întorc și îl așez la loc, cu mâna' },
    { q: 'Jalonul e la 10 m. Câți metri are un drum dus-întors?', r: '20 m' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La întoarcere încetinim, coborâm corpul, privim noua direcție și împingem cu piciorul din afara întoarcerii. Ocolim jalonul toți prin aceeași parte, punem obiectele cu mâna și plecăm doar după palmă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Înainte de ștafetă, primul lucru este...', null, 'încălzirea', ['sprintul', 'odihna'], 'Ne încălzim mereu înainte: mers, alergare ușoară, rotiri de glezne.'),
    e('În zigzag, jaloanele...', null, 'nu le atingem', ['le dărâmăm', 'le mutăm']),
    e('La mersul înapoi, din când în când...', null, 'privim peste umăr', ['închidem ochii', 'alergăm']),
    e('La Naveta spațială, cuburile le...', null, 'punem în cercuri', ['aruncăm în cercuri', 'ascundem']),
    // mediu
    e('La mersul lateral, picioarele...', null, 'nu se încrucișează', ['se încrucișează mereu', 'sar deodată'], 'Mersul lateral se face cu pas adăugat: al doilea picior vine lângă primul.'),
    e('Vrei să o iei la stânga. Frânezi cu piciorul...', null, 'drept', ['stâng'], 'Frânăm și împingem cu piciorul din afara întoarcerii. Pentru stânga, acesta e dreptul.'),
    e('Pe sub o coardă ținută sus de doi colegi trecem...', null, 'aplecați', ['sărind', 'drepți, pe vârfuri'], 'Pe sub obstacol trecem aplecați, ca să nu-l atingem.'),
    e('La Vizitiul și doi cai, dacă mâinile se desprind...', null, 'ne oprim și ne prindem din nou', ['continuăm separat', 'ieșim din joc'], 'Echipa de trei aleargă legată. Se oprește, se prinde din nou și pleacă.'),
    e('Un fluier, în jocul nostru cu semnale, înseamnă...', null, 'întoarcere', ['mers lateral', 'oprire definitivă'], 'Am stabilit: un fluier, întoarcere; două fluiere, mers lateral.'),
    // de gândire
    e('🔺 Figurile geometrice: 24 de copii, cartonașul TRIUNGHI. Câte grupe?', 'La Figurile geometrice sunt douăzeci și patru de copii, iar cartonașul arată triunghi. Câte grupe se formează?', 8, [6, 12], 'Triunghiul are trei vârfuri. Douăzeci și patru împărțit la trei fac opt grupe.'),
    e('🧮 Calculatoarele: 6 × 9 = ?', 'La Calculatoarele: șase ori nouă fac?', 54, [56, 45], 'Șase ori nouă fac cincizeci și patru.'),
    e('Jalonul e la 12 m de start. Câți metri are un drum dus-întors?', 'Jalonul e la doisprezece metri de start. Câți metri are un drum dus-întors?', 24, [12, 36], 'Dus: doisprezece metri, întors: tot doisprezece. În total, douăzeci și patru.'),
    e('O echipă are 6 copii, cealaltă 5. Ce facem?', 'O echipă are șase copii, cealaltă cinci. Ce facem?', 'un coleg aleargă de două ori', ['scoatem un copil', 'nu mai jucăm'], 'Facem echipele egale ca efort: un coleg din echipa mai mică aleargă de două ori.'),
  ];
}
