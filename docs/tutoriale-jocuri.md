# ❓ „Cum se joacă”: prezentările jocurilor

Cerut de Flavian: fiecare joc are un tutorial; mai ales acasă, copilul află **ce are de făcut** (scopul), **cum se mișcă / cum joacă**,
**ce învață** și **povestea** (de ce facem asta, cine are nevoie de ajutorul lui), plus un mesaj cu vocea lui Kooli.
În Orașul sKOOLplay, copilul trebuie să știe în orice clipă ce face acum, unde merge și de ce.

## Cum funcționează

- **Textele**: o singură sursă, `public/js/tutoriale-date.mjs` (54 jocuri). Fiecare joc: `poveste`, `scop`, `cum` (+ `taste` pe calculator), `inveti`, eventual 2–4 `pasi`.
- **Prezentarea**: `public/js/tutorial.mjs`, încărcat doar la nevoie (import dinamic): un card cu cele 4 părți, apoi pașii arătați pe ecran
  (butonul adevărat e luminat cu un inel galben, dacă se vede: joystick-ul, harta, 📋…), la final **„Am înțeles, hai să jucăm!”**.
  Apare singură **o dată pe dispozitiv** (`localStorage`: `tutorial:vazut:<id>`) și se redeschide oricând din **❓ Cum se joacă** / **❓**.
- **Unde apare singură**: acasă (aplicația familiei și jocurile clasei deschise de acasă) și la cei mici (/mici). La școală (tabla, jocurile clasei)
  nu se deschide singură peste ecranul profesorului: cartonașul „Cum se joacă” are butonul **❓ Cum se joacă**.
- **Vocea**: Kooli o spune DOAR cu fișierele înregistrate (`public/js/voce-inregistrata.mjs` + indexul `/audio/kooli/texte/M/chei.bin`).
  Kooli citește singur cardul și fiecare pas; o propoziție fără fișier e sărită (nu folosim niciodată vocea dispozitivului); 🔊 repetă.
  Textul rostit: `deSpus(id)` = povestea + scopul + cum joci + ce înveți (la cei mici: povestea + scopul + cum) și `pasSpus(pas)` la fiecare pas. Colectare pentru înregistrare:
  `node scripts/voci-texte.mjs colecteaza tutoriale <iesire.json>`.
- **Orașul** (`public/js/oras-scop.mjs` + bannerul din `familie.js`): sus în stânga, mereu **🎯 Acum: …**, distanța (📍) și **💡 De ce: …**, cu o busolă
  portocalie care se rotește spre țintă (față de ce vede copilul). Ordinea: tura de lucru → misiunea din 📋 → locul ales pe 🗺️ → altfel o propunere
  (meseria neîncercată cea mai apropiată, apoi cea cu mai puține stele; pe Strada personajelor, o casă unde nu e încă prieten), cu săgeata
  portocalie spre ea. **🔀 Altceva** propune alt loc. După o tură sau o misiune terminată, propunerea următoare apare singură.
  Pe telefon, bannerul se strânge după 12 secunde (atins, se deschide la loc).
- Test: `test/tutoriale.test.js` (fiecare joc din inventar are prezentarea cu toate cele 4 părți, e legat unde se deschide, e în lista de mai jos).

## Inventarul

### 🎲 Jocurile clasei (`public/games/*`, prin `games/shared/joc.js`): acasă și la școală

