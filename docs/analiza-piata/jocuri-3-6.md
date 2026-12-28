# Jocuri și învățare pentru copiii de 3–6 ani: ce fac alții și ce putem adăuga în sKOOLplay

*Analiză de piață pentru „Acasă 3–6 ani” și pentru grădiniță (videoproiector). 28 decembrie 2026.*
*Pornește de la analiza deja făcută în `docs/gradinita/C-acasa-3-6-ani.md` (cercetarea, cele 12 module, ce NU facem) și nu o repetă: aici sunt comparația lărgită, gamificarea și o listă nouă de 28 de propuneri, ordonată după prioritate.*
*Ce am găsit pe internet are sursa trecută. Ce scrie „(din cunoștințe, neverificat)” trebuie verificat înainte să fie folosit în prezentări.*

---

## 1. Ce avem deja (pe scurt)

**Acasă 3–6 ani, ecranul copilului (`public/js/mici/`, faza 0, oprit pe live prin `ACASA_MICI`):**
- Kooli salută după ora zilei; 👂 repetă; 🔒 ținut apăsat 3 secunde, apoi PIN-ul părintelui.
- ▶ **Drumul zilei**: o carte de ascultat → 3 întrebări → „Ce animal este?” → o pictură.
- 5 căsuțe (cu joaca liberă pornită): 📖 Povești (12 cărți CP citite de Kooli), 🧩 Gândesc (mai mare/mic, fructe și legume, culori, chipuri, forme, ce urmează, intrusul), 🔢 Numărăm (atinge și numără, alege cifra), 🐾 Animale (Muzeul cel mic, cu sunete reale; „Ce animal este?” după sunet), 🎨 Colorăm (planșe cu cel mult 8 zone, pensula cuminte, 8 culori care își spun numele, galerie).
- Greutatea după vârstă (2/3/3/4 imagini, numărat până la 3/5/10), fără cronometru și fără buzzer: „Mai încearcă!”, după 2 încercări răspunsul strălucește, după 3 Kooli îl arată.
- ☀️ Soarele care coboară (minutele zilei: gratuit 10 sau 5, Premium 15/20, mereu limitat, 0 după ora de culcare), apus și „Gata pe azi!”.
- 🌙 Povestea de noapte, doar sunet (gratuit una pe săptămână, Premium în fiecare seară), nu intră în minute.
- Fără bănuți, magazin, clasamente sau chat; ofertele doar la părinte; păstrăm doar prenumele și vârsta.

**📚 Împreună (citit de părinte, până vine vocea):** ☀️ Ideea zilei pe 36 de săptămâni (180 de zile, aceleași ca la grădiniță), 64 de povești noi (32 la 3 ani, 32 la 4 ani), 6 rutine, 7 emoții, 7 reguli de siguranță, întrebarea de seară, recapitularea de vineri și joaca fără ecran din weekend.

**Grădinița (portalul, pe proiector):** 🖥️ **Arată copiilor** (ideea zilei pe tot ecranul, pas cu pas) și 🎲 **Jocul grupei** (8 întrebări pe zi, 36 de săptămâni, toată grupa sau echipele 🐻 Ursuleții și 🐰 Iepurașii, recunoaștere, 👍/👎, o întrebare mai grea pentru grupa mare, una de numărat, o pauză de mișcare, stele pe echipă și aplauze pentru amândouă). Plus 💡 174 de activități în bancă (534 cu programul anului) și programul pe 13 săptămâni.

**Ce lipsește încă (din `SARCINI.md`):** fazele 1–6 cu voce nouă (așteaptă creditele ElevenLabs; lista în `docs/gradinita/voce-faza-1.md`); modulele planificate în analiza C, dar nefăcute: ❓ De ce?, 👂 Jocul sunetelor, ✏️ Degețelul isteț, 🎵 Cântă și mișcă-te; puntea grădiniță–acasă pentru grădinițele private; verificarea textelor de o educatoare.

**Resurse pe care le putem refolosi fără voce nouă:** propozițiile deja înregistrate ale lui Kooli (fișierul audio e salvat după textul exact, deci o propoziție identică nu se plătește a doua oară), 157 de sunete reale (`public/audio/sunete/`: animale, dinozauri, instrumente, jucării, natură, muzeu), ~1.900 de fișiere audio din lecții (inclusiv alfabetul, sunetele cuvântului, sunetele străzii de la CP și clasa I), 1.400 de exponate din Muzeu, 543 de planșe de colorat, three.js deja folosit în jocurile școlarilor (`lume.js`, `oras.js`, `traseu.js`).

**Concluzia:** avem fundația și o ofertă de conținut (Ideea zilei, povești) mai bună decât majoritatea aplicațiilor în limba română. Ce ne lipsește față de cei mari e **joaca**: jocuri deschise (construit, muzică, scene), o **lume care crește** cu copilul (în loc de bănuți) și **jocuri de mișcare** care merg și acasă, și pe proiector.

---

## 2. Tabel comparativ

### 2.1 Internațional

