'use strict';
// 🏅 Regulile sporturilor: regulile de bază ale fiecărui sport, spuse pe înțelesul copiilor, și situațiile din
// joc în care copilul e arbitrul și decide ce se întâmplă. Regulile sunt simplificate (fără excepții rare);
// la copii, reprizele și terenurile sunt de obicei mai mici. Fără sportivi, cluburi sau mărci reale.
// Situațiile stau doar pe server (răspunsul bun nu pleacă la telefon).

const R = (ic, t) => ({ ic, t });
const S = (s, var_, corect, explica) => ({ s, var: var_, corect, explica });

const SPORTURI = [
  {
    id: 'fotbal', nume: 'Fotbal', ic: '⚽', culoare: '#16a34a',
    intro: 'Două echipe a câte unsprezece jucători: zece jucători de câmp și un portar. Câștigă echipa care marchează mai multe goluri.',
    reguli: [
      R('🦶', 'Mingea se joacă cu piciorul, cu capul sau cu pieptul. Jucătorii de câmp nu au voie să atingă mingea cu mâna sau cu brațul: asta se numește henț.'),
      R('🧤', 'Portarul are voie să prindă mingea cu mâinile, dar numai în careul lui (suprafața de pedeapsă).'),
      R('🥅', 'Este gol doar când mingea trece cu totul de linia porții, între bare și pe sub bara de sus.'),
      R('↔️', 'Când mingea iese pe linia laterală, o repune echipa care NU a atins-o ultima: cu ambele mâini, de deasupra capului. Este aruncarea de la margine.'),
      R('🚩', 'Când mingea iese pe linia porții (nu în poartă): dacă ultimul a atins-o un atacant, se dă lovitură de la poartă; dacă ultimul a atins-o un apărător, se dă lovitură de colț (corner).'),
      R('⚠️', 'Împinsul, ținutul sau piedica sunt faulturi. Pentru fault, echipa cealaltă primește o lovitură liberă. Dacă faultul e în careul propriu, se dă lovitură de la unsprezece metri (penalty).'),
      R('🟨', 'Cartonașul galben este un avertisment. Două cartonașe galbene în același meci înseamnă cartonaș roșu: jucătorul iese din joc.'),
    ],
    situatii: [
      S('Un fundaș oprește mingea cu mâna, intenționat, chiar în careul lui.', ['Lovitură de la 11 metri (penalty)', 'Aruncare de la margine', 'Jocul continuă'], 0, 'Henț în careul propriu: echipa cealaltă primește penalty.'),
      S('Mingea iese pe linia laterală. Ultimul a atins-o un jucător din echipa albastră.', ['Aruncare de la margine pentru echipa roșie', 'Aruncare de la margine pentru echipa albastră', 'Lovitură de colț'], 0, 'Mingea o repune echipa care nu a atins-o ultima: echipa roșie.'),
      S('Un apărător lovește mingea și ea iese pe lângă propria poartă, peste linia porții.', ['Lovitură de colț pentru atacanți', 'Lovitură de la poartă', 'Gol'], 0, 'Ultimul a atins-o un apărător, deci se dă corner.'),
      S('Un atacant șutează pe lângă poartă și mingea iese peste linia porții.', ['Lovitură de la poartă', 'Lovitură de colț', 'Penalty'], 0, 'Ultimul a atins-o un atacant, deci se dă lovitură de la poartă.'),
      S('Portarul prinde mingea cu mâinile, în careul lui.', ['E voie, jocul continuă', 'Henț, penalty', 'Cartonaș galben'], 0, 'Portarul are voie să folosească mâinile în careul lui.'),
      S('Un jucător primește al doilea cartonaș galben în același meci.', ['Primește cartonaș roșu și iese din joc', 'Mai joacă, dar cu atenție', 'Echipa lui primește un gol'], 0, 'Două galbene fac un roșu.'),
      S('Mingea a trecut cu totul de linia porții, între bare, apoi portarul o scoate afară.', ['Gol', 'Nu e gol, portarul a scos-o', 'Se repetă faza'], 0, 'Dacă mingea a trecut cu totul de linie, e gol, chiar dacă e scoasă apoi.'),
      S('Mingea s-a oprit pe linia porții, dar nu a trecut-o cu totul.', ['Nu e gol, jocul continuă', 'Gol', 'Lovitură de colț'], 0, 'Gol e doar când mingea trece cu totul de linie.'),
      S('La mijlocul terenului, un jucător îi pune piedică unui adversar.', ['Fault: lovitură liberă pentru adversar', 'Aruncare de la margine', 'Penalty'], 0, 'Piedica e fault. Fiind departe de careu, se dă lovitură liberă.'),
    ],
  },
  {
    id: 'baschet', nume: 'Baschet', ic: '🏀', culoare: '#ea580c',
    intro: 'Pe teren sunt câte cinci jucători din fiecare echipă. Câștigă echipa care adună mai multe puncte aruncând mingea în coș.',
    reguli: [
      R('🏀', 'Un coș înscris din joc valorează două puncte. Dacă arunci din spatele liniei mari (linia de trei puncte), coșul valorează trei puncte.'),
      R('🎯', 'O aruncare liberă (de pe linia de aruncări libere, fără apărători) valorează un punct.'),
      R('🤚', 'Mingea se poartă driblând, adică bătând-o de podea cu o mână. Nu ai voie să alergi cu mingea ținută în mâini: asta se numește „pași”.'),
      R('✋', 'După ce te-ai oprit din driblat și ai prins mingea cu ambele mâini, nu mai ai voie să driblezi din nou: asta e „dublu dribling”. Pasezi sau arunci la coș.'),
      R('⚠️', 'Împinsul, ținutul sau lovitul peste mâini sunt faulturi. Un jucător care face cinci faulturi nu mai are voie să joace în acel meci.'),
      R('🎁', 'Dacă ești faultat chiar când arunci la coș, primești aruncări libere.'),
      R('🚧', 'Când mingea iese din teren, o primește echipa care NU a atins-o ultima.'),
    ],
    situatii: [
      S('Un jucător prinde mingea și face patru pași fără să dribleze.', ['Pași: mingea trece la echipa cealaltă', 'E voie, a fost rapid', 'Aruncare liberă pentru el'], 0, 'Nu ai voie să alergi cu mingea în mâini.'),
      S('Un jucător driblează, se oprește, ține mingea cu ambele mâini, apoi începe iar să dribleze.', ['Dublu dribling: mingea trece la adversari', 'E voie', 'Coș valabil'], 0, 'După ce ai prins mingea, nu mai ai voie să driblezi din nou.'),
      S('O jucătoare înscrie de departe, din spatele liniei de trei puncte.', ['Trei puncte', 'Două puncte', 'Un punct'], 0, 'Coșul din spatele liniei mari valorează trei puncte.'),
      S('Un jucător înscrie de aproape de coș, în timpul jocului.', ['Două puncte', 'Trei puncte', 'Un punct'], 0, 'Un coș obișnuit valorează două puncte.'),
      S('O aruncare liberă intră în coș.', ['Un punct', 'Două puncte', 'Trei puncte'], 0, 'Aruncarea liberă valorează un punct.'),
      S('Un jucător tocmai a făcut al cincilea fault în meci.', ['Nu mai poate juca în acest meci', 'Primește un cartonaș galben', 'Joacă mai departe'], 0, 'La cinci faulturi, jucătorul iese din joc.'),
      S('Mingea iese din teren. Ultimul a atins-o un jucător din echipa verde.', ['Mingea o primește echipa cealaltă', 'Mingea o primește echipa verde', 'Aruncare liberă'], 0, 'Mingea o primește echipa care nu a atins-o ultima.'),
      S('O jucătoare e împinsă chiar când aruncă la coș, iar mingea nu intră.', ['Primește aruncări libere', 'Nu se întâmplă nimic', 'Echipa ei pierde mingea'], 0, 'Faultul la aruncare se plătește cu aruncări libere.'),
    ],
  },
  {
    id: 'handbal', nume: 'Handbal', ic: '🤾', culoare: '#2563eb',
    intro: 'Pe teren sunt câte șapte jucători din fiecare echipă: șase jucători de câmp și un portar. Mingea se joacă cu mâna, iar câștigă echipa cu mai multe goluri.',
    reguli: [
      R('👣', 'Cu mingea în mână poți face cel mult trei pași. Apoi trebuie să driblezi, să pasezi sau să arunci.'),
      R('⏱️', 'Poți ține mingea în mână cel mult trei secunde.'),
      R('⭕', 'În semicercul din fața porții (suprafața porții) are voie doar portarul. Atacanții pot sări de dinaintea liniei și arunca în timp ce sunt în aer.'),
      R('🦵', 'Jucătorii de câmp nu au voie să joace mingea cu piciorul, sub genunchi. Portarul are voie, în suprafața lui.'),
      R('7️⃣', 'Dacă un jucător e faultat când avea o ocazie clară de gol, echipa lui primește o aruncare de la șapte metri.'),
      R('⏸️', 'Pentru faulturi mai grave sau repetate, jucătorul e eliminat două minute: echipa lui joacă atunci cu un om mai puțin.'),
    ],
    situatii: [
      S('Un jucător face cinci pași cu mingea în mână.', ['Greșeală: mingea trece la adversari', 'E voie', 'Aruncare de la 7 metri'], 0, 'Ai voie cel mult trei pași cu mingea în mână.'),
      S('O jucătoare ține mingea în mână cinci secunde, fără să facă nimic.', ['Greșeală: mingea trece la adversari', 'E voie', 'Gol pentru echipa ei'], 0, 'Mingea se poate ține cel mult trei secunde.'),
      S('Un atacant calcă în semicercul porții și apoi aruncă.', ['Golul nu e valabil, mingea trece la adversari', 'Gol valabil', 'Aruncare de la 7 metri'], 0, 'În semicerc are voie doar portarul.'),
      S('Un atacant sare de dinaintea liniei semicercului și aruncă în aer, înainte să atingă solul.', ['E voie: dacă intră, e gol', 'Greșeală', 'Eliminare 2 minute'], 0, 'Ai voie să arunci din săritură, dacă ai sărit din afara semicercului.'),
      S('Un jucător de câmp oprește intenționat mingea cu piciorul.', ['Greșeală: mingea trece la adversari', 'E voie', 'Gol'], 0, 'Jucătorii de câmp nu au voie să joace mingea cu piciorul.'),
      S('Un atacant singur în fața porții e tras de tricou și nu mai poate arunca.', ['Aruncare de la 7 metri', 'Aruncare de la margine', 'Nu se întâmplă nimic'], 0, 'O ocazie clară oprită prin fault aduce aruncarea de la șapte metri.'),
      S('Un jucător e eliminat două minute. Cu câți jucători joacă echipa lui atunci?', ['Cu un jucător mai puțin', 'Cu un jucător în plus', 'La fel ca înainte'], 0, 'În timpul eliminării, echipa joacă cu un om mai puțin.'),
    ],
  },
  {
    id: 'volei', nume: 'Volei', ic: '🏐', culoare: '#7c3aed',
    intro: 'Două echipe a câte șase jucători, despărțite de un fileu. Fiecare echipă încearcă să trimită mingea peste fileu astfel încât să atingă terenul celeilalte.',
    reguli: [
      R('3️⃣', 'O echipă are voie la cel mult trei atingeri ale mingii până o trimite peste fileu.'),
      R('🙅', 'Același jucător nu are voie să atingă mingea de două ori la rând.'),
      R('🕸️', 'Nu ai voie să atingi fileul în timp ce joci mingea.'),
      R('📏', 'Mingea care cade pe linia terenului este bună: linia face parte din teren.'),
      R('🔢', 'Fiecare greșeală sau minge căzută în teren aduce un punct echipei celeilalte. Un set se câștigă la douăzeci și cinci de puncte, dar cu cel puțin două puncte diferență.'),
      R('🔄', 'Când echipa ta câștigă dreptul la serviciu, jucătorii se rotesc cu un loc, în sensul acelor de ceasornic.'),
    ],
    situatii: [
      S('Echipa galbenă atinge mingea de patru ori înainte s-o trimită peste fileu.', ['Punct pentru echipa cealaltă', 'E voie', 'Se repetă faza'], 0, 'Ai voie la cel mult trei atingeri.'),
      S('Mingea cade exact pe linia de fund a terenului.', ['Mingea e bună, în teren', 'Mingea e afară', 'Se repetă'], 0, 'Linia face parte din teren.'),
      S('Un jucător atinge fileul cu mâna când lovește mingea.', ['Greșeală: punct pentru adversari', 'E voie', 'Punct pentru echipa lui'], 0, 'Fileul nu are voie să fie atins în joc.'),
      S('Scorul în set este douăzeci și cinci la douăzeci și patru.', ['Setul continuă: e nevoie de două puncte diferență', 'Setul s-a terminat', 'Se începe alt meci'], 0, 'Setul se câștigă cu cel puțin două puncte diferență.'),
      S('Scorul în set este douăzeci și cinci la douăzeci și trei.', ['Setul s-a terminat', 'Setul continuă', 'Se joacă la treizeci'], 0, 'Douăzeci și cinci de puncte și două diferență: setul s-a încheiat.'),
      S('O jucătoare lovește mingea, apoi o lovește imediat din nou, tot ea.', ['Greșeală: dublă atingere', 'E voie', 'Punct pentru echipa ei'], 0, 'Același jucător nu poate atinge mingea de două ori la rând.'),
      S('Mingea trimisă de echipa roșie cade în terenul echipei albastre și nimeni n-o atinge.', ['Punct pentru echipa roșie', 'Punct pentru echipa albastră', 'Se repetă'], 0, 'Mingea care atinge terenul adversarului aduce punct.'),
    ],
  },
  {
    id: 'tenis-masa', nume: 'Tenis de masă', ic: '🏓', culoare: '#dc2626',
    intro: 'Se joacă la o masă cu fileu la mijloc, cu o paletă și o minge mică și ușoară, unu contra unu sau doi contra doi.',
    reguli: [
      R('🖐️', 'La serviciu, ții mingea pe palma deschisă, o arunci în sus și o lovești. Ea trebuie să atingă întâi jumătatea ta de masă, apoi jumătatea adversarului.'),
      R('🕸️', 'Dacă la serviciu mingea atinge fileul și apoi cade corect, serviciul se repetă.'),
      R('⬇️', 'În joc, mingea trebuie să sară o dată pe masa ta înainte s-o lovești, apoi s-o trimiți pe masa adversarului.'),
      R('📐', 'Mingea care atinge muchia de sus a mesei este bună.'),
      R('🔢', 'Un set se câștigă la unsprezece puncte, cu cel puțin două puncte diferență.'),
      R('🔄', 'Serviciul se schimbă după fiecare două puncte. La zece la zece, se schimbă după fiecare punct.'),
    ],
    situatii: [
      S('La serviciu, mingea atinge fileul și cade apoi corect pe masa adversarului.', ['Serviciul se repetă', 'Punct pentru cel care servește', 'Punct pentru adversar'], 0, 'Serviciul care atinge fileul și cade bine se repetă.'),
      S('Scorul este unsprezece la nouă.', ['Setul s-a terminat', 'Setul continuă', 'Se joacă până la douăzeci și unu'], 0, 'Unsprezece puncte cu două diferență: set câștigat.'),
      S('Scorul este zece la zece.', ['Se joacă până când cineva are două puncte avans', 'Câștigă cine a servit', 'Setul e egal'], 0, 'E nevoie de două puncte diferență.'),
      S('Mingea atinge muchia de sus a mesei adversarului.', ['Mingea e bună', 'Mingea e afară', 'Se repetă'], 0, 'Muchia de sus face parte din masă.'),
      S('Mingea trimisă de Ana trece pe lângă masa adversarului, fără s-o atingă.', ['Punct pentru adversar', 'Punct pentru Ana', 'Se repetă'], 0, 'Mingea trebuie să atingă masa adversarului.'),
      S('Ai servit de două ori la rând, iar scorul este doi la zero.', ['Acum servește adversarul', 'Mai servești tu de două ori', 'Servește cine a pierdut'], 0, 'Serviciul se schimbă după fiecare două puncte.'),
      S('Un jucător lovește mingea înainte ca ea să sară pe masa lui.', ['Punct pentru adversar', 'E voie', 'Se repetă'], 0, 'Mingea trebuie să sară o dată pe masa ta înainte s-o lovești.'),
    ],
  },
  {
    id: 'atletism', nume: 'Atletism', ic: '🏃', culoare: '#0891b2',
    intro: 'Atletismul are alergări, sărituri și aruncări. Fiecare sportiv încearcă să fie cel mai rapid, să sară cel mai departe sau cel mai sus, ori să arunce cel mai departe.',
    reguli: [
      R('🛤️', 'La alergările de viteză, fiecare aleargă pe culoarul lui, de la start până la sosire.'),
      R('🚦', 'Pleci doar la semnalul de start. Cine pleacă înainte face start greșit.'),
      R('🏁', 'Câștigă cine trece primul linia de sosire cu trunchiul (pieptul), nu cu mâna sau cu piciorul.'),
      R('📏', 'La săritura în lungime, dacă ai călcat peste linia de bătaie, săritura nu se măsoară.'),
      R('🏖️', 'Săritura în lungime se măsoară de la linia de bătaie până la urma din nisip cea mai apropiată de ea, chiar dacă e urma mâinii.'),
      R('🔁', 'La ștafetă, bastonul se predă coechipierului doar în zona de predare. Dacă îl scapi, îl ridici tu și continui.'),
    ],
    situatii: [
      S('La o cursă de viteză, un alergător trece pe culoarul vecinului.', ['Greșeală: poate fi descalificat', 'E voie, dacă e mai rapid', 'Primește un punct în plus'], 0, 'La viteză, fiecare rămâne pe culoarul lui.'),
      S('Un alergător pleacă înainte de semnalul de start.', ['Start greșit', 'Câștigă, a fost mai rapid', 'Nu contează'], 0, 'Se pleacă doar la semnal.'),
      S('Doi alergători ajung aproape deodată. Unul întinde mâna înainte, celălalt are pieptul mai în față.', ['Câștigă cel cu pieptul mai în față', 'Câștigă cel cu mâna întinsă', 'E mereu egalitate'], 0, 'Contează trunchiul care trece linia.'),
      S('La săritura în lungime, o săritoare calcă peste linia de bătaie, apoi sare foarte departe.', ['Săritura nu se măsoară', 'Se măsoară, e cea mai bună', 'Se măsoară de la vârful piciorului'], 0, 'Dacă ai depășit linia de bătaie, săritura nu se măsoară.'),
      S('După săritură, un copil cade pe spate și lasă o urmă cu mâna mai aproape de linia de bătaie decât urma picioarelor.', ['Se măsoară până la urma mâinii', 'Se măsoară până la urma picioarelor', 'Săritura nu contează'], 0, 'Se măsoară până la urma cea mai apropiată de linia de bătaie.'),
      S('La ștafetă, bastonul e predat după zona de predare.', ['Greșeală: echipa poate fi descalificată', 'E voie', 'Se repetă cursa'], 0, 'Bastonul se predă doar în zona de predare.'),
    ],
  },
  {
    id: 'inot', nume: 'Înot', ic: '🏊', culoare: '#0284c7',
    intro: 'La înot, sportivii parcurg bazinul cât mai repede, într-un anumit stil: liber, spate, bras sau fluture. Se înoată doar cu un adult sau cu un salvamar în apropiere.',
    reguli: [
      R('🏊', 'Stilurile de înot sunt patru: liber (de obicei craul), spate, bras și fluture.'),
      R('🔙', 'La proba de spate, startul se ia din apă, ținându-te de bazin. La celelalte probe se pleacă de pe blocul de start.'),
      R('🙌', 'La bras și la fluture, la întoarcere și la sosire atingi peretele cu ambele mâini deodată.'),
      R('🧱', 'La fiecare întoarcere trebuie să atingi peretele bazinului.'),
      R('🚦', 'Cine pleacă înainte de semnal face start greșit.'),
      R('🛟', 'Regula cea mai importantă: nu intri niciodată în apă singur, fără un adult sau un salvamar.'),
    ],
    situatii: [
      S('La sosirea de la bras, o înotătoare atinge peretele doar cu o mână.', ['Greșeală: poate fi descalificată', 'E voie', 'Câștigă automat'], 0, 'La bras atingi peretele cu ambele mâini deodată.'),
      S('Un înotător de spate se pregătește de start. De unde pleacă?', ['Din apă, ținându-se de bazin', 'De pe blocul de start', 'De pe marginea bazinului, din picioare'], 0, 'La spate, startul se ia din apă.'),
      S('Un înotător se întoarce la capătul bazinului fără să atingă peretele.', ['Greșeală', 'E voie, a câștigat timp', 'Primește un punct'], 0, 'La fiecare întoarcere trebuie atins peretele.'),
      S('Un copil vrea să intre singur în piscină, când nu e nimeni acolo.', ['Nu are voie: doar cu un adult sau salvamar', 'Are voie dacă știe să înoate', 'Are voie dacă se grăbește'], 0, 'Siguranța e prima regulă la înot.'),
      S('La proba de fluture, un înotător atinge peretele cu ambele mâini deodată, la întoarcere.', ['Corect, e voie', 'Greșeală', 'Trebuia cu o mână'], 0, 'La fluture, peretele se atinge cu ambele mâini deodată.'),
      S('Un înotător sare în apă înainte de semnalul de start.', ['Start greșit', 'E voie, a fost atent', 'Câștigă cursa'], 0, 'Se pleacă doar la semnal.'),
      S('Câte stiluri de înot sunt la concursuri?', ['Patru: liber, spate, bras și fluture', 'Două', 'Zece'], 0, 'Stilurile sunt liber, spate, bras și fluture.'),
    ],
  },
  {
    id: 'oina', nume: 'Oină', ic: '🏏', culoare: '#b45309',
    intro: 'Oina este un sport tradițional românesc, jucat cu o minge și o bâtă. Se joacă de foarte mult timp în satele și orașele noastre.',
    reguli: [
      R('👥', 'Se joacă între două echipe a câte unsprezece jucători.'),
      R('🏏', 'O echipă este „la bătaie”: jucătorii ei lovesc mingea cu bâta. Cealaltă echipă este „la prindere”: jucătorii ei sunt răspândiți pe teren și încearcă să prindă mingea.'),
      R('🏃', 'După ce mingea e lovită, jucătorii echipei de la bătaie aleargă prin teren până la capătul lui și înapoi.'),
      R('🎯', 'Jucătorii de la prindere încearcă să-i atingă pe alergători cu mingea, aruncând-o ușor.'),
      R('🔄', 'Echipele schimbă rolurile: cea de la prindere ajunge la bătaie, iar cea de la bătaie trece la prindere.'),
    ],
    situatii: [
      S('Câți jucători are o echipă de oină?', ['Unsprezece', 'Cinci', 'Șase'], 0, 'O echipă de oină are unsprezece jucători.'),
      S('Echipa ai cărei jucători lovesc mingea cu bâta este…', ['la bătaie', 'la prindere', 'la poartă'], 0, 'Echipa care lovește mingea este „la bătaie”.'),
      S('Echipa răspândită pe teren, care încearcă să prindă mingea, este…', ['la prindere', 'la bătaie', 'la margine'], 0, 'Echipa de pe teren este „la prindere”.'),
      S('Cu ce se lovește mingea la oină?', ['Cu bâta', 'Cu piciorul', 'Cu paleta'], 0, 'La oină, mingea se lovește cu bâta.'),
      S('Din ce țară vine oina?', ['Din România', 'Din Japonia', 'Din Brazilia'], 0, 'Oina este un sport tradițional românesc.'),
      S('Mingea a fost lovită cu bâta. Ce fac jucătorii echipei de la bătaie?', ['Aleargă prin teren până la capăt și înapoi', 'Stau pe loc', 'Ies de pe teren'], 0, 'După lovitură, jucătorii de la bătaie aleargă până la capătul terenului și înapoi.'),
      S('Ce încearcă jucătorii de la prindere când un adversar aleargă prin teren?', ['Să-l atingă cu mingea', 'Să-i ia bâta', 'Să fluiere'], 0, 'Jucătorii de la prindere încearcă să-i atingă pe alergători cu mingea.'),
    ],
  },
];

module.exports = { SPORTURI };