| id | Jocul | Unde | Ce exista | Ce am adăugat |
|---|---|---|---|---|
| `academia-cuvintelor` | 🎓 Academia Cuvintelor | `public/games/academia-cuvintelor/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 3 pași |
| `atelierul-logicii` | 🤖 Atelierul de Logică | `public/games/atelierul-logicii/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 3 pași |
| `edu-olympics` | 🏅 Edu Olympics | `public/games/edu-olympics/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 3 pași |
| `elasticul` | 🤸 Elasticul | `public/games/elasticul/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `escape-classroom` | 🚪 Escape Classroom | `public/games/escape-classroom/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `fazan` | 🐓 Fazan | `public/games/fazan/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `matematica-aventurilor` | 💰 Matematica Aventurilor | `public/games/matematica-aventurilor/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `nu-te-supara-frate` | 🎲 Nu te supăra, frate! | `public/games/nu-te-supara-frate/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 3 pași |
| `pictorii-isteti` | 🎨 Pictorii isteți | `public/games/pictorii-isteti/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `quiz-arena` | 🏟️ Quiz Arena | `public/games/quiz-arena/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `ratele-si-vanatorii` | 🦆 Rațele și vânătorii | `public/games/ratele-si-vanatorii/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `sarpele` | 🐍 Șarpele | `public/games/sarpele/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 3 pași |
| `sotron` | 👣 Șotron | `public/games/sotron/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `spanzuratoarea` | 🔤 Ghicește cuvântul | `public/games/spanzuratoarea/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `statuile` | 🗿 Statuile | `public/games/statuile/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `tara-tara` | ⚔️ Țară, țară, vrem ostași! | `public/games/tara-tara/acasa.html` acasă (prin joc.js); la școală `index.html` (compilat) primește „❓ Cum se joacă” sus, pe ecranul de pregătire, dintr-un script pus în pagină | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `tari-orase` | 🗺️ Țări, orașe, ape, munți | `public/games/tari-orase/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `vapoare` | 🚢 Vapoare | `public/games/vapoare/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 2 pași |
| `x-si-0` | ❌ X și 0 | `public/games/x-si-0/` (acasă: iframe din „🎲 Jocurile clasei”) | Cartonașul „Cum se joacă” cu regulile (joc.reguli / reguliAcasa), pe ecranul de start. | 🎯📖🧠🕹️ + 3 pași |

### 🏠 Jocurile aplicației pentru acasă (`public/js/familie.js`, copii de 6–11 ani)

| id | Jocul | Unde | Ce exista | Ce am adăugat |
|---|---|---|---|---|
| `oras` | 🏙️ Orașul sKOOLplay | Acasă → 🏙️ Orașul sKOOLplay (familie.js `orasEcran`, oras.js, oras-misiuni.js) | Un sfat pe ecran 7 secunde, replica lui Kooli la intrare, după 9 secunde „Apasă 📋”; săgeata doar după ce copilul alegea singur o tură, o misiune sau un loc pe hartă. Fără „ce fac acum” când nu era nimic pornit. | 🎯📖🧠🕹️ + 4 pași (cu butoanele luminate) |
| `lume` | 🏗️ Lumea Cuburilor | Acasă → 🏗️ Lumea Cuburilor (familie.js `lumeEcran`, lume.js) | Sfatul de jos (cum te miști) și Kooli care arată Mina prima dată. | 🎯📖🧠🕹️ + 3 pași |
| `mina` | ⛏️ Mina din Lumea Cuburilor | Acasă → Hai la joacă → ⛏️ Mina (familie.js `lumeEcran` cu `mina`) | Nimic separat (Mina din Lumea Cuburilor). | 🎯📖🧠🕹️ |
| `traseu` | 🏃 Traseul cu obstacole | Acasă → 🏃 Traseul cu obstacole (familie.js `jocTraseu`, traseu.js) | Sfatul de jos cu comenzile, 7 secunde. | 🎯📖🧠🕹️ + 3 pași (cu butoanele luminate) |
| `traseu-meu` | 🛠️ Traseul meu | Acasă → 🛠️ Traseul meu (familie.js `traseeMeleEcran`) | Textul de pe ecran. | 🎯📖🧠🕹️ |
| `sah` | ♟️ Școala de șah | Acasă → ♟️ Școala de șah (sah.js) | Lecțiile lui Poni, pas cu pas (rămân). | 🎯📖🧠🕹️ + 3 pași |
| `culori` | 💦 Bătălia Culorilor | Acasă → 💦 Bătălia Culorilor (culori.js, culori-joc.js) | Sfatul cu comenzile în rundă. | 🎯📖🧠🕹️ + 2 pași |
| `cartile` | 🃏 Cărțile lui Kooli | Acasă → 🃏 Cărțile lui Kooli (cartile.js) | Regulile fiecărui joc explicate pas cu pas la prima partidă (rămân). | 🎯📖🧠🕹️ + 2 pași |
| `scoala-jocuri` | 🎓 Școala jocurilor | Acasă → 🎓 Școala jocurilor (scoala-jocuri.js, domino, sudoku, integrame; jocurile de masă în doi prin scoala-tabla.js: moara, mancala, patratele, dame, cinci, perechi) | „📜 Cum se joacă?”: lecțiile de domino, de Sudoku și de integrame, câte 11 pași; la Moara, Mancala, Damele câte 11, la Pătrățelele și Cinci la rând câte 10, la Perechi 9, toate cu mici sarcini pe tablă (rămân). | 🎯📖🧠🕹️ + 2 pași |
| `kooliland` | 🏝️ Kooliland | Acasă → 🎓 Școala jocurilor → 🏝️ Kooliland (kooliland/acasa.mjs; prezentarea apare după lecții, la meniul jocului) | „📜 Cum se joacă?”: 8 pași, câte o lecție pentru fiecare regulă pe o insulă de 4 × 4, apoi o insulă rezolvată împreună; „💡 Ajutor cu Kooli” arată pasul următor și de ce. La școală, pagina clasei „🏝️ Kooliland” are aceleași lecții, pe tablă. | 🎯📖🧠🕹️ + 2 pași |
| `codare` | 🧩 Codez cu Kooli | Acasă → 🧩 Codez cu Kooli (codare/ecran.mjs) | Fiecare capitol are lecția lui (Kooli arată blocul nou pe hartă, programul rulează singur); 💡 Ajutor arată programul bloc cu bloc. | 🎯📖🧠🕹️ + 3 pași |
| `gradina` | 🌱 Grădina mea | Acasă → 🌱 Grădina mea (gradina.js) | Textele ecranului. | 🎯📖🧠🕹️ + 3 pași |
| `sporturi` | 🏅 Ești arbitru! | Acasă → 🏅 Ești arbitru! (sporturi.js) | Cartonașele cu reguli (rămân). | 🎯📖🧠🕹️ |
| `meserii` | 👷 De-a meseriile | Acasă → 👷 De-a meseriile (familie.js `meseriiEcran`) | Replica lui Kooli „Ce vrei să fii azi?”. | 🎯📖🧠🕹️ |
| `animale` | 🥚 Animăluțele mele | Acasă → 🥚 Animăluțele mele | Textele ecranului. | 🎯📖🧠🕹️ |
| `magazin` | 🏪 Magazinul meu | Acasă → 🏪 Magazinul meu | Textele ecranului. | 🎯📖🧠🕹️ |
| `piese` | 🔧 Piese de construit | Acasă → 🔧 Piese de construit (piese/acasa.mjs) | Pașii planului (rămân). | 🎯📖🧠🕹️ |
| `atelier` | 🎨 Atelierul de pictură | Acasă → 🎨 Atelierul de pictură (atelier-familie.js) | Textele ecranului. | 🎯📖🧠🕹️ |
| `muzeu` | 🏛️ Muzeul meu | Acasă → 🏛️ Muzeul meu (muzeu.js) | Kooli salută la intrare. | 🎯📖🧠🕹️ |
| `scriem` | ✍️ Scriem | Acasă → ✍️ Scriem (scriem-familie.js) | Textul de sus. | 🎯📖🧠🕹️ |
| `rapide` | ⚡ Întrebări rapide | Acasă → Hai la joacă → Singur → ⚡ Întrebări rapide | Nimic. | 🎯📖🧠🕹️ |
| `kooli-intrebari` | 🔥 Întrebări cu Kooli | Acasă → Hai la joacă → Cu Kooli | Alegerea nivelului. | 🎯📖🧠🕹️ |
| `duel` | ⚔️ Duel | Acasă → ⚔️ Duel cu un prieten (ecranul domeniilor) | Textul de alegere a domeniului. | 🎯📖🧠🕹️ |

Pe lângă acestea, în meniul copilului mai sunt ecrane care nu sunt jocuri (📚 Povești, ⚡ Kooli Fulger, 🎬 Lecții animate, 📒 Albumul,
👕 Garderoba, 🗝️ Cufărul, 🎡 Roata jocurilor care doar alege un joc): nu au prezentare de joc.

### 🧸 Acasă, 3–6 ani (`public/js/mici/`)

| id | Jocul | Unde | Ce exista | Ce am adăugat |
|---|---|---|---|---|
| `mici-gandesc` | 🧩 Gândesc | /mici → căsuța ei (mici/app.js) și ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-numaram` | 🔢 Numărăm | /mici → căsuța ei (mici/app.js) și ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-animale` | 🐾 Animale | /mici → căsuța ei (mici/app.js) și ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-povesti` | 📖 Povești | /mici → căsuța ei (mici/app.js) și ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-colorez` | 🎨 Colorăm | /mici → căsuța ei (mici/app.js) și ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca` | 🎪 Joacă | /mici → căsuța ei (mici/app.js) și ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-atelier` | 🧱 Construim | /mici → căsuța ei (mici/app.js) și ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-cercetas` | 🏕️ Cercetaș | /mici → căsuța ei (mici/app.js → cercetas/mici.mjs) | Fișe cu desene, clipul cu texte scurte, întrebări cu răspunsuri desenate; insigna temei. | 🎯📖🧠🕹️ |
| `mici-experimente` | 🧪 Experimente | /mici → căsuța ei (mici/app.js) | Labo arată experimentul pe ecran; fișa pentru acasă, cu un adult. | 🎯📖🧠🕹️ |
| `mici-codare` | 🚗 Codăm | /mici → căsuța ei, de la 5 ani (mici/app.js → codare/ecran.mjs, doar grădinița) | Blocuri doar cu imagini (săgeți, dans); lecția arată singură drumul. | 🎯📖🧠🕹️ |
| `mici-joaca-puzzle` | 🧩 Puzzle-ul care sună | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-umbra` | 🌑 Umbra cui e? | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-perechi` | 🃏 Perechi cu sunet | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-orchestra` | 🥁 Orchestra | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-miscare` | 🐸 Mișcă-te ca… | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-statui` | 🗿 Statuile | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-misiuni` | 🔍 Misiuni prin casă | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |

