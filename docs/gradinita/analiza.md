# sKOOLplay pentru grădiniță: analiză și plan

Cerut de Flavian pe 27.12.2026: extindem aplicația pentru copiii de 3–6 ani, în două produse separate, „ca și cum le-am vinde separat”. Școala nu încarcă nimic de la grădiniță, iar grădinița nimic de la școală.

Analiza s-a făcut cu patru cercetări în paralel. Rapoartele complete, cu surse, sunt în același dosar:

- [A. Curriculumul și evaluarea oficială](A-curriculum-evaluare.md) (OMEN 4.694/2019, RFIDT 2024, portofoliul, Raportul descriptiv)
- [B. Conducerea grădiniței, piața și concurența](B-conducere-piata.md)
- [C. Aplicația de acasă pentru 3–6 ani](C-acasa-3-6-ani.md) (cercetarea despre ecrane, interfața, modulele, costul vocii)
- [D. Ce avem deja în cod și cum separăm](D-cod-existent.md)

Marcaje folosite în rapoarte: ✅ text oficial citit, 🟡 lege consolidată neoficială, 🟠 presă, ❓ neverificat. Câteva site-uri au fost blocate în sesiunea de cercetare (legislatie.just.ro, edupedu.ro, site-urile concurenților). Unde scrie „neverificat”, trebuie confirmat înainte să construim pe acel punct.

---

## 1. Pe scurt

1. **Două produse, două pagini, același cont.**
   - **sKOOLplay Acasă 3–6 ani** (pentru părinți): o pagină separată pentru copil, în care totul e citit cu voce.
   - **sKOOLplay Grădinița** (pentru director și educatoare): o pagină separată de administrare.
   - Autentificarea, contul de părinte, plata și vocea lui Kooli rămân comune. Codul fiecărui produs stă în dosarul lui și se încarcă doar după ce s-a ales produsul.
2. **Curriculumul există, dar e un cadru, nu o programă.** Flavian are dreptate:
   - nu există discipline, manuale, orar sau note;
   - educatoarea alege temele și proiectele.
   - Sunt însă fixe:
     - cele 5 domenii de dezvoltare și cele 6 teme anuale;
     - momentele zilnice obligatorii (întâlnirea de dimineață, „Momentul poveștilor” de 10–15 minute, joaca liberă);
     - o listă oficială de documente;
     - **Raportul descriptiv** de la sfârșitul grupei mari (OME 6.584/2024), făcut de educatoare împreună cu consilierul școlar și încărcat pe platforma ministerului.
3. **Grădinița pierde cel mai mult timp cu prezența și banii legați de ea.**
   - Din prezența zilnică se calculează:
     - contribuția la hrană (în jur de 19–22 lei pe zi, după localitate);
     - „Masă sănătoasă” (16,5 lei pe zi în 2026);
     - stimulentul educațional (265 lei pe lună, condiționat de prezență);
     - restituirile.
   - Azi se notează de 2–3 ori pe hârtie și se calculează în Excel.
   - Urmează la timp pierdut:
     - comunicarea cu părinții pe WhatsApp, fără reguli;
     - meniul și alergiile;
     - portofoliile și raportul de la final.
4. **Acasă, un copil de 3–6 ani nu are nevoie de mult timp, ci de o idee bine spusă.**
   - Cercetarea susține:
     - sesiuni scurte, cu adultul alături: OMS și pediatrii americani recomandă cel mult o oră pe zi la 2–5 ani;
     - o idee pe zi, reluată în zilele următoare;
     - mișcare;
     - o întrebare pe care părintele i-o pune copilului seara.
   - Nu ajută: recompensele promise, reclamele, redarea automată și presiunea pusă pe copil.
5. **Mult conținut se refolosește:**
   - 100 de povești CP (bune direct pentru 5–6 ani);
   - 12 cărți de ascultat;
   - „Știai că?” CP, cu voce 100%;
   - Muzeul (animale, dinozauri, plante);
   - 351 de planșe simple;
   - 157 de sunete reale;
   - emoțiile animate ale personajelor;
   - zeci de mii de propoziții deja înregistrate cu vocea lui Kooli.
