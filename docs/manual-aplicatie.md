# 📘 Manualul aplicației (ghidul profesorului)

Cerut de Flavian pe 23 decembrie 2026, **prioritate foarte mare**: „Este foarte important să avem un manual făcut foarte
bine, structurat foarte bine, astfel încât profesorii să-l aibă la îndemână și să caute imediat, că altfel nu vor folosi
aplicația.”

## Regula de aur: manualul se actualizează odată cu aplicația

- **Orice modul nou** intră în manual în aceeași versiune în care apare în aplicație.
- **Orice schimbare** (un buton mutat, un pas nou, un rol nou, o limită schimbată) se trece și în manual, în același commit.
- Fără asta, manualul nu mai are nicio relevanță. Testul automat `test/manual.test.js`
  verifică:
  - că fiecare pagină din meniu are cel puțin un articol;
  - că articolele nu trimit spre pagini care nu mai există.
- La fiecare publicare pe live, lista „Ce e nou” din manual primește versiunea și schimbările.

## Unde stă

- **În meniu, în zona de jos**, lângă „Sunete pornite”, „Invită un coleg”, „Adeverință de portofoliu” și „Contul meu”:
  📘 **Manualul aplicației**.
- **Pe fiecare pagină**, un buton mic „❔ Cum fac?” deschide direct articolele acelei pagini (de exemplu, pe Pontaj,
  articolul despre pontaj).
- **În chatul cu Kooli** (asistentul pentru adulți): „cum fac…?” primește răspunsul din manual.

## Cum arată un articol

1. **Titlul ca întrebare**, cum ar căuta profesorul: „Cum adaug elevii în clasă?”, „Cum pornesc un joc pe tablă?”.
2. **Un clip scurt (20–60 s)**, înregistrat ca lecțiile animate: ecranul aplicației, mâna/cursorul care arată unde se
   apasă („apăsați aici”, „apoi aici”), cu vocea lui Kooli. Clipurile se fac automat din aplicație (Playwright pe școala
   demo), deci se pot reface la fiecare schimbare de ecran.
3. **Pașii scriși**, numerotați, cu capturi mici (1, 2, 3…).
4. **„Arată-mi în aplicație”**: deschide pagina și luminează butonul de apăsat (tur ghidat, ca turul lui Kooli la prima intrare).
5. **Întrebări frecvente** și „Dacă nu merge…”.
6. **Pentru cine e**: director, învățător/diriginte, profesor, secretariat, contabilitate, personal de proiect, părinte.
   Fiecare vede întâi articolele pentru rolul lui.

## Căutarea

- Câmp de căutare mare, sus, cu rezultate pe măsură ce se scrie.
- Caută și fără diacritice, și după sinonime („catalog” → „note”, „copii” → „elevi”, „parola” → „resetare”).
- Când nu găsește nimic: „Întrebați-l pe Kooli” (chatul) și „Scrieți-ne”. Căutările fără rezultat se notează (fără date
  personale), ca să știm ce articole lipsesc. Ele apar în „Întrebări din chat”, pentru echipă.

## Kooli în chat: răspunde și te duce acolo

- Kooli folosește articolele manualului ca sursă (aceleași texte, deci răspunsul e mereu la zi).
- La „vreau să fac X”, Kooli dă:
  - pașii;
  - clipul;
  - butonul **„Arată-mi”**, care deschide pagina și luminează pasul următor.
  Asistă pas cu pas: „Am apăsat” → următorul pas.
- Fără cheie de AI, merge căutarea clasică în manual (cum fac deja răspunsurile clasice ale lui Kooli).
- Din v129, **Kooli știe tot conținutul platformei**, numărat din datele reale (`server/catalog-asistent.js`, nu scris de
  mână): lecțiile din programă pe clase, discipline și unități (cu variantele De bază / Aprofundată / Completă), lecțiile
  animate, banca de întrebări pe clase, materii și niveluri, jocurile de la clasă și de acasă (cu Cufărul), poveștile de
  noapte bună, cărțile, benzile Kooli Fulger, muzeul, meseriile, șahul, textele de literație, „Știai că?” și celelalte.
  Rezumatul cu cifre stă în promptul de sistem (se refolosește din cache); titlurile și listele le cere modelul prin
  unelte (`cauta_lectii`, `statistici_intrebari`, `lista_jocuri`, `lista_continut`), cel mult 4 cereri pe răspuns.
  Tot manualul îi e trimis întreg, pe capitole, cu rolurile fiecărui articol („Pentru: director…”), plus regulile
  secțiunilor mari scoase din cod (domeniile și pragurile ÎR, reperele de citire fluentă, rolurile, tag-urile și
  categoriile PRIMII, textul filei „Despre finanțare”). Fără AI, „Câte … sunt?” primește tot cifra exactă.
  Articolul: „Ce știe Kooli, asistentul, și cum îl întreb?” (`scoala-kooli`).

## Structura (cuprinsul)

1. **Primii pași**
   - Intrarea în cont și parola temporară
   - Meniul, pe scurt
   - Sunetele, ecranul mare (tabla), telefonul
   - Turul cu Kooli
2. **Școala (directorul)**
   - Panoul școlii
   - Licența și limitele: elevi, locuri de profesor
     - directorul care nu predă e gratuit;
     - personalul nu ocupă locuri.
   - 📦 Dosarul de achiziție (C-N1, după v150, nepublicat): modelele pentru cumpărarea licenței din buget (referatul, justificarea,
     specificațiile, protecția datelor cu rezumatul DPIA, oferta, cum se plătește), completate din cont; la director în cardul
     „🔑 Licența școlii”, la director și contabilitate în Panoul biroului; varianta pentru primărie; varianta publică pe „Despre”
     (`/dosar-achizitie`). Arhiva .zip: câte un .docx pe model + pagina de tipărit (`scoala-dosar-achizitie`, `birou-pagina`)
   - Profesori și personal: adăugare, roluri, resetarea parolei, scoaterea din școală
   - Clasele: crearea, învățătorul/dirigintele, profesorii la clasă
   - Elevii: adăugare, import, coduri de intrare, mutarea între clase
   - Calendarul școlii și vacanțele
   - Rapoarte: folosirea platformei, Raportul ÎR, Raportul EN (după Evaluarea Națională), 🧭 Raportul învățării pentru consiliu și inspectorat (`scoala-raport-invatare`, v133), Jurnalul
3. **Clasa mea (învățător/diriginte)**
   - Clasele mele, elevii, codurile
   - Lecțiile animate: alegerea, nivelurile, pe tablă
   - Jocurile la clasă: echipe, pornire, rezultate; pe telefonul ținut drept, duelurile pe ecranul împărțit au jumătățile una sub alta
   - 🔁 Amestecul săptămânii: exact câte o întrebare din fiecare lecție, fără întrebările care revin; Escape Classroom cu câte o
     cifră pe lecție, Statuile cu câte o rundă pe lecție (`clasa-amestecul-saptamanii`, testarea r. 727)
   - 🧩 Formatele noi de întrebări: la „🔢 Ordonează” și propoziții din cele 372 de cărți de citit (doar cele clare, fără voce
     nouă); acasă, online, formatele merg la fel pe ambele telefoane (`clasa-formate-intrebari`, `familie-jocurile-clasei`)
   - Limbile străine: engleză (programă), franceză, germană, spaniolă, italiană (extracurricular)
   - Întrebările: banca, întrebările mele, împărtășirea
   - Steluțele clasei, planul zilei, provocarea zilnică, 🧭 Expediția clasei pe hartă și pașii adăugați de mână (`clasa-expeditie`, `clasa-expeditie-pasi`, v138;
     opririle mari pe telefon și ziua României pentru pași)
   - Amestecul de vineri: fără îndemn în vacanțe și zile libere (`clasa-amestecul-saptamanii`); formatele noi: fără purtări urâte propuse la
     „Adevărat sau nu?”, coșurile pe nume (`clasa-formate-intrebari`)
   - 🧭 Harta greșelilor, cu unitatea „🗓️ Pachete de sezon” la Tradiții românești (`elevi-harta-greselilor`)
   - 🌸 Pachetele de sezon în jocuri, provocare și teme (`clasa-pachete-sezon`, v139)
   - 🤔 Ghicitori pe tablă: nivelul clasei sau oricare din cele 8 (3 ani → clasa a IV-a), o ghicitoare mare, 💡 indiciul,
     „👀 Arată răspunsul” cu desenul, ecran mare; fără date despre elevi, fără asistent (`clasa-ghicitori`, după v148)
   - 🏕️ Cercetaș pe tablă: siguranța în natură pe teme (fișe cu desene, clip scurt cu Kooli, întrebări cu toată clasa, ideea de weekend pentru familii; nu se salvează nimic despre elevi) (`clasa-cercetas`, după v148)
   - 🏝️ Kooliland pe tablă: jocul de logică cu Kooli rezolvat de toată clasa (câte un Kooli pe fiecare rând, coloană și zonă
     colorată, fără să se atingă): lecțiile „📜 Cum se joacă?” (8 pași), insula clasei „⭐ clasa voastră” și cele de dinainte
     (4 × 4 … 8 × 8), greutatea ușor / normal / greu, „💡 Ajutor cu Kooli” + „✔ Fă pasul”, ↶, „✕ automat”, ⛶ ecran întreg;
     zonele cu model și margini groase (se citesc și fără culori); fără bănuți, nimic salvat despre elevi (`clasa-kooliland`, după v152)
   - Tema pentru acasă și legătura cu părinții
   - Testele de unitate, calificativele, diplomele
   - Pregătirea pentru Evaluarea Națională (II și IV): testele de antrenament, punctajele pe itemi, raportul
   - După Evaluarea Națională: structura probei, punctajele, PII, procesul-verbal pentru părinți
   - Raportul anual de evaluare de la clasa pregătitoare și de la clasa I (Anexele 1 și 2): bifele pe competențe, propunerile, tipărirea, trimiterea către părinte
   - Evaluarea inițială și finală (I–IV): dosarul testului (matrice, test, barem și descriptori), rezultatele pe itemi, calificativele, analiza pentru comisie, comparația inițial → final, legătura cu ÎR (v133)
   - Învățarea remedială (ÎR) și literația
   - Ședința cu părinții, fișa elevului, adeverința de portofoliu
   - 🧩 Profilul de sprijin al elevului (Ș-N1, B4, după v152, nepublicat): pe pagina elevului, doar comutatoare (Fără grabă,
     Timp prelungit ×1,5/×2, Mai puține variante, Scris ușor de citit, Întrebări citite de Kooli, Tema pe nivelul lui), fără
     diagnostic, fără text liber, fără certificatul CES; îl schimbă învățătorul clasei și directorul, îl văd profesorii clasei;
     iconița mică 🧩, fără text, în lista clasei (pagina se poate proiecta); istoricul „activ de la … până la …”; 📄 Fișa de sprijin (A4, lângă PII);
     unde se aplică (tema, fișa online, biletul, testul, provocarea zilei, acasă) și unde nu (pe tablă, la fișa pe hârtie)
     (`elevi-profil-sprijin`)
   - 🐢 „Fără grabă” la jocurile clasei (Ș-Î1, după v152, nepublicat): comutatorul de pe pagina jocului și de pe ecranul de
     pornire; pornit la CP și clasa I, din amestec și când joacă un elev cu Fără grabă în profil (pe tablă fără motiv);
     puncte doar pentru răspunsurile corecte; cursele rămân curse (`clasa-fara-graba`)
4. **PRIMII (proiectul)**
   - Echipa de proiect și rolurile
   - Activitățile și evidența pe elev
   - Documentele proiectului: documentele de bază, fiecare cu locul lui (`scoala-primii-documente`, `birou-documente`, v129)
   - 📄 Documente pregătite (până la v150: „🤖 Documente generate”): cererea unui document, cu modelul (`scoala-primii-documente-generate`,
     `birou-documente-generate`, v129); după v150 (nepublicat, decizia lui Flavian din 01.01.2027): deschisă pentru toate școlile,
     fără cost pe cerere; fila școlii se numește „📄 Documente pregătite” (pregătite și verificate de echipa sKOOLplay, fără butoane
     de AI la școli); la administratori, „🎯 Cereri PRIMII” rămâne cu „🤖 Generează cu AI”
   - Raportarea
5. **Biroul școlii (secretariat, contabilitate, personal de proiect)**: vezi articolele de mai jos
   - 💼 Unde sunt în meniu: grupurile „Biroul școlii” și „Contabilitate”, filele de sus (`birou-meniu-grupuri`, v129);
     profesorul care deschide biroul după adresă vede doar Pontajul, Plata cu ora și Clasele mele (C-22, `birou-profesor`)
   - 📚 Cine citește poveștile acasă: Geo, la toate poveștile, fără alegerea vocii (`familie-povesti-voce`, v131; Geo peste tot din 30.12.2026)
   - 🎨 Poveștile ilustrate ca o carte: desen pe fiecare pagină (personaje cu stări, decor, zi/seară/noapte), carte deschisă pe ecran culcat, desen sus pe telefon ținut drept ; toate poveștile: noapte bună, cărți cu întrebări, povești adevărate și ale celor mici (`familie-povesti-ilustrate`, v148)
   - 🇷🇴 Poveștile adevărate: istoria românilor și a lumii, natura României, Biblia și credințele, cum funcționează lucrurile (`familie-povesti-adevarate`, v131). 160 de povești în 9 teme: Istoria românilor 40 (în ordinea timpului), Istoria lumii 30, Biblia și credințele lumii 20, Cum funcționează? 20, câte 10 despre munți și ape, câmp, păduri, animale, plante; aceleași la școală, în „📚 Cărți de citit” (`clasa-povesti`). La școală, tema „Biblia și credințele lumii” și poveștile despre sărbătorile religioase se ascund când directorul scoate bifa „🕯️ Sărbătorile religioase…”; acasă se vede tot. Scenele credințelor: doar locuri, obiecte, lumini și animale, fără personaje religioase desenate (nici profeți, zeități sau îngeri); fără oameni în viață numiți. Test: `test/povesti-adevarate.test.js`.
   - 📚 Datele de exemplu din Contabilitate: ce sunt, banda, cine le pune și le șterge (`birou-date-exemplu`, v129)
   - 🗄️ Documentele biroului: încărcarea pe categorii și luni, categoriile proprii (`birou-documente-birou`,
     `birou-documente-categorii`)
   - 📒 Registrul de intrări-ieșiri: numerotarea, trecerea de pe hârtie, termenele, anularea, tipărirea și Excel (`birou-registru`, v133)
   - 📄 Adeverințele pentru elevi: modelele, toată clasa, datele scrise doar la tipărire, codul de verificare (`birou-adeverinte-elevi`, v133)
6. **Pontajul**: vezi articolele de mai jos
   - ✍️ Semnarea pontajului de director și retragerea semnăturii (`birou-pontaj-semnez`)
7. **Familia (aplicația de acasă)**: manualul de acasă, separat (`art-familie.js`, din v128; din v135 nu mai e în manualul școlii)
   - Contul de familie și primul copil; PIN-ul părintelui; „De unde ați aflat de noi?” (opțional, o atingere) și codul UTM al
     linkului, păstrat doar în fila deschisă (sessionStorage, fără cookie) și salvat în cont odată cu el (`familie-cont-nou`)
   - Timpul pe zi și ora de culcare (`familie-timp`: culcarea de la 19:00 la 22:00, trezirea 6:00–8:00, implicit 7:00; ecranul „Noapte bună”
     cu cel mult 3 povești de noapte bună în seara aceea; manualul spune exact ce e pe ecran, testarea E-11)
   - 🧩 Profilul de sprijin acasă (după v152, nepublicat): copilul legat de clasă, doar de citit („Setat de învățător: …”);
     copilul doar de acasă, aceleași comutatoare alese de părinte; fără diagnostic (`familie-profil-sprijin`)
   - Setările copilului (jocul în direct cu prietenii, 🎤 Repetarea la microfon); camerele în direct: musafirii care nu sunt
     prieteni între ei se văd doar cu prenumele și inițiala, doar reacții din listă, nicio legătură după cameră (`familie-setari-joc`)
   - 📖 Citesc cu voce tare (pilot, 6–10 ani, după v148): oprit până îl pornește părintele din ⚙️ Setări, cu explicația că
     recunoașterea o face serviciul browserului / telefonului (pe Android și în Chrome sunetul poate ajunge la Google, pe iPhone
     la Apple; pe unele dispozitive, direct pe dispozitiv) și cu bifa „Am citit și sunt de acord”; nimic înregistrat, la server
     doar numerele (ziua, cartea, cuvinte, acuratețea, cuvinte pe minut); graficul săptămânii doar pentru părinte, oprire și
     ștergerea rezultatelor (`familie-citesc-voce-pornire`). Copilul: cărțile de citit pe clase, cuvintele verzi pe rând,
     „🔁 Mai încearcă” la cuvintele sărite (fără roșu), „🔊 Ascultă” doar cu înregistrarea existentă, steluțe și „Bravo, ai citit
     tot!”; fără recunoașterea vocii: „Pe acest telefon nu merge încă” și poveștile obișnuite (`familie-citesc-voce-copil`).
     Test: `test/citire-voce.test.js`.
   - 🎯 Nivelul potrivit și la Întrebări cu Kooli, Bătălia Culorilor, Grădina, timpul câștigat, Marea provocare și casele din
     Orașul Isteț; nu și la CP (exercițiile lecțiilor n-au variante mai ușoare / mai grele) (`familie-nivel-potrivit`)
   - Ferestrele de confirmare ale aplicației (în locul celor ale browserului), întoarcerea după un joc cu un prieten acolo de
     unde a plecat copilul, butoanele lecțiilor animate mai mari pe telefonul ținut drept, bara demo pe telefon ca un buton mic
     la marginea din dreapta (testarea E-05…E-12)
   - Premium (pe copil, cu reducerile pentru frați după promoție; un profil de copil pe un singur dispozitiv o dată); duelul live părinte–copil; prietenii copilului
   - „🧭 Harta mea”, „📊 Săptămâna”, bănuții, promisiunea, legarea de școală, mesajele
   - 🔔 Notificările de pe pagina părinților cu linkul de la învățător, cu ✉️ rezumatul zilei pe email pentru cei fără telefon abonat (`familie-notificari-link`, după v148)
   - 🏙️ Orașul sKOOLplay și casele personajelor de pe Strada personajelor (`familie-oras`, v129)
   - 🎓 Școala jocurilor: domino, Sudoku, integrame, 🏝️ Kooliland și jocurile de masă în doi (Moara, Mancala, Pătrățelele, Damele, Cinci la rând,
     Perechi): lecțiile „Cum se joacă?”, Kooli pe 3 niveluri care joacă pe telefon, jocul în doi pe același telefon, insigna,
     bănuții cu partida rejucată pe server; Damele pe 8 × 8, cu săritura obligatorie (`familie-scoala-jocuri`).
     Kooliland (după v152): câte un Kooli pe fiecare rând, coloană și zonă, fără să se atingă; insulele 4 × 4 (CP) … 8 × 8
     (clasa a IV-a), copilul vede insula clasei lui („⭐ clasa ta”) și pe cele de dinainte („mai ușor”), câte 30 de table
     ușoare / normale / grele (făcute de `scripts/kooliland-genereaza.mjs`, fiecare cu o singură soluție, găsită doar cu
     judecată); atingere ✕ → Kooli → gol (ținut apăsat: Kooli), ↶, „✕ automat în jurul lui Kooli” (oprit la început),
     Kooli roșu cu regula încălcată, „💡 Ajutor cu Kooli” (pasul următor și de ce); fără vieți, ceas sau clasament; bănuții
     după mărime (+1 la greu, +1 fără reguli încălcate) în plafonul Școlii jocurilor, rezolvarea verificată pe server;
     insigna 🎓/🥈 (10 insule)/🥇 (5 grele), abțibild pentru fiecare mărime
   - Acasă 3–6 ani: ecranul celor mici (`familie-mici`), 🎪 Joacă (`familie-mici-joaca`), ▶ drumul zilei (`familie-mici-drum`, v139), 📚 Împreună (`familie-mici-impreuna`),
     🌼 Poienița lui Kooli și 📒 Albumul (`familie-mici-poienita`, v138), 🧲 Fișa de frigider (`familie-mici-frigider`, v138)
   - 📖 Poveștile de 5 și 6 ani în 📚 Împreună (36 + 36, câte una pe săptămână, mai lungi, cu „🧩 Problema de rezolvat” și „🤔 Ce ai fi făcut tu?”; în `familie-mici-impreuna`)
   - 🎒 Gata pentru clasa pregătitoare (5–6 ani): 8 săptămâni × 5 activități scurte, fișele de trasat, lista „Ce știe deja” (🌱 / 🌳, doar părintele) și abțibildurile copilului din 🎒 (`familie-mici-gata-cp`)
   - 🎒 La 6 ani, de la cei mici la clasa pregătitoare (Flavian, 01.01.2027: „la 6 ani copilul trece singur, cu tot ce are”):
     propunerea din 1 iunie în zona părintelui, în ⚙️ Setări la cei mici și pe ✏️ Modifică; trecerea singură pe 15 septembrie
     (la prima intrare în cont); „🎒 Începe acum clasa pregătitoare”; amânarea „🧸 Mai rămâne la cei mici un an” / „Anulați amânarea”;
     același profil, cu bănuții, albumul, „Gata pentru CP”, poveștile, construcțiile, ora de culcare și minutele pe zi (`familie-mici-clasa-pregatitoare`);
     după trecere: vestea 30 de zile, „🧸 De la cei mici” (ce a adus), fila „🌼 De la cei mici” din „📒 Albumul meu”, „↩️ Mai rămâne la cei mici”
     cât e la CP (`familie-de-la-mici`). Server: `server/trecere-cp.js`, `POST /api/familie/copii/:id/clasa-pregatitoare`,
     `GET /api/familie/copii/:id/de-la-mici`; ecranele: `public/js/trecere-cp.mjs` (încărcat doar la nevoie). Test: `test/trecere-cp.test.js`.
   - Unde e ajutorul: **📘 Ajutor** în zona părintelui, **📘 Cum încep?** pe ecranul de intrare
   - 🧱 Atelierul de construit al copilului de 3–6 ani: liber, „Fă ca mine”, construcțiile păstrate (`familie-mici-atelier`, v138);
     🧊 Construiesc în 3D (piese mari desenate, fără text) și 🐾 „Cine locuiește aici?”: animalul din 📒 Album se mută în casa construită (după v148)
   - 🌉 „Azi la grădiniță”: legarea copilului mic de grupa lui, ce trece spre acasă, desfacerea (`familie-mici-gradinita`, v138); ziua exactă din programul grupei (după v148)
   - 🎒 After-school: „📚 Continuați acasă”, materiile temelor de la after-school spre harta copilului (`familie-after-school`, după v148)
   - 🌸 De sezon acasă: runda din Hai la joacă, butonul celor mici, planșele din Atelier (`familie-sezon`, v139)
   - 🤔 Ghicitori (444, de la 3 ani la clasa a IV-a): acasă 6–10 ani cu „Alege” sau „Scrie” pe tastatura mare, indiciu, răspunsul
     după 2 încercări, progresul pe nivel, bănuții verificați pe server (cel mult 10 pe zi), 6 abțibilduri (`familie-ghicitori`);
     la cei mici, în 🎪 Joacă: ghicitoarea în bula lui Kooli și desenul de atins (`familie-mici-ghicitori`) (după v148)
   - 🏕️ Cercetaș (6–10 ani și căsuța 🏕️ de la /mici): fișe cu desene, clipuri scurte, mini-test, insigna temei (bănuți doar la școlari, o dată pe temă, cel mult 4 pe zi), „🌲 Cercetașul de weekend” și „✓ Am făcut-o” în zona părintelui (`familie-cercetas`, după v148); nivelurile până la clasa copilului, etichetate „⭐ clasa ta” / „mai ușor” (după v151)
8. **Invită un coleg** și perioada gratuită a școlii
   - 🏫 „Încercați gratuit” (/incercati-gratuit): școala din listă, datele învățătorului, „De unde ați aflat de noi?” (opțional) și
     codul UTM al linkului, salvate în cont; colegii veniți cu linkul de invitație nu primesc întrebarea (`scoala-incercati-gratuit`)
   - 📣 În panoul platformei, la „📈 Statistici de utilizare”, cardul „📣 De unde vin conturile noi”: conturile pe sursa UTM (cu
     campaniile) și pe răspuns, familii / școli / centre, în perioada aleasă și de la început, fără conturile demo (`server/sursa-cont.js`)
9. **Contul meu**: date, parolă, notificări
   - 🌐 Cum schimb limba aplicației (`scoala-limba`, `familie-limba`, `gradinita-limba`, `after-school-limba`): maghiara e tradusă aproape toată, după glosarul din `docs/limbi.md`; nota din articol: o citește un vorbitor nativ înainte să o folosească școlile; la școală, textul documentelor oficiale (adeverințe, articole bugetare) rămâne în română
10. **Ce e nou** (pe versiuni)
11. **Portalul grădiniței** (separat, `art-gradinita.js`, v135): biroul, programul pe 13 săptămâni, ideile de activități, raportul de seară, porțiile pentru mâine, hrana pe lună, primii pași, copiii din Excel, prezența, prezența pe lună, anunțurile,
    cererile părinților, meniul și alergiile, linkul părinților, pagina părinților de la grădiniță, sosirea și plecarea (v138), dimineața grupei (v138), opționalele la grădinița privată și plățile primite (v138), notificările familiei (v138),
    jurnalul de observații, fișa de apreciere și ciorna Raportului descriptiv (v138), acordurile părinților, stimulentul și „Masă sănătoasă”, trusa de pornire (v138), înscrierile online și lista de așteptare, la grădinița privată (v138); 🌟 zilele de sărbătoare în anul grupei (`gradinita-zile-sarbatoare`, v139);
    după v148 (nepublicat): 📘 ajutorul din portal, cu căutarea, „🆕 Ce e nou”, Kooli, versiunea și lucrul fără internet (`gradinita-manual-kooli`); trusa de pornire cu
    🎤 prezentarea de 5 minute pentru consiliul profesoral și 📌 afișul cu QR spre `/gradinita/parinti` (`gradinita-pornire`); 🎲 Jocul grupei pe telefon,
    memoria „🌑 Imagine + umbră” și „🐣 Mamă + pui”, „🧩 Ordonează cu 5” la grupa mare (`gradinita-jocul-grupei`); grupele în meniul biroului (`gradinita-biroul`);
    ziua exactă din program pentru „Azi la grădiniță” (`gradinita-anul-grupei`, `gradinita-pagina-parinte`); 🖨️ harta anului tipărită pe A3, pe lat, pentru peretele grupei (`gradinita-harta-anului`);
    poveștile grupei mari (5–6 ani: una de 5 ani și una de 6 ani pe săptămână, luni și marți în Jocul grupei; în `gradinita-saptamani` și `gradinita-jocul-grupei`);
    ✉️ notificările familiei și pe email, cu rezumatul zilei seara (`gradinita-notificari-parinte`); ⏰ ora obișnuită de sosire
    și „Nu a ajuns încă”, doar pentru personal (`gradinita-sosire-plecare`);
    după v149 (nepublicat, deciziile lui Flavian din 01.01.2027): 🧾 chitanța tipărită a unei plăți, la grădinița privată (seria și numerele
    centrului, suma în litere, două exemplare pe A4; `gradinita-chitanta`, `gradinita-plati`); programul și opționalele în fila „👧 Copiii”
    (`gradinita-optionale`); grupele în ordinea mică → mijlocie → mare (`gradinita-incep`); „✉️ N cereri noi →” deschide fila Cereri
    (`gradinita-cereri`); confirmarea la ✓ și ✕ din „🗓️ Anul grupei” (`gradinita-anul-grupei`); „✉️ Către educatoare” sus pe pagina
    părinților și „Ce ați trimis” strâns (`gradinita-pagina-parinte`); cererile de înscriere se șterg după 6 luni și cele deschise, cu ziua
    arătată cu o lună înainte, plus emailurile către grădiniță și familie (`gradinita-inscrieri`, `gradinita-inscriere-familie`);
    📷 albumul grupei, cu fotografiile pe serverul nostru din UE, păstrate 365 de zile, doar cu acordul
    „Fotografii în albumul grupei” (copiii fără acord nu pot fi bifați; fotografia se ascunde singură dacă o familie își retrage
    acordul), descărcare și ștergere (`gradinita-album`, `gradinita-album-parinte`); 📦 copiii plecați: observațiile, fișele și
    ciornele rămân până la 1 septembrie de după anul școlar următor plecării, anunțul cu 45 de zile înainte (familia pe email
    și pe linkul copilului, directorul pe email și în portal), ștergerea la cel puțin 30 de zile după anunț, arhiva .zip pentru
    familie și pentru grădiniță (`gradinita-plecati`, `gradinita-arhiva-parinte`; și în `gradinita-copii-excel`, `gradinita-acorduri`);
    după v150 (nepublicat, propunerea 4 din analiza pieței): 🩹 registrul incidentelor și al accidentelor mici (fila „🩹 Incidente” a
    grupei: copiii, ziua și ora, locul, alegerile rapide, primul ajutor, cine a fost anunțat, cum a aflat familia; notificarea liniștită
    la familie, o singură dată, pe pagină, pe telefon și pe email pe loc; „✓ Am luat la cunoștință”; nota directorului; registrul pe A4
    cu semnături și procesul-verbal de accident; păstrat până la 1 septembrie de după anul școlar următor plecării, în arhiva copilului
    plecat) (`gradinita-incidente`, `gradinita-incidente-registru`, `gradinita-incidente-parinte`; și în `gradinita-plecati`,
    `gradinita-arhiva-parinte`); 💊 medicamentele: cererea familiei de pe pagina copilului (numele, doza, orele, perioada, confirmarea
    recomandării medicului și autorizarea, fără diagnostic), „💊 De dat azi” cu „✓ Dat acum” / „✗ Nu s-a dat” și motivul, refuzul cu
    motivul, ce s-a dat pe pagina familiei, ștergerea la 6 luni după ultima zi (`gradinita-medicamente`, `gradinita-medicamente-parinte`);
    🔁 reînscrierile pentru anul următor, la grădinița
    de stat și la cea privată: directorul sau secretariatul alege termenul (cel târziu 31 august), mesajul și grupele (grupa mare
    nebifată) și apasă „📨 Trimite familiilor”; tabelul pe grupe (✅ rămân / 👋 pleacă / ⏳ fără răspuns), „✉️ Amintește celor fără
    răspuns” (o dată pe zi), „✏️ Notează” (răspunsul spus la telefon), prelungirea și închiderea, tipar și Excel, locurile care se
    eliberează (cu „📝 Înscrieri” la privată, SIIIR la stat), eticheta „👋 Pleacă la sfârșitul anului” la „👧 Copiii” și „🗑️ A plecat
    din grădiniță” (nimic șters singur), ștergerea la 6 luni după termen (`gradinita-reinscrieri`); familia: cardul de pe pagina
    copilului, „✅ Da, rămâne” / „👋 Nu, pleacă la sfârșitul anului” cu o notiță, schimbat până la termen, notificarea
    „🔁 Reînscrierea pentru anul următor” și, la grădinița de stat, „🖨️ Cererea de reînscriere (de tipărit)”, fără CNP și adresă
    (`gradinita-reinscriere-familie`);
    📦 dosarul de achiziție pentru primărie, la grădinița de stat cu biroul ei (director, contabilitate):
    adresa către primărie, referatul primăriei, justificarea, specificațiile, protecția datelor, oferta și plata, completate cu
    grădinița, grupele și copiii (fără nume), pe prima pagină și în Panoul biroului (`gradinita-dosar-achizitie`)
