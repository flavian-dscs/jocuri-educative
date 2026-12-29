# Conținutul jocurilor și al activităților: analiza 2027 și lista de lucru

*Cerută de Flavian (29.12.2026): o analiză nouă (România și internațional) și o listă cu ce mai putem îmbunătăți, cu accent
pe **conținutul jocurilor și activităților pe care le avem deja**: mai adânc, mai variat, mai multe niveluri, mai multă
plăcere de a reveni, o progresie mai bună, mai multe teme. Nu funcții administrative noi.*

*Nu repetă analizele din 28.12 ([`README.md`](README.md), [`jocuri-3-6.md`](jocuri-3-6.md), [`gradinite.md`](gradinite.md),
[`after-school.md`](after-school.md), [`scoala-jocurilor.md`](scoala-jocurilor.md)); acolo erau funcțiile și gamificarea
pentru cei mici, aici e **cât conținut avem, unde e subțire și cum îl adâncim**. Numerele de la §1 sunt numărate din cod pe
29.12.2026 (v138). Sursele de pe internet sunt la §7; paginile au putut fi citite doar prin rezultatele căutării (deschiderea
directă a site-urilor era blocată din mediul de lucru), deci cifrele lor sunt cele declarate de firme, neverificate independent.*

**Legendă.** Efort: **S** = câteva zile · **M** = 1–2 săptămâni · **L** = peste 2 săptămâni. 🎙️ = are nevoie de înregistrări
noi cu vocea lui Kooli (acum nu avem credite de voce); fără 🎙️ = merge cu ce e înregistrat deja, cu textul citit de copil, de
profesor, de educatoare sau de părinte.

---

## 0. Pe scurt

1. **Avem mult conținut, dar într-un singur format.** Banca are **212.788 de întrebări** pe 1.308 lecții (CP–IV, trei
   niveluri), mai mult decât orice aplicație comparabilă. Însă aproape toate sunt „întrebare + 3 variante”. Cele 19 jocuri ale
   clasei schimbă doar „ambalajul” (șotron, vapoare, elastic), nu felul în care copilul gândește. Cei mari au mai puține
   întrebări, dar mai multe forme de exercițiu: Wordwall are 34 de șabloane interactive pe același conținut, Kahoot! are
   ordonare, răspuns scris și cursor pe o scară.
2. **Progresia e adâncă doar în câteva locuri.** Meseriile (25 × 50 de niveluri), șahul (5 centuri, 450 de probleme) și
   lecțiile au trepte. Lumea Cuburilor are doar **11 provocări**, Orașul are 7 tipuri de misiuni, „Ești arbitru!” are 58 de
   situații. Pentru comparație, Thinkrolls are 200–270 de niveluri pe joc, iar ChessKid peste 150 de lecții.
3. **Nu adaptăm dificultatea singuri.** Avem cele trei niveluri (Ușor / Normal / Greu, câte ~71.000 de întrebări fiecare), dar
   nivelul îl alege omul. Khan Academy Kids și Prodigy pornesc de la clasa copilului și se ajustează după răspunsuri.
4. **Nu revenim la ce s-a învățat.** Nimic nu readuce peste 1, 3 sau 8 săptămâni lecțiile vechi. Cercetarea (exersarea prin
   reamintire, repetarea la distanță, amestecarea) spune că asta fixează cel mai bine.
5. **Sezonul e doar decor.** Ninge, cad frunze, apar mărțișoare, dar nu există un pachet de conținut pentru 1 Decembrie,
   Crăciun, 1 Martie, Paște sau 1 Iunie, nici la școală, nici la grădiniță, nici acasă.
6. **La grădiniță, golul cel mai urgent e de conținut:** poveștile există doar pentru 13 din cele 36 de săptămâni (pilotul din
   februarie–martie 2027 trece repede de ele), iar la 5–6 ani nu există povești scrise pentru vârsta lor.
7. **Ce putem face fără voce nouă e mult:** formate noi derivate automat din banca existentă, provocări de construit, misiuni,
   probleme de șah generate, pachete de sezon, kituri de club pentru after-school, povești citite de adult. Doar câteva
   propuneri pentru 3–6 ani și pentru CP–I au nevoie de vocea lui Kooli (marcate cu 🎙️).
8. **Două locuri de verificat față de regulile produsului:** clasamentul „🏅 Cei mai rapizi dintre prieteni” de la Traseul cu
   obstacole și clasamentul live din finala Concursului național (§3.6).

---

## 1. Ce avem acum, numărat (29.12.2026)

| Unde | Ce | Cât |
|---|---|---|
| **Banca de întrebări** (`public/intrebari/`) | lecții din programă cu întrebări | **1.308** (CP 195, I 231, II 218, III 326, IV 338) |
| | întrebări, pe trei niveluri | **212.788** (CP 31.696 · I 38.172 · II 35.622 · III 52.489 · IV 54.809); Ușor 70.807, Normal 71.039, Greu 70.942 |
| | formatul | întrebare, răspunsul bun, 2 variante greșite, explicația, uneori un emoji |
| **Întrebările profesorului** (`server/questions.js`) | 6 formate: variante, adevărat/fals, număr, ordonează cuvintele, silabe, unește coloanele | câte face fiecare profesor; apar în jocurile școlii |
| **Lecții animate** | lecțiile programei, toate acoperite (`curriculum/STADIU.md`) | 1.308 din 1.308; ~2.170 de fișiere cu variantele „Completă” și opționalele |
| **Jocurile clasei** (`server/games.js`) | Țară, țară; Șotron; Elasticul; Rațele și vânătorii; Fazan; X și 0; Nu te supăra, frate; Șarpele; Vapoare; Ghicește cuvântul; Țări, orașe; Statuile; Quiz Arena; Matematica Aventurilor; Academia Cuvintelor; Escape Classroom; Edu Olympics; Atelierul de Logică; Pictorii isteți | **19** jocuri, toate pe aceeași bancă; 17 se joacă și acasă |
| **Cărți de citit** (`public/js/carti/`) | CP: 12 de ascultat; I–III: câte 99 (33 pe nivel); IV: 63 | **372** |
| **Povești de noapte** (`public/js/noapte/`) | câte 100 pe clasă, CP–IV | **500** |
| **Povești adevărate** (`public/js/adevarate/`) | istorie (40), lumea (30), credințe (20), „Cum funcționează?” (20), geografie, agricultură, păduri, faună, plante (câte 10) | **160** |
| **⚡ Kooli Fulger** (benzi desenate) | 5 volume (CP–IV), câte 10 episoade | **50** |
| **Texte funcționale** | bilete, afișe, invitații pe clase | 5 fișiere (CP–IV) |
| **🏛️ Muzeul meu** | 7 săli: animale, plante, roci, spațiu, invenții, arheologie, satul de demult | **1.412** exponate + **211** dinozauri |
| **🎨 Atelierul de pictură** | 15 categorii | **543** de planșe |
| **♟️ Școala de șah** | 5 centuri, 22 de lecții (27 de pași), problemele zilei pe 5 niveluri | **450** de probleme (90 pe nivel, cel mult „mat într-o mutare” și „matul ascuns”) |
| **🃏 Cărțile lui Kooli** | Războiul cu socoteli, Macao, Șeptică, Patru culori | 4 jocuri |
| **🎓 Școala jocurilor** | Domino (11 pași de lecție, 3 niveluri, familia, insignă) | 1 joc (încă 27 propuse în `scoala-jocurilor.md`) |
| **🏗️ Lumea Cuburilor** | provocări de construit cu planul pe insulă, comoara zilei, mina | **11** provocări |
| **🏙️ Orașul** | misiuni (colet, pasager, cursă, parcare, sărituri, puzzle, tren), 20 de piese de puzzle pe cartier | 7 tipuri de misiuni |
| **👷 De-a meseriile** | 25 de meserii × 50 de niveluri (5 trepte) | 1.250 de niveluri, sarcini generate |
| **🏅 Ești arbitru!** | fotbal, baschet, handbal, volei, tenis de masă, atletism, înot, oină | 8 sporturi, 49 de reguli, **58** de situații |
| **🌱 Grădina mea** | plantele lunii, 4 etape, 4–9 straturi | 12 luni |
| **Traseul cu obstacole / Traseul meu** | 3 trasee (Ușor, Mediu, Greu) + traseele copiilor din 11 piese | 3 + câte fac copiii |
| **Magazinul meu, Animăluțele, Bătălia Culorilor, Garderoba, Albumul** | jocuri de răsplată, legate de lecții | Bătălia: 23 de stropitori și ținte; Albumul: un abțibild pe lecție |
| **Concursul național** | două ediții pe an, Matematică și Română, I–IV | 3 etape |
| **Acasă 3–6** (`public/js/mici/`) | povești 3 ani (32) și 4 ani (32); Ideea zilei: 36 de săptămâni, 180 de zile; rutine 6, emoții 7, siguranță 7 | 64 de povești; **0** scrise pentru 5–6 ani (folosesc cele 12 cărți de ascultat de la CP) |
| | „Gândesc”, „Numărăm”, „Ce animal este?”: 34 de animale, 8 culori, 3 forme, 8 fructe, 3 legume, 16 lucruri, 10 cifre, 12 dinozauri | datele sunt mici: o rundă se repetă repede |
| | 🎪 Joacă: 7 jocuri; 15 poze de puzzle, 3 grupe de umbre, 14 perechi de animale, 7 instrumente, 14 mișcări, 23 de misiuni prin casă | |
| | 🧱 Construim: 7 piese, **10** modele „Fă ca mine” | |
| | 🌼 Poienița: **64** de lucruri | |
| **Grădinița** | Jocul grupei: 36 de săptămâni × 5 zile × 8 întrebări (~1.440), 180 de povești de ordonat, 180 de sortări, 180 de modele, 36 de jocuri de memorie | |
| | Idei de activități: 174 în bancă, 534 cu programul pe tot anul; programul: 36 de săptămâni, 360 de activități | |
| | poveștile săptămânii | doar pentru **13** din 36 de săptămâni (`SARCINI.md`) |
| **After-school** | 🎲 După teme: întrebări din lecții pe clasa fiecărui copil, 4 echipe, 15 minute; jocuri fără ecran | **10** jocuri fără ecran |
| | 💡 Idei după teme | 120 de activități (6 domenii × 20) |
| | 🗺️ Expediția (și la școală) | 2 hărți: România (37 de opriri), În jurul lumii (30) |

