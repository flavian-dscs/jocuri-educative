# Sarcini deschise (în afara listei de lecții)

Lista lecțiilor din programă e în `curriculum/STADIU.md`. Aici notăm restul lucrurilor de făcut.

## 🙋 Lista lui Flavian: ce are de făcut și de cerut (notat pe 25.12.2026)
- [ ] Flavian o să ceară o listă cu tot ce are el de făcut sau de cerut altora („o să îți cer o listă cu ce am eu de făcut / de
  cerut”). Când o cere, o adunăm din toate punctele „Flavian…”, „de făcut” și „arătat unui director / unei învățătoare” din
  acest fișier, grupată pe: de trimis, de verificat, de arătat cuiva, de hotărât, de făcut pe 11 ianuarie. Prima listă dată pe 26.12.2026; se reface la fiecare cerere.
- [ ] **De făcut de Flavian (26.12.2026): modelul pentru raportul zilei.** Acum propunerile („✨ Scrie propunerea”,
  „✨ Dezvoltă”) le scrie Opus 5.6 (aprox. 2 cenți pe raport, ~50 de cenți pe zi pentru o clasă de 25; estimare, nu măsurată).
  Dacă vrei Haiku, mai ieftin (de vreo 40 de ori), dar cu un text mai simplu: pe Render → Environment, adaugi variabila
  `RAPORT_ZILNIC_MODEL` = `claude-haiku-5-5` și salvezi (serverul repornește singur). Fără schimbări în cod; ca să revii,
  ștergi variabila. Verificare: în școala demo, „📝 Raportul zilei” → un elev → „✨ Scrie propunerea”.
- [x] Decizia pentru modulul 5 (Flavian, 25.12): rămâne cum e. La evaluarea finală se raportează calificativele propuse,
  cu numărul celor neconfirmate, până confirmă învățătorul; comparația cu începutul anului vine după evaluarea inițială (3b).

## 🗳️ Decizii Flavian (01.01.2027, răspunsuri la întrebările de după v149)
1. Sunetele lupului și ale albinei din Muzeu: **da, mai tare**.
2. Vocile textelor noi: **cum am propus** — acum doar frazele fixe ale lui Kooli (ghicitori, Cercetaș, jocurile de masă, integrame), restul (întrebări, fișe, povești 5–6 ani) după resetarea creditelor din 30.01.
   - ✅ 01.01.2027: toate cele 332 de fraze fixe noi sunt înregistrate (vocea lui Kooli, 3 runde + 7 una câte una, ~12.200 credite; „steluța ⭐?” refăcută fără „ce număr”). Rămân ~3.900 credite până la 30.01, pentru corecturi.
3. **Bipo este fată.** Stilul 2D al serialului rămâne de ales.
4. Propunerile pentru portalul grădiniței: **da la toate** („✉️ Către educatoare” mai sus, grupele mică → mijlocie → mare, „N cereri noi” deschide fila Cereri, formule fără genitiv, confirmare la „Am terminat” și „✕”, comprimarea fișierelor pe server).
   ✅ (val4a, după v149) Toate făcute; comprimarea nu mai era nevoie: Render (prin Cloudflare) trimite deja JS/CSS comprimate (verificat pe 31.12: `content-encoding: br` la `portal.js`), deci nu am pus a doua comprimare în Express. Portalul nu are încărcări de poze.
5. Pozele grupei și albumul: **pe serverul nostru din UE**, păstrate un an.
6. Observațiile și fișele copiilor: **se șterg doar după ce familiei (și grădiniței) li s-a spus să-și salveze arhiva** (după sfârșitul anului școlar următor plecării).
7. Tura de preluare de la școli: de explicat din nou (întrebarea n-a fost clară).
8. Codul centrului, 10 credite = o lună gratuită: **nu încă** (nu se confirmă acum).
9. Cererile vechi de înscriere: **se șterg după 6 luni**.
   ✅ (val4a, după v149) Și cele rămase deschise (nouă, contactată, pe lista de așteptare) se șterg la 6 luni de la trimitere (cele închise, ca până acum, la 6 luni de la închidere); cu o lună înainte cererea arată ziua; scris pe pagină, pe formular și în confidențialitate. Plus emailurile (centrul și familia).
10. **Chitanța tipărită** la plăți: da.
   ✅ (val4a, după v149) „🧾 Chitanță” lângă fiecare plată (grădinița privată și after-school): seria și numerele centrului, suma în cifre și în litere, două exemplare pe A4. De verificat de Flavian (cu un contabil): dacă centrele pot folosi chitanțe tipărite din aplicație fără casă de marcat.
11. Trecerea de la /mici la școlari: **la 6 ani copilul trece singur**, cu tot ce are, fără să-l adauge părintele din nou.
    ✅ Făcut (nepublicat, 01.01.2027): `server/trecere-cp.js`, `public/js/trecere-cp.mjs`, `test/trecere-cp.test.js`; manual
    `familie-mici-clasa-pregatitoare` și `familie-de-la-mici`. Pe 15 septembrie copilul de 6 ani trece singur (la prima intrare
    în cont), același profil; din 1 iunie, propunerea „🎒 … începe clasa pregătitoare” (trece acum / „🧸 Mai rămâne la cei mici un an”).
    Decizii luate: fără data nașterii, anul se socotește din ziua în care copilul a ajuns la 6 ani în aplicație (până pe 15
    septembrie: CP atunci; după: anul următor); amânarea sare un an; după trecere, cât e la CP, „↩️ Mai rămâne la cei mici”;
    minutele pe zi trec în limita școlarului (5 → 10, minimul de acolo; o limită pusă deja rămâne); joaca liberă și povestea de
    noapte de la cei mici nu se mută (la școlari au setările lor).

## 🗳️ Decizii Flavian (02.01.2027, după v151)
1. **Cercetaș: la început copilul vede doar nivelurile de sub el și pe al lui, dar etichetate, ca să știe ce deschide.**
   ✅ Butoanele nivelurilor au eticheta „⭐ clasa ta” (la tablă „⭐ clasa voastră”, la /mici „⭐ vârsta ta”) și „mai ușor” la cele de dinainte;
   sub ele, „Temele pentru clasa a III-a · ⭐ clasa ta”. Nivelurile mai mari nu apar (`public/js/cercetas/ui.mjs`, `niveluriBtn`). „La început”:
   dacă Flavian vrea mai târziu și nivelurile mai mari (de exemplu deschise după insignele clasei lui), e o decizie nouă.
2. **Reprezentantul legal: Flavian Popescu** (administrator). ✅ În `docs/contract-scoli/date-furnizor.json` (contractul și anexele) și în
   declarația privind protecția datelor din dosarul de achiziție (textul și căsuța de semnătură).
3. **Prețul licenței: încă nestabilit.** Oferta din dosarul de achiziție rămâne cu câmpul gol până îl pune administratorul la pachetul „O clasă”.
4. **„O clasă” = un profesor și cel mult 30 de elevi** (înlocuiește „2 profesori” și „un învățător + 25 de elevi” din decizia 7 de după v150).
   ✅ Pachetul din `server/licente.js` (și pachetul deja salvat, la pornire; licențele deja acordate rămân cum sunt), Anexa 1, catalogul SEAP,
   formularul „Date de completat” și dosarul de achiziție.

## 🗳️ Decizii Flavian (01.01.2027, după v150)
1. **Reînscrierea pentru anul următor: da, o pornește centrul** (grădinița, after-school-ul), cu termenul ales de centru.
   ✅ (val5b, după v150, nepublicat) „🔁 Reînscrieri 2027–2028” în portal (grădinița de stat și privată, after-school): `server/reinscrieri.js`,
   `public/js/centru/reinscrieri.js` (încărcat la nevoie), `test/reinscrieri.test.js`; manual `gradinita-reinscrieri`, `gradinita-reinscriere-familie`,
   `after-school-reinscrieri`, `after-school-reinscriere-familie`; confidențialitatea (tabelul datelor și păstrarea). Directorul sau secretariatul
   (administratorul sau recepția) alege termenul, mesajul și grupele și apasă „📨 Trimite familiilor”; familia răspunde pe pagina copilului
   („✅ Da, rămâne” / „👋 Nu, pleacă la sfârșitul anului”, cu notiță), până la termen; tabelul pe grupe, amintirea, tipar/Excel, locurile eliberate.
   Decizii luate: o campanie pe centru și pe an școlar; termenul cel târziu pe 31 august; vestea pleacă prin notificările existente ale familiei
   (felul nou „🔁 Reînscrierea pentru anul următor”, cu lista de pe pagină, telefonul și rezumatul de seară pe email, deci cu opririle de acolo),
   nu un email separat; amintirea doar celor fără răspuns, cel mult una pe zi, iar la un termen nou anunțăm tot doar familiile fără răspuns;
   centrul poate nota răspunsul spus la telefon („✏️ Notează”, și după termen); la grădiniță grupa mare e nebifată la pornire (merg la școală);
   educatoarele și contabilitatea nu văd tabelul, doar eticheta „👋 Pleacă la sfârșitul anului (reînscriere)” la „👧 Copiii”. „🗓️ Anul grupei” din
   portal e planul celor 36 de săptămâni (nu există o trecere a grupelor în anul următor), așa că legătura e la „👧 Copiii” și în tabel:
   „🗑️ A plecat din grădiniță” merge pe drumul de acum (arhiva de la „📦 Copiii plecați”); nimic nu se șterge singur. Cererea de reînscriere
   de tipărit doar la grădinița de stat, cu numele copilului, grupa, programul și anii (fără CNP, fără adresă; restul de mână). Păstrarea:
   campania și răspunsurile se șterg la 6 luni după termen. De văzut de Flavian: textul cererii de tipărit (e o formă simplă, nu cererea-tip
   din metodologie) și dacă vrea o trecere a grupelor în anul următor (mică → mijlocie → mare).
2. **Discul serverului: îl mărim, dar nu acum.** Până atunci rămâne limita albumului de 200 MB pe centru; pozele nu intră încă în copiile de siguranță.
3. **Pagina de confidențialitate** (album, păstrarea datelor): o citește un jurist (de făcut de Flavian).
4. **Tura de preluare: „nu era la școală” trimite notificare familiei**: „Copilul nu a fost la școală azi”.
   ✅ (val5a, după v150) La bifă, familia primește imediat „🚶 {Prenume} nu a fost la școală azi” (ora, școala, numele și telefonul
   centrului): pe pagina copilului, pe telefon și, cui primește veștile pe email, un email pe loc (nu doar seara; cu „Nu mai primesc
   emailuri”). O dată pe zi pe copil; „↩︎ L-am găsit, anulează” (sau „✓ L-am luat” peste „nu era”) trimite corectura „✓ Am greșit: …
   a fost la școală”, tot o dată. Animatorul vede „✉️ Familia a fost anunțată (pe telefon / pe email / pe pagina copilului)”, iar
   telefoanele rămân. Felul nou „🚶 Nu a fost la școală (tura de preluare)” la „⚙️ Ce notificări primiți” (implicit pornit; se
   poate opri ca celelalte). Cod: `NF.lipsaScoala`, `lipsaCorectata`, `turaStare`, `emailAcum` în `server/notificari-familii.js`;
   test `test/after-school-tura-familie.test.js`. Decizii: o bifă pusă din nou după corectură nu mai trimite nimic (ecranul spune că
   familia are și corectura și îndeamnă la telefon); familia care a oprit felul acesta nu primește nici corectura; demo-ul pune vestea
   doar pe pagină (fără telefon, fără email).
5. **Barza și zimbrul din Muzeu: da, mai tare** (ca lupul și albina).
6. **PRIMII „Documente generate”: da, se deschide pentru școli.**
   ✅ (val5a, după v150) Nu era nimic blocat în cod pentru școlile reale (fila și cererile mergeau), doar textele: fila școlii se
   numește acum „📄 Documente pregătite” (în 🎯 PRIMII și în 📁 Documentele proiectului), Kooli nu mai spune „generarea cu AI nu e
   pornită pentru școli”, iar „Despre finanțare” nu mai pomenește inteligența artificială. La administratori („🎯 Cereri PRIMII”)
   rămâne „🤖 Generează cu AI”. Costul: **gratuit deocamdată** (nu s-a hotărât un preț pe cerere; de hotărât de Flavian, dacă e cazul).
7. **Licența pentru școli: o clasă = un învățător + 25 de elevi** (confirmat).
8. **Statisticile: copilul nu se numără separat** (confirmat).
9. **SEO și cele 10 clipuri până pe 10 ianuarie: da.**
10. **Analiza pieței: „propune tu”.** Propunerea (01.01.2027): 1. dosarul de achiziție pentru școli și primării (îl folosim din 11 ianuarie, la marketing);
    2. registrul incidentelor, accidentelor și medicamentelor (grădiniță, after-school); 3. profilul de sprijin al elevului și „Fără grabă” în jocuri;
    apoi caietul de vacanță (înainte de vară) și panoul primăriei. Plata online ⚖️ și studiul de eficacitate mai târziu.
    ✅ 2. registrul incidentelor și al medicamentelor: gata, nepublicat (val5d; mai jos, la analiza pieței, punctul 4).
   ✅ (val5e, după v150) **1. C-N1 📦 Dosarul de achiziție**: `server/dosar-achizitie.js` (pagina de tipărit A4 + arhiva .zip cu câte
   un .docx pe model și `dosar-complet.html`, prin `server/office.js`, fără dependențe noi), `test/dosar-achizitie.test.js`. Școala: referatul
   de necesitate, justificarea utilității (programa CP–IV, EN II/IV, evaluarea, ÎR și literația, PRIMII), specificațiile tehnice,
   declarația GDPR (model) cu rezumatul DPIA, oferta de preț (model), „Cum se plătește”; primăria (grădinițele de stat): în plus adresa
   grădiniței către primărie și referatul primăriei. În cont (directorul în „🔑 Licența școlii”; directorul și contabilitatea în Panoul
   biroului, și la grădinița de stat; în portalul grădiniței pe prima pagină, modul încărcat la nevoie `public/js/centru/dosar-achizitie.js`),
   completat cu denumirea, CIF, SIIIR, județul, localitatea, clasele/elevii/profesorii (grupele/copiii/educatoarele, fără nume) și licența;
   public pe „Despre” (`/dosar-achizitie`, `?pentru=primarie`, `.zip`), fără date. Manual: `scoala-dosar-achizitie`, `birou-pagina`,
   `gradinita-dosar-achizitie`.
   Decizii: **prețul nu există în repo** (`date-furnizor.json` are `pret_*` goale, pachetele din `licente.js` au `pret` NULL): în ofertă
   câmpul rămâne gol, „[de completat: …]”; dacă administratorul pune prețul la pachetul „O clasă” (Platformă → Licențe → Pachete), apare
   singur, cu valoarea pe numărul de clase. La grădiniță nu există pachet, deci fără preț. Rolurile: directorul și contabilitatea (nu
   secretariatul, nu profesorii); grădinița privată: refuzat (400), structura unei școli: fără card (o cumpără școala). Copia externă
   criptată apare în specificații doar dacă e pornită (`BACKUP_S3_*`); fotografiile albumului sunt scrise ca neincluse în copii (decizia 2).
   CPV propus 48190000-6 / 72268000-1 (din `docs/contract-scoli/14-intern-catalog-seap.md`), pragul de 270.120 lei (din
   `11-intern-legislatie-si-verificari.md`).
   - [ ] **De verificat de contabil:** pragul achiziției directe (270.120 lei fără TVA, Legea 98/2016 art. 7 alin. (5)) și dacă e nevoie de
     contract scris; achiziția din catalogul SICAP (HG 395/2016 art. 43); codurile CPV; articolul bugetar din titlul 20; cum trece suma
     la grădiniță (finanțarea de bază sau complementară de la primărie); plata în 30 de zile (Legea 72/2013); afirmația MEC despre plata
     abonamentelor din finanțarea de bază (sursa din analiză, Edupedu); eligibilitatea în PRIMII.
   - [ ] **De verificat de jurist:** declarația privind protecția datelor și rezumatul DPIA (modele); la grădiniță sunt și **alergiile
     (date despre sănătate, art. 9 GDPR)** și fotografiile: DPIA grădiniței trebuie să le cuprindă; Anexa 5 a contractului nu are încă
     raportul zilei (Anthropic), pe care Politica de confidențialitate îl are: de aliniat.
   - [ ] **De hotărât / de completat de Flavian:** prețurile (pachetul „O clasă” și grădinița); **contractul (Anexa 1), catalogul SEAP
     și pachetul din `licente.js` spun încă „O clasă” = 30 de elevi și 2 profesori, iar „Despre” spune „licență pe școală, pe numărul de
     elevi”**, față de decizia 7 (un învățător + 25 de elevi); înscrierea în SICAP (dosarul spune „dacă pachetul nu apare încă, scrieți-ne”);
     reprezentantul legal în declarație.

## 🏝️ Kooliland (Flavian, 02.01.2027: joc de logică ca în reclama văzută, cu Kooli în loc de pisică; nume ales: Kooliland)
- ✅ Gata (nepublicat): un joc original din familia „câte unul pe rând, coloană și zonă” (genul e liber; nimic luat din jocul din reclamă:
  fără pisici, pești, vieți, nume sau desene de acolo). Regulile: câte un Kooli pe fiecare rând, pe fiecare coloană și în fiecare zonă colorată;
  doi Kooli nu se ating, nici pe colț. Kooli apare cu poza lui (niciodată 🤖). Fișierele: `public/js/kooliland/` (`reguli.mjs` regulile,
  rezolvitorul pas cu pas și greutatea; `texte.mjs` zonele, lecțiile, ce spune Kooli; `tabla.mjs` tabla și partida; `lectii.mjs`; `acasa.mjs`;
  `clasa.mjs`; tablele în `date/k4…k8.json`), `public/js/views/kooliland.js`, `public/css/kooliland.css`, `scripts/kooliland-genereaza.mjs`,
  `server/scoala-jocuri.js` (jocul `kooliland`), abțibildurile în `server/album-copil.js`, `test/kooliland.test.js`.
- ✅ Insulele: 4 × 4 (5–6 ani și CP), 5 × 5 (clasa I), 6 × 6 (a II-a), 7 × 7 (a III-a), 8 × 8 (a IV-a), fiecare cu câte 30 de table ușoare,
  30 normale și 30 grele (90 pe mărime, 450 în total), făcute de `node scripts/kooliland-genereaza.mjs` cu sămânță fixă (aceleași la fiecare rulare).
  Fiecare tablă e verificată la generare și în test: zone dintr-o bucată, o singură soluție (numărată prin încercări), rezolvabilă doar cu judecată.
- ✅ Acasă, în 🎓 Școala jocurilor: lecțiile „📜 Cum se joacă?” (8 pași scurți, câte unul pe regulă, pe o insulă de 4 × 4, cu o mică sarcină
  la fiecare), apoi prima insulă: mărimea clasei, ușoară. Atingere ✕ → Kooli → gol, ținut apăsat = Kooli, butonul de mod (🔁 / ✕ / Kooli), ↶,
  Kooli roșu + regula încălcată spusă de Kooli, „💡 Ajutor cu Kooli” (pasul următor luminat și de ce), „✕ automat în jurul lui Kooli” (oprit la
  început, ținut minte pe telefon), partida neterminată se reia. Fără vieți, ceas sau clasament. Bănuții și insigna, rezolvarea verificată pe server.
- ✅ La școală: „🏝️ Kooliland” pe tablă (`/clasa/:id/kooliland`, în meniul clasei după Cercetaș): aceleași lecții și insule, căsuțe mari,
  „⛶ Ecran întreg”, ◀ ▶ între table, „✔ Fă pasul” după ajutor, „➡️ Următoarea insulă”. Fără bănuți, nimic trimis la server și nimic salvat despre elevi.
- ✅ Culorile se deosebesc și fără culori: fiecare zonă are și un model (buline, dungi, pătrățele, fără model, linii, gărduț, cerculețe, carouri),
  margini groase între zone și legenda de sub tablă; cu „Contrast” culorile și modelele sunt mai tari (verificat și în tonuri de gri).
- ✅ Tutorialul (`kooliland` în `public/js/tutoriale-date.mjs`, `docs/tutoriale-jocuri.md`), manualul (`familie-scoala-jocuri`, `clasa-kooliland`),
  colecția de voci `kooliland` din `scripts/voci-texte.mjs`.
- Decizii (ale agentului, de confirmat de Flavian):
  - Greutatea = cea mai grea judecată de care e nevoie: ușor = „ultimul loc liber” dintr-un rând, coloană sau zonă; normal = „zona stă toată pe
    un rând/o coloană” (și invers) sau „aici ar bloca un rând întreg”; greu = mai multe zone pe tot atâtea rânduri. La 4 × 4 nu există table care
    să ceară grupuri de zone (am numărat toate cele 5880 de table de 4 × 4 cu o singură soluție), așa că acolo „greu” = „ar bloca un rând întreg”.
  - Bănuți: 1 (4 × 4, 5 × 5), 2 (6 × 6, 7 × 7), 3 (8 × 8), +1 la greu, +1 dacă niciun Kooli n-a încălcat o regulă; în plafonul pe zi al Școlii
    jocurilor (6 jocuri plătite). Insigna: 🎓 lecțiile + o insulă, 🥈 10 insule, 🥇 5 insule grele. Abțibilduri: regulile, câte unul pe mărime,
    prima insulă grea, 10 insule.
  - Copilul vede insula clasei lui („⭐ clasa ta”) și pe cele de dinainte („mai ușor”), ca la Cercetaș; cele mai mari nu apar (serverul le refuză).
  - Serverul alege tabla (una nerezolvată încă de copil, la mărimea și greutatea alese), ca nimeni să nu poată trimite „rezolvarea” altei table.
  - „✔ Fă pasul” doar la tablă (acolo rezolvă clasa împreună); acasă copilul face singur pasul arătat.
- [ ] Vocea lui Kooli: 58 de propoziții fixe (lecțiile, regulile încălcate, ajutorul), colecția `kooliland`; până la înregistrare, textul e în bulă.
  La ajutor, bula e mai amănunțită (cu culoarea zonei și numărul rândului), iar vocea ar spune propoziția fixă. De hotărât de Flavian dacă și când se înregistrează.

## 🏕️ Cercetaș: siguranța în natură, pe vârste (Flavian, 31.12.2026: „Hai să facem o secțiune de CERCETAȘ, cum să supraviețuiești în natură, cu sfaturi și clipuri și idei adaptate vârstei, la fel ca la ghicitori. La fel ca la desene, cu imagini sugestive.”)
- ✅ Gata (nepublicat): `public/js/cercetas/` (nucleul `cercetas.mjs`, datele pe 8 niveluri în `date/`, piesele noi de desen `piese.mjs`, desenele `desene.mjs`, clipurile `clipuri.mjs`, Kooli `texte.mjs`, ecranele `ui.mjs`, `acasa.mjs`, `mici.mjs`, `tabla.mjs`, `parinte.mjs`), `server/cercetas.js`, `test/cercetas.test.js`. 38 de teme, 114 fișe (12–15 pe nivel: 3, 4, 5 ani, CP, I–IV), 139 de întrebări, 16 clipuri desenate (15–40 s), 8 idei „🌲 Cercetașul de weekend”.
- ✅ Acasă (6–10 ani): la jocuri, „🏕️ Cercetaș” (nivelul clasei și cel de dinainte); la /mici, căsuța 🏕️ (încărcată doar la deschidere, cu întrebări cu desene); în zona părintelui, cardul „🏕️ Cercetașul de weekend” cu „✓ Am făcut-o”; la școală, „🏕️ Cercetaș” pe tablă (`/clasa/:id/cercetas`). Manual: `familie-cercetas`, `clasa-cercetas`.
- ✅ Insigna temei (abțibild în album) la cel puțin 60% răspunsuri bune, notată pe server; abțibildurile `cercetas-1`, `cercetas-10`, `cercetas-weekend` și unul pe temă.
- Decizii: desenele sunt cele ale poveștilor ilustrate (aceleași personaje și decoruri), plus piese noi: marcajele turistice (bandă, cruce, triunghi, punct; roșu, albastru, galben, pe fond alb), căpușa, fluierul, bidonul, trusa, indicatorul, binoclul, crema de soare, Carul Mare; „departe:🐻” desenează ursul mic, spre orizont. Clipurile sunt cadre desenate cu camera care se mișcă și textul în bula lui Kooli (nu video, nu Teatrul lui Kooli). Nimic periculos nu face copilul singur: focul, cortul, apa din izvor (fiartă/filtrată) și scoaterea căpușei sunt „treaba adultului”; nu se pomenesc deloc cuțitul, bricheta sau chibriturile (verificat în test). Bănuți: doar școlarii, 3 la prima insignă a temei pe un nivel, cel mult 4 insigne plătite pe zi (plafonul e al Cercetașului, ca la Experimente); cei mici: insignă și abțibild, fără bănuți, plus jurnalul zilei. Fără cronometru, fără clasament.
- ✅ /mici: pachetul de pornire era la limită; `tineApasat` s-a mutat din `mici/noapte.js` în `mici/tine-apasat.mjs`, iar povestea de noapte se încarcă doar seara (pornirea: ~146 KB din 150).
- [ ] Vocea lui Kooli: 937 de propoziții (14 fixe + fișe, clipuri, întrebări), colecția `cercetas` din `scripts/voci-texte.mjs`; până la înregistrare, textul e în bulă. De hotărât de Flavian dacă și când se înregistrează (credite).
- [ ] De verificat de Flavian sau de un cercetaș/salvamontist: sfaturile despre urs, viperă, căpușe, marcaje și Salvamont (scrise după recomandările publice Salvamont și Romsilva).

## 🧩 Codez cu Kooli: codare prin blocuri (Flavian, 31.12.2026: „să învățăm copiii… codare prin blocuri… mașina să meargă la stânga, la dreapta, roboțelul să ridice mâna… de la grădiniță… până la clasa 4… cel puțin 50 de exerciții pe fiecare clasă”)
- ✅ Gata (nepublicat): `public/js/codare/` (motor, niveluri, texte, desen, ecran), `server/codare.js`, acasă „🧩 Codez cu Kooli”, la cei mici „🚗 Codăm” (de la 5 ani, doar grădinița), 312 exerciții (52 × 6 clase), lecție la fiecare capitol, Atelier liber, manual `familie-codare`, `test/codare.test.js`.
- Decizii: începem de la grădiniță (5–6 ani), cu blocuri doar imagini (cercetările ScratchJr: 5–7 ani, folosit de la grădiniță la clasa a II-a); în România nu există programă oficială pentru CP (Bebras e deschis CP–IV; robotica e modul opțional la Educație Digitală, clasa a IV-a). Codarea nu intră în „🎈 Joacă liberă” (e învățare). Bănuți: 1 pe exercițiu nou, cel mult 10 pe zi. Capitolul următor se deschide la 60% din cel de dinainte.
- ✅ Vocea lui Kooli pentru joc: toate cele 201 propoziții (colecția `codare` din `scripts/voci-texte.mjs`), înregistrate pe 31.12.2026 cu modelul nou și limba fixată pe română, 5.273 de credite (din rezervă) (cerut de Flavian: „Fa asta acum!”). Publicat în v148. Idei pentru mai târziu: abțibilduri pentru capitole, provocarea săptămânii, codare la școală (pe tabla clasei).

## 🤔 Ghicitori (Flavian, 31.12.2026: „Vreau să facem și o secțiune de Ghicitori de la 3 ani până la clasa a 4-a.”)
- ✅ Gata (nepublicat): 444 de ghicitori în 8 niveluri (3 ani 54, 4 ani 55, 5 ani 55, CP 54, I 55, a II-a 60, a III-a 55, a IV-a 56), fără repetări,
  23 populare și restul scrise pe temele programei; fiecare cu răspuns, 2–3 forme primite, indiciu și desen (la 3–5 ani și 3–4 desene de ales).
  `public/js/ghicitori/` (date, reguli, texte, ui, mici, acasa), `server/ghicitori.js`, `test/ghicitori.test.js`.
- ✅ Cei mici (3–6 ani): 🤔 în 🎪 Joacă, ghicitoarea în bula lui Kooli, desenul de atins, „Mai încearcă!”, răspunsul după a doua, abțibildurile rundei (`familie-mici-ghicitori`).
- ✅ Acasă 6–10 ani: cardul „🤔 Ghicitori”, nivelul clasei sau oricare, „🔘 Alege” (CP–I) / „⌨️ Scrie” cu Ă Â Î Ș Ț (II–IV), 💡 indiciu și prima literă,
  răspunsul după 2 încercări, progresul pe nivel, bănuții pe server, 6 abțibilduri în album (`familie-ghicitori`).
- ✅ Școala: „🤔 Ghicitori” la „Pe tablă”, o ghicitoare mare, indiciu, „👀 Arată răspunsul” cu desenul, ecran mare; fără date despre elevi, fără asistent (`clasa-ghicitori`).
- Decizii: plafonul de bănuți al ghicitorilor e al lor, 10 pe zi (1 pe ghicitoare dezlegată prima dată, fără să-i fi văzut răspunsul; indiciul nu scade nimic),
  ca la Codez cu Kooli; răspunsul se primește fără diacritice, fără litere mari, fără „e”/„este”/„un” în față, și cu o literă greșită la cuvintele de 7+ litere.
  La cei mici, ghicitorile stau în 🎪 Joacă (al optulea buton), nu într-o căsuță nouă: pornirea /mici e la limita ei (150 KB), iar jocul se încarcă abia la deschidere.
  16 ghicitori abstracte de la clasele a III-a și a IV-a (ex. substantivul, perimetrul) n-au desen: la ele apare doar cuvântul.
- De făcut (cu credite, după decizia lui Flavian): vocea lui Kooli pentru ghicitori: colecția `ghicitori` din `scripts/voci-texte.mjs`
  (28 de propoziții fixe; cu `--ghicitori`, 1.401 propoziții cu ghicitorile, indiciile și răspunsurile, ~43.800 de caractere ≈ 22.000 de credite).
  Până atunci ghicitoarea apare scrisă în bulă (la cei mici o citește părintele).

## 🎨 Poveștile ilustrate ca o carte (Flavian, 31.12.2026: „vreau să faci ca o carte de povești… fără emoticoane… refaci absolut toate poveștile”; mostra n01 aprobată: „mult mai bine”)
- Motorul: `public/js/ilustratii/` (README = stilul și contractul pieselor). Piese SVG pe grupe în `piese/`, decoruri în
  `decoruri-natura.mjs` și `decoruri-construite.mjs`, compunerea pagină cu pagină în `compune.mjs` (decorul și ora se aleg
  din emoji + text + fundalul poveștii, cu continuitate de la o pagină la alta; personajele primesc starea: ochi grei, somn în pat, zâmbet, mirare).
- Cititorii (acasă `povesti-familie.js`, tabla `views/povesti.js`) le încarcă la nevoie; scena veche rămâne rezervă.
- Ecran culcat: carte deschisă (desen stânga, text dreapta); ținut drept: desen sus, text jos. Textul nu acoperă desenul.
- Flavian (31.12): „Deci modifică toate ilustrațiile de la povești” → și poveștile adevărate (piese `adevarate-1/2.mjs`,
  decoruri `decoruri-adevarate.mjs`: deal, râu, deltă, deșert, atelier, cetate; `adevarate/scene.js` rămâne doar rezervă) și
  ale celor mici (`mici/carti.js`, `mici/noapte.js`). Clădirile de cult se desenează ca arhitectură, ostașii fără arme ridicate.
- Testul `test/ilustratii.test.js` (cu `ILUSTRATII_RAPORT=1`) arată emoji-urile încă fără desen; rămân doar semne rare.
- ✅ Flavian (31.12): „Refă toate desenele inclusiv Citim împreună cât și Cartonașele” → pictograme desenate
  (`ilustratii/pictograma.mjs` + `pictograme-corp.mjs`, `pictograme-semne.mjs`, piese noi `obiecte-3.mjs`, `locuri-2.mjs`) în
  „Citim împreună” (răspunsuri, liste, pași, titluri), scene desenate între paragrafele poveștilor și cartonașe desenate
  (scenă + propoziție); la grădiniță, „🎲 Jocul grupei” și cartonașele din „📖 Poveștile săptămânii”.

## 🌐 Limbi, jocuri, reclame (Flavian, 30.12.2026)
- [ ] **🧪 Experimentele lui Labo** (cerut de Flavian, 30.12): secțiune nouă în toate produsele (acasă 3–6 și 6–10,
  grădiniță, after-school, școală). Labo îi spune copilului ce să pună, copilul face experimentul digital, cu animație,
  întâi ghicește ce se va întâmpla, apoi află de ce. Plus fișe „Facem împreună acasă” pentru părinte. Numai lucruri din casă,
  pe vârste (3–4, 4–5, 5–6, CP–IV), legate de programă.
  Decizie de siguranță: electroliza (apă cu sare și baterie) rămâne **doar digitală** (clasele III–IV); acasă ar degaja clor
  și cere baterii și fire. Fără foc, fără curent din priză, fără produse de curățenie; la 3–6 ani fără sticlă, cu atenție la
  piesele mici. Labo vorbește deocamdată în baloane (fără credite de voce); replicile se strâng pentru înregistrare.
- [ ] Platforma în mai multe limbi: faza 1 **română, engleză, franceză, maghiară** (maghiara foarte importantă); apoi spaniolă,
  italiană, germană. „Le vreau traduse orice.” Fără credite de voce pentru limbi deocamdată. În lucru: traducătorul interfeței
  (agent, ramura `limbi`), apoi traducerea pe loturi; faza 2: conținutul (lecții, întrebări, povești, manualul).
  Flavian (30.12): „toată traducerea platformelor în limbile astea”: toate produsele (școală, grădiniță, after-school, familie,
  3–6), interfața și conținutul aplicației.
- [ ] Hotărât de Flavian (30.12): **da, și traducerea automată a textelor scrise de oameni** (anunțuri, raportul de seară,
  raportul zilei, mesaje) în limba familiei, cu „tradus automat” și „vezi originalul”; traducerea se face o singură dată pe
  text și limbă și se păstrează. De făcut după ce intră baza de limbi (ramura `limbi`: limba contului).
- [ ] Hotărât de Flavian (30.12): **conținutul începe cu maghiara, pentru școlile cu predare în maghiară** (aceeași programă):
  lecțiile, întrebările din jocuri, poveștile; școala alege limba de predare. După interfață, pe loturi, de la CP în sus.
- [ ] Tutorial la fiecare joc: ce ai de făcut, cum te miști, ce înveți, de ce; ținta curentă în orașul din cuburi; mesajul audio
  al lui Kooli după ce vin creditele de voce (în lucru, ramura `tutoriale`).
- [x] ❓ Tutorial la fiecare joc (54 de jocuri) și bannerul „🎯 Acum / 💡 De ce” cu busolă în Orașul sKOOLplay (v141).
- [x] Vocea lui Kooli pentru prezentările jocurilor: toate cele 156 de propoziții înregistrate (30.12, contul nou, MCP).
- Decizie Flavian (30.12.2026): contul nou ElevenLabs (6.000.945 credite) se folosește întâi pentru copiii care nu știu să citească.
  Ordinea: 1) prezentările jocurilor (156), 2) cei mici 3–6 ani faza 1 (`docs/gradinita/voce-faza-1.md`), 3) întrebările din
  jocuri la CP (ușor → normal → greu), 4) întrebările de rezervă, 5) „Adevărat sau nu?” + întrebările rămase la clasa I,
  6) toate întrebările din jocuri la clasa I; apoi Muzeul, clasa a II-a, iar ~1M rezervă (poveștile 3–4 ani, Ținutul, Labo, serialul).
  Doar prin MCP (contul nou); cheia din mediu e a altui cont și nu se folosește fără acordul lui Flavian. În lucru din 30.12.
  **Limita (Flavian, 30.12): ne oprim la 5.500.000 de credite folosite**; restul de ~500.000 rămân rezervă, hotărâm apoi ce facem cu ele.
  Înainte de fiecare grup de loturi se verifică `character_count` din contul ElevenLabs; peste 5.450.000 nu se mai pornește nimic.
- [x] Țară, țară, vrem ostași: varianta școlii (index.html compilat) are acum butonul „❓ Cum se joacă” sus, pe ecranul de pregătire (30.12).
- [x] 🎈 Joacă liberă controlată de părinte, după lecțiile de azi (faza 1, v141). Decizii: minutele intră și în limita pe
  zi (contul gratuit nu ocolește cele 10 minute); jocurile nebifate nu apar cât e pornită; odată deschisă, ține toată ziua.
- [x] Joacă liberă (30.12): poarta și pe server, la intrarea în cele 9 jocuri (nebifat, închis sau minute terminate: 403/429);
  la 3–6 ani, a treia alegere „După drumul zilei” (căsuțele încuiate cu 🔒 până la ▶ drumul zilei; fără minute separate).
- [ ] Joacă liberă, rămas: jocurile mari noi (faza 2), când apar.
- [x] Cercetare: jocuri complexe 3–11 ani, motorul „Scânteia”, serialul animat (`docs/analiza-piata/jocuri-complexe.md`,
  `docs/desene-animate.md`). De hotărât de Flavian: ce construim întâi (propunerea: Ținutul Meșterilor, apoi Căsuțele din
  Poieniță); vocea lui Kooli în serial; copiii serialului; Bipo fată sau băiat; seria de zile din bara de sus; publicarea în
  Laborator de către copii.
- [ ] Hotărât de Flavian (30.12): „așa facem”: întâi motorul „Scânteia” + 🏝️ Ținutul Meșterilor (o insulă, 5–7 săptămâni), apoi
  🏡 Căsuțele din Poieniță. Etapa 1 în lucru (ramura `tinut`): motorul în `public/js/motor/`, insula „Câmpia”, ascuns pe live
  după comutatorul `TINUTUL` până spune Flavian.
- [x] Hotărât de Flavian (30.12): seria de zile a copilului rămâne în bara de sus (o lăsăm așa, fără mesaje de presiune
  sau pierderi); copiii pot publica și ei în 🧪 Laborator (cu regulile de siguranță din plan: nume din liste, fără text liber,
  doar prietenii aprobați văd, buton „🚩 raportează”).
- [ ] Hotărât de Flavian (30.12): „așa facem”: serialul „Kooli și prietenii din Orașul Isteț” cu playerul nostru, 🎭 Teatrul lui
  Kooli (păpuși în straturi, 7 forme ale gurii, doar vorbitorul mișcă gura). În lucru (ramura `teatru`): playerul + cele 2
  episoade, cu subtitrări și buzele după text până vin vocile; ascuns pe live după comutatorul `DESENE`.
- [x] ✅ Scrise pe 30.12 (`docs/reclame/01…05` + `docs/reclame/nano-banana/`), bifate pe 31.12. 5 reclame regizate pentru Nano Banana (părinți grădiniță, părinți școlari, educatoare și directori de grădiniță,
  after-school, școală), după `docs/reclame/00-biblia-regizorului.md`: doar Kooli vorbește în cadru, 16:9 cu zona 9:16, totul
  animat 3D; la final siglele, „Fără reclame, fără străini”, „45 de zile gratuit” doar la școli.

## ✏️ Profilul copilului acasă, ziua de naștere, clasa următoare (Flavian, 30.12.2026)
- [x] Bug: „am pus un nume greșit, nu mai pot să modific numele copilului de la părinte”. Cauza: la copiii de 3–6 ani nu exista
  nicio editare a prenumelui (în zona părintelui doar 🧸 Deschide și ⚙️ Setări; în `/mici` doar vârsta), iar la școlari
  „✏️ Profilul” era ultimul din ~15 butoane și deschidea formularul jos, sub rapoartele after-school. Acum: **✏️ Modifică**
  primul buton la fiecare copil (și la cei mici) → pagina copilului (prenume, fată/băiat, clasa sau vârsta, ziua de naștere,
  scoaterea din cont); în `/mici` → ⚙️ Setări, „✏️ Prenumele și ziua de naștere”. La copilul legat de școală, pagina spune
  că prenumele și clasa le schimbă învățătorul (intenționat).
- [x] 🎂 Ziua de naștere, opțională, **fără an** (`students.zi_nastere` = 'LL-ZZ'): „ca să-i facem o bucurie”. În ziua aceea,
  baloane + confetti + „La mulți ani, …!”; Kooli spune „La mulți ani!” (propoziția era deja înregistrată, vocea M).
- [ ] Vocea: „La mulți ani, <prenume>!” cu prenumele copilului (ca salutul pe nume, `server/kooli.js` FELURI) se poate adăuga
  după credite; acum Kooli spune doar „La mulți ani!” (înregistrată), prenumele e scris.
- [x] 🎒 O dată pe an, **de la 1 septembrie** (începe școala), până răspunde părintele: „A trecut … în clasa următoare?”; la
  3–6 ani „A trecut … la grupa următoare? Are acum … ani?”. „✅ Da” crește cu unu, „Nu acum” = nu mai întrebăm anul acela;
  nimic automat; doar copiii făcuți acasă. Decizie Flavian (30.12): fără varianta legată de ziua de naștere.
- [x] ✅ La 6 ani (cei mici) → clasa pregătitoare (hotărât de Flavian pe 01.01.2027: copilul trece singur): pe 15 septembrie
  trece în aplicația școlarilor cu tot ce are (bănuți, album, „Gata pentru CP”, povești, construcții, ora de culcare, minutele);
  propunere din 1 iunie, „trece acum” sau amânare un an; vezi deciziile de sus, punctul 11.

## 🔧 Piese de construit (Flavian, 29.12.2026: „Putem să adăugăm și lego în platformă, pe niveluri de vârstă de la grădiniță la clasa a 4-a”)
- Decizii (întrebarea din chat): **ambele forme**, fișe pentru piese adevărate (de orice marcă) **și** atelier 3D pe ecran cu planuri pas cu pas; **în toate produsele**: grădiniță, after-school, școală la clasă, acasă (și cei mici, 3–6 ani).
- Numele: „🔧 Piese de construit” (fără numele sau sigla unei mărci: nu avem dreptul să le folosim).
- ✅ Făcute în v140 (nepublicată): 8 niveluri × 12 fișe (`public/js/piese/fise/`), atelierul 3D (`public/js/piese/atelier.mjs`), fișa de tipărit, pagina adultului (grădiniță/after-school/școală), ecranul copilului acasă cu bănuți (3 pe fișă, max 4/zi, `server/piese.js`), cei mici în „Construim”, clubul after-school „🔧 Atelierul de construit” (8 ședințe). Test: `test/piese.test.js`. Manual: familie-piese, gradinita-piese, after-school-piese, clasa-piese.
- De văzut mai târziu: voce înregistrată pentru Kooli la cei mici (pașii), când avem credite; mai multe fișe pe nivel, dacă le folosesc copiii.
- De verificat de un învățător: legăturile fișelor cu programa (scrise de noi, necomparate cu documentele oficiale), mai ales unghiul drept (a III-a, elicopterul), planul înclinat (a II-a, rampa) și pârghia (a IV-a, balansoarul).

## 🧪 Testarea v139 buton cu buton + analiza pieței (29.12.2026)
- [x] **Publicată pe live în v140 (30.12.2026)**, cu „🔧 Piese de construit”.
- [x] Zece testeri (A tabla, B clasa, C conducerea, D familie părinte, E familie copil, F acasă 3–6, G grădinița de stat,
  H grădinița privată, I after-school, J paginile publice și platforma). Rapoartele, în afara repo-ului; reparațiile în v140.
- [x] H, grădinița privată: 19 probleme (0 blocante, 2 majore), toate cele 17 calcule de bani corecte. Reparate în v140 (vezi
  „Ce e nou”, v140). Plata în plus se scade singură din luna următoare (hotărârea lui Flavian, 30.12.2026; v141), și la
  after-school și la stat, după reducerea în procente; restul trece mai departe. Registru pe copil, ca nimic să nu se scadă de
  două ori; ce s-a scăzut se păstrează la închiderea lunii (`test/plata-in-plus.test.js`). Secretariatul poate trece zilele libere (de ele țin porțiile): rămâne, scris în manual.
- [x] D, familie părinte (18, 2 majore), F acasă 3–6 (17, 3 majore), G grădinița de stat (18, 1 blocantă), I after-school
  (20, 1 blocantă), J publice/platforma (22, 1 blocantă), B clasa (16, 1 blocantă), C conducerea (9, 1 majoră): majorele și
  blocantele reparate în v140, afară de cele de mai jos. Detaliile, în „Ce e nou”, v140.
- [ ] Rămase deschise după testare: setările greșite trimise direct se ignoră (hotărâre veche, cu teste); manualul grădiniței
  și al after-school-ului fără căutare, „Ce e nou” și Kooli în portal (J04); paginile `/gradinita` și `/after-school` fără
  versiune și service worker (J07) ✅ (val1b, după v148: căutarea, „🆕 Ce e nou” doar citit din `noutati-date.mjs` și Kooli cu
  manualul produsului, în `public/js/centru/ajutor.js`; versiunea jos și lucrul fără internet: `fara-internet.js` înregistrează
  `/sw.js` și încălzește fișierele portalului o dată pe versiune, iar `centru/api.js` ține ultimele răspunsuri în `je-api-v1`.
  Decizii mele: lista ESENTIALE din `sw.js` rămâne neatinsă (testul de separare nu lasă fișiere de centru acolo); Kooli,
  `asistent.js`, se încarcă la nevoie, după pornirea portalului, nu la prima încărcare); „❔ Cum fac?” arată și articolele altor roluri; profesorul vede biroul gol la adresa scrisă
  de mână (C-22, C-23); textele „🤖 Documente generate” la PRIMII (C-24, hotărâre deschisă); textele de gen „lui Mara” (FM-12); țintele de atingere mici pe telefon.
  - ✅ (val1a, 31.12) „❔ Cum fac?”: doar articolele rolului (C-28) și, pe paginile clasei, ale clasei (B-16: câmpul `clase` la articolele
    de calificative și EN). Profesorul pe `/scoala/…/birou` vede doar Pontajul, Plata cu ora și Clasele mele (C-22, articol `birou-profesor`);
    Documentele proiectului și Raportul ÎR refuzate de server → pagina „🔒” (C-23, C-26). „lui Mara” → `alCui` (Marei / lui Andrei) în
    aplicația celor mici (FM-12) și în aplicația de acasă; la școală, textele cu nume reformulate fără genitiv. Țintele de deget: 44 px pe
    ecranele tactile (butoanele mici și săgețile, FB/B/S/I, căsuțele CP, elevii din Unelte, culorile, filele, listele; regulile la sfârșitul
    `app.css`). Rămân: J04, J07, C-24 (hotărâre), bifele cu etichetă au ~30 px (bifa însăși 24 px).
- [x] A, școala la tablă (15: 1 blocantă de hotărât, 1 majoră, 7 minore, 6 cosmetice): A-02 (golul lipit de cuvânt), A-03,
  A-04, A-05, A-06, A-10, A-11 și presetările cronometrului (A-09) reparate în v140.
- [ ] Rămase deschise din A: la CP, Dezvoltare personală, „Adevărat sau nu?” arată mare un răspuns greșit („îl lovesc”, A-07);
  „Scriem”, litera i are exemplul „Arici” (trebuie un cuvânt nou cu voce înregistrată, A-08); opririle hărții Expediției au
  11 px pe telefon (A-09); titlul dublu la Provocarea zilei, enunțul de la coșuri, ordinea formatelor diferită între pagina jocului
  și lobby, propunerea de amestec vinerea în vacanță (cosmetice). Netestate de A: 768×1024, profesorul de materie, dirigintele.
  - ✅ (val1a, 31.12) A-07: o purtare urâtă („îl lovesc”, „arunc lucruri”) nu mai e răspunsul propus; întrebările de purtare cu variante
    urâte nu devin „Adevărat sau nu?” (test pe toată banca). A-09: opririle Expediției mai mari pe telefon și atinse cu degetul pe o rază de
    26 px (cea mai apropiată). A-12: un singur titlu la Provocarea zilei și la secțiunile clasei (Teme, Fișe, Bilet, Recapitulare, Harta,
    Diplome). A-13: „Pune fiecare piesă în coșul potrivit: X sau Y?”. A-14: aceeași ordine (Amestecate întâi). A-15: în vacanță și zilele
    libere, fără propunerea/îndemnul de vineri. Verificat cu Playwright: profesoara de engleză și învățătoarea-dirigintă (clasa I) din
    școala demo, la 390×844 și 768×1024: fără erori JS; reparat „null” scris pe pagina EN la clasele fără EN.
    A-08 (litera i, „Arici”) rămâne: trebuie voce nouă (credite).
- [x] E, familie copil (14, 3 blocante, 1 majoră): E-01, E-02, E-04, E-09 reparate în v140 (zile cu șah fără serie, testele EN
  închise fără „Premium”, opționalele doar dacă le alege copilul, butoanele 🔊/🚩 mai mari).
- [x] Rămase din E, gata (val1c, 31.12): E-05 bara demo pe telefon e un buton mic 🎬 la marginea din dreapta; E-06 după jocul cu
  prietenul (invitație acceptată oriunde) copilul revine exact pe ecranul de unde a plecat; E-07 `alert()`/`confirm()`/`prompt()`
  din aplicația de acasă → ferestrele aplicației (`public/js/dialog-familie.js`; bara demo, doar pentru admin, rămâne cu ale
  browserului); E-08 „Kooli se gândește” ~0,6 s; E-10 butoanele lecției animate ~40 px pe telefonul vertical; E-11 manualul
  spune ce e pe ecran (culcarea 19:00–22:00, trezirea 6:00–8:00, „Noapte bună” cu 3 povești); E-12 mesajele pentru copil
  spun „încuiat deocamdată 🔒” în loc de Premium (garderobă, magazin, traseu, concurs, teste EN, fișa, țelul comun); mesajele
  din zona părintelui rămân.
- [x] Hotărât de Flavian (30.12) pentru B-01, A-01, E-03: rămân, cu un comutator pe școală „🕯️ Sărbătorile religioase și poveștile din
  Biblie”, pornit de la început; directorul îl poate opri (v141). Lecțiile din programă (colindele la Muzică) rămân și atunci.
- [x] Lecțiile „Tradiții românești → Sărbătorile anului” și întrebările de muzică/istorie cu Crăciunul, Paștele, Floriile, colindele
  (B-01): rămân; la școala care oprește comutatorul, jocurile nu mai pun aceste întrebări (v141).
- [ ] Analiza pieței: `docs/analiza-piata/analiza-v139.md`. Primele 15 (ordinea recomandată): 1. ✅ dosarul de achiziție
  pentru școli și primării (val5e, vezi deciziile lui Flavian din 01.01.2027, pct. 10); 2. abonamentul din prima de carieră; 3. tabăra și programul de vacanță (after-school);
  4. registrul incidentelor, accidentelor și medicamentelor; 5. pachetul „Școala după școală”/PRIMII; 6. profilul de sprijin
  al elevului și „Fără grabă” în jocuri; 7. poveștile pentru 5 și 6 ani; 8. caietul de vacanță; 9. plata online la grădinița
  privată și la after-school ⚖️; 10. studiul de eficacitate; 11. „Gata pentru clasa pregătitoare”; 12. panoul primăriei;
  13. albumul grupei și portofoliul ⚖️; 14. limba familiei (maghiară întâi); 15. „Citesc cu voce tare”, pilot acasă ⚖️.
  - ✅ 7. Poveștile pentru 5 și 6 ani: 72 de povești originale (36 la 5 ani, 36 la 6 ani, câte una pe săptămână), cu
    „problema de rezolvat” și „Ce ai fi făcut tu?”, în 📚 Împreună, în programul săptămânii și în Jocul grupei (grupa mare).
    Decizii: 5 cartonașe la 5 ani, 6 la 6 ani (la grupa mică, din ele se iau 3: început, mijloc, sfârșit); grupa mare în
    Jocul grupei: luni povestea de 5 ani, marți cea de 6 ani, de miercuri cele de 4 ani; acasă, la 5–6 ani, întâi vârsta
    copilului, apoi cealaltă și cele de 4 ani. Textele sunt în colecția `povesti-5-6` din `scripts/voci-texte.mjs`
    (6.951 de propoziții, ~290.700 de caractere), fără voce încă: Kooli nu le citește până nu sunt înregistrate.
  - ✅ 11. „🎒 Gata pentru clasa pregătitoare” (Acasă 5–6 ani): 8 săptămâni × 5 activități scurte pe 8 deprinderi (5 domenii
    din Curriculumul 2019), fișe de trasat de tipărit, lista „Ce știe deja” și abțibildurile copilului din 🎒.
    Decizii: fără calendar (următoarea e prima nefăcută, o zi sărită nu contează); lista are doar „🌱 Încă exersăm” /
    „🌳 Știe deja” (fără „nu știe”, fără total), o vede doar părintele cu PIN; abțibildurile nu se pierd; copilul poate
    bifa singur, anularea doar părintele; se încarcă doar la deschidere (pornirea /mici nu crește).
  - ✅ (val2e, 31.12) 3. ☀️ Tabăra și programul de vacanță (after-school): meniul „☀️ Tabăra și vacanța”; programul (numele, descrierea,
    programul unei zile), săptămânile (cel mult 7 zile, fără sâmbătă/duminică; tema, locurile, prețul), activitățile zilei din „💡 Idei
    după teme” (alese sau „✨ Completează din idei”, câte trei din domenii diferite), înscrierea de pe pagina familiei (cât e „deschis”
    și săptămâna n-a început; peste locuri, lista de așteptare, cu promovarea automată și notificarea ☀️), prețul în situația lunară
    (linia „☀️ …”, în luna în care începe săptămâna; în CSV „Tabără: …”), prezența obișnuită (gr_prezenta, „a ajuns” la familie),
    programul de tipărit, demo-ul. Hotărâri: zilele libere ale centrului rămân zile de tabără (tabăra e tocmai în vacanță); familia
    renunță doar până în ziua dinaintea săptămânii; fără plată online (nu e hotărâtă). Articolele `after-school-tabara`, `-tabara-parinte`.
  - ✅ (val5d, 01.01.2027, nepublicat) 4. 🩹 Registrul incidentelor și 💊 medicamentele (grădinița și after-school-ul; decizia 10):
    filele „💊 Medicamente” și „🩹 Incidente” la grupă (doar educatoarele/animatorii grupei și directorul); incidentul: copiii, ziua și ora,
    locul, alegeri rapide (zgârietură, cucui, mușcătură de la alt copil, căzătură, sângerare din nas, înțepătură, altceva), primul ajutor,
    cine a fost anunțat, cum a aflat familia, „accident mai serios”; familia primește o singură notificare (pagina, telefonul, emailul pe
    loc), apasă „✓ Am luat la cunoștință”; nota directorului; registrul A4 cu semnături și procesul-verbal de tipărit. Medicamentele:
    cererea familiei (numele, doza, până la 4 ore, cel mult 92 de zile, confirmarea medicului și autorizarea; fără diagnostic),
    „💊 De dat azi” cu „✓ Dat acum” / „✗ Nu s-a dat” și motivul, refuzul cu motivul. Păstrarea: medicamentele 6 luni după ultima zi
    (pe loc la plecare); incidentele până la 1 septembrie de după anul școlar următor plecării (în arhiva 📦 la grădiniță; la after-school
    doar în registru). Hotărâri: doar la ore fixe (fără „la nevoie”); cel mult 5 cereri active pe copil; bifele doar pentru azi; emailul pe
    loc doar la incident (medicamentele în rezumatul de seară); corectarea fără notificare nouă; copiii unui incident nu se schimbă după
    salvare; ștergerea doar de director; recepția și contabilitatea nu văd filele. ⚖️ De citit de jurist: păstrarea, temeiul (art. 9),
    modelul de proces-verbal (nu înlocuiește raportarea la ISJ).
  - ✅ (val6a, 02.01.2027, nepublicat) 6. 🧩 Profilul de sprijin al elevului + 🐢 „Fără grabă” (Ș-N1, Ș-Î1, B4): pe pagina elevului,
    doar comutatoare (Fără grabă, Timp prelungit ×1,5/×2, Mai puține variante, Scris ușor de citit, Întrebări citite de Kooli,
    Tema pe nivelul lui), fără diagnostic, fără text liber, fără certificatul CES; îl schimbă învățătorul clasei și directorul,
    îl văd profesorii clasei; semnul „🧩 Profil de sprijin” în lista clasei; istoricul „activ de la … până la …” cu cine a
    pornit/oprit; 📄 Fișa de sprijin (A4, cu legătura la PII). Îl urmează pe elev în temă, fișa online, bilet, test, provocarea
    zilei și acasă (copilul legat: doar de citit, „Setat de învățător”; copilul doar de acasă: îl alege părintele). La jocurile
    clasei: comutatorul „🐢 Fără grabă” pe pagina jocului și pe ecranul de pornire, pornit la CP și clasa I și când joacă un elev
    cu Fără grabă în profil. Hotărâri: pe tablă nu scrie de ce e pornit (elevii nu află cine are profil); „Mai puține variante”
    nu se aplică pe tablă (întrebările sunt ale tuturor), ci doar pe ecranele elevului și acasă; la fișa de lucru pe hârtie și
    la bilet/test nivelul nu se schimbă (aceleași întrebări pentru toți); jocurile-cursă (sprintul, ștafetele) rămân curse;
    profilul se șterge cu elevul și când e scos din clasă. ⚖️ **De verificat de jurist:** profilul poate arăta o nevoie specială
    (art. 9 GDPR): temeiul legal (școala ca operator, art. 6 lit. e și art. 9), informarea părinților de către școală, rândul nou
    din `confidentialitate.html` (#sprijin) și păstrarea.
- [x] Hotărârile lui Flavian (30.12) pentru §5.1: poveștile din Biblie la școală rămân, cu același comutator al directorului (v141);
  recunoașterea vocii la citire: da, începem acasă (✅ pilotul „📖 Citesc cu voce tare”, val2g, mai jos); plata online: nu încă; albumul foto al grupei: pozele se păstrează 1 an
  (de făcut, nu există încă); grădinița privată: plata în plus se scade singură din luna următoare (v141).
- [ ] Încă deschise din §5.1: traducerea textului liber (i-am explicat lui Flavian ce înseamnă); „Miniclass” (i-am dat contextul);
  oferta pentru grădinițele de stat (Flavian nu știe încă).
- [x] 📖 „Citesc cu voce tare”, pilot acasă (6–10 ani), gata (val2g, 31.12): plăcuța copilului apare doar după acordul
  părintelui din ⚙️ Setări; copilul alege o carte din cele 372 de cărți de citit (pe clase, CP–a IV-a), citește pagină cu pagină,
  cuvintele se fac verzi pe rând (recunoașterea vocii a browserului, `ro-RO`), cele sărite au un semn portocaliu blând și
  „🔁 Mai încearcă” (fără roșu, fără „greșit”), „🔊 Ascultă” doar dacă există deja înregistrarea (ruta `voce.mp3?gata=1` nu
  face voce nouă), steluțe 1–3 și „Bravo, ai citit tot!”. Părintele: graficul ultimelor 7 zile (cuvinte pe minut) și tabelul cu
  acuratețea, oprire, „🗑️ Șterge rezultatele”. Fără recunoașterea vocii (Firefox, unele iPhone-uri): „Pe acest telefon nu
  merge încă” și poveștile obișnuite. Cod: `public/js/citire-voce.js`, potrivirea `public/js/citire-voce-potrivire.mjs`,
  serverul `server/citire-voce.js`; test `test/citire-voce.test.js`; manual `familie-citesc-voce-pornire`, `familie-citesc-voce-copil`.
  - Hotărârile de confidențialitate (luate la implementare): nimic înregistrat (fără MediaRecorder/getUserMedia), nici textul
    auzit nu pleacă la server: doar numerele (ziua, cartea, cuvinte, citite, „aproape”, secunde; acuratețea și cuvintele pe minut
    le socotește serverul); fără acordul părintelui serverul refuză (403) și nu păstrează nimic; acordul cere bifa „Am citit și
    sunt de acord” și se ține cu data și versiunea textului (`text_acord`); unde dispozitivul poate recunoaște direct pe
    dispozitiv (Chrome nou cu limba română), ascultăm doar acolo; altfel serviciul browserului, spus părintelui pe față (Android
    și Chrome → Google, iPhone → Apple); copilul nu vede numerele; frână 40 de rezultate pe zi; vocea dispozitivului nu se
    folosește. Acuratețea: cuvintele „aproape” (diacritice, o literă la cuvinte de 4+ litere) la jumătate.
  - [ ] ⚖️ Înainte de lansarea publică (din pilot): un avocat să citească textul acordului din ⚙️ Setări și articolul din
    manual (GDPR: date despre copii, trimiterea sunetului la Google/Apple prin serviciul browserului); la schimbarea textului,
    `TEXT_ACORD` din `server/citire-voce.js` crește.

## 🧭 Testul navigării grădiniței (agent, 28.12.2026)
- [x] Administratorul: biroul din grădinița demo → meniul grădiniței (nu meniul mare al școlii).
- [x] Secretariatul școlii: după biroul grădiniței, prima pagină a școlii are din nou meniul școlii.
- [x] Sigla, „← Înapoi”, manualul și „Contul meu” păstrează grădinița; ghidul școlii nu apare peste biroul grădiniței.
- [x] Grădinița privată: meniul de pe pontaj nu mai arată contabilitatea bugetară.
- [x] Școala demo nu se mai încurcă cu grădinița/after-school-ul demo (`type = 'scoala'`).
- [x] Pontajul educatoarelor unei grădinițe-structură merge la școala coordonatoare (Flavian, 28.12: „Da”): „⏱️ Pontajul meu”
  deschide pontajul școlii; rândurile țin minte grădinița (`pontaj.structura_id`); școala le vede cu „🧸 numele grădiniței”, în
  CSV „Educatoare · grădinița”, iar directorul școlii le semnează. La grădiniță nu se mai trec ore cât e legată. Orele trecute
  înainte de legare rămân la grădiniță (pe live grădinițele sunt încă oprite).
- [x] Serverul oprește paginile de contabilitate bugetară la o grădiniță privată (ALOP, CFP, CAB, OPME, Forexebug, EduSAL,
  plata cu ora, rapoartele), nu doar meniul; pontajul rămâne (v138).
- [ ] Publicarea pe Render oprește site-ul ~3 minute (28.12, 11:48–11:51, v137). Cu disc atașat, Render nu poate porni
  noua versiune înainte s-o oprească pe cea veche: publicăm seara, când nu sunt copii la lecții.

## 🧸 Portalul grădiniței, fiecare buton (Flavian, 28.12.2026: „testează toate butoanele și vezi ce putem optimiza”)
- [x] Verificat de un agent, cu Playwright, pe telefon (390 px) și pe tabletă/proiector (1280 px): director (grădinița reală și
  cea demo), secretariat, contabilitate, educatoare, educatoare fără grupă, pagina părintelui. Fără erori în pagină, fără cereri
  eșuate, fără debordări orizontale, fără diacritice cu sedilă în loc de virgulă; fiecare pagină e gata în sub 0,2 s pe serverul local.
- [x] Îndreptat (v138): meniul de pe telefon se închide atingând în afară sau cu Esc; fila deschisă a grupei se vede pe telefon;
  ținte de 44 px pe ecranele tactile; mesaje după „Salvează meniul”, „Copiază din săptămâna trecută”, salvarea grupei, „Trimite
  toate rapoartele gata” și după cererile părinților; confirmare la „🔄 Refă datele demo”; ziua României la „Arată copiilor” și
  „Jocul grupei”; numele fișierului „Pentru Excel”; erorile de rețea afișate; „🗓️ Anul grupei” încărcat la nevoie (−8 KB la pornire).
- [x] ✅ (val4a, după v149; Flavian 01.01.2027: „da la toate”) „✉️ Către educatoare” chiar sub titlu (și „Ce ați trimis” strâns,
  deschis singur cât o cerere așteaptă), grupele mică → mijlocie → mare (after-school: după clasa cea mai mică din grupă), eticheta
  „✉️ N cereri noi →” deschide fila Cereri, „Pagina copilului: Ana”, „Alergiile copilului: Ana”, „Scoateți copilul din grupă: …”,
  notificarea „🌙 Ziua la grădiniță: Ana”, confirmarea la ✓ și ✕ din „Anul grupei”; comprimarea: Render o face deja (br/gzip).
  Propunerile de dinainte: pe pagina părintelui, butoanele „✉️ Către educatoare” (absență,
  învoire, cine îl ia) mai sus, chiar sub titlu (acum sunt după anunțuri, la ~2 ecrane pe telefon); grupele în ordinea mică →
  mijlocie → mare (acum alfabetic: „mare” e prima); eticheta „✉️ N cereri noi” de pe prima pagină să deschidă direct fila
  Cereri; „Pagina lui Ana” / „Alergiile lui Ana” sună nefiresc la fete (ar trebui „Pagina Anei”): o formulă fără genitiv
  („Pagina copilului: Ana”), la fel „Scoateți-l pe …” la o educatoare; bifa „Am terminat” și „✕” din „Anul grupei” fără
  confirmare/anulare; serverul nu comprimă fișierele JS/CSS (portal.js pleacă întreg, ~120 KB): de verificat dacă Render le
  comprimă, altfel compresie gzip/brotli în Express.

## 🎬 Grădinița demo ca școala demo (Flavian, 28.12.2026)
- [x] Bara de jos: aleg educatoarea (grupa mică/mijlocie/mare), directorul școlii coordonatoare, părinții; reîncarc; ies.
- [x] Educatoarea vede sus, la grupă, săptămâna în curs, „📖 Programul zilei” și „🖥️ Arată copiilor azi” (ideea zilei
  pe tot ecranul, cu jocul jos, la îndemâna copiilor; bun și pentru videoproiector).

## 📽️ Videoproiectoare interactive în loc de display înalt (Flavian, 28.12.2026)
- [x] Analiza, cu surse: `docs/analiza-videoproiectoare-gradinita.md` (tipuri, siguranță, piața din România, PNRR, ce
  schimbăm în aplicație, kit-pilot propus). Prețurile din analiză sunt din rezultate de căutare: se confirmă la furnizori.
- [ ] **Flavian**: decide dacă cerem oferte (Epson, BenQ, Waterboyz) și un aparat de probă pentru testul cu aplicația.
- [ ] După decizie: „mod perete” în aplicație (ținte mari jos, fără hover, contrast mare, 1–2 copii odată, ecran de calibrare);
  jocurile cu tot corpul (cameră + recunoașterea mișcării în browser) sunt o etapă separată.

## 🩺 Căderea serverului din 28.12.2026 („Exited with status 134”, email de la Render)
- [x] Verificat: site-ul live a revenit singur (200 pe toate paginile, sub 1,2 s). Codul 134 înseamnă că procesul s-a oprit
  singur (abort), de obicei memoria plină a programului; cauza exactă se vede doar în jurnalul Render.
- [x] Pentru data viitoare: serverul scrie memoria în jurnal la pornire și la 15 minute (`[memorie] …`), iar `/api/health`
  arată de câte minute merge (`pornit_de_min`). Intră pe live cu următoarea publicare (v137).
- [ ] **Flavian**: în Render → jocuri-educative → Logs, la ora căderii, caută rândurile de dinainte de „Exited with status 134”
  (de exemplu „FATAL ERROR: … heap out of memory” sau „Assertion failed”) și trimite-le; după ele știm ce reparăm.

## ✍️ Grădinița G6 + G7 (analiza pieței, `docs/analiza-piata/README.md`; făcute pe 29.12.2026, v138)
- [x] **G6 ✍️ Acordurile semnate de părinte** (grădinița și after-school-ul, pe pagina familiei `/p/<cod>`). Decizii luate de mine:
  - Lista o face doar directorul/administratorul; o văd secretariatul/recepția și educatoarele/animatorii (doar grupele lor);
    contabilitatea nu. Modele propuse: fotografii în albumul grupei, fotografii pe pagina publică, ieșirile, informarea despre
    rapoarte (la after-school doar raportul de seară), crema de soare; la after-school și drumul de la școală. Plus acorduri scrise de centru.
  - Semnătura = numele scris de părinte (respins dacă are 3 cifre la rând: fără CNP / serie); păstrăm data și ora. Fiecare
    răspuns e un rând nou (istoricul nu se șterge); textele fiecărei versiuni se păstrează (`gr_acord_versiuni`).
  - Textul schimbat = versiune nouă: răspunsurile de dinainte apar „pentru textul vechi”, iar serverul nu mai primește
    răspunsuri la versiunea veche (409). Doar titlul schimbat nu cere din nou răspunsul.
  - Nimic nu se presupune: fără răspuns, „Nu” sau răspuns la textul vechi = fără acord (`areAcord(copil, cheie)`, de folosit la album).
  - „Scoate din listă” ascunde acordul de părinți dacă are răspunsuri (istoricul rămâne); fără răspunsuri îl șterge.
  - [ ] **De verificat cu un jurist**: textele modelelor sunt un *model propus, de verificat cu un jurist* (GDPR, regulamentul
    intern); pe ecran scrie la fel. Nu sunt formulare oficiale.
  - [x] ✅ **📷 Albumul grupei** (decizia 5, 01.01.2027; nepublicat): fila „📷 Albumul” la fiecare grupă, la grădiniță și la
    after-school (`server/gradinita-album.js`, `public/js/centru/album.js`, familia: `album-familie.js`). Decizii: fișierele pe
    discul aplicației (Render, UE), nu în baza de date, deci **nu intră în copiile zilnice**; se șterg singure după 365 de zile;
    telefonul micșorează (1600 px) și serverul scoate din nou EXIF-ul (locul, data); cel mult 600 KB pe fotografie, 300 pe grupă,
    200 MB pe centru (`ALBUM_MB_CENTRU`) și rămân mereu 150 MB liberi pe disc. Încarcă educatoarele grupei și directorul.
    Fiecare copil din fotografie se bifează; cei fără „Da” la acordul „foto_grup” nu se pot bifa, iar ecranul îi numește;
    dacă o familie își retrage acordul, fotografia se ascunde de familii (personalul o vede „ascunsă” și o șterge). Familia
    vede albumul doar cu acordul dat, fără numele altor copii. Fără recunoașterea fețelor.
  - [ ] **Pentru Flavian**: discul de pe Render are 1 GB (cu baza de date și copiile ei); la multe centre cu album, discul trebuie
    mărit. Fotografiile nu au copie de siguranță (se pierd dacă se pierde discul).
- [x] **G7 💶 Tabelul pentru stimulentul educațional și „Masă sănătoasă”** (doar grădinița de stat; meniul „💶 Stimulentul și
  „Masă sănătoasă””: directorul, secretariatul, contabilitatea). Decizii luate de mine:
  - Despre familie păstrăm doar bifa „stimulent” (și bifa „Masă sănătoasă”), puse de director; nimic despre venituri sau ancheta socială.
  - Aplicația nu are „absență motivată” (are motivul notat: boală, învoire, familie, alt motiv): tabelul arată „absent: boală”,
    „absent: alt motiv notat”, „absent: fără motiv notat” și o coloană goală „Absențe motivate (de completat)”. Nu aplicăm
    reguli de acordare (nici pragul de absențe): aplicația nu hotărăște cine primește stimulentul.
  - Porțiile „Masă sănătoasă” = zilele prezent ale copiilor bifați, pe zi și pe lună. Zilele libere trecute la hrană ies din zilele lunii.
  - Eticheta „Tabel de lucru, nu documentul oficial; verificați formatul cerut de primărie/ISJ” e pe ecran, la tipar și în CSV.
  - [ ] De cerut 2–3 formate reale de la DAS/primării și ISJ, ca să potrivim coloanele (acum sunt ale noastre).
- [x] **🚀 Trusa de pornire pentru director** (grădinița; nu și la after-school deocamdată): opt pași bifați din datele reale
  (datele grădiniței, grupele, educatoarele, copiii, linkurile părinților, meniul, acordurile, prima zi). La prima intrare
  fără grupe se deschide singură (o dată pe sesiune); pe prima pagină e un card cât mai sunt pași, apoi doar un link.
  Pasul „linkurile” e făcut când biletele au fost deschise pentru tipar la toate grupele sau jumătate din familii au deschis
  pagina (am adăugat doar data ultimei deschideri a paginii, `gr_copii.vazut_la`). Datele grădiniței (adresa, telefonul
  grădiniței, nu ale copiilor) se scriu în trusă și apar pe scrisoarea pentru părinți (o pagină, formală, fără nimic de vânzare).
  - [x] Rămân din propunerea 12: prezentarea de 5 minute pentru consiliul profesoral și afișul cu QR pentru avizier; trusa și la after-school.
    ✅ (val1b, după v148) `centru/trusa-tipar.js`: 🎤 prezentarea (6 pagini, tipar în lățime; la after-school pentru ședința cu animatorii)
    și 📌 afișul A4 cu QR spre pagina publică `/gradinita/parinti` (sau `/after-school/parinti`, `centru/parinti.js`, fără date de centru
    sau copii). Trusa și la after-school: aceiași 8 pași, cu „Orele de la școli (tura)” în locul meniului și sosirile la prima zi.

## 🧸 Grădinița, 28.12.2026: ce a cerut Flavian după ce a văzut grădinița demo
- [x] **Același UI ca platforma școlii** („nu poți să-mi faci cu totul alt UI UX”): meniul în stânga, cu grupurile Biroul și
  Contabilitate; tema mov rămâne (i-a plăcut tema aleasă, nu „doar mov”). Și la after-school. v137.
- [x] **Rămânem la grădiniță**: din grădinița-structură, „Biroul școlii coordonatoare” se deschide cu meniul grădiniței, nu
  cu meniul mare al școlii; în panoul platformei, „Deschide portalul…” după tipul organizației (grădiniță / after-school / școală).
  Un agent verifică toate drumurile din portal, pe roluri (raportul vine în sesiune).
- [x] **Echipa grupei**: mai multe educatoare + „Ajutorul grupei” (îngrijitoare, profesor de sprijin, ajutor la grupă), doar
  nume și rol, fără cont; părinții văd „👥 Echipa grupei”. Termenul oficial: „îngrijitoare în educația timpurie” (personal
  didactic auxiliar, Legea 198/2023).
- [x] **Planificarea anului trasă cu degetul** (gata: fila „🗓️ Anul grupei”, bife pe activități, părinții văd săptămâna în curs): săptămânile 1…36 ale grupei, ordinea aleasă de educatoare (trage și lasă),
  bifat „am făcut”, iar familia vede ce face grupa săptămâna aceasta (corelat cu „📚 Împreună” acasă). Imaginea de ansamblu a
  curriculumului pe an.
- [x] **Tot anul: 36 de săptămâni de material** (Flavian, 28.12: „fă materialul pentru tot anul”): 23 de săptămâni noi
  (14–36), câte 6 pe fiecare temă anuală, câte 12 activități pe fiecare domeniu experiențial în fiecare temă; 360 de
  activități în program + 108 în bancă; „Ideea zilei” acasă pe 180 de zile. Ordinea propusă pe an (septembrie–iunie) în
  `server/idei-gradinita.js` (ORDINEA_ANULUI). Ce verifică educatoarea întâi: `docs/gradinita/continut-plan.md`, partea a treia.
- [x] Domeniile de dezvoltare A–E pe toate activitățile (v138): activitățile noi au eticheta scrisă de autor, celelalte o
  primesc din domeniul experiențial și din cuvintele din titlu și „ce urmărim” (`etichetaDezvoltare` în
  `server/idei-gradinita.js`); filtrul „Domeniul de dezvoltare”, rândul „🧭 Domeniile de dezvoltare” pe fiecare activitate
  și tabelul A–E în „🧭 Tot anul dintr-o privire”. Plus 36 de activități liber-alese (câte una pe fiecare centru, pe fiecare
  temă) și 30 de ADP (sosirea și plecarea, igiena, masa, tranziții, dezvoltare personală): banca are acum 174.
  De verificat de o educatoare: etichetele puse automat (sunt propuneri).
- [x] **🎲 Jocul grupei la grădiniță** (cerut de Flavian 28.12: „jocuri adaptate pe cele 6 categorii… pe proiector sau
  display… exact cum am făcut la școală”; „categoriile” = cele 6 teme anuale). Gata în v138: 8 întrebări pe zi pentru toate
  cele 36 de săptămâni (1.440), pe subiectul „Ideii zilei”: 2 foarte ușoare (2 imagini), 2 cu 3 imagini, „adevărat sau nu”
  (👍/👎), una mai grea pentru grupa mare (ce nu se potrivește, ce urmează, sunetul de început, de ce), una de numărat și o
  pauză de mișcare; vinerea recapitulare. Toată grupa sau două echipe (🐻 Ursuleții / 🐰 Iepurașii), fără câștigători.
  La grupa mică nu apare întrebarea grea. Butonul **🎲 Jocul grupei**: în „Azi la grupă”, în programul săptămânii la
  fiecare zi și în „Anul grupei”; **🎲 Jocul zilei** în „Arată copiilor”. Fișierele: `public/js/centru/joc-grupa.js`,
  `public/js/mici/continut/jocuri-grupa-*.mjs`, test `test/joc-grupa.test.js`.
  De verificat de o educatoare: întrebările de sunet (se spune sunetul, nu litera); imaginile aproximative (🕳️ bârlog,
  🌰 ghinde, 🟫 lut, 🎁 mugur, 👩‍🏫 educatoarea); răspunsurile discutabile (roz din roșu și alb; „ce faci întâi” la furie
  și la prietenul trist; girafa care bea; cămila cu una sau două cocoașe; conserva și coaja de banană la reciclare);
  variantele greșite de siguranță arătate ca greșite („o gust” la pastila de pe jos, „gătește la aragaz”); pauzele cu
  un picior ridicat sau cu palmele pe podea (spațiu între copii). Emoji din 2018–2019 (🪁 🩰 🧊 🦺 🩺 🪑) pot lipsi pe
  televizoare foarte vechi.
- [x] **🎲 Jocul grupei v2 + 🗺️ Harta anului** (Flavian 28.12: „să dezvoltăm conținutul jocurilor și activităților”). Gata
  în v138, nepublicat. Jocuri noi pe tema zilei, în fiecare zi a celor 36 de săptămâni: **🧩 Ordonează povestea** (180),
  **🧺 Sortează** (180, dintre care 48 cu 3 coșuri; 1.434 de imagini), **🔁 Continuă modelul** (180) și **🃏 Memorie** (36 de
  seturi a câte 6 perechi). Fișierele: `public/js/mici/continut/jocuri-grupa-noi-<tema>.mjs` (încărcate doar la joc),
  regulile pe niveluri în `public/js/centru/joc-grupa-reguli.mjs` (testate în `test/joc-grupa.test.js`). Harta: `hartaAnului`
  în `public/js/centru/an-grupa.js` (butoane în „🗓️ Anul grupei” și „Azi la grupă”). Decizii:
  - „Lung” (toate, 11 jocuri) e implicit; **Scurt (8)** amestecă jocurile noi printre întrebări (pentru 10 minute). Alegerea
    se ține minte pe calculator (`je:joc-grupa-lungime`), ca și modul (toată grupa / echipe).
  - Pe niveluri: mică = 3 cartonașe, 2 coșuri × 2 imagini, model AB cu 2 variante, 6 cărți; mijlocie = 4 cartonașe,
    2 coșuri × 3, model AAB (zilele impare) / ABB (pare), 8 cărți; mare = 4 cartonașe, toate coșurile (3 × 3 sau 2 × 4),
    model ABC, 12 cărți. La două coșuri, întrebarea care numește trei („Dimineața, la prânz sau seara?”) se scurtează
    singură („Dimineața sau la prânz?”). Unde pasul din mijloc e greu, povestea grupei mici scoate alt pas (`mica`).
  - Memorie: echipele întorc pe rând după fiecare încercare (și după o pereche), ca toți copiii să ajungă la tablă; o
    pereche = o stea pentru echipă, la final se aplaudă amândouă. Nepotrivirea se întoarce după 1,8 s (o atingere o grăbește).
  - Tragerea merge cu degetul și cu mouse-ul (captura de la atingere), dar atingerea simplă face același lucru: pe tablele
    care nu trag bine, copilul atinge imaginea și apoi coșul / cartonașele în ordine.
  - Fără emoji mai noi de Unicode 13 (🛝 🫧 🪺…): pe calculatoarele vechi de la videoproiector apar ca pătrățele (test).
  - Harta: mascota (🐻 🐰 🦊 🐢 🦉 🐞 🐸 🦁) și ce a sărbătorit deja se țin pe calculatorul de la grupă (localStorage,
    `je:harta-mascota-<grupă>`, `je:harta-<grupă>`): serverul nu are câmp de mascotă, iar harta e doar de privit. Pe un
    calculator nou se sărbătorește o dată ultima săptămână bifată. Insigna „🏅 Am terminat tema!” când toate săptămânile
    temei din planul grupei sunt bifate. Grupele demo au planul propus cu 13 / 14 / 15 săptămâni bifate.
  - De verificat de o educatoare: poveștile de ordonat unde ordinea poate fi discutată (ex. „Cum ne pregătim de somn?”, „Cum trecem prin casă dimineața?”),
    sortările cu răspunsuri la limită (reciclarea, „unde locuiește fiecare”), zilele săptămânii cu 1️⃣ 2️⃣ 3️⃣ (ușor de
    ghicit după cifre: e un exercițiu de cifre, nu de memorie).
  - [x] Idei pentru mai târziu: un set de memorie „imagine + umbră” sau „mamă + pui”; o rundă „Ordonează” cu 5 cartonașe
    pentru grupa mare spre sfârșitul anului; harta tipărită (A3) pentru clasă.
    ✅ harta A3 (val2f, după v148): **🖨️ Harta pe A3** în „🗓️ Anul grupei” (și **🖨️ Pe A3** sus, pe 🗺️ Harta anului) deschide
    afișul de 400 × 277 mm (`public/js/centru/harta-a3.mjs`, încărcat la nevoie; `@page a3 { size: A3 landscape }` în centru.css):
    cele 36 de săptămâni pe drumul șerpuit (9 × 4), imaginea, titlul și tema anuală în culoarea ei, ✓ la cele terminate,
    mascota pe săptămâna de acum, legenda temelor și îndemnul „colorăm cercul sau lipim un abțibild”. Fără date calendaristice
    (vacanța intersemestrială e mobilă pe județe). Test: `test/harta-a3.test.js`; PDF-ul de probă iese pe o singură pagină A3.
    ✅ memoria și „Ordonează cu 5” (val1b, după v148); rămâne doar harta A3. Memoria are „🌑 Imagine + umbră” (umbra e aceeași imagine, neagră) și „🐣 Mamă + pui”
    (11 perechi de la fermă și din pădure, puiul desenat mai mic unde nu are desen al lui); „🧩 Ordonează cu 5” la grupa mare: 10
    întâmplări noi în 5 pași, toate cu desene (de văzut de o educatoare, ca restul conținutului).
- [ ] **Analiza pieței (Flavian 28.12)**: aplicațiile din România și din străinătate pentru grădinițe, after-school și jocuri
  3–6 ani; lista de ce putem dezvolta în plus, apoi dezvoltăm în paralel. În lucru: 3 analize (agenți).
  - [x] **🚪 Sosirea, plecarea și „cine îl ia” la grădiniță** (grădinițe #4): aceeași filă și același cod ca la after-school
    (`server/after-school.js`, rutele comune în `server/routes/gradinita.js`). Decizie: familia adaugă persoane pe listă de
    pe pagina ei, la ambele produse, dar scoate doar ce a adăugat ea (un părinte nu-l poate scoate pe celălalt de pe listă);
    persoana din afara listei dă doar atenționare, nu blochează. Fără CNP, dată de naștere sau serie de buletin.
  - [x] **☀️ Dimineața grupei** pe videoproiector (grădinițe #5, jocuri 3–6 #11): ziua, data, anotimpul, vremea prin
    atingere, „Câți suntem azi?” (doar numărul din prezență, ca 🙂 de numărat), emoția grupei (nu se salvează), ideea
    zilei cu „Arată copiilor” și „Jocul grupei” (`public/js/centru/dimineata.js`). Simbolurile alese de copii pentru
    „Cine e azi la grădiniță?” (din analiză) rămân pentru mai târziu: acum doar numărul, fără nume.
  - [x] **🚶 Tura de preluare de la școli** (after-school P1-2 / A3, v138): școlile și ora pe fiecare zi a fiecărui copil
    („🗓️ Școlile și orele”, administratorul și recepția), rundele zilei pe școală și oră, cine merge (biroul pe oricine,
    animatorul doar „🙋 Merg eu”, „↺ Ca săptămâna trecută”), bifele pe stradă „✓ L-am luat” / „nu era la școală” (cu
    telefoanele familiei imediat), ⏰ după ora rundei, „✓ Au sosit toți la centru” care trece sosirea. Hotărâri mele, de
    confirmat: bifele doar pentru azi și niciodată singure; ~~„nu era la școală” nu trimite nimic familiei~~ (din 01.01.2027,
    decizia 4 de după v150: familia primește imediat vestea, iar animatorul o și sună); animatorul vede doar rundele lui și pe cele cu copii din grupele lui; excepțiile
    zilei vin din cererile familiei (absență, învoire, cine îl ia), nu dintr-un câmp nou.
  - [x] **📒 Tema de la învățătoare în jurnalul temelor** (P1-5 / A4, v138). Cum e gândită legătura: **doar familia** o
    face, pe pagina ei de after-school, cu linkul paginii de părinți de la școală (`/parinte/<cod>`); întâi „🔍 Verifică
    linkul” (arată doar prenumele, inițiala, clasa și școala), apoi bifa de acord și „✓ Da, leagă”; „Desface legătura”
    oricând. After-school-ul vede doar titlul temei, lecțiile, materia și termenul (cel mult 6 teme, cele valabile în ziua
    aceea), ca sugestie „📒 De la învățătoare” în fila „📚 Temele”; nu vede codul temei, rezultatele, biletele de ieșire
    sau mesajele. Școala nu vede nimic: nicio rută a școlii nu citește legătura. Neterminat: „Invită învățătoarea”
    și scrierea codului temei de către animator. De știut: un titlu ca „Tema de recuperare” se vede ca atare.
    ✅ (val1b, după v148) „✉️ Invită învățătoarea” (aceeași invitație ca „Invită un coleg”, cu textul after-school-ului) și
    „🔑 Codul temei” în fereastra temei: animatorul scrie codul de pe biletul copilului și vede doar titlul, lecțiile, materia și
    termenul; „▶ Deschide tema pentru copil” o deschide pe tableta centrului (rezultatele le vede doar învățătoarea).
  - [x] **📈 Raportul lunar pentru familie** (P1-9 / A7, v138): fila „📈 Raportul lunii” la grupă; ciorna e scrisă de
    program din datele lunii (zile, teme gata/parțial/acasă și ajutorul, activitățile din raportul de seară, opționalele,
    câte runde de joc), **fără AI**, fără note și fără comparații; animatorul o schimbă, adaugă o notă, „📤 Trimite” sau
    „📤 Trimite tuturor” (doar copiii care au venit în luna aceea); familia „✓ Am citit”. Hotărâri: până pe 24 se deschide
    luna trecută, de pe 25 luna în curs; familia vede textul trimis (o schimbare după trimitere nu ajunge până la un nou
    „Trimite”); din jocul de după teme se ține doar câte runde a jucat grupa pe zi (fără scoruri).
  - [x] **📝 Înscrieri online și lista de așteptare** (A6; after-school și grădinița privată, nu grădinița de stat: acolo e
    SIIIR) (`server/inscrieri.js`, `public/js/centru/inscriere.js` formularul public, `public/js/centru/inscrieri.js` pagina din
    portal, `test/inscrieri.test.js`). Decizii luate de mine, de confirmat:
    - Păstrarea: cererile **acceptate, respinse și retrase** se șterg singure la 6 luni de la închidere (am pus și acceptatele:
      copilul e deja în grupă, cererea cu telefonul părintelui nu mai trebuie). Cele deschise (nouă, contactată, pe listă) rămân
      cât sunt deschise. Scris și în pagina de confidențialitate (centrul = operator, noi = împuternicit).
    - Setările (pornit, descrierea, locurile, linkul nou) și ordinea listei de așteptare: doar directorul (administratorul);
      cererile le lucrează și secretariatul (recepția). Educatoarele/animatorii și contabilitatea nu le văd.
    - Lista de așteptare e în ordinea trimiterii cererii (și pentru cine revine pe listă); mutarea cere motiv (istoric + jurnal).
      Familia nu vede locul pe listă (cerința: doar starea și mesajul centrului).
    - Locurile: pe grupă (coloana `gr_grupe.locuri`) și pe program (în setări); o grupă plină refuză „✓ Acceptă” (mesaj clar).
    - Formularul arată doar programele cu preț (din plata lunii); fără prețuri: toate (la grădiniță, programele grupelor).
      Opționalele sunt doar informație (nu se aleg pe formular). Un CNP scris în mesaj e refuzat.
    - Spam: câmp-capcană, jeton semnat cu ora deschiderii (min. 4 secunde; cheia în `config`), 5 cereri bune/oră/IP, 60/zi/centru,
      30 de căutări ale stării la 10 minute/IP. Totul în memorie, fără servicii din afară.
    - Rămase pentru mai târziu: email/notificare către centru la o cerere nouă și către familie la schimbarea stării (după X1);
      reînscrierea pentru anul următor; ștergerea automată a cererilor rămase pe listă foarte mult timp (de hotărât un termen).
      ✅ (val4a, după v149) Emailurile: la o cerere nouă, către director și secretariat (doar prenumele, programul și luna);
      către familie, dacă a scris o adresă: confirmarea cu codul, apoi la o stare nouă sau la un mesaj nou (notițele, nu). Nu pleacă
      de la centrele demo. Ștergerea: 6 luni și pentru cele deschise (decizia lui Flavian, 01.01.2027).
      [ ] Reînscrierea pentru anul următor rămâne de făcut (e un flux nou: familiile copiilor de acum confirmă locul pentru
      septembrie, cu termen, apoi locurile rămase intră la înscrieri; are nevoie de o hotărâre: cine o pornește și până când).
- [x] **🎪 Joacă la Acasă 3–6 ani** (din analiza pieței, propunerile #4–#9, v138): 7 jocuri originale fără voce nouă: puzzle
  (și din pictura copilului), umbre, perechi cu sunet, orchestra cu „ecoul”, Mișcă-te ca…, Statuile (🖥️ pe proiector), Misiuni
  prin casă (timpul de căutat nu intră în minute). Hotărâri mele, de confirmat: o singură căsuță nouă (🎪) în loc de 7 pe ecranul
  principal; jocurile nu intră (încă) în drumul zilei; în portalul grădiniței, Mișcă-te ca… și Statuile încă nu au buton.
- [x] **Jocurile clasei acasă** (gata, v138: „🎲 Jocurile clasei” la copil, „🎲 Jocurile acasă” la părinte): Flavian nu găsește acasă cele 19 jocuri pentru școlari; le facem ușor de găsit (copil + părinte).
- [x] (gata, v138, runda 1) **Orașul mai mare și mai viu** (un copil de clasa I s-a plictisit: „harta e prea mică”) și **Lumea Cuburilor mai
  interactivă** (i-a plăcut mult, dar s-a plictisit): cartiere noi, misiuni, provocări de construit.
- [x] **Joc de cărți cu culori și numere** (gata, v138: „🌈 Patru culori”) (cerut ca „Uno”): îl facem original, cu alt nume și alt aspect, pentru că numele și
  cărțile acelui joc sunt marcă înregistrată; regulile de gen (culoare sau număr, Stai o tură, Schimbă sensul, Ia două) rămân.
- [x] **🎓 Școala jocurilor lui Kooli** (gata, v138, cu dominoul; apoi Sudoku, integramele și jocurile de masă: Moara, Mancala, Pătrățelele, Damele, Cinci la rând, Perechi; lista: `docs/analiza-piata/scoala-jocurilor.md`): ca la șah, Kooli îi învață pe copii jocuri clasice (grădiniță și școală), nu părintele.
  Primul: dominoul. Lista de jocuri propuse: în analiză.
  - [x] ✅ Gata (nepublicat): următoarele șase jocuri de masă în doi: **⚪ Moara, 🌰 Mancala, ✏️ Pătrățelele, 🔴 Damele,
    ⚫ Cinci la rând, 🃏 Perechi**, pe un ecran comun (`scoala-tabla.js`, `tabla-reguli.mjs`, `tabla-texte.mjs`) și câte trei
    fișiere pe joc (`<joc>-reguli.mjs` comun aplicației și serverului, `<joc>-texte.mjs`, `<joc>.js`): „📜 Cum se joacă?” în
    9–11 pași cu sarcini pe tablă, Kooli pe 3 niveluri (🧸 aproape la întâmplare, 🎒 atent, 🧠 se gândește înainte) care joacă pe
    telefon și e determinist (serverul rejoacă partida din mutările copilului: nicio mutare greșită, rezultatul aflat pe server),
    joc cu familia pe același telefon (Kooli arbitru), „💡 Ajutor” la primele două niveluri, insigna 🎓/🥈/🥇, bănuții doar cu
    Kooli, câte 5 abțibilduri; test/scoala-tabla.test.js. Decizii: **Damele pe 8 × 8, cu regulile simple pentru copii**
    (piesa merge și sare doar înainte, săritura obligatorie și în lanț, fără „lanțul cel mai lung” obligatoriu, dama merge
    câte o căsuță în toate diagonalele, nu zboară), explicate în lecție; copilul începe mereu; Moara: morile ocrotite (nu se
    scoate o piesă dintr-o moară dacă mai sunt altele), săritura cu 3 piese, egalitate după 50 de mutări fără piesă scoasă;
    Mancala „Ca la grădiniță” cu 3 gropi × 3 semințe și număratul semințelor înainte de împărțit (+1 bănuț când numără bine
    tot), apoi 6 × 4 (regulile kalah); Cinci la rând pe 7 × 7 la grădiniță, 9 × 9 altfel, „cinci sau mai multe” câștigă;
    Pătrățelele 3 × 3 / 4 × 4 / 5 × 5; Perechi 6 / 8 / 10 perechi, Kooli „ține minte” cărțile văzute cu o probabilitate după
    nivel; jocul cu familia fără perdea (nimic nu e ascuns, se joacă pe rând pe același telefon).
  - [ ] Vocea lui Kooli la jocurile de masă: 246 de propoziții fixe (`node scripts/voci-texte.mjs colecteaza tabla <iesire.json>`),
    de înregistrat **după corectarea vocilor**; până atunci Kooli scrie în balon și tace.
- [x] **🔢 Sudoku în Școala jocurilor** (Flavian, 31.12.2026: „Kooli să explice regulile și de fiecare dată când dă pe o linie să zică
  uite aici ce numere sunt, 2, 3, 4, ce putem să mai punem?”; „începem cu sudoku mic și îl mărim pe level-uri”). Gata (nepublicat):
  lecțiile în 11 pași, 4 niveluri deschise pe rând (4 × 4 colorat → 6 × 6 → 9 × 9 ușor → 9 × 9 de maestru), „💡 Ajutor” cu linia,
  coloana și căsuța mare, grilele făcute pe server din seed (o singură soluție, fără ghicit), insigna, bănuții, abțibildurile.
  Decizii: fără joc cu familia la Sudoku (e joc de unul singur, cu Kooli alături); 🥈 la primul 9 × 9, 🥇 la maestru; pe perioada
  testării toate nivelurile sunt deschise (altfel, pe rând).
  - [ ] Vocea lui Kooli la Sudoku: ~92 de propoziții fixe (ajutorul se compune din ele, numerele „Unu.” … „Nouă.” separat), de
    înregistrat **după corectarea vocilor**: `node scripts/voci-texte.mjs colecteaza sudoku <iesire.json>`. Până atunci Kooli
    scrie în balon și tace (doar propoziții înregistrate, niciodată vocea telefonului).
  - [x] Următorul în Școala jocurilor (Flavian, 31.12): **cuvintele încrucișate pentru copii** (rebusul cu definiții în cuvinte
    simple, copilul completează cuvântul), tot cu lecții și niveluri, de la grila mică la cea mare.
    ✅ Gata (nepublicat): **🧩 Integrame** în Școala jocurilor (`integrame-reguli.mjs` + `integrame.js` + `integrame-texte.mjs`,
    `integrame-poze.mjs`): din băncile pe clase și materii, **50 de niveluri la fiecare clasă și materie** (și „🎲 Din toate
    materiile”), deschise pe rând, tot mai mari (3–6 cuvinte la nivelul 1 → 5–10 la nivelul 50, după clasă); lecțiile în 11 pași;
    clasa implicită a copilului; tastatură mare cu Ă Â Î Ș Ț; greșeli blânde cu sfat; „💡 Ajutor” (o literă, câte unul pe cuvânt);
    fără ceas și fără clasamente; integrama începută păstrată; insigna 🎓/🥈 (10 rezolvate)/🥇 (nivelul 50); bănuți după clasă
    (+1 fără greșeli); serverul reface integrama și rejoacă literele; 6 abțibilduri; test/integrame.test.js (toate cele 1.900 de
    integrame verificate). Decizii: la grădiniță doar cuvinte cu desen (emoji), scurte, cu prima literă dată (ghicitoarea e
    desenul, pentru cei care nu citesc); la CP, desenul lângă ghicitoare unde există, prima literă dată; nivelul e mereu aceeași
    integramă (nu una la întâmplare), ca „nivelul 7” să însemne ceva; la grădiniță, „Culori și forme” are doar ~20 de cuvinte cu
    desen, așa că integramele se repetă mai des acolo; fără joc cu familia (ca la Sudoku).
  - [ ] Vocea lui Kooli la integrame: 78 de propoziții fixe (`node scripts/voci-texte.mjs colecteaza integrame <iesire.json>`),
    plus, la alegere, cele 2.051 de ghicitori (`… colecteaza integrame <iesire.json> --definitii [--clase gradinita,cp]`, mai ales
    la grădiniță și CP, unde copiii nu citesc încă), de înregistrat **după corectarea vocilor**. Până atunci Kooli scrie în balon și tace.
- [ ] După analize: **test UI/UX pe fiecare buton la grădiniță** și optimizări.
- [ ] Povești noi pentru săptămânile 14–36 (acum: povești doar pentru cele 13 săptămâni ale pilotului).
- [x] **After-school demo + activități CP–IV**: demo-ul există („🧪 Fă after-school-ul demo” pe /after-school, cu bara de jos);
  **💡 Idei după teme** (gata, v138): 120 de activități fără ecran pentru grupa amestecată CP–IV, pe 6 domenii (citim, numere,
  experimente, atelier, mișcare, împreună), câte 20; fiecare cu „cei mici și cei mari împreună”, mai ușor/mai greu și „5 minute
  acasă” (pentru raportul de seară). Filtre: domeniu, clasă, afară/în sală, durată, fără materiale. Date:
  `server/date/activitati-after-school-1…3.js`. De verificat de un om: siguranța la jocurile cu atingere (nodul mâinilor, spate
  în spate), „Cutia cu griji” (biletul care arată un copil în pericol merge la coordonator, după regulile centrului), vulcanul
  (adultul toarnă), magneții doar mari.

## 📓 Grădinița: jurnalul de observații, fișa de apreciere, ciorna raportului (G3, G4, G8 din analiza de piață, 29.12.2026)
- [x] 📓 Jurnalul de observații (fila „📓 Observații” a grupei): notă de 10–20 s de pe telefon (≤500 de caractere), unul sau
  mai mulți copii, domeniile A–E (aceleași ca la activități), opțional activitatea din săptămâna grupei sau tema; lista pe grupă
  și pe copil, filtru pe domeniu; „🕳️ Golurile” (numere pe copil și domeniu, în ordinea grupei; luna, 3 luni, anul). v138, nepublicat.
- [x] 📋 Fișa de apreciere A / D / Ns în 3 momente (inițială, intermediară, finală), cu observațiile copilului lângă indicatori,
  progresul doar față de copilul însuși, „discutat cu familia”, tipărire pe copil și „toată grupa” (un copil pe pagină).
- [x] 📝 Ciorna Raportului descriptiv (grupa mare și combinată): propoziții fixe pe domeniu și nivel, fără AI, din fișa finală
  (până e completată, din cea mai nouă, spus pe ecran) și din observațiile bifate; text editabil, salvat pe copil; „Ciornă, nu
  este documentul oficial”; tipărire. Demo: 12 observații la grupa mare (+2 la mijlocie), fișa inițială la fiecare copil al
  grupei mari, o ciornă salvată (totul inventat).
- [ ] **De verificat cu o educatoare (structură propusă)**: cei 28 de indicatori ai fișei (scriși de noi după rezumatul Anexei 4
  din `docs/gradinita/A-curriculum-evaluare.md`; textul oficial al anexei nu e în depozit) și propozițiile-tip ale ciornei
  (`server/gradinita-observatii.js`: `INDICATORI`, `construieste`). Aceiași indicatori la toate grupele; la grupa mică și
  mijlocie educatoarea lasă fără nivel ce nu urmărește. De hotărât dacă la mică/mijlocie vrem alt set (Anexa 3 e pentru creșă).
- [ ] **De hotărât (Flavian)**: legăm ciorna de cei 50 de indicatori Realizat/Nerealizat ai formularului CNPEE când avem textul
  oficial al Anexei 1 (acum ciorna urmează doar secțiunile B.1–B.3.2 și „Observații, aprecieri, recomandări”).
- Hotărârile mele (de confirmat cu Flavian):
  - Văd: doar educatoarele grupei și directorul (și directorul școlii coordonatoare, care intră ca director). Nu văd:
    secretariatul, contabilitatea, educatoarele altor grupe, părinții (nicio rută pe pagina părintelui).
  - Scriu (observații, fișă, ciornă): doar educatoarele trecute la grupă; directorul citește (un director trecut la grupă ca
    educatoare scrie). O observație o schimbă sau o șterge doar autoarea.
  - Nimic nu se bifează automat: nici domeniile observației (la o activitate arătăm doar ce domenii susține), nici nivelurile.
  - Golurile sunt despre caiet, nu despre copil: fără ordonare după număr, fără „sub media grupei”.
  - Fișa se ține pe an școlar (septembrie–august); observațiile intră lângă indicatori din anul școlar curent.
- [x] ✅ **Păstrarea datelor** (decizia 6, 01.01.2027; nepublicat; `server/gradinita-pastrare.js`, „📦 Copiii plecați” la
  director). La „A plecat”, un copil cu observații, fișe sau ciorne rămâne doar cu acestea (restul se șterge pe loc, ca înainte);
  se păstrează până la 1 septembrie de după anul școlar următor plecării. Cu 45 de zile înainte pleacă anunțul (pe email la familie,
  dacă a lăsat adresa, și la director); ștergerea vine abia la cel puțin 30 de zile după anunț. Familia își descarcă arhiva (.zip:
  pagină HTML + JSON + fotografiile ei) de pe linkul copilului, doar cu observațiile scrise numai despre copilul ei; directorul
  are arhiva întreagă și „🗑️ Șterge acum”. La after-school copilul plecat se șterge pe loc (nu are observații). Trecut în
  politica de confidențialitate. Rămas: un copil plecat care revine se adaugă din nou (fără „↩︎ revenit”).
- Textul vechi, pentru context: acum observațiile, fișele și ciornele rămân cât copilul e în grădiniță și se șterg
  când copilul e scos (ștergerea copilului le ia cu ea). Propunere: ștergere automată după sfârșitul anului școlar următor celui
  în care copilul a plecat la școală (raportul oficial se arhivează de grădiniță 2 ani, OME 6.584/2024 art. 6, dar acela e pe
  hârtie/CNPEE, nu la noi); de trecut și în politica de confidențialitate (date despre dezvoltarea copilului, acces restrâns).

## 🧸 Grădinița: două produse noi, separate de școală (cerut pe 27.12.2026)
Flavian: „școala și grădinița sunt 2 entități total diferite… odată ce ți-ai ales un branch, să se încarce branch-ul ăla”.
Analiza (4 cercetări, cu surse): `docs/gradinita/analiza.md`, cu anexele A–D în același dosar.
- [x] Analiza: curriculumul și evaluarea oficială, conducerea și piața, aplicația de acasă 3–6 ani, codul existent.
- [x] Hotărârile lui Flavian (27.12.2026), răspunsuri la secțiunea 6 din analiză:
  1. Ordinea: fundația, apoi Acasă faza 0 în paralel cu Grădinița luna 1 („DA”). Fazele cu voce după ce vin creditele: Flavian
     încarcă un cont nou, tot cu 6 milioane de credite („mâine o să încarc alt cont”).
  2. Premium la 3–6 ani: 10 minute gratuite, Premium 15–20 de minute + povestea de noapte + săptămânile tematice + fișele.
     Gratuitul primește și **o poveste pe săptămână (sau altceva) din Premium**, „ca să vadă ce pierde”. Oferta merge doar la părinte.
  3. Fereastra Premium de la CP–IV rămâne cum e („o lăsăm așa”).
  4. Povestea de noapte: separată, doar audio, „pentru început”. Separat: o secțiune de statistici foarte detaliată în panoul
     de administrare (vezi mai jos).
  5. Același Kooli; pentru cei mici „putem să-l facem mai mic” (Kooli mai mic la înfățișare). Numele produselor rămân de lucru.
  6. Cântecele: încercăm întâi cu ce avem (muzică generată); dacă nu-i place, voce înregistrată de un om.
  7. Clipurile „De ce?” și textele de siguranță le verifică o educatoare.
  8. Prețul pentru grădinițe: nehotărât încă.
  9. Pilotul: Flavian are grădinițe pentru februarie–martie.
- [x] **Manualul separat pe produse** (Flavian, 27.12): școala, acasă, grădinița; Kooli răspunde din manualul locului (v135).
- [x] **Statistici de utilizare foarte detaliate în panoul platformei** (Flavian, 27.12): ce secțiune e cea mai folosită și ce
  „hook” putem folosi pentru fiecare familie din planul gratuit ca să treacă la Premium. De ținut: oferta merge doar la părinte;
  datele copiilor sunt agregate și doar cât trebuie; trecute în politica de confidențialitate.
  Gata (v135, nepublicat): „📈 Statistici de utilizare” în meniul Platformă (`server/statistici.js`): secțiunile pe produse, cu
  persoanele unice pe zi (cod scurt, nu id), ofertele Premium pe locuri și pe familii; 120 de zile; în politica de
  confidențialitate (3, 4, 7) și în articolul Premium din manualul familiei. Hotărâre a mea, de confirmat: copilul nu e numărat
  separat (doar prin contul familiei), iar aplicația elevilor de la școală nu trimite nimic.
- [x] Fundația comună (1d70676): `nivel` + `varsta` la copil și „Câți ani are?” la adăugare; tipul organizației la autentificare;
  paginile separate `/mici` și `/gradinita` (service worker, lista fără internet, teste că un produs nu încarcă fișierele
  celuilalt); comutatoarele `ACASA_MICI` și `GRADINITA`, oprite pe live.
- [x] Acasă 3–6 ani, faza 0 (fără voce nouă): ecranul copilului, drumul zilei, cele 5 căsuțe, soarele care apune, povestea
  de noapte (gratuit una pe săptămână), setările părintelui; Kooli spune doar propoziții deja înregistrate.
  Hotărâri mele, de confirmat cu Flavian: la cei mici timpul e **mereu** limitat (și cu Premium: 15 sau 20 de minute); 🔒 se
  ține apăsat 3 secunde, apoi PIN-ul; ora de culcare se alege și din setările celor mici.
- [x] **J2 🧱 Atelierul de construit** (v138, nepublicat; `docs/analiza-piata/jocuri-3-6.md` #3): căsuța 🧱 Construim, cu
  „Construiesc liber”, „Fă ca mine” (10 modele) și „Construcțiile mele”. Hotărâri ale mele, de confirmat cu Flavian:
  **căsuță separată, nu în 🎪 Joacă** (e o joacă deschisă cu galerie, ca 🎨 Colorăm, nu un joc scurt; se încarcă separat);
  fizica e făcută de noi, 2D și deterministă (piesele cad încet, se răstoarnă moale peste muchie, alunecă de pe vârfuri;
  fără bibliotecă și fără WebGL; desenul se oprește când nimic nu se mișcă); la „Fă ca mine” **culoarea nu contează**, doar forma
  și locul, iar construcția întreagă poate fi mutată; la 3–4 ani piesele vin deja întoarse și se lipesc de mai departe;
  construcțiile se păstrează ca date (nu poze), **cele mai noi 30 pe copil** (cea mai veche iese singură, fără să-l întrebăm
  pe copil), iar la sfârșitul minutelor construcția începută se păstrează singură (ca la 🎨). Arcul nu are încă nume rostit
  (de pus „arcul” pe lista de voce). Rămâne: varianta 3D (#25), animalul din album care se mută în casă (după J1).
  ✅ (val2f, după v148) **🧊 Construiesc în 3D** (al cincilea buton din 🧱 Construim): atelierul 3D din 🔧 Piese de construit
  (`piese/atelier.mjs`, opțiunea nouă `simplu`), încărcat doar la atingere: placă de 8 butoni (3–4 ani) / 10 (5–6 ani), 2–3 piese
  mari desenate (fără „2×4”), 6 culori mari, fără niciun text (doar ✋ / 👆), 🧹 cu a doua atingere; se păstrează în galerie ca
  `{ v: 3, piese }` (cel mult 120 de piese, miniatura desenată cu `piese/desen.mjs`). **🐾 Cine locuiește aici?**: după ce
  copilul păstrează o casă (2D: acoperiș/triunghi cu vârful în sus peste alte piese; 3D: ≥3 piese, pereți pe două rânduri),
  alege un abțibild din 📒 Album (animale, păsări, gâze, rața/broasca/lebăda; nu iazul, barca, cuibul, peștele) și animalul stă
  sub acoperiș / în fața casei, păstrat în construcție (`animal`), verificat pe server (doar din albumul copilului; PUT
  `/copii/:id/mici/constructii/:cid/locatar`). Test: `test/mici-atelier.test.js`. Hotărâri ale mele: #25 din analiză
  („Plimbarea prin Poieniță 3D”: lumea 3D în care copilul găsește animalele și deschide căsuța) rămâne separat, la P3; aici
  e construcția în 3D. Butonul 🐾 apare doar dacă albumul are măcar un animal (nu oferim animale pe care nu le-a găsit).
- [x] **J6 🌉 „Azi la grădiniță”** (v138, nepublicat; #10): părintele leagă copilul mic de grupa de la grădiniță (linkul
  paginii copilului + acordul bifat), ecranul copilului arată tema de azi a grupei, jocul zilei din „Ideea zilei” și 1–2 jocuri
  pe aceeași temă; pagina părinților de la grădiniță are invitația. Hotărâri ale mele, de confirmat cu Flavian: am refolosit
  linkul personal al copilului (ca la puntea after-school-ului), dar **fără codul de Premium** (decizia de mai jos, „puntea nu se
  dă încă grădinițelor private”, rămâne) și într-o tabelă separată (`mici_gradinita`), ca acasă să nu ajungă raportul de seară
  sau altceva; spre acasă merg **doar** tema săptămânii din „🗓️ Anul grupei” (prima săptămână nebifată) și ziua (1–5);
  merge la orice grădiniță (de stat sau privată), pentru că nu vinde nimic; jocurile de pe card se deschid doar cu joaca liberă
  pornită; totul e ascuns cât `ACASA_MICI` e oprit. Rămâne: ziua exactă din program (dacă educatoarea a sărit o zi) și
  „Continuați acasă” pentru after-school. ✅ (val1b, după v148) Ziua vine din bifele activităților din „🗓️ Anul grupei”
  (`ziDinProgram`: bifele de azi câștigă, altfel ziua de după ultima bifată, niciodată înaintea calendarului; fără bife,
  calendarul). „📚 Continuați acasă” în cardul centrului din contul familiei: materiile temelor din ultima zi de after-school
  (cel mult două, întâi ce a rămas) deschid harta copilului la materia aceea („🎯 Exersează asta”).
- [ ] Acasă 3–6 ani, fazele 1–6 după ce vin creditele de voce. Lista de înregistrat: `docs/gradinita/voce-faza-1.md`.
- [x] **🌼 Poienița lui Kooli + 📒 Albumul cu descoperiri** și **🧲 Fișa de frigider** (analiza pieței, J1 și J5; v138, nepublicat).
  Serverul: `server/poienita.js` (tabelele `mici_jurnal`, `mici_poienita`), lista: `server/date/poienita.js` (64 de lucruri);
  ecranele: `public/js/mici/poienita.js`, `frigider.js`, `frigider.mjs`; testul `test/mici-poienita.test.js`.
  Hotărâri mele, de confirmat cu Flavian:
  1. Ceva nou apare la **prima și la a treia activitate terminată din zi** (cel mult 2 pe zi), în aceeași ordine pentru toți;
     „terminat” = poveste ascultată până la capăt, joc dus la final (nu oprit de minute), pictură salvată, 5 animale ascultate în Muzeu.
  2. Sosirea se vede când copilul se întoarce acasă (nu întrerupe jocul); 9 lucruri sunt ale anotimpului (omul de zăpadă, cireșele…)
     și vin doar atunci, dar **rămân** și după (nimic nu dispare, nici omul de zăpadă vara).
  3. Copacul și casa lui Kooli cresc în etape: în poieniță se vede etapa nouă, în album rămân toate.
  4. Vizita în poieniță intră în minutele zilei. Copilul alege locul la florile și animalele de pe iarbă și le poate muta cu degetul.
  5. Fișa de frigider e **gratuită** deocamdată (folosește „Ideea zilei”, care e gratuită în 📚 Împreună). În hotărârea 2 fișele
     sunt în Premium: de hotărât dacă fișa săptămânală trece în Premium (cu una pe lună gratuită, „ca să vadă ce pierde”).
  6. Tema fișei: cea aleasă în 📚 Împreună pe dispozitiv, altfel calendarul anului școlar (ORDINEA_ANULUI, pe luni; vara câteva
     teme potrivite). De luni până joi se vede săptămâna trecută; de vineri, cea curentă.
- [ ] Poienița, mai departe: paginile albumului ca scene goale în care copilul lipește liber abțibildurile (propunerea #2),
  animalele din Muzeu „în vizită”, ritualul de final al drumului zilei în poieniță; cuvinte noi de înregistrat (fântâna, podul,
  libelula, „Aici!”) când vin creditele de voce.
- [x] **Conținutul** (Flavian, 27.12: „acum hai să facem și conținut, ca la conținut nu am lucrat absolut deloc”; ales: toate
  patru). Planul și regulile: `docs/gradinita/continut-plan.md`. Gata (v135, nepublicat), doar text, fără voce nouă:
  ☀️ ideea zilei pe 8 săptămâni (40 de zile), 💡 108 activități pentru educatoare + întâlnirea de dimineață și tranzițiile,
  🧼😊🚦 rutine, emoții, siguranță, 📖 40 de povești noi (20 la 3 ani, 20 la 4 ani). Activitățile: „💡 Idei de activități” în
  portalul grădiniței. Restul: „📚 Împreună” în zona părintelui (le citește părintele), până vine vocea.
  Hotărâri mele, de confirmat cu Flavian: „📚 Împreună” e deocamdată **gratuit în întregime** (textul citit de părinte); diferența
  Premium o facem la varianta cu voce de pe ecranul copilului. Săptămâna de început: iarna, toamna, altfel prima.
- [x] **Material pentru 3 luni de pilot** (Flavian, 27.12: „hai să avem material în sKOOLplay pentru grădiniță pentru 3 luni,
  ca să o pot da 3 luni la testare”): 13 săptămâni, aceeași temă și același subiect în aceeași zi la grădiniță și acasă.
  Portalul: **📅 Programul pe 13 săptămâni** (scop, cuvinte, 4 centre, zi de zi întâlnirea + 2 activități + mișcarea + încheierea,
  mesajul pentru părinți trimis ca anunț). Acasă: „Ideea zilei” 13 săptămâni, 24 de povești noi. Decizii: ordinea săptămânilor
  e o propunere, educatoarea alege; primăvara, „Împreună” deschide singur săptămâna „Primăvara”. Plan: `docs/gradinita/continut-plan.md`.
- [ ] Conținutul de mai sus: verificat de o educatoare (hotărârea 7), apoi lista de voce (`voce-faza-2.md`) și ecranele copilului.
- [x] 🧪 Experimentele lui Labo (30.12.2026): 64 de experimente cu lucruri din casă în toate produsele (acasă, /mici, grădiniță, after-school, școala), fișa pentru acasă, câmpul `deCumparat` pregătit pentru experimentele cu cumpărături (mai târziu); `docs/experimente.md`. Publicat în v145.
- [ ] Experimente: vocea lui Labo pentru cele 539 de replici (`docs/experimente-replici.md`, când avem credite); experimentele opționale cu lucruri de cumpărat (Flavian: „experimente viitoare”).
- [x] 🏝️ Ținutul Meșterilor, etapa 1 (motorul Scânteia + insula Câmpia, 4 misiuni, Atelier, salvare offline, premii doar de la server), ascuns după comutatorul `tinutul` (conturile demo îl văd); `docs/motor-scanteia.md`. Publicat în v144.
- [ ] Ținutul etapa 2: compresia pe server, vocile (99 de propoziții Kooli + Ursi, Labo, Frunzi, Globi), insula a doua, vizitele la prieteni, Lumea Cuburilor/Orașul pe motor, Laboratorul, apoi Căsuțele din Poieniță. De hotărât de Flavian: gzip pe server; voci pentru mascote sau doar Kooli; ✨ Pune pe fantomă pentru toți sau doar 6–7 ani; bancă de întrebări separată pentru cufăr.
- [x] 🎭 Teatrul lui Kooli (MVP §7.6, „așa facem”, 30.12.2026): playerul în aplicație, „Norul care bombănea” și „Mărțișorul pierdut”, comutatorul `DESENE` (oprit pentru familii; conturile demo îl văd și pe live, ca să testeze Flavian); `docs/teatru.md`. Publicat în v143.
- Decizie Flavian (30.12.2026): copiii din serial NU primesc vocile Dede și Ailra (sunt vocile lui Kooli), nici Mira. ✅ Ales: **Ana = Amalia** (`1D1BR2SGxr72ra3HeuvX`), **Matei = Mihai Andrei** (`tdTvP98xlO1jnpK9k3dS`) cu tonul ridicat (voce de copil, ffmpeg; rețeta în `docs/teatru.md`). ✅ Înregistrate cele 14 replici ale lor din cele 2 episoade (~280 credite). Voice Design pentru voci de copil e refuzat de ElevenLabs. Puse în `public/js/teatru/catalog.mjs`, `docs/teatru.md`, `docs/desene-animate.md`.
- Decizie Flavian (30.12.2026): Ursi e adult (bucătarul orașului) și are voce groasă. ✅ Ales: **Ursi = Livox Resonance** (`em7RVQKNquZP4In6lbBA`), **Zum = Madie** (`QGk6UMZazFYyWEsvSHfA`) cu tonul ridicat, **Bombănel = Bogdan, melancolic** (`5asM3ZxsegvXfXI5vqKQ`) cu tonul ridicat (voce de copil). ✅ Înregistrate cele 12 replici ale lor din cele 2 episoade (~260 credite). ✅ Apoi, la cererea lui Flavian, și replicile lui Kooli (Geo), Inimi, Bufi, Banu și cântecelul Anei (21 de replici, ~650 credite): **toate cele 48 de replici din cele 2 episoade au voce**.
- [x] Desene: vocile tuturor celor 48 de replici din cele 2 episoade (30.12.2026, pe ramură; intră pe live la următoarea publicare).
- [ ] Desene, rămas: exportul MP4 pe server. De hotărât de Flavian: cine cântă genericul, stilul 2D, numele pe corp.
- [ ] 🌐 Limbile (decizia lui Flavian 30.12): faza 1 ro/en/fr/hu **gata în v142** (fundația, selectorul, limba în cont, ~650 de texte pe limbă: meniuri, butoane, erori comune; `docs/limbi.md`). De tradus restul catalogului pe loturi (≈10 500 texte × 3 limbi, maghiara întâi; `node scripts/limbi-acoperire.mjs hu --lot D2`); faza 2: manualul, emailurile, conținutul (maghiara întâi pentru școlile cu predare în maghiară), lunile/datele, textele cu gen lipit (`adăugat{1}`), jocurile clasice din `public/games/`, împărțirea dicționarului pe produse; apoi traducerea automată a textelor scrise de oameni („tradus automat”, „vezi originalul”).
  - ✅ Maghiara, interfața (31.12.2026, pe ramură): toate loturile traduse (F, B, C, D1, A, E, D4, D2, D3), 13 793 din 15 029 texte (92%). Ce rămâne în română e cu bună știință (ilustrațiile, literele românești, cuvintele de import, articolele bugetare, adeverințele, mesajele pentru programatori, textele cu gen lipit): lista în `docs/limbi.md`, „Glosar maghiar”. Glosarul maghiar e în `docs/limbi.md` („Glosar maghiar”). Decizii: adulții cu „Ön”, copiii cu „te”; after-school rămâne „after-school”, educatoare = „óvónő”; acronimele statului și numele (Kooli, PRIMII) rămân.
  - ✅ Maghiara, completarea (31.12.2026): textele noi (integrame, cele șase jocuri de masă, „Gata pentru CP”, „Citesc cu voce tare”, emailurile familiei, tabăra after-school-ului, atelierul 3D din /mici, harta A3, ghicitorile, Cercetașul) traduse: 14 690 din 16 040 (91,6%). Decizie: textul ghicitorilor, activitățile „Gata pentru CP” și fișele/clipurile Cercetașului sunt conținut (în `EXCLUSE`), ca poveștile; jocul grupei (propozițiile de ordonat, animalele) rămâne în română. Cheile vechi din `hu.json` (21) rămân: unealta nu le scoate.
  - [ ] **De citit de un vorbitor nativ** (un învățător sau o educatoare din școlile cu predare în maghiară) înainte să folosească școlile maghiara: formulările, lungimea butoanelor, termenii din glosar. Scris și în articolele „Cum schimb limba aplicației?”.
  - [ ] De reparat în cod, ca să se poată traduce: textele cu gen lipit (`adăugat{1}`), cele cu genitiv românesc pus în loc (`alCui(...)`, „lui/ei”) și fragmentele de propoziție; acum rămân în română.
- [x] Hotărât de Flavian (30.12): planul gratuit acasă are **15 minute pe zi** (în loc de 10), peste tot (școlari și 3–6 ani).
- [x] Hotărât de Flavian (30.12): reclama 2 rămâne cu ochii căprui și pronunția „scul-plei”; Kooli încheie cu **„Învățăm prin joacă!”** (nu „Învățăm jucându-ne!”). Fără sigla sKOOLvers în reclame.
- [x] Hotărât de Flavian (30.12): reclama 1, imaginile lui pentru cadrele 01–05 rămân cum sunt: husa verde cu albastru în cadrul 02, scrisul „GRĂDINIȚA” cu curcubeu pe clădire. Scenariul nu se modifică. ✅ Refăcut finalul cadrului 05: educatoarea e ca în fișă (blondă, coc, ochelari, cardigan liliachiu, pantaloni gri, ecuson), Maria are rochița galbenă cu buline, ciorapi albaștri, geaca roz și ghiozdanul turcoaz (așa rămâne în toate cadrele). ✅ Refăcut și începutul cadrului 05; cadrele 01–05 sunt gata.
- [x] Stilul „Kooli magic” (reclama făcută de Flavian, 80 s, Veo): promptul pentru Gemini în `docs/reclame/stil-kooli-magic-gemini.md` (stil, Kooli, reclama în 10 clipuri, promptul-generator pentru reclame noi).
- [x] Hotărât de Flavian (30.12): experimente cu lucruri de cumpărat, opționale și marcate „⚠️ s-ar putea să nu găsești tot în casă”: **mai târziu** (datele au de pe acum câmpul `deCumparat`).
- [x] Hotărât de Flavian (30.12): grădinița, after-school-ul și Acasă 3–6 ani **pornesc pe live** în v141 („tot ce dezvoltăm
  apare pe live, ca să putem testa”). Punctul de mai jos rămâne de făcut înainte de lansarea publică.
- [ ] Înainte să pornim `ACASA_MICI` pe live: politica de confidențialitate pomenește copiii de 3–6 ani (doar prenume și vârstă)
  și o educatoare verifică textele (hotărârea 7).
- [x] Grădinița, luna 1: grupe, personalul (invitații), copiii (și din Excel), biletele cu QR pentru părinți, prezența cu avizul
  epidemiologic, anunțuri cu confirmarea citirii, cererile familiilor (absență, învoire, cine îl ia azi), meniul cu alergeni,
  alergiile cu acces restrâns, tabelul lunar pentru hrană, pagina părinților fără cont, grădinița demo, „❔ Cum fac?”.
  Hotărâri mele, de confirmat cu Flavian: părinții intră cu linkul copilului (fără cont, ca la școală); contabilitatea vede doar
  tabelul lunar de prezență; secretariatul nu vede alergiile; absența rezolvată se trece singură la prezență.
- [ ] Grădinița: luna 2 (hrana și restituirile; jurnalul de observații făcut în v138), luna 3 (planificare, portofoliu,
  înscrieri, pilot; ciorna Raportului descriptiv făcută în v138).
- [ ] De verificat pe teren (secțiunea 7 din analiză): cele 18 documente, banii de hrană și DAS, ROFUIP pentru preșcolar.

## 🏫 Grădinițe private, after-school și biroul grădinițelor de stat (cerut pe 27.12.2026)
Flavian: „să te uiți și la partea de contabilitate… facturi… ce-au de trimis la ISJ-uri” și o analiză exhaustivă pentru
grădinițele private și after-school-uri (comun/diferit, avantaje, hook-uri, raportul zilei cu AI, jocuri, vânzarea aplicației
de acasă). Sinteza: `docs/privat/analiza.md`, cu documentele E (private), F (after-school), G (biroul de stat), H (codul).
- [x] Analiza (4 cercetări, cu surse; site-urile de presă și instituții au fost blocate de rețea, cifrele sunt din căutare).
- [x] **Hotărârile lui Flavian** (27.12.2026, la secțiunea 11 din sinteză):
  - Ordinea: biroul grădinițelor de stat și after-school-ul în paralel („DA”).
  - Raportul de seară cu AI (educatoarea/animatorul bifează, AI scrie 3–5 rânduri, omul verifică și trimite, plus 2 întrebări
    pentru drum și un joc de 5 minute acasă): „îmi place direcția”.
  - Modelul AI pentru rapoartele centrelor: cel mai ieftin recomandat („nu avem nevoie de putere mare”) → Haiku 5.5
    (`claude-haiku-5-5`). La școală rămâne cum e (RAPORT_ZILNIC_MODEL).
  - Codul de la centru: „credite pentru centru, care se traduc în reducere la abonament” (nu comision în bani).
  - Prețul pentru centre: pachet, cel puțin la început, până încep să-l folosească.
  - Piloții (after-school, grădinițe private) și contabilul de grădiniță: le caută Flavian („încă nu am”).
  - Calculul hranei: „hai să-l facem” acum, fără contabil: reguli puse de grădiniță, tabel de lucru, luna închisă de contabil.
- [x] **Biroul școlii deschis grădinițelor de stat** (Flavian, 27.12: „să adaugi asta și la grădinițele de stat”), v135:
  „🗂️ Biroul și contabilitatea” în portal → registru, pontaj, documente, ALOP/CFP, CAB, OPME, Forexebug, EduSAL, rapoarte;
  educatoarele: pontajul și plata cu ora. Hotărâre a mea, de confirmat: îl văd toate grădinițele (și cele arondate, care de obicei
  țin biroul la școala coordonatoare); legătura structură–școală vine separat.
- [x] A1–A3 (v135): **🍲 Porțiile pentru mâine**, **💰 Hrana pe lună** (tarif pe zi pe program, reportul zilelor absente:
  anunțate la timp / toate / niciuna, ora-limită, zile libere, scutire %, corecția zilelor, închiderea lunii de contabil,
  bilete de plată, bifa „Plătit”) și **💰 Cât aveți de plată** pe pagina părintelui (doar lunile închise).
  De verificat cu un contabil de grădiniță, când îl găsește Flavian: regula reportului (luna următoare, cum e acum),
  rotunjirea, tariful diferit pe grupă, alocația de hrană de la stat (nu e în calcul).
- [x] **🌙 Raportul de seară la grădiniță** (v135): ziua grupei + bife la copil → propunere AI (Haiku 5.5, `CENTRE_AI_MODEL`)
  cu 3–5 rânduri, 2 întrebări pentru drum și un joc de 5 minute; educatoarea verifică și trimite; pagina părintelui.
  Motorul AI pentru centre e comun (`server/ai-centre.js`): îl folosește și after-school-ul.
- [x] A. Legătura structură–școală coordonatoare (v135): codul de legare din portalul grădiniței, legarea din biroul școlii,
  directorul/secretariatul/contabilitatea școlii intră cu același rol. Decizii luate de mine: acordul ambelor părți (codul îl
  dă grădinița, îl scrie directorul școlii); profesorii școlii nu primesc nimic; oricare director o desface; demo doar cu demo.
  De confirmat cu un contabil: dacă biroul (registrul, ALOP etc.) al structurii trebuie ținut separat în același cont al școlii.
- [x] B. After-school, pachetul 1 (v135, gata):
  - [x] AS1. Fundația: produsul `after_school` (comutator `AFTER_SCHOOL`, oprit pe live), pagina `/after-school`, portalul comun
    cu grădinița (`public/js/centru/`, cuvintele în `cuvinte.js`), copiii cu clasa și școala, prânzul și gustarea, manual separat,
    demo „Ghiozdanul vesel”. Decizii luate de mine: fără vârstă la after-school (doar clasa); grupele n-au nivel/program;
    fără hrana pe lună și fără biroul de stat; avizul epidemiologic nu apare (e regula grădinițelor).
  - [x] AS2. Sosirea, plecarea și cine îl ia: fila „🚪 Sosire și plecare”, lista persoanelor autorizate, atenționarea la
    plecare, pe pagina părintelui orele de azi și lista. Decizii luate de mine: aplicația atenționează, nu blochează plecarea
    (decizia rămâne a omului de la after-school); telefonul persoanei îl vede doar personalul; corecturi cel mult 7 zile în
    urmă; sosirea îl trece și prezent. Doar la after-school deocamdată (se poate deschide și grădinițelor, dacă vreți).
  - [x] AS3. Temele pe copil: fila „📚 Temele”, materiile după clasă, gata/parțial/rămâne pentru acasă, ajutorul, nota pentru
    familie, „Nu are teme”; pe pagina părintelui „📚 Temele de azi”. Decizii luate de mine: fără note și fără comparații (nu e
    catalog); cardul copilului se face verde doar când toate temele sunt gata, altfel rămâne neutru (fără roșu pentru „parțial”).
  - [x] AS4. Raportul de seară after-school: aceeași filă „🌙 Raportul de seară” ca la grădiniță, cu bifele after-school-ului
    (concentrat la teme, a citit cu plăcere, s-a grăbit, a avut nevoie de o pauză…), temele notate intră singure în propunere,
    două întrebări pentru drum și „🏡 Seara, 10 minute acasă” (activități fără ecran, separate pentru CP–II și III–IV). AI-ul e
    modelul ieftin al centrelor; fără nume, fără note și comparații; animatorul citește și trimite. Fără cheie: șablon.
  - [x] AS5. Puntea spre acasă: codul centrului (zile de Premium pentru familie, o singură dată, fără Stripe), legarea copilului
    de la centru în aplicația familiei (cardul cu raportul de seară), cifrele și creditele pentru administratorul centrului,
    tabelul codurilor în panoul platformei. Decizii luate de mine: **30 de zile** implicit (7–90 din panou); codul centrului
    demo începe cu DEMO și nu dă zile; doar after-school-ul are cod (grădinițele de stat nu); un credit = o familie adusă cu
    abonament plătit. **De confirmat de Flavian: 10 credite = o lună gratuită** (`CREDITE_PE_LUNA` în `server/centru-cod.js`).
    Rămân pentru mai târziu: reducerea în procente prin Stripe, notificările „centru” pe email și telefon, „Continuați acasă”
    cu lecția potrivită temei de la after-school.
- [x] C. Grădinița privată: setarea „⚙️ Tipul grădiniței” (doar directorul grădiniței; nu și cine intră prin școala
  coordonatoare; o structură legată nu devine privată), biroul doar cu pontajul, fără legătura cu școala. Decizii luate de mine:
  **puntea spre acasă (codul centrului) nu se dă încă grădinițelor private**, pentru că aplicația de acasă pentru 3–6 ani
  (ACASA_MICI) e oprită pe live; masa și somnul sunt deja în raportul de seară; **„pachetul pentru angajator” rămâne pentru mai
  târziu** (are nevoie de facturi și e-Factura, adică documente oficiale).
- [x] E. Situația lunară de plată (privat): taxa lunară pe program, adunată la masă, cu reducerea în procente pe tot; biletele și
  pagina părintelui arată taxa. Tabel de lucru, nu factură. ~~Plata lunară la after-school rămâne pentru mai târziu.~~
  **Făcută în v138 („💳 Încasările”, P1-4 din `docs/analiza-piata/after-school.md`)**: abonamentul pe programul copilului
  (complet / scurt / doar teme), masa din prezență cu reportul de la grădiniță, opționalele cu preț pe lună, reducerea pentru
  frați, „Cât aveți de plată” la familie și CSV-ul pentru facturare (SmartBill, Oblio). Decizii luate de mine: reducerea pentru
  frați se scade doar din abonament (nu din masă și opționale) și se bifează la copil („are frate înscris”), pentru că nu avem
  familii legate între copii; fără plată online, fără e-Factura și fără remindere (P1-1, notificările, nu sunt gata).
  Tot în v138, **🔐 codul de predare** (P1-3): cod de 4 cifre pe persoană + cod de o zi de la părinte; codul e păstrat pe
  server (ca să-l poată vedea familia oricând), dar nu ajunge niciodată la personal. Rămâne pentru mai târziu: QR-ul pe
  pagina familiei (are nevoie de un cititor în portal) și trimiterea codului de o zi prin notificare. ✅ (val1b, după v148)
  „▦ QR” lângă fiecare cod (pe pagina familiei), „📷 Scanează” în fereastra plecării (doar unde browserul are BarcodeDetector;
  camera permisă doar pe `/after-school`, nu pe pagina familiei), „📤 Trimite” la codul de o zi și notificarea „🔐 Cod de o
  zi” (tipul nou `predare`, doar la familie; ștergerea codului o retrage).
- [x] **📚 Opționalele și 💵 plățile primite** (Flavian, 29.12.2026: „situația lunară de plată… cu legătură directă către
  părinți, să vadă exact cât au plătit, ce au plătit, care sunt opționalele… directorul poate adăuga opționalele cu o descriere
  și cu cost și la fiecare elev să adauge programul”). Făcute în v138, la after-school și la grădinița privată. Decizii luate
  de mine:
  - Opționalele rămân în tabelul de după (`as_cluburi`, cu coloane noi: descrierea ≤ 300 de caractere, orarul ca text liber,
    cine îl ține doar cu numele, vârsta/clasele ca text), nu un sistem paralel. **Grădinița de stat nu are opționale** (rutele
    răspund 404, calculul le ignoră, pagina familiei nu le arată); dacă trece la privată, le primește.
  - La grădinița privată programul se poate alege și pe copil (implicit „Ca grupa”); reducerea pentru frați rămâne doar la
    after-school (la privată se folosește reducerea în procente, ca până acum).
  - Plățile se trec doar într-o lună închisă (suma, ziua – implicit azi, nu în viitor –, numerar / card / transfer bancar,
    nr. chitanței sau al facturii, o notă internă pe care familia nu o vede). Cel mult 20 pe lună pe copil. Le trec
    directorul/administratorul și contabilitatea; secretariatul/recepția le vede; educatoarele/animatorii nu văd nimic.
    Plățile sunt și la grădinița de stat (au înlocuit bifa „Plătit” la toate trei).
  - Bifa veche „Plătit” (`platit_la`) devine, la prima citire a lunii, o plată cu toată suma, „Fără detalii”; `platit_la`
    rămâne „plătit tot” (ziua ultimei plăți), ca restul codului să citească la fel. Ruta veche a bifei merge în continuare.
  - Redeschiderea lunii e blocată cât are plăți: întâi se șterg (ștergerea rămâne în jurnalul de activitate).
  - Luna închisă păstrează fiecare opțional cu prețul de atunci (`gr_hrana_plata.cluburi_json`); lunile închise dinainte
    au doar totalul și numele (apar ca „Opționale (Engleză, Șah)”).
  - Pe pagina familiei, „Celelalte opționale” sunt strânse și descrise neutru, fără butoane de cumpărare și fără numărul
    sau numele altor copii.
  - Demo: doar after-school-ul demo primește opționale și plăți (grădinița demo e de stat, structură a școlii demo).
  - [ ] Rămân pentru mai târziu: opționalele și programul și în fișa copilului din grupă (acum sunt în tabelul lunii și în
    „👥 Copiii înscriși”); chitanța tipărită din aplicație (ar fi un document oficial: nu o facem fără hotărârea lui Flavian);
    remindere pentru restanțe (notificările nu sunt gata).
    ✅ (val4a, după v149) Programul și opționalele (doar numele) sub fiecare copil, în fila „👧 Copiii” a grupei; le vede și
    educatoarea / animatorul (fără prețuri). ✅ Chitanța tipărită (decizia lui Flavian, 01.01.2027): „🧾 Chitanță” lângă plată, la
    grădinița privată și la after-school (nu la grădinița de stat). Decizii luate de mine: seria implicită = inițialele centrului,
    numerele la rând pe serie (primul număr se poate alege), datele centrului (denumirea, CUI, sediul) la „🧾 Chitanțele”;
    chitanța păstrează datele de la emitere; o plată ștearsă își anulează chitanța și numărul nu se refolosește; dacă plata nu avea
    nr. de document, primește „SERIE NR” (îl vede familia). Emit directorul/administratorul și contabilitatea; secretariatul /
    recepția doar retipărește. Rămân: remindere pentru restanțe.
- [x] D. Jocul „după teme” pe grupe amestecate (fila „🎲 După teme” la after-school; codurile de la centru sunt gata în AS5).
  Decizii luate de mine: steluțele sunt ale echipei și nu se salvează (fără clasamente, fără date noi despre copii); 15 minute
  pe tabletă, apoi un joc fără ecran; întrebările doar din lecțiile De bază, fără cele cu sunet; fără vocea dispozitivului
  (animatorul citește la CP și clasa I). **Doar la after-school**: pentru grădiniță (3–6 ani) nu avem încă întrebări potrivite.
  Rămân pentru mai târziu: „mesajele” din pachetul D (notificările centrului către familii, pe email și telefon).

## 🔔 X1. Notificările familiilor (grădinița, after-school-ul, școala), din `docs/analiza-piata/README.md` (v138)
- [x] Pe pagina părinților cu linkul copilului (`/gradinita/p/…`, `/after-school/p/…`, `/parinte/…`): cardul „🔔 Notificări”,
  clopoțelul cu necitite, **✓ Marchează citite**, **⚙️ Ce notificări primiți**, **🔔 Primiți notificări pe telefon** (Web Push,
  mai multe telefoane, **🔕 Opriți pe acest telefon**). Codul: `server/notificari-familii.js`, `public/js/notificari-familie.js`,
  testul `test/notificari-familii.test.js`.
- Evenimentele: a sosit (din sosirea cu ora sau din prezența de azi, o dată pe zi), a plecat (ora și cine l-a luat), raportul de
  seară / al zilei trimis, anunț nou (grupă, clasă, centru, școală), răspuns sau stare nouă la o cerere, mesaj de la învățător
  (școala), luna închisă cu suma de plată și plata primită (grădinița și after-school-ul). La școală, aceleași vești pleacă și în
  aplicația pentru familii, ca înainte (`legatura.anuntaFamilia`, acum cu `tip` și `cheie`).
- Decizii luate de mine: **notificările se șterg după 90 de zile** (trecut și în politica de confidențialitate); preferințele sunt
  pe link (familia), nu pe telefon, și opresc și lista, și telefonul; o singură notificare pentru același lucru (cheie unică), iar
  una actualizată (raport retrimis, oră corectată) nu mai sună; ce se anulează (sosire, plecare, anunț șters, lună redeschisă, plată
  scoasă) se retrage; **cel mult 20 pe telefon pe zi** pe familie (restul doar pe pagină); cel mult 10 telefoane pe link; un link nou
  oprește telefoanele abonate cu cel vechi; textul de pe telefon e scurt (fără numele de familie al copilului).
- **Telefonul doar cu cheile VAPID în variabilele serverului** (`VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, opțional `VAPID_SUBJECT`,
  de forma `mailto:…`): fără ele, butonul nu apare și merge doar lista de pe pagină. Aplicația pentru familii folosește aceleași chei
  când sunt puse (fără ele își generează cheile în bază, ca până acum). **De făcut de Flavian: cheile puse în Render** (se generează o
  dată, de exemplu cu `npx web-push generate-vapid-keys`; dacă aplicația de acasă are deja chei în bază, se pun acelea, ca
  telefoanele abonate să meargă mai departe: le vede administratorul în panou).
- [x] ✅ (val2e, după v148) **✉️ Pe email**, pentru familiile fără aplicație: pe pagina copilului (grădinița, after-school-ul,
  școala), la „🔔 Notificări”, familia își scrie adresa (sau o ia din cererea de înscriere) și o confirmă din emailul primit
  (`/email-familie/<jeton semnat>`: linkul doar arată, butonul confirmă). Codul: `server/notificari-familii.js` (partea ✉️),
  `server/routes/email-familie.js`, testul `test/notificari-email.test.js`. Prin `server/email.js` (Brevo; fără chei doar se notează).
  Decizii luate de mine: **un singur email pe zi, seara (după ora 19), cu ce e nou și necitit pe pagină** (rezumatul zilei), nu câte
  un email pe veste; implicit („auto”) doar dacă familia nu are niciun telefon abonat, cu alegerea „Mereu” / „Deloc”; ce e oprit la
  „⚙️ Ce notificări primiți” nu intră nici în email; **codurile de predare (🔐) nu pleacă niciodată pe email**; în email doar
  prenumele copilului și vestea; fiecare email are „Nu mai primesc emailuri” (semnat, și ca antet List-Unsubscribe); cel mult 3
  emailuri de confirmare pe zi; un link nou al familiei cere adresa confirmată din nou; centrele și școlile demo nu trimit nimic;
  secțiunea apare doar dacă serverul trimite emailuri (`BREVO_API_KEY`, `EMAIL_FROM`). Codul de o zi (🔐) era deja notificare.
- [x] ✅ (val2e, după v148) **⏰ „Copilul nu a ajuns încă”** (grădinița și after-school-ul): ora obișnuită de sosire, opțională, pe
  copil (🕗 la „🚪 Sosire și plecare” sau de familie, pe pagina ei). Într-o zi de lucru (fără weekend și zilele libere ale centrului),
  la 15 minute după ora lui, copilul nenotat (nici sosit, nici prezent sau absent), fără absență/învoire anunțată și (la after-school)
  fără tură de preluare în ziua aceea, apare cu „⏰ Nu a ajuns încă” în grupă și pe prima pagină (cardul se actualizează singur la 3
  minute). Decizie luată de mine: **întâi doar personalul, în portal; familiei nu i se trimite nimic automat** (omul de la centru
  hotărăște dacă sună). Alerta ține 3 ore de la ora obișnuită (apoi rămâne doar „📋 Prezența de azi nu e notată”).

## 🗺️ Expediția grupei (after-school) și a clasei (școala), v138 (29.12.2026)
- [x] Hărți: „Expediția prin România” (36 de opriri după plecare, de la București la Alba Iulia) și „În jurul lumii” (30 de opriri);
  desenate din cod (SVG), fiecare oprire cu o informație adevărată și simplă și cu „provocarea opririi” (o activitate fără
  ecran, pentru toată grupa: cântec, joc de mișcare, 5 minute de vorbă, desen). Date: `server/expeditie-harti.js`.
- [x] Decizie: pașii nu se salvează, se calculează din datele existente (ca mascota). After-school: ziua cu prezența notată
  și cel puțin un copil prezent; ziua în care cel puțin jumătate dintre copiii cu teme notate (minim 3) le-au terminat; o rundă
  din „🎲 După teme” (de la 3 răspunsuri; se notează doar numărul rundelor pe zi, nimic despre copii). Școala: un joc
  terminat cu clasa, o lecție animată predată, o zi în care cel puțin jumătate din clasă a răspuns în aplicație, ziua în care
  jumătate din clasă a terminat testul săptămânii. Fiecare sursă: cel mult un pas pe zi; din aplicație cel mult 3 pe zi.
- [x] Decizie: 12 pași = o oprire (o grupă care vine zilnic ajunge cam la 20–30 de opriri până în iunie). Pașii de mână:
  1 sau 2, cel mult 2 pe zi, cu motiv (3–120 de caractere); motivul cu numele unui copil e refuzat; totul în jurnalul
  activității. Opririle de mai departe sunt surpriză (se vede doar numele următoarei). La 1 septembrie drumul pornește de la capăt.
- [x] Roluri: after-school — animatorul grupei și administratorul aleg harta și adaugă pași, recepția doar vede; școala —
  harta o alege învățătorul clasei sau directorul, pașii îi poate adăuga orice profesor al clasei.
- [x] Familiile: un singur rând pe pagina copilului („Grupa/Clasa a ajuns la …”, cu imaginea opririi), fără nimic despre copil.
- [x] Demo: „Grupa CP–II” din after-school-ul demo e pe la jumătatea drumului prin România; „Grupa III–IV” își alege harta în
  prezentare. Școala demo: clasele I (România), a II-a (În jurul lumii) și a III-a (România) au pornit.
- [ ] De discutat cu Flavian: rândul expediției în raportul de vineri al familiilor și în raportul de seară (acum doar pe pagina copilului).
- [x] ✅ (val1a, 31.12) Zilele de la școală se iau acum după ora României (`ziRoDin` în `server/expeditie.js`, pe ore, și vara, și iarna).
- [ ] Mai multe hărți (Europa, „Drumul poveștilor”), dacă Flavian le vrea.

## 🎮 Conținutul jocurilor: analiza 2027 (Flavian, 29.12.2026)
Cerut: o analiză nouă (România și internațional) și lista cu ce mai putem îmbunătăți, cu accent pe conținutul jocurilor și
activităților existente. Gata: `docs/analiza-piata/continut-jocuri-2027.md` (inventarul numărat, 20 de aplicații
internaționale și 10 românești, auditul fiecărui joc, 25 de propuneri pe ramuri).
- [x] Flavian alege ce pornim: **„Hai să începem cu primele 10 propuneri în ordinea aleasă de tine”** (29.12.2026, după v138).
  Ordinea: 1. Ș1 formatele noi din bancă · 2. G1 poveștile săptămânilor 14–36 · 3. F1 nivelul potrivit, singur · 4. Ș2 amestecul
  săptămânii · 5. Ș4 + G3 pachetele de sezon (întâi Mărțișorul) · 6. G2 Jocul grupei v3 · 7. F2 Lumea Cuburilor, 60 de provocări ·
  8. A2 primul kit de club (șahul) · 9. M1 + M4 Joacă mai bogat și drumul zilei variat · 10. F4 șah, centurile 6–8.
  Lucrate în două valuri de câte 5. **Publicate pe live în v139 (29.12.2026, verificat: VERSIUNE 139, `jocuri-v139`).**
  Hotărârile lui Flavian: basme populare și fabule vechi repovestite, pe lângă poveștile noastre; pachetele de sezon încep cu
  sărbătorile fără caracter religios (Mărțișorul, 1 Decembrie, 24 Ianuarie, 8 Martie, Ziua Pământului, 1 Iunie, Ziua Recoltei);
  fără voce nouă (nu avem credite); Liga săptămânii scoasă, clasamentul clasei pornit doar de învățător.
- [x] **Toate cele 10 gata** (29.12.2026), adunate pe ramura de lucru, `npm test` 458/458; secțiunile de mai jos
  (Ș2, F1, G1, Ș4 + G3, Ș1, A2, G2, F2, F4, M1 + M4) au detaliile și ce rămâne de hotărât. Nepublicate.
- [x] **Hotărât de Flavian (29.12.2026)**: „🏅 Cei mai rapizi dintre prieteni” de la Traseul cu obstacole: **„Da, scoatem”**
  (făcut în v139: recordul tău + „👋 Prietenii care l-au terminat săptămâna asta”, fără timpi și locuri; la fel la traseele
  prietenilor). Basmele populare din domeniul public: **„Da, le repovestim”** (cu cuvintele noastre, fără sânge sau moarte,
  păstrând doar firul poveștii; intră la G1/M3/F5). Concursul național: **„Rămâne cum e acum”**: excepție de la regula „fără clasament” (concurs anunțat, cu premii):
  primii 10% trec în semifinală, primii 50 în finală, clasamentul finalei rămâne.
- [x] Sărbătorile religioase în pachetele de sezon: rămân deoparte deocamdată (Flavian, 29.12.2026: „Da”).
- [ ] **De hotărât (Flavian)**: ce platformă era „Edus” (căutarea nu a găsit-o); ordinea vocii când vin creditele (propunerea: poveștile de 5–6 ani).
- [x] **Răspunsurile lui Flavian la întrebările celor 10 propuneri (29.12.2026, al doilea rând)**:
  - G1: cartonașe și pentru cele 64 de povești din săptămânile 1–13: **„DA”** (de făcut, v139). Mai multe povești în
    săptămânile 14–36: **„MAI MULTE, cel puțin 5 ca să avem conținut”**: luat ca cel puțin 5 pe vârstă (3 ani și 4 ani) în
    fiecare săptămână 14–36, adică 4 noi pe vârstă pe săptămână (184 de povești; făcut, v139: vezi G1).
  - Ș1: formatele noi rămân ~40%: **„Da, hai să testăm să vedem cum este”**; bonusul de +1 la Spânzurătoare: **„Da”**.
    Ordonarea propozițiilor (doar ordinea din bancă e bună): „Nu înțeleg întrebarea”, lămurit în chat, apoi: **„Da, dar și
    propoziții mai complexe, tot așa cu literă mare la primul cuvânt și punct la ultimul, ca să fie mai ușor”**. Făcut (v139):
    propoziții mai lungi pe clase (CP până la 5 cuvinte, clasa a IV-a până la 12), sub cuvinte scrie „💡 Începe cu cuvântul
    cu literă mare. Termină cu cuvântul cu punct.” și nu se mai iau din bancă propoziții cu un alt cuvânt cu literă mare
    (un nume la mijloc ar încurca indiciul). Se socotește tot ordinea din propoziție.
  - A2: cele 4 kituri scurte trec la 8 ședințe: **„Tot de 8”** (de făcut). Diploma doar după ultima ședință: **„Da”**.
  - G2: butoanele de mișcare și la grupele fără programul pe an: **„Da”** (de făcut).
  - F2: planurile prietenilor (1 bănuț, cel mult 2 pe zi, 10 planuri pe zi): **„Da”**; căsuța de lemn legată de „Șindrila”:
    **„Da”**; cuburile primite ca premiu pe insulele grele: **„Da, mărim”** (făcut în v139, vezi F2).
  - F4: centurile mov, maro, neagră: **„Da”**.
  - Ș4 + G3: fără Crăciun și Paște deocamdată: **„Da”**; pachetele stau la „Tradiții românești”: **„Da”**; testele de unitate
    nu iau întrebări din pachete, rămâne așa?: **„Nu”**: testele de unitate iau și întrebări din pachete (făcut în v139,
    vezi Ș4 + G3).
  - „🏆 Liga săptămânii” (clasamentul pe puncte din grupul de prieteni): scoatem? **„Perfect”**: se scoate (făcut în v139,
    vezi „🏆 Liga săptămânii scoasă” mai jos).

### Ș2. 🔁 Amestecul săptămânii (v139)
- [x] Butonul **„🔁 Amestecul săptămânii”** pe pagina clasei (cardul „▶ Joacă cu clasa”), mereu acolo; vinerea evidențiat,
  cu „Vineri e ziua amestecului” (fără presiune, fără serii).
- [x] Lecțiile (`server/amestec.js`, `GET /api/classes/:id/amestec`): predate acum ~1 săptămână (4–10 zile), ~3 săptămâni
  (17–25 zile), ~2 luni (49–63 zile), din lecțiile animate predate la tablă, „Am predat azi”, lecțiile folosite cu clasa în
  jocuri/teme/fișe și planificarea calendaristică salvată (lecțiile unității împărțite pe săptămânile ei); plus lecțiile grele
  (sub 70% corecte în ultimele 90 de zile, aceleași date ca „Ce le e greu elevilor”). Ținta 14: 4 + 4 + 3 + 3, materiile
  amestecate. Istoric subțire: completează cu alte lecții predate (cu vechimea lor); sub 4 lecții, amestec din materii.
- [x] Fereastra cu motivul fiecărei lecții, fără nume de copii; doar profesorii clasei și directorul (testul
  `test/amestec-saptamanii.test.js`).
- [x] Jocul: unul din cele 13 care folosesc lecțiile alese (implicit Escape Classroom, toată clasa); lecțiile trec prin
  „Ce exersăm azi?” (lecțiile din programă fără loc în lista de acolo se păstrează cu titlul lor). Reparat în treacăt:
  „▶ Exersează” din raport nu mai pierde lecția când ultima alegere a clasei era „Amestec din materii”.
- [x] **Hotărât (Flavian, 29.12.2026)**: la „Tu ce ai alege?” → rămâne **Escape Classroom, pornit „Fără grabă”**; la
  „Ce facem azi” de vineri + Testul săptămânii → **„da”**. Făcut:
  - jocul pornit din amestec începe cu durata 0 („🔁 Fără grabă”, fără ceas), la orice joc din listă (durata e comună, în
    `public/games/shared/joc.js`): un semn de o singură dată (`jocuri:amestec-fara-graba`: clasa, jocul, ziua), pus de
    „▶ Mai departe” și consumat la „▶ Pornește jocul” (`faraGraba` în `jocuri:mod-intrebari`); o durată aleasă pe ecranul
    jocului rămâne doar pentru jocul acela, iar `jocuri:durata` (alegerea obișnuită) nu se schimbă;
  - „📋 Ce facem azi”, vinerea: butonul „➕ Adaugă amestecul săptămânii” (nu se pune singur, nu se bifează singur) adaugă
    pasul „🔁 Amestecul săptămânii” (15 min, link `/clasa/:id/amestec`); pe tablă, „▶ Deschide” deschide fereastra amestecului;
  - „🏆 Marea provocare a săptămânii” (`server/test-saptamana.js`, singurul test al săptămânii; expediția clasei doar îl
    numără): la copilul legat de o clasă, 3 din 10 întrebări din lecțiile amestecului clasei (`lectiiAmestec`, doar id-urile
    lecțiilor; „🔁 Din recapitularea clasei tale” pe ecran); fără clasă sau cu amestecul în rezervă, ca înainte; medaliile,
    recompensele și încercările neschimbate.
- [x] Numărul exact (val1c, 31.12): jocul pornit din amestec pune exact câte o întrebare din fiecare lecție (ordine amestecată,
  fără întrebările greșite care revin) și se încheie după ultima („🔁 Gata amestecul: N întrebări, câte una din fiecare
  lecție.”). Escape Classroom: codurile au împreună câte o cifră pe lecție (14 → 5, 5, 4); Statuile: câte o rundă pe lecție.
  **Decizie**: la ecranul împărțit fiecare echipă are lecțiile ei (aceleași, în altă ordine); jocurile care se termină singure
  mai devreme (de exemplu X și 0 câștigat repede) se opresc acolo, fără să mai ceară restul lecțiilor.

### F1. Nivelul potrivit, singur (v139)
- [x] Nivelul întrebărilor (🌱 Ușor / 🌿 Normal / 🌳 Greu) se potrivește singur, pe copil și pe materie, pe server
  (`server/nivel-potrivit.js`, tabelele `nivel_potrivit` și `nivel_potrivit_ales`): pornește de la clasa copilului, la Normal;
  4 bune la rând → un nivel mai sus, 2 greșeli la rând → un nivel mai jos. Ușor = ca „recapitularea” de la școală (numere mai
  mici, 3 variante, câteva întrebări din clasa de dinainte); Greu = ca „avansat” (banca mare, câteva din clasa următoare).
- [x] Copilul: doar cuvântul nivelului și „💪 Vreau mai greu” (urcă pe loc); la urcare „Bravo!”, la coborâre nimic (fără roșu,
  fără „slab”). La ⚡ Întrebări rapide, întrebările rămase din materia aceea se schimbă pe loc cu altele, la noul nivel.
- [x] Unde merge: ⚡ Întrebări rapide (și cu familia pe același telefon: contează doar răspunsurile copilului / fratelui),
  🎲 jocurile clasei acasă (singur, cu Kooli, cu familia; nivelul pe materie trimis jocului și schimbat din mers; online rămâne
  Normal, ca să aibă amândoi aceleași întrebări), ⛏️ Mina, 🏃 Traseul, 🥚 Animăluțele, 👷 De-a meseriile (numerele de la
  3 niveluri mai jos / mai sus, la matematică; nivelul se vede sus în tură, „Vreau mai greu” la sfârșitul turei).
- [x] Zona părintelui (⚙️ Setări → 🎯 Nivelul întrebărilor): „exersează la nivelul potrivit” pe materie, cu nivelul de acum;
  „Potrivit singur (recomandat)” sau „Ales de mine: Ușor / Normal / Greu” (același la toate materiile). Manual: `familie-nivel-potrivit`.
- [x] În `public/games/shared/` doar cârlige mici: `config(materie)` în `materii.js` (nivelul pe materie acasă),
  `nivelJoc(materie)` în `banca-lectii.js`, un `postMessage` „jocuri:raspuns” în `joc.js`.
- [x] Și în: „Întrebări cu Kooli” (răspunsurile se numără), 💦 Bătălia Culorilor (Laboratorul, lada), 🌱 Grădina, timpul
  câștigat, 🏆 Marea provocare (varianta Ușor/Greu a aceleiași lecții, ca testul să rămână din lecțiile săptămânii), casele din
  Orașul Isteț (val1c, 31.12; `test/nivel-potrivit-locuri.test.js`).
- [x] **Decizie (val1c)**: la clasa pregătitoare nu facem trei niveluri: exercițiile CP (`server/cp-exercitii.js`, lecțiile
  `cp-*.mjs`) nu au variante mai ușoare / mai grele, iar „Greu” ar însemna întrebări de clasa I fără vocea de CP. Rămâne Normal.
- [x] **Hotărât de Flavian (29.12.2026)**: pragurile rămân 4 bune la rând / 2 greșeli la rând („Da”). Pastila de peste jocurile
  clasei: „le ascundem după câteva secunde”: se vede întreagă 5 secunde (la început și la fiecare schimbare de nivel), apoi
  rămâne doar semnul nivelului (🌱 / 🌿 / 🌳), mic; o atingere o arată din nou.
- [ ] **De lămurit cu Flavian**: la 👷 meserii, nivelul numerelor e același cu nivelul de la matematică (urcă și coboară
  împreună cu întrebările rapide) sau separat (un nivel doar pentru meserii)? Acum e același; propunerea: rămâne așa.

### G1. Poveștile săptămânilor 14–36 (v139)
- [x] 46 de povești noi, scrise de noi: câte una la 3 ani (250–330 de cuvinte, formulă repetată, onomatopee) și una la 4 ani
  (450–560 de cuvinte, o mică problemă rezolvată cu blândețe) pentru fiecare săptămână 14–36, pe tema și subiectele ei
  (`public/js/mici/continut/povesti-3-ani-3.mjs`, `povesti-4-ani-3.mjs`). Aceeași formă ca seriile 1–2, plus `cartonase`:
  3 la 3 ani, 4 la 4 ani, în ordinea întâmplărilor. Fără basme repovestite (Flavian le-a aprobat între timp; rămân opționale).
- [x] Indexul `povesti-toate.mjs` (toate cele 36 de săptămâni, încarcă doar seria nevoită): „📚 Împreună” arată sus
  poveștile săptămânii alese și, după întrebări, „🧩 Ce s-a întâmplat întâi?” cu cartonașele amestecate.
- [x] Portalul: „📖 Poveștile săptămânii” în programul săptămânii (textul, cartonașele în ordine, întrebările cu răspuns,
  **🧩 Ordonați povestea pe tablă**; modul `public/js/centru/povesti-saptamanii.js`, încărcat la nevoie); în 🎲 Jocul grupei,
  runda **📖 Povestea săptămânii** (povestea de 3 ani la grupa mică, cea de 4 ani la celelalte); pe pagina părintelui,
  titlurile poveștilor săptămânii. Test: `test/continut-mici.test.js` (G1).
- [ ] **De verificat de o educatoare** (hotărârea 7): limbajul și lungimea pe vârstă, ordinea cartonașelor, plus punctele
  semnalate la scriere: albumul cu poze de bebeluș (săpt. 20; copiii adoptați sau în plasament), ștafeta cu o echipă care
  pierde (săpt. 34; la final aceeași medalie pentru toți), supa care dă în foc și cutia cu pastile (săpt. 17, fără accident),
  furia și „miroși floarea, sufli păpădia” (săpt. 15), mărul care plutește „pentru că are aer în el” (săpt. 29), elefantul
  care culege fructe (săpt. 33). Personaje noi de verificat să nu semene cu unele cunoscute: Cuburel, Picurel, Lipa, Catifea,
  Ghiduș, Moțat, Fulguț, Pămătuf, Ronțăilă, Bârnuț, Ciupi, Ruța, Morcoveț, Trâmbiță, Salt, Pena, Buzunărel, Zbârlici, Frac,
  Verzișoara.
- [x] **Hotărât de Flavian (29.12.2026)**: cartonașe și pentru cele 64 de povești din săptămânile 1–13 („DA”). Făcut: câte 3 la
  3 ani și 4 la 4 ani, în ordinea întâmplărilor (`povesti-3-ani.mjs`, `povesti-4-ani.mjs`, `povesti-3-ani-2.mjs`,
  `povesti-4-ani-2.mjs`). „📖 Povestea săptămânii” din 🎲 Jocul grupei, „🧩 Ordonați povestea pe tablă” din program și
  „🧩 Ce s-a întâmplat întâi?” de acasă merg acum în toate cele 36 de săptămâni. „🧩 Ordonează povestea” din jocul zilei
  rămâne neschimbat (întâmplări scurte pe tema zilei); după jocul zilei, **📖 Povestea zilei** duce la cartonașele poveștii.
- [x] Mai multe povești pe vârstă și săptămână (Flavian: „cel puțin 5”): povestea zilei se ia pe rând, după zi
  (`aZilei` / `pentruGrupa(povesti, nivel, zi)` în `povesti-toate.mjs`: luni prima, marți a doua…; cu 2 povești, luni,
  miercuri, vineri prima). Jocul grupei: sus „⭐ Povestea zilei”, dedesubt celelalte, pe vârste, doar cu titlul. Programul:
  poveștile pe vârste, cu ziua lor (🎲). Acasă: săptămâna aleasă sus (⭐ povestea zilei), celelalte săptămâni strânse.
  Părintele: numărul pe vârste și câte un titlu. Testele nu mai cer un număr fix de povești pe săptămână.
- [x] **Mai multe povești în săptămânile 14–36** (Flavian, 29.12.2026: **„MAI MULTE, cel puțin 5 ca să avem conținut”**): 184 de
  povești noi, câte 4 pe vârstă pe săptămână: seria 4 (săptămânile 14–25: `povesti-3-ani-4.mjs`, `povesti-4-ani-4.mjs`, 48 + 48)
  și seria 5 (26–36: `povesti-3-ani-5.mjs`, `povesti-4-ani-5.mjs`, 44 + 44). Acum fiecare săptămână 14–36 are **5 povești pe
  vârstă, câte una pe zi** (luni povestea din seria 3, marți–vineri cele noi); în total 294 de povești (147 la 3 ani, 147 la
  4 ani; 2–3 pe vârstă în săptămânile 1–13). 3 ani: 250–330 de cuvinte și 3 cartonașe; 4 ani: 450–560 de cuvinte și 4 cartonașe.
- [x] Legate în `povesti-toate.mjs`: o săptămână 14–25 încarcă seriile 3 și 4, una 26–36 seriile 3 și 5 (`seriile`), doar
  fișierele ei; „📚 Împreună” încarcă doar poveștile vârstei copilului (`toate(varsta)`). Portalul grădiniței nu crește la
  prima încărcare (`test/produse-gradinita.test.js`).
- [x] Dubluri scoase: fiecare basm popular o singură dată pe vârstă. Căsuța animalelor și napul / ridichea rămân în seria 4
  (3 ani: `p3s4-casuta-din-camp`, `p3s4-napul-cel-mare`; 4 ani: `p4s4-casuta-din-camp`, `p4s4-ridichea-cea-mare`). În locul
  celor din seria 5, povești originale noi, pe aceeași idee: `p3s5-casuta-din-perne` („Căsuța din perne”, construcții),
  `p3s5-rosiile-lui-tanti-gheorghita` (oameni care muncesc), `p4s5-adapostul-de-sub-stejar` (construcții, cu Bobo, Codiță și
  Spinel din seria 5), `p4s5-claca-din-livada` („Clacă în livada lui moș Zamfir”, oameni care muncesc). Titluri diferite la
  4 ani: „Căsuța din câmp și ursul cel mare”, „Cearta celor trei culori”; „Orchestra din bucătărie” de 4 ani era aceeași
  întâmplare ca cea de 3 ani, așa că a fost rescrisă: `p4s4-trei-cosuri-pentru-instrumente` (grupa sortează instrumentele
  în trei coșuri și descoperă naiul). Niciun titlu nu se repetă în toate poveștile.
- [x] În seria 4 de 4 ani, răspunsul bun era pe primul loc la 98% din întrebări (acasă variantele nu se amestecă): mutat pe
  poziții diferite. O imagine dublă în săptămâna hainelor (3 ani) schimbată. Testele seriilor 4 și 5 sunt acum în
  `test/continut-mici.test.js` (G1), o singură dată: numărul pe săptămână, forma, cartonașele, cuvintele interzise, titluri
  și id-uri unice în toate seriile, câte 5 pe vârstă cu imagini diferite, fiecare basm o dată pe vârstă, ordinea pe zile.
- [ ] **De verificat de o educatoare** (seriile 4 și 5), mai ales poveștile semnalate la scriere:
  - 3 ani: `p3s4-fiecare-are-o-casa`, `p3s4-albisoara-si-fratiorul`, `p3s4-mielusul-flocos-si-tunetul`, `p3s4-fluierasul-pierdut`,
    `p3s4-iepurasul-fuguta-are-sete`, `p3s4-catelusa-pufita-si-furia`; scenele de siguranță din seria 5:
    `p3s5-purcelusul-guita-si-mingea`, `p3s5-malina-si-aripioarele-portocalii`, `p3s5-cosmin-si-tricicleta`,
    `p3s5-danut-si-cheita-pierduta`, `p3s5-mieluselul-bebe-cere-ajutor`, `p3s5-edi-la-frizerie`,
    `p3s5-paianjenul-firicel-incearca-iar`, `p3s5-catelusa-bila-si-inelele`;
  - 4 ani: `p4s4-remus-si-scrisoarea-pentru-bunica`, `p4s4-silviu-si-ghiveciul-de-pe-scari`, `p4s4-simona-si-piperul-fugar`,
    `p4s4-cezar-si-verisorul-danut`, `p4s4-pietrele-cu-fete`, `p4s4-iulian-si-umbra-de-pe-perete`; `p4s5-strada-de-creta`,
    `p4s5-sapca-luata-de-vant`, `p4s5-tomberoanele-colorate`, `p4s5-kira-si-placa-de-inot`, `p4s5-magnetul-si-agrafele`,
    `p4s5-ultima-zi-la-gradinita` (`p4s4-orchestra-din-bucatarie`, semnalată și ea, a fost rescrisă);
  - cele 5 povești scrise la integrare: `p3s5-casuta-din-perne`, `p3s5-rosiile-lui-tanti-gheorghita`,
    `p4s5-adapostul-de-sub-stejar`, `p4s5-claca-din-livada` (scările le urcă doar adulții), `p4s4-trei-cosuri-pentru-instrumente`.
- [x] **Hotărât (Flavian, 29.12)**: fabula veche „Vântul și Soarele” (`p4s4-vantul-si-soarele`) rămâne: **„Păstrăm ambele”**
  (basme populare și fabule vechi repovestite).
- [ ] **De verificat de o educatoare**: ordinea cartonașelor celor 64 de povești din săptămânile 1–13 (scrise pe 29.12.2026).
- [ ] Vocea (când vin creditele): poveștile se leagă de ecranul copilului doar după înregistrare.

### Ș4 + G3. Pachete de sezon și zile de sărbătoare (v139)
- [x] O singură listă de pachete, cu perioadele lor (`public/js/sezon/pachete.js`): 🍎 Ziua Recoltei (20.09–25.10),
  🇷🇴 1 Decembrie (20.11–3.12), 🤝 24 Ianuarie (15–26.01), 🌸 Mărțișorul (20.02–10.03), 💐 8 Martie (2–10.03),
  🌍 Ziua Pământului (14–26.04), 🎈 1 Iunie (24.05–5.06).
- [x] Școala (CP–IV): întrebări originale pe clasă (Mărțișorul 38–51, celelalte 21–30), în „Tradiții românești” →
  „🗓️ Pachete de sezon”; la jocuri, în perioadă, „🌸 Pachetul de sezon: Mărțișorul” (o apăsare); Provocarea zilei
  („🌸 Pune Mărțișorul în provocare”) și temele iau întrebările pachetului.
- [x] Grădinița: „🌟 Zile de sărbătoare” în Anul grupei, câte 2–3 zile „după săptămâna N” (nu se sare nicio săptămână;
  se mută sau se scoate), cu ideea fiecărei zile, 8 întrebări în Jocul grupei, sortarea în coșuri, activitatea de arte;
  la Mărțișor povestea „Mira și ghiocelul” cu 4 cartonașe de ordonat. Steluță pe Harta anului (fără puncte), ideea
  zilei în Dimineața grupei.
- [x] Acasă: materia „🌸 De sezon: …” în Hai la joacă (școlari), butonul sărbătorii la cei mici (întrebări cu imagini, apoi
  planșa de colorat, fără voce nouă), categoria „🌸 De sezon” în Atelierul de pictură (8 planșe noi).
- [ ] Vocea lui Kooli pentru întrebările de sezon la cei mici (când vin creditele); acum părintele citește întrebarea.
- [x] **Hotărât de Flavian (29.12.2026)**: Crăciunul și Paștele rămân deoparte deocamdată: **„Da”**. Perioadele pachetelor și
  locurile din anul grupei (de ex. Mărțișorul după săptămâna 21) sunt bune: **„Da”**.
- [x] **Hotărât de Flavian (29.12.2026)**: pachetele stau la „Tradiții românești” (nu ca materie nouă): **„Da”**. Testele de
  unitate nu iau întrebări din pachete, rămâne așa?: **„Nu”**.
- [x] **Testul de unitate din pachete** (v139). Cum alegeau testele întrebările: testul de unitate al clasei (📋 Teste de
  unitate) se face dintr-o unitate a catalogului de pe server, iar serverul nu avea pachetele în catalog (ele se adaugă doar
  în browser, ca unitatea „🗓️ Pachete de sezon” a materiei „Tradiții românești”); de aceea nu apăreau. Ce am ales: aceeași
  unitate, „Tradiții românești → 🗓️ Pachete de sezon” (fiecare pachet o lecție, ca în jocuri), apare acum și la 📋 Teste de
  unitate, după celelalte unități de la Tradiții; la testul nou sunt bifate pachetele a căror perioadă a început în anul
  școlar de acum (1 septembrie – 31 august; în decembrie: Ziua Recoltei și 1 Decembrie), iar celelalte se pot bifa de mână.
  Întrebările ajung la test pe aceeași cale ca la teme (`caProfesor`). Celelalte materii și unitățile „Tradiții românești”
  de până acum nu se schimbă. Testul de unitate de acasă (drumul I–IV) nu are „Tradiții românești”, deci nu se schimbă.
  Cod: `server/pachete-sezon.js` (`unitate`, `lectiiUnitate`), `server/evaluare.js`, `server/routes/homework.js`,
  `public/js/views/evaluare.js`; test în `test/evaluare.test.js`. Manual: `clasa-pachete-sezon`, `elevi-test-unitate`.
- [x] ✅ (val1a, 31.12) Unitatea „🗓️ Pachete de sezon” apare și în 🧭 Harta greșelilor, după unitățile de la Tradiții românești (`server/evaluare.js`).

### Ș1. Formate noi derivate din banca de întrebări (v139)
Un singur modul, `public/games/shared/formate.js` (încărcat la cerere de `joc.js`, nu în prima încărcare), face din
întrebările existente șase formate noi; fără bancă nouă scrisă de mână. Testul: `test/formate-intrebari.test.js`.
- [x] ✅ Adevărat sau nu? (răspunsul bun sau o variantă greșită, pus în locul gol când întrebarea are unul).
- [x] 🔗 Unește perechile: 4 întrebări scurte din aceeași lecție; se sare dacă un răspuns s-ar potrivi la două întrebări.
- [x] 🔢 Ordonează: numere pe clasă (CP 0–10/0–20 doar crescător, I până la 100, II până la 1000, III–IV mai mari), pași,
  propoziții din locul gol completat al întrebărilor de română sau dintr-o listă mică originală; întrebările profesorului
  „ordonează cuvintele” devin și ele piese.
- [x] 🧺 Sortează în coșuri: par/impar, mai mic/mai mare decât N (CP: 5 sau 10), viețuitoare/obiecte, vocale/consoane,
  substantiv/verb și categorii sigure scoase din bancă (același tip de întrebare, cel puțin 3 termeni pe coș, fără conflicte).
- [x] 📏 Dreapta numerelor (I–IV): cursor sau atingere pe dreaptă, toleranță 5% din lungime.
- [x] 🔤 Scrie răspunsul: un număr sau un cuvânt, cu tastele de pe ecran; fără diacritice, fără litere mari, „1.000” = „1000”,
  cuvântul fără articol e bun; la CP–I doar numere și o literă.
- [x] Toate cele 19 jocuri: întrebarea trece prin `ctx.intrebare` (cam 40% formate noi). Unde jocul se bazează pe alegerea
  unei variante (Statuile, Șarpele, Țară, țară — pachetul compilat), formatele apar în forma cu variante. Ghicește cuvântul:
  întrebare bonus după fiecare al doilea cuvânt (+1 punct). Atelierul logicii și Țări, orașe: Adevărat sau nu? și Scrie
  răspunsul (orice cuvânt bun din categorie).
- [x] „🧩 Formate: Doar clasice / Amestecate (recomandat)” pe ecranele de pornire ale jocului și la „📚 Ce exersăm azi?”
  (4. Formate); implicit amestecate; se ține minte pe dispozitiv (`jocuri:formate`).
- [x] Fără cronometru la formatele noi la CP–I; nimic punctat pe viteză în jocurile cu toată clasa.
- [x] Acasă („🎲 Jocurile clasei”): aceleași formate (singur, cu Kooli, cu familia); online rămân clasice.
- [x] Vocea: doar propozițiile cu înregistrare exactă (fără vocea dispozitivului, fără voice.mp3 de pe server).
- [x] Manualul: `clasa-formate-intrebari`, nota din `familie-jocurile-clasei`.
- [x] Online (fiecare copil pe telefonul lui): formatele noi merg și online, alese cu numerele comune ale meciului (la fel pe
  ambele telefoane); telefoanele își spun la intrare dacă au formatele încărcate, iar dacă unul nu le are (versiune veche),
  meciul rămâne clasic. Atelierul logicii și Țări, orașe (întrebări proprii) rămân clasice online (val1c, 31.12).
- [x] Propozițiile din cele 372 de cărți: `scripts/propozitii-carti.mjs` scoate propozițiile clare (literă mare doar la început,
  fără virgule, fără „și/sau/dar/iar”, fără cele care nu se înțeleg singure, fără sărbători religioase), pe clase:
  `public/games/shared/propozitii-carti.js` (~660, 23 KB, se încarcă odată cu formatele); la „🔢 Ordonează” cam 6 din 10.
  Vocea citește doar cerința, nu e nevoie de înregistrări noi.
- [x] Duelurile pe ecran împărțit pe telefonul ținut drept (≤560 px): jumătățile stau una sub alta (`joc.css`); Pictorii
  isteți cu planșa mai mică, Vapoare cu mările încăpând, Fazan cu panourile la fel ca acasă (verificat la 390×844).
- [ ] Vocea pentru „Adevărat sau nu?” și pentru instrucțiunile noi („Pune numerele în ordine…”) când vin creditele.
- [x] **Hotărât (Flavian, 29.12)**: formatele noi rămân ~40% (de văzut cum merge); la Ordonează propoziția rămâne ordinea
  propoziției, cu propoziții și mai lungi și indiciul „literă mare la început, punct la sfârșit”; întrebarea bonus de la Ghicește
  cuvântul (+1 punct) rămâne așa; Quiz Arena își păstrează bonusul de viteză (e un duel, nu joc cu toată clasa).

- [x] **📚 Provocarea săptămânii devine țel comun** (Flavian, 29.12: „Da”): doi prieteni adună împreună 10 lecții până
  duminică; o singură bară, fără „Tu 3 – 2”, fără câștigător; la țintă, insigna „🤝 Țelul atins împreună cu …” pentru
  amândoi. Reparat și butonul 📚, care trimitea cererea la Marea provocare în loc de provocarea cu prietenul (v139).
- [x] **🏆 Clasament** de pe pagina clasei, la școală (primii 10 elevi după XP): Flavian, 29.12: **„Nu [îl scoatem], dar să fie la
  alegerea învățătorului dacă îl activează”**. Făcut (v139): oprit implicit pentru toate clasele, butonul **🏆 Pornește
  clasamentul** / **Oprește clasamentul** la învățătorul clasei și la director.
- [x] **Fabulele vechi repovestite** (ca „Vântul și Soarele”, `p4s4-vantul-si-soarele`): Flavian, 29.12: **„Păstrăm ambele”**
  (și basme populare, și fabule vechi), tot blânde și cu `sursa` scrisă.

### A2. 🎓 Kituri de club pe săptămâni (v139)
- [x] Secțiunea **🎓 Cluburi** în portalul after-school-ului (doar administratorul și animatorii; recepția, contabilitatea și
  alt after-school: 403). Un kit se pornește pentru o grupă, pentru copii aleși din grupele animatorului sau (administratorul)
  pentru copiii unui opțional; se poate lega de un opțional existent. Modulele `public/js/centru/cluburi.js` și
  `cluburi-ecran.js` (încărcate la nevoie), serverul `server/as-cluburi.js`, rutele `server/routes/as-cluburi.js`, datele
  `server/date/kituri-club.js`. Test: `test/cluburi.test.js`.
- [x] ♟️ *Clubul de șah*, complet: 8 ședințe (tabla și turnul · nebunul și regina · regele și calul · pionul și Războiul
  pionilor · toate piesele pe tabla mare · șahul și cum scapi de el · mat într-o mutare · mini-turneul prietenos). Fiecare:
  scopul, materialele, planul de 45–60 de minute (încălzire, activitate, joc, încheiere), pe ecran / fără ecran, CP–I și
  III–IV, mesajul pentru familii. Pe proiector: lecțiile Școlii de șah și problemele zilei pe nivel, pe tabla mare, cu
  „👀 Arată răspunsul” (mutarea bună calculată cu regulile aplicației). Turneul final: „roata prietenilor”, fără rezultate
  notate, aceeași diplomă pentru toți.
- [x] Celelalte 4 kituri: 🔬 Micii exploratori, 🎭 Povești și teatru, 🏗️ Micii ingineri, 🎲 Jocurile bunicilor, legate de
  activitățile din „💡 Idei după teme”; întâi câte 6 ședințe, acum câte 8 (vezi mai jos).
- [x] „✓ Am făcut ședința” (doar ziua și cine a bifat), săptămâna de acum, „✉️ Trimite familiilor” (o dată pe ședință: anunțul
  grupei sau notificarea copiilor aleși), diplomele de participare de tipărit după ultima ședință, „⏹️ Oprește clubul”.
- [x] Pagina familiei: „♟️ Clubul de șah · săptămâna 3 din 8” și ultimul mesaj. Demo-ul: șahul la „Grupa III–IV”,
  săptămâna 3 din 8. Manualul: articolul `after-school-cluburi`.
- [x] **Hotărât de Flavian (29.12.2026)**: kiturile 🔬 🎭 🏗️ 🎲 trec la 8 ședințe: **„Tot de 8”**. Diplomele doar după ultima
  ședință: **„Da”** (rămâne așa). Făcut:
  - Ședințele 1–5 au rămas pe locul lor (mici retușuri: 🔬 paharele cu semințe urmărite săptămânal, 🎭 „Prima repetiție”, mesajele
    care spuneau „săptămâna viitoare jucăm” sau „expoziția de săptămâna viitoare” nu mai spun asta); 6 și 7 sunt noi, a 8-a e
    încheierea pentru familii, fără câștigători. 🔬 6 *Sunetele din jurul nostru* (harta sunetelor, firul care duce vorbele, orga
    din sticle), 7 *Spațiul și umbrele* (planetele în pași, umbra cu creta, alegem experimentul pentru expoziție), 8 *Expoziția
    exploratorilor* (fiecare pereche își arată experimentul vizitatorilor, întâi „Ce credeți că se va întâmpla?”). 🎭 6 *Decorul și
    orchestra din cutii*, 7 *Repetiția generală* (public mic, plecăciunea, tunelul de aplauze), 8 *Spectacolul pentru familii*.
    🏗️ 6 *Măsurăm și cântărim* (palma, pasul, balanța din umeraș), 7 *Salvați cubul de gheață!* (comparăm cu cubul martor, nu
    echipele între ele), 8 *Expoziția inginerilor* (cu o demonstrație mică). 🎲 6 *Numărătorile și Podul de piatră* (și
    Baba-oarba, cu eșarfa doar pentru cine vrea; cel prins face și el podul, nimeni nu iese), 7 *Pietricele și ținte* (cinci
    pietricele, ținta comună cu șosete, invitațiile), 8 *Ziua jocurilor de demult* (copiii îi învață pe familii jocurile, la stații).
    Mesajul săptămânii a 7-a e invitația pentru familii. Toate ideile legate există în „💡 Idei după teme” (verificat în test).
  - Cluburile deja pornite: coloana nouă `as_kit_club.sedinte` (câte ședințe a avut clubul la pornire). Varianta mai sigură:
    **un club pornit cu 6 rămâne cu 6** (primele 5 și încheierea kitului, renumerotate 1–6), ca să nu se schimbe nimic sub
    animator (săptămâna de pe pagina familiei, „s-a încheiat”, diplomele unui club încheiat). Pagina clubului scrie asta sub
    săptămâni. Cluburile noi au 8. (v139 nu e publicată, deci astfel de cluburi există doar în bazele de test.)
  - Test: `test/cluburi.test.js` (8 ședințe la fiecare kit, încheierea fără concurs și fără trimiteri la 6–7, clubul vechi de 6).
- [ ] Muzeul, Lumea Cuburilor, Școala jocurilor și cărțile nu se pot deschide pe proiector din portal (sunt în aplicația
  copilului): kiturile 🔬 🎭 🏗️ 🎲 le pomenesc doar ca „opțional, din aplicația pentru acasă”. Dacă vrem, un mod „pe ecranul
  mare” pentru ele, ca la șah.
- [ ] De verificat de un animator: lungimea planurilor, jocul „Rațele și vânătorii” (numele tradițional) și materialele; din
  ședințele noi: „Baba-oarba” și „Podul de piatră” (numele tradiționale), „Cinci pietricele” la cei mici, cubul de gheață (timpul).

### G2. Jocul grupei v3 (v139)
- [x] Șase jocuri noi în 🎲 Jocul grupei (`public/js/centru/joc-grupa-v3.mjs` regulile și conținutul, `joc-grupa-v3-ecran.js`
  ecranul, încărcate odată cu jocul, nu la pornirea portalului): **🔍 Ce lipsește?** (5 / 6 / 7 imagini din săptămână, „🙈 Închideți
  ochii”, una dispare; variantele sunt imaginea lipsă și altele care nu erau pe ecran), **🍎 Câte puneți?** (zar 1–6 sau două rânduri
  de câte 5 buline; mică 1–4, mijlocie 2–5, mare 3–10, cu cifra), **⚖️ Unde sunt mai multe?** (și „mai puține” la mijlocie și mare;
  la mică diferența e de cel puțin 2), **🌀 Labirintul** (generat, „perfect”, mereu rezolvabil; 4×3 / 5×4 / 7×5; drumul se trage
  cu degetul sau se atinge căsuță cu căsuță; animalul și casa după săptămână), **🔊 Al cui e sunetul?** (22 de sunete existente în
  `public/audio/sunete`: animale, instrumente, clopoțelul, ceasul, ploaia, tunetul, vântul, avionul, bicicleta, telefonul; 3 imagini,
  la mică din grupe diferite), **🤔 Ce facem când…?** (15 situații de grupă scrise de noi, 3 variante, grupa votează cu mâna;
  nimic „greșit”: fiecare variantă are o întrebare de discutat și nota cu varianta cea mai blândă; steaua e pentru discuție).
- [x] În runda zilei: câte două pe zi, după grupă (`PROGRAM_V3`), toate șase în fiecare săptămână; la „Scurt (8)” iau locul
  întrebării a treia și al numărătorii, la „Lung” se adaugă (13). La început, „Sau doar un fel de joc”: o rundă de 4 (3 labirinturi
  sau 3 situații). Fără cronometru; stelele merg la grupă sau la echipă, ca până acum.
- [x] „Azi la grupă”: **🐸 Mișcă-te ca…** (animalele de acasă, cu rândul pentru educatoare, toba generată în ritmul lor, sunetul
  real unde există) și **🗿 Statuile** (muzică generată, se oprește singură de 6 ori sau la „✋ Stați!”; nimeni nu iese din joc),
  în `public/js/centru/miscare-grupa.js`, încărcat la nevoie; datele copiate în `joc-grupa-v3.mjs` (fără importuri din `continut/`).
- [x] Manualul: `gradinita-jocul-grupei` (pașii noi) și articolul nou `gradinita-miscare-grupa`. Test: `test/joc-grupa-v3.test.js`.
- [ ] **De verificat de o educatoare**: cele 15 situații din „Ce facem când…?” (formulările, notele „cel mai blând”; „gustarea uitată”
  spune explicit că întrebăm educatoarea înainte să împărțim mâncare, din cauza alergiilor) și dacă 5 imagini la „Ce lipsește?”
  nu sunt prea multe pentru grupa mică.
- [ ] Sunetele: fișierele din `public/audio/sunete/animale` au aceeași mărime (36.621 de octeți) și aceeași durată; de ascultat o dată
  că fiecare (mai ales `cuc.mp3` și `ceas.mp3`) sună ce scrie pe el. Jocul le folosește doar pe cele 22 din `SUNETE`.
  🔎 **Verificat tehnic (val2f, 31.12)** cu ffprobe/ffmpeg (`volumedetect`, `silencedetect` la −45 dB, amprentă SHA-1/MD5,
  plus o analiză a notelor: câte atacuri are sunetul, cât de „tonal” e, ce înălțime are). **Mărimea egală e normală**: toate 6 sunt
  exportate la fel (MP3 96 kb/s constant, 48 kHz, mono, exact 3,02 s), deci au același număr de cadre. Niciunul nu e mut, tăiat
  sau copia altuia; toate 22 din `SUNETE` există și au conținut diferit (testul nou din `test/joc-grupa-v3.test.js` verifică
  amprentele); în cod niciun fișier nu e pus la două nume diferite.

  | Fișier | Durată | Vârf / medie | Ce arată semnalul | Se potrivește? |
  |---|---|---|---|---|
  | animale/caine.mp3 | 3,02 s | −1,8 / −18,8 dB | 7 lătrături scurte, ~670 Hz, pauze de 0,5–0,6 s | da |
  | animale/ceas.mp3 | 3,02 s | 0,0 / −25,0 dB | 12 clicuri egale, la ~0,24 s, fără notă (zgomot scurt) = tic-tac | da |
  | animale/cuc.mp3 | 3,02 s | −5,2 / −18,0 dB | perechi de note: una sus (~720 Hz), apoi una mai jos (~640 Hz) = „cu-cu” | da (puțin mai sus decât un cuc adevărat, ca un ceas cu cuc) |
  | animale/pisica.mp3 | 3,02 s | −5,6 / −21,0 dB | 3 sunete lungi, ~550 Hz, care urcă și coboară = mieunat | da |
  | animale/rata.mp3 | 3,02 s | −2,6 / −20,5 dB | 5 sunete scurte, nazale (~170 Hz cu armonice) = mac-mac | da |
  | animale/vaca.mp3 | 3,02 s | −8,3 / −18,4 dB | un singur sunet lung, grav (~147 Hz) = muu | da |
  | instrumente/pian, toba, vioara | 3,63 s | 0 … −8,4 dB | note clare / bătăi egale / arcuș | da (`pian-dreapta`, `toba-stanga` sunt aceleași note în stereo, pentru jocul cu urechile) |
  | jucarii/clopotel, xilofon; natura/ploaie, tunet, vant | 3,62 s | −0,4 … −5,9 dB | clinchet / note / foșnet fără notă / bubuit grav / suflu | da |
  | muzeu/animale/lupul.mp3 | 4,05 s | **−21,5** / −31,0 dB | urlet lung | da, dar **încet**: cu ~20 dB sub celelalte |
  | muzeu/animale/albina-melifera.mp3 | 3,03 s | −16,2 / **−39,9** dB | bâzâit continuu | da, dar **încet** |

  Ce rămâne: urechea unui om (o dată, ~2 minute) pentru că analiza arată forma sunetului, nu „ce animal” e; și o hotărâre
  pentru Flavian: lupul și albina sunt mult mai încete decât celelalte la „🔊 Al cui e sunetul?” pe videoproiector (se pot
  ridica la −3 dB cu ffmpeg `loudnorm`/`volume`, fără sunet nou; nu am schimbat fișierele).
  ✅ Flavian (01.01.2027): „Da”. Ridicate la ~−20 LUFS, ca balena și pinguinul (lupul +7,9 dB, albina +16 dB cu limitator la −1,5 dB);
  originalele păstrate deoparte. De știut: barza (−38 LUFS) și zimbrul (−38 LUFS) sunt la fel de încete; neschimbate, de întrebat Flavian.
  ✅ Flavian (01.01.2027, după v150): „Da” și la barză și zimbru. Ridicate de la −38 la ~−20/−22 LUFS (+18 dB, limitator); originalele păstrate deoparte.
- [x] **Hotărât de Flavian (29.12.2026)**: butoanele de mișcare și fără programul pe an: **„Da”**. Făcut: pe pagina grupei,
  banda **🤸 Pauză de mișcare** (🐸 Mișcă-te ca…, 🗿 Statuile) apare imediat, la orice grupă, și e înlocuită de „Azi la grupă”
  când se încarcă programul (care are aceleași butoane); dacă programul nu se încarcă, banda rămâne. La after-school, aceleași două
  jocuri în fila „🎲 După teme”, cardul **🤸 Pauză de mișcare**, pentru 6–10 ani (toate animalele și statuile ca la grupa mare,
  fără alegerea grupei de grădiniță). Modulul rămâne încărcat doar la apăsare (nu intră în cei 150 KB de la pornire).
  Manual: `gradinita-miscare-grupa`, `after-school-dupa-teme`. Test: `test/joc-grupa-v3.test.js`.

### F2. Lumea Cuburilor: 60 de provocări pe 6 insule (v139)
- [x] 60 de provocări pe 6 insule, câte 10, de la ușor la greu, cu clasa pe fiecare: 🔢 Numărăm (CP–II), 🔷 Forme și simetrie
  (CP–III), 📐 Arii și perimetre (III–IV), 🍕 Fracții colorate (II–IV), 🏰 România în cuburi (I–IV: cetatea dacică, casa de
  lemn din Maramureș fără simboluri religioase, farul, casa țărănească, podul, fântâna, poarta, moara) și 🐾 Case pentru
  animale (CP–III). Cele 11 provocări vechi au rămas (cu id-urile lor), pe insulele potrivite.
- [x] Reguli generale, aceleași pe telefon și pe server (`public/js/lume-reguli.mjs`): număr de cuburi (pe culori),
  înălțime, dimensiuni, arie, perimetru, forme (pătrat, dreptunghi, ramă, linie, perete, plin), fracții de culoare,
  oglindă, bucăți separate (cu „aceeași arie, perimetre diferite”), vârf, cameră cu acoperiș, loc pe sub, trepte, culori,
  apă închisă, copie (rotită), doar anumite cuburi, straturi, dungi. Orice construcție care respectă regulile e bună.
- [x] Serverul verifică pe insula salvată, într-un loc ales de copil (plăcuțele galbene, `lume_zona`); fiecare provocare are
  un exemplu de soluție, desenat pe plan (din colț) și arătat cub cu cub pe insulă (👻), pentru cei mici.
- [x] ⭐ „Cu mai puține cuburi” la 14 provocări: +1 bănuț, o singură dată; soluția există (verificată în teste), dar nu e arătată.
- [x] 📜 Planul meu: copilul construiește ceva mic (2–40 de cuburi), alege regula din listă (fără text liber) și un semn, îl
  trimite prietenilor aprobați (`lume_planuri`); prietenul îl construiește, serverul verifică, autorul vede doar
  „a construit planul tău ✓” (fără timpi, fără clasament). Altcineva primește 404.
- [x] Premiile: cuburi și 1–2 bănuți, ca până acum; animăluțe noi la unele case; legătura spre 🏛️ Muzeul meu (sala și
  exponatul, scrise pe plan) la 17 provocări. Manual: `familie-lume-cuburi`.
- [ ] Legătura cu Muzeul e doar text: nu deschide direct exponatul (Muzeul nu are încă adresă pentru un exponat).
- [ ] Provocările nu au voce (fără credite pentru voce): cei mici se uită la planul desenat și la exemplul 👻.
- [x] **Premii mai mari pe insulele grele** (Flavian, 29.12.2026: „Da, mărim”; v139): cuburile primite cresc spre ultimele
  provocări ale fiecărei insule (ultimele 3 dau cel puțin 10 cuburi; finalurile 18–30) și pe insulele grele (Arii, Fracții,
  România, Animale dau în total 97–151 de cuburi, față de 76 la Numărăm). Bănuții au rămas aceiași; copiii noi încep și cu
  4 cuburi albastre (`START` din `server/lume.js`), ca prima provocare de la Fracții și steagul să se poată face din prima.
  Testul nou din `test/lume-provocari.test.js` face fiecare insulă în ordine, pornind de la cuburile unui copil nou:
  înainte de fiecare provocare, copilul are toate cuburile anume (pe fel) cerute de exemplul ei, iar cuburile puse rămân
  în construcție. Ce vine de pe insulă, prin design (nu din premii): iarba, pământul, piatra, nisipul și apa (pe insulă sunt
  peste 70 din fiecare; cetatea cere 23 de pietre) și pătrățelele „orice cub” din plan (le umplem cu pământ săpat; exemplul
  trece și așa de reguli). Trunchiurile și frunzele nu sunt socotite de pe insulă (copacul are doar 3 trunchiuri).
  Ce a făcut copilul înainte rămâne: premiul se dă o singură dată, deci provocările deja făcute nu se mai plătesc.
- [x] **Hotărât de Flavian (29.12.2026)**: planurile prietenilor (1 bănuț, cel mult 2 pe zi, 10 planuri pe zi): **„Da”**;
  casa de lemn legată de exponatul „Șindrila” din sala „Satul”: **„Da”**.

### F4. Șah: centurile 6–8, ~1.200 de probleme, șahul mic (v139)
- [x] Trei centuri noi în Școala de șah (lecții de citit, cu tabla interactivă, fără voce): 🥋 mov, Tactici (țintuirea,
  frigarea, atacul dublu, piesa neapărată), 🥋 maro, Mat în 2 (3 lecții), 🥋 neagră, Finaluri (regina, turnul, pătratul).
  La CP–I, notă pentru părinte să citească lecția cu voce tare. ID-urile vechi de lecții și probleme nu s-au schimbat.
- [x] Problemele zilei: 450 → 1.200 (3 niveluri noi × 250: Tactici, Mat în 2, Finaluri), generate și verificate de
  `scripts/sah-probleme.mjs` cu `public/js/sah-tactici.mjs` (legalitate, rezolvare unică, mat după orice apărare).
- [x] „🐣 Șahul mic” (5–7 ani): Războiul pionilor și șahul pe tabla de 6×6, cu Kooli, cu Poni sau cu familia; fără ceas de
  joc, fără clasament; mutările rejucate pe server; bănuții din limita zilnică a Războiului pionilor.
- [ ] Vocea lui Poni și Kooli pentru lecțiile treptelor 6–8 (când vin creditele); până atunci, citește copilul sau părintele.
- [ ] **De hotărât (Flavian)**: numele și culorile centurilor (mov, maro, neagră); nivelurile de probleme 6–8 se deschid cu
  centura mov/maro/neagră (nu toate după albastră); butonul vechi „Războiul pionilor” din Școala de șah rămâne legat de
  lecția lui, deși în Șahul mic jocul e deschis de la început; pastila cu timpul pe zi rămâne vizibilă în Șahul mic
  (e limita părintelui, nu un ceas de joc).

### M1 + M4. 🎪 Joacă mai bogat și ▶ drumul zilei variat (v139)
- [x] 🧩 Puzzle-ul care sună: 15 → 60 de poze, toate cu sunet adevărat (Muzeul: animale, 14 dinozauri, invenții, satul,
  plante, roci, Stația Spațială; scene desenate în cod: pădurea, casa, norii, vântul, scena cu instrumente). Fără poze noi.
- [x] 🌑 Umbra cui e?: 3 → 10 grupe (ferma, pădurea, departe, gâze, fructe și legume, jucării, vehicule, cerul, acasă,
  flori și copaci), câte cel puțin 4, toate numele înregistrate.
- [x] 🃏 Perechi cu sunet: 14 → 40 (animale, instrumente, vremea, ceasul, cucul, invențiile și satul din Muzeu, 4 dinozauri);
  la „Poza și sunetul ei” nu apar doi dinozauri deodată.
- [x] 🥁 Orchestra: **🎼 Cântece de urmat**, 10 cântece ritmate inventate de noi (bulinele cu desenul instrumentului, copilul
  le cântă în ritmul lui, la final își aude cântecul întreg); 2 măsuri la 3–4 ani, 3 la 5, 4 la 6.
- [x] 🔍 Misiuni prin casă: 23 → 60. Toate cele 37 noi se spun cu cuvinte deja înregistrate de Kooli (culori, lucruri,
  haine, locuri din casă, „mic / tare / lung / ușor”, numere, mișcări), deci **nu e nevoie de înregistrări noi**
  (nu a mai trebuit lista de misiuni „în așteptarea vocii”).
- [x] ▶ Drumul zilei: 6 trasee de câte 4 pași, rotite după zi (aceeași zi, același drum pentru frați și pe orice dispozitiv),
  fiecare cu o poveste, un joc din 🎪 și o construcție din 🧱 (`public/js/mici/drum-date.mjs`); la final ➡️ „Mai departe”.
  Cu copilul legat de grădiniță, activitățile temei săptămânii (ca în „Azi la grădiniță”) iau locul pașilor de același fel.
  În setări, rândul „Drumul de azi”. Manualul: articolul nou `familie-mici-drum`, plus `familie-mici-joaca`, `-atelier`, `-gradinita`.
- [ ] Numele dinozaurilor nu au voce (la puzzle și perechi se aude doar sunetul): de înregistrat când vin creditele.
- [ ] Planșele din Atelier (`games/shared/planse`) nu au sunet, așa că nu au intrat în puzzle-ul „care sună”; se pot adăuga
  dacă acceptăm poze fără sunet (doar cu numele rostit).
- [ ] **De hotărât (Flavian)**: cele 6 trasee și ordinea lor (propunerea noastră); drumul rămâne de 4 pași (cât încap în
  10 minute); unde a ajuns copilul pe drum se ține pe dispozitiv (pe alt telefon, drumul e același, dar pornește de la început).

### 🏆 Liga săptămânii scoasă (v139)
Flavian, 29.12.2026, la „Scoatem și 🏆 Liga săptămânii?”: **„Perfect”**.
- [x] Scos clasamentul: grupele de până la 20 de copii după XP, locurile, 🥇🥈🥉, zonele de urcare / coborâre, nivelurile
  Bronz–Diamant, rezultatul săptămânii trecute și insigna „🏆 Locul 1 în Liga …” (cele vechi nu se mai arată).
  Comutatorul „🏆 Liga săptămânală” din ⚙️ Setări a dispărut; `liga` trimis de o aplicație veche se ignoră.
- [x] Ce rămâne (fără clasament): pe ecranul copilului (butonul 👫, „Recordul și prietenii”), **🏅 Recordul meu** (cea mai
  bună săptămână a lui), ținta comună cu prietenii și, nou, **👋 Prietenii care au jucat săptămâna asta**: doar numele, în
  ordine alfabetică, fără cifre (ca la Traseul cu obstacole). Lista prietenilor nu mai arată lecțiile săptămânii ale fiecăruia
  (doar nivelul), iar răspunsul serverului nu mai are `xp_sapt`.
- [x] Ce depindea de ligă: fraza gata scrisă din chat „Am urcat în ligă! 🏆” (scoasă), datele demo (nu mai pun copiii în ligă),
  încheierea săptămânii (rămâne doar pentru provocările dintre prieteni). Raportul săptămânii și notificările nu foloseau liga.
- [x] Baza de date: tabelele `liga_grupe`, `liga_membri`, coloanele `students.liga` și `setari_copil.liga` rămân, nefolosite
  (fără migrare care șterge). Teste: `test/comunitate.test.js` (nicio rută, niciun câmp de ligă sau clasament),
  `test/setari-copil.test.js`. Manual: `familie-prieteni`, `familie-setari-joc`.
- [ ] **De hotărât (Flavian)**: „📚 Provocarea săptămânii (lecții)” dintre doi prieteni (Premium) compară tot lecțiile
  („Tu 3 vs 2”, cine câștigă, insigna „⚔️ A câștigat provocarea”). Nu e un clasament, dar e o comparație pe cifre: o lăsăm,
  sau o facem „împreună” (o țintă comună pentru amândoi)? La fel, pe pagina clasei de la școală, „🏆 Clasament” arată primii
  10 elevi după XP (articolul `clasa-xp-banuti`): rămâne sau îl scoatem, ca la ligă?

## 🧪 Testarea generală înainte de lansare (ORT, cerută pe 26.12.2026)
Planul pentru agenți: `docs/plan-testare-ort.md`. Ce s-a reparat e în `docs/manual-aplicatie.md` (v134, „🧪 Testarea generală”).
Hotărâte de Flavian pe 26.12.2026 (făcute în v134, publicată pe 27.12.2026):
- [x] **Invitațiile de învățători când înscrierea școlilor e oprită** (Flavian: „DA”): linkurile nu mai merg cât înscrierea
  gratuită e oprită (nici cele făcute înainte); în cardul perioadei gratuite apare că invitațiile sunt oprite.
- [x] **Chatul copiilor** (Flavian: „De la clasa a 2 a le dăm voie să scrie ei”): CP și clasa I doar fraze gata făcute și emoji;
  de la clasa a II-a și text scurt (cel mult 200 de caractere, filtrat), cu Premium și acordul părintelui, ca până acum.
  Trecut în confidențialitate, siguranță, zona părintelui și manual.
- [x] **Mesajul către copil „Roagă-ți mama… Premium”** (Flavian: „DA”, scos): copilului nu i se mai cere nicăieri să-și roage
  părinții pentru Premium (ecranul „Gata pe azi”, provocări, chat, garderobă, fișe, mină).
  În locul lui (Flavian, 27.12: „când expiră cele 10 minute să primească un pop up… alege pachetul Premium”): o fereastră
  o dată pe zi, când s-au terminat minutele planului gratuit, „Vrei să petreci mai mult timp în sKOOLplay?”; butonul cheamă
  părintele în zona părinților (cu PIN), la cardul planului. Copilul nu poate cumpăra singur. Nu apare dacă limita e pusă
  de părinte, dacă familia are Premium sau la ora de culcare.
- [x] **Întrebări de clasa pregătitoare scrise de învățător** (Flavian: „DA NORMAL”): clasa pregătitoare e în formular, cu
  lecțiile CP; jocurile CP le primesc. Bazele vechi primesc regula nouă singure (tabela întrebărilor refăcută la pornire).
- [x] **Cufărul treptat la lansare** (Flavian: „Da, rămâne așa”): la prima pornire cu `CUFAR_TREPTAT=1`, copiii care au deja
  cont păstrează toate jocurile cufărului deschise; doar copiii adăugați după încep treptat. Nivelurile din interiorul
  jocurilor (lecțiile de șah, cartierele Orașului etc.) se deschid după progres, ca înainte.

### Testarea generală v138 – after-school (agent, 29.12.2026)
Toate rolurile (administratorul platformei, administrator, recepție, animator, contabilitate), fiecare link din meniu și
fiecare filă a grupelor la 390 px și 1280 px (ecranul mare al expediției la 1920×1080), pagina familiei `/after-school/p/…`,
formularul public de înscriere și pagina stării. Fără erori în consolă, fără apeluri eșuate (doar 403 la paginile fără
drept), fără depășire orizontală la 390 px, fără „grădiniță/educatoare”, fără ş/ţ cu sedilă, fără 🤖. Merg: sosire/plecare
cu 🔐 codul de predare (cod greșit → avertisment și încercări rămase; cod bun → numele persoanei), tura (pe stradă,
tipărire, „nu era la școală” cu telefoanele familiei), temele cu 📒 sugestia de la învățătoare, runda „După teme” (pasul la
expediție), expediția (alegerea hărții, pași de mână cu limita de 2, ecranul mare, sărbătoarea), raportul de seară fără AI
(propunerea din șablon), raportul lunii (trimis → „✓ Am citit” la familie → „👁️ Citit de familie”), încasările și plățile
(recepția doar vede), opționalele cu „👥 Copiii înscriși”, acordurile, înscrierile (stări, ▲▼ cu motivul, acceptare în grupă,
afișul QR, formularul cu validare, câmpul-capcană, cele 4 secunde, starea după cod), notificările și preferințele,
persoanele și codurile de o zi, legătura cu școala.
Reparate (v138):
- [x] Ora cererilor de la familii (fila „✉️ Cereri”) era ora UTC (cu 2 ore în urmă); și ziua anunțurilor (portal și pagina
  familiei) și a cererilor de înscriere: acum ora/ziua României.
- [x] „✓ Da, leagă” (🏫 legătura cu școala, pagina familiei): apăsat fără bifa de acord, rămânea blocat (eroare JS în consolă) și
  adăuga câte o eroare la fiecare apăsare. La fel butoanele barei demo după o eroare (`ev.currentTarget` după `await`).
- [x] Vederile de tipărit (afișul QR, „👥 Copiii înscriși”, biletele, tabelul acordurilor, trusa de pornire) se deschideau
  la jumătatea paginii, cu „← Înapoi” și „🖨️ Tipărește” ascunse sus: acum pornesc de sus.
- [x] Pagina familiei: „lecții și jocuri pentru clasa lui” → „pentru clasa sa” (și la fete).
Rămase (mărunte, nu opresc lansarea):
- [ ] Paginile fără drept deschise după adresă (animator la `/after-school/incasari`) arată în tăcere prima pagină, cu adresa
  neschimbată; la școală apare „🔒 Nu aveți acces”. De făcut la fel?
- [x] Datele demo de azi (sosiri 12–13, două plecări la 15:40, bifele turei) sunt scrise pentru toată ziua: o prezentare
  dimineața arată sosiri „din viitor”, iar o plecare notată acum dă „Ora plecării este înaintea sosirii”. ✅ (val1b) La
  refacerea demo-ului se scoate ce ar fi după ora României de acum (sosiri, prezența lor, plecări, bifele turei).
- [x] 📒 Sugestia de la învățătoare rămâne la copil și după ce tema la materia ei e notată (nu se vede că a fost folosită).
  ✅ (val1b) Dispare după notare (materia ei sau titlul în notă); apare „📒 Temele de la învățătoare sunt notate.”
- [x] Expediția: alegerea hărții scria „37 de opriri” (cu pornirea), iar pe hartă „Oprirea 14 din 36”: acum 36, ca pe hartă.
- [x] Zilele libere (25–26 decembrie, 1 decembrie) nu sunt trecute în after-school-ul demo: decembrie are 23 de zile de masă.
  ✅ (val1b) Demo-ul are zilele libere legale ale anului școlar (30 noiembrie, 1 decembrie, 25–26 decembrie, 1–2 ianuarie, doar
  luni–vineri), fără sosiri, prezență sau teme în ele.

## 🗂️ De discutat ulterior (Flavian: „reține-le și le discutăm când te mai întreb ce mai e de făcut”)
- [ ] **Discul serverului** (1 GB, 14 copii de siguranță zilnice): pe o bază de câteva sute de MB se umple. Variante: mai
  puține copii păstrate pe disc (de ex. 5, restul doar în copia externă) sau un disc mai mare (cost lunar Render). Cere
  schimbare în `render.yaml`: doar cu OK-ul lui Flavian.
- [ ] **Cât păstrăm datele** (răspunsurile din jocuri, notificările vechi, jurnalul): propunerea, 2 ani pentru răspunsuri,
  1 an pentru notificări; trebuie trecută și în politica de confidențialitate.
- [x] ✅ (01.01.2027: fila școlii e „📄 Documente pregătite”, fără AI în textele școlii) **PRIMII „🤖 Documente generate”**: pe paginile școlii scrie „cu ajutorul inteligenței artificiale”, iar regula e că
  școlile nu văd butoane AI (singura excepție: raportul zilei). Schimbăm textul (de ex. „📄 Documente pregătite de echipă”)
  sau rămâne așa?
- [ ] **Ce poate face orice profesor al clasei**: setările planificării („Școala altfel”, „Săptămâna verde”) și trimiterea
  Raportului zilei merg pentru orice profesor al clasei (nu doar pentru învățătoare). Le lăsăm sau le restrângem la
  învățător și director?

Rămase din ORT (mărunte, nu opresc lansarea; le fac la cerere sau după):
- [ ] „✍️ Scriem”: literele Q, W, Y lipsesc (cer înregistrări cu vocea lui Kooli: după credite).
- [x] Ținte de atingere mici pe telefon: ochiul parolei 44×44, „Am uitat parola” și „Înapoi la autentificare” de 44 px
  înălțime; în pagina părintelui „✓ Am citit” și „Vezi răspunsul” de 44 px pe ecranele tactile (26.12.2026).
- [x] Paginile școlii deschise după adresă de un rol fără drept (profesor la `/scoala/1/profesori`): acum „🔒 Nu aveți acces la
  această pagină”, cu **⬅ Înapoi la pagina mea** (v138). Tabelul rolurilor `ACCES_SCOALA` din `public/js/app.js` urmează
  meniul; orice refuz 403 al serverului arată același mesaj; panoul școlii („Școala”) duce în continuare la pagina de start a
  omului; „Rapoarte” le hotărăște serverul (le vede și conducerea proiectului); PRIMII rămâne deschis tuturor rolurilor (echipa de
  proiect poate avea și personal). Testul: `test/acces-scoala.test.js` (rute, manual, meniu).
- [x] Școala demo: Gabriela Munteanu (contabilitate, PRIMII financiar) și Ioana Rusu (personal de proiect, PRIMII raportare
  și administrativ), în lista „Schimbă contul” (26.12.2026).
- [x] Imaginea de prezentare `prezentare/img/jocuri/spanzuratoarea.webp`: acum „Ghicește cuvântul” cu omul de zăpadă; în
  prezentarea pentru parteneri jocul se numește tot așa (26.12.2026).

### Testarea generală v138 – grădinița (29.12.2026)
Portalul `/gradinita` (grădinița de stat = structura demo, grădinița privată), toate rolurile (director, secretariat,
contabilitate, educatoarea grupei, educatoarea altei grupei, educatoare fără grupă; îngrijitoarele nu au cont), la 390 px,
1280 px și 1920 px: fiecare link din meniu și fiecare filă a grupelor (287 de pagini pe lățime), fără erori în consolă, fără
API 4xx/5xx neașteptate, fără depășire pe orizontală, fără „after-school”, ş/ţ cu sedilă sau 🤖. Încercate de mână:
prezența, sosire/plecare, observații, fișa, ciorna raportului, seara (fără cheie AI: „✨ Fă o propunere” din șablon),
cereri, anunțuri, copii + import, anul grupei, „Arată copiilor”, „Dimineața grupei”, 🎲 Jocul grupei v2 (toate tipurile,
toată grupa și echipe, memoria, cu tragere), 🗺️ Harta anului, acordurile (model, text schimbat → „Text vechi” la părinte),
stimulentul (bife, CSV), meniul cu alergeni, hrana pe lună / situația de plată (închidere, 💵 plată, bilete, opționale),
înscrierile (formular public, stare, acceptare), trusa de pornire (date, scrisoare), biroul și pontajul, pagina părintelui
(🔔 + preferințe, ✍️ răspuns și schimbare, 💰, 📚, cereri, persoane, 🌉).
Reparate (v138):
- [x] Meniul grădiniței de pe paginile biroului și de la „👤 Contul meu” (`public/js/app.js`) nu avea modulele noi: acum are
  🚀 Trusa de pornire, ✍️ Acordurile părinților, 📝 Înscrieri (privata) și 💶 Stimulentul (de stat), ca în portal.
- [x] Educatoarea grădiniței-structură: „👤 Contul meu” ducea la meniul grădiniței cu pontajul și „Plata cu ora” ale
  grădiniței (adrese greșite); acum doar pontajul de la școala coordonatoare, ca în portal.
- [x] Ora cererilor părinților și ziua anunțurilor / cererilor de înscriere se arătau în UTC (cu 2 ore mai devreme; după
  miezul nopții, ziua de ieri): acum ora României.
- [x] „Am găsit 1 CNP-uri” la import → „Am găsit un CNP”; „jocul cu 8 întrebări” în programul săptămânii → jocul grupei v2.
Rămase deschise (mărunte, nu opresc lansarea):
- [x] 🎲 Jocul grupei pe telefon (390 px): bara de sus ocupă trei rânduri și scena se derulează; e gândit pentru proiector
  și tablă (la 1920 px încape tot). De făcut doar dacă educatoarele îl folosesc pe telefon. ✅ (val1b) Bara are două
  rânduri mici (⛶ și ✕ doar cu iconița), variantele câte două pe rând: la 390 × 844 toți pașii încap fără derulare.
- [ ] Programul săptămânii deschis din grupă scrie numărul din programul pe tot anul („Săptămâna 26”), nu locul din planul
  grupei (de exemplu a 16-a). De hotărât dacă arătăm locul din plan.
- [ ] O pagină fără drept deschisă după adresă (de exemplu educatoarea la `/gradinita/stimulent`) arată prima pagină, dar
  adresa rămâne aceeași (cosmetic; serverul refuză datele).
- [x] În meniul biroului nu apar grupele (🧸 Grupele mele): ar cere datele grădiniței în aplicația școlii; se ajunge din
  „🏠 Prima pagină”. ✅ (val1b) Meniul biroului grădiniței are grupele (o grupă direct, mai multe sub „🧸 Grupele mele”),
  din răspunsul portalului (ținut în sesiune).
- [ ] Scrierea cu AI a raportului de seară n-a fost încercată cu o cheie reală (fără cheie merge șablonul; erorile AI au
  mesaje clare).

### Testarea generală v138 – școala și acasă (agent, 29.12.2026, înainte de publicare)
Verificat pe ecran (390 px, 1280 px, proiector 1920 px), cu școala demo refăcută, grădinița și after-school-ul demo refăcute,
o familie nouă (un școlar de clasa a II-a și un copil de 4 ani) și, separat, un server cu `CUFAR_TREPTAT=1`:
- Școala, toate rolurile (director, profesoara de engleză, învățătoarele CP–IV, secretariat, contabilitate, personal de proiect):
  fiecare pagină din meniu și din pagina clasei se deschide fără erori și fără bară orizontală la 390 px; „🔒 Nu aveți acces”
  apare exact la paginile interzise rolului (tabelul `ACCES_SCOALA`), nu și la cele permise; toate cele 19 jocuri pornesc pe
  proiector; 🧭 Expediția (alegerea hărții, sărbătoarea care apare singură, ecranul mare, pașii de mână, fără nume de copii și
  fără clasament); teme (temă nouă, pagina elevului `/tema`); raportul zilei (propunerea de text și trimiterea); legătura cu
  părinții (anunț important, mesaj, răspunsul părintelui, cerere, răspunsul la cerere); pagina părinților cu 🔔 notificări
  (apar după anunț și mesaj, „✓ Marchează citite”, preferințele) și rândul 🗺️ al expediției; „❔ Cum fac?” pe paginile noi;
  niciun buton AI la școală în afară de raportul zilei; nicio literă cu sedilă pe pagini.
- Acasă: ecranul școlarului și toate cele 23 de intrări, 🎲 Jocurile clasei (singur, cu Kooli, cu familia), Școala jocurilor,
  Cărțile (Patru culori), Lumea Cuburilor (provocările, ziua/noaptea), Orașul (misiunile, harta, cartierele încuiate cu
  `CUFAR_TREPTAT=1`), șahul, poveștile, Muzeul, cufărul treptat, zona părintelui. `/mici`: ecranul, drumul zilei, toate cele 7
  căsuțe, cele 7 jocuri din 🎪 Joacă, 🧱 Construim (liber, „Fă ca mine”, galeria), 🌼 Poienița, setările (🧲 fișa tipărită,
  🌉 „Azi la grădiniță”: link greșit, verificare, acord, cardul pe ecranul copilului, desfacerea). Kooli de la `/mici` redă
  doar fișiere înregistrate (fără vocea dispozitivului, fără `voce.mp3`).

Reparate:
- [x] Clasa altui învățător deschisă după adresă: „💬 Legătura cu părinții”, „📝 Raportul zilei”, „📅 Planificarea” (și calendarul
  directorului, la un refuz al serverului) arătau doar „Nu aveți acces la această clasă.”; acum pagina „🔒 Nu aveți acces”, ca restul.
- [x] Meniul „Clasa mea” nu mai cere numărul de mesaje noi pentru o clasă străină deschisă după adresă (dădea 403 în consolă).
- [x] Jocurile clasei (perechile „Unelte și meserii”): „făcăleţul” scris cu ţ cu sedilă → „făcălețul”.

Rămase (nu opresc publicarea):
- [ ] Propoziții noi ale lui Kooli fără înregistrare (în producție le citește vocea generată, cu cheia ElevenLabs; aici, vocea
  dispozitivului): „Acestea sunt jocurile de la școală. Alege un joc, apoi cu cine joci!” (🎲 Jocurile clasei), „Alege o provocare
  și construiește după plan!” și textele planurilor din Lumea Cuburilor, o replică a lui Poni din șah. De generat cu
  `scripts/voci-texte.mjs` (cere credite).
- [ ] Copilului școlar îi apar etichete „⭐ Premium” pe câteva lucruri încuiate (povești, garderobă, traseul Greu, oul); nu e un
  mesaj de vânzare și nu cere nimic părinților, dar Flavian poate hotărî să le schimbe în „🔒”.
- [ ] La „Cu familia”, în lista fraților apare și copilul de 3–6 ani (de exemplu la Quiz Arena de clasa a II-a). De hotărât dacă
  îl ascundem.
- [x] La Expediție, manualul și alegerea hărții spuneau „37 de opriri” (cu plecarea), iar pe hartă „Oprirea 10 din 36”: acum peste tot 36 (și 29 la „În jurul lumii”), fără plecare.

## 📣 Planul de marketing (cerut pe 25 decembrie 2026, pornim pe 11 ianuarie 2027)
- Documentul: „Planul de marketing sKOOLplay, din 11 ianuarie 2027” (https://claude.ai/artifact/1dVKDieLPKH9TwP7qEJiYA).
- Decizii propuse: intrăm prin învățătoare (45 de zile gratuit), reclame 3.000 lei/lună în ian–feb ca test, campania mare în aug–sep;
  măsurăm conturile care predau 3 lecții, nu click-urile; fără Pixel/Analytics în aplicație (politica promite „fără cookie-uri de urmărire”),
  ci coduri UTM salvate la cont + „De unde ați aflat de noi?”; nicio reclamă către copii.
- [x] ✅ Până pe 10 ianuarie (OK pe 01.01.2027), făcut: robots.txt (fără linkurile de invitație, confirmare, diplome) și sitemap.xml
  (doar paginile publice, cu „Încercați gratuit”), adresa canonică www.jocuri.dscs.ro; titlu, descriere, canonical și imagine de
  distribuire la pagina pentru acasă, descrieri la Siguranță, Termeni, Confidențialitate; codurile UTM din link se țin minte în fila
  deschisă (fără cookie) și se salvează la contul nou (familie, „Încercați gratuit”, colegul invitat, invitațiile), plus
  „De unde ați aflat de noi?” (opțional, o atingere) la înscrierea familiei și a școlii; tabelul „📣 De unde vin conturile noi” la
  Platformă → Statistici; o frază în Confidențialitate; manualul (familie, școală). 10 clipuri verticale de 30 s, din aplicația demo,
  cu textele mari și finalul sKOOLplay: `docs/reclame/clipuri-30s/` (se refac cu `node scripts/clipuri-reclame.mjs`), cu textele
  postărilor, hashtag-urile și linkurile cu UTM în `postari.md`.
  - Decizii luate de mine: la grădinițe și after-school nu există înscriere făcută de centru (le face administratorul platformei),
    deci întrebarea e doar la familie și la școală; la invitații, sursa se trece singură „Linkul de invitație al unui coleg”;
    textele postărilor le-am scris eu din plan (planul nu avea lista lor); clipurile pentru grădiniță și after-school trimit la
    /despre și la „scrieți-ne”, pentru că acestea nu au încă o pagină publică a lor.
  - [ ] De hotărât (Flavian): o pagină publică pentru grădinițe și una pentru after-school (acum linkul lor duce la /despre, care
    vorbește despre școli); clipul 01 trimite la /incercati-gratuit, care merge doar cu înscrierea școlilor pornită (`SCOLI_GRATUIT=da`).
- [ ] Flavian, pe 11 ianuarie: pagina de Facebook, Instagram, TikTok (același nume), Google Search Console, Meta Business; bugetul de reclame.
- [ ] Mai târziu: paginile publice pe clase, materii și lecții (SEO); adresa principală de marcă; imaginea de distribuire 1200 × 630.

## 📈 Analiza de piață pentru școli (cerută pe 25 decembrie 2026)
- Făcută ca document: „sKOOLplay pentru școli: analiză de piață și ce mai putem aduce” (https://claude.ai/artifact/8KJ9nLyZ9GC8tmhDCcHTiD).
- Concluzia: nu concurăm pe catalog (SIIIR e obligatoriu și gratuit din 2025–2026), ci luăm de pe umerii profesorilor și ai directorului documentele pe care oricum le predau.
- [x] OK primit pe 25.12.2026 („hai să începem”); Flavian a cerut întâi un plan pentru fiecare punct. Planul: documentul
  „Cele cinci module pentru școli: planul de dezvoltare” (https://claude.ai/artifact/6MXUwwm9V6FvnNz1Zubhvb).
- [ ] Construim în ordine, câte un modul întreg (cod, teste, manual, școala demo, verificare pe ecran), fiecare publicat doar cu OK:
  1. Evaluarea Națională II și IV: antrenament (teste originale, barem, raport pe itemi) gata pe 12.02.2027; după proba reală
     (punctaje pe itemi după Caietul cadrului didactic al școlii, ciorna PII, proces-verbal pentru părinți, raportul școlii) gata pe 12.03.2027.
     Sursa: metodologia EN II-IV-VI (OME 6.405/2025): II = 3 teste × 45 min, IV = 2 teste × 60 min.
     - [x] 1a, partea de aplicație (v132, publicată pe 25.12.2026): pagina „🎯 Evaluarea Națională” (II și IV), câte 4 teste originale pe
       probă (20 de teste), broșura și baremul de tipărit, punctajele pe itemi, raportul pe itemi, arii și elevi, fișele pentru
       părinți, raportul clasei, manualul, școala demo.
     - [ ] 1a, de făcut: testele citite de o învățătoare de a II-a și una de a IV-a (le corectăm după observațiile lor).
     - [x] Decizie (confirmată de Flavian pe 26.12.2026): testele se dau pe hârtie, cum se dă și EN; varianta pe tabletă pentru
       itemii închiși rămâne pentru mai târziu.
     - [x] 1b, partea de aplicație (tot în v132, publicată pe 25.12.2026): fila „🏁 După Evaluarea Națională”: structura fiecărei probe
       trecută de învățător din Caietul cadrului didactic (preluabilă de la altă clasă), punctajele din fișele de evaluare,
       raportul clasei, tabelul punctajelor, ciorna PII pe arii (remediere / consolidare / aprofundare, reguli fixe), PII final,
       bifa „părinte informat” și procesul-verbal, raportul școlii pentru director („🏁 Raportul EN”), manualul, școala demo.
     - [ ] Decizii 1b: aplicația nu trimite nimic în aplicația națională de colectare (o încarcă informaticianul/secretarul);
       procesul-verbal, PII-ul și raportul școlii sunt modele propuse, nu formulare oficiale; grupele după procent sunt ale
       noastre, nu nivelurile din Caietul cadrului didactic. De arătat unui director și unei învățătoare înainte de mai 2027.
     - [x] Simulările EN acasă, pentru copiii cu abonamentul de familie (Flavian, 25.12: „copilul să poată lucra aceste
       simulări dacă are doar abonamentul de familie”): testele de antrenament ale clasei a II-a și a IV-a, în aplicația
       copilului, cu corectarea itemilor închiși și baremul pentru părinte la cei deschiși.
       Decizii (confirmate de Flavian pe 26.12.2026): gratuit primul test din fiecare probă, Premium toate; 15 bănuți la
       prima predare a unui test; cronometrul doar anunță sfârșitul timpului (nu închide testul); timpul testului nu intră
       în limita zilnică.
  2. Raportul anual de la CP (structura din Anexa 1 a metodologiei, 4 domenii, 3 niveluri pe competență) gata pe 09.04.2027.
     - [x] Partea de aplicație (tot în v132, publicată pe 25.12.2026): pagina „📋 Raportul anual (CP)”, tabelul elev × competență pe
       domenii, propunerile din răspunsurile la lecțiile de CP (de la 10 răspunsuri; ≥75% I, 50–74% S, sub 50% N), 15 competențe
       doar din observație (👁), confirmare pe coloană/domeniu, raportul copilului cu punctele tari și aspectele de remediat,
       final doar cu toate cele 49 de bife, bifa „comunicat”, tipărirea A4 pe structura anexei, manualul, școala demo.
     - [ ] De verificat: forma aprobată prin OME nr. 6.583/2024 (Monitorul Oficial nr. 909 bis/09.09.2024). Site-urile oficiale
       (rocnee.eu, legislatie.just.ro) nu au răspuns pe 25.12; textele competențelor sunt din documentul CNEE din august 2024.
       Dacă forma aprobată diferă, schimbăm lista din `server/raport-cp.js` (DOMENII).
     - [ ] Decizii 2: pragurile și minimul de 10 răspunsuri sunt ale noastre; codul SIIIR și numărul de înregistrare se scriu
       de mână (nu le păstrăm); competențele de observație (15 la CP, 18 la clasa I) sunt alese de noi după ce se poate vedea
       din întrebări.
     - [x] Raportul de la clasa I (Anexa 2, 51 de competențe), cu aceeași mecanică (Flavian, 25.12: „Da, vreau”).
     - [x] Raportul final ajunge la părinte (Flavian, 25.12: „Da, ajunge”): **📤 Trimite**, apoi părintele îl vede în pagina
       părinților și în aplicația pentru familii și îl tipărește. Copilul nu-l vede în aplicația lui.
  3. Evaluarea finală (14 perechi clasă × materie, I–IV) gata pe 07.05.2027; evaluarea inițială gata pe 30.07.2027.
     - [x] 3a, partea de aplicație (tot în v132, publicată pe 25.12.2026; Flavian, 25.12: „după ce termini treci la modulul 3a”):
       pagina „📝 Evaluarea finală” (I–IV), 14 teste finale originale cu matrice de specificații, barem, descriptori FB/B/S/I pe
       item, tabelul elev × item, calificativul propus și confirmat, analiza rezultatelor cu măsurile, tipărirea, manualul,
       școala demo. Textele competențelor din programele oficiale (edums.ro) în `curriculum/competente/`.
     - [ ] De făcut 3a: testele citite de câte o învățătoare la fiecare clasă (I–IV), ca la EN.
     - [x] Decizii 3a (confirmate de Flavian pe 25.12.2026: „rămânem la regula de acum”; alternativele discutate: procent din punctaj, predominant, prag minim, pe competențe, fără propunere): calificativul propus = media descriptorilor pe itemi (FB 4 … I 1; de la 3,5
       FB, 2,5 B, 1,5 S); un item fără răspuns = I; pragurile descriptorilor scrise pe fiecare item; ponderea unei competențe =
       punctele itemilor ei, împărțite egal când un item are mai multe competențe; testele se dau pe hârtie (varianta pe
       tabletă mai târziu); un singur test final pe clasă și materie; calificativele nu intră singure în catalog; durata 40 de
       minute la clasa I, 45 la II–IV. Competența 3.3 de la educație civică e opțională în programă.
     - [x] 3b, evaluarea inițială (v133; Flavian, 25.12: „începe cu 3b și apoi pune totul pe live”): 10 teste inițiale originale
       din materia anului trecut (română și matematică la I–IV; științe și educație civică la a IV-a), comparația inițial → final
       pe clasă și materie, legătura cu grupele ÎR, comparația în raportul învățării, școala demo.
     - [x] Decizii 3b (ale noastre): fără test inițial la materiile care încep în acel an (istorie, geografie la a IV-a; științe și
       educație civică la a III-a); la clasa I testul e din clasa pregătitoare și învățătorul citește cerințele; comparația pe
       competențe generale doar când programele au aceleași competențe generale (nu între a II-a și a III-a); un elev „a urcat”
       când calificativul final e mai mare decât cel inițial (confirmat sau, până la confirmare, propus); elevii cu I la română și
       matematică sunt doar propuși pentru ÎR, decizia e a învățătorului.
     - [ ] De făcut 3b: testele inițiale citite de câte o învățătoare la fiecare clasă, odată cu cele finale.
  4. Secretariat: registrul de intrări-ieșiri (coloanele după registrul școlii) și adeverințe de elev; fără CNP salvat; gata pe 21.05.2027.
     - [x] 4, partea de aplicație (v133, publicată pe 26.12.2026; Flavian, 25.12: „trecem la pct 4”): 📒 Registrul de intrări-ieșiri
       (numere continue pe an, primul număr de pe registrul de hârtie, ordinea zilelor, legătura cu răspunsul și cu documentul
       scanat, termenele pe registru și pe Panoul biroului, căutare, tipărire pe lună/an, Excel, anulare cu motiv) și 📄 Adeverințe
       pentru elevi (de elev, de frecvență, pentru transport sau textul școlii; toată clasa deodată; număr din registru și cod
       `AE-…` verificabil fără date despre elev; CNP-ul, data nașterii și domiciliul doar la tipărire). Doar directorul și
       secretariatul. Teste în `test/secretariat.test.js`; date în școala demo (contul de secretariat „Mirela Ionescu”).
     - [x] Decizii 4 (ale noastre, de confirmat cu o școală): modelele de adeverință sunt ale aplicației, nu formulare oficiale;
       numerotarea pe an calendaristic; la un rând se pot schimba toate în afară de număr, dată și tip; la rândul unei adeverințe
       rămân și emitentul și conținutul; cel mult 40 de adeverințe deodată; nimic nu se șterge.
     - [ ] De făcut 4: Flavian trimite un model de adeverință (și, dacă are, registrul) de la o școală (25.12: „pune pe listă cu
       adeverința model, ca să îți trimit”); după el potrivim textele modelelor și coloanele registrului.
     - Nu facem: acte de studii, adeverințe pentru personal (doar după EduSAL, dacă se cere), importul din SIIIR (doar cu
       documentația oficială).
  5. Raportul învățării pentru director (intern + pentru inspectorat, fără nume, grupuri sub 5 ascunse) gata pe 11.06.2027.
     - [x] 5, partea de aplicație (v133, publicată pe 26.12.2026; Flavian, 25.12: „hai cu punctul 5”): 🧭 Raportul învățării, pe
       modul sau pe an; forma pentru consiliu și forma pentru inspectorat (fără nume, „sub 5”, fără activitatea cadrelor);
       măsurile rescrise de director; număr din registru; tipărire A4 și Excel; învățătorul vede doar clasele lui. Teste în
       `test/raport-invatare.test.js`.
     - [x] Decizii 5 (ale noastre): la evaluarea finală se raportează calificativele confirmate, iar până la confirmare cele
       propuse, cu mențiunea câte sunt neconfirmate; competențele slabe vin din evaluarea finală, altfel din unitățile cu cel
       puțin 20 de răspunsuri; activitatea cadrelor în ordine alfabetică, fără punctaj; „sub 5” se aplică oricărui număr de
       copii între 1 și 4, nu și lui 0; comparația inițial–final se adaugă cu 3b.
     - [ ] De făcut 5: arătat unui director (forma și secțiunile), înainte de primul consiliu.
- [ ] Ce i-am cerut lui Flavian: o învățătoare de a II-a și una de a IV-a care să citească testele EN; registrul și un model de adeverință
  de la o școală parteneră; dacă adăugăm și raportul de la clasa I (Anexa 2).
- [ ] **În ordine (Flavian, 26.12.2026: „facem asta în ordine”):**
  1. [x] Legătura învățător–părinte: anunțuri pentru clasă, mesaje între adulți (fără chat pentru copii), cereri online de la părinți.
     Gata în v134 (publicată pe 27.12.2026), pagina „💬 Legătura cu părinții”. Decizii luate de mine (de arătat lui Flavian):
     - doar adulți: aplicația copilului nu arată nimic; familia scrie de pe linkul pentru părinți sau din aplicația familiei (🏫 Școala);
     - firul de mesaje e pe elev, nu pe link (rămâne când linkul se reface); semnătura o scrie părintele („mama lui Andrei”);
     - mesajele și cererile le văd învățătorul și profesorii clasei; directorul doar la o clasă fără învățător; personalul niciodată;
     - anunțurile clasei: învățătorul și directorul; anunțurile școlii: doar directorul; „❗ Important” cere confirmare de citire;
     - cererea de adeverință merge direct la secretariat; învățătorul poate trimite orice cerere la secretariat, cu o notă;
       după „📄 Fă adeverința”, cererea se rezolvă singură și familia află că o poate ridica (adeverința nu se trimite pe internet);
     - un refuz („Nu se poate”) cere un răspuns scris; cererile nu sunt formulare oficiale, actul medical rămâne pe hârtie;
     - limite: 20 de mesaje și 10 cereri pe zi de la o familie, 3 secunde între mesaje; învățătorul poate opri mesajele și scrie
       când răspunde; totul se șterge după 400 de zile (scris și în politica de confidențialitate);
     - nu facem catalog, absențe oficiale sau note: cererea de absență e doar anunțul familiei.
  2. [x] Planificarea calendaristică pentru învățători (gata înainte de septembrie 2027).
     Gata în v134 (publicată pe 27.12.2026), pagina „📅 Planificarea calendaristică”. Decizii luate de mine (de arătat lui Flavian și unei
     învățătoare): coloanele obișnuite (unitate, competențe, conținuturi, ore, săptămână, observații), nu un formular oficial;
     orele se împart după numărul de lecții; o săptămână de recapitulare și evaluare inițială (de la clasa I) și una de
     recapitulare finală; „Școala altfel” și „Săptămâna verde” le alege învățătorul pe clasă; editează și profesorii clasei.
     - [ ] De făcut când apare ordinul pentru 2027–2028: structura anului în `server/calendar.js` (planificarea o ia singură).
     - [ ] De întrebat o învățătoare: dacă vrea și proiectarea pe unități de învățare (activitățile, resursele, evaluarea).
  3. [ ] Pentru director: calendarul directorului, procesele-verbale CA/CP, dosarul pentru evaluare și RAEI, inventarul anual.
     - [x] Calendarul directorului: gata în v134 (publicată pe 27.12.2026). Decizii: îl văd și îl completează directorul și secretariatul
       (nu învățătorii); adună singur anul școlar, termenele deschise din registru și evaluările claselor; termenele oficiale
       nu le pune aplicația; repetarea lunară mută o zi de weekend sau liberă pe următoarea zi lucrătoare; export .ics.
     - [ ] Procesele-verbale CA/CP, dosarul pentru evaluare și RAEI, inventarul: **aștept modelele de la Flavian** (structura RAEI
       din platforma ARACIP, fișele de evaluare anuală, formularele de inventariere, un proces-verbal de la o școală parteneră).
  4. [ ] Apoi: „Povești adevărate” și la școală (✅ gata în v134; vocea așteaptă OK); apoi încercarea cu desene animate pentru povești.
  5. [x] **Raportul zilnic pentru părinți** (Flavian, 26.12.2026; gata în v134, publicată pe 27.12.2026), după partea din modulul 3 care nu așteaptă modele:
     la finalul zilei, învățătorul trimite fiecărei familii un raport construit cu AI din activitățile elevului din ziua
     respectivă, pe care îl dezvoltă tot cu AI până la capăt. Decizii (26.12.2026, prin întrebări):
     - **AI vizibil** la învățător, doar aici: butonul „✨ Scrie propunerea” și nota „text propus automat; îl verificați
       înainte de trimitere”. Regula „școlile nu văd AI” rămâne pentru restul aplicației;
     - secțiuni: ce a lucrat azi (din aplicație), ce a mers bine, unde mai are nevoie de sprijin, ce puteți face acasă,
       **comportament** (bife + notă scurtă), **masa** (tot / o parte / deloc, doar bife), **starea zilei** (emoticon),
       **anunț pentru mâine** (același pentru toată clasa);
     - pleacă **doar când învățătorul apasă Trimite** (pe rând sau „Trimite tuturor”); familia îl vede în „Școala” de pe
       pagina părinților și în aplicația de acasă, cu notificare;
     - de făcut odată cu el: numele copilului nu pleacă la furnizorul de AI (se pune după), furnizorul (Anthropic) trecut
       în politica de confidențialitate pentru acest scop, informarea părinților înainte de folosire (vezi DPIA).
     - făcut: pagina „📝 Raportul zilei” (meniul clasei), propunerea și „Dezvoltă” fără nume (nici ale colegilor), șablon
       fără cheie, trimiterea pe rând sau tuturor, „Școala” pe pagina părinților cu „✓ Am citit”, politica de confidențialitate,
       manualul. Rămâne la Flavian: informarea părinților înainte de prima folosire într-o școală (DPIA, punctul de dinainte
       de primul contract). Modelul AI se poate schimba din `RAPORT_ZILNIC_MODEL` pe Render (de exemplu unul mai ieftin).
- [ ] Mai târziu: calendarul directorului, dosarul pentru evaluare și RAEI,
  procese-verbale CA/CP, achiziții directe, inventarul anual, curs de formare acreditat (cererile online și mesajele către părinți: gata în v134).
- Reguli: importul în SIIIR doar după documentația oficială; ciornele pe structura încărcată de școală, nu formulare ghicite;
  prețurile concurenților sunt din rezultatele căutării, de verificat înainte de orice ofertă.

## 🇷🇴 Povești adevărate (cerute pe 24 decembrie 2026)
Flavian: „povești din întâmplări reale… despre daci, despre romani… nu ca o lecție, ci ca o poveste… imagini animate…
de la clasa pregătitoare până la clasa 4… 10 pentru fiecare materie… istorie, geografie, agricultură, păduri, faună, plante”.
Decizii (ale mele, cum a cerut „tu să decizi dificultatea”): 6 teme × 10 povești, câte 2 pe temă la fiecare clasă; CP 5 pagini
și 3 întrebări → clasa a IV-a 8 pagini și 5 întrebări; totul adevărat (legendele numite legende), fără sânge, bătălii povestite
blând; scene desenate în cod (fundaluri + personaje emoji animate), fără chipuri de oameni reali; doar acasă, deocamdată.
- [x] 60 de povești: istorie, geografie, agricultură, păduri, faună, plante (`public/js/adevarate/`)
- [x] Fila **🇷🇴 Adevărate** la Povești, scene animate, întrebări, steluțe și bănuți, „💡 Știai că?”; test; manual (v131)
- [x] (25.12) Extindere cerută: toată istoria românilor în ordinea timpului (40), istoria lumii (30), Biblia și credințele
  lumii (20), „Cum funcționează?” (20); la final „Răspund la întrebări” sau „Doar am ascultat”. Flavian a dat ca
  inspirație paginile de Facebook Povăstorie, Paladin și „Stai cum” (Facebook nu se poate deschide de aici: poate trimite
  capturi; conținutul rămâne scris de noi, original).
  ✅ Poveștile erau deja scrise (commit 2bc41a5, 160 în total, 9 teme); pe 31.12 am verificat și am încheiat: scenele de la
  „Biblia și credințele lumii” nu mai desenează personaje (Noe, Moise, Iisus, Buddha, Rama, îngerii, Ganesha, Hanuman):
  doar locuri, obiecte, lumini și animale; am scos numele oamenilor în viață (Tőkés, Aldrin, Berners-Lee); teste noi
  (fără figuri la credințe, tema ascunsă la școală cu bifa 🕯️ scoasă, fără oameni în viață); manualul (acasă și școală).
  Decizie: nu am adăugat alte 110 (ar fi dublat temele cerute); vocea: 5.319 propoziții în colecția `adevarate`, 5.303
  înregistrate, 16 lipsă (566 de caractere: 5 din textele schimbate azi, 11 mai vechi).
- [ ] Desene animate pentru scene, în locul celor din cod (Flavian, 26.12: „păstrăm așa deocamdată, dar după ce finalizăm
  vreau să încercăm să facem cu desene animate”): de încercat după cele trei module de mai jos (legătura cu părinții etc.).
- [x] Aceleași povești și la școală, în „Cărți de citit” pentru clasă (Flavian, 26.12: „da, și la școală”): gata în v134
  (publicată pe 27.12.2026), fila „🇷🇴 Povești adevărate”, cu scenele animate, întrebările și „Știați că?”.
  - [ ] Vocea înregistrată pentru ele la școală: 5.341 de propoziții, ~192.000 de caractere (≈192.000 de credite ElevenLabs);
    **aștept OK-ul lui Flavian** înainte de generare. Până atunci, „🔊 Citește” spune că vocea nu e gata.
- [ ] (după publicare) vocea se face la prima ascultare și costă credite ElevenLabs: de urmărit consumul

## 🎙️ Vocea poveștilor (cerută pe 24 decembrie 2026)

- [ ] Flavian: „vocea lui Kooli din povești e monotonă; trebuie o voce blândă, caldă, mai în vârstă, de femeie și de
  bărbat”. Poveștile pornesc acum cu vocea lui Kooli (Dede, cu setările vioaie ale replicilor scurte); în cititor se pot
  alege deja Povestitoarea (Amalia) și Povestitorul (Leon Ciobanu). **Kooli rămâne o alegere și nu se șterge nimic din
  ce s-a înregistrat** (cerut de Flavian).
  - [x] Mostre de ~1 min din „Ariciul Tudorel și frunza cea moale”: Leon Ciobanu, Vasile Poenaru, Amalia, Corina Ioana
    (o generare pe voce, 4 × 380 de credite).
  - [x] Flavian nu le-a plăcut; i-am trimis 20 de mostre scurte gratuite (10 bărbați, 10 femei) din biblioteca de voci.
  - [x] Mostre cu povestea pentru alegerea lui: Liliana Pop (femeie), Ciprian Pop, Geo, Daniel (bărbați); 4 × 380 de credite.
  - [x] **Bărbat: Geo** (`flT7eoDJclYSobTEQL4e`), ales de Flavian pe 24.12.
  - [x] Femeie: îi place Liliana Pop (`m8sibQncdwugUFYz7HhA`); a cerut 5 voci asemănătoare ca să compare: ElaR, Ioana,
    Anca, Mădălina, Ama (5 × 380 de credite).
  - [x] **Femeie: Anca** (`GRHbHyXbUO8nF4YexVTa`), aleasă de Flavian pe 24.12 („îmi place mai mult decât Liliana Pop”).
  - [x] Anca = Povestitoarea (P), Geo = Povestitorul (B); Povestitoarea citește implicit; Kooli rămâne alegere (v131).
  - [ ] De verificat pe live, după publicare: dacă cheia serverului nu are vocile în cont, ElevenLabs le refuză
    („Add to my voices” pentru Anca și Geo).
  - Limita noastră de credite ElevenLabs: ridicată de Flavian de la 5.950.000 la 6.000.000 (24.12).

## 🆕 Cerute de Flavian în seara de 23 decembrie (după publicarea v128)
- [x] **„⬇️ Toate orele” (Plata cu ora) a blocat aplicația** („stă în gând”, apoi „litere chinezești”). Cauza: butoanele
  de descărcare erau linkuri simple spre `/api/…csv`; serverul răspunde în 1–8 ms, dar unde `download` nu e respectat
  (aplicația instalată, browserele încorporate) adresa se deschidea ca pagină peste aplicație, fără întoarcere, cu CSV-ul
  afișat ca text stricat. Făcut (v129): `public/js/descarca.js` (fetch + salvare din octeți, „⏳ Se pregătește fișierul…”,
  mesaj la eroare, oprire după 60 s), pentru toate linkurile `<a download>` spre `/api/` din aplicația școlii; la rapoarte,
  intervalul uriaș e refuzat înainte de calcul. Decizie: nu mutăm exporturile pe alt server, sunt mici și rapide (măsurat).
  - [x] Pe telefon, în aplicația instalată, salvarea unui fișier: pluginurile native `@capacitor/filesystem` +
    `@capacitor/share` sunt în `aplicatie/` (v129); `descarca.js` scrie fișierul în Cache și deschide „Partajează”,
    iar versiunile instalate fără pluginuri păstrează varianta veche („Partajează” unde merge, altfel mesaj). Fără
    permisiuni noi (Android: `cache-path` din `file_paths.xml`; iOS: fără schimbări în Info.plist).
    - [ ] Versiunea nouă în magazine: se construiește singură când modificarea din `aplicatie/` ajunge pe `platforma`
      (GitHub Actions „Aplicația (Android + iOS)”: AAB-ul urcă în Google Play pe pista internă, ca ciornă, iar iOS urcă
      în TestFlight). Rămâne de făcut de Flavian: promovarea în producție în Play Console și trimiterea la verificare în
      App Store Connect. Până atunci, telefoanele cu versiunea veche văd mesajul cu browserul.
- [x] **Emoțiile personajelor la fiecare replică** din lecțiile animate (v129). Cauza: emoția venea doar din pozele
  „salută / gândește / bucuros” și din bucurie sau întrebare; explicațiile de la tablă (poza „arata”, 78% din replici)
  rămâneau cu poza nemișcată, de aceea Bipo „nu avea trăiri”. Acum: curios sau bucuros la explicații, gânditor la
  „Atenție”, bravo la „Așa este!” (`public/js/emotii-replici.mjs`). Tristețea rămâne doar la răspunsul greșit.
- [x] **Meniul: secțiunea „Contabilitate”, ca submeniu** (Flavian: „nu-mi place cum ai pus meniul în stânga”; vrea
  Plata cu ora, ALOP, CFP, bugetul/CAB, plățile OPME, Forexebug și salariile într-o secțiune Contabilitate, care se
  deschide în jos sau ca meniu sus, ca la jocuri, la fel peste tot; Documentele biroului în Biroul școlii). Decizie (v129):
  amândouă, același model la fiecare grup: în stânga, grupurile **💼 Contabilitate** (și 📊 Rapoarte) și **🗂️ Biroul
  școlii** (🏠 Panoul biroului, ⏱️ Pontaj, 🗄️ Documentele biroului) se deschid în jos, deschise singure pe paginile lor;
  pe pagina unui modul, sus, filele grupului (stilul filelor de materii de dinainte de joc). Pontajul stă la Biroul școlii
  (îl trece fiecare, îl semnează directorul). PRIMII rămâne link separat; „📁 Documente” (documentele PRIMII, la personal)
  devine „📁 Documentele proiectului”. Accesul e neschimbat: la profesori, Pontaj și Plata cu ora rămân linkuri simple
  (un grup cu o singură pagină nu se face grup). Adresele vechi (`/documente-birou` etc.) rămân aceleași.
- [ ] **Literele rostite corect, în română** (Flavian: „la P zice pi în engleză”, „Z nu se zice ze, se zice zâ”;
  insistă mult). Decizie: consoanele ca la abecedar, cu „â” (bâ, pâ, zâ…), cele rare cu numele (chiu, dublu ve, ics,
  i grec). ✅ Regula, pentru lecții, jocuri, povești și Kooli (`public/js/litere-rostite.mjs`), cu vocea veche păstrată
  până la refacere. De refăcut vocile: 1.740 de replici în 236 de lecții (~133.000 de caractere) și 375 de propoziții
  ale lui Kooli (~6.900). „B b” de pe tablă se spune „bâ mare, bâ mic”; semnele de calcul în cuvinte (ori, minus,
  împărțit la). ✅ Refăcute pe 23 dec. (19.073 de credite, oprit la limită): 23 de lecții de litere, toate CP și clasa I
  (consoane 1–2, desenăm literele, sunetul final, vocalele; toate `cl1-literele-*`, alfabetul, sunetele cuvântului,
  schimbăm un sunet, sunete care se cântă). Rămase pentru după 18 ian.: cl1-vocale, cl2-litera-x(-complet, 17 replici
  rămase), cl2-ordinea-alfabetica(-complet), cl2-muzica-pauza(-complet), toate celelalte lecții și propozițiile lui
  Kooli (`node scripts/voci-lectie.mjs genereaza --lectie <id> --din <dosar>` arată ce lipsește). De ascultat de Flavian:
  „sunetul mâ”, „cânți sunetul pâ. Nu merge!” (cl1-sunete-care-se-canta), „Chiu.”, „Dublu ve.”, „I grec.”.
- [x] **Literele de mână în lecțiile despre litere** (Flavian: „le pui litere de tipar; ei trebuie să învețe întâi
  literele de mână, d mic de mână, D mare de mână, toate literele”). Făcut (v129), fără să schimbăm nicio replică (vocile
  rămân): fontul Playwrite România (scrisul de școală din România, OFL), pe tablă tiparul și alături scrisul de mână, mare
  și mic, la toate cele 31 de litere, în 20 de lecții (CP: vocalele, consoanele 1 și 2, „Desenăm literele”; clasa I: cele
  14 lecții „Literele …”, alfabetul, copierea și transcrierea). Decizii: unde lecția e despre recunoașterea literelor din
  carte, rămân amândouă (tipar + de mână); unde e despre scris, litera de pe tablă e cea de mână.
  - [ ] **Explicațiile vorbite descriu încă forma de tipar** în câteva lecții („L mic e doar un bețișor drept”, „V are un
    vârf ascuțit”, „X ca două bețe încrucișate”, „F mare seamănă cu E”, „G mare e un C cu liniuță”, „H e o scăriță”;
    CP „Desenăm literele de tipar” desenează din linii doar tiparul). Pe tablă scrie „de tipar” lângă ele, dar o replică
    nouă pentru forma de mână cere voce nouă: de scris și de înregistrat după 18 ian. (credite).
  - [x] **Lecția „✍️ Desenăm literele de mână”** (CP, `cp-desenam-litere-mana`; Flavian: „Daaa, îmi place direcția”):
    copilul urmărește cu degetul literele de mână pe tablă (pasul nou `urm`, `public/js/urmarire-litera.js`), cu steluțe.
    - [x] Restul literelor, în încă două lecții (Flavian: „fă toate task-urile”): `cp-desenam-litere-mana-2` (c, t, d, l, b,
      h, k, f, L l, D d) și `cp-desenam-litere-mana-3` (r, s, v, p, g, j, z, ă, â, î, ș, ț).
    - [ ] Vocile celor trei lecții (Bipo, după 18 ian.): `node scripts/voci-lectie.mjs genereaza --lectie <id>`.
- [x] **🏛️ Muzeul: cel puțin 200 de exponate în fiecare sală** (gata în v129: 1.623 în total; dinozauri 211, celelalte
  200–204; exponatele fără desen apar cu emoji, lista desenelor e `public/img/muzeu/imagini.json`).
  - [x] Ecran de încărcare animat la fiecare sală; fiecare sală se descarcă doar când e deschisă (v130).
  - [x] Contractul cu școala + anexele GDPR (`docs/contract-scoli/`, arhiva Word cu `scripts/contract-scoli.py`).
  - [ ] Flavian completează formularul „Date de completat” (IBAN, reprezentant, emailuri, prețuri) → `date-furnizor.json`.
  - [ ] Jurist: citește contractul și confirmă citările pe textul oficial (legislatie.just.ro era căzut pe 24.12.2026).
  - [ ] Înainte de primul contract (Flavian, 24.12):
    - [ ] Înregistrare SEAP/SICAP + pachetele în catalog: o face firma, cu semnătura electronică calificată; pașii, textele
      de copiat și codurile CPV de confirmat sunt în `docs/contract-scoli/14-intern-catalog-seap.md`.
    - [x] Copia criptată în alt loc din UE: codul e gata (`server/copie-externa.js`, `docs/copie-externa.md`).
    - [ ] Flavian alege furnizorul de stocare din UE, face găleata și cheile și pune variabilele `BACKUP_S3_*` și
      `BACKUP_CHEIE` în Render (eu nu umblu la render.yaml și nu văd chei); apoi furnizorul intră în Anexa 5 și în Politica
      de confidențialitate.
    - [x] Model DPIA pentru școli (`12-model-dpia-scoala.md`) și informarea pentru părinți (`13-informare-parinti.md`).
  - [x] Termeni + Politica de confidențialitate: documentele PRIMII pot ajunge la Anthropic (persoană împuternicită
    secundară); de verificat de un jurist și de pus o clauză în contractul cu școala (v130).
  - [x] Sălile pe bucăți de câte 50: primele 50 la deschidere, următoarele la derulare (v130; `scripts/muzeu-bucati.mjs`,
    de rulat după orice schimbare într-o sală).
  - [x] „Nu e plantă” rămâne cu coral, burete, anemonă (Flavian: „lasă așa”).
  - [x] Spațiul: „Cometa Daimaca” (a doua cometă a lui Victor Daimaca, 1943) și „Observatorul Amiral Vasile Urseanu”
    (al Muzeului Municipiului București) rămân cum sunt (Flavian: „lasă așa”).
  - [x] Promptul pentru ChatGPT cu cele 1.499 de desene lipsă (Flavian: „fă-mi promptul… să le și comprime”):
    `docs/prompt-muzeu-poze/` (README cu regula de stil și comprimarea: 640×640, WebP, ZIP pe grup; un fișier pe sală,
    grupuri de câte 5), refăcut cu `node scripts/prompt-muzeu-poze.mjs` (sare peste cele care au deja desen).
  - [ ] Desenele, de la Flavian (ChatGPT), puse cu `node scripts/muzeu-importa-poze.mjs <sala> <arhiva.zip>` (verifică
    WebP, 640×640, sub 250 KB, numele exponatului; reface `imagini.json` și miniaturile de 160 px).
    - [x] 🌿 Plante: 192 primite pe 24.12 (39 de arhive), toate bune → 204/204.
    - [ ] Mai lipsesc 1.307: dinozauri 171, animale 188, spațiu 192, roci 189, invenții 188, arheologie 188, satul 191.
  - [ ] Vocea lui Kooli pentru faptele noi, după 18 ian. (credite). (Înainte: 8 săli, 124 de exponate.) Doar lucruri
  reale, verificabile (la dinozauri doar specii care au existat; unde nu sunt destule reale, nu inventăm). Textele pentru
  copii, ca cele de acum; vocea lui Kooli pentru exponatele noi după 18 ian. (credite).
- [x] **Kooli știe tot despre platformă** (v129): lecții (câte, pe clase și materii), jocuri, întrebări, povești, meserii și
  fiecare secțiune în detaliu, mai ales Remedierea (ÎR + Literație), PRIMII și Contabilitatea. Decizii:
  - cifrele nu se scriu de mână: `server/catalog-asistent.js` le numără din datele reale la prima întrebare (programa din
    `curriculum/`, lecțiile animate, băncile din `public/intrebari/`, `server/games.js`, ecranul de acasă din `familie.js`,
    Cufărul, poveștile, cărțile, benzile, muzeul, meseriile, șahul…) și le ține în memorie; cresc singure cu conținutul;
  - în promptul de sistem stă un rezumat scurt cu cifrele (~7.000 de tokeni, stabil, deci din cache), iar titlurile și
    listele le cere modelul prin 4 unelte (doar conținut, nimic despre utilizatori sau copii), cel mult 4 cereri pe
    răspuns; costul cu Haiku rămâne sub 1 cent pe răspuns;
  - manualul îi era trimis deja întreg; acum e pe capitole și cu rolurile fiecărui articol, iar regulile secțiunilor mari
    (domeniile și pragurile ÎR, reperele de citire fluentă, rolurile / tag-urile / categoriile PRIMII, fila „Despre
    finanțare”) se scot din cod, ca să nu rămână în urmă;
  - fără AI, „Câte … sunt?” primește cifra exactă; articol nou în manual: „Ce știe Kooli, asistentul, și cum îl întreb?”.
- [x] **Orașul Isteț devine „Orașul sKOOLplay”**, iar fiecare personaj din platformă (Kooli, Bipo, Cifo, Poni și
  ceilalți) primește **casa lui** în oraș. Vechiul punct „Orășelul sKOOLplay” se închide (îl acoperă orașul).
  Făcut (v129): numele nou peste tot în aplicația de acasă, manual și Kooli (id-ul `oras` rămâne, deci progresul rămâne).
  Cartier nou, **🏡 Strada personajelor** (4 × 6, cu trenul de la Gară, deschis din prima zi): 21 de case (Kooli, cu Kooli
  băiat și Kooli fată în aceeași casă, și cele 20 de mascote), Piața personajelor și Caruselul. În casă: salutul animat,
  replica personajului (doar text), „📚 Lecțiile lui …” și o întrebare din materia lui (1 bănuț, o dată pe zi pe casă, cel
  mult 5 case pe zi; insigna „🏡 Prietenul personajelor” după toate cele 21). Decizii: Kooli fată nu are casă separată (e
  aceeași mascotă). Flavian (23 dec.): în Casa lui Kooli apare doar Kooli-ul ales de copil (fată sau băiat), nu amândoi. Benzile „Kooli Fulger” păstrează „Orașul Isteț” în poveste
  (replicile au voce înregistrată; schimbarea textului ar cere înregistrări noi): de hotărât de Flavian.

- [x] **PRIMII: contractul, anexele, bugetul și graficul de activități se văd în platformă** (Flavian: „nu văd deloc
  anexele, contractul, bugetul, graficul de activități”). Făcut (v129): în „📁 Documentele proiectului”, sus, documentele
  de bază, fiecare cu locul lui („✓ Încărcat” / „Încă neîncărcat” și „⬆️ Încărcați”): Contractul de finanțare, Anexele
  contractului (mai multe fișiere), Bugetul proiectului, Graficul de activități, Cererea de finanțare (versiunile vechi
  rămân în listă); dedesubt, celelalte categorii; ✏️ mută un document în alt loc. Lista e într-un singur loc:
  `DOCUMENTE_CHEIE` din `server/routes/primii.js` (un rând pe document). În demo nu am pus contract sau anexe inventate.
  - [ ] **De la Flavian: lista tuturor documentelor proiectului** (a zis că o trimite). Se adaugă ca rânduri în
    `DOCUMENTE_CHEIE` (manualul și Kooli o citesc de acolo; articolele `scoala-primii-documente`, `birou-documente`).
- [x] **PRIMII: „🤖 Documente generate”** (Flavian: școala încarcă draftul a ceea ce trebuie să iasă, noi îl generăm în
  spate cu Claude și îl verificăm; secțiunea AI blocată pentru ei). Făcut (v129): fila nouă în 🎯 PRIMII (și în
  „📁 Documentele proiectului” la personal): școala trimite modelul (PDF, Word, Excel) și ce trebuie să conțină și vede
  starea: Trimis → În lucru → Gata (descarcă documentul gata; mesajul nostru apare lângă cerere; se retrage cât e
  „Trimis”). Școala nu are niciun buton de AI. Administratorii platformei: **🎯 Cereri PRIMII** (`/platforma/primii`,
  cu numărul cererilor noi în meniu): toate cererile tuturor școlilor, modelul, documentele proiectului școlii, starea,
  mesajul și „⬆️ Încarcă documentul gata” (cererea trece singură la „Gata”). Aceleași reguli ca la documente (15 MB,
  300 MB pe școală, socotite împreună). Cod: `server/routes/primii-cereri.js`, tabelul `primii_cereri`.
  - [x] **Pasul următor: generarea cu Claude, în spate (doar administratorii).** Făcut (v129): în 🎯 Cereri PRIMII,
    „🤖 Generează cu AI” (`server/primii-generare.js`): modelul, nota și documentele proiectului merg la Claude (PDF ca
    document; Word/Excel .docx/.xlsx/.odt/.ods citite ca text în `server/office.js`, fără biblioteci noi; .doc/.xls vechi
    nu se pot citi și apar la „Nu au intrat în generare”), răspunsul structurat devine un document Word pus ca **ciornă**
    (doar la administratori): „⬇️ Descarcă ciorna”, „✅ Trimite școlii” sau „⬆️ Încarcă documentul gata” corectat.
    În fundal, cel mult 3 minute; o generare odată pe cerere; `PRIMII_LIMITA_ZI` (30) pe zi; jurnalul ține tokenii.
    Pe Render: `ANTHROPIC_API_KEY` (aceeași ca la Kooli); opțional `PRIMII_MODEL`, `PRIMII_LIMITA_ZI`. Pentru modelele
    Excel, ciorna e deocamdată tot Word.
  - [x] ✅ Deschis pentru școli (Flavian, 01.01.2027), gratuit deocamdată. **Pentru școli rămâne blocat până hotărăște Flavian; de hotărât costul pe cerere** (și dacă trecem în termeni
    că documentele proiectului pot fi trimise la un asistent AI; pagina școlii spune deja că un om verifică documentul). ✅ Email la fiecare cerere nouă (Flavian: „da, vreau”), către `EMAIL_ECHIPA` (altfel
    contact@digitalitysmart.ro), ca alertele cu școli noi.
- [x] **Date în modulele de contabilitate, ca să se înțeleagă fluxul** (Flavian: „la plata cu oră, ALOP, CFP, buget e
  gol; bagă-mi niște date”). Făcut (v129): administratorul platformei, din fișa școlii, pune și șterge **date de exemplu**
  (aceleași ca în demo, marcate „exemplu” / „EXEMPLU-…”), cu banda „📚 Aici sunt date de exemplu…” pe cele 8 pagini.
  Decizii: doar administratorul platformei (școala nu are buton); fără conturi noi (pașii apar în numele directorului,
  al contabilului sau al secretarei, dacă școala îi are); nu se ating pontajul, echipa PRIMII și setarea CFP; un modul cu
  date proprii se sare; ștergerea scoate exact rândurile puse (`date_exemplu`). De făcut pe live: „📚 Încarcă date de
  exemplu (contabilitate)” în fișa școlii lui Flavian, după publicare.

Publicarea pe live: **o dată, la finalul zilei**, nu după fiecare modul (Flavian, 23 dec.). Până atunci, versiunile
se adună pe branch.

**Regula lui Flavian (23 dec.): le facem pe toate, în ordinea de mai jos, una după alta, fără oprire, până la ultima.**
Ce cere Flavian pe parcurs se notează aici, la locul potrivit, și apoi se continuă lista.

1. ✅ Planul discuției cu contabilul.
2. ✅ ALOP + CFP.
3. ✅ Analiza celor șase firme de contabilitate bugetară.
4. Manualul aplicației în platformă (prioritate foarte mare):
   - ✅ pagina, căutarea, „❔ Cum fac?”, Kooli din manual;
   - ✅ „👉 Arată-mi” (+ verificarea pe toate articolele și repararea pașilor care nu găsesc butonul);
   - ✅ ghidul de pornire pentru profesor, refăcut (cerut pe 23 dec.: lecțiile, jocurile, ce e interesant);
   - clipurile cu vocea lui Kooli: când sunt credite de voce (reînnoire 18 ian. 2027).
5. ✅ Lecțiile materiilor opționale (P5): toate cele 372 (ultimele, 23 dec.: 127 de sport — fotbal CP–IV, minibaschet și
   minihandbal III–IV, Viitorii olimpioni IV). STADIU: 1308 din 1308 lecții din programă gata. Lipsesc doar vocile (credite).
   De verificat cu un antrenor: regula „4+1” la minibaschet și timpul de joc „în primele sferturi” (programa e neclară).
6. ✅ „Știai că?” (P6): 140 de lecții, 7 unități pe clasă (verificat 23 dec. cu `scripts/verifica-stiai.mjs`).
   Lipsește doar vocea (credite, din 18 ian. 2027).
7. ✅ Muzeul meu (P7): toate cele 8 săli au pozele lor (cele 84 de exponate de la Flavian, 23 dec., micșorate de la
   160,9 MB la 6,6 MB). Lipsește doar vocea faptelor (credite).
8. ✅ Benzile desenate „Kooli Fulger” (P8): 5 volume × 10 episoade (`public/js/benzi/`). Lipsește doar vocea.
9. ✅ Școala de șah (P9): etapele 1–4 gata. Lipsesc vocile lecțiilor (și „Pioni” → „Poni” în lecția cu voce).
10. Contabilitate: CAB → OPME → Forexebug → EduSAL.

## 📘 Manualul aplicației (ghidul profesorului): PRIORITATE FOARTE MARE (cerut pe 23 decembrie 2026)

Planul complet e în `docs/manual-aplicatie.md`, iar regula permanentă e în `CLAUDE.md`.
- În meniu: lângă Sunete, Invită un coleg, Adeverință de portofoliu, Contul meu. Pe fiecare pagină: „❔ Cum fac?”.
- Fiecare bucată din platformă, explicată:
  - clipuri înregistrate ca lecțiile animate („apăsați aici, apoi aici”), cu vocea lui Kooli;
  - pașii scriși.
- Căutare („cum fac…?”), fără diacritice, cu sinonime.
- Kooli în chat:
  - răspunde din manual;
  - asistă pas cu pas, cu „Arată-mi” (deschide pagina și luminează butonul).
- **La fiecare modul nou și la fiecare schimbare, manualul se actualizează în același commit.**
- [x] Pagina manualului (`/manual`) + căutarea + 129 de articole + „❔ Cum fac?” în bara de sus (v128, nepublicat).
  Articolele: `public/js/manual/art-*.js`. Căutările fără rezultat apar la Platformă → Întrebări din chat.
- [x] Kooli folosește manualul (cu AI și fără) și pune linkurile „📘 În manual” sub răspuns.
- [x] „Arată-mi” (tur ghidat: deschide pagina și luminează butonul), v128.
- [x] **Ghidul de pornire pentru profesor, refăcut** (cerut de Flavian, 23 dec.; gata în v128): cel de acum arată doar meniul și nu-i
  place deloc. Noul tur trebuie să arate ce e interesant pentru profesor: lecțiile animate (deschide una),
  jocurile la tablă (cum pornește un joc cu clasa), „Ce facem azi”, temele pentru acasă, poveștile și cărțile,
  steluțele/mascota clasei, rapoartele. Se face imediat după „Arată-mi”, înainte de P5, cu același mecanism
  (luminează și se apasă).
- [~] Clipurile (Playwright pe școala demo + vocea lui Kooli), refăcute automat la schimbări.
  - [x] Clipuri cu subtitrare pentru 27 de articole importante (profesor și director), „▶️ Vezi clipul” în manual și în
    „❔ Cum fac?”, `scripts/clipuri-manual.mjs` (`verifica` / `schimbate` după amprenta pașilor), v128.
  - [ ] Vocea lui Kooli pe pași (după credite): `voci-texte.mjs colecteaza clipuri`, apoi „voce”: „M” în `index.json`.
  - [x] Clipuri și pentru celelalte articole (v128): 76 de clipuri, 28 MB (limita în test: 40 MB; pontajul și documentele biroului adăugate după publicare), cele mai folosite întâi:
    clasa, elevii, profesorii și personalul, biroul școlii și 10 pentru aplicația familiei (capitol nou pentru părinți, cu
    **📘 Ajutor** în zona părintelui). Fără clip: articolele fără date în demo (Harta greșelilor, calificativele, „Ce le e
    greu”), pontajul și documentele biroului (ecrane în schimbare), semaforul (microfon).
  - [x] Refacerea automată (v128): `.github/workflows/clipuri-manual.yml`, la fiecare PR spre `platforma` reface clipurile
    vechi și le pune pe ramura PR-ului („Manual: clipurile refăcute automat”). Local: `verifica` / `schimbate`.
- [x] Testul `test/manual.test.js` (fiecare pagină din meniu are articol; articolele trimit doar spre pagini existente).
- [ ] „Ce e nou” la fiecare publicare: `docs/manual-aplicatie.md` + `NOUTATI` din `public/js/manual/index.js`.
- Găsite la scrierea articolelor (de decis / de reparat):
  - [x] Fișa elevului trimitea la un buton „⭐ Steluțe” care nu există → acum „⭐ Steluțele clasei” din meniul clasei.
  - [x] Turul de pornire spunea „o lună gratuită” la invitarea unui coleg → 45 de zile, ca pe pagina „Invită un coleg”.
  - [x] Echipa PRIMII trimitea la „Invită un coleg” (care e pentru alte școli) → „îi adaugă directorul din Profesori și personal”.
  - [x] Mascota clasei se poate schimba: „✏️ Schimbă mascota” pe pagina mascotei (progresul rămâne).
  - [x] Teme, bilete și fișe la CP: lista lecțiilor clasei pregătitoare (inclusiv „Știai că?”).
  - [x] Fișele pentru ședință: mesajul și observațiile se salvează în cont (pe server), se văd de pe orice calculator;
    observațiile unui copil apar și pe fișele clasei.
  - [x] Echipa PRIMII arată rolul fiecăruia (Director, Profesor, Secretariat, Contabilitate, Personal proiect).

## 🧾 Modulul Contabilitate (cerut pe 23 decembrie 2026; îl luăm secțiune cu secțiune)
Secțiunile cerute:
- EduSAL (salarii, sporuri, contribuții, state de plată);
- CAB (angajamente bugetare);
- Forexebug (execuție și raportare);
- ALOP (angajare, lichidare, ordonanțare, plată);
- OPME (ordine de plată multiple către Trezorerie);
- PCO (plata cu ora);
- CFP (control financiar preventiv).

Principiu: sistemele statului rămân obligatorii și nu le înlocuim. Platforma pregătește datele, ține evidența și fluxul
documentelor, verifică și exportă, iar depunerea se face în continuare în sistemele oficiale, cu semnătura școlii.

Ordinea propusă:
1. PCO, pe pontaj;
2. ALOP + CFP (fluxul documentelor și registrele);
3. CAB;
4. OPME;
5. Forexebug (calendarul raportărilor și reconcilierea);
6. EduSAL (datele de intrare și verificarea statelor).

Detaliile, deciziile și lista platformelor din piață sunt în `docs/contabilitate.md`.
- [x] PCO: plata cu ora (v127, nepublicat):
  - ore pe zile, clase și discipline;
  - trimitere → aprobarea directorului → blocare;
  - cadre didactice asociate, fișa individuală, statul CSV pentru EduSAL;
  - date demo inventate.
- [x] Decizie: fiecare școală cu PJ are contabilul ei (contul e legat de o singură școală, cu arondatele).
- [x] Mostrele le facem noi, cu date inventate. Formatele de import (CAB, Forexebug, OPME) urmează exact documentația
  oficială și se verifică o dată cu un fișier real.
- [x] Analiza celor șase firme (în docs/contabilitate.md). Softeh nu a răspuns; de reîncercat.
- [ ] De confirmat: formularele ALOP după OMFP 1140/2025 („document de fundamentare”) sau după OMFP 1792/2002.
- [x] ALOP: câmpurile „cod angajament” și „indicator angajament” CAB pe dosar și pe OP; numărul celor nevizate la CFP.
- [ ] Planul discuției cu contabilul (Flavian are pe cineva):
  - ce îi arăți;
  - întrebările pe fiecare secțiune;
  - ce informații ne trebuie.
- [x] ALOP + CFP (v128, nepublicat):
  - dosare cu tot fluxul, viza CFP cu refuzuri, aprobarea directorului;
  - alerte pentru ce e de făcut și ce stă blocat;
  - execuția pe articole, registrul CFP, fișa dosarului;
  - date demo inventate.
- [ ] Formularele oficiale ALOP (OMFP 1792/2002), după modelele contabilului.
- [x] CAB (v128, nepublicat):
  - bugetul pe sursă și articol, cu istoricul modificărilor; disponibilul;
  - viza CFP pe angajament oprită peste credite; avertisment la propunere;
  - codul și indicatorul din CAB pe dosar (amintite la plată), lista „De făcut în CAB”;
  - CSV ca tabel de lucru (nu fișier de import); date demo inventate.
- [x] OPME (v128, nepublicat):
  - loturi de plăți din ordonanțările aprobate, câte o sursă (un cont plătitor) pe lot;
  - verificări: IBAN și CUI (cifrele de control), contul școlii la Trezorerie, suma, codul din CAB;
  - pregătit → trimis în Forexebug → plătit (dosarele ALOP devin plătite); borderou și CSV de lucru, nu fișierul OPME.
- [x] Forexebug (v128, nepublicat): calendarul raportărilor (formularele trecute de contabil; lista obișnuită doar
  la cerere, „de verificat”), stările depus / validat / respins, alerte, reconcilierea plăților ALOP cu cele raportate.
  Nu întocmim și nu depunem raportările; nu ghicim formatul lor. Termenele trec peste weekend și sărbătorile legale.
- [x] EduSAL (v128, nepublicat): variabilele lunii (concedii, absențe, modificări; orele PCO aprobate), fluxul
  trimisă → preluată, verificarea statului lipit din Excel (coloanele noastre), dosarul ALOP pentru salarii.
  Nu calculăm salarii; nu ghicim formatul EduSAL. Toate cele 7 părți de contabilitate sunt făcute.

## Conturi de personal + director gratuit + pontaj (făcut în v127, nepublicat)
- [x] Roluri noi:
  - Secretariat, Contabilitate, Personal de proiect (de ex. expert angajat din exterior în PRIMII);
  - nelimitate, nu ocupă locuri de profesor;
  - le face directorul, iar personalul de proiect și coordonatorul PRIMII.
- [x] Ce au:
  - Biroul școlii (licența, cifre, cele mai active clase, personalul);
  - Pontaj;
  - Documentele proiectului.
  Ce nu au: clase, elevi (nici nume), jocuri, lecții, întrebări, teme, invitații.
- [x] Directorul e gratuit în licență dacă nu predă (dacă e învățătorul unei clase sau predă la o clasă, ocupă un loc).
- [x] Pontaj:
  - pentru toți: ore pe zi și activitate, ultimele 2 luni;
  - vede tot: directorul, secretariatul, contabilitatea, coordonatorul și responsabilul financiar PRIMII;
  - export CSV pentru Excel.
- [x] Rapoarte pentru contabilitate (v128, nepublicat): pagina 📊 Rapoarte, pe luni (ALOP pe faze, articole bugetare cu
  indicatorul CAB, loturi OPME, PCO, pontaj, variabilele EduSAL) și pe proiect (cheltuielile PRIMII, pontajul personalului
  de proiect, documentele pe categorii), cu CSV pentru Excel și tipărire. Decizii: doar din datele platformei, fără
  sume calculate; „Raport intern de lucru; nu înlocuiește raportările oficiale (Forexebug, EduSAL)”; drepturile sunt
  cele ale paginilor de unde vin datele; dosarele ALOP se leagă de proiect (câmpul `proiect`, „🎯 Proiectul”).
- [x] 🗄️ Documentele biroului (v128, nepublicat): directorul, secretariatul și contabilitatea încarcă documente pe
  categorii (State de plată, Contracte, Decizii, Adrese și corespondență, Altele, plus categorii proprii) și pe luna la
  care se referă; filtru pe categorie și lună, descărcare, cine și când. Decizii: le văd toți cei din birou (secretariatul
  și contabilitatea văd și categoriile celuilalt); profesorii și personalul de proiect nu (ei au „📁 Documentele
  proiectului”, ca până acum); categoriile proprii le adaugă directorul și secretariatul (se scot doar goale); fiecare își
  șterge documentele, directorul pe toate; aceleași tipuri și limite ca la PRIMII (PDF, Word, Excel, 15 MB, 300 MB pe școală).
- [x] ✍️ Semnarea pontajului de director (v128, nepublicat): pe persoană și lună sau pentru toți cei nesemnați; se
  păstrează orele semnate și amprenta lor, ca o schimbare de după semnare să apară („Modificat după semnare”); luna
  semnată e blocată până la „↩️ Retrage semnătura” (cu motiv, în Jurnal). Starea apare în CSV-ul pontajului și în
  📊 Rapoarte pe luni. Decizii: semnează doar rolul de director (directorul adjunct are același rol în platformă); se poate
  semna și luna în curs, nu una viitoare; e o semnătură internă, în platformă, nu una electronică calificată (scris pe pagină).

## Lista mare, în ordine (actualizată la 20 decembrie 2026)

Tot ce a cerut Flavian și nu e încă gata. Ordinea e cea confirmată; ce e „în așteptare” depinde de el.

**Publicat pe live (jocuri-v113, 20 decembrie 2026)**
1. [x] Orașul Isteț, etapa 2: gara, cele 3 cartiere (36 de meserii în oraș), garajul cu vehicule și culori.
1. [x] Orașul Isteț, etapa 3: orașul cu un prieten (reacții din listă, fără chat).

**Publicat pe live (jocuri-v112, 20 decembrie 2026)**
1. [x] Orașul Isteț, etapa 1 (centrul, 18 meserii, semafoare, stele, bănuți, insigne, 6 abțibilduri).
1. [x] Emoțiile lui Penso.
1. [x] Toate jocurile deschise din prima, cât testăm (la lansare: `CUFAR_TREPTAT=1`).
1. [x] Defect iPhone (raportat de Flavian): în Atelierul de pictură, două atingeri rapide măreau ecranul și nu se mai
   putea reveni (telefonul în landscape). Acum: fără zoom la atingere dublă și cu două degete pe paginile copiilor
   (și în jocurile clasei), fără mărirea textului în landscape, iar dacă ecranul rămâne totuși mărit, revine singur
   (`public/js/fara-zoom.js`). Pagina părintelui păstrează zoom-ul.

**Publicat pe live (jocuri-v111, 20 decembrie 2026)**
1. [x] Traseul, Mina și Magazinul în doi (cu Kooli, cu familia, cu un prieten online): Traseu = cursă (Kooli pe traseu /
   familia pe rând cu „umbra” copilului / online deodată); Mina = săpăm împreună până la comoară (pe rând cu Kooli, care
   cere ajutor când greșește; pe rând cu familia; online deodată); Magazin = familia joc de rol (unul cumpără, celălalt
   vinde, copilul verifică restul primit), Kooli / online = două magazine, aceiași clienți, cine servește corect mai mulți în 3 min.
1. [x] Muzeul meu: 7 săli noi (Animalele lumii, Lumea plantelor, Arheologia, Spațiul, Roci și cristale, Satul de demult,
   Invențiile), câte 12 exponate cu fișă, „Știai că…”, întrebări pe vârstă, „Cine sunt eu?” (ghicitori), vitrină, bănuți
   și câte un abțibild pe sală. Ghizi: Frunzi, Clepsi, Globi, Ursi, Sclipi. Cel puțin 3 exponate din România pe sală.
1. [x] „Știai că?”: câte 2 unități noi pe clasă (40 de lecții noi, 140 în total). CP: Puii animalelor, Anotimpurile;
   I: Mașini și vehicule, Sunete și muzică; II: Animale din România, Apa; III: Hărți, busole și exploratori, Animalele
   și anotimpurile; IV: Energia și electricitatea, Clima și grija pentru planetă. Vocea lor vine după reînnoirea creditelor.
1. [x] Emoțiile lui Globi și Noti.

**Urmează (ordinea confirmată)**
2. [x] Orașul Isteț: joc mare în stil Roblox, cu mașina prin oraș; descoperi orașul răspunzând la întrebări.
   Propunerea: doc-ul „Orașul Isteț — propunere”. Decis de Flavian (20 dec.): mai multe clădiri și meserii (20 în centru,
   18 în 3 cartiere, 36 de meserii); „De-a meseriile” rămâne și joc separat.
   - [x] Etapa 1, centrul (publicat în v112): 20 de clădiri (Casa mea, Gara, 18 meserii: 13 din „De-a meseriile”
     și 5 noi: bibliotecar, casier, farmacist, brutar, ghid de muzeu), mașina cu copilul la volan și Kooli în dreapta,
     săgeata ghid, 3 semafoare cu treceri de pietoni (la roșu mașina nu intră), ture de 3–5 sarcini, stele de oraș,
     bănuți (3/tură, 5 ture pe zi), insigne și uniforme la prima tură perfectă, 6 abțibilduri (Permis de conducere,
     Poștașul orașului, Cumpărătorul isteț, Erou la urgențe…). Se descoperă în cufăr după 10 lecții.
   - [x] Etapa 2 (publicată în v113): gara și cartierele, cu trenul. Fiecare cartier are 8 locuri
     (gara lui, 6 meserii și un loc de vizitat) și peisajul lui. 🌳 Parcul și Lacul (6 ⭐): grădinar, îngrijitor la zoo,
     salvamar, fotbalist, muzician, pictor + Locul de joacă; lacul cu rațe și flori. ⚓ Portul și Aeroportul (15 ⭐):
     pilot, meteorolog, marinar, astronaut, programator, lucrător la reciclare + Farul; marea cu vapoare, pista și
     avionul. 🌾 Satul (25 ⭐): fermier, morar, cioban, olar, apicultor, fierar + Fântâna; drumuri de pământ, acoperișuri
     țuguiate, câmpuri și animale. Cât testăm, toate cartierele sunt deschise din prima (scrie „deschis pentru testare”).
     Garajul (la Casa mea): bicicleta (20 de bănuți), autobuzul turistic (40), mașina de pompieri (50) și 7 culori
     (10 fiecare), cumpărate o singură dată. 4 abțibilduri noi: Prietenul parcului, Lupul de mare, Prietenul satului,
     Garajul meu. Toate cele 20 de meserii din „De-a meseriile” sunt acum în oraș, plus 16 noi (36 în total).
   - [x] Etapa 3 (publicată în v113): orașul cu un prieten. Invitația pleacă de la pagina prietenului (🎲 Un joc →
     Orașul Isteț împreună), iar prietenul o primește oriunde e în aplicație. Fiecare conduce pe telefonul lui: vezi
     mașina prietenului cu numele deasupra, unde e el (aici sau în alt cartier) și ce face („a terminat o tură de poștaș
     ⭐⭐⭐”, „a plecat cu trenul în Parc”). Fără chat: doar 8 reacții dintr-o listă (👋 Salut!, 🚗 Hai după mine!…),
     plus „📍 Mergi la prieten”, cu săgeata până lângă el. Mișcările nu se salvează. 2 abțibilduri noi: Orașul cu
     prietenii, Gașca din oraș (5 orașe cu prietenii).
   - De hotărât: Premium pentru cartiere? (la final, cu restul Premium).
3. [ ] Școala de șah a lui Kooli (propunerea aprobată de Flavian: centuri, colecția de table și piese, partide cu
   prietenii live și pe rând, doar cu reacții din listă, fără chat).
   - [x] Etapa 1 (publicată pe live): tabla, piesele și lecțiile treptelor 1–4 (17 lecții cu Poni; Kooli greșește
     ca să-l corecteze copilul). Tabla crește 4×4 → 6×6 → 8×8. Regulile complete (șah, mat, pat, rocadă,
     transformare, luarea în trecere), verificate pe server. Centurile albă, galbenă, portocalie și verde, cu diplomă.
     Războiul pionilor cu Kooli (3 bănuți pe victorie, cel mult 5 pe zi). Colecția: 8 table și 6 seturi de piese, pe
     bănuți. 9 abțibilduri noi. În cufăr: se descoperă la 8 lecții.
   - [x] Etapa 2: problemele zilei. 5 niveluri (Ia fără să pierzi, Vânătoarea de piese, Șah!, Mat într-o mutare,
     Matul ascuns), deschise de centuri; câte 3 pe zi pe nivel, aceleași pentru toți copiii; 90 pe nivel, fiecare cu
     o singură rezolvare (scripts/sah-probleme.mjs). Indiciu de la Poni, 2 bănuți pe problemă (6 pe zi), seria
     zilelor cu premii la 3/7/14/30 zile, 3 abțibilduri noi.
   - [x] Etapa 3: partide adevărate (8×8) cu Poni, pe 3 niveluri (🐣 Poni învață, 🦊 Poni se pricepe,
     🦁 Poni campionul; o victorie deschide nivelul următor), cu albele sau cu negrele (tabla se întoarce), mută
     înapoi, renunț, partida neterminată se reia. La nivelurile 1–2, Poni îl avertizează pe copil când îi rămâne o
     piesă neapărată. Victoriile aduc 3/5/8 bănuți (primele 4 pe zi). Partide în familie pe același telefon (fără
     bănuți). Remizele: pat, material prea puțin, repetarea de 3 ori, partida foarte lungă. Serverul rejoacă toată
     partida. Treapta 5 „Primele strategii” (centrul, scoate piesele, ai grijă de piese, furculița, capcane de mat)
     cu centura albastră. 4 abțibilduri noi.
   - [x] Etapa 4: partide cu prietenii, fiecare pe telefonul lui. Live (invitația apare oriunde în aplicație,
     90 de secunde) sau pe rând (invitația și partida așteaptă în Școala de șah; fără mutări 14 zile → remiză).
     Mutările trec prin server și sunt verificate; se vede dacă prietenul e pe partidă acum. Fără chat: 8 reacții
     din listă. Victoria: 2 bănuți (primele 3 pe zi; nu la renunțarea din primele mutări). Cel mult 8 partide
     deschise deodată. Abțibildul „Șah cu un prieten”.
   - [x] Profesorul de șah e acum Poni, căluțul cu coroană (poza și cele 7 emoții), în locul vechiului Pioni.
   - Lipsesc: vocile lecțiilor (după 18 ianuarie 2027). Lecția animată „Piesele de șah” are deja voce, dar spune
     „Eu sunt Pioni”: o refacem cu numele Poni când avem credite.
3b. [~] 💦 Bătălia Culorilor: joc 3D de ochit pentru 6–11 ani, fără sânge și fără moarte (cerut de Flavian pe
   20 decembrie 2026). Propunerea: https://claude.ai/artifact/5uHAcCzJ6ec42f6sNXjqs5.
   Deciziile lui Flavian: numele „Bătălia Culorilor” (îi plac toate, se poate schimba); se ochește în toate cele
   4 feluri de ținte (pete de noroi, monștri din baloane, roboței, extratereștri pufoși); întrebările sunt din
   toată materia clasei copilului; Kooli îl însoțește pe copil, Labo ține Laboratorul.
   - [x] Etapa 1: parcul cu 10 valuri și steluțe (3/6/10), Laboratorul lui Labo (5 întrebări pe set, un cristal
     pe răspuns bun, 20 pe zi; 60 pe perioada testării), 3 stropitori (pistol, dublă, tun cu baloane) și 3
     abilități (salt dublu, role, scut-umbrelă) deblocate pentru totdeauna, recorduri, 8 abțibilduri, în cufăr.
   - [x] Etapa 2–4 (gata): încă 4 lumi cu „șefi” prietenoși, restul stropitorilor și abilităților, Lada-întrebare,
     costume; joc în doi (co-op); arena „Pictează”.
3c. [x] Orașul Isteț și Lumea Cuburilor online cu mai mulți prieteni (cerut de Flavian pe 20 decembrie 2026).
   Decizii: pentru început cel mult 4 copii deodată, cu gazda cu tot (Flavian, 20 decembrie). Rămâne la 4 și la lansare;
   ridicăm limita și mărim planul Render doar după ce avem tracțiune și mulți utilizatori; cuburile apar imediat la toți; gazda poate trimite pe cineva acasă; intră doar
   prietenii invitați (aprobați de părinți); fără chat, doar reacții dintr-o listă; cuburile musafirilor rămân pe
   insula gazdei, ca un cadou; planul Render se mărește la lansare (îl face Flavian).
   - [x] Lumea Cuburilor împreună (butonul 👫 Împreună pe insula ta) și Orașul Isteț împreună (👫 în bara orașului),
     publicate în v115. Legătura e în direct (WebSocket), camerele stau în memoria serverului.
   - [x] Setarea părintelui „🌐 Jocul în direct cu prietenii” (23 dec.; pornită implicit): oprită, copilul nu trimite și nu
     primește invitații în direct (camere, duel live, șah live), verificat pe server; jocurile pe rând rămân.
   - [x] Copiii dintr-o cameră sunt prieteni cu gazda, dar nu neapărat între ei: verificat (val1c, 31.12), nu am schimbat
     nimic despre prietenie. Musafirii se văd doar cu prenumele, inițiala și avatarul (fără nume de familie, fără cod de
     prieten), nu primesc lista prietenilor gazdei, nu pot invita și nu pot trimite pe nimeni acasă, își trimit doar reacțiile
     din listă; camera se închide când pleacă gazda; după cameră nu își pot trimite nimic (reacțiile, țelul comun, duelurile,
     jocurile online cer prietenia aprobată cu codul). Nu era nicio scurgere. Test: `test/grup-musafiri.test.js`; manual:
     `familie-setari-joc`.
   Propunerea: https://claude.ai/artifact/ApYNa9NFCb21rZZSPFSmpP.
4. [ ] Jocuri de cărți: Războiul, Macao, Șeptică (cu reguli explicate).
5. [ ] Grădina mea + sezonul lunar.
6. [ ] Desenul meu animat (copilul își alege personajul; după creditele de voce).
7. [ ] Regulile sporturilor (confirmat de Flavian: le facem). „Fără sport” însemna fără lecțiile de educație fizică,
   nu fără regulile sporturilor.

**În așteptare (depind de Flavian)**
- [x] Emoțiile personajelor: toate personajele au cele 7 stări în `public/img/mascote/emotii/` (și Bali, Inimi, Trusi, Bufi,
  Ursi, Scutu, Iepu). Dede și Ailra sunt vocile lui Kooli, nu personaje separate.
- [x] Refacerea lecțiilor cu emoțiile personajelor. Trist doar cu motiv (copilul a greșit în lecție).
- [x] Lecțiile rămase din clasa a IV-a (21 dec.): Istorie 17, Geografie 25, Ed. civică 20, Limba modernă 16, Arte 8,
  Muzică 11, Joc și mișcare 9 = 106 lecții, fiecare De bază + Completă. Total: 907 lecții gata, clasa a IV-a 222/251.
  Rămân doar cele 29 de lecții de Ed. fizică (la final, „fără lecțiile la sport” acum).
  Decis de Flavian (20 dec.): nu eliminăm nimic deocamdată — lecțiile de sport deja făcute (CP–III) și Joc și mișcare rămân.
- [ ] Vocile lecțiilor fără voce (după reîncărcarea creditelor ElevenLabs, reînnoire 18 ian. 2027).
- [x] Muzeul meu: sunetele dinozaurilor (40) și ale exponatelor care chiar scot sunet din celelalte săli (37 din 84).
- [x] Muzeul meu: pozele celor 40 de specii de dinozauri (de la Flavian, 23 dec.), în `public/img/muzeu/dinozauri/`.
- [x] Muzeul meu: pozele celor 84 de exponate din celelalte 7 săli (de la Flavian, 23 dec.): PNG 1024 px, 160,9 MB →
  webp 640 px, 6,6 MB (~79 KB pe poză), în `public/img/muzeu/<sala>/<exponat>.webp`; testul `test/muzeu.test.js`.
- [ ] Muzeul meu, ce mai rămâne: vocea faptelor din sălile noi (credite).
- [x] Imaginile care nu se încarcă (X) și fața de robot 🤖 în locul lui Kooli (cerut de Flavian, 23 dec.): 🤖 scos din
  jocurile copilăriei „cu Kooli”, poveștile citite și familie.html; rezervă pentru orice imagine ruptă
  (`public/js/emoji-rezerva.js`); asistentul pornește cu poza mică a lui Kooli; testul `test/imagini.test.js`.
  🤖 rămâne doar unde e chiar un robot (Atelierul de Logică, roboțeii din Bătălia Culorilor, poveștile cu roboți).
- [x] Clepsi refăcut ca băiat (desen nou, cu mustață): poza fixă și emoțiile.

**După toate lecțiile obligatorii**
- [x] Opționalele (372 de lecții, programele sunt în `curriculum/optionale/`), gata pe 23 dec.
- [x] Limbi străine: spaniolă și italiană (pe lângă engleză, franceză, germană) + copilul repetă la microfon și verificăm
  pronunția (vocea copilului nu se păstrează). Gata în v128 (nepublicat):
  - 🇪🇸 Limba spaniolă și 🇮🇹 Limba italiană, extracurricular, exact ca franceza și germana: coloanele es și it la tot
    vocabularul (`TEME_LIMBI` din `lectii-extracurricular.js`, `FD` și `FOLOSIRE` din `plus-limbi.js`; rândurile sunt acum
    „română=franceză=germană=spaniolă=italiană=emoji”), 32 de lecții pe limbă (8 teme × clasele I–IV), toate jocurile,
    întrebarea despre articol (el/la; il/lo/la; „el agua” scos), numele, steagurile, culorile, ordinea materiilor, citirea
    în limba lor (es-ES, it-IT). Decizie: spaniola din Spania, italiana standard. Testul `test/limbi-straine.test.js`.
  - 🎤 „Repetă după mine”, acasă, la lecțiile de limbi străine (familie.js, după răspuns): „🎤 Spune și tu”, cel mult 3
    încercări, fără penalizare; comparația îngăduitoare în `public/js/pronuntie.mjs` (testul `test/pronuntie.test.js`).
    Recunoașterea vocii DOAR pe dispozitiv (`public/js/repeta-microfon.mjs`, `processLocally = true`); unde nu se poate,
    butonul nu apare. Comutatorul părintelui „🎤 Repetarea la microfon” în ⚙️ Setări (coloana `microfon`, pornit implicit).
    Decizie: doar în lecțiile de acasă, nu și în jocuri (jocurile au cronometru și adversar) și nu la școală.
  - [ ] Vocile înregistrate es/it (cuvintele spaniole și italiene) vin odată cu creditele ElevenLabs: până atunci, cuvintele
    în spaniolă și italiană nu se aud (scripts/voci-texte.mjs le culege deja cu limba es / it).
  - [x] Lecții animate pentru spaniolă și italiană (cerut de Flavian, 23 dec.): `spaniola-salut`, `spaniola-culori`,
    `italiana-salut`, `italiana-culori` (clasa I, Feni). Lipsesc doar vocile (credite).
- [ ] Kooli Prieten (copilul vorbește cu Kooli la microfon), abonament separat — vezi mai jos.

**La final / la lansare**
- [ ] Prețurile și ce oferă Premium (analiză după ce avem toate modulele).
- [ ] Limita de 10 minute pe zi pornită la lansare (vezi mai jos).
- [ ] Cufărul cu jocuri închis iar (deschidere treptată) la lansare (vezi mai jos).
- [ ] Testarea cu clase înainte de publicul larg.
- [x] Aplicațiile din magazine: build iOS automat cu urcare în TestFlight (merge din 17 dec.), AAB semnat și urcare automată în Google Play (testare internă) când sunt cheile în GitHub Secrets (butonul Înapoi pe Android: gata). De făcut de Flavian: cheile Android în Secrets (vezi `aplicatie/README.md`).
- [x] Părintele cu contul lui, de pe telefonul lui (duel live părinte–copil): gata, vezi „Joacă acasă fără echipe”.

## La lansare (când spunem „gata, publicăm pe live”)

- [ ] **Pornim limita de 10 minute pe zi pentru conturile gratuite.** Acum e oprită, cât testăm
  (`PERIOADA_DE_TEST = true` în `server/familie.js`). La lansare: `PERIOADA_DE_TEST = false`, apoi PR în `platforma`.
  Merge și fără cod, din Render: variabila `LIMITA_ZILNICA=da` o pornește imediat.
- [ ] **7 zile de Premium gratuit pentru fiecare cont nou** (cerut de Flavian, 23 dec.), apoi planul gratuit
  (10 minute pe zi). Gata făcut, dar oprit cât testăm: pornește singur odată cu `PERIOADA_DE_TEST = false`.
  Din Render, fără cod: `PROBA_LA_INSCRIERE=da` / `nu`. Contul primește Premium la înscriere (email sau Google),
  fără card și fără buton. Cu 3, 2 și 1 zile înainte de finalul oricărui Premium (gratuit, lunar, anual),
  părintele primește „Mai aveți N zile…” / „se reînnoiește în N zile” (în aplicație, pe telefon, pe email);
  mesajele merg deja acum, nu depind de lansare. Conturile făcute în perioada de test nu primesc nimic retroactiv
  (au în continuare butonul „Încearcă 7 zile gratuit”).
- [ ] **Închidem iar jocurile în cufăr (deschidere treptată).** Acum, cât testăm, toate jocurile sunt deschise din prima
  pentru toți copiii (decis de Flavian, 20 dec.; `PENTRU_TESTARE` în `server/cufar.js`). La lansare: variabila
  `CUFAR_TREPTAT=1` în Render, sau schimbăm valoarea în cod. Comutatorul părintelui „Deschide toate jocurile” rămâne.

- [ ] **Testarea înainte de lansarea către publicul larg** (decis: începem imediat ce terminăm dezvoltarea, înainte de lansare).
  În câteva clase care folosesc aplicația și câteva care nu o folosesc, cu acordul scris al părinților:
  un test de cunoștințe la început și același tip de test după 6–8 săptămâni, pe aceeași materie.
  Comparăm progresul celor două grupuri și urmărim ce funcții ajută cu adevărat (recapitularea, lecțiile Complete, jocurile).
  Datele copiilor se folosesc anonimizat. Rezultatul îl folosim la școli, la minister și la părinți.
- [ ] **Gratuitatea pentru școli** (45 de zile, până la 6 învățători, 30 de elevi fiecare; `docs/gratuitate-scoli.md`):
  pornește singură la lansare (sau din platformă, „Școli înscrise gratuit” → „Pornește înscrierea”).
  Lista școlilor e importată (23 dec. 2026, fișierul lui Flavian, anul școlar 2025–2026): 7.249 de unități primare și
  gimnaziale, cu codul SIIIR, CIF-ul PJ și școlile private. La o listă nouă: Excel → CSV, apoi
  `node scripts/scoli-import.mjs <fisier.csv> --toate`. Școlile scrise de mână („Nu vă găsiți școala?”, cu CIF) vin
  cu emailul „De adăugat în listă”; echipa le adaugă din „Școli înscrise gratuit” → „Adaugă în listă”.
  Opțional: `EMAIL_ECHIPA` = adresa care primește anunțurile (implicit contact@digitalitysmart.ro).
- [ ] **Asistentul Kooli (chat)**: fără cheie răspunde din ghidul `server/date/asistent.md`. Cu `ANTHROPIC_API_KEY` pe Render
  răspunde cu AI (implicit `claude-haiku-5-5`, ales de Flavian pe 23 dec.: ~0,5 cenți pe răspuns, ~20.000 de răspunsuri
  la 100 $; `ASISTENT_MODEL=claude-opus-5-6` dă răspunsuri mai bune, de ~4–30 de ori mai scumpe). De pus o limită lunară în Console → Billing. Limite:
  `ASISTENT_LIMITA_PERSOANA` (40/zi), `ASISTENT_LIMITA_ZI` (2000 de răspunsuri AI pe zi). Ghidul se completează după
  întrebările din „Întrebări din chat” (mai ales cele cu 👎).

## Kooli (asistentul)

- [x] **Kooli citește singur fiecare întrebare** copiilor care nu citesc (lecții, Mina, traseu, animăluțe, concurs, magazin);
  🔊 doar o repetă. Varianta citită se luminează cu galben.
- [x] **Kooli se plimbă pe ecran**: ții apăsat pe el, îl muți oriunde; rămâne acolo, iar bula lui apare lângă el.
- [x] **Voce de adolescent**: băiatul = Dede, fata = Ailra (setări vioaie: style 0.7, viteză 1.1). Numele se rostește
  **„Kuli”** peste tot unde vorbește o voce (replici, întrebări citite, lecții, vocea dispozitivului); scris rămâne „Kooli”.
- [ ] **Cheia ElevenLabs pe Render** (`ELEVENLABS_API_KEY` în Environment). Fără ea, întrebările sunt citite cu vocea
  dispozitivului, iar pe televizoare / telefoane fără voce românească nu se aude nimic.
- [ ] **Kooli Prieten** (copilul îl întreabă la microfon, Kooli răspunde cu vocea lui) — **DUPĂ ce terminăm toate lecțiile.**
  Decis: îl construim noi (varianta B/C de mai jos, nu platforma gata făcută) și e un **abonament „Kooli Prieten”**
  cu limită pe zi: cu cât plătește mai mult, cu atât mai multe minute pe zi vorbește cu Kooli (de ex. 3 pachete).
  De stabilit atunci: modelul AI (Opus 5.5 sau Haiku 5.5), prețurile pachetelor, plata prin App Store / Google Play.

  **Reguli obligatorii pentru Kooli Prieten (decise în urma analizei psihologice):**
  - **Protocol pentru situațiile grave**, scris și testat împreună cu un psiholog de copii, înainte de lansare.
    Kooli recunoaște când copilul vorbește despre abuz („tata o bate pe mama”), despre rănirea lui sau dorința de a nu mai trăi,
    despre un străin care îi cere poze, întâlniri sau secrete. Atunci: nu continuă subiectul, îi spune blând copilului
    că e bine că a spus și că trebuie să vorbească acum cu un adult de încredere (părinte, învățător) și îi dă
    **Telefonul Copilului, 116 111** (gratuit); în pericol imediat, **112**. Părintele primește imediat o notificare
    în zona părintelui (fără să fie arătat copilului ca „pârâre”). Răspunsurile din protocol sunt fixe, scrise de om,
    nu generate de AI. Lista de situații și cuvinte-cheie se revizuiește periodic cu psihologul.
  - **Fără memorie emoțională**: Kooli nu ține minte nimic despre sentimentele, familia sau secretele copilului de la o
    conversație la alta (doar prenumele și clasa, pentru lecții). Nu spune „mi-a fost dor de tine”, „sunt cel mai bun
    prieten al tău” și nu cere să fie ținut ceva secret față de părinți.
  - **Părintele vede tot**: în zona părintelui (cu PIN) apare textul tuturor conversațiilor copilului cu Kooli.
    Vocea copilului nu se înregistrează și nu se păstrează.

### Evaluare: Kooli prieten care vorbește
Cum ar funcționa: ții apăsat pe 🎤 în bula lui Kooli, vorbești, dai drumul. Telefonul transformă vorbirea în text,
serverul trimite textul la un model AI cu „personalitatea” lui Kooli (prietenos, scurt, doar subiecte potrivite vârstei),
iar răspunsul e rostit cu vocea lui Kooli. Răspunsul vine în aproximativ 1–2 secunde.

Costuri estimate pe minut de conversație (1 $ ≈ 4,5 lei):
| Varianta | Ce plătim | $/minut | lei/minut |
|---|---|---:|---:|
| A. Platforma gata făcută ElevenLabs Agents | 0,08 $/min + modelul AI | ~0,09–0,11 | ~0,40–0,50 |
| B. Construim noi: recunoaștere vocală + Claude Opus 5.5 + vocea Kooli | ~0,004 + ~0,03 + ~0,025 | ~0,06 | ~0,27 |
| C. Ca B, dar cu modelul mic Claude Haiku 5.5 | ~0,004 + ~0,001 + ~0,025 | ~0,03 | ~0,14 |

Recunoașterea vocii poate fi și cea a telefonului (gratuită, merge în română pe Android și iOS).
Pe copil, pe lună: la 10 minute pe zi (300 min) → A ≈ 120–150 lei, B ≈ 80 lei, C ≈ 40 lei. Folosirea reală e de obicei
mult sub limită (la 3 min/zi: B ≈ 25 lei, C ≈ 12 lei).
Idee de abonament: „Kooli Prieten”, cu o limită pe zi (de ex. 10 minute) și o probă gratuită de câteva întrebări pe zi.
În aplicațiile din App Store / Google Play abonamentul se plătește prin magazin (ei rețin 15–30%).

Ce mai presupune:
- **Siguranță**: Kooli vorbește doar despre lucruri potrivite copiilor; întrebările nepotrivite le întoarce politicos la părinți;
  nu cere date personale; filtru pe răspunsuri; spune clar că e un personaj AI.
- **Părinți și GDPR**: acordul părintelui înainte de prima folosire; înregistrările vocii NU se păstrează (doar textul,
  opțional, ca părintele să vadă ce a întrebat copilul); un buton de oprire în contul părintelui.
- **Lucru**: pilotul (microfon, server, personalitate, limite, acord părinte) ≈ 1–2 săptămâni; plata prin magazine, separat.

## Personaje

- [x] **Clepsi (Istorie) devine băiat** (gata: poza nouă și emoțiile). Vocea lui Clepsi este de bărbat (Leon Ciobanu), iar vocea ne place și rămâne.
  Desenul actual are însă gene lungi și trăsături de fetiță. Trebuie refăcută ilustrația ca personaj masculin,
  cu aceleași elemente: clepsidră albastru cu galben, pălăria de explorator cu busola, sulul de pergament, numele „Clepsi” pe soclu.
  Fișierele de înlocuit: `public/img/mascote/clepsi-192.webp` și `clepsi-512.webp` (fundal transparent).

  Prompt pentru generator:
  > Redesenează personajul din imagine (o clepsidră-mascotă pentru copii, numită Clepsi) ca **băiat**: fără gene lungi,
  > sprâncene mai groase, ochi rotunzi prietenoși, zâmbet ștrengăresc. Păstrează exact același stil 3D, aceleași culori
  > (albastru regal și galben-auriu), pălăria de explorator cu busola, sulul de pergament în mâna stângă, mâna dreaptă care salută,
  > nisipul auriu și inscripția „Clepsi” pe soclu. Fundal transparent, personajul întreg, centrat, 1024×1024.

## Jocuri noi pentru acasă (idei aprobate de discutat, după lecțiile obligatorii sau când decidem)

- [x] **De-a meseriile** (făcut): 25 de meserii – doctor, pompier, mecanic, polițist, vânzător, profesor, pilot, șofer de autobuz, bucătar, veterinar, constructor, frizer, fermier, astronaut, programator, cofetar, poștaș, pictor, fotbalist, muzician, dentist, bibliotecar, pădurar, marinar, actor (fiecare cu 5 tipuri de sarcini pe clasă și uniforma ei).
  Ture de 5 sarcini pe măsura clasei, copilul poartă uniforma meseriei, Kooli citește pentru cei mici; stele, bănuți
  (plafon pe zi), iar la prima tură perfectă uniforma ajunge în garderobă + insigna meseriei.
  - [x] 10 niveluri pe fiecare meserie (Ucenic → Legendă): mai multe sarcini (5 → 10), numere mai mari în limita programei clasei, cronometru de la nivelul 4 (+15 s când citește Kooli); nivelul următor se deschide cu cel puțin 2 stele; bănuți la fiecare nivel nou, insigne la nivelurile 5 și 10. Stelele vechi au trecut la nivelul 1.
  - [x] Meseriile noi (v128): 🦷 dentist (dinții, periajul, gustări bune și dulciuri, dinții de lapte), 📚 bibliotecar
    (ordinea alfabetului, rafturi, pagini, scriitorii din manual), 🌲 pădurar (animalele și copacii pădurii, anotimpurile,
    puieții, cum ocrotim pădurea), ⚓ marinar (ancora, farul, nodurile, punctele cardinale, Marea Neagră și Dunărea),
    🎭 actor (scena, emoțiile, replicile, biletele și rândurile din sală). Fiecare cu uniforma ei în garderobă (boneta de
    dentist, bereta de bibliotecar, pălăria de pădurar, boneta de marinar, pălăria cu pană de actor) și insigna ei.
    În Orașul Isteț, bibliotecarul și marinarul își păstrează întrebările orașului și dau acum și uniforma; dentistul,
    pădurarul și actorul nu au (încă) clădire în oraș (hărțile sunt pline).
  - [x] 50 de niveluri pe fiecare meserie (cerut de Flavian, v128), în 5 trepte de câte 10: 🧰 meseria de bază (nivelurile
    1–10, rămase exact ca înainte), 🥉 bronz „Socoteli în doi pași”, 🥈 argint „Ochi de expert” (compari, ordonezi, ce
    știe un meseriaș priceput), 🥇 aur „Grupe și împărțeli”, 💎 diamant „Detectivul meseriei” (verifici socoteala unui
    coleg, ceasul turei). Jumătate din tură e din abilitatea nouă, restul din cele de dinainte; nivelurile 10, 20, 30, 40,
    50 sunt „🏆 Tura mare”, din toate. Sarcini: 5 → 10 (nivelul 10) → 10, 11, apoi 12. Cronometrul: de la nivelul 4,
    pornește mai lejer la fiecare treaptă (35, 32, 30, 28 s) și scade cu o secundă pe nivel, niciodată sub 20 s (+15 s
    când citește Kooli; fără cronometru la CP și clasa I, implicit). Numerele: CP până la 10, I până la 100, a II-a până
    la 1000, a III-a până la 10 000, a IV-a până la 50 000. Titluri: cele 10 de la început, apoi „de bronz”, „de argint”,
    „de aur”, „de diamant” (Ucenic de bronz … Legendă de diamant). 💰 5 bănuți la fiecare nivel nou, +25 la sfârșitul
    fiecărei trepte; turele bune rămân cu plafonul pe zi. Insigne la nivelurile 5, 10, 20, 30, 40 și 50. Progresul de
    până acum rămâne (cine terminase nivelul 10 are deschis nivelul 11). Alegerea nivelului: file pe trepte, câte 10.
- [x] **Duel live** (făcut): invitația ajunge la prieten oriunde în aplicație, duelul începe doar după ce acceptă,
  apoi amândoi joacă deodată. Duelul pe rând rămâne.
- [x] **Personajele cu păr** (făcut): băiatul și fata aveau părul doar pe frunte și păreau chele.
- [x] **Profesorul citește și variantele** în lecțiile animate, cu varianta citită luminată în galben.
- [x] **„Traseul meu”** (făcut): copilul își face traseul din 11 piese (platforme, trepte, punte îngustă, trambulină,
  platformă mobilă, cuburi care dispar, bară rotitoare, steag cu întrebare), cu nume ales din liste (nu scris liber).
  Îl termină o dată ca să arate că se poate trece, apoi îl publică doar pentru prietenii aprobați. Prietenii îl joacă:
  prima sosire dă 💰 2 bănuți (de 3 ori pe zi), autorul primește 💰 1 (până la 10 pe zi); prietenii dau 1–3 steluțe.
  Dacă schimbă piesele, traseul redevine ciornă până îl termină din nou. Pentru clasă: mai târziu, cu B2G.
- [x] (închis, 23 dec.: îl acoperă Orașul sKOOLplay) **„Orășelul sKOOLplay”**: o piață 3D cu porți spre jocuri (și spre clădirile meseriilor: spital, remiză, atelier,
  magazin, școală, aeroport, autogară); prietenii apar ca „umbre”. Apoi, mai târziu, joc împreună în direct.
  Siguranță: fără chat liber (doar replici gata făcute), doar prieteni aprobați de părinți.

## Lecții (prioritatea: obligatoriile, de la pregătitoare în sus; opționalele abia după)

- [x] Toate lecțiile din programă (CP–IV, obligatorii și opționale): 1308 din 1308 (`curriculum/STADIU.md`).

## Aplicația de pe telefon / tabletă

- [x] Butonul „Înapoi” de pe Android (23 dec., `public/js/nativ.js`): închide întâi fereastra/panoul deschis, apoi apasă
  butonul de întoarcere al ecranului („← …”, „🏠 Acasă”), apoi pagina de dinainte; pe primul ecran trimite aplicația în fundal.
  Merge fără versiune nouă în magazin (pluginul @capacitor/app e deja în aplicație). De încercat pe o tabletă reală.
- [x] Build-ul iOS automat (CI) și cheile pentru App Store / Google Play puse doar în GitHub Secrets. iOS: TestFlight merge. Android: semnarea nu rula deloc (condiția citea o variabilă încă nedefinită, reparat); urcarea în Google Play e gata, așteaptă cheile: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`, `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`.

## Testare pe ecrane: verificăm mereu și telefoanele pliabile (cerut de Flavian, 23 dec.)

La fiecare test de interfață, pe lângă telefon (360, 375, 393 px), tabletă și calculator, trecem și prin:
- **pliabil închis**, ecranul din față: 344 × 882 (Galaxy Z Fold 3–5) și 369 × 905 (Z Fold 6);
- **pliabil deschis**, ecranul mare: 690 × 829 drept și 829 × 690 culcat (ecran aproape pătrat).
Pe pliabilul închis apare mesajul „Vă rugăm să deschideți telefonul” (`public/js/pliabil.js`, o dată pe sesiune,
cu „Rămân pe ecranul mic”); dispare singur când telefonul se deschide. Pe telefoanele obișnuite nu apare.
Nimic nu are voie să iasă din ecran pe lățime, nici pe 344 px.

## Joacă acasă fără echipe (făcut)
- [x] La finalul lecției animate, în aplicația familiei, „🎮 Acum un joc!” nu mai deschide jocul de clasă cu Echipa Roșie / Echipa Albastră, ci ecranul „Cu cine joci?”: 🎯 Singur (10 întrebări contra cronometrului, serii 🔥, record personal), ⚔️ Cu un prieten (duel live), 👪 Cu mama sau tata / bunicii / fratele, pe rând, pe același telefon (fratele primește întrebări de la clasa lui).
- [x] Card nou acasă: „🎮 Hai la joacă”. Verificat: nu mai rămâne nicio cale din aplicația familiei spre jocurile pe echipe (acestea rămân doar pentru clasă / tablă).
- [x] Părintele cu contul lui, de pe telefonul lui (duel live părinte–copil pe două dispozitive). Decizii:
  - nu facem conturi noi pentru părinți: ambele telefoane sunt în ACELAȘI cont de familie. Telefonul care trimite invitația
    din zona părintelui (cu PIN), sau care acceptă invitația copilului, primește un **token al duelului** (ținut în memorie
    și în sessionStorage; pe server doar amprenta sha256) și e „părintele” pentru acel duel; celălalt telefon joacă drept
    copilul ales pe el, ca peste tot;
  - din zona părintelui: „⚔️ Provoacă-l pe … la duel” (la fiecare copil) → domeniul → invitația apare pe telefonul
    copilului oriunde ar fi în aplicație („👪 Mama/Tata te provoacă la duel!”, Accept / Nu acum);
  - copilul: „Cu familia” → Mama / Tata / Bunica / Bunicul → „📱 Pe telefoane diferite (live)”; invitația apare pe
    celelalte telefoane ale familiei cu aplicația deschisă (oriunde: „Cine învață azi?”, zona părintelui, alt copil);
    ca să joace, părintele NU are nevoie de PIN, iar acceptarea nu deschide zona părintelui;
  - întrebările de la clasa copilului; jocul, scorul și câștigătorul ca la duelul live cu prietenul;
  - tabel separat `dueluri_parinte`: nu intră în scorurile, insignele „⚔️ dueluri câștigate” și abțibildurile dintre
    prieteni (duelul live cu prietenul nu dă bănuți, deci nici acesta); are doar „Scorul cu părinții”;
  - un singur duel părinte–copil activ o dată în familie; cel mult 30 pe zi; invitația expiră după 90 de secunde;
  - fără chat și fără date noi despre copil (cine joacă se alege dintr-o listă fixă: Mama, Tata, Bunica, Bunicul).

## Franceza: cuvintele cu â / î (23 dec.)
- [x] „le gâteau”, „s’il te plaît”, „la maîtresse” erau luate drept românești (din cauza lui â / î) și le citea vocea
  românească. Acum regula e: română = are ă / ș / ț, sau are â / î fără semnele franceze (é, è, ç, ’, „le”, „la”…).
  Aceeași regulă în joc.js, kooli.js, intrebari.js și scripts/voci-texte.mjs (cheile vocilor rămân la fel peste tot).
- [ ] Vocile franțuzești pentru aceste ~24 de propoziții (≈330 de caractere, sub 200 de credite): cu următorul lot de voci.
  Până atunci, ele nu se aud (mai bine decât pronunțate greșit).

## Vocea: semnele și variantele sărite (făcut)
- [x] Semnele din matematică se spun în cuvinte: „5 + 3” → „cinci plus trei”, „8 − 2”, „2 × 4” → „doi ori patru”, „12 : 3”, „5 < 7” → „cinci este mai mic decât șapte”; un semn singur, ca variantă: „Semnul mai mic / mai mare / egal”. (Serverul ștergea semnele înainte de voce.) Orele („7:30”) și anii („101–102”) rămân neatinse.
- [x] Variantele nu se mai sar pe tăcute în aplicația de pe telefon: serverul pune cererile către ElevenLabs la rând (câte 3 deodată, cu reîncercare la „prea multe”), iar telefonul mai cere o dată vocea unei variante care n-a venit. Plafonul de texte noi pe zi/copil: 1000.
- [x] „Hai la joacă”: singur sau cu un prieten, mama, tata, frate, soră, bunici.
- [x] „Hai la joacă” → „🤖 Cu Kooli”: copilul joacă direct cu Kooli (calculatorul), la aceleași 10 întrebări; cine răspunde corect primul ia punctul. Trei niveluri: 🐣 începător, 🦊 isteț, 🚀 campion (Kooli e tot mai rapid și greșește tot mai rar). Dacă greșește copilul, Kooli are o șansă; dacă greșește Kooli, e rândul copilului. Copiilor care nu citesc, Kooli le citește întâi întrebarea și abia apoi începe să se gândească.
- [x] Tabla din lecțiile animate: scrisul cu creta folosea fontul de mână al dispozitivului, care pe unele televizoare (Hisense) nu are ș, ț, ă, î, â („1 zece i 3 unit i”). Acum folosește fontul Kalam, inclus în aplicație, cu toate diacriticele.
- [x] Tabla din lecțiile animate: rândurile mari (galbene) erau tăiate pe jumătate, iar un rând prea lung ieșea din tablă („30 = 3 zeci + 0 unități”). Acum rândurile au înălțimea potrivită, un rând prea lung se micșorează cât să încapă, iar dacă rândurile ar ieși pe jos, urcă. Verificat: toate cele 166 de rânduri cu creta din lecții încap.
- [x] Recapitularea din lecțiile animate („Ține minte”): profesorul citește cu voce tare și cartonașul de pe tablă, titlul și fiecare rând, iar rândul citit se luminează în galben (pentru cei care nu știu încă să citească). Numerele și semnele se rostesc în cuvinte, la genul potrivit („2 zeci” → „două zeci”, „1 leu” → „un leu”, „2 × 3 = 6” → „doi ori trei egal șase”). 512 voci noi, la toate cele 129 de cartonașe.
- [x] „Ce literă lipsește?”: vocea citea cuvântul cu litera lipsă lipit („p_ine” → „pine”) sau inventa unul („sw_ng” → „switching”). Acum îl spune pe litere, iar la locul gol spune „liniuță”: „pe, liniuță, i, en, e”.
- [x] „Se pregătește lecția…” → Kooli se gândește: rotițe care se învârt în norul de deasupra capului, glume și replici care se schimbă (cu numele copilului), o replică spusă cu voce; dacă îl atingi, sare și spune altceva; la final se aprinde becul 💡 „Am o idee!”. La fel la fișe.

## Jocurile după lecție: un ecosistem (făcut)
- [x] După o lecție animată, „🎮 Acum un joc!” alege singur „📘 Din lecția de azi”: toate jocurile folosesc exercițiile și întrebările lecției (130 de lecții, toate au destule). Lecția rămâne aleasă 3 ore sau până alege copilul alt domeniu.
- [x] „Singur” → „🎯 Ce joc alegi?”: ⚡ Întrebări rapide, ⛏️ Mina din Lumea Cuburilor, 🏃 Traseul cu obstacole, 🛠️ Traseele prietenilor, 🏪 Magazinul meu (clientul curios întreabă întâi ceva din lecție: bacșiș + cuburi), 🥚 Animăluțele. Cu Kooli și cu familia merg tot cu lecția. Din fiecare joc, „←” te întoarce la alegere.
- [x] Comoara lecției: fiecare răspuns bun la întrebările lecției, în orice joc, aduce 🧱 +2 cuburi pentru insula din Lumea Cuburilor (20 de răspunsuri pe zi; 60 cu Premium). Mina dă deja cuburi. La întrebările rapide, răsplata e cel mult câte întrebări s-au dat. În Lumea mea se vede „🧱 N din lecții”.
- [x] Kooli în lecția animată, în colț: la o întrebare îl atingi și „dă lecția înapoi” (mai ascultă explicația de dinainte, cel mult 3 replici, apoi revine la aceeași întrebare); la prima întrebare îi spune copilului că îl poate întreba. La exercițiile de la final, Kooli spune un indiciu. Fără costuri noi: replicile profesorului sunt deja înregistrate.
- [x] **O singură monedă: 💰 bănuții** (decis de Flavian, 23 dec. 2026: „rămânem doar cu o singură variantă, bănuții”; făcut în v128).
  Pentru un copil de 6–7 ani erau prea multe de urmărit. Regula:
  - 💰 bănuții sunt singurul lucru care se câștigă și se cheltuie; orice răspuns bun, din orice joc sau lecție, aduce bănuți, cu o limită pe zi;
  - cu bănuții se cumpără orice, din orice lume: cuburi, haine, mașini, semințe pentru Grădină, gustarea animăluțului, stropitori în Bătălia Culorilor;
  - cristalele și cuburile primite din lecții dispar ca monede; cuburile devin doar ce cumperi sau sapi în Mină (ce are copilul se transformă în bănuți, nu se pierde nimic);
  - cheile și stelele rămân, dar ca progres, nu ca bani: arată cât ai învățat și deschid lucruri, nu se cheltuie;
  - în bara de sus se vede un singur număr: 💰.
  Ce am făcut: Bătălia Culorilor (cristalele → bănuți 1 la 1; Laboratorul 1 bănuț/răspuns bun, max 10/zi); Magazinul meu
  (leii doar la casă; 1 bănuț/client perfect, max 10/zi; produse 3–25, decor 2–12, Fructăria 40, Jucăriile 75 bănuți;
  leii strânși → 20 lei = 1 bănuț); Cufărul (cheile nu se cheltuie: la fiecare 3 chei încă un joc); Animăluțul (gustări
  cu bănuți: 🍎2 🥕3 🍪5 🧁8, max 3/zi); Grădina (sămânța 1 bănuț, prima din zi în dar); 💰 în loc de 🪙 peste tot.
  Cuburile din lecții nu mai existau ca monedă (lecțiile dau deja bănuți; Mina dă cuburi prin săpat). Limita pe zi e a
  fiecărui joc (nu una comună pentru toată aplicația). Nivelul și seria de zile rămân în bară, ca progres.
  Decizia lui Flavian (23 dec. 2026): prețurile și regulile rămân așa; le ajustăm după feedbackul utilizatorilor din testare.
- [x] Steluța aurie din bara copilului (timp nelimitat azi: Premium sau, până la lansare, fără limită) nu făcea nimic la atingere. Acum apare o bulă care explică, iar Kooli o spune cu voce; la fel pentru ⏱️ minutele rămase.
- [x] Fracțiile („7/10”) se spuneau greșit: bara se pierdea și vocea zicea „șapte zece”. Acum se spun „șapte supra zece”, ca în lecția despre fracții, peste tot: vocea lui Kooli, vocea dispozitivului și variantele din lecția animată (15 voci refăcute în „Fracțiile”, verificate prin transcriere).
- [x] Unitățile de măsură se spuneau în engleză („53 meters”): acum „cincizeci și trei de metri”, „două mii de grame egal câte kilograme”, „șase metri pătrați”. Cifrele romane: „persoana I” → „persoana întâi” (nu „inițiativă”), „a II-a” → „a doua”, „clasa a IV-a” → „a patra”, „secolul XV” → „secolul al cincisprezecelea”; numerele de recunoscut („XXIV”) se spun pe litere, ca să nu dea răspunsul. Verificat pe toate cele 63.000 de texte de exerciții și pe întrebările lecțiilor animate.

- **Versiunea în colț**: la fiecare publicare cresc împreună `CACHE` din `public/sw.js` și `VERSIUNE` din
  `public/js/versiune.js` (testul `test/versiune.test.js` verifică). Eticheta „vNNN” apare jos în dreapta pe toate paginile.

- **Plăți familii (decizii Flavian, 23 dec. 2026)**: abonamentul Premium se cumpără **doar de pe site** (în aplicațiile din
  Google Play / App Store nu apare butonul de cumpărare, ca să nu plătim comisionul magazinelor). După fiecare plată reușită,
  factura se emite automat în **Oblio**, pe o **serie dedicată sKOOLplay** (de ex. „SKP”), și pleacă singură în e-Factura.
  Procesatorul: Netopia, dacă oferta pentru plăți recurente e bună; altfel Stripe (deja integrat în server/plata.js).
- **Licențiere școli (propunere în lucru)**: licență pe clasă = 1 învățător + 25 de elevi (cel mult 30 în clasă), cu 2 locuri
  incluse pentru profesorii de limbă străină și informatică; profesorii în plus se plătesc separat, pe școală; limita
  rămâne pe numărul total de elevi al școlii. Licența pe unitatea cu personalitate juridică, cu structurile arondate.
- **Modul secretariat și contabilitate (dezvoltare mare, separată)**: personal și încadrare pe structuri, pontaj, concedii,
  plata cu ora, documente de secretariat; exporturi pentru EduSAL și REGES-ONLINE. Începe cu o analiză alături de o
  secretară și o contabilă de școală.

## Cerute de Flavian pe 30.12.2026 (seara)
- [x] **Abonamentul de familie pe copil, nu pe cont** (hotărât de Flavian, 30.12.2026). Ce am verificat în cod:
  Premium e pe contul părintelui (`parents.premium_until`) și acoperă toți copiii din cont, cel mult 8 (`POST /api/familie/copii`).
  Un copil legat de școală poate fi adăugat de oricine are linkul lui de părinte și primește Premium dacă oricare părinte al lui plătește.
  Nu există limită de dispozitive: același cont se poate folosi în mai multe case în același timp.
  Propunere: plata pe copil (primul copil prețul întreg, al doilea cu reducere, al treilea și următorii cu reducere mai mare),
  părintele alege copiii Premium; un profil de copil activ pe un singur dispozitiv o dată.
  **Decizie Flavian (30.12): al doilea copil −25%, al treilea și următorii −40%.**
  **Precizare Flavian (30.12): cât ține prețul promoțional, fiecare copil costă 4,99 lei, fără reduceri;**
  reducerile de 25% / 40% se aplică doar la prețul standard, după promoție.
  **Făcut (30.12):** Premium se plătește pe copil; părintele bifează copiii în „⭐ Planul dumneavoastră” (prețul fiecăruia și totalul,
  pe loc). Comutatorul `PROMOTIE` (Render; implicit pornit): în promoție fiecare copil la `PRET_LUNA` / `PRET_AN` (4,99 lei / 49 lei),
  fără reduceri; cu `PROMOTIE=nu`, prețul standard `PRET_LUNA_INTREG` / `PRET_AN_INTREG` (29 / 199 lei) cu −25% la al doilea copil
  și −40% de la al treilea (rotunjit la bani întregi). Stripe: în promoție un rând „pe copil” × n; altfel primul copil, al doilea,
  al treilea și următorii (cantitate n−2); metadata `parent_id`, `plan`, `copii`, `nr_copii`, `promotie`.
  Decizii luate de noi (de confirmat de Flavian, dacă vrea altfel):
  - zilele gratuite ale contului (cele 7 zile de bun venit / încercarea, codul after-school-ului, zilele date din Panoul platformei)
    acoperă toți copiii din cont; abonamentul plătit doar copiii plătiți (`premium_copii`, `parents.abonament_pana`);
  - alt copil cu același abonament: un loc liber se completează oricând, un copil acoperit se înlocuiește cu altul o dată la 30 de zile;
  - alt număr de copii sau alt plan: o plată nouă (Stripe Checkout); când trece, abonamentul vechi se oprește pe loc cu
    `prorate` + `invoice_now`, iar partea neconsumată rămâne credit la Stripe pentru plățile următoare (de verificat o dată în modul
    de test Stripe, înainte de lansare);
  - abonamentele plătite înainte de 30.12.2026 păstrează copiii din cont de la trecere (prețul vechi rămâne cât e activ);
  - 📱 un profil de copil acasă (/familie și /mici) e deschis pe un singur dispozitiv o dată (`dispozitiv_copil`, puls la 30 s,
    2 minute fără puls = liber); dispozitivul care deschide profilul îl ia, cel vechi vede „Profilul lui … s-a deschis pe alt
    dispozitiv.” cu „▶ Continuă aici” (îl ia înapoi oricând). Zona părintelui, școala și conturile demo nu au această regulă.
    Lecția animată (pagina ei separată) nu trimite puls; la întoarcere, profilul nu e luat de pe alt dispozitiv.
- [ ] Editarea numelui copilului din zona părintelui (eroare raportată) + ziua de naștere opțională (zi și lună, fără an) cu o mică
  sărbătoare + întrebarea anuală „A trecut în clasa următoare?”. În lucru (30.12).
- [x] „La povești peste tot, lui Kooli vocea lui Geo”. **Decizie Flavian (30.12): Geo e cititorul tuturor poveștilor** (acasă, 3–6 ani, școală).
  - [x] Înregistrat cu Geo (30.12, MCP, ~220.000 de credite): poveștile de la școală 3.312 din 3.322 propoziții, poveștile adevărate 5.239 din 5.318; restul de 89 la reluarea de la final.
- [ ] **Locul vocilor (decizie Flavian 30.12):** în aplicație (git) intră acum doar vocile pentru CP și povești; restul
  (bancuri, muzeu, întrebările claselor I–IV, rezerva) rămâne în cache-ul de lucru până alegem un loc pentru fișiere audio
  (propunere: Cloudflare R2, ~13 GB, gratuit până la 10 GB). Flavian a cerut detalii despre R2.
  30.12 seara: Flavian a făcut contul Cloudflare și spațiul `skoolplay-voci` și a spus „ocupă-te de migrare când e safe, apoi la final
  pune ultima versiune pe live”. Făcut: toate fișierele din public/audio urcate pe R2 + vocile doar-R2 (`server/date/voci-r2.bin`),
  adresa de probă r2.dev pornită, CORS GET/HEAD; serverul trimite (302) doar vocile din voci-r2.bin, restul rămâne pe server.
  31.12: urcate încă 119.353 de voci noi (bancuri, muzeu, întrebări I–IV), 0 erori, verificate prin r2.dev; voci-r2.bin are 180.149 de chei (cele care sunt și la CP vin din aplicație).
  Vocile CP în aplicație: ~71.750 din 72.154 (patru treceri); ~400 rămase (numere, cuvinte scurte). Publicat în v146.
  Credite ElevenLabs folosite la final: ~5,40 milioane din 6 milioane (limita noastră 5,45).
  - [ ] Domeniul `voci.skoolvers.ro`: Flavian adaugă skoolvers.ro în Cloudflare; apoi `VOCI_URL` (r2.dev e doar pentru probă, cu limită).
  - [ ] Abia după domeniul propriu: scoatem din aplicație (git) și vocile CP/lecțiile mari, cu serverul trimițând tot spre R2.
  - Cheia API Cloudflare dată de Flavian expiră 31.12 ~23:00 UTC; după aceea pentru urcări noi trebuie o cheie nouă (prin formular).
  Făcut: acasă (6–10 ani) toate poveștile le citește Geo, fără alegerea „Cine citește?”; la 3–6 ani povestea de noapte și 📖 Povești;
  la școală cărțile și poveștile adevărate (fișierele lui în `public/audio/kooli/texte/B/`; până le are, citește Kooli, nu tace nimic).
  ⏳ Rămâne de înregistrat vocea lui Geo pentru școală și 3–6 ani (colecțiile `povesti`: 3.322 de propoziții, 158.469 de caractere,
  și `adevarate`: 5.318 propoziții, 193.581 de caractere; ~162.000 de credite în total), după limita de 5,5 milioane.
- [ ] **Corectarea vocilor (cerut de Flavian, 31.12): „nu mai dezvoltăm nimic, creditele rămase merg pe corectarea a ce am făcut”.**
  Probleme raportate: Geo citește englezește cuvinte românești („deal”, „face” → „faci”), „Știai că?” spus legat și fără
  întrebare („știască”), cuvintele scurte, intonația la „?” și „!”, pauzele la virgule. La toate personajele.
  - Cauza găsită: înregistrările nu fixau limba (modelul ghicește limba pe fiecare bucată; la propozițiile scurte sau cu cuvinte
    ca „face”, „care”, „mare”, „deal” o ia drept engleză). De acum fiecare propoziție românească se trimite cu limba fixată „ro”.
  - Mostre trimise lui Flavian (31.12): Geo și Kooli ca acum / cu limba fixată / cu modelul nou v4. Aștept alegerea înainte de refacere.
  - Credite (31.12): 5.398.395 folosite din 6.000.945 → **~602.000 rămase**; luna nouă începe pe 30.01.2027. Prețul măsurat prin MCP:
    ~0,5 credite pe caracter.
  - Ordinea corecturilor cu creditele de acum (~590.000, păstrăm ~10.000 rezervă):
    1. „Știai că?” înregistrat singur, ca întrebare, + toate cele 697 de curiozități (48.804 caractere, ~24.000 credite).
    2. Geo, toate poveștile: 8.549 de propoziții (348.641 caractere, ~174.000 credite).
    3. Kooli, propozițiile scurte (1–2 cuvinte, cele mai expuse greșelii de limbă): 47.369 (490.415 caractere, ~245.000 credite).
    4. Replicile aplicației, tutorialele, șahul (Poni), clipurile, benzile, cu cuvinte riscante sau „?”/„!”: 1.258 (~25.000 credite).
    5. Cu ce rămâne (~120.000): întrebările de la CP cu cuvinte riscante (din 26.598 propoziții cu „?”/„!” sau cuvinte riscante).
    Restul (muzeu, clasele I–IV, rezerva: ~2,3 milioane de credite pentru tot ce are „?”, „!” sau cuvinte riscante) după 30.01.
  - ✅ „Carol I” (ajuns „Carol i” în lista de reînregistrare): cele 4 propoziții refăcute cu textul „Carol Întâi” (31.12).
  - ✅ Făcut cu ultimele ~200.000 de credite (Flavian, 31.12: „fă în ordinea propusă de la 1–4”, păstrăm ~10.000 rezervă după Revelion):
    1. vocile noi mici: Sudoku (80 din 86), Poni la treptele 6–8 (137), povești adevărate (68), aplicație și tutoriale,
       replicile din 18 lecții CP/cl. I (rămân 30 de cuvinte singure); 2. „Carol Întâi”; 3. Geo, toate poveștile: 8.531 din 8.549
       propoziții puse în aplicație cu modelul v4 și limba „ro”; 4. întrebările CP cu cuvinte riscante: 11.456 propoziții refăcute (v4, limba „ro”), 1.351 au rămas cu vocea veche
       (lotul 272 a eșuat, iar unele loturi s-au tăiat doar în parte; lotul 640 are textul sursă stricat, de reparat). Credite: ~5.979.600 din 6.000.945.
    Corectat în text: „un ghindă” → „o ghindă” (c3-normal, „Frunza de stejar și vântul”).
  - **Ce lipsește ca să fie vocea în română în toată aplicația (numărat 31.12, propoziții unice):** 402.844 de propoziții,
    12.541.516 caractere în textele citite + 24.426 de replici din lecții (1.358.411 caractere) = **~13,9 milioane de caractere ≈
    7 milioane de credite** (+~15% reluări la tăiere ≈ 8 milioane). Pe priorități:
    1. resturi mici (muzeu 575, rezerva 235, povești 89, CP 197, aplicație/șah/clipuri/tutoriale 13): ~29.000 caractere, ~15.000 credite;
    2. clasa I, întrebările jocurilor: 9.478 (250.399 caractere, ~125.000 credite);
    3. lecțiile animate (replici lipsă sau cu text schimbat; 294 de lecții opționale fără nicio voce): 1.358.411 caractere, ~680.000 credite;
    4. clasa a II-a: 69.940 (2.051.353 caractere, ~1.030.000 credite);
    5. întrebările de bază ale lecțiilor: 11.510 (356.843 caractere, ~180.000 credite);
    6. clasa a III-a: 150.903 (4.742.223 caractere, ~2.370.000 credite);
    7. clasa a IV-a: 159.904 (5.112.079 caractere, ~2.560.000 credite).