## 🎙️ Propozițiile de înregistrat (vocea lui Kooli)

Una pe rând, exact cum le caută aplicația (cheia fișierului vine din text). 303 propoziții, 56 prezentări.
Kooli citește singur cardul (povestea, ce ai de făcut, cum joci, ce înveți; la cei mici: povestea, ce ai de făcut, cum) și apoi
fiecare pas arătat pe ecran (Flavian, 31.12.2026: copiii care nu știu să citească trebuie să afle totul de la Kooli). O propoziție
încă neînregistrată e sărită; 🔊 repetă; după ce Kooli termină, butonul mare pulsează.

- `academia-cuvintelor`: Bipo a ascuns niște cuvinte și te roagă să le găsești. Răspunde bine la întrebări și descoperi cuvântul ascuns, literă cu literă. Atingi răspunsul pe care îl crezi bun. Exersezi limba română: litere, silabe și cuvinte.
  - pas: Sus vezi ghicitoarea și liniuțele cuvântului.
  - pas: Un răspuns bun îți arată o literă nouă.
  - pas: Cine descoperă primul cuvintele câștigă.
- `atelierul-logicii`: Un roboțel are nevoie de piese ca să pornească. Rezolvă probleme de logică și construiește robotul întreg. Te uiți la șir sau la balanță și atingi răspunsul bun. Înveți să vezi modele, să găsești intrusul și să gândești pas cu pas.
  - pas: Privește atent: ce se repetă? Ce nu se potrivește?
  - pas: Fiecare răspuns bun adaugă o piesă la robot.
  - pas: Ai greșit? Citește explicația, apoi mergi mai departe.
- `edu-olympics`: Iepu te-a înscris la Olimpiada isteților. Câștigă medalii la sprint, la săritură și la aruncarea suliței. Răspunzi corect și repede: așa alergi, sari și arunci. Exersezi ce ai învățat la școală și înveți să rămâi calm când e grabă.
  - pas: La sprint, fiecare răspuns bun e un pas spre linia de sosire.
  - pas: La săritură, stacheta urcă. Răspunde bine ca s-o treci.
  - pas: La fiecare probă primești o medalie.
- `elasticul`: Copiii din curte te-au chemat la elastic. Sari elasticul de la glezne până la gât. Răspunzi bine de două ori la rând și elasticul urcă. Exersezi răspunsurile sigure, fără grabă, la materiile alese.
  - pas: Două răspunsuri bune la rând: treci mai sus.
  - pas: Te-ai încurcat? O iei de la capăt la aceeași înălțime.
- `escape-classroom`: Ușa clasei s-a încuiat cu trei lacăte. Aflați codurile și deschideți toate lacătele. Discutați împreună și atingeți răspunsul ales. Înveți să lucrezi în echipă și să explici de ce crezi că un răspuns e bun.
  - pas: Fiecare răspuns bun dezvăluie o cifră din cod.
  - pas: Trei lacăte deschise și ați evadat!
- `fazan`: Cocoșul Fazan vrea să vadă cine e cel mai atent. Nu aduna literele F, A, Z, A, N. Pe rând, fiecare atinge răspunsul la întrebarea lui. Exersezi cuvintele și materiile alese și înveți să aștepți rândul tău.
  - pas: Ai câteva secunde pentru fiecare întrebare.
  - pas: Răspuns greșit: primești o literă din FAZAN.
- `matematica-aventurilor`: Cifo a desenat o hartă spre o comoară ascunsă. Ajungi primul la comoara. Fiecare calcul bun te duce un pas pe hartă. Exersezi socotitul: adunări, scăderi, înmulțiri, pe clasa ta.
  - pas: Pe portal, un răspuns bun te mută doi pași.
  - pas: Pe capcană, o greșeală te trage un pas înapoi.
- `nu-te-supara-frate`: Pionii tăi vor să ajungă acasă înainte de seară. Adu-ți primul ambii pioni acasă. Răspunzi bine, dai cu zarul, apoi atingi pionul pe care îl muți. Numeri pe tablă, exersezi materiile alese și înveți să pierzi frumos.
  - pas: Doar după un răspuns bun dai cu zarul.
  - pas: Muți atâtea locuri câte arată zarul.
  - pas: Ai dat 6? Mai răspunzi o dată!
- `pictorii-isteti`: Penso are o planșă albă și te roagă s-o picteze împreună cu tine. Termină primul tot desenul. Atingi răspunsul bun și pensula pictează singură o bucată. Exersezi materiile alese și vezi cum fiecare răspuns bun face ceva frumos.
  - pas: Un răspuns bun pictează o bucată din desen.
  - pas: Toate bucățile pictate: tabloul e gata!
- `quiz-arena`: În arenă, publicul așteaptă cel mai isteț concurent. Strânge cele mai multe puncte în toate rundele. Citești întrebarea și atingi o singură dată răspunsul. Exersezi materiile alese și înveți să te gândești înainte să apeși.
  - pas: Primul răspuns bun ia cele mai multe puncte.
  - pas: Ai o singură încercare pe rundă: gândește-te întâi.
- `ratele-si-vanatorii`: Rățușca ta vrea să sară peste mingi, ca la joaca din curte. Ajută rața să sară peste 10 mingi. Când zboară mingea, atingi repede răspunsul bun și rața sare. Exersezi răspunsurile rapide la materiile alese.
  - pas: Mingea zboară cât timp te gândești.
  - pas: Rața are 3 vieți. Ai grijă de ele!
- `sarpele`: Șarpele tău e flămând și mănâncă doar fructul cu răspunsul bun. Strânge 10 puncte, adică 10 fructe cu răspunsul corect. Conduci șarpele cu săgețile de lângă tablă. Citești întrebarea, alegi răspunsul și îți plănuiești drumul.
  - pas: Sus e întrebarea. Fiecare fruct e un răspuns: A, B, C sau D.
  - pas: Apasă săgețile ca să schimbi direcția.
  - pas: Fructul bun te face mai lung. Cel greșit, mai scurt.