6. **Concurența nu acoperă cerințele statului român.**
   - Platformele românești (Kinderpedia, de la 49 € pe lună, și altele mai mici) se adresează privatului și facturării.
   - Niciuna nu pornește de la RFIDT, portofoliul educațional, pregătirea Raportului descriptiv, stimulentul educațional sau „Masă sănătoasă”.
   - Aplicațiile mari pentru familii (Khan Academy Kids, Lingokids) nu au limba română.
   - Avantajul nostru: majoritatea grupelor de stat sunt **structuri ale școlilor**, iar cel care cumpără e **directorul școlii**, adică clientul nostru de acum.
7. **Vocea e principalul cost la Acasă, dar e mic.**
   - Primul an de conținut nou înseamnă ~300.000–400.000 de credite, sub 7% din plafonul notat.
   - Creditele se reînnoiesc pe **18 ianuarie 2027**. Până atunci putem face tot ce nu cere voce nouă.

---

## 2. Ce înțeleg din cerere (de confirmat)

- **„Două branch-uri”** înseamnă două ramuri ale aplicației, adică două produse. Nu înseamnă două depozite sau două ramuri git care trăiesc separat.
  - Codul stă în aceeași aplicație, în dosare separate: `public/js/mici/`, `public/js/gradinita/`, `server/gradinita*.js`.
  - Fiecare produs are un comutator, oprit pe live până e gata. Publicăm ca până acum.
  - Așa nu dublăm autentificarea, plățile și vocea și nu riscăm ca o reparație să ajungă doar într-un produs.
- **Vârstele.**
  - Acasă: 3, 4, 5 și 6 ani. Pentru 3 ani accentul cade pe povești, cum ai spus.
  - La grădiniță: grupa mică (3–4), grupa mijlocie (4–5) și grupa mare (5–6). „Grupa pregătitoare” e denumirea veche a grupei mari.
  - Copiii de 6 ani din grupa mare pot alege, prin părinte, între interfața mică și clasa pregătitoare.

---

## 3. Produsul 1: sKOOLplay Acasă 3–6 ani

### 3.1 Cum intră copilul
- La adăugarea copilului, părintele răspunde întâi la **„Câți ani are?”**: 3, 4, 5, 6 sau „merge la școală”. Pentru 3–6 ani primește interfața mică. Pentru școală alege clasa, ca acum.
- Salvăm doar vârsta, nu data nașterii (minimizarea datelor).
- Nivelul se poate schimba oricând. Aplicația poate **propune** trecerea mai departe („jocurile de 4 ani par ușoare”), dar nu o face singură.

### 3.2 Ecranul copilului
- Fără text pe butoane: desene mari și vocea lui Kooli la fiecare atingere. Un buton „ureche” repetă instrucțiunea.
- **„Hai să începem!”** pornește *poteca zilei*: 3–4 pași ghidați (o idee, o poveste, un joc, „ce am aflat”).
- **5 căsuțe** pentru joaca liberă: Povești, De ce?, Joacă, Animale, Colorăm.
- **🌙 Povestea de noapte**, doar audio, cu ecranul care se stinge treptat.
- Un **soare care apune** în locul cronometrului. Cu 2 minute înainte de final, Kooli anunță „încă o joacă”, iar jocul început se termină, nu se taie.

### 3.3 Modulele (12)

| # | Modul | Pe scurt | Vârstă |
|---|---|---|---|
| 1 | ☀️ Ideea zilei | poteca de 3–4 pași, o temă pe săptămână | 3–6 |
| 2 | 📖 Povestea zilei | 2–4 min la 3 ani, 4–6 la 4 ani, 6–8 la 5–6 ani, cu 1–2 întrebări cu imagini | 3–6 |
| 3 | ❓ De ce? | clipuri de 45–120 s, ca la desene animate: o singură idee cauzală și o pauză în care copilul ghicește („De ce plouă?”, „De ce dormim?”) | 4–6 (3 ani: 45 s) |
| 4 | 🧼 Rutinele mele | spălatul pe mâini, dinții, îmbrăcatul, somnul, masa; făcute *în realitate*, pe cântec | 3–6 |
| 5 | 😊 Ce simt eu | emoțiile pe fețele personajelor, „respirația balon”, împărțitul jucăriilor | 3–6 |
| 6 | 🚦 Am grijă de mine | strada, aragazul, apa, „m-am pierdut”, pastilele; ton calm, fără imagini de accident | 3–6 |
| 7 | 🐾 Muzeul cel mic | ~60 de animale, ~15 dinozauri, ~20 de plante și fructe; sunetul real și 2–3 propoziții scurte | 3–6 |
| 8 | 🔢 Numărăm și potrivim | numărat prin atingere (1–3, 1–5, 1–10), forme, culori, mare și mic | 3–6 |
| 9 | 👂 Jocul sunetelor | rime, silabe bătute din palme, sunetul de început (fără citit) | 4–6 |
| 10 | ✏️ Degețelul isteț | trasee cu degetul, unește punctele, fișă de tipărit pereche | 4–6 |
| 11 | 🧩 Gândesc | sortare, perechi, „ce lipsește?”, „ce urmează?”, ordinea în 3 imagini | 3–6 |
| 12 | 🎨 Colorăm + 🎵 Cântă și mișcă-te | planșele simple cu pensula care nu iese din contur; statuile muzicale, „mergi ca un urs” | 3–6 |

