# After-school: ce oferă aplicațiile din România și din străinătate și ce poate adăuga sKOOLplay

*Analiză de produs pentru Flavian. Data: 28 decembrie 2026. Autor: agent de cercetare (analiză desk, fără interviuri).*

> **Cum am lucrat.** Am pornit de la ce există deja în aplicație (manualul `public/js/manual/art-after-school.js`, `SARCINI.md`, `docs/manual-aplicatie.md`) și de la analiza noastră anterioară (`docs/privat/F-after-school.md`, 27.12.2026), pe care nu o repet: aici adaug comparația pe funcții și lista de lucru. Informațiile despre concurenți vin din rezultatele căutării web (Capterra, GetApp, G2, Software Advice, paginile producătorilor). Paginile producătorilor nu s-au putut deschide direct (rețeaua sesiunii a blocat, de exemplu, mybrightwheel.com și mykidreports.com), deci lucrez pe extrasele căutării. Ce nu am putut verifica e marcat **(din cunoștințe, neverificat)**. Prețurile sunt de pe agregatoare și se schimbă des: se verifică înainte de orice ofertă.

---

## 1. Ce avem deja (pe scurt)

Produsul **after-school** (comutatorul `AFTER_SCHOOL`, oprit pe live), portalul `/after-school`, cu manual separat:

| Zonă | Ce face azi |
|---|---|
| **Organizare** | personalul cu roluri (administrator, animator, recepție, contabilitate); grupele; copiii cu clasa (CP–IV) și școala, adăugați de mână sau din Excel; date minime despre copil (fără CNP, dată de naștere, adresă) |
| **Prezența** | zilnică, cu absențele anunțate de familie trecute singure; tabelul lunar, cu tipărire și export pentru Excel |
| **Sosirea și plecarea** | ora sosirii, plecarea cu persoana care vine după copil; lista persoanelor autorizate; atenționare dacă persoana nu e pe listă (nu blochează); „Cine îl ia azi” anunțat de familie |
| **Temele** | pe copil și pe materie (după clasă): gata / parțial / rămâne pentru acasă, cât ajutor, notă pentru familie, „Nu are teme”; fără note și fără comparații |
| **După teme** | jocul pe echipe cu întrebări pe clasa fiecărui copil (grupă amestecată CP–IV), 15 minute, steluțe ale echipei care nu se salvează; **120 de activități fără ecran** („💡 Idei după teme”) |
| **Familia** | pagina părinților fără cont (link + QR pe bilet): anunțuri, cereri (absență, învoire, cine îl ia), meniul cu alergenii, prezența, orele de azi, „📚 Temele de azi”; **🌙 Raportul de seară** (propunere AI cu Haiku 5.5, fără nume, verificată de animator, 2 întrebări pentru drum și „10 minute acasă”) |
| **Masa** | meniul săptămânii (prânz, gustare), alergiile copiilor, atenționarea „⚠️ Alergii la meniul de azi” |
| **Puntea spre acasă** | codul centrului (zile de Premium pentru familie), legarea copilului în aplicația familiei, creditele centrului (de confirmat: 10 credite = o lună gratuită) |
| **Demo** | after-school-ul demo „Ghiozdanul vesel”, cu bara demo |
| **Din platforma școlii** | lecțiile CP–IV și cele 19 jocuri pe echipe |

**De lămurit în cod:** în cerință scrie că after-school-ul are „situația lunară de plată”. În `SARCINI.md` (punctul E) situația lunară e făcută pentru **grădinița privată**, iar la after-school scrie „Plata lunară la after-school rămâne pentru mai târziu”. Propunerea P1-4 de mai jos pornește de la a doua variantă.

**Ce lipsește față de piață (pe scurt):** notificări (email/telefon), preluarea organizată pe școli și ore, PIN/QR la predare, încasările after-school-ului, înscrierile și lista de așteptare, opționalele (cluburile) cu orar și plată separată, programul de vacanță, registrul incidentelor și al medicamentelor, ture și raportul copii/adult, raportul lunar pentru familie, gamificarea pe termen lung (dincolo de jocul de 15 minute).

---

## 2. Tabel comparativ: aplicații × funcții

Legendă: ✅ are (găsit în surse) · ◐ parțial / doar în unele planuri · — nu are (după ce am găsit) · ? neclar · **(c)** = din cunoștințe, neverificat.