12. **Portalul after-school-ului** (separat, `art-after-school.js`, v135): primii pași, copiii cu clasa și școala, prezența, sosirea și plecarea (cine vine după copil), codul de predare (v138), temele pe copil, raportul de seară, codul pentru familiile de acasă și creditele,
    anunțurile și cererile, prânzul, gustarea și alergiile, încasările lunii (v138), opționalele și plățile primite (v138), linkul părinților, pagina părinților de la after-school, codurile de predare pentru părinți (v138), notificările familiei (v138),
    tura de preluare de la școli, școlile și orele, temele de la învățătoare, raportul lunii, legătura cu școala (v138), acordurile părinților (v138), 🗺️ Expediția grupei (`after-school-expeditie`, v138), înscrierile online și lista de așteptare (v138), 🎓 cluburile pe săptămâni (`after-school-cluburi`, v139);
    după v148 (nepublicat): 🚀 trusa de pornire și la after-school, cu prezentarea pentru echipă și afișul cu QR spre `/after-school/parinti` (`after-school-pornire`);
    📘 ajutorul din portal, cu căutarea, „🆕 Ce e nou”, Kooli și lucrul fără internet (`after-school-manual-kooli`); 🔑 codul temei scris de animator și
    ✉️ „Invită învățătoarea” (`after-school-teme`); sugestia de la învățătoare dispare după notare (`after-school-teme-invatatoare`); ▦ QR-ul și 📤 trimiterea
    codului de predare, 🔔 codul de o zi ca notificare (`after-school-coduri-parinte`, `after-school-notificari-parinte`); 📷 scanarea codului la plecare (`after-school-cod-predare`)
    după v148 (nepublicat): ✉️ notificările familiei și pe email, cu rezumatul zilei seara (`after-school-notificari-parinte`); ⏰ ora obișnuită de sosire
    și „Nu a ajuns încă”, doar pentru personal (`after-school-sosire-plecare`); ☀️ tabăra și programul de vacanță: săptămânile cu tema, locurile și prețul,
    activitățile din „💡 Idei după teme”, lista de așteptare, prețul în situația lunară, prezența, programul de tipărit și înscrierea de pe pagina familiei
    (`after-school-tabara`, `after-school-tabara-parinte`);
    după v149 (nepublicat, deciziile lui Flavian din 01.01.2027): 🧾 chitanța tipărită a unei plăți (`after-school-chitanta`, `after-school-plati`);
    programul și opționalele în fila „👧 Copiii” (`after-school-copii`, `after-school-optionale`); grupele în ordinea claselor (`after-school-incep`);
    „✉️ N cereri noi →” deschide fila Cereri (`after-school-anunturi-cereri`); „✉️ Către animator” sus pe pagina părinților
    (`after-school-pagina-parinte`); cererile de înscriere se șterg după 6 luni și cele deschise, plus emailurile către centru și familie
    (`after-school-inscrieri`, `after-school-inscriere-familie`);
    📷 albumul grupei, ca la grădiniță: fotografiile pe serverul nostru din UE, 365 de zile, doar cu acordul
    pentru fotografii (`after-school-album`, `after-school-album-parinte`);
    după v150 (nepublicat, decizia lui Flavian din 01.01.2027): 🚶 „nu era la școală” la tura de preluare anunță familia imediat
    („🚶 … nu a fost la școală azi”, cu ora, școala, numele și telefonul centrului; pe pagină, pe telefon și, cui primește veștile
    pe email, un email pe loc, nu doar seara), o dată pe zi; „↩︎ L-am găsit, anulează” trimite corectura „✓ Am greșit: … a fost
    la școală”, tot o dată; animatorul vede „✉️ Familia a fost anunțată” lângă telefoanele familiei; familia o poate opri la
    „⚙️ Ce notificări primiți” (`after-school-tura`, `after-school-notificari-parinte`, `after-school-pagina-parinte`);
    🩹 registrul incidentelor, ca la grădiniță (fila „🩹 Incidente”, notificarea
    familiei o singură dată, „✓ Am luat la cunoștință”, nota administratorului, registrul A4 și procesul-verbal; după plecarea copilului,
    rândul rămâne în registru, cu numele, până la 1 septembrie de după anul școlar următor) și 💊 medicamentele cerute de familie, cu
    bifele „Dat la” / „Nu s-a dat”, șterse la 6 luni după ultima zi (`after-school-incidente`, `after-school-medicamente`,
    `after-school-sanatate-parinte`);
    🔁 reînscrierile pentru anul următor, pornite de administrator sau
    recepție (termenul, mesajul, grupele, „📨 Trimite familiilor”), tabelul pe grupe, amintirea o dată pe zi, „✏️ Notează”, prelungirea
    și închiderea, tipar și Excel, locurile care se eliberează cu trimitere la lista de așteptare, eticheta „👋 Pleacă la sfârșitul
    anului” la „👧 Copiii”, ștergerea la 6 luni după termen (`after-school-reinscrieri`); familia răspunde de pe pagina copilului până la
    termen (`after-school-reinscriere-familie`)

## Unde stau articolele (sursa unică)

**Trei manuale separate, după unde e omul** (cerut de Flavian pe 27.12.2026, din v135): nu un manual enorm cu tot.

| Manualul | Unde îl vede omul | Fișierele | Kooli |
|---|---|---|---|
| Școala | pagina „📘 Manualul aplicației” și „❔ Cum fac?” din portalul școlii | `art-scoala.js`, `art-clasa.js`, `art-elevi.js`, `art-birou.js` (prin `index.js`) | la școală știe doar manualul școlii |
| Acasă | „📘 Ajutor” în zona părintelui, „📘 Cum încep?” pe ecranul de intrare (`public/js/ajutor-familie.js`) | `art-familie.js` | părintele primește doar manualul de acasă |
| Grădinița | „❔ Cum fac?” în portalul grădiniței (`/gradinita/ajutor`), cu căutare și „🆕 Ce e nou” | `art-gradinita.js` | în portalul grădiniței știe doar manualul grădiniței (după v148) |
| After-school | „❔ Cum fac?” în portalul after-school-ului (`/after-school/ajutor`), cu căutare și „🆕 Ce e nou” | `art-after-school.js` | în portalul after-school-ului știe doar manualul after-school-ului (după v148) |

Vizitatorul fără cont (pagina de start) îl întreabă pe Kooli despre școală sau despre acasă, deci Kooli are acolo
manualele școlii și de acasă. `server/manual.js`: `articole(produs)`, `cauta(…, { produs })`, `caCunostinte(produs)`, cu
`produs` = `scoala` (implicit), `familie` sau `gradinita`. `index.js` (manualul școlii) nu importă celelalte două: testul verifică.

Din v128, articolele sunt în aplicație, în **`public/js/manual/`**:

| Fișier | Capitol |
|---|---|
| `art-scoala.js` | Primii pași și școala (director, profesori) |
| `art-clasa.js` | La clasă: lecții, jocuri, unelte |
| `art-elevi.js` | Elevii: evaluare, teme, ÎR, părinți, fișa elevului |
| `art-familie.js` | Manualul de acasă (părinți): roluri `['parinte']`, fără pagini din platformă |
| `art-birou.js` | Biroul școlii: pontaj (și semnarea lui), plata cu ora, ALOP și CFP, bugetul și CAB, plățile OPME, Forexebug, salariile EduSAL, rapoartele, documentele proiectului și ale biroului |
| `art-gradinita.js` | Portalul grădiniței (director, educatoare, secretariat, contabilitate) și pagina părinților de la grădiniță. Manualul grădiniței: se deschide din portal, cu **❔ Cum fac?** (v135) |
| `art-after-school.js` | Portalul after-school-ului (administrator, animatori, recepție, contabilitate) și pagina părinților de la after-school. Al patrulea manual, separat (v135) |

- Fiecare articol are: `id`, `titlu` (o întrebare), `roluri`, `pagini` (rutele din `public/js/app.js` unde apare la
  „❔ Cum fac?”), `cuvinte` (sinonime pentru căutare), `pasi` și `note`. Butoanele se scriu **îngroșat**, cu „…”.
- Aceleași fișiere le citește și Kooli (`server/manual.js`): răspunde din ele și trimite linkul spre articol.
- **La o pagină nouă sau la un buton schimbat**: se schimbă articolul în același commit. `test/manual.test.js` pică dacă
  o pagină din meniu nu are articol sau dacă un articol trimite spre o pagină care nu mai există.
- „Ce e nou” din pagina manualului stă în `public/js/manual/index.js` (`NOUTATI`). Se completează la fiecare publicare,
  odată cu secțiunea de mai jos.

## Ordinea de lucru (stadiul)

1. ✅ **Pagina „📘 Manualul aplicației”** (v128):
   - în meniu, jos, lângă „Contul meu”; adresa `/manual`;
   - căutare pe măsură ce se scrie, fără diacritice, cu sinonime („copii” → elevi, „condică” → pontaj, „salarii” → statul
     pentru salarizare);
   - capitolele, cu articolele rolului meu primele;
   - „🆕 Ce e nou”;
   - căutările fără rezultat se notează (doar textul) și apar în **Platformă → Întrebări din chat**, ca să știm ce lipsește.
2. ✅ **Butonul „❔ Cum fac?”** din bara de sus, pe fiecare pagină: deschide articolele paginii, cu căutare. Arată doar
   articolele rolului (C-28); pe paginile clasei, articolele cu `clase: [...]` doar la clasele lor (B-16: la CP fără calificative,
   Evaluarea Națională doar la II și IV). Celelalte se găsesc la căutare și în 📘 Manual (`pentruPagina` din `index.js`).
3. ✅ **Kooli folosește manualul**: cu AI, îl are în ce știe; fără AI, răspunde cu pașii articolului potrivit. Sub răspuns
   pune linkurile „📘 În manual” spre articole.
4. ✅ **„👉 Arată-mi”** (v128): la fiecare articol cu pași (în manual, în „❔ Cum fac?” și sub răspunsul lui Kooli).
   - Deschide pagina articolului (școala din cont, clasa ultimei clase deschise; la elev pornește de unde sunteți).
   - La fiecare pas caută pe ecran butonul numit în pas (cel scris **îngroșat** sau între „ghilimele”) și îl luminează;
     omul apasă chiar butonul, iar turul trece singur la pasul următor. „Mai departe →”, „← Înapoi”, „Închide” / Esc.
   - Nu blochează pagina. Butoanele se caută după text, deci articolele nu au nevoie de nimic în plus; un pas care
     numește greșit un buton se vede la verificarea automată (turul pe toate articolele, pe școala demo).
   - Codul: `public/js/arata-mi.js` și `public/js/arata-mi-etichete.mjs` (testul `test/arata-mi.test.js`).
   - ✅ **Ghidul de pornire** folosește același mecanism (`pornesteTur` din `arata-mi.js`; pașii în `public/js/ghid.js`):
     la profesor trece prin jocuri, lecțiile animate (deschise peste pagină), Ce facem azi, cărți, steluțe, unelte,
     teme și raport; la director fără clasă, prin profesori, clase, Raportul ÎR și Biroul școlii.
5. ✅ **Clipurile, cu subtitrare** (v128) · ⏳ **vocea lui Kooli** (după credite):
   - ✅ `scripts/clipuri-manual.mjs` pornește un server de test cu școala demo (bază temporară), intră cu rolul articolului
     (învățătoarea clasei a II-a A sau directorul) și înregistrează cu Playwright pașii articolului: lumina „👉 Arată-mi”
     pe buton, un cursor care se mută la el și îl apasă (sau scrie în câmp, alege din listă) și textul pasului jos pe
     ecran (sus, când butonul e jos). 1280×720, webm VP9 la 12 cadre/s, fără sunet, fără pauze la început.
   - ✅ Comenzi: `node scripts/clipuri-manual.mjs <id>...`, `toate`, `verifica` (ce clipuri sunt vechi: amprenta pașilor din
     `public/manual/clipuri/index.json` nu mai e cea a articolului), `schimbate` (le reface doar pe cele vechi sau lipsă).
     Lista articolelor cu clip și ce se apasă la fiecare pas: `CLIPURI` din script. Durează ~1 minut pe clip (câte 2 deodată).
   - ✅ 76 de clipuri (28 MB, 0,2–0,8 MB fiecare; limita din test: 40 MB):
     - profesor: pagina clasei, lecția animată, jocul la tablă (ce exersăm, echipele, 1 la 1, absenții la jocurile cu toată
       clasa), „Ce facem azi” și planul pe tablă, elev nou și lista de elevi, raportul și tabelul pentru proiecte, steluțele și
       ținta, mascota, roata, cronometrul, grupele, cărțile de citit și Kooli Fulger, temele și rezultatele lor, biletul de
       ieșire, fișa de lucru, recapitularea („Am predat azi”), provocarea zilei și lecțiile ei, diplomele, harta clasei, fișele
       pentru ședință, raportul și linkul pentru părinți, pagina elevului (modificare, scoatere), testul de unitate, jocurile
       (pornire, favorite), întrebările proprii, contul meu și parola, plata cu ora, invitarea unui coleg;
     - director: profesor nou, cont pentru secretariat/contabilitate, rolul și parola colegilor, clasă nouă, modificarea clasei
       și profesorii la clasă, locurile și codul de licență, elevii, setările școlii, aprobarea plății cu ora;
     - biroul școlii (contabilitatea și secretariatul demo): ALOP de la propunere la plată, bugetul și CAB, loturile OPME,
       Forexebug, variabilele EduSAL, rapoartele pe luni, pontajul (trecerea orelor, pontajul tuturor, semnarea de director),
       documentele biroului și categoriile lor;
     - părinți (familia demo, clasa a II-a): contul nou și primul copil, PIN-ul, timpul pe zi, jocul cu prietenii și
       microfonul, Premium, duelul live, prietenii, „Harta mea”, săptămâna copilului, ajutorul.
     - Fără clip deocamdată: articolele care au nevoie de date pe care școala demo nu le are încă (Harta greșelilor,
       calificativele, „Ce le e greu”), semaforul (microfonul).
     - Pașii care ar trimite e-mailuri, ar șterge date, ar schimba parole sau ar descărca/tipări doar se luminează
       (`nuApasa`). `--poze <dosar>` salvează câte o captură pe pas, ca să se verifice clipul fără să fie privit.
   - ✅ „▶️ Vezi clipul” în manual și în „❔ Cum fac?” (doar la articolele cu clip): player cu controale, nu pornește singur,
     pașii scriși dedesubt (un clic sare la pas), se închide cu ✕ sau Esc (fereastra „Cum fac?” rămâne). Codul:
     `public/js/views/clip-manual.js`, `public/js/manual/clipuri.mjs`. Testul: `test/clipuri-manual.test.js` (fișierele
     există, articolele există, mărimea; un clip vechi nu pică testul, îl arată `verifica`).
   - ✅ Clipurile nu intră în cache-ul de la instalare și nici în „Pregătește pentru fără internet”: se descarcă doar la
     apăsare. `/manual` rămâne pagina aplicației (dosarul `public/manual/` ține doar clipurile).
   - ⏳ Vocea lui Kooli: locul e pregătit. `node scripts/voci-texte.mjs colecteaza clipuri <iesire.json>` dă textele pașilor;
     după ce mp3-urile sunt puse în `public/audio/kooli/texte/M/`, câmpul „voce” al clipului din `index.json` devine „M”, iar
     playerul citește fiecare pas când clipul ajunge la el.
   - ✅ Refacerea automată (v128): `.github/workflows/clipuri-manual.yml`, la fiecare PR spre `platforma` (adică înainte de
     publicare) și la cerere (Actions → „Clipurile manualului” → Run workflow). Rulează `verifica`; dacă e ceva vechi sau lipsă,
     instalează Chromium (Playwright) și ffmpeg, rulează `schimbate`, verifică clipurile cu `test/clipuri-manual.test.js` și pune
     clipurile noi pe ramura PR-ului, în commitul „Manual: clipurile refăcute automat”. Fără buclă: commitul făcut de GitHub
     Actions nu pornește alte rulări, iar dacă ultimul commit e chiar acesta, rularea se oprește. PR-urile din fork-uri sunt
     sărite. Local rămâne la fel: `verifica`, apoi `schimbate`.
   - ✅ Pentru părinți (v128): în aplicația de acasă, **📘 Ajutor** (zona părintelui) și **📘 Cum încep?** (ecranul de intrare)
     deschid capitolul „Aplicația pentru acasă (părinți)”, cu căutare, pașii scriși și „▶️ Vezi clipul” (`public/js/ajutor-familie.js`).
     În manualul școlii, la articolele pentru părinți nu apare „👉 Arată-mi” (paginile sunt în aplicația de acasă), ci
     „🏠 Aplicația pentru acasă”.

## Ce e nou

### v153 (publicată pe 02.01.2027): profilul de sprijin al elevului, „Fără grabă” la jocurile clasei, Kooliland

- 🧩 **Profilul de sprijin** (școala): 6 adaptări pe pagina elevului, fără diagnostic și fără text liber; îl schimbă învățătorul clasei și
  directorul, îl văd doar profesorii clasei; îl urmează pe elev în temă, fișa online, bilet, test și provocarea zilei; iconița mică 🧩 în
  lista clasei; istoricul „activ de la … până la …”; 📄 Fișa de sprijin (A4, lângă PII); acasă, la copilul legat, „Setat de învățător”
  (doar de citit), iar la copilul doar de acasă părintele alege adaptările. Confidențialitatea: rândul nou; de verificat de jurist.
- 🐢 **„Fără grabă” la jocurile clasei**: comutator pe pagina jocului și pe ecranul de pornire; pornit singur la CP, clasa I, la jocul din
  amestec și când joacă un elev cu profil; „Timp prelungit” când e oprit.
- 🏝️ **Kooliland** (acasă în Școala jocurilor și pe tablă): 450 de table verificate (4 × 4 … 8 × 8, ușor / normal / greu), lecții,
  „💡 Ajutor cu Kooli”, fără vieți și fără ceas; bănuți, insigne și abțibilduri acasă; zone cu model, pentru copiii care nu deosebesc culorile.

### v152 (publicată pe 02.01.2027): etichetele nivelurilor la Cercetaș, „O clasă” = 1 învățător și 30 de elevi

- 🏕️ **Cercetaș** (acasă, /mici, tabla): butoanele nivelurilor au eticheta „⭐ clasa ta” / „⭐ clasa voastră” / „⭐ vârsta ta” și
  „mai ușor” la cele de dinainte, iar sub ele „Temele pentru …”; copilul vede nivelurile până la clasa lui (decizia lui Flavian, 02.01.2027).
- 📦 **Licența „O clasă”**: un profesor și cel mult 30 de elevi (pachetul, Anexa 1, catalogul SEAP, dosarul de achiziție); reprezentantul
  legal al furnizorului (Flavian Popescu, administrator) trecut în date și în declarația privind protecția datelor. Prețul rămâne de stabilit.

### v151 (publicată pe 01.01.2027): reînscrierile, registrul incidentelor, medicamentele, dosarul de achiziție, tura care anunță familia

- 🔁 **Reînscrierile pentru anul următor** (grădiniță, after-school): le pornește centrul (termen, grupe, mesaj); familia răspunde de pe
  pagina copilului până la termen; tabel pe grupe, amintire o dată pe zi, tipar și Excel, locurile eliberate; șterse la 6 luni după termen.
- 🩹 **Registrul incidentelor** și 💊 **medicamentele** (grădiniță, after-school): notificarea familiei o dată, „Am luat la cunoștință”,
  registrul A4 și procesul-verbal; cererea de medicament a familiei, „De dat azi” cu bifele; păstrarea scrisă în confidențialitate.
- 🚶 **Tura de preluare**: „nu era la școală” anunță familia pe loc (pagină, telefon, email), cu corectura la anulare.
- 📦 **Dosarul de achiziție** (școala; primăria, la grădinița de stat): modele completate cu datele unității, pe A4 și în .zip cu Word.
- 📄 **PRIMII „Documente pregătite”** deschise pentru toate școlile, fără mențiuni despre AI pe partea școlii.
- 📣 **Marketing**: titluri, descrieri și OG pe paginile publice, robots.txt și sitemap.xml revăzute, codurile UTM salvate la contul nou
  (fără cookie), „De unde ați aflat de noi?”, tabelul „De unde vin conturile noi” în statistici; 10 clipuri de 30 s în `docs/reclame/clipuri-30s/`.
- 🔊 Barza și zimbrul din Muzeu mai tare.

### v150 (publicată pe 01.01.2027): chitanța, albumul grupei, arhiva copiilor plecați, trecerea la CP, vocea lui Kooli

- 🧾 **Chitanța tipărită** (grădinița privată, after-school): lângă fiecare plată, cu seria și numerele centrului, suma în litere,
  două exemplare pe A4; numărul unei plăți șterse nu se refolosește; setările în „🧾 Chitanțele”.
- 📷 **Albumul grupei** (grădiniță, after-school): fotografiile pe serverul nostru din UE, micșorate și fără EXIF, 365 de zile; se bifează
  copiii din poză, doar cei cu acordul „Fotografii în albumul grupei”; familiile cu acord le văd și le descarcă, fără numele altor copii.
- 📦 **Copiii plecați** (grădiniță): observațiile, fișele și ciornele rămân până la 1 septembrie de după anul școlar următor; anunțul cu
  45 de zile înainte (familie și director), ștergerea la cel puțin 30 de zile după anunț; arhiva .zip pentru familie și pentru director.
- 🗑️ **Înscrierile**: cererile se șterg după 6 luni, și cele deschise; emailuri la cerere nouă (centrului) și la fiecare stare (familiei).
  Portalul: „Către educatoare/animator” sus, grupele în ordine, „N cereri noi →” deschide Cereri, confirmări în „Anul grupei”,
  programul și opționalele în fila „Copiii”, formulări fără genitiv („Pagina copilului: Ana”).
- 🎒 **Trecerea de la cei mici la clasa pregătitoare** (acasă): propunerea din 1 iunie, trecerea singură pe 15 septembrie, cu tot ce are
  copilul; amânarea cu un an; „🧸 De la cei mici” și întoarcerea cât e la CP.
- 🔊 **Vocea lui Kooli**: 332 de fraze noi (ghicitori, Cercetaș, jocurile de masă, integrame); lupul și albina din Muzeu mai tare.
- 📅 **Forexebug**: în ianuarie se deschide pe anul trecut.

### v149 (publicată pe 01.01.2027): 7 jocuri noi, Ghicitori, Cercetaș, Citesc cu voce tare, maghiara, emailuri, tabăra

- 🎓 **Școala jocurilor** (acasă): 🧩 Integrame pe clase și materii (50 de niveluri pe clasă și materie, cu poze la grădiniță) și șase
  jocuri de masă în doi: Moara, Mancala, Pătrățelele, Damele, Cinci la rând, Perechi (lecții, Kooli pe 3 niveluri, joc cu familia).
- 🤔 **Ghicitori** (444, de la 3 ani la clasa a IV-a): acasă cu „Alege” sau „Scrie”, la cei mici în 🎪 Joacă, pe tablă la școală.
- 🏕️ **Cercetaș** (38 de teme, 114 fișe, 16 clipuri): siguranța în natură pe vârste, mini-test, insigne, „🌲 Cercetașul de weekend”;
  acasă, la /mici și pe tablă. Lucrurile periculoase apar doar ca „treaba adultului”.
- 📖 **Citesc cu voce tare** (pilot, 6–10 ani, pornit de părinte, fără înregistrare), 🎒 **Gata pentru clasa pregătitoare**
  (8 săptămâni), 72 de povești noi pentru 5 și 6 ani, 🧊 Atelierul 3D și 🐾 „Cine locuiește aici?” la cei mici.
- 🏫 **Grădinița și after-school**: ajutorul din portal (căutare, Ce e nou, Kooli, fără internet), trusa de pornire și afișul QR,
  harta anului pe A3, ora obișnuită și „⏰ Nu au ajuns încă”, ✉️ notificările pe email, ☀️ tabăra și programul de vacanță,
  codul temei și QR-ul pentru codul de predare; memoria „Imagine + umbră” și „Mamă + pui”, „Ordonează cu 5”.
- 🌐 **Interfața în maghiară** (91,6% din texte; glosarul în `docs/limbi.md`): documentele oficiale, lecțiile, poveștile, ghicitorile
  și fișele Cercetașului rămân în română.
- 🛠️ **Reparații din testare**: la școală butoane de cel puțin 44 px, Expediția pe telefon și pe ora României, „Cum fac?” pe rol,
  pachetele de sezon în Harta greșelilor, „Adevărat sau nu?”; acasă nivelul potrivit peste tot, formatele noi online, ferestre
  ale aplicației, amestecul săptămânii exact, propoziții din cărți la „Ordonează”; poveștile adevărate fără persoane în scenele religioase.

### v148 (publicată pe 31.12.2026): Codez cu Kooli, Sudoku, povești ilustrate ca o carte, voci corectate

- 🧩 **Codez cu Kooli** (acasă, 6–10 ani; la cei mici, căsuța „🚗 Codăm”, de la 5 ani): codare prin blocuri, de la grădiniță la
  clasa a IV-a, câte 52 de exerciții pe fiecare grupă și clasă (312 în total), cu lecții arătate de Kooli, mașinuța, roboțelul,
  creionul și dansul, bucle, „Dacă” și blocul copilului. Kooli vorbește cu vocea lui înregistrată. Detalii: articolul familie-codare.
- 🔢 **Sudoku în Școala jocurilor** (acasă): lecția în 11 pași, apoi 4 × 4 colorat, 6 × 6, 9 × 9 ușor și 9 × 9 de maestru, pe rând,
  cu „💡 Ajutor” de la Kooli, fără ceas și fără clasamente.
- 📖 **Poveștile ilustrate ca o carte**, în toate produsele: noapte bună, cărțile, poveștile adevărate și cele ale celor mici au
  ilustrații desenate pe fiecare pagină (decor, ora zilei, personajele), în locul emoticoanelor.
- 🖼️ **Desene în loc de emoji** la „Citim împreună” (3–6 ani) și la Jocul grupei de la grădiniță: 250 de desene noi.
- 🔊 **Voci corectate** cu modelul nou și limba fixată pe română: Geo în toate poveștile, „Știai că?”, Carol Întâi și 11.456 de
  întrebări de la CP cu cuvinte care se citeau englezește („face”, „deal”, „care”); voci noi pentru Sudoku, Poni (treptele 6–8)
  și 18 lecții CP / clasa I.

### v147 (publicată pe 31.12.2026): Kooli vorbește la „Cum se joacă”

- 🔊 **Kooli vorbește la „❓ Cum se joacă”** (Flavian, 31.12.2026: „copiii care nu știu să citească nu au de unde să știe ce scrie
  în tutorial”), în toate produsele: Kooli citește singur tot cardul (povestea, ce ai de făcut, **cum joci**, ce înveți; la cei
  mici: povestea, ce ai de făcut, cum) și apoi **fiecare pas** arătat pe ecran, nu doar o parte din card ca până acum. Când termină,
  butonul verde pulsează; 🔊 repetă. Înainte, vocea apărea doar dacă toate propozițiile erau înregistrate, altfel tăcea tot; acum o
  propoziție încă neînregistrată e sărită (niciodată vocea dispozitivului). Propozițiile noi (cum joci + pașii) sunt înregistrate: 299 din 300. Câteva texte își pierdeau un cuvânt fără iconiță
  („sari cu ⤒” se auzea „sari cu.”); acum au cuvântul („sari cu butonul ⤒”, „bifa ✓”, „Difuzorul 🔊”, „steguleț 🚩”).
  Cod: `public/js/tutorial.mjs` (`fisiereText`, vocea în bula pașilor), `deSpus`/`pasSpus` în `public/js/tutoriale-date.mjs`;
  articole: familie-cum-se-joaca, art-clasa; lista: `docs/tutoriale-jocuri.md`.

### v146 (publicată pe 31.12.2026): vocea lui Kooli la întrebările de la CP, Premium pe copil, Geo citește poveștile

- 🔊 **Vocea lui Kooli la „Ce literă lipsește?”** (franceză, cuvinte cu „l’”): se citea greșit „lipsește câți litri”; acum
  regula pentru unități („= ? l” → „câți litri”) se aplică doar când semnul întrebării nu stă lipit de un cuvânt.
- 🔊 **Varianta de răspuns „constructor”** se citea „function Object() { [native code] }”; acum se citește cuvântul.
- 🔊 **~71.700 de propoziții cu vocea lui Kooli** la întrebările jocurilor de la CP (ușor, normal, greu), din ~72.150; cele ~400 rămase
  (mai ales numere și cuvinte de o silabă) nu au încă înregistrare și se fac la o trecere următoare.
- 🏛️ **Muzeul vorbește corect la plural**: la cele 131 de exponate cu nume la plural (Monedele, Opincile, Cheile Bicazului…) se scrie și se aude „sunt acum în vitrina ta”, nu „e”. Exponatele nu mai folosesc nume de mărci de jucării: „Cărămizile de construit” (fostele LEGO), iar figurinele sondei Juno sunt spuse „figurine mici de aluminiu”, cum sunt de fapt.
- ☁️ **Vocile mari stau pe Cloudflare R2** (spațiul `skoolplay-voci`, decizia lui Flavian, 30.12.2026): bancurile, muzeul și
  întrebările claselor I–IV (~180.000 de propoziții citite de Kooli, toate verificate pe Cloudflare) nu mai intră în aplicație. Serverul trimite cererea unei
  astfel de voci spre Cloudflare (lista lor: `server/date/voci-r2.bin`, făcută cu `node scripts/voci-index.mjs --r2 <dosar>`);
  vocile de la CP și din povești rămân pe server, ca înainte. Adresa se schimbă cu `VOCI_URL` (de ex. `voci.skoolvers.ro`, după ce
  domeniul e adăugat în Cloudflare; `VOCI_URL=` gol oprește trimiterea).
- ⭐ **Premium pe copil** (decizia lui Flavian, 30.12.2026), acasă: în **⭐ Planul dumneavoastră** părintele bifează copiii pentru care
  plătește; lângă fiecare apare prețul lui și dedesubt totalul, lunar și anual. Cât ține oferta de lansare (`PROMOTIE`, implicit
  pornită): 4,99 lei pe lună / 49 lei pe an pentru fiecare copil, fără reduceri (2 copii 9,98 lei, 3 copii 14,97 lei, 4 copii
  19,96 lei pe lună). După promoție (`PROMOTIE=nu`): prețul standard pe copil, cu −25% la al doilea copil și −40% de la al treilea.
  Abonamentul acoperă doar copiii plătiți; cele 7 zile gratuite, codul after-school-ului și zilele date de noi sunt pentru toți
  copiii din cont. „✓ Salvează copiii aleși” schimbă copilul fără plată (un loc liber oricând, o înlocuire la 30 de zile); „Alt
  număr de copii sau alt plan” pornește o plată nouă, iar abonamentul vechi se oprește singur (partea neconsumată rămâne credit).
  La /mici, cardul Premium din setări spune că Premium se alege pe copil. Articol: familie-premium.