Raportul C descrie minut cu minut o zi de 15 minute (săptămâna „Apa”, ziua „De ce plouă?”) și versiunile de 3 ani și de 5–6 ani.

### 3.4 Cum îi rămâne copilului ceva după 10–15 minute
- **O idee pe zi, o temă pe săptămână.** Temele urmează cele 6 teme anuale ale grădiniței, deci copilul aude acasă aceleași lucruri ca la grupă.
- **Reluare:** ideea revine a doua zi dimineață („Ieri am aflat…”), apoi după 3, 7 și 14–21 de zile, în jocuri și întrebări.
- **Seara, părintele primește un rând:** „Azi: de ce plouă. *Întrebați-l:* unde se duce apa din băltoacă?”, plus un sfat de un minut. Mesajele scurte către părinți (programul READY4K) au avut efect măsurat asupra cititului.
- **Duminica:** „Săptămâna lui [nume]”, cu tema, cele 5 idei, desenele lui și o activitate fără ecran.

### 3.5 Ce NU facem la 3–6 ani
- Fără bănuți, magazin, cufere cu surprize sau „cumpărături” pentru copil.
- Fără clasamente, chat, microfon deschis, redare automată, serii de zile sau notificări către copil.
- Fără sunete de eșec sau X roșu: după 2 încercări vine un indiciu, după 3 Kooli arată răspunsul.
- Fără sânge, moarte, monștri sau prădători care își prind prada. Dinozaurii „au trăit demult, demult”, fără asteroidul în flăcări.
- **Fără mesaje de vânzare în fața copilului.** Copilul aude doar „Gata pe azi! Ne vedem mâine.” Oferta Premium merge la părinte: în rezumatul de seară sau după *poarta părintelui*.
  - Poarta părintelui: ține apăsat 3 secunde pe lacăt, apoi o sarcină scrisă pe care un copil care nu citește nu o poate face („Atinge numărul *șaizeci și opt*”), sau PIN-ul.
  - Toate cele trei cercetări au ajuns separat la aceeași concluzie. Le susțin regulile Apple pentru aplicațiile de copii, ghidurile UE pentru minori din 2025 și recomandarea RFIDT ca la 2–5 ani ecranul să fie folosit *împreună cu un adult*.

### 3.6 Ce refolosim și ce cost are

| Ce avem | Cum îl folosim | Voce nouă |
|---|---|---|
| 100 de povești de noapte CP | direct la 5–6 ani; o parte scurtate la 4 ani | trebuie generată (azi e sub 1%) |
| 12 cărți de ascultat CP | „Povestea zilei” la 4–6 ani | de verificat |
| „Cum funcționează?” | modelul pentru „De ce?” | — |
| „Știai că?” CP | la 5–6 ani; „Știai că… mic” (un fapt de cel mult 12 cuvinte) la 3–4 ani | 100% pentru cele existente |
| Muzeul | ecranele rămân; un strat nou de date simple pentru ~95 de exponate | ~20.000–30.000 |
| 351 de planșe simple + pensula cuminte | „Colorăm”, fără bănuți; desenele merg în „Galeria mea” | 0 |
| 157 de sunete reale | Muzeul cel mic, „Ce animal face așa?”, clipurile „De ce?” | 0 |
| Emoțiile animate (22 de personaje) | „Ce simt eu” | 0 |
| Vocea lui Kooli | o **bancă fixă de replici** pentru cei mici (instrucțiuni, laude, indicii), refolosită peste tot | ~12.000–20.000 |