**Ce reiese din numere.** Textele (cărți, povești, lecții, muzeu) sunt foarte multe. Jocurile care țin copilul mult timp
(Lumea Cuburilor, Orașul, șahul după centura a 5-a, „Ești arbitru!”, jocurile celor mici) au puțin conținut propriu și se
termină repede: exact ce a spus copilul de clasa I care s-a plictisit de Oraș.

---

## 2. Cât conținut au alții și cum îl organizează

### 2.1 Internațional

| Aplicație | Cât conținut (declarat) | Cum e organizată progresia | Ce îi aduce pe copii înapoi (fără presiune) | Ce luăm |
|---|---|---|---|---|
| **Khan Academy Kids** (2–8 ani) | peste 4.000 de activități, cărți și videoclipuri; câteva sute de cărți [1][2] | **drumul de învățare** pornește de la clasa copilului, apoi se ajustează după fiecare lecție: mai multe ajutoare când greșește, sărituri când știe; se rotește între materii [3] | personaje, biblioteca deschisă, colecții; totul gratuit, fără reclame | adaptarea automată (F1); rotația între materii în drumul zilei (M4) |
| **Lingokids** (2–8) | peste 4.000 de jocuri, cântece și episoade; 650+ obiective de învățare [4][5] | „Playlearning” pe secțiuni și obiective | cântece și episoade noi des, personaje | multe formate scurte pe același obiectiv |
| **Duolingo ABC** (3–8) | peste 700 de lecții [6] | lecții în ordine, pe niveluri (nivelurile nu sunt confirmate oficial) | lecții foarte scurte, gratuit, fără internet | lecții de 2–3 minute pentru cei mici |
| **Toca Boca** | jucării digitale deschise [7][8] | **fără progresie**: „jucării, nu jocuri”, fără obiective fixe, fără răspuns greșit | libertatea și creația copilului | ateliere deschise (Construim, Lumea Cuburilor) cu o mică invitație, nu cu un scor |
| **Endless Alphabet / Reader** (Originator) | cuvinte și cuvinte de bază animate [9] | un cuvânt pe rând, puzzle de litere, apoi puzzle de propoziție | umorul (monștri), nimic de pierdut | același conținut în două forme: cuvântul, apoi propoziția |
| **Prodigy Math** (I–VIII) | peste 1.500 de abilități, aliniate la programele locale [10][11] | **algoritm adaptiv**; ținta propusă: 50 de întrebări pe săptămână | lumea de joc, însoțitorii | adaptarea, da; **modelul de afaceri, nu**: în 2021, 22 de organizații au cerut FTC o anchetă, cu 16 reclame la abonament în 19 minute de joc [12][13] |
| **ABCmouse** (2–8) | peste 10.000 de activități, peste 850 de lecții, 10 niveluri [14][15] | **un drum pas cu pas** pe 10 niveluri | bilete, avatar, cameră de decorat | drumul lung pe niveluri; fără magazinul de bilete |
| **Teach Your Monster to Read** (3–6) | 3 jocuri; al treilea are 47 de planete (niveluri); ~22 de săptămâni la 20 de minute pe săptămână [16][17] | **etape clare**: începi al doilea doar după primul | monstrul copilului, pe care îl „învață” și îl îmbracă | un traseu cu durată cunoscută (le spune părinților „în 22 de săptămâni”) |
| **DragonBox Algebra** | 5 „lumi” × 20 de niveluri [18] | imaginile devin treptat simboluri și numere; stele în plus pentru mai puține mutări | descoperirea regulii, nu memorarea; un studiu cu varianta adaptivă: ~93% au rezolvat ecuații în mai puțin de 2 ore [19] | treceri lente de la imagine la abstract (bănuții → numere → socoteli); stele pentru „mai puține mutări” la Lumea Cuburilor |
| **Osmo Genius** | Tangram: 500+ de puzzle-uri; Words: 150+ [20][21] | puzzle-uri pe dificultate | obiecte reale pe masă, văzute de cameră | fișe și sarcini prin casă legate de fiecare joc |
| **Minecraft Education** | 500–600 de lecții, 6 materii, lumi de pornire și „kituri” pe materie [22][23] | lecții independente cu ghid pentru profesor | construcția liberă, munca în echipă | **provocări de construit legate de programă** (F2), cu ghidul învățătorului |
| **Roblox (Mission: Mars)** | experiențe educative făcute de muzee și studiouri [24][25] | misiuni de inginerie, cu ghid de lecție fără ecran înainte | proiectarea și testarea, pe date reale | lecția fără ecran înaintea jocului (A2, kiturile de club) |
| **Seesaw** | peste 6.000 de activități PreK–6 + biblioteca făcută de profesori [26][27] | activități alese de profesor; lecții noi în fiecare trimestru | profesorul și colegii | **banca școlii**: conținutul făcut de profesori, împărțit (Ș5) |
| **Kahoot!** | creat de profesori | formate: variante, adevărat/fals, răspuns scris, **ordonare (puzzle)**, **cursor pe scară**, sondaj [28] | ritmul de concurs (la ei, pe viteză) | formatele noi (Ș1); fără clasament pe viteză |
| **Wordwall** | **34 de șabloane interactive și 20 de fișe tipărite**; 12 în varianta gratuită [29][30] | același conținut trece dintr-un șablon în altul (de la „potrivește” la „sortează”) | profesorul schimbă jocul fără să scrie din nou | **un conținut, mai multe jocuri** (Ș1) |
| **ClassDojo** | seria „Big Ideas” (episoade SEL de câteva minute, cu întrebări de discuție); Dojo Islands, lume comună pentru 5–12 ani [31][32] | episoade scurte + discuție în clasă | lumea comună a clasei, fără nimic de cumpărat | episoade scurte de emoții și prietenie urmate de discuție |
| **ChessKid** | peste 150 de lecții interactive, sute de videoclipuri, mii de probleme; niveluri până la „King” [33][34] | nivel nou după lecții terminate | problemele zilei, partidele cu prieteni (fără chat liber) | centurile 6–8 și multe probleme (F4) |
| **Thinkrolls 1 / 2 / Space** | 207 / 270 / 218 niveluri, câte două trepte de vârstă [35][36] | **câte un element nou pe rând** (stânca, gheața, baloanele), apoi combinate | încercări nelimitate, fără pedeapsă | Lumea Cuburilor și Construim: piese noi introduse pe rând, cu provocări care le combină |
| **PBS KIDS Games** | 250–300+ de jocuri gratuite, adăugate des [37][38] | multe jocuri scurte pe personaje | jocuri noi des, gratuit, fără cumpărături | conținut nou des și anunțat (pachetele de sezon) |
| **GCompris** (open source, 2–10 ani) | ~190 de activități (în 2024) [39] | pe domenii și niveluri | multe activități mici diferite | lista lor de tipuri (labirint, ceas, cântar, ordonare) e o verificare bună pentru formatele noastre |

