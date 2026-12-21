// Istorie, clasa a IV-a (varianta Completă): Castele și cetăți martore ale evenimentelor istorice, pe larg. Cetatea și
// castelul; părțile unei cetăți (ziduri, turnuri, creneluri, șanț cu apă, pod mobil, poartă, fântână); unde se construia o
// cetate (pe un deal, lângă apă, la drumuri). Cetăți-martore: Suceava (Ștefan cel Mare), Alba Carolina (Alba Iulia, formă
// de stea, construită de austrieci între 1715 și 1738; acolo s-a hotărât Marea Unire), Râșnov (cetate țărănească),
// Făgăraș (cetate înconjurată de un șanț cu apă), Sighișoara (cetate în care se locuiește și azi). Castele: Corvinilor
// (Hunedoara), Bran (ridicat de sașii Brașovului, păzea drumul și vama; dăruit reginei Maria în 1920). Exersăm: sortăm,
// părțile cetății, calcul. Capcane: Bran și povestea lui Dracula (inventată de un scriitor); Peleș e castel, nu cetate;
// nu toate cetățile sunt pe munte. Aplicăm: proiectăm o cetate. Varianta De bază: cl4-istorie-castele-cetati. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-castele-cetati-complet', baza: 'cl4-istorie-castele-cetati', titlu: 'Castele și cetăți', icon: '🏰', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-castele-cetati'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// Pornim
const START = [ob('s1', '🏯', 'cetăți', 200, 140, 100), ob('s2', '🏰', 'castele', 430, 140, 100), et('s3', 'martori de piatră ai istoriei', 312, 290, '#fde68a', 22)];

// Descoperim
const DIF = [ob('d1', '🛡️', 'CETATE: construită pentru apărare', 170, 130, 90), ob('d2', '👑', 'CASTEL: locuința unui nobil sau rege', 460, 130, 90), et('d3', 'unele castele sunt și întărite, ca cetățile', 312, 290, '#fffbea', 19)];
const PARTI = [et('a1', '🧱 ziduri groase', 160, 60, '#e5e7eb', 19), et('a2', '🗼 turnuri de pază', 464, 60, '#e5e7eb', 19), et('a3', '🔲 creneluri, sus pe ziduri', 160, 130, '#e5e7eb', 19), et('a4', '🌊 șanț cu apă', 464, 130, '#bfdbfe', 19), et('a5', '🌉 pod mobil, la poartă', 160, 200, '#fde68a', 19), et('a6', '🪣 fântână, înăuntru', 464, 200, '#fde68a', 19), et('a7', 'părțile unei cetăți', 312, 300, '#bbf7d0', 23)];
const LOCUL = [ob('l1', '⛰️', 'pe un deal: vezi departe', 112, 130, 80), ob('l2', '🏞️', 'lângă apă', 312, 130, 80), ob('l3', '🛤️', 'la un drum important', 512, 130, 80), et('l4', 'unde se construia o cetate', 312, 290, '#fde68a', 22)];
const MARTORE = [ob('m1', '🏯', 'Suceava: Ștefan cel Mare', 112, 130, 80), ob('m2', '⭐', 'Alba Carolina: Marea Unire', 312, 130, 80), ob('m3', '⛰️', 'Râșnov: cetatea sătenilor', 512, 130, 80), et('m4', 'cetăți martore ale istoriei', 312, 290, '#fde68a', 22)];
const ALBA = [ob('n1', '⭐', 'formă de stea, cu bastioane', 170, 130, 90), ob('n2', '🏛️', 'Sala Unirii', 460, 130, 90), et('n3', 'construită între anii 1715 și 1738', 312, 290, '#bbf7d0', 21)];
const ALTE = [ob('f1', '🌊', 'Făgăraș: înconjurată de apă', 170, 130, 90), ob('f2', '🕰️', 'Sighișoara: locuită și azi', 460, 130, 90), et('f3', 'cetăți care se văd și azi', 312, 290, '#fde68a', 22)];
const CASTELE = [ob('c1', '🏰', 'Castelul Corvinilor, Hunedoara', 170, 130, 90), ob('c2', '🏰', 'Castelul Bran', 460, 130, 90), et('c3', 'castele din Transilvania', 312, 290, '#fde68a', 22)];
const BRAN = [ob('b1', '🧑‍🔧', 'ridicat de sașii Brașovului', 112, 130, 80), ob('b2', '🛤️', 'păzea drumul și vama', 312, 130, 80), ob('b3', '👸', 'dăruit reginei Maria, 1920', 512, 130, 80), et('b4', 'Castelul Bran', 312, 290, '#bbf7d0', 23)];

