// 📘 Manualul aplicației pentru ȘCOLI: articolele, căutarea și „Ce e nou”.
// Regula: orice pagină nouă sau schimbare vizibilă intră aici în același commit (testul test/manual.test.js verifică).
// Trei manuale separate, după unde e omul (Flavian, 27.12.2026): școala (aici), acasă (în aplicația pentru acasă, la
// „📘 Ajutor”) și grădinița (în portalul grădiniței, la „❔ Cum fac?”). Nu se amestecă: aici nu se importă celelalte două.
import scoala from './art-scoala.js';
import clasa from './art-clasa.js';
import elevi from './art-elevi.js';
import birou from './art-birou.js';

export const CAPITOLE = [
  { id: 'scoala', titlu: 'Primii pași și școala', articole: scoala },
  { id: 'clasa', titlu: 'La clasă: lecții, jocuri, unelte', articole: clasa },
  { id: 'elevi', titlu: 'Elevii: evaluare, teme, ÎR, părinți', articole: elevi },
  { id: 'birou', titlu: 'Biroul școlii: pontaj, plata cu ora, ALOP și CFP, bugetul și CAB, plățile, Forexebug, salariile, documentele', articole: birou },
];
export const ARTICOLE = CAPITOLE.flatMap((c) => c.articole.map((a) => ({ ...a, capitol: c.id })));

