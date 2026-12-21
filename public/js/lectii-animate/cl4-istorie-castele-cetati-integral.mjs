// Istorie, clasa a IV-a (varianta Integrală): Castele și cetăți martore ale evenimentelor istorice — toată lecția de la
// școală, spusă concis. Ce știm deja: cetățile dacice; Evul Mediu, voievozii (Ștefan cel Mare, Mihai Viteazul, Iancu de
// Hunedoara). Cetatea (pentru apărare) și castelul (locuința unui nobil sau a unui rege); de ce „martore”. Părțile unei
// cetăți: zid de incintă, turnuri, creneluri, metereze, drum de strajă, șanț cu apă, pod mobil, poartă, curte, fântână,
// provizii; bastioane; unde se construia (deal, apă, drum). Cetăți ale domnilor: Suceava și Neamț (Ștefan cel Mare, 1476:
// au rezistat), Poenari (pe stâncă, deasupra Argeșului). Cetăți ale orașelor și satelor: Sighișoara (turnurile breslelor,
// locuită și azi), Brașov (ziduri și bastioane), Râșnov (cetate țărănească), Făgăraș (șanț cu apă), Alba Carolina (formă
// de stea, 1715–1738; Mihai Viteazul în 1599 la Alba Iulia; Marea Unire, 1918; încoronarea din 1922). Castele: Corvinilor
// (Hunedoara; Iancu de Hunedoara, Matei Corvin), Bran (ridicat de brașoveni, păzea drumul și vama; dăruit reginei Maria
// în 1920), Peleș (Sinaia, regele Carol I, locuință regală). Exersăm: sortăm, părțile, calcul; aplicăm: proiectăm o cetate.
// Capcane: Dracula e inventat; Peleș nu e cetate; nu toate cetățile sunt pe munte. Fără descrieri de lupte.
// Varianta De bază: cl4-istorie-castele-cetati. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-castele-cetati-integral', baza: 'cl4-istorie-castele-cetati', titlu: 'Castele și cetăți', icon: '🏰', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-castele-cetati'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cetate și castel', 'Părțile unei cetăți', 'Cetăți ale domnilor', 'Cetăți ale orașelor și satelor', 'Castele', 'Exersăm și aplicăm', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

// Pornim și Ce știm deja
const START = [ob('s1', '🏯', 'cetăți', 200, 140, 100), ob('s2', '🏰', 'castele', 430, 140, 100), et('s3', 'martori de piatră ai istoriei', 312, 290, '#fde68a', 22)];
const STIM = [ob('w1', '⛰️', 'cetățile dacilor', 112, 130, 80), ob('w2', '👑', 'voievozii: Ștefan, Mihai', 312, 130, 80), ob('w3', '🛡️', 'apărarea țării', 512, 130, 80), et('w4', 'Evul Mediu: vremea cetăților și a castelelor', 312, 290, '#fffbea', 20)];

// Cetate și castel
const DIF = [ob('d1', '🛡️', 'CETATE: construită pentru apărare', 170, 130, 90), ob('d2', '👑', 'CASTEL: locuința unui nobil sau rege', 460, 130, 90), et('d3', 'unele castele sunt și întărite, ca cetățile', 312, 290, '#fffbea', 19)];
const MARTOR = [ob('m1', '📜', 'au văzut întâmplări istorice', 170, 130, 90), ob('m2', '🔎', 'le citim urmele ca pe o carte', 460, 130, 90), et('m3', 'MARTOR: cel care a fost de față', 312, 290, '#bbf7d0', 22)];

// Părțile unei cetăți
const PARTI = [et('a1', '🧱 zid de incintă', 160, 50, '#e5e7eb', 19), et('a2', '🗼 turnuri de pază', 464, 50, '#e5e7eb', 19), et('a3', '🔲 creneluri, sus pe ziduri', 160, 115, '#e5e7eb', 19), et('a4', '🏹 metereze: deschizături înguste', 464, 115, '#e5e7eb', 18), et('a5', '🌊 șanț cu apă', 160, 180, '#bfdbfe', 19), et('a6', '🌉 pod mobil, la poartă', 464, 180, '#fde68a', 19), et('a7', '🪣 fântână și provizii, înăuntru', 312, 240, '#fde68a', 19), et('a8', 'părțile unei cetăți', 312, 310, '#bbf7d0', 23)];
const LOCUL = [ob('l1', '⛰️', 'pe un deal: vezi departe', 112, 130, 80), ob('l2', '🏞️', 'lângă apă', 312, 130, 80), ob('l3', '🛤️', 'la un drum important', 512, 130, 80), et('l4', 'unde se construia o cetate', 312, 290, '#fde68a', 22)];