- 📱 **Un profil de copil, un dispozitiv o dată** (acasă, /familie și /mici): dispozitivul care deschide profilul îl ia; pe cel vechi
  apare „Profilul lui … s-a deschis pe alt dispozitiv.” cu „▶ Continuă aici” (îl ia înapoi oricând). Doi frați pe aceeași tabletă
  sunt doi copii. Puls la 30 de secunde (`POST /api/familie/copii/:id/dispozitiv`, `public/js/un-dispozitiv.mjs`); fără puls
  2 minute, profilul e liber. Zona părintelui, școala și conturile demo nu au regula. Articol: familie-premium.

- 👨 **Geo citește toate poveștile** (decizia lui Flavian, 30.12.2026: „La toate poveștile, Geo să fie cititorul”), în toate produsele:
  - **Acasă (6–10 ani)**: cărțile cu întrebări, poveștile adevărate și cele de noapte bună le citește Geo (vocea B din
    `server/kooli-voci.json`, făcută pe server la prima ascultare). Alegerea „Cine citește?” (Povestitoarea / Povestitorul /
    Kooli) și butonul 🗣️ din carte au dispărut; vocea ținută minte pe copil (`je:pov-voce2:<copil>`) nu mai contează, nici cea
    din povestea de noapte pornită înainte. Articol: familie-povesti-voce.
  - **Acasă (3–6 ani)**: povestea de noapte o citește Geo (pe server, `v=B`); 📖 Povești (cărțile de ascultat de la CP) le citește
    Geo din înregistrările lui, iar o propoziție pe care Geo nu o are încă o spune Kooli (`povesteste` în `public/js/mici/voce.js`).
  - **Școala** („📚 Cărți de citit”: cărțile și poveștile adevărate, și întrebările la 🔊): Geo, din
    `public/audio/kooli/texte/B/<xx>/<cheie>.mp3` (`VOCE_POVESTI` în `public/js/voce-inregistrata.mjs`). Până are Geo fișierul,
    propoziția se citește cu înregistrarea lui Kooli (`public/js/voce.js`, opțiunea `voce`), deci nu tace nimic; vocea
    dispozitivului nu se folosește. Colecțiile `povesti` și `adevarate` din `scripts/voci-texte.mjs` sunt acum cu vocea lui Geo
    (id-ul, modelul și setările lui B). Articol: clasa-povesti.
- 👪 **Acasă, zona părintelui** (Flavian, 30.12.2026: „nu mai pot să modific numele copilului de la părinte”):
  - **✏️ Modifică** e acum primul buton la fiecare copil, **și la copiii de 3–6 ani** (până acum aceștia nu aveau deloc
    unde să-și corecteze prenumele, iar la școlari „✏️ Profilul” era la coada a 15 butoane și deschidea formularul jos, sub
    rapoarte). Se deschide o pagină a copilului: prenumele, 👧/👦, clasa (vârsta, la cei mici), ziua de naștere, 💾 Salvează și
    🗑️ Scoate copilul din cont. La un copil legat de școală, pagina spune clar că prenumele și clasa le schimbă învățătorul.
    Pe pagina celor mici (`/mici`, ⚙️ Setări), secțiunea nouă „✏️ Prenumele și ziua de naștere”. Articol: `familie-profil-copil`.
  - **🎂 Ziua de naștere, opțională, fără an** (doar ziua și luna, `students.zi_nastere` = `LL-ZZ`; nu păstrăm data nașterii):
    „ca să-i facem o bucurie de ziua lui”. În ziua aceea: la școlari, o fereastră cu baloane, confetti și „La mulți ani, …!”
    (o dată pe zi, **🎉 Mulțumesc!**); la 3–6 ani, un tort mare cu baloane pe ecranul de acasă. Kooli spune „La mulți ani!” doar
    cu propoziția deja înregistrată (fără vocea dispozitivului). Articol nou: `familie-zi-nastere`; politica de confidențialitate
    o pomenește.
  - **🎒 Clasa următoare, o dată pe an, de la 1 septembrie** (când începe școala), sus în zona părintelui, până răspunde
    părintele: „A trecut Ana în clasa a III-a?”; la 3–6 ani, „A trecut Tudor la grupa următoare? Are acum 5 ani?” (și în
    ⚙️ Setări la `/mici`). **✅ Da** crește clasa sau vârsta cu unu; **Nu acum** nu mai întreabă în anul școlar acela (clasa se
    schimbă oricând din ✏️ Modifică). Nimic nu se schimbă singur. Nu apare la copiii legați de școală, la cei adăugați sau
    schimbați după 1 septembrie, după clasa a IV-a sau la 6 ani. Fără variantă legată de ziua de naștere. Articol nou:
    `familie-clasa-urmatoare` (`server/crestere-copil.js`, `POST /api/familie/copii/:id/crestere`).

### v145 (publicată pe 30.12.2026): Experimentele lui Labo, în toate produsele

- 🧪 **Experimentele lui Labo** (nou, în toate produsele): 64 de experimente cu lucruri din casă, câte 8 pe nivel (3–4, 4–5, 5–6 ani, CP, clasele I–IV), legate de programă. Pe ecran, Labo spune ce pui, copilul atinge sau trage lucrurile în pahar, alege ce crede că se va întâmpla înainte de rezultat, apoi vede animația și „de ce”. Fișa „🏠 Facem împreună acasă” are ce vă trebuie, pașii, siguranța și trei întrebări. Electroliza și circuitul electric sunt doar pe ecran. Labo vorbește în bulă (vocile, după înregistrare; replicile în docs/experimente-replici.md). Detalii: docs/experimente.md.
  - **Acasă (6–10 ani)**: la jocuri, „Experimentele lui Labo”: 3 bănuți la primul experiment terminat pe ecran, cel mult 4 pe zi; „✓ Am făcut experimentul” pune semnul „🏠 făcut acasă” (fără bănuți, fără poze). Articol: familie-experimente.
  - **Acasă (3–6 ani)**: căsuța nouă 🧪 (Experimente): desene mari, fără bănuți; părintele citește bula lui Labo și are fișa pentru acasă.
  - **Grădinița** și **after-school**: în meniu, „Experimentele lui Labo”: „📽️ Pe tablă, cu Labo” (proiector, ecran întreg) și „🖨️ Tipărește fișa”. Articole: gradinita-experimente, after-school-experimente.
  - **Școala**: în meniul clasei, la „Pe tablă”, „🧪 Experimentele lui Labo” (/clasa/:id/experimente). Fără note, nu se salvează nimic despre elevi. Articol: clasa-experimente.

### v144 (publicată pe 30.12.2026): Ținutul Meșterilor, pentru testare

- 🏝️ **Ținutul Meșterilor** (6–11 ani, deocamdată doar pentru testare, cu conturile demo): primul joc mare sKOOLplay, pe motorul nostru „Scânteia”. Pe insula Câmpia, copilul îi ajută pe Ursi, Labo, Frunzi și Globi: construiește un pod măsurând pârâul, o moară de apă după un experiment, o grădină cu gard și flori în oglindă și aprinde farul cu un circuit. Ținta e mereu pe ecran, cu săgeată și **🧭 Ce fac acum?**; premiile (bănuți, cel mult 10 pe zi, și chei de lume) le dă doar serverul. Comutatorul `TINUTUL` (Render) sau „🧸 Produsele noi” din Panoul platformei; implicit oprit pentru familii, deschis pentru conturile demo. Detalii: `docs/motor-scanteia.md`.
   - Planul (secțiunea Familia): familie-tinutul — 🏝️ Ținutul Meșterilor: fișa de început, ținta, 🧭, Atelierul, ✨ Pune pe fantomă, ← Ieși; deschis treptat (comutatorul `tinutul`, v144).

### v143 (publicată pe 30.12.2026): Desene cu Kooli (Teatrul lui Kooli), pentru testare

- 📺 **Desene cu Kooli** (deocamdată doar pentru testare, cu conturile demo): primele două desene animate ale serialului, „Norul care bombănea” (3–6 ani) și „Mărțișorul pierdut” (6–8 ani), desenate chiar în aplicație. Doar personajul care vorbește își mișcă gura; copilul răspunde la întrebarea lui Kooli atingând ecranul; la final, o joacă fără ecran și **Pentru părinte: întrebări la masă**. Până vin vocile, replicile apar scrise. Comutatorul `DESENE` (Render) sau „🧸 Produsele noi” din Panoul platformei; implicit oprit pentru familii, deschis pentru conturile demo. Detalii: `docs/teatru.md`.
   - Planul (secțiunea Familia): 📺 Desene cu Kooli: lista episoadelor, playerul (▶️, CC, capitolele, volumul), întrebarea lui Kooli, cartonașul pentru părinte (`familie-desene`, v143).

### v142 (publicată pe 30.12.2026): limbile aplicației (română, engleză, franceză, maghiară)

- 🌐 **Cum schimb limba aplicației?** Selectorul 🌐 (Română, English, Français, Magyar): școala → Contul meu / meniul din stânga / pagina de autentificare; acasă → zona părintelui / ecranul de intrare; grădinița și after-school-ul → Contul meu / pagina de intrare. Limba se ține minte în cont (`users.limba`, `parents.limba`). Se traduce interfața (faza 1, dicționare în `public/js/limba/`, detalii în `docs/limbi.md`); conținutul rămâne în română (faza 2). Numele și textele scrise de oameni nu se traduc (deocamdată).

### v141 (publicată pe 30.12.2026): sărbătorile religioase la alegere, plata în plus, joaca liberă acasă

- 🕯️ **Sărbătorile religioase și poveștile din Biblie** (școala, „⚙️ Setările școlii”, doar directorul): bifa e pusă de la început. Fără ea, la școală jocurile nu mai pun întrebări despre Paște, Crăciun, colinde; cărțile despre aceste sărbători, modelul „Oul de Paște” (Atelier, Pictorii isteți) și tema „Biblia și credințele lumii” de la Povești adevărate nu mai apar. Lecțiile din programă rămân. Acasă se vede tot.
- 💵 **Plătit în plus se scade singur**: la grădinița privată, la after-school și la grădinița de stat, ce a plătit o familie peste suma unei luni închise se scade singur din luna următoare, după reducerea în procente. Rândul „Plătit în plus luna trecută” apare în tabelul lunii, pe biletul de plată, în fișierele pentru Excel și pentru facturare (cu minus) și pe pagina familiei. Dacă suma e mai mare decât luna, restul se scade din luna de după. Părintele citește: „Ați plătit cu X lei mai mult; suma se scade din luna următoare.” O plată în plus deja scăzută dintr-o lună închisă nu se poate șterge până nu se redeschide luna aceea.
- ⏱️ **Planul gratuit acasă: 15 minute pe zi** (în loc de 10; hotărârea lui Flavian, 30.12.2026), pentru școlari și pentru cei mici (3–6 ani: gratuit 5, 10 sau 15; Premium și 20, implicit 20).
- 🚀 **Grădinița, after-school-ul și Acasă 3–6 ani pornesc pe live** (hotărârea lui Flavian, 30.12.2026: „Pune pe live”, ca să se poată testa tot): la prima pornire pe Render a v141, cele trei comutatoare din „🧸 Produsele pentru grădiniță” (Panoul platformei) se pun pe pornit, o singură dată. Se pot opri oricând de acolo; o variabilă `ACASA_MICI` / `GRADINITA` / `AFTER_SCHOOL` pusă pe Render are în continuare întâietate.
- 🆕 **Fereastra „Ce e nou”** (toate portalurile adulților: școala, grădinița, after-school-ul și zona părintelui de acasă; copiii nu o văd): la prima intrare după o versiune nouă apare o singură dată pe dispozitiv lista noutăților pentru produsul respectiv; „Am înțeles” o închide. Administratorul platformei vede noutățile tuturor produselor și „🧪 Ce să testați”, pașii de verificat. Textele stau în `public/js/noutati-date.mjs`; `test/noutati.test.js` pică dacă versiunea nouă nu are „Ce e nou”, ca să nu se publice fără. (Cerut de Flavian, 30.12.2026.)
- ❓ **Cum se joacă** (toate jocurile copiilor: cele 19 ale clasei, 21 de acasă și 14 pentru 3–6 ani): la prima deschidere, o prezentare scurtă cu povestea, 🎯 ce ai de făcut, 🕹️ cum joci (pe telefon și pe calculator) și 🧠 ce înveți, apoi 2–4 pași arătați direct pe ecran; „Sar peste” intră direct în joc. Butonul „❓ Cum se joacă” o redeschide oricând. La școală nu se deschide singură (nu acoperă tabla): o deschide profesorul de lângă reguli (la „Țară, țară, vrem ostași!”, de sus, lângă titlu). La 3–6 ani: imagini mari și un singur buton ▶. Vocea lui Kooli pentru prezentări vine după înregistrare (154 de propoziții); până atunci 🔊 nu apare. Articol: familie-cum-se-joaca.
- 🏙️ **Orașul sKOOLplay: ce fac acum și de ce**: sus, în stânga, bannerul „🎯 Acum:” spune mereu ce are copilul de făcut și „💡 De ce”, cu o busolă și distanța până la țintă (săgeata portocalie și harta mică arată spre ea). Când nu a ales nimic, orașul îi propune singur o casă de personaj sau o meserie; „🔀 Altceva” schimbă propunerea, iar după o tură sau o misiune apare singură următoarea. Articol: familie-oras.
- 🎈 **Joacă liberă** (aplicația de acasă, 6–10 ani): în ⚙️ Setări, părintele poate porni timp de joacă liberă după lecții: câte minute pe zi (10–60), când se deschide (după câteva lecții reușite azi, după câteva minute de învățat sau oricând), ce jocuri intră (Lumea Cuburilor, Orașul, Bătălia Culorilor, Piese de construit, Cărțile lui Kooli, Domino, Sudoku și integrame, Șah, Grădina mea, Traseul meu) și, la alegere, între ce ore. Implicit e oprită și o schimbă doar zona părintelui, cu PIN. Copilul vede butonul „🎈 Joacă liberă” cu lacăt și „Mai ai o lecție și se deschide!”, apoi jocurile alese și ceasul cu minutele rămase; la final: „Gata joaca pe azi! Mâine iar. 🌙”. Cât e pornită, jocurile alese apar doar pe tabla joacei libere, iar cele nebifate nu apar deloc; lecțiile, poveștile și jocurile cu întrebări rămân mereu deschise. Minutele se numără pe server, pe zi (nu se iau de la capăt cu o reîncărcare) și intră și în „⏱️ Timpul pe zi”; ora de culcare oprește oricum joaca. Părintele le vede în zona părintelui și în 📊 Săptămâna. Fără serii, fără cutii cu surprize, fără nimic de cumpărat. Articol: familie-joaca-libera.

### v140 (publicată pe 30.12.2026): reparațiile din testarea buton cu buton a v139 + Piese de construit

- 🔧 **Piese de construit** (nou, în toate produsele): construcții cu piese cu butoni, de orice marcă, pe 8 niveluri (3–4 ani, 4–5 ani, 5–6 ani, CP, clasele I–IV), câte 12 fișe pe nivel. Fiecare fișă are lista pieselor, pașii desenați, o întrebare legată de programă și o provocare pentru după.
  - **Acasă (6–10 ani)**: la jocuri, „Piese de construit”, cu trei file: „📐 După plan” (atelierul 3D, pas cu pas, cu întrebarea de la final: 3 bănuți la prima fișă terminată corect, cel mult 4 fișe pe zi), „🧱 Construiesc liber” (construcția se păstrează) și „🧺 Cu piese adevărate” (fișa de tipărit). Articol: familie-piese.
  - **Acasă (3–6 ani)**: în căsuța „Construim”, butonul 🔧 (Pas cu pas): construcții mici pe vârstă, o atingere pune piesa, fără întrebare scrisă și fără bănuți.
  - **Grădinița**: în meniu, „Piese de construit”, fișele pe grupe, „🖨️ Tipărește fișa” și „📽️ Pe tablă, pas cu pas” pentru proiector; la 3–4 ani doar piese mari. Articol: gradinita-piese.
  - **After-school**: aceeași pagină, pe clase (CP–IV), și clubul nou „🔧 Atelierul de construit” (8 ședințe, cu expoziția pentru familii la final). Articole: after-school-piese, after-school-cluburi.
  - **Școala**: în meniul clasei, la „Pe tablă”, „🔧 Piese de construit” (/clasa/:id/piese): fișele clasei și ale clasei de dinainte, de tipărit sau pe tablă, pas cu pas. Fără note, nu se salvează nimic despre elevi. Articol: clasa-piese.
- 🧑‍🏫 Școala la tablă (testerul A, 15 probleme, 1 majoră; conținutul religios din jocuri e de hotărât de Flavian):
  - „Adevărat sau nu?”: răspunsul propus nu se mai lipește de cuvântul dinainte („se numește portofoliu”, nu „se numeșteportofoliu”);
  - „Dreapta numerelor”: „✔ Gata” se activează și când copilul atinge chiar capătul din stânga;
  - „Scrie răspunsul”: nu mai primește întrebările cu mai multe răspunsuri bune (emoții, „Cum se simte”, opuse);
  - „Unește perechile”: după o greșeală apare întâi „Ai avut o greșeală”, apoi explicația;
  - „Câte silabe are cuvântul…”: cuvântul se scrie întreg, nu deja despărțit;
  - „Scriem”: textul de sus nu mai spune „litera mare” și la literele mici;
  - clasamentul clasei: un dublu clic trimite o singură cerere, iar mesajul spune că îl pot porni sau opri învățătorul și directorul;
  - butoanele cronometrului de la „Unelte” au 44 px, pentru deget.
- 🏡 Grădinița privată (testerul H, 19 probleme, niciuna blocantă; toate cele 17 calcule de bani corecte):
  - un clic dublu nu mai trimite de două ori: butoanele portalului se blochează cât lucrează, iar un formular nu se trimite de două ori în 1,5 secunde. Aceeași plată (suma, ziua, metoda, documentul) nu se trece din nou în 2 minute;
  - reducerea apare și în lei, pe biletul de plată și la părinte, ca rândurile să dea totalul;
  - tabelul lunii se tipărește pe lat (A4 landscape), cu toate coloanele;
  - trecerea între privată și de stat cere o confirmare;
  - cu contul de plată completat, părintele citește „Plătiți în contul de mai sus sau la grădiniță, cum ați stabilit”;
  - „plătit în plus”: părintele află că suma nu se scade singură din luna următoare;
  - înscrierile: „1 loc liber”/„N locuri libere”; dacă toate grupele sunt pline, un mesaj clar (în locul „Grupa nu există.”); pe formularul public și pe pagina stării, la grădiniță scrie „grădinița”, nu „centrul”; prețurile cu două zecimale;
  - o pagină deschisă din adresă fără drept arată „🔒 Nu aveți acces la această pagină”, nu trece tăcut la prima pagină;
  - administratorul platformei poate bifa „Grădiniță privată” chiar când face grădinița; formularul se numește „Unitate nouă”; trusa de pornire spune tipul grădiniței;
  - texte: „Reducerea” la privată; „nu participă la niciun opțional”;
  - manualul: articolul despre grădinița privată e și pentru contabilitate și secretariat și descrie „🧾 Pentru facturare”; secretariatul poate trece zilele libere.
- 👪 Familie, părintele (testerul D, 18 probleme, 2 majore):
  - **✏️ Profilul** la copil (din versiunea următoare: **✏️ Modifică**, și la cei mici): corectați prenumele, clasa (și trecerea în clasa următoare) și genul; **🗑️ Scoate copilul din cont**, cu prenumele scris ca confirmare. Articol nou: `familie-profil-copil`. Prenumele se scrie doar cu litere;
  - insignele vechi „⚔️ A câștigat provocarea …” nu se mai arată, iar datele demo au țelul comun atins împreună; insigna „🤝 Țelul atins împreună” vine pe loc, nu abia luni; textele spun „țelul comun”, nu „provocarea”;
  - la legarea de școală se păstrează și nivelul întrebărilor ales; cardul „🎯 Nivelul întrebărilor” spune nivelul ales și „clasa ei” la fete;
  - legarea de after-school bifează dinainte doar copilul cu același prenume și întreabă la un prenume diferit; nu mai scrie „clasa Clasa pregătitoare”;
  - „Salvat ✓” și după ora de culcare sau timpul în plus; pe calculator, materiile din 🧭 Harta mea se văd toate;
  - manualul: „Ieșiți din cont”, prietenii își văd „progresul”.
- 🏫 Grădinița de stat (testerul G, 18 probleme) și 🎒 after-school (testerul I, 20 probleme):
  - un CNP scris în celula cu numele (import sau „+ Copil nou”) nu mai rămâne în numele copilului; semnătura cu cifre la acorduri se refuză ca înainte;
  - dublu clic: anunțul (și notificarea), acordul, cererea părintelui, copilul și importul se păstrează o singură dată, și pe server; „➕ Adaugă pașii” la Expediție la fel;
  - jocul „După teme” ia doar exercițiile lecțiilor, nu întrebările din pașii desenului animat (care cereau scena lecției);
  - prima pagină nu mai scrie „Prezența de azi nu e notată” când sosirile i-au trecut pe copii prezenți; părintele vede „grădinița a notat o absență” în loc de „nu a ajuns încă”;
  - creditul centrului vine doar din abonamente plătite (nu și din perioada de probă); textul-exemplu de la înscrieri e potrivit after-school-ului; labirintul de pe proiector încape în ecran;
  - datele demo: „Sărbătoare legală” și „Serbarea de iarnă” în loc de numele sărbătorilor religioase.
- 🏫 Școala, clasa (testerul B, 16 probleme) și conducerea (testerul C, 9 probleme):
  - la clasa pregătitoare nu se mai pot salva calificative nici la testele de unitate;
  - profesorul de materie: calificativele la un test doar la testele date de el, pe perioadă doar la materia lui; mesajul săptămânii îl scrie învățătorul; grupa ÎR o închide cine a făcut-o sau învățătorul;
  - „null” scris la „✏️ Alege lecțiile” (Provocarea zilei) și pe pagina părinților a dispărut;
  - din biroul școlii coordonatoare (deschis din grădiniță) se revine cu **🏫 Înapoi la școală**, jos în meniu;
  - anunțul demo „Serbarea de iarnă” în loc de numele sărbătorii religioase.
- 🌐 Paginile publice și platforma (testerul J, 22 de probleme):
  - o invitație de la un coleg nu mai face o școală nouă când înscrierea școlilor e oprită din platformă;
  - Kooli fără AI: cuvintele rare ale întrebării cântăresc mai mult („Cât costă Premium?” → abonamentul de familie, nu licența școlii; „Aveți aplicație pentru grădiniță?” → răspuns nou despre grădiniță și after-school);
  - pagina părinților școlii nu mai scrie „null” când clasa nu are rapoarte; cererile pornesc de la ziua de azi după ceasul telefonului;
  - paginile părinților de la grădiniță și after-school nu se indexează în motoarele de căutare;
  - un test nou verifică că datele demo nu au sărbători religioase.
- 🧸 Acasă 3–6 ani (testerul F, 17 probleme, 3 majore):
  - pe ecranul copilului, zona părintelui se închide: lacătul 🔒 cere din nou PIN-ul (înainte, copilul ajungea la setări și la abonamente fără PIN);
  - 📚 Împreună se deschide pe săptămâna din calendar (aceeași temă ca pe Fișa de frigider); o săptămână aleasă se ține minte până la sfârșitul ei;
  - 🌙 apare doar seara (de la 18:00); în planul gratuit, „se reia” înseamnă aceeași poveste în aceeași seară;
  - la legarea de grădiniță, un avertisment când prenumele diferă; o vârstă greșită nu mai lasă salvate minutele; „Kooli o așteaptă” la fete; scos „în pregătire” la Premium (săptămânile și fișele există deja, gratuit).
  - pe 8 martie, „💐 8 Martie” are întrebările lui, nu pe cele de Mărțișor.
- Acasă, ecranul copilului (testarea E):
  - ♟️ la Problemele zilei, „🔥 zile la rând” a devenit „♟️ zile cu șah” (oricare, nu la rând): o zi sărită nu mai șterge nimic și nu mai apare „ca să nu pierzi seria”; bănuții la 3, 7, 14 și 30 de zile rămân;
  - fără mesaje de vânzare către copil: scoase „Cu Premium…” de la Animăluțe, Magazinul meu și Concurs; testele EN închise scriu „încă închis”, fără „roagă-i pe mama sau pe tata”;
  - jocurile clasei de acasă nu mai amestecă franceza, germana, spaniola și italiana (rămân dacă copilul le alege anume);
  - butoanele 🔊 și 🚩 din jocuri au cel puțin 44 px.

### v139 (publicată pe 29.12.2026)
- Primele 10 propuneri din `docs/analiza-piata/continut-jocuri-2027.md` (Ș1, G1, F1, Ș2, Ș4 + G3, G2, F2, A2, M1 + M4, F4):
- **🏗️ Lumea Cuburilor: 60 de provocări pe 6 insule** (F2, acasă 6–10 ani): 🔢 Numărăm, 🔷 Forme și simetrie, 📐 Arii și
  perimetre, 🍕 Fracții colorate, 🏰 România în cuburi și 🐾 Case pentru animale, câte 10, cu clasa pe fiecare. Fiecare are
  un plan desenat și regulile care se bifează singure; copilul construiește pe plăcuțele galbene (👻 arată exemplul cub cu cub),
  apoi **✅ Gata!**, iar serverul verifică regulile pe insula salvată. ⭐ „Cu mai puține cuburi”: a doua stea, +1 bănuț.
  **Planul meu**: copilul face un plan mic, alege regula din listă și îl trimite prietenilor aprobați; ei îl găsesc la
  **De la prieteni**, iar autorul vede doar „a construit planul tău ✓” (fără timpi). Casele animalelor duc la 🏛️ Muzeul meu
  (articolul `familie-lume-cuburi`).
- **♟️ Școala de șah: centurile 6–8, 1.200 de probleme și 🐣 Șahul mic** (F4, acasă): trei trepte noi, „📖 de citit”
  (fără voce; la CP și clasa I, o notă pentru părinte să citească cu voce tare): 🥋 mov, Tactici (țintuirea, frigarea, atacul
  dublu, piesa neapărată), 🥋 maro, Mat în 2 (prima mutare, apărarea negrului pe tablă, apoi matul) și 🥋 neagră, Finaluri
  (regina/turnul cu regele contra regelui, pionul care aleargă și regula pătratului). Problemele zilei: de la 450 la 1.200, pe
  8 niveluri (noile niveluri 6–8 se deschid cu centurile mov, maro, neagră), fiecare verificată de scriptul
  `scripts/sah-probleme.mjs` (o singură rezolvare; la mat în 2, mat după orice apărare). „🐣 Șahul mic” (5–7 ani, buton mare
  la CP–I): Războiul pionilor și șahul pe tabla de 6×6, cu Kooli, cu Poni sau cu familia pe același telefon; fără ceas de
  joc, fără clasament; victoriile cu Kooli/Poni: 3 bănuți, în aceeași limită zilnică cu Războiul pionilor (articolul `familie-sah`).
- **🏃 Traseul cu obstacole fără clasament** (hotărârea lui Flavian, 29.12.2026): în locul listei „🏅 Cei mai rapizi dintre
  prieteni” (cu medalii și timpi), copilul își vede recordul și **👋 Prietenii care l-au terminat săptămâna asta** (doar
  prenumele, în ordine alfabetică); la traseele prietenilor, după sosire: **👋 L-au terminat și** (articolul `familie-traseu-prieteni`).
- **🔁 Amestecul săptămânii** (Ș2) pe pagina clasei, în „▶ Joacă cu clasa”: un joc de recapitulare din lecțiile predate acum
  ~1, ~3 și ~8 săptămâni (lecțiile animate predate, „Am predat azi”, jocurile și temele, planificarea salvată) plus cele la care
  clasa a greșit des; ~14 lecții, amestecate pe materii, cu motivul fiecăreia în fereastră (fără nume de elevi); vinerea,
  butonul e evidențiat („Vineri e ziua amestecului”). Jocul se alege din cele 13 care folosesc lecțiile (implicit Escape
  Classroom); lecțiile ajung bifate la „Ce exersăm azi?”. Sub 4 lecții: amestec din materii (articolul `clasa-amestecul-saptamanii`).
  După hotărârea lui Flavian (29.12.2026): jocul pornit din amestec începe **„🔁 Fără grabă”** (fără ceas; o durată aleasă pe
  ecranul jocului rămâne doar pentru jocul acesta, alegerea obișnuită nu se schimbă); vinerea, în „📋 Ce facem azi”, butonul
  **„➕ Adaugă amestecul săptămânii”** pune pasul în plan cu o apăsare (pe tablă, „▶ Deschide” deschide amestecul); acasă, la
  elevii legați de clasă, 3 din cele 10 întrebări ale „🏆 Marii provocări a săptămânii” vin din lecțiile amestecului clasei
  („🔁 Din recapitularea clasei tale”; doar lecțiile, fără date despre alți copii sau învățător; cu amestecul în rezervă,
  provocarea rămâne ca înainte). Articolele `clasa-amestecul-saptamanii`, `clasa-ce-facem-azi`, `clasa-plan-pe-tabla`,
  `familie-marea-provocare` (nou) și `familie-leaga-scoala`.
- **🎯 Nivelul potrivit, singur** (F1, acasă 6–10 ani): nivelul întrebărilor (🌱 Ușor / 🌿 Normal / 🌳 Greu) se potrivește
  după răspunsuri, pe fiecare materie, păstrat pe server (la fel pe orice dispozitiv): pornește de la clasa copilului, la Normal;
  după 4 răspunsuri bune la rând urcă un nivel, după 2 greșeli la rând coboară unul. Copilul vede doar cuvântul nivelului și
  „💪 Vreau mai greu” (urcă pe loc); la coborâre nu i se spune nimic, la urcare primește un „Bravo!”. Peste jocurile clasei, nivelul și butonul se văd câteva secunde, apoi rămâne doar semnul nivelului (🌱 / 🌿 / 🌳), mic; o atingere le arată din nou. Merge la ⚡ Întrebări rapide
  (și cu familia pe același telefon), la jocurile clasei jucate acasă (fără modul online), la Mină, la traseu, la animăluțe și la
  👷 meserii (numerele de la 3 niveluri mai jos / mai sus). În zona părintelui, la **⚙️ Setări**, cardul **🎯 Nivelul întrebărilor**:
  „exersează la nivelul potrivit” pe materie și alegerea „Potrivit singur (recomandat)” / „Ales de mine” (articolul nou
  `familie-nivel-potrivit`).
