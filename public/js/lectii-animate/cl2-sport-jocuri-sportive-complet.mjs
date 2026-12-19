// Educație fizică, clasa a II-a (varianta Completă): Jocuri sportive – încălzirea și oprirea la durere; formarea
// echipelor egale prin numărare (toți joacă, rezervele intră prin rotație); minifotbal (portarul și careul, golul,
// henț, autul cu ambele mâini în varianta clasei); minibaschet (driblingul cu o mână, pași, dublu dribling, fault,
// coșul din joc și aruncarea liberă); minihandbal (trei pași, trei secunde, semicercul portarului); badminton
// (fluturașul, serviciul de jos, în diagonală, setul la douăzeci și unu), tenis de câmp (o săritură, două încercări
// la serviciu, mingea pe linie e bună), tenis de masă (serviciul, setul la unsprezece); exersăm ca arbitri; capcane
// (mingea pe linie, atingerea fileului, oprirea înainte de fluier, terenul vecin); aplicăm: echipe din doisprezece
// și din unsprezece copii, scorul la minibaschet. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-jocuri-sportive-complet', baza: 'cl2-sport-jocuri-sportive', titlu: 'Jocuri sportive: echipe și reguli', icon: '⚽', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['2-educatie-fizica-jocuri-sportive'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40, alt = () => ({})) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol), ...alt(i) }));
};

