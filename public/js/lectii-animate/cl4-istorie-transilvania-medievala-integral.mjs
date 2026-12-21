// Istorie, clasa a IV-a (varianta Integrală): Transilvania – spațiu multietnic. Satul și orașul medieval — toată lecția
// de la școală, spusă concis. Ce știm deja: Evul Mediu, cele trei țări, Transilvania (Ardealul) în regatul Ungariei, cu un
// voievod numit de rege (Iancu de Hunedoara). Popoarele: românii (cei mai vechi și cei mai mulți, „țările” Hațeg, Făgăraș,
// Maramureș, cu cnezi și voievozi), maghiarii, sașii (coloniști germani chemați de regii Ungariei, întemeietori de orașe),
// secuii (paza hotarelor de răsărit); numele orașelor în trei limbi, Siebenbürgen. Satul: casa, gospodăria, ogoarele,
// animalele, meșteșugurile casnice, obștea și cnezul, țăranii pe pământul nobililor; bisericile fortificate (Biertan,
// Prejmer, Viscri – UNESCO). Orașul: cum apare, ziduri, turnuri, porți, piața, Casa Sfatului, sfatul și judele; breslele
// (ucenic – calfă – meșter), turnurile breslelor (Sighișoara, Bastionul Țesătorilor din Brașov), negustorii și târgul;
// clădiri de azi (Turnul cu Ceas, Casa Sfatului, Biserica Neagră). Exersăm: sat/oraș, numele orașelor. Capcane: orașul de
// atunci nu era ca azi, biserica fortificată nu e castel, voievodul Transilvaniei nu e domn. Fără violență.
// Varianta De bază: cl4-istorie-transilvania-medievala. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-transilvania-medievala-integral', baza: 'cl4-istorie-transilvania-medievala', titlu: 'Transilvania – spațiu multietnic. Satul și orașul medieval', icon: '🏘️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-transilvania-medievala'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Popoarele Transilvaniei', 'Satul medieval', 'Orașul medieval', 'Meșteșugari și negustori', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim și Ce știm deja
const START = [ob('s1', '🏘️', 'satul', 200, 140, 100), ob('s2', '🏰', 'orașul', 430, 140, 100), et('s3', 'Transilvania în Evul Mediu', 312, 290, '#fde68a', 22)];
const TARI = [et('t1', 'Transilvania (Ardealul)', 250, 70, '#fde68a', 20), et('t2', 'Moldova', 500, 110, '#bbf7d0', 20), et('t3', 'Țara Românească', 300, 180, '#bfdbfe', 20), et('t4', 'Transilvania: în regatul Ungariei', 312, 290, '#fffbea', 19)];
const VOIEVOD = [ob('v1', '👑', 'regele Ungariei', 170, 120, 90), ob('v2', '🛡️', 'voievodul Transilvaniei', 460, 120, 90), et('v3', 'regele numea voievodul', 312, 270, '#fde68a', 20), et('v4', 'Iancu de Hunedoara: voievod al Transilvaniei', 312, 320, '#fffbea', 17)];

