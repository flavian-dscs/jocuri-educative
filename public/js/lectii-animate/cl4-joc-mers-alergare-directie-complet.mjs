// Joc și mișcare, clasa a IV-a (varianta Completă): ștafete cu mers și alergare, cu schimbări de direcție – încălzirea;
// variantele de mers (înainte, lateral cu pas adăugat, înapoi privind peste umăr) și schimbarea direcției la semnal;
// tehnica întoarcerii în alergare (încetinim, coborâm corpul, privim, piciorul din afara întoarcerii frânează și
// împinge); zigzag, ocolirea jalonului, trecerea peste și pe sub obstacole; Naveta spațială (transport, punere,
// culegere), Figurile geometrice (vârfurile figurii, nimeni nu rămâne pe dinafară), Calculatoarele (punct doar pentru
// rezultatul corect) – variante simple, pentru clasă; capcane (startul înainte de palmă, ocolirea pe partea greșită,
// capul în jos, obiectul aruncat, răspunsul strigat, oprirea bruscă); aplicăm: metrii alergați de o echipă (calcul)
// și echipele egale ca efort. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-mers-alergare-directie-complet', baza: 'cl4-joc-mers-alergare-directie', titlu: 'Ștafete cu mers și alergare, cu schimbări de direcție', icon: '🔀', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-joc-miscare-mers-alergare-directie'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['nv', '🚀', 'Naveta spațială'], ['fg', '🔺', 'Figurile geometrice'], ['cl', '🧮', 'Calculatoarele']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([['i1', 'Mers pe vârfuri și pe călcâie'], ['i2', 'Mers pe partea din afară a tălpii'], ['i3', 'Alergare ușoară'], ['i4', 'Rotiri de glezne și genunchi']], 80, { m: 24, bg: '#dcfce7' }, 66);
const MERS = coloanaCuv([['m1', '⬆️ înainte, cu spatele drept'], ['m2', '↔️ lateral, cu pas adăugat'], ['m3', '⬇️ înapoi, privind peste umăr']], 100, { m: 24 }, 76);
const DIRECTIE = coloanaCuv([['d1', '1. Încetinesc puțin'], ['d2', '2. Îndoi genunchii, cobor corpul'], ['d3', '3. Privesc noua direcție'], ['d4', '4. Împing cu piciorul din afară']], 80, { m: 23 }, 66);
const PICIOR = [
  et('t', 'Vreau la stânga ⬅️', 312, 50, '#bfdbfe', 24),
  ob('p', '🦶', 'piciorul drept frânează și împinge', 312, 190, 110),
];
const ZIGZAG = [
  et('z', 'alergare în zigzag', 312, 36, '#bbf7d0', 22),
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔺', m: 40, x: 130 + i * 95, y: i % 2 ? 250 : 120 })),
  ob('alerg', '🏃', '', 50, 300, 60),
];
const OBST = rand([['o1', '🚧', 'peste: pas lung'], ['o2', '🪢', 'pe sub: aplecat'], ['o3', '⭕', 'printre: în cercuri']], 180, { m: 80 });
const NAVETA = [
  ob('baza', '🌍', 'baza de lansare', 70, 200, 80),
  ...[0, 1, 2].map((i) => ({ k: `c${i}`, e: '⭕', m: 60, x: 250 + i * 130, y: 200 })),
  ob('cub', '📦', 'cuburile', 70, 320, 44),
  ob('om', '🧑‍🚀', '', 170, 110, 60),
];
const FIGURI = [
  et('card', 'TRIUNGHI', 312, 40, '#bfdbfe', 28),
  ob('a', '🧒', '', 312, 120, 50), ob('b', '👧', '', 200, 300, 50), ob('c', '🧒', '', 424, 300, 50),
  et('v', '3 vârfuri = 3 copii', 312, 220, '#fde68a', 20),
];
const CALC = [
  ob('ech', '🧒', 'echipa', 60, 200, 60),
  ...[0, 1, 2].map((i) => ({ k: `j${i}`, e: '🔺', m: 36, x: 180 + i * 110, y: i % 2 ? 260 : 150 })),
  ob('tabla', '📋', 'tabla cu exerciții', 540, 200, 80),
  et('ex', '63 : 9 = ?', 540, 90, '#fffbea', 22),
];
const GRESELI = coloanaCuv([['x1', '❌ plec înainte de palmă'], ['x2', '❌ ocolesc pe partea greșită'], ['x3', '❌ alerg cu capul în jos'], ['x4', '❌ arunc cubul spre cerc'], ['x5', '❌ strig răspunsul colegului']], 70, { m: 22, bg: '#fee2e2' }, 60);
const ECHIPE = [
  ob('alb', '🔵', 'echipa Albastră: 6 copii', 170, 120, 70),
  ob('ros', '🔴', 'echipa Roșie: 5 copii', 454, 120, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În clasa a patra, ștafetele devin mai grele: schimbăm direcția, ocolim, trecem peste obstacole, transportăm obiecte și chiar rezolvăm exerciții din mers. Le luăm pe rând.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi plac ștafetele, dar la întoarceri mai alunec.' },
  { c: 'B', poza: 'arata', t: 'Atunci începem corect, cu încălzirea: mers pe vârfuri, pe călcâie și pe partea din afară a tălpii, apoi alergare ușoară, rotiri de glezne și de genunchi. Gleznele încălzite se răsucesc mai greu.', s: { obiecte: INCALZIRE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Variantele de mers ne pregătesc pentru întoarceri. Mergem înainte, cu spatele drept. Mergem lateral, cu pas adăugat. Mergem înapoi, încet, privind din când în când peste umăr.', s: { obiecte: MERS } },
  { c: 'B', poza: 'arata', t: 'Într-o ștafetă cu mers, profesorul ne poate cere să schimbăm direcția la semnal: de exemplu, un fluier înseamnă întoarcere, iar două fluiere înseamnă mers lateral. Semnalele le stabilim înainte de joc, ca să le știe toată lumea.', s: { obiecte: cu(MERS, 'm2', { lumina: true }) } },
  { c: 'B', q: { text: 'Mergi înapoi într-un joc. Ce faci ca să nu te ciocnești?', var: ['privesc peste umăr', 'închid ochii', 'merg foarte repede'], corect: 'privesc peste umăr', bine: 'Corect! Mersul înapoi e încet, iar privirea peste umăr ne arată drumul.', rau: 'Când mergem înapoi nu vedem drumul. De aceea mergem încet și privim din când în când peste umăr.' }, s: { obiecte: cu(MERS, 'm3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum alergarea. Când alergăm repede, corpul vrea să meargă înainte. De aceea, la o schimbare de direcție încetinim puțin, îndoim genunchii și coborâm corpul, privim noua direcție și împingem puternic din picior.', s: { obiecte: DIRECTIE } },
  { c: 'B', poza: 'arata', t: 'Piciorul care frânează și ne împinge este cel din afara întoarcerii. Dacă vrei să o iei la stânga, frânezi și împingi cu piciorul drept. Încearcă încet, pe loc, și ai să simți.', s: { obiecte: PICIOR } },
  { c: 'B', q: { text: 'Vrei să o iei brusc la dreapta. Cu ce picior frânezi și împingi?', var: ['stângul', 'dreptul'], corect: 'stângul', bine: 'Corect! Piciorul din afara întoarcerii, stângul, frânează și te împinge spre dreapta.', rau: 'Frânăm cu piciorul din afara întoarcerii. Pentru o întoarcere la dreapta, acesta e piciorul stâng.' } },
  { c: 'B', poza: 'arata', t: 'În zigzag alergăm printre jaloane așezate pe două rânduri. La fiecare jalon facem o întoarcere mică, fără să-l atingem. Cu cât jaloanele sunt mai apropiate, cu atât pașii sunt mai mici.', s: { obiecte: ZIGZAG } },
  { c: 'B', poza: 'arata', t: 'La ocolire alergăm în jurul jalonului de la capăt. Ne apropiem încetinind, facem un arc strâns, cu corpul ușor aplecat spre jalon, și grăbim pasul la ieșire. Toți ocolim prin aceeași parte, cum stabilește regula clasei.', s: { obiecte: cu(ZIGZAG, 'j4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și obstacolele. Peste un obstacol jos trecem cu un pas lung, fără să călcăm pe el. Pe sub o coardă ținută sus de doi colegi trecem aplecați. Printre cercurile de pe jos călcăm doar în cercuri, ca pe pietrele dintr-un pârâu.', s: { obiecte: OBST } },
  { c: 'B', q: { text: 'Un baston stă pe două cuburi, la înălțimea gleznei. Cum treci?', var: ['cu un pas lung peste el', 'călcând pe el', 'îl dau la o parte'], corect: 'cu un pas lung peste el', bine: 'Bravo! Un pas lung și privirea înainte, ca peste o băltoacă.', rau: 'Peste obstacolul jos trecem cu un pas lung. Dacă am călca pe el, s-ar putea rostogoli sub talpă.' }, s: { obiecte: cu(OBST, 'o1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul joc: Naveta spațială, în varianta clasei. Fiecare echipă stă în coloană la baza de lansare. Pe drum sunt trei cercuri, ca trei stații spațiale.', s: { obiecte: NAVETA } },
  { c: 'B', poza: 'arata', t: 'Primul astronaut ia trei cuburi și pune câte unul în fiecare cerc: asta e punerea. Se întoarce și bate palma cu următorul. Acesta culege cuburile, unul câte unul, și le aduce la bază: asta e culegerea.', s: { obiecte: cu(NAVETA, ['c0', 'c1', 'c2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă eu, în grabă, pun cubul lângă cerc, nu în el?' },
  { c: 'B', poza: 'arata', t: 'Atunci te întorci și îl pui corect. La fel la culegere: nu pleci de la un cerc până nu ai cubul în mână. Câștigă echipa care termină prima, dar numai cu toate cuburile la locul lor.' },
  { c: 'B', q: { text: 'La Naveta spațială, ce face al doilea astronaut?', var: ['culege cuburile', 'pune alte cuburi', 'stă la bază'], corect: 'culege cuburile', bine: 'Corect! Unul pune, următorul culege, pe rând, până aleargă toată echipa.', rau: 'Primul pune cuburile în cercuri, al doilea le culege și le aduce la bază. Apoi se reia.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea joc: Figurile geometrice. Alergăm liber prin sală, printre colegi. Când profesorul fluieră și ridică un cartonaș, ne grupăm repede și formăm figura pe jos. Fiecare copil este un vârf al ei.', s: { obiecte: FIGURI } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg rămâne fără grup, nu iese din joc. Îl chemăm la noi, iar el stă în mijlocul figurii. La runda următoare, profesorul arată altă figură, și grupele se schimbă.' },
  { c: 'B', q: { text: 'Cartonașul arată TRIUNGHI, iar în sală sunt 24 de copii. Câte grupe se formează?', rostit: 'Cartonașul arată triunghi, iar în sală sunt douăzeci și patru de copii. Câte grupe se formează?', var: [8, 6, 12], corect: 8, bine: 'Corect! Douăzeci și patru împărțit la trei fac opt grupe.', rau: 'Triunghiul are trei vârfuri, deci câte trei copii. Douăzeci și patru împărțit la trei fac opt grupe.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea joc: Calculatoarele. Alergăm în zigzag până la o tablă cu exerciții. Fiecare rezolvă un exercițiu, scrie rezultatul și se întoarce în fugă să bată palma cu următorul.', s: { obiecte: CALC } },
  { c: 'B', poza: 'arata', t: 'La final, profesorul verifică tabla. Echipa primește un punct pentru fiecare rezultat corect și un punct în plus dacă a terminat prima. Așa contează și mintea, nu doar picioarele.' },
  { c: 'B', q: { text: 'La tabla Calculatoarelor: 63 : 9 = ?', rostit: 'La tabla Calculatoarelor: șaizeci și trei împărțit la nouă fac?', var: [7, 8, 6], corect: 7, bine: 'Bravo! Nouă ori șapte fac șaizeci și trei, deci rezultatul e șapte.', rau: 'Ne gândim: nouă ori cât fac șaizeci și trei? Nouă ori șapte. Deci rezultatul e șapte.' }, s: { obiecte: cu(CALC, 'ex', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: plec înainte să-mi bată palma colegul care sosește. Este start greșit, iar eu mă întorc la linie. A doua: ocolesc jalonul pe partea greșită și mă ciocnesc cu cel care vine.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: alerg cu capul în jos, uitându-mă doar la cuburi, și nu văd colegii. A patra: arunc cubul spre cerc, ca să câștig timp. Cubul sare afară și pierd mai mult timp.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: strig răspunsul colegului care se gândește la tablă. Pare un ajutor, dar așa colegul nu mai învață nimic.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău se gândește la tabla Calculatoarelor. Ce e corect?', var: ['îl încurajez fără să-i spun răspunsul', 'îi strig răspunsul', 'îi spun că e încet'], corect: 'îl încurajez fără să-i spun răspunsul', bine: 'Corect! Încurajarea îl ajută mai mult decât răspunsul strigat.', rau: 'Răspunsul strigat nu e cinstit, iar o critică îl încurcă. Îl încurajăm și îl lăsăm să gândească singur.' } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: mă opresc brusc după sosire sau mă trântesc pe jos. Corect este să mai fac câțiva pași, să respir adânc și apoi să merg la coada coloanei, pe lângă ea, nu prin fața colegilor care aleargă.', s: { obiecte: [] } },
  { c: 'B', q: { text: 'Ai bătut palma cu colegul care pleacă. Ce faci?', var: ['merg la coada coloanei, pe lângă ea', 'mă opresc pe loc, pe culoar', 'trec prin fața coloanei'], corect: 'merg la coada coloanei, pe lângă ea', bine: 'Bravo! Culoarul rămâne liber pentru colegii care aleargă.', rau: 'Culoarul de alergare trebuie să rămână liber. Mergem la coada coloanei, pe lângă ea.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să socotim cât aleargă o echipă. Jalonul e la zece metri de start, deci un drum dus-întors are douăzeci de metri. În echipa Albastră sunt șase copii și fiecare aleargă o dată.', s: { obiecte: ECHIPE, creta: ['dus: 10 m', 'dus-întors: 20 m', 'echipa Albastră: 6 copii'], cretaY: 200 } },
  { c: 'B', q: { text: 'Câți metri aleargă în total echipa Albastră?', rostit: 'Șase copii aleargă câte douăzeci de metri. Câți metri aleargă în total echipa Albastră?', var: [120, 60, 26], corect: 120, bine: 'Corect! Șase ori douăzeci fac o sută douăzeci de metri.', rau: 'Fiecare copil aleargă douăzeci de metri. Șase ori douăzeci fac o sută douăzeci de metri.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar echipa Roșie are doar cinci copii. Atunci aleargă mai puțin și termină mai repede!' },
  { c: 'B', poza: 'arata', t: 'Bine observat! Ca întrecerea să fie dreaptă, un copil din echipa Roșie aleargă de două ori. Așa ambele echipe parcurg aceeași distanță.', s: { obiecte: cu(ECHIPE, 'ros', { lumina: true }), creta: ['Roșii: 5 copii + 1 drum în plus', '6 × 20 m = 120 m'], cretaY: 220 } },
  { c: 'B', q: { text: 'Echipa Roșie are cu un copil mai puțin. Ce e corect?', var: ['un coleg aleargă de două ori', 'Roșii pierd direct', 'Albaștrii scot un copil din joc'], corect: 'un coleg aleargă de două ori', bine: 'Corect! Așa distanța e aceeași și toți rămân în joc.', rau: 'Nu scoatem pe nimeni din joc. Un coleg din echipa mai mică aleargă de două ori și distanța devine egală.' } },
  { c: 'B', poza: 'arata', t: 'Schimbările de direcție le folosești peste tot: la leapșă, la fotbal în curte, în parc. Privește mereu înainte de o întoarcere, pentru că poate vine cineva din lateral. Iar o ștafetă poți organiza și tu, în curtea școlii, cu jaloane din sticle de plastic.', s: { obiecte: [ob('parc', '🌳', 'în parc', 200, 170, 90), ob('curte', '🏫', 'în curtea școlii', 424, 170, 90)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum alergăm în siguranță și cinstit la ștafetele cu schimbări de direcție.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ștafete cu schimbări de direcție', randuri: ['Ne încălzim; la mers înapoi privim peste umăr', 'Întoarcerea: încetinesc, cobor corpul, privesc, împing', 'Piciorul din afara întoarcerii frânează', 'Ocolim prin aceeași parte; obiectele le punem', 'Plecăm doar după palmă; nu strigăm răspunsuri', 'Echipe egale ca efort; nimeni nu iese din joc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La întoarcere încetinim, coborâm corpul, privim noua direcție și împingem cu piciorul din afara întoarcerii. Ocolim jalonul toți prin aceeași parte, punem obiectele cu mâna și plecăm doar după ce colegul ne bate palma.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La mersul înapoi, din când în când...', null, 'privim peste umăr', ['închidem ochii', 'alergăm']),
    b('În zigzag, jaloanele...', null, 'nu le atingem', ['le dărâmăm', 'le mutăm']),
    b('La Naveta spațială, al doilea astronaut...', null, 'culege cuburile', ['aruncă cuburile', 'stă pe loc']),
    // mediu
    e('Vrei să o iei la stânga. Frânezi cu piciorul...', null, 'drept', ['stâng'], 'Frânăm și împingem cu piciorul din afara întoarcerii. Pentru stânga, acesta e dreptul.'),
    e('Pe sub o coardă ținută sus de doi colegi trecem...', null, 'aplecați', ['sărind', 'pe vârfuri, drepți'], 'Pe sub obstacol trecem aplecați, ca să nu-l atingem.'),
    e('Când pleci din ștafetă?', null, 'după ce colegul îmi bate palma', ['când colegul e aproape', 'când vreau eu'], 'Plecarea înainte de palmă este start greșit.'),
    // de gândire
    e('Jalonul e la 15 m de start. Câți metri are un drum dus-întors?', 'Jalonul e la cincisprezece metri de start. Câți metri are un drum dus-întors?', 30, [15, 45], 'Dus: cincisprezece metri, întors: tot cincisprezece. În total, treizeci de metri.'),
    e('🔺 La Figurile geometrice sunt 28 de copii, iar cartonașul arată PĂTRAT. Câte grupe?', 'La Figurile geometrice sunt douăzeci și opt de copii, iar cartonașul arată pătrat. Câte grupe se formează?', 7, [4, 8], 'Pătratul are patru vârfuri. Douăzeci și opt împărțit la patru fac șapte grupe.'),
    e('O echipă are 5 copii, cealaltă 6. Ce facem?', 'O echipă are cinci copii, cealaltă șase. Ce facem?', 'un coleg aleargă de două ori', ['scoatem un copil', 'nu mai jucăm'], 'Facem echipele egale ca efort: un coleg din echipa mai mică aleargă de două ori.'),
  ];
}