export const NOUTATI = [
  {
    versiune: 153,
    puncte: [
      '🧩 **Profilul de sprijin al elevului** (fără diagnostic): adaptările îl urmează în temă, fișe, bilet, test, provocarea zilei și acasă; 📄 Fișa de sprijin pe A4.',
      '🐢 **„Fără grabă” la jocurile clasei**: fără cronometru, puncte doar pentru răspunsurile corecte.',
      '🏝️ **Kooliland**: joc nou de logică cu Kooli, acasă în Școala jocurilor și pe tablă.',
    ],
  },
  {
    versiune: 152,
    puncte: [
      '🏕️ **Cercetaș**: nivelurile au etichete, „⭐ clasa ta” (pe tablă „⭐ clasa voastră”) și „mai ușor”; copilul vede nivelurile până la clasa lui.',
      '📦 **Dosarul de achiziție**: „O clasă” = un învățător și cel mult 30 de elevi; numele reprezentantului legal în declarația privind protecția datelor.',
    ],
  },
  {
    versiune: 151,
    puncte: [
      '🔁 **Reînscrierile pentru anul următor** la grădiniță și after-school: le pornește centrul, familiile răspund de pe pagina copilului.',
      '🩹 **Registrul incidentelor** și 💊 **medicamentele** cerute de familie, la grădiniță și after-school.',
      '🚶 **„… nu a fost la școală azi”**: la tura after-school-ului, familia e anunțată pe loc.',
      '📦 **Dosarul de achiziție** pentru școli și, la grădinițele de stat, pentru primărie.',
      '📄 **PRIMII: „Documente pregătite”**, deschise pentru toate școlile.',
      '🙋 **„De unde ați aflat de noi?”** și codurile campaniilor la contul nou, fără cookie-uri de urmărire; titluri noi pentru căutări.',
    ],
  },
  {
    versiune: 150,
    puncte: [
      '🧾 **Chitanța tipărită** la grădinița privată și la after-school: seria centrului, suma în litere, două exemplare pe A4.',
      '📷 **Albumul grupei** la grădiniță și after-school: pe serverul nostru din UE, cu acordul familiei pe fiecare copil, șters după un an.',
      '📦 **Arhiva copiilor plecați** de la grădiniță: se păstrează până după anul școlar următor și se șterge doar după anunțul cu 45 de zile înainte; familia își descarcă arhiva.',
      '🗑️ **Cererile de înscriere se șterg după 6 luni**, cu emailuri către centru și familie; portalul are „Către educatoare” sus, grupele în ordine, confirmări la „Anul grupei”.',
      '🎒 **Acasă: la 6 ani, copilul de la cei mici trece singur la clasa pregătitoare** pe 15 septembrie, cu tot ce are (se poate amâna un an).',
      '🔊 **Kooli vorbește cu vocea lui** la ghicitori, Cercetaș, jocurile de masă și integrame; lupul și albina din Muzeu se aud mai tare.',
      '📅 **Forexebug se deschide în ianuarie pe anul trecut**, când au termen raportările pe decembrie și cele anuale.',
    ],
  },
  {
    versiune: 149,
    puncte: [
      '🎓 **Școala jocurilor are 7 jocuri noi** (acasă): 🧩 Integrame pe clase și materii (50 de niveluri fiecare), Moara, Mancala, Pătrățelele, Damele, Cinci la rând și Perechi, cu lecții, Kooli pe 3 niveluri și joc în doi.',
      '🤔 **Ghicitori**, de la 3 ani la clasa a IV-a (444): acasă, la cei mici în 🎪 Joacă și pe tablă, la școală.',
      '🏕️ **Cercetaș**: cum stai în siguranță în natură, pe vârste, cu fișe desenate, clipuri, un mic test și insigne; acasă, la cei mici și pe tablă.',
      '📖 **Citesc cu voce tare** (pilot, 6–10 ani) și 🎒 **Gata pentru clasa pregătitoare** (5–6 ani), plus 72 de povești noi pentru 5 și 6 ani.',
      '✉️ **Notificări pe email** pentru familiile fără aplicație, ⏰ **„Nu au ajuns încă”** și ☀️ **tabăra de vacanță** la after-school.',
      '📘 **Ajutorul din portalul grădiniței și al after-school-ului**, trusa de pornire, harta anului pe A3, Atelierul 3D la cei mici.',
      '🌐 **Interfața în maghiară** (Contul meu → Limba), în toate produsele; documentele oficiale, lecțiile și poveștile rămân în română.',
      '🛠️ **Reparații din testare**: butoane mai mari pe telefon, „Cum fac?” pe rolul dumneavoastră, nivelul potrivit peste tot acasă, ferestre ale aplicației în locul celor ale browserului.',
    ],
  },
  {
    versiune: 148,
    puncte: [
      '🧩 **Codez cu Kooli** (acasă): codare prin blocuri, de la grădiniță la clasa a IV-a, câte 52 de exerciții pe clasă, cu lecții arătate de Kooli; la cei mici, căsuța „🚗 Codăm”, de la 5 ani.',
      '🔢 **Sudoku în Școala jocurilor** (acasă): lecția cu Kooli, apoi 4 × 4, 6 × 6 și 9 × 9, pe rând, cu „💡 Ajutor”.',
      '📖 **Poveștile ilustrate ca o carte**, în toate produsele: fiecare pagină are un desen al ei, în locul emoticoanelor.',
      '🖼️ **Desene în loc de emoji** la „Citim împreună” (3–6 ani) și la Jocul grupei de la grădiniță.',
      '🔊 **Voci corectate**: Geo în toate poveștile, „Știai că?” și întrebările de la CP se aud românește, cu modelul nou.',
    ],
  },
  {
    versiune: 147,
    puncte: [
      '🔊 **Kooli vorbește la „❓ Cum se joacă”**, în toate jocurile: citește singur povestea, ce ai de făcut, cum joci și ce înveți, apoi fiecare pas arătat pe ecran, ca să înțeleagă și copiii care încă nu știu să citească. Când termină, butonul verde pulsează; 🔊 repetă.',
    ],
  },
  {
    versiune: 146,
    puncte: [
      '🔊 **Kooli citește întrebările jocurilor de la CP** (ușor, normal, greu): ~71.700 de propoziții înregistrate, pentru copiii care încă nu citesc. Bancurile, Muzeul și întrebările claselor I–IV (~180.000 de propoziții) vin din Cloudflare, ca aplicația să rămână ușoară.',
      '👨 **Geo citește toate poveștile**, în toate produsele: cărțile, poveștile adevărate și cele de noapte bună.',
      '⭐ **Premium pe copil** (acasă): în ⭐ Planul dumneavoastră bifați copiii pentru care plătiți; 4,99 lei pe lună pentru fiecare copil cât ține oferta de lansare. Un profil de copil se deschide pe un singur dispozitiv o dată.',
      '👪 **Zona părintelui**: ✏️ Modifică e primul buton la fiecare copil (și la 3–6 ani), ziua de naștere fără an (opțională) și, de la 1 septembrie, întrebarea „A trecut în clasa următoare?”.',
      '🏛️ **Muzeul vorbește corect la plural**: „Monedele sunt acum în vitrina ta”.',
    ],
  },
  {
    versiune: 145,
    puncte: [
      '🧪 **Experimentele lui Labo**, în toate produsele: 64 de experimente cu lucruri din casă (câte 8 pe nivel, de la 3–4 ani la clasa a IV-a), întâi pe ecran, apoi acasă cu fișa **🏠 Facem împreună acasă**; la grădiniță, after-school și școală, **📽️ Pe tablă, cu Labo** și **🖨️ Tipărește fișa**.',
    ],
  },
  {
    versiune: 144,
    puncte: [
      '🏝️ **Ținutul Meșterilor** (6–11 ani, deocamdată doar pentru testare, cu conturile demo): primul joc mare sKOOLplay, pe motorul nostru „Scânteia”. Pe insula Câmpia, copilul îi ajută pe Ursi, Labo, Frunzi și Globi: construiește un pod măsurând pârâul, o moară de apă după un experiment, o grădină cu gard și flori în oglindă și aprinde farul cu un circuit. Ținta e mereu pe ecran, cu săgeată și **🧭 Ce fac acum?**; premiile (bănuți, cel mult 10 pe zi, și chei de lume) le dă doar serverul.',
    ],
  },
  {
    versiune: 143,
    puncte: [
      '📺 **Desene cu Kooli** (deocamdată doar pentru testare, cu conturile demo): primele două desene animate ale serialului, „Norul care bombănea” (3–6 ani) și „Mărțișorul pierdut” (6–8 ani), desenate chiar în aplicație. Doar personajul care vorbește își mișcă gura; copilul răspunde la întrebarea lui Kooli atingând ecranul; la final, o joacă fără ecran și **Pentru părinte: întrebări la masă**. Până vin vocile, replicile apar scrise.',
    ],
  },
  {
    versiune: 142,
    puncte: [
      '🌐 Aplicația vorbește acum și **engleză, franceză și maghiară**: meniurile, butoanele și mesajele. Limba se alege din **Contul meu** (la școală, grădiniță și after-school), din zona părintelui (acasă) sau de pe pagina de intrare, și se ține minte în cont. Lecțiile, poveștile, jocurile și vocea lui Kooli rămân deocamdată în română.',
    ],
  },
  {
    versiune: 141,
    puncte: [
      '🕯️ **Sărbătorile religioase și poveștile din Biblie** sunt la alegerea școlii: în „⚙️ Setările școlii”, directorul poate scoate bifa. Fără ea, jocurile nu mai pun întrebări despre Paște, Crăciun sau sfinți, iar cărțile, modelele din Atelier și tema „Credințe” din Povești adevărate nu mai apar la școală. Bifa e pusă de la început.',
      '🆕 La prima intrare după o versiune nouă apare o dată fereastra „Ce e nou”, cu noutățile pentru școală; „Am înțeles” o închide. Lista rămâne aici, în manual.',
      '❓ **Cum se joacă**: pe ecranul de pregătire al jocurilor de pe tablă, lângă reguli, butonul „❓ Cum se joacă” arată elevilor povestea jocului, ce au de făcut, cum se joacă și ce învață. La școală nu se deschide singur.',
      '👪 **Pentru familii**: „🎈 Joacă liberă” după lecții, cu minutele și jocurile alese de părinte, numărate pe server; prezentarea „❓ Cum se joacă” la fiecare joc; în Orașul sKOOLplay, bannerul „🎯 Acum” cu „💡 De ce” și busola spre țintă.',
      'Restul noutăților sunt pentru grădinițe și after-school-uri (plata în plus se scade singură din luna următoare); le găsiți în manualele lor.',
      '⏱️ Acasă, planul gratuit are acum **15 minute pe zi** (în loc de 10), și la cei mici; grădinița, after-school-ul și aplicația pentru 3–6 ani sunt pornite pe live.',
    ],
  },
  {
    versiune: 140,
    puncte: [
      '🔧 **Piese de construit** (în meniul clasei, la „Pe tablă”): 96 de fișe pentru piese cu butoni, de orice marcă, pe niveluri de la grădiniță la clasa a IV-a. Fișa clasei și a clasei de dinainte se tipăresc (lista pieselor, pașii, întrebarea de la final) sau se arată pe tablă, pas cu pas, în 3D.',
      '🧩 **Formatele noi de întrebări**, mai curate: la „Adevărat sau nu?” răspunsul propus nu se mai lipește de cuvântul dinainte; la „Dreapta numerelor” „✔ Gata” merge și la capătul din stânga; la „Unește perechile” apare întâi mesajul despre greșeală; la silabe, cuvântul se scrie întreg.',
      '🏆 Clasamentul clasei: un dublu clic trimite o singură cerere; îl pot porni sau opri învățătorul clasei și directorul.',
      '⏱️ La **Unelte**, butoanele cronometrului sunt mai mari, pentru deget, pe telefon.',
      '👪 **Pentru familii**: „🔧 Piese de construit” și acasă (după plan în 3D, construit liber, cu piese adevărate), plus reparațiile din testarea completă a aplicației.',
      'Restul noutăților sunt pentru grădinițe (Piese de construit pe grupe, reparațiile la grădinița privată și de stat) și after-school-uri (clubul „🔧 Atelierul de construit”); le găsiți în manualele lor.',
    ],
  },
  {
    versiune: 139,
    puncte: [
      '🧩 **Formate noi de întrebări în jocurile clasei**: pe lângă variante, apar Adevărat sau nu?, Unește perechile, Ordonează (numere sau cuvintele unei propoziții, cu indiciul „literă mare la început, punct la sfârșit”), Sortează în coșuri, Dreapta numerelor și Scrie răspunsul. La pornirea jocului alegeți „Doar clasice” sau „Amestecate”.',
      '🔁 **Amestecul săptămânii**, în „▶ Joacă cu clasa”: un joc de recapitulare din lecțiile predate în ultimele săptămâni; vinerea apare și în „Ce facem azi”, iar 3 din cele 10 întrebări ale testului săptămânii de acasă vin din el.',
      '🌸 **Pachetele de sezon** (Ziua Recoltei, 1 Decembrie, Mărțișorul, Ziua Pământului…) la Tradiții românești: în jocuri, la provocarea zilnică, la teme și acum și în **📋 Testele de unitate**.',
      '🏆 **Clasamentul clasei** (primii 10 elevi după XP) e oprit de la început; învățătorul clasei îl poate porni de pe pagina clasei.',
      '👪 **Pentru familii**: nivelul potrivit în jocurile clasei, 60 de provocări în Lumea Cuburilor, centurile mov, maro și neagră la șah, 🤝 țelul comun al săptămânii cu un prieten (în locul provocării „cine face mai multe”); Liga săptămânii a fost scoasă.',
      '📱 Pe iPhone, eticheta versiunii nu mai stă peste butonul de sezon (❄) din colțul din dreapta jos.',
      'Restul noutăților sunt pentru grădinițe (5 povești pe săptămână, cu cartonașe, pauza de mișcare la orice grupă) și after-school-uri (cluburile de 8 săptămâni); le găsiți în manualele lor.',
    ],
  },
  {
    versiune: 138,
    puncte: [
      '🧭 **Expediția clasei** (în meniul **Clasa mea**): clasa pornește într-o călătorie pe hartă, „Expediția prin România” sau „În jurul lumii”. Avansează împreună din ce face deja în aplicație (jocurile clasei, lecțiile predate, zilele cu răspunsuri, testul săptămânii), cel mult câțiva pași pe zi. Fără clasament și fără nume de copii. La fiecare oprire nouă: o curiozitate adevărată și o provocare de făcut cu toată clasa, fără ecran. Familiile văd un singur rând: „Clasa a ajuns la …”.',
      '🔔 **Notificări pe pagina părinților**: familiile văd pe pagina cu linkul copilului ce e nou (raportul zilei, un anunț, mesajul învățătorului, răspunsul la o cerere) și pot alege ce primesc. Pe telefon vin doar după ce platforma are cheile pentru notificări.',
      '🔒 O pagină a școlii pe care rolul dumneavoastră nu o are (deschisă din adresă) spune acum **„Nu aveți acces la această pagină”**, cu butonul **⬅ Înapoi la pagina mea**, în loc de o pagină goală.',
      '👪 **Pentru familii**: toate cele 19 jocuri ale clasei sunt acum și acasă, într-un singur loc (🎲 Jocurile clasei). Copiii au în plus Școala jocurilor (domino), un joc nou de cărți („Patru culori”), provocări de construit în Lumea Cuburilor și un oraș mai mare.',
      'Restul noutăților sunt pentru grădinițe și after-school-uri (observațiile, fișa de apreciere, acordurile părinților, tura de la școli, înscrierile online) și pentru aplicația celor mici; le găsiți în manualele lor.',
    ],
  },
  {
    versiune: 137,
    puncte: [
      '🧸 **Grădinița-structură**: când directorul, secretariatul sau contabilitatea școlii deschid biroul școlii din portalul grădiniței, meniul din stânga rămâne cel al grădiniței. Nu mai ajungeți în meniul mare al școlii și vă întoarceți la grădiniță dintr-un clic.',
      'Restul noutăților sunt pentru grădinițe: portalul lor are acum meniul în stânga, ca platforma școlii, iar educatoarele au planificarea anului, echipa grupei și un ecran „Arată copiilor”.',
    ],
  },
  {
    versiune: 136,
    puncte: [
      'În aplicația școlii nu s-a schimbat nimic. Versiunea aduce material pentru grădinițe: un program pe 13 săptămâni pentru educatoare și „Ideea zilei” pentru acasă, la copiii de 3–6 ani.',
    ],
  },
  {
    versiune: 135,
    puncte: [
      '📘 **Manualul aplicației are acum trei părți separate**: școala, aplicația pentru familii și grădinița. Aici găsiți doar ce privește școala; părinții au manualul lor în aplicația pentru acasă. Butonul „❔ Cum fac?” și Kooli răspund din manualul locului în care sunteți. Un articol nou vă spune unde găsesc părinții ajutorul.',
      '🧸 **Grădinițele-structură** (în **🗂️ Biroul școlii**, deocamdată în școala demo): directorul leagă de școală o grădiniță arondată, cu codul primit de la directorul grădiniței. Apoi directorul, secretariatul și contabilitatea școlii intră în portalul grădiniței din contul lor, fără conturi noi.',
    ],
  },
  {
    versiune: 134,
    puncte: [
      '❓ **Întrebări pentru clasa pregătitoare**: în **❓ Întrebări**, la **Clasa**, alegeți acum și **Clasa pregătitoare**, cu lecțiile CP. Întrebările apar în jocurile clasei.',
      '🤝 **Invitațiile pentru colegi** merg doar cât este pornită înscrierea gratuită a școlilor. Când e oprită, cardul perioadei gratuite vă spune acest lucru.',
      '👪 **Pentru familii**: de la clasa a II-a, copiii pot scrie și mesaje scurte prietenilor (cel mult 200 de caractere, filtrate), dacă ați pornit chatul; la pregătitoare și în clasa I rămân frazele gata făcute și emoji. Când se termină minutele gratuite, copilul vede o dată pe zi „Vrei să petreci mai mult timp în sKOOLplay?”, cu un buton care vă cheamă pe dumneavoastră în zona părinților (cu PIN); în rest, pe ecranele copilului nu se mai vorbește despre Premium.',
      '📱 Pe telefon, ochiul parolei și linkul **Am uitat parola** sunt mai mari, ușor de atins cu degetul.',
      '⚡ **Portalul școlii pornește mai repede**: la prima intrare se încarcă doar ce trebuie pentru prima pagină, restul vine când îl deschideți. Pe un internet lent, pagina „Clasele mele” apare acum în aproximativ 2 secunde (înainte, aproape 3,5), iar până atunci vedeți meniul și un schelet al paginii.',
      '📝 **Raportul zilei pentru părinți** (în meniul **Clasa mea**, la „Rapoarte și părinți”): la finalul zilei, pentru fiecare elev, bifați starea zilei, masa (tot, o parte, deloc) și comportamentul. Ce a lucrat azi vine din aplicație. **✨ Scrie propunerea** completează „Ce a mers bine”, „Unde mai are nevoie de sprijin” și „Ce puteți face acasă”, iar **✨ Dezvoltă** duce o idee până la capăt; textul propus îl verificați înainte de trimitere. Raportul pleacă doar când apăsați **📤 Trimite familiei** sau **📤 Trimite tuturor**, împreună cu anunțul pentru mâine; vedeți cine l-a citit.',
      '👪 **Pentru familii**: raportul zilei apare pe pagina părinților, la partea **Școala** (și din aplicația pentru familii, butonul **🏫 Școala**), cu notificare. Apăsați **✓ Am citit** după ce îl citiți.',
      '🇷🇴 **Poveștile adevărate și la școală**: în „📚 Cărți de citit” din pagina clasei, fila nouă „🇷🇴 Povești adevărate”, cu aceleași povești ca acasă (istoria românilor și a lumii, natura României, credințele oamenilor, cum funcționează lucrurile), scenele animate, întrebările de la final și „💡 Știați că?”. Răspunsurile corecte hrănesc mascota clasei.',
      '🗓️ **Calendarul directorului** (în meniul școlii, pentru director și secretariat): luna pe zile, cu anul școlar (modulele, vacanțele, zilele libere), consiliile, ședințele, inspecțiile și termenele școlii, termenele din registrul de intrări-ieșiri și evaluările programate de învățători. Evenimente noi, și lunare (de exemplu consiliul profesoral), ce urmează în două săptămâni, tipărirea lunii și descărcarea pentru calendarul telefonului.',
      '📅 **Planificarea calendaristică** (în meniul **Clasa mea**, la „Lecții și teme”): pentru fiecare materie a clasei, aplicația propune planificarea pe anul școlar: unitățile de învățare din programă, competențele specifice, conținuturile, orele și săptămânile din structura anului școlar (modulele, vacanțele, vacanța intersemestrială aleasă de școală). Alegeți săptămânile „Școala altfel” și „Săptămâna verde”, schimbați tot ce doriți în tabel, salvați-o ca finală, apoi tipăriți-o sau descărcați-o pentru Excel.',
      '💬 **Legătura cu părinții** (în meniul **Clasa mea**, la „Rapoarte și părinți”): trimiteți anunțuri clasei, cu confirmarea de citire la cele importante, și vedeți cine nu le-a citit. Răspundeți la mesajele familiilor, pe fiecare elev, și rezolvați cererile lor: anunț de absență, cerere de învoire, o discuție cu învățătorul. Numărul roșu din meniu arată ce e nou. La **⚙️ Setări** alegeți dacă familiile vă pot scrie și când răspundeți.',
      '👪 **Pentru familii**: pe pagina părinților (linkul de la învățător) e partea nouă **Școala**, cu anunțurile, mesajele cu învățătorul și cererile către școală. În aplicația pentru familii, la copil, butonul **🏫 Școala** duce acolo și arată câte lucruri noi sunt. Familia primește notificare și email la fiecare anunț și răspuns. Copiii nu văd nimic din toate acestea.',
      '🏫 **Pentru director și secretariat**: directorul trimite anunțuri pentru toată școala (meniu → **💬 Legătura cu părinții**). Cererile de adeverință ajung la secretariat (**🗂️ Biroul școlii** → **💬 Cereri de la părinți**). Cu **📄 Fă adeverința** se deschide pagina adeverințelor cu elevul ales, iar după tipărire familia află singură că adeverința e gata. Învățătorul poate trimite orice cerere mai departe, la secretariat.',
    ],
  },
  {
    versiune: 133,
    puncte: [
      '📒 **Registrul de intrări-ieșiri** (secretariatul și directorul, la **🗂️ Biroul școlii**): un rând pentru fiecare document intrat sau ieșit, cu numărul pus automat, numerotare continuă pe an (sau de la numărul la care a ajuns registrul de hârtie), căutare, termene pe panoul biroului, legătura cu documentul scanat și cu răspunsul, tipărirea pe lună sau pe an și exportul pentru Excel. Nimic nu se șterge: un număr greșit se anulează, cu motivul scris.',
      '📄 **Adeverințe pentru elevi**: alegeți modelul (de elev, de frecvență, pentru transport, sau textul școlii), elevii din lista clasei (și toată clasa deodată) și scopul. Numărul din registru, data, clasa și datele școlii se pun singure; fiecare adeverință are un cod de verificare. Data nașterii, CNP-ul și domiciliul se scriu doar la tipărire și nu se salvează.',
      '🧭 **Raportul învățării** (meniul școlii, pentru director): alegeți perioada (un modul sau anul școlar) și forma, pentru consiliul de administrație sau pentru inspectorat. Raportul adună evaluarea finală, testele de unitate, exercițiile, învățarea remedială și Evaluarea Națională, arată competențele cele mai slabe și propune măsuri pe care le rescrieți. Forma pentru inspectorat nu are nume, iar grupurile sub 5 copii apar „sub 5”. Se tipărește cu antetul școlii și număr din registru, sau se descarcă pentru Excel. Învățătorul îl vede pentru clasele lui.',
      '🌱 **Evaluarea inițială** (în pagina clasei, la **📝 Evaluări (inițială, finală)**): 10 teste noi pentru începutul anului, din materia anului trecut (clasa I din clasa pregătitoare, a II-a din clasa I și așa mai departe), cu matrice, barem și descriptori. După testul final la aceeași materie apare comparația inițial → final (media, calificativele, câți elevi au urcat). La română și matematică, elevii cu S și I sunt legați de grupele de învățare remedială. Comparația intră și în raportul învățării.',
    ],
  },
  {
    versiune: 132,
    puncte: [
      '🎯 **Evaluarea Națională, clasele a II-a și a IV-a**: în meniul **Clasa mea** e pagina nouă **🎯 Evaluarea Națională**, cu teste de antrenament pentru fiecare probă (patru teste pe probă), scrise după structura probelor din metodologie. Pentru fiecare test se tipăresc **📄 Broșura** elevului și **✅ Baremul**. După test, treceți punctajul fiecărui elev pe itemi și vedeți raportul: pe itemi, pe arii și pe elevi, cu itemii de reluat cu toată clasa și lecțiile din aplicație care îi exersează. Fișele elevilor pentru părinți și raportul clasei se tipăresc dintr-un clic. Rezultatele nu sunt note și nu intră în catalog.',
      '🏁 **După Evaluarea Națională**: la **🎯 Evaluarea Națională** e fila **🏁 După Evaluarea Națională**. Pentru fiecare probă treceți structura testului din Caietul cadrului didactic (itemii și punctajul maxim al fiecăruia), apoi punctajele din fișele de evaluare, și vedeți raportul clasei. Aplicația face apoi **ciorna planului individualizat de învățare (PII)** pentru fiecare elev: pe fiecare arie, remediere, consolidare sau aprofundare, cu lecțiile din aplicație. Ciorna o completați cu observațiile de la clasă și o salvați ca finală. Se tipăresc planurile, **procesul-verbal de informare a părinților** și **tabelul punctajelor**.',
      '📋 **Raportul anual de evaluare, la clasa pregătitoare și la clasa I**: în meniul clasei, la **Rapoarte și părinți**, e pagina **📋 Raportul anual (CP)** sau **📋 Raportul anual (clasa I)**, pe structura Anexei 1 (49 de competențe), respectiv a Anexei 2 (51 de competențe): patru domenii, trei niveluri. Pe fiecare domeniu, un tabel cu toți copiii: alegeți N, S sau I. Unde copilul are destule răspunsuri la lecțiile din aplicație, căsuța arată o propunere estompată („I?”), pe care o confirmați cu ✓ pentru toată coloana. Competențele cu 👁 le bifați din observații. Deschideți raportul copilului pentru punctele tari și aspectele de remediat, salvați-l ca final și tipăriți-l.',
      '📤 **Raportul anual ajunge la părinte**: raportul final se trimite din aplicație (**📤 Trimite**). Părintele îl vede și îl tipărește în pagina părinților (linkul de la învățător) și în aplicația pentru familii, la copil, butonul **📋 Raportul anual**.',
      '📝 **Evaluarea finală la clasele I–IV**: din meniul clasei, **📝 Evaluarea finală**. Pentru fiecare materie cu test scris, dosarul de tipărit (matricea de specificații, testul, baremul cu descriptorii FB, B, S, I), apoi rezultatele pe itemi: aplicația propune calificativul, dumneavoastră îl confirmați, iar analiza rezultatelor cu măsurile iese gata de predat comisiei metodice.',
      '📝 **Evaluarea Națională, exersată acasă** (aplicația pentru familii, clasele a II-a și a IV-a): pe ecranul copilului, cardul **Evaluarea Națională** deschide testele de antrenament, pe probe. Copilul citește, rezolvă și predă testul; întrebările cu variante se corectează singure, iar răspunsurile scrise le corectează părintele cu baremul, în zona părintelui (**📝 Evaluarea Națională**). Apoi: punctele, starea pe fiecare parte a probei și lecțiile de reluat. Gratuit: primul test din fiecare probă; cu Premium, toate.',
      '🏁 **Raportul EN al școlii**, pentru director (meniu → **🏁 Raportul EN**): rezultatele claselor a II-a și a IV-a pe probe, pe clase și pe arii, câte PII s-au făcut și câți părinți au fost informați. Analiza și planul de acțiune (remediere, consolidare, menținere, accelerare) sunt propuse din cifre; directorul le schimbă, le salvează și tipărește raportul.',
    ],
  },
  {
    versiune: 131,
    puncte: [
      '🇷🇴🌍 **Povești adevărate**: la **📚 Povești** e o filă nouă, **🇷🇴 Adevărate**, cu 160 de povești pe 9 teme: istoria românilor de la primii oameni până azi (în ordinea timpului, cu anul pe fiecare), istoria lumii, munții, câmpul, pădurile, animalele și plantele României, Biblia și credințele lumii, și „Cum funcționează?”. Au scene animate și o curiozitate „💡 Știai că?”, iar la sfârșit copilul alege: răspunde la întrebări (steluțe și bănuți) sau doar ascultă.',
      '📚 **Poveștile de acasă au povestitori noi**: implicit citește **Povestitoarea**, o voce caldă de femeie, iar la „Cine citește?” se poate alege **Povestitorul**, o voce caldă de bărbat. **Kooli** rămâne și el o alegere.',
      '🌿 **Muzeul meu, sala plantelor**: toate cele 204 exponate au acum desenul lor (copacii, florile, legumele, ciupercile, lichenii și algele). În grila sălii se încarcă miniaturi mici, așa că sala se deschide la fel de repede.',
      '🔄 În aplicația de acasă, în minutul în care instalăm o versiune nouă, ecranul copilului nu mai arată „A apărut o eroare.”: aplicația reîncearcă singură, iar dacă durează, scrie „Aplicația se actualizează chiar acum” și are butonul **🔄 Încearcă din nou**.',
      '🏛️ **Muzeul meu**: pe fișa fiecărui exponat, în toate sălile, sunt butoanele **◀** și **Următorul ▶** (și se poate glisa fișa pe telefon), ca să treceți de la un exponat la altul fără să vă întoarceți în sală. Merg prin exponatele filtrului ales și arată „12 din 200”.',
    ],
  },
  {
    versiune: 130,
    puncte: [
      '🏛️ Acasă, **Muzeul meu se deschide mult mai repede**: fiecare sală aduce întâi primele 50 de exponate, iar următoarele 50 vin singure când copilul derulează spre capătul listei (jos apare „Se aduc alte exponate…”). Cât se deschide sala, copilul vede ușa muzeului deschizându-se, ghidul sălii, exponatele care plutesc și o bară care arată cât mai e. A doua oară, sala se deschide imediat; „← Muzeul” îl întoarce în hol.',
      '📄 **Termenii și condițiile** și **Politica de confidențialitate** spun acum clar ce se întâmplă cu documentele încărcate în secțiunea PRIMII (contracte, anexe): pot conține date personale, școala răspunde de ele, iar pentru pregătirea documentelor cerute echipa sKOOLplay poate folosi un furnizor de inteligență artificială (Anthropic), ca persoană împuternicită secundară. Vă rugăm să nu încărcați date de care proiectul nu are nevoie (de exemplu CNP-uri). Tot acolo scrie acum că serverele sunt în Uniunea Europeană (Frankfurt) și că vocea lui Kooli din aplicația de acasă primește doar prenumele copilului, fără înregistrări ale vocii lui.',
      '🔍 **Lecții animate**: bară de căutare deasupra listei (la clasă și în aplicația de acasă). Scrieți un cuvânt din titlu, materia sau numele mascotei, chiar fără diacritice; căutarea ține cont și de alegerea clasei.',
      '⚡ Pe perioada testării, la **Kooli Fulger** sunt deschise toate cele 10 episoade din fiecare volum (după lansare apare câte unul nou în fiecare luni).',
      '📝 **Contractul cu școala**: platforma are acum un model de contract de licență cu acordul de prelucrare a datelor (anexele GDPR), pe care îl primiți de la echipa sKOOLplay odată cu oferta. Pachetul „O clasă” are cel mult 30 de elevi.',
    ],
  },
  {
    versiune: 129,
    puncte: [
      '📚 **Date de exemplu în Contabilitate**: dacă paginile de bani ale școlii sunt goale, echipa sKOOLplay poate pune, la cerere, date inventate (marcate „exemplu”) în plata cu ora, ALOP și CFP, bugetul și CAB, plăți (OPME), Forexebug, salarii, rapoarte și documentele biroului, ca să vedeți cum arată tot fluxul. Pe aceste pagini apare banda „📚 Aici sunt date de exemplu”; când nu mai trebuie, le ștergem și rămâne doar ce ați trecut dumneavoastră.',
      '⬇️ **Descărcările din Biroul școlii și Contabilitate nu mai blochează pagina**: la „⬇️ Toate orele” și „⬇️ Statul pentru salarizare” (plata cu ora), la exporturile pentru Excel (ALOP și CFP, buget și CAB, OPME, Forexebug, salarii, pontaj, rapoarte) și la documente, butonul arată „⏳ Se pregătește fișierul…”, iar fișierul se salvează direct, cu diacriticele corecte în Excel. Dacă ceva nu merge, apare un mesaj în loc de o pagină goală sau cu caractere ciudate. În aplicația instalată pe telefon, versiunea nouă din magazin salvează fișierul prin „Partajează” (Fișiere, Drive, e-mail).',
      '💼 **Meniul școlii, mai ordonat**: paginile de bani stau în grupul **💼 Contabilitate** (plata cu ora, ALOP și CFP, bugetul și CAB, plățile OPME, Forexebug, salariile, rapoartele), iar pontajul și documentele biroului în **🗂️ Biroul școlii**. Un clic pe titlul grupului îl deschide în jos; pe pagina unui modul, sus, apar filele grupului, ca să treceți direct la altul.',
      '🎭 În **lecțiile animate**, profesorul (Bipo, Cifo și ceilalți) are o emoție animată la **fiecare replică**: e curios când explică, gânditor la „Atenție!”, bucuros la „Bravo!”. Înainte, la explicațiile de la tablă rămânea nemișcat.',
      '🏙️ Acasă, **Orașul Isteț** se numește acum **Orașul sKOOLplay** (progresul rămâne). Nou: **🏡 Strada personajelor**, cu trenul de la Gară: 21 de case, a lui Kooli (la ușă, Kooli-ul ales de copil: băiat sau fată) și ale tuturor mascotelor (Bipo, Cifo, Feni, Poni și ceilalți). Copilul intră, personajul îl salută, îi spune ce materie predă, îl duce la lecțiile ei și îi pune o întrebare: 1 bănuț pentru un răspuns bun (o dată pe zi la fiecare casă, cel mult 5 case pe zi) și insigna „🏡 Prietenul personajelor” după toate cele 21.',
      '🏛️ Acasă, **Muzeul meu e de 13 ori mai mare**: peste 1.600 de exponate reale, verificate (nimic inventat): 211 specii de dinozauri și reptile din vremea lor, iar în fiecare dintre celelalte 7 săli cel puțin 200 (animale, plante, arheologie, spațiu, roci și cristale, satul de demult, invenții), multe din România (🇷🇴). Fiecare are fapte, o ghicitoare și întrebări; exponatele noi apar cu emoji până primesc ilustrația, iar vocea lui Kooli pentru ele vine în ianuarie.',
      '✍️ **Lecții noi: „Desenăm literele de mână” (1, 2 și 3)** (clasa pregătitoare): copilul urmărește cu degetul pe tablă toate literele mici de mână, de la a la z, cu ă, â, î, ș, ț, și câteva litere mari (A, M, O, L, D), de la punctul verde, după săgeți, și primește steluțe. Vocea lui Bipo pentru aceste lecții vine în ianuarie; până atunci, replicile se citesc pe ecran.',
      '✍️ **Literele de mână în lecțiile despre litere** (CP și clasa I): pe tablă, fiecare literă apare de tipar și, alături, de mână (scrisul de școală, ca în abecedar), mare și mică, toate cele 31, cu ș și ț cu virgulă. La „Atenție la b, d, p” se văd și formele de mână, iar cartonașul „Ține minte” are un rând cu literele scrise de mână. Vocile nu s-au schimbat.',
      '🔤 **Literele se rostesc românește**, ca la abecedar: Bipo și Kooli spun „bâ”, „pâ”, „zâ” (nu „pi” sau „ze”), iar literele rare cu numele lor (chiu, dublu ve, ics, i grec). „B b” de pe tablă se spune „bâ mare, bâ mic”, iar semnele de calcul se spun în cuvinte („ori”, „minus”, „împărțit la”). Textul scris rămâne același. Lecțiile de litere de la CP și clasa I au deja vocile noi; celelalte se refac pe rând, iar până atunci rămâne vocea de dinainte.',
      '📁 **PRIMII: documentele de bază ale proiectului, fiecare la locul lui**: Contractul de finanțare, Anexele contractului, Bugetul proiectului, Graficul de activități și Cererea de finanțare apar sus în „📁 Documentele proiectului”, cu „✓ Încărcat” sau „Încă neîncărcat” și butonul „⬆️ Încărcați”. Anexele se încarcă fiecare separat, iar o versiune nouă a bugetului sau a graficului o păstrează și pe cea veche. Un document pus în alt loc se mută cu ✏️.',
      '🤖 **PRIMII: „Documente generate”**: trimiteți modelul (draftul) unui document de care aveți nevoie pentru proiect și scrieți ce trebuie să conțină; echipa sKOOLplay e anunțată imediat pe email, îl pregătește pe baza documentelor proiectului, îl verifică și vi-l trimite înapoi pe aceeași pagină (Trimis → În lucru → Gata).',
      '📚 **Kooli știe tot conținutul platformei**: câte lecții sunt la fiecare clasă și materie (cu variantele Aprofundată și Completă), titlurile lor, câte întrebări, jocuri, povești, cărți și meserii sunt, plus orele remediale, PRIMII și biroul școlii pe larg. Întrebați-l, de exemplu, „Câte lecții de matematică sunt la clasa a IV-a?”.',
    ],
  },
  {
    versiune: 128,
    puncte: [
      '👷 Acasă, în **De-a meseriile**: 5 meserii noi (🦷 dentist, 📚 bibliotecar, 🌲 pădurar, ⚓ marinar, 🎭 actor) și **50 de niveluri** la fiecare meserie, în 5 trepte (de bază, bronz, argint, aur, diamant), cu ceva nou de învățat la fiecare treaptă și „🏆 Tura mare” la nivelul 10, 20, 30, 40 și 50. Stelele câștigate până acum rămân.',
      '💰 Acasă, **o singură monedă: bănuții**. Orice răspuns bun aduce bănuți (cu o limită pe zi), iar cu ei copilul cumpără orice: cuburi, haine, semințe în Grădină, o gustare pentru animăluț, produse în Magazinul meu, stropitori în Bătălia Culorilor. Cristalele și leii strânși au trecut în bănuți. 🔑 Cheile și ⭐ stelele arată progresul și nu se mai cheltuie: în Cufăr, la fiecare 3 chei copilul alege încă un joc.',
      '🌐 Acasă, părintele poate opri **jocul în direct cu prietenii** (camerele de joc împreună, duelul live, șahul live) din ⚙️ Setări.',
      '🇪🇸🇮🇹 Patru lecții animate noi cu Feni, la clasa I: **¡Hola!** și **Los colores** (spaniolă), **Ciao!** și **I colori** (italiană).',
      '📘 Manualul aplicației: toate paginile explicate pas cu pas, cu căutare. Butonul **„❔ Cum fac?”** de sus deschide articolele paginii pe care sunteți.',
      '👉 **Arată-mi**: la fiecare articol, aplicația vă duce pe pagina potrivită și luminează, pas cu pas, butonul de apăsat.',
      '▶️ **Vezi clipul**: 76 de articole au un clip scurt cu pașii pe ecran (butonul luminat, cursorul care îl apasă și textul pasului): la clasă, elevii, profesorii și personalul, licența, biroul școlii (cu pontajul și documentele biroului) și aplicația pentru acasă. Clipurile se refac singure înainte de fiecare publicare, când se schimbă pașii. Vocea lui Kooli vine curând.',
      '🏠 Pentru părinți, în aplicația de acasă: **📘 Ajutor** sus, în zona părintelui (și **📘 Cum încep?** pe ecranul de intrare): 14 întrebări pas cu pas (contul, PIN-ul, timpul pe zi, jocul cu prietenii, Premium, duelul, prietenii, „Harta mea”, săptămâna copilului, bănuții), cu căutare și clipuri. Același capitol e și în manualul școlii.',
      'La „+ Profesor” pe pagina clasei, lista are doar profesorii și directorul (fără conturile de secretariat și contabilitate).',
      '🧭 **Ghidul de pornire, refăcut**: vă arată jocurile pe tablă, o lecție animată (chiar peste pagină), planul zilei, cărțile, steluțele, temele și raportul.',
      'Kooli răspunde din manual și vă dă linkul spre articolul potrivit, cu „👉 Arată-mi”.',
      '🐣 **„✏️ Schimbă mascota”**: alt animăluț sau alt nume, cu același progres.',
      'Teme, bilete de ieșire și fișe de lucru și la **clasa pregătitoare**, din lecțiile CP.',
      '🗂️ **Fișele pentru ședință**: observațiile se salvează în cont și se văd de pe orice calculator.',
      'Acasă: 🐉 dragonii din poveștile de noapte bună au desen și sunete, iar în 🏛️ Muzeu fiecare dinozaur are ilustrația și sunetul lui; în celelalte săli, 37 de exponate se pot asculta („🔉 Cum se aude?”).',
      'Acasă, în 🏛️ **Muzeul meu**, toate cele 84 de exponate din celelalte 7 săli au acum ilustrația lor, ușoară (se încarcă repede și pe telefon).',
      '🧾 **ALOP și CFP**: cheltuielile, de la propunere la plată, cu viza CFP, aprobarea directorului, registrul vizelor și execuția pe articole bugetare.',
      '💶 **Salarii (EduSAL)**: variabilele lunii (concedii, absențe, modificări, orele plătite cu ora aprobate) trimise contabilității, verificarea statului primit din EduSAL și dosarul ALOP pentru salarii.',
      '📅 **Forexebug**: calendarul raportărilor (ce e de depus și până când, ce e depus, validat sau respins, cu alerte pentru întârzieri) și reconcilierea plăților din ALOP cu cele raportate.',
      '📊 **Rapoarte** pentru contabilitate: pe luni (ALOP pe faze, sume pe articole bugetare, plăți OPME, plata cu ora, pontaj, variabilele EduSAL) și pe proiect (cheltuielile, pontajul și documentele PRIMII), cu descărcare pentru Excel și tipărire.',
      '🗄️ **Documentele biroului**: statele de plată, contractele, deciziile, adresele și corespondența școlii, pe categorii și pe luni, cu cine le-a încărcat și când. Directorul și secretariatul pot adăuga categorii proprii.',
      '✍️ **Directorul semnează pontajul**, pe persoană sau pentru toți, pe lună. Luna semnată nu se mai poate schimba până nu se retrage semnătura, iar o schimbare de după semnare se vede. E o semnătură internă, în platformă, nu una electronică calificată.',
      '💸 **Plăți (OPME)**: ordonanțările aprobate se adună în loturi, verificate (IBAN, CUI, contul de la Trezorerie, codul din CAB), cu borderou de tipărit; după plată, dosarele trec singure la „Plătit”.',
      'Kooli apare peste tot cu poza lui (și în jocurile copilăriei jucate acasă „cu Kooli”), iar o imagine care nu se încarcă nu mai lasă semnul de imagine ruptă.',
      '📱 În aplicația de pe Android, butonul **„Înapoi”** al telefonului închide fereastra deschisă și duce la ecranul de dinainte, fără să închidă aplicația.',
      '⚽ **Opționalele de sport** pentru lecțiile animate: Ora de fotbal (CP–IV), Minibaschet și Minihandbal (III–IV), Viitorii olimpioni (IV), 127 de lecții cu reguli, mișcarea explicată, siguranță și fair-play, fiecare cu jocurile ei de întrebări.',
      '📑 **Bugetul și CAB**: creditele pe articole, cât a rămas disponibil (viza CFP nu trece peste el), codurile angajamentelor din CAB și ce mai e de înregistrat acolo.',
      '🇪🇸 🇮🇹 **Limba spaniolă și limba italiană**, ca franceza și germana: aceleași 8 teme la clasele I–IV, în lecții și în toate jocurile (extracurricular).',
      '⚔️ **Duel live cu mama sau tata** (acasă): părintele și copilul joacă deodată, fiecare pe telefonul lui, în același cont de familie. Din zona părintelui: „Provoacă-l pe … la duel”; copilul: „Cu familia” → „📱 Pe telefoane diferite (live)”. Duelurile rămân în familie, nu intră în scorurile dintre prieteni.',
      '🎤 **Repetă după mine** (acasă): la lecțiile de limbi străine, copilul repetă cuvântul la microfon și află dacă l-a pronunțat bine. Vocea e recunoscută doar pe dispozitiv, nu se înregistrează și nu se trimite nicăieri; părintele o poate opri din ⚙️ Setări.',
    ],
  },
  {
    versiune: 127,
    puncte: [
      'Conturi pentru secretariat, contabilitate și personal de proiect: nelimitate, fără locuri de profesor în licență.',
      'Directorul nu ocupă loc în licență dacă nu predă la o clasă.',
      '⏱️ **Pontaj** și 🕐 **Plata cu ora**, cu aprobarea directorului și statul pentru salarizare.',
      'Pagina publică **Despre sKOOLplay**.',
    ],
  },
  {
    versiune: 126,
    puncte: [
      'Numărul versiunii jos, în dreapta. Când apare o versiune nouă, eticheta devine portocalie: o atingeți și aplicația se actualizează.',
      'Lista școlilor, cu „Nu vă găsiți școala?” pentru școlile noi sau particulare.',
    ],
  },
];

