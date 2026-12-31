// 🆕 „Ce e nou” la fiecare versiune publicată: fereastra de la prima intrare după actualizare (noutati-fereastra.mjs).
// Cerut de Flavian (30.12.2026): la fiecare versiune nouă, când intră, să vadă ce e nou și ce are de testat.
// Fiecare versiune are, pe produse, ce vede fiecare utilizator, plus „deTestat” (doar pentru administratorul platformei).
// Testul test/noutati.test.js pică dacă versiunea din versiune.js nu are intrare aici: nu se publică fără „Ce e nou”.
// Textele cu **îngroșat** se scriu îngroșat.

export const NOI = {
  149: {
    data: '01.01.2027',
    scoala: [
      '🤔 **Ghicitori pe tablă** (la „Pe tablă”): o ghicitoare mare, elevii răspund cu voce tare, apoi „👀 Arată răspunsul” cu desenul. 444 de ghicitori, de la 3 ani la clasa a IV-a.',
      '🏕️ **Cercetaș pe tablă**: sfaturi cu desene, clipuri scurte și un mic test cu clasa despre cum stăm în siguranță în natură.',
      '❔ **„Cum fac?” arată doar ce vă privește**: articolele rolului dumneavoastră și ale clasei deschise. Profesorul care deschide biroul de mână vede doar paginile lui.',
      '👆 **Butoane mai mari pe telefon și tabletă** (cel puțin 44 px); opririle Expediției se ating ușor, iar ziua se socotește după ora României.',
      '🧭 **Harta greșelilor are și „🗓️ Pachete de sezon”**; „Adevărat sau nu?” nu mai propune o purtare urâtă; în vacanță, vinerea nu mai cere amestecul.',
      '🔁 **Amestecul săptămânii are exact câte o întrebare din fiecare lecție**; la „Ordonează propoziția” apar și propoziții din cărțile de citit.',
      '📖 **Povești adevărate**: la „Biblia și credințele lumii”, scenele arată doar locuri, obiecte și animale; pe telefon desenul stă deasupra textului.',
      '🌐 **Aplicația în maghiară** (Contul meu → Limba): clasa, evaluările, rapoartele, biroul. Documentele oficiale rămân în română.',
    ],
    gradinita: [
      '📘 **Ajutorul din portal**: „❔ Cum fac?” are căutare, „🆕 Ce e nou” și pe Kooli; se vede versiunea, iar paginile deja văzute merg și fără internet.',
      '🎤 **Trusa de pornire**: prezentarea de 5 minute pentru consiliul profesoral și 📌 afișul cu QR pentru avizier.',
      '🎓 **Grupa mare are poveștile ei**: una de 5 ani și una de 6 ani pe săptămână (luni și marți în Jocul grupei), cu „Ce ai fi făcut tu?”.',
      '🎲 **Jocul grupei încape pe telefon**; memoria are „🌑 Imagine + umbră” și „🐣 Mamă + pui”, iar grupa mare are „🧩 Ordonează cu 5”.',
      '🖨️ **Harta anului pe A3**: afișul cu cele 36 de săptămâni, în culorile temelor, pentru peretele grupei.',
      '⏰ **„Nu au ajuns încă”**: copiii nenotați la 15 minute după ora lor obișnuită apar pe prima pagină, doar pentru personal.',
      '✉️ **Familiile fără aplicație primesc notificările pe email**: un singur rezumat seara, cu dezabonare dintr-un clic.',
      '🌐 **Portalul în maghiară** (óvoda, óvónő, kiscsoport…).',
    ],
    afterSchool: [
      '☀️ **Tabăra și programul de vacanță**: săptămâni cu temă, locuri și preț, activitățile zilei din idei, program de tipărit; familiile înscriu copilul de pe pagina lor, cu listă de așteptare.',
      '🔑 **Codul temei și „✉️ Invită învățătoarea”**: animatorul găsește tema după codul de pe biletul copilului.',
      '▦ **QR pentru codul de predare** pe pagina familiei; „📷 Scanează” la plecare (Chrome pe Android).',
      '📘 **Ajutorul din portal** cu căutare, „Ce e nou” și Kooli; trusa de pornire și la after-school.',
      '⏰ **„Nu au ajuns încă”** și ✉️ **notificările pe email** pentru familiile fără aplicație.',
      '🌐 **Portalul în maghiară**. Demo-ul nu mai arată sosiri „din viitor” și are zilele libere.',
    ],
    familie: [
      '🎓 **Școala jocurilor are 7 jocuri noi**: 🧩 Integrame pe clase și materii (50 de niveluri fiecare), ⚪ Moara, 🌰 Mancala, ✏️ Pătrățelele, 🔴 Damele, ⚫ Cinci la rând și 🃏 Perechi, cu lecții, Kooli pe 3 niveluri și joc în doi pe același telefon.',
      '🤔 **Ghicitori**: 444, de la 3 ani la clasa a IV-a; alegi răspunsul sau îl scrii pe tastatura mare, cu 💡 indiciu. La cei mici, în 🎪 Joacă, copilul atinge desenul.',
      '🏕️ **Cercetaș**: cum stai în siguranță în natură, pe vârste, cu desene, clipuri, un mic test, insigne și „Cercetașul de weekend” de făcut cu familia.',
      '📖 **Citesc cu voce tare** (pilot, 6–10 ani): copilul citește o carte, iar cuvintele citite se fac verzi. Îl pornește părintele; nu se înregistrează nimic, la noi ajung doar numerele.',
      '🎒 **Gata pentru clasa pregătitoare** (5–6 ani): 8 săptămâni cu câte o activitate scurtă pe zi, fișe de trasat și lista „Ce știe deja”. Plus 72 de povești noi pentru 5 și 6 ani.',
      '🧊 **Construiesc în 3D** la cei mici, iar după ce copilul face o casă, 🐾 un animal din album se mută în ea.',
      '🎯 **Nivelul potrivit merge peste tot**: Întrebări cu Kooli, Bătălia Culorilor, Grădina, timpul câștigat, Marea provocare și casele din Oraș. Online cu un prieten apar și formatele noi de întrebări.',
      '🪟 **Ferestre ale aplicației, cu butoane mari**, în locul celor ale browserului, în zona părintelui și la jocuri.',
      '✉️ **Notificările de la grădiniță și after-school pot veni pe email**; ora obișnuită de sosire; înscrierea la tabără de pe pagina copilului; QR pentru codul de predare.',
      '🌐 **Aplicația în maghiară** (zona părintelui și jocurile, inclusiv cele noi). Lecțiile, poveștile, ghicitorile, fișele Cercetașului și vocea lui Kooli rămân deocamdată în română.',
    ],
    deTestat: [
      'Acasă, 🎓 Școala jocurilor: deschideți Integrame, Moara și Damele; lecția „Cum se joacă?”, apoi o partidă cu Kooli la 🧸 și la 🧠, apoi „Joc cu familia”.',
      'Acasă, 🤔 Ghicitori la clasa a II-a: scrieți „dunarea” fără diacritice (e primit); la /mici, în 🎪 Joacă, butonul 🤔 și desenele.',
      'Acasă și pe tablă, 🏕️ Cercetaș: un subiect cu cartonașe, clipul și testul; insigna apare la final.',
      'Pe Android/Chrome: ⚙️ Setări → „📖 Citesc cu voce tare”, apoi citiți o pagină cu voce tare; cuvintele se fac verzi.',
      'La un copil de 5 ani: Setări → 🎒 Gata pentru clasa pregătitoare; bifați o activitate cu ⭐ pe ecranul copilului.',
      'After-school demo: „☀️ Tabăra și vacanța” → „✨ Completează din idei”, apoi înscrierea de pe pagina unei familii.',
      'Grădinița demo: 🕗 la un copil cu ora de acum 20 de minute → cardul „⏰ Nu au ajuns încă”; „🖨️ Harta pe A3”.',
      'Contul meu → Magyar: Biroul, Evaluarea Națională, portalul after-school (Tábor és vakáció), un joc de masă nou; un învățător vorbitor de maghiară să citească formulările.',
      'Pe telefon, la școală: Expediția clasei (atingeți puțin pe lângă o oprire) și „❔ Cum fac?” ca profesor.',
    ],
  },
  148: {
    data: '31.12.2026',
    scoala: [
      '📖 **Cărțile și poveștile adevărate sunt ilustrate ca o carte**: fiecare pagină are un desen al ei (decorul, ora zilei, personajele), în locul emoticoanelor.',
      '🔊 **Voci corectate**: Geo citește poveștile cu modelul nou, iar „Știai că?” și întrebările de la CP se aud românește (nu mai citește englezește „face”, „deal”, „care”).',
    ],
    gradinita: [
      '🖼️ **Jocul grupei are desene în loc de emoji**, mari și clare pe proiector.',
      '📖 **Poveștile săptămânii sunt ilustrate ca o carte**, cu un desen pe fiecare pagină.',
    ],
    afterSchool: [
      '📖 **Poveștile sunt ilustrate ca o carte**, cu un desen pe fiecare pagină.',
      '🔊 **Voci corectate**: Geo și întrebările de la CP se aud românește, cu modelul nou.',
    ],
    familie: [
      '🧩 **Codez cu Kooli**: copilul învață să codeze prin blocuri, cu mașinuța, roboțelul, creionul și dansul. De la grădiniță la clasa a IV-a, câte 52 de exerciții pe clasă, cu lecții arătate de Kooli. La 3–6 ani, căsuța „🚗 Codăm” (de la 5 ani).',
      '🔢 **Sudoku în 🎓 Școala jocurilor**: lecția cu Kooli, apoi 4 × 4 colorat, 6 × 6, 9 × 9 ușor și 9 × 9 de maestru, pe rând, cu „💡 Ajutor”. Fără ceas.',
      '📖 **Poveștile ilustrate ca o carte**: noapte bună, cărțile și poveștile celor mici au un desen pe fiecare pagină.',
      '🖼️ **„Citim împreună” (3–6 ani) are desene** în locul emoticoanelor: la răspunsuri, pași, liste și cartonașe.',
      '🔊 **Voci corectate**: Geo în toate poveștile și „Știai că?”, cu modelul nou, citite românește.',
    ],
    deTestat: [
      'Acasă, 🧩 Codez cu Kooli: clasa I, primul capitol: lecția pornește singură, Kooli vorbește; un exercițiu rezolvat dă stele și un bănuț (cel mult 10 pe zi).',
      'Codez cu Kooli: ▶ Pornește devine ⏹ Oprește în timpul programului; 💡 Ajutor arată blocurile soluției; la clasa a III-a, un exercițiu cu două hărți.',
      'La /mici (5–6 ani): căsuța „🚗 Codăm” deschide grădinița, cu săgeți-imagine.',
      'Acasă, 🎓 Școala jocurilor → 🔢 Sudoku: „Cum se joacă?” în 11 pași, apoi 4 × 4; 💡 Ajutor; nivelul următor se deschide după rezolvare.',
      'O poveste de noapte bună, o carte la școală și o poveste adevărată: fiecare pagină are un desen, fără emoticoane.',
      'La grădiniță, Jocul grupei pe proiector: desene în loc de emoji. La /mici, „Citim împreună”: desene la răspunsuri.',
      'O întrebare de CP cu „face” sau „care”: se aude românește.',
    ],
  },
  147: {
    data: '31.12.2026',
    scoala: ['🔊 **Kooli citește „❓ Cum se joacă”** la jocurile clasei: povestea, ce au de făcut, cum se joacă, ce învață și fiecare pas, ca să înțeleagă și elevii care încă nu citesc.'],
    afterSchool: ['🔊 **Kooli citește „❓ Cum se joacă”** la jocurile clasei, cu fiecare pas, pentru copiii care încă nu citesc.'],
    familie: ['🔊 **Kooli vorbește la „❓ Cum se joacă”**, în toate jocurile (și la 3–6 ani): citește singur tot ce scrie pe card și fiecare pas arătat pe ecran. Când termină, butonul verde pulsează, ca cel mic să știe unde atinge; 🔊 repetă.'],
    deTestat: [
      'Acasă, un joc deschis prima dată (sau ❓ Cum se joacă): Kooli citește tot cardul, inclusiv „Cum joci”, apoi butonul verde pulsează.',
      '„Arată-mi pe ecran ▶”: la fiecare pas Kooli spune ce scrie în bulă; 🔊 din bulă repetă; „Mai departe ▶” oprește vocea și trece la pasul următor.',
      'La /mici (3–6 ani), o căsuță deschisă prima dată: Kooli spune povestea, ce are de făcut și cum.',
    ],
  },
  146: {
    data: '31.12.2026',
    scoala: [
      '🔊 **Kooli citește întrebările jocurilor de la CP** (ușor, normal, greu): ~71.700 de propoziții înregistrate, pentru elevii care încă nu citesc. Bancurile, Muzeul și întrebările claselor I–IV vin din Cloudflare, ca aplicația să rămână ușoară.',
      '👨 **Geo citește cărțile și poveștile adevărate** din „📚 Cărți de citit”.',
    ],
    afterSchool: ['🔊 **Kooli citește întrebările jocurilor de la CP** (~71.700 de propoziții înregistrate), iar **Geo citește toate poveștile**.'],
    familie: [
      '⭐ **Premium pe copil**: în **⭐ Planul dumneavoastră** bifați copiii pentru care plătiți; cât ține oferta de lansare, 4,99 lei pe lună (49 lei pe an) pentru fiecare copil.',
      '📱 **Un profil, un dispozitiv o dată**: dacă profilul copilului se deschide pe alt telefon, pe cel vechi apare „▶ Continuă aici”.',
      '👪 **✏️ Modifică** e primul buton la fiecare copil (și la 3–6 ani): prenumele, clasa sau vârsta, ziua de naștere fără an (opțională).',
      '👨 **Geo citește toate poveștile**, iar **Kooli citește întrebările jocurilor de la CP** (~71.700 de propoziții înregistrate).',
    ],
    deTestat: [
      'Acasă, ⭐ Planul dumneavoastră: bifați 2 copii și verificați prețul (9,98 lei pe lună); „✓ Salvează copiii aleși” fără plată.',
      'Același profil de copil pe două telefoane: pe primul trebuie să apară „Profilul lui … s-a deschis pe alt dispozitiv.” și „▶ Continuă aici”.',
      'Un joc de CP pe nivel ușor și unul de clasa a III-a: 🔊 la întrebare trebuie să se audă Kooli (la clasa a III-a vocea vine din Cloudflare; în fila Network apare r2.dev).',
      'Muzeul: un exponat cu nume la plural (de ex. Opincile) trebuie să spună „sunt acum în vitrina ta”.',
      'O poveste de noapte bună acasă și o carte din „📚 Cărți de citit” la școală: citește Geo.',
    ],
  },
  145: {
    data: '30.12.2026',
    scoala: ['🧪 **Experimentele lui Labo** în meniul clasei, la „Pe tablă”: 40 de experimente CP–IV legate de programă, cu fișă de tipărit. Electroliza și circuitul electric sunt doar pe ecran. Nu se salvează nimic despre elevi.'],
    gradinita: ['🧪 **Experimentele lui Labo** în meniu: 24 de experimente pe vârste (3–4, 4–5, 5–6 ani) cu lucruri din casă, **📽️ Pe tablă, cu Labo** (pe proiector, ecran întreg) și **🖨️ Tipărește fișa**.'],
    afterSchool: ['🧪 **Experimentele lui Labo** în meniu: 40 de experimente pentru CP–IV cu lucruri din casă, **📽️ Pe tablă, cu Labo** și **🖨️ Tipărește fișa**.'],
    familie: ['🧪 **Experimentele lui Labo**: 64 de experimente cu lucruri din casă, legate de programă. Copilul le face întâi pe ecran (pune lucrurile în pahar, ghicește ce se întâmplă, vede de ce), apoi le puteți face împreună cu fișa **🏠 Facem împreună acasă** (ce vă trebuie, pașii, siguranța). 3 bănuți la primul experiment terminat, cel mult 4 pe zi. La 3–6 ani: căsuța nouă 🧪, cu desene mari; la toate e nevoie de un adult.'],
    deTestat: [
      'Acasă (6–10 ani): la jocuri, „🧪 Experimentele lui Labo”: un experiment pe ecran până la capăt (+3 bănuți), apoi cartonașul pentru părinte și „✓ Am făcut experimentul”.',
      'La /mici (3–6 ani): căsuța 🧪 → alegeți vârsta → un experiment; butonul „ține apăsat” trebuie să meargă și cu atingeri scurte.',
      'Grădinița și after-school: din meniu, „📽️ Pe tablă, cu Labo” pe ecran mare, apoi „🖨️ Tipărește fișa”.',
      'Școala: în clasă, la „Pe tablă”, „🧪 Experimentele lui Labo”; la clasa a IV-a, circuitul electric (doar pe ecran, fără fișă pentru acasă).',
    ],
  },
  144: {
    data: '30.12.2026',
    familie: ['🏝️ **Ținutul Meșterilor** (6–11 ani, deocamdată doar pentru testare, cu conturile demo): primul joc mare sKOOLplay, pe motorul nostru „Scânteia”. Pe insula Câmpia, copilul îi ajută pe Ursi, Labo, Frunzi și Globi: construiește un pod măsurând pârâul, o moară de apă după un experiment, o grădină cu gard și flori în oglindă și aprinde farul cu un circuit. Ținta e mereu pe ecran, cu săgeată și **🧭 Ce fac acum?**; premiile (bănuți, cel mult 10 pe zi, și chei de lume) le dă doar serverul.'],
    deTestat: [
      'Acasă, cu un copil dintr-o familie demo (Școala demo): plăcuța „🏝️ Ținutul Meșterilor”; citiți fișa de început, apoi jucați misiunea podului până la capăt (măsurat, trunchiuri, Atelier, construit pe fantomă, trecut podul).',
      'Ieșiți din joc și intrați din nou: copilul trebuie să reia exact de unde a rămas; premiul pentru pod nu se mai dă a doua oară.',
      'Încercați și pe telefon culcat: săgeata, butonul 🧭 Ce fac acum? și ✨ Pune pe fantomă trebuie să se vadă.',
      'Pentru familiile adevărate jocul rămâne ascuns până porniți „Ținutul Meșterilor” din Panoul platformei → „🧸 Produsele noi”.',
    ],
  },
  143: {
    data: '30.12.2026',
    familie: ['📺 **Desene cu Kooli** (deocamdată doar pentru testare, cu conturile demo): primele două desene animate ale serialului, „Norul care bombănea” (3–6 ani) și „Mărțișorul pierdut” (6–8 ani), desenate chiar în aplicație. Doar personajul care vorbește își mișcă gura; copilul răspunde la întrebarea lui Kooli atingând ecranul; la final, o joacă fără ecran și **Pentru părinte: întrebări la masă**. Până vin vocile, replicile apar scrise.'],
    deTestat: [
      'Acasă, cu un cont de părinte demo (din Școala demo): profilul copilului → plăcuța „📺 Desene cu Kooli”; deschideți ambele episoade pe telefon (vertical și culcat) și pe calculator.',
      'În desen: ▶️/⏸️, săriți prin capitole din bara de jos, porniți/opriți CC; răspundeți la întrebarea lui Kooli (fețele, apoi pozele în ordine); verificați că doar cine vorbește mișcă gura.',
      'La 3–6 ani (/mici, copil demo): căsuța 📺; minutele de desene intră în timpul zilei.',
      'Pentru familiile adevărate desenele rămân ascunse până porniți „Desene cu Kooli” din Panoul platformei → „🧸 Produsele noi”.',
    ],
  },
  142: {
    data: '30.12.2026',
    scoala: ['🌐 **Aplicația vorbește și engleză, franceză și maghiară**: meniurile, butoanele și mesajele. Limba se alege din **Contul meu**, de pe pagina de intrare sau din meniul din stânga, și se ține minte în cont. Lecțiile, poveștile, jocurile și vocea lui Kooli rămân deocamdată în română.'],
    gradinita: ['🌐 **Aplicația vorbește și engleză, franceză și maghiară**: meniurile, butoanele și mesajele. Limba se alege din **Contul meu**, de pe pagina de intrare, și se ține minte în cont. Lecțiile, poveștile, jocurile și vocea lui Kooli rămân deocamdată în română.'],
    afterSchool: ['🌐 **Aplicația vorbește și engleză, franceză și maghiară**: meniurile, butoanele și mesajele. Limba se alege din **Contul meu**, de pe pagina de intrare, și se ține minte în cont. Lecțiile, poveștile, jocurile și vocea lui Kooli rămân deocamdată în română.'],
    familie: ['🌐 **Aplicația vorbește și engleză, franceză și maghiară**: meniurile, butoanele și mesajele. Limba se alege din zona părintelui sau de pe ecranul de intrare, și se ține minte în cont. Lecțiile, poveștile, jocurile și vocea lui Kooli rămân deocamdată în română.'],
    deTestat: [
      'Alegeți English sau Magyar pe pagina de intrare, intrați în cont și verificați meniul; schimbați înapoi în Română din Contul meu.',
      'Acasă: zona părintelui → 🌐 Limba aplicației → Magyar; ieșiți și intrați din nou: limba rămâne.',
      'Pe alt telefon sau browser, intrați în același cont: limba aleasă vine din cont, după o reîncărcare.',
      'Grădinița sau after-school (demo): Contul meu → Français; meniurile portalului trebuie să fie în franceză. Paginile mai adânci sunt încă în parte în română (se traduc pe loturi).',
    ],
  },
  141: {
    data: '30.12.2026',
    scoala: [
      '🕯️ **Sărbătorile religioase și poveștile din Biblie** sunt la alegerea școlii: în „⚙️ Setările școlii”, directorul poate scoate bifa (e pusă de la început). Fără ea, jocurile nu mai pun întrebări despre Paște, Crăciun sau sfinți, iar cărțile, modelele din Atelier și tema „Credințe” nu mai apar la școală.',
      '❓ **Cum se joacă**: la jocurile de pe tablă, lângă reguli, butonul „❓ Cum se joacă” arată elevilor povestea jocului, ce au de făcut, cum se joacă și ce învață.',
    ],
    gradinita: [
      '🚀 **Portalul grădiniței e pornit**: directorul și educatoarele pot intra la /gradinita.',
      '💵 **Plătit în plus se scade singur**: ce a plătit o familie peste suma unei luni închise se scade singur din luna următoare (rândul „Plătit în plus luna trecută”, și pe biletul de plată).',
    ],
    afterSchool: [
      '🚀 **Portalul after-school-ului e pornit**: administratorul și animatorii pot intra la /after-school.',
      '💵 **Plătit în plus se scade singur**: ce a plătit o familie peste suma unei luni închise se scade singur din luna următoare (rândul „Plătit în plus luna trecută”, și pe biletul de plată).',
    ],
    familie: [
      '⏱️ **15 minute pe zi gratuit**: planul gratuit are acum 15 minute pe zi în loc de 10 (și la cei mici, 3–6 ani).',
      '🎈 **Joacă liberă** (⚙️ Setări): porniți timp de joacă după lecții: câte minute, când se deschide, ce jocuri și între ce ore. Implicit e oprită.',
      '❓ **Cum se joacă**: fiecare joc are acum o prezentare scurtă la prima deschidere (povestea, ce ai de făcut, cum joci, ce înveți), cu butonul „❓” pentru mai târziu.',
      '🏙️ **Orașul sKOOLplay**: bannerul „🎯 Acum” îi spune copilului ce are de făcut și „💡 De ce”, cu busola spre țintă.',
    ],
    deTestat: [
      'Acasă, cu un cont fără Premium: zona părintelui arată „15 minute pe zi” la planul gratuit; la 3–6 ani (/mici, setările părintelui) se pot alege 5, 10 sau 15 minute, iar 20 are ⭐.',
      'Panoul platformei → „🧸 Produsele pentru grădiniță”: cele trei trebuie să fie pornite; deschideți /gradinita, /after-school și /mici (demo-urile se fac din portalul fiecăruia).',
      'Școala → ⚙️ Setările școlii (ca director): scoateți bifa „🕯️ Sărbătorile religioase…”, apoi la clasă porniți un joc la Tradiții și verificați că nu apar întrebări despre Paște sau Crăciun; puneți bifa la loc.',
      'Școala → un joc al clasei (de exemplu X și 0): pe ecranul de pregătire apăsați „❓ Cum se joacă” și treceți prin pași.',
      'Acasă → zona părintelui → ⚙️ Setări → 🎈 Joacă liberă: porniți-o (după 1 lecție, 10 minute), faceți o lecție cu copilul, deschideți tabla „🎈 Joacă liberă” și jucați până apare „Gata joaca pe azi!”. Reîncărcați pagina: minutele nu trebuie să se ia de la capăt.',
      'Acasă → Orașul sKOOLplay: la intrare apare prezentarea; urmăriți bannerul „🎯 Acum”, busola și distanța; încercați „🔀 Altceva”.',
      'Acasă → 3–6 ani (/mici): deschideți o căsuță: apare prezentarea cu imagini mari și butonul ▶.',
      'Grădinița privată sau after-school (demo) → Situația lunară: introduceți o plată mai mare decât luna, închideți luna și verificați rândul „Plătit în plus luna trecută” în luna următoare.',
    ],
  },
};