- **📖 Poveștile săptămânilor 14–36** (G1): 46 de povești noi, câte una la 3 ani și una la 4 ani pe săptămână, cu cartonașe de
  ordonat. Le găsiți în programul săptămânii („📖 Poveștile săptămânii”, cu **🧩 Ordonați povestea pe tablă**), în 🎲 Jocul
  grupei (**📖 Povestea săptămânii**), pe pagina părintelui (titlurile) și acasă, la „📚 Împreună” (sus, cele ale săptămânii
  alese; „🧩 Ce s-a întâmplat întâi?”). Articolele `gradinita-saptamani`, `gradinita-jocul-grupei`, `gradinita-pagina-parinte`,
  `familie-mici-impreuna`. În plus, cartonașele pentru toate cele 64 de povești ale săptămânilor 1–13, așa că runda
  poveștii merge tot anul; cu mai multe povești pe vârstă, „⭐ Povestea zilei” se schimbă de la o zi la alta (aceeași la
  grupă și acasă), iar listele le strâng pe vârste (programul), pe săptămâni (Împreună) sau la număr și titluri (părintele).
  Apoi, la cererea lui Flavian („MAI MULTE, cel puțin 5”): **5 povești pe vârstă în săptămânile 14–36, câte una pe zi**
  (184 de povești noi în seriile 4 și 5; luni rămâne povestea de până acum, marți–vineri vin cele noi), în total 294
  (147 la 3 ani, 147 la 4 ani). Câteva sunt basme populare repovestite, cu final blând, fiecare o singură dată pe vârstă.
  Se încarcă doar fișierele săptămânii (portalul nu crește la prima încărcare); acasă, la „📚 Împreună”, doar cele ale
  vârstei copilului.
- **🌸 Pachetele de sezon** (Mărțișorul, 1 Decembrie, 24 Ianuarie, 8 Martie, Ziua Pământului, 1 Iunie, Ziua Recoltei): la școală
  „🌸 Pachetul de sezon: …” în jocuri și „🗓️ Pachete de sezon” la Tradiții românești, provocare și teme; la grădiniță
  „🌟 Zile de sărbătoare” în Anul grupei (2–3 zile, poveste, sortare, arte, steluță pe hartă, ideea în Dimineața grupei);
  acasă runda „De sezon”, butonul celor mici și planșele „🌸 De sezon” (articolele `clasa-pachete-sezon`,
  `gradinita-zile-sarbatoare`, `familie-sezon`).
- **🧩 Formate noi de întrebări** în toate cele 19 jocuri ale clasei, făcute din banca existentă: ✅ Adevărat sau nu?,
  🔗 Unește perechile, 🔢 Ordonează, 🧺 Sortează în coșuri, 📏 Dreapta numerelor, 🔤 Scrie răspunsul; alegerea „🧩 Formate:
  Doar clasice / Amestecate (recomandat)” la pornirea jocului și la „📚 Ce exersăm azi?”; fără cronometru la CP–I; bonus la
  Ghicește cuvântul; merge și acasă (articolele `clasa-formate-intrebari`, `familie-jocurile-clasei`). La propoziții:
  și propoziții mai lungi (până la 12 cuvinte la clasa a IV-a), cu indiciul „💡 Începe cu cuvântul cu literă mare. Termină
  cu cuvântul cu punct.”
- **🤝 Țelul comun al săptămânii** (acasă, Premium) în locul provocării „cine face mai multe lecții”: doi prieteni adună
  împreună 10 lecții până duminică, într-o singură bară, fără cifrele fiecăruia și fără câștigător; la țintă, amândoi primesc
  insigna „🤝 Țelul atins împreună cu …” (articolul `familie-prieteni`). Reparat: butonul 📚 trimitea invitația greșit.
- Reparat pe iPhone: eticheta versiunii (v…) stătea peste butonul rotund al decorului de sezon (❄), în colțul din dreapta
  jos; acum butonul stă deasupra etichetei și deasupra barei de jos a telefonului (articolul `scoala-versiune`).
- **🏆 Clasamentul clasei** (primii 10 elevi după XP, pe pagina clasei) e oprit de la început; îl pornește sau îl oprește
  învățătorul clasei sau directorul (hotărârea lui Flavian, 29.12.2026; articolul `clasa-xp-banuti`).
- **🎓 Cluburi** (A2, after-school): kituri de club pe săptămâni, pornite de administrator sau de animator pentru o grupă,
  pentru copii aleși sau pentru copiii unui opțional (**▶ Pornește clubul**). ♟️ *Clubul de șah* are 8 ședințe complete
  (tabla și turnul, nebunul și regina, regele și calul, Războiul pionilor, toate piesele, șahul, matul într-o mutare,
  mini-turneul prietenos fără rezultate notate), cu **🖥️ Pe proiector** (lecțiile și problemele Școlii de șah pe tabla mare,
  cu **👀 Arată răspunsul**); 🔬 *Micii exploratori*, 🎭 *Povești și teatru*, 🏗️ *Micii ingineri* și 🎲 *Jocurile bunicilor*
  au tot câte 8 ședințe (Flavian: „Tot de 8”), cu încheierea pentru familii, fără câștigători: expoziția exploratorilor,
  spectacolul de păpuși, expoziția inginerilor și Ziua jocurilor de demult. Un club pornit cu 6 ședințe rămâne cu 6 (primele 5
  și încheierea; scrie pe pagina lui). Fișa animatorului: scopul, materialele, planul de 45–60 de minute, pe ecran / fără ecran, CP–I și
  III–IV, ideile legate; **✓ Am făcut ședința**, **✉️ Trimite familiilor** (anunțul grupei sau notificarea copiilor aleși) și,
  la final, **🖨️ Diplomele de participare** (aceeași pentru toți). Familia vede „♟️ Clubul de șah · săptămâna 3 din 8” și
  ultimul mesaj. Recepția și contabilitatea nu au acces. Articolele `after-school-cluburi` și `after-school-pagina-parinte`.
- **🎲 Jocul grupei v3** (G2, grădinița): șase jocuri noi, câte două pe zi în runda zilei, după grupă (toate șase în fiecare
  săptămână), sau o rundă dintr-un singur fel („Sau doar un fel de joc”): **🔍 Ce lipsește?** (5–7 imagini, **🙈 Închideți ochii**,
  una dispare), **🍎 Câte puneți?** (zarul cu buline, copiii pun atâtea în coș; până la 10 la grupa mare), **⚖️ Unde sunt mai
  multe?** (și „mai puține”), **🌀 Labirintul** (generat, mereu rezolvabil, 4×3 / 5×4 / 7×5 căsuțe; drumul se trage cu degetul),
  **🔊 Al cui e sunetul?** (22 de sunete reale existente, 3 imagini) și **🤔 Ce facem când…?** (15 situații de grupă, grupa votează
  cu mâna, fără răspuns greșit, cu discuția și varianta cea mai blândă). În „Azi la grupă”, butoanele **🐸 Mișcă-te ca…** și
  **🗿 Statuile** pentru toată grupa (animalele de acasă, cu toba; muzica se oprește, toți îngheață; nimeni nu iese din joc),
  la orice grupă, cu sau fără programul pe an (Flavian: „Da”): până vine „Azi la grupă”, ele stau în banda **🤸 Pauză de
  mișcare**. La after-school, aceleași două jocuri în fila „🎲 După teme”, la **🤸 Pauză de mișcare**, pentru școlari (fără
  nivelurile grădiniței). Articolele `gradinita-jocul-grupei`, `gradinita-miscare-grupa` (nou) și `after-school-dupa-teme`.
- **🎪 Joacă mai bogat și ▶ drumul zilei variat** (M1 + M4, acasă 3–6 ani): puzzle-ul are 60 de poze (Muzeul: animale,
  dinozauri, invenții, satul, plante, roci; scene desenate cu sunet adevărat), umbrele 10 grupe, perechile 40 (fiecare cu
  sunetul ei), 🥁 Orchestra are **🎼 Cântece de urmat** (10 cântece ritmate, cântate de copil în ritmul lui, cu bulinele
  instrumentelor), iar misiunile prin casă sunt 60 (toate cu cuvinte deja înregistrate de Kooli, fără voce nouă).
  ▶ Drumul zilei are 6 trasee de câte 4 pași care se rotesc după zi (la fel pentru frați și pe orice dispozitiv), fiecare cu
  o poveste, un joc din 🎪 și o construcție din 🧱; cu copilul legat de grădiniță, drumul ia jocurile temei săptămânii.
  La final, ➡️ **Mai departe** duce la pasul următor; în setări, „Drumul de azi”. Articolele `familie-mici-drum` (nou),
  `familie-mici-joaca`, `familie-mici-atelier`, `familie-mici-gradinita`, `familie-mici`.
- **🏗️ Lumea Cuburilor: premii mai mari pe insulele grele** (F2, hotărârea lui Flavian, 29.12.2026: „Da, mărim”): cuburile
  primite cresc spre ultimele provocări ale fiecărei insule (până la 20–30) și pe insulele de clasa a III-a – a IV-a. Cine face
  o insulă în ordine primește la timp cuburile anume de care are nevoie mai departe (lână colorată, trunchiuri, lămpi, flori,
  uși), fără Mină; iarba, pământul, piatra, nisipul, apa și pătrățelele „orice cub” vin de pe insulă. Bănuții au rămas aceiași;
  copiii noi încep și cu 4 cuburi albastre. Un test simulează fiecare insulă în ordine (articolul `familie-lume-cuburi`).
- **🏆 Liga săptămânii a fost scoasă** (hotărârea lui Flavian, 29.12.2026: „Perfect”): nu mai există clasamentul pe XP, locurile,
  urcarea / coborârea, insignele de loc și comutatorul din ⚙️ Setări. Ecranul copilului (butonul 👫) are **🏅 Recordul meu**:
  recordul lui, ținta comună cu prietenii și **👋 Prietenii care au jucat săptămâna asta** (doar numele, în ordine alfabetică,
  fără cifre); lista prietenilor nu mai arată lecțiile săptămânii. Tabelele vechi rămân în baza de date, nefolosite
  (articolele `familie-prieteni`, `familie-setari-joc`).
- **📋 Test de unitate din pachetele de sezon** (Ș4, hotărârea lui Flavian, 29.12.2026): la **📋 Teste de unitate**, materia
  „Tradiții românești” are unitatea „🗓️ Pachete de sezon”; la testul nou sunt bifate pachetele a căror perioadă a început în
  anul școlar de acum. Testele celorlalte materii nu se schimbă (articolele `clasa-pachete-sezon`, `elevi-test-unitate`).

### v138 (publicată pe 29.12.2026)
- **🚶 Tura de azi** la after-school: rundele zilei pe școală și oră, cine merge, bifele pe stradă „✓ L-am luat” / „nu era
  la școală” (cu telefoanele familiei), ⏰ când trece ora, „✓ Au sosit toți la centru”, rânduri mari pentru telefon și
  tipărire; **🗓️ Școlile și orele** pentru fiecare copil (articolele `after-school-tura`, `after-school-orele-scoli`).
- **📒 Temele de la învățătoare** la after-school: familia leagă singură pagina de școală (cu acordul ei), iar în fila
  „📚 Temele” apar titlul, lecțiile și termenul ca sugestie (articolele `after-school-teme-invatatoare`, `after-school-legatura-scoala`).
- **📈 Raportul lunii** la after-school: ciorna din datele lunii (fără AI, fără note), „📤 Trimite” / „📤 Trimite tuturor”,
  familia „✓ Am citit” (articolul `after-school-raport-lunar`; pagina părintelui: `after-school-pagina-parinte`).
- **🔔 Notificările familiilor** (grădinița, after-school-ul și școala, pe pagina părinților cu linkul copilului): cardul
  „🔔 Notificări” cu ce e nou (copilul a ajuns, a plecat și cu cine, raportul zilei e gata, anunț nou, răspuns la o cerere,
  mesaj de la învățător, suma de plată a lunii și plata primită), clopoțelul cu câte sunt necitite, **✓ Marchează citite**,
  **⚙️ Ce notificări primiți** și **🔔 Primiți notificări pe telefon** (pe mai multe telefoane, cu **🔕 Opriți pe acest
  telefon**; doar când platforma are cheile pentru telefon). „A ajuns” o dată pe zi, cel mult 20 pe zi pe telefon, nimic
  despre alți copii; se șterg după 90 de zile. Articolele `gradinita-notificari-parinte`, `after-school-notificari-parinte`,
  `familie-notificari-link` și notele pentru personal (sosirea, prezența, anunțurile, cererile, raportul, închiderea lunii).
- **🔒 Nu aveți acces la această pagină** (școala): o pagină a școlii deschisă după adresă de un rol fără drept (de exemplu un
  profesor la „Profesori și personal”) spune asta, cu butonul **⬅ Înapoi la pagina mea**, în loc de o pagină goală;
  la fel paginile clasei altui învățător (și „💬 Legătura cu părinții”, „📝 Raportul zilei”, „📅 Planificarea”, care arătau
  doar un rând de eroare).
- **🌼 Poienița lui Kooli și 📒 Albumul cu descoperiri (Acasă 3–6 ani)**: butonul 🌼 de lângă Kooli deschide o poieniță
  care se umple încet: după o activitate terminată (poveste ascultată, joc dus la capăt, pictură, animalele din Muzeu),
  la prima și la a treia din zi apare ceva nou (flori, copacul în 3 etape, iazul cu rața și puii, casa lui Kooli în 3 etape,
  animale, cerul, lucrurile anotimpului), ca o surpriză; la unele copilul alege locul („Unde?” și 3 cercuri ✨). Atingi un
  lucru: se mișcă, Kooli îi spune numele (doar cuvinte înregistrate) și se aude sunetul lui; florile și animalele se mută cu
  degetul. Nimic nu se ofilește și nu dispare, fără serii de zile; anotimpul urmează calendarul. 📒 Albumul are pagini pe
  grupe, cu „A apărut când…” pentru părinte (articolul nou `familie-mici-poienita`).
- **🧲 Fișa de frigider (Acasă 3–6 ani, pentru părinte)**: în setările celor mici, **🧲 Deschideți fișa**: din fiecare vineri,
  săptămâna copilului pe scurt (zilele, poveștile, jocurile, picturile, ce a apărut în poieniță), 3 întrebări de pus la masă
  și **🖨️ Tipăriți fișa**: două pagini A4 (fișa copilului: încercuiește, numără și colorează, unește perechile, după vârstă;
  pagina pentru frigider). Tema: cea din 📚 Împreună sau din calendarul anului școlar (articolul nou `familie-mici-frigider`).
- **✍️ Acordurile părinților (grădinița și after-school-ul)**: directorul face lista din modelele propuse (fotografii în
  albumul grupei, pe pagina publică, ieșirile, informarea despre rapoarte, crema de soare; la after-school și drumul de la
  școală; textele: model propus, de verificat cu un jurist) sau scrie un acord; părintele răspunde „Da” sau „Nu” cu numele
  ca semnătură și își poate schimba răspunsul oricând (istoricul rămâne). Textul schimbat cere din nou răspunsul; fără
  răspuns = „Nu”. Fila grupei „✍️ Acordurile”: fiecare copil, istoricul și lista de tipărit pentru un acord (articolele
  `gradinita-acorduri`, `gradinita-acorduri-grupa`, `gradinita-acorduri-parinte`, `after-school-acorduri`, `after-school-acorduri-parinte`).
- **💶 Stimulentul educațional și „Masă sănătoasă” (grădinița de stat)**: tabelul lunii pe grupă, din prezența notată
  (prezent, absent pentru boală, cu alt motiv, fără motiv, coloana de completat pentru absențele motivate), bifele puse de
  director, porțiile pe zi; de tipărit și pentru Excel. Tabel de lucru, nu documentul oficial (articolul `gradinita-stimulent`).
- **🚀 Trusa de pornire (grădinița)**: opt pași bifați singuri din datele reale, datele grădiniței și scrisoarea pentru
  părinți, de tipărit (articolul `gradinita-pornire`).
- **🗺️ Expediția grupei** (after-school, fila **🗺️ Expediția**) și **🧭 Expediția clasei** (școala, în meniul „Clasa mea”):
  o călătorie pe hartă a întregii grupe sau clase, pe tot anul școlar: „Expediția prin România” (36 de opriri) sau
  „În jurul lumii” (29 de opriri). Pașii vin din ce se face deja în aplicație (after-school: prezența, temele terminate de
  cel puțin jumătate din grupă, o rundă din „🎲 După teme”; școala: un joc pe tablă, o lecție predată, o zi în care
  jumătate din clasă a lucrat, testul săptămânii), cel mult 3 pe zi, plus cel mult 2 pași pe zi adăugați de mână, cu motiv
  și fără numele copiilor. La fiecare 12 pași, o oprire nouă: sărbătoarea pe ecranul mare, cu o informație adevărată despre
  loc și provocarea opririi (cântec, joc de mișcare, 5 minute de vorbă, desen). Fără clasament și fără nume de copii.
  Familiile văd un singur rând: „Grupa/Clasa a ajuns la …” (articolele `after-school-expeditie`, `clasa-expeditie`, `clasa-expeditie-pasi`).
- **🧱 Atelierul de construit** (Acasă 3–6 ani, căsuța nouă 🧱 Construim): piese mari (cubul, dreptunghiul, triunghiul,
  arcul, cilindrul, acoperișul, roata) trase din tavă, cu fizică blândă (se așază, se răstoarnă moale, alunecă de pe vârfuri,
  nimic nu se strică); „Fă ca mine” cu 10 modele (3–4 piese la 3 ani, până la 9 la 6 ani), confetti și laudă înregistrată;
  construcțiile păstrate ca date, în galerie (articolul `familie-mici-atelier`).
- **🌉 „Azi la grădiniță”** (Acasă 3–6 ani, cu `ACASA_MICI` pornit): părintele leagă copilul mic de grupa lui (linkul paginii
  de la grădiniță + acordul); pe ecranul copilului apare tema de azi a grupei, jocul zilei și 1–2 jocuri pe aceeași temă.
  De la grădiniță vin doar tema săptămânii și ziua. Pagina părinților de la grădiniță are invitația „🌉 Azi la grădiniță, și
  acasă” (articolele `familie-mici-gradinita`, `gradinita-pagina-parinte`, `gradinita-anul-grupei`).
- **🎲 Jocurile clasei** (acasă): toate cele 19 jocuri de la școală, într-un singur loc pe ecranul copilului, cu modurile
  fiecăruia (singur, cu Kooli, cu familia, cu un prieten) și cu explicația celor care se deschid mai târziu; pentru părinte,
  **🎲 Jocurile acasă** în Zona părintelui (articolul `familie-jocurile-clasei`).
- **🎓 Școala jocurilor**: Kooli îi învață pe copii jocuri clasice, ca la șah: „📜 Cum se joacă?”, joc cu Kooli pe 3
  niveluri, joc cu familia, insignă. Primul joc: **dominoul** (piese până la 4–4 cu număratul punctelor pentru cei mici,
  setul întreg cu adunarea punctelor pentru școlari). Al doilea: **🔢 Sudoku**, pe 4 niveluri care se deschid pe rând
  (4 × 4 cu numerele colorate, 6 × 6, 9 × 9 ușor, 9 × 9 de maestru), cu lecțiile „Cum se joacă?” în 11 pași (linia, coloana,
  căsuța mare, primul Sudoku completat împreună), „💡 Ajutor” (Kooli spune ce numere sunt pe linie, pe coloană și în căsuța
  mare; la grilele mici, singur), greșelile arătate blând, fără ceas, Sudoku-ul început păstrat, insigna 🎓/🥈/🥇 și
  abțibildurile lui. Al treilea: **🧩 Integrame** (cuvinte încrucișate pentru copii, din băncile de cuvinte pe clase și
  materii, 2.051 de cuvinte): lecțiile „Cum se joacă?” în 11 pași (➡️/⬇️, ghicitoarea, litera comună, literele cu semn,
  prima integramă completată împreună); copilul alege clasa (implicit a lui ⭐), materia (sau „🎲 Din toate materiile”) și
  unul din cele **50 de niveluri** ale fiecărei clase și materii, deschise pe rând, tot mai mari (3–6 cuvinte la nivelul 1,
  5–10 la nivelul 50). La grădiniță ghicitoarea e un desen, cuvintele sunt scurte și prima literă e dată; la clasa
  pregătitoare, desenul lângă ghicitoare și prima literă dată. Tastatură mare cu Ă Â Î Ș Ț, literele greșite portocalii cu
  un sfat blând al lui Kooli, „💡 Ajutor” (o literă, câte unul pe cuvânt), fără ceas și fără clasamente, integrama începută
  păstrată, insigna 🎓/🥈 (10 rezolvate)/🥇 (nivelul 50), bănuți după clasă (+1 fără greșeli), rezolvarea verificată pe
  server, 6 abțibilduri. Apoi șase **jocuri de masă în doi**, pe același ecran (`scoala-tabla.js`): **⚪ Moara** (24 de
  puncte, câte 9 piese, morile ocrotite, săritura cu 3 piese), **🌰 Mancala** (3 gropi × 3 semințe cu număratul semințelor la
  grădiniță, 6 × 4 la școală, încă o mutare și semințele luate), **✏️ Pătrățelele** (3 × 3 / 4 × 4 / 5 × 5), **🔴 Damele**
  (8 × 8, regulile pentru copii: piesa merge și sare doar înainte, săritura obligatorie și în lanț, dama câte o căsuță în toate
  diagonalele), **⚫ Cinci la rând** (7 × 7 la grădiniță, 9 × 9 la școală) și **🃏 Perechi** (6 / 8 / 10 perechi de cărți cu
  desene). La fiecare: „📜 Cum se joacă?” în 9–11 pași cu sarcini pe tablă, joc cu Kooli pe 3 niveluri (🧸 aproape la
  întâmplare, 🎒 atent, 🧠 se gândește înainte; Kooli joacă pe telefon), „💡 Ajutor” la primele două niveluri, joc cu familia
  pe același telefon (Kooli arbitru, partenerul ales: Mama, Tata, Bunica…), copilul începe mereu, insigna 🎓/🥈/🥇, bănuții
  doar cu Kooli (1/2/3 după nivel), partida rejucată pe server din mutări (rezultatul nu poate fi trimis „de mână”), câte 5
  abțibilduri. Fără ceas și fără clasamente (articolul `familie-scoala-jocuri`).
- **🧩 Codez cu Kooli** (acasă, 6–10 ani; la cei mici, căsuța „🚗 Codăm”, de la 5 ani): codare prin blocuri, de la grădiniță
  la clasa a IV-a, câte 6 capitole și cel puțin 50 de exerciții pe clasă (312). Copilul pune blocuri și vede ce se întâmplă:
  mașinuța merge la garaj, roboțelul dansează, creionul desenează. Lecție la fiecare capitol (Kooli arată blocul nou pe
  hartă), săgeți-imagine la grădiniță, „Înainte/Rotește-te” și „Repetă” din clasa I, „Repetă până la țintă” în a II-a,
  „Dacă/Dacă … altfel” în a III-a, „⭐ Blocul meu” (funcție) în a IV-a; greșeli de reparat, un program pe două hărți, 1–3
  stele (cel mai scurt program), „💡 Ajutor” bloc cu bloc, „⏹ Oprește”, 🎨 Atelierul liber. Serverul verifică programul;
  un bănuț pe exercițiu nou, cel mult 10 pe zi (articolul `familie-codare`).
- **🌈 Patru culori** în „🃏 Cărțile lui Kooli”: joc de cărți cu culori și numere (pachetul „Pentru cei mici”, 0–5, și
  „Pentru școlari”, cu Stai o tură, Schimbă sensul, Ia două, Schimbă culoarea, Ia patru), cu „📣 Ultima carte!” și
  număratul punctelor la final (articolul `familie-cartile`).
- **🏗️ Lumea Cuburilor**: 11 provocări de construit cu planul transparent pe insulă (turn, căsuță, steag, pod, fluture
  în oglindă…), animăluțe care se plimbă, ziua și noaptea, comoara zilei, uneltele Înapoi, Linie, Vopsește și Poză,
  cuburi noi (trambulină, ușă, flori) (articolul `familie-lume-cuburi`).
- **🏙️ Orașul mai mare**: Drumul mare în jurul fiecărui cartier, cu poduri, tunel, rampe, tren cu barieră, Târgul,
  Cariera și Cabana de la munte; misiuni (coletul, pasagerul, cursa, parcarea, săriturile, piesele de puzzle, trenul),
  harta mică, claxonul, noaptea; vehicule noi: tractorul și mașina de curse (articolul `familie-oras`).
- **🚪 Sosirea, plecarea și „cine îl ia” la grădiniță** (de stat și privată; analiza pieței, propunerea 4): aceeași filă ca
  la after-school, **🚪 Sosire și plecare**. **✓ A sosit** notează ora și trece copilul prezent (prezența se notează o
  singură dată); la **🚪 Pleacă** educatoarea alege cine a venit din lista 👥 a copilului; dacă persoana nu e pe listă și
  nici familia n-a anunțat-o azi („🚸 Cine îl ia azi”), apare o atenționare, fără să oprească plecarea. Nou și pentru
  after-school: familia adaugă persoane pe listă de pe pagina ei (**+ Adaugă o persoană**: numele, cine este, telefonul
  opțional) și le scoate doar pe cele adăugate de ea (personalul le vede cu „✍️ de la familie”); pe cele trecute de
  centru le scoate doar centrul. Fără CNP, dată de naștere sau serie de buletin. Grădinița demo are lista la fiecare copil
  (articolele `gradinita-sosire-plecare`, `gradinita-pagina-parinte`, `after-school-sosire-plecare`).
- **🎲 Jocul grupei v2 (grădinița)**: în fiecare zi a celor 36 de săptămâni, pe lângă întrebări, trei jocuri noi pe tema
  zilei: **🧩 Ordonează povestea** (3 cartonașe la grupa mică, 4 la mijlocie și mare, atinse în ordine sau trase în căsuțe,
  apoi povestea spusă de la 1), **🧺 Sortează** (2 coșuri, 3 la grupa mare; imaginea se atinge și apoi coșul, sau se trage)
  și **🔁 Continuă modelul** (AB la mică, AAB/ABB la mijlocie, ABC la mare); runda **🃏 Memorie** cu 6 perechi pe
  săptămână (6 / 8 / 12 cărți după grupă, echipele întorc pe rând). Educatoarea alege **Scurt (8)** sau „Lung” (toate
  jocurile zilei). 180 de povești, 180 de sortări, 180 de modele și 36 de jocuri de memorie, originale (articolul
  `gradinita-jocul-grupei`).
- **🗺️ Harta anului grupei (grădinița)**: din „🗓️ Anul grupei” și din „Azi la grupă”, pe videoproiector: cele 36 de
  săptămâni ca un drum cu 36 de opriri, cu imaginea temei; săptămânile bifate „✓ Am terminat” se aprind în culoarea temei
  anuale, mascota grupei (aleasă de educatoare) stă pe săptămâna de acum, iar o săptămână nou aprinsă e sărbătorită;
  insigna „🏅 Am terminat tema!” pentru fiecare dintre cele 6 teme anuale. Doar de privit, fără puncte. Grupele demo au
  13–15 săptămâni aprinse (articolul `gradinita-harta-anului`).
- **☀️ Dimineața grupei (grădinița)**: întâlnirea de dimineață pe videoproiector, din „Azi la grupă”: ce zi e azi (cu ieri
  și mâine), data, luna și anotimpul, vremea aleasă de copii prin atingere (☀️ ⛅ 🌧️ ❄️ 💨, fără internet), „Câți suntem
  azi?” (atâtea 🙂 câți copii sunt prezenți azi în 📋 Prezența, de atins și numărat împreună; fără nume sau fotografii),
  emoția grupei (copiii arată o față, educatoarea atinge; nu se salvează nimic) și ideea zilei, cu **🖥️ Arată copiilor**
  și **🎲 Jocul grupei** (articolul `gradinita-dimineata`).
- **💳 Încasările (after-school)**: pagina nouă din meniu (administrator, recepție, contabilitate), pe același calcul ca
  situația lunară a grădiniței private. Abonamentul lunar pe programul copilului (complet / scurt / doar teme), masa pe zile
  (cu reportul zilelor de absență, după regulă), **🎨 Opționalele** (cluburi cu preț pe lună, alese la fiecare copil cu ✏️),
  reducerea pentru frați (procent din abonament) și reducerea în procente. **🔒 Închide luna** trimite suma familiilor
  („💰 Cât aveți de plată”, cu abonamentul, opționalele, contul pentru plată și textul de la detaliile plății).
  **🧾 Pentru facturare (SmartBill, Oblio)** descarcă un CSV cu un rând pe fiecare poziție de factură (Luna, Client, Copilul,
  Grupa, Produs, Cantitate, UM, Pret unitar, Valoare, Moneda, Referinta), de importat în programul de facturare. Fără plată
  online și fără e-Factura: e un tabel de lucru (articolul `after-school-incasari`).
- **📚 Opționalele și 💵 plățile primite (after-school și grădinița privată; plățile și la grădinița de stat)** (cerut de
  Flavian): la plata lunii, **📚 Opționalele** au acum descrierea (cel mult 300 de caractere, o văd părinții), orarul
  („Marți și joi, 16:00–16:45”), cine le ține și pentru ce vârstă sau clase; **✏️ Schimbă**, **Scoate** și **👥 Copiii
  înscriși** (lista copiilor fiecărui opțional, de tipărit). Le are și grădinița privată, la „💰 Situația lunară de plată”,
  unde fiecare copil primește cu ✏️ programul lui („Ca grupa” sau normal / prelungit / săptămânal) și opționalele; grădinița
  de stat nu are opționale. În locul bifei „Plătit”, **💵 Plățile** la fiecare copil dintr-o lună închisă: una sau mai multe
  plăți (suma, ziua, numerar / card / transfer bancar, numărul chitanței sau al facturii, o notă internă), cu **💾 Trece
  plata** și ștergerea cu 🗑️ (rămâne în jurnal). Rândul arată „De plată”, „Plătit” (neplătit / parțial / plătit) și „Rest”
  (sau „plătit în plus”), sus totalurile lunii (de încasat, încasat, rest); **⬇️ Pentru Excel** pune și plățile. Bifele vechi
  „Plătit” devin o plată cu toată suma, „Fără detalii”. Luna închisă păstrează fiecare opțional cu prețul de atunci. Părinții
  văd la „💰 Cât aveți de plată” din ce se compune suma (taxa sau abonamentul, masa, fiecare opțional, reducerile), plățile
  primite, restul și contul, iar la „📚 Opționalele” opționalele copilului (descrierea, orarul, prețul) și, strânse,
  celelalte, doar ca informație (articolele `after-school-optionale`, `after-school-plati`, `gradinita-optionale`,
  `gradinita-plati`). Demo-ul after-school-ului are 4 opționale și luna trecută închisă, cu plăți plătite, parțiale și neplătite.
- **🔐 Codul de predare (after-school)**: fiecare persoană de pe lista celor care pot veni după copil primește un cod de
  4 cifre, pe care îl vede doar familia (pe pagina ei, cu **🔄 Cod nou**); părintele poate face și un cod de o zi
  (**+ Fă un cod de o zi**) pentru cineva care vine o singură dată. La **🚪 Pleacă**, animatorul tastează codul: dacă se
  potrivește, apare numele persoanei; dacă nu, atenționare (nu blocare), iar încercarea se notează în jurnal. După 5 coduri
  greșite pe zi la un copil, verificarea se oprește până a doua zi. Personalul nu vede codurile (articolele
  `after-school-cod-predare` și `after-school-coduri-parinte`).
