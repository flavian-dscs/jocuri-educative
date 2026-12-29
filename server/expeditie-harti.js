'use strict';
// 🗺️ Hărțile „Expediției”: drumul pe tot anul al unei grupe de after-school sau al unei clase (server/expeditie.js).
// Conținut original: numele locurilor, câte o informație adevărată, scurtă, pe înțelesul copiilor de 6–10 ani, și „provocarea
// opririi” (o activitate fără ecran pentru toată grupa: un cântec, un joc de mișcare, 5 minute de vorbă, un desen).
// Hărțile sunt desenate din cod (contur simplificat, emoji), deci nu folosesc imagini de la alții. Locurile sunt aproximative:
// unele puncte sunt mutate puțin ca să nu se suprapună pe ecran. Informațiile sunt verificate și neutre (fără clasamente,
// fără politică); cântecele propuse sunt populare, vechi, cunoscute de copii.
// x, y: în desenul hărții (viewBox). La România se calculează din longitudine și latitudine.

const TIPURI = { miscare: '🤸 Joc de mișcare', cantec: '🎵 Cântec și ritm', discutie: '💬 5 minute de vorbă', joc: '🎲 Joc în grup', desen: '🖍️ Desen' };

// ---------------------------------------------------------------- 🇷🇴 Expediția prin România
// proiecția: x = 30 + (lon − 20,2) · 91, y = 20 + (48,4 − lat) · 130 (gradele de longitudine sunt mai scurte la 46° nord)
const ro = (lon, lat) => [Math.round(30 + (lon - 20.2) * 91), Math.round(20 + (48.4 - lat) * 130)];
const CONTUR_RO = [
  [22.88, 47.95], [23.5, 48.0], [24.0, 47.95], [24.6, 47.95], [25.0, 47.73], [25.6, 47.95], [26.3, 48.08], [26.63, 48.26], [27.0, 48.12],
  [27.4, 47.75], [27.8, 47.3], [28.1, 46.75], [28.25, 46.4], [28.1, 45.95], [28.2, 45.47], [28.75, 45.3], [29.3, 45.42], [29.7, 45.25],
  [29.65, 45.0], [29.2, 44.8], [29.0, 44.65], [28.75, 44.35], [28.65, 44.17], [28.6, 43.9], [28.58, 43.73], [28.0, 43.85], [27.6, 43.98],
  [27.27, 44.12], [26.64, 44.08], [25.97, 43.88], [25.37, 43.65], [24.87, 43.75], [24.5, 43.77], [23.95, 43.77], [22.93, 43.99],
  [22.85, 44.25], [22.66, 44.63], [22.4, 44.72], [22.0, 44.55], [21.66, 44.72], [21.4, 44.8], [21.2, 45.1], [20.75, 45.5], [20.26, 46.11],
  [20.73, 46.2], [21.17, 46.3], [21.45, 46.7], [21.75, 47.05], [22.0, 47.4], [22.45, 47.8],
];
const MAREA_NEAGRA = [[28.58, 43.6], [30.8, 43.6], [30.8, 45.8], [29.7, 45.25], [29.65, 45.0], [29.2, 44.8], [29.0, 44.65], [28.75, 44.35], [28.65, 44.17], [28.6, 43.9]];
const DUNAREA = [[21.4, 44.8], [21.66, 44.72], [22.0, 44.57], [22.4, 44.72], [22.66, 44.63], [22.85, 44.25], [22.93, 43.99], [23.95, 43.79], [24.5, 43.79], [24.87, 43.77],
  [25.37, 43.67], [25.97, 43.9], [26.64, 44.1], [27.27, 44.14], [27.9, 44.3], [28.0, 44.7], [27.95, 45.25], [28.1, 45.45], [28.75, 45.33], [29.3, 45.2], [29.7, 45.16]];
const CARPATI = [[24.0, 47.85], [24.8, 47.55], [25.4, 47.3], [25.8, 46.8], [26.1, 46.3], [26.2, 45.9], [25.9, 45.5], [25.2, 45.42], [24.4, 45.5], [23.6, 45.4], [22.9, 45.3], [22.4, 45.05], [22.2, 44.85]];
const APUSENI = [[22.4, 46.95], [22.7, 46.6], [22.95, 46.3], [23.2, 46.05]];