const SPORTURI = rand([['fot', '⚽', 'minifotbal'], ['bas', '🏀', 'minibaschet'], ['han', '🤾', 'minihandbal'], ['bad', '🏸', 'badminton'], ['ten', '🎾', 'tenis']], 140, { m: 70 });
const INCALZIRE = coloanaCuv([['i1', 'Alergăm ușor'], ['i2', 'Rotim brațele, gleznele, genunchii'], ['i3', 'Legăm șireturile, scoatem ceasul'], ['i4', 'Durere sau amețeală? STOP!']], 90, { m: 24 }, 70);
// zece copii care se numără unu, doi (grupe de câte cinci)
const NUMARARE = grupe('k', '🧒', 10, 150, 40, (i) => ({ l: i % 2 ? '2' : '1' }));
// aceiași copii, mutați în cele două echipe
const ECHIPE = [
  ...NUMARARE.map((o, i) => ({ ...o, x: (i % 2 ? 360 : 60) + Math.floor(i / 2) * 50, y: 170 })),
  et('tr', 'echipa roșie', 160, 80, '#fecdd3', 24), et('ta', 'echipa albastră', 460, 80, '#bfdbfe', 24),
];
const FAZE = rand([['fbas', '🏀', 'faza unu'], ['ffot', '⚽', 'faza doi'], ['fhan', '🤾', 'faza trei']], 120, { m: 90 });
const CAPCANE = coloanaCuv([['c1', '❌ mingea pe linie e afară'], ['c2', '❌ ating fileul, nu contează'], ['c3', '❌ mă opresc înainte de fluier'], ['c4', '❌ fug pe terenul vecin']], 80, { m: 22, bg: '#fee2e2' }, 75);
// doisprezece copii la numărătoare (grupe de câte cinci: 5, 5 și 2)
const DOISPREZECE = grupe('d', '🧒', 12, 140, 34, (i) => ({ l: i % 2 ? '2' : '1' }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg jocurile sportive: cum formăm echipe corecte și care sunt regulile de bază la minifotbal, minibaschet, minihandbal, badminton și tenis. Regulile fac jocul corect și sigur pentru toți.', s: { obiecte: [...SPORTURI, et('def', 'regulile = joc corect și sigur', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Înainte de orice joc ne încălzim: alergăm ușor și rotim brațele, gleznele și genunchii. Legăm bine șireturile și lăsăm deoparte ceasul și brățările.', s: { obiecte: INCALZIRE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă doare ceva în timpul jocului?', s: { obiecte: cu(INCALZIRE, 'i4', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Te oprești și spui imediat profesorului. Durerea sau amețeala înseamnă stop. În pauze bem apă, câte puțin.' },
  { c: 'B', q: { text: 'Ce facem înainte de orice joc sportiv?', var: ['ne încălzim', 'mâncăm mult', 'stăm pe bancă'], corect: 'ne încălzim', bine: 'Corect! Încălzirea pregătește mușchii și încheieturile, ca să nu ne accidentăm.', rau: 'Înainte de joc ne încălzim: alergăm ușor și rotim brațele, gleznele și genunchii.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Formăm echipele. Ne așezăm în linie și ne numărăm din unu în doi. Numără copiii pe grupe de câte cinci: sunt zece.', s: { obiecte: NUMARARE } },
  { c: 'B', poza: 'arata', t: 'Cei cu unu merg în echipa roșie, cei cu doi în echipa albastră. Cinci și cinci: echipele sunt egale și nimeni nu rămâne pe dinafară. Fiecare echipă primește maiouri de altă culoare și își alege un căpitan.', s: { obiecte: ECHIPE } },
  { c: 'B', poza: 'arata', t: 'La minifotbal mingea se joacă cu piciorul. Doar portarul are voie s-o prindă cu mâna, și numai în careul lui. Golul e bun când mingea trece cu totul linia porții, între bare și pe sub bară.', s: { obiecte: cu(SPORTURI, 'fot', { lumina: true }), creta: ['Gol: mingea trece cu totul linia porții'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Dacă un jucător joacă mingea cu mâna sau cu brațul, arbitrul fluieră henț, iar adversarii primesc o lovitură liberă. În varianta clasei, mingea ieșită pe lângă linia laterală o repunem din aut ca la fotbal: cu ambele mâini, de deasupra capului.', s: { creta: ['Henț: lovitură liberă pentru adversari', 'Aut: cu ambele mâini, de deasupra capului'], cretaY: 275 } },
  { c: 'B', q: { text: 'Cine are voie să prindă mingea cu mâna la minifotbal?', var: ['portarul, în careu', 'căpitanul', 'oricine'], corect: 'portarul, în careu', bine: 'Corect! Doar portarul, și numai în careul lui. Ceilalți care joacă mingea cu mâna fac henț.', rau: 'Doar portarul prinde mingea cu mâna, și numai în careul lui. Pentru ceilalți, mâna înseamnă henț.' } },
  { c: 'B', poza: 'arata', t: 'La minibaschet driblăm mingea cu o singură mână. Nu alergăm cu mingea ținută în mâini, altfel arbitrul fluieră pași. Iar după ce am oprit driblingul, nu mai driblăm din nou: asta e dublu dribling.', s: { obiecte: cu(SPORTURI, 'bas', { lumina: true }), creta: ['Greșeli: pași, dublu dribling', 'Fault: împingem, ținem sau lovim adversarul'], cretaY: 275 } },
  { c: 'B', poza: 'arata', t: 'Nu împingem, nu ținem și nu lovim adversarul: asta e fault. Un coș din joc valorează două puncte. După unele faulturi se dau aruncări libere, iar o aruncare liberă reușită valorează un punct.', s: { creta: ['Coș din joc: 2 puncte', 'Aruncare liberă: 1 punct'], cretaY: 275 } },
  { c: 'B', poza: 'arata', t: 'La minihandbal jucăm cu mâna. Cu mingea în mână facem cel mult trei pași și o ținem cel mult trei secunde. În semicercul din fața porții, zona portarului, intră doar portarul.', s: { obiecte: cu(SPORTURI, 'han', { lumina: true }), creta: ['Cel mult 3 pași și 3 secunde cu mingea', 'Semicercul: doar portarul'], cretaY: 275 } },
  { c: 'B', q: { text: 'La handbal, cine are voie să intre în semicercul porții?', var: ['doar portarul', 'toți jucătorii', 'căpitanul'], corect: 'doar portarul', bine: 'Bravo! Semicercul e zona portarului. Ceilalți aruncă la poartă din afara lui.', rau: 'În semicercul din fața porții intră doar portarul. Ceilalți jucători rămân în afara lui.' } },
  { c: 'B', poza: 'arata', t: 'La badminton lovim fluturașul înainte să atingă podeaua. Serviciul îl facem de jos și îl trimitem în diagonală. La concursuri, un set se câștigă la douăzeci și unu de puncte.', s: { obiecte: cu(SPORTURI, 'bad', { lumina: true }), creta: ['Badminton: serviciu de jos, în diagonală', 'Setul: 21 de puncte'], cretaY: 275 } },
  { c: 'B', poza: 'arata', t: 'La tenisul de câmp mingea sare cel mult o dată în terenul nostru. La serviciu avem două încercări: dacă greșim de două ori, punctul e al adversarului. La tenisul de masă, setul se joacă până la unsprezece puncte.', s: { obiecte: cu(SPORTURI, 'ten', { lumina: true }), creta: ['Tenis: 2 încercări la serviciu', 'Tenis de masă: setul la 11 puncte'], cretaY: 275 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu ești arbitrul. Prima fază: la minibaschet, Andrei driblează, prinde mingea cu ambele mâini, apoi începe iar să dribleze. Ce fluieri?', s: { obiecte: cu(FAZE, 'fbas', { lumina: true }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Dublu dribling! După ce a oprit driblingul, trebuia să paseze sau să arunce la coș.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Mingea trece la echipa adversă. Fluierăm calm și arătăm ce s-a întâmplat.' },
  { c: 'B', q: { text: 'Faza doi: la minifotbal, un fundaș oprește mingea cu brațul, departe de poarta lui. Ce fluieri?', var: ['henț', 'gol', 'aut'], corect: 'henț', bine: 'Corect! E henț, iar adversarii primesc o lovitură liberă din locul acela.', rau: 'Mingea jucată cu brațul de un jucător de câmp înseamnă henț. Adversarii primesc o lovitură liberă.' }, s: { obiecte: cu(FAZE, 'ffot', { lumina: true }) } },
  { c: 'B', q: { text: 'Faza trei: la minihandbal, Maria face cinci pași cu mingea în mână. Ce fluieri?', var: ['pași', 'gol', 'nimic'], corect: 'pași', bine: 'Bravo! Cel mult trei pași cu mingea în mână. Maria putea să dribleze sau să paseze.', rau: 'Cu mingea în mână avem voie cel mult trei pași. Cinci pași înseamnă greșeală de pași.' }, s: { obiecte: cu(FAZE, 'fhan', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: mingea pe linie e afară. Greșit! La tenis și la badminton, mingea care atinge linia este bună. A doua: atingem fileul cu racheta. La badminton, asta ne costă punctul.', s: { obiecte: cu(CAPCANE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: ne oprim singuri înainte de fluier. Jucăm până la fluier, iar dacă cineva s-a lovit, ne oprim imediat. A patra: fugim după minge pe terenul vecin, unde alții lovesc cu racheta. Așteptăm să se oprească jocul acolo și nu stăm lângă cel care lovește.', s: { obiecte: cu(CAPCANE, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La tenis, mingea adversarului atinge linia terenului tău. Cum este?', var: ['bună', 'afară', 'se repetă'], corect: 'bună', bine: 'Corect! Mingea care atinge linia este bună, deci punctul e al celui care a lovit-o.', rau: 'Linia face parte din teren. Mingea care atinge linia este bună.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În clasa lui Radu sunt doisprezece copii. Se numără din unu în doi. Numără-i pe grupe de câte cinci: cinci, zece și încă doi.', s: { obiecte: DOISPREZECE, creta: ['12 : 2 = ?'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câți copii are fiecare echipă?', rostit: 'Doisprezece copii, în două echipe egale. Câți copii are fiecare echipă?', var: [6, 5, 12], corect: 6, bine: 'Bravo! Doisprezece împărțit la doi fac șase. Șase copii în fiecare echipă.', rau: 'Doisprezece împărțit la doi fac șase. Fiecare echipă are șase copii.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua zi lipsește un copil. Rămân unsprezece: o echipă are șase copii, cealaltă cinci. Ce e corect să facem?', s: { obiecte: cu(DOISPREZECE, 'd11', { tai: true }), creta: ['11 copii: 6 și 5'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Unul din echipa de șase stă puțin pe margine, apoi intră prin rotație, pe rând. Așa toți joacă la fel de mult!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Acum scorul la minibaschet. Echipa roșie a dat patru coșuri din joc și două aruncări libere. Echipa albastră, trei coșuri din joc și trei aruncări libere.', s: { obiecte: [et('sr', 'roșii: 4 coșuri, 2 libere', 160, 120, '#fecdd3', 24), et('sa', 'albaștrii: 3 coșuri, 3 libere', 460, 120, '#bfdbfe', 24)], creta: ['roșii: 4 × 2 + 2 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câte puncte are echipa roșie?', rostit: 'Patru coșuri din joc, câte două puncte, și două aruncări libere. Câte puncte are echipa roșie?', var: [10, 8, 6], corect: 10, bine: 'Corect! Patru ori doi fac opt, și cu două fac zece. Albaștrii au trei ori doi, șase, și cu trei, nouă. La final, toți își strâng mâna: Joc frumos!', rau: 'Patru coșuri a câte două puncte fac opt. Plus două aruncări libere: zece puncte.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile jocurilor sportive.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Jocuri sportive', randuri: ['Încălzire, apă, stop la durere', 'Echipe egale, toți joacă', 'Fotbal: mâna doar la portar', 'Baschet: fără pași și dublu dribling', 'Tenis: mingea pe linie e bună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne încălzim și ne oprim la durere. Formăm echipe egale numărându-ne din unu în doi. Fotbal: mâna doar la portar, în careu. Baschet: fără pași și dublu dribling. Handbal: cel mult trei pași și trei secunde. Mingea pe linie e bună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ca echipele să fie egale, ne numărăm...', null, 'din unu în doi', ['după prieteni', 'după cine strigă']),
    b('⚽ La minifotbal prinde mingea cu mâna doar...', 'Cine prinde mingea cu mâna la minifotbal?', 'portarul', ['căpitanul', 'fundașul']),
    b('În timpul jocului te doare piciorul. Ce faci?', null, 'mă opresc și spun', ['joc mai departe', 'alerg mai tare'], 'Durerea înseamnă stop. Ne oprim și spunem imediat profesorului.'),
    // mediu
    e('🏀 Ai oprit driblingul și începi iar să driblezi. Arbitrul fluieră...', 'Ai oprit driblingul și începi iar să driblezi. Ce fluieră arbitrul?', 'dublu dribling', ['gol', 'aut'], 'După ce am oprit driblingul pasăm sau aruncăm la coș.'),
    e('🤾 La handbal, cu mingea în mână, facem cel mult...', 'La handbal, cu mingea în mână, câți pași facem cel mult?', 'trei pași', ['zece pași', 'un pas']),
    e('🎾 La serviciu, la tenis, avem...', 'Câte încercări avem la serviciu, la tenis?', 'două încercări', ['o încercare', 'cinci încercări'], 'La tenis avem două încercări la serviciu. Dacă greșim de două ori, punctul e al adversarului.'),
    // de gândire
    e('Paisprezece copii se împart în două echipe egale. Câți în fiecare?', null, 7, [6, 14], 'Paisprezece împărțit la doi.'),
    e('Echipa a dat 3 coșuri din joc și 1 aruncare liberă. Câte puncte?', 'Echipa a dat trei coșuri din joc și o aruncare liberă. Câte puncte are?', 7, [4, 6], 'Un coș din joc valorează două puncte, iar o aruncare liberă, un punct. Trei ori doi, și cu unu.'),
  ];
}