- `sotron`: Pe asfalt e desenat un șotron care duce până la Cer. Sari din căsuță în căsuță până la CER. Fiecare răspuns bun aruncă piatra în căsuța următoare. Exersezi materiile alese și numărul căsuțelor, pas cu pas.
  - pas: Răspuns bun: piatra cade în căsuța următoare.
  - pas: Primul care ajunge la CER câștigă.
- `spanzuratoarea`: Un om de zăpadă vrea să afle cuvântul tainic. Ghicește cuvântul literă cu literă. Atingi pe rând câte o literă de pe tastatura de pe ecran. Exersezi scrierea corectă a cuvintelor din lecții.
  - pas: Indiciul de sus îți spune ce cuvânt cauți.
  - pas: O literă greșită îi adaugă o bucată omului de zăpadă.
- `statuile`: Muzica pornește, iar statuile prind viață. Îngheață în poza răspunsului bun când se oprește muzica. Dansezi cât e verde. La roșu, stai nemișcat în poza aleasă. Te miști, asculți atent și exersezi materiile alese.
  - pas: Verde și muzică: dansează!
  - pas: Roșu: STATUI! Alege poza răspunsului bun.
- `tara-tara`: Două echipe se cheamă la întrecere, ca în curtea școlii. Răspunde corect înaintea celuilalt și câștigă runda pentru echipa ta. Atingi repede răspunsul bun pe jumătatea ta de ecran. Exersezi toate materiile clasei tale, cu viteză și atenție.
  - pas: Fiecare are jumătatea lui de ecran.
  - pas: Cine răspunde primul corect ia punctul.
- `tari-orase`: Globi a ales o literă și pornește cronometrul. Completează toate categoriile cu litera aleasă și strigă STOP! Pentru fiecare categorie atingi cuvântul care începe cu litera. Înveți nume de țări, orașe, ape, munți, animale și plante.
  - pas: Sus vezi litera rundei.
  - pas: Atenție la capcane: unele cuvinte au altă literă!
- `vapoare`: Pe marea celuilalt se ascund patru vapoare. Scufundă primul toate vapoarele celuilalt. Atingi o căsuță de pe marea lui, apoi răspunzi la întrebare. Înveți coordonatele (literă și cifră, ca C4) și exersezi materiile alese.
  - pas: Alege o căsuță, de exemplu C4.
  - pas: Răspuns bun: tragi! e lovit, e apă.
- `x-si-0`: Ca pe ultima pagină a caietului, dar cu întrebări. Fă primul o linie de 3 semne. Atingi o căsuță liberă, apoi răspunzi corect ca s-o câștigi. Gândești strategic și exersezi materiile alese.
  - pas: Alege o căsuță liberă.
  - pas: Răspuns bun: semnul tău rămâne acolo.
  - pas: Trei semne pe o linie și ai câștigat.
- `oras`: Oamenii din oraș au nevoie de ajutor: brutarul, poștașul, doctorul și mulți alții. Lucrezi în meserii, faci misiuni și aduni stele pentru oraș. Ții joystick-ul în sus ca să mergi și îl tragi în lateral ca să cotești. Oprești în cercul galben din fața unei clădiri. Te orientezi pe hartă, înveți regulile de circulație și răspunzi la întrebări pe măsura clasei tale.
  - pas: Aici scrie mereu ce ai de făcut acum și de ce.
  - pas: Cu joystick-ul conduci mașina (pe calculator, cu săgețile).
  - pas: Săgeata portocalie de deasupra mașinii îți arată drumul. Harta mică arată unde ești.
  - pas: Aici alegi o misiune: un colet, un pasager, o cursă…
- `lume`: Ai o insulă doar a ta, care așteaptă să fie construită. Construiește-ți insula cub cu cub și rezolvă provocările de construcție. La „Construiește” rotești macheta cu degetul și atingi ca să pui sau să sapi. La „Explorează” mergi cu joystick-ul. Înveți forme, simetrie și să plănuiești o construcție. Cuburile noi le câștigi răspunzând la întrebări.
  - pas: Alege un cub de jos și atinge locul unde îl pui.
  - pas: Cuburi noi aduci din mină, cu răspunsuri bune.
  - pas: Provocările îți dau idei de construit.
- `mina`: Adânc în mină sunt cuburi rare pentru insula ta. Sapă cuburi noi răspunzând bine la întrebări. Citești întrebarea și atingi răspunsul bun. Fiecare răspuns bun sapă un cub. Exersezi lecțiile clasei tale.
- `traseu`: Sub platforme e lavă, iar drapelul de la capăt te așteaptă. Ajungi la capătul traseului fără să cazi în lavă. Mergi cu joystick-ul și sari cu. Tragi cu degetul ca să rotești camera. Îți antrenezi atenția și răbdarea. La fiecare răspunzi la o întrebare.
  - pas: Joystick-ul te duce înainte și în lateral (pe calculator, săgețile).
  - pas: Cu butonul sari (pe calculator, cu Space).
  - pas: La drapel răspunzi la o întrebare. Dacă aluneci, revii la ultimul drapel.
- `traseu-meu`: Prietenii tăi caută un traseu nou și greu. Construiește un traseu și joacă-l cu prietenii. Alegi o piesă și atingi locul unde o pui. Apoi îl încerci tu primul. Înveți să proiectezi ceva și să-l verifici până merge.
- `sah`: Poni, căluțul de șah, deschide școala, iar Kooli vine la ore cu tine. Înveți piesele pas cu pas și iei centurile, de la albă la neagră. Atingi o piesă, apoi atingi căsuța unde o muți. Înveți să gândești înainte să muți și să vezi ce face celălalt.
  - pas: Începi cu prima lecție a treptei tale.
  - pas: Atingi piesa, apoi locul unde merge.
  - pas: Lecțiile terminate îți aduc centura următoare.
- `culori`: Parcul e plin de noroi și de monștri din baloane care vor doar să se joace. Curăță parcul cu stropitoarea și spală toate petele. Mergi cu joystick-ul, ochești cu ținta din mijloc și atingi butonul de stropit. La Laboratorul lui Labo răspunzi la întrebări și câștigi stropitori noi. În parc îți antrenezi reflexele.
  - pas: La laborator răspunzi la întrebări și câștigi bănuți.
  - pas: În parc, ținta stropită se spală și pleacă fericită.
- `cartile`: Kooli, Bipo și Sclipi te așteaptă la masa cu cărți. Joci Război, Macao, Șeptică sau Patru culori și încerci să câștigi partida. Atingi cartea pe care o pui jos. Kooli îți explică regulile pas cu pas. Compari, aduni și numeri punctele. Înveți reguli și răbdarea de a aștepta rândul.
  - pas: Alege un joc. Prima dată îți arată regulile.
  - pas: La fiecare rundă spui cine câștigă sau câte cărți iei.