### 3.7 Ordinea de lucru (cu creditele de voce în minte)

| Faza | Ce | Voce nouă | Când |
|---|---|---|---|
| 0 | Pagina separată, întrebarea despre vârstă, poarta părintelui, timpul și ritualul de final, ecranul principal, „Gândesc” și „Numărăm” cu ce e deja înregistrat, Colorăm, Muzeul cel mic doar cu sunete, poveștile CP pentru 5–6 ani | ≈ 0 | se poate începe acum |
| 1 | Banca de replici a lui Kooli pentru cei mici (~300–400 de propoziții) | 12.000–20.000 | după 18.01.2027 |
| 2 | Ideea zilei + „De ce?”: primele 8 săptămâni (40 de zile) | 50.000–60.000 | |
| 3 | Rutine, emoții, siguranță; 3–4 cântece | 20.000–30.000 (cântecele, separat) | |
| 4 | Muzeul cel mic + „Știai că… mic” | 25.000–40.000 | |
| 5 | Jocul sunetelor + Degețelul isteț | 5.000–8.000 | |
| 6 | Povești noi pentru 3 și 4 ani | 180.000–250.000 | la final |

---

## 4. Produsul 2: sKOOLplay Grădinița (conducere și educatoare)

### 4.1 Pentru cine și cum se cumpără
- **Trei tipuri de clienți:**
  - grădinițe de stat cu personalitate juridică (de la 250 de copii, după Legea 141/2025);
  - **structuri de grădiniță ale școlilor**, majoritatea, unde cumpără directorul școlii;
  - grădinițe private (~8,6% dintre copii).
- La stat, banii sunt puțini, dar abonamentul intră în achiziția directă. Părinții **nu** pot fi puși să plătească platforma.
- Piața: ~512.000 de preșcolari, ~39.000 de educatoare, 1.130 de grădinițe independente și ~9.100 de secții. Prognoza e de **−28,8% copii până în 2030**, cu comasări de grupe.

### 4.2 Modulele, în ordinea valorii

| # | Modul | Ce rezolvă | Efort |
|---|---|---|---|
| 1 | **Prezența zilnică, notată o singură dată** → calculul lunar al hranei și al restituirilor + tabele de lucru pentru contabilitate, DAS (stimulentul educațional), „Masă sănătoasă”, Programul pentru școli | cea mai mare pierdere de timp; tarifele și regulile se configurează pe localitate | mediu |
| 2 | **Comunicarea cu părinții:** anunțuri, cereri de absență și învoire, „cine îl ia azi”, avizul epidemiologic (obligatoriu din 11.01.2026 după mai mult de 3 zile de absență), confirmarea de citire, ore liniștite | înlocuiește WhatsApp-ul de lucru; refolosește „Legătura cu părinții” | mic–mediu |
| 3 | **Meniul săptămânal cu alergeni + alergiile fiecărui copil**, vizibile doar personalului care are nevoie | OMS 1456/2020; date de sănătate, acces restrâns | mic |
| 4 | **Jurnalul de observații** pe cele 5 domenii (RFIDT): o notă rapidă pe copil, eventual o poză, rezumat pe copil | baza pentru Fișa de apreciere, portofoliu și Raportul descriptiv; caietul nu are format oficial | mediu |
| 5 | **Portofoliul digital** (2–6 produse pe an, permis explicit în format digital) + **ciorna Raportului descriptiv**: lista celor 50 de indicatori, bifați **de educatoare**, comentarii pornite de la observații | munca din mai–iunie; ciorna e marcată „nu este documentul oficial” | mediu |
| 6 | **Planificarea:** cele 6 teme pe an, proiectele (cel mult 7, de cel mult 5 săptămâni), săptămâna pe cele trei categorii de activități, alertă de „echilibru al domeniilor”, **bibliotecă de activități** din conținutul nostru (dinozauri, animale, muzeu, povești) | lipsește o bancă oficială de activități; regulile sunt clare | mediu |
| 7 | **Raportul zilei pentru părinți:** masa, somnul, starea, ce am făcut | refolosește modulul de la școală | mic |
| 8 | **Înscrieri și reînscrieri:** tablou de lucru (cereri, documente, criteriile din OME 4.018/2024 modificat), liste de afișat. SIIIR rămâne sistemul oficial | sezonier, trebuie gata înainte de mai 2027 | mediu |
| 9 | **Galeria foto cu acord pe fiecare copil** (alți părinți nu descarcă, se șterge la sfârșitul anului) | doar după ce funcționează acordurile | mediu |
| 10 | **Tabloul directorului:** prezența pe grupe, personalul și turele, termenele DSP, ISU, ARACIP, registrele comisiilor | după modulele 1–3 | mediu |
| 11 | **Puntea spre Acasă:** tema săptămânii de la grupă devine „ideea zilei” acasă, plus 1–2 activități pentru părinte | leagă produsele **fără să le amestece codul**; nimeni pe piață nu face asta | mic |

