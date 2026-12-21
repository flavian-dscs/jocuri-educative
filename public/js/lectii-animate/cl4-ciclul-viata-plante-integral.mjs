// Științe ale naturii, clasa a IV-a (varianta Integrală): Ciclul de viață al plantelor — toată lecția de la școală, spusă concis.
// Ce știm deja: părțile plantei și rolul lor (rădăcina, tulpina, frunza, floarea, fructul, sămânța); de ce are nevoie planta
// (lumină, apă, aer, căldură, sol). Ciclul de viață ca un cerc: sămânța, încolțirea, plantula, planta matură cu flori,
// fructul cu semințe. Sămânța pe dinăuntru (coaja, hrana de rezervă, germenul cu rădăcinița, tulpinița și frunzulițele);
// semințe de mărimi diferite. Încolțirea sau germinația: apă, căldură potrivită, aer; lumina abia pentru plantulă; semănatul
// primăvara; pașii încolțirii. Plantula, planta matură. Floarea, polenul, polenizarea (insecte, vânt); fructul cu semințe;
// fructe cărnoase și uscate. Răspândirea semințelor (de ce departe; vânt, animale, apă, fructe care plesnesc, oameni).
// Capcane: sămânța înecată, roșia e fruct, plante de un an și pomi care trăiesc mulți ani. Aplicăm: jurnalul fasolei pe vată,
// cu siguranța. Variantele De bază și Completă: cl4-ciclul-viata-plante(-complet). Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ciclul-viata-plante-integral', baza: 'cl4-ciclul-viata-plante', titlu: 'Ciclul de viață al plantelor: de la sămânță la sămânță', icon: '🌱', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ciclul-viata-plante'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Sămânța', 'Încolțirea', 'Plantula și planta matură', 'Floarea și fructul', 'Răspândirea semințelor', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const sg = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#16a34a' });