| Aplicație (țara) | Check-in/out | Preluare autorizată (PIN/QR) | Preluare de la școli / transport | Facturare și plăți | Înscrieri și listă de așteptare | Opționale / cluburi | Teme | Raport zilnic către părinți | Comunicare | Incidente / medicamente | Personal (ture, raport copii/adult) | Conținut educativ / jocuri | Română | Preț de pornire |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **WhatsApp + Excel + bancă** (RO, status quo) | — | — | — | manual | — | — | manual | manual | ✅ (haotic, risc GDPR) | — | — | — | ✅ | gratuit |
| **Kinderpedia** (RO) | ✅ (timp real) | ? | ? | ✅ facturi automate, plăți | ◐ **(c)** | ? | ◐ (studiu de caz, fără flux de teme) | ✅ jurnal **(c)** | ✅ | ? | ? | — | ✅ | ~61 €/centru/lună (Starter, lunar); −20% anual |
| **Zarina CRM** (RO) | — | — | — | ◐ remindere, integrare Oblio | ✅ CRM înscrieri | ? | — | ◐ rapoarte | ✅ | — | — | — | ✅ | nepublicat |
| **Brightwheel** (SUA) | ✅ QR, PIN, chiosc | ✅ listă autorizați, alerte sosire/plecare | ? | ✅ recurente, taxe, remindere, subvenții | ✅ **(c)** | ◐ sesiuni de tabără | — | ✅ cu poze | ✅ | ✅ **(c)** | ✅ ratio **(c)** | ◐ curriculum preșcolar **(c)** | — | la cerere (estimat 2–4 $/copil/lună) |
| **Procare / SchoolCare Works** (SUA) | ✅ chiosc, tabletă | ✅ **(c)** | ◐ „drop-off/pick-up tracking” | ✅ plăți electronice | ✅ | ? | — (neconfirmat) | ✅ | ✅ | ✅ **(c)** | ✅ **(c)** | — | — | ~49 $/lună (GetApp) / la cerere |
| **EZChildTrack** (SUA) | ✅ PIN, ecuson, biometrie | ✅ autorizați pe mobil | ◐ „pick-up lane” (marketing) | ✅ pe program sau pe zile, vacanțe | ✅ | ◐ drop-in | — | ? | ✅ | ◐ alergii, medical | ✅ pontaj personal | — | — | la cerere |
| **Playground** (SUA) | ✅ | ✅ **(c)** | ? | ✅ | ✅ acte digitale | ? | — | ✅ **(c)** | ✅ | ? | ✅ staffing | — | — | la cerere; are versiune gratuită |
| **Lillio (fost HiMama)** (CA) | ✅ | ✅ **(c)** | — | ✅ | ✅ listă de așteptare | — | — | ✅ daily sheets | ✅ | ✅ **(c)** | ◐ | ✅ planuri de lecții, curriculum FunShine (preșcolar) | — | la cerere |
| **Sawyer** (SUA) | ◐ prezență participanți | — | — | ✅ plăți, rambursări | ✅ formulare, familii care revin, **marketplace** | ✅ (esența produsului) | — | — | ✅ mesaje pe clasă | — | ◐ | — | — | 129 $ / 199 $ / 399 $ pe lună |
| **ActivityHero** (SUA) | ◐ | — | — | ✅ | ✅ **marketplace** + widget pe site-ul centrului | ✅ | — | — | ◐ | — | — | — | — | 49 $/lună (doar marketing) sau comision ~15% pe înscriere |
| **Jackrabbit Class** (SUA) | ✅ | ◐ **(c)** | — | ✅ Jackrabbit Pay | ✅ **(c)** | ✅ (clase) | — | — | ✅ | ? | ◐ | — | — | 49 $ / 89 $ (aplicație cu marca centrului) / 245 $ pe lună |
| **Amilia SmartRec** (CA) | ✅ | ? | — | ✅ cupoane, reduceri | ✅ înscriere la fața locului | ✅ | — | — | ✅ sondaje | ? | ? | — | — (FR/EN) | 99 $ / 499 $ pe lună |
| **iClassPro** (SUA) | ✅ | ? | — | ✅ | ✅ | ✅ (sport, dans, înot) | — | — | ✅ | ? | ? | — | — | de la 139 $/lună |
| **KidCheck** (SUA) | ✅ | ✅ **etichetă cu cod pereche + QR**, persoana care vine trecută pe etichetă | — | — | — | — | — | — | ◐ | ◐ alergii pe etichetă | — | — | — | 25 $ / 45 $ / 60 $ pe lună (o stație) |
| **Pikmykid** (SUA) | ✅ | ✅ | ✅ **coada de mașini, autobuz urmărit, „dismissal”** | — | — | — | — | — | ✅ | — | — | — | — | 1.750–3.750 $/an/școală |
| **ClassDojo** (global, folosit și în RO) | — | — | — | — | — | — | ◐ portofoliu | ◐ Class Story | ✅ | — | — | ◐ puncte și recompense (acasă cu Plus) | ◐ | gratuit; Plus 7,99–69,99 $ (variabil) |
| **Khanmigo** (global; ajutor la teme cu AI) | — | — | — | — | — | — | ✅ **ghidează, nu dă răspunsul** | — | — | — | — | ✅ (Khan Academy, EN) | — | 4 $/lună, până la 10 copii |
| **sKOOLplay after-school** (RO) | ✅ | ◐ listă + atenționare, fără PIN/QR | — | — (pentru mai târziu) | — | — | ✅ **pe copil și materie** | ✅ **AI, verificat de om, cu 2 întrebări și 10 minute acasă** | ◐ anunțuri + cereri, fără notificări | — | ◐ roluri, fără ture | ✅ **jocuri pe echipe CP–IV, 120 de activități, lecții, 19 jocuri** | ✅ | pachet (de stabilit) |