| Aplicație | Vârstă | Domenii | Gamificare | Voce, fără citit | Pentru părinte | Preț (aprox., SUA) |
|---|---|---|---|---|---|---|
| **Khan Academy Kids** | 2–8 | literație, matematică, SEL, creativitate, mișcare | 5 personaje (narator: ursul Kodi), camere ale personajelor cu colecții, recompense mici după activități *(colecțiile: confirmat în centrul de ajutor; detaliile recompenselor din cunoștințe, neverificat)* | da, totul narat | traseu ghidat după vârstă, rapoarte, „Kodi's Suitcase” merge fără internet | **gratuit**, fără reclame [1] |
| **Lingokids** | 2–8 | engleză, literație, matematică, „abilități de viață” (650+ obiective) | personaje, cântece, activități repetate *(din cunoștințe: colecții și răsplăți în aplicație, neverificat)* | da | Progress Center, până la 4 profiluri, offline (Plus) | ~$14,99/lună, $72–90/an; **critici** pentru perioada de probă neclară și taxări neașteptate [2] |
| **Duolingo ABC** | 3–8 | citit (litere, sunete, cuvinte) | lecții scurte, progres pe hartă *(din cunoștințe, neverificat)* | da | progres | gratuit, fără reclame *(din cunoștințe, neverificat)*; criticat că trebuie trecut prin nivelurile ușoare [vezi C §5] |
| **Sago Mini World** | 2–5 | joacă deschisă, creativitate, lumea din jur | **fără reguli și fără puncte**; lumi de explorat, personaje animale | aproape fără cuvinte | fără reclame și cumpărături în abonament | ~$8,99/lună sau $30–60/an; și în pachetul Piknik [3][4] |
| **Toca Boca World** | 4–12 | joc de rol, creativitate | casă de păpuși digitală, creator de personaje | fără cuvinte | – | **gratuit + cumpărături** separate ($2,99–4,99 pe loc) [3]; pentru 3–6 doar cu adultul, prea multe „magazine” |
| **Pok Pok** | 2–8 | joacă de tip Montessori: cauză-efect, muzică, construcții, emoții | **fără niveluri, fără scop, fără câștig sau pierdere**; „jucării” digitale calme | fără limbaj | fără reclame, merge fără internet, un abonament pe toate dispozitivele | $6,99/lună, $45,99/an, $89,99 pe viață [5] |
| **Endless Alphabet / Numbers** (Originator) | 3–7 | vocabular, litere, numere | monștri amuzanți care animă cuvântul; nimic de pierdut | da | – | plată o singură dată / în pachetul Piknik [4] *(din cunoștințe, neverificat)* |
| **PBS KIDS Games** | 2–8 | știință, matematică, SEL (personaje TV) | sute de mini-jocuri cu personaje cunoscute | da | jocuri legate de seriale, resurse pentru părinți | **gratuit** *(din cunoștințe, neverificat)*; studiu cu câștig la matematică [C, 39] |
| **ABCmouse** | 2–8 | traseu complet de preșcolar | „bilețele” câștigate și cheltuite în magazin, avatar, cameră de decorat *(din cunoștințe, neverificat)* | da | traseu, rapoarte | ~$12,99/lună *(din cunoștințe)*; în 2020 FTC a amendat firma pentru anularea grea a abonamentului *(din cunoștințe, neverificat)* |
| **HOMER** | 2–8 | citit, matematică, creativitate, SEL | traseu personalizat după vârstă, nivel și interese | da | până la 4 profiluri | $7,99–9,99/lună; afirmă „+74% la citit în 15 min/zi” (afirmație de marketing, neverificată independent) [6] |
| **Teach Your Monster to Read** (Usborne Foundation) | 3–6 | citit (fonetică) | copilul își **creează un monstru** pe care îl „învață”; călătorie pe insule | da | folosit și în școli | **web gratuit**, aplicația ~$5–10 o singură dată [7] |
| **Kiddopia** | 2–7 | matematică, limbaj, creativitate, abilități sociale | multe mini-jocuri, recompense *(din cunoștințe, neverificat)* | da | merge fără internet, un abonament pe iOS/Android | ~$7–10/lună, $60–80/an; critici: 85% e blocat fără abonament [8] |
| **Osmo Little Genius** | 3–5 | forme, litere, creativitate, mișcare | piese fizice (bețe, inele, costume) văzute de camera tabletei | da | – | ~$56–80 o singură dată (plus iPad) [9]; arată valoarea **jocului fizic + ecran** |
| **Fiete / Thinkrolls / Busy Shapes / Montessori Preschool** | 2–6 | logică, fizică simplă, forme, Montessori | puzzle-uri fără text, cu dificultate care crește lent | fără limbaj sau narat | – | plată o singură dată sau abonament mic *(din cunoștințe, neverificat)* |
| **Bimi Boo** | 2–5 | forme, culori, numere, sortare | mini-jocuri, abțibilduri *(din cunoștințe, neverificat)* | da | – | abonament *(din cunoștințe, neverificat)* |

### 2.2 România (și concurența pentru atenție)

| Produs | Ce este | Ce face bine | Ce îi lipsește (față de noi) | Preț |
|---|---|---|---|---|
| **VoxiKids** (SpeakQuest SRL) | logopedie prin joc, 2,5–6 ani, română + engleză + spaniolă | 200+ exerciții, 1.000+ sunete, povești, screening de limbaj, legătură cu logoped; se prezintă ca omologată de Ministerul Educației (afirmația dezvoltatorului) [10] | se concentrează pe vorbire; nu e legată de grădiniță sau de programul zilei | ~$9,99/lună, ~$59,99/an [10][11] |
| **Voxa Kids** | secțiune de povești audio pentru copii în aplicația de cărți audio Voxa (din 2024, extinsă în 2026) [12][13] | catalog mare, voce umană | doar ascultare, fără joc și fără legătură cu grădinița | abonamentul Voxa (o singură formulă, 7 zile de probă) [12] |
| **Povelia** | povești audio personalizate, în română [14] | discuții părinte–copil pe marginea poveștii | fără jocuri | modul de plată anunțat, neclar [14] |
| **NABU** | cărți bilingve română–engleză, 2–10 ani, gratuit [15] | gratuit, multe cărți | citit, nu joc | gratuit |
| **Kidibot** | platformă de citit și învățat, 6–18 ani, peste 100.000 de utilizatori [16] | poveste cu personaje (Crocobeți) care motivează cititul | nu acoperă 3–6 ani | – |
| **Kinderpedia** (B2B) | gestiunea grădiniței (prezență, mesaje, plăți), peste 2.000 de unități [17] | concurentul nostru direct la **portalul grădiniței** | nu are conținut educativ pentru copii și nici jocuri pe proiector | ~49–99 €/centru/lună [B-conducere-piata.md] |
| **Gașca Zurli** (YouTube) | cântece și spectacole pentru copii | ~2,6 milioane de abonați, ~16 milioane de vizualizări pe lună [18]: copiii români de 3–6 ani **stau deja acolo** | pasiv, redare automată, reclame | gratuit (cu reclame) |
| **„Cântece pentru copii”, desene dublate** (YouTube Kids) | obiceiul principal de ecran la 3–6 ani | familiar, fără efort pentru părinte | redare automată, reclame, montaj alert | gratuit |

> **Ce reiese:** în România nu există o aplicație care să lege **grădinița, acasă și ideea zilei** din curriculumul românesc. Concurența reală pentru minutele copilului nu e o aplicație educativă, ci YouTube-ul (Zurli, desene). De aceea trebuie să fim **la fel de plăcuți** (muzică, mișcare, joacă liberă), dar fără redare automată și cu un final cald.

### 2.3 sKOOLplay acum, pe aceleași coloane

| | Vârstă | Domenii | Gamificare | Voce, fără citit | Pentru părinte | Preț |
|---|---|---|---|---|---|---|
| **sKOOLplay Acasă 3–6** (faza 0) | 3–6 | povești, gândire, numărat, animale, colorat; SEL, rutine și siguranță doar în „Împreună” | **aproape nimic**: laudă pentru efort, galeria picturilor, soarele zilei | Kooli (propoziții înregistrate) + povestitoarea seara; „Împreună” e citit de părinte | minute pe zi, ora de culcare, PIN, întrebarea de seară, aceeași idee ca la grădiniță | Premium-ul familiei: lansare 4,99 lei/lună (întreg 29), 49 lei/an (întreg 199) (`server/plata.js`) |