// Cetăți ale domnilor
const SUCEAVA = [ob('c1', '🏯', 'Cetatea de Scaun a Sucevei', 170, 130, 90), ob('c2', '🏯', 'Cetatea Neamțului', 460, 130, 90), et('c3', '1476: au rezistat, iar Moldova a fost apărată', 312, 290, '#bbf7d0', 19)];
const POENARI = [ob('p1', '🪨', 'Cetatea Poenari, pe o stâncă', 170, 130, 90), ob('p2', '🏞️', 'deasupra râului Argeș', 460, 130, 90), et('p3', 'o cetate a Țării Românești', 312, 290, '#fde68a', 22)];

// Cetăți ale orașelor și satelor
const ORASE = [ob('o1', '🕰️', 'Sighișoara: locuită și azi', 170, 130, 90), ob('o2', '🧱', 'Brașov: ziduri și bastioane', 460, 130, 90), et('o3', 'fiecare breaslă de meșteșugari apăra un turn', 312, 290, '#fffbea', 19)];
const SATE = [ob('r1', '⛰️', 'Râșnov: cetatea sătenilor', 170, 130, 90), ob('r2', '🌊', 'Făgăraș: înconjurată de apă', 460, 130, 90), et('r3', 'cetăți care se văd și azi', 312, 290, '#fde68a', 22)];
const ALBA = [ob('n1', '⭐', 'formă de stea, cu bastioane', 170, 130, 90), ob('n2', '🏛️', 'Sala Unirii', 460, 130, 90), et('n3', 'Alba Carolina: construită între 1715 și 1738', 312, 290, '#bbf7d0', 20)];
const ALBA_ANI = [et('i1', '1599: Mihai Viteazul intră în Alba Iulia', 312, 70, '#fffbea', 19), et('i2', '1 Decembrie 1918: aici se hotărăște Marea Unire', 312, 140, '#bbf7d0', 19), et('i3', '1922: încoronarea regelui Ferdinand și a reginei Maria', 312, 210, '#fffbea', 18), et('i4', 'o cetate martoră a unirii', 312, 300, '#fde68a', 23)];

// Castele
const CORVIN = [ob('k1', '🏰', 'Castelul Corvinilor, Hunedoara', 170, 130, 90), ob('k2', '👑', 'Iancu de Hunedoara, Matei Corvin', 460, 130, 90), et('k3', 'turnuri ascuțite, săli mari, pod înalt', 312, 290, '#fffbea', 20)];
const BRAN = [ob('b1', '🧑‍🔧', 'ridicat de brașoveni', 112, 130, 80), ob('b2', '🛤️', 'păzea drumul și vama', 312, 130, 80), ob('b3', '👸', 'dăruit reginei Maria, 1920', 512, 130, 80), et('b4', 'Castelul Bran', 312, 290, '#bbf7d0', 23)];
const PELES = [ob('q1', '🏰', 'Peleș, la Sinaia', 170, 130, 90), ob('q2', '👑', 'construit pentru regele Carol I', 460, 130, 90), et('q3', 'un castel-locuință, fără ziduri de apărare', 312, 290, '#fffbea', 20)];

// Exersăm și aplicăm
const SORT = [et('x1', 'Cetatea Râșnov', 160, 50, '#ffffff', 18), et('x2', 'Castelul Bran', 464, 50, '#ffffff', 18), et('x3', 'Cetatea Sucevei', 160, 110, '#ffffff', 18), et('x4', 'Castelul Peleș', 464, 110, '#ffffff', 18), et('x5', 'CETĂȚI', 160, 240, '#bbf7d0', 24), et('x6', 'CASTELE', 464, 240, '#fde68a', 24)];
const PROIECT = [et('j1', '📐 Cetatea mea', 312, 40, '#fde68a', 22), et('j2', 'unde o așez?', 160, 110, '#ffffff', 19), et('j3', 'ce ziduri și turnuri are?', 464, 110, '#ffffff', 19), et('j4', 'cum intri în ea?', 160, 180, '#ffffff', 19), et('j5', 'de unde iau apă?', 464, 180, '#ffffff', 19), et('j6', 'gândesc ca un constructor de demult', 312, 290, '#bbf7d0', 21)];