/** Text fără diacritice, cu litere mici. */
export const fara = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const STOP = new Set('care este sunt pentru cum unde cand cine ceva mai foarte poate pot vreau vrea aveti avem asta acest aceasta acolo daca sau prin din dar despre fara atunci trebuie face fac facem sa si la de pe cu ce nu un o al ale lui lor mea meu mele mei ma eu tu el ea noi voi imi iti mi se'.split(' '));
// cuvinte pe care oamenii le folosesc altfel decât aplicația
const SINONIME = {
  copii: 'elevi', copil: 'elev', copiilor: 'elevi', catalog: 'note calificative', note: 'calificative', parola: 'parola resetare cont',
  tabla: 'tabla proiector ecran', videoproiector: 'tabla', proiector: 'tabla', parinte: 'parinti familie', parintii: 'parinti',
  colegi: 'profesori', coleg: 'profesor', invatatoare: 'profesor', invatator: 'profesor', diriginte: 'profesor', secretara: 'secretariat',
  contabil: 'contabilitate', buget: 'buget credite cab', angajament: 'cab angajament alop', trezorerie: 'opme plati forexebug', raportare: 'forexebug calendar termen', salariu: 'salarii edusal', concediu: 'salarii edusal variabile', leafa: 'salarii edusal', termen: 'forexebug calendar', banca: 'opme plati iban', salarii: 'stat salarizare edusal', factura: 'alop lichidare', plata: 'plata ordonantare', suplinire: 'plata cu ora',
  condica: 'pontaj', prezenta: 'pontaj prezenta', joc: 'jocuri', lectie: 'lectii', tema: 'teme', test: 'teste', diploma: 'diplome',
  cod: 'coduri', coduri: 'coduri intrare', sedinta: 'sedinta parinti', remediala: 'remediere ir', ir: 'remediere', literatie: 'citire literatie',
};
const cuvinte = (s) => fara(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 2 && !STOP.has(w));
const radacina = (w) => w.slice(0, 5);