- `scoala-jocuri`: Kooli știe jocurile pe care le joacă bunicii și vrea să te învețe și pe tine. Înveți domino și Sudoku, apoi joci cu Kooli și iei insigna fiecărui joc. La domino potrivești piesele, iar la Sudoku pui numerele care lipsesc. Numeri, potrivești și gândești pas cu pas.
- `kooliland`: Pe insulele din Kooliland, fiecare Kooli își caută locul lui. Pui câte un Kooli pe fiecare rând, pe fiecare coloană și în fiecare zonă colorată. Atingi o căsuță o dată pentru ✕ și încă o dată pentru Kooli. Doi Kooli nu se ating, nici pe colț. Logică și atenție: tragi concluzii pas cu pas, fără să ghicești.
  - pas: Începi cu „Cum se joacă?”: câte o lecție pentru fiecare regulă.
  - pas: Dacă te încurci, „Ajutor cu Kooli” îți arată pasul următor și de ce.
- `codare`: Mașinuța, roboțelul și creionul lui Kooli fac doar ce le spui tu, cu blocuri. Pui blocurile în ordine, ca mașinuța să ajungă la garaj și roboțelul să danseze. Atingi un bloc ca să intre în program, apoi apeși Pornește și vezi ce se întâmplă. Înveți să programezi pas cu pas: ordinea comenzilor, repetarea, condițiile și blocurile tale.
  - pas: Fiecare capitol începe cu o lecție scurtă: Kooli îți arată blocul nou.
  - pas: Atinge blocurile ca să faci programul. Linia galbenă arată unde intră următorul.
  - pas: Apasă Pornește. Dacă nu merge, schimbă un bloc și încearcă iar.
  - pas: Începi cu „Cum se joacă?”: lecțiile pas cu pas.
  - pas: Apoi joci cu Kooli, nivel cu nivel.
- `gradina`: Frunzi are semințe noi și te roagă să ai grijă de ele. Crește plantele lunii până le culegi. Alegi un strat și uzi cu răspunsuri bune. Apoi culegi ce a crescut. Înveți cum cresc plantele și exersezi lecțiile clasei tale.
  - pas: Pune o sămânță într-un strat gol.
  - pas: Fiecare răspuns bun udă planta.
  - pas: Când e gata, o culegi.
- `sporturi`: Iepu are nevoie de un arbitru corect la meci. Afli regulile sporturilor și decizi corect ce se întâmplă în meci. Citești cartonașele cu reguli, apoi atingi decizia ta pentru fiecare fază. Înveți regulile sporturilor și ce înseamnă un joc cinstit.
- `meserii`: Doctorul, pompierul și pilotul au nevoie de un ajutor isteț. Alege o meserie și fă o tură de lucru până la capăt. Atingi meseria, apoi rezolvi sarcinile una câte una. Afli ce fac oamenii la muncă și exersezi lecțiile în situații adevărate.
- `animale`: Un ou așteaptă căldura ta ca să clocească. Clocește un animăluț și ai grijă de el să crească. Alegi un ou, apoi îl hrănești și te joci cu animăluțul. Înveți să ai grijă de cineva în fiecare zi. Hrana o câștigi la lecții.
- `magazin`: Clienții intră în magazinul tău și au nevoie de rest. Servește clienții și dă-le restul corect. Atingi bancnotele și monedele ca să dai restul, apoi confirmi. Înveți banii: lei și bani, adunarea și scăderea.
- `piese`: Inginerii orașului au nevoie de cineva care citește bine un plan. Construiește pas cu pas după plan sau inventează o construcție a ta. Tragi piesa din tavă pe masă. O atingi ca s-o rotești. Citești un plan, numeri piese și înveți cum se țin lucrurile unele pe altele.
- `atelier`: Planșele albe așteaptă culorile tale. Pictează o planșă și păstreaz-o în „Picturile mele”. Alegi o culoare, apoi pictezi cu degetul. Pensula cuminte nu iese din contur. Înveți culorile, răbdarea și mâna sigură. Cu „Pictez cu întrebări” exersezi și lecțiile.
- `muzeu`: Kooli te așteaptă la intrarea în muzeu, iar dinozaurii au povești de spus. Vizitează sălile, ascultă povestea exponatelor și răspunde la întrebări. Atingi o sală, apoi un exponat ca să-i afli povestea. Afli lucruri adevărate despre dinozauri, animale, plante, roci și spațiu.
- `scriem`: Literele mari vor să fie scrise frumos. Urmărește litera cu degetul, apoi apasă „Verifică”. Tragi cu degetul pe linia literei, de la punctul de start. Înveți să scrii literele și cifrele de mână.
- `rapide`: Kooli a pregătit întrebări din lecțiile tale. Răspunde la cât mai multe întrebări bune. Citești întrebarea și atingi răspunsul. o citește cu voce tare. Repeți lecțiile clasei tale.
- `kooli-intrebari`: Kooli vrea să se întreacă prietenește cu tine. Răspunde mai bine decât Kooli și treci la nivelul următor. Atingi răspunsul bun cât mai repede. Repeți lecțiile și înveți să câștigi și să pierzi frumos.
- `duel`: Un prieten sau un părinte te provoacă la un duel prietenos. Răspunde corect și repede la mai multe întrebări decât celălalt. Fiecare pe telefonul lui atinge răspunsul bun. Repeți lecțiile din domeniul ales și înveți să joci cinstit.
- `mici-gandesc`: Kooli are ghicitori pentru tine. Atinge poza bună. Asculți și atingi.
- `mici-numaram`: Kooli vrea să numere cu tine. Numără și atinge cifra. Atingi fiecare lucru, apoi cifra.
- `mici-animale`: Animalele vor să te salute. Atinge un animal și ascultă-l. Atingi poza.
- `mici-povesti`: Kooli îți citește o carte. Ascultă povestea. Atingi cartea. Paginile se dau singure.
- `mici-colorez`: Planșa e albă și așteaptă culori. Colorează planșa. Atingi o culoare, apoi desenul.
- `mici-joaca`: Kooli are șapte jocuri pentru tine. Alege un joc. Atingi o poză mare.
- `mici-atelier`: Iepurașul visează o căsuță. Construiește cu piese mari. Tragi piesa cu degetul.
- `mici-cercetas`: Kooli pleacă în pădure, ca un cercetaș. Învață cum să fii în siguranță afară. Privești desenele și atingi răspunsul.
- `mici-experimente`: Labo are un experiment pentru tine. Ghicește ce se va întâmpla. Tragi lucrurile în pahar.
- `mici-codare`: Mașinuța vrea să ajungă acasă. Arată-i drumul cu săgeți. Atingi săgețile și pornești.
- `mici-joaca-puzzle`: Poza s-a rupt în bucăți. Pune bucățile la loc. Tragi bucata la locul ei.
- `mici-joaca-umbra`: O umbră s-a pierdut. Găsește a cui e umbra. Atingi poza.
- `mici-joaca-perechi`: Pozele s-au ascuns sub cartonașe. Găsește perechile. Atingi două cartonașe.
- `mici-joaca-orchestra`: Orchestra are nevoie de tine. Cântă cu instrumentele. Atingi un instrument.
- `mici-joaca-miscare`: Animalele te invită la dans. Mișcă-te ca animalul. Te ridici și te miști.
- `mici-joaca-statui`: Muzica pornește și se oprește. Când tace muzica, îngheți. Dansezi, apoi stai nemișcat.
- `mici-joaca-misiuni`: Kooli caută ceva prin casă. Adu ce cere Kooli. Cauți prin casă, apoi atingi ✓.## 🎙️ Propozițiile de înregistrat (vocea lui Kooli)

