# Analiza pieței: grădinițe, after-school, jocuri 3–6 ani (28.12.2026)

Cerută de Flavian: ce au aplicațiile din România și din străinătate, ce putem face în plus ca platforma să fie completă
și să atragă mai mulți clienți. Detaliile, tabelele comparative și sursele sunt în cele trei fișiere:
[`gradinite.md`](gradinite.md) (16 aplicații), [`after-school.md`](after-school.md), [`jocuri-3-6.md`](jocuri-3-6.md)
(15 aplicații internaționale, 8 produse românești). Ce nu s-a putut verifica direct e marcat în fișiere.

## 🧭 Nou (29.12.2026, după v139): toată aplicația, comparată cu piața din România și din străinătate

[`analiza-v139.md`](analiza-v139.md): ce e nou pe piață în 2025–2026 (59 de surse), comparația modul cu modul (școala,
grădinița de stat și privată, after-school-ul, acasă 6–10 și 3–6) și propunerile, cu primele 15 în ordinea recomandată
și 7 lucruri de hotărât de Flavian (§5.1). Pe scurt: dosarul de achiziție pentru școli și primării, abonamentul din prima
de carieră, tabăra de vacanță la after-school, registrul incidentelor și al medicamentelor, pachetul „Școala după școală”.

## 🎮 Nou (29.12.2026): conținutul jocurilor și al activităților

[`continut-jocuri-2027.md`](continut-jocuri-2027.md): cât conținut avem (numărat din cod), cât au alții (20 de aplicații
internaționale, 10 produse românești), auditul fiecărui joc (școala, grădinița, after-school-ul, acasă 6–10 și 3–6) și o
listă de 25 de propuneri pe ramuri, cu efortul și cu ce cere voce nouă. Pe scurt: avem de 20 de ori mai multe întrebări
decât cei mari (212.788), dar într-un singur format; jocurile lungi (Lumea Cuburilor, Orașul, șahul după centura a 5-a)
au puțin conținut propriu; nu adaptăm dificultatea și nu revenim la lecțiile vechi; sezonul e doar decor. Primele de făcut:
formatele noi derivate din bancă (perechi, ordonare, sortare, adevărat/nu, dreapta numerelor), poveștile săptămânilor
14–36 la grădiniță, nivelul potrivit ales singur, amestecul săptămânii și pachetele de sezon (întâi Mărțișorul).

## Ce reiese, pe scurt (28.12.2026)

- **Grădinițe.** Aplicațiile mari (Brightwheel, Famly, Lillio, Storypark, Tapestry; la noi Kinderpedia) sunt bune la
  fotografii, observații pe un cadru de evaluare, sosire–plecare, incidente și înscrieri: acolo suntem în urmă.
  Nimeni nu are însă ce avem noi: cerințele statului român (contabilitate bugetară, structura legată de școală, avizul
  epidemiologic, hrana), conținut gata făcut pe Curriculumul 2019, jocul pe ecranul grupei și același subiect în aceeași
  zi la grădiniță și acasă.
- **After-school.** Aplicațiile mari sunt pur administrative (prezență, plăți, înscrieri la cluburi). Niciuna nu
  urmărește temele pe copil și niciuna nu are conținut educativ pentru școlari. În România: Kinderpedia (făcută pentru
  grădinițe) sau WhatsApp + Excel. Lipsesc la noi: notificările, preluarea de la școli, plățile after-school-ului.
- **Jocuri 3–6 ani.** Concurentul real pentru minutele copilului e YouTube. Aplicațiile bune (Khan Academy Kids, Pok Pok,
  Sago Mini, Lingokids) au joacă deschisă, o lume care crește odată cu copilul, muzică și mișcare. La noi, gamificarea
  pentru cei mici e aproape zero. Nimic în România nu leagă grădinița, acasă și curriculumul.

## Lista de dezvoltare (valul 1, în paralel)

Efort: mic (zile) · mediu (1–2 săptămâni) · mare. Toate respectă regulile: fără clasamente, fără mesaje de vânzare către
copil, fără CNP/dată de naștere, conținut original, manualul actualizat în același commit.