- **🎪 Joacă (Acasă 3–6 ani)**: o căsuță nouă pe ecranul copilului, cu 7 jocuri originale, fără citit: 🧩 **Puzzle-ul care
  sună** (4, 6 sau 9 piese după vârstă; poze din Muzeu, scene cu animale sau picturile copilului; la final animalul își face
  sunetul), 🌑 **Umbra cui e?** (2–4 desene de ales), 🃏 **Perechi cu sunet** (4–12 cărți; poză + poză sau poză + sunet),
  🥁 **Orchestra** (7 instrumente și „ecoul”: un ritm de 2–4 bătăi de repetat), 🐸 Mișcă-te ca… și 🗿 **Statuile** (jocuri
  de mișcare, cu 🖥️ „pe proiector” pentru grupă) și 🔍 **Misiuni prin casă** (copilul caută ceva roșu, ceva rotund, 3 linguri;
  timpul petrecut prin casă nu intră în minutele zilei). Fără cronometru, fără sunet de greșeală, fără bănuți; Kooli spune doar
  cuvinte deja înregistrate (articolul nou `familie-mici-joaca`, manualul de acasă).
- **🎲 Jocul grupei (grădinița)**: pe videoproiector sau pe display, educatoarea joacă cu toată grupa sau cu două
  echipe (🐻 Ursuleții și 🐰 Iepurașii) 8 întrebări pe zi, pentru fiecare zi a celor 36 de săptămâni, pe subiectul
  „Ideii zilei”: recunoaștere cu imagini mari, „adevărat sau nu” cu 👍/👎, o întrebare mai grea pentru grupa mare,
  una de numărat și o pauză de mișcare. Copiii ating imaginea sau răspund din bancă (**✓ Au răspuns bine**); stelele
  se adună pe echipă, iar la final se aplaudă amândouă. Butonul **🎲 Jocul grupei** e în „Azi la grupă”, în programul
  săptămânii și în „Anul grupei”, iar în „Arată copiilor” e **🎲 Jocul zilei** (articolul `gradinita-jocul-grupei`).
- **💡 Idei de activități (grădinița)**: fiecare activitate arată cele 1–3 **domenii de dezvoltare** din curriculum (A–E) și
  se poate filtra după ele; „🧭 Tot anul dintr-o privire” are și tabelul A–E. Banca are 66 de activități noi: câte una pe
  fiecare centru (joc de rol, bibliotecă, știință, arte, construcții, nisip și apă) și câte 5 de dezvoltare personală
  (rutine și tranziții) pe fiecare temă anuală: 174 în bancă, 534 cu programul pe tot anul (articolul `gradinita-idei`).
- Grădinița privată: și serverul refuză contabilitatea bugetară (ALOP, CFP, CAB, OPME, Forexebug, EduSAL, plata cu ora,
  rapoartele), nu doar meniul; biroul ei are doar pontajul.
- **Pontajul grădiniței-structură la școala coordonatoare**: educatoarele unei grădinițe legate de școală își trec orele din
  **⏱️ Pontajul meu** direct în pontajul școlii; directorul, secretariatul și contabilitatea școlii le văd cu numele grădiniței
  (și în fișierul descărcat), iar directorul școlii le semnează (articolul `gradinita-biroul`).
- **💡 Idei după teme** (after-school): 120 de activități originale, fără ecran, pentru grupa amestecată de la CP la clasa a IV-a,
  pe 6 domenii (citim și povestim, numere și logică, experimente și natură, atelier de creație, mișcare și jocurile copilăriei,
  împreună: emoții și prietenie). Fiecare are pașii, cum joacă împreună cei mici și cei mari, varianta mai ușoară și mai grea și
  „5 minute acasă”. Filtre: domeniul, clasa, afară sau în sală, cât durează, fără materiale. Din fila **🎲 După teme**, butonul
  **💡 Mai multe idei după teme** (articolul `after-school-idei`).
- **📅 Programul pe tot anul**: 36 de săptămâni gata pregătite (era 13), câte 6 pe fiecare temă anuală, cu 360 de activități
  (câte 2 pe fiecare domeniu experiențial în fiecare săptămână). Teme noi: La grădiniță, Emoțiile mele, Bunătatea, Casa mea,
  Mâncăm sănătos, Hainele mele, Cresc și învăț, Cum e vremea?, Pregătim o petrecere, Cărți și povești, Sunete și muzică,
  Culori și pictură, Ziua/săptămâna/anotimpurile, Construim împreună, Teatru și dans, Micii exploratori, Pe stradă, Oameni
  care muncesc, Ocrotim natura, Animale din țări îndepărtate, Sportul și sănătatea, Ce vreau să fiu, Mergem la școală.
  „🗓️ Anul grupei” propune ordinea pe anul școlar (septembrie: adaptarea, iunie: școala); „☀️ Ideea zilei” acasă are tot
  anul (180 de zile), la fel „🖥️ Arată copiilor”.
- **🧸 Rămâneți în grădiniță și pe paginile biroului** (verificat de un agent pe toate rolurile, 28.12): administratorul
  platformei, deschizând biroul din grădinița demo, ajunge la biroul școlii coordonatoare cu meniul grădiniței; sigla,
  „← Înapoi” și „Manualul grădiniței” duc înapoi în portal; „Contul meu” (nou în meniul portalului) păstrează meniul
  grădiniței; prima pagină a școlii (/) arată din nou meniul școlii. La grădinița privată, meniul de pe pagina pontajului
  arată doar pontajul. Ghidul școlii nu mai apare peste biroul grădiniței.
- **Școala demo** se poate face și când există deja grădinița sau after-school-ul demo; reîncărcarea școlii demo nu le mai
  șterge, iar grădinița demo rămâne structura școlii demo.
- **🧸 Portalul grădiniței, verificat buton cu buton** (agent, 28.12; telefon 390 px și tabletă/proiector 1280 px; director,
  secretariat, contabilitate, educatoare, educatoare fără grupă, pagina părintelui). Ce s-a îndreptat: pe telefon, meniul deschis cu „☰ Meniu” se închide și atingând partea întunecată sau cu Esc (înainte se închidea doar alegând o pagină, iar atingerea apăsa butonul de dedesubt); fila deschisă
  a grupei (de exemplu „🌙 Raportul de seară”) se vede mereu, nu mai rămâne ascunsă în dreapta; pe telefon și tabletă butoanele
  mici, filtrele, „← Prima pagină” și „Șterge” au cel puțin 44 px, ca să se atingă ușor cu degetul; mai puțin spațiu gol între
  paragrafele cardurilor (pagina părintelui e mai scurtă). **💾 Salvează meniul** spune acum „✓ Meniul e salvat”; **📋 Copiază din
  săptămâna trecută** spune câte mese a copiat (sau că nu e nimic de copiat); după salvarea unei grupe apare „✓ Am salvat grupa”;
  **📤 Trimite toate rapoartele gata** arată câte rapoarte au plecat (mesajul se pierdea). **🔄 Refă datele demo** de pe prima
  pagină cere confirmare, ca bara demo. „🖥️ Arată copiilor azi” și „🎲 Jocul grupei” pornesc pe ziua de azi la grădiniță (ora
  României), ca „☀️ Dimineața grupei”. Săptămâna dinainte și cea de după, jos în programul săptămânii, sunt butoane (nu mai sunt
  roșii, ca „Șterge”). Pe pagina părintelui, după **📤 Trimite** apare „✓ Am trimis…” (înainte formularul doar dispărea). Data din raportul de seară și din porții începe cu literă mare. Fișierul „⬇️ Pentru Excel” de la „📅 Pe lună”
  păstrează literele numelui grupei (fără diacritice: „Albinutele”, nu „Albinu-ele”). În fila Copiii, „fără alergii trecute” în
  loc de o liniuță. Butoanele fără text (◀ ▶ ✏️ ↩︎ 🗑️) au nume pentru cititorul de ecran. Erorile de rețea la „♻️ Link nou”,
  „A plecat din grădiniță”, „Șterge” (anunț, grupă) apar pe ecran, nu se pierd. „🗓️ Anul grupei” se încarcă la nevoie
  (`an-grupa.js`): pornirea portalului are cu 8 KB mai puțin cod.
- **📓 Jurnalul de observații** (grădinița, fila grupei): educatoarea notează de pe telefon, în câteva secunde, ce a
  văzut la unul sau mai mulți copii, cu domeniile A–E, data și, opțional, activitatea din săptămâna grupei; lista pe grupă
  și pe copil, filtru pe domeniu, **🕳️ Golurile** (câte observații are fiecare copil la fiecare domeniu, fără clasament).
  Le văd doar educatoarele grupei și directorul (articolul `gradinita-observatii`).
- **📋 Fișa de apreciere** (A / D / Ns, în 3 momente): observațiile copilului stau lângă indicatorii domeniului, educatoarea
  alege fiecare nivel; progresul copilului față de el însuși; „discutat cu familia”; tipărire pe copil și pentru toată grupa.
  Indicatorii sunt o structură propusă, de verificat cu o educatoare (articolul `gradinita-fisa-apreciere`).
- **📝 Ciorna Raportului descriptiv** (grupa mare): propoziții fixe, fără AI, din fișă și din observațiile alese; textul se
  schimbă și se salvează; marcată „Ciornă, nu este documentul oficial”; tipărire (articolul `gradinita-raport-descriptiv`).
  În grădinița demo: observații, fișa inițială la grupa mare și o ciornă.
- **📝 Înscrieri online și lista de așteptare (after-school și grădinița privată; analiza pieței A6)**: pagina nouă
  **📝 Înscrieri** din meniu (directorul / administratorul și secretariatul / recepția). **▶️ Pornește înscrierile** dă un link
  public (**📋 Copiază linkul**) și **🖨️ Afișul cu codul QR** (desenat pe server, fără servicii din afară). Formularul arată
  numele centrului, descrierea, programele cu prețurile (din plata lunii) și opționalele, doar ca informație, și cere strictul
  necesar: prenumele și numele copilului, vârsta și grupa dorită (grădinița) sau clasa și școala (after-school), programul,
  luna de început, părintele, telefonul și/sau emailul, un mesaj și acordul de a fi contactat (fără CNP, dată de naștere sau
  adresă). Împotriva roboților: câmp ascuns, cel puțin 4 secunde de completare, cel mult 5 cereri pe oră de pe o rețea.
  Familia primește codul cererii și vede cu el doar starea și mesajul centrului (**🔎 Vezi starea cererii**). Cererile au
  starea nouă → **💬 Contactată** → **✓ Acceptă** (copilul intră în grupa aleasă, fără cont pentru familie) / **⏳ Pe lista de
  așteptare** / **✕ Respinge** / **↩︎ Retrasă de familie**, notițe interne și mesajul pentru familie; filtre după stare,
  program (și grupa dorită) și luna de început. Lista de așteptare e în ordinea cererilor; directorul o schimbă cu ▲ ▼ și
  motivul, trecut în **🕓 Istoricul cererii**. **🪑 Locurile** pe grupă și pe program arată locurile libere (o grupă plină nu
  mai primește copii). Cererile acceptate, respinse sau retrase se șterg singure după 6 luni. Nu există la grădinița de
  stat (acolo înscrierea e prin SIIIR). After-school-ul demo are înscrierile pornite, 6 cereri și lista de așteptare
  (articolele `after-school-inscrieri`, `after-school-inscriere-familie`, `gradinita-inscrieri`, `gradinita-inscriere-familie`).
- **🧪 Testarea generală v138 a after-school-ului** (toate rolurile, pagina familiei, formularul de înscriere). Reparate:
  ora cererilor de la familii (fila „✉️ Cereri”) și ziua anunțurilor și a cererilor de înscriere se arată acum în ora
  României (înainte, ora UTC: cu 2 ore mai devreme); vederile de tipărit (afișul cu codul QR, „👥 Copiii înscriși” la un
  opțional, biletele, tabelul acordurilor, trusa de pornire) se deschid de sus, cu **← Înapoi** și **🖨️ Tipărește** la vedere;
  pe pagina familiei, **✓ Da, leagă** (🏫 legătura cu școala) se poate apăsa din nou după ce bifați acordul (rămânea blocat)
  și arată o singură eroare; butoanele barei demo nu mai rămân blocate după o eroare; „lecții și jocuri pentru clasa sa”.
- **🧪 Testarea generală v138 – grădinița** (de stat și privată, toate rolurile, pagina părintelui): pe paginile biroului
  și la „👤 Contul meu”, deschise din grădiniță, meniul grădiniței are acum și **🚀 Trusa de pornire**, **✍️ Acordurile
  părinților**, **📝 Înscrieri** (privata) și **💶 Stimulentul și „Masă sănătoasă”** (de stat), ca în portal; educatoarele
  grădiniței-structură văd la „Contul meu” doar pontajul de la școala coordonatoare (nu și „Plata cu ora” a grădiniței).
  Ora și ziua cererilor părinților, a anunțurilor și a cererilor de înscriere sunt cele ale României (înainte, ora UTC:
  o cerere de la 7:30 apărea la 5:30). La importul din Excel: „Am găsit un CNP” (nu „1 CNP-uri”). În programul săptămânii,
  lângă „🎲 Jocul grupei”: „întrebări, ordonează, sortează, continuă modelul” (nu „8 întrebări”).

### v137 (publicată pe 28.12.2026)
- **🧸 Portalul grădiniței arată ca platforma școlii** (cerut de Flavian pe 28.12: „același UI UX și într-o parte și în
  alta”). Meniul e în stânga, cu sigla, numele grădiniței, paginile (prima pagină, grupele, meniul săptămânii, programul
  pe 13 săptămâni, ideile, grupele și educatoarele, personalul, porțiile, hrana) și grupurile **🗂️ Biroul grădiniței** și
  **💼 Contabilitate**, care se deschid în jos; jos contul, manualul și ieșirea. Se strânge la iconițe cu **«**, iar pe
  telefon se deschide cu **☰ Meniu**. Rămâne tema mov a portalului; pe paginile biroului, meniul din stânga e același și
  tot mov. La after-school, același meniu. Manualul: articolele grădiniței și ale after-school-ului spun „în meniul din
  stânga” în loc de „pe prima pagină”.
- **🗓️ Anul grupei** (Flavian, 28.12: „să pot să trag de ele… să și pot bifa că am făcut… să se știe ce grupă ce face
  săptămâna asta”). Fila nouă a grupei: cele 36 de săptămâni ale anului școlar 2026–2027 (Ordinul 3.194/2026), în ordinea
  propusă de noi; educatoarea le trage cu degetul (⠿) sau le mută cu ↑ ↓, pune sau scoate teme, bifează ✓ săptămâna
  terminată și, în programul săptămânii, fiecare activitate făcută („Am făcut-o cu grupa”). „🧭 Tot anul dintr-o privire”:
  temele anuale × domeniile experiențiale, cu golurile marcate. Părinții văd pe pagina lor „🗓️ Săptămâna aceasta la
  grupă”, cu tema, cuvintele, mesajul și ideea de weekend, și ce săptămână să aleagă la „📚 Împreună” acasă. Manualul:
  articolul nou „Cum îmi fac planificarea anului pentru grupă…”.
- **🎬 Bara demo la grădinița demo și la after-school-ul demo** (Flavian, 28.12: „exact cum îmi aleg la școala demo ce
  învățător vreau să fiu”). Administratorul platformei vede jos bara 🎬: trece fără parolă în contul unei educatoare
  (animator), al directorului școlii coordonatoare (la grădinița-structură), deschide pagina părintelui unui copil din
  fiecare grupă, reîncarcă datele demo și iese din demo. Manualul: „Cum prezint grădinița demo…”.
- **🖥️ Arată copiilor**: ideea zilei pe tot ecranul (tablă, televizor, videoproiector), pas cu pas: întrebarea,
  explicația, o întrebare pentru copii, mișcarea și jocul cu imagini mari, jos, la îndemâna copiilor. Se pornește din
  grupă („▶ Săptămâna aceasta” → „🖥️ Arată copiilor azi”) sau din programul săptămânii, la fiecare zi. Manualul:
  „Cum le arăt copiilor ideea zilei…”.
- **👥 Echipa grupei** (Flavian, 28.12: „să-și facă echipa completă”). La **🧩 Grupele și educatoarele**, pe lângă
  educatoare (se pot bifa două sau mai multe), „Ajutorul grupei”: îngrijitoarea (personal didactic auxiliar în educația
  timpurie, Legea 198/2023), profesorul de sprijin sau alt ajutor, doar cu numele și rolul, fără cont. Părinții văd pe
  pagina lor „👥 Echipa grupei”; echipa apare și pe cardul grupei de pe prima pagină. Grădinița demo are îngrijitoare la
  fiecare grupă și un profesor de sprijin la grupa mijlocie.
- **Fiecare organizație își deschide portalul ei** (Flavian, 28.12). În panoul platformei, la o grădiniță butonul e
  **🧸 Deschide portalul grădiniței**, la un after-school **🎒 Deschide portalul after-school-ului**, la o școală
  **🏫 Deschide portalul școlii**. La o grădiniță-structură, **🗂️ Biroul școlii coordonatoare** se deschide cu meniul
  grădiniței (mov), nu cu meniul mare al școlii: omul rămâne la grădinița la care lucrează.

### v136 (publicată pe 28.12.2026)
- **📅 Material pentru 3 luni de pilot în grădiniță** (cerut de Flavian pe 27.12: „material pentru 3 luni, ca să o pot da
  3 luni la testare”). În portalul grădiniței, **📅 Programul pe 13 săptămâni**: pentru fiecare săptămână scopul, cuvintele
  noi, cele 4 centre, apoi zi de zi noutatea de la întâlnirea de dimineață, 2 activități (câte 2 pe fiecare domeniu pe
  săptămână, 130 în total), mișcarea și încheierea; mesajul săptămânii pleacă la părinți ca anunț, cu
  **📣 Trimite părinților grupei** (articolul `gradinita-saptamani`). Cele 130 de activități apar și în **💡 Idei de activități**.
- 🏠 Acasă 3–6 ani, la **📚 Împreună**: „Ideea zilei” are acum 13 săptămâni (65 de zile), cu aceleași subiecte în aceleași
  zile ca la grădiniță (noi: primăvara, plantele, gâzele, cum călătorim, ziua și noaptea), și 24 de povești noi (64 în total).
  Primăvara se deschide singură săptămâna „Primăvara”.

### v135 (publicată pe 27.12.2026)
- **📘 Trei manuale separate: școala, acasă, grădinița** (cerut de Flavian pe 27.12). Manualul școlii nu mai are capitolul
  „Aplicația pentru acasă (părinți)”: părinții au manualul lor în aplicația pentru acasă („📘 Ajutor”, „📘 Cum încep?”), iar
  grădinițele în portalul lor („❔ Cum fac?”). Kooli răspunde din manualul locului: la școală din cel al școlii, părintelui din
  cel de acasă. La școală, un articol nou spune unde găsesc părinții ajutorul (`elevi-ajutor-parinti`).
- 🏫 Analiză pentru grădinițe private, after-school-uri și biroul grădinițelor de stat (doar documente, nimic nou în aplicație).
- **🗂️ Biroul și contabilitatea pentru grădinițele de stat** (cerut de Flavian pe 27.12): pe prima pagină a portalului
  grădiniței, directorul, secretariatul și contabilitatea au **🗂️ Biroul și contabilitatea**. Se deschide „🗂️ Biroul grădiniței”,
  cu aceleași module ca la școală: pontajul, documentele biroului, registrul de intrări-ieșiri și „💼 Contabilitate” (plata cu
  ora, ALOP și CFP, bugetul și CAB, OPME, Forexebug, EduSAL, rapoartele). Panoul arată copiii, grupele și educatoarele. Meniul
  arată doar biroul și „🧸 Portalul grădiniței” (fără clase, jocuri sau elevi). Educatoarele au **⏱️ Pontajul meu** (pontajul și
  plata cu ora). Articol nou în manualul grădiniței: `gradinita-biroul`.
- **🏫 Grădinița-structură și școala coordonatoare**: directorul grădiniței are pe prima pagină „🏫 Școala coordonatoare”, cu un
  cod de legare (GR-XXXX-XXXX, merge o singură dată, „Fă alt cod”). Directorul școlii îl scrie în „🗂️ Biroul școlii” →
  „🧸 Grădinițele-structură” → „🔗 Leagă grădinița”. Apoi directorul, secretariatul și contabilitatea școlii intră în portalul
  grădiniței din contul lor, cu același rol (grupele, prezența, porțiile, hrana pe lună), fără conturi noi; profesorii școlii nu.
  În portal văd „🏫 Intrați din contul școlii coordonatoare” și „🗂️ Biroul școlii coordonatoare”. Legătura o desface oricare
  director; demo doar cu demo (grădinița demo e structura școlii demo). Articole noi: `gradinita-scoala-coordonatoare`
  (manualul grădiniței) și `birou-structuri-gradinita` (manualul biroului școlii).
- 🎒 În aplicația pentru familii, formularul „Codul primit de la after-school” (la „⭐ Planul dumneavoastră”) apare doar cât
  after-school-ul e pornit (pe live e oprit, deci familiile nu-l văd).
- „Ce e nou” în manualul școlii (NOUTATI v135): manualele separate și grădinițele-structură (deocamdată în școala demo).
  Restul (grădinița, after-school-ul, Acasă 3–6 ani) e oprit pe live din comutatoare și nu apare școlilor.
- **🎲 Jocul „după teme” (after-school)**: fila nouă a grupei. Echipe (2–4: 🦊 Vulpițele, 🦉 Bufnițele, 🐻 Ursuleții,
  🐝 Albinuțele), 15 minute pe tabletă; la fiecare rând animatorul atinge clasa copilului care răspunde, iar întrebarea e de clasa
  lui (din lecțiile animate, pe materiile temelor notate azi; altfel matematică și română; sau aleasă de animator). Răspunsul bun
  dă o ⭐ echipei. La final, un joc fără ecran pentru toată grupa (10 jocuri originale, fără materiale, cu varianta pentru cei
  mici). Nu se salvează nici scoruri, nici răspunsuri (din v138 doar câte runde a jucat grupa în ziua aceea, pentru raportul lunii). Articol nou: `after-school-dupa-teme` (manualul after-school).
- **🏡 Grădinița privată**: directorul are pe prima pagină „⚙️ Tipul grădiniței”, cu **Este grădiniță privată** / **Este
  grădiniță de stat**. La privată: „💰 Hrana pe lună” devine **„💰 Situația lunară de plată”**, cu taxa lunară pe program (normal,
  prelungit, săptămânal) adunată la masă: (masa − zilele reportate + taxa) × (100 − reducerea) %. Masa poate lipsi (inclusă în
  taxă). Biletele și pagina părintelui („💰 Cât aveți de plată”) arată taxa. Biroul are doar „⏱️ Pontajul” (fără contabilitatea
  bugetară), iar legătura cu o școală nu apare (o grădiniță legată nu devine privată până nu se desface). La stat calculul nu se
  schimbă. Articol nou: `gradinita-privata` (manualul grădiniței).
- **📚 Conținut nou pentru cei mici și pentru grădiniță** (cerut de Flavian pe 27.12: „acum hai să facem și conținut”; planul
  în `docs/gradinita/continut-plan.md`). Totul scris de noi, fără voce nouă încă (vocea după 18.01):
  - **💡 Idei de activități** în portalul grădiniței (meniul din stânga, toată echipa): 108 activități pe cele 6 teme anuale
    (15 pe domenii experiențiale, 3 pe fiecare domeniu, 2 pe centre, una de dezvoltare personală), cu filtre (temă, domeniu,
    categorie, grupă), căutare și tipărire; plus **🌅 Întâlnirea de dimineață și tranzițiile** (30 de idei, 20 de numărători și
    jocuri scurte). Idei de adaptat, nu documente oficiale. Articol nou: `gradinita-idei` (manualul grădiniței).
  - **📚 Împreună** pentru părintele unui copil de 3–6 ani (setările celor mici → „📚 Împreună cu …” → **📚 Deschideți**):
    ☀️ Ideea zilei pe 8 săptămâni tematice (40 de zile: ideea, „De ce?”, varianta de 3 ani, mișcarea, jocul, întrebarea de
    dimineață, seara pentru părinte; vineri recapitularea, weekend o joacă fără ecran), 📖 40 de povești noi (20 pentru 3 ani,
    20 pentru 4 ani), 🧼 6 rutine cu cântec, 😊 7 emoții, 🚦 7 reguli de siguranță. Le citește părintele; ecranul copilului nu
    le folosește până nu au vocea lui Kooli. Articol nou: `familie-mici-impreuna` (manualul de acasă).
  - **Desene în loc de emoji (31.12):** în „📚 Împreună”, răspunsurile, listele, pașii și titlurile au pictograme desenate
    (`public/js/ilustratii/pictograma.mjs`: piesele ilustrațiilor + fețe, corp, gesturi, semne, culori, cifre); povestea
    deschisă are scene desenate între paragrafe, iar cartonașele „🧩 Ce s-a întâmplat întâi?” sunt desenate (scenă + propoziție,
    „👁 Arată ordinea” le numerotează). La grădiniță, „🎲 Jocul grupei” și cartonașele din „📖 Poveștile săptămânii” au aceleași
    desene. Articole: `familie-mici-impreuna`, jocul grupei (manualul grădiniței).
- **📈 Statistici de utilizare în panoul platformei** (cerut de Flavian pe 27.12): pagina nouă „📈 Statistici de utilizare” din
  meniul Platformă (doar echipa). Pentru fiecare produs (școala, aplicația de acasă, Acasă 3–6 ani, portalul grădiniței):
  câte conturi diferite l-au folosit, graficul pe zile și secțiunile cele mai deschise, cu persoanele unice (aceeași persoană în
  aceeași secțiune se numără o dată la 10 minute). Ofertele Premium: pentru fiecare loc (fereastra „Vrei să petreci mai mult
  timp?”, cardul „⭐ Planul dumneavoastră”, cardul din setările celor mici, povestea de noapte refuzată, plata începută) de câte
  ori a fost văzută și apăsată, de câte familii, câte au acum Premium; apoi primele 100 de familii, cu locurile văzute. Se aleg
  7, 30 sau 90 de zile. Nu se păstrează nume de copii și nici ce face copilul: doar numărări, iar pentru persoanele unice un cod
  scurt al contului; totul se șterge după 120 de zile. În manualul familiei, articolul despre Premium spune asta părinților.
- **🧸 Fundația pentru grădiniță: două produse noi, separate de școală** (cerut de Flavian pe 27.12; analiza în
  `docs/gradinita/analiza.md`). Ambele au comutatorul lor, oprit pe live: „🚀 Pregătire lansare” → cardul „🧸 Produsele pentru
  grădiniță” (▶️ Pornește / ⏸️ Oprește), sau variabilele Render `ACASA_MICI` și `GRADINITA` (`da`/`nu`), care au întâietate.
  - **Acasă 3–6 ani**: când e pornit, la „+ Copil nou” întrebarea devine „Câți ani are sau în ce clasă e?”, cu vârstele 3–6
    (grădiniță) și clasele CP–IV. Copilul mic are `nivel = 'gradinita'` și vârsta (fără clasă, fără dată de naștere; opțional ziua de naștere fără an, din versiunea următoare). Profilul lui
    deschide pagina separată `/mici` (fișierele din `public/js/mici/` și `css/mici.css`), care nu încarcă nimic din aplicația
    școlarilor. În zona părintelui, copilul mic are **🧸 Deschide** și **⚙️ Setări**. Articol nou: `familie-mici`; pasul cu clasa
    din `familie-cont-nou` pomenește vârsta.
  - **Portalul grădiniței** (`/gradinita`, fișierele din `public/js/gradinita/` și `css/gradinita.css`, rutele `/api/gradinita`):
    pentru director și educatoare, cu intrarea lui. O grădiniță este o organizație de tip „gradinita”; nu apare printre școlile din
    portalul școlii, iar cine are doar grădinițe este dus direct în portalul grădiniței (după parola nouă și acord). O grădiniță demo
    se deschide și cu comutatorul oprit.
  - **Acasă 3–6 ani, faza 0 (fără voce nouă)**: ecranul copilului (`public/js/mici/`): Kooli salută după ora zilei, 👂 repetă,
    🔒 ținut apăsat 3 secunde duce la PIN. ☀️ Soarele coboară cât se folosesc minutele (puls la 20 s pe `/mici/timp`); la final,
    activitatea începută se încheie, apoi „Gata! La revedere!” cu apus (titlul „Gata pe azi!” e pentru părinte). ▶ Drumul zilei
    (o carte de ascultat → 3 întrebări → „Ce animal este?” → o pictură) și, cu joaca liberă (mereu deschisă, după drumul zilei cu 🔒 până atunci, sau oprită), căsuțele 📖 Povești (cele 12 cărți de
    ascultat de la CP, citite de Geo; până la înregistrare, de Kooli), 🧩 Gândesc (mai mare/mic, fructe și legume, culori, chipuri, forme, ce urmează, intrusul),
    🔢 Numărăm (atinge și numără, alege cifra), 🐾 Animale (Muzeul cel mic: animale și dinozauri cu poza și sunetul lor, plus
    „Ce animal este?” după sunet), 🎨 Colorăm (planșele cu cel mult 8 zone, pensula cuminte, 8 culori care își spun numele; picturile
    în galerie, fără bănuți). Greutatea după vârstă (2/3/3/4 imagini, numărat până la 3/5/10); fără cronometru, fără buzzer: după 2
    încercări răspunsul bun strălucește, după 3 Kooli îl arată. 🌙 Povestea de noapte: doar sunet (Geo; până pe 30.12.2026, Povestitoarea), ecran care se
    întunecă; gratuit una pe săptămână, Premium în fiecare seară, nu intră în minute (`server/mici.js`). Minute: gratuit 15 (sau 5, 10),
    Premium și 20 (implicit 20), mereu limitat, 0 după ora de culcare. Setările părintelui (`/mici?copil=ID&parinte=1`, doar cu zona
    părintelui deschisă): vârsta, minutele, joaca liberă, povestea de noapte, ora de culcare, cardul Premium (doar pentru părinte).
    Kooli spune doar propoziții deja înregistrate: `test/mici.test.js` verifică fiecare text din `public/js/mici/date.mjs`, regulile
    de pe server (minute, Premium, săptămâna poveștii, PIN, fără bănuți). Articolul `familie-mici` descrie tot.
  - **Portalul grădiniței, luna 1** (`server/gradinita.js`, tabelele `gr_*`, rutele din `server/routes/gradinita.js`, paginile din
    `public/js/gradinita/`). Pe prima pagină: grupele (câți copii, dacă prezența de azi e notată, câte cereri noi), **🍽️ Meniul
    săptămânii**, **🧩 Grupele și educatoarele** (director, secretariat), **👥 Personalul** (director: invită educatoare, secretariat,
    contabilitate, director; **Scoate** / **Readu**), anunțul pentru toată grădinița (director) și, pentru administratorul
    platformei, **🧪 Fă grădinița demo** / **🔄 Refă datele demo** (3 grupe a câte 12 copii inventați, prezența ultimelor 10 zile,
    alergii, meniul pe două săptămâni, anunțuri, cereri; `server/demo-gradinita.js`). Grupa are filele **📋 Prezența** (**✓ Toți
    prezenți**, apoi atingeți copiii absenți, motivul; absențele anunțate de familie vin deja trecute; „🩺 cereți avizul
    epidemiologic” la revenirea după mai mult de 3 zile de grădiniță la rând absent; corectări cel mult 60 de zile în urmă, nimic
    dinainte), **👧 Copiii** (adăugare, **📥 Din Excel** cu previzualizare: Tab, „;” sau „,”, rând de titlu opțional, data nașterii
    devine vârstă și nu se păstrează, CNP-urile se ignoră; **⚠️ Alergii** cu cei 14 alergeni și o notă, văzute doar de director și
    educatoarele grupei; **🔗 Linkul părintelui**, **♻️ Link nou**; **🎟️ Biletele pentru părinți (de tipărit)**, cu cod QR; mutare în
    altă grupă; **🗑️ A plecat din grădiniță** șterge prezența, cererile și alergiile), **📣 Anunțuri** (cu „Important” se vede cine
    nu l-a citit), **✉️ Cereri** (absență, învoire, cine îl ia azi, alt mesaj; **✓ Rezolvată** trece absențele încă nenotate) și
    **📅 Pe lună** (tabel de lucru P/A, totaluri pentru hrană, tipărire, CSV pentru Excel; contabilitatea vede doar acest tabel, pe
    toate grupele). Sus, la grupă: „⚠️ Alergii la meniul de azi” când meniul zilei are un alergen al unui copil. Meniul: patru mese
    pe zi, alergenii bifați, **📋 Copiază din săptămâna trecută**; în weekend se deschide săptămâna care vine.
    **Pagina părinților** (`/gradinita/p/<cod>`, `public/js/gradinita/parinte.js`, fără cont): anunțurile (**✓ Am citit**), cererile
    către educatoare (**📤 Trimite**, cu răspunsul ei sub cerere), meniul săptămânii, câte zile a fost copilul la grădiniță în ultimele
    30 de zile. Despre copil se păstrează doar prenumele, numele și vârsta. Ajutorul portalului: **❔ Cum fac?** (articolele
    `gradinita-*` din `public/js/manual/art-gradinita.js`, separate de manualul școlii). Teste: `test/gradinita.test.js`.
  - Separarea e verificată de `test/produse-gradinita.test.js`: școala și familia nu importă nimic din `js/mici/` sau
    `js/gradinita/`, iar acestea nu importă nimic din școală; tabletele școlii nu le descarcă; pornirea fiecăreia are sub 150 KB.
