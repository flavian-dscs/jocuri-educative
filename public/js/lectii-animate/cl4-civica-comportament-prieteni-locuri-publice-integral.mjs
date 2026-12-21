// Educație civică, clasa a IV-a (varianta Integrală): Cum ne comportăm cu prietenii și în locuri publice — toată lecția
// de la școală, spusă concis. Ce știm deja: comportamentul, normele morale și de politețe, cuvintele politeței. Prietenia
// și grupul de prieteni (încredere, sprijin, sinceritate, respect; „Prietenul adevărat la nevoie se cunoaște”). Cum ne
// purtăm cu prietenii (ascultăm, împărțim, ne ținem de cuvânt, păstrăm secretele, dar nu pe cele care ascund un pericol,
// ne cerem iertare, îl primim pe cel nou). Presiunea grupului și refuzul („Nu, asta nu fac.”). Locurile publice: ce sunt,
// de ce au reguli, regulile comune, semnele, bunurile publice și vandalismul. Reguli loc cu loc: transportul public
// (cedăm locul), teatrul și cinematograful, muzeul, magazinul, spitalul, biblioteca, strada. Capcane: „aici nu mă
// cunoaște nimeni”, „dacă face prietenul meu, fac și eu”, „prietenul meu e doar al meu”; aplicăm: excursia la muzeu.
// Întâmplare originală: „Ziua lui Rareș”. Varianta De bază: cl4-civica-comportament-prieteni-locuri-publice. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportament-prieteni-locuri-publice-integral', baza: 'cl4-civica-comportament-prieteni-locuri-publice', titlu: 'Cum ne comportăm cu prietenii și în locuri publice', icon: '🎭', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportament-prieteni-locuri-publice'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Prietenia', 'Cum ne purtăm cu prietenii', 'Presiunea grupului', 'Locurile publice', 'Reguli, loc cu loc', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim
const START = [ob('pr', '👫', 'prietenii', 200, 150, 120), ob('oras', '🏙️', 'locurile publice', 430, 150, 120)];
const ZIUA = [ob('r', '🎂', 'ziua lui Rareș', 100, 150, 90), ob('p', '👫', 'Cezar, Ioana, Tudora', 260, 150, 90), ob('t', '🎭', 'teatrul de păpuși', 440, 100, 70), ob('pa', '🎠', 'apoi, caruselul', 440, 250, 60)];

// Ce știm deja
const POLITETE = [ob('o1', '👋', 'Bună ziua!', 110, 140, 76), ob('o2', '🙏', 'Te rog!', 260, 140, 76), ob('o3', '💐', 'Mulțumesc!', 390, 140, 76), ob('o4', '😔', 'Scuze!', 524, 140, 76), et('o5', 'Politețea: respect față de toți.', 312, 290, '#fde68a', 22)];

// Prietenia
const GRUP = [ob('g1', '👫👫', 'grupul de prieteni', 312, 110, 110), et('g2', 'ne plac aceleași lucruri', 312, 230, '#fffbea', 21), et('g3', 'ne alegem după purtare, nu după haine', 312, 290, '#bbf7d0', 20)];
const PRIETENIE = [ob('i', '🤝', 'încredere', 90, 130, 75), ob('s', '💪', 'sprijin', 240, 130, 75), ob('si', '🗣️', 'sinceritate', 390, 130, 75), ob('r', '💛', 'respect', 540, 130, 75), et('n', 'Prietenia se construiește prin fapte.', 312, 285, '#fde68a', 21)];
const PROVERB = [et('p', 'Prietenul adevărat la nevoie se cunoaște.', 312, 130, '#fde68a', 22), ob('p2', '🫂', '', 312, 250, 80)];

// Cum ne purtăm cu prietenii
const CUM = [
  et('c1', '👂 ascult și împart', 312, 45, '#dcfce7', 21), et('c2', '🤞 mă țin de cuvânt', 312, 105, '#dcfce7', 21),
  et('c3', '🤐 păstrez secretele care nu fac rău', 312, 165, '#dcfce7', 21), et('c4', '🙏 îmi cer iertare când greșesc', 312, 225, '#dcfce7', 21),
  et('c5', '🙋 îl primesc pe cel nou', 312, 285, '#dcfce7', 21),
];
const SECRET = [et('s1', 'Secret frumos: îl păstrez.', 312, 100, '#bbf7d0', 24), et('s2', 'Secret care ascunde un pericol:', 312, 190, '#fecaca', 22), et('s3', 'îl spun unui adult de încredere.', 312, 240, '#fecaca', 22)];