**Ce se vede din tabel:**
1. Toți cei mari (Brightwheel, Procare, EZChildTrack, Playground) sunt **administrativi**: prezență, predare, bani, acte. **Niciunul nu are temele ca obiect și niciunul nu are conținut educativ pentru școlari.**
2. A doua familie (Sawyer, ActivityHero, Jackrabbit, Amilia, iClassPro) e despre **înscrieri și cursuri opționale**, cu marketing (marketplace, widget pe site, aplicație cu marca centrului). Asta e o zonă în care noi nu avem nimic.
3. A treia familie (KidCheck, Pikmykid) e **siguranța la predare**: etichete cu cod pereche, QR, coada de la ieșirea din școală. E simplu de copiat și foarte vizibil pentru părinți.
4. Ajutorul la teme cu AI (Khanmigo) e ieftin (4 $/lună) și are regula „nu dă răspunsul”. Nu există nimic similar în română, pe programa CP–IV.
5. În România, after-school-ul are de ales între Kinderpedia (generalistă, gândită pentru grădinițe) și WhatsApp + Excel.

---

## 3. Avantajele noastre

1. **Temele pe copil și pe materie, după programa românească.** Niciun concurent nu le are.
2. **Conținut educativ în română, original, pe clasa fiecărui copil:** lecțiile CP–IV, jocul pe echipe în grupă amestecată, 19 jocuri, 120 de activități fără ecran. Concurenții americani nu au nimic pentru școlari; Kinderpedia nu are jocuri.
3. **Raportul de seară scris cu AI și verificat de om**, cu „2 întrebări pentru drum” și „10 minute acasă”. În piață am găsit doar AimyPlus și illumine cu rapoarte AI (în engleză, `F-after-school.md` [35]).
4. **Același copil la școală, la after-school și acasă** (puntea spre acasă, codul centrului). Concurenții se opresc la ușa centrului.
5. **Preț în lei, cu un singur pachet**, în timp ce Sawyer, Jackrabbit, Amilia cer 49–499 $/lună, iar Pikmykid 1.750–3.750 $/an doar pentru predare.
6. **Date minime și fără WhatsApp** (argument GDPR): prenume, nume, clasă, școală; fără CNP.
7. **Reguli de etică vizibile:** fără clasamente, fără vânzare către copil. Pentru un părinte român, asta se poate spune în ofertă.

---

## 4. Lista de propuneri

Sortată după prioritate. **Tip:** 🎮 gamificare / educativ · 🗂️ administrare · 📣 marketing și vânzare. **Cui îi folosește:** M = managerul centrului, A = animatorul/profesorul, P = părintele, C = copilul. **Efort:** mic (≤ 3 zile), mediu (1–2 săptămâni), mare (> 2 săptămâni).

### P1 — de făcut primele (aduc clienți sau îi țin)