### 2.2 România

| Produs | Ce are | Ce nu are (față de noi) |
|---|---|---|
| **Kinderpedia** | gestiunea grădiniței; un ghid de „învățare activă” (2023) [40] | nu am găsit o bibliotecă de jocuri sau activități pentru copii; doar cuprinsul ghidului s-a văzut |
| **Edus** | nu am găsit în căutare o platformă cu acest nume pentru clasele primare; de verificat de Flavian (numele exact sau adresa) | – |
| **Digitaliada** (Fundația Orange) | sute de materiale în română, teste digitale pentru I–VIII făcute cu Kahoot!, Quizizz, Socrative; mai ales gimnaziu [41][42] | fără joc continuu, fără progresie pe copil |
| **Brio** | teste standardizate (pilot cu ministerul în 2022; studiul UNICEF–Brio din 11.12.2026: 27–40 de itemi, 4 variante) [43][44] | evaluare, nu exersare prin joc |
| **Manuale digitale** (manuale.edu.ro) | „AMII”: animații, exerciții interactive, fișe, pe lângă manual [45] | exerciții puține pe lecție, fără joc pe tablă cu toată clasa |
| **Wordwall în clasele românești** | apare des în proiectele de lecție de la CP (potrivire, „detectivul de cuvinte”, adunări pe tablă) [46][47] | conținutul îl face fiecare învățătoare de la zero; nu e legat de programa pe lecții |
| **Kidibot** | lectură prin chestionare și puncte, peste 100.000 de utilizatori [48] | fără 3–6 ani, fără jocuri de clasă |
| **VoxiKids** | logopedie prin joc, 2,5–6 ani, peste 200 de jocuri [49] | doar vorbire |
| **„Joc Matematica”** | adunări, scăderi, descompuneri pentru CP–II [50] | un singur fel de exercițiu |
| **LEXISCOR** (Editura Gama) | program de lectură CP–II [51] | nu e clar dacă are aplicație |

**Ce reiese pentru România:** nimeni nu are, pe programa românească, joc la tablă + joc acasă + grădiniță + after-school
pe același conținut. Golul nostru față de practica din clase e **Wordwall**: învățătoarele vor potrivire, sortare, ordonare și
„detectiv de cuvinte” gata făcute pe lecția de azi. Noi avem lecția de azi; ne lipsesc formele.

### 2.3 Opt lecții de luat

1. **Varietatea formelor contează mai mult decât volumul.** Cei mari au 4.000–10.000 de activități, dar în zeci de forme. Noi
   avem de 20 de ori mai multe întrebări, într-o singură formă.
2. **Un conținut, mai multe jocuri** (Wordwall): aceleași perechi devin „potrivește”, „sortează”, „memorie”, „adevărat/fals”.
   La noi, multe forme se pot **deriva automat** din banca existentă (§3.1).
3. **Progresie vizibilă, cu durată cunoscută**: lumi × niveluri (DragonBox 5 × 20), planete (Teach Your Monster: 47), centuri
   (ChessKid). Copilul știe unde e; părintele știe cât mai e.
4. **Adaptarea pornește de la clasă și se ajustează în tăcere** (Khan Kids): fără etichete de „slab”.
5. **Câte un element nou pe rând, apoi combinat** (Thinkrolls): așa se fac 200 de niveluri din 7 elemente.
6. **Revenirea fără presiune** vine din: lucruri noi des (PBS KIDS), creație proprie și împărțirea ei cu prietenii aprobați
   (Toca, Traseul meu), colecții care nu se pierd, legătura cu lumea reală (Osmo, Mission: Mars).
7. **Ce nu copiem:** reclamele la abonament în fața copilului, avantajul vizibil al celor care plătesc (plângerea despre
   Prodigy [12][13]), magazinul cu bilete (ABCmouse), punctajul pe viteză (Kahoot!).
8. **Cercetarea:** exersarea prin reamintire bate recitirea; repetarea la distanță ajută și la matematică; amestecarea tipurilor
   de exerciții ajută, deși la început pare că merge mai prost [52][53][54]. Toate trei se pot face cu banca pe care o avem.

---

## 3. Auditul jocurilor noastre, unul câte unul

Fiecare rând: ce există, ce lipsește (față de programă și de cei de la §2), ce propunem. Propunerile din lista finală (§5)
au codul lor (Ș1, G2, F3…).

### 3.1 Școala