const CICLU = [
  ob('c1', '🫘', 'sămânța', 312, 55, 56),
  et('c2', 'încolțirea', 515, 140, '#fef3c7', 22),
  ob('c3', '🌱', 'plantula', 450, 290, 60),
  ob('c4', '🌼', 'planta cu flori', 175, 290, 60),
  et('c5', 'fructul cu semințe', 110, 140, '#fecdd3', 22),
  { k: 'cs', w: '🔄', x: 312, y: 185, m: 54 },
];
const PARTI = [
  et('p0', 'Părțile plantei', 312, 40, '#bbf7d0', 24),
  et('p1', 'rădăcina: fixează planta, ia apa din sol', 312, 100, '#f8fafc', 20),
  et('p2', 'tulpina: susține planta, duce apa', 312, 155, '#f8fafc', 20),
  et('p3', 'frunza: face hrana, la lumină', 312, 210, '#f8fafc', 20),
  et('p4', 'floarea: din ea se formează fructul', 312, 265, '#f8fafc', 20),
  et('p5', 'fructul: apără semințele', 312, 320, '#f8fafc', 20),
];
const NEVOI = [...rand([['v1', '☀️', 'lumină'], ['v2', '💧', 'apă'], ['v3', '💨', 'aer'], ['v4', '🌡️', 'căldură'], ['v5', '🟫', 'sol']], 150, { m: 64 }), et('v6', 'de ce are nevoie o plantă', 312, 290, '#bbf7d0', 22)];
const BOABA = [
  ob('b0', '🫘', 'boaba înmuiată', 140, 160, 150),
  et('b1', 'coaja: apără sămânța', 440, 70, '#e7d3b5', 21),
  et('b2', 'două jumătăți cu hrană', 440, 150, '#fef3c7', 21),
];
const GERMEN = [
  ...BOABA,
  et('b3', 'germenul: plantuța din sămânță', 440, 230, '#bbf7d0', 21),
  et('b4', 'rădăcinița, tulpinița, frunzulițe', 440, 300, '#dcfce7', 19),
];
const MARIMI = [...rand([['m1', '🌰', 'ghinda: mare'], ['m2', '🫘', 'fasolea'], ['m3', '🌻', 'semințe de floarea-soarelui'], ['m4', '🌾', 'grâul: mic']], 140, { m: 64, cls: 'ingust' }), et('m5', 'toate: coajă, hrană, germene', 312, 300, '#bbf7d0', 22)];
const CONDITII = [
  et('n0', 'Încolțirea = germinația', 312, 45, '#bbf7d0', 24),
  ...rand([['n1', '💧', 'apă'], ['n2', '🌡️', 'căldură potrivită'], ['n3', '💨', 'aer']], 150, { m: 70 }),
  et('n4', 'lipsește unul? sămânța așteaptă', 312, 320, '#f8fafc', 22),
];
const ANOTIMP = [ob('a1', '❄️', 'iarna: pământ înghețat', 170, 150, 90), ob('a2', '🌧️', 'primăvara: cald și umed', 454, 150, 90), et('a3', 'semănăm primăvara', 312, 310, '#bbf7d0', 22)];
const ETAPE = [
  ob('e1', '🫘', 'bea apă, se umflă', 85, 120, 60),
  et('e2', 'rădăcinița ⬇ cu perișori', 300, 120, '#fef3c7', 20),
  et('e3', 'tulpinița: cârlig ⤴', 520, 120, '#dcfce7', 20),
  ob('e4', '🌱', 'primele frunze', 312, 280, 80),
];
const PLANTULA = [
  ob('p1', '🌱', 'plantula', 160, 150, 120),
  et('p2', 'jumătățile boabei se zbârcesc', 440, 110, '#fef3c7', 20),
  et('p3', 'frunzele: își face hrana la lumină', 440, 200, '#bbf7d0', 20),
];
const MATURA = [ob('m1', '🌱', 'plantula', 120, 180, 70), sg('m2', 220, 170), ob('m3', '🌿', 'planta matură', 330, 150, 110), sg('m4', 440, 170), ob('m5', '🌼', 'flori', 530, 160, 80)];
const POLEN = [
  ob('l1', '🌸', 'floarea de măr', 130, 150, 90), ob('l2', '🐝', 'albina duce polenul', 312, 100, 70),
  ob('l3', '🌽', 'porumbul: cu vântul', 500, 150, 90), et('l4', 'polenizarea: polenul ajunge la altă floare', 312, 320, '#fef3c7', 20),
];
const FRUCT = [ob('f1', '🌼', 'floarea', 100, 150, 80), sg('f2', 195, 150), et('f3', 'păstaia = fructul', 310, 150, '#bbf7d0', 22), sg('f4', 425, 150), ob('f5', '🫘', 'boabele = semințele', 520, 150, 70)];
const MAR = [ob('m1', '🌸', 'floarea de măr', 110, 150, 80), sg('m2', 200, 150), ob('m3', '🍎', 'mărul = fructul', 300, 150, 90), sg('m4', 400, 150), et('m5', 'sâmburii = semințele', 522, 150, '#fef3c7', 20)];
const FRUCTE = [
  et('g0', 'cărnoase, zemoase', 170, 45, '#fecdd3', 22), ...rand([['g1', '🍎', 'mărul'], ['g2', '🍒', 'cireașa'], ['g3', '🍇', 'strugurele']], 140, { m: 56 }).map((o, i) => ({ ...o, x: 70 + i * 100 })),
  et('h0', 'uscate', 454, 45, '#e7d3b5', 22), ...rand([['h1', '🫘', 'păstaia'], ['h2', '🌰', 'ghinda'], ['h3', '🥜', 'arahidele']], 140, { m: 56 }).map((o, i) => ({ ...o, x: 354 + i * 100 })),
  et('g9', 'apără semințele și le ajută să plece', 312, 300, '#f8fafc', 21),
];
const DEPARTE = [ob('d1', '🌳', 'planta-mamă', 170, 140, 110), ob('d2', '🌱', 'la umbră, înghesuit', 170, 280, 50), ob('d3', '🌱', 'departe: loc și lumină', 454, 200, 80), sg('d4', 312, 200)];
const VANT = [ob('v1', '🌼', 'păpădia: parașute', 170, 150, 100), ob('v2', '🍁', 'arțarul: aripioare', 454, 150, 100), ob('v3', '🌬️', '', 312, 60, 60)];
const ANIMALE = rand([['w1', '🐦', 'păsările: fructe'], ['w2', '🐕', 'scaiul: cârlige'], ['w3', '🐿️', 'veverița: ghinde']], 150, { m: 80, cls: 'ingust' });
const ALTELE = rand([['x1', '💧', 'apa: semințe care plutesc'], ['x2', '💥', 'fructe care plesnesc'], ['x3', '🧑‍🌾', 'oamenii seamănă']], 150, { m: 80, cls: 'ingust' });
const APA = [ob('k1', '🥛', 'pahar plin cu apă', 170, 150, 100), et('k2', 'fără aer: putrezește', 170, 280, '#fecdd3', 21), ob('k3', '🥛', 'vată umedă', 454, 150, 100), et('k4', 'are apă și aer: încolțește', 454, 280, '#bbf7d0', 21)];
const LEGUME = [...rand([['q1', '🍅', 'roșia'], ['q2', '🥒', 'castravetele'], ['q3', '🫑', 'ardeiul']], 130, { m: 84 }), et('q4', 'pentru botanist: fructe cu semințe', 312, 300, '#bbf7d0', 22)];
const DURATA = [
  ob('d1', '🌻', 'floarea-soarelui: un an', 170, 130, 100), et('d2', 'sămânță → sămânță, apoi se usucă', 170, 280, '#fef3c7', 18),
  ob('d3', '🌳', 'mărul: zeci de ani', 454, 130, 100), et('d4', 'flori și fructe în fiecare an', 454, 280, '#bbf7d0', 18),
];
const BORCAN = [
  ob('j1', '🥛', '', 140, 170, 150),
  et('j2', '1. boabele, la înmuiat o noapte', 420, 70, '#bfdbfe', 19),
  et('j3', '2. vată umedă, boabe lângă perete', 420, 145, '#f8fafc', 19),
  et('j4', '3. la cald; vata mereu umedă', 420, 220, '#fde68a', 19),
  et('j5', '4. privim, măsurăm, desenăm', 420, 295, '#bbf7d0', 19),
];
const JX = [70, 300, 545];
const jr = (i, a, b, c, bg = '#f8fafc') => [et(`r${i}a`, a, JX[0], 50 + i * 58, bg, 19), et(`r${i}b`, b, JX[1], 50 + i * 58, bg, 19), et(`r${i}c`, c, JX[2], 50 + i * 58, bg, 19)];
const JURNAL = [
  ...jr(0, 'Ziua', 'Ce observăm', 'Rădăcinița', '#bbf7d0'),
  ...jr(1, 'ziua 1', 'boabele s-au umflat', '–'),
  ...jr(2, 'ziua 3', 'coaja a crăpat, iese rădăcinița', 'abia se vede'),
  ...jr(3, 'ziua 5', 'rădăcina are perișori', '2 cm'),
  ...jr(4, 'ziua 7', 'tulpinița iese îndoită', '5 cm'),
  ...jr(5, 'ziua 10', 'apar primele frunze', '8 cm'),
];
const SIGURANTA = [ob('s1', '🚫', 'nu gustăm semințe sau plante necunoscute', 312, 90, 80), ob('s2', '🧼', 'ne spălăm pe mâini după pământ', 170, 260, 80), ob('s3', '🪴', 'mutăm plantula în ghiveci', 454, 260, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm toată lecția despre ciclul de viață al plantelor: urmărim o plantă de la sămânță până la semințele noi pe care le face ea.', s: { obiecte: [ob('z1', '🫘', 'boaba uscată', 170, 150, 100), sg('z2', 312, 150), et('z3', 'păstăi cu boabe noi', 454, 150, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Ciclu? Ca în cuvântul bicicletă, care are două roți?' },
  { c: 'B', poza: 'arata', t: 'Chiar așa: ciclu înseamnă cerc, roată. Ciclul de viață este drumul unei viețuitoare de la începutul vieții până când are urmași. La plante, drumul pornește de la sămânță și ajunge tot la semințe, apoi se reia. De aceea îl desenăm ca un cerc, ca o roată.', s: { obiecte: CICLU } },
  { c: 'B', q: { text: 'De ce desenăm ciclul de viață al plantei ca un cerc?', var: ['se reia mereu', 'arată mai frumos', 'planta e rotundă'], corect: 'se reia mereu', bine: 'Bravo! Din semințele plantei cresc plante noi, care fac și ele semințe. Drumul se reia.', rau: 'Ciclul se reia mereu: din semințe cresc plante, iar plantele fac semințe noi. De aceea e un cerc.' }, s: { obiecte: CICLU } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești părțile plantei. Rădăcina fixează planta în sol și ia apa. Tulpina susține planta și duce apa spre frunze. Frunzele fac hrana plantei, la lumină. Din floare se formează fructul, iar fructul apără semințele.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Ca să trăiască și să crească, planta are nevoie de lumină, apă, aer, căldură și un sol bun.', s: { obiecte: NEVOI } },
  { c: 'B', q: { text: 'Ce parte a plantei ia apa din sol?', var: ['rădăcina', 'floarea', 'frunza'], corect: 'rădăcina', bine: 'Corect! Rădăcina stă în sol, fixează planta și ia apa.', rau: 'Floarea și frunza sunt deasupra pământului. Rădăcina este în sol și ia apa.' }, s: { obiecte: cu(PARTI, 'p1', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde își face planta hrana?', var: ['în frunze', 'în rădăcină', 'în fruct'], corect: 'în frunze', bine: 'Bravo! Frunzele verzi fac hrana plantei, cu ajutorul luminii.', rau: 'Hrana plantei se face în frunzele verzi, la lumină.' }, s: { obiecte: cu(PARTI, 'p3', { lumina: true }) } },

  // Sămânța
  { cap: 2, c: 'B', poza: 'arata', t: 'Totul începe cu sămânța. Ținem o boabă de fasole în apă peste noapte și îi scoatem coaja. Boaba se desface în două jumătăți pline cu hrană de rezervă.', s: { obiecte: BOABA } },
  { c: 'B', poza: 'arata', t: 'Între cele două jumătăți, cu o lupă, vedem plantuța din sămânță, numită germene. Are deja o rădăciniță, o tulpiniță și frunzulițe strânse. Coaja le apără de lovituri și de uscăciune.', s: { obiecte: GERMEN } },
  { c: 'B', poza: 'arata', t: 'Semințele au mărimi și forme foarte diferite: ghinda e mare, bobul de grâu e mic. Dar toate au coajă, hrană de rezervă și un germene.', s: { obiecte: MARIMI } },
  { c: 'B', q: { text: 'Cum se numește plantuța din interiorul seminței?', var: ['germenul', 'plantula', 'polenul'], corect: 'germenul', bine: 'Corect! Germenul are deja rădăciniță, tulpiniță și frunzulițe.', rau: 'Plantula apare abia după încolțire, iar polenul e în flori. Plantuța din sămânță se numește germene.' }, s: { obiecte: cu(GERMEN, 'b3', { lumina: true }) } },
  { c: 'B', q: { text: 'La ce folosește hrana din cele două jumătăți ale boabei?', var: ['hrănește plantuța', 'atrage albinele', 'face coaja tare'], corect: 'hrănește plantuța', bine: 'Bravo! Până să aibă frunze, plantuța trăiește din hrana de rezervă a boabei.', rau: 'Hrana din cele două jumătăți este pentru plantuță. Cu ea crește, până când își face frunze.' }, s: { obiecte: cu(GERMEN, 'b2', { lumina: true }) } },

  // Încolțirea
  { cap: 3, c: 'B', poza: 'arata', t: 'Încolțirea, numită și germinație, este momentul în care sămânța începe să crească. Pentru ea are nevoie de apă, de căldură potrivită și de aer. Dacă lipsește unul dintre ele, sămânța așteaptă.', s: { obiecte: CONDITII } },
  { c: 'C', poza: 'gandeste', t: 'Și lumina? Nu-i trebuie și ei?' },
  { c: 'B', poza: 'arata', t: 'La început, nu. Cele mai multe semințe încolțesc sub pământ, în întuneric, folosind hrana lor de rezervă. Lumina devine necesară abia când apar frunzele.' },
  { c: 'B', q: { text: 'De ce nu încolțesc boabele de fasole din punga de pe raft?', var: ['nu au apă', 'nu au lumină', 'nu au pământ'], corect: 'nu au apă', bine: 'Bravo! Boabele din pungă sunt uscate. Fără apă nu încolțesc, ci așteaptă, uneori chiar câțiva ani.', rau: 'În pungă au aer și căldură, dar sunt uscate. Le lipsește apa.' }, s: { obiecte: CONDITII } },
  { c: 'B', poza: 'arata', t: 'De aceea semănăm primăvara, când pământul se încălzește și e umed după ploi. Iarna, în pământul înghețat, semințele nu încolțesc.', s: { obiecte: ANOTIMP } },
  { c: 'B', poza: 'arata', t: 'Încolțirea are pași. Sămânța bea apă și se umflă, iar coaja crapă. Întâi iese rădăcinița, care crește mereu în jos. Pe ea apar perișori fini, prin care ia apa.', s: { obiecte: cu(ETAPE, ['e1', 'e2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi tulpinița se lungește și iese din pământ îndoită, ca un cârlig, ca să nu se rănească. La fasole, ea scoate afară cele două jumătăți ale boabei. Apoi se îndreaptă, iar primele frunze se desfac.', s: { obiecte: cu(ETAPE, ['e3', 'e4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce iese primul din sămânța care încolțește?', var: ['rădăcinița', 'tulpinița', 'frunzele'], corect: 'rădăcinița', bine: 'Corect! Întâi iese rădăcinița, care crește în jos. Abia apoi crește tulpinița, în sus.', rau: 'Primul iese rădăcinița, care crește în jos, spre apă. Tulpinița și frunzele vin după ea.' }, s: { obiecte: ETAPE } },

  // Plantula și planta matură
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum avem o plantulă: o plantă tânără, cu rădăcină, tulpiniță și primele frunze. Hrana din jumătățile boabei se termină, iar ele se zbârcesc și cad. De acum, planta își face singură hrana, în frunze, la lumină.', s: { obiecte: PLANTULA } },
  { c: 'B', q: { text: 'Cum se numește planta tânără, abia ieșită din sămânță?', var: ['plantulă', 'germene', 'fruct'], corect: 'plantulă', bine: 'Bravo! Plantula are rădăcină, tulpiniță și primele frunze.', rau: 'Germenul e plantuța din sămânță. După încolțire, planta tânără se numește plantulă.' }, s: { obiecte: PLANTULA } },
  { c: 'B', poza: 'arata', t: 'Plantula crește: rădăcinile se ramifică, tulpina se înalță, apar multe frunze. Când este destul de mare, devine o plantă matură, care face flori.', s: { obiecte: MATURA } },
  { c: 'B', q: { text: 'Prin ce se deosebește planta matură de plantulă?', var: ['poate face flori', 'nu mai are rădăcină', 'nu mai are frunze'], corect: 'poate face flori', bine: 'Corect! Planta matură e mare și poate face flori, apoi fructe cu semințe.', rau: 'Și planta matură are rădăcină și frunze. Ce o deosebește este că poate face flori.' }, s: { obiecte: MATURA } },

  // Floarea și fructul
  { cap: 5, c: 'B', poza: 'arata', t: 'Florile au petale colorate și miros plăcut, care atrag insectele. În flori se află polenul, un praf fin, de obicei galben. Purtarea polenului de la o floare la alta se numește polenizare.', s: { obiecte: POLEN } },
  { c: 'B', poza: 'arata', t: 'La măr și la cireș, albinele și alte insecte duc polenul. La porumb și la grâu, florile sunt mici și fără petale colorate, iar polenul este purtat de vânt.', s: { obiecte: cu(POLEN, ['l2', 'l3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce poartă polenul de la o floare de porumb la alta?', var: ['vântul', 'albinele', 'apa'], corect: 'vântul', bine: 'Corect! Polenul porumbului e ușor și îl poartă vântul.', rau: 'La porumb și la grâu, polenul e purtat de vânt. Albinele duc polenul florilor colorate, ca la măr.' }, s: { obiecte: cu(POLEN, 'l3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După polenizare, petalele se ofilesc și cad. Partea din mijlocul florii se mărește și devine fructul, iar în fruct se formează semințele. La fasole, fructul este păstaia, iar boabele sunt semințele.', s: { obiecte: FRUCT } },
  { c: 'B', poza: 'arata', t: 'La fel la măr: din floarea albă-rozalie se formează mărul, iar sâmburii din el sunt semințele. Ciclul se închide: din semințe pot crește plante noi.', s: { obiecte: MAR } },
  { c: 'B', poza: 'arata', t: 'Unele fructe sunt cărnoase și zemoase, ca mărul, cireașa sau strugurele. Altele sunt uscate, ca păstaia, ghinda sau arahidele. Toate apără semințele.', s: { obiecte: FRUCTE } },
  { c: 'B', q: { text: 'Din ce se formează fructul?', var: ['din floare', 'din frunză', 'din rădăcină'], corect: 'din floare', bine: 'Bravo! După polenizare, din floare se formează fructul cu semințe.', rau: 'Fructul se formează din floare, după ce aceasta primește polen.' }, s: { obiecte: FRUCT } },
  { c: 'B', q: { text: 'Care dintre acestea este un fruct uscat?', var: ['ghinda', 'cireașa', 'strugurele'], corect: 'ghinda', bine: 'Corect! Ghinda e tare și uscată. Cireașa și strugurele sunt cărnoase și zemoase.', rau: 'Cireașa și strugurele sunt zemoase, deci cărnoase. Ghinda este un fruct uscat.' }, s: { obiecte: FRUCTE } },

  // Răspândirea semințelor
  { cap: 6, c: 'B', poza: 'arata', t: 'Semințele trebuie să ajungă departe de planta-mamă. Dacă ar cădea toate sub ea, plantele noi ar crește înghesuite, la umbră, fără destulă apă și lumină.', s: { obiecte: DEPARTE } },
  { c: 'B', poza: 'arata', t: 'Vântul poartă semințele ușoare. Păpădia are parașute de perișori, iar fructele arțarului au aripioare și se rotesc ca un elicopter.', s: { obiecte: VANT } },
  { c: 'B', poza: 'arata', t: 'Animalele ajută și ele. Păsările mănâncă fructe și lasă semințele departe. Scaiul se agață cu cârlige de blana animalelor. Veverițele ascund ghinde, iar cele uitate încolțesc primăvara.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Apa poartă semințele care plutesc. Unele fructe plesnesc singure când se coc și aruncă semințele. Iar oamenii răspândesc semințe când seamănă grădina sau câmpul.', s: { obiecte: ALTELE } },
  { c: 'B', q: { text: 'Cum își răspândește arțarul semințele?', var: ['cu ajutorul vântului', 'cu ajutorul apei', 'prin păsări'], corect: 'cu ajutorul vântului', bine: 'Bravo! Fructele arțarului au aripioare. Se rotesc în aer, iar vântul le duce departe.', rau: 'Fructele arțarului au aripioare, ca niște elicoptere mici. Le poartă vântul.' }, s: { obiecte: VANT } },
  { c: 'B', q: { text: 'După o plimbare, ai scai prinși de șosete. Cum se răspândesc semințele lor?', var: ['se agață de animale și oameni', 'le poartă apa', 'plesnesc singure'], corect: 'se agață de animale și oameni', bine: 'Corect! Scaiul are cârlige mici, cu care se agață de blană sau de haine.', rau: 'Scaiul are cârlige: se agață de blana animalelor sau de hainele noastre și călătorește cu noi.' }, s: { obiecte: cu(ANIMALE, 'w2', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: mai multă apă nu înseamnă mai bine. O sămânță ținută sub apă nu primește aer și, în loc să încolțească, putrezește. Vata din experiment trebuie să fie umedă, nu înecată.', s: { obiecte: APA } },
  { c: 'B', q: { text: 'Am pus boabe de fasole într-un pahar plin ochi cu apă. Ce se întâmplă?', var: ['nu încolțesc bine', 'încolțesc mai repede', 'înfloresc'], corect: 'nu încolțesc bine', bine: 'Bravo! Sub apă le lipsește aerul. Fără aer, sămânța nu poate încolți și se strică.', rau: 'Apa e prea multă: acoperă sămânța și îi ia aerul. Fără aer, sămânța nu încolțește bine.' }, s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: roșia, castravetele și ardeiul sunt legume pentru bucătar, dar pentru botanist, cercetătorul plantelor, sunt fructe. Toate s-au format din floare și au semințe înăuntru.', s: { obiecte: LEGUME } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ciclul nu durează la fel la toate plantele. Fasolea și floarea-soarelui trec prin tot ciclul într-un singur an, apoi se usucă. Mărul și stejarul trăiesc zeci de ani și fac flori și semințe în fiecare an.', s: { obiecte: DURATA } },
  { c: 'B', q: { text: 'Un măr a înflorit și a făcut mere. Ce face primăvara următoare?', var: ['înflorește din nou', 'se usucă', 'devine sămânță'], corect: 'înflorește din nou', bine: 'Corect! Mărul trăiește mulți ani. În fiecare primăvară înflorește, iar toamna are mere cu semințe.', rau: 'Mărul nu trăiește doar un an, ca fasolea. El înflorește din nou în fiecare primăvară.' }, s: { obiecte: DURATA } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, investigația noastră: fasolea pe vată. Punem boabele la înmuiat o noapte, apoi le așezăm pe vată umedă, lângă peretele unui pahar transparent. Ținem paharul la cald și vata mereu umedă.', s: { obiecte: BORCAN } },
  { c: 'B', poza: 'arata', t: 'În zilele de observație notăm în jurnal ce vedem, măsurăm rădăcinița cu rigla și desenăm boaba. Iată jurnalul după zece zile.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Citește jurnalul. În ce zi a ieșit rădăcinița?', var: ['în ziua a treia', 'în prima zi', 'în ziua a zecea'], corect: 'în ziua a treia', bine: 'Bravo! În prima zi boabele doar s-au umflat. În ziua a treia coaja a crăpat și a ieșit rădăcinița.', rau: 'Caută rândul în care scrie că iese rădăcinița: este ziua a treia.' }, s: { obiecte: cu(JURNAL, ['r2a', 'r2b'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când apar frunzele, mutăm plantula într-un ghiveci cu pământ, la lumină, și o udăm. Nu gustăm semințe sau plante necunoscute, iar după ce lucrăm cu pământ ne spălăm pe mâini.', s: { obiecte: SIGURANTA } },
  { c: 'C', poza: 'bucuros', t: 'Iar când fasolea mea va face păstăi, pot semăna boabele noi și ciclul începe din nou!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ciclul: sămânța, încolțirea, plantula, planta cu flori, fructul cu semințe.', 'Sămânța are coajă, hrană de rezervă și germene.', 'Încolțirea cere apă, căldură potrivită și aer; iese întâi rădăcinița.', 'Plantula își face hrana în frunze, la lumină.', 'Polenizarea: polenul ajunge la altă floare, prin insecte sau vânt.', 'Din floare se formează fructul, cu semințele înăuntru.', 'Semințele se răspândesc prin vânt, apă, animale și oameni.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['ciclu de viață: drumul de la sămânță la sămânță', 'germene: plantuța din sămânță', 'germinație: încolțirea seminței', 'plantulă: planta tânără, cu primele frunze', 'polen: praful fin din flori', 'polenizare: purtarea polenului la altă floare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Ciclul de viață al plantei: sămânța → încolțirea → plantula → planta matură cu flori → fructul cu semințe; apoi se reia.',
    'Sămânța are coajă, hrană de rezervă și germene (plantuța cu rădăciniță, tulpiniță și frunzulițe).',
    'Încolțirea (germinația) are nevoie de apă, căldură potrivită și aer. Întâi iese rădăcinița, apoi tulpinița.',
    'Plantula are primele frunze și își face singură hrana, la lumină.',
    'Polenizarea: polenul ajunge de la o floare la alta, purtat de insecte sau de vânt. Apoi din floare se formează fructul cu semințe.',
    'Fructele pot fi cărnoase (mărul, cireașa) sau uscate (păstaia, ghinda).',
    'Semințele se răspândesc prin vânt (păpădia, arțarul), animale (scaiul, păsările), apă, fructe care plesnesc și oameni.',
  ],
  cuvinte: [
    { cuvant: 'ciclu de viață', sens: 'drumul unei viețuitoare de la începutul vieții până are urmași' },
    { cuvant: 'germene', sens: 'plantuța din interiorul seminței' },
    { cuvant: 'germinație', sens: 'încolțirea seminței' },
    { cuvant: 'plantulă', sens: 'planta tânără, cu primele frunze' },
    { cuvant: 'polen', sens: 'praful fin, de obicei galben, din flori' },
    { cuvant: 'polenizare', sens: 'purtarea polenului de la o floare la alta' },
  ],
  intrebari: [
    { q: 'De ce are nevoie o sămânță ca să încolțească?', r: 'De apă, căldură potrivită și aer.' },
    { q: 'Ce iese primul din sămânța care încolțește?', r: 'Rădăcinița.' },
    { q: 'Numește două feluri în care se răspândesc semințele.', r: 'Prin vânt (păpădia) și prin animale (scaiul).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sămânța încolțește, devine plantulă, apoi plantă matură cu flori. Din floare se formează fructul cu semințe.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cu ce începe ciclul de viață al plantei?', null, 'cu sămânța', ['cu floarea', 'cu fructul'], 'Totul începe cu sămânța, care încolțește.'),
    e('Ce condiții cere încolțirea?', null, 'apă, căldură și aer', ['lumină și pământ', 'doar apă'], 'Sămânța încolțește cu apă, căldură potrivită și aer.'),
    e('Cum se numește planta tânără, abia încolțită?', null, 'plantula', ['germenul', 'fructul'], 'Germenul este plantuța din sămânță; după încolțire, planta tânără se numește plantulă.'),
    e('Din ce parte a plantei se formează fructul?', null, 'din floare', ['din tulpină', 'din rădăcină']),
    // mediu
    e('Ce găsim în interiorul unei boabe de fasole?', null, 'germenul și hrană', ['polen și nectar', 'doar apă'], 'Boaba are coajă, două jumătăți cu hrană și germenul.'),
    e('Cum se mai numește încolțirea?', null, 'germinație', ['polenizare', 'răspândire']),
    e('Ce este polenizarea?', null, 'polenul ajunge la altă floare', ['sămânța încolțește', 'fructul cade'], 'Polenul e purtat de insecte sau de vânt de la o floare la alta.'),
    e('Care plantă își răspândește semințele cu parașute de perișori?', null, 'păpădia', ['arțarul', 'scaiul'], 'Păpădia are parașute, arțarul are aripioare, scaiul are cârlige.'),
    e('Care fruct este cărnos?', null, 'cireașa', ['ghinda', 'păstaia de fasole'], 'Fructele cărnoase sunt zemoase, ca cireașa sau mărul.'),
    // de gândire
    e('Pentru un botanist, roșia este...', null, 'un fruct cu semințe', ['o frunză', 'o rădăcină'], 'Roșia s-a format din floare și are semințe, deci este un fruct.'),
    e('De ce nu încolțește bine o sămânță ținută într-un pahar plin cu apă?', null, 'nu are aer', ['nu are lumină', 'e prea cald'], 'Sub apă, sămânța nu primește aer și putrezește.'),
    e('De ce e bine ca semințele să ajungă departe de planta-mamă?', null, 'au loc și lumină să crească', ['ca să nu le vadă păsările', 'ca să fie mai mari'], 'Sub planta-mamă, plantele noi ar crește înghesuite și la umbră.'),
    e('Care plantă trece prin tot ciclul de viață într-un singur an?', null, 'fasolea', ['mărul', 'stejarul'], 'Mărul și stejarul trăiesc zeci de ani; fasolea doar un an.'),
  ];
}