| # | Nume | Ce face | De ce atrage clienți | Tip | Efort | Dependențe |
|---|---|---|---|---|---|---|
| P1-1 | **🔔 Notificările centrului** (email + notificare pe telefon, PWA) | Părintele primește, după ce alege: „A sosit la 12:40”, „A plecat la 17:50 cu bunica”, „Raportul de seară e gata”, anunțurile. Fără conținut sensibil în notificare. Ore de liniște. | P: liniștea „a ajuns?” fără să sune. M: mai puține telefoane. E funcția pe care Brightwheel o pune pe prima pagină. | 🗂️ | mediu | e deja trecută în `SARCINI.md` ca „pentru mai târziu”; e baza pentru P1-2, P1-3, P1-4 |
| P1-2 | **🚶 Tura de preluare de la școli** | Listă pe școli și ore de ieșire (orarul pe zile al fiecărui copil: luni 11:50, marți 12:45), cu excepțiile zilei („l-a luat mama”, „serbare, iese la 13:30”, „Școala altfel”). Însoțitorul bifează pe telefon „preluat” pe drum; ce n-a fost bifat iese în roșu la ora de ieșire. Sosirea în centru se completează singură. | M și A: e durerea zilnică nr. 1 (5 școli × 4 clase). P: notificarea „preluat de la Școala 12 la 12:10”. Pikmykid cere 1.750–3.750 $/an doar pentru ieșirea din școală. | 🗂️ | mediu | P1-1 (notificarea); refolosește „Sosire și plecare” |
| P1-3 | **🔐 Codul de predare (PIN sau QR)** | Fiecare persoană autorizată primește un cod de 4 cifre sau un QR (pe pagina familiei). La plecare animatorul scanează sau tastează codul; dacă se potrivește, plecarea se notează singură, cu numele persoanei. Varianta „cod de o zi” pentru cineva care vine o singură dată, trimis de părinte din pagina lui. Ca până acum: aplicația atenționează, nu blochează. | P: siguranță vizibilă, „ca la bancă”. M: argument de vânzare la ziua porților deschise. KidCheck și Brightwheel au exact asta. | 🗂️ | mic–mediu | lista persoanelor autorizate (există) |
| P1-4 | **💳 Încasările after-school-ului** | Abonament lunar pe program (complet / scurt / doar teme), masa pe zile din prezență (cu regula reportului, ca la grădiniță), opționale (P2-1), reducere pentru frați, avans. Pe pagina familiei: „Cât aveți de plată”, cu IBAN și referință. Export CSV pentru contabil și **import în SmartBill/Oblio** (ambele au API; facturile le emite programul de facturare, nu noi). Remindere de plată prin P1-1. | M: e munca de la sfârșitul lunii (30–60 de facturi, e-Factura B2C). Fără asta, managerul păstrează Excelul și Kinderpedia rămâne alegerea „completă”. | 🗂️ | mediu–mare | P1-1 pentru remindere; refolosește situația lunară a grădiniței private (`SARCINI.md`, E) și „Hrana pe lună” (A1–A3) |
| P1-5 | **📒 Tema de la învățătoare, direct în jurnalul temelor** | Dacă școala folosește sKOOLplay și părintele e de acord, temele date prin sKOOLplay apar singure în fila „📚 Temele” a copilului (lecția, materia, termenul). Dacă nu, animatorul scrie codul temei sau alege lecția din catalogul CP–IV. Butonul „Invită învățătoarea” (45 de zile gratuite, ca la școală). | A: nu mai ghicește ce temă are copilul. M: argument unic (nimeni nu are). Vânzare și către școli. Fără bani între învățător și after-school (legea meditațiilor). | 🎮 | mediu | contul copilului legat școală–familie–centru; acordul părintelui; regula: învățătorul vede doar „terminată”, nimic altceva |
| P1-6 | **💡 Ajutorul la teme pentru animator** („Cum se lucrează asta la clasa a II-a?”) | Animatorul alege clasa, materia și lecția (sau scrie tema) și primește: cum se predă după programa românească (metoda învățătoarei, de exemplu descompunerea la scădere), un exemplu asemănător rezolvat pas cu pas și 2 întrebări-indiciu de pus copilului. **Nu rezolvă tema copilului.** AI-ul ieftin al centrelor, fără date despre copil. | A: animatorii sunt des studenți; nu mai lucrează „cu altă metodă” (plângerea învățătoarelor). M: calitatea temelor e criteriul de alegere al părinților. Răspunde la Khanmigo / Photomath, în română și pe programa noastră. | 🎮 | mediu | `server/ai-centre.js` (Haiku 5.5); lecțiile CP–IV existente; plafon de cereri pe centru |
| P1-7 | **🗺️ Expediția grupei** (gamificare cooperativă pe termen lung) | O hartă a grupei pe tot anul (de exemplu „Călătoria prin România”: Delta, Carpații, Bucovina…). Fiecare zi în care grupa termină temele și joacă „După teme” aduce pași pe hartă; la fiecare oprire se deschide o activitate nouă (o poveste, un experiment, un joc fără ecran legat de loc) și o ștampilă pe harta grupei. **Progresul e al grupei, nu al copilului; fără clasament.** Harta apare în raportul de vineri. | C: are de ce să revină și ce povesti acasă („am ajuns la Sulina!”). P: vede continuitate. M: **retenție** (copilul care se plictisește pleacă). Nimic similar la concurenți. | 🎮 | mediu | „După teme” (există); conținut original nou (~30 de opriri); se salvează doar progresul grupei |
| P1-8 | **📝 Înscrieri online și lista de așteptare** | Formular public al centrului (link și QR): copilul (prenume, clasă, școală), programul dorit, data de început, contactul părintelui. Managerul vede cererile, le mută în „listă de așteptare” sau „înscris” (copilul se creează singur în grupă). Înscrierea anuală pentru anul următor (vârful din mai și august–septembrie). | M: părinții noi vin în mai și august; azi îi pierde între telefoane și mesaje. Sawyer, ActivityHero, Lillio, Amilia au asta pe prima pagină. | 📣🗂️ | mediu | datele minime (fără CNP); acordul GDPR pe formular |
| P1-9 | **📈 Raportul lunar pentru familie** | La sfârșitul lunii: câte zile a venit, câte teme a terminat la after-school (fără note, fără comparații), ce lecții a repetat, ce activități a făcut, unde a ajuns grupa pe hartă (P1-7) și „3 lucruri de lucrat acasă luna viitoare”. Propunere AI, verificată de animator. Se tipărește sau rămâne pe pagina familiei. | P: vede ce plătește, în cuvinte. M: argument la reînscriere. Concurenții nu au rapoarte de progres pentru școlari. | 🎮 | mic–mediu | datele din teme, prezență, raportul de seară; `server/ai-centre.js` |

