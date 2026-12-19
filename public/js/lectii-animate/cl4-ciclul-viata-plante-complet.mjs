// Științe ale naturii, clasa a IV-a (varianta Completă): Ciclul de viață al plantelor – ciclul de viață (de ce e un
// cerc); sămânța de fasole pe dinăuntru (coaja, cele două jumătăți cu hrană de rezervă, germenul cu rădăcinița,
// tulpinița și frunzulițele); încolțirea sau germinația și condițiile ei (apă, căldură, aer; semănatul primăvara;
// semințele uscate așteaptă); etapele încolțirii (se umflă, rădăcinița în jos, cu perișori; tulpinița îndoită ca un
// cârlig scoate jumătățile boabei); plantula, planta matură, floarea și polenizarea (insecte; vântul la porumb);
// floarea → fructul cu semințe; fructe cărnoase și uscate; răspândirea semințelor (vânt: păpădia, arțarul; animale:
// păsările, scaiul, veverița și gaița; apă: nuca de cocos; fructe care plesnesc: slăbănogul; oamenii); exersăm (ordinea
// etapelor la floarea-soarelui); capcanele (sămânța înecată nu are aer, roșia e fruct, plante de un an și pomi care
// trăiesc mulți ani); aplicăm: jurnalul de observație al fasolei pe vată, cu siguranța. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ciclul-viata-plante-complet', baza: 'cl4-ciclul-viata-plante', titlu: 'Ciclul de viață al plantelor: de la sămânță la sămânță', icon: '🌱', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ciclul-viata-plante'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sg = (k, x, y) => ({ k, w: '➜', x, y, m: 40, c: '#16a34a' });