| Joc / modul | Ce există | Ce lipsește | Ce propunem (efort, voce) |
|---|---|---|---|
| **Banca de întrebări** | 212.788 de întrebări, 3 niveluri, explicații | un singur format; nimic de ordonat, de potrivit, de sortat, de așezat pe dreapta numerelor | **Ș1 Formate noi derivate din bancă**: *Adevărat sau nu?* (întrebarea cu un răspuns propus: bun sau o variantă greșită) pentru toate cele 212.788; *Unește perechile* (4 întrebări scurte din aceeași lecție cu răspunsurile lor amestecate); *Ordonează* (șiruri și pași la matematică, generați; propoziții din cele 372 de cărți, pe cuvinte); *Sortează în coșuri* (după emoji sau după tipul răspunsului: par/impar, substantiv/verb, viețuitoare/obiect); *Dreapta numerelor* (cursor; generat la matematică, ca la Kahoot!). M–L, fără voce |
| **Cele 19 jocuri ale clasei** | mecanici diferite, aceeași bancă; echipe, dueluri, Statuile și Escape pentru toată clasa | toate cer „alege din 3”; prea multe dueluri elev contra elev; nimic pe sezon | fiecare joc primește cel puțin 2 formate din Ș1 (de exemplu Vapoare: „unește perechile” ca să tragi; Șotron: „ordonează”); **Ș3 jocuri cooperative pentru toată clasa** (vezi mai jos); **Ș4 pachete de sezon** |
| **Escape Classroom, Statuile** | singurele jocuri „toată clasa împreună” | doar 2 din 19 | **Ș3**: încă 3 jocuri în care clasa luptă cu o provocare, nu elev cu elev: 🧩 *Puzzle-ul clasei* (fiecare răspuns bun pune o piesă dintr-o imagine mare), 🌉 *Podul clasei* (fiecare răspuns bun pune o scândură; la capăt, mascota clasei trece), 🚀 *Racheta clasei* (5 trepte, fiecare cu alt format). Fără nume de copii pe ecran. S–M fiecare, fără voce |
| **Lecțiile animate** | 1.308 lecții, exerciții la final, Kooli care „dă lecția înapoi” | după lecție, întrebările lecției nu mai revin decât dacă profesorul le alege | **Ș2 Recapitularea care revine**: vinerea, butonul „🔁 Amestecul săptămânii” face un joc din lecțiile predate acum 1, 3 și 8 săptămâni (din planificare și din „lecție predată”) plus lecțiile la care clasa a greșit des („Ce le e greu elevilor”). S–M, fără voce |
| **Întrebările profesorului** | 6 formate, apar în toate jocurile | rămân la profesorul care le-a scris | **Ș5 Banca școlii**: profesorul bifează „împart cu colegii” pe un set; colegii de același an îl văd și îl pot copia; directorul vede doar câte seturi există. M, fără voce |
| **Testul săptămânii, provocarea zilnică** | există | aceleași întrebări ca jocurile | folosesc formatele Ș1 (mai ales ordonarea și perechile) și amestecul Ș2 |
| **Expediția clasei** | 2 hărți, 67 de opriri, o provocare la fiecare oprire | două hărți ajung pentru un an | **A4** (comun cu after-school-ul): hărți noi |

**Față de programa CP–IV, ce nu exersează jocurile** (lecțiile animate acoperă tot, jocurile nu): ordinea și succesiunea
(evenimente în timp, pașii unei probleme, propoziția în cuvinte, la română I–IV), estimarea și dreapta numerelor (matematică
I–IV), clasificarea (științe, explorarea mediului), potrivirea termen–definiție (istorie, geografie, civică la III–IV),
citirea ceasului și a calendarului (I–II), banii și restul (I–IV), harta și punctele cardinale (geografie IV). Ș1 le acoperă
pe primele patru; Orașul (F3) pe ultimele trei.

### 3.2 Grădinița

| Joc / modul | Ce există | Ce lipsește | Ce propunem (efort, voce) |
|---|---|---|---|
| **🎲 Jocul grupei** | 36 de săptămâni: 8 întrebări pe zi, ordonează povestea, sortează, continuă modelul, memorie | formatele cognitive de bază din curriculum (domeniul E): ce lipsește, labirintul, corespondența unu la unu, mai mult/mai puțin; partea de mișcare e doar o „pauză” | **G2 Jocul grupei v3**: 🔍 *Ce lipsește?* (5–7 imagini, una dispare), 🍎 *Câte puneți?* (atingi atâtea mere câte arată zarul), ⚖️ *Unde sunt mai multe?*, 🌀 *Labirintul* pe display, 🔊 *Al cui e sunetul?* (din cele 157 de sunete reale); plus butoanele „🐸 Mișcă-te ca…” și „🗿 Statuile” în „Azi la grupă” (există acasă, lipsesc în portal). M, fără voce (educatoarea citește) |
| **Poveștile săptămânii** | 13 săptămâni | săptămânile 14–36 | **G1**: câte 2 povești pe săptămână pentru săptămânile 14–36 (46), pe tema săptămânii, cu 3–4 cartonașe pentru „Ordonează povestea”. M, fără voce la grădiniță (citește educatoarea); aceleași texte intră acasă în „📚 Împreună” |
| **Programul pe an** | 36 de săptămâni, 6 teme anuale | sărbătorile sunt „lipite” pe teme; o grădiniță care face Crăciunul sau 1 Martie trebuie să sară săptămâna | **G3 Zile de sărbătoare**: 10 pachete scurte (2–3 zile) de intercalat: Ziua Recoltei, 1 Decembrie, Moș Nicolae, Crăciunul, 24 Ianuarie, Mărțișorul, 8 Martie, Paștele, Ziua Pământului, 1 Iunie. Fiecare: ideea zilei, 8 întrebări, o sortare, o poveste scurtă, o activitate de arte. S–M, fără voce |
| **Conținutul făcut de educatoare** | nu există (educatoarea alege din ce e gata) | educatoarele își fac singure planșe pe Wordwall sau pe hârtie | **G4 „Jocul meu”**: editor simplu cu imagini din biblioteca aplicației (emoji, planșele de pictură, muzeul): 4–8 întrebări cu imagini, o sortare în 2 coșuri, o ordine de 3–4 cartonașe; îl joacă grupa ca pe Jocul grupei. M, fără voce |
| **Dimineața grupei, Harta anului, Arată copiilor** | există | – | intră pachetele G3 (ziua de sărbătoare apare pe hartă ca o stea mică, fără puncte) |

**Față de curriculumul pentru educație timpurie (2019), pe domenii** [55][56]: **A** (fizic, sănătate) are Statuile și
Mișcă-te ca…, dar nu în portal (G2); **B** (socio-emoțional) are emoțiile grupei la dimineață și rutinele, dar niciun joc în
care copiii *aleg împreună* ce să facă (propunere mică în G2: „Ce facem când…?”, 3 imagini, grupa votează cu mâna);
**C** (atitudini în învățare) e bine acoperit; **D** (limbaj, premisele citirii) are povești și cuvinte, dar nu conștiința
sunetelor (primul sunet, silabele bătute din palme); varianta pe proiector merge fără voce (educatoarea rostește, copiii bat
din palme), cea de acasă are nevoie de voce (🎙️, deja în `docs/gradinita/voce-faza-1.md`); **E** (cognitiv) se întărește cu
G2.

### 3.3 After-school

| Joc / modul | Ce există | Ce lipsește | Ce propunem (efort, voce) |
|---|---|---|---|
| **🎲 După teme** | 15 minute de întrebări pe clasa fiecărui copil, 4 echipe; 10 jocuri fără ecran | un singur format; copiii de clase diferite nu lucrează niciodată *împreună*; 10 jocuri fără ecran se termină în 2 săptămâni | **A1 După teme v2**: formatele Ș1; runda „🤝 Mare + mic” (un copil de III–IV și unul de CP–I răspund împreună la o întrebare de clasa celui mic, cel mare explică); „🧠 Problema săptămânii” (o problemă deschisă de logică sau de construit, 20 de minute, fără ecran); jocurile fără ecran de la 10 la 40. S–M, fără voce |
| **💡 Idei după teme** | 120 de activități | activități de o zi; nimic pe mai multe săptămâni | **A2 Kituri de club pe 8 săptămâni** din ce avem: ♟️ *Clubul de șah* (lecțiile și problemele lui Poni, turneul de final fără clasament: toți primesc diploma de participare), 🔬 *Micii exploratori* (experimente din „Idei” + sălile Muzeului), 🎭 *Povești și teatru* (cărțile și poveștile de noapte, jucate), 🏗️ *Micii ingineri* (provocările din Lumea Cuburilor și cutii de carton), 🎲 *Jocurile bunicilor* (Școala jocurilor + jocurile copilăriei). Fiecare: fișa animatorului pe săptămâni, ce e pe ecran și ce nu, mesajul săptămânal către familii, diploma de final. M fiecare kit (S după primul), fără voce |
| **Vacanțele** | nimic separat | after-school-urile țin tabere de vară și de iarnă, cu program toată ziua | **A3 Pachetul de vacanță**: 2 săptămâni × 5 zile, cu temă pe zi (Ziua apei, Ziua orașului, Ziua jocurilor de demult…), o activitate de dimineață, o ieșire propusă, un joc de grupă, o poveste, o oprire de Expediție. M, fără voce |
| **🗺️ Expediția** | România (37), În jurul lumii (30) | doar două hărți (`SARCINI.md`: „mai multe hărți, dacă Flavian le vrea”) | **A4 Hărți noi**: 🌊 *Dunărea, de la izvor la Deltă* (~25 de opriri), 🇪🇺 *Prin Europa* (~30), 📚 *Drumul poveștilor* (opriri în poveștile noastre). S fiecare, fără voce |