### P2 — a doua etapă (completează platforma)

| # | Nume | Ce face | De ce atrage clienți | Tip | Efort | Dependențe |
|---|---|---|---|---|---|---|
| P2-1 | **🎨 Cluburi și opționale** | Engleză, robotică, șah, dans, artă: orar pe zile, copiii înscriși, prezența separată, preț separat (intră în P1-4). Profesorul extern primește un cont limitat (vede doar clubul lui). Pentru cluburile fără profesor: **cluburi sKOOLplay gata făcute** (de exemplu „Clubul de șah” din jocul de șah, „Clubul micilor exploratori” din activități), cu plan pe 10 ședințe. | M: opționalele sunt o sursă de venit în plus (+200–500 lei/lună/copil). Plus cluburi fără să angajeze pe cineva. Jackrabbit, iClassPro și Sawyer trăiesc din asta. | 🗂️🎮 | mediu | P1-4 pentru plată; conținut pentru cluburile gata făcute |
| P2-2 | **☀️ Programul de vacanță și tabăra urbană** | Săptămâni tematice (vara, iarna, „săptămâna verde”), înscriere pe săptămâni și plată pe săptămână, planul zilei generat din cele 120 de activități + lecții + jocuri, pe o temă (de exemplu „Săptămâna spațiului”). La final, diploma de participare (fără clasament). | M: vacanța e al doilea venit (tabăra urbană 400–600 lei/săptămână, școala de vară 1.200–2.500 lei). Azi planul taberei se face de la zero. | 🎮🗂️ | mediu | P1-8 (înscrieri), P1-4 (plăți) |
| P2-3 | **📚 Clubul de lectură** | Biblioteca de povești din aplicația de acasă, adaptată pentru citit cu voce tare în grupă (texte originale, pe niveluri CP–II și III–IV), cu întrebări de înțelegere pe echipe. „Pașaportul cititorului” al copilului îl vede doar familia (nu se compară). Minutele citite ale grupei urcă pe harta Expediției (P1-7). | C: lectura devine joc. P: lectura e ce își doresc cel mai mult părinții de la primar. A: activitate gata pregătită pentru cei care termină temele repede. | 🎮 | mediu | poveștile existente din aplicația de acasă; P1-7 |
| P2-4 | **🔬 Proiectul lunii** (STEAM pe echipe) | Un proiect pe 4 săptămâni, câte 2 ședințe pe săptămână: „Construim un oraș din carton”, „Grădina din borcan”, „Ziarul grupei”. Fiecare ședință are pașii, materialele, rolurile în echipă (cei mari ajută pe cei mici). La final, **expoziția pentru părinți** (un afiș tipărit și o pagină pentru familie). | C: are ce arăta. P: vine la expoziție, adică vede centrul. M: „ziua porților deschise” gata făcută, marketing local. | 🎮📣 | mediu | conținut original nou (10 proiecte pentru început) |
| P2-5 | **🩹 Registrul incidentelor și al medicamentelor** | „S-a lovit la genunchi la 15:20, am pus gheață”, „i s-a dat siropul la 13:00, după cererea scrisă a mamei”. Părintele confirmă pe pagina lui că a citit; managerul vede registrul lunii. Cererea de medicament o face părintele din pagina lui. | M: protecție la o reclamație; e obligatoriu în practică la orice centru. P: transparență. Brightwheel, Procare, Lillio îl au **(c)**. | 🗂️ | mic–mediu | P1-1 (notificare imediată la incident) |
| P2-6 | **⏱️ Ceasul temelor și pauza de mișcare** | La fila „Temele”: cronometrul pe copil sau pe grupă, cu atenționare la 45 și la 60 de minute (limita de 1 oră din OMEC 6.854/2025), plus „pauza de 3 minute” propusă din pauzele de mișcare existente. Timpul intră în raport doar ca „a lucrat cam 40 de minute”. | A: știe cine stă prea mult. P: argument „respectăm limita legală”. M: diferențiere simplă. | 🎮🗂️ | mic | fila „Temele” (există); pauzele de mișcare (există) |
| P2-7 | **👩‍🏫 Turele personalului și raportul copii/adult** | Cine e de serviciu azi și când (ture), câți copii sunt în centru în fiecare moment față de câți adulți (din sosiri și plecări), atenționare dacă un animator are prea mulți copii. Pontajul simplu (refolosit din pontajul biroului). | M: personalul part-time se schimbă des; vede dintr-o privire dacă e acoperit. EZChildTrack, Playground, Brightwheel au „staffing”. | 🗂️ | mic–mediu | „Sosire și plecare” (există); pontajul din biroul grădiniței |
| P2-8 | **🧭 Ghidul animatorului nou** | 15 minute la prima intrare: ce face într-o zi, cum ajută la teme fără să le facă, ce scrie părintelui, ce nu are voie (poze, date despre copii), cum folosește „După teme”. Cu o mică verificare la final. Managerul vede cine a terminat ghidul. | M: învață repede oamenii noi (studenți, part-time). A: siguranță. Nimeni din piață nu are conținut de formare pentru animatori. | 🎮🗂️ | mic | manualul after-school-ului (există) |
| P2-9 | **🏠 „Premium acasă inclus”** (pachetul pentru centru) | Centrul cumpără licențe pentru acasă pentru toți copiii lui (preț mic pe copil) și le include în taxa lunară. Familia primește aplicația de acasă fără să plătească separat; după ce copilul pleacă de la centru, i se propune părintelui (nu copilului) abonamentul. | M: „after-school cu aplicație educativă pentru acasă inclusă” e o diferență la vânzare. Pentru noi: abonamente B2C după ce pleacă de la centru. | 📣 | mediu | Stripe; puntea spre acasă (există); prețul Premium |
| P2-10 | **💬 Mesaje părinte–animator** | Conversație scurtă pe copil, nu grup: părintele întreabă, animatorul răspunde; ore de liniște; răspunsuri rapide („Da, a mâncat tot”); managerul vede tot. Înlocuiește complet grupul de WhatsApp. | P și M: ieșirea de pe WhatsApp (risc GDPR, `F-after-school.md` [28]). Toți concurenții au mesagerie. | 🗂️ | mediu | P1-1 |
| P2-11 | **📅 Planul săptămânal al familiei** | Părintele trece o dată zilele și orele în care vine copilul și cine îl ia în fiecare zi („marți pleacă la 15:00 cu bunicul, la înot”). Recepția vede planul zilei fără mesaje. Schimbările de o zi rămân la „Cine îl ia azi”. | P: un singur formular, nu mesaje zilnice. A: știe de dimineață cine pleacă devreme. | 🗂️ | mic | „Cine îl ia azi” (există); P1-2 |