// Popoarele Transilvaniei
const MULTI = [ob('m1', '🧑‍🌾', 'români', 90, 130, 70), ob('m2', '🧑‍🌾', 'maghiari', 236, 130, 70), ob('m3', '🧑‍🌾', 'sași', 388, 130, 70), ob('m4', '🧑‍🌾', 'secui', 535, 130, 70), et('m5', 'MULTIETNIC: mai multe popoare, împreună', 312, 290, '#bbf7d0', 20)];
const ROMANI = [et('r1', 'Țara Hațegului', 160, 80, '#ffffff', 19), et('r2', 'Țara Făgărașului', 450, 80, '#ffffff', 19), et('r3', 'Maramureș', 312, 150, '#ffffff', 19), et('r4', 'românii: cei mai vechi și cei mai mulți', 312, 250, '#bbf7d0', 19), et('r5', '„țări” românești, cu cnezi și voievozi', 312, 305, '#fde68a', 18)];
const MAGHIARI = [ob('g1', '🏰', 'nobili, stăpâni de cetăți', 170, 130, 90), ob('g2', '🧑‍🌾', 'și țărani maghiari', 460, 130, 90), et('g3', 'maghiarii: odată cu regii Ungariei', 312, 290, '#fffbea', 20)];
const SASI = [ob('x1', '🔨', 'meșteșugari', 112, 120, 80), ob('x2', '🛒', 'negustori', 312, 120, 80), ob('x3', '🌾', 'țărani pricepuți', 512, 120, 80), et('x4', 'sașii: chemați din ținuturile germane', 312, 260, '#fde68a', 19), et('x5', 'Sibiu, Brașov, Bistrița, Sighișoara, Mediaș', 312, 312, '#fffbea', 17)];
const SECUI = [ob('y1', '🛡️', 'paza hotarelor', 170, 130, 90), ob('y2', '📜', 'drepturi și libertăți', 460, 130, 90), et('y3', 'secuii: în răsăritul Transilvaniei', 312, 290, '#bbf7d0', 20)];
const NUME = [et('n0', 'același oraș, trei nume', 312, 40, '#fde68a', 22), et('n1', 'Brașov – Brassó – Kronstadt', 312, 100, '#ffffff', 20), et('n2', 'Sibiu – Nagyszeben – Hermannstadt', 312, 155, '#ffffff', 20), et('n3', 'Cluj – Kolozsvár – Klausenburg', 312, 210, '#ffffff', 20), et('n4', 'românește – maghiară – germană', 312, 265, '#fffbea', 18), et('n5', 'Transilvania, în germană: Siebenbürgen', 312, 320, '#bbf7d0', 18)];

// Satul medieval
const SAT = [ob('a1', '🛖', 'casa de lemn', 90, 130, 70), ob('a2', '🌾', 'ogoarele', 236, 130, 70), ob('a3', '🐄', 'animalele', 388, 130, 70), ob('a4', '🧶', 'țesutul în casă', 535, 130, 70), et('a5', 'SATUL: munca pământului', 312, 290, '#bbf7d0', 22)];
const GOSP = [ob('h1', '🛖', 'casa', 90, 130, 70), ob('h2', '🐎', 'grajdul', 236, 130, 70), ob('h3', '🌾', 'șura', 388, 130, 70), ob('h4', '🥕', 'grădina', 535, 130, 70), et('h5', 'acoperiș de paie sau de șindrilă', 312, 270, '#fffbea', 19), et('h6', 'ȘINDRILĂ: scândurele pentru acoperiș', 312, 320, '#fde68a', 17)];
const OBSTE = [ob('b1', '🌳', 'pădurea satului', 112, 130, 80), ob('b2', '🐑', 'pășunea satului', 312, 130, 80), ob('b3', '🧓', 'cnezul', 512, 130, 80), et('b4', 'OBȘTEA: comunitatea sătenilor', 312, 270, '#fde68a', 19), et('b5', 'mulți țărani lucrau și pământul unui nobil', 312, 320, '#fffbea', 17)];
const FORTIF = [ob('f1', '⛪', 'biserica', 112, 130, 80), ob('f2', '🧱', 'ziduri și turnuri', 312, 130, 80), ob('f3', '🥓', 'cămări cu provizii', 512, 130, 80), et('f4', 'biserica fortificată a satului', 312, 290, '#fde68a', 20)];
const UNESCO = [ob('u1', '🏰', 'Biertan', 112, 130, 80), ob('u2', '🏰', 'Prejmer', 312, 130, 80), ob('u3', '🏰', 'Viscri', 512, 130, 80), et('u4', 'în patrimoniul UNESCO', 312, 290, '#bbf7d0', 22)];

// Orașul medieval
const ORAS = [ob('o1', '🧱', 'ziduri', 90, 130, 70), ob('o2', '🗼', 'turnuri', 236, 130, 70), ob('o3', '🚪', 'porți', 388, 130, 70), ob('o4', '🏛️', 'piața', 535, 130, 70), et('o5', 'ORAȘUL: lângă cetăți, drumuri și târguri', 312, 290, '#fde68a', 19)];
const PIATA = [ob('p1', '🛒', 'târgul', 112, 130, 80), ob('p2', '⛪', 'biserica mare', 312, 130, 80), ob('p3', '🏛️', 'Casa Sfatului', 512, 130, 80), et('p4', 'străzi înguste, case lipite', 312, 290, '#fffbea', 20)];
const SFAT = [ob('j1', '👥', 'orășenii aleg', 170, 130, 90), ob('j2', '⚖️', 'sfatul și judele', 460, 130, 90), et('j3', 'orașul își alegea conducătorii', 312, 290, '#bbf7d0', 20)];