// Presiunea grupului
const PRESIUNE = [ob('grup', '👥', 'Hai, toți facem așa!', 200, 140, 100), ob('eu', '🧒', 'eu', 430, 140, 90), et('nu', 'Nu, asta nu fac.', 312, 290, '#bfdbfe', 28)];

// Locurile publice
const PUBLICE = [
  ob('l1', '🛣️', 'strada', 110, 90, 60), ob('l2', '🌳', 'parcul', 312, 90, 60), ob('l3', '🚌', 'autobuzul', 514, 90, 60),
  ob('l4', '🎭', 'teatrul', 110, 230, 60), ob('l5', '🏛️', 'muzeul', 312, 230, 60), ob('l6', '🏥', 'spitalul', 514, 230, 60),
];
const DEF_PUBLIC = [et('d1', 'LOC PUBLIC: un loc folosit de toți', 312, 90, '#fde68a', 24), et('d2', 'Libertatea mea se termină', 312, 190, '#bbf7d0', 22), et('d3', 'unde începe libertatea celuilalt.', 312, 240, '#bbf7d0', 22)];
const REGULI = [
  et('r1', '👋 politețe: salut, te rog, mulțumesc', 312, 45, '#dcfce7', 20), et('r2', '🤫 liniște unde e nevoie', 312, 105, '#dcfce7', 20),
  et('r3', '🚶 aștept la rând', 312, 165, '#dcfce7', 20), et('r4', '🗑️ curățenie: gunoiul la coș', 312, 225, '#dcfce7', 20),
  et('r5', '🪧 respect semnele și bunurile tuturor', 312, 285, '#dcfce7', 20),
];
const SEMNE = [ob('s1', '🤫', 'liniște', 90, 150, 75), ob('s2', '🚫', 'nu atingeți', 240, 150, 75), ob('s3', '🔕', 'fără sonor', 390, 150, 75), ob('s4', '🚷', 'accesul interzis', 540, 150, 75), et('s5', 'Semnele vorbesc pentru toți.', 312, 290, '#fde68a', 22)];
const BUNURI = [ob('b1', '🪑', 'băncile din parc', 110, 130, 80), ob('b2', '🛝', 'leagănele', 312, 130, 80), ob('b3', '🚏', 'stațiile', 514, 130, 80), et('b4', 'VANDALISM: stricarea bunurilor tuturor', 312, 280, '#fecaca', 20)];

// Reguli, loc cu loc
const TRANSPORT = [ob('t1', '🚌', 'urc după ce coboară ceilalți', 110, 130, 80), ob('t2', '🤚', 'mă țin de bară', 312, 130, 80), ob('t3', '💺', 'cedez locul', 514, 130, 80), et('t4', 'bătrâni, femei însărcinate,', 312, 260, '#fffbea', 20), et('t5', 'persoane cu dizabilități', 312, 305, '#fffbea', 20)];
const SPECTACOL = [et('a1', '🎭 TEATRU, CINEMA', 160, 50, '#bbf7d0', 20), et('a2', '🏛️ MUZEU', 464, 50, '#bbf7d0', 20),
  et('b1', 'ajung la timp', 160, 130, '#dcfce7', 18), et('b2', 'telefonul fără sonor', 160, 190, '#dcfce7', 18), et('b3', 'aplaud la final', 160, 250, '#dcfce7', 18),
  et('c1', 'privesc, nu ating', 464, 130, '#dcfce7', 18), et('c2', 'ascult ghidul', 464, 190, '#dcfce7', 18), et('c3', 'rămân cu grupul', 464, 250, '#dcfce7', 18)];
const ALTELE = [ob('m1', '🛒', 'magazin: rândul, salutul', 110, 130, 80), ob('m2', '🏥', 'spital: vorbesc încet', 312, 130, 80), ob('m3', '🚸', 'stradă: trecerea de pietoni', 514, 130, 80), et('m4', 'bibliotecă: liniște, cărțile la timp', 312, 285, '#fffbea', 20)];