### 3.4 Acasă, 6–10 ani

| Joc | Ce există | Ce lipsește | Ce propunem (efort, voce) |
|---|---|---|---|
| **⚡ Întrebări rapide, Jocurile clasei acasă, Meseriile** | banca pe 3 niveluri; meseriile cu 50 de niveluri | nivelul îl alege omul; copilul care greșește mult rămâne la „Normal” | **F1 Nivelul potrivit, singur**: pornim de la clasa copilului; după 4 răspunsuri bune la rând urcăm un nivel, după 2 greșeli la rând coborâm; copilul poate cere „💪 Vreau mai greu”; părintele vede doar „exersează la nivelul potrivit” (fără „slab”). M, fără voce |
| **🏗️ Lumea Cuburilor** | 11 provocări, comoara zilei, mina, animăluțe | provocările se termină într-o seară; nimic de la clasa a III-a încolo (arii, perimetre, fracții) | **F2 60 de provocări pe 6 insule**: 🔢 *Numărăm* (I–II: turnuri de 10, scări din 2 în 2), 🔷 *Forme și simetrie*, 📐 *Arii și perimetre* (III–IV: „un țarc cu perimetrul 12”), 🍕 *Fracții colorate* („o jumătate roșie, un sfert galben”), 🏰 *România în cuburi* (o cetate dacică, o biserică de lemn, un far de la Marea Neagră, după fotografii libere, fără mărci), 🐾 *Case pentru animale* (vizuina, stupul, cuibul: legate de Muzeu). Plus ⭐ „cu mai puține cuburi” (ca la DragonBox) și 📜 „Planul meu”: copilul face un plan, prietenul aprobat îl construiește. M, fără voce (copiii citesc; la CP–I, planul se vede fără să fie citit) |
| **🏙️ Orașul** | Drumul mare, 7 tipuri de misiuni, puzzle pe cartier, meserii cu întrebări | misiunile nu au poveste; programa (ceasul, banii, harta, circulația) nu e în misiuni | **F3 Misiuni pe programă și în lanț**: 🚦 *Pietonul atent* (educație rutieră I–IV: trecerea, semaforul, centura; opționalul are 37 de lecții la noi); 🕐 *Trenul de la ora 3* (citim ceasul, I–II); 💰 *Restul corect* (I–IV); 🧭 *Harta orașului* (punctele cardinale, IV); misiuni în lanț de 3–5 („Pachetul pentru bunica”, cu un fir de poveste); evenimente de sezon (târgul de Crăciun, mărțișoarele, zilele orașului). M, fără voce |
| **♟️ Școala de șah** | 5 centuri, 22 de lecții, 450 de probleme până la „mat într-o mutare” | după centura a 5-a nu mai e nimic: matul în 2, temele tactice, finalurile | **F4 Centurile 6–8**: 🥋 *Tactici* (țintuirea, atacul dublu, frigarea, piesa neapărată), 🥋 *Mat în 2*, 🥋 *Finaluri* (regele și regina contra regelui, regele și turnul, pionul care aleargă: regula pătratului); problemele de la 450 la ~1.200, generate cu scriptul existent (`scripts/sah-probleme.mjs`); pentru 5–7 ani, „șahul mic” (războiul pionilor, tabla 6×6). M; lecțiile noi cer 🎙️ pentru CP–I (II–IV citesc) |
| **🎓 Școala jocurilor** | Domino | celelalte jocuri, deja planificate în `scoala-jocurilor.md` | nu repetăm planul; adăugăm doar regula de conținut: fiecare joc nou vine cu **„problema zilei”** (o poziție de rezolvat, ca la șah), ca să aibă ce aduce mâine. Lecțiile vorbite ale jocurilor noi cer 🎙️ |
| **📚 Povești** (cărți, noapte, adevărate, Kooli Fulger) | 372 + 500 + 160 + 50 | povești în care copilul alege; poezii, ghicitori, numărători (programa CP–II); creația copilului | **F5**: 🔀 *Povești cu alegeri* (10 pe clasă, câte 2–3 răscruci, toate finalurile bune); 🖼️ *Fă-ți povestea* (copilul alege 4 scene și personaje din cele desenate deja, scrie sau alege câte o propoziție, iese o carte a lui în galerie); 🎵 *Poezii, ghicitori și numărători* originale (100 de texte scurte, pe clase). M; 🎙️ doar pentru citirea cu voce la CP–I |
| **🏛️ Muzeul meu** | 1.412 exponate, 211 dinozauri, fapte, ghicitori, întrebări, câmpul „⏳ Când” | se vizitează exponat cu exponat; nimic de *făcut* cu ele | **F6**: 🧭 *Expedițiile muzeului* (5 exponate pe o temă: „3 animale din România care dorm iarna”); ⏳ *Linia timpului* (ordonezi invenții și descoperiri după „Când”, din datele existente); 🖼️ *Sala mea* (copilul își alege 6 exponate și le face o sală, arătată familiei); sală nouă 🫀 *Corpul omenesc* (științe III–IV, educație pentru sănătate). M; faptele noi cer 🎙️ doar pentru cei care nu citesc |
| **🏅 Ești arbitru!** | 8 sporturi, 58 de situații | puține situații pe sport (~7) | **F7**: încă 6 sporturi (gimnastica, tenisul, ciclismul, schiul, rugby fără contact, minifotbalul de sală) și situațiile de la 58 la ~200, plus „fair-play: ce faci tu?” (educație fizică și opționalele de sport). S–M, fără voce |
| **👷 De-a meseriile** | 25 × 50 de niveluri | sarcinile sunt mereu socoteli; dentistul, pădurarul și actorul nu au clădire în Oraș | **F7**: „povestea turei” (fiecare treaptă începe cu o situație: „azi la spital a venit…”), clădiri în Oraș pentru cele 3 meserii; cronometrul să poată fi oprit de părinte |
| **🎨 Atelierul de pictură** | 543 de planșe | planșe de sezon; „pictează după model” | în pachetele de sezon (Ș4): 30 de planșe pe sărbători; S |
| **✍️ Scriem** | literele și cifrele | Q, W, Y (cer 🎙️); cuvinte întregi | „scriu primul cuvânt” cu literele deja învățate (masă, mama, Ana); S, fără voce nouă (cuvintele se arată, nu se rostesc) |
| **🌱 Grădina, 🥚 Animăluțele, 🏪 Magazinul, 💦 Bătălia** | jocuri de răsplată, legate de lecții | – | nu le adâncim acum; primesc formatele Ș1 acolo unde pun întrebări |

### 3.5 Acasă, 3–6 ani