### P3 — mai târziu (după piloți)

| # | Nume | Ce face | De ce atrage clienți | Tip | Efort | Dependențe |
|---|---|---|---|---|---|---|
| P3-1 | **🚐 Microbuzul** | Ruta, ordinea opririlor, bifa „a urcat / a coborât”, ora estimată pentru părinte. | M: centrele cu transport (oferta de 1.750 lei din București îl include). | 🗂️ | mediu | P1-2, P1-1 |
| P3-2 | **🌐 Pagina publică a centrului** | O pagină simplă (prezentare, program, prețuri, poze cu sala, fără copii), cu formularul de înscriere (P1-8) și recenziile părinților care acceptă. | M: marketing gratuit; ActivityHero și Sawyer vând asta. | 📣 | mic–mediu | P1-8 |
| P3-3 | **🤝 „Recomandă centrul”** (pentru părinți) | Părintele trimite un link unei alte familii; dacă se înscrie, ambele primesc o reducere stabilită de centru. Doar între adulți, niciodată în fața copilului. | M: recomandarea e primul motiv pentru care părinții aleg un after-school. | 📣 | mic | P1-8, P1-4 |
| P3-4 | **🏢 Rețeaua de centre** | Un singur cont pentru 2–5 locații: cifrele pe fiecare (copii, prezență, încasări), personalul mutat între locații, același meniu și aceleași cluburi. | M: rețelele locale de 2–5 locații sunt forma obișnuită a pieței. Jackrabbit Enterprise are asta. | 🗂️ | mediu | P1-4, P2-7 |
| P3-5 | **🎓 Clasele V–VI** | Temele și jocurile pentru V–VI, pregătirea pentru Evaluarea Națională (mai târziu). | M: păstrează copilul după clasa a IV-a. | 🎮 | mare | lecțiile V–VI (nu există încă) |
| P3-6 | **🏫 „Școală după școală” la stat** | Exportul prezenței și al activităților pentru programul SDS al școlilor de stat și al primăriilor (Sectoarele 3 și 6). | Un client nou (școlile cu SDS), același produs. | 🗂️ | mic–mediu | de verificat ce raportează școlile la ISJ/ISMB |