// Exersăm
const SORT = [et('x1', 'Cetatea Râșnov', 160, 50, '#ffffff', 18), et('x2', 'Castelul Bran', 464, 50, '#ffffff', 18), et('x3', 'Cetatea Sucevei', 160, 110, '#ffffff', 18), et('x4', 'Castelul Corvinilor', 464, 110, '#ffffff', 18), et('x5', 'CETĂȚI', 160, 240, '#bbf7d0', 24), et('x6', 'CASTELE', 464, 240, '#fde68a', 24)];

// Capcane
const DRACULA = [ob('k1', '📖', 'Dracula: personaj inventat', 170, 130, 90), ob('k2', '🏰', 'Bran: castel adevărat', 460, 130, 90), et('k3', 'povestea nu e istorie', 312, 290, '#fecaca', 23)];
const PELES = [ob('q1', '🏰', 'Peleș: castel, locuință regală', 170, 130, 90), ob('q2', '🏯', 'Râșnov: cetate de apărare', 460, 130, 90), et('q3', 'nu orice castel e cetate', 312, 290, '#fecaca', 23)];

// Aplicăm
const PROIECT = [et('j1', '📐 Cetatea mea', 312, 40, '#fde68a', 22), et('j2', 'unde o așez?', 160, 110, '#ffffff', 19), et('j3', 'ce ziduri și turnuri are?', 464, 110, '#ffffff', 19), et('j4', 'cum intri în ea?', 160, 180, '#ffffff', 19), et('j5', 'de unde iau apă?', 464, 180, '#ffffff', 19), et('j6', 'gândesc ca un constructor de demult', 312, 290, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi urcăm pe ziduri vechi de piatră. Cetățile și castelele au văzut multe întâmplări din istorie: sunt martori de piatră ai trecutului.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Martori? Dar zidurile nu pot povesti nimic!' },
  { c: 'B', poza: 'arata', t: 'Nu cu vorbe. Dar zidurile, turnurile și camerele lor ne arată cum se apărau oamenii, cum locuiau și ce s-a întâmplat acolo. Le citim ca pe o carte.' },
  { c: 'B', q: { text: 'De ce spunem că cetățile sunt „martori” ai istoriei?', var: ['au fost acolo când s-au petrecut întâmplările', 'vorbesc cu vizitatorii', 'au fost construite ieri'], corect: 'au fost acolo când s-au petrecut întâmplările', bine: 'Corect! Ele au „văzut” istoria și ne-o arată prin urmele lor.', rau: 'Cetățile nu vorbesc. Spunem că sunt martori pentru că au fost acolo când s-au petrecut întâmplările.' }, s: { obiecte: START } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O cetate a fost construită mai ales pentru apărare: acolo se adăposteau oamenii și soldații când țara era în pericol. Un castel este locuința unui nobil sau a unui rege. Unele castele sunt și întărite, ca o cetate.', s: { obiecte: DIF } },
  { c: 'B', poza: 'arata', t: 'O cetate avea ziduri groase și turnuri de pază. Sus, pe ziduri, erau creneluri, deschizături prin care paznicii priveau departe. În jur era adesea un șanț cu apă, iar la poartă, un pod mobil. Înăuntru, o fântână le dădea apă oamenilor.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Constructorii alegeau locul cu grijă: pe un deal, de unde se vedea departe, lângă o apă, sau lângă un drum important, pe care trebuia să-l păzească.', s: { obiecte: LOCUL } },
  { c: 'B', q: { text: 'De ce erau multe cetăți construite pe dealuri?', var: ['de sus se vedea departe', 'era mai cald', 'era mai aproape de mare'], corect: 'de sus se vedea departe', bine: 'Bravo! De sus, paznicii vedeau din timp cine vine.', rau: 'Pe un deal, paznicii vedeau departe și se apărau mai ușor.' }, s: { obiecte: LOCUL } },
  { c: 'B', poza: 'arata', t: 'Cetatea Sucevei a fost reședința lui Ștefan cel Mare și a apărat Moldova de multe ori. Cetatea Râșnov, lângă Brașov, este o cetate țărănească: sătenii au construit-o pe un deal și se adăposteau în ea cu familiile lor. Înăuntru aveau case mici, o școală și o fântână foarte adâncă.', s: { obiecte: MARTORE } },
  { c: 'B', poza: 'arata', t: 'La Alba Iulia, austriecii au construit, între anii o mie șapte sute cincisprezece și o mie șapte sute treizeci și opt, Cetatea Alba Carolina, în formă de stea. Colțurile ei, numite bastioane, îi lăsau pe apărători să vadă din toate părțile. Aici, în Sala Unirii, s-a hotărât Marea Unire, la întâi decembrie o mie nouă sute optsprezece.', s: { obiecte: ALBA } },
  { c: 'B', q: { text: 'Cum se numesc colțurile Cetății Alba Carolina?', var: ['bastioane', 'creneluri', 'dave'], corect: 'bastioane', bine: 'Corect! Bastioanele dau cetății forma de stea.', rau: 'Crenelurile sunt sus pe ziduri. Colțurile cetății în formă de stea se numesc bastioane.' }, s: { obiecte: ALBA } },
  { c: 'B', poza: 'arata', t: 'Cetatea Făgărașului este înconjurată de un șanț larg cu apă, ca o insulă. Iar la Sighișoara, oamenii locuiesc și azi în cetate, printre ziduri și turnuri vechi de sute de ani.', s: { obiecte: ALTE } },
  { c: 'B', poza: 'arata', t: 'Castelul Corvinilor, de la Hunedoara, a fost reședința lui Iancu de Hunedoara. Este unul dintre cele mai mari castele din Europa, cu turnuri ascuțite, săli mari și un pod înalt de lemn.', s: { obiecte: CASTELE } },
  { c: 'B', poza: 'arata', t: 'Castelul Bran a fost ridicat de sașii din Brașov, acum peste șase sute de ani. El păzea drumul dintre Transilvania și Țara Românească, iar acolo era și o vamă pentru negustori. În anul o mie nouă sute douăzeci, orașul Brașov l-a dăruit reginei Maria.', s: { obiecte: BRAN } },
  { c: 'B', q: { text: 'Ce păzea Castelul Bran?', var: ['drumul dintre Transilvania și Țara Românească', 'țărmul mării', 'o mină de aur'], corect: 'drumul dintre Transilvania și Țara Românească', bine: 'Bravo! Acolo era și o vamă pentru negustori.', rau: 'Castelul Bran păzea drumul de munte dintre Transilvania și Țara Românească.' }, s: { obiecte: BRAN } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortăm: care sunt cetăți și care sunt castele?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Râșnov și Suceava sunt cetăți. Bran și Corvinilor sunt castele.' },
  { c: 'B', q: { text: 'Castelul Corvinilor a fost:', var: ['reședința lui Iancu de Hunedoara', 'o cetate a sătenilor', 'un oraș grecesc'], corect: 'reședința lui Iancu de Hunedoara', bine: 'Corect! Un castel e locuința unui nobil, iar Iancu era un mare nobil și conducător.', rau: 'Castelul Corvinilor a fost locuința lui Iancu de Hunedoara.' }, s: { obiecte: cu(SORT, ['x4', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câți ani a durat construirea Cetății Alba Carolina (1715 – 1738)?', rostit: 'Câți ani a durat construirea Cetății Alba Carolina, de la o mie șapte sute cincisprezece până la o mie șapte sute treizeci și opt?', var: [23, 13, 33], corect: 23, bine: 'Bravo! O mie șapte sute treizeci și opt minus o mie șapte sute cincisprezece fac douăzeci și trei de ani.', rau: 'Scădem: o mie șapte sute treizeci și opt minus o mie șapte sute cincisprezece fac douăzeci și trei de ani.' }, s: { obiecte: ALBA } },
  { c: 'B', q: { text: 'Ce parte a cetății o apăra ca pe o insulă?', var: ['șanțul cu apă', 'fântâna', 'crenelul'], corect: 'șanțul cu apă', bine: 'Corect! Ca la Cetatea Făgărașului.', rau: 'Șanțul cu apă înconjura cetatea, ca o insulă.' }, s: { obiecte: cu(PARTI, 'a4', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mulți turiști cred că la Castelul Bran a locuit Dracula. Dar Dracula este un personaj inventat de un scriitor, într-un roman. Castelul este adevărat, povestea nu.', s: { obiecte: DRACULA } },
  { c: 'B', q: { text: 'Dracula este:', var: ['un personaj inventat dintr-un roman', 'un domnitor care a locuit la Bran'], corect: 'un personaj inventat dintr-un roman', bine: 'Bravo! Știi să deosebești povestea de istorie.', rau: 'Dracula e un personaj inventat de un scriitor. Castelul Bran este real, povestea nu.' }, s: { obiecte: DRACULA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice castel este o cetate. Castelul Peleș, construit pentru regele Carol, este o locuință frumoasă, fără ziduri de apărare. Cetatea Râșnov, în schimb, a fost făcută ca să-i apere pe oameni.', s: { obiecte: PELES } },
  { c: 'B', q: { text: 'Castelul Peleș a fost construit mai ales:', var: ['ca locuință pentru familia regală', 'ca să adăpostească sătenii în vreme de primejdie'], corect: 'ca locuință pentru familia regală', bine: 'Corect! Peleș este un castel-locuință, nu o cetate.', rau: 'Peleș a fost construit ca locuință pentru familia regală, nu pentru apărare.' }, s: { obiecte: PELES } },
  { c: 'B', poza: 'arata', t: 'Și a treia: nu toate cetățile sunt pe munte. Cetatea Făgărașului este pe un loc neted, dar apa din jurul ei o apăra la fel de bine.', s: { obiecte: cu(ALTE, 'f1', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ești constructor de demult. Desenează cetatea ta: alege locul, pune ziduri și turnuri, gândește-te cum se intră în ea și de unde iau oamenii apă.', s: { obiecte: PROIECT } },
  { c: 'C', poza: 'bucuros', t: 'Cetatea mea e pe un deal, lângă un râu, cu patru turnuri, șanț cu apă, pod mobil și o fântână în mijloc!' },
  { c: 'B', q: { text: 'Cetatea ta trebuie să reziste mult timp închisă. Ce nu are voie să lipsească din ea?', var: ['fântâna', 'un amfiteatru', 'un port'], corect: 'fântâna', bine: 'Foarte bine! Fără apă, oamenii nu ar putea rămâne mult în cetate.', rau: 'Când porțile sunt închise, oamenii au nevoie de apă: fântâna nu are voie să lipsească.' }, s: { obiecte: PROIECT } },
  { c: 'B', poza: 'arata', t: 'Când vizitezi o cetate adevărată, urmează aleile, nu te cățăra pe ziduri și citește plăcuțele. Așa le păstrăm pentru copiii care vin după noi.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre castele și cetăți.', s: { obiecte: [], card: { titlu: '⭐ Castele și cetăți', randuri: ['Cetatea: pentru apărare. Castelul: locuința unui nobil sau rege.', 'Ziduri, turnuri, creneluri, șanț cu apă, pod mobil, fântână.', 'Suceava, Râșnov, Făgăraș, Sighișoara: cetăți martore.', 'Alba Carolina, în formă de stea: aici s-a hotărât Marea Unire.', 'Corvinilor și Bran: castele adevărate; Dracula e inventat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cetățile apărau oamenii, castelele erau locuințe de nobili și regi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce este un castel?', null, 'locuința unui nobil sau a unui rege', ['o corabie', 'o piață'], 'Castelul era locuința unui nobil sau a unui rege.'),
    b('Unde se află Castelul Corvinilor?', null, 'la Hunedoara', ['la Constanța', 'la Iași'], 'Castelul Corvinilor este la Hunedoara.'),
    b('Ce formă are Cetatea Alba Carolina?', null, 'de stea', ['de cerc', 'de triunghi'], 'Cetatea Alba Carolina are formă de stea.'),
    // mediu
    e('Cine a construit Cetatea Râșnov?', null, 'sătenii', ['romanii', 'un rege'], 'Râșnov este o cetate țărănească.'),
    e('În ce oraș oamenii locuiesc și azi în cetate?', null, 'Sighișoara', ['Bran', 'Râșnov'], 'La Sighișoara, cetatea e locuită și azi.'),
    e('Ce oraș i-a dăruit reginei Maria Castelul Bran?', null, 'Brașov', ['Iași', 'Cluj'], 'Orașul Brașov i-a dăruit castelul reginei Maria.'),
    // de gândire
    e('Castelul Peleș este o cetate de apărare?', null, 'nu, este o locuință regală', ['da, are ziduri de apărare'], 'Peleș a fost construit ca locuință pentru familia regală.'),
    e('Ce întâmplare importantă a „văzut” Cetatea Alba Carolina?', null, 'Marea Unire', ['întemeierea Histriei', 'construirea podului de la Drobeta'], 'La Alba Iulia s-a hotărât Marea Unire.'),
  ];
}
