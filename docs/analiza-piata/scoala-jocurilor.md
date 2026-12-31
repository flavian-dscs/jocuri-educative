# 🎓 Școala jocurilor lui Kooli: ce jocuri clasice îi învățăm pe copii

Cererea lui Flavian (28.12): „Cum învățăm șah, să vedem ce alte jocuri putem să-i mai învățăm pe copii, atât pe cei de grădiniță, cât și pe cei mai mari. Noi să fim acolo pentru ei, să-i învățăm, nu părintele. De exemplu domino sau jocuri internaționale: noi îi învățăm cum să se joace și se joacă cu Kooli.”

Ideea pe scurt: o secțiune nouă în aplicația de acasă, **🎓 Școala jocurilor**, în care fiecare joc clasic are același drum, copiat după Școala de șah: **📜 Cum se joacă?** (lecții pas cu pas, cu mici sarcini) → **joc cu Kooli pe 3 niveluri** → **joc cu familia** (același telefon) → **insignă** (3 trepte). Primul joc construit: **Domino** (gata, vezi la final).

## 1. Ce avem deja (ca să nu dublăm)

- **Școala de șah a lui Kooli** (`public/js/sah.js`): lecții pe trepte, centuri, problemele zilei, partide cu Poni pe 3 niveluri, cu familia și cu prietenii. Modelul de urmat.
- **Cărțile lui Kooli** (`public/js/cartile.js`): Războiul cu socoteli, Macao, Șeptică și (în lucru, alt agent) Patru culori. Regulile sunt comune aplicație–server (`cartile-reguli.mjs`), serverul rejoacă partida și dă bănuții, cu plafon de 6 partide plătite pe zi.
- **Cele 19 jocuri ale clasei** (`server/games.js`): Țară, țară; Șotron; Elasticul; Rațele și vânătorii; Fazan; X și 0; Nu te supăra, frate; Șarpele; Vapoare; Ghicește cuvântul (spânzurătoarea); Țări, orașe; Statuile; Quiz Arena etc. **Atenție:** acolo jocul copilăriei e doar „ambalajul” unei bănci de întrebări (la X și 0 câștigi căsuța dacă răspunzi corect). Școala jocurilor e altceva: copilul învață **jocul în sine**, regulile și strategia lui. De aceea X și 0, Fazan sau Vapoare pot apărea și aici, ca jocuri adevărate, fără întrebări.

## 2. Regula pentru nume și desene

Doar jocuri tradiționale, fără proprietar. Unde un joc cunoscut are un nume de marcă, folosim un nume al nostru și desenele noastre: nu „Othello”, ci **Răstoarnă culorile**; nu „Connect Four”, ci **Patru la rând**; nu „Mastermind”, ci **Codul culorilor**; nu „Rummikub”, ci **Plăcuțele cu numere**; nu „Chutes and Ladders”, ci **Scărițe și tobogane**; nu „Kalah”, ci **Mancala**. Piesele se desenează în SVG/CSS (ca la domino).

## 3. Lista: 28 de jocuri de învățat

Vârsta: **3–6** (grădiniță, aplicația „Acasă 3–6 ani”, doar imagini și vocea înregistrată a lui Kooli), **CP–II**, **III–IV**. Complexitatea de implementat: **S** (câteva zile), **M** (o săptămână), **L** (peste o săptămână, AI mai greu). Prioritate: **P1** (următoarele 3 luni), **P2** (după), **P3** (când avem timp).