**Ordinea recomandată de lucru în paralel** (dacă sunt mai mulți agenți): (a) P1-1 → P1-2 → P1-3 (siguranța și preluarea, un singur fir); (b) P1-4 (banii, separat); (c) P1-5 + P1-6 (temele, separat); (d) P1-7 + P1-9 (gamificarea și raportul lunar, conținut original); (e) P1-8 (înscrierile). P2 după primul pilot.

**Reguli de produs respectate în toate propunerile:** fără clasamente de copii sau de animatori (progresul e al grupei, „pașaportul” îl vede doar familia); niciun mesaj de vânzare către copil (P2-9 și P3-3 se adresează doar adulților); conținut original (harta, proiectele, poveștile, cluburile sunt scrise de noi); date minime (fără CNP, fără poze cu copii în v1, AI-ul fără numele copilului).

---

## 5. Prețuri observate

| Aplicație | Preț (sursa: agregator, de verificat) |
|---|---|
| Kinderpedia | ~61 €/centru/lună Starter (lunar), cu −20% la plata anuală; altă sursă: de la 2 $/utilizator |
| Brightwheel | la cerere; estimări de piață ~2–4 $/copil/lună; plăți 2,9% + 0,30 $ (`F-after-school.md`) |
| Procare | „Contact vendor” pe Capterra; 49 $/lună pe GetApp; producătorul spune „fără taxă pe copil” |
| Sawyer | Launch 129 $/lună, Grow 199 $/lună, Scale 399 $/lună (o sursă: de la 109 $) |
| ActivityHero | 49 $/lună (doar marketing) sau ~15% comision pe înscrierile plătite |
| Jackrabbit Class | 49 $/lună (bază), 89 $ (aplicație cu marca centrului), 245 $ (Enterprise); după numărul de elevi; varianta cu taxă tehnică plătită de părinți |
| Amilia SmartRec | Standard 99 $/lună, Advanced 499 $/lună |
| iClassPro | de la 139 $/lună |
| KidCheck | 25 $ / 45 $ / 60 $ pe lună, pentru o stație de check-in |
| Pikmykid | 3.750 $/an/școală (complet), 1.750 $/an (Lite); interval 750–4.000 $/an |
| ClassDojo Plus | prețuri în aplicație între 7,99 și 69,99 $, după țară și pachet |
| Khanmigo (părinți) | 4 $/lună sau 44 $/an, până la 10 copii |
| MagicBooking (UK) | ~902 £/an + 1,9% pe card (`F-after-school.md`) |

**Ce înseamnă pentru noi:** pachetul complet al unui concurent american (înscrieri + plăți + predare) costă 130–400 $/lună (~600–1.800 lei ⚠️ curs), fără conținut educativ și fără limba română. Recomandarea din `F-after-school.md` (149/299 lei/lună pe centru sau 9–15 lei/copil/lună) rămâne valabilă și e mult sub piață. Funcțiile P1-4 (încasări) și P1-8 (înscrieri) sunt cele care justifică trecerea de la treapta de 149 la cea de 299 lei.

---

## 6. Surse

Toate găsite prin căutare web pe 28.12.2026. Paginile producătorilor nu s-au putut deschide direct; informația vine din extrasele căutării.