const OPRIRI_RO = [
  ['bucuresti', 'București', '🏛️', 26.10, 44.43, 'București este capitala României și cel mai mare oraș al țării. Prin mijlocul lui curge râul Dâmbovița.',
    'discutie', 'Ce ați lua cu voi într-o expediție prin toată țara? Fiecare spune un singur lucru, apoi facem împreună lista rucsacului grupei.'],
  ['berca', 'Vulcanii noroioși', '🌋', 26.73, 45.35, 'Lângă Berca, în județul Buzău, sunt vulcani noroioși: din pământ ies bule de gaz care împing noroiul afară și fac movile mici, ca niște vulcani în miniatură.',
    'miscare', 'Faceți-vă mici, ghemuiți, ca o bulă de gaz sub noroi. La „Pac!” săriți toți în sus, apoi vă faceți iar mici. De 5 ori, tot mai repede!'],
  ['baragan', 'Câmpia Bărăganului', '🌾', 27.3, 44.6, 'Bărăganul este o câmpie mare și netedă. Aici se cultivă mult grâu, porumb și floarea-soarelui, din care se fac pâinea, mălaiul și uleiul.',
    'joc', 'La „grâu” vă legănați ca spicele în vânt, la „porumb” stați drepți și înalți, la „floarea-soarelui” vă întoarceți fața spre fereastră, spre soare. Cine conduce jocul schimbă cuvintele tot mai repede.'],
  ['cernavoda', 'Podul de la Cernavodă', '🌉', 28.03, 44.34, 'Podul de la Cernavodă trece peste Dunăre. L-a construit inginerul Anghel Saligny și a fost deschis în anul 1895, ca trenurile să poată ajunge la mare.',
    'joc', 'Faceți un pod din oameni: doi copii se țin de mâini, sus, ca o boltă, iar ceilalți trec pe sub pod, pe rând, ca un tren. Apoi alți doi fac podul.'],
  ['constanta', 'Portul Constanța', '⚓', 28.63, 44.17, 'Constanța este un oraș vechi de la Marea Neagră. Aici este cel mai mare port al României, unde vin vapoare din toată lumea.',
    'discutie', 'Dacă ați fi căpitanii unui vapor, ce ați duce în alte țări și ce ați aduce înapoi acasă? Fiecare spune câte o idee.'],
  ['marea-neagra', 'Marea Neagră', '🌊', 28.58, 43.82, 'Apa Mării Negre este mai puțin sărată decât apa oceanelor. Vara, pe plajele ei vin mulți oameni la soare și la scăldat.',
    'miscare', 'Stați în cerc. La „val mic” mișcați mâinile încet, jos; la „val mare” ridicați brațele sus și vă legănați; la „liniște pe mare” stați nemișcați.'],
  ['histria', 'Cetatea Histria', '🏺', 28.77, 44.55, 'Histria a fost întemeiată de greci acum aproximativ 2.600 de ani, lângă mare. Este socotită cel mai vechi oraș de pe teritoriul României.',
    'discutie', 'Arheologii găsesc vase, monede și ziduri vechi. Ce obiect de-al nostru ar găsi un arheolog peste 1.000 de ani? Ce ar crede el despre noi?'],
  ['delta', 'Delta Dunării', '🛶', 29.0, 45.05, 'În Delta Dunării, fluviul se desparte în brațe și canale înainte să ajungă la mare. Aici trăiesc peste 300 de feluri de păsări, printre ele pelicanii.',
    'miscare', 'Zborul pelicanilor: întindeți brațele ca niște aripi mari și „zburați” încet prin sală, fără să vă atingeți. La „pește!” vă aplecați să prindeți un pește cu ciocul.'],
  ['sulina', 'Sulina', '⛵', 29.65, 45.16, 'Sulina este orașul cel mai din est al României. Aici, brațul Sulina al Dunării se varsă în Marea Neagră.',
    'joc', 'Busola grupei: cine conduce jocul spune „est”, „vest”, „nord” sau „sud”, iar voi arătați toți în direcția aceea. Mai întâi încet, apoi tot mai repede.'],
  ['galati', 'Galați', '🚢', 28.05, 45.43, 'Galați este cel mai mare port al României de pe Dunăre. Aici, într-un șantier naval, se construiesc nave.',
    'desen', 'Fiecare desenează o barcă sau o navă, cât de mare vrea. Le așezăm apoi pe un râu lung, desenat pe o foaie mare: flota grupei!'],
  ['iasi', 'Iași', '🎓', 27.59, 47.16, 'La Iași s-a deschis, în anul 1860, prima universitate modernă din România. Orașul este așezat pe mai multe dealuri.',
    'discutie', 'Ce ați vrea să învățați când veți fi mari? Fiecare începe cu „Eu aș vrea să învăț…”.'],
  ['humulesti', 'Humulești', '📖', 26.36, 47.20, 'La Humulești, lângă Târgu Neamț, s-a născut scriitorul Ion Creangă. El a scris „Amintiri din copilărie”, despre năzbâtiile lui de când era mic.',
    'discutie', 'Povestiți, pe rând, o întâmplare amuzantă de când erați mai mici, ca Ion Creangă. Râdem împreună cu cel care povestește, nu de el.'],
  ['lacul-rosu', 'Lacul Roșu', '🌲', 25.79, 46.79, 'Lacul Roșu s-a format acum aproape 200 de ani, când o bucată de munte s-a prăbușit și a oprit apa unui pârâu. Din apă ies și azi trunchiurile copacilor de atunci.',
    'miscare', 'Stați nemișcați ca niște trunchiuri de copac. Când trece „vântul” (cel care conduce jocul) pe lângă voi, vă legănați puțin, apoi încremeniți la loc.'],
  ['voronet', 'Mănăstirea Voroneț', '💙', 25.86, 47.52, 'Mănăstirea Voroneț are picturi și pe pereții de afară. Albastrul lor e atât de frumos, încât în toată lumea i se spune „albastru de Voroneț”.',
    'desen', 'Fiecare își alege culoarea preferată și îi dă un nume, ca „albastrul de Voroneț”: de exemplu „verdele pădurii noastre”. Desenați ceva doar cu culoarea voastră.'],
  ['suceava', 'Cetatea Sucevei', '🏰', 26.26, 47.65, 'Suceava a fost cetatea de scaun, adică orașul de unde se conducea Moldova, pe vremea lui Ștefan cel Mare, acum mai bine de 500 de ani.',
    'joc', 'Construiți împreună, în 5 minute, o cetate din pernuțe, cărți sau cuburi. Fiecare pune măcar o „piatră”.'],
  ['mocanita', 'Mocănița', '🚂', 24.43, 47.72, 'La Vișeu de Sus, în Maramureș, merge și azi Mocănița: un tren mic, cu locomotivă cu aburi, pe Valea Vaserului, printre munți și păduri.',
    'miscare', 'Trenul grupei: vă prindeți de umeri și porniți încet, „ciuf-ciuf”, apoi tot mai repede; la deal mai încet, la vale mai repede. La „Stație!” vă opriți și cel din spate trece în față.'],
  ['biserici-lemn', 'Bisericile de lemn', '⛪', 24.0, 47.80, 'În Maramureș sunt biserici făcute numai din lemn, cu turnuri înalte și subțiri. Opt dintre ele sunt în patrimoniul mondial UNESCO.',
    'joc', 'Meșterii lucrau doar cu lemn. Ce lucruri din jurul nostru sunt făcute din lemn? Fiecare găsește unul în sală și îl arată.'],
  ['turda', 'Salina Turda', '🧂', 23.78, 46.58, 'Salina Turda este o mină veche de sare, adâncă în pământ. Înăuntru e un lac pe care te poți plimba cu barca și chiar o roată mare, ca în parcul de distracții.',
    'joc', 'În 5 minute, căutați prin sală obiecte albe, albe ca sarea. Le puneți la un loc și le numărați împreună.'],
  ['scarisoara', 'Ghețarul Scărișoara', '🧊', 22.82, 46.49, 'În Munții Apuseni, în Peștera Scărișoara, este un ghețar sub pământ. O parte din gheața lui are câteva mii de ani.',
    'miscare', 'Statuile de gheață: dansați cât bate cineva din palme. Când se oprește, înghețați ca niște statui. Apoi vă „topiți” încet, până jos.'],
  ['pestera-ursilor', 'Peștera Urșilor', '🐻', 22.40, 46.70, 'În Peștera Urșilor s-au găsit oasele multor urși de peșteră, animale mari care au trăit acum zeci de mii de ani. Peștera are stalactite și stalagmite, ca niște lumânări de piatră.',
    'joc', 'Ursul doarme: unul dintre voi e ursul și stă cu ochii închiși. Ceilalți se apropie în vârful picioarelor. Când ursul spune „M-am trezit!”, toți încremenesc.'],
  ['oradea', 'Oradea', '🌸', 21.92, 47.06, 'Oradea are multe clădiri vechi împodobite cu flori, linii unduite și vitralii colorate, în stilul numit Art Nouveau.',
    'desen', 'Desenați fereastra unei case din povești, cu flori și linii unduite, și colorați-o ca pe un vitraliu. Le lipim apoi pe toate pe geam.'],
  ['timisoara', 'Timișoara', '💡', 21.23, 45.75, 'În anul 1884, Timișoara a fost unul dintre primele orașe din Europa cu străzile luminate de becuri electrice.',
    'joc', 'La „lumină!” vă ridicați și deschideți larg mâinile, ca niște becuri aprinse; la „întuneric!” vă ghemuiți și închideți ochii. Apoi conduce jocul altcineva.'],
  ['decebal', 'Chipul lui Decebal', '🗿', 22.30, 44.63, 'La Cazanele Dunării, chipul regelui dac Decebal este sculptat în stâncă, deasupra apei. Are 55 de metri și este cea mai înaltă sculptură în piatră din Europa.',
    'miscare', 'În perechi: unul e sculptorul și îi „modelează” celuilalt, cu grijă, o poză (mâinile, capul). Ceilalți ghicesc ce arată statuia. Apoi schimbați rolurile.'],
  ['targu-jiu', 'Brâncuși la Târgu Jiu', '♾️', 23.28, 45.04, 'La Târgu Jiu sunt operele sculptorului Constantin Brâncuși: Coloana fără sfârșit, Poarta sărutului și Masa tăcerii. Brâncuși s-a născut în satul Hobița, în Gorj.',
    'joc', 'Masa tăcerii: stați în cerc, ca scaunele din jurul mesei lui Brâncuși, și păstrați liniștea un minut întreg. Apoi spuneți, pe rând, ce sunete ați auzit în liniște.'],
  ['horezu', 'Ceramica de Horezu', '🐓', 24.0, 45.15, 'La Horezu, olarii fac farfurii și ulcele din lut, pictate cu cocoși, flori și spirale. Meșteșugul lor este în patrimoniul UNESCO.',
    'desen', 'Desenați o farfurie mare și rotundă și pictați pe ea un cocoș, flori sau spirale, ca la Horezu. La final facem expoziția olarilor grupei.'],
  ['poenari', 'Cetatea Poenari', '🪜', 24.55, 45.25, 'Cetatea Poenari stă pe vârful unui munte, deasupra râului Argeș. Ca să ajungi la ea, urci aproape 1.500 de trepte!',
    'miscare', 'Urcăm la cetate: faceți pe loc 20 de pași mari, cu genunchii sus, numărând cu voce tare. Apoi coborâți 10 pași, în vârful picioarelor.'],
  ['peles', 'Castelul Peleș', '👑', 25.70, 45.20, 'Castelul Peleș din Sinaia a fost construit pentru regele Carol I. A fost unul dintre primele castele din Europa cu lumină electrică.',
    'discutie', 'Dacă grupa ar avea un castel, ce cameră n-ar trebui să lipsească? Fiecare propune o cameră (a jocurilor, a cărților…) și desenăm planul împreună.'],
  ['babele', 'Babele și Sfinxul', '🪨', 25.25, 45.38, 'Sus, pe Platoul Bucegi, vântul, ploaia și gerul au sculptat în mii de ani niște stânci ciudate. Una seamănă cu un chip de om și se numește Sfinxul.',
    'joc', 'Fiecare face cu corpul o formă (un animal sau un obiect) și stă nemișcat ca o stâncă, iar ceilalți ghicesc ce este.'],
  ['bran', 'Castelul Bran', '🗝️', 25.10, 45.68, 'Castelul Bran stă pe o stâncă, la trecătoarea dintre Transilvania și Țara Românească. Regina Maria l-a îndrăgit mult și a locuit aici în multe veri.',
    'joc', 'Cheia castelului: cineva ascunde în sală o „cheie” (o radieră, un creion) cât ceilalți stau cu ochii închiși. Grupa caută, iar el spune doar „cald” sau „rece”.'],
  ['brasov', 'Biserica Neagră', '🔔', 25.72, 45.75, 'În Brașov se află Biserica Neagră, o biserică foarte veche și foarte mare. I se spune „Neagră” pentru că zidurile i s-au înnegrit într-un mare incendiu, în anul 1689.',
    'cantec', 'Clopotele: împărțiți-vă în trei. Primul grup cântă „ding”, al doilea „dang”, al treilea „dong”, pe rând, ca niște clopote. Apoi toți odată, încet, apoi tare.'],
  ['sfanta-ana', 'Lacul Sfânta Ana', '🏞️', 25.89, 46.13, 'Lacul Sfânta Ana s-a format în craterul unui vulcan stins de foarte mult timp. Este singurul lac vulcanic din România.',
    'miscare', 'Un vulcan care adoarme: începeți ghemuiți, apoi „erupeți” încet, tot mai sus, cu brațele în sus. Apoi vulcanul se liniștește și se face lac: respirați adânc de 5 ori.'],
  ['sighisoara', 'Sighișoara', '🕰️', 24.79, 46.22, 'Sighișoara are o cetate veche în care oamenii locuiesc și azi. În Turnul cu Ceas sunt figurine de lemn: în fiecare zi a săptămânii se arată alta.',
    'joc', 'Ceasul viu: doi copii sunt acele ceasului și arată cu brațele ora spusă de grupă („ora 3!”). Apoi spunem împreună zilele săptămânii, de luni până duminică.'],
  ['fagaras', 'Munții Făgăraș', '⛰️', 24.62, 45.62, 'În Munții Făgăraș este Vârful Moldoveanu, cel mai înalt vârf din România: 2.544 de metri. Peste acești munți urcă un drum cu multe serpentine, Transfăgărășanul.',
    'miscare', 'Urcăm pe munte: mergeți pe loc, cu un rucsac imaginar în spate, tot mai încet, ca pe o pantă grea. Sus pe vârf, strigați toți împreună: „Am ajuns!”'],
  ['sibiu', 'Sibiu', '👀', 24.15, 45.79, 'Multe case vechi din Sibiu au pe acoperiș ferestre mici și lungi, care par niște ochi ce privesc orașul. De aceea se spune că Sibiul are ochi.',
    'joc', 'Ochii orașului: cineva se uită printr-o „fereastră” făcută din mâini și descrie un lucru din sală, fără să-l numească. Ceilalți ghicesc ce a văzut.'],
  ['sarmizegetusa', 'Sarmizegetusa Regia', '☀️', 23.31, 45.62, 'În Munții Orăștiei se află Sarmizegetusa Regia, cea mai importantă cetate a dacilor. Acolo se văd și azi urmele unui sanctuar mare și rotund, din piatră și lemn.',
    'joc', 'Stați toți într-un cerc mare, ca sanctuarul dacilor. Fiecare spune numele unui lucru din natură (soare, râu, munte…), fără să repete ce s-a spus.'],
  ['corvin', 'Castelul Corvinilor', '🛡️', 22.89, 45.75, 'Castelul Corvinilor din Hunedoara are turnuri, un pod lung și săli mari. Este unul dintre cele mai mari castele vechi din Europa.',
    'joc', 'Cavalerii politicoși: mergeți prin sală și, când întâlniți pe cineva, faceți o plecăciune și îi spuneți ceva frumos. Cine primește o vorbă bună o dă mai departe.'],
  ['alba-iulia', 'Alba Iulia', '🇷🇴', 23.58, 46.07, 'La Alba Iulia, pe 1 decembrie 1918, s-a hotărât unirea Transilvaniei cu România. De aceea, 1 Decembrie este Ziua Națională a României.',
    'cantec', 'Am ajuns la capătul expediției! Faceți o horă mare, toată grupa, și cântați împreună „Hai să dăm mână cu mână”. Apoi fiecare spune locul preferat din călătorie.'],
];