| Joc | Ce există | Ce lipsește | Ce propunem (efort, voce) |
|---|---|---|---|
| **🎪 Joacă** | 7 jocuri: 15 poze de puzzle, 3 grupe de umbre, 14 perechi, 7 instrumente, 14 mișcări, 23 de misiuni | după o săptămână, copilul a văzut tot | **M1 Mai mult în aceleași jocuri**: puzzle de la 15 la 60 de poze (din Muzeu și din planșe), umbre de la 3 la 10 grupe, perechi de la 14 la 40 (sunetele există), orchestra cu 10 ritmuri „de cântec” de urmat, misiuni prin casă de la 23 la 60. S, fără voce acolo unde nu se rostește nimic nou (puzzle, umbre, perechi, ritmuri); 🎙️ pentru misiunile noi, care se spun |
| **🧱 Construim** | 10 modele „Fă ca mine” | modelele se termină într-o zi; nimic „pentru cineva” | **M2**: 10 → 40 de modele pe 4 trepte de vârstă; „🏠 Construiește pentru…” (apare un animal și silueta casei lui: copilul o face cum vrea, nu există „greșit”); piesele noi introduse pe rând, ca la Thinkrolls (scândura lungă, puntea, fereastra). S–M, fără voce (invitațiile sunt imagini) |
| **📖 Povești** | 32 la 3 ani, 32 la 4 ani | **nimic scris pentru 5–6 ani** | **M3**: 40 de povești pentru 5 și 6 ani (mai lungi, cu o problemă de rezolvat și o întrebare „ce ai fi făcut tu?”), întâi în „📚 Împreună” (le citește părintele). M; 🎙️ pentru ecranul copilului |
| **▶ Drumul zilei** | carte → 3 întrebări → „Ce animal este?” → pictură | e același în fiecare zi; jocurile din 🎪 și 🧱 nu intră | **M4 Drumul zilei variat**: 6 trasee care se rotesc (poveste + joc din 🎪 + mișcare + construit; poveste + perechi + pictură…), cu tema zilei din „Azi la grădiniță” când copilul e legat de grupă. S, fără voce |
| **🧩 Gândesc, 🔢 Numărăm** | datele: 3 forme, 3 legume, 8 culori | rundele se repetă | jocuri vizuale noi pe aceleași date, fără nume rostite: *pune forma în gaura ei*, *găsește la fel*, *unește punctele 1–10* (cifrele sunt înregistrate). S; formele și legumele noi cer 🎙️ (numele lor) |
| **🌼 Poienița, 📒 Albumul** | 64 de lucruri, album pe grupe | paginile ca scene în care copilul lipește liber (în `SARCINI.md`) | **M5 Albumul cu scene**: 8 scene goale (ferma, pădurea, marea, cerul…) în care copilul așază abțibildurile cum vrea; scena salvată ca o pictură. S–M, fără voce |

### 3.6 Două lucruri de verificat față de regulile produsului

| Ce | Unde | Propunere |
|---|---|---|
| **„🏅 Cei mai rapizi dintre prieteni”**: primii 10, cu 🥇🥈🥉 | Traseul cu obstacole (`public/js/familie.js`, ecranul traseelor) | e un clasament al copiilor, deci contra regulii. Îl înlocuim cu „⏱️ recordul tău” și „👋 prietenii care l-au terminat săptămâna asta” (fără ordine). S, fără voce |
| **Clasamentul live din finală, „primii 10%”, „primii 50”** | Concursul național (`server/concurs.js`) | e o competiție anunțată, cu premii de la parteneri: **de hotărât de Flavian** dacă rămâne excepție de la regulă sau trecem la praguri („toți cei peste 80% primesc diploma de aur”) |

---

## 4. Formatele noi, pe scurt (baza pentru Ș1, A1, G2)

| Format | De unde vine conținutul | Unde se folosește | Ce exersează (programă) |
|---|---|---|---|
| ✅ **Adevărat sau nu?** | orice întrebare din bancă + răspunsul bun sau o variantă greșită | toate jocurile | verificarea, atenția |
| 🔗 **Unește perechile** | 4 întrebări scurte din aceeași lecție | Vapoare, X și 0, Academia, acasă | potrivirea termen–definiție (istorie, geografie, civică, engleză) |
| 🔢 **Ordonează** | șiruri și pași generați la matematică; propoziții din cele 372 de cărți; date din Muzeu | Șotron, Elasticul, Escape | succesiunea, propoziția, linia timpului |
| 🧺 **Sortează în coșuri** | lecțiile cu categorii (emoji, tip de răspuns) + seturi noi scrise de noi | Pictorii isteți, Jocul grupei, After-school | clasificarea (științe, română, matematică) |
| 📏 **Dreapta numerelor** | generat la matematică (I–IV) | Edu Olympics, Matematica Aventurilor | estimarea, ordinul de mărime |
| 🔤 **Scrie răspunsul** | întrebările cu răspuns scurt (număr, un cuvânt) | acasă, Quiz Arena | ortografia, calculul fără variante |

Regula: niciun format nou nu are cronometru la CP–I și nimic nu se punctează pe viteză în jocurile pentru toată clasa.

---

## 5. Lista de lucru, în ordinea priorității (25)

Fiecare: ce facem, de ce (golul față de cei de la §2 sau față de programă), efortul, dacă are nevoie de voce nouă și de ce
depinde. Totul respectă regulile: fără clasamente, fără serii de zile cu presiune, fără cutii cu noroc, fără vânzare către
copil, doar vocea masculină a lui Kooli, conținut original, fără sânge sau moarte; manualul se actualizează în același commit.

### 🏫 Școala

| # | Ce | De ce | Efort | 🎙️ | Depinde de |
|---|---|---|---|---|---|
| **Ș1** | **Formate noi derivate din banca de 212.788 de întrebări**: adevărat/nu, perechi, ordonează, sortează, dreapta numerelor, răspuns scris (§4); fiecare dintre cele 19 jocuri primește cel puțin două | Wordwall (34 de șabloane), Kahoot! (ordonare, cursor); programa cere ordine, clasificare, potrivire | M–L | nu | motorul comun al jocurilor; verificarea automată a perechilor (să nu aibă două răspunsuri bune) |
| **Ș2** | **🔁 Amestecul săptămânii**: lecțiile de acum 1, 3 și 8 săptămâni + cele grele pentru clasă, un buton, vinerea | repetarea la distanță și amestecarea [52][53]; nimeni din România nu o face | S–M | nu | planificarea, „lecție predată”, „Ce le e greu elevilor” |
| **Ș3** | **3 jocuri cooperative pentru toată clasa**: Puzzle-ul clasei, Podul clasei, Racheta clasei | doar 2 din 19 jocuri sunt „toată clasa”; regula fără clasamente; ClassDojo, Expediția | S–M fiecare | nu | Ș1 pentru Racheta (5 formate) |
| **Ș4** | **Pachete de sezon** (comune școală, grădiniță, acasă): 1 Decembrie, Crăciun, 24 Ianuarie, Mărțișor, Paște, Ziua Pământului, 1 Iunie, Școala altfel; câte 30–60 de întrebări pe clasă, 30 de planșe, fundaluri | sezonul e acum doar decor; PBS KIDS aduce conținut nou des | M (primul), S (următoarele) | nu | decorul de sezon existent; **Mărțișorul trebuie gata până pe 20 februarie** |
| **Ș5** | **Banca școlii**: seturile profesorilor, împărțite cu colegii de an | Seesaw (biblioteca făcută de profesori), Wordwall în clasele noastre | M | nu | întrebările profesorului (există) |

### 🧸 Grădinița

| # | Ce | De ce | Efort | 🎙️ | Depinde de |
|---|---|---|---|---|---|
| **G1** | **Poveștile săptămânilor 14–36** (46 de povești, cu cartonașele de ordonat) | pilotul trece de săptămâna 13 în aprilie; `SARCINI.md` | M | nu (citește educatoarea) | verificarea unei educatoare (hotărârea 7) |
| **G2** | **Jocul grupei v3**: Ce lipsește?, Câte puneți?, Unde sunt mai multe?, Labirintul, Al cui e sunetul?, „Ce facem când…?”; Mișcă-te ca… și Statuile în portal | domeniile B, D, E; GCompris și Thinkrolls au aceste tipuri | M | nu | cele 157 de sunete existente |
| **G3** | **Zile de sărbătoare**: 10 pachete de 2–3 zile, de intercalat în program | grădinițele fac sărbătorile oricum; acum trebuie sărite săptămâni | S–M | nu | Ș4 (aceleași sărbători, alt nivel) |
| **G4** | **„Jocul meu”**: educatoarea își face jocul cu imagini din bibliotecă | Wordwall, Seesaw; educatoarele fac acum planșe singure | M | nu | biblioteca de imagini (emoji, planșe, Muzeu) |

