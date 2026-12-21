// Istorie, clasa a IV-a (varianta Completă): Transilvania – spațiu multietnic; satul și orașul medieval, pe larg.
// Multietnic; românii (de demult, mai ales la sate, „țări” conduse de cnezi și voievozi: Hațeg, Făgăraș, Maramureș),
// maghiarii, sașii (coloniști germani chemați de regii Ungariei, orașe), secuii (paza hotarelor de răsărit); numele
// orașelor în trei limbi; satul: casa de lemn, ogoarele, animalele, obștea și cnezul, biserica fortificată a sașilor;
// orașul: ziduri, turnuri, porți închise noaptea, piața și târgul, negustorii, breslele (ucenic – calfă – meșter), turnurile
// breslelor, Casa Sfatului din Brașov, Turnul cu Ceas din Sighișoara; exersăm: sortăm sat/oraș, numele orașelor, drumul
// ucenicului; capcane: orașul medieval nu era ca azi, biserica fortificată nu e castelul unui nobil, popoarele nu trăiau
// despărțite (târgul, negoțul); aplicăm: o plimbare printr-un oraș vechi și respectul pentru colegii de alte etnii.
// Varianta De bază: cl4-istorie-transilvania-medievala. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-transilvania-medievala-complet', baza: 'cl4-istorie-transilvania-medievala', titlu: 'Transilvania – spațiu multietnic. Satul și orașul medieval', icon: '🏘️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-transilvania-medievala'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// Pornim
const START = [ob('s1', '🏘️', 'satul', 200, 140, 100), ob('s2', '🏰', 'orașul', 430, 140, 100), et('s3', 'Transilvania în Evul Mediu', 312, 290, '#fde68a', 22)];
const NUME = [et('n0', 'același oraș, trei nume', 312, 50, '#fde68a', 22), et('n1', 'Brașov – Brassó – Kronstadt', 312, 120, '#ffffff', 21), et('n2', 'Sibiu – Nagyszeben – Hermannstadt', 312, 180, '#ffffff', 21), et('n3', 'Cluj – Kolozsvár – Klausenburg', 312, 240, '#ffffff', 21), et('n4', 'românește – maghiară – germană', 312, 310, '#fffbea', 18)];

// Descoperim
const MULTI = [ob('m1', '🧑‍🌾', 'români', 90, 130, 70), ob('m2', '🧑‍🌾', 'maghiari', 236, 130, 70), ob('m3', '🧑‍🌾', 'sași', 388, 130, 70), ob('m4', '🧑‍🌾', 'secui', 535, 130, 70), et('m5', 'MULTIETNIC: mai multe popoare, împreună', 312, 290, '#bbf7d0', 20)];
const ROMANI = [et('r1', 'Țara Hațegului', 160, 90, '#ffffff', 19), et('r2', 'Țara Făgărașului', 450, 90, '#ffffff', 19), et('r3', 'Maramureș', 312, 160, '#ffffff', 19), et('r4', '„țări” românești, cu cnezi și voievozi', 312, 280, '#fde68a', 19)];
const SASI_SECUI = [ob('x1', '🏰', 'sașii: orașe și biserici fortificate', 170, 130, 90), ob('x2', '🛡️', 'secuii: paza hotarelor', 460, 130, 90), et('x3', 'chemați sau așezați de regii Ungariei', 312, 290, '#fffbea', 19)];
const SAT = [ob('a1', '🛖', 'case de lemn', 90, 130, 70), ob('a2', '🌾', 'ogoare', 236, 130, 70), ob('a3', '🐄', 'animale', 388, 130, 70), ob('a4', '🧶', 'țesut în casă', 535, 130, 70), et('a5', 'SATUL: munca pământului', 312, 290, '#bbf7d0', 22)];
const OBSTE = [ob('b1', '🌳', 'pădurea satului', 112, 130, 80), ob('b2', '🐑', 'pășunea satului', 312, 130, 80), ob('b3', '🧓', 'cnezul', 512, 130, 80), et('b4', 'OBȘTEA: satul folosea împreună pădurea și pășunea', 312, 290, '#fde68a', 17)];
const FORTIF = [ob('f1', '⛪', 'biserica', 112, 130, 80), ob('f2', '🧱', 'ziduri și turnuri în jur', 312, 130, 80), ob('f3', '🥓', 'cămări cu provizii', 512, 130, 80), et('f4', 'biserici fortificate: Biertan, Prejmer, Viscri', 312, 290, '#fde68a', 18)];
const ORAS = [ob('o1', '🧱', 'ziduri', 90, 130, 70), ob('o2', '🗼', 'turnuri', 236, 130, 70), ob('o3', '🚪', 'porți', 388, 130, 70), ob('o4', '🏛️', 'piața', 535, 130, 70), et('o5', 'ORAȘUL: meșteșugari și negustori', 312, 290, '#fde68a', 21)];
const TARG = [ob('t1', '🛒', 'târgul', 112, 130, 80), ob('t2', '🧑‍🌾', 'sătenii vin cu grâu, lână, brânză', 312, 130, 80), ob('t3', '🧑‍💼', 'negustorii aduc postav și sare', 512, 130, 80), et('t4', 'la târg se întâlneau toți', 312, 290, '#bbf7d0', 20)];
const BREASLA = [ob('k1', '🥾', 'cizmarii', 112, 130, 80), ob('k2', '🔨', 'fierarii', 312, 130, 80), ob('k3', '🧵', 'croitorii', 512, 130, 80), et('k4', 'BREASLA: meșteșugarii de același fel', 312, 290, '#bbf7d0', 20)];
const TREPTE = [ob('u1', '🧒', 'ucenic: învață', 112, 130, 80), { k: 'u2', w: '➜', x: 212, y: 130, m: 40, c: '#86efac' }, ob('u3', '🧑', 'calfă: lucrează', 312, 130, 80), { k: 'u4', w: '➜', x: 412, y: 130, m: 40, c: '#86efac' }, ob('u5', '🧔', 'meșter: are atelier', 512, 130, 80), et('u6', 'treptele meseriei în breaslă', 312, 290, '#fde68a', 20)];
const ORASE = [ob('c1', '🕰️', 'Turnul cu Ceas, Sighișoara', 170, 130, 90), ob('c2', '🏛️', 'Casa Sfatului, Brașov', 460, 130, 90), et('c3', 'clădiri medievale care se văd și azi', 312, 290, '#fffbea', 20)];