1. Brightwheel, before & after school: https://mybrightwheel.com/before-and-after-school-programs.md ; facturare pentru tabere și after-school: https://mybrightwheel.com/before-and-after-school-programs/billing ; Capterra: https://capterra.com/p/144060/brightwheel/ ; Software Advice: https://www.softwareadvice.com/child-care/brightwheel-profile/
2. Sawyer, Capterra: https://www.capterra.com/p/163567/Sawyer/ ; GetApp: https://www.getapp.com/education-childcare-software/a/sawyer ; Software Advice: https://www.softwareadvice.com/registration/sawyer-profile
3. EZChildTrack, after-school: https://ezchildtrack.com/afterschool.html ; Software Advice: https://www.softwareadvice.com/school-management/ezchildtrack-profile/ ; GetApp: https://www.getapp.com/camp-management-software/a/ezchildtrack
4. KidCheck, ediții: https://www.kidcheck.com/features-pricing/compare-editions ; eticheta copilului: https://www.kidcheck.com/blog/child-photo-permission/ ; G2: https://www.g2.com/products/kidcheck/reviews ; Capterra UK: https://www.capterra.co.uk/software/84428/kidcheck
5. Procare, before & after school: https://procaresoftware.com/solutions/before-and-after-school-programs/ ; predare și preluare: https://www.procaresoftware.com/capabilities/drop-off-pick-up-student-tracking/ ; Capterra: https://www.capterra.com/p/23486/Procare-Child-Care-Management/ ; SchoolCare Works: https://www.capterra.com/p/40248/Daycare-Works/
6. Playground, Capterra: https://www.capterra.com/p/220200/Playground/ ; Software Advice: https://www.softwareadvice.com/ca/child-care/playground-profile/
7. Lillio (HiMama), Capterra: https://www.capterra.com/p/134048/HiMama-Preschool-Child-Care-App/ ; Software Advice: https://www.softwareadvice.com/child-care/himama-profile/
8. ActivityHero, Capterra: https://www.capterra.com/p/140503/ActivityHero/ ; FitGap: https://us.fitgap.com/products/025750/activityhero ; termenii pentru furnizori: https://www.activityhero.com/pages/listing_terms
9. Jackrabbit Class, prețuri: https://www.jackrabbitclass.com/pricing/ ; G2: https://www.g2.com/products/jackrabbit-class/pricing
10. Amilia, after-school: https://amilia.com/industry/afterschool-management-software ; G2: https://www.g2.com/products/amilia-amilia-smartrec/pricing
11. iClassPro, Capterra: https://www.capterra.com/p/127097/iClassPro/pricing/
12. Pikmykid, Capterra: https://www.capterra.com.au/software/165709/pikmykid ; GetApp: https://www.getapp.com/education-childcare-software/a/pikmykid/pricing/ ; SourceForge: https://sourceforge.net/software/product/PikMyKid
13. Kinderpedia, Capterra: https://www.capterra.com/p/174857/KINDERPEDIA/ ; demo: https://vimeo.com/391568685 ; Edupedu (Kinderpedia și Adservio): https://www.edupedu.ro/digitalizarea-mediului-scolar-intre-oportunitate-prin-pnrr-si-piedici-de-implementare-reprezentantii-platformelor-kinderpedia-si-adservio-solicita-ministerului-educatiei-sa-adopte-standarde-de-calit/
14. Zarina CRM, integrarea cu Oblio: https://www.zarinacrm.ro/crm-integrat-cu-oblio/ ; automatizarea facturării: https://www.zarinacrm.ro/documentatie/automatizare-facturare.md
15. Oblio și SmartBill (API, facturi recurente): https://taxdome.com/ro-ro/blog/oblio-vs-smartbill ; https://quasa.io/ro/media/smartbill-sau-oblio-factura-ieftina-devine-scumpa-cand-magazinul-creste ; biblioteca oficială Oblio: https://root.packagist.org/packages/obliosoftware/oblio-api ; SmartBill API: https://www.apideck.com/accounting-software/smartbill.md
16. ClassDojo, App Store: https://apps.apple.com/us/app/classdojo/id552602056 ; ClassDojo Plus: https://help.classdojo.com/hc/en-us/articles/360018137732
17. Seesaw, ghidul eSafety: https://esafety.gov.au/key-topics/esafety-guide/seesaw ; Capterra: https://www.capterra.com/p/204060/Seesaw/
18. Khanmigo pentru părinți: https://www.khanmigo.ai/parents ; prețuri: https://khanmigo.ai/pricing ; recenzie 2026: https://www.kidsaitools.com/en/articles/khanmigo-review-parents-complete-2026
19. Aplicații din România găsite la căutare (fără una dedicată after-school-ului): Daycarez https://apps.apple.com/ro/app/daycarez/id1358304008?l=ro ; Coparenta (Playtech) https://playtech.ro/2026/un-tata-din-iasi-a-creat-o-aplicatie-care-ii-ajuta-pe-parintii-divortati-sa-organizeze-viata-copiilor/
20. Funcții generale ale programelor de after-school (listă de așteptare, frați, reînscriere): https://www.communitypass.net/before-after-care/ ; https://openeducat.org/afterschool-program-management-software/ ; https://www.guideflow.com/blog/after-school-software
21. Intern: `docs/privat/F-after-school.md` (piața, prețurile din România, legea, sursele [1]–[47]), `SARCINI.md` (AS1–AS5, D, E), `public/js/manual/art-after-school.js`, `docs/manual-aplicatie.md`.

**Nu am găsit în căutare:** OnCare, Kidsbook și Classe365 pentru after-school (rezultate goale sau fără legătură); Photomath și Brainly (fără extrase utile). Nu sunt în tabel.