const index = ARTICOLE.map((a) => ({
  a,
  titlu: new Set(cuvinte(a.titlu).map(radacina)),
  chei: new Set(cuvinte(a.cuvinte).map(radacina)),
  corp: new Set(cuvinte([...a.pasi, ...a.note].join(' ')).map(radacina)),
}));

/** Articolele potrivite pentru o căutare, cele mai bune întâi. rol: arată întâi articolele rolului, fără să le ascundă pe celelalte. */
export function cauta(text, rol) {
  const q = cuvinte(text);
  const termeni = [...new Set(q.flatMap((w) => [w, ...cuvinte(SINONIME[w] || '')]).map(radacina))];
  if (!termeni.length) return [];
  return index
    .map((x) => {
      let scor = 0;
      for (const t of termeni) scor += (x.titlu.has(t) ? 4 : 0) + (x.chei.has(t) ? 2 : 0) + (x.corp.has(t) ? 1 : 0);
      if (scor && rol && x.a.roluri.includes(rol)) scor += 1;
      return { a: x.a, scor };
    })
    .filter((x) => x.scor >= 2)
    .sort((x, y) => y.scor - x.scor)
    .filter((x, _, toate) => x.scor >= toate[0].scor * 0.4) // fără rezultatele mult mai slabe decât cel mai bun
    .map((x) => x.a);
}

/** Articolele pentru părinți (aplicația familiei): în aplicația școlii nu au „Arată-mi”, ci linkul spre aplicația de acasă. */
export const pentruParinti = (a) => a.roluri.every((r) => r === 'parinte');

/** Articolele unei pagini (după tiparul rutei), doar cele pentru rolul meu (C-28) și, pe paginile clasei, pentru clasa ei
 *  (B-16: la CP nu apar calificativele, la Evaluarea Națională doar clasele II și IV). Celelalte rămân la căutare. */
export function pentruPagina(tipar, rol, clasa = null) {
  return ARTICOLE.filter((a) => a.pagini.includes(tipar))
    .filter((a) => !rol || a.roluri.includes(rol))
    .filter((a) => clasa == null || !Array.isArray(a.clase) || a.clase.includes(clasa));
}

export const dupaId = (id) => ARTICOLE.find((a) => a.id === id);