### 🎒 After-school

| # | Ce | De ce | Efort | 🎙️ | Depinde de |
|---|---|---|---|---|---|
| **A1** | **După teme v2**: formatele Ș1, runda „Mare + mic”, problema săptămânii, 40 de jocuri fără ecran | 10 jocuri fără ecran se termină în 2 săptămâni; grupa e amestecată CP–IV | S–M | nu | Ș1 |
| **A2** | **Kituri de club pe 8 săptămâni**: șah, micii exploratori, povești și teatru, micii ingineri, jocurile bunicilor | centrele vând opționale; Minecraft Education are „kituri” pe materie, Mission: Mars are ghidul fără ecran | M (primul), S (următoarele) | nu | șahul, Muzeul, Lumea Cuburilor, Școala jocurilor (există) |
| **A3** | **Pachetul de vacanță**: 2 săptămâni × 5 zile, temă pe zi | taberele de vară și de iarnă sunt o perioadă mare pentru centre | M | nu | A2, Expediția |
| **A4** | **Hărți noi de Expediție** (și la școală): Dunărea, Europa, Drumul poveștilor | două hărți pentru un an; `SARCINI.md` | S fiecare | nu | Expediția (există) |

### 🏠 Acasă, 6–10 ani

| # | Ce | De ce | Efort | 🎙️ | Depinde de |
|---|---|---|---|---|---|
| **F1** | **Nivelul potrivit, singur** (Ușor / Normal / Greu după răspunsuri, „Vreau mai greu”) | Khan Kids, Prodigy; avem deja ~71.000 de întrebări pe fiecare nivel | M | nu | – |
| **F2** | **Lumea Cuburilor: 60 de provocări pe 6 insule** + „cu mai puține cuburi” + „Planul meu” pentru prieteni | 11 provocări; Minecraft Education 500–600 de lecții, Thinkrolls 200+ de niveluri; arii, perimetre, fracții (III–IV) | M | nu | verificarea planului pe server (există) |
| **F3** | **Orașul: misiuni pe programă și în lanț** (circulație, ceas, rest, hartă) + evenimente de sezon | copilul de clasa I s-a plictisit; programa I–IV | M | nu | Ș4 pentru evenimente |
| **F4** | **Șah: centurile 6–8 și ~1.200 de probleme**, „șahul mic” pentru 5–7 ani | ChessKid: peste 150 de lecții și mii de probleme; după centura a 5-a nu e nimic | M | 🎙️ pentru lecțiile CP–I | generatorul de probleme (există) |
| **F5** | **Povești cu alegeri, „Fă-ți povestea”, poezii–ghicitori–numărători** | programa CP–II; creația proprie (Toca) | M | 🎙️ doar pentru citirea la CP–I | scenele desenate (există) |
| **F6** | **Muzeul: expediții, linia timpului, sala mea, sala Corpul omenesc** | 1.412 exponate doar de privit; câmpul „Când” există; științe III–IV | M | 🎙️ doar pentru faptele noi, la cei care nu citesc | – |
| **F7** | **Ești arbitru! (14 sporturi, ~200 de situații) și Meseriile (povestea turei, 3 clădiri noi, cronometru oprit de părinte)** | 58 de situații; opționalele de sport | S–M | nu | – |

### 🧒 Acasă, 3–6 ani

| # | Ce | De ce | Efort | 🎙️ | Depinde de |
|---|---|---|---|---|---|
| **M1** | **🎪 Joacă mai bogat**: 60 de poze de puzzle, 10 grupe de umbre, 40 de perechi, 10 ritmuri, 60 de misiuni | după o săptămână, copilul a văzut tot | S | parțial (🎙️ doar misiunile noi) | sunetele și pozele existente |
| **M2** | **🧱 Construim: 40 de modele, „Construiește pentru…”, piese noi pe rând** | 10 modele; Thinkrolls (câte un element nou) | S–M | nu | – |
| **M3** | **40 de povești pentru 5 și 6 ani** în „📚 Împreună” | nu există nimic scris pentru vârsta lor | M | nu acum (părintele citește); 🎙️ pentru ecranul copilului | verificarea unei educatoare |
| **M4** | **Drumul zilei variat** (6 trasee care se rotesc, cu 🎪 și 🧱) | e același în fiecare zi; Khan Kids rotește domeniile | S | nu | M1, M2 |
| **M5** | **Albumul cu scene** în care copilul lipește liber | propunerea #2 din `jocuri-3-6.md`, încă deschisă | S–M | nu | Poienița (există) |

### Primele 10, în ordinea de lucru

1. **Ș1** Formatele noi din bancă: înmulțește tot restul (19 jocuri, After-school, acasă).
2. **G1** Poveștile săptămânilor 14–36: pilotul de la grădiniță are nevoie de ele până în aprilie.
3. **F1** Nivelul potrivit, singur.
4. **Ș2** Amestecul săptămânii.
5. **Ș4 + G3** Pachetele de sezon, începând cu **Mărțișorul** (gata până pe 20 februarie 2027).
6. **G2** Jocul grupei v3.
7. **F2** Lumea Cuburilor: 60 de provocări.
8. **A2** Primul kit de club (șahul).
9. **M1 + M4** Joacă mai bogat și drumul zilei variat.
10. **F4** Șah: centurile 6–8.

Imediat, separat de listă (S): clasamentul de la Traseul cu obstacole (§3.6).

---

## 6. Ce trebuie hotărât de Flavian

1. **Concursul național**: rămâne cu clasament live (excepție de la regulă) sau trece la praguri cu diplome?
2. **Clasamentul prietenilor de la Traseul cu obstacole**: îl scoatem (propunerea mea: da).
3. **Poveștile populare repovestite** (de exemplu basmele culese în secolul al XIX-lea, care nu mai au drepturi de autor):
   le repovestim cu cuvintele noastre în F5 și M3 sau rămânem doar la povești inventate de noi?
4. **Pachetele de sezon cu sărbători religioase** (Crăciunul, Paștele): le facem pe partea de tradiții (colinde, ouă
   încondeiate, masa în familie), cu varianta „fără sărbători religioase” pe care o poate alege școala sau grădinița?
5. **Edus**: care e platforma la care v-ați gândit (numele exact sau adresa)? Căutarea nu a găsit-o.
6. **Vocea**: când vin creditele, ce intră primul: lecțiile de șah pentru CP–I (F4), poveștile de 5–6 ani (M3) sau misiunile
   prin casă (M1)? Propunerea mea: M3, pentru că se aude în fiecare zi.

---

## 7. Surse

Căutate pe 29.12.2026. Paginile au fost citite prin rezultatele căutării; deschiderea directă a site-urilor (de exemplu
wordwall.net, teachyourmonster.org, apps.kde.org) a fost blocată din mediul de lucru. Cifrele sunt cele declarate de firme.