| # | Joc | Vârsta | Ce învață | Complexitate | Cu familia / prietenii | Prioritate |
|---|-----|--------|-----------|--------------|------------------------|------------|
| 1 | **Domino** ✅ (făcut) | 3–6 (dublu-4, bulinele colorate), CP–II, III–IV | numărat 0–6, potrivire, adunare, răbdare | M | același telefon ✅; online: P2 | P1 |
| 2 | **Moara** (țintar) ✅ (făcut) | CP–IV | strategie, planificare, „trei în linie” | M (AI minimax mic) | telefon + online | P1 |
| 3 | **Damele** ✅ (făcut, 8 × 8, reguli pentru copii) | CP–IV | strategie, sărituri obligatorii, a prevedea | L (AI cu sărituri multiple) | telefon + online | P1 |
| 4 | **Mancala** (6 gropi, semințe) ✅ (făcut) | 5–6, CP–IV | numărat, împărțit, adunare, planificare | S | telefon + online | P1 |
| 5 | **Pătrățelele** (dots and boxes) ✅ (făcut) | 5–6, CP–IV | numărat, strategie, răbdare | S | telefon + online | P1 |
| 6 | **Memorie / Perechi** ✅ (făcut, în aplicația de acasă) | 3–6, CP–II | memorie de lucru, atenție, fair-play | S | telefon | P1 (3–6) |
| 7 | **Table** (tabla, ca la bunici) | III–IV | adunare cu zaruri, strategie, noroc vs. decizie | L (multe reguli, AI) | telefon + online | P2 |
| 8 | **X și 0 adevărat** + **Cinci la rând** (gomoku pe 9×9) ✅ Cinci la rând (făcut, 7 × 7 / 9 × 9; X și 0 nu) | 5–6 (X și 0), CP–IV | strategie, blocare, gândire înainte | S | telefon + online | P1 |
| 9 | **Patru la rând** (original) | 5–6, CP–IV | strategie verticală, a anticipa | S | telefon + online | P2 |
| 10 | **Răstoarnă culorile** (reversi, nume propriu) | CP–IV | strategie, colțuri, numărat | M | telefon + online | P2 |
| 11 | **Go 9×9** (ca la școlile de go) | III–IV | strategie de teritoriu, răbdare | L (AI greu: îl facem pe probleme, ca la șah) | telefon | P3 |
| 12 | **Popa prostul** (cu perechi) | 5–6, CP–II | perechi, memorie, a pierde frumos | S (în Cărțile lui Kooli) | telefon | P2 |
| 13 | **Cucu** (joc românesc de cărți) | CP–IV | comparare, curaj, tradiție | S (în Cărțile lui Kooli) | telefon | P3 |
| 14 | **Pasiența** (solitaire) | CP–IV | ordonare, culori, șiruri descrescătoare | M | singur | P2 |
| 15 | **Plăcuțele cu numere** (remi cu plăcuțe, nume propriu) | III–IV | șiruri, grupe, adunare | L | telefon + online | P3 |
| 16 | **Codul culorilor** (mastermind, nume propriu) | CP–IV | logică, deducție, eliminare | S | telefon | P2 |
| 17 | **Ultimul bețișor** (Nim) | CP–IV | scădere, strategie câștigătoare, „jocul invers” | S | telefon | P2 |
| 18 | **Turnul din Hanoi** | CP–IV | planificare, recursivitate pe înțelesul copiilor | S | singur | P2 |
| 19 | **Tangram** | 5–6, CP–IV | forme, spațialitate, geometrie | M (tragere și rotire de piese) | singur | P2 |
| 20 | **Sudoku pentru copii** (4×4 cu imagini → 6×6 → 9×9) | 5–6, CP–IV | logică, eliminare | S | singur | P2 |
| 21 | **Bețișoarele** (mikado) | 5–6, CP–II | motricitate fină, răbdare | M (fizică simplă) | telefon | P3 |
| 22 | **Halma / Steaua sărită** | III–IV | strategie, sărituri în lanț | M | telefon | P3 |
| 23 | **Șah chinezesc ușor** (xiangqi pe scurt) și **Shogi mic** | III–IV | culturi diferite, piese noi, strategie | L | telefon | P3 |
| 24 | **Scărițe și tobogane** (traditional, desene proprii) | 3–6, CP | numărat cu zarul, numere până la 100 | S | telefon | P2 (3–6) |
| 25 | **Piatră, foarfecă, hârtie** | 3–6, CP | reguli simple, ritm, fair-play | S | telefon | P2 (3–6) |
| 26 | **Loto cu imagini / Tombola cu numere** | 3–6, CP–II | recunoaștere, numere, atenție | S | telefon (familia strigă) | P2 |
| 27 | **Spânzurătoarea adevărată** (cuvinte, fără întrebări) | CP–IV | ortografie, litere frecvente | S | telefon | P3 (există varianta cu întrebări) |
| 28 | **Fazan adevărat** (lanț de cuvinte) | CP–IV | vocabular, silabe | S (dicționar) | telefon | P3 (există varianta cu întrebări) |