Una pe rând, exact cum le caută aplicația (cheia fișierului vine din text). 303 propoziții, 56 prezentări.
Kooli citește singur cardul (povestea, ce ai de făcut, cum joci, ce înveți; la cei mici: povestea, ce ai de făcut, cum) și apoi
fiecare pas arătat pe ecran (Flavian, 31.12.2026: copiii care nu știu să citească trebuie să afle totul de la Kooli). O propoziție
încă neînregistrată e sărită; 🔊 repetă; după ce Kooli termină, butonul mare pulsează.

- `academia-cuvintelor`: Bipo a ascuns niște cuvinte și te roagă să le găsești. Răspunde bine la întrebări și descoperi cuvântul ascuns, literă cu literă. Atingi răspunsul pe care îl crezi bun. Exersezi limba română: litere, silabe și cuvinte.
  - pas: Sus vezi ghicitoarea și liniuțele cuvântului.
  - pas: Un răspuns bun îți arată o literă nouă.
  - pas: Cine descoperă primul cuvintele câștigă.
- `atelierul-logicii`: Un roboțel are nevoie de piese ca să pornească. Rezolvă probleme de logică și construiește robotul întreg. Te uiți la șir sau la balanță și atingi răspunsul bun. Înveți să vezi modele, să găsești intrusul și să gândești pas cu pas.
  - pas: Privește atent: ce se repetă? Ce nu se potrivește?
  - pas: Fiecare răspuns bun adaugă o piesă la robot.
  - pas: Ai greșit? Citește explicația, apoi mergi mai departe.
- `edu-olympics`: Iepu te-a înscris la Olimpiada isteților. Câștigă medalii la sprint, la săritură și la aruncarea suliței. Răspunzi corect și repede: așa alergi, sari și arunci. Exersezi ce ai învățat la școală și înveți să rămâi calm când e grabă.
  - pas: La sprint, fiecare răspuns bun e un pas spre linia de sosire.
  - pas: La săritură, stacheta urcă. Răspunde bine ca s-o treci.
  - pas: La fiecare probă primești o medalie.
- `elasticul`: Copiii din curte te-au chemat la elastic. Sari elasticul de la glezne până la gât. Răspunzi bine de două ori la rând și elasticul urcă. Exersezi răspunsurile sigure, fără grabă, la materiile alese.
  - pas: Două răspunsuri bune la rând: treci mai sus.
  - pas: Te-ai încurcat? O iei de la capăt la aceeași înălțime.
- `escape-classroom`: Ușa clasei s-a încuiat cu trei lacăte. Aflați codurile și deschideți toate lacătele. Discutați împreună și atingeți răspunsul ales. Înveți să lucrezi în echipă și să explici de ce crezi că un răspuns e bun.
  - pas: Fiecare răspuns bun dezvăluie o cifră din cod.
  - pas: Trei lacăte deschise și ați evadat!
- `fazan`: Cocoșul Fazan vrea să vadă cine e cel mai atent. Nu aduna literele F, A, Z, A, N. Pe rând, fiecare atinge răspunsul la întrebarea lui. Exersezi cuvintele și materiile alese și înveți să aștepți rândul tău.
  - pas: Ai câteva secunde pentru fiecare întrebare.
  - pas: Răspuns greșit: primești o literă din FAZAN.
- `matematica-aventurilor`: Cifo a desenat o hartă spre o comoară ascunsă. Ajungi primul la comoara. Fiecare calcul bun te duce un pas pe hartă. Exersezi socotitul: adunări, scăderi, înmulțiri, pe clasa ta.
  - pas: Pe portal, un răspuns bun te mută doi pași.
  - pas: Pe capcană, o greșeală te trage un pas înapoi.
- `nu-te-supara-frate`: Pionii tăi vor să ajungă acasă înainte de seară. Adu-ți primul ambii pioni acasă. Răspunzi bine, dai cu zarul, apoi atingi pionul pe care îl muți. Numeri pe tablă, exersezi materiile alese și înveți să pierzi frumos.
  - pas: Doar după un răspuns bun dai cu zarul.
  - pas: Muți atâtea locuri câte arată zarul.
  - pas: Ai dat 6? Mai răspunzi o dată!
- `pictorii-isteti`: Penso are o planșă albă și te roagă s-o picteze împreună cu tine. Termină primul tot desenul. Atingi răspunsul bun și pensula pictează singură o bucată. Exersezi materiile alese și vezi cum fiecare răspuns bun face ceva frumos.
  - pas: Un răspuns bun pictează o bucată din desen.
  - pas: Toate bucățile pictate: tabloul e gata!
- `quiz-arena`: În arenă, publicul așteaptă cel mai isteț concurent. Strânge cele mai multe puncte în toate rundele. Citești întrebarea și atingi o singură dată răspunsul. Exersezi materiile alese și înveți să te gândești înainte să apeși.
  - pas: Primul răspuns bun ia cele mai multe puncte.
  - pas: Ai o singură încercare pe rundă: gândește-te întâi.
- `ratele-si-vanatorii`: Rățușca ta vrea să sară peste mingi, ca la joaca din curte. Ajută rața să sară peste 10 mingi. Când zboară mingea, atingi repede răspunsul bun și rața sare. Exersezi răspunsurile rapide la materiile alese.
  - pas: Mingea zboară cât timp te gândești.
  - pas: Rața are 3 vieți. Ai grijă de ele!
- `sarpele`: Șarpele tău e flămând și mănâncă doar fructul cu răspunsul bun. Strânge 10 puncte, adică 10 fructe cu răspunsul corect. Conduci șarpele cu săgețile de lângă tablă. Citești întrebarea, alegi răspunsul și îți plănuiești drumul.
  - pas: Sus e întrebarea. Fiecare fruct e un răspuns: A, B, C sau D.
  - pas: Apasă săgețile ca să schimbi direcția.
  - pas: Fructul bun te face mai lung. Cel greșit, mai scurt.
- `sotron`: Pe asfalt e desenat un șotron care duce până la Cer. Sari din căsuță în căsuță până la CER. Fiecare răspuns bun aruncă piatra în căsuța următoare. Exersezi materiile alese și numărul căsuțelor, pas cu pas.
  - pas: Răspuns bun: piatra cade în căsuța următoare.
  - pas: Primul care ajunge la CER câștigă.