// Capcane
const DRACULA = [ob('y1', '📖', 'Dracula: personaj inventat', 170, 130, 90), ob('y2', '🏰', 'Bran: castel adevărat', 460, 130, 90), et('y3', 'povestea nu e istorie', 312, 290, '#fecaca', 23)];
const DOUA = [ob('y4', '🏰', 'Peleș: castel, locuință regală', 170, 130, 90), ob('y5', '🏯', 'Râșnov: cetate de apărare', 460, 130, 90), et('y6', 'nu orice castel e cetate', 312, 290, '#fecaca', 23)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre castele și cetăți. Urcăm pe ziduri vechi de piatră, care au văzut multe întâmplări din istorie: sunt martori de piatră ai trecutului.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Martori? Dar zidurile nu pot povesti nimic!' },
  { c: 'B', poza: 'arata', t: 'Nu cu vorbe. Un martor este cel care a fost de față când s-a întâmplat ceva. Cetățile au fost acolo, iar zidurile, turnurile și camerele lor ne arată cum se apărau și cum trăiau oamenii. Le citim ca pe o carte.', s: { obiecte: MARTOR } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești de cetățile dacilor din Munții Orăștiei. Mai târziu, în Evul Mediu, voievozii, ca Ștefan cel Mare sau Mihai Viteazul, și-au apărat țările cu ajutorul cetăților. Atunci s-au construit și castelele nobililor.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'De ce spunem că cetățile sunt „martori” ai istoriei?', var: ['au fost acolo când s-au petrecut întâmplările', 'vorbesc cu vizitatorii', 'au fost construite ieri'], corect: 'au fost acolo când s-au petrecut întâmplările', bine: 'Corect! Ele au „văzut” istoria și ne-o arată prin urmele lor.', rau: 'Cetățile nu vorbesc. Spunem că sunt martori pentru că au fost acolo când s-au petrecut întâmplările.' }, s: { obiecte: MARTOR } },

  // Cetate și castel
  { cap: 2, c: 'B', poza: 'arata', t: 'O cetate a fost construită mai ales pentru apărare: acolo se adăposteau oamenii și oștenii când țara era în primejdie. Un castel este locuința unui nobil sau a unui rege. Unele castele sunt și întărite, ca o cetate.', s: { obiecte: DIF } },
  { c: 'B', q: { text: 'Ce este un castel?', var: ['locuința unui nobil sau a unui rege', 'o tabără de corturi', 'o piață'], corect: 'locuința unui nobil sau a unui rege', bine: 'Bravo! Iar cetatea era făcută mai ales pentru apărare.', rau: 'Castelul este locuința unui nobil sau a unui rege. Cetatea era făcută pentru apărare.' }, s: { obiecte: DIF } },
  { c: 'B', q: { text: 'Pentru ce a fost construită, mai ales, o cetate?', var: ['pentru apărare', 'pentru spectacole', 'pentru negoț pe mare'], corect: 'pentru apărare', bine: 'Corect! În cetate se adăposteau oamenii în vreme de primejdie.', rau: 'Cetatea a fost construită mai ales pentru apărare.' }, s: { obiecte: cu(DIF, 'd1', { lumina: true }) } },

  // Părțile unei cetăți
  { cap: 3, c: 'B', poza: 'arata', t: 'O cetate avea un zid gros de jur împrejur, numit zid de incintă, și turnuri de pază. Sus, pe ziduri, erau creneluri, ca niște dinți de piatră, iar pe un drum de strajă se plimbau paznicii. În ziduri erau metereze, deschizături înguste prin care apărătorii priveau și se apărau.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'În jurul zidurilor era adesea un șanț cu apă. Peste el, la poartă, era un pod mobil, care se ridica cu lanțuri când venea primejdia. Înăuntru erau o curte, o fântână și magazii cu hrană, ca oamenii să poată rămâne mult timp închiși în cetate.', s: { obiecte: cu(PARTI, ['a5', 'a6', 'a7'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Constructorii alegeau locul cu grijă: pe un deal, de unde se vedea departe, lângă o apă, sau lângă un drum important, pe care trebuia să-l păzească.', s: { obiecte: LOCUL } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ridicau podul, nimeni nu mai putea intra?' },
  { c: 'B', poza: 'arata', t: 'Exact! Podul ridicat acoperea poarta, iar șanțul cu apă îi oprea pe cei de afară. Mai târziu, cetățile au primit și bastioane, colțuri puternice ieșite în afară, din care apărătorii vedeau zidurile din toate părțile.' },
  { c: 'B', q: { text: 'Ce parte a cetății se ridica atunci când venea primejdia?', var: ['podul mobil', 'fântâna', 'turnul'], corect: 'podul mobil', bine: 'Bravo! Podul ridicat închidea intrarea.', rau: 'Podul mobil se ridica, cu lanțuri, și închidea intrarea în cetate.' }, s: { obiecte: cu(PARTI, 'a6', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce erau multe cetăți construite pe dealuri?', var: ['de sus se vedea departe', 'era mai cald', 'era mai aproape de mare'], corect: 'de sus se vedea departe', bine: 'Corect! De sus, paznicii vedeau din timp cine vine.', rau: 'Pe un deal, paznicii vedeau departe și se apărau mai ușor.' }, s: { obiecte: LOCUL } },
  { c: 'B', q: { text: 'Ce sunt crenelurile?', var: ['dinții de piatră de pe marginea zidului', 'camerele de dormit', 'drumurile din jurul cetății'], corect: 'dinții de piatră de pe marginea zidului', bine: 'Bravo! Între ei, apărătorii priveau la adăpost.', rau: 'Crenelurile sunt dinții de piatră de pe marginea de sus a zidului.' }, s: { obiecte: cu(PARTI, 'a3', { lumina: true }) } },

  // Cetăți ale domnilor
  { cap: 4, c: 'B', poza: 'arata', t: 'În Moldova, Ștefan cel Mare a întărit Cetatea de Scaun a Sucevei, unde își avea reședința, și Cetatea Neamțului. În o mie patru sute șaptezeci și șase, o oaste otomană foarte mare a încercat să le cucerească, dar cetățile au rezistat, iar Moldova a fost apărată.', s: { obiecte: SUCEAVA } },
  { c: 'B', poza: 'arata', t: 'În Țara Românească, pe o stâncă înaltă de deasupra râului Argeș, se află Cetatea Poenari. Ca să ajungi la ea, urci azi sute de trepte. Locul ales arată cât de greu era de cucerit.', s: { obiecte: POENARI } },
  { c: 'B', q: { text: 'Unde se află Cetatea Poenari?', var: ['pe o stâncă, deasupra râului Argeș', 'pe țărmul mării', 'în mijlocul unui lac'], corect: 'pe o stâncă, deasupra râului Argeș', bine: 'Bravo! Un loc foarte greu de cucerit.', rau: 'Cetatea Poenari se află pe o stâncă înaltă, deasupra râului Argeș.' }, s: { obiecte: POENARI } },
  { c: 'B', q: { text: 'Al cui domn era reședința de la Cetatea Sucevei?', var: ['Ștefan cel Mare', 'Mihai Viteazul', 'regele Carol'], corect: 'Ștefan cel Mare', bine: 'Corect! Suceava era cetatea de scaun a Moldovei.', rau: 'Cetatea Sucevei a fost reședința lui Ștefan cel Mare, domnul Moldovei.' }, s: { obiecte: SUCEAVA } },

  // Cetăți ale orașelor și satelor
  { cap: 5, c: 'B', poza: 'arata', t: 'Și orașele aveau ziduri. La Sighișoara și la Brașov, fiecare breaslă, adică fiecare grup de meșteșugari, ca fierarii, cizmarii sau țesătorii, avea grijă de un turn sau de un bastion și îl apăra. La Sighișoara, oamenii locuiesc și azi în cetate.', s: { obiecte: ORASE } },
  { c: 'B', poza: 'arata', t: 'Cetatea Râșnov, lângă Brașov, este o cetate țărănească: sătenii au construit-o pe un deal și se adăposteau în ea cu familiile lor. Înăuntru aveau case mici, o școală și o fântână foarte adâncă. Cetatea Făgărașului este înconjurată de un șanț larg cu apă, ca o insulă.', s: { obiecte: SATE } },
  { c: 'B', q: { text: 'Cine a construit Cetatea Râșnov?', var: ['sătenii', 'romanii', 'un rege'], corect: 'sătenii', bine: 'Bravo! Este o cetate țărănească.', rau: 'Râșnov este o cetate țărănească: au construit-o sătenii, ca să se adăpostească.' }, s: { obiecte: cu(SATE, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Alba Iulia, austriecii au construit, între anii o mie șapte sute cincisprezece și o mie șapte sute treizeci și opt, Cetatea Alba Carolina, în formă de stea. Colțurile ei sunt bastioane.', s: { obiecte: ALBA } },
  { c: 'B', poza: 'arata', t: 'Alba Iulia a fost martoră la multe întâmplări mari. În o mie cinci sute nouăzeci și nouă, aici a intrat Mihai Viteazul. La întâi decembrie o mie nouă sute optsprezece, aici s-a hotărât Marea Unire. Iar în o mie nouă sute douăzeci și doi, aici au fost încoronați regele Ferdinand și regina Maria.', s: { obiecte: ALBA_ANI } },
  { c: 'B', q: { text: 'Ce întâmplare importantă a „văzut” Cetatea Alba Carolina în 1918?', rostit: 'Ce întâmplare importantă a văzut Cetatea Alba Carolina în o mie nouă sute optsprezece?', var: ['Marea Unire', 'întemeierea Histriei', 'construirea podului de la Drobeta'], corect: 'Marea Unire', bine: 'Corect! La întâi decembrie, ziua noastră națională.', rau: 'La Alba Iulia s-a hotărât Marea Unire, la întâi decembrie o mie nouă sute optsprezece.' }, s: { obiecte: cu(ALBA_ANI, 'i2', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce oraș oamenii locuiesc și azi în cetate?', var: ['Sighișoara', 'Râșnov', 'Poenari'], corect: 'Sighișoara', bine: 'Bravo! Cetatea Sighișoarei e locuită și azi.', rau: 'La Sighișoara, oamenii locuiesc și azi în cetate, printre turnuri vechi.' }, s: { obiecte: ORASE } },

  // Castele
  { cap: 6, c: 'B', poza: 'arata', t: 'Castelul Corvinilor, de la Hunedoara, a fost reședința lui Iancu de Hunedoara, apoi a fiului său, Matei Corvin, rege al Ungariei. Este unul dintre cele mai mari castele din Europa, cu turnuri ascuțite, săli mari și un pod înalt spre intrare.', s: { obiecte: CORVIN } },
  { c: 'B', poza: 'arata', t: 'Castelul Bran a fost ridicat de sașii din Brașov, acum peste șase sute de ani. El păzea drumul de munte dintre Transilvania și Țara Românească, iar acolo era și o vamă pentru negustori. În o mie nouă sute douăzeci, orașul Brașov l-a dăruit reginei Maria.', s: { obiecte: BRAN } },
  { c: 'B', poza: 'arata', t: 'Castelul Peleș, de la Sinaia, a fost construit pentru regele Carol Întâi, ca locuință a familiei regale. Este un castel frumos, cu multe săli, dar fără ziduri de apărare.', s: { obiecte: PELES } },
  { c: 'B', q: { text: 'Ce păzea Castelul Bran?', var: ['drumul dintre Transilvania și Țara Românească', 'țărmul mării', 'o mină de aur'], corect: 'drumul dintre Transilvania și Țara Românească', bine: 'Bravo! Acolo era și o vamă pentru negustori.', rau: 'Castelul Bran păzea drumul de munte dintre Transilvania și Țara Românească.' }, s: { obiecte: BRAN } },
  { c: 'B', q: { text: 'Unde se află Castelul Corvinilor?', var: ['la Hunedoara', 'la Sinaia', 'la Suceava'], corect: 'la Hunedoara', bine: 'Corect! Castelul lui Iancu de Hunedoara.', rau: 'Peleș e la Sinaia, iar Cetatea de Scaun la Suceava. Castelul Corvinilor este la Hunedoara.' }, s: { obiecte: CORVIN } },

  // Exersăm și aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum sortăm: care sunt cetăți și care sunt castele?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Râșnov și Suceava sunt cetăți. Bran și Peleș sunt castele.' },
  { c: 'B', q: { text: 'Câți ani a durat construirea Cetății Alba Carolina (1715 – 1738)?', rostit: 'Câți ani a durat construirea Cetății Alba Carolina, de la o mie șapte sute cincisprezece până la o mie șapte sute treizeci și opt?', var: [23, 13, 33], corect: 23, bine: 'Bravo! O mie șapte sute treizeci și opt minus o mie șapte sute cincisprezece fac douăzeci și trei de ani.', rau: 'Scădem: o mie șapte sute treizeci și opt minus o mie șapte sute cincisprezece fac douăzeci și trei de ani.' }, s: { obiecte: ALBA } },
  { c: 'B', poza: 'arata', t: 'Acum ești constructor de demult. Desenează cetatea ta: alege locul, pune ziduri și turnuri, gândește-te cum se intră în ea și de unde iau oamenii apă.', s: { obiecte: PROIECT } },
  { c: 'C', poza: 'bucuros', t: 'Cetatea mea e pe un deal, lângă un râu, cu patru turnuri, șanț cu apă, pod mobil și o fântână în mijloc!' },
  { c: 'B', q: { text: 'Cetatea ta trebuie să reziste mult timp închisă. Ce nu are voie să lipsească din ea?', var: ['fântâna', 'un amfiteatru', 'un port'], corect: 'fântâna', bine: 'Foarte bine! Fără apă, oamenii nu ar putea rămâne mult în cetate.', rau: 'Când porțile sunt închise, oamenii au nevoie de apă: fântâna nu are voie să lipsească.' }, s: { obiecte: PROIECT } },
  { c: 'B', poza: 'arata', t: 'Când vizitezi o cetate adevărată, urmează aleile, nu te cățăra pe ziduri și citește plăcuțele. Așa le păstrăm pentru copiii care vin după noi.' },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: mulți turiști cred că la Castelul Bran a locuit Dracula. Dar Dracula este un personaj inventat de un scriitor, într-un roman. Castelul este adevărat, povestea nu.', s: { obiecte: DRACULA } },
  { c: 'B', q: { text: 'Dracula este:', var: ['un personaj inventat dintr-un roman', 'un domn care a locuit la Bran'], corect: 'un personaj inventat dintr-un roman', bine: 'Bravo! Știi să deosebești povestea de istorie.', rau: 'Dracula e un personaj inventat de un scriitor. Castelul Bran este real, povestea nu.' }, s: { obiecte: DRACULA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice castel este o cetate. Castelul Peleș este o locuință, fără ziduri de apărare. Cetatea Râșnov, în schimb, a fost făcută ca să-i apere pe oameni.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Castelul Peleș a fost construit mai ales:', var: ['ca locuință pentru familia regală', 'ca să adăpostească sătenii în vreme de primejdie'], corect: 'ca locuință pentru familia regală', bine: 'Corect! Peleș este un castel-locuință, nu o cetate.', rau: 'Peleș a fost construit ca locuință pentru familia regală, nu pentru apărare.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Și a treia: nu toate cetățile sunt pe munte. Cetatea Făgărașului este pe un loc neted, dar apa din jurul ei o apăra la fel de bine.', s: { obiecte: cu(SATE, 'r2', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre castele și cetăți.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Cetatea: pentru apărare. Castelul: locuința unui nobil sau rege.', 'Zid de incintă, turnuri, creneluri, metereze, șanț, pod mobil, fântână.', 'Suceava și Neamț: cetățile lui Ștefan cel Mare; Poenari, pe stâncă.', 'Sighișoara (locuită și azi), Râșnov (a sătenilor), Făgăraș (cu apă).', 'Alba Carolina, în formă de stea: aici s-a hotărât Marea Unire.', 'Castele: Corvinilor (Hunedoara), Bran (dăruit reginei Maria), Peleș.', 'Dracula e un personaj inventat, nu istorie.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['zid de incintă: zidul de jur împrejurul cetății', 'creneluri: dinții de piatră de pe marginea zidului', 'metereze: deschizături înguste în zid, pentru apărători', 'pod mobil: pod care se ridica, să închidă poarta', 'bastion: colț puternic, ieșit în afara zidului', 'breaslă: grup de meșteșugari de același fel'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Cetatea a fost construită pentru apărare; castelul este locuința unui nobil sau a unui rege.',
    'Părțile unei cetăți: zid de incintă, turnuri, creneluri, metereze, șanț cu apă, pod mobil, poartă, fântână.',
    'Cetățile se construiau pe dealuri, lângă ape sau lângă drumuri importante.',
    'Cetatea Sucevei și Cetatea Neamțului au fost întărite de Ștefan cel Mare și au apărat Moldova.',
    'Râșnov este o cetate țărănească; la Sighișoara se locuiește și azi în cetate.',
    'Cetatea Alba Carolina (Alba Iulia), în formă de stea, a fost martoră la Marea Unire din 1918.',
    'Castele: Castelul Corvinilor (Hunedoara), Castelul Bran (dăruit reginei Maria în 1920), Castelul Peleș (Sinaia).',
  ],
  cuvinte: [
    { cuvant: 'zid de incintă', sens: 'zidul de jur împrejurul cetății' },
    { cuvant: 'creneluri', sens: 'dinții de piatră de pe marginea de sus a zidului' },
    { cuvant: 'metereze', sens: 'deschizături înguste în zid, folosite de apărători' },
    { cuvant: 'pod mobil', sens: 'pod care se ridica pentru a închide intrarea' },
    { cuvant: 'bastion', sens: 'colț puternic, ieșit în afara zidului unei cetăți' },
    { cuvant: 'breaslă', sens: 'grup de meșteșugari de același fel' },
  ],
  intrebari: [
    { q: 'Care este diferența dintre o cetate și un castel?', r: 'Cetatea era pentru apărare; castelul era locuința unui nobil sau a unui rege.' },
    { q: 'Numește trei părți ale unei cetăți.', r: 'De exemplu: zidul, turnurile, șanțul cu apă, podul mobil.' },
    { q: 'Ce s-a întâmplat la Alba Iulia la 1 Decembrie 1918?', r: 'S-a hotărât Marea Unire.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cetățile apărau oamenii, castelele erau locuințe de nobili și regi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este un castel?', null, 'locuința unui nobil sau a unui rege', ['o corabie', 'o piață'], 'Castelul era locuința unui nobil sau a unui rege.'),
    e('Unde se află Castelul Corvinilor?', null, 'la Hunedoara', ['la Constanța', 'la Iași'], 'Castelul Corvinilor este la Hunedoara.'),
    e('Ce formă are Cetatea Alba Carolina?', null, 'de stea', ['de cerc', 'de triunghi'], 'Cetatea Alba Carolina are formă de stea.'),
    e('Ce era în jurul multor cetăți, ca să le apere?', null, 'un șanț cu apă', ['un parc', 'o pădure de brazi'], 'Șanțul cu apă îi oprea pe cei de afară.'),
    // mediu
    e('Cine a construit Cetatea Râșnov?', null, 'sătenii', ['romanii', 'un rege'], 'Râșnov este o cetate țărănească.'),
    e('În ce oraș oamenii locuiesc și azi în cetate?', null, 'Sighișoara', ['Bran', 'Râșnov'], 'La Sighișoara, cetatea e locuită și azi.'),
    e('Ce oraș i-a dăruit reginei Maria Castelul Bran?', null, 'Brașov', ['Iași', 'Cluj'], 'Orașul Brașov i-a dăruit castelul reginei Maria, în o mie nouă sute douăzeci.'),
    e('Ce domn a întărit Cetatea Sucevei?', null, 'Ștefan cel Mare', ['Iancu de Hunedoara', 'regele Carol'], 'Suceava era cetatea de scaun a lui Ștefan cel Mare.'),
    e('Cum se numesc deschizăturile înguste din zid, folosite de apărători?', null, 'metereze', ['creneluri', 'bastioane'], 'Crenelurile sunt sus, ca niște dinți; meterezele sunt deschizături în zid.'),
    e('Cine a locuit în Castelul Corvinilor?', null, 'Iancu de Hunedoara', ['Ștefan cel Mare', 'regina Maria'], 'Castelul Corvinilor a fost reședința lui Iancu de Hunedoara și a fiului său.'),
    // de gândire
    e('Castelul Peleș este o cetate de apărare?', null, 'nu, este o locuință regală', ['da, are ziduri de apărare'], 'Peleș a fost construit ca locuință pentru familia regală.'),
    e('Ce întâmplare importantă a „văzut” Cetatea Alba Carolina?', 'Ce întâmplare importantă a văzut Cetatea Alba Carolina?', 'Marea Unire', ['întemeierea Histriei', 'construirea podului de la Drobeta'], 'La Alba Iulia s-a hotărât Marea Unire.'),
    e('Dracula a fost un domn care a locuit la Bran?', null, 'nu, este un personaj inventat', ['da, a locuit acolo toată viața'], 'Dracula e un personaj dintr-un roman. Castelul Bran e real.'),
    e('De ce aveau cetățile fântâni și magazii cu hrană?', null, 'ca oamenii să poată rămâne mult timp închiși înăuntru', ['ca să vândă apă', 'pentru spectacole'], 'Când porțile erau închise, oamenii aveau nevoie de apă și hrană.'),
  ];
}