// Meșteșugari și negustori
const BREASLA = [ob('k1', '🥾', 'cizmarii', 112, 130, 80), ob('k2', '🔨', 'fierarii', 312, 130, 80), ob('k3', '🧵', 'croitorii', 512, 130, 80), et('k4', 'BREASLA: meșteșugarii de același fel', 312, 270, '#bbf7d0', 19), et('k5', 'reguli: cum se lucrează, cât costă', 312, 320, '#fffbea', 17)];
const TREPTE = [ob('e1', '🧒', 'ucenic: învață', 112, 130, 80), { k: 'e2', w: '➜', x: 212, y: 130, m: 40, c: '#86efac' }, ob('e3', '🧑', 'calfă: lucrează', 312, 130, 80), { k: 'e4', w: '➜', x: 412, y: 130, m: 40, c: '#86efac' }, ob('e5', '🧔', 'meșter: are atelier', 512, 130, 80), et('e6', 'treptele meseriei în breaslă', 312, 290, '#fde68a', 20)];
const TURNURI = [ob('w1', '🗼', 'Turnul Cizmarilor', 112, 130, 80), ob('w2', '🗼', 'Turnul Croitorilor', 312, 130, 80), ob('w3', '🧱', 'Bastionul Țesătorilor', 512, 130, 80), et('w4', 'breslele apărau turnuri din zid', 312, 270, '#fde68a', 20), et('w5', 'la Sighișoara și la Brașov', 312, 320, '#fffbea', 18)];
const TARG = [ob('t1', '🧑‍🌾', 'sătenii: grâu, lână, brânză', 170, 130, 90), ob('t2', '🧑‍💼', 'negustorii: postav, sare, unelte', 460, 130, 90), et('t3', 'POSTAV: stofă groasă de lână', 312, 270, '#fffbea', 18), et('t4', 'la târg se întâlneau toți', 312, 320, '#bbf7d0', 19)];
const ORASE = [ob('c1', '🕰️', 'Turnul cu Ceas, Sighișoara', 112, 130, 80), ob('c2', '🏛️', 'Casa Sfatului, Brașov', 312, 130, 80), ob('c3', '⛪', 'Biserica Neagră, Brașov', 512, 130, 80), et('c4', 'clădiri medievale care se văd și azi', 312, 290, '#fffbea', 20)];

// Exersăm
const SORT = [et('o6', 'obștea și cnezul', 160, 50, '#ffffff', 18), et('o7', 'breasla fierarilor', 460, 50, '#ffffff', 18), et('o8', 'zid cu porți', 160, 110, '#ffffff', 18), et('o9', 'ogoare și pășuni', 460, 110, '#ffffff', 18), et('o10', 'Casa Sfatului', 160, 170, '#ffffff', 18), et('o11', 'șura și grajdul', 460, 170, '#ffffff', 18), et('o12', 'SAT', 160, 280, '#bbf7d0', 26), et('o13', 'ORAȘ', 460, 280, '#fde68a', 26)];