// Capcane și Aplicăm
const EXCURSIE = [
  et('e1', '🚌 În autocar: stau la locul meu.', 312, 50, '#fffbea', 20), et('e2', '🏛️ În muzeu: privesc, nu ating.', 312, 110, '#fffbea', 20),
  et('e3', '👂 Ascult ghidul până la capăt.', 312, 170, '#fffbea', 20), et('e4', '👫 Rămân lângă grupul meu.', 312, 230, '#fffbea', 20),
  et('e5', '🗑️ Las fiecare loc curat.', 312, 290, '#fffbea', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre cum ne purtăm cu prietenii și în locurile publice, acolo unde suntem împreună cu mulți oameni pe care nu-i cunoaștem.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Rareș își serbează ziua cu trei prieteni: Cezar, Ioana și Tudora, care e nouă în grup. Tatăl lui îi duce la teatrul de păpuși, apoi în parc, la carusel.', s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'La teatru, Cezar vorbește tare și râde de rochia Tudorei. La carusel, coada e lungă. Cezar zice: Hai să trecem pe sub bandă, în față! Toți facem așa!', s: { obiecte: cu(ZIUA, 'p', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Cezar e prietenul lor. Dacă nu-l ascultă, se supără. Ce ar trebui să facă ceilalți?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Aflăm pe parcurs. Întâi, ce știi deja. Acasă și la școală ne purtăm după normele morale și după cele de politețe. Azi ieșim din casă și din școală: mergem printre prieteni și printre oameni pe care nu-i cunoaștem. Normele rămân aceleași.', s: { obiecte: POLITETE } },
  { c: 'B', q: { text: 'Care sunt cuvinte ale politeței?', var: ['te rog, mulțumesc, scuze', 'gata, ajunge, pleacă', 'repede, mai repede'], corect: 'te rog, mulțumesc, scuze', bine: 'Corect! Le folosim cu prietenii, dar și cu oamenii pe care nu-i cunoaștem.', rau: 'Celelalte cuvinte sună a poruncă sau a grabă. Cuvintele politeței sunt: te rog, mulțumesc, scuze.' }, s: { obiecte: POLITETE } },

  // Prietenia
  { cap: 2, c: 'B', poza: 'arata', t: 'Grupul de prieteni este format din copii care se plac, cărora le plac aceleași lucruri și care își petrec timpul împreună. Prietenii nu se aleg după haine sau jucării, ci după felul în care se poartă.', s: { obiecte: GRUP } },
  { c: 'B', poza: 'arata', t: 'Prietenia se sprijină pe încredere, sprijin, sinceritate și respect. Nu se cumpără și nu se poruncește. Se construiește în timp, prin fapte.', s: { obiecte: PRIETENIE } },
  { c: 'B', q: { text: 'Pe ce se sprijină prietenia?', var: ['pe încredere și respect', 'pe cadouri scumpe', 'pe porunci'], corect: 'pe încredere și respect', bine: 'Corect! Prietenia nu se cumpără și nu se poruncește.', rau: 'Cadourile și poruncile nu fac o prietenie. Ea se sprijină pe încredere și respect.' }, s: { obiecte: PRIETENIE } },
  { c: 'B', poza: 'arata', t: 'Un proverb spune: Prietenul adevărat la nevoie se cunoaște. Adică vezi cine îți e prieten cu adevărat atunci când îți e greu: el rămâne lângă tine.', s: { obiecte: PROVERB } },
  { c: 'B', q: { text: 'Ce înseamnă: Prietenul adevărat la nevoie se cunoaște?', var: ['prietenul adevărat te ajută când îți e greu', 'prietenul e cel care îți dă cadouri', 'prietenul vine doar la petreceri'], corect: 'prietenul adevărat te ajută când îți e greu', bine: 'Bravo! La greu se vede cine îți e prieten cu adevărat.', rau: 'Proverbul nu e despre cadouri sau petreceri. Prietenul adevărat rămâne lângă tine când îți e greu.' }, s: { obiecte: PROVERB } },

  // Cum ne purtăm cu prietenii
  { cap: 3, c: 'B', poza: 'arata', t: 'Cu prietenii ascultăm și împărțim. Ne ținem de cuvânt. Ne cerem iertare când greșim. Și îl primim cu drag pe cel nou în grup, cum e Tudora.', s: { obiecte: CUM } },
  { c: 'B', q: { text: 'Tudora e nouă în grup și stă deoparte. Ce face un grup de prieteni buni?', var: ['o cheamă lângă ei', 'o lasă deoparte', 'râde de ea'], corect: 'o cheamă lângă ei', bine: 'Corect! Un grup bun de prieteni îl primește pe cel nou.', rau: 'Dacă o lași deoparte sau râzi de ea, se simte singură. Grupul bun o cheamă lângă el.' }, s: { obiecte: cu(CUM, 'c5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prietenii își spun și secrete. Un secret frumos, ca o surpriză pentru cineva, îl păstrăm. Dar dacă un secret ascunde un pericol, de exemplu cineva e amenințat sau rănit, îl spunem unui adult de încredere.', s: { obiecte: SECRET } },
  { c: 'B', q: { text: 'Prietenul îți spune în secret că un copil mai mare îl amenință în fiecare zi. Ce faci?', var: ['spun unui adult de încredere', 'tac, am promis', 'spun tuturor colegilor'], corect: 'spun unui adult de încredere', bine: 'Corect! Un secret care ascunde un pericol nu se păstrează. Așa îți ajuți cu adevărat prietenul.', rau: 'Tăcerea îl lasă singur cu pericolul, iar vorba răspândită la toți nu-l ajută. Spui unui adult de încredere.' }, s: { obiecte: cu(SECRET, ['s2', 's3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și între prieteni apar neînțelegeri. O ceartă nu înseamnă sfârșitul prieteniei. Vorbim, ne ascultăm și ne cerem iertare. Un prieten adevărat iartă.' },

  // Presiunea grupului
  { cap: 4, c: 'B', poza: 'arata', t: 'Uneori simți că trebuie să faci ce fac ceilalți, ca să fii primit în grup. Asta se numește presiunea grupului. Când Cezar a spus Toți facem așa, voia tocmai să-i convingă pe ceilalți.', s: { obiecte: PRESIUNE } },
  { c: 'B', poza: 'arata', t: 'Acum, răspunsul la întrebarea ta. Ioana a spus: Nu, asta nu fac. E rândul celor care așteaptă. Rareș a fost de acord, iar Cezar a rămas cu ei la coadă. Un prieten adevărat nu te pune să faci ceva nedrept.', s: { obiecte: cu(PRESIUNE, 'nu', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este presiunea grupului?', var: ['simți că trebuie să faci ce fac alții', 'un joc cu mingea', 'o regulă a școlii'], corect: 'simți că trebuie să faci ce fac alții', bine: 'Corect! Poți să-i spui nu, mai ales când grupul vrea să facă ceva greșit.', rau: 'Presiunea grupului este când simți că trebuie să faci ce fac alții, ca să fii primit. Îi poți spune nu.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci Ioana a fost o prietenă bună pentru Cezar tocmai când i-a spus nu. L-a oprit să facă o nedreptate.' },
  { c: 'B', q: { text: 'Prietenul tău râde de un copil. Ce faci?', var: ['nu râd și îi spun să se oprească', 'râd și eu', 'filmez ca să râdă și alții'], corect: 'nu râd și îi spun să se oprească', bine: 'Corect! Tu alegi ce faci, nu grupul. Și poate și prietenul tău se oprește.', rau: 'Dacă râzi sau filmezi, faci și tu același rău. Nu râzi și îi spui să se oprească.' } },

  // Locurile publice
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, locurile publice. Sunt locuri folosite de toți: strada, parcul, mijloacele de transport, teatrul, muzeul, spitalul, magazinul, biblioteca.', s: { obiecte: PUBLICE } },
  { c: 'B', poza: 'arata', t: 'De ce au reguli? Pentru că acolo suntem mulți, iar fiecare are dreptul să fie în siguranță, să se odihnească sau să se bucure de spectacol. Libertatea mea se termină unde începe libertatea celuilalt.', s: { obiecte: DEF_PUBLIC } },
  { c: 'B', poza: 'arata', t: 'Regulile din locurile publice se aseamănă: suntem politicoși, păstrăm liniștea unde e nevoie, așteptăm la rând, aruncăm gunoiul la coș, respectăm semnele și bunurile tuturor.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Multe reguli sunt arătate prin semne: păstrați liniștea, nu atingeți, telefonul fără sonor, accesul interzis. Semnele vorbesc pentru toți, chiar și pentru cei care nu știu limba noastră.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'În muzeu vezi semnul 🚫 lângă vitrine. Ce înseamnă?', var: ['nu atingeți', 'aici se mănâncă', 'aici se aleargă'], corect: 'nu atingeți', bine: 'Corect! Exponatele sunt fragile și trebuie păstrate pentru cei care vin după noi.', rau: 'Semnul acesta arată ceva interzis. Lângă vitrine înseamnă: nu atingeți.' }, s: { obiecte: cu(SEMNE, 's2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Băncile din parc, leagănele, stațiile sunt bunuri publice: ale tuturor. Cine le strică sau scrie pe ziduri face o faptă urâtă, numită vandalism, și le ia altora bucuria de a le folosi.', s: { obiecte: BUNURI } },
  { c: 'B', q: { text: 'Ce este vandalismul?', var: ['stricarea bunurilor tuturor', 'un joc în parc', 'o regulă a muzeului'], corect: 'stricarea bunurilor tuturor', bine: 'Corect! Cine strică bunurile publice le strică pentru toți.', rau: 'Vandalismul nu e un joc. Înseamnă să strici bunurile care sunt ale tuturor.' }, s: { obiecte: cu(BUNURI, 'b4', { lumina: true }) } },

  // Reguli, loc cu loc
  { cap: 6, c: 'B', poza: 'arata', t: 'În autobuz, în tramvai sau la metrou, urcăm după ce coboară ceilalți și ne ținem de bară. Vorbim încet. Și cedăm locul unui bătrân, unei femei însărcinate sau unei persoane cu dizabilități.', s: { obiecte: TRANSPORT } },
  { c: 'B', q: { text: 'În autobuz urcă o bunică și nu mai are loc. Ce faci?', var: ['îi cedez locul meu', 'mă prefac că nu o văd', 'îmi pun ghiozdanul pe scaunul liber'], corect: 'îi cedez locul meu', bine: 'Bravo! Bunicii îi este mai greu să stea în picioare când autobuzul merge.', rau: 'Prefăcătoria și ghiozdanul pe scaun arată lipsă de respect. Îi cedezi locul.' }, s: { obiecte: cu(TRANSPORT, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La teatru și la cinema ajungem la timp, punem telefonul fără sonor, nu vorbim în timpul spectacolului și aplaudăm la final. La muzeu privim fără să atingem, ascultăm ghidul și rămânem cu grupul.', s: { obiecte: SPECTACOL } },
  { c: 'B', poza: 'arata', t: 'La magazin salutăm și așteptăm la rând. La spital și la bibliotecă vorbim încet. Pe stradă mergem pe trotuar și traversăm doar pe trecerea de pietoni.', s: { obiecte: ALTELE } },
  { c: 'B', q: { text: 'La teatru, spectacolul a început. Ce faci?', var: ['păstrez liniștea și urmăresc', 'vorbesc la telefon', 'foșnesc punga de biscuiți'], corect: 'păstrez liniștea și urmăresc', bine: 'Corect! Așa se bucură toți de spectacol, iar actorii se pot concentra.', rau: 'Telefonul și foșnetul îi deranjează pe ceilalți și pe actori. Păstrezi liniștea.' }, s: { obiecte: cu(SPECTACOL, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'O vizitezi pe bunica la spital. Cum te porți?', var: ['vorbesc încet', 'mă joc cu mingea pe hol', 'pornesc muzica tare'], corect: 'vorbesc încet', bine: 'Bravo! La spital, oamenii bolnavi au nevoie de liniște ca să se odihnească.', rau: 'La spital sunt oameni bolnavi care au nevoie de odihnă. Vorbești încet.' }, s: { obiecte: cu(ALTELE, 'm2', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: Aici nu mă cunoaște nimeni, deci pot face ce vreau. Dar oamenii din jur sunt la fel de importanți, chiar dacă nu-i cunoști. Purtarea frumoasă nu e doar pentru cei cunoscuți.', s: { obiecte: [et('n1', 'Aici nu mă cunoaște nimeni!', 312, 110, '#fee2e2', 26), et('n2', 'Toți oamenii contează.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Dacă face prietenul meu, fac și eu. Când Cezar a râs de rochia Tudorei, ceilalți puteau să râdă și ei, ca să nu iasă din grup. Dar o faptă urâtă rămâne urâtă, oricine ar face-o.', s: { obiecte: [et('n3', 'Dacă face el, fac și eu.', 312, 110, '#fee2e2', 26), et('n4', 'Eu aleg ce fac.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Prietenul meu e doar al meu. Unii copii se supără dacă prietenul lor se joacă și cu altcineva. Dar prietenia nu e o cușcă. Poți avea mai mulți prieteni, iar el, la fel.', s: { obiecte: [ob('c', '🔒', 'doar al meu?', 200, 150, 90), ob('l', '👫👫', 'mai mulți prieteni', 430, 150, 90)] } },
  { c: 'B', q: { text: 'Prietena ta cea mai bună se joacă azi cu o colegă nouă. Ce faci?', var: ['mă alătur și eu jocului', 'mă supăr și nu mai vorbesc cu ea', 'îi cer să aleagă între noi'], corect: 'mă alătur și eu jocului', bine: 'Bravo! Prietenia nu se micșorează când mai vine cineva. Poate câștigi și tu o prietenă.', rau: 'Supărarea și alegerea forțată strică prietenia. Te alături jocului, iar prietenia rămâne.' } },
  { c: 'B', q: { text: 'Ești în vacanță, într-un oraș unde nu te cunoaște nimeni. Cum te porți?', var: ['la fel de frumos ca acasă', 'cum vreau eu', 'mai urât, oricum plec'], corect: 'la fel de frumos ca acasă', bine: 'Corect! Toți oamenii contează, chiar dacă nu-i cunoști.', rau: 'Purtarea frumoasă nu depinde de cine ne cunoaște. Te porți la fel de frumos ca acasă.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, un plan pentru o excursie a clasei la muzeu. Scrieți împreună regulile, ca să fie bine pentru toți: în autocar, în muzeu și pe drum.', s: { obiecte: EXCURSIE } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș mai adăuga: îi mulțumim ghidului la sfârșit. Și șoferului de autocar!' },
  { c: 'B', q: { text: 'În muzeu te-ai pierdut de grup. Ce faci?', var: ['rămân pe loc și cer ajutorul unui angajat', 'plec singur acasă', 'ies afară să caut grupul'], corect: 'rămân pe loc și cer ajutorul unui angajat', bine: 'Corect! Angajații muzeului te pot ajuta să-ți găsești grupul. Nu pleci singur.', rau: 'Să pleci singur e periculos. Rămâi pe loc și ceri ajutorul unui angajat al muzeului.' }, s: { obiecte: cu(EXCURSIE, 'e4', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Și ziua lui Rareș? La sfârșit, Cezar i-a spus Tudorei: Îmi pare rău pentru ce am zis la teatru. Rochia ta e frumoasă. Iar Tudora a devenit și ea o prietenă a grupului.', s: { obiecte: [ob('gr', '👫👫', 'prietenii', 312, 150, 120), ob('t', '🎂', '', 312, 290, 60)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre purtarea cu prietenii și în locurile publice.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Prietenia: încredere, sprijin, sinceritate, respect.', 'Ascult, împart, mă țin de cuvânt, îl primesc pe cel nou.', 'Un secret care ascunde un pericol îl spun unui adult.', 'La presiunea grupului pot spune: Nu, asta nu fac.', 'Loc public: folosit de toți. Politețe, liniște, rând, curățenie.', 'Respect semnele și bunurile publice. Cedez locul.', 'Toți oamenii contează, chiar dacă nu-i cunosc.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['loc public: loc folosit de toți oamenii', 'presiunea grupului: simți că trebuie să faci ce fac alții', 'sinceritate: spui adevărul', 'bunuri publice: lucruri care sunt ale tuturor', 'vandalism: stricarea bunurilor tuturor'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Prietenia se sprijină pe încredere, sprijin, sinceritate și respect; se construiește în timp, prin fapte.',
    'Cu prietenii ascultăm, împărțim, ne ținem de cuvânt, ne cerem iertare și îl primim pe cel nou.',
    'Un secret care ascunde un pericol nu se păstrează: îl spunem unui adult de încredere.',
    'Presiunea grupului: simți că trebuie să faci ce fac alții. Poți spune: „Nu, asta nu fac.”',
    'Locurile publice sunt folosite de toți: strada, parcul, transportul, teatrul, muzeul, spitalul, magazinul.',
    'Acolo suntem politicoși, păstrăm liniștea, așteptăm la rând, păstrăm curățenia, respectăm semnele și bunurile publice.',
    'În mijloacele de transport cedăm locul bătrânilor, femeilor însărcinate și persoanelor cu dizabilități.',
    'Ne purtăm frumos și cu oamenii pe care nu-i cunoaștem.',
  ],
  cuvinte: [
    { cuvant: 'loc public', sens: 'loc folosit de toți oamenii' },
    { cuvant: 'presiunea grupului', sens: 'când simți că trebuie să faci ce fac ceilalți, ca să fii primit' },
    { cuvant: 'sinceritate', sens: 'obiceiul de a spune adevărul' },
    { cuvant: 'bunuri publice', sens: 'lucruri care sunt ale tuturor (bănci, leagăne, stații)' },
    { cuvant: 'vandalism', sens: 'stricarea bunurilor care sunt ale tuturor' },
  ],
  intrebari: [
    { q: 'Pe ce se sprijină prietenia?', r: 'Pe încredere, sprijin, sinceritate și respect.' },
    { q: 'Ce faci când grupul te îndeamnă la ceva greșit?', r: 'Spun „Nu, asta nu fac.” Un prieten adevărat nu te pune să faci rău.' },
    { q: 'Numește trei reguli din locurile publice.', r: 'Aștept la rând, păstrez liniștea unde e nevoie, arunc gunoiul la coș (sau: cedez locul, respect semnele).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cu prietenii și în locurile publice ne purtăm așa încât să fie bine pentru toți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce înseamnă un loc public?', null, 'un loc folosit de toți', ['camera mea', 'un loc secret'], 'Strada, parcul, muzeul sunt locuri publice.'),
    e('Pe ce se sprijină prietenia?', null, 'pe încredere', ['pe cadouri scumpe', 'pe porunci'], 'Prietenia se construiește prin fapte.'),
    e('La spital:', null, 'vorbim încet', ['strigăm', 'ne jucăm cu mingea'], 'Oamenii bolnavi au nevoie de liniște.'),
    e('Unde traversăm strada?', null, 'pe trecerea de pietoni', ['oriunde', 'printre mașini'], 'Trecerea de pietoni e locul sigur pentru traversare.'),
    // mediu
    e('Simți că trebuie să faci ce fac ceilalți ca să fii primit. Aceasta este:', null, 'presiunea grupului', ['prietenia', 'politețea'], 'La presiunea grupului poți spune nu.'),
    e('Semnul 🔕 înseamnă:', null, 'telefonul fără sonor', ['telefonul tare', 'aici se cântă'], 'Semnele arată regulile pentru toți.'),
    e('În autobuz urcă un bătrân. Ce faci?', null, 'îi cedez locul', ['mă fac că dorm', 'pun ghiozdanul pe scaun'], 'Cedăm locul bătrânilor, femeilor însărcinate și persoanelor cu dizabilități.'),
    e('Stricarea băncilor din parc se numește:', null, 'vandalism', ['voluntariat', 'politețe'], 'Bunurile publice sunt ale tuturor.'),
    e('Continuă proverbul: Prietenul adevărat la nevoie...', null, 'se cunoaște', ['se ascunde', 'se supără'], 'Prietenul adevărat rămâne lângă tine când îți e greu.'),
    e('La teatru aplaudăm:', null, 'la final', ['în mijlocul unei replici', 'deloc'], 'Aplauzele de la final le mulțumesc actorilor.'),
    // de gândire
    e('Un prieten îți spune în secret că e amenințat. Ce faci?', null, 'spun unui adult de încredere', ['păstrez secretul', 'râd'], 'Un secret care ascunde un pericol se spune unui adult.'),
    e('Un prieten copiază mereu tema ta. Cum îi spui adevărul cu blândețe?', null, 'Hai s-o facem împreună!', ['Ești leneș!', 'Nu mai ești prietenul meu!'], 'Adevărul spus cu blândețe ajută și păstrează prietenia.'),
    e('Într-un oraș străin nu te cunoaște nimeni. Cum te porți?', null, 'la fel de frumos', ['cum vreau eu', 'mai urât'], 'Toți oamenii contează, chiar dacă nu-i cunoști.'),
    e('Prietenul tău se joacă și cu alți copii. E bine?', null, 'da, putem avea mai mulți prieteni', ['nu, e doar al meu'], 'Prietenia nu e o cușcă.'),
  ];
}