- 🌙 Grădinița: **Raportul de seară** (fila grupei, educatoarele grupei și directorul): tema zilei și ce s-a făcut la grupă,
  apoi la fiecare copil starea, masa, somnul și bifele zilei; **✨ Scrie propunerea** dă 3–5 rânduri pentru părinți, două
  întrebări pentru drumul spre casă și un joc de 5 minute pentru acasă. Educatoarea citește, schimbă și trimite (unul sau toate).
  Propunerea o scrie modelul AI ieftin (Haiku; se schimbă pe Render cu `CENTRE_AI_MODEL`), fără numele copiilor și fără alergii;
  fără cheie, un șablon. Părintele vede „🌙 Ziua de azi la grădiniță” sus pe pagina lui (doar varianta trimisă).
- 🎒 **After-school** (produs nou, separat de școală și de grădiniță; comutatorul `AFTER_SCHOOL` e oprit pe live): pagina
  `/after-school`, cu același portal ca grădinița, în cuvintele after-school-ului (administrator, animator, recepție).
  Copiii au **clasa** (CP–a IV-a) și **școala** de unde vin, nu vârsta; importul din Excel citește și coloanele Clasa și Școala.
  Grupele n-au nivel și program; masa e prânzul și gustarea (fără hrana pe lună, fără biroul de stat, fără avizul epidemiologic).
  Prezența, anunțurile, cererile părinților (absență, învoire, cine îl ia), alergiile, linkurile și biletele pentru părinți
  merg ca la grădiniță. After-school-ul demo „Ghiozdanul vesel”: două grupe (CP–II și III–IV), câte 12 copii.
  Manualul after-school-ului e separat (`art-after-school.js`). Testele: `test/after-school.test.js`.
- 🚪 After-school: **Sosire și plecare** (fila grupei; animatorii grupei, administratorul și recepția notează, contabilitatea doar vede):
  **✓ A sosit** dintr-o atingere (ora de acum; copilul e trecut și prezent), **🚪 Pleacă** cu cine a venit după copil, din
  lista persoanelor autorizate (butonul 👥: numele, cine este, telefonul) sau scris de mână. Dacă persoana nu e pe listă și
  nici familia n-a anunțat-o azi la „Cine îl ia azi”, apare o atenționare (verificați actul, sunați părintele); plecarea nu e
  blocată. Se corectează cel mult 7 zile în urmă. Părintele vede pe pagina lui „🚪 Azi la after-school” (orele și cine a venit)
  și lista, fără telefoane. Nu se păstrează CNP sau seria buletinului.
- 📚 After-school: **Temele** (fila grupei): la fiecare copil, **+ Temă** cu materia (după clasa lui: la CP–II „Comunicare în
  limba română” și „Matematică și explorarea mediului”, la III–IV „Limba și literatura română”, „Matematică”, „Științe ale
  naturii”, Istorie și Geografie la a IV-a…), cum a rămas (gata, parțial, rămâne pentru acasă), cât ajutor i-a trebuit și o
  notă scurtă; **— Nu are teme** pentru zilele fără teme. Familia vede „📚 Temele de azi” pe pagina ei. Nu e catalog: fără note,
  fără comparații între copii.
- 🌙 After-school: **Raportul de seară** (fila grupei): animatorul bifează cum a fost (concentrat la teme, a citit cu plăcere,
  s-a grăbit…), temele notate intră singure, **✨ Scrie propunerea** face 3–5 rânduri, două întrebări pentru drum și
  „🏡 Seara, 10 minute acasă”; animatorul citește și trimite. Familia îl vede pe pagina ei. Numele copiilor nu pleacă la AI.
- 🎒➜🏠 After-school: **puntea spre acasă**. Fiecare after-school are un cod (de exemplu GHIOZDANUL30) care dă familiei
  30 de zile de Premium, o singură dată, fără card. Pe pagina părintelui: „📲 Și acasă, în aplicația sKOOLplay” (aplicația
  gratuită, codul, butonul; fără preț). În aplicația familiei: cardul „🎒 Copilul de la after-school” (copil nou cu clasa de
  la centru sau unul existent), butonul **🎒 After-school** și ultimul raport de seară la copil, „🎒 Aveți un cod de la un
  after-school?” la „Planul dumneavoastră”. Administratorul centrului vede doar cifre (familii conectate, aduse, credite:
  o familie adusă cu abonament plătit = un credit; 10 credite = o lună gratuită din abonamentul centrului). Panoul
  platformei: tabelul codurilor (zilele, oprirea). Copiii nu văd nimic din toate acestea.
- 🍲 Grădinița: **Porțiile pentru mâine** (director, secretariat, contabilitate): pe fiecare grupă înscrișii, absențele anunțate
  de părinți și porțiile, plus meniul zilei și porțiile separate pentru alergii (numele copiilor doar la director).
- 💰 Grădinița: **Hrana pe lună**: regulile puse de grădiniță (tariful pe zi pe program, ce absențe se scad, ora-limită,
  zilele libere), tabelul pe copii (zile × tarif − absențele lunii trecute, scutire %), **🔒 Închide luna**, biletele de plată
  și bifa „Plătit”. Tabel de lucru, nu chitanță. Pe pagina părintelui: **💰 Cât aveți de plată**, doar pentru lunile închise.

### v134 (publicată pe 27 decembrie 2026)
- **📝 Raportul zilei pentru părinți** (cerut de Flavian pe 26.12; decizii în `SARCINI.md`). Pagina `/clasa/:id/raportul-zilei`
  (meniul clasei, „Rapoarte și părinți”), pentru învățătorul și profesorii clasei. Ziua de azi sau una din ultimele 14; elevii
  ca butoane cu starea raportului (nescris, ciornă, trimis, citit de familie). Fereastra elevului: starea zilei (4 emoticoane),
  masa (tot / o parte / deloc, fără alte date de sănătate), comportamentul (9 bife + o notă scurtă), „Ce a lucrat azi” din
  aplicație (lecțiile de la tablă, răspunsurile pe materii, jocurile, steluțele; „↻ Ia din aplicație”), „✨ Scrie propunerea”
  (cu ideile învățătorului) și „✨ Dezvoltă” la fiecare secțiune. AI-ul e vizibil doar aici (decizia lui Flavian), cu nota
  „text propus automat… îl verificați înainte de trimitere”; fără cheia `ANTHROPIC_API_KEY`, propunerea se face din bife, cu
  șabloane, iar „Dezvoltă” nu apare. Numele copilului și ale colegilor sunt scoase înainte de cerere (`faraNume`), prenumele se
  pune la loc după. Limita: 120 de propuneri pe zi de învățător. Anunțul pentru mâine e același pentru toată clasa. Raportul
  pleacă doar la „📤 Trimite familiei” / „📤 Trimite tuturor”: notificare `scoala` (aplicație, telefon, email) și blocul
  „📝 Raportul zilei de la învățător” pe pagina părinților, cu „✓ Am citit”. Tabelele `rz_rapoarte`, `rz_anunt`; se șterg după
  400 de zile. Politica de confidențialitate: rândul nou la date și la Anthropic. Manual: `elevi-raportul-zilei`,
  `familie-raportul-zilei`.
- **🧪 Testarea generală înainte de lansare (ORT)**, planul pentru agenți în `docs/plan-testare-ort.md`. Reparații din ea:
  - Întrebări: „✨ Generează cu AI” doar pentru administratorii platformei (școlile nu văd butoane AI); articolul
    `scoala-intrebari-ai` a fost scos din manual.
  - Raportul zilei: familia vede varianta trimisă (`trimis_json`) până la „Trimite din nou”; starea nouă „✏️ schimbat,
    netrimis”, numărată la „📤 Trimite tuturor”; fereastra elevului întreabă înainte să se închidă fără salvare (opțiunea
    `inainteDeInchidere` la `modal()`; Escape închide doar fereastra de deasupra); dublul clic nu mai trimite de două ori;
    formele de feminin („a fost atentă”, „obosită”); „💾 Salvează anunțul” și „✨ Scrie propunerea” a doua oară nu mai dau eroare.
  - Calificative: nu mai apar la CP (meniu, filă, cardul din „Ce le e greu”, ruta răspunde 400); din exerciții intră doar
    materiile din programa clasei.
  - Raportul anual CP/I: întrebare înainte de a schimba un raport final (redevine ciornă și e retras de la părinte).
  - Mici: „De rezolvat (N)” la cereri numără doar ce e la învățător; exportul unei clase fără elevi nu mai dă eroare;
    telefonul din profil e validat; rândurile din tabele se deschid și de la tastatură; pagina părinților fără derulare
    orizontală pe telefon; bara de sus se împachetează sub 440 px; butoanele mici au 40 px pe ecranele cu degetul; butonul
    lui Kooli se ascunde când e deschisă o fereastră; texte trecute la „dumneavoastră”.
  - Viteza: în locul textului mic „Se încarcă…”, pagina arată un schelet (titlu și carduri) și o rotiță, după 150 ms
    (clasa `se-incarca`, în toată aplicația, în aplicația pentru familii și pe pagina părinților); `index.html` arată rotița
    până pornește aplicația (nu o pagină albă). Catalogul lecțiilor (`public/js/lectii.js`, 20 de fișiere) se descarcă în
    paralel, nu unul după altul: pe internet lent (1,6 Mbps), „Raport pentru părinți” 11,0 s → 2,7 s, „Fișe pentru ședință”
    11,6 s → 3,6 s, „Teme” 14,1 s → 3,1 s. Pagina părinților (`/parinte/:token`) nu mai descarcă deloc catalogul: serverul
    trimite titlurile lecțiilor în răspuns (`titluri`); pe internet lent, ~12 s → 2,3 s. În aplicația școlii, profesorii,
    directorii și echipa de proiect primesc catalogul în fundal, imediat după intrare, când browserul e liber, așa că
    raportul, fișa elevului, întrebările și ședința nu-l mai așteaptă (contabilitatea și secretariatul nu-l descarcă).
  - Portalul școlii la prima intrare (cerut de Flavian: cel mult 3 s; măsurat pe internet lent, 1,6 Mbps / 150 ms, cu procesorul
    de 4 ori mai lent, cu compresia brotli ca pe live): pagina „Clasele mele” apare în **2,2 s** (înainte 3,4 s), meniul și
    scheletul paginii la 1,5 s, rotița la 0,8 s. Ce s-a schimbat: portalul platformei (doar administratorii), pagina clasei,
    a elevului, întrebările, raportul și albumul se încarcă la cerere (`laCerere` în `app.js`), nu la pornire: 20 de module în
    loc de 43 (76 KB comprimat în loc de 179 KB). Tabelul jurnalului de activitate e în `views/jurnal-tabel.js` (îl folosesc
    școala și platforma). Contul (`/api/auth/me`) se cere direct din `index.html`, în paralel cu codul aplicației (`api.js`
    folosește răspunsul o singură dată). Catalogul lecțiilor se aduce în fundal abia după ce prima pagină s-a încărcat de
    tot (+2,5 s) și deloc pe internet foarte lent sau cu „economisire de date” (vine atunci doar când e deschisă o pagină care
    îl cere). Sigla din meniu are locul rezervat (nu mai sare când sosește imaginea); siglele ascunse nu se mai descarcă.
    Măsurătoarea veche (12,3 s) număra până la liniștea completă a rețelei, inclusiv descărcările din fundal (catalogul,
    animația lui Kooli) și fără compresie: acum 10,6 s pe aceeași măsurătoare, dar pagina e gata de folosit de la 2,2 s.
  - Hotărâte de Flavian pe 26.12 (`SARCINI.md`): **linkurile de invitație** (`/alatura-te/:token`) nu mai merg cât înscrierea
    gratuită a școlilor e oprită (`pornit()` în `invitatieValida` și la crearea linkului; `/orgs/:id/gratuit` dă
    `invitatii_pornite`, iar cardul perioadei gratuite spune că invitațiile sunt oprite). **Chatul copiilor**: text scurt
    filtrat de la clasa a II-a (înainte de la a III-a); CP și clasa I doar fraze și emoji (`chat.js` `modul`, confidențialitate,
    siguranță, zona părintelui). **Fără „Roagă-ți părinții… Premium”** pe ecranele copilului („Gata pe azi”, provocări, chat,
    garderobă, fișe, mină). În locul lui (Flavian, 27.12): când s-au terminat minutele planului gratuit, o fereastră o dată
    pe zi, pe copil (`ferestraPremium` în `familie.js`): „Vrei să petreci mai mult timp în sKOOLplay?”, cu „👪 Da! Cheamă un
    părinte” (zona părinților, cu PIN, la cardul planului `#f-planul`) și „Nu acum”. Nu apare dacă limita e pusă de părinte,
    dacă familia are Premium sau la ora de culcare. **Întrebări de clasa pregătitoare**: în formular „Clasa pregătitoare”, cu
    lecțiile CP (`cp-…`); validarea primește clasa 0, iar tabela `questions` (CHECK 1–4 în bazele vechi) se reface singură la
    pornire, cu toate coloanele și indecșii; jocurile primesc întrebările de CP. **Cufărul treptat la lansare**: la prima
    pornire cu `CUFAR_TREPTAT=1` se ține minte cel mai mare id de copil (`setari.cufar_treptat_prag`); copiii de până atunci
    păstrează toate jocurile cufărului deschise, cei noi încep treptat.
  - Mărunte din ORT: ochiul parolei 44×44 și linkurile „Am uitat parola” / „Înapoi la autentificare” de 44 px (`link-deget`);
    pe pagina părintelui, pe ecrane tactile, „✓ Am citit”, „Vezi răspunsul” și butoanele mici de 44 px. Școala demo are și
    Gabriela Munteanu (contabilitate, PRIMII financiar) și Ioana Rusu (personal de proiect, PRIMII raportare și administrativ).
    Imaginea „Ghicește cuvântul” din prezentare (`prezentare/img/jocuri/spanzuratoarea.webp`) e acum cea cu omul de zăpadă.
  - Baza de date (măsurat pe o copie cu 51 de școli, 12.578 de elevi și 2,2 milioane de răspunsuri): 13 indexuri noi în
    `server/db.js` (meniul fiecărei pagini 8 → 0,08 ms; mascota la sfârșitul jocului 459 → 0,01 ms; raportul săptămânal
    pentru părinți 447 s → 7 s; ștergerea unui copil 354 → 15 ms), `journal_size_limit`, `temp_store = MEMORY`, 32 MB cache;
    rezumatul de seară și raportul săptămânal fac o pauză între părinți (serverul răspunde între timp); copia de siguranță
    zilnică se face cu `backup()` din `node:sqlite`, pe bucăți (în locul lui `VACUUM INTO`, care oprea serverul ~10 s pe o
    bază mare); copia externă se criptează și se trimite pe fluxuri (nu mai citește toată baza în memorie); sesiunile de
    autentificare expirate se șterg zilnic. Pagina clasei face cele două cereri împreună.
  - Siguranța copiilor: jocul „Spânzurătoarea” se numește acum **„Ghicește cuvântul”** și, la fiecare literă greșită, se
    construiește un om de zăpadă (nu mai e nicio spânzurătoare); verificarea microfonului pentru „🎤 Spune și tu” nu mai poate
    bloca lecțiile: dacă o verificare a închis pagina, pe acel dispozitiv nu se mai încearcă, iar după 4 s se renunță.
  - Familia: la **🏫 Leagă de școală**, aplicația arată întâi al cui e linkul (prenumele, clasa, școala) și cere confirmarea,
    cu avertisment dacă numele diferă; setările alese de părinte (limita, ora de culcare, microfonul, online-ul, chatul,
    timpul bonus, dislexia, contrastul) trec acum la contul de la școală (înainte se pierdeau).
  - Pagina părinților: insigna „N noi” scade după „✓ Am citit” și după ce mesajele devin văzute; butonul revine după o
    eroare. Tema: un cod scris cu spațiu sau cratimă („Z6P 5U56”) intră la temă (nu mai duce la autentificarea
    profesorilor); contorul rămâne la întrebarea la care s-a răspuns până la „Următoarea”. Limita de pe IP pentru teme și
    pagina părinților numără doar codurile greșite (o școală întreagă iese pe internet cu același IP).
  - Autentificare: linkul deschis fără cont (de ex. `/manual`) se deschide după autentificare; mesajele de autentificare și
    acordul trecute la „dumneavoastră”; ochiul parolei are 40 px. Antete noi: `Permissions-Policy` (microfonul doar pentru
    aplicație, fără cameră și locație) și `Strict-Transport-Security` pe HTTPS; `noindex` pe temă, diplomă și lecția animată.
  - Kooli fără AI: la cererile de poezii sau compuneri spune că ajută doar cu sKOOLplay (nu mai dă un articol la
    întâmplare); învățătorul primește întâi articolele pentru învățători, nu pe cele pentru părinți; votul 👍/👎 doar pe
    întrebarea proprie. Animația de salut a lui Kooli (330 KB) se descarcă după ce s-a încărcat pagina.
  - Copilul acasă: după „🔑 Deschide-l!” jocul ales apare imediat la „Jocurile tale” (înainte rămânea închis 5 s și a doua
    alegere dădea eroare); jocurile secrete din cufăr sunt în ordine (18, 20, 22, 24 de lecții); rândul prietenului din Ligă
    încape pe telefon (butoanele trec dedesubt); fără „null” sub reacțiile din Oraș; „Următoarea ▶” se vede și pe telefonul
    ținut orizontal; cu timpul terminat, „Gata pe azi!” e primul pe ecranul de acasă, iar drumul e estompat; la povești doar
    bănuții (fără XP) și „atent/atentă” după gen; „Steluțele acestei lecții…”.
  - Zona părintelui: confirmarea (copil legat, PIN nou) se vede și pe telefon (pagina urcă la ea); PIN-ul se poate tasta pe
    calculator (cifre, Backspace, Escape); cardul „📲 Notificări pe telefon” nu mai rămâne la „Se încarcă…” într-un browser
    fără service worker (după 3 s spune ce e de făcut); fontul pentru dislexie și contrastul copilului nu se mai aplică în
    zona părintelui; după ștergerea contului, butonul „← Înapoi la început”; la chat, „Salvat ✓” lângă comutator; orele de
    culcare și de trezire se salvează doar dintre cele din listă; exemplul de cod de prieten din manual e ca unul real.
  - Conducerea și biroul (zona C, 156 de rute citite și 207 de scriere încercate cu 10 roluri: nicio scurgere de date):
    planificarea salvată a unei materii o schimbă sau o șterge doar cine a făcut-o, profesorul materiei, învățătorul sau
    directorul (înainte, profesorul de engleză putea șterge planificarea de română); la Salarii, un tabel gol nu mai
    șterge statul lunii (400); jocurile pentru „Tabla fără internet” (~150 MB) se descarcă singure doar la profesori și
    director, pe ecran mare, nu pe date mobile (cardul nu mai apare la secretariat și contabilitate); mesajele părinților
    devin „citite” doar când le deschide învățătorul; dublul clic în Calendarul directorului nu mai face două evenimente;
    erorile de la Adeverințe apar cu roșu; pe PRIMII, filele de documente apar doar la echipa PRIMII și la personal;
    calendarul descărcat (.ics) are fusul orar al României; mesajul pentru un fișier prea mare e în română.
  - Prima intrare în portal descarcă doar codul paginii deschise: celelalte pagini (și manualul) se aduc când sunt
    deschise. Codul de la pornire a scăzut de la 98 de fișiere (1,58 MB) la 43 (0,57 MB); pe internet lent, pagina
    învățătoarei e gata în 12,3 s în loc de 17,6 s. Verificat: 284 de pagini din meniu, cu 8 conturi, fără nicio eroare.
  - Textele pentru adulți rămase la „tu” au trecut la „dumneavoastră”: invitația unui coleg (ambele pagini), „Numele
    dumneavoastră” la contul de familie, mesajul „Trebuie să vă autentificați”; ✖ din temă are nume pentru cititorul de ecran.
  - Tema pentru acasă: întrebările clasei pregătitoare (≈ 145 KB) se descarcă doar la o temă de pregătitoare; 🔊 nu mai
    cere fișiere de voce care nu există, iar la o întrebare fără voce înregistrată butonul e estompat și spune de ce.
  - Atelierul de pictură se deschide imediat (desenele apar când se încarcă pensula); la „+ Diplomă”, fără titlu nu se mai
    deschide o filă goală, iar modelul arată numele clasei; sub ultimul buton al paginii e loc, ca bula lui Kooli să nu-l acopere.
  - Harta clasei se vede direct pe pagină („⛶ Harta mare, pe tablă” o deschide mare); cronometrul de la Unelte merge mai departe
    când treceți la altă unealtă, iar „⏹ De la capăt” revine la timpul ales (nu și la minutele adăugate); în galerie, motivul
    pentru care „📨 Trimite părinților” nu merge e scris sub pictură, iar ștergerea confirmă cu un mesaj.
  - La tablă, „✍️ Scriem” și banda „⚡ Kooli Fulger” se potrivesc la înălțimea ecranului: „Verifică”, „Următoarea ▶” și ◀ ⏸ ▶
    se văd fără derulare; în jocuri, pe telefon, bara de sus trece pe două rânduri în loc să acopere „🏠 Acasă”.
  - Mărunte (telefon): numele lungi din Muzeu se rup frumos, bara Lumii Cuburilor trece pe două rânduri, „Nivelul · 💰 · 🔥”
    nu se mai rupe în mijloc; fulgii de sezon sunt mai discreți peste text; o pagină doar pentru director spune „Doar
    directorul școlii are acces aici.”
  - Mesajele serverului pentru adulți (erori, invitații, emailuri, AI-ul pentru întrebări) folosesc „dumneavoastră”;
    la finalul unei lecții animate deschise din clasă, „🎮 Jocul la tablă” pornește jocul în clasă (cu elevii și recompensele).
  - Tabla (ORT, zona A): în „Ce facem azi”, „🎬 O lecție animată…” deschide lista imediat (înainte ~6 s), iar „📚 O poveste…”
    oferă toate cărțile clasei; la Provocarea zilei, fereastra lecțiilor nu mai arată „Toată materia” (provocarea ia cel mult
    12 lecții anume), în vacanță scrie „E vacanța…” (nu „weekend”), iar 🔄 lângă un copil cere confirmare; căutarea cărților
    nu ține cont de diacritice; la Steluțe, prenumele repetate primesc inițiala numelui, un dublu-clic dă o singură steluță,
    iar premiul are cel mult 80 de caractere; Roata spune de ce nu se învârte; scoaterea unui profesor confirmă cu un mesaj.
  - Portalul școlii folosește „dumneavoastră” în toate textele pentru adulți (îndrumări, confirmări, mesaje, subtitluri);
    textele pentru copii (jocuri, fișe, bilet, povești) rămân cu „tu”. Notele informative de la Forexebug și EduSAL nu mai sunt roșii.
  - 🔔 Mesaje (părinte): contorul „(N noi)” scade imediat ce deschideți un mesaj; fiecare mesaj are iconița materiei lui.
  - Pe tablă, butonul lui Kooli (asistentul adulților) nu mai apare peste jocuri, povești, unelte și atelier.
  - Planul zilei: un pas lăsat fără text nu mai blochează salvarea (rămâne „Pas fără nume”).
  - Zona părintelui vorbește cu „dumneavoastră” peste tot (intrarea, „Am uitat parola”, PIN-ul, planul, notificările,
    ștergerea contului, duelul, mesajele serverului); bara promisiunii spune părintelui „mai are N steluțe” (copilului,
    „mai ai”); la Prietenii copiilor, mesajul apare sub formularul copilului; butoanele din cardul copilului au 44 px.
  - Lecțiile acasă pornesc mai repede: întrebările se descarcă în fundal după ce apare drumul, „Știai că?” vine doar
    pentru clasa copilului (nu pentru toate cele cinci), iar „Kooli se gândește” ține cel mult cât e nevoie (de la 2,7 s
    la 1,4 s; măsurat: „Direct la exerciții” → lecția în 1,9 s). O lecție se socotește la timpul zilei cel puțin 30 s,
    oricât de repede ar apăsa copilul.
  - Mici: fereastra „🚩 Raportează întrebarea” are ✕ și se închide cu Escape; ghidul de pornire nu mai apare peste manual,
    peste o fereastră sau peste un clip (așteaptă să se închidă); Ore remediale: „▶ Pornește la …” cere confirmare înainte
    să creeze evaluarea; pluralele cu „de” („25 de elevi”, „47 de competențe”); tabelul raportului anual încape pe telefon;
    „1 întrebare raportată ca greșită”; bara demo își revine după o eroare.
- **🇷🇴 Poveștile adevărate și la școală** (cerut de Flavian pe 26.12: „da, și la școală”). În „📚 Cărți de citit”
  (`/clasa/:id/povesti`), sus: „📚 Cărți cu întrebări” / „🇷🇴 Povești adevărate” (alegerea rămâne pe dispozitiv). Temele ca
  cartonașe, apoi clasa (CP … a IV-a) sau „Toate” („🕰️ Toate, în ordinea timpului” la temele cronologice); cititorul de pe
  tablă cu scenele animate din `public/js/adevarate/scene.js` (stilurile copiate în `app.css`), întrebările, „💡 Știați că?” la
  final, mascota clasei. Vocea înregistrată pentru ele: încă nu (5.341 de propoziții, ~192.000 de caractere; colecția
  `node scripts/voci-texte.mjs colecteaza adevarate`); până atunci, „🔊 Citește” explică faptul că vocea nu e gata.
  Manual: `clasa-povesti` (actualizat).
- **🗓️ Calendarul directorului** (modulul 3, prima parte). Pagina `/scoala/:orgId/calendar-director` (director: sub „Panoul
  școlii”; secretariat: la „Biroul școlii”). Luna pe zile (grila luni–duminică; pe telefon doar iconițe), „În următoarele două
  săptămâni”, ziua aleasă cu tot ce are, lista lunii. Adună singur: structura anului școlar din `server/calendar.js` (module,
  vacanțe, zile libere, vacanța intersemestrială a școlii sau cele trei săptămâni posibile, dacă nu e aleasă), termenele
  nerezolvate din registru, evaluările inițiale/finale și testele EN programate la clase. Evenimentele școlii (tabelul
  `dir_evenimente`): consiliul de administrație, consiliul profesoral, ședință, inspecție, termen, activitate, altceva; zi, oră,
  „până la” (cel mult 60 de zile), loc, note; „🔁 lunar” (aceeași zi, ultima zi la lunile scurte, până la sfârșitul anului
  școlar); ✅ făcut, ✏️, 🗑 (și repetările de după). „🖨️ Tipărește luna”, „📲 Pentru calendarul telefonului” (.ics, ora
  României, fără ce e făcut). Termenele oficiale nu sunt puse de aplicație. Manual: `scoala-calendar-director`.
- **📅 Planificarea calendaristică** (modulul 2 din cele trei cerute pe 26.12.2026). Pagina `/clasa/:id/planificare`, în meniul
  **Clasa mea** („Lecții și teme”). Lista materiilor clasei (din `curriculum/programe`), cu starea fiecărei planificări
  (propunerea aplicației, ciornă, ✅ finală). Pentru o materie: tabelul cu coloanele obișnuite (unitatea de învățare, competențele
  specifice, conținuturile, nr. ore, săptămâna, observațiile), totul editabil, cu ↑ ↓ 🗑 și „+ Rând nou”; deasupra, orele planificate
  față de cele disponibile. Propunerea: unitățile programei în ordine, orele planului-cadru × săptămânile cu ore, împărțite după
  numărul de lecții (cel puțin o oră pe unitate); de la clasa I, o săptămână de recapitulare și evaluare inițială la început; la
  final, o săptămână de recapitulare finală. Săptămânile: din `server/calendar.js` (Ordinul nr. 3194/2026: 36 de săptămâni, 5
  module), cu vacanța intersemestrială a școlii (nealeasă = prima săptămână posibilă, cu un avertisment) și fără săptămânile
  „Școala altfel” și „Săptămâna verde” alese pe clasă. „📍 acum” la rândul săptămânii de azi. Tipărirea pe A4 culcat (antet:
  școala, învățătorul, clasa, disciplina, orele, anul; „Întocmit” și „Avizat”), exportul pentru Excel, „↺ Propune din nou”.
  Pot edita învățătorul clasei și profesorii clasei. Nu e un formular oficial. Pentru 2027–2028 se adaugă structura anului în
  `calendar.js` când apare ordinul. Manual: articolul `clasa-planificare`.
