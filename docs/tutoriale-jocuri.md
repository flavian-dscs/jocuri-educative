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
  Butonul 🔊 apare doar dacă toate propozițiile prezentării au fișier; altfel nu apare (nu folosim niciodată vocea dispozitivului).
  Textul rostit: `deSpus(id)` = povestea + scopul + ce înveți (la cei mici: povestea + scopul). Colectare pentru înregistrare:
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
| `scoala-jocuri` | 🎓 Școala jocurilor | Acasă → 🎓 Școala jocurilor (scoala-jocuri.js, domino) | „📜 Cum se joacă?”: lecțiile de domino, 11 pași (rămân). | 🎯📖🧠🕹️ + 2 pași |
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
| `mici-experimente` | 🧪 Experimente | /mici → căsuța ei (mici/app.js) | Labo arată experimentul pe ecran; fișa pentru acasă, cu un adult. | 🎯📖🧠🕹️ |
| `mici-joaca-puzzle` | 🧩 Puzzle-ul care sună | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-umbra` | 🌑 Umbra cui e? | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-perechi` | 🃏 Perechi cu sunet | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-orchestra` | 🥁 Orchestra | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-miscare` | 🐸 Mișcă-te ca… | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-statui` | 🗿 Statuile | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |
| `mici-joaca-misiuni` | 🔍 Misiuni prin casă | /mici → 🎪 Joacă (mici/joaca.js), și pe ▶ drumul zilei | Kooli spune întrebarea cu vocea înregistrată, 👂 o repetă; nicio prezentare a jocului. | 🎯📖🧠🕹️ |

## 🎙️ Propozițiile noi de înregistrat (vocea lui Kooli)

Una pe rând, exact cum le caută aplicația (cheia fișierului vine din text). 154 propoziții, 54 prezentări.
Până sunt înregistrate, prezentările se citesc pe ecran și butonul 🔊 nu apare.

- `academia-cuvintelor`: Bipo a ascuns niște cuvinte și te roagă să le găsești. Răspunde bine la întrebări și descoperi cuvântul ascuns, literă cu literă. Exersezi limba română: litere, silabe și cuvinte.
- `atelierul-logicii`: Un roboțel are nevoie de piese ca să pornească. Rezolvă probleme de logică și construiește robotul întreg. Înveți să vezi modele, să găsești intrusul și să gândești pas cu pas.
- `edu-olympics`: Iepu te-a înscris la Olimpiada isteților. Câștigă medalii la sprint, la săritură și la aruncarea suliței. Exersezi ce ai învățat la școală și înveți să rămâi calm când e grabă.
- `elasticul`: Copiii din curte te-au chemat la elastic. Sari elasticul de la glezne până la gât. Exersezi răspunsurile sigure, fără grabă, la materiile alese.
- `escape-classroom`: Ușa clasei s-a încuiat cu trei lacăte. Aflați codurile și deschideți toate lacătele. Înveți să lucrezi în echipă și să explici de ce crezi că un răspuns e bun.
- `fazan`: Cocoșul Fazan vrea să vadă cine e cel mai atent. Nu aduna literele F, A, Z, A, N. Exersezi cuvintele și materiile alese și înveți să aștepți rândul tău.
- `matematica-aventurilor`: Cifo a desenat o hartă spre o comoară ascunsă. Ajungi primul la comoara. Exersezi socotitul: adunări, scăderi, înmulțiri, pe clasa ta.
- `nu-te-supara-frate`: Pionii tăi vor să ajungă acasă înainte de seară. Adu-ți primul ambii pioni acasă. Numeri pe tablă, exersezi materiile alese și înveți să pierzi frumos.
- `pictorii-isteti`: Penso are o planșă albă și te roagă s-o picteze împreună cu tine. Termină primul tot desenul. Exersezi materiile alese și vezi cum fiecare răspuns bun face ceva frumos.
- `quiz-arena`: În arenă, publicul așteaptă cel mai isteț concurent. Strânge cele mai multe puncte în toate rundele. Exersezi materiile alese și înveți să te gândești înainte să apeși.
- `ratele-si-vanatorii`: Rățușca ta vrea să sară peste mingi, ca la joaca din curte. Ajută rața să sară peste 10 mingi. Exersezi răspunsurile rapide la materiile alese.
- `sarpele`: Șarpele tău e flămând și mănâncă doar fructul cu răspunsul bun. Strânge 10 puncte, adică 10 fructe cu răspunsul corect. Citești întrebarea, alegi răspunsul și îți plănuiești drumul.
- `sotron`: Pe asfalt e desenat un șotron care duce până la Cer. Sari din căsuță în căsuță până la CER. Exersezi materiile alese și numărul căsuțelor, pas cu pas.
- `spanzuratoarea`: Un om de zăpadă vrea să afle cuvântul tainic. Ghicește cuvântul literă cu literă. Exersezi scrierea corectă a cuvintelor din lecții.
- `statuile`: Muzica pornește, iar statuile prind viață. Îngheață în poza răspunsului bun când se oprește muzica. Te miști, asculți atent și exersezi materiile alese.
- `tara-tara`: Două echipe se cheamă la întrecere, ca în curtea școlii. Răspunde corect înaintea celuilalt și câștigă runda pentru echipa ta. Exersezi toate materiile clasei tale, cu viteză și atenție.
- `tari-orase`: Globi a ales o literă și pornește cronometrul. Completează toate categoriile cu litera aleasă și strigă STOP! Înveți nume de țări, orașe, ape, munți, animale și plante.
- `vapoare`: Pe marea celuilalt se ascund patru vapoare. Scufundă primul toate vapoarele celuilalt. Înveți coordonatele (literă și cifră, ca C4) și exersezi materiile alese.
- `x-si-0`: Ca pe ultima pagină a caietului, dar cu întrebări. Fă primul o linie de 3 semne. Gândești strategic și exersezi materiile alese.
- `oras`: Oamenii din oraș au nevoie de ajutor: brutarul, poștașul, doctorul și mulți alții. Lucrezi în meserii, faci misiuni și aduni stele pentru oraș. Te orientezi pe hartă, înveți regulile de circulație și răspunzi la întrebări pe măsura clasei tale.
- `lume`: Ai o insulă doar a ta, care așteaptă să fie construită. Construiește-ți insula cub cu cub și rezolvă provocările de construcție. Înveți forme, simetrie și să plănuiești o construcție. Cuburile noi le câștigi răspunzând la întrebări.
- `mina`: Adânc în mină sunt cuburi rare pentru insula ta. Sapă cuburi noi răspunzând bine la întrebări. Exersezi lecțiile clasei tale.
- `traseu`: Sub platforme e lavă, iar drapelul de la capăt te așteaptă. Ajungi la capătul traseului fără să cazi în lavă. Îți antrenezi atenția și răbdarea. La fiecare răspunzi la o întrebare.
- `traseu-meu`: Prietenii tăi caută un traseu nou și greu. Construiește un traseu și joacă-l cu prietenii. Înveți să proiectezi ceva și să-l verifici până merge.
- `sah`: Poni, căluțul de șah, deschide școala, iar Kooli vine la ore cu tine. Înveți piesele pas cu pas și iei centurile, de la albă la neagră. Înveți să gândești înainte să muți și să vezi ce face celălalt.
- `culori`: Parcul e plin de noroi și de monștri din baloane care vor doar să se joace. Curăță parcul cu stropitoarea și spală toate petele. La Laboratorul lui Labo răspunzi la întrebări și câștigi stropitori noi. În parc îți antrenezi reflexele.
- `cartile`: Kooli, Bipo și Sclipi te așteaptă la masa cu cărți. Joci Război, Macao, Șeptică sau Patru culori și încerci să câștigi partida. Compari, aduni și numeri punctele. Înveți reguli și răbdarea de a aștepta rândul.
- `scoala-jocuri`: Kooli știe jocurile pe care le joacă bunicii și vrea să te învețe și pe tine. Înveți domino, apoi joci cu Kooli și cu familia și iei insigna jocului. Numeri buline, potrivești și gândești ce piesă păstrezi.
- `gradina`: Frunzi are semințe noi și te roagă să ai grijă de ele. Crește plantele lunii până le culegi. Înveți cum cresc plantele și exersezi lecțiile clasei tale.
- `sporturi`: Iepu are nevoie de un arbitru corect la meci. Afli regulile sporturilor și decizi corect ce se întâmplă în meci. Înveți regulile sporturilor și ce înseamnă un joc cinstit.
- `meserii`: Doctorul, pompierul și pilotul au nevoie de un ajutor isteț. Alege o meserie și fă o tură de lucru până la capăt. Afli ce fac oamenii la muncă și exersezi lecțiile în situații adevărate.
- `animale`: Un ou așteaptă căldura ta ca să clocească. Clocește un animăluț și ai grijă de el să crească. Înveți să ai grijă de cineva în fiecare zi. Hrana o câștigi la lecții.
- `magazin`: Clienții intră în magazinul tău și au nevoie de rest. Servește clienții și dă-le restul corect. Înveți banii: lei și bani, adunarea și scăderea.
- `piese`: Inginerii orașului au nevoie de cineva care citește bine un plan. Construiește pas cu pas după plan sau inventează o construcție a ta. Citești un plan, numeri piese și înveți cum se țin lucrurile unele pe altele.
- `atelier`: Planșele albe așteaptă culorile tale. Pictează o planșă și păstreaz-o în „Picturile mele”. Înveți culorile, răbdarea și mâna sigură. Cu „Pictez cu întrebări” exersezi și lecțiile.
- `muzeu`: Kooli te așteaptă la intrarea în muzeu, iar dinozaurii au povești de spus. Vizitează sălile, ascultă povestea exponatelor și răspunde la întrebări. Afli lucruri adevărate despre dinozauri, animale, plante, roci și spațiu.
- `scriem`: Literele mari vor să fie scrise frumos. Urmărește litera cu degetul, apoi apasă „Verifică”. Înveți să scrii literele și cifrele de mână.
- `rapide`: Kooli a pregătit întrebări din lecțiile tale. Răspunde la cât mai multe întrebări bune. Repeți lecțiile clasei tale.
- `kooli-intrebari`: Kooli vrea să se întreacă prietenește cu tine. Răspunde mai bine decât Kooli și treci la nivelul următor. Repeți lecțiile și înveți să câștigi și să pierzi frumos.
- `duel`: Un prieten sau un părinte te provoacă la un duel prietenos. Răspunde corect și repede la mai multe întrebări decât celălalt. Repeți lecțiile din domeniul ales și înveți să joci cinstit.
- `mici-gandesc`: Kooli are ghicitori pentru tine. Atinge poza bună.
- `mici-numaram`: Kooli vrea să numere cu tine. Numără și atinge cifra.
- `mici-animale`: Animalele vor să te salute. Atinge un animal și ascultă-l.
- `mici-povesti`: Kooli îți citește o carte. Ascultă povestea.
- `mici-colorez`: Planșa e albă și așteaptă culori. Colorează planșa.
- `mici-joaca`: Kooli are șapte jocuri pentru tine. Alege un joc.
- `mici-atelier`: Iepurașul visează o căsuță. Construiește cu piese mari.
- `mici-experimente`: Labo are un experiment pentru tine. Ghicește ce se va întâmpla.
- `mici-joaca-puzzle`: Poza s-a rupt în bucăți. Pune bucățile la loc.
- `mici-joaca-umbra`: O umbră s-a pierdut. Găsește a cui e umbra.
- `mici-joaca-perechi`: Pozele s-au ascuns sub cartonașe. Găsește perechile.
- `mici-joaca-orchestra`: Orchestra are nevoie de tine. Cântă cu instrumentele.
- `mici-joaca-miscare`: Animalele te invită la dans. Mișcă-te ca animalul.
- `mici-joaca-statui`: Muzica pornește și se oprește. Când tace muzica, îngheți.
- `mici-joaca-misiuni`: Kooli caută ceva prin casă. Adu ce cere Kooli.
