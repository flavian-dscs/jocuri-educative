// Educație civică, clasa a IV-a (varianta Integrală): Dragostea față de țară — toată lecția de la școală, spusă concis.
// Ce știm deja: patria și însemnele ei. Patria, patriotismul, patriotul; patriotismul ca valoare morală; cele trei fețe
// ale dragostei de țară: îmi cunosc țara (istoria, locurile, limba, tradițiile; muzee, cetăți, excursii), îmi respect țara
// (însemnele, legile, bunurile tuturor, limba română, natura), o fac mai bună (fapte mici, de zi cu zi; proiectul clasei
// Ilincăi, întâmplare originală). Oameni care și-au iubit țara: Ștefan cel Mare și Mihai Viteazul (apărarea și unirea),
// Mihai Eminescu („Ce-ți doresc eu ție, dulce Românie”), George Enescu (Rapsodiile române), Aurel Vlaicu (avionul);
// oamenii de azi care fac cunoscută țara. Capcane: nu doar pe 1 Decembrie, faptele contează mai mult decât vorbele,
// patriotul respectă celelalte popoare, patriotul nu ascunde problemele; dragostea de țară de departe.
// Varianta De bază: cl4-civica-dragostea-de-tara. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-dragostea-de-tara-integral', baza: 'cl4-civica-dragostea-de-tara', titlu: 'Dragostea față de țară', icon: '💙', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-dragostea-de-tara'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Patria și patriotismul', 'Îmi cunosc țara', 'Îmi respect țara', 'O fac mai bună', 'Oameni care și-au iubit țara', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim și Ce știm deja
const START = [ob('s1', '💙', 'dragostea de țară', 312, 140, 130), et('s2', 'se vede în fapte, în fiecare zi', 312, 290, '#fde68a', 22)];
const STIM = [ob('w1', '🇷🇴', 'patria', 110, 120, 76), ob('w2', '🏳️', 'drapelul', 250, 120, 76), ob('w3', '🎵', 'imnul', 390, 120, 76), ob('w4', '🦅', 'stema', 530, 120, 76),
  et('w5', 'Iubim familia, prietenii, locul unde am crescut.', 312, 270, '#fffbea', 18), et('w6', 'La fel putem iubi și țara.', 312, 320, '#bbf7d0', 20)];

// Patria și patriotismul
const DEF = [et('d1', 'PATRIA: țara căreia îi aparțin', 312, 60, '#bfdbfe', 21), et('d2', 'PATRIOTISMUL: dragostea față de patrie', 312, 130, '#fde68a', 21),
  et('d3', 'PATRIOTUL: omul care își iubește țara', 312, 200, '#bbf7d0', 21), et('d4', 'o valoare morală, ca cinstea și bunătatea', 312, 290, '#fffbea', 18)];
const TREI = [ob('t1', '📚', 'o cunosc', 130, 130, 100), ob('t2', '🙏', 'o respect', 312, 130, 100), ob('t3', '🌱', 'o fac mai bună', 494, 130, 100),
  et('t4', 'Ce face un patriot?', 312, 290, '#fde68a', 23)];

// Îmi cunosc țara
const CUNOSC = [ob('c1', '📜', 'istoria', 90, 120, 70), ob('c2', '🏞️', 'locurile frumoase', 240, 120, 70), ob('c3', '🗣️', 'limba', 390, 120, 70), ob('c4', '🎶', 'tradițiile', 540, 120, 70),
  et('c5', 'Nu poți iubi cu adevărat ce nu cunoști.', 312, 280, '#fde68a', 20)];
const EXCURSII = [ob('e1', '📖', 'cărți', 90, 120, 70), ob('e2', '🏛️', 'muzee', 240, 120, 70), ob('e3', '🏰', 'cetăți', 390, 120, 70), ob('e4', '🏔️', 'munți, Delta, mare', 540, 120, 70),
  et('e5', 'Fiecare excursie e o lecție despre țară.', 312, 280, '#bbf7d0', 20)];