### 🧸 Grădiniță
| # | Ce | Efort | De ce |
|---|---|---|---|
| G1 | 🚪 **Sosirea, plecarea și „cine îl ia”** (refolosim fila de la after-school) | mic | siguranță; cerut de orice director |
| G2 | ☀️ **Dimineața grupei** pe ecran: calendarul, vremea, „câți suntem azi” din prezență, emoția grupei | mic–mediu | rutina zilnică, pe proiector |
| G3 | 📓 **Jurnalul de observații pe domeniile A–E** (notă de 10–20 s de pe telefon, golurile pe copil) | mediu | baza fișei și a raportului |
| G4 | 📋 **Fișa de apreciere A / D / Ns** în 3 momente, cu observațiile lângă indicatori | mediu | document cerut oficial |
| G5 | 🎲 **Jocul grupei v2** (ordonează povestea, sortează, continuă modelul, memorie) + 🗺️ **Harta anului grupei** | mediu | educatoarea are ce face zilnic |
| G6 | ✍️ **Acordurile semnate de părinte** (foto, ieșiri, informarea despre raport) | mic–mediu | condiția legală pentru album |
| G7 | 💶 **Tabelul pentru stimulentul educațional și „Masă sănătoasă”** + 🚀 **trusa de pornire pentru director** | mic | vânzare și adopție |
| G8 | 📝 **Ciorna Raportului descriptiv** pentru grupa mare (fără AI, marcată „nu e documentul oficial”) | mediu | trebuie gata până în mai 2027 |

### 🎒 After-school
| # | Ce | Efort | De ce |
|---|---|---|---|
| A1 | 💳 **Încasările after-school-ului**: abonament, masa din prezență, cluburi, reducere frați, „Cât aveți de plată” | mediu | lipsește acum (e doar la grădinița privată) |
| A2 | 🔐 **Codul de predare** (PIN/QR) pentru persoanele autorizate, plus cod de o zi | mic | siguranță la plecare |
| A3 | 🚶 **Tura de preluare de la școli**: listă pe școli și ore, bifa „l-am luat” | mediu | lucrul cel mai greu al unui centru |
| A4 | 📒 **Tema de la învățătoare, direct în jurnalul temelor** (dacă școala folosește sKOOLplay) | mediu | aduce și școli |
| A5 | 🗺️ **Expediția grupei** (hartă pe tot anul, progres comun, fără clasament) | mediu | ține copiii motivați |
| A6 | 📝 **Înscrieri online și lista de așteptare** (comun cu grădinița privată) | mediu | vârfurile din mai și august–septembrie |
| A7 | 📈 **Raportul lunar pentru familie** (în cuvinte, fără note) | mic–mediu | părintele vede valoarea |
| X1 | 🔔 **Notificările pe telefon** (a sosit, a plecat cu cine, raportul e gata, anunțuri) — comune grădiniței și after-school-ului | mediu | baza pentru A2, A3, G1 |

### 🧒 Acasă 3–6 ani (și pe proiector la grădiniță)
| # | Ce | Efort | De ce |
|---|---|---|---|
| J1 | 🌼 **Poienița lui Kooli** + 📒 **Albumul cu descoperiri** (lumea crește cu fiecare zi, nimic nu se ofilește, fără serii) | mediu | gamificarea care lipsește |
| J2 | 🧱 **Atelierul de construit** 2D (cuburi cu fizică blândă, „Fă ca mine”) | mediu | răspunsul pentru cei mici la Lumea Cuburilor |
| J3 | 🧩 **Puzzle-ul care sună**, 🌑 **Umbra cui e?**, 🃏 **Perechi cu sunet**, 🥁 **Orchestra** | mic fiecare | jocuri rapide, fără voce nouă |
| J4 | 🐸 **Mișcă-te ca… / Statuile** și 🔍 **Misiuni prin casă** (timpul din afara ecranului nu se numără) | mic–mediu | mișcare; acasă și pe proiector |
| J5 | 🧲 **Fișa de frigider** pentru părinte (vineri: rezumatul, fișa de tipărit, 3 întrebări la masă) | mic | părintele vede valoarea |
| J6 | 🌉 **„Azi la grădiniță”**: puntea spre acasă | mic | aduce familiile unei grădinițe deodată (după ce pornim `ACASA_MICI`) |

### 🎮 Jocuri pentru școlari (în lucru acum, 28.12)
- Jocurile clasei ușor de găsit acasă; **Orașul** mai mare și mai viu; **Lumea Cuburilor** mai interactivă;
  jocul de cărți cu culori și numere (original); **🎓 Școala jocurilor lui Kooli** (primul: dominoul).

## Ce trebuie hotărât de Flavian
1. **Ajutorul la teme cu AI pentru animator** (after-school, P1-6): explică cum se lucrează lecția, nu rezolvă tema.
   Regula de acum: fără butoane AI în afară de raportul zilnic. Îl facem?
2. **Mesaje directe cu traducere** (grădiniță, propunerea 16): traducerea cere AI sau un serviciu extern.
3. **Albumul cu fotografii**: cere stocare pe server în UE și acordurile semnate (G6) înainte.
4. **Prețuri**: „Premium oferit de grădiniță” (grădinița plătește pe grupă, familiile au Premium tot anul), pachetul
   „Vara cu Kooli”, card cadou; pentru grădinițe, trepte în lei pe număr de copii, cu plata anuală.
