// Educație civică, clasa a III-a (varianta Completă): Ce sunt lucrurile? De ce avem nevoie de lucruri – ființe și
// lucruri (se nasc, se hrănesc, cresc, respiră, mor / se fac, se folosesc, se uzează); lucruri din natură și lucruri
// făcute de om, din materiale; rostul (întrebuințarea) unui lucru; la ce ne folosesc lucrurile (hrană, îmbrăcăminte,
// locuință, învățare, joacă, sănătate, călătorii); nevoi și dorințe, cu întrebarea-test „ce s-ar întâmpla dacă nu
// l-aș avea?”; nevoia îi face pe oameni să inventeze; exersăm: geanta de tabără, drumul unui caiet; capcanele:
// jucăriile care par vii, ce vine din natură nu e neapărat viu, „mai multe lucruri, mai multă bucurie”; aplicăm: un
// lucru inventat pentru o nevoie. Situații originale. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-lucrurile-complet', baza: 'cl3-civica-lucrurile', titlu: 'Ce sunt lucrurile și de ce avem nevoie de ele', icon: '🧺', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-lucrurile-nevoia-de-lucruri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const CUTIE = [
  { k: 'cutie', e: '📦', x: 312, y: 290, m: 100 },
  ...rand([['o1', '🌰', 'con'], ['o2', '🥄', 'lingură'], ['o3', '🪨', 'piatră'], ['o4', '👓', 'ochelari'], ['o5', '🐞', 'buburuză']], 110, { m: 64 }),
];
const FIINTE = [
  et('tf', 'O FIINȚĂ', 165, 45, '#bbf7d0', 24),
  et('tl', 'UN LUCRU', 459, 45, '#bfdbfe', 24),
  ...coloanaCuv([['f1', 'se naște'], ['f2', 'se hrănește și respiră'], ['f3', 'crește'], ['f4', 'moare']], 115, { m: 20, bg: '#f0fdf4' }, 66, 165),
  ...coloanaCuv([['l1', 'este făcut sau găsit'], ['l2', 'nu mănâncă, nu respiră'], ['l3', 'nu crește'], ['l4', 'se uzează, se strică']], 115, { m: 20, bg: '#eff6ff' }, 66, 459),
];
const ORIGINE = [
  et('tn', 'din natură', 150, 45, '#bbf7d0', 22),
  et('to', 'făcute de om', 450, 45, '#bfdbfe', 22),
  ...rand([['n1', '🪨', 'piatră'], ['n2', '🐚', 'scoică']], 140, { m: 64 }).map((o, i) => ({ ...o, x: 100 + i * 100 })),
  ...rand([['u1', '🥄', 'lingură'], ['u2', '🪑', 'scaun'], ['u3', '🚲', 'bicicletă']], 140, { m: 64 }).map((o, i) => ({ ...o, x: 360 + i * 90 })),
  et('mt', 'Materiale: lemn, metal, sticlă, hârtie, plastic, lână', 312, 290, '#fde68a', 18),
];
const ROST = rand([['r1', '☂️', 'ne apără de ploaie'], ['r2', '☕', 'ține lichidul'], ['r3', '✂️', 'taie'], ['r4', '💡', 'luminează']], 150, { m: 80 });
const FOLOS = [
  ...rand([['c1', '🍽️', 'hrană'], ['c2', '🧥', 'îmbrăcăminte'], ['c3', '🏠', 'locuință']], 100, { m: 66 }),
  ...rand([['c4', '📚', 'învățare'], ['c5', '🪀', 'joacă'], ['c6', '🩺', 'sănătate'], ['c7', '🚌', 'călătorii']], 260, { m: 66 }),
];
const NEVOI = [
  et('tv', 'NEVOI', 165, 45, '#bbf7d0', 26),
  et('td', 'DORINȚE', 459, 45, '#fde68a', 26),
  ...coloanaCuv([['v1', 'hrană și apă'], ['v2', 'haine și locuință'], ['v3', 'îngrijire medicală'], ['v4', 'școală']], 115, { m: 19, bg: '#f0fdf4' }, 66, 165),
  ...coloanaCuv([['w1', 'încă o jucărie'], ['w2', 'un telefon nou'], ['w3', 'a cincea minge'], ['w4', 'un joc video']], 115, { m: 19, bg: '#fefce8' }, 66, 459),
];
const TEST = [
  et('tq', 'Ce s-ar întâmpla dacă nu l-aș avea?', 312, 50, '#fde68a', 22),
  { k: 'g1', e: '🧥', l: 'haina de iarnă', x: 165, y: 170, m: 90 },
  { k: 'g2', e: '🛹', l: 'al doilea skateboard', x: 459, y: 170, m: 90 },
  et('g1r', 'frig, boală: NEVOIE', 165, 300, '#bbf7d0', 19),
  et('g2r', 'nimic rău: DORINȚĂ', 459, 300, '#fde68a', 19),
];
const INVENTIE = [
  { k: 'rau', e: '🏞️', l: 'demult: rufe spălate la râu', x: 130, y: 150, m: 90 },
  { k: 'sag', w: '➜', m: 50, x: 312, y: 150 },
  { k: 'mas', e: '🫧', l: 'azi: mașina de spălat', x: 494, y: 150, m: 90 },
  et('inv', 'Nevoia îi face pe oameni să inventeze.', 312, 310, '#fde68a', 22),
];
const TABARA = [
  { k: 'geanta', e: '🧳', l: 'trei zile la munte', x: 312, y: 70, m: 80 },
  ...rand([['b1', '💧', 'apă'], ['b2', '🧥', 'haină de ploaie'], ['b3', '🪥', 'periuță'], ['b4', '🎮', 'consolă'], ['b5', '👟', 'a treia pereche']], 230, { m: 60 }),
];
const DRUM = rand([['d1', '🌳', 'pădurarul'], ['d2', '🏭', 'fabrica'], ['d3', '🖨️', 'tipografia'], ['d4', '🚚', 'șoferul'], ['d5', '🏪', 'librăria'], ['d6', '📓', 'la tine']], 170, { m: 56 });
const VII = [
  ...rand([['j1', '🤖', 'robot care vorbește'], ['j2', '🏎️', 'mașinuță cu motor'], ['j3', '🧸', 'ursuleț care râde']], 120, { m: 80 }),
  et('jb', 'Se mișcă cu baterii, dar nu cresc și nu respiră.', 312, 290, '#bfdbfe', 19),
];
const NATURA = [
  ...rand([['p1', '🪨', 'piatra'], ['p2', '🏖️', 'nisipul'], ['p3', '💧', 'apa']], 100, { m: 70 }),
  et('pn', 'din natură, dar fără viață', 312, 175, '#bfdbfe', 20),
  { k: 'brad', e: '🌲', l: 'bradul', x: 312, y: 270, m: 70 },
  et('pb', 'ființă, deși nu se mișcă din loc', 312, 360, '#bbf7d0', 18),
];
const BUCURIE = [
  { k: 'raft', e: '🧸', l: 'jucăria nouă: câteva zile', x: 165, y: 150, m: 90 },
  { k: 'prieteni', e: '🤸', l: 'joaca cu prietenii: mereu', x: 459, y: 150, m: 90 },
  et('bm', 'Mai multe lucruri nu înseamnă mai multă bucurie.', 312, 310, '#fde68a', 19),
];
const BUNICA = [
  { k: 'bunica', e: '👵', l: 'bunica Elenei', x: 200, y: 150, m: 110 },
  { k: 'ochelari', e: '👓', l: 'unde sunt?', x: 424, y: 150, m: 90 },
];
const PLAN = [
  { k: 'bunica', e: '👵', x: 110, y: 150, m: 90 },
  et('i1', 'Nevoia: își pierde ochelarii.', 380, 80, '#fecaca', 19),
  et('i2', 'Rostul: ochelarii stau la gât.', 380, 160, '#bbf7d0', 19),
  et('i3', 'Materialul: lână moale.', 380, 240, '#bfdbfe', 19),
  et('i4', 'Invenția: un șnur pentru ochelari', 312, 330, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre lucruri. Încep cu o cutie în care am adunat câteva obiecte.', s: { obiecte: [{ k: 'cutie', e: '📦', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'În cutie sunt un con de brad, o lingură de lemn, o piatră netedă, niște ochelari și o buburuză care tocmai a ieșit la plimbare. Care nu este un lucru?', s: { obiecte: CUTIE } },
  { c: 'C', poza: 'gandeste', t: 'Buburuza! Ea e vie: se mișcă, mănâncă și crește.' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Buburuza este o ființă. Restul sunt lucruri, adică obiecte fără viață. Azi aflăm ce sunt lucrurile și de ce avem nevoie de ele.', s: { obiecte: cu(CUTIE, 'o5', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată diferența. O ființă se naște, se hrănește, respiră, crește și moare. Un lucru este făcut sau găsit, nu mănâncă, nu respiră și nu crește. În timp, se uzează sau se strică.', s: { obiecte: FIINTE } },
  { c: 'B', poza: 'arata', t: 'Unele lucruri le găsim în natură, ca piatra sau scoica. Cele mai multe sunt făcute de oameni, din materiale: lemn, metal, sticlă, hârtie, plastic sau lână.', s: { obiecte: ORIGINE } },
  { c: 'B', q: { text: 'Care dintre acestea este un lucru făcut de om?', var: ['lingura de lemn', 'conul de brad', 'piatra de râu'], corect: 'lingura de lemn', bine: 'Corect! Lemnul vine din natură, dar lingura a fost cioplită de un om. Deci e un lucru făcut de om.', rau: 'Conul și piatra le găsim așa în natură. Lingura a fost cioplită de un om din lemn: e făcută de om.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare lucru are un rost, adică o întrebuințare. Umbrela ne apără de ploaie, cana ține lichidul, foarfeca taie, lampa luminează. Când știi rostul unui lucru, îl folosești corect.', s: { obiecte: ROST } },
  { c: 'B', poza: 'arata', t: 'Lucrurile ne ajută în tot ce facem. Unele ne hrănesc, ne îmbracă sau ne adăpostesc. Altele ne ajută să învățăm, să ne jucăm, să ne îngrijim sănătatea sau să călătorim.', s: { obiecte: FOLOS } },
  { c: 'B', q: { text: 'La ce ne folosește un termometru?', var: ['la îngrijirea sănătății', 'la joacă', 'la călătorii'], corect: 'la îngrijirea sănătății', bine: 'Bravo! Cu termometrul aflăm dacă avem febră. E un lucru pentru sănătate.', rau: 'Termometrul ne arată dacă avem febră. Rostul lui este îngrijirea sănătății.' }, s: { obiecte: cu(FOLOS, 'c6', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Avem nevoie de lucruri pentru că avem nevoi. Nevoile sunt ce ne trebuie ca să trăim sănătoși: hrană, apă, haine, o locuință, îngrijire când suntem bolnavi și școală. Dorințele sunt plăcute, dar putem trăi bine și fără ele.', s: { obiecte: NEVOI } },
  { c: 'C', poza: 'gandeste', t: 'Și cum îmi dau seama dacă un lucru e nevoie sau dorință?' },
  { c: 'B', poza: 'arata', t: 'Pune-ți întrebarea: Ce s-ar întâmpla dacă nu l-aș avea? Fără haină de iarnă ți-ar fi frig și te-ai îmbolnăvi: e o nevoie. Fără al doilea skateboard viața merge mai departe la fel: e o dorință.', s: { obiecte: TEST } },
  { c: 'B', q: { text: 'Pentru un copil care nu vede bine, ochelarii sunt...', var: ['o nevoie', 'o dorință'], corect: 'o nevoie', bine: 'Exact! Fără ochelari nu poate citi de pe tablă. Sunt o nevoie, pentru sănătate și pentru școală.', rau: 'Întreabă-te ce s-ar întâmpla fără ei: copilul n-ar putea citi de pe tablă. Ochelarii sunt o nevoie.' } },
  { c: 'B', poza: 'arata', t: 'Multe lucruri au fost inventate chiar pentru nevoile oamenilor. Demult, rufele se spălau de mână, la râu. Apoi s-a inventat mașina de spălat. Nevoia îi face pe oameni să inventeze.', s: { obiecte: INVENTIE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm. Matei pleacă trei zile în tabără la munte. Pe lista lui sunt apă, o haină de ploaie, periuța de dinți, consola de jocuri și a treia pereche de adidași.', s: { obiecte: TABARA } },
  { c: 'C', poza: 'gandeste', t: 'Nevoile sunt apa, haina de ploaie, periuța și consola. Fără consolă m-aș plictisi!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Apa, haina și periuța sunt nevoi. Consola e o dorință: în tabără te joci afară cu ceilalți și nu ți se întâmplă nimic rău fără ea. Iar a treia pereche de adidași e tot o dorință.', s: { obiecte: cu(TABARA, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Geanta lui Matei e prea plină. Ce scoate întâi?', var: ['a treia pereche de adidași', 'haina de ploaie', 'periuța de dinți'], corect: 'a treia pereche de adidași', bine: 'Bravo! Când nu încap toate, păstrăm întâi nevoile. Dorințele vin după.', rau: 'Haina de ploaie și periuța sunt nevoi. Scoatem întâi o dorință: a treia pereche de adidași.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare lucru are și o poveste. Urmărim drumul caietului tău. Pădurarul a îngrijit copacul, la fabrică lemnul s-a făcut hârtie, la tipografie s-au tras liniile, șoferul l-a dus la librărie, iar de acolo a ajuns la tine.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Unde s-au tras liniile din caietul tău?', var: ['la tipografie', 'în pădure', 'la librărie'], corect: 'la tipografie', bine: 'Corect! Vezi câți oameni au muncit pentru un caiet? De aceea un caiet aruncat după două pagini risipește munca lor.', rau: 'În pădure a crescut copacul, la librărie s-a vândut caietul. Liniile s-au tras la tipografie.' }, s: { obiecte: cu(DRUM, 'd3', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: lucrurile care par vii. Robotul care vorbește sau mașinuța care merge singură se mișcă doar cu baterii sau cu motor. Nu cresc, nu se hrănesc, nu respiră: sunt tot lucruri.', s: { obiecte: VII } },
  { c: 'B', q: { text: 'Un robot care vorbește și se plimbă prin casă este...', var: ['un lucru', 'o ființă'], corect: 'un lucru', bine: 'Corect! Robotul nu crește și nu respiră. Se mișcă doar pentru că așa l-au construit oamenii.', rau: 'Robotul se mișcă cu baterii, dar nu se naște, nu crește și nu respiră. Este un lucru.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: tot ce vine din natură e viu? Nu! Piatra, nisipul și apa vin din natură, dar nu sunt ființe. Iar bradul este o ființă, chiar dacă nu se mișcă din loc.', s: { obiecte: NATURA } },
  { c: 'B', q: { text: 'Care dintre acestea este o ființă?', var: ['ghiocelul', 'nisipul', 'piatra'], corect: 'ghiocelul', bine: 'Bravo! Ghiocelul răsare, crește, se hrănește și respiră. Plantele sunt ființe.', rau: 'Nisipul și piatra vin din natură, dar nu cresc. Ghiocelul crește și respiră: e o ființă.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă am cât mai multe jucării, am și mai multă bucurie?' },
  { c: 'B', poza: 'arata', t: 'Asta e a treia capcană. O jucărie nouă te bucură câteva zile, apoi stă pe raft. Bucuria cea mai lungă vine din joaca cu prietenii, din plimbări și din ce faci cu mâinile tale.', s: { obiecte: BUCURIE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm, ca niște inventatori. Pornim de la o nevoie: bunica Elenei își caută mereu ochelarii prin casă. Ce lucru ai inventa pentru ea?', s: { obiecte: BUNICA } },
  { c: 'C', poza: 'bucuros', t: 'Un șnur moale, prins de ochelari, ca să-i poarte la gât! L-aș face din lână.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai pornit de la o nevoie, i-ai găsit un rost și ai ales un material. Exact așa s-au născut multe lucruri din jurul nostru.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Când inventezi un lucru, de unde pornești?', var: ['de la o nevoie', 'de la o culoare', 'de la un preț'], corect: 'de la o nevoie', bine: 'Corect! Un lucru bun răspunde unei nevoi. Culoarea și prețul vin abia la urmă.', rau: 'Culoarea și prețul nu spun la ce folosește lucrul. Pornești de la o nevoie.' }, s: { obiecte: cu(PLAN, 'i1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și un ultim gând: în fiecare lucru e munca cuiva. Când un lucru se strică, întâi încercăm să-l reparăm sau să-l folosim la altceva. Așa respectăm munca celor care l-au făcut.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt lucrurile și de ce avem nevoie de ele.', s: { obiecte: [], card: { titlu: '⭐ Lucrurile', randuri: ['Lucrurile sunt obiecte fără viață: nu cresc, nu respiră.', 'Unele vin din natură, cele mai multe sunt făcute de om din materiale.', 'Fiecare lucru are un rost.', 'Nevoile sunt necesare, dorințele doar ne fac plăcere.', 'În fiecare lucru este munca multor oameni.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Lucrurile sunt obiecte fără viață. Nevoile ne țin sănătoși, dorințele ne fac plăcere.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care dintre acestea este un lucru?', null, 'cana', ['iepurele', 'stejarul'], 'Iepurele și stejarul cresc și respiră. Cana este un lucru.'),
    b('Din ce material este făcută o fereastră?', null, 'din sticlă', ['din lână', 'din hârtie'], 'Fereastra are geam de sticlă, ca să treacă lumina.'),
    b('Ce rost are o umbrelă?', null, 'ne apără de ploaie', ['ne hrănește', 'ne încălzește apa'], 'Rostul unui lucru este întrebuințarea lui.'),
    // mediu
    e('Un medicament pentru un copil bolnav este...', null, 'o nevoie', ['o dorință'], 'Îngrijirea când suntem bolnavi este o nevoie.'),
    e('Ce întrebare te ajută să deosebești o nevoie de o dorință?', null, 'ce s-ar întâmpla fără el', ['ce culoare are', 'cât de nou e'], 'Dacă fără un lucru ți-ar fi rău, e o nevoie.'),
    e('O mașinuță cu telecomandă merge prin cameră. Este o ființă?', null, 'nu, e un lucru', ['da, se mișcă', 'da, face zgomot'], 'Se mișcă datorită bateriilor, dar nu crește și nu respiră.'),
    // de gândire
    e('Pentru ce nevoie s-a inventat frigiderul?', null, 'să păstrăm hrana', ['să ne jucăm', 'să călătorim'], 'Multe lucruri au fost inventate pentru o nevoie a oamenilor.'),
    e('Rareș a primit a zecea mașinuță, dar se joacă tot cu cea veche, cu frații lui. Ce arată asta?', null, 'bucuria nu vine din cantitate', ['are prea puține jucării', 'mașinuțele noi sunt urâte'], 'Mai multe lucruri nu înseamnă mai multă bucurie.'),
  ];
}