// Îmi respect țara
const RESPECT = [ob('r1', '🏳️', 'însemnele', 90, 120, 70), ob('r2', '⚖️', 'legile', 240, 120, 70), ob('r3', '🏛️', 'bunurile tuturor', 390, 120, 70), ob('r4', '🗣️', 'limba română', 540, 120, 70),
  et('r5', 'monumente, parcuri, școli: ale tuturor', 312, 280, '#fde68a', 20)];
const LIMBA = [ob('l1', '💎', 'limba română: o comoară', 160, 140, 110), ob('l2', '✍️', 'vorbesc și scriu corect', 464, 140, 100), et('l3', 'o împărțim cu toți românii', 312, 290, '#bfdbfe', 21)];
const NATURA = [ob('n1', '🌲', 'pădurile', 110, 120, 76), ob('n2', '🏞️', 'râurile', 250, 120, 76), ob('n3', '🏔️', 'munții', 390, 120, 76), ob('n4', '🐻', 'animalele ocrotite', 530, 120, 76),
  et('n5', 'Nu las gunoaie în excursii.', 312, 280, '#bbf7d0', 21)];

// O fac mai bună
const BINE = [ob('b1', '📚', 'învăț bine', 90, 120, 70), ob('b2', '🤝', 'îi ajut pe ceilalți', 240, 120, 70), ob('b3', '🧹', 'păstrez curățenia', 390, 120, 70), ob('b4', '🌳', 'proiectele clasei', 540, 120, 70),
  et('b5', 'Începem cu lucruri mici, aproape de noi.', 312, 280, '#fde68a', 20)];
const PARAU = [ob('p1', '🗑️', 'malul plin de gunoaie', 110, 120, 80), { k: 'p2', w: '➜', m: 40, x: 230, y: 120 }, ob('p3', '🧤', 'clasa și părinții strâng', 350, 120, 80), { k: 'p4', w: '➜', m: 40, x: 460, y: 120 }, ob('p5', '🌼', 'mal curat, coșuri noi', 560, 120, 80),
  et('p6', 'Proiectul clasei Ilincăi', 312, 285, '#bbf7d0', 22)];

// Oameni care și-au iubit țara
const DOMNI = [ob('m1', '🛡️', 'Ștefan cel Mare', 160, 130, 100), ob('m2', '⚔️', 'Mihai Viteazul', 464, 130, 100), et('m3', 'și-au apărat țara cu mult curaj', 312, 270, '#fde68a', 20),
  et('m4', 'Mihai: prima unire a celor trei țări', 312, 325, '#fffbea', 18)];
const ARTISTI = [ob('a1', '✍️', 'Mihai Eminescu', 160, 120, 100), ob('a2', '🎻', 'George Enescu', 464, 120, 100),
  et('a3', 'Eminescu: „Ce-ți doresc eu ție, dulce Românie”', 312, 255, '#fffbea', 18), et('a4', 'Enescu: Rapsodiile române', 312, 310, '#fffbea', 18)];
const VLAICU = [ob('v1', '✈️', 'Aurel Vlaicu', 160, 130, 110), et('v2', 'a construit un avion', 450, 100, '#bfdbfe', 20), et('v3', 'unul dintre primii aviatori români', 450, 160, '#fffbea', 17),
  et('v4', 'Azi: sportivi, cercetători, medici, artiști', 312, 290, '#bbf7d0', 19)];

// Capcane
const ZILNIC = [ob('z1', '📅', 'nu doar pe 1 Decembrie', 160, 140, 100), ob('z2', '☀️', 'în fiecare zi', 464, 140, 100)];
const FAPTE = [ob('f1', '📢', '„Îmi iubesc țara!”', 160, 120, 90), ob('f2', '🍬', 'și aruncă ambalajul', 160, 240, 70), ob('f3', '🧹', 'păstrează parcul curat', 464, 150, 100),
  { k: 'f4', w: '<', m: 60, x: 312, y: 150 }, et('f5', 'Faptele spun mai mult decât vorbele.', 312, 320, '#fde68a', 20)];