- **💬 Legătura cu părinții** (modulul 1 din cele trei cerute de Flavian pe 26.12.2026: „Legătura învățător–părinte”).
  Pagina clasei `/clasa/:id/legatura` (meniul **Clasa mea**, „Rapoarte și părinți”, cu numărul mesajelor necitite și al cererilor
  noi) are patru file: **📣 Anunțuri** (cu „❗ Important” = confirmare de citire, „👀 Cine nu l-a citit”), **💬 Mesaje** (un fir
  pe fiecare elev; firul rămâne și dacă linkul părinților e refăcut), **📝 Cereri** (absență și învoire cu perioada, discuție, altă
  cerere; stările Nouă, În lucru, Rezolvată, Nu se poate; un refuz cere răspuns; „➡️ La secretariat”) și **⚙️ Setări** (mesajele
  pornite sau oprite, programul de răspuns).
  Cine vede: mesajele și cererile, învățătorul clasei și profesorii clasei; directorul doar dacă clasa nu are învățător; personalul
  (secretariat, contabilitate, proiect) niciodată. Anunțurile clasei le trimit învățătorul și directorul.
  Școala: `/scoala/:orgId/legatura`, la director în meniul școlii („💬 Legătura cu părinții”: anunțuri pentru toată școala și
  cererile pentru secretariat) și la secretariat în **🗂️ Biroul școlii** („💬 Cereri de la părinți”). Cererea de adeverință merge
  direct la secretariat; **📄 Fă adeverința** deschide `/scoala/:orgId/adeverinte-elevi` cu elevul și scopul completate, iar după
  emitere cererea devine „Rezolvată”, legată de adeverința din registru.
  Familia: pe pagina părinților (`/parinte/:token#scoala`), partea **Școala**: anunțurile („✓ Am citit”, „✅ Am citit (confirm)”),
  mesajele cu învățătorul (semnătura părintelui, ținută în browser) și cererile către școală. În aplicația pentru familii, la copilul
  legat de clasă, butonul **🏫 Școala** cu numărul noutăților; notificările de tip „Școala” în zona părintelui, push și email (după
  preferința de email a părintelui).
  Limite: 20 de mesaje și 10 cereri pe zi de la o familie, cel puțin 3 secunde între mesaje, 2.000 de caractere pe mesaj, 5.000
  pe anunț, o perioadă de cel mult 60 de zile. Totul se șterge după 400 de zile (`PASTRARE_ZILE`). Doar adulți: aplicația copilului nu
  arată nimic. Cererile nu sunt formulare oficiale (decide regulamentul școlii; actul medical se predă pe hârtie).
  Manual: articolele `elevi-legatura-parinti`, `birou-legatura-parinti` și `familie-scoala`. Politica de confidențialitate: datele noi
  și păstrarea de 400 de zile. Școala demo: un anunț al școlii, anunțul serbării în fiecare clasă, mesaje și câte trei cereri.

### v133 (publicată pe 26 decembrie 2026)
- **📒 Registrul de intrări-ieșiri și 📄 adeverințele elevilor** (modulul 4 din „Cele cinci module pentru școli”, Flavian,
  25.12.2026: „trecem la pct 4”). Paginile `/scoala/:orgId/registru` și `/scoala/:orgId/adeverinte-elevi`, în meniul
  **🗂️ Biroul școlii** (directorul și secretariatul; contabilitatea, profesorii și personalul de proiect nu le văd).
  Registrul (`reg_randuri`): numărul pe an calendaristic, continuu, fără goluri, de la 1 sau de la numărul stabilit de școală
  (`reg_start`, doar cât anul e gol); datele în ordinea zilelor; coloanele obișnuite (data, intrare/ieșire, de la/către,
  conținutul, repartizat, termen, dosar), legătura cu numărul la care răspunde și cu documentul scanat din Documentele biroului;
  căutare, filtre pe lună și tip, tipărire A4 pe orizontală pe lună sau an, export CSV pentru Excel; nimic nu se șterge (un număr
  se anulează cu motiv); termenele din 7 zile sau trecute, fără răspuns și nerezolvate, apar pe registru și pe Panoul biroului.
  Adeverințele (`adev_emise`, `adev_modele`): trei modele ale noastre (de elev, de frecvență, pentru transport), pe care școala
  le poate înlocui cu textul ei (câmpuri {elevul}, {inscris}, {elev}, {clasa}, {an_scolar}, {scoala}, {localitatea}, {scop},
  {identificare}, {domiciliu}); elevii din lista clasei (și toată clasa, cel mult 40 deodată); fiecare primește un număr de ieșire
  în registru și un cod `AE-…`, verificabil pe `/verifica/<cod>` (școala, numărul, data, starea; fără date despre elev). CNP-ul,
  data nașterii și domiciliul se scriu doar în fereastra de tipărire și nu ajung pe server. Tipărirea A4: antetul din datele
  școlii, numărul și data, textul, semnăturile directorului și secretarului, L.S. și codul. Rute în
  `server/routes/secretariat.js`, pagini în `public/js/views/secretariat.js`, test `test/secretariat.test.js`. În școala demo:
  registrul anului cu intrări, ieșiri, un răspuns, un termen apropiat, unul trecut și un număr anulat, plus câteva adeverințe.
  Manual: `birou-registru`, `birou-adeverinte-elevi`.
- **🧭 Raportul învățării** (modulul 5; Flavian, 25.12.2026: „hai cu punctul 5”). Pagina `/scoala/:orgId/raport-invatare`, în
  meniul școlii. Perioada: un modul sau anul școlar (aceleași perioade ca la calificative). Secțiuni: Pe scurt (elevi activi,
  competențe formate la evaluarea finală, copii în ÎR), Pe clase și materii (calificativele de la evaluarea finală, confirmate sau
  propuse și marcate ca atare; testele de unitate), Competențele cele mai slabe 5 (din evaluarea finală; altfel din unitățile cu
  cel puțin 20 de răspunsuri), Evaluarea Națională (rezultatele reale și planul școlii), Învățarea remedială (din Raportul ÎR),
  Activitatea cadrelor didactice (doar forma internă, ordinea alfabetică, cifrele adeverinței de activitate) și Măsurile propuse
  (ciornă după reguli fixe, rescrisă de director, salvată pe perioadă). Forma pentru inspectorat: fără numele copiilor și ale
  învățătorilor, fără activitatea cadrelor, grupurile de 1–4 copii apar „sub 5”. Tipărire A4 cu antetul școlii, număr de ieșire
  din registrul de intrări-ieșiri (o dată pe perioadă și formă) și semnătura directorului; export CSV. Învățătorul vede doar
  clasele lui (forma internă); secretariatul și contabilitatea nu au acces. Comparația inițial–final vine cu 3b. Rute în
  `server/routes/raport-invatare.js`, pagina în `public/js/views/raport-invatare.js`, test `test/raport-invatare.test.js`.
  Manual: `scoala-raport-invatare`.
- **🌱 Evaluarea inițială** (modulul 3b; Flavian, 25.12.2026: „începe cu 3b și apoi pune totul pe live”). Pe aceeași pagină
  `/clasa/:id/evaluare-finala`, în meniu „📝 Evaluări (inițială, finală)”. 10 teste inițiale originale
  (`curriculum/evaluare-finala/<clasa>-<materie>-initial.json`): română și matematică la I–IV, plus științe și educație civică
  la a IV-a; fiecare pe programa clasei de anul trecut (`dinClasa`: la clasa I, programa clasei pregătitoare; competențele CP
  extrase din programele oficiale în `curriculum/competente/0-*.json`). Analiza pe competențe specifice și generale; ciorna
  măsurilor pentru început de an. Comparația inițial → final pe clasă și materie (`comparatie`): media, calificativele, elevii
  care au urcat / au rămas / au coborât și competențele generale când programele au aceleași competențe generale (nu între a II-a
  și a III-a). Legătura cu ÎR la română și matematică: elevii cu S și I, cine e deja în grupă. Raportul învățării: tabelul
  evaluării inițiale, coloana „La evaluarea inițială” la evaluarea finală, fraza din „Pe scurt”. Manual: `elevi-evaluare-finala`.

### v132 (publicată pe 25 decembrie 2026)
- **🎯 Evaluarea Națională II și IV: teste de antrenament, barem și raport pe itemi** (modulul 1 din „Cele cinci module pentru
  școli”, OK-ul lui Flavian din 25.12.2026). Pagina `/clasa/:id/evaluare-nationala`, în meniul **Clasa mea**, doar la clasele
  a II-a și a IV-a. Probele după metodologia EN (OME 6.405/2025): la a II-a scris, citit, matematică și explorarea mediului
  (câte 45 de minute), la a IV-a limba română și matematică cu științe ale naturii (câte 60 de minute). Câte patru teste
  originale pe probă, în `curriculum/evaluare-nationala/*.json` (texte, itemi pe arii, competențe și lecții din programă,
  barem cu fiecare punctaj de la maxim la 0), verificate de `server/evaluare-nationala.js` (`verificaToate`). Tipărire A4:
  broșura (coperta cu numele, clasa, școala, data; căsuța „Punctaj” la fiecare item) și baremul. „▶ Dați testul” face un
  test dat clasei (`en_sesiuni`); punctajele pe itemi se trec într-un tabel elev × item (0…maxim sau „—”, „a lipsit”),
  în `en_punctaje`. Raportul: media, nivelurile (✅ 75%+, 🟡 50–74%, 🔴 sub 50%), „De reluat cu toată clasa” (itemii sub 60%,
  cu lecțiile), pe arii, pe itemi, pe elevi (itemi de reluat, lecții recomandate); se tipăresc fișele elevilor (o pagină
  pe copil, cu semnătura părintelui) și raportul clasei (fără nume). Testele sunt de antrenament, nu oficiale; rezultatele
  nu sunt note. Rute în `server/routes/evaluare-nationala.js` (profesorii clasei și directorul; ștergerea unui test dat:
  cine l-a dat sau învățătorul clasei/directorul). Manual: `elevi-en-antrenament`, `elevi-en-punctaje`, `elevi-en-raport`.
- **🏁 După Evaluarea Națională: proba reală, PII, procesul-verbal, raportul școlii** (partea a doua a modulului 1, după
  metodologia EN, art. 23–29). Fila `?t=dupa` a paginii clasei. Structura fiecărei probe o trece învățătorul din Caietul
  cadrului didactic (etichetele itemilor, punctajul maxim 1–20, aria opțională, ce verifică itemul): nu ghicim structura
  oficială; se poate prelua de la altă clasă a școlii (același an). Se păstrează ca `en_sesiuni` cu `tip = 'real'`,
  `test_id` = cheia probei și `itemi` (JSON); o singură probă reală pe clasă și probă. Punctajele (din fișele de evaluare,
  stabilite de cei doi evaluatori) și raportul folosesc aceleași tabele și același calcul ca testele de antrenament; după
  ce sunt punctaje, structura nu mai schimbă numărul itemilor și nu scade un maxim sub un punctaj dat (409). „🖨️ Tabelul
  punctajelor” ajută la încărcarea în aplicația națională, pe care aplicația nu o atinge. PII (`en_pii`, câte unul pe elev
  și clasă): ciorna după reguli fixe, pe fiecare arie a elevului (sub 50% remediere, 50–74% consolidare, 75%+ aprofundare,
  cu obiectiv, activități după art. 28 alin. 9 și lecțiile ariei din testele de antrenament), puncte tari, aspecte de
  lucrat, familia; învățătorul scrie observațiile de la clasă, schimbă măsurile, alege revizuirea și salvează ca ciornă
  sau final; rezultatele nu se schimbă din formular. Bifa „Părinte informat” (ziua) intră în procesul-verbal de tipărit
  (art. 28 alin. 7, model propus). Proba reală, PII-urile și bifele le scriu doar învățătorul clasei și directorul.
  Raportul școlii (`/scoala/:orgId/raport-en`, doar directorul): pe nivel de clasă și probă, clasele (evaluați, absenți,
  media, grupe, itemii cei mai slabi), ariile școlii, elevii cu 90%+, PII făcute/finale/părinți informați, termene
  orientative (ultima probă + 7 zile, + 12 zile); analiza și planul de acțiune propuse din cifre (remediere, consolidare și
  dezvoltare, menținere, accelerare), de schimbat și salvat în `en_raport_scoala`, apoi tipărite fără nume de elevi.
  Școala demo are un exemplu, cu structura luată din testul de antrenament 4. Manual: `elevi-en-dupa`, `elevi-en-pii`,
  `elevi-en-parinti`, `scoala-raport-en`.

- **📝 Evaluarea Națională, exersată acasă** (aplicația pentru familii; cerută de Flavian pe 25.12.2026: „copilul să poată
  lucra aceste simulări dacă are doar abonamentul de familie”). Copiii de clasa a II-a și a IV-a au pe ecranul de acasă
  cardul **Evaluarea Națională**: probele clasei, cu cele patru teste de antrenament ale fiecăreia (aceleași ca la școală,
  scrise de noi, nu teste oficiale). Testul se lucrează pe ecran, cu textele, cronometrul probei (45 / 60 de minute, doar
  anunță când trece timpul) și salvare automată; la predare se corectează singure alegerea, adevărat/fals și potrivirea,
  iar un răspuns scris gol primește 0. Celelalte le corectează părintele cu baremul, în zona părintelui (**📝 Evaluarea
  Națională**, cu numărul testelor de corectat; **✏️ Corectează**, **💾 Salvează punctajul**). Rezultatul (punctele,
  procentul, starea pe arii ca la raportul clasei, lecțiile de reluat, care se deschid din drumul copilului) îl văd și
  copilul, și părintele. Gratuit: primul test din fiecare probă; Premium: toate (rând nou în tabelul planurilor). 💰 15
  bănuți la prima predare a fiecărui test. `server/en-acasa.js`, rutele `/api/familie/copii/:id/en…` și
  `/api/familie/copii/:id/en-parinte…`, `public/js/en-acasa.js` (încărcat doar la deschidere), test `test/en-acasa.test.js`;
  în școala demo, părinții de clasa a II-a și a IV-a au un test corectat și unul de corectat. Manual: `familie-evaluare-nationala`.
- **📋 Raportul anual de evaluare de la clasa pregătitoare și de la clasa I** (modulul 2 din „Cele cinci module pentru
  școli”; clasa I și trimiterea către părinte cerute de Flavian pe 25.12.2026). Pagina `/clasa/:id/raport-anual`, în meniul
  clasei (**Rapoarte și părinți** → **📋 Raportul anual (CP)** / **(clasa I)**). Structura din Anexele nr. 1 (CP, 49 de
  competențe) și nr. 2 (clasa I, 51 de competențe) la Metodologia de completare și valorificare a rapoartelor descriptive
  de evaluare (OME nr. 6.583/2024): 4 domenii, un singur nivel bifat (nerealizată / realizată cu sprijin / realizată
  independent), punctele tari și aspectele de remediat sau aprofundat, semnătura cadrului didactic. Codurile din anexe sunt
  cele din programele clasei (CLR, MEM, DP, EF), deci răspunsurile copiilor se leagă de competențe prin
  `curriculum/programe/0-*.json` și `1-*.json`. Propunerea (estompată, „I?”) apare doar de la 10 răspunsuri: ≥75%
  independent, 50–74% cu sprijin, sub 50% nerealizată; competențele de observație (👁: mișcarea, igiena, dialogul,
  interesul, scrisul de mână) sunt 15 la CP și 18 la clasa I. Confirmare pe coloană, pe domeniu sau căsuță cu căsuță; se
  tipărește doar ce e bifat de învățător. Raportul final cere toate bifele și textele de la final; o bifă schimbată îl
  readuce la ciornă. **Trimiterea către părinte**: pe raportul final, **📤 Trimite** (sau **📤 Final și trimis părintelui**
  în raport); părintele îl vede și îl tipărește în pagina părinților (`/parinte/:token`, cardul „Raportul anual de
  evaluare”, `GET /api/parinte/:token/raport-anual`) și în aplicația pentru familii (la copil, **📋 Raportul anual**,
  `GET /api/familie/copii/:id/raport-anual`). Trimiterea pune singură bifa „comunicat”; o bifă schimbată sau **retrage**
  ascunde raportul de părinte. Tipărire A4 pe structura anexei (`public/js/raport-anual-tipar.js`, aceeași la învățător și
  la părinte). Doar învățătorul clasei și directorul îl completează. `server/raport-cp.js`, `server/routes/raport-cp.js`,
  `public/js/views/raport-cp.js`, test `test/raport-cp.test.js`; în școala demo, la CP și la clasa I: limbajul confirmat,
  propunerile neconfirmate la cognitiv, trei rapoarte finale, două trimise (unul e al copilului părintelui demo). Anexa 1
  este din documentul CNEE din august 2024 (forma aprobată din Monitorul Oficial n-am putut-o deschide); Anexa 2 este din
  documentul publicat odată cu ordinul (edupedu.ro, 2024). Manual: `elevi-raport-cp`, `familie-raport-anual`.
- **📝 Evaluarea finală la clasele I–IV** (modulul 3a din „Cele cinci module pentru școli”, Flavian, 25.12.2026). Pagina
  `/clasa/:id/evaluare-finala`, în meniul **Clasa mea**, la clasele I–IV. Câte un test final pentru fiecare clasă × materie cu
  test scris (14): CLR și MEM (I, II); LLR, matematică, științe, educație civică (III); plus istorie și geografie (IV), în
  `curriculum/evaluare-finala/<clasa>-<materie>-final.json`. Fiecare item are competențele specifice, lecțiile, nivelul
  cognitiv (cunoaștere, aplicare, raționament), baremul de la maxim la 0, descriptorii FB/B/S/I și pragurile lor; verificate de
  `server/evaluare-finala.js` (`verificaToate`). Textele competențelor generale și specifice, extrase din programele oficiale
  (edums.ro), sunt în `curriculum/competente/*.json`. Dosarul de tipărit: matricea de specificații (competențe × niveluri, cu
  puncte și ponderi), testul și baremul cu descriptorii. Rezultatele: un test pe clasă și materie (`ef_sesiuni`), tabel elev ×
  item cu descriptorul atins colorat, calificativul propus (media descriptorilor: FB = 4 … I = 1; de la 3,5 FB, de la 2,5 B,
  de la 1,5 S) confirmat de învățător (`ef_punctaje.calificativ`), „✔ Confirm calificativele propuse”. Analiza: calificativele,
  itemii, competențele (✅ 75%+, 🟡 50–74%, 🔴 sub 50% de recuperat), măsurile (ciornă după reguli fixe, rescrisă de învățător),
  tipărite pentru comisia metodică (fără nume) și tabelul rezultatelor (cu nume). Rute în `server/routes/evaluare-finala.js`:
  vede oricine are acces la clasă; scriu învățătorul clasei și directorul. Calificativele nu intră singure în catalog. Test
  `test/evaluare-finala.test.js`. Manual: `elevi-evaluare-finala`.

### v131 (publicată pe 25 decembrie 2026)
- **🇷🇴🌍 Povești adevărate** (Flavian, 24.12: „povești din întâmplări reale… despre daci, despre romani… geografie, munți,
  câmpii, agricultură, pădurile, fauna, plantele României… câte 10 pe materie”; 25.12: „cronologic toată istoria noastră”,
  plus cultură generală despre lume — războaiele mondiale, imperii, colonii, America —, religii și Biblia, explicații de
  tipul „cum funcționează”, cu întrebări la final sau doar de ascultat): în aplicația de acasă, **📚 Povești → 🇷🇴 Adevărate**,
  9 teme, 160 de povești: Istoria românilor (40, de la Peștera cu Oase la 1989 și UE), Munți, ape și câmpii, Câmpul și ograda,
  Pădurile, Animalele, Plantele României (câte 10), Istoria lumii (30), Biblia și credințele lumii (20), Cum funcționează? (20).
  Mărimea după clasă (CP: 5 pagini, 3 întrebări; I: 6 și 4; II: 7 și 5; III–IV: 8 și 5). Ecranul: temele ca cartonașe; în temă,
  clasa sau „🕰️ Toate, în ordinea timpului” (istoria are `an` și `ord`). Datele în `public/js/adevarate/` (o temă poate avea
  mai multe fișiere: `fisiere` în `index.js`, încărcate la cerere). Scenele sunt desenate în cod (`adevarate/scene.js`:
  21 de fundaluri SVG — munte, mare, cetate, castel, biserică, deșert, spațiu, atelier… — și personaje emoji care se mișcă:
  `'@munte 🐐^ 🪨'`), stilurile `.ad-*` în `familie.html`. La sfârșit: „💡 Știai că?” și alegerea **❓ Răspund la întrebări**
  (aceleași steluțe și bănuți ca la cărți, prin `/copii/:id/povesti`) sau **🎧 Doar am ascultat**. Vocea
  (Povestitoarea/Povestitorul/Kooli) se face pe server la prima ascultare. Cititorul nu mai taie „2.600 de ani” în două
  propoziții. Testul `test/povesti-adevarate.test.js`. Manual: `familie-povesti-adevarate`.
- **📚 Povestitori noi la poveștile de acasă** (Flavian, 24.12: „vocea lui Kooli din povești e monotonă”; a ales din
  mostre): **Povestitoarea = Anca** (`GRHbHyXbUO8nF4YexVTa`), **Povestitorul = Geo** (`flT7eoDJclYSobTEQL4e`), în
  `server/kooli-voci.json` (P și B), cu setările obișnuite ale vocii, ca în mostre, doar puțin mai rar (0,95). Povestitoarea citește implicit
  (`public/js/povesti-familie.js`, cheia nouă `je:pov-voce2:<copil>`, ca toți să pornească de la ea); Kooli rămâne
  alegere. Nimic înregistrat nu s-a șters: cache-ul `voce_text` e pe id-ul vocii, deci înregistrările vechi (Amalia,
  Leon, Kooli) rămân. Manual: `familie-povesti-voce`.
- **Copia criptată în alt loc din UE** (pentru primul contract cu o școală): în fiecare zi, după copia de pe disc, platforma
  trimite o copie comprimată și criptată (AES-256-GCM) într-o stocare compatibilă S3 din UE (`server/copie-externa.js`,
  semnătură AWS SigV4 fără biblioteci noi; reîncearcă la fiecare oră; nu trimite de două ori aceeași zi). Pornește doar
  cu variabilele `BACKUP_S3_*` și `BACKUP_CHEIE` puse în Render; pașii și restaurarea (`scripts/copie-decripteaza.mjs`) sunt
  în `docs/copie-externa.md`. Administratorul platformei vede în **Platformă → Pregătirea pentru lansare** rândul nou
  **„Copie criptată în alt loc (UE)”** (oprită / ultima copie trimisă / eroarea), iar „Fă o copie acum” o trimite și pe ea.
  Testul `test/copie-externa.test.js`.
- **Arhiva contractului cu școala are 15 documente**: în plus, **12 Model DPIA** (evaluarea de impact, completată de noi
  pentru partea despre platformă), **13 Informarea pentru părinți** și nota internă **14 Catalogul SEAP/SICAP**
  (înregistrarea și textele pachetelor). Anexa 4 descrie copia criptată, Anexa 5 are rândul pentru furnizorul de stocare.
- **🌿 Desenele sălii plantelor** (de la Flavian, ChatGPT: 39 de arhive, 192 de desene): toate 640×640, sub 250 KB, cu
  numele exponatelor; verificate și la ochi (fiecare desen e planta din nume) → 204/204. **Miniaturi**:
  `scripts/muzeu-miniaturi.py` face `public/img/muzeu/<sala>/mic/<exponat>.webp` (160×160, ~5,6 KB); `poza()` le folosește
  în grilă (pe fișă, desenul întreg). O grilă de 50 cere ~0,3 MB în loc de ~5 MB. Importul le face singur; testul
  `test/muzeu.test.js` pică dacă lipsește vreo miniatură. Mai lipsesc 1.307 desene în celelalte 7 săli.
- **🔄 „A apărut o eroare.” la întoarcerea din Scriem** (Flavian, captură la 13:21): era minutul în care Render instala
  v130 (502 de la Render, fără JSON). `api()` din `public/js/familie.js`: o citire (GET) cu 502/503/504 fără mesajul
  nostru se reîncearcă de 4 ori (1,5 s, 3 s, 4,5 s, 6 s); trimiterile nu (să nu se dubleze). Mesajul devine „Aplicația se
  actualizează chiar acum. Mai încearcă peste un minut.” (și în `lectie-animata.js`); ecranul de eroare de acasă are
  „🔄 Încearcă din nou”. Manual: nota din `familie-ajutor`.
- **🏛️ Muzeul: ◀ / Următorul ▶ pe fișa exponatului** (Flavian: „vreau buton de next, să trec la următorul animal, la fel
  la orice sală din muzeu”). `public/js/muzeu.js`: `navFisa` + `vecin` (ordinea sălii, cu filtrul ales, ținut în
  `FILTRU_NAV` de grila sălii); „Următorul” aduce singur bucata următoare de 50; poziția „12 din 200”; glisat
  stânga/dreapta pe fișă (≥60 px). În `fisa` (dinozauri) și `fisaMuzeu` (celelalte săli). Manual: `familie-muzeu`.

### v130 (publicată pe 24 decembrie 2026)
- **🏛️ Muzeul: ecran de încărcare pentru fiecare sală** (Flavian: „pui un loader cu animație ceva frumos, ca utilizatorul
  să nu se plictisească; încarci la fiecare sală de muzeu, nu le încerci pe toate odată”). Sălile au acum ~0,5 MB fiecare
  (dinozaurii ~0,2 MB). `public/js/muzeu.js`: datele unei săli se descarcă doar la deschiderea ei (`citesteJson`, cu
  progres din octeții primiți), apoi rămân în memorie; dacă durează peste 0,2 s, apare ecranul: ușa care se deschide cu
  iconița sălii, ghidul sălii, 6 exponate care plutesc, mesaje care se schimbă („Se aprind luminile în vitrine…”) și bara
  de progres. „← Muzeul” anulează intrarea; fără internet, sala se poate redeschide (încărcarea eșuată nu rămâne ținută
  minte). Fără animații pentru cine a cerut „mișcare redusă”.
  **Pe bucăți de câte 50** (Flavian: „7 secunde nu e ok… primele 50 de exponate și, când ajunge cu scroll-ul la ultimele,
  următoarele 50”): `scripts/muzeu-bucati.mjs` scrie `public/js/muzeu/bucati/<sala>-index.json` (nume, ghid, categorii,
  total) și `<sala>-1.json`, `-2`… (câte 50, în ordinea sălii); fișierele întregi rămân sursa (server, scripturi). La
  deschidere: cuprinsul + primele 50 (~29 KB comprimat la plante, față de ~114 KB sala întreagă; pe internet foarte lent,
  3 s în loc de 7). La derulare (cu ~900 px înainte de capăt): următoarele 50, cu „Se aduc alte exponate…”; un filtru cu
  puține potriviri aduce singur bucăți până se umple ecranul. Jocurile dinozaurilor (duel, „Cine e mai mare?”,
  „Cine ar avea avantajul?”) aduc restul speciilor abia la apăsare. După ce se schimbă o sală:
  `node scripts/muzeu-bucati.mjs` (testul `test/muzeu.test.js` pică dacă bucățile nu sunt la zi). Categoria „Nu e plantă” rămâne cu coral, burete, anemonă
  (Flavian: „lasă așa”).
- **🤖 PRIMII, textele pentru școli:** nu mai pomenesc asistentul AI (pagina „Documente generate”, articolele
  manualului, „Ce e nou” v129, Kooli); documentul rămâne „pregătit și verificat de echipa sKOOLplay”.
- **📄 Termeni și confidențialitate: documentele PRIMII** (Flavian: „treci în termeni și condiții, ca să fim acoperiți”).
  `public/confidentialitate.html`: secțiunea 2 (documentele PRIMII sunt ale școlii; școala e operator, noi persoană
  împuternicită; încărcarea autorizează furnizorii din secțiunea 6, inclusiv AI-ul, ca persoană împuternicită secundară,
  art. 28 alin. (2) GDPR), secțiunea 3 (documentele pot conține date personale; rugămintea să nu se încarce CNP-uri; „Nu
  cerem CNP…” în loc de „nu păstrăm”), secțiunea 6 (rând nou Anthropic pentru ciornele PRIMII: ce ajunge la el, fără
  antrenare, păstrare limitată), secțiunea 7 (documentele PRIMII, ca datele școlii). `public/termeni.html`, secțiunea 3:
  paragraful „Documentele proiectului PRIMII”. Data actualizării: 24 decembrie 2026 (`public/legal/operator.js`).
  **De verificat de un jurist** înainte de folosirea butonului pe documentele școlilor (și o clauză în contractul cu școala).
  Tot în politică: Render „pe servere din UE (Frankfurt)” (Flavian) și rândul nou ElevenLabs (salutul pe nume din aplicația
  de acasă primește prenumele copilului; transcrierea verifică doar vocea lui Kooli, nu a copiilor).
- **🔍 Căutare în lista lecțiilor animate** (Flavian: „vreau să adaugi search bar la lecții aici”): `alegeLectia` din
  `public/js/lectie-animata.js` are o bară de căutare (titlu + materie + mascotă, fără diacritice, toate cuvintele),
  combinată cu filtrul „Clasa ta / Toate lecțiile”; fără rezultate, un mesaj (la clasa aleasă: îndemn spre „Toate lecțiile”).
- **⚡ Kooli Fulger: toate episoadele pe perioada testării** (Flavian: „deschide toate episoadele acum pe test”).
  `/api/testare` spune dacă platforma e în testare (`PENTRU_TESTARE` din `server/cufar.js`, adică `CUFAR_TREPTAT` nepornit),
  iar `raftBenzi` deschide atunci toate cele 10 episoade, cu nota „🧪 Pe perioada testării…”. La lansare (`CUFAR_TREPTAT=1`)
  revine singur calendarul: câte un episod în fiecare luni, din 21 decembrie 2026.
- **📝 Contractul cu școala + anexele GDPR** (Flavian: „un contract între noi și școală, cu anexe de GDPR… să fim safe din
  toate punctele de vedere”): sursele în `docs/contract-scoli/` (contractul, Anexele 1–7, ghidul, formularul cu datele
  firmei, două note interne), datele firmei în `docs/contract-scoli/date-furnizor.json` (`{{camp}}` în surse; gol =
  „[de completat: …]”), arhiva Word: `python3 scripts/contract-scoli.py <dosar>` (pandoc + python-docx, stil A4 în
  `docs/contract-scoli/stil.docx`). Citările legale sunt verificate doar din surse secundare (legislatie.just.ro nu
  răspundea pe 24.12.2026): le confirmă juristul. Pachetul „O clasă”: 30 de elevi (Flavian), și în `server/licente.js`
  (pachetul existent se actualizează singur; licențele deja acordate rămân cum sunt).

### v129 (publicată pe 24 decembrie 2026)
- **🏛️ Muzeul meu: cel puțin 200 de exponate în fiecare sală** (Flavian: „200 de exponate reale în fiecare sală, nimic
  inventat”). Dinozauri 211 specii (`public/js/dinozauri/specii.json`), Animalele lumii 200, Lumea plantelor 204,
  Arheologia 200, Spațiul 204, Roci și cristale 201, Satul de demult 203, Invențiile 200 (`public/js/muzeu/*.json`):
  1.623 în total (înainte 124). Ce nu era sigur a rămas afară (ex. Salina Praid, închisă în 2025; Caloianul; inventatori
  români cu fapte nesigure). Ilustrațiile: `public/img/muzeu/imagini.json` (`node scripts/muzeu-imagini.mjs`) spune ce
  desene există; restul exponatelor apar cu emoji (fără loc gol). Fosilele din România: „în Transilvania” (nu doar
  Hațeg). Vocea faptelor noi: după 18 ian. (credite).