## 4. Top 10 pentru Școala jocurilor (în ordinea de lucru)

1. **Domino** (P1) ✅ construit acum: lecții, 3 niveluri, familia, insigna, bănuți. Apoi (31.12.2026) Sudoku, integramele și cele șase jocuri de masă de mai jos (2–7, fără X și 0), pe un ecran comun (`scoala-tabla.js`), cu Kooli determinist și partida rejucată pe server.
2. **Moara / țintar** (P1): joc românesc de tradiție, tablă simplă (24 de puncte), AI ușor de făcut bun (minimax pe 3–4 mutări). Lecții: tabla, punerea pieselor, „moara” (trei în linie), luatul unei piese, mutarea, săritura când ai 3 piese.
3. **Mancala** (P1): cel mai bun joc de numărat pentru 5–8 ani (semințele se împart una câte una). La grădiniță: 3 gropi și 3 semințe; la școală: 6 gropi și 4 semințe; copilul numără semințele dintr-o groapă înainte de mutare (întrebare ca la domino).
4. **Pătrățelele** (P1): tablă 3×3 la grădiniță, 5×5 la școală; învață „nu închide al treilea perete”.
5. **Damele** (P1): următorul pas după șah pentru mulți copii. Reguli românești (dame pe 8×8, săritura obligatorie), 3 niveluri.
6. **X și 0 adevărat → Cinci la rând** (P1): un singur joc cu două trepte; la X și 0 Kooli arată că jucat perfect se termină la egalitate (lecție de logică).
7. **Memorie / Perechi** (P1 pentru 3–6): primul joc „de învățat” pentru aplicația celor mici (doar imagini și vocea lui Kooli).
8. **Table** (P2): jocul bunicilor; e mare, dar foarte cerut în familie. Lecții: zarurile, mutarea, porțile, scoaterea pieselor.
9. **Codul culorilor** (P2): logică pură, merge singur și cu familia (unul ascunde codul).
10. **Răstoarnă culorile** (P2): strategie ușor de învățat, greu de stăpânit; colțurile, marginile.

## 5. Cum predă Kooli (aceeași rețetă pentru fiecare joc)

- **📜 Cum se joacă?** 8–12 pași, ca la cărți și la șah: Kooli spune un lucru, pe masă se vede exemplul (piesele, tabla), iar la 3–4 pași copilul are o mică sarcină (atinge piesa bună, numără, alege mutarea). Fără grabă și fără pedeapsă: trece mai departe după răspunsul bun. Prima dată lecțiile pornesc singure; apoi, din butonul „📜 Cum se joacă?”.
- **Joc cu Kooli pe 3 niveluri**: 🧸 „Ca la grădiniță” (tablă/set mic, piesele bune se luminează, o întrebare de numărat la fiecare mutare), 🎒 „Ca la școală” (jocul întreg, cu ajutor; la final o socoteală: punctele), 🧠 „Kooli isteț” (fără ajutor, Kooli joacă atent). Nivelul potrivit clasei are o steluță. Unde se poate, la masă vin și Bipo și Sclipi.
- **Joc cu familia**: pe același telefon, cu „perdea” între ture când piesele sunt secrete (ca la domino); Kooli e arbitrul care spune al cui e rândul și ce urmează. Online cu prietenii aprobați: pas următor, pe infrastructura de la „Șah cu prietenii” (live sau pe rând, doar reacții din listă).
- **Insigna** (3 trepte, pe fiecare joc): 🎓 Învățăcel (lecțiile + o partidă), 🥈 Jucător (o victorie „Ca la școală”), 🥇 Maestru (o victorie cu „Kooli isteț”). Plus abțibilduri în Album (prima partidă, prima victorie, socotitorul, în familie, maestrul).
- **Bănuții**: doar cu Kooli, din victorie (1/2/3 după nivel) și din socoteli corecte (+1), cu același plafon ca la cărți (6 partide plătite pe zi). Partidele cu familia sunt de plăcere.
- **Anti-trișat**: regulile într-un fișier comun aplicație–server (`<joc>-reguli.mjs`), seed de la server, serverul rejoacă partida din mutările copilului.