// ---------------------------------------------------------------- 🌍 În jurul lumii (desen ca într-o carte de povești:
// continentele sunt forme simple, iar Europa e mărită, ca locurile să încapă pe ecran)
const CONTINENTE = [
  ['America de Nord', [[70, 95], [180, 50], [300, 60], [335, 115], [300, 165], [278, 235], [232, 252], [236, 300], [200, 312], [160, 272], [118, 242], [82, 172]]],
  ['Groenlanda', [[268, 30], [330, 22], [345, 52], [300, 72], [270, 55]]],
  ['America de Sud', [[232, 322], [300, 318], [352, 358], [332, 420], [292, 470], [270, 528], [250, 524], [248, 452], [228, 392]]],
  ['Europa', [[380, 112], [420, 62], [500, 48], [522, 98], [580, 128], [592, 200], [565, 232], [548, 268], [522, 242], [500, 256], [465, 218], [440, 212], [400, 206], [394, 160]]],
  ['Islanda', [[340, 68], [362, 56], [384, 66], [372, 84], [348, 84]]],
  ['Africa', [[420, 272], [520, 256], [600, 270], [620, 330], [605, 382], [570, 440], [530, 500], [500, 494], [480, 430], [460, 360], [425, 320]]],
  ['Madagascar', [[618, 412], [636, 418], [640, 452], [626, 470], [614, 450]]],
  ['Asia', [[560, 60], [700, 40], [880, 45], [950, 100], [880, 150], [865, 240], [830, 300], [780, 322], [740, 345], [700, 322], [655, 302], [610, 256], [592, 200], [580, 128]]],
  ['Japonia', [[900, 178], [918, 184], [924, 222], [912, 252], [900, 240], [904, 210]]],
  ['Australia', [[800, 400], [880, 385], [932, 420], [922, 490], [860, 502], [810, 472]]],
  ['Noua Zeelandă', [[956, 478], [970, 486], [968, 512], [954, 532], [948, 510]]],
  ['Antarctica', [[250, 566], [400, 548], [600, 554], [800, 548], [905, 566], [905, 600], [250, 600]]],
];
const OPRIRI_LUME = [
  ['romania', 'Plecăm din România', '🎒', 548, 190, 'România are munți, dealuri, câmpii, Delta Dunării și o ieșire la Marea Neagră. De aici pornim în jurul lumii!',
    'discutie', 'Ce ar trebui să știe un copil din altă țară despre locul nostru? Fiecare spune un lucru și facem din ele o carte poștală a grupei.'],
  ['atena', 'Acropole, Grecia', '🏛️', 535, 250, 'Pe dealul Acropole din Atena se află Partenonul, un templu construit acum aproape 2.500 de ani. Tot în Grecia au început, demult, Jocurile Olimpice.',
    'miscare', 'Mini-olimpiada grupei: sărituri pe loc, alergare pe loc și o aruncare cu o minge imaginară. Toată lumea primește aplauze, nu medalii.'],
  ['roma', 'Colosseumul, Italia', '🏟️', 480, 235, 'Colosseumul din Roma este o arenă uriașă, construită acum aproape 2.000 de ani. În el încăpeau zeci de mii de oameni.',
    'joc', 'Valul de pe stadion: stați în cerc; pe rând, fiecare se ridică, ridică brațele și se așază la loc. Cât de repede face valul tot cercul?'],
  ['paris', 'Turnul Eiffel, Franța', '🗼', 430, 180, 'Turnul Eiffel din Paris a fost construit din fier, pentru o mare expoziție, în anul 1889. Are peste 300 de metri înălțime.',
    'joc', 'Construiți împreună, în 5 minute, un turn cât mai înalt din cuburi, pahare sau cărți. Turnul e al tuturor: fiecare adaugă o bucată.'],
  ['tarile-de-jos', 'Morile de vânt, Țările de Jos', '🌷', 458, 140, 'În Țările de Jos, o mare parte din pământ este mai jos decât nivelul mării. Demult, morile de vânt ajutau la scoaterea apei de pe câmpuri.',
    'miscare', 'Morile de vânt: întindeți brațele și rotiți-le încet, ca elicele unei mori. Când „bate vântul tare”, mai repede; când se oprește vântul, stați.'],
  ['londra', 'Big Ben, Marea Britanie', '🕰️', 405, 132, '„Big Ben” este numele clopotului mare din turnul cu ceas de lângă Parlamentul din Londra. Bate orele de mai bine de 150 de ani.',
    'joc', 'Cineva spune o oră (de exemplu 4), iar grupa „bate” de atâtea ori din palme, toți deodată: „Bong! Bong!…”'],
  ['norvegia', 'Fiordurile, Norvegia', '🛶', 478, 82, 'Norvegia are fiorduri: golfuri lungi și înguste de mare, între munți înalți. Le-au săpat ghețarii, acum foarte mult timp.',
    'miscare', 'Vâslim pe fiord: stați câte doi, unul în spatele celuilalt, și vâsliți în același ritm. Cel din față spune „Trage!” și amândoi trageți la vâsle.'],
  ['islanda', 'Gheizerele, Islanda', '♨️', 362, 72, 'În Islanda sunt gheizere: izvoare care aruncă din pământ, din când în când, un jet de apă fierbinte și abur, sus în aer.',
    'miscare', 'Stați ghemuiți. Cel care conduce numără încet, iar la „Acum!” săriți toți în sus, ca un jet de apă. Nu știți niciodată când vine „acum”!'],
  ['niagara', 'Cascada Niagara', '💦', 250, 175, 'Cascada Niagara este la granița dintre Canada și Statele Unite ale Americii. În fiecare secundă cade pe acolo foarte multă apă, cu un zgomot puternic.',
    'cantec', 'Ploaia care crește: frecați palmele (ploaie măruntă), pocniți din degete, bateți ușor pe genunchi, apoi din picioare (cascada!). Apoi înapoi, până la liniște.'],
  ['new-york', 'Statuia Libertății, SUA', '🗽', 268, 215, 'Statuia Libertății din New York a fost un dar al Franței pentru Statele Unite ale Americii, în anul 1886. Ține sus, în mână, o torță.',
    'discutie', 'Statuia a fost un cadou de la o țară pentru alta. Ce cadou fără bani ar putea face grupa noastră altor copii (un desen, un cântec, o scrisoare)? Hotărâți împreună.'],
  ['marele-canion', 'Marele Canion, SUA', '🏜️', 140, 215, 'Marele Canion este o vale uriașă, săpată în piatră de râul Colorado, timp de milioane de ani. Straturile de piatră au culori diferite, ca o prăjitură.',
    'joc', 'Ecoul din canion: cineva spune un cuvânt scurt, iar grupa îl repetă de trei ori, tot mai încet, ca un ecou care se depărtează.'],
  ['chichen-itza', 'Piramida mayașă, Mexic', '🗓️', 205, 285, 'La Chichén Itzá, în Mexic, se află o piramidă în trepte construită de mayași, un popor vechi care avea un calendar foarte exact.',
    'joc', 'Spuneți împreună lunile anului, de la ianuarie la decembrie. Când auziți luna în care e ziua voastră, vă ridicați, apoi vă așezați la loc.'],
  ['galapagos', 'Insulele Galápagos', '🐢', 215, 345, 'Pe insulele Galápagos trăiesc țestoase uriașe, care pot trăi mai mult de 100 de ani. Tot acolo trăiesc iguane care înoată în mare.',
    'miscare', 'Mergeți ca țestoasele, în patru labe, foarte, foarte încet, până la perete. Nu e o cursă: e un joc de răbdare. Apoi vă odihniți „în carapace”, ghemuiți.'],
  ['machu-picchu', 'Machu Picchu, Peru', '🦙', 258, 395, 'Machu Picchu este un oraș vechi al incașilor, construit sus, pe un munte din Anzi. Pe terasele lui se plimbă și azi lame.',
    'joc', 'În perechi: unul duce pe cap o carte sau o pernuță, mergând drept și atent până la perete, iar celălalt îl ajută cu vorba. Apoi schimbați.'],
  ['amazonia', 'Pădurea Amazoniană', '🦜', 310, 355, 'Pădurea Amazoniană, din America de Sud, este cea mai mare pădure tropicală din lume. Aici trăiesc papagali, maimuțe, jaguari și nenumărate insecte.',
    'cantec', 'Fiecare alege un animal din pădurea tropicală și face încet sunetul lui. Întâi toți deodată, apoi doar păsările, apoi doar maimuțele.'],
  ['antarctica', 'Antarctica', '🐧', 440, 574, 'Antarctica este cel mai rece continent, acoperit aproape în întregime de gheață. Acolo trăiesc pinguinii împărați.',
    'miscare', 'Țineți brațele lipite de corp și mergeți cu pași mici, legănându-vă, ca pinguinii. Ca să vă încălziți, vă strângeți toți laolaltă, apoi vă schimbați locurile.'],
  ['capul-bunei-sperante', 'Capul Bunei Speranțe', '🌅', 522, 470, 'Capul Bunei Speranțe este aproape de capătul din sud al Africii. Pe plajele din apropiere trăiesc pinguini africani.',
    'discutie', 'În numele locului e cuvântul „speranță”. Ce sperăm să facem împreună luna aceasta? Alegeți un singur lucru și scrieți-l pe o foaie.'],
  ['madagascar', 'Madagascar', '🐒', 628, 440, 'Madagascar este o insulă mare, lângă Africa. Lemurii, niște animale jucăușe cu coada lungă, trăiesc în natură doar aici.',
    'miscare', 'Săriți lateral, cu brațele sus, ca lemurii. Apoi stați în echilibru pe un picior, ca pe o creangă, cât numărăm până la 10.'],
  ['savana', 'Savana africană', '🦒', 565, 375, 'În savana africană trăiesc girafe, zebre, elefanți și lei. În fiecare an, turme uriașe de animale pornesc la drum după iarbă proaspătă.',
    'joc', 'Cine conduce spune un animal, iar grupa îl imită: girafa (pe vârfuri, cu gâtul lung), elefantul (trompa), zebra (în galop), leul (un răget încet).'],
  ['sahara', 'Deșertul Sahara', '🐪', 470, 300, 'Sahara este cel mai mare deșert fierbinte din lume. Cămilele pot merge zile întregi prin deșert fără să bea apă.',
    'discutie', 'Plecați cu o caravană prin deșert. Ce trebuie să luați cu voi și de ce? Și ce nu vă trebuie deloc acolo?'],
  ['giza', 'Piramidele din Egipt', '🔺', 562, 282, 'Marile piramide de la Giza, din Egipt, au fost construite acum mai bine de 4.500 de ani. Vechii egipteni scriau cu desene mici, numite hieroglife.',
    'desen', 'Inventați hieroglife: fiecare literă devine un desen mic (o pasăre, un val, un soare). Scrieți un cuvânt scurt cu ele și lăsați-i pe ceilalți să-l ghicească.'],
  ['taj-mahal', 'Taj Mahal, India', '🕌', 690, 282, 'Taj Mahal, din India, este o clădire mare de marmură albă, construită acum aproape 400 de ani. În lumina soarelui pare că își schimbă culoarea.',
    'miscare', 'La „elefant” faceți pași grei și rari, la „șoricel” pași mici, iuți și fără zgomot. Cine conduce schimbă animalele tot mai des.'],
  ['everest', 'Muntele Everest', '🏔️', 730, 248, 'Everest, din Munții Himalaya, este cel mai înalt munte de pe Pământ: aproape 8.850 de metri. Sus e foarte frig și aerul e rar, așa că alpiniștii urcă încet, cu multe pauze.',
    'miscare', 'Respirația alpinistului: trageți aer pe nas cât numărăm până la 4, țineți-l 2 secunde, apoi suflați încet pe gură până la 6. De 5 ori, cu ochii închiși.'],
  ['panda', 'Ursul panda, China', '🐼', 790, 268, 'Ursul panda uriaș trăiește în pădurile de bambus din munții Chinei. Mănâncă mai ales bambus, multe ore pe zi.',
    'joc', 'Sunteți urși panda care mănâncă bambus cât de încet se poate. Când cine conduce spune „iepure!”, „pisică!” sau „panda!”, vă mișcați ca animalul spus.'],
  ['marele-zid', 'Marele Zid Chinezesc', '🧱', 832, 205, 'Marele Zid Chinezesc are mii de kilometri lungime. A fost construit și reconstruit, bucată cu bucată, de-a lungul a sute de ani.',
    'joc', 'Zidul grupei: stați umăr la umăr, într-un rând lung, și mutați-vă împreună spre dreapta, apoi spre stânga, fără să se rupă zidul.'],
  ['baikal', 'Lacul Baikal, Rusia', '💧', 790, 128, 'Lacul Baikal, din Siberia, este cel mai adânc lac din lume. Iarna, gheața lui e atât de groasă și de limpede încât se văd prin ea bule înghețate.',
    'miscare', 'Patinăm pe lac: faceți pași lungi, alunecați, fără să ridicați tălpile, cu mâinile la spate, încet și cu grijă unii de alții.'],
  ['fuji', 'Muntele Fuji, Japonia', '🗻', 912, 215, 'Muntele Fuji este un vulcan și cel mai înalt munte din Japonia. Vârful lui e acoperit de zăpadă o mare parte din an.',
    'desen', 'Îndoiți o foaie în formă de triunghi, ca un munte, și desenați zăpada în vârf. Le punem apoi pe toate una lângă alta: lanțul de munți al grupei.'],
  ['corali', 'Marea Barieră de Corali', '🐠', 935, 432, 'Marea Barieră de Corali, din Australia, este cel mai mare recif de corali din lume. Coralii sunt animale mici, care trăiesc împreună în colonii uriașe.',
    'joc', 'Câțiva dintre voi sunt corali și stau pe loc, cu brațele ca niște ramuri. Ceilalți sunt peștișori care înoată printre ei fără să-i atingă. Apoi schimbați.'],
  ['canguri', 'Cangurii, Australia', '🦘', 852, 452, 'În Australia trăiesc cangurii și koala. Puii lor cresc într-un buzunar de pe burta mamei, numit marsupiu.',
    'miscare', 'Săriturile cangurului: săriți cu picioarele lipite, înainte, de 5 ori, apoi înapoi, cu grijă. Câte sărituri de cangur are sala noastră?'],
  ['noua-zeelanda', 'Noua Zeelandă', '🥝', 960, 505, 'Noua Zeelandă este o țară formată din insule, departe, în sudul Oceanului Pacific. Aici trăiește pasărea kiwi, care nu poate zbura.',
    'discutie', 'Am ajuns la capătul călătoriei în jurul lumii! Fiecare spune locul preferat din expediție și de ce. Apoi ne aplaudăm: am făcut drumul împreună.'],
];