1. Khan Academy Kids, pentru profesori: https://www.khanacademy.org/kids/teachers
2. Khan Academy, „Free books for kids”: https://blog.khanacademy.org/khan-kids-free-books-for-kids
3. Khan Academy Kids, „How the Learning Path works”: https://khankids.zendesk.com/hc/en-us/articles/360041615571
4. Lingokids, „What is Playlearning”: https://help.lingokids.com/hc/en-us/articles/23532720590610-What-is-Playlearning
5. Lingokids în App Store: https://apps.apple.com/app/lingokids/id1002043426
6. Duolingo ABC în App Store: https://apps.apple.com/us/app/learn-to-read-duolingo-abc/id1440502568?l=en
7. Motionographer, procesul de design la Toca Boca: https://motionographer.com/2016/04/27/the-design-process-behind-toca-bocas-infectious-apps/
8. Kidscreen, „Toca talks: why freedom is best for kids and apps”: https://kidscreen.com/?p=49360
9. Endless Reader în App Store: https://apps.apple.com/au/app/id722910739
10. Prodigy, abilitățile și programele: https://prodigygame.com/math-curriculum-standards
11. Prodigy, pentru profesori: https://www.prodigygame.com/teachers
12. Fairplay, plângerea despre Prodigy: https://fairplayforkids.org/pf/prodigy/
13. EdWeek, plângerea la FTC (2021): https://www.edweek.org/technology/popular-interactive-math-game-prodigy-is-target-of-complaint-to-federal-trade-commission/2021/02
14. ABCmouse, ce conține fiecare nivel: https://support.abcmouse.com/hc/en-us/articles/360047531194-What-is-included-with-each-Learning-Path-Level
15. Wikipedia, ABCmouse: https://en.wikipedia.org/wiki/ABCmouse
16. Teach Your Monster to Read, prezentare: https://www.teachyourmonster.org/teachyourmonstertoread-overview
17. Teach Your Monster to Read, ce acoperă fiecare joc: https://www.teachyourmonstertoread.com/how-it-works/whatdoeseachgamecover
18. Wikipedia, DragonBox: https://en.wikipedia.org/wiki/DragonBox
19. DragonBox, „Algebra Challenge”: https://dragonbox.com/about/algebra-challenge
20. Osmo Genius Starter Kit: https://playosmo.com/en/genius-sk
21. Biblioteca Universității din Toronto, Osmo Genius Kit: https://omekaoise.library.utoronto.ca/items/show/1183
22. Minecraft Education, biblioteca de lecții: https://education.minecraft.net/en-us/resources
23. Microsoft Learn, Minecraft Education în clasă: https://learn.microsoft.com/en-ca/training/modules/craft-game-based-learning-classroom/minecraft-education-your-classroom
24. Roblox, experiențe educative: https://about.roblox.com/educational-experiences
25. Museum of Science, Mission: Mars: https://mos.org/roblox
26. Seesaw Library (broșură): https://issuu.com/seesawlearning/docs/brch_seesaw_i_i_the_seesaaw_library
27. Seesaw, actualizările din 2025: https://help.seesaw.me/hc/en-us/articles/35380312024077-Seesaw-Curriculum-Updates-2025
28. Kahoot!, tipurile de întrebări: https://support.kahoot.com/hc/articles/115002308428
29. Wordwall, funcțiile: https://wordwall.net/features
30. Wordwall, planurile: https://wordwall.net/price-plans
31. ClassDojo, Dojo Islands pentru profesori: https://www.classdojo.com/dojo-islands/teachers/
32. ClassDojo, seria „Big Ideas” despre emoții: https://prnewswire.com/news-releases/classdojo-launches-latest-big-ideas-series-to-help-children-understand-and-express-their-emotions-in-and-beyond-school-300961198.html
33. ChessKid: https://chesskid.com/
34. ChessKid, ghidul funcțiilor: https://chesskid.com/learn/articles/complete-guide-to-chesskid
35. Thinkrolls 2 în App Store: https://apps.apple.com/app/thinkrolls-2/id968707176
36. Thinkrolls 1 în App Store: https://apps.apple.com/us/app/917176209
37. PBS KIDS Games: https://pbskids.org/apps/pbs-kids-games
38. Educators Technology, recenzia PBS KIDS Games (2026): https://www.educatorstechnology.com/2026/09/pbs-kids-games-review.html
39. Wikipedia, GCompris: https://en.wikipedia.org/wiki/GCompris
40. Kinderpedia, ghidul „Active Learning” (2023): https://www.kinderpedia.co//images/landing/ro/RO-Active-Learning2023-Kinderpedia.pdf
41. Edupedu, testele digitale Digitaliada pentru clasele I–VIII: https://www.edupedu.ro/teste-digitale-de-matematica-romana-informatica-chimie-si-franceza-pentru-clasele-i-viii-au-fost-publicate-de-fundatia-orange-si-pot-fi-folosite-de-toti-profesorii-parintii-si-elevii/
42. Edupedu, peste 800 de materiale Digitaliada: https://www.edupedu.ro/probleme-digitale-de-matematica-si-informatica-pentru-gimnaziu-au-fost-publicate-de-fundatia-orange-peste-800-de-teste-pot-fi-folosite-de-profesori-si-elevi/amp/
43. Ministerul Educației, finalizarea pilotului de evaluare standardizată (2022): https://www.edu.ro/comunicat_presa_32_2022_finalizare_program_pilot_evaluare_standardizata
44. Edupedu, studiul UNICEF–Brio din 11.12.2026: https://www.edupedu.ro/exclusiv-aproximativ-25-000-de-elevi-din-clasele-a-ii-a-a-iv-a-a-vi-a-a-viii-a-a-x-a-si-a-xii-a-din-scoli-publice-ar-urma-sa-fie-testati-pe-11-decembrie-2026-in-timpul-orelor-intr-un-studiu-unic/amp/
45. Adevărul, primele manuale digitale pentru școlari: https://adevarul.ro/stiri-interne/evenimente/cum-ii-ajuta-pe-micii-scolari-primele-manuale-1569913.html
46. ISJ Suceava, proiect de lecție CP cu Wordwall: https://www.isj.sv.edu.ro/images/Docs/RED/2022/cp/Trenuletul_Titi_CLR_CP_Gradinariu_Maria_Adriana.pdf
47. ISJ Cluj, resursă pentru CP (activități de potrivire în Wordwall): https://www.isjcj.ro/descarca/16200
48. Ziarul Financiar, Kidibot: https://www.zf.ro/afaceri-de-la-zero/afaceri-de-la-zero-familia-ferseta-a-dezvoltat-platforma-kidibot-care-promoveaza-educatia-prin-joaca-si-a-ajuns-la-peste-100-000-de-utilizatori-in-romania-18354856
49. VoxiKids în App Store: https://apps.apple.com/us/app/voxikids-easy-speech/id1519016895
50. „Joc Matematica” în App Store: https://apps.apple.com/ro/app/joc-matematica/id1659119949
51. Spotmedia, LEXISCOR (Editura Gama): https://spotmedia.ro/stiri/educatie/editura-gama-lanseaza-lexiscor-primul-sistem-de-accelerare-a-cititului-pentru-combaterea-analfabetismului-functional-in-scoli
52. American Educator, „Interleaving in math”: https://www.aft.org/ae/spring2020/agarwal_agostinelli
53. Karpicke și O'Day, capitolul despre exersarea prin reamintire (2024): https://learninglab.psych.purdue.edu/downloads/2024/2024_Karpicke_ODay_Oxford_Handbook.pdf
54. Recenzie despre limitele acestor strategii (PMC): https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551
55. Ministerul Educației, OMEN 4.694/2019, Curriculumul pentru educație timpurie: https://www.edu.ro/node/3426
56. Eurydice, România, orientările educaționale (cele cinci domenii de dezvoltare): https://eurydice.eacea.ec.europa.eu/ro/eurypedia/romania/orientari-cu-caracter-educational

Numerele despre aplicația noastră (§1) sunt numărate din fișierele de date din `public/intrebari/`, `public/js/` și `server/`
pe 29.12.2026.