const CICLU = [
  ob('c1', '🫘', 'sămânța', 312, 55, 56),
  et('c2', 'încolțirea', 515, 140, '#fef3c7', 22),
  ob('c3', '🌱', 'plantula', 450, 290, 60),
  ob('c4', '🌼', 'planta cu flori', 175, 290, 60),
  et('c5', 'fructul cu semințe', 110, 140, '#fecdd3', 22),
  { k: 'cs', w: '🔄', x: 312, y: 185, m: 54 },
];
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
  ob('l3', '🌽', 'porumbul: polenul, cu vântul', 500, 150, 90), et('l4', 'polen: praf fin, de obicei galben', 312, 320, '#fef3c7', 21),
];
const FRUCT = [ob('f1', '🌼', 'floarea', 100, 150, 80), sg('f2', 195, 150), et('f3', 'păstaia = fructul', 310, 150, '#bbf7d0', 22), sg('f4', 425, 150), ob('f5', '🫘', 'boabele = semințele', 520, 150, 70)];
const FRUCTE = [
  et('g0', 'cărnoase, zemoase', 170, 45, '#fecdd3', 22), ...rand([['g1', '🍎', 'mărul'], ['g2', '🍒', 'cireașa'], ['g3', '🍇', 'strugurele']], 140, { m: 56 }).map((o, i) => ({ ...o, x: 70 + i * 100 })),
  et('h0', 'uscate', 454, 45, '#e7d3b5', 22), ...rand([['h1', '🫘', 'păstaia'], ['h2', '🌰', 'ghinda'], ['h3', '🥜', 'arahidele']], 140, { m: 56 }).map((o, i) => ({ ...o, x: 354 + i * 100 })),
  et('g9', 'apără semințele și le ajută să plece', 312, 300, '#f8fafc', 21),
];
const VANT = [ob('v1', '🌼', 'păpădia: parașute', 170, 150, 100), ob('v2', '🍁', 'arțarul: aripioare', 454, 150, 100), ob('v3', '🌬️', '', 312, 60, 60)];
const ANIMALE = rand([['w1', '🐦', 'păsările: fructe'], ['w2', '🐕', 'scaiul: cârlige'], ['w3', '🐿️', 'veverița: ghinde']], 150, { m: 80 });
const ALTELE = rand([['x1', '🥥', 'nuca de cocos'], ['x2', '💥', 'slăbănogul'], ['x3', '🧑‍🌾', 'oamenii seamănă']], 150, { m: 80 });
const AMESTEC = [
  et('o1', 'floarea mare, galbenă', 170, 90, '#f8fafc', 21), et('o2', 'sămânța', 454, 90, '#f8fafc', 21),
  et('o3', 'plantula cu primele frunze', 170, 170, '#f8fafc', 21), et('o4', 'floarea uscată, plină de semințe', 454, 170, '#f8fafc', 19),
  et('o5', 'tulpina înaltă, fără flori', 170, 250, '#f8fafc', 21), et('o6', 'încolțirea', 454, 250, '#f8fafc', 21),
];
const ORDINE = coloanaCuv([['o2', '1. sămânța'], ['o6', '2. încolțirea'], ['o3', '3. plantula cu primele frunze'], ['o5', '4. tulpina înaltă, fără flori'], ['o1', '5. floarea mare, galbenă'], ['o4', '6. floarea uscată, plină de semințe']], 45, { m: 21, bg: '#dcfce7' }, 60);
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi suntem grădinari-cercetători și urmărim o plantă de fasole toată viața ei, de la boaba uscată până la păstăile cu boabe noi. La final vei putea citi ciclul de viață al oricărei plante.', s: { obiecte: [ob('z1', '🫘', 'boaba uscată', 170, 150, 100), sg('z2', 312, 150), et('z3', 'păstăi cu boabe noi', 454, 150, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Am mâncat de multe ori fasole, dar n-am văzut niciodată cum crește de la început.' },
  { c: 'B', poza: 'arata', t: 'Ciclul de viață este drumul unei viețuitoare de la începutul vieții până când are urmași. La plante, drumul pornește de la sămânță și ajunge tot la semințe. De aceea îl desenăm ca un cerc.', s: { obiecte: CICLU } },
  { c: 'B', q: { text: 'De ce desenăm ciclul de viață al plantei ca un cerc?', var: ['se reia mereu', 'arată mai frumos', 'planta e rotundă'], corect: 'se reia mereu', bine: 'Bravo! Din semințele plantei cresc plante noi, care fac și ele semințe. Drumul se reia, ca un cerc.', rau: 'Ciclul se reia mereu: din semințe cresc plante, iar plantele fac semințe noi. De aceea e un cerc.' }, s: { obiecte: CICLU } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu sămânța. Ținem o boabă de fasole în apă peste noapte și îi scoatem coaja. Boaba se desface în două jumătăți pline cu hrană de rezervă, pentru plantuța care abia începe să crească.', s: { obiecte: BOABA } },
  { c: 'B', poza: 'arata', t: 'Între cele două jumătăți, cu o lupă, vedem plantuța din sămânță, numită germene. Are deja o rădăciniță, o tulpiniță și două frunzulițe strânse. Coaja le apără pe toate de lovituri și de uscăciune.', s: { obiecte: GERMEN } },
  { c: 'B', q: { text: 'La ce folosește hrana din cele două jumătăți ale boabei?', var: ['hrănește plantuța', 'atrage albinele', 'face coaja tare'], corect: 'hrănește plantuța', bine: 'Corect! Până să aibă frunze, plantuța nu își poate face singură hrana. Trăiește din hrana de rezervă a boabei.', rau: 'Hrana din cele două jumătăți este pentru plantuță. Cu ea crește, până când își face frunze.' }, s: { obiecte: cu(GERMEN, 'b2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încolțirea, numită și germinație, este momentul în care sămânța începe să crească. Pentru ea are nevoie de apă, de căldură potrivită și de aer. Dacă lipsește unul dintre ele, sămânța așteaptă.', s: { obiecte: CONDITII } },
  { c: 'B', poza: 'arata', t: 'De aceea semănăm primăvara, când pământul se încălzește și e umed după ploi. Iarna, în pământul înghețat, semințele nu încolțesc. Iar semințele uscate din plic pot aștepta chiar câțiva ani.', s: { obiecte: ANOTIMP } },
  { c: 'B', poza: 'arata', t: 'Încolțirea are pași. Sămânța bea apă și se umflă, iar coaja crapă. Iese rădăcinița, care crește mereu în jos, chiar dacă întoarcem sămânța. Pe ea apar perișori fini, prin care ia apa din jur.', s: { obiecte: cu(ETAPE, ['e1', 'e2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi tulpinița se lungește și iese din pământ îndoită, ca un cârlig, ca să nu se rănească. La fasole, ea scoate afară cele două jumătăți ale boabei. Apoi se îndreaptă, iar primele frunze se desfac.', s: { obiecte: cu(ETAPE, ['e3', 'e4'], { lumina: true }) } },
  { c: 'B', q: { text: 'În ce direcție crește mereu rădăcinița?', var: ['în jos', 'în sus', 'spre fereastră'], corect: 'în jos', bine: 'Bravo! Rădăcinița crește mereu în jos, spre pământ și apă, chiar dacă sămânța e pusă cu capul în jos.', rau: 'Rădăcinița crește mereu în jos, în pământ. Tulpinița e cea care crește în sus.' }, s: { obiecte: ETAPE } },
  { c: 'B', poza: 'arata', t: 'Acum avem o plantulă: o plantă tânără, cu rădăcină, tulpiniță și primele frunze. Hrana din jumătățile boabei se termină, iar ele se zbârcesc și cad. De acum, planta își face singură hrana, în frunze, cu ajutorul luminii.', s: { obiecte: PLANTULA } },
  { c: 'B', poza: 'arata', t: 'Plantula crește: rădăcinile se ramifică, tulpina se înalță, apar multe frunze. Când este destul de mare, devine o plantă matură, care face flori. La fasole, florile apar după câteva săptămâni.', s: { obiecte: MATURA } },
  { c: 'B', poza: 'arata', t: 'Florile au petale colorate și miros plăcut, care atrag insectele. În flori se află polenul, un praf fin. La măr, albinele duc polenul de la o floare la alta. La porumb și la grâu, polenul este purtat de vânt.', s: { obiecte: POLEN } },
  { c: 'B', q: { text: 'Ce poartă polenul de la o floare de porumb la alta?', var: ['vântul', 'albinele', 'apa'], corect: 'vântul', bine: 'Corect! Porumbul are flori mici, fără petale colorate. Polenul lui e ușor și îl poartă vântul.', rau: 'La porumb și la grâu, polenul e purtat de vânt. Albinele duc polenul florilor colorate, ca la măr.' }, s: { obiecte: cu(POLEN, 'l3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După ce floarea primește polen, petalele se ofilesc și cad. Partea din mijlocul florii se mărește și devine fructul, iar în fruct se formează semințele. La fasole, fructul este păstaia.', s: { obiecte: FRUCT } },
  { c: 'B', poza: 'arata', t: 'Fructele sunt foarte diferite. Unele sunt cărnoase și zemoase, ca mărul sau cireașa. Altele sunt uscate, ca păstaia sau ghinda. Toate apără semințele și le ajută să ajungă departe de planta-mamă.', s: { obiecte: FRUCTE } },
  { c: 'B', poza: 'arata', t: 'Răspândirea semințelor se face în mai multe feluri. Vântul poartă semințele ușoare: păpădia are parașute de perișori, iar fructele arțarului au aripioare și se rotesc ca un elicopter.', s: { obiecte: VANT } },
  { c: 'B', poza: 'arata', t: 'Animalele ajută și ele. Păsările mănâncă fructe, iar semințele ies nevătămate cu găinațul, departe. Scaiul se agață cu cârlige de blană. Veverițele și gaițele ascund ghinde, iar cele uitate încolțesc primăvara.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Nuca de cocos plutește pe mare multe săptămâni, până ajunge pe alt țărm. Slăbănogul, o plantă din pădurile noastre, are fructe care plesnesc la cea mai mică atingere și aruncă semințele. Iar oamenii duc semințe când seamănă.', s: { obiecte: ALTELE } },
  { c: 'B', q: { text: 'Cum își răspândește arțarul semințele?', var: ['cu ajutorul vântului', 'cu ajutorul apei', 'prin păsări'], corect: 'cu ajutorul vântului', bine: 'Bravo! Fructele arțarului au aripioare. Se rotesc în aer, iar vântul le duce departe.', rau: 'Fructele arțarului au aripioare, ca niște elicoptere mici. Le poartă vântul.' }, s: { obiecte: VANT } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Am amestecat cartonașele cu viața unei plante de floarea-soarelui. Pune-le în ordine, începând cu sămânța.', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Sămânța, plantula, încolțirea, tulpina înaltă, floarea galbenă, apoi floarea uscată, cu semințe.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Doar al doilea și al treilea pas sunt inversați: întâi încolțește sămânța, abia apoi apare plantula. Restul ordinii e corect, iar semințele de la final pot începe un ciclu nou.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Ce urmează după floare, în ciclul de viață al plantei?', var: ['fructul cu semințe', 'plantula', 'încolțirea'], corect: 'fructul cu semințe', bine: 'Corect! Din floare se formează fructul, cu semințele înăuntru. Apoi ciclul o ia de la capăt.', rau: 'După floare vine fructul cu semințe. Plantula și încolțirea sunt la începutul ciclului.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mai multă apă nu înseamnă mai bine. O sămânță ținută sub apă nu primește aer și, în loc să încolțească, putrezește. Vata din experiment trebuie să fie umedă, nu înecată.', s: { obiecte: APA } },
  { c: 'B', q: { text: 'Am pus boabe de fasole într-un pahar plin ochi cu apă. Ce se întâmplă?', var: ['nu încolțesc bine', 'încolțesc mai repede', 'înfloresc'], corect: 'nu încolțesc bine', bine: 'Bravo! Sub apă le lipsește aerul. Fără aer, sămânța nu poate încolți și se strică.', rau: 'Apa e prea multă: acoperă sămânța și îi ia aerul. Fără aer, sămânța nu încolțește bine și putrezește.' }, s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: roșia, castravetele și ardeiul sunt legume pentru bucătar, dar pentru botanist, cercetătorul plantelor, sunt fructe. Toate s-au format din floare și au semințe înăuntru.', s: { obiecte: LEGUME } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ciclul nu durează la fel la toate plantele. Fasolea și floarea-soarelui trec prin tot ciclul într-un singur an, apoi se usucă. Mărul și stejarul trăiesc zeci de ani și fac flori și semințe în fiecare an.', s: { obiecte: DURATA } },
  { c: 'B', q: { text: 'Un măr a înflorit și a făcut mere. Ce face primăvara următoare?', var: ['înflorește din nou', 'se usucă', 'devine sămânță'], corect: 'înflorește din nou', bine: 'Corect! Mărul trăiește mulți ani. În fiecare primăvară înflorește, iar toamna are mere cu semințe.', rau: 'Mărul nu trăiește doar un an, ca fasolea. El înflorește din nou în fiecare primăvară.' }, s: { obiecte: DURATA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, investigația noastră: fasolea pe vată. Punem boabele la înmuiat o noapte, apoi le așezăm pe vată umedă, lângă peretele unui pahar transparent. Ținem paharul la cald și vata mereu umedă.', s: { obiecte: BORCAN } },
  { c: 'B', poza: 'arata', t: 'În fiecare zi de observație, notăm în jurnal ce vedem, măsurăm rădăcinița cu rigla și desenăm boaba. Iată jurnalul nostru după zece zile.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Citește jurnalul. În ce zi a ieșit rădăcinița?', var: ['în ziua a treia', 'în prima zi', 'în ziua a zecea'], corect: 'în ziua a treia', bine: 'Bravo! În prima zi boabele doar s-au umflat. În ziua a treia coaja a crăpat și a ieșit rădăcinița.', rau: 'Caută rândul în care scrie că iese rădăcinița: este ziua a treia. În prima zi, boabele doar s-au umflat.' }, s: { obiecte: cu(JURNAL, ['r2a', 'r2b'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când apar frunzele, mutăm plantula într-un ghiveci cu pământ, la lumină, și o udăm. Peste câteva săptămâni înflorește, apoi face păstăi cu boabe noi. Iar noi nu gustăm semințe sau plante necunoscute și ne spălăm pe mâini după ce lucrăm cu pământ.', s: { obiecte: SIGURANTA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ciclul de viață al plantelor.', s: { obiecte: [], card: { titlu: '⭐ Ciclul de viață al plantelor', randuri: ['Sămânța are coajă, hrană de rezervă și germene.', 'Încolțește cu apă, căldură și aer; iese întâi rădăcinița.', 'Plantula crește, devine plantă matură și înflorește.', 'Din floare, după ce primește polen, se formează fructul.', 'Semințele pleacă prin vânt, apă, animale și oameni.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sămânța încolțește, devine plantulă, apoi plantă matură cu flori. Din floare se formează fructul cu semințe.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce condiții cere încolțirea?', null, 'apă, căldură și aer', ['lumină și pământ', 'doar apă'], 'Sămânța încolțește cu apă, căldură potrivită și aer.'),
    b('Cum se numește planta tânără, abia încolțită?', null, 'plantula', ['germenul', 'fructul'], 'Germenul este plantuța din sămânță; după încolțire, planta tânără se numește plantulă.'),
    b('Din ce parte a plantei se formează fructul?', null, 'din floare', ['din tulpină', 'din rădăcină']),
    // mediu
    e('Ce găsim în interiorul unei boabe de fasole?', null, 'germenul și hrană', ['polen și nectar', 'doar apă'], 'Boaba are coajă, două jumătăți cu hrană și germenul.'),
    e('Cum se mai numește încolțirea?', null, 'germinație', ['polenizare', 'răspândire']),
    e('Care plantă își răspândește semințele cu parașute de perișori?', null, 'păpădia', ['arțarul', 'scaiul'], 'Păpădia are parașute, arțarul are aripioare, scaiul are cârlige.'),
    // de gândire
    e('Pentru un botanist, roșia este...', null, 'un fruct cu semințe', ['o frunză', 'o rădăcină'], 'Roșia s-a format din floare și are semințe, deci este un fruct.'),
    e('De ce nu încolțește bine o sămânță ținută într-un pahar plin cu apă?', null, 'nu are aer', ['nu are lumină', 'e prea cald'], 'Sub apă, sămânța nu primește aer și putrezește.'),
  ];
}