**Jocurile la grupă.** La grădiniță ecranul nu e pentru fiecare copil. Ce merge:
- „Momentul poveștilor” pe tablă, cu poveștile citite de Kooli;
- clipurile „De ce?” proiectate;
- „Statuile” și jocurile de mișcare;
- „Muzeul cel mic” la tablă.

Toate pornesc educatoarea, nu copilul.

### 4.3 Ce NU facem la Grădinița
- Nu completăm SIIIR, platforma ministerului pentru Raportul descriptiv sau viitorul portofoliu digital al ministerului. Oferim doar tabele de lucru și ciorne pe care le transcrie omul.
- Nu ghicim formulare oficiale. Exporturile se numesc „tabel de lucru”, fără antet de minister.
- Un joc nu bifează automat „Realizat” sau „Nerealizat”. Bifează educatoarea, eventual pornind de la o sugestie.
- Fără clasamente, comparații sau „sub media grupei”. Metodologia interzice ierarhizarea prin portofoliu, iar RFIDT nu sunt un test.
- Nu prezentăm RFIDT părinților ca diagnostic („copilul e în urmă”).
- Nu scriem cu AI jurnalul copilului ca și cum ar fi observația educatoarei.
- Fără geolocalizare, fără strângere de bani de la părinți (cadouri, fondul grupei) și fără notificări noaptea.
- Datele: grădinița e operatorul, noi suntem împuterniciți. Avem nevoie de contract (art. 28 GDPR), găzduire în UE, acces pe roluri, acord separat pentru poze și, probabil, o analiză de impact (DPIA). Aceasta e deja pe lista „Înainte de primul contract”.

### 4.4 Primele trei luni, propuse

| Luna | Ce |
|---|---|
| 1 | Grădinița, grupele, importul copiilor din Excel, invitarea părinților; prezența; comunicarea; meniul și alergiile; grădinița demo |
| 2 | Calculul hranei și al restituirilor + tabelele de lucru; jurnalul de observații; primele rapoarte pentru director |
| 3 | Planificarea și biblioteca de activități; portofoliul; ciorna Raportului descriptiv (gata înainte de mai–iunie 2027); înscrierile; pilot cu 3 grădinițe (una de stat, o structură a unei școli client, una privată) |

---

## 5. Arhitectura: cum ținem produsele separate

**Separat pe fiecare produs:**
- pagina proprie (`/mici`, `/gradinita`) și dosarul de cod propriu;
- CSS, manifest și preîncărcări proprii;
- intrare proprie în service worker și în lista de fișiere fără internet;
- rutele `/api/gradinita/...` și tabelele proprii;
- articolele de manual proprii, încărcate doar de pagina lui.

**Comun:** autentificarea, contul de părinte și Premium, plata, licențele, vocea lui Kooli, legătura cu părinții, raportul zilei, calendarul anului, asistentul Kooli (cu un public nou), datele muzeului, planșele și sunetele.

**Nu atingem regulile școlii.**
- Grupele nu intră în tabela claselor. Copilul de acasă primește un câmp nou (`nivel`, `varsta`), iar clasa rămâne neatinsă.
- Motivul: presupunerea „clasele 0–4” apare în ~20 de locuri, iar schimbarea ei ar atinge datele școlilor.

**Verificare automată (teste noi):**
- paginile școlii nu cer niciun fișier din `js/mici/` sau `js/gradinita/`, și invers;
- tabletele școlii nu primesc fișierele grădiniței;
- pagina `/mici` pornește cu cel mult ~150 KB.