**Unde suntem în urmă:** joacă deschisă (Pok Pok, Sago), colecții și „lume a mea” (Khan Kids, Teach Your Monster), muzică și mișcare (Lingokids, YouTube), legătura cu obiecte reale (Osmo), progres arătat părintelui (HOMER, Lingokids).
**Unde suntem înainte:** limba română și curriculumul românesc, aceeași zi la grădiniță și acasă, proiectorul pentru grupă, timp limitat cinstit, nimic de vânzare în fața copilului, preț de lansare foarte mic.

---

## 3. Ce funcționează cel mai bine la copiii de 3–6 ani

Principiile din analiza C rămân valabile (sesiuni scurte, totul se aude, ritm lent, fără redare automată, părintele partener). Aici adaug doar ce privește **jocul și gamificarea**.

1. **Cei patru piloni ai învățării: activ, implicat (fără distrageri), cu sens, social; plus „bucurie” și „încercare repetată”.** Un joc e educativ când copilul face ceva cu mintea, nu doar atinge [19][20].
2. **Recompensele anunțate dinainte și condiționate („dacă termini, primești”) scad interesul pentru activitate; lauda care spune ce a făcut copilul nu.** Meta-analiza Deci, Koestner și Ryan (128 de studii) [21]; experimentul clasic cu preșcolarii care desenau [C, 13]. **Consecință:** colecțiile noastre se primesc ca **surpriză** pentru că a descoperit ceva, nu ca plată pentru răspunsuri corecte.
3. **Lauda pentru efort, nu pentru „deștept”**, îi face pe copii să aleagă sarcini mai grele și să nu renunțe după greșeli [22]. Avem deja: „Ai încercat!”, „Ai numărat cu grijă!”.
4. **Joaca deschisă are nevoie de o mică invitație.** Sago Mini a văzut în teste copii care întreabă „Ce să fac?” și a adăugat cereri ușoare [C, 40]; Pok Pok merge fără scop, dar are jucării cu efect imediat [5]. **Consecință:** fiecare atelier liber începe cu o propunere („Construiește o casă pentru iepuraș”), pe care copilul o poate ignora.
5. **Designul manipulativ e peste tot în aplicațiile pentru 3–5 ani**: presiune să continue, momeli, personaje care se întristează, cumpărături în joc [C, 11]. **Consecință:** nicio serie de zile, nimic care se ofilește sau se pierde, nicio cutie-surpriză, Kooli nu e niciodată trist că pleci.
6. **Personajul care pune întrebări și așteaptă răspunsul copilului** crește înțelegerea, aproape ca un adult [C, 22][C, 25]. Kooli poate face asta cu propozițiile înregistrate: „Ce crezi?” → pauză → arată.
7. **Repetiția în contexte diferite și pe mai multe zile** fixează ideea [C, 23][C, 27]. **Consecință:** același subiect apare în poveste, în joc, în mișcare și în misiunea prin casă.
8. **Copiii mici învață mai ușor din ce pot atinge și muta în realitate** decât doar de pe ecran; aplicațiile care trimit copilul în casă (Osmo, fișele de printat) transferă mai bine [9][C, 20]. **Consecință:** „Misiuni prin casă” și fișe pereche pentru fiecare joc.
9. **Mișcarea face parte din învățare la vârsta asta.** OMS: la 3–4 ani, cel puțin 180 de minute de activitate fizică pe zi și cel mult 1 oră de ecran sedentar („mai puțin e mai bine”) [23]. **Consecință:** jocuri în care copilul se ridică (Mișcă-te ca…, Statuile, Misiuni).
10. **Părintele care se joacă alături (co-play) multiplică efectul** [C, 21][C, 31]; ecranele care pun părintele deoparte îi strică interacțiunea cu copilul [C, 9]. **Consecință:** moduri „cu mama/tata”, „doi la tabletă” și jocuri de grup pe proiector.

---

## 4. Lista de propuneri (28), ordonată după prioritate

