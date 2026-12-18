// Științe ale naturii, clasa a III-a (varianta Completă): Efectele interacțiunilor – deformarea elastică, plastică și
// ruperea; corpurile casante; dinamometrul și newtonul; schimbarea mișcării (pornire, oprire, mai repede, mai încet,
// altă direcție); efectul depinde de forță și de corp; la o interacțiune ambele corpuri simt efectul; exersăm: un
// dinamometru cu arc și mere (lungirea crește la fel cu forța), mingea de tenis, bulgărele de zăpadă; capcanele (elastic
// nu înseamnă moale, mingea nu se oprește singură); aplicăm: zona de deformare a mașinii, centura, casca, ambalajele.
// Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-efecte-interactiuni-complet', baza: 'cl3-efecte-interactiuni', titlu: 'Efectele interacțiunilor: deformare și mișcare', icon: '⚽', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-efecte-interactiuni'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
// arcul dinamometrului, desenat din spire: cu cât e întins mai tare, cu atât spirele sunt mai depărtate
const arc = (k, x, n, dy, l) => [
  { k: `${k}c`, w: '▬', x, y: 50, m: 30, c: '#475569' },
  ...Array.from({ length: n }, (_, i) => ({ k: `${k}${i}`, w: '〰', x, y: 78 + i * dy, m: 30, c: '#64748b' })),
  { k: `${k}g`, e: '🍎', x, y: 78 + n * dy, m: 40 },
  et(`${k}l`, l, x, 350, '#bbf7d0', 20),
];