- `spanzuratoarea`: Un om de zăpadă vrea să afle cuvântul tainic. Ghicește cuvântul literă cu literă. Atingi pe rând câte o literă de pe tastatura de pe ecran. Exersezi scrierea corectă a cuvintelor din lecții.
  - pas: Indiciul de sus îți spune ce cuvânt cauți.
  - pas: O literă greșită îi adaugă o bucată omului de zăpadă.
- `statuile`: Muzica pornește, iar statuile prind viață. Îngheață în poza răspunsului bun când se oprește muzica. Dansezi cât e verde. La roșu, stai nemișcat în poza aleasă. Te miști, asculți atent și exersezi materiile alese.
  - pas: Verde și muzică: dansează!
  - pas: Roșu: STATUI! Alege poza răspunsului bun.
- `tara-tara`: Două echipe se cheamă la întrecere, ca în curtea școlii. Răspunde corect înaintea celuilalt și câștigă runda pentru echipa ta. Atingi repede răspunsul bun pe jumătatea ta de ecran. Exersezi toate materiile clasei tale, cu viteză și atenție.
  - pas: Fiecare are jumătatea lui de ecran.
  - pas: Cine răspunde primul corect ia punctul.
- `tari-orase`: Globi a ales o literă și pornește cronometrul. Completează toate categoriile cu litera aleasă și strigă STOP! Pentru fiecare categorie atingi cuvântul care începe cu litera. Înveți nume de țări, orașe, ape, munți, animale și plante.
  - pas: Sus vezi litera rundei.
  - pas: Atenție la capcane: unele cuvinte au altă literă!
- `vapoare`: Pe marea celuilalt se ascund patru vapoare. Scufundă primul toate vapoarele celuilalt. Atingi o căsuță de pe marea lui, apoi răspunzi la întrebare. Înveți coordonatele (literă și cifră, ca C4) și exersezi materiile alese.
  - pas: Alege o căsuță, de exemplu C4.
  - pas: Răspuns bun: tragi! Focul înseamnă lovit, picătura înseamnă apă.
- `x-si-0`: Ca pe ultima pagină a caietului, dar cu întrebări. Fă primul o linie de 3 semne. Atingi o căsuță liberă, apoi răspunzi corect ca s-o câștigi. Gândești strategic și exersezi materiile alese.
  - pas: Alege o căsuță liberă.
  - pas: Răspuns bun: semnul tău rămâne acolo.
  - pas: Trei semne pe o linie și ai câștigat.
- `oras`: Oamenii din oraș au nevoie de ajutor: brutarul, poștașul, doctorul și mulți alții. Lucrezi în meserii, faci misiuni și aduni stele pentru oraș. Ții joystick-ul în sus ca să mergi și îl tragi în lateral ca să cotești. Oprești în cercul galben din fața unei clădiri. Te orientezi pe hartă, înveți regulile de circulație și răspunzi la întrebări pe măsura clasei tale.
  - pas: Aici scrie mereu ce ai de făcut acum și de ce.
  - pas: Cu joystick-ul conduci mașina (pe calculator, cu săgețile).
  - pas: Săgeata portocalie de deasupra mașinii îți arată drumul. Harta mică arată unde ești.
  - pas: Aici alegi o misiune: un colet, un pasager, o cursă…
- `lume`: Ai o insulă doar a ta, care așteaptă să fie construită. Construiește-ți insula cub cu cub și rezolvă provocările de construcție. La „Construiește” rotești macheta cu degetul și atingi ca să pui sau să sapi. La „Explorează” mergi cu joystick-ul. Înveți forme, simetrie și să plănuiești o construcție. Cuburile noi le câștigi răspunzând la întrebări.
  - pas: Alege un cub de jos și atinge locul unde îl pui.
  - pas: Cuburi noi aduci din mină, cu răspunsuri bune.
  - pas: Provocările îți dau idei de construit.
- `mina`: Adânc în mină sunt cuburi rare pentru insula ta. Sapă cuburi noi răspunzând bine la întrebări. Citești întrebarea și atingi răspunsul bun. Fiecare răspuns bun sapă un cub. Exersezi lecțiile clasei tale.
- `traseu`: Sub platforme e lavă, iar drapelul de la capăt te așteaptă. Ajungi la capătul traseului fără să cazi în lavă. Mergi cu joystick-ul și sari cu butonul. Tragi cu degetul ca să rotești camera. Îți antrenezi atenția și răbdarea. La fiecare steguleț răspunzi la o întrebare.
  - pas: Joystick-ul te duce înainte și în lateral (pe calculator, săgețile).
  - pas: Cu butonul sari (pe calculator, cu Space).
  - pas: La drapel răspunzi la o întrebare. Dacă aluneci, revii la ultimul drapel.
- `traseu-meu`: Prietenii tăi caută un traseu nou și greu. Construiește un traseu și joacă-l cu prietenii. Alegi o piesă și atingi locul unde o pui. Apoi îl încerci tu primul. Înveți să proiectezi ceva și să-l verifici până merge.
- `sah`: Poni, căluțul de șah, deschide școala, iar Kooli vine la ore cu tine. Înveți piesele pas cu pas și iei centurile, de la albă la neagră. Atingi o piesă, apoi atingi căsuța unde o muți. Înveți să gândești înainte să muți și să vezi ce face celălalt.
  - pas: Începi cu prima lecție a treptei tale.
  - pas: Atingi piesa, apoi locul unde merge.
  - pas: Lecțiile terminate îți aduc centura următoare.
- `culori`: Parcul e plin de noroi și de monștri din baloane care vor doar să se joace. Curăță parcul cu stropitoarea și spală toate petele. Mergi cu joystick-ul, ochești cu ținta din mijloc și atingi butonul de stropit. La Laboratorul lui Labo răspunzi la întrebări și câștigi stropitori noi. În parc îți antrenezi reflexele.
  - pas: La laborator răspunzi la întrebări și câștigi bănuți.
  - pas: În parc, ținta stropită se spală și pleacă fericită.
- `cartile`: Kooli, Bipo și Sclipi te așteaptă la masa cu cărți. Joci Război, Macao, Șeptică sau Patru culori și încerci să câștigi partida. Atingi cartea pe care o pui jos. Kooli îți explică regulile pas cu pas. Compari, aduni și numeri punctele. Înveți reguli și răbdarea de a aștepta rândul.
  - pas: Alege un joc. Prima dată îți arată regulile.
  - pas: La fiecare rundă spui cine câștigă sau câte cărți iei.