**Gamificarea pe care o propunem (în locul bănuților de la școlari)**, pe scurt:
- **O lume care crește** (Poienița lui Kooli, #1), fără să se strice dacă lipsești.
- **Un album de descoperiri** (#2), cu abțibilduri primite ca surpriză, folosite apoi în scene libere.
- **Ateliere deschise** (construit, muzică, scene), unde opera copilului e recompensa.
- **Ritualul de final**: Kooli spune ce ai făcut azi, soarele apune.
- **Pentru grupă**: stele pe echipă și aplauze pentru toți (ca la Jocul grupei).
- **Niciodată:** puncte de cheltuit, serii de zile, clasamente, cronometre, cutii-surpriză, mesaje de vânzare.

**Legendă:** Unde: 🏠 acasă, 🖥️ proiector la grădiniță, 🏠🖥️ ambele. Domeniile din curriculum: **A** fizic, sănătate, igienă; **B** socio-emoțional; **C** capacități și atitudini în învățare; **D** limbaj, comunicare, premisele citirii și scrierii; **E** cognitiv și cunoașterea lumii. Efort: mic (≤3 zile), mediu (1–2 săptămâni), mare (peste 2 săptămâni).

### P1: de făcut acum (merg cu vocea existentă sau fără voce nouă)

**1. 🌼 Poienița lui Kooli** 🏠 *(lumea care crește)*
- **Ce face:** un peisaj mic pe ecranul principal, care se umple încet: fiecare drum al zilei terminat aduce ceva nou (o floare, un copac, o căsuță de pasăre, un animal din Muzeu care vine „în vizită”). Poienița urmează anotimpul săptămânii tematice (zăpadă iarna, muguri primăvara).
- **Cum se joacă:** la finalul drumului zilei, Kooli spune „Uite!” și noul lucru apare cu o animație lentă; copilul îl atinge și aude sunetul lui. Poate muta lucrurile cu degetul.
- **Domeniu:** C (perseverență, plăcerea de a reveni), E (anotimpuri, natură).
- **De ce atrage:** e „lumea mea” pe care o au Khan Kids și Teach Your Monster, dar fără monede. Părinții văd ceva concret după o săptămână.
- **Reguli:** nimic nu se ofilește și nu dispare; dacă lipsește o săptămână, poienița e exact cum a lăsat-o; fără număr de zile la rând.
- **Efort:** mediu. **Dependențe:** artă SVG (20–40 de elemente), sunete existente (natură, animale), „Uite!” și „Gata!” înregistrate.

**2. 📒 Albumul cu descoperiri** 🏠
- **Ce face:** fiecare animal, instrument sau lucru descoperit prima dată (în Muzeu, în povești, în jocuri) intră ca abțibild într-un album pe teme (ferma, pădurea, marea, dinozaurii, instrumentele). Paginile albumului sunt **scene goale** pe care copilul lipește liber abțibildurile.
- **Cum se joacă:** atinge abțibildul și aude numele (dacă e înregistrat) sau sunetul real; îl trage pe scenă oriunde. Nu există „ai completat 12 din 20”; pagina arată doar ce a găsit.
- **Domeniu:** E (cunoașterea lumii), D (vocabular), C (creativitate).
- **De ce atrage:** colecțiile sunt cel mai puternic motiv de revenire la vârsta asta; aici colecția devine joacă deschisă (ca Sago), nu un tabel de bifat.
- **Efort:** mediu. **Dependențe:** imaginile din Muzeu (1.400), cele 157 de sunete; nume rostite doar pentru cele deja înregistrate.

**3. 🧱 Atelierul de construit** 🏠🖥️
- **Ce face:** cuburi, cilindri, triunghiuri, acoperișuri, roți și ferestre mari, cu fizică blândă (se pot stivui, turnul se poate clătina și cădea moale, fără „pierdut”). Mod liber și mod „Fă ca mine”: un model simplu (3–8 piese) de copiat.
- **Cum se joacă:** trage piesele cu degetul; atinge o piesă ca să-i schimbi culoarea; la final, animalul din album se mută în casa construită. Kooli face propunerea de pornire („Construiește o casă pentru iepuraș”), pe care copilul o poate ignora.
- **Domeniu:** E (forme, spațiu, mai sus/mai jos), A (motricitate fină), C (inițiativă).
- **De ce atrage:** e jocul de construit care le place copiilor (băiatul de clasa I a iubit „construiește”); îl avem și pentru cei mici, calm și fără hartă de explorat. La grădiniță, pe proiector, „Construim împreună” e una dintre săptămânile tematice (`constructii`).
- **Efort:** mediu (2D, cu o bibliotecă de fizică mică sau reguli simple de stivuire). Varianta 3D e #25. **Dependențe:** artă simplă; „Uite!”, „Bravo!” existente.

**4. 🔍 Misiuni prin casă** 🏠 *(ecranul trimite copilul în lumea reală)*
- **Ce face:** o provocare scurtă, legată de ideea zilei: „Găsește ceva roșu”, „Adu o jucărie moale”, „Arată-mi ceva rotund”, „Fă 3 sărituri ca broasca”. Pe ecran stă un desen mare și o clepsidră care curge fără grabă (fără sunet de „timp expirat”); copilul se întoarce și atinge ✋ „Am găsit!”.
- **Cum se joacă:** fără citit: imaginea arată ce caută (un măr roșu, un cerc). Părintele poate citi rândul scurt de sub imagine. Kooli spune „Uite!” sau „Bravo!” la întoarcere.
- **Domeniu:** E (culori, forme, mărimi în lumea reală), A (mișcare).
- **De ce atrage:** e răspunsul cel mai bun la grija principală a părinților, „stă prea mult pe ecran”. Minutele de misiune **nu se scad** din minutele zilei.
- **Efort:** mic. **Dependențe:** niciuna (desene + text pentru părinte); vocea pentru provocări vine mai târziu.

**5. 🥁 Orchestra din căsuță** 🏠🖥️
- **Ce face:** 6–8 instrumente mari (tobă, xilofon, clopoței, trianglu, maracas, pian), cu sunete reale. Trei moduri: **liber**, **„Ecoul”** (Kooli bate un ritm de 2–4 bătăi, copilul îl repetă) și **tare/încet, repede/rar**.
- **Cum se joacă:** atinge instrumentele; la „Ecoul”, instrumentul care trebuie atins se luminează pe rând, apoi așteaptă. Nicio greșeală nu e marcată: ritmul se reia.
- **Domeniu:** C (muzică), D (ritmul pregătește despărțirea în silabe), A (coordonare).
- **De ce atrage:** muzica e ce caută copiii pe YouTube; pe proiector, grupa bate ritmul din palme, iar un copil îl cântă pe ecran.
- **Efort:** mic. **Dependențe:** sunetele din `public/audio/sunete/instrumente`.

**6. 🐸 Mișcă-te ca… și 🗿 Statuile** 🏠🖥️
- **Ce face:** pe ecran apare un animal mare care se mișcă (ursul care merge greu, broasca care sare, șarpele care se târăște, pasărea care zboară), cu sunetul lui; copilul îl imită. La „Statuile”, muzica se oprește brusc și toți îngheață; ecranul arată o statuie.
- **Cum se joacă:** totul se vede și se aude; nu are răspuns corect. Acasă, părintele joacă alături; la grădiniță, toată grupa.
- **Domeniu:** A (motricitate grosieră, echilibru), C (autocontrol: oprirea la semnal).
- **De ce atrage:** educatoarele au nevoie zilnic de pauze de mișcare (e deja un pas în Jocul grupei); părinții, de ceva care consumă energie fără ecran sedentar [23].
- **Efort:** mic. **Dependențe:** sunetele animalelor, muzică (cea generată, după hotărârea 6 a lui Flavian), animații simple.

**7. 🧩 Puzzle-ul care sună** 🏠🖥️
- **Ce face:** puzzle din 2, 4, 6 sau 9 piese (după vârstă) cu imagini din Muzeu și planșele colorate de copil; când e gata, imaginea prinde viață (animalul își face sunetul, mașina claxonează).
- **Cum se joacă:** trage piesele; o piesă pusă aproape de locul ei se lipește singură (ajutor pentru degetele mici). La 3 ani, conturul pieselor se vede pe fundal.
- **Domeniu:** E (relații spațiale, parte–întreg), A (motricitate fină).
- **De ce atrage:** puzzle-ul e printre cele mai căutate jocuri pentru preșcolari; puzzle-ul făcut din **pictura proprie** e unic.
- **Efort:** mic. **Dependențe:** imaginile și sunetele existente.

**8. 🌑 Umbra cui e?** 🏠🖥️
- **Ce face:** o umbră neagră (silueta unui animal, fruct sau obiect) și 2–4 imagini colorate; copilul alege a cui e umbra. Varianta grea: umbra e rotită sau doar o bucată.
- **Cum se joacă:** atinge imaginea; umbra „se colorează” peste ea. Fără citit; Kooli spune doar „Uite!” și lauda.
- **Domeniu:** E (percepție vizuală, forme).
- **De ce atrage:** e rapid, ideal pentru proiector (copiii strigă răspunsul), și merge cu 1.400 de imagini deja existente (silueta se face din aceeași poză, cu filtru).
- **Efort:** mic. **Dependențe:** niciuna; propoziția „A cui e umbra?” se poate înregistra mai târziu (până atunci, părintele sau educatoarea întreabă).

**9. 🃏 Perechi cu sunet** 🏠
- **Ce face:** joc de memorie cu 4, 6 sau 8 cărți; la 3 ani cărțile stau cu fața în sus și se potrivesc doar perechile. Varianta „sunet”: o carte are imaginea, cealaltă doar sunetul (vaca și „muu”).
- **Cum se joacă:** întoarce două cărți; dacă nu se potrivesc, se întorc încet înapoi, fără sunet de eșec.
- **Domeniu:** C (memoria de lucru, atenția), E.
- **De ce atrage:** familiar pentru părinți și bunici; se poate juca **în doi** (vezi #20).
- **Efort:** mic. **Dependențe:** imagini și sunete existente.

**10. 🌉 „Azi la grădiniță”: puntea spre acasă** 🏠🖥️
- **Ce face:** când educatoarea a făcut ideea zilei sau Jocul grupei pe proiector, părintele vede seara, în aplicația de acasă: „Azi la grădiniță: De ce plouă? Întrebați-l: …” și **aceeași idee** e deja pregătită în drumul zilei al copilului (repetiția în alt context [C, 23]).
- **Cum se joacă:** copilul recunoaște acasă jocul de la grădiniță („Asta am făcut și cu doamna!”).
- **Domeniu:** toate, după ziua respectivă.
- **De ce atrage:** **cel mai puternic motiv de vânzare B2B2C**: grădinița aduce familiile, familiile aduc alte grădinițe. Nimeni din România nu face asta (Kinderpedia are doar mesaje și plăți).
- **Efort:** mediu. **Dependențe:** codul centrului / legătura grădiniță–familie (în `SARCINI.md`: nu se dă încă grădinițelor private, pentru că `ACASA_MICI` e oprit); doar date despre grupă (ce s-a făcut), nimic despre copil.

**11. ☀️ Dimineața grupei** 🖥️
- **Ce face:** întâlnirea de dimineață pe proiector, în 3–5 minute: ce zi e (o imagine pentru fiecare zi a săptămânii), cum e vremea (copilul ales atinge ☀️ 🌧️ ❄️ 🌥️), **câți suntem azi** (numărul copiilor prezenți vine din 📋 Prezența, iar pe ecran apar atâtea fețe zâmbitoare de numărat împreună), ce temă are săptămâna și ideea zilei.
- **Cum se joacă:** educatoarea conduce; copiii vin pe rând la tablă. Fără nume de copii pe ecran.
- **Domeniu:** E (timp, numărat), B (apartenența la grup), D (comunicare).
- **De ce atrage:** întâlnirea de dimineață e în programul zilnic din curriculum; educatoarea o face acum cu calendar de carton. Leagă **prezența** (care e munca administrativă) de ceva vizibil pentru copii.
- **Efort:** mediu. **Dependențe:** prezența din portal; desene pentru vreme și zile.

**12. 🧲 Fișa de frigider și săptămâna pe scurt (pentru părinte)** 🏠
- **Ce face:** vineri, părintele primește în zona lui o pagină scurtă: ce subiecte a avut copilul, ce i-a plăcut (cele mai jucate căsuțe), 3 întrebări de pus la masă și o **fișă de printat** (colorat, labirint, numărat) legată de săptămână, plus o idee de joacă fără ecran.
- **Cum se joacă:** fișa e pentru copil, cu creionul, la masă; restul e pentru părinte.
- **Domeniu:** toate; mai ales D și E.
- **De ce atrage:** părinții vor să **vadă** ce învață copilul (HOMER și Lingokids au „centrul de progres”); fișele sunt deja promise în Premium. Fără note și fără comparații.
- **Efort:** mic–mediu. **Dependențe:** planșele existente; generarea PDF (deja avem tipărire în alte părți).

### P2: în valul următor

**13. 🧺 Sortăm!** 🏠🖥️
- **Ce face:** trage obiectele în coșuri: fructele după culoare, jucăriile în cutii după formă, hainele de vară și de iarnă, gunoiul la reciclare (hârtie, plastic, sticlă).
- **Cum se joacă:** fiecare coș are pe el desenul categoriei; obiectul pus greșit alunecă blând înapoi.
- **Domeniu:** E (clasificare), A (ordine, curățenie), B (grija pentru natură).
- **De ce atrage:** e primul joc „cu tragere”, potrivit de la 4 ani; reciclarea le place mult părinților.
- **Efort:** mic. **Dependențe:** imaginile existente (fructe, legume, lucruri).

**14. ✏️ Drumul degețelului** 🏠 *(din planul C, „Degețelul isteț”)*
- **Ce face:** trasee groase de urmat cu degetul (albina spre floare, valurile, spirala melcului), apoi puncte de unit (1–5, 1–10) care formează un animal; perechea pe fișă.
- **Cum se joacă:** degetul lasă o urmă colorată; dacă iese din drum, urma se oprește, fără sunet de eșec, și reia de unde a rămas.
- **Domeniu:** A (motricitate fină), D (premisele scrisului).
- **De ce atrage:** părinții și educatoarele cer „pregătire pentru școală”.
- **Efort:** mic. **Dependențe:** artă; numerele sunt deja înregistrate.

**15. 🍲 Bucătăria lui Kooli** 🏠
- **Ce face:** o rețetă în imagini: „2 morcovi, 3 cartofi, 1 ceapă” (imagini, nu text); copilul pune în oală câte trebuie, amestecă, apoi „gustă” (Kooli face „mmm”). Rețete după anotimp (supă, salată de fructe, clătite).
- **Cum se joacă:** fiecare ingredient atins e numărat cu voce („unu, doi”); dacă pune prea multe, oala „dă pe dinafară” amuzant și le dă înapoi.
- **Domeniu:** E (numărat, ordinea pașilor), A (alimentație sănătoasă).
- **De ce atrage:** jocul de rol de bucătărie e preferatul la 3–5 ani; legat de săptămâna „Hrana”.
- **Efort:** mediu. **Dependențe:** numerele înregistrate, artă pentru ingrediente.

**16. 🩹 Clinica ursuleților** 🏠
- **Ce face:** joc de rol de îngrijire: ursulețul răcit primește ceai și pătură, cel care a căzut primește un plasture colorat, cel trist primește o îmbrățișare. Fără sânge, fără răni desenate, fără ace.
- **Cum se joacă:** fața ursulețului arată ce simte; copilul trage obiectul potrivit pe el; ursulețul zâmbește.
- **Domeniu:** B (empatie, recunoașterea emoțiilor), A (sănătate, igienă).
- **De ce atrage:** pregătește vizitele la medic; leagă „😊 Emoții” din „Împreună” de joacă.
- **Efort:** mediu. **Dependențe:** artă; chipurile (vesel, trist, speriat) sunt deja în joc.

**17. 📚 Povestea pe care o alegi** 🏠
- **Ce face:** copilul alege din câte 3 imagini un erou (ariciul, vulpița, melcul), un loc (pădurea, marea, orașul) și un lucru (o umbrelă, o cheie, un balon); aplicația pune povestea scurtă cap la cap, scenă cu scenă. Părintele o citește din text mare; la final copilul desenează eroul.
- **Cum se joacă:** alegerile sunt doar imagini; povestea are 4–5 scene.
- **Domeniu:** D (structura poveștii: început, problemă, final), C (imaginație).
- **De ce atrage:** „povestea mea” e foarte cerută; părintele are un motiv să stea alături.
- **Efort:** mediu (șabloane de poveste scrise de noi și verificate de educatoare). **Dependențe:** text; voce mai târziu (fragmentele se pot înregistra o dată și combina).

**18. 👀 Ce lipsește?** 🏠🖥️
- **Ce face:** o cameră cu 4–8 obiecte; ecranul se acoperă cu o pătură (2 secunde), apoi un obiect a dispărut sau s-a mutat. Copilul alege ce lipsește din 2–4 imagini.
- **Cum se joacă:** fără citit; pe proiector, toată grupa strigă răspunsul.
- **Domeniu:** C (atenție, memorie vizuală).
- **Efort:** mic. **Dependențe:** imaginile existente.

**19. 🗓️ Ziua mea în poze** 🏠
- **Ce face:** părintele alcătuiește din imagini rutina de dimineață sau de seară (spălat, dinți, îmbrăcat, mic dejun, rucsac / baie, pijama, poveste); copilul o urmează și atinge fiecare pas făcut, care se colorează.
- **Cum se joacă:** pașii sunt doar imagini mari; ultimul pas e o față zâmbitoare a lui Kooli.
- **Domeniu:** A (rutine, igienă), B (autonomie), E (ordinea în timp).
- **De ce atrage:** programul vizual e foarte căutat de părinți (inclusiv pentru copiii cu nevoi speciale); leagă „🧼 Rutine” de viața reală. Nu intră în minutele zilei.
- **Efort:** mic. **Dependențe:** imaginile rutinelor (6 deja scrise în „Împreună”).

**20. 👫 Doi la tabletă** 🏠
- **Ce face:** un mod pentru frați sau prieteni (sau părinte și copil): Perechi, Orchestra și Puzzle se joacă pe rând; fiecare are o culoare (🟠 și 🟣), iar ecranul arată mare culoarea celui care urmează.
- **Cum se joacă:** fără scor la final: „Ați găsit împreună 6 perechi!”.
- **Domeniu:** B (așteptarea rândului, cooperarea).
- **De ce atrage:** familiile cu doi copii (unul de grădiniță, unul școlar) au un motiv să se joace împreună; e și un argument pentru abonamentul de familie.
- **Efort:** mic–mediu. **Dependențe:** jocurile #5, #7, #9.

**21. 🔤 Prietenii literelor** 🏠 *(5–6 ani; din planul C, „Jocul sunetelor”)*
- **Ce face:** o literă mare pe săptămână, cu sunetul ei, un traseu de urmat cu degetul și 3 imagini care încep cu acel sunet; abțibildurile intră în album (#2).
- **Cum se joacă:** atinge litera și aude sunetul; alege imaginea care „începe cu /m/”.
- **Domeniu:** D (conștiința fonologică, premisele citirii).
- **De ce atrage:** „pregătirea pentru clasa pregătitoare” e prima întrebare a părinților de grupa mare; face legătura cu aplicația școlarilor (același Kooli), deci familia rămâne.
- **Efort:** mediu. **Dependențe:** de verificat ce sunete și litere sunt deja înregistrate în lecțiile CP și clasa I (`cl1-alfabetul`, `cl1-sunetul`, `cl1-sunetele-cuvantului`); atenție la rostirea sunetelor izolate.

**22. 🎵 Cântecul săptămânii** 🏠🖥️
- **Ce face:** câte un cântec scurt (60–90 de secunde) pentru fiecare săptămână tematică, cu gesturi arătate pe ecran (ca la „Mișcă-te ca…”); acasă și pe proiector la grădiniță.
- **Cum se joacă:** copilul cântă și face gesturile; nu se pornește singur următorul cântec.
- **Domeniu:** C (muzică), D (vocabular), A (mișcare).
- **De ce atrage:** e concurența directă cu Zurli pentru atenția copilului, dar legată de ideea zilei.
- **Efort:** mediu. **Dependențe:** muzica generată (hotărârea 6); dacă nu-i place lui Flavian, voce umană.

**23. 🎒 Pachetul de drum** 🏠
- **Ce face:** părintele descarcă dinainte, pentru mașină sau avion, câteva jocuri și povești care merg fără internet; minutele zilei rămân aceleași.
- **Domeniu:** toate.
- **De ce atrage:** e printre motivele pentru care părinții plătesc la Kiddopia, Pok Pok și Lingokids [2][5][8].
- **Efort:** mediu. **Dependențe:** service worker-ul există deja; de stabilit ce se poate stoca pe dispozitiv.

**24. 🌦️ Calendarul naturii** 🏠🖥️
- **Ce face:** în fiecare zi copilul atinge cum e vremea afară (după ce s-a uitat pe geam); la final de lună, aplicația arată o „bandă” cu imaginile lunii: câte zile cu soare, câte cu ploaie (numărate împreună).
- **Domeniu:** E (observarea naturii, timpul, numărat), D (vorbim despre vreme).
- **De ce atrage:** e primul „experiment științific” al copilului; la grădiniță se leagă de #11.
- **Efort:** mic. **Dependențe:** desene pentru vreme (aceleași ca la #11).

### P3: mai târziu

**25. 🌳 Plimbarea prin Poieniță (3D)** 🏠
- **Ce face:** pentru 5–6 ani, poienița (#1) devine o mică lume 3D: copilul atinge unde vrea să meargă (fără joystick, care e greu pentru degetele mici), găsește animalele ascunse din album, deschide căsuța construită în Atelier.
- **Domeniu:** E (orientare în spațiu), C (curiozitate).
- **De ce atrage:** e pasul spre lumile 3D pe care copiii le iubesc la școlari, dar calm și mic.
- **Efort:** mare. **Dependențe:** three.js (deja folosit la școlari), modele simple, testare pe tablete slabe.

**26. 🎭 Scena de păpuși** 🏠🖥️
- **Ce face:** o scenă cu decor (pădure, casă, mare) și personaje care se trag cu degetul; copilul spune povestea cu voce tare, părintele sau educatoarea ascultă. **Fără microfon și fără înregistrare** (siguranță și confidențialitate).
- **Domeniu:** D (vorbirea, povestirea), B (jocul de rol).
- **De ce atrage:** la grădiniță, pe proiector, copiii vin pe rând să miște personajele în povestea de la „Momentul poveștilor”.
- **Efort:** mediu. **Dependențe:** artă pentru decoruri și personaje.

**27. 🧭 Harta drumului (pentru părinte)** 🏠
- **Ce face:** cele 5 domenii de dezvoltare arătate pe limba părintelui („Lumea din jur”, „Vorbește și ascultă” etc.), cu ce a încercat copilul în fiecare și ce i-a plăcut, plus o propunere: „Jocurile de 4 ani par ușoare; vreți să încercați nivelul de 5 ani?”. Fără note, fără procente, fără comparații.
- **Domeniu:** pentru părinte.
- **De ce atrage:** argumentul „vedeți ce câștigă copilul” pentru Premium.
- **Efort:** mediu. **Dependențe:** salvarea pe server doar a ce a jucat copilul, agregat; politica de confidențialitate.

**28. 🖼️ Expoziția grupei** 🖥️
- **Ce face:** picturile făcute acasă în Colorăm, trimise de părinte (doar dacă vrea) în galeria grupei; educatoarea le arată pe proiector, la „Ce am făcut acasă”. Pe ecran apare doar prenumele, sau nimic, după cum alege părintele.
- **Domeniu:** B (mândria, apartenența), C (arte).
- **De ce atrage:** puntea în sens invers: de acasă spre grădiniță.
- **Efort:** mediu. **Dependențe:** acordul părintelui, moderarea de educatoare, politica de confidențialitate.

### Ordinea recomandată (în paralel)

| Echipa / agentul | Ce face întâi | Apoi |
|---|---|---|
| **Jocuri acasă (fără voce nouă)** | #7 Puzzle, #8 Umbra, #9 Perechi, #5 Orchestra | #13 Sortăm, #18 Ce lipsește?, #14 Drumul degețelului |
| **Gamificare** | #1 Poienița + #2 Albumul (merg împreună) | #20 Doi la tabletă |
| **Joacă deschisă** | #3 Atelierul de construit | #15 Bucătăria, #16 Clinica, apoi #25 3D |
| **Mișcare și lumea reală** | #6 Mișcă-te ca… / Statuile, #4 Misiuni prin casă | #24 Calendarul naturii, #22 Cântecul săptămânii |
| **Grădinița (proiector)** | #11 Dimineața grupei; modul „grupă” pentru #5, #6, #8, #18 | #10 Puntea (după ce pornim `ACASA_MICI`), #28 Expoziția |
| **Părintele** | #12 Fișa de frigider | #19 Ziua mea în poze, #27 Harta drumului |
| **După creditele de voce** | fazele 1–6 din `voce-faza-1.md` | #17 Povestea pe care o alegi (cu voce), #21 Prietenii literelor |

**Reguli pentru toate:** jocuri originale (nume, personaje, artă proprii), fără sânge, moarte, arme sau monștri; nimic de vânzare și nicio reclamă în fața copilului; fără serii de zile, cronometre de presiune sau personaje triste; despre copil păstrăm doar vârsta (și prenumele, ca acum); Kooli spune doar propoziții înregistrate (cu voce masculină); fiecare modul nou intră în manualul de acasă (`art-familie.js`) sau al grădiniței (`art-gradinita.js`) în același commit.

---

## 5. Idei de abonament și prețuri

**Unde suntem:** Premium-ul familiei are acum preț de lansare 4,99 lei/lună (întreg 29 lei) și 49 lei/an (întreg 199 lei) (`server/plata.js`). Concurenții internaționali cer echivalentul a ~30–75 lei/lună sau ~200–400 lei/an (Lingokids $14,99/lună; Kiddopia ~$7–10/lună; Pok Pok $6,99/lună, $45,99/an; HOMER $7,99–9,99/lună; VoxiKids ~$9,99/lună) [2][5][6][8][10]. Prețul nostru întreg (29 lei/lună, 199 lei/an) e deja sub ei și potrivit pentru România.

**Propuneri:**
1. **Un singur Premium pentru toată familia**, cu toți copiii (3–6 și CP–IV), dacă nu e deja așa. Argumentul pentru familiile cu un copil la grădiniță și unul la școală; #20 „Doi la tabletă” îl face vizibil.
2. **Ce rămâne gratuit:** 10 minute pe zi, drumul zilei, „Împreună” citit de părinte, Misiunile prin casă, Mișcă-te ca…, o poveste de noapte pe săptămână și câte o pagină din album. **Ce intră în Premium:** 15–20 de minute, povestea de noapte în fiecare seară, toate săptămânile tematice cu voce, toate atelierele libere (Construit, Orchestra, Bucătăria), fișa de frigider săptămânală, Pachetul de drum, Harta drumului. Învățarea de bază rămâne gratuită (echitate); Premium-ul adaugă joacă și comoditate.
3. **„Premium oferit de grădiniță”:** grădinița care folosește portalul plătește pe grupă (sau pe copil și an), iar familiile copiilor din grupă primesc Premium **pe durata anului școlar**. În iunie, părintele e întrebat (doar el) dacă vrea să continue vara. E modelul cu cea mai mare șansă să aducă multe familii deodată.
4. **„Vara cu Kooli” (iunie–august):** un pachet de 3 luni, când grădinițele sunt închise și părinții caută activități. Săptămâni tematice de vară (marea, muntele, călătoria).
5. **Card cadou „Un an de joacă”**, de printat sau trimis: pentru bunici, nași, Moș Crăciun, 1 Iunie. În România cadourile pentru nepoți sunt un obicei puternic. Cardul îl activează părintele.
6. **Proba gratuită fără card**, iar dacă e cu card, **un mesaj cu 3 zile înainte de prima plată** și anularea dintr-o atingere. Lingokids și ABCmouse au primit cele mai multe critici exact aici [2].
7. **Grădinițele de stat:** portalul și Jocul grupei gratuite (sau la preț simbolic) pentru o grupă-pilot, apoi licență plătită de primărie sau din fonduri pentru digitalizare (vezi `docs/analiza-videoproiectoare-gradinita.md`). Grădinițele private plătesc lunar, sub Kinderpedia (49–99 €/centru/lună), dar cu conținut educativ inclus.
8. **Fără abonament „pe viață”** (ca Pok Pok la $89,99): ne leagă de o promisiune pe care costurile de voce nu o pot ține. Fără prețuri diferite la copil, fără „ofertă care expiră în 10 minute”.

---

## 6. Surse

[1] Khan Academy Kids: pagina oficială și centrul de ajutor (gratuit, fără reclame, Kodi și personajele, Kodi's Suitcase fără internet). https://www.khanacademy.org/kids · https://khankids.zendesk.com/hc/en-us/articles/360006764812 · https://support.khanacademy.org/hc/tr/community/posts/360047879891/comments/360007106571

[2] Lingokids: App Store (prețuri Plus) și Common Sense Media (laude și critici: preț mare, perioada de probă neclară, taxări neașteptate). https://apps.apple.com/us/app/lingokids-play-learn-english/id1002043426 · https://www.commonsensemedia.org/app-reviews/lingokids-play-and-learn

[3] Sago Mini World și Toca Boca World: App Store (abonamente, cumpărături în aplicație). https://apps.apple.com/us/app/id874425722 · https://apps.apple.com/us/app/-/id1208138685

[4] Piknik Unlimited Plan (Sago Mini, Toca Boca Jr și alte aplicații): centrul de ajutor Sago Mini. https://help.sagomini.com/article/304-what-is-the-piknik-unlimited-plan · https://help.sagomini.com/article/305-what-is-included-in-the-piknik-unlimited-plan

[5] Pok Pok: App Store (prețuri, fără reclame, fără limbaj) și recenzia iMore. https://apps.apple.com/us/app/pok-pok-montessori-preschool/id1550204730 · https://www.imore.com/pok-pok-kids-ios-review

[6] HOMER: App Store (prețuri, traseu personalizat, 4 profiluri, afirmația „+74%”). https://apps.apple.com/us/app/homer-reading-learn-to-read/id601437586

[7] Teach Your Monster to Read: „Why is it free?” (Usborne Foundation, web gratuit) și App Store. https://teachyourmonstertoread.com/about-the-game/why-is-it-free · https://apps.apple.com/gb/app/id828392046

[8] Kiddopia: App Store (prețuri, probă de 7 zile, offline) și pagina de card cadou. https://apps.apple.com/us/app/1223397201 · https://kiddopia.com/gift-kiddopia/annual-gift-card

[9] Osmo Little Genius Starter Kit: pagina oficială și prețuri de la revânzători. https://www.playosmo.com/products/little-genius-starter-kit-landing · https://www.space.com/osmo-little-genius-starter-kit-prime-day-deal

[10] VoxiKids (SpeakQuest SRL): App Store. https://apps.apple.com/us/app/voxikids-easy-speech/id1519016895

[11] VoxiKids, prețuri (agregator). https://appshunter.io/ios/app/voxikids/id1519016895

[12] Voxa: App Store și Romania Insider (colecția pentru copii, 2024). https://apple.co/3vHvpA3 · https://www.romania-insider.com/life/romanian-audiobook-platform-voxa-collection-stories-children-2024

[13] Voxa Kids (Romania Insider, iunie 2026). https://www.romania-insider.com/business/voxa-kids-romania-june-2026

[14] Povelia (interviu cu fondatoarea, Revista Cariere). https://revistacariere.ro/antreprenor/georgiana-dragomir-fondatoarea-povelia-aplicatia-ofera-nu-doar-povesti-educative-si-distractive-ci-si-oportunitati-minunate-de-discutii-intre-parinti-si-copii

[15] NABU în România (G4Media). https://www.g4media.ro/aplicatie-de-citit-pentru-copii-lansata-in-romania-sunt-peste-100-de-carti-bilingve-in-romana-si-engleza-aplicatia-ofera-si-40-de-carti-in-limba-ucraineana-pentru-copiii-refugiati.html

[16] Kidibot (Ziarul Financiar; Romanian Startups). https://www.zf.ro/afaceri-de-la-zero/afaceri-de-la-zero-familia-ferseta-a-dezvoltat-platforma-kidibot-care-promoveaza-educatia-prin-joaca-si-a-ajuns-la-peste-100-000-de-utilizatori-in-romania-18354856 · https://www.romanianstartups.com/startup/kidibot

[17] Kinderpedia (Romania Insider). https://www.romania-insider.com/business/kinderpedia-investment-early-game-ventures

[18] Zurli Official pe YouTube (Social Blade, vidIQ). https://socialblade.com/youtube/handle/zurliofficial/achievements · https://vidiq.com/youtube-stats/channel/@zurliofficial/

[19] Hirsh-Pasek, K. et al. (2015). *Putting Education in "Educational" Apps.* Psychological Science in the Public Interest, 16(1). https://www.psychologicalscience.org/publications/educational-apps.html

[20] Zosh, J. M. et al. (2017). *Learning through play: a review of the evidence.* LEGO Foundation. https://cms.learningthroughplay.com/media/vd5fiurk/what-we-mean-by-learning-through-play.pdf

[21] Deci, E. L., Koestner, R., & Ryan, R. M. (1999). *A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation.* Psychological Bulletin, 125(6), 627–668. https://doi.org/10.1037/0033-2909.125.6.627 *(citat din cunoștințe, nedeschis acum)*

[22] Mueller, C. M., & Dweck, C. S. (1998). *Praise for intelligence can undermine children's motivation and performance.* JPSP, 75(1), 33–52. https://doi.org/10.1037/0022-3514.75.1.33 *(citat din cunoștințe, nedeschis acum)*

[23] OMS (2019). *Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age.* https://www.who.int/publications/i/item/9789241550536 *(citat din cunoștințe, nedeschis acum)*

**[C, n]** = sursa cu numărul n din `docs/gradinita/C-acasa-3-6-ani.md` (de exemplu [C, 11] Radesky 2022, designul manipulativ; [C, 13] Lepper 1973; [C, 22] Strouse 2013; [C, 23] Blue's Clues; [C, 40] Sago Mini).
**[B-conducere-piata.md]** = `docs/gradinita/B-conducere-piata.md` (prețurile Kinderpedia, piața grădinițelor).

*Limite:* prețurile vin din pagini App Store din diverse țări și date, deci sunt orientative. Pentru Duolingo ABC, ABCmouse, PBS KIDS, Fiete, Thinkrolls, Busy Shapes, Montessori Preschool, Bimi Boo, Moose Math și Endless am scris din cunoștințe (marcat), fără verificare acum. N-am găsit nimic despre „Kidibu”, „Ursulețul Fred”, „Mica Bufniță” sau Digitaliada pentru 3–6 ani; cel mai apropiat rezultat a fost Kidibot (6–18 ani). N-am instalat și n-am încercat nicio aplicație.