const START = rand([['s1', '✋', 'apăsăm'], ['s2', '🟠', 'plastilina'], ['s3', '⚽', 'mingea']], 150, { m: 90 });
const DOUA = [et('d1', '1. DEFORMAREA: se schimbă forma', 312, 120, '#fde68a', 26), et('d2', '2. Se schimbă MIȘCAREA', 312, 240, '#bbf7d0', 26)];
const FELURI = [
  et('h1', 'ELASTICĂ', 110, 70, '#bbf7d0', 24), et('h2', 'PLASTICĂ', 312, 70, '#fde68a', 24), et('h3', 'RUPEREA', 514, 70, '#fecaca', 24),
  ob('e1', '🧽', 'revine la formă', 110, 180, 80), ob('e2', '🟠', 'rămâne schimbat', 312, 180, 80), ob('e3', '💥', 'se rupe', 514, 180, 80),
];
const ELASTICE = [...rand([['e1', '🧽', 'buretele'], ['e2', '🏀', 'mingea'], ['e3', '🖊️', 'arcul din pix'], ['e4', '🛏️', 'salteaua']], 140, { m: 76 }), et('def', 'corpuri ELASTICE: revin la forma lor', 312, 310, '#bbf7d0', 24)];
const PLASTICE = [...rand([['p1', '🟠', 'plastilina'], ['p2', '🥖', 'aluatul'], ['p3', '🏺', 'lutul'], ['p4', '🥫', 'doza strivită']], 140, { m: 76 }), et('def', 'deformare PLASTICĂ: forma nouă rămâne', 312, 310, '#fde68a', 24)];
const CASANTE = [...rand([['c1', '🍷', 'sticla'], ['c2', '🍽️', 'porțelanul'], ['c3', '🧊', 'gheața subțire']], 130, { m: 80 }), et('def', 'corpuri CASANTE: se sparg aproape fără deformare', 312, 290, '#fecaca', 22), et('lim', 'Un elastic întins prea tare se rupe.', 312, 360, '#f8fafc', 20)];
const DINAMO = [...arc('x', 170, 4, 32, 'scala în newtoni: N'), ob('nw', '🍎', '', 440, 120, 70), et('n1', 'un măr mic de 100 g', 440, 210, '#f8fafc', 22), et('n2', 'trage cu cam 1 N', 440, 270, '#bbf7d0', 24)];
const MISCARE = [
  ob('m1', '⚽', 'pornește', 80, 140, 70), ob('m2', '🧤', 'se oprește', 196, 140, 70), ob('m3', '🚲', 'mai repede', 312, 140, 70), ob('m4', '🛑', 'mai încet', 428, 140, 70), ob('m5', '🎾', 'altă direcție', 544, 140, 70),
  et('def', 'interacțiunea schimbă MIȘCAREA', 312, 300, '#bbf7d0', 24),
];
const CARUT = [ob('g', '🛒', 'gol: pornește ușor', 170, 140, 110), ob('p', '🛒', 'plin: trebuie împins mai tare', 454, 140, 110), ob('pp', '📦', '', 454, 110, 50), et('ef', 'efectul depinde de forță și de corp', 312, 320, '#fde68a', 22)];
const PATINE = [ob('a', '⛸️', '', 240, 130, 90), ob('b', '⛸️', '', 384, 130, 90), { k: 'sa', w: '⬅', x: 120, y: 130, m: 60, c: '#16a34a' }, { k: 'sb', w: '➡', x: 504, y: 130, m: 60, c: '#16a34a' }, et('am', 'Amândoi pleacă, în direcții opuse.', 312, 290, '#bbf7d0', 24)];
const MERE = [
  et('h1', 'Mere în pungă', 200, 60, '#bfdbfe', 24), et('h2', 'Arcul se lungește', 444, 60, '#bfdbfe', 24),
  et('a1', '🍎', 200, 130, '#f8fafc'), et('a2', '2 cm', 444, 130, '#f8fafc'),
  et('b1', '🍎🍎', 200, 200, '#f8fafc'), et('b2', '4 cm', 444, 200, '#f8fafc'),
  et('c1', '🍎🍎🍎', 200, 270, '#f8fafc'), et('c2', '6 cm', 444, 270, '#f8fafc'),
  et('d1', '🍎🍎🍎🍎', 200, 340, '#fde68a'), et('d2', '?', 444, 340, '#fde68a'),
];
const TENIS = [ob('rc', '🎾', '', 240, 150, 100), { k: 'sg', w: '↩', x: 400, y: 150, m: 80, c: '#16a34a' }, et('t1', 'se turtește puțin și își revine', 312, 280, '#bbf7d0', 22), et('t2', 'pleacă pe altă direcție', 312, 340, '#bbf7d0', 22)];
const MOALE = [ob('ar', '🔩', 'arcul de oțel: tare, dar ELASTIC', 170, 150, 90), ob('pl', '🟠', 'plastilina: moale, dar PLASTICĂ', 454, 150, 90), et('re', 'Contează dacă revine la formă, nu cât e de moale.', 312, 310, '#fde68a', 20)];
const IARBA = [ob('mg', '⚽', '', 150, 150, 80), { k: 'sg', w: '➜ ➜ ➜', x: 330, y: 150, m: 40, c: '#16a34a' }, ob('st', '🌱', 'iarba frânează', 500, 170, 70), et('fr', 'Oprirea e efectul frecării, nu se face singură.', 312, 310, '#fecaca', 20)];
const MASINA = [ob('ms', '🚗', '', 312, 110, 120), et('z1', 'partea din față se deformează plastic', 312, 230, '#fde68a', 22), et('z2', 'primește o parte din lovitură', 312, 300, '#bbf7d0', 22)];
const PROTECTIE = rand([['p1', '💺', 'centura'], ['p2', '🎈', 'pernele de aer'], ['p3', '⛑️', 'casca cu spumă']], 150, { m: 90 });
const COLET = [...rand([['o1', '🥚', 'cofraj de carton'], ['o2', '🫧', 'folie cu bule'], ['o3', '📦', 'cutie cu burete']], 140, { m: 84 }), et('am', 'Ambalajul se deformează, obiectul rămâne întreg.', 312, 300, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi că o interacțiune înseamnă că două corpuri acționează unul asupra celuilalt. Azi cercetăm pe larg ce se schimbă la corpuri după o interacțiune.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Când strâng plastilina, i se schimbă forma. Când lovesc mingea, ea pleacă. Acestea sunt efectele?' },
  { c: 'B', poza: 'bucuros', t: 'Exact, le-ai găsit {singur}! Interacțiunile au două mari efecte: deformarea, adică schimbarea formei, și schimbarea mișcării. Le luăm pe rând.', s: { obiecte: DOUA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Deformarea înseamnă că un corp își schimbă forma când îl apăsăm, îl tragem sau îl lovim. Ea poate fi elastică sau plastică. Iar dacă forța e prea mare, corpul se rupe.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Deformarea elastică dispare când interacțiunea se termină, iar corpul revine la forma lui. Așa se poartă buretele, mingea, arcul din pix și salteaua. Aceste corpuri se numesc elastice.', s: { obiecte: ELASTICE } },
  { c: 'B', poza: 'arata', t: 'Deformarea plastică rămâne și după ce lăsăm corpul în pace. Plastilina, aluatul, lutul sau o doză strivită păstrează forma nouă. Olarul folosește deformarea plastică a lutului ca să facă oale.', s: { obiecte: PLASTICE } },
  { c: 'B', q: { text: 'Frământăm aluatul și rămân în el urmele degetelor. Ce deformare este?', var: ['plastică', 'elastică', 'ruperea'], corect: 'plastică', bine: 'Bravo! Urmele rămân și după ce luăm mâna, deci deformarea aluatului este plastică.', rau: 'Aluatul nu revine la forma de dinainte: urmele degetelor rămân. Aceasta este o deformare plastică.' }, s: { obiecte: PLASTICE } },
  { c: 'B', poza: 'arata', t: 'Corpurile casante, ca sticla, porțelanul sau gheața subțire, aproape nu se deformează. La o lovitură puternică, ele se sparg direct. Iar un corp elastic întins prea tare nu mai revine sau se rupe, ca un elastic vechi.', s: { obiecte: CASANTE } },
  { c: 'B', q: { text: 'Întinzi foarte tare un elastic și se rupe. De ce?', var: ['forța prea mare', 'elasticul e plastic', 'nicio interacțiune'], corect: 'forța prea mare', bine: 'Corect! Până la o limită, elasticul revine. Peste această limită, forța prea mare îl rupe.', rau: 'Elasticul este elastic, dar numai până la o limită. Forța prea mare l-a rupt.' } },
  { c: 'B', poza: 'arata', t: 'Deformarea unui arc ne ajută să măsurăm forțele, cu dinamometrul. Forța se măsoară în newtoni, iar pe scala dinamometrului scrie litera N. Un măr mic, de o sută de grame, trage de dinamometru cu cam un newton.', s: { obiecte: DINAMO } },
  { c: 'B', poza: 'arata', t: 'Al doilea efect este schimbarea mișcării. O interacțiune poate porni un corp sau îl poate opri. Îl poate face să meargă mai repede sau mai încet și îi poate schimba direcția.', s: { obiecte: MISCARE } },
  { c: 'B', poza: 'arata', t: 'Cât de mare este efectul? Depinde de forță: cu o lovitură mai puternică, mingea pleacă mai repede. Depinde și de corp: un cărucior gol pornește ușor, iar unul plin trebuie împins mai tare.', s: { obiecte: CARUT } },
  { c: 'B', q: { text: 'Împingi la fel de tare două cărucioare, unul gol și unul plin. Care pornește mai repede?', var: ['cel gol', 'cel plin', 'la fel'], corect: 'cel gol', bine: 'Bravo! La aceeași forță, corpul mai ușor își schimbă mai repede mișcarea.', rau: 'Căruciorul plin e mai greu de pornit. La aceeași împingere, cel gol pleacă mai repede.' }, s: { obiecte: CARUT } },
  { c: 'B', poza: 'arata', t: 'La o interacțiune, amândouă corpurile simt efectul. Doi copii pe patine stau față în față, iar unul îl împinge pe celălalt. Pleacă amândoi, în direcții opuse!', s: { obiecte: PATINE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să facem un dinamometru simplu, din arc și riglă. Agățăm de arc o pungă cu un măr: arcul se lungește doi centimetri. Cu două mere, patru centimetri, iar cu trei mere, șase centimetri.', s: { obiecte: MERE } },
  { c: 'C', poza: 'gandeste', t: 'Fiecare măr lungește arcul cu încă doi centimetri. Atunci, cu patru mere, arcul se lungește opt centimetri!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! O forță de două ori mai mare lungește arcul de două ori mai mult, cât timp nu-l întindem prea tare. Pe această regulă se bazează scala dinamometrului.', s: { obiecte: cu(MERE, 'd2', { w: '8 cm', bg: '#bbf7d0', lumina: true }) } },
  { c: 'B', q: { text: 'Arcul se lungește 2 cm pentru fiecare măr. Cât se lungește cu 5 mere?', rostit: 'Arcul se lungește doi centimetri pentru fiecare măr. Cât se lungește cu cinci mere?', var: ['zece centimetri', 'șapte centimetri', 'cinci centimetri'], corect: 'zece centimetri', bine: 'Bravo! Cinci mere, câte doi centimetri fiecare: de cinci ori doi, adică zece centimetri.', rau: 'Fiecare măr adaugă doi centimetri. Pentru cinci mere: de cinci ori doi, zece centimetri.' }, s: { obiecte: MERE } },
  { c: 'B', poza: 'arata', t: 'Acum spune tu ce efecte vezi. Racheta lovește mingea de tenis. Mingea se turtește puțin, apoi pleacă înapoi, pe altă direcție.', s: { obiecte: TENIS } },
  { c: 'C', poza: 'gandeste', t: 'Sunt două efecte deodată. Deformarea e elastică, pentru că mingea își revine. Și i se schimbă direcția mișcării.' },
  { c: 'B', q: { text: 'Arunci un bulgăre de zăpadă în perete. Se turtește și rămâne lipit. Ce efecte vezi?', var: ['deformare plastică și oprire', 'deformare elastică și pornire', 'niciun efect'], corect: 'deformare plastică și oprire', bine: 'Corect! Bulgărele rămâne turtit, deci deformarea e plastică, iar peretele i-a oprit mișcarea.', rau: 'Bulgărele nu își revine, deci deformarea e plastică. Și nu mai zboară: peretele l-a oprit.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: elastic nu înseamnă moale. Un arc de oțel e tare, dar elastic, pentru că revine la formă. Plastilina e moale, dar plastică.', s: { obiecte: MOALE } },
  { c: 'B', q: { text: 'O riglă de oțel, îndoită puțin, revine dreaptă. Ce deformare a avut?', var: ['elastică', 'plastică'], corect: 'elastică', bine: 'Bravo! Chiar dacă oțelul e tare, rigla a revenit la formă: deformarea a fost elastică.', rau: 'Rigla a revenit dreaptă, deci deformarea a fost elastică, chiar dacă oțelul este tare.' }, s: { obiecte: MOALE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: o minge care se rostogolește nu se oprește singură. O frânează frecarea cu iarba și cu aerul. Pe gheața netedă, unde frecarea e mică, ar merge mult mai departe.', s: { obiecte: IARBA } },
  { c: 'B', q: { text: 'De ce se oprește mingea care se rostogolește pe iarbă?', var: ['o frânează frecarea', 'obosește', 'se oprește singură'], corect: 'o frânează frecarea', bine: 'Corect! Oprirea este tot efectul unei interacțiuni: frecarea cu iarba și cu aerul.', rau: 'Un corp nu se oprește singur. Mingea este frânată de frecarea cu iarba și cu aerul.' }, s: { obiecte: IARBA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Inginerii folosesc efectele interacțiunilor ca să ne apere. Partea din față a mașinii este făcută să se deformeze plastic la o lovitură. Ea primește o parte din lovitură, iar oamenii din mașină sunt mai bine apărați.', s: { obiecte: MASINA } },
  { c: 'B', poza: 'arata', t: 'Centura de siguranță și pernele de aer opresc corpul mai încet și mai blând. Casca de bicicletă are înăuntru un strat de spumă, care se turtește la lovitură în locul capului.', s: { obiecte: PROTECTIE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci o cască lovită tare trebuie schimbată. Spuma ei a rămas turtită și nu mai apără la fel.' },
  { c: 'B', poza: 'arata', t: 'Exact! Același lucru îl folosim când trimitem ceva fragil. Ouăle stau în cofraje de carton, iar vazele se împachetează în folie cu bule. Ambalajul se deformează, iar obiectul rămâne întreg.', s: { obiecte: COLET } },
  { c: 'B', q: { text: 'Trimiți un pahar de sticlă într-o cutie. Ce pui în jurul lui?', var: ['folie cu bule', 'pietre', 'nimic'], corect: 'folie cu bule', bine: 'Bravo! Bulele de aer se turtesc la lovituri și apără paharul casant.', rau: 'Paharul de sticlă e casant. Folia cu bule se deformează în locul lui și îl apără.' }, s: { obiecte: COLET } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte efectele interacțiunilor.', s: { obiecte: [], card: { titlu: '⭐ Efectele interacțiunilor', randuri: ['Deformarea elastică dispare: arcul, mingea și buretele revin la formă.', 'Deformarea plastică rămâne: plastilina, lutul, doza strivită.', 'Dinamometrul măsoară forța în newtoni, cu ajutorul unui arc.', 'O interacțiune pornește, oprește, grăbește, încetinește sau schimbă direcția.', 'Efectul e mai mare când forța e mai mare sau corpul e mai ușor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Interacțiunile deformează corpurile, elastic sau plastic, și le schimbă mișcarea: pornire, oprire, viteză, direcție.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un burete strâns și lăsat liber:', null, 'revine la formă', ['rămâne strâns', 'se rupe']),
    b('Cu ce instrument măsurăm forța?', null, 'dinamometrul', ['termometrul', 'ceasul'], 'Dinamometrul are un arc care se lungește mai mult când forța e mai mare.'),
    b('O sârmă îndoită rămâne strâmbă. Ce deformare are?', null, 'plastică', ['elastică'], 'Sârma nu revine la forma ei, deci deformarea este plastică.'),
    // mediu
    e('În ce unitate se măsoară forța?', null, 'în newtoni', ['în metri', 'în litri'], 'Forța se măsoară în newtoni. Pe dinamometru scrie litera N.'),
    e('Frânezi pe bicicletă. Ce efect are frâna?', null, 'încetinește bicicleta', ['schimbă forma roții', 'grăbește bicicleta']),
    e('Care corp se sparge aproape fără să se deformeze?', null, 'paharul de sticlă', ['mingea de cauciuc', 'plastilina'], 'Sticla este casantă: la o lovitură puternică se sparge direct.'),
    // de gândire
    e('Un arc se lungește 3 cm pentru fiecare cub agățat. Cât se lungește cu 4 cuburi?', 'Un arc se lungește trei centimetri pentru fiecare cub agățat. Cât se lungește cu patru cuburi?', 'doisprezece centimetri', ['șapte centimetri', 'patru centimetri'], 'Fiecare cub adaugă trei centimetri. De patru ori trei fac doisprezece.'),
    e('Pe patine, te împingi cu mâinile de marginea patinoarului. Ce se întâmplă?', null, 'pleci înapoi', ['marginea se mută', 'nu se întâmplă nimic'], 'La o interacțiune, ambele corpuri simt efectul. Marginea te împinge și pe tine, așa că pleci înapoi.'),
  ];
}