// Exersăm
const SORT = [et('o6', 'ogoare și pășuni', 160, 60, '#ffffff', 18), et('o7', 'breasla fierarilor', 460, 60, '#ffffff', 18), et('o8', 'zid cu porți', 160, 120, '#ffffff', 18), et('o9', 'obștea și cnezul', 460, 120, '#ffffff', 18), et('o10', 'SAT', 160, 250, '#bbf7d0', 26), et('o11', 'ORAȘ', 460, 250, '#fde68a', 26)];

// Capcane și Aplicăm
const ATUNCI = [ob('w1', '🕯️', 'lumânări, nu becuri', 112, 130, 80), ob('w2', '🪨', 'străzi înguste, de piatră', 312, 130, 80), ob('w3', '🚪', 'porți închise noaptea', 512, 130, 80), et('w4', 'orașul medieval nu era ca azi', 312, 290, '#fecaca', 20)];
const PLIMBARE = [ob('p1', '🧱', 'caut zidurile', 112, 130, 80), ob('p2', '🗼', 'număr turnurile', 312, 130, 80), ob('p3', '🪧', 'citesc numele străzilor', 512, 130, 80), et('p4', 'plimbare printr-un oraș vechi', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi ne plimbăm prin Transilvania din Evul Mediu. Vom afla cine trăia acolo, cum era viața la sat și cum arăta un oraș cu ziduri și turnuri.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Bunicii mei din Brașov îi spun orașului și altfel, într-o limbă pe care n-o înțeleg.' },
  { c: 'B', poza: 'arata', t: 'Pentru că în Transilvania trăiesc de multe sute de ani mai multe popoare, și fiecare a dat orașelor numele lui. Uite: același oraș are un nume românesc, unul maghiar și unul german.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'De ce au unele orașe din Transilvania trei nume?', var: ['au trăit acolo mai multe popoare', 'și-au schimbat locul de trei ori', 'au fost construite de trei ori'], corect: 'au trăit acolo mai multe popoare', bine: 'Corect! Românii, maghiarii și sașii au dat fiecare orașului un nume în limba lor.', rau: 'Orașele nu s-au mutat. Fiecare popor care trăia acolo le-a dat un nume în limba lui.' }, s: { obiecte: NUME } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Multietnic înseamnă că acolo trăiesc împreună oameni din mai multe popoare. În Evul Mediu, în Transilvania trăiau românii, maghiarii, sașii și secuii. Ținutul făcea atunci parte din regatul Ungariei și era condus de un voievod.', s: { obiecte: MULTI } },
  { c: 'B', poza: 'arata', t: 'Românii trăiau aici de foarte demult, mai ales la sate. În unele văi formau mici țări, conduse de cnezi și voievozi: Țara Hațegului, Țara Făgărașului sau Maramureșul.', s: { obiecte: ROMANI } },
  { c: 'B', poza: 'arata', t: 'Sașii au fost chemați de regii Ungariei din ținuturile germane. Au întemeiat orașe și sate bogate. Secuii au fost așezați în răsăritul Transilvaniei, ca să păzească hotarele.', s: { obiecte: SASI_SECUI } },
  { c: 'B', q: { text: 'Ce rol aveau secuii?', var: ['păzeau hotarele de răsărit', 'construiau corăbii', 'scriau cronici'], corect: 'păzeau hotarele de răsărit', bine: 'Bravo! Secuii au fost așezați în răsărit, ca să păzească hotarele.', rau: 'Secuii au fost așezați în răsăritul Transilvaniei, ca să păzească hotarele.' }, s: { obiecte: cu(SASI_SECUI, 'x2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cei mai mulți oameni trăiau la sat. Casele erau din lemn, cu acoperiș înalt. Oamenii lucrau ogoarele, creșteau animale și își făceau singuri hainele, țesând lâna și inul.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Pădurea și pășunea satului erau folosite de toți împreună. Această comunitate a sătenilor se numea obște. Satele românești aveau în frunte un cnez.', s: { obiecte: OBSTE } },
  { c: 'B', poza: 'arata', t: 'În satele lor, sașii au înconjurat bisericile cu ziduri groase și turnuri. În ziduri aveau cămări, în care fiecare familie își păstra provizii. Când venea un pericol, tot satul se adăpostea acolo. Așa sunt bisericile fortificate de la Biertan, Prejmer sau Viscri.', s: { obiecte: FORTIF } },
  { c: 'B', q: { text: 'Ce era obștea?', var: ['comunitatea sătenilor', 'zidul orașului', 'un turn al breslei'], corect: 'comunitatea sătenilor', bine: 'Corect! Obștea era comunitatea satului, care folosea împreună pădurea și pășunea.', rau: 'Obștea era comunitatea sătenilor, care foloseau împreună pădurea și pășunea.' }, s: { obiecte: OBSTE } },
  { c: 'B', poza: 'arata', t: 'Orașele erau înconjurate de ziduri, cu turnuri și porți, care se închideau noaptea. În mijloc era piața, unde se țineau târgurile.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'La târg veneau sătenii cu grâu, lână și brânză, iar negustorii aduceau postav, adică stofă, sare sau unelte. Acolo se întâlneau oameni din toate popoarele Transilvaniei.', s: { obiecte: TARG } },
  { c: 'B', poza: 'arata', t: 'În oraș trăiau mulți meșteșugari. Cei de același fel se uneau într-o breaslă, care stabilea reguli și avea grijă ca lucrul să fie bine făcut. Multe bresle păzeau câte un turn din zidul orașului: turnul cizmarilor, al fierarilor, al croitorilor.', s: { obiecte: BREASLA } },
  { c: 'B', poza: 'arata', t: 'Un copil care învăța meseria era ucenic. După câțiva ani devenea calfă și lucra în atelierul unui meșter. Ca să devină el însuși meșter, trebuia să facă un lucru foarte bine lucrat, care să fie apreciat de breaslă.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Cum se numea copilul care învăța o meserie într-un atelier?', var: ['ucenic', 'meșter', 'cnez'], corect: 'ucenic', bine: 'Bravo! Ucenicul învăța, calfa lucra, iar meșterul conducea atelierul.', rau: 'Meșterul conducea atelierul, iar cnezul conducea satul. Cel care învăța meseria era ucenicul.' }, s: { obiecte: cu(TREPTE, 'u1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Multe clădiri din acea vreme se văd și azi: Turnul cu Ceas din Sighișoara sau Casa Sfatului din Brașov, unde se adunau conducătorii orașului.', s: { obiecte: ORASE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortăm. Ce ține de sat și ce ține de oraș? Ogoarele și pășunile, breasla fierarilor, zidul cu porți, obștea și cnezul.', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Ogoarele, obștea și cnezul sunt de la sat. Breasla și zidul cu porți sunt de la oraș!' },
  { c: 'B', q: { text: 'Breasla fierarilor ține de:', var: ['oraș', 'sat'], corect: 'oraș', bine: 'Corect! Breslele erau ale meșteșugarilor din orașe.', rau: 'Breslele erau ale meșteșugarilor din orașe. La sat, oamenii lucrau mai ales pământul.' }, s: { obiecte: cu(SORT, 'o7', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește în germană orașul Sibiu?', var: ['Hermannstadt', 'Kronstadt', 'Nagyszeben'], corect: 'Hermannstadt', bine: 'Bravo! Kronstadt e Brașovul, iar Nagyszeben e numele maghiar al Sibiului.', rau: 'Kronstadt este numele german al Brașovului, iar Nagyszeben e numele maghiar al Sibiului. În germană, Sibiu se numește Hermannstadt.' }, s: { obiecte: cu(NUME, 'n2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este ordinea corectă a treptelor unei meserii?', var: ['ucenic, calfă, meșter', 'meșter, calfă, ucenic', 'calfă, ucenic, meșter'], corect: 'ucenic, calfă, meșter', bine: 'Corect! Întâi înveți, apoi lucrezi, iar la urmă conduci atelierul.', rau: 'Mai întâi ești ucenic și înveți, apoi calfă și lucrezi, iar la urmă meșter.' }, s: { obiecte: TREPTE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: orașul medieval nu era ca orașele de azi. Nu existau curent electric și mașini. Străzile erau înguste, casele lipite una de alta, iar noaptea porțile se închideau.', s: { obiecte: ATUNCI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: biserica fortificată nu era castelul unui nobil. Era a întregului sat, iar zidurile ei îi apărau pe toți sătenii.', s: { obiecte: FORTIF } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: multietnic nu înseamnă că popoarele trăiau despărțite, fiecare în colțul lui. Se întâlneau la târg, făceau negoț, învățau unii de la alții și vorbeau adesea mai multe limbi.', s: { obiecte: TARG } },
  { c: 'B', q: { text: 'Biserica fortificată a sașilor era:', var: ['a întregului sat', 'castelul unui nobil', 'o cetate a regelui'], corect: 'a întregului sat', bine: 'Bravo! Toți sătenii o apărau și se adăposteau în ea.', rau: 'Biserica fortificată era a satului. Zidurile ei îi apărau pe toți sătenii.' }, s: { obiecte: FORTIF } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Dacă ajungi într-un oraș vechi din Transilvania, fă-te detectiv: caută zidurile, numără turnurile, citește numele străzilor și ale turnurilor. Multe păstrează numele breslelor de odinioară.', s: { obiecte: PLIMBARE } },
  { c: 'C', poza: 'bucuros', t: 'La Sighișoara am văzut Turnul Cizmarilor și Turnul Croitorilor! Acum știu de ce se numesc așa.' },
  { c: 'B', poza: 'arata', t: 'Și azi, în Transilvania, oameni de mai multe etnii trăiesc împreună, la fel ca atunci. Poate și în clasa ta sunt colegi care vorbesc acasă maghiara sau germana.' },
  { c: 'B', q: { text: 'Un coleg vorbește acasă maghiara. Ce faci?', var: ['îl rog să mă învețe un cuvânt', 'râd de el', 'nu mai vorbesc cu el'], corect: 'îl rog să mă învețe un cuvânt', bine: 'Foarte bine! Așa făceau și oamenii de la târg: învățau unii de la alții.', rau: 'Nu râdem de limba altora. Mai bine îl rogi să te învețe un cuvânt: așa ne îmbogățim amândoi.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Transilvania medievală.', s: { obiecte: [], card: { titlu: '⭐ Transilvania în Evul Mediu', randuri: ['Multietnic: români, maghiari, sași și secui trăiau împreună.', 'Satul: ogoare, animale, obștea și cnezul.', 'Biserica fortificată: tot satul se adăpostea între ziduri.', 'Orașul: ziduri, turnuri, piață, târg; meșteșugarii în bresle.', 'Meseria: ucenic, calfă, meșter.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Transilvania medievală: români, maghiari, sași, secui; satul cu obștea, orașul cu bresle.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă „multietnic”?', null, 'mai multe popoare împreună', ['un singur popor', 'un oraș gol'], 'Multietnic: oameni din mai multe popoare trăiesc împreună.'),
    b('Din ce erau făcute casele de la sat?', null, 'din lemn', ['din sticlă', 'din beton'], 'Casele sătenilor erau din lemn, cu acoperiș înalt.'),
    b('Ce înconjura orașul medieval?', null, 'ziduri cu turnuri', ['un ocean', 'un deșert'], 'Orașele aveau ziduri, turnuri și porți.'),
    // mediu
    e('Cine i-a chemat pe sași în Transilvania?', null, 'regii Ungariei', ['sultanii', 'domnii Moldovei'], 'Sașii au fost chemați de regii Ungariei.'),
    e('Ce se păstra în cămările din zidurile bisericilor fortificate?', null, 'provizii', ['corăbii', 'cronici'], 'Fiecare familie își păstra acolo provizii.'),
    e('Ce era calfa?', null, 'un meșteșugar care lucra la un meșter', ['conducătorul satului', 'un turn'], 'Ucenicul învăța, calfa lucra la un meșter.'),
    // de gândire
    e('De ce se numește un turn din Sighișoara „Turnul Cizmarilor”?', null, 'îl păzea breasla cizmarilor', ['acolo se vindeau cizme', 'avea formă de cizmă'], 'Multe bresle păzeau câte un turn din zid.'),
    e('Unde se întâlneau oamenii din toate popoarele Transilvaniei?', null, 'la târg', ['doar în castele', 'nicăieri'], 'La târg veneau toți: săteni, meșteșugari, negustori.'),
  ];
}