## 6. Structura hubului „🎓 Școala jocurilor”

- Intrarea: pe ecranul de joacă al copilului (butonul „🎓 Școala jocurilor”, lângă Cărțile lui Kooli) și în Roata jocurilor.
- Ecranul școlii: Kooli salută; câte un card mare pe joc, cu drumul lui bifat (📜 Cum se joacă? · Cu Kooli (cu poza lui Kooli) · 👨‍👩‍👧 Cu familia · 🎖️ Insigna) și insigna atinsă; jos, „🛠️ Kooli pregătește și alte jocuri” (Moara, Damele, Mancala, Pătrățelele) și cardul cu bănuții de azi.
- Ecranul unui joc: trei butoane mari (Cum se joacă? → Joc cu Kooli → Joc cu familia) și cardul insignei, cu ce mai trebuie pentru treapta următoare.
- Serverul: un singur modul (`server/scoala-jocuri.js`) cu un registru de jocuri (`JOCURI = { domino, moara, … }`), două tabele comune (`jocuri_scoala_partide`, `jocuri_scoala_stare`) și aceleași rute pentru toate jocurile (`/copii/:id/scoala-jocuri`, `/reguli`, `/start`, `/gata`). Un joc nou = un fișier de reguli + un fișier de interfață + o intrare în registru.
- Pentru cei mici (aplicația „Acasă 3–6 ani”): jocurile 3–6 (Domino cu imagini, Memorie, Scărițe și tobogane, Piatră-foarfecă-hârtie, Loto) intră ca o căsuță nouă, dar **numai după ce înregistrăm propozițiile lui Kooli** (regula aplicației mici: doar voce înregistrată). Lista de propoziții se adaugă în `docs/gradinita/voce-faza-1.md`.

## 7. Ce aduce în plus (de ce merită)

- Părinții nu mai trebuie să știe regulile: Kooli le predă, apoi copilul îi învață pe ei („joc cu familia”). Asta e și un motiv de folosire împreună, seara.
- Fiecare joc are o componentă de matematică reală (numărat, adunat, împărțit, logică), deci se justifică pedagogic, nu doar ca joacă.
- Insignele și abțibildurile dau un drum lung (28 de jocuri × 3 trepte), fără monede noi.
- Nimeni dintre aplicațiile educaționale românești nu are o „școală a jocurilor clasice” cu lecții; la nivel internațional există aplicații separate pe joc (de șah, de dame, de domino), dar nu una care să le predea pe toate cu același personaj.

## 8. Ce s-a construit acum: Domino

- `public/js/domino-reguli.mjs`: setul (28 de piese; 15 până la dubla de 4), împărțirea, cine începe (dubla cea mai mare), mutările (pune la stânga/dreapta, iau din grămadă, trec), jocul blocat, punctele, AI ușor și isteț, rejucarea pe server.
- `public/js/domino.js` + `public/css/scoala-jocuri.css`: lecțiile (11 pași, 4 sarcini), alegerea nivelului și a jucătorilor (2–4, cu Bipo și Sclipi), partida (piesele în SVG, capetele luminate, piesele bune luminate, locurile „⬅️ aici / aici ➡️” când piesa se potrivește la ambele capete, numărarea bulinelor la grădiniță, adunarea punctelor la școală), jocul cu familia cu perdea între ture, rezultatul cu insigna nouă.
- `public/js/scoala-jocuri.js`: ecranul școlii (hubul), extensibil.
- `server/scoala-jocuri.js` + rutele în `server/routes/familie.js`: rejucarea, bănuții (victorie 1/2/3 + 1 pentru socoteli corecte, plafon 6 partide plătite pe zi, 60 de partide pe zi), insigna, 6 abțibilduri în Album.
- Manualul de acasă: articolul „Ce este «🎓 Școala jocurilor» și cum învață copilul să joace domino?”.
- `test/domino.test.js`: setul, mutările, jocul blocat, punctele, rejucarea, trișatul respins, serverul (bănuți, plafon, familia fără bănuți, abțibilduri).