const oprire = ([id, nume, emoji, a, b, fapt, tip, text], proiectie) => {
  const [x, y] = proiectie ? proiectie(a, b) : [a, b];
  return { id, nume, emoji, x, y, fapt, provocare: { tip, tip_text: TIPURI[tip], text } };
};
const puncte = (lista, proiectie = (x, y) => [x, y]) => lista.map(([a, b]) => proiectie(a, b).join(',')).join(' ');

const HARTI = [
  {
    id: 'romania',
    nume: 'Expediția prin România',
    emoji: '🇷🇴',
    descriere: 'De la București la mare și în Delta Dunării, prin Moldova și Maramureș, prin peșteri, castele și munți, până la Alba Iulia.',
    latime: 1000,
    inaltime: 670,
    desen: {
      fundal: '#f4ecd8',
      apa: [puncte(MAREA_NEAGRA, ro)],
      uscat: [puncte(CONTUR_RO, ro)],
      rauri: [puncte(DUNAREA, ro)],
      munti: [puncte(CARPATI, ro), puncte(APUSENI, ro)],
      etichete: [{ x: ro(29.9, 44.25)[0], y: ro(29.9, 44.25)[1], text: 'Marea Neagră' }, { x: ro(24.2, 43.45)[0], y: ro(24.2, 43.45)[1], text: 'Dunărea' }],
    },
    opriri: OPRIRI_RO.map((o) => oprire(o, ro)),
  },
  {
    id: 'lumea',
    nume: 'În jurul lumii',
    emoji: '🌍',
    descriere: 'Din România prin Europa, peste ocean în America, la pinguinii din Antarctica, prin Africa și Asia, până în Australia și Noua Zeelandă.',
    latime: 1000,
    inaltime: 600,
    desen: {
      fundal: '#cfe8f6',
      apa: [],
      uscat: CONTINENTE.map(([, p]) => puncte(p)),
      rauri: [],
      munti: [],
      etichete: [{ x: 360, y: 280, text: 'Oceanul Atlantic' }, { x: 760, y: 500, text: 'Oceanul Indian' }, { x: 80, y: 420, text: 'Oceanul Pacific' }],
    },
    opriri: OPRIRI_LUME.map((o) => oprire(o)),
  },
];
const DUPA_ID = new Map(HARTI.map((x) => [x.id, x]));

module.exports = { HARTI, DUPA_ID, TIPURI };