const POPOARE = [ob('o1', '🇷🇴', 'eu îmi iubesc țara', 160, 130, 100), ob('o2', '🌍', 'și ceilalți și-o iubesc pe a lor', 464, 130, 100),
  { ...et('o3', 'Celelalte popoare sunt mai rele.', 312, 260, '#fecaca', 21), tai: true }, et('o4', 'Toate popoarele merită respect.', 312, 320, '#bbf7d0', 21)];
const DEPARTE = [ob('dp1', '🗣️', 'vorbesc româna acasă', 110, 130, 80), ob('dp2', '🎶', 'cânt cântecele ei', 260, 130, 80), ob('dp3', '📖', 'povestesc despre țară', 400, 130, 80), ob('dp4', '🤝', 'respect locul nou', 540, 130, 80),
  et('dp5', 'Îmi pot iubi țara și de departe.', 312, 285, '#fde68a', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre dragostea față de țară: ce este patriotismul, cum ne arătăm dragostea de țară și ce oameni din trecut ne-au dat exemplu.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dragostea de țară înseamnă să fluturi steagul la serbare?' },
  { c: 'B', poza: 'arata', t: 'Și asta, la sărbători. Dar dragostea de țară se vede mai ales în fapte, în fiecare zi. Hai să vedem cum.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat că patria este țara căreia îi aparținem și că însemnele ei sunt drapelul, imnul, stema și Ziua Națională. Știi și ce e dragostea: iubim familia, prietenii, locul unde am crescut. La fel putem iubi și țara.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Care dintre acestea este un însemn al țării?', var: ['drapelul', 'o minge', 'un tren'], corect: 'drapelul', bine: 'Corect! Drapelul, imnul, stema și Ziua Națională sunt însemnele țării.', rau: 'Însemnele țării sunt drapelul, imnul, stema și Ziua Națională. Dintre variante, drapelul.' }, s: { obiecte: STIM } },

  // Patria și patriotismul
  { cap: 2, c: 'B', poza: 'arata', t: 'Dragostea față de patrie se numește patriotism, iar omul care își iubește țara este un patriot. Patriotismul este o valoare morală, ca cinstea sau bunătatea.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Patriotul face trei lucruri: își cunoaște țara, o respectă și încearcă s-o facă mai bună.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Dar un copil poate fi patriot? Copiii nu fac lucruri mari.' },
  { c: 'B', poza: 'arata', t: 'Sigur că poate! Patriotismul nu ține de vârstă. Lucrurile mici, făcute de mulți oameni, schimbă o țară întreagă.' },
  { c: 'B', q: { text: 'Cum se numește omul care își iubește țara?', var: ['patriot', 'turist', 'egoist'], corect: 'patriot', bine: 'Bravo! Patriotul își iubește țara, iar dragostea lui se numește patriotism.', rau: 'Turistul vizitează, egoistul se gândește doar la el. Omul care își iubește țara este patriot.' }, s: { obiecte: DEF } },
  { c: 'B', q: { text: 'Ce face un patriot?', var: ['își cunoaște țara, o respectă și o face mai bună', 'doar strigă că își iubește țara', 'o vizitează o dată pe an'], corect: 'își cunoaște țara, o respectă și o face mai bună', bine: 'Corect! Acestea sunt cele trei fețe ale dragostei de țară.', rau: 'Strigătele nu ajung. Patriotul își cunoaște țara, o respectă și o face mai bună.' }, s: { obiecte: TREI } },

  // Îmi cunosc țara
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu poți iubi cu adevărat ce nu cunoști. Să-ți cunoști țara înseamnă să afli despre istoria ei, despre locurile ei frumoase, despre limba, tradițiile și oamenii ei de seamă.', s: { obiecte: CUNOSC } },
  { c: 'B', poza: 'arata', t: 'Poți citi cărți, poți vizita muzee, cetăți și locuri istorice, poți face excursii la munte, în Delta Dunării sau la mare. Fiecare excursie e o lecție despre țară.', s: { obiecte: EXCURSII } },
  { c: 'C', poza: 'bucuros', t: 'Vara trecută am fost la Alba Iulia, în cetate. Am văzut unde s-a hotărât Marea Unire!' },
  { c: 'B', q: { text: 'Ce poți face ca să-ți cunoști mai bine țara?', var: ['vizitez un muzeu și citesc despre istoria ei', 'mă uit doar la desene animate', 'nimic, o știu deja'], corect: 'vizitez un muzeu și citesc despre istoria ei', bine: 'Bravo! Muzeele și cărțile îți arată comorile țării.', rau: 'Ca să-ți cunoști țara, trebuie să afli lucruri noi despre ea: vizitezi muzee, citești despre istoria ei.' }, s: { obiecte: EXCURSII } },

  // Îmi respect țara
  { cap: 4, c: 'B', poza: 'arata', t: 'Să-ți respecți țara înseamnă să respecți însemnele ei și legile ei. Înseamnă și să ai grijă de bunurile tuturor: monumente, parcuri, școli.', s: { obiecte: RESPECT } },
  { c: 'B', poza: 'arata', t: 'Limba română este o comoară pe care o împărțim cu toți românii. Când vorbim și scriem corect și îngrijit, avem grijă de această comoară.', s: { obiecte: LIMBA } },
  { c: 'B', q: { text: 'Care faptă este și ea patriotism, deși pare mică?', var: ['vorbesc și scriu corect româna', 'mă uit la televizor', 'îmi cumpăr o jucărie'], corect: 'vorbesc și scriu corect româna', bine: 'Corect! Așa ai grijă de limba română, o comoară a tuturor.', rau: 'Televizorul și jucăriile nu au legătură cu țara. Vorbitul și scrisul corect în română, da.' }, s: { obiecte: LIMBA } },
  { c: 'B', poza: 'arata', t: 'Și natura țării merită respect: pădurile, râurile, munții, animalele ocrotite. Nu lăsăm gunoaie în excursii și nu rupem florile ocrotite.', s: { obiecte: NATURA } },
  { c: 'B', q: { text: 'De ce nu e bine să scrii pe zidul unei cetăți vechi?', var: ['strici o comoară a tuturor', 'nu se vede scrisul', 'zidul e prea înalt'], corect: 'strici o comoară a tuturor', bine: 'Bravo! Cetatea e a tuturor și trebuie să rămână și pentru cei de după noi.', rau: 'Nu contează dacă se vede scrisul. Zidul vechi e o comoară a tuturor, pe care o stricăm.' }, s: { obiecte: RESPECT } },
  { c: 'B', q: { text: 'În excursie la munte ai terminat sucul. Ce faci cu sticla?', var: ['o iau cu mine până la un coș', 'o las pe potecă', 'o arunc în pârâu'], corect: 'o iau cu mine până la un coș', bine: 'Corect! Muntele rămâne curat pentru toți.', rau: 'Gunoaiele lăsate în natură strică munții și apele. Iei sticla cu tine până la un coș.' }, s: { obiecte: NATURA } },

  // O fac mai bună
  { cap: 5, c: 'B', poza: 'arata', t: 'A face țara mai bună începe cu lucruri mici, aproape de tine: înveți bine, îi ajuți pe colegi și pe vecini, păstrezi curate școala și strada, participi la proiectele clasei.', s: { obiecte: BINE } },
  { c: 'B', poza: 'arata', t: 'Clasa Ilincăi a observat că malul pârâului din sat era plin de gunoaie. Un coleg a zis: Așa e la noi, nu se poate face nimic. Dar copiii, împreună cu părinții, au strâns gunoaiele, iar primăria a pus coșuri noi.', s: { obiecte: PARAU } },
  { c: 'C', poza: 'bucuros', t: 'Deci și copiii pot face ceva pentru țară!' },
  { c: 'B', q: { text: 'Care faptă face țara mai bună?', var: ['plantez un copac cu clasa', 'scriu pe băncile din parc', 'arunc ambalajul pe jos'], corect: 'plantez un copac cu clasa', bine: 'Bravo! Un copac plantat azi e o bucurie pentru mulți ani.', rau: 'Să scrii pe bănci sau să arunci gunoaie strică locul tuturor. Plantatul unui copac face țara mai bună.' }, s: { obiecte: BINE } },
  { c: 'B', q: { text: 'Un patriot observă o problemă în localitatea lui. Ce face?', var: ['ajută s-o rezolvăm', 'se preface că nu e nimic', 'dă vina pe alții și pleacă'], corect: 'ajută s-o rezolvăm', bine: 'Corect! Ca Ilinca și colegii ei.', rau: 'Patriotul nu se preface și nu dă vina pe alții. Ajută ca problema să fie rezolvată.' }, s: { obiecte: PARAU } },

  // Oameni care și-au iubit țara
  { cap: 6, c: 'B', poza: 'arata', t: 'Mulți oameni din trecut și-au arătat dragostea de țară prin faptele lor. Domnitori ca Ștefan cel Mare și Mihai Viteazul și-au apărat țara cu mult curaj. Mihai Viteazul a unit pentru prima dată cele trei țări românești.', s: { obiecte: DOMNI } },
  { c: 'B', poza: 'arata', t: 'Poetul Mihai Eminescu a scris versuri pline de dragoste pentru țară, ca acestea: Ce-ți doresc eu ție, dulce Românie. Compozitorul George Enescu a adus cântecele populare în muzica lui, în Rapsodiile române.', s: { obiecte: ARTISTI } },
  { c: 'C', poza: 'bucuros', t: 'Am auzit o rapsodie de Enescu la o serbare! Se recunoșteau melodiile populare.' },
  { c: 'B', poza: 'arata', t: 'Aurel Vlaicu a construit un avion și a fost unul dintre primii aviatori români. Și azi, sportivii, cercetătorii, medicii și artiștii români care fac lucruri bune fac cunoscută țara în lume.', s: { obiecte: VLAICU } },
  { c: 'B', q: { text: 'Cine a scris versurile „Ce-ți doresc eu ție, dulce Românie”?', var: ['Mihai Eminescu', 'Ion Creangă', 'Anton Pann'], corect: 'Mihai Eminescu', bine: 'Bravo! Eminescu este poetul nostru național.', rau: 'Creangă a scris povești, Anton Pann a compus muzica imnului. Versurile sunt de Mihai Eminescu.' }, s: { obiecte: ARTISTI } },
  { c: 'B', q: { text: 'Pentru ce este cunoscut Aurel Vlaicu?', var: ['a construit un avion', 'a scris imnul țării', 'a compus Rapsodiile române'], corect: 'a construit un avion', bine: 'Corect! A fost unul dintre primii aviatori români.', rau: 'Rapsodiile sunt ale lui Enescu, versurile imnului ale lui Mureșanu. Vlaicu a construit un avion.' }, s: { obiecte: VLAICU } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că dragostea de țară se arată doar pe întâi decembrie, cu steagul în mână. Ziua Națională e frumoasă, dar țara are nevoie de grija noastră în fiecare zi.', s: { obiecte: ZILNIC } },
  { c: 'B', q: { text: 'Când îți arăți dragostea de țară?', var: ['în fiecare zi, prin fapte', 'doar pe întâi decembrie', 'doar la meciuri'], corect: 'în fiecare zi, prin fapte', bine: 'Corect! Faptele de zi cu zi arată dragostea de țară.', rau: 'Sărbătorile sunt frumoase, dar dragostea de țară se arată în fiecare zi, prin fapte.' }, s: { obiecte: ZILNIC } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că ajung vorbele. Cine spune Îmi iubesc țara și apoi aruncă gunoiul pe jos nu arată dragoste. Faptele spun mai mult decât vorbele.', s: { obiecte: FAPTE } },
  { c: 'B', q: { text: 'Cine își arată mai bine dragostea de țară?', var: ['cine păstrează parcul curat', 'cine strigă cel mai tare că își iubește țara', 'cine are cel mai mare steag'], corect: 'cine păstrează parcul curat', bine: 'Bravo! Faptele spun mai mult decât vorbele.', rau: 'Strigătele și steagurile mari nu ajung. Cine păstrează parcul curat își arată dragostea prin fapte.' }, s: { obiecte: FAPTE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că, dacă îți iubești țara, celelalte popoare sunt mai rele. Fiecare popor își iubește țara. Patriotul adevărat își iubește țara și îi respectă pe ceilalți.', s: { obiecte: POPOARE } },
  { c: 'B', q: { text: 'Un coleg spune: „Țara noastră e bună, celelalte sunt rele.” Ce îi spui?', var: ['toate popoarele merită respect', 'are dreptate', 'nu-i spun nimic și râd'], corect: 'toate popoarele merită respect', bine: 'Corect! Îți iubești țara și îi respecți pe ceilalți.', rau: 'Copiii din alte țări își iubesc și ei țara. Toate popoarele merită respect.' }, s: { obiecte: POPOARE } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să crezi că patriotul spune mereu că totul e perfect. Patriotul adevărat vede și ce nu e bine și ajută să se repare, ca Ilinca și colegii ei.', s: { obiecte: PARAU } },
  { c: 'B', poza: 'arata', t: 'Iar dacă locuiești cu familia în altă țară, îți poți iubi țara și de departe: vorbești româna acasă, cânți cântecele ei, le povestești colegilor despre România. Și ai grijă de locul care te-a primit.', s: { obiecte: DEPARTE } },
  { c: 'B', q: { text: 'Matei locuiește în Germania. Cum își arată dragostea față de România?', var: ['vorbește româna și povestește despre țară', 'nu poate, e prea departe', 'nu mai vorbește româna'], corect: 'vorbește româna și povestește despre țară', bine: 'Bravo! Dragostea de țară nu ține cont de distanță.', rau: 'Îți poți iubi țara și de departe: vorbind româna și povestind altora despre ea.' }, s: { obiecte: DEPARTE } },
  { c: 'C', poza: 'bucuros', t: 'Și eu pot propune un proiect pentru clasa mea: un colț verde lângă școală!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre dragostea față de țară.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Patriotismul: dragostea față de patrie. Patriotul: omul care își iubește țara.', 'Patriotul își cunoaște țara, o respectă și o face mai bună.', 'O cunosc: istoria, locurile, limba, tradițiile, oamenii de seamă.', 'O respect: însemnele, legile, limba română, natura, bunurile tuturor.', 'O fac mai bună: fapte mici, în fiecare zi.', 'Exemple: Ștefan cel Mare, Mihai Viteazul, Mihai Eminescu, George Enescu, Aurel Vlaicu.', 'Faptele spun mai mult decât vorbele. Respect toate popoarele.', 'Îmi pot iubi țara și de departe.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['patrie: țara căreia îi aparținem', 'patriotism: dragostea față de patrie', 'patriot: omul care își iubește țara', 'valoare morală: ceva bun, prețuit de oameni', 'monument: construcție care amintește de trecut', 'oameni de seamă: oameni care au făcut lucruri importante'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Patriotismul este dragostea față de patrie; omul care își iubește țara este un patriot.',
    'Patriotismul este o valoare morală, ca cinstea și bunătatea; și copiii pot fi patrioți.',
    'Patriotul își cunoaște țara, o respectă și încearcă s-o facă mai bună.',
    'Ne respectăm țara respectând însemnele, legile, limba română, natura și bunurile tuturor.',
    'Dragostea de țară se vede în fapte de zi cu zi, nu doar în vorbe și nu doar de sărbători.',
    'Exemple: Ștefan cel Mare și Mihai Viteazul (apărarea țării), Mihai Eminescu (poezie), George Enescu (muzică), Aurel Vlaicu (avionul).',
    'Patriotul își iubește țara și respectă toate celelalte popoare.',
    'Copiii care locuiesc în altă țară își pot iubi țara și de departe.',
  ],
  cuvinte: [
    { cuvant: 'patrie', sens: 'țara căreia îi aparținem și de care ne simțim legați' },
    { cuvant: 'patriotism', sens: 'dragostea față de patrie' },
    { cuvant: 'patriot', sens: 'omul care își iubește țara' },
    { cuvant: 'valoare morală', sens: 'ceva bun, prețuit de oameni (cinstea, bunătatea)' },
    { cuvant: 'monument', sens: 'construcție care amintește de oameni sau fapte din trecut' },
    { cuvant: 'oameni de seamă', sens: 'oameni care au făcut lucruri importante' },
  ],
  intrebari: [
    { q: 'Ce este patriotismul?', r: 'Dragostea față de patrie.' },
    { q: 'Care sunt cele trei lucruri pe care le face un patriot?', r: 'Își cunoaște țara, o respectă și o face mai bună.' },
    { q: 'Numește o faptă prin care un copil își arată dragostea de țară.', r: 'De exemplu: vorbește corect româna, păstrează natura curată, ajută la un proiect al clasei.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Patriotismul înseamnă dragoste față de țară, arătată prin fapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Dragostea față de țară se numește...', null, 'patriotism', ['egoism', 'turism'], 'Omul care își iubește țara este patriot.'),
    e('Care faptă arată dragoste față de țară?', null, 'plantez un copac', ['rup florile din parc', 'scriu pe ziduri'], 'Faptele bune fac țara mai frumoasă.'),
    e('Cine a scris versurile „Ce-ți doresc eu ție, dulce Românie”?', null, 'Mihai Eminescu', ['Ion Creangă', 'George Enescu'], 'Mihai Eminescu este poetul nostru național.'),
    e('Aurel Vlaicu este cunoscut pentru că...', null, 'a construit un avion', ['a scris o poezie', 'a fost domnitor'], 'A fost unul dintre primii aviatori români.'),
    // mediu
    e('Patriotul își arată dragostea de țară...', null, 'în fiecare zi', ['doar pe întâi decembrie', 'doar la meciuri'], 'Țara are nevoie de grija noastră în fiecare zi.'),
    e('De ce e patriotism să vorbești corect româna?', null, 'limba e o comoară a țării', ['ca să râdă colegii', 'nu e patriotism'], 'Limba română o împărțim cu toți românii.'),
    e('Cine a compus Rapsodiile române?', null, 'George Enescu', ['Mihai Eminescu', 'Aurel Vlaicu'], 'Enescu a adus cântecele populare în muzica lui.'),
    e('Care domnitor a unit pentru prima dată cele trei țări românești?', null, 'Mihai Viteazul', ['Ștefan cel Mare', 'Mircea cel Bătrân'], 'Mihai Viteazul a unit cele trei țări în o mie șase sute.'),
    e('Să-ți cunoști țara înseamnă...', null, 'să afli despre istoria și locurile ei', ['să știi doar capitala', 'să nu pleci de acasă'], 'Muzeele, cărțile și excursiile te ajută să-ți cunoști țara.'),
    // de gândire
    e('Un patriot vede gunoaie în parc. Ce face?', null, 'ajută la curățenie', ['pleacă', 'spune că e vina altora'], 'Patriotul ajută să se repare ce nu e bine.'),
    e('Un coleg spune: „Țara noastră e bună, celelalte sunt rele.” Ce îi spui?', null, 'toate popoarele merită respect', ['ai dreptate', 'nimic'], 'Fiecare popor își iubește țara.'),
    e('Cine își iubește mai mult țara?', null, 'cine o ajută prin fapte', ['cine vorbește cel mai mult despre ea', 'cine are cel mai mare steag'], 'Faptele spun mai mult decât vorbele.'),
    e('Ioana locuiește în Franța. Cum își poate arăta dragostea față de România?', null, 'vorbește româna și povestește despre țară', ['nu poate, e departe', 'uită limba română'], 'Îți poți iubi țara și de departe.'),
  ];
}