- **📚 Date de exemplu în Contabilitate (școli adevărate).** Flavian, pe live, în școala lui: „🕐 Plata cu ora, ALOP,
  CFP, bugetul sunt goale, totul e gol; pune niște date, ca să înțeleg ce documente merg unde”. Pe live nu există școala
  demo (`SEED_DEMO=0`). Acum administratorul platformei, în fișa școlii (🏫 Școli → școala), are cardul **„📚 Date de
  exemplu (contabilitate)”**: „📚 Încarcă date de exemplu (contabilitate)” (alege contul în numele căruia apar aprobările,
  implicit directorul) și „🗑️ Șterge datele de exemplu”. Datele sunt cele din demo (`server/seed-demo.js`, refăcut cu
  funcțiile `…Pentru(c)`, comune demo-ului și exemplului: `incarcaExemplu`), cu texte „exemplu” / „EXEMPLU-…” peste tot;
  persoanele de la plata cu ora și salarii sunt profesorii școlii (sau „Profesor Exemplu N”), fără conturi noi, fără
  pontaj, echipă PRIMII sau setări CFP. Un modul în care școala are deja date se sare. Evidența: tabelul `date_exemplu`
  (tabelul și cheia fiecărui rând pus), ca ștergerea să scoată doar acele rânduri (`server/date-exemplu.js`); se pune o
  singură dată; totul într-o tranzacție. Pe cele 8 pagini (plata cu ora … documentele biroului) apare banda „📚 Aici sunt
  date de exemplu, ca să vedeți cum arată fluxul. Le șterge administratorul platformei.” (`public/js/date-exemplu.js`).
  Articol nou: `birou-date-exemplu`; note în `birou-alop-flux`, `birou-cab-buget`. Test: `test/date-exemplu.test.js`.
- **⬇️ Descărcările nu mai blochează aplicația.** Flavian: la „⬇️ Toate orele” (🕐 Plata cu ora) aplicația „a rămas
  în gând” și au apărut „litere chinezești”. Butoanele erau linkuri simple (`<a href="/api/…csv" download>`): unde
  `download` nu e respectat (aplicația instalată Capacitor, browserele încorporate), adresa se deschidea ca pagină peste
  aplicație, fără întoarcere, iar Capacitor (pe Android) o trimite ca `text/html` cu scriptul lui injectat (CSV-ul apărea
  ca text stricat). Acum toate linkurile `<a download>` spre `/api/` din aplicația școlii trec prin `public/js/descarca.js`:
  fetch cu contul, butonul arată „⏳ Se pregătește fișierul…”, fișierul se salvează din octeții primiți (BOM-ul UTF-8
  rămâne: diacriticele în Excel), eroarea serverului apare ca mesaj, iar după 60 s cererea se oprește. În aplicația
  instalată: versiunea nouă din magazine are pluginurile native `@capacitor/filesystem` și `@capacitor/share`, așa că
  fișierul se scrie în memoria temporară a aplicației și se deschide „Partajează” al telefonului (Salvează în Fișiere,
  Drive, e-mail); renunțarea nu arată alt mesaj. Versiunile vechi, fără pluginuri: „Partajează” al browserului unde se
  poate, altfel un mesaj că fișierul se salvează din versiunea nouă sau din browser. Fără permisiuni noi pe telefon. Statul „toate” are acum
  numele `plata-cu-ora-AAAA-LL-toate.csv`. Serverul: exporturile se fac în 1–8 ms pe datele demo; la rapoarte, un interval
  uriaș (1000–9999) e refuzat pe loc (înainte: 290 ms de calcul). Articol: `birou-pco-aprob`. Teste: `test/descarca.test.js`,
  `test/pco.test.js`.
- **✍️ Lecție nouă: „Desenăm literele de mână” (CP, `cp-desenam-litere-mana`).** Flavian: „Daaa, îmi place direcția”.
  Pas nou în lecțiile animate, `urm: { litere, bine, inca }` (`public/js/urmarire-litera.js`, literele din `cursiv.js`, ca
  în „Scriem”): Bipo scrie litera pe liniatura de caiet (animat), apoi copilul o urmărește cu degetul (punctul verde,
  săgețile); „✅ Gata!” dă 1–3 steluțe (acoperire și cât s-a scris pe alături), cu lauda sau „Mai încearcă” (după 3
  încercări merge mai departe); „👀 Arată-mi cum”, „🧽 Șterge”, „Mai departe ➜” (nu blochează lecția). Merge și pe
  telefonul ținut vertical (tabla rotită). Literele: i, u, n, m, o, a, e, A a, M m, O o. Vocile: după 18 ian. (credite).
  Plus două lecții de continuare: `cp-desenam-litere-mana-2` (bucle înalte: c, t, d, l, b, h, k, f, L l, D d) și
  `cp-desenam-litere-mana-3` (cu coadă și cu semne: r, s, v, p, g, j, z, ă, â, î, ș, ț): toate literele mici ale alfabetului
  (fără q, w, x, y, care au lecția lor la clasa I).
  Testul: `test/urmarire-litera.test.js`.
- **✍️ Literele de mână în lecțiile despre litere.** Cerut de Flavian („le pui litere de tipar; ei trebuie să învețe
  întâi literele de mână: d mic de mână, D mare de mână, toate literele”). Fontul **Playwrite România** (OFL, după
  scrisul de școală din România, cu ș și ț cu virgulă; `public/css/fonturi/playwrite-ro-400.woff2`, 59 KB). Pe tablă,
  `mana: true` scrie textul de mână, `mana: 'si'` pune pe cartonaș tiparul și dedesubt aceeași literă de mână, iar
  `card.mana` adaugă pe „Ține minte” un rând de mână care nu se citește cu voce (`public/js/lectii-animate/scris-de-mana.mjs`).
  Lecțiile: CP (vocalele, consoanele 1 și 2, „Desenăm literele de tipar”), clasa I (toate cele 14 lecții „Literele …”,
  „Alfabetul”, „Copiem, transcriem”): literele noi apar de tipar și de mână, una lângă alta; la „De mână, m mic se scrie…”
  litera de pe tablă e acum cea de mână; la transcriere, textul „de mână” e scris de mână. Replicile (și deci vocile) au
  rămas identice. Articol: `clasa-lectii-animate`. Testul: `test/scris-de-mana.test.js`.
- **📁 PRIMII: documentele de bază ale proiectului, fiecare la locul lui.** Cerut de Flavian („nu văd deloc anexele,
  contractul, bugetul, graficul de activități”). În „📁 Documentele proiectului” (fila din 🎯 PRIMII și pagina
  `/scoala/:id/documente` a personalului), sus: Contractul de finanțare, Anexele contractului (mai multe fișiere),
  Bugetul proiectului, Graficul de activități, Cererea de finanțare, fiecare cu „✓ Încărcat” / „Încă neîncărcat”,
  butonul „⬆️ Încărcați” (pune fișierul direct la locul lui) și versiunile vechi păstrate în listă. Dedesubt, „Alte
  documente ale proiectului” (decizii, procese-verbale, prezență, rapoarte, MATE, altele). ✏️ schimbă titlul sau locul
  (cel care l-a încărcat, directorul, coordonatorul). Lista documentelor de bază: `DOCUMENTE_CHEIE` din
  `server/routes/primii.js` (aștept lista completă de la Flavian). Articole: `scoala-primii-documente`, `birou-documente`.
- **🤖 PRIMII: „Documente generate”.** Fila nouă (și în „📁 Documentele proiectului” la personal): școala trimite modelul
  (draftul) unui document și ce trebuie să conțină, apoi vede starea (Trimis → În lucru → Gata), mesajul echipei și
  „⬇️ Descărcați documentul gata”; o cerere „Trimis” se poate retrage. Fără buton de AI pentru școli; pagina, articolele,
  „Ce e nou” și Kooli nu mai pomenesc asistentul AI (Flavian, 24 dec.: „scoate”), iar în termeni nu adăugăm rândul despre
  trimiterea documentelor către furnizorul de AI (Flavian: „scoate ambele”). Administratorii platformei
  au pagina **🎯 Cereri PRIMII** (`/platforma/primii`, cu numărul cererilor noi în meniu; la fiecare cerere nouă pleacă și un email către
  echipă, la `EMAIL_ECHIPA`): cererile tuturor școlilor,
  modelul, documentele proiectului școlii, starea, mesajul și încărcarea documentului gata. Aceleași reguli ca la
  documente (PDF, Word, Excel, 15 MB, 300 MB pe școală, socotite împreună). **🤖 Ciorna cu Claude, doar pentru
  administratori** (`server/primii-generare.js`, `server/office.js`): „🤖 Generează cu AI” la o cerere → „⏳ Se generează…”
  (în fundal, cel mult 3 minute; pagina se reîmprospătează singură; cererea trece la „În lucru”). Claude primește modelul,
  nota și documentele proiectului (PDF ca document; .docx/.xlsx/.odt/.ods citite ca text; .doc/.xls vechi nu se pot citi),
  cel mult 15 MB de PDF și 300.000 de caractere de text; ce a rămas pe dinafară apare sub ciornă. Scrie doar din documente,
  cu „[de completat]” (evidențiat cu galben în Word) unde lipsesc date; nu inventează nume, sume, date, IBAN-uri, semnături.
  Rezultatul e un document Word (și pentru modelele Excel, deocamdată), pus ca ciornă: „⬇️ Descarcă ciorna”, „De verificat”
  (observațiile lui Claude), „✅ Trimite școlii” (devine documentul gata, starea „Gata”) sau încărcarea unui fișier corectat.
  Școala nu vede niciodată ciorna. Fără cheia `ANTHROPIC_API_KEY` butonul explică și nu se trimite nimic; o generare odată
  pe cerere, cel mult `PRIMII_LIMITA_ZI` (30) pe zi; modelul: `PRIMII_MODEL`. Articole: `scoala-primii-documente-generate`,
  `birou-documente-generate` (pentru școli). Testele: `test/primii-cereri.test.js`, `test/primii-generare.test.js`.
- **💼 Meniul școlii: grupurile „Contabilitate” și „Biroul școlii”.** Cerut de Flavian: paginile de contabilitate nu
  mai stau înșirate în meniu. Grupul **💼 Contabilitate** (Plata cu ora, ALOP și CFP, Bugetul și CAB, Plăți OPME,
  Forexebug, Salarii EduSAL, Rapoarte) și grupul **🗂️ Biroul școlii** (🏠 Panoul biroului, Pontaj, Documentele biroului)
  se deschid în jos cu un clic pe titlu (▾), stau deschise singure pe paginile lor și țin minte cum le-a lăsat omul.
  Pe pagina unui modul, sus, apar filele grupului (ca materiile înainte de joc), ca să treci la alt modul fără meniu.
  Același model la ambele grupuri, și cu meniul strâns (doar iconițe), și pe telefon (filele se derulează). Accesul nu
  s-a schimbat: profesorii au doar Pontaj și Plata cu ora (fără grupuri), personalul de proiect doar Biroul școlii (fără
  Documentele biroului) și „📁 Documentele proiectului” (fostul „Documente”). Pașii „Meniu → …” din articolele biroului
  numesc acum grupul; „👉 Arată-mi” deschide singur grupul când luminează o pagină din el; ghidul de pornire arată cele
  două grupuri. Articol nou: `birou-meniu-grupuri`. Codul: `grupMeniu` și `fileGrup` în `public/js/app.js`.
- **🎭 Emoții la fiecare replică în lecțiile animate.** Profesorul lecției are o emoție animată la fiecare replică (înainte,
  78% din replici, explicațiile de la tablă, rămâneau cu poza nemișcată): curios sau bucuros când explică, gânditor la
  „Atenție” / „Ține minte”, bravo la „Așa este!”, curios la întrebări. Regula: `public/js/emotii-replici.mjs`.
- **🔤 Literele rostite românește.** O literă singură (în lecții, în întrebările din jocuri, în povești, la Kooli) se
  spune ca la abecedar: consoanele cu „â” (bâ, câ, dâ, fâ, gâ, hâ, jâ, kâ, lâ, mâ, nâ, pâ, râ, sâ, șâ, tâ, țâ, vâ, zâ),
  literele rare cu numele lor (chiu, dublu ve, ics, i grec). Nu se schimbă: cuvintele de o literă („a”, „o”, „e”),
  numeralele romane („clasa I”, „secolul X”), litera clasei („clasa I B”), unitățile („5 m”), prescurtările („T. rex”,
  „P.S.”) și lecțiile de limbi străine. Afișarea rămâne aceeași; doar vocea primește litera scrisă cum se spune
  (`public/js/litere-rostite.mjs`). „B b” de pe tablă se spune „bâ mare, bâ mic”, iar semnele de calcul în cuvinte
  („ori”, „minus”, „împărțit la”; scorul „2 - 1” → „2 la 1”). Lecțiile de litere CP și clasa I au vocile noi (23 de
  lecții, 23 dec.); celelalte se refac pe rând, iar până atunci se aude înregistrarea de dinainte.
- **📚 Kooli știe tot conținutul platformei**, cu cifrele exacte numărate din datele ei: câte lecții sunt pe fiecare clasă
  și disciplină (de exemplu 46 de lecții de matematică la clasa a IV-a, toate cu Aprofundată și Completă), titlurile lor,
  câte întrebări are banca, jocurile de la clasă și de acasă, poveștile, cărțile, muzeul, meseriile și celelalte; știe pe
  larg ÎR, literația, PRIMII (și „Despre finanțare”) și biroul școlii. Fără AI, răspunde exact la „Câte … sunt?”.
  Articol nou: „Ce știe Kooli, asistentul, și cum îl întreb?”. `server/catalog-asistent.js`, `test/catalog-asistent.test.js`.
- **🏙️ Orașul sKOOLplay și 🏡 Strada personajelor (acasă).** „Orașul Isteț” se numește acum „Orașul sKOOLplay”
  (id-ul jocului rămâne `oras`, deci stelele, meseriile, garajul și insignele rămân). Cu trenul de la Gară se ajunge pe
  Strada personajelor (4 × 6, deschisă din prima zi): Gara personajelor, Piața personajelor, Caruselul și 21 de case, a lui
  Kooli (cu Kooli-ul ales de copil: băiat sau fată) și ale celor 20 de mascote ale materiilor, fiecare în culorile
  personajului, cu firma „Casa lui …” și personajul la ușă (țopăie când te apropii). În casă: salutul animat, replica
  personajului (text, fără voce nouă), „📚 Lecțiile lui …” (drumul pe materia lui) și „❓ Întrebarea lui …” (din materia lui,
  pe clasa copilului; 1 bănuț pentru un răspuns bun, o dată pe zi la fiecare casă, cel mult 5 case pe zi). După un răspuns
  bun în toate casele: insigna și abțibildul „Prietenul personajelor”. Articolul `familie-oras`; codul:
  `server/oras-case.js`, testele în `test/oras.test.js`.

### v128 (publicată pe 23 decembrie 2026)
- **👷 De-a meseriile: 25 de meserii și 50 de niveluri (acasă)**. Meserii noi: 🦷 dentist, 📚 bibliotecar, 🌲 pădurar,
  ⚓ marinar, 🎭 actor, fiecare cu uniforma și insigna ei. Fiecare meserie are acum 50 de niveluri, în 5 trepte de câte 10
  (🧰 de bază, 🥉 bronz, 🥈 argint, 🥇 aur, 💎 diamant); la fiecare treaptă, o abilitate nouă (socoteli în doi pași, ochi de
  expert, grupe și împărțeli, detectivul meseriei), iar nivelurile 10, 20… sunt „🏆 Tura mare”. Până la 12 sarcini pe tură,
  numere în programa clasei, cronometrul nu scade sub 20 s. Insigne la 5, 10, 20, 30, 40, 50. Nivelurile 1–10 au rămas la
  fel, cu stelele copiilor. Alegerea nivelului: file pe trepte.
- **💰 O singură monedă acasă: bănuții** (decizia lui Flavian, 23 dec. 2026). Orice răspuns bun aduce bănuți, cu limită pe
  zi în fiecare joc; cu ei se cumpără orice, din orice joc. Bătălia Culorilor: cristalele au devenit bănuți (1 la 1,
  `mutaCristale` la pornire), Laboratorul dă 1 bănuț la fiecare răspuns bun, cel mult 10 pe zi; armele, abilitățile și
  costumele costă bănuți. Magazinul meu: leii rămân doar la casă (socoteala restului); clientul servit perfect aduce
  1 bănuț (cel mult 10 pe zi); produsele (3–25), decorul (2–12) și magazinele noi (Fructăria 40, Jucăriile 75) costă
  bănuți; leii strânși au trecut în bănuți, 20 de lei = 1 bănuț, rotunjit în sus (`mutaLei`). Cufărul: cheile nu se
  mai cheltuie; la fiecare 3 chei strânse se mai alege un joc (`de_ales`, `urmatorul_la`). Animăluțul: gustări cu
  bănuți (🍎 2, 🥕 3, 🍪 5, 🧁 8 bănuți; 10–40 de puncte de creștere), cel mult 3 pe zi. Grădina: o sămânță costă
  1 bănuț, prima din zi e în dar. 💰 peste tot în loc de 🪙. Articol nou: `elevi-banuti-acasa`.
- **🌐 Jocul în direct cu prietenii** (acasă): părintele îl poate opri din ⚙️ Setări; jocurile pe rând și cu familia rămân.
- **🇪🇸🇮🇹 Lecții animate în spaniolă și italiană** (clasa I, cu Feni): salutul și culorile, ca la franceză și germană.
- **⚔️ Duel live părinte–copil (acasă)**: fiecare pe telefonul lui, în același cont de familie. Părintele: zona părintelui →
  „⚔️ Provoacă-l pe … la duel” → domeniul; copilul primește invitația oriunde e în aplicație. Copilul: „Cu familia” →
  Mama / Tata / Bunica / Bunicul → „📱 Pe telefoane diferite (live)”; invitația apare pe celelalte telefoane ale familiei,
  iar părintele joacă fără PIN. Telefonul părintelui e recunoscut după tokenul duelului. Întrebări de la clasa copilului,
  ca la duelul live cu prietenul; nu intră în scorurile și insignele dintre prieteni (ghidul lui Kooli: `server/date/asistent.md`).
- **📘 Manualul aplicației** în platformă: articole pas cu pas pentru toate paginile, cu căutare (și fără diacritice).
- **„❔ Cum fac?”** sus, pe fiecare pagină: articolele paginii pe care sunteți.
- **Kooli** răspunde din manual și pune linkurile spre articole.
- **👉 Arată-mi**: la fiecare articol, aplicația deschide pagina potrivită și luminează, pas cu pas, butonul de apăsat.
- **▶️ Vezi clipul**: 76 de articole au un clip scurt, făcut automat pe școala demo (și pe familia demo): butonul luminat,
  cursorul care îl apasă și textul pasului jos. Din manual și din „❔ Cum fac?”; nu pornește singur și se descarcă doar la
  apăsare. Vocea lui Kooli vine după credite.
- **Clipurile se refac singure înainte de publicare**: la fiecare PR spre `platforma`, GitHub Actions
  (`.github/workflows/clipuri-manual.yml`) reface clipurile ale căror pași s-au schimbat și le pune pe ramura PR-ului.
- **🏠 Ajutorul pentru părinți**: capitol nou în manual, „Aplicația pentru acasă (părinți)” (14 articole, `art-familie.js`), și
  butoanele **📘 Ajutor** (zona părintelui) și **📘 Cum încep?** (ecranul de intrare) în aplicația de acasă, cu căutare și clipuri.
- **Profesorii clasei**: la „+ Profesor”, lista are doar profesorii și directorul (contabilitatea și secretariatul nu mai
  apar, oricum nu puteau fi adăugați).
- **🧭 Ghidul de pornire, refăcut**: pentru profesor, un tur prin ce contează la clasă: deschide un joc (Quiz Arena), arată o
  lecție animată chiar peste pagină, apoi planul zilei, cărțile, steluțele și mascota, uneltele, temele și raportul.
- **🐣 Mascota clasei**: „✏️ Schimbă mascota” (alt animăluț sau alt nume, cu același progres).
- **Teme pentru acasă la clasa pregătitoare**: se aleg lecțiile CP (și la biletul de ieșire și la fișele de lucru).
- **Povești de noapte bună (acasă)**: cele 8 povești cu dragoni au desenul dragonului (pe raft, la „Noapte bună” și pe
  paginile unde apare, în locul emoji-ului) și câte 8 sunete blânde: la fiecare atingere se aude altul.
- **🏛️ Muzeul meu, sala dinozaurilor (acasă)**: fiecare dintre cele 40 de specii are sunetul ei („🦖 Cum se auzea?” sau
  atingerea pozei), făcut după ce știu cercetătorii (cu gura închisă, ca păsările și crocodilii), fără răgete de film.
  Toate cele 40 de specii au acum ilustrația lor, realistă (în sală, pe fișă, în „Duelul uriașilor”, „Cine e mai mare?”
  și „Cine ar avea avantajul?”), în locul emoji-ului.
- **🏛️ Muzeul meu, celelalte 7 săli (acasă)**: 37 dintre cele 84 de exponate scot un sunet adevărat („🔉 Cum se aude?”
  sau atingerea pozei): animalele (zimbrul, lupul, balena…), satul (fântâna cu cumpănă, moara, colindul), invențiile
  (tiparul, telefonul vechi, avionul din 1903), peștera, vulcanii noroioși, grâul, Apollo 11. Cele care nu scot sunet
  (o piatră, o statuetă) nu au butonul. Promptul pentru pozele sălilor: `docs/prompt-muzeu-sali.md`.
  Toate cele 84 de exponate au acum ilustrația lor (în sală, pe fișă și în „Cine sunt eu?”), în locul emoji-ului:
  640×640 px, webp, ~79 KB fiecare (originalele aveau 1,9 MB).
- **Kooli cu poza lui peste tot**: în jocurile copilăriei jucate acasă „cu Kooli” (etichete, mesaje, „Joci cu Kooli”), la
  poveștile citite și în asistent apare poza lui Kooli, nu 🤖. O imagine care nu se încarcă (fără internet) nu mai arată „X”:
  pozele personajelor trec pe rezerva lor (în final poza lui Kooli, păstrată și offline), celelalte se ascund. Testul
  `test/imagini.test.js` pică dacă o cale de imagine trimite la un fișier lipsă sau dacă 🤖 apare lângă Kooli.
- **📱 Butonul „Înapoi” pe Android (aplicația pentru familii)**: închide fereastra deschisă, apoi duce la ecranul de
  dinainte; pe primul ecran trimite aplicația în fundal, nu o închide.
- **⚽ Opționalele de sport (lecții animate)**: Ora de fotbal (CP–IV), Minibaschet și Minihandbal (III–IV), Viitorii
  olimpioni (IV): 127 de lecții după programele opționalelor (reguli, mișcarea explicată, siguranță, fair-play), cu bănci de
  întrebări pe trei niveluri. Se aleg ca orice lecție opțională, din lista lecțiilor clasei.
- **Fișele pentru ședință**: mesajul și observațiile se salvează în cont și se văd de pe orice calculator; observațiile
  unui copil apar și pe fișele tipărite pentru toată clasa.
- **🧾 ALOP și CFP**: cheltuielile, de la propunere la plată, cu viza CFP, aprobarea directorului, registrul vizelor și
  execuția pe articole bugetare. În școala demo: 10 dosare inventate, în toate stările (3 pe proiectul PRIMII).
  Fiecare dosar se poate lega de un proiect (câmpul „Proiectul” la propunere sau „🎯 Proiectul” în fișa dosarului).
- **📊 Rapoarte** (Biroul școlii, pagina `/scoala/:id/rapoarte`): rapoarte interne de lucru pentru contabilitate, doar din
  ce e trecut în platformă, pe o lună sau pe un interval (cel mult 24 de luni). **Pe luni**: ALOP pe faze (propuneri,
  angajamente aprobate, lichidări, ordonanțări aprobate, plăți, după data pasului), sumele pe surse și articole bugetare
  cu indicatorul din CAB și angajamentele fără cod, loturile OPME, orele PCO (aprobate / neaprobate), pontajul pe
  persoane, variabilele EduSAL și totalurile statului primit. **Pe proiect** (PRIMII): cheltuielile legate de proiect
  (angajat, ordonanțat, plătit, rămas, pe articole și pe luni), pontajul echipei de proiect, documentele pe categorii.
  „⬇️ Pentru Excel” (CSV cu `;` și BOM) și „🖨️ Tipărește”; pe raport scrie „Raport intern de lucru; nu înlocuiește
  raportările oficiale (Forexebug, EduSAL).” Drepturile sunt cele ale paginilor de unde vin datele (coordonatorul și
  responsabilul financiar PRIMII văd doar pontajul și documentele, din „⏱️ Pontaj” → „📊 Raportul proiectului”).
  Articole noi: `birou-rapoarte-luni`, `birou-rapoarte-proiect`.
- **🗄️ Documentele biroului** (pagina `/scoala/:id/documente-birou`, în meniu pentru director, secretariat și
  contabilitate): documentele școlii pe categorii (State de plată, Contracte, Decizii, Adrese și corespondență, Altele,
  plus categoriile proprii adăugate de director sau secretariat) și pe luna la care se referă. Filtru pe categorie și
  lună, descărcare, cine a încărcat și când. Aceleași reguli ca la documentele proiectului: PDF, Word sau Excel, până la
  15 MB, verificate după semnătura fișierului, 300 MB pe școală. Fiecare își șterge documentele; directorul, pe toate.
  Le văd toți cei din birou (directorul, secretariatul, contabilitatea); profesorii și personalul de proiect nu.
  Articole noi: `birou-documente-birou`, `birou-documente-categorii`.
- **✍️ Semnarea pontajului** (⏱️ Pontaj → „Pontajul tuturor”): directorul semnează luna unei persoane („✍️ Semnează
  pontajul”) sau a tuturor celor nesemnați („✍️ Semnează pontajul tuturor”). Se păstrează orele semnate și amprenta lor
  (SHA-256); starea pe persoană: nesemnat / semnat de … la … / „⚠️ Modificat după semnare” („✍️ Semnează din nou”).
  Luna semnată e blocată pentru persoană (nu se adaugă și nu se șterg ore) până la „↩️ Retrage semnătura” (cu motiv
  opțional, în Jurnal). Starea apare în exportul CSV al pontajului și în 📊 Rapoarte → Pe luni. Semnătură internă, în
  platformă, nu semnătură electronică calificată (scris pe pagină). Articol nou: `birou-pontaj-semnez`.
- **📑 Bugetul și CAB**: creditele aprobate pe sursă și articol, cu istoricul modificărilor; disponibilul (credite −
  angajat − în curs de angajare); viza CFP pe angajament nu trece peste credite; codul și indicatorul angajamentului
  din CAB pe fiecare dosar (amintite la plată); lista „De făcut în CAB” (angajamente fără cod, recepții neînregistrate,
  plăți fără cod); descărcare CSV ca tabel de lucru. Articole noi în manual: `birou-cab-buget`, `birou-cab-coduri`.
- **💸 Plăți (OPME)**: ordonanțările aprobate se pun în loturi de plăți (o sursă de finanțare = un cont plătitor),
  verificate înainte de Forexebug: IBAN și CUI cu cifrele de control, contul școlii la Trezorerie, suma, codul din CAB.
  Lotul: pregătit → trimis în Forexebug (cu numărul) → plătit (dosarele ALOP trec la „Plătit”, cu OP-ul completat).
  Borderou de tipărit și CSV ca tabel de lucru (nu fișierul OPME). Articol nou: `birou-opme-lot`.
- **📅 Forexebug**: calendarul raportărilor pe an. Formularele le trece contabilul (cod, lunar / trimestrial / anual,
  ziua termenului); lista „obișnuită” se adaugă la cerere, marcată „de verificat”. Termenul trece de pe weekend și
  de pe sărbătorile legale pe următoarea zi lucrătoare. Pentru fiecare perioadă: depus / validat / respins (cu numărul și motivul); alerte pentru întârzieri și
  termenele din următoarele 5 zile. Reconcilierea: plățile din ALOP pe lună, sursă și articol, lângă sumele
  raportate, cu diferențele în roșu. Articole noi: `birou-forexebug-calendar`, `birou-forexebug-reconciliere`.
  În ianuarie pagina se deschide pe anul trecut (termenele pe decembrie și cele anuale); din februarie, pe anul în curs (v150).
- **💶 Salarii (EduSAL)**: variabilele lunii pe persoane (concediu de odihnă, medical, fără plată, absențe, modificări de
  spor și de încadrare; orele PCO aprobate apar singure). Luna: în lucru → trimisă contabilității → preluată în EduSAL
  (blocată; se poate redeschide). Statul primit din EduSAL se lipește ca tabel (Nume; Brut; Net; Ore PCO; Zile CO;
  Zile CM) și se verifică: nepotriviri cu variabilele, nume negăsite, persoane lipsă, brut schimbat cu peste 15% fără
  motiv. Din statul verificat, dosarul ALOP pentru salarii. Articole noi: `birou-salarii-variabile`, `birou-salarii-stat`.
- **🇪🇸 Limba spaniolă și 🇮🇹 limba italiană** (extracurricular, ca franceza și germana): aceleași 8 teme la clasele I–IV
  (salutul, culorile, numerele, animalele, familia, corpul, mâncarea, școala), în lecții, în jocuri și acasă; substantivele
  cu articol (spaniola din Spania, italiana standard), plus întrebarea despre articol. Vocile înregistrate es/it vin
  odată cu creditele de voce. Articol nou: `clasa-limbi-straine`.
- **🎤 Repetă după mine (acasă)**: la lecțiile de limbi străine, după răspuns, „🎤 Spune și tu”: copilul repetă cuvântul,
  aplicația spune „Bravo!” sau „Aproape! Mai încearcă” (cel mult 3 încercări, fără penalizare). Vocea copilului e
  recunoscută doar pe dispozitiv (Web Speech API cu `processLocally`), nu se înregistrează, nu se salvează și nu se
  trimite nicăieri; unde dispozitivul nu poate asculta local, butonul nu apare. Părintele îl oprește din ⚙️ Setări
  („🎤 Repetarea la microfon”, pornit implicit). Articol nou: `elevi-repeta-microfon`.

### v127 (publicată pe 23 decembrie 2026)
- **Conturi pentru secretariat, contabilitate și personal de proiect**:
  - nelimitate și fără locuri de profesor în licență;
  - au doar Biroul școlii, Pontajul, Plata cu ora (în afară de personalul de proiect) și Documentele.
- **Directorul e gratuit** în licență dacă nu predă la o clasă.
- **⏱️ Pontaj**: orele lucrate pe zile; conducerea, secretariatul și contabilitatea văd tot și descarcă pentru Excel.
- **🕐 Plata cu ora**: orele trecute de cadrul didactic, aprobarea directorului, fișa individuală, statul pentru EduSAL,
  cadrele didactice asociate.
- **Pagina publică „Despre sKOOLplay”** și paginile pentru motoarele de căutare (robots.txt, sitemap.xml).
- În școala demo: conturile secretariat@scoala-demo.ro și contabil@scoala-demo.ro.

### v126
- Numărul versiunii jos, în dreapta, și lângă „Dezvoltat de Digitality”. Când apare o versiune nouă, eticheta devine
  portocalie: o atingeți și aplicația se actualizează.
- Lista școlilor primare și gimnaziale (cu CIF), plus „Nu vă găsiți școala?”: școlile noi sau particulare se adaugă cu
  numele și CIF-ul.