// Capcane
const ATUNCI = [ob('z1', '🕯️', 'lumânări, nu becuri', 112, 130, 80), ob('z2', '🪨', 'străzi înguste', 312, 130, 80), ob('z3', '🚪', 'porți închise noaptea', 512, 130, 80), et('z4', 'orașul medieval nu era ca azi', 312, 290, '#fecaca', 20)];
const DOI_V = [et('d1', 'Moldova, Țara Românească: voievodul = domnul țării', 312, 100, '#fffbea', 17), et('d2', 'Transilvania: voievodul era numit de regele Ungariei', 312, 170, '#fffbea', 17), et('d3', 'același cuvânt, alt înțeles', 312, 270, '#fecaca', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre Transilvania din Evul Mediu: ce popoare trăiau acolo, cum era viața la sat și cum arăta un oraș cu ziduri, turnuri și bresle.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Bunicii mei din Brașov îi spun orașului și Kronstadt. De ce are două nume?' },
  { c: 'B', poza: 'arata', t: 'Are chiar trei! În Transilvania trăiesc de multe sute de ani mai multe popoare, iar fiecare a dat orașelor un nume în limba lui. Kronstadt este numele german al Brașovului.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: în Evul Mediu, vremea voievozilor și a cetăților, românii trăiau în trei țări: Țara Românească, Moldova și Transilvania, numită și Ardeal.', s: { obiecte: TARI } },
  { c: 'B', poza: 'arata', t: 'Transilvania nu avea un domn al ei, ca celelalte două. Făcea parte din regatul Ungariei. Regele numea acolo un conducător, voievodul. Iancu de Hunedoara, despre care am învățat, a fost voievod al Transilvaniei.', s: { obiecte: VOIEVOD } },
  { c: 'B', q: { text: 'Ce alt nume are Transilvania?', var: ['Ardeal', 'Banat', 'Muntenia'], corect: 'Ardeal', bine: 'Corect! Transilvania se mai numește Ardeal.', rau: 'Muntenia este o parte a Țării Românești. Transilvania se mai numește Ardeal.' }, s: { obiecte: TARI } },
  { c: 'B', q: { text: 'Din ce regat făcea parte Transilvania în Evul Mediu?', var: ['din regatul Ungariei', 'din Imperiul Roman', 'din regatul Franței'], corect: 'din regatul Ungariei', bine: 'Bravo! Iar regele Ungariei numea voievodul Transilvaniei.', rau: 'Transilvania făcea parte din regatul Ungariei, iar regele numea acolo un voievod.' }, s: { obiecte: VOIEVOD } },

  // Popoarele Transilvaniei
  { cap: 2, c: 'B', poza: 'arata', t: 'Multietnic înseamnă că într-un loc trăiesc împreună oameni din mai multe popoare, adică din mai multe etnii. În Transilvania medievală trăiau românii, maghiarii, sașii și secuii.', s: { obiecte: MULTI } },
  { c: 'B', poza: 'arata', t: 'Românii erau cei mai vechi locuitori și cei mai mulți. Trăiau mai ales la sate. În unele văi formau mici țări, conduse de cnezi și voievozi: Țara Hațegului, Țara Făgărașului sau Maramureșul.', s: { obiecte: ROMANI } },
  { c: 'B', poza: 'arata', t: 'Maghiarii s-au așezat aici odată cu stăpânirea regilor Ungariei. Mulți dintre nobili, stăpânii de pământuri și de cetăți, erau maghiari, dar erau și mulți țărani maghiari.', s: { obiecte: MAGHIARI } },
  { c: 'B', poza: 'arata', t: 'Sașii au fost chemați de regii Ungariei din ținuturile germane, acum mai bine de opt sute de ani. Erau meșteșugari, negustori și țărani pricepuți. Ei au întemeiat orașe ca Sibiu, Brașov, Bistrița, Sighișoara și Mediaș.', s: { obiecte: SASI } },
  { c: 'B', poza: 'arata', t: 'Secuii au fost așezați în răsăritul Transilvaniei, ca să păzească hotarele. Erau oșteni, iar pentru asta aveau anumite drepturi și libertăți.', s: { obiecte: SECUI } },
  { c: 'B', q: { text: 'Ce înseamnă „multietnic”?', var: ['mai multe popoare trăiesc împreună', 'un singur popor', 'un loc fără oameni'], corect: 'mai multe popoare trăiesc împreună', bine: 'Corect! În Transilvania trăiau împreună români, maghiari, sași și secui.', rau: 'Multi înseamnă mulți, iar etnie înseamnă popor. Multietnic: mai multe popoare trăiesc împreună.' }, s: { obiecte: cu(MULTI, 'm5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine i-a chemat pe sași în Transilvania?', var: ['regii Ungariei', 'domnii Moldovei', 'sultanii otomani'], corect: 'regii Ungariei', bine: 'Bravo! Sașii au venit din ținuturile germane, chemați de regii Ungariei.', rau: 'Sașii au fost chemați de regii Ungariei, din ținuturile germane.' }, s: { obiecte: SASI } },
  { c: 'B', q: { text: 'Ce rol aveau secuii?', var: ['păzeau hotarele de răsărit', 'construiau corăbii', 'scriau cronici'], corect: 'păzeau hotarele de răsărit', bine: 'Corect! Secuii erau oșteni și păzeau hotarele.', rau: 'Secuii au fost așezați în răsăritul Transilvaniei, ca să păzească hotarele.' }, s: { obiecte: SECUI } },
  { c: 'C', poza: 'gandeste', t: 'Și cum se înțelegeau oamenii, dacă vorbeau limbi diferite?' },
  { c: 'B', poza: 'arata', t: 'Mulți învățau și limba vecinilor. Se întâlneau la târg și munceau unii lângă alții. De aceea, orașele au nume în trei limbi. Chiar și Transilvania are un nume german: Siebenbürgen, adică șapte cetăți.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Cum se numește în germană orașul Sibiu?', var: ['Hermannstadt', 'Kronstadt', 'Nagyszeben'], corect: 'Hermannstadt', bine: 'Bravo! Kronstadt e Brașovul, iar Nagyszeben e numele maghiar al Sibiului.', rau: 'Kronstadt este Brașovul, iar Nagyszeben e numele maghiar al Sibiului. În germană, Sibiul se numește Hermannstadt.' }, s: { obiecte: cu(NUME, 'n2', { lumina: true }) } },

  // Satul medieval
  { cap: 3, c: 'B', poza: 'arata', t: 'Cei mai mulți oameni trăiau la sat. Casele erau din lemn sau din lut amestecat cu paie, acoperite cu paie sau cu șindrilă, adică scândurele mici. Lângă casă erau grajdul, șura și grădina.', s: { obiecte: GOSP } },
  { c: 'B', poza: 'arata', t: 'Sătenii lucrau ogoarele: semănau grâu, orz și mei. Creșteau oi, vaci și porci. Femeile torceau și țeseau lâna și inul, iar hainele se făceau în casă. Aproape tot ce le trebuia își făceau singuri.', s: { obiecte: SAT } },
  { c: 'B', q: { text: 'Cu ce se ocupau mai ales sătenii?', var: ['cu munca pământului și creșterea animalelor', 'cu negoțul pe mare', 'cu tipărirea cărților'], corect: 'cu munca pământului și creșterea animalelor', bine: 'Corect! Satul trăia din ogoare și din animale.', rau: 'La sat, oamenii lucrau mai ales pământul și creșteau animale.' }, s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Pădurea și pășunea erau folosite de toți sătenii împreună. Comunitatea satului se numea obște, iar satele românești aveau în frunte un cnez. Mulți țărani lucrau și pe pământul unui nobil și îi dădeau o parte din recoltă.', s: { obiecte: OBSTE } },
  { c: 'B', q: { text: 'Ce era obștea?', var: ['comunitatea sătenilor', 'zidul orașului', 'un turn al breslei'], corect: 'comunitatea sătenilor', bine: 'Bravo! Obștea folosea împreună pădurea și pășunea.', rau: 'Obștea era comunitatea sătenilor, care foloseau împreună pădurea și pășunea.' }, s: { obiecte: cu(OBSTE, 'b4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În satele lor, sașii au înconjurat bisericile cu ziduri groase și turnuri. În ziduri erau cămări, unde fiecare familie își păstra provizii. Când venea un pericol, tot satul se adăpostea acolo.', s: { obiecte: FORTIF } },
  { c: 'B', poza: 'arata', t: 'Acestea sunt bisericile fortificate. Unele, ca cele de la Biertan, Prejmer și Viscri, fac parte azi din patrimoniul UNESCO, adică sunt ocrotite ca o comoară a întregii lumi.', s: { obiecte: UNESCO } },
  { c: 'B', q: { text: 'La ce foloseau zidurile bisericilor fortificate?', var: ['la adăpostirea satului la nevoie', 'la jocuri cu mingea', 'la păstrarea zăpezii'], corect: 'la adăpostirea satului la nevoie', bine: 'Corect! Când venea un pericol, sătenii se adăposteau între ziduri, cu proviziile lor.', rau: 'Zidurile groase îi apărau pe oameni. La nevoie, tot satul se adăpostea acolo.' }, s: { obiecte: FORTIF } },

  // Orașul medieval
  { cap: 4, c: 'B', poza: 'arata', t: 'Orașele au apărut lângă cetăți, la răscruci de drumuri sau acolo unde se ținea un târg. Erau înconjurate de ziduri groase, cu turnuri și porți, care se închideau noaptea.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'În mijloc era piața, cu târgul, cu o biserică mare și cu Casa Sfatului, unde se adunau conducătorii orașului. Străzile erau înguste, iar casele, lipite una de alta.', s: { obiecte: PIATA } },
  { c: 'C', poza: 'gandeste', t: 'Și cine conducea orașul? Tot voievodul?' },
  { c: 'B', poza: 'arata', t: 'Orașele aveau o anumită libertate. Orășenii își alegeau conducătorii: un sfat de oameni pricepuți, cu un jude în frunte. Așa hotărau singuri multe lucruri despre orașul lor.', s: { obiecte: SFAT } },
  { c: 'B', q: { text: 'Ce se afla de obicei în mijlocul orașului medieval?', var: ['piața', 'o pădure', 'un lac mare'], corect: 'piața', bine: 'Bravo! În piață se țineau târgurile, iar alături era Casa Sfatului.', rau: 'În mijlocul orașului era piața, cu târgul și cu Casa Sfatului.' }, s: { obiecte: PIATA } },
  { c: 'B', q: { text: 'De ce aveau orașele ziduri, turnuri și porți?', var: ['ca să fie apărate', 'ca să oprească vântul', 'ca să țină caldă piața'], corect: 'ca să fie apărate', bine: 'Corect! Zidurile și porțile închise noaptea apărau orășenii.', rau: 'Zidurile, turnurile și porțile erau pentru apărarea orașului.' }, s: { obiecte: ORAS } },

  // Meșteșugari și negustori
  { cap: 5, c: 'B', poza: 'arata', t: 'La oraș trăiau mai ales meșteșugari și negustori. Meșteșugarii de același fel se uneau într-o breaslă: a cizmarilor, a fierarilor, a croitorilor. Breasla stabilea reguli: cum se lucrează și cât costă un lucru.', s: { obiecte: BREASLA } },
  { c: 'B', poza: 'arata', t: 'Un copil care învăța meseria era ucenic. Apoi devenea calfă și lucra la un meșter. Ca să ajungă meșter, trebuia să facă singur un lucru foarte bine lucrat, apreciat de breaslă.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Care este ordinea corectă a treptelor unei meserii?', var: ['ucenic, calfă, meșter', 'meșter, calfă, ucenic', 'calfă, ucenic, meșter'], corect: 'ucenic, calfă, meșter', bine: 'Corect! Întâi înveți, apoi lucrezi la un meșter, iar la urmă ai atelierul tău.', rau: 'Mai întâi ești ucenic și înveți, apoi calfă și lucrezi, iar la urmă meșter.' }, s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Breslele ajutau și la apărarea orașului: fiecare păzea un turn din zid. La Sighișoara sunt și azi Turnul Cizmarilor și Turnul Croitorilor, iar la Brașov, Bastionul Țesătorilor.', s: { obiecte: TURNURI } },
  { c: 'B', poza: 'arata', t: 'Negustorii duceau mărfuri din oraș în oraș, chiar și în Țara Românească și în Moldova. La târg, sătenii aduceau grâu, lână și brânză, iar negustorii aduceau postav, adică stofă groasă, sare și unelte.', s: { obiecte: TARG } },
  { c: 'B', poza: 'arata', t: 'Din acea vreme au rămas multe clădiri: Turnul cu Ceas din Sighișoara, Casa Sfatului și Biserica Neagră din Brașov. Centrul vechi al Sighișoarei este și el în patrimoniul UNESCO.', s: { obiecte: ORASE } },
  { c: 'B', q: { text: 'Cum se numea gruparea meșteșugarilor de același fel?', var: ['breaslă', 'obște', 'cronică'], corect: 'breaslă', bine: 'Bravo! Cizmarii aveau breasla lor, fierarii pe a lor, și tot așa.', rau: 'Obștea era comunitatea satului. Meșteșugarii de același fel se uneau într-o breaslă.' }, s: { obiecte: BREASLA } },
  { c: 'B', q: { text: 'În ce oraș se află Turnul cu Ceas?', var: ['Sighișoara', 'Constanța', 'Suceava'], corect: 'Sighișoara', bine: 'Corect! Turnul cu Ceas este simbolul Sighișoarei.', rau: 'Turnul cu Ceas este în Sighișoara, un oraș întemeiat de sași.' }, s: { obiecte: ORASE } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum sortăm. Ce ține de sat și ce ține de oraș? Uită-te la cele șase cartonașe de pe tablă.', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Obștea, ogoarele, șura și grajdul sunt de la sat. Breasla, zidul cu porți și Casa Sfatului sunt de la oraș!', s: { obiecte: SORT } },
  { c: 'B', q: { text: 'Casa Sfatului ține de:', var: ['oraș', 'sat'], corect: 'oraș', bine: 'Corect! Acolo se adunau conducătorii orașului.', rau: 'Casa Sfatului era în piața orașului. Acolo se adunau sfatul și judele.' }, s: { obiecte: cu(SORT, 'o10', { lumina: true }) } },
  { c: 'B', q: { text: 'Brașov, Brassó și Kronstadt sunt:', var: ['același oraș, în trei limbi', 'trei orașe diferite', 'trei sate vecine'], corect: 'același oraș, în trei limbi', bine: 'Bravo! Românește, maghiară și germană: același Brașov.', rau: 'Sunt trei nume ale aceluiași oraș, Brașovul: în română, în maghiară și în germană.' }, s: { obiecte: cu(NUME, 'n1', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: orașul medieval nu era ca orașele de azi. Nu existau curent electric și mașini. Străzile erau înguste, iar noaptea porțile se închideau.', s: { obiecte: ATUNCI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: biserica fortificată nu era castelul unui nobil. Era a întregului sat, iar zidurile ei îi apărau pe toți sătenii.', s: { obiecte: FORTIF } },
  { c: 'B', q: { text: 'Biserica fortificată a sașilor era:', var: ['a întregului sat', 'castelul unui nobil', 'casa regelui'], corect: 'a întregului sat', bine: 'Bravo! Toți sătenii o apărau și se adăposteau în ea.', rau: 'Biserica fortificată era a satului. Zidurile ei îi apărau pe toți sătenii.' }, s: { obiecte: FORTIF } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvântul voievod. În Moldova și în Țara Românească, voievodul era chiar domnul țării. În Transilvania, voievodul era numit de regele Ungariei și conducea în numele lui.', s: { obiecte: DOI_V } },
  { c: 'B', q: { text: 'Voievodul Transilvaniei era numit de:', var: ['regele Ungariei', 'obștea satului', 'breasla fierarilor'], corect: 'regele Ungariei', bine: 'Corect! Transilvania făcea parte din regatul Ungariei.', rau: 'Transilvania făcea parte din regatul Ungariei, iar voievodul ei era numit de rege.' }, s: { obiecte: DOI_V } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Transilvania medievală.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Transilvania (Ardealul): în regatul Ungariei, cu un voievod numit de rege.', 'Multietnic: români, maghiari, sași și secui trăiau împreună.', 'Sașii: chemați din ținuturile germane; au întemeiat orașe. Secuii: paza hotarelor.', 'Satul: ogoare, animale, obștea și cnezul; biserici fortificate.', 'Orașul: ziduri, turnuri, porți, piață, Casa Sfatului; sfatul și judele.', 'Meșteșugarii, în bresle: ucenic, calfă, meșter. Negustorii și târgul.', 'Orașele au nume în trei limbi: Brașov – Brassó – Kronstadt.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['multietnic: cu mai multe popoare, împreună', 'obște: comunitatea sătenilor', 'cnez: conducătorul unui sat românesc', 'breaslă: meșteșugarii de același fel', 'calfă: meșteșugar care lucrează la un meșter', 'biserică fortificată: biserică înconjurată de ziduri'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'În Evul Mediu, Transilvania (Ardealul) făcea parte din regatul Ungariei și era condusă de un voievod numit de rege.',
    'Transilvania era un spațiu multietnic: acolo trăiau împreună români, maghiari, sași și secui.',
    'Românii erau cei mai vechi locuitori și cei mai mulți; sașii, chemați din ținuturile germane, au întemeiat orașe; secuii păzeau hotarele de răsărit.',
    'Satul: case de lemn, ogoare, animale; obștea folosea împreună pădurea și pășunea; satele românești aveau în frunte un cnez.',
    'Sașii și-au înconjurat bisericile cu ziduri: bisericile fortificate (Biertan, Prejmer, Viscri) adăposteau tot satul la nevoie.',
    'Orașul: ziduri, turnuri, porți, piața cu târgul și Casa Sfatului; orășenii își alegeau sfatul și judele.',
    'Meșteșugarii de același fel formau o breaslă; treptele meseriei: ucenic, calfă, meșter.',
    'Orașele au nume în trei limbi: Brașov – Brassó – Kronstadt, Sibiu – Nagyszeben – Hermannstadt.',
  ],
  cuvinte: [
    { cuvant: 'multietnic', sens: 'loc în care trăiesc împreună oameni din mai multe popoare' },
    { cuvant: 'obște', sens: 'comunitatea sătenilor' },
    { cuvant: 'cnez', sens: 'conducătorul unui sat românesc' },
    { cuvant: 'breaslă', sens: 'asociația meșteșugarilor de același fel' },
    { cuvant: 'calfă', sens: 'meșteșugar care lucrează în atelierul unui meșter' },
    { cuvant: 'biserică fortificată', sens: 'biserică înconjurată de ziduri și turnuri de apărare' },
  ],
  intrebari: [
    { q: 'Ce popoare trăiau în Transilvania medievală?', r: 'Românii, maghiarii, sașii și secuii.' },
    { q: 'Cum se numea gruparea meșteșugarilor de același fel?', r: 'Breaslă (cu ucenici, calfe și meșteri).' },
    { q: 'La ce foloseau bisericile fortificate?', r: 'La nevoie, tot satul se adăpostea între zidurile lor, cu provizii.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În Transilvania trăiau împreună români, maghiari, sași și secui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce înseamnă „multietnic”?', null, 'mai multe popoare împreună', ['un singur popor', 'un oraș gol'], 'Multietnic: oameni din mai multe popoare trăiesc împreună.'),
    e('Din ce erau făcute mai ales casele de la sat?', null, 'din lemn', ['din sticlă', 'din beton'], 'Casele erau din lemn sau din lut amestecat cu paie.'),
    e('Ce înconjura orașul medieval?', null, 'ziduri cu turnuri', ['un ocean', 'un deșert'], 'Orașele aveau ziduri, turnuri și porți.'),
    e('Care popor NU trăia în Transilvania medievală?', null, 'galii', ['sașii', 'secuii'], 'Galii trăiau demult, în Franța de azi.'),
    // mediu
    e('Din ce ținuturi au venit sașii?', null, 'din ținuturile germane', ['din Grecia', 'din Egipt'], 'Sașii au fost chemați de regii Ungariei din ținuturile germane.'),
    e('Cine conducea satele românești?', null, 'cnezul', ['sultanul', 'breasla'], 'Satele românești erau conduse de cnezi.'),
    e('Ce se păstra în cămările din zidurile bisericilor fortificate?', null, 'provizii', ['corăbii', 'cronici'], 'Fiecare familie își păstra acolo provizii.'),
    e('Unde se adunau conducătorii orașului?', null, 'în Casa Sfatului', ['în grajd', 'în biserica fortificată'], 'Sfatul și judele se adunau în Casa Sfatului.'),
    e('Ce era calfa?', null, 'un meșteșugar care lucra la un meșter', ['conducătorul satului', 'un turn'], 'Ucenicul învăța, calfa lucra la un meșter.'),
    e('Cum se numește în germană orașul Brașov?', null, 'Kronstadt', ['Hermannstadt', 'Brassó'], 'Kronstadt e numele german, Brassó e cel maghiar.'),
    // de gândire
    e('De ce se numește un turn din Sighișoara „Turnul Cizmarilor”?', null, 'îl păzea breasla cizmarilor', ['acolo se vindeau cizme', 'avea formă de cizmă'], 'Fiecare breaslă păzea câte un turn din zidul orașului.'),
    e('De ce au unele orașe din Transilvania trei nume?', null, 'acolo au trăit mai multe popoare', ['și-au schimbat locul', 'au fost construite de trei ori'], 'Fiecare popor a dat orașului un nume în limba lui.'),
    e('Cine numea voievodul Transilvaniei?', null, 'regele Ungariei', ['domnul Moldovei', 'obștea satului'], 'Transilvania făcea parte din regatul Ungariei.'),
    e('Unde se întâlneau oamenii din toate popoarele Transilvaniei?', null, 'la târg', ['doar în castele', 'nicăieri'], 'La târg veneau toți: săteni, meșteșugari, negustori.'),
  ];
}