- `scoala-jocuri`: Kooli știe jocurile pe care le joacă bunicii și vrea să te învețe și pe tine. Înveți domino și Sudoku, apoi joci cu Kooli și iei insigna fiecărui joc. La domino potrivești piesele, iar la Sudoku pui numerele care lipsesc. Numeri, potrivești și gândești pas cu pas.
- `codare`: Mașinuța, roboțelul și creionul lui Kooli fac doar ce le spui tu, cu blocuri. Pui blocurile în ordine, ca mașinuța să ajungă la garaj și roboțelul să danseze. Atingi un bloc ca să intre în program, apoi apeși Pornește și vezi ce se întâmplă. Înveți să programezi pas cu pas: ordinea comenzilor, repetarea, condițiile și blocurile tale.
  - pas: Fiecare capitol începe cu o lecție scurtă: Kooli îți arată blocul nou.
  - pas: Atinge blocurile ca să faci programul. Linia galbenă arată unde intră următorul.
  - pas: Apasă Pornește. Dacă nu merge, schimbă un bloc și încearcă iar.
  - pas: Începi cu „Cum se joacă?”: lecțiile pas cu pas.
  - pas: Apoi joci cu Kooli, nivel cu nivel.
- `gradina`: Frunzi are semințe noi și te roagă să ai grijă de ele. Crește plantele lunii până le culegi. Alegi un strat și uzi cu răspunsuri bune. Apoi culegi ce a crescut. Înveți cum cresc plantele și exersezi lecțiile clasei tale.
  - pas: Pune o sămânță într-un strat gol.
  - pas: Fiecare răspuns bun udă planta.
  - pas: Când e gata, o culegi.
- `sporturi`: Iepu are nevoie de un arbitru corect la meci. Afli regulile sporturilor și decizi corect ce se întâmplă în meci. Citești cartonașele cu reguli, apoi atingi decizia ta pentru fiecare fază. Înveți regulile sporturilor și ce înseamnă un joc cinstit.
- `meserii`: Doctorul, pompierul și pilotul au nevoie de un ajutor isteț. Alege o meserie și fă o tură de lucru până la capăt. Atingi meseria, apoi rezolvi sarcinile una câte una. Afli ce fac oamenii la muncă și exersezi lecțiile în situații adevărate.
- `animale`: Un ou așteaptă căldura ta ca să clocească. Clocește un animăluț și ai grijă de el să crească. Alegi un ou, apoi îl hrănești și te joci cu animăluțul. Înveți să ai grijă de cineva în fiecare zi. Hrana o câștigi la lecții.
- `magazin`: Clienții intră în magazinul tău și au nevoie de rest. Servește clienții și dă-le restul corect. Atingi bancnotele și monedele ca să dai restul, apoi confirmi. Înveți banii: lei și bani, adunarea și scăderea.
- `piese`: Inginerii orașului au nevoie de cineva care citește bine un plan. Construiește pas cu pas după plan sau inventează o construcție a ta. Tragi piesa din tavă pe masă. O atingi ca s-o rotești. Citești un plan, numeri piese și înveți cum se țin lucrurile unele pe altele.
- `atelier`: Planșele albe așteaptă culorile tale. Pictează o planșă și păstreaz-o în „Picturile mele”. Alegi o culoare, apoi pictezi cu degetul. Pensula cuminte nu iese din contur. Înveți culorile, răbdarea și mâna sigură. Cu „Pictez cu întrebări” exersezi și lecțiile.
- `muzeu`: Kooli te așteaptă la intrarea în muzeu, iar dinozaurii au povești de spus. Vizitează sălile, ascultă povestea exponatelor și răspunde la întrebări. Atingi o sală, apoi un exponat ca să-i afli povestea. Afli lucruri adevărate despre dinozauri, animale, plante, roci și spațiu.
- `scriem`: Literele mari vor să fie scrise frumos. Urmărește litera cu degetul, apoi apasă „Verifică”. Tragi cu degetul pe linia literei, de la punctul de start. Înveți să scrii literele și cifrele de mână.
- `rapide`: Kooli a pregătit întrebări din lecțiile tale. Răspunde la cât mai multe întrebări bune. Citești întrebarea și atingi răspunsul. Difuzorul o citește cu voce tare. Repeți lecțiile clasei tale.
- `kooli-intrebari`: Kooli vrea să se întreacă prietenește cu tine. Răspunde mai bine decât Kooli și treci la nivelul următor. Atingi răspunsul bun cât mai repede. Repeți lecțiile și înveți să câștigi și să pierzi frumos.
- `duel`: Un prieten sau un părinte te provoacă la un duel prietenos. Răspunde corect și repede la mai multe întrebări decât celălalt. Fiecare pe telefonul lui atinge răspunsul bun. Repeți lecțiile din domeniul ales și înveți să joci cinstit.
- `mici-gandesc`: Kooli are ghicitori pentru tine. Atinge poza bună. Asculți și atingi.
- `mici-numaram`: Kooli vrea să numere cu tine. Numără și atinge cifra. Atingi fiecare lucru, apoi cifra.
- `mici-animale`: Animalele vor să te salute. Atinge un animal și ascultă-l. Atingi poza.
- `mici-povesti`: Kooli îți citește o carte. Ascultă povestea. Atingi cartea. Paginile se dau singure.
- `mici-colorez`: Planșa e albă și așteaptă culori. Colorează planșa. Atingi o culoare, apoi desenul.
- `mici-joaca`: Kooli are șapte jocuri pentru tine. Alege un joc. Atingi o poză mare.
- `mici-atelier`: Iepurașul visează o căsuță. Construiește cu piese mari. Tragi piesa cu degetul.
- `mici-cercetas`: Kooli pleacă în pădure, ca un cercetaș. Învață cum să fii în siguranță afară. Privești desenele și atingi răspunsul.
- `mici-experimente`: Labo are un experiment pentru tine. Ghicește ce se va întâmpla. Tragi lucrurile în pahar.
- `mici-codare`: Mașinuța vrea să ajungă acasă. Arată-i drumul cu săgeți. Atingi săgețile și pornești.
- `mici-joaca-puzzle`: Poza s-a rupt în bucăți. Pune bucățile la loc. Tragi bucata la locul ei.
- `mici-joaca-umbra`: O umbră s-a pierdut. Găsește a cui e umbra. Atingi poza.
- `mici-joaca-perechi`: Pozele s-au ascuns sub cartonașe. Găsește perechile. Atingi două cartonașe.
- `mici-joaca-orchestra`: Orchestra are nevoie de tine. Cântă cu instrumentele. Atingi un instrument.
- `mici-joaca-miscare`: Animalele te invită la dans. Mișcă-te ca animalul. Te ridici și te miști.
- `mici-joaca-statui`: Muzica pornește și se oprește. Când tace muzica, îngheți. Dansezi, apoi stai nemișcat.
- `mici-joaca-misiuni`: Kooli caută ceva prin casă. Adu ce cere Kooli. Cauți prin casă, apoi atingi bifa ✓.