**Comutatoarele** `GRADINITA` și `ACASA_MICI` rămân oprite pe live până la lansare, ca celelalte.

Detaliile tehnice și riscurile sunt în raportul D.

### Pas comun înainte de amândouă (fundația)
1. Câmpul `nivel` și `varsta` pentru copii; întrebarea „Câți ani are?” la adăugarea copilului.
2. `type` în organizațiile utilizatorului; trimiterea adultului pe pagina potrivită după autentificare.
3. Paginile goale `/mici` și `/gradinita`, cu service worker, lista fără internet și testele de separare de mai sus.
4. Comutatoarele, oprite.

---

## 6. Ce trebuie hotărât (Flavian)

1. **Ce facem întâi?**
   - Recomand fundația, apoi **Acasă faza 0** (nu cere voce nouă și se poate testa cu copii reali), în paralel cu **Grădinița luna 1** (prezența și comunicarea).
   - După 18 ianuarie, când vin creditele, intrăm în fazele cu voce.
2. **Premium la 3–6 ani:**
   - Cât timp e gratuit (propun 10 minute) și ce aduce Premium (15–20 de minute, povestea de noapte, săptămânile tematice, fișele)?
   - Oferta merge **doar la părinte**, nu la copil.
3. **Fereastra Premium de la CP–IV**, făcută la cererea ta: în ea, copilul de 6–10 ani apasă „Cheamă un părinte”. Cercetarea recomandă și aici ca oferta să meargă la părinte. O lăsăm așa sau o trecem la părinte?
4. **Povestea de noapte** intră în timpul zilnic sau e separată? Propun separat, doar audio.
5. **Kooli pentru cei mici:** același Kooli, cu replici mai scurte (mai ieftin, vocea există), sau un personaj nou, „mai mic”? Propun același Kooli.
6. **Cântecele:** voce înregistrată de un om sau muzică generată? Vocea sintetică cântă slab.
7. **Cine verifică științific** clipurile „De ce?” și textele de siguranță: o educatoare, un specialist?
8. **Numele:** de exemplu „sKOOLplay Mic” pentru acasă și „sKOOLplay Grădinița” pentru instituții.
9. **Prețul pentru grădinițe:** pe grădiniță, pe grupă sau pe copil? Structurile de grădiniță ale școlilor care sunt deja clienți intră în licența școlii sau se plătesc separat?
10. **Pilotul:** ai grădinițe (de stat, structură a unei școli, privată) cu care putem testa în februarie–martie?

### Răspunsurile lui Flavian (27.12.2026)
1. Ordinea: DA (fundația, Acasă faza 0, Grădinița luna 1). Vocea: un cont nou, tot cu 6 milioane de credite.
2. Premium la 3–6 ani: da; gratuitul primește și **o poveste pe săptămână din Premium**, ca să vadă ce pierde. Oferta doar la părinte.
3. Fereastra Premium de la CP–IV rămâne cum e.
4. Povestea de noapte: separată, doar audio, la început. În plus: statistici detaliate de utilizare în panoul platformei.
5. Același Kooli, care poate apărea „mai mic” pentru cei mici.
6. Cântecele: întâi muzică generată; dacă nu e bună, voce de om.
7. Verificarea: o educatoare.
8. Prețul pentru grădinițe: nehotărât.
9. Pilot: da, Flavian are grădinițe.

## 7. Ce rămâne de verificat pe teren
- Lista completă a celor „18 documente” ale educatoarei (scrisoarea metodică 2025–2026) și ce s-a schimbat în 2026–2027.
- Cine strânge azi banii de hrană la stat și pe ce cale (numerar, POS, Ghișeul.ro); ce format cer DAS-urile pentru stimulentul educațional.
- Dacă plafonul de 22 lei pe zi pentru hrană e normă națională sau locală.
- ROFUIP 5.726/2024 (regulamentul unităților de învățământ) pentru preșcolar: catalogul, condica, comisia metodică; dacă formatul electronic e acceptat.
- Numele platformei CNPEE pentru Raportul descriptiv și calendarul înscrierilor 2027–2028.
- Ce propoziții pentru numere, culori și laude există deja înregistrate (`scripts/voci-texte.mjs colecteaza`).
