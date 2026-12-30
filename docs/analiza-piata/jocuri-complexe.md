# 🎮 Jocuri complexe pentru sKOOLplay și motorul nostru de joc

*Cerută de Flavian (30.12.2026): „urmărește jocurile de copii jucate la nivel internațional, pe vârste (3–6 și 6–11 ani);
5–10 jocuri complexe, ceva de construit ca un Minecraft, dar complex; ce avem e prea simplist; un motor de joc al nostru;
părinții să dea ușor platforma pentru învățat, știind că apoi copiii se pot juca”.*

*Nu repetă analizele anterioare din același dosar (`jocuri-3-6.md`, `continut-jocuri-2027.md`, `analiza-v139.md`): acolo
sunt aplicațiile educative comparate și conținutul jocurilor existente. Aici: genurile jucate de copii în afara
aplicațiilor educative, 9 jocuri mari, originale, motorul comun și ordinea de lucru.*

*Sursele: puține pagini s-au putut deschide de aici (rețeaua sesiunii blochează ofcom.org.uk, roymorgan.com); cifrele marcate
[S] vin din rezultatele de căutare (titlu + fragment, sursa la §8), restul e **(din cunoștințe, neverificat)** și trebuie
verificat înainte de a fi folosit într-o prezentare. Numele de jocuri existente apar doar ca reper de gen, niciodată ca
nume sau model de copiat.*

---

## 0. Pe scurt

- **Ce se joacă:** la 6–11 ani domină lumile deschise în care copilul construiește, își face un personaj și se joacă
  cu prietenii (construit, joc de rol în oraș, „obby”, animăluțe, magnat/magazin). În Marea Britanie, construitul și
  creația sunt genul cel mai jucat de copiii de 3–17 ani (54%) [S1]; în Australia joacă Roblox 41% din copiii de 6–7 ani,
  66% la 8–9 ani, 69% la 10–11 ani [S2]. La 3–6 ani: joacă deschisă, fără eșec, casă de păpuși digitală, animăluțe, muzică.
- **De ce prind:** autonomie (fac ce vreau), creație care rămâne (e *a mea*), prieteni, progres vizibil, personajul meu.
- **Ce îi sperie pe părinți:** în primul rând **vorbitul cu străinii** (îngrijorarea nr. 1 la Ofcom, oct. 2026; aproape
  jumătate din copii joacă online cu oameni pe care nu i-au întâlnit) [S3], apoi presiunea de a cumpăra monedă de joc,
  cutiile cu surprize, reclamele și jocul fără sfârșit.
- **Diagnosticul nostru:** avem multe bucăți bune (Lumea Cuburilor 3D cu 60 de provocări și joc în grup, Orașul 3D,
  Traseul cu editor, Piesele de construit, Poienița, Muzeul cu 1.412 exponate, Kooli și 20 de mascote, cu voci și 7 emoții), dar
  **fiecare joc e un motor separat**, fără misiuni, dialog, inventar sau poveste comune, iar învățarea e o întrebare pusă
  *după* acțiune („broccoli cu ciocolată”). De aceea par simple.
- **Propunerea:** **motorul sKOOLplay** (nume de lucru „Scânteia”): lume din cuburi/plăci + entități + misiuni + dialog
  + inventar și rețete + construcții + întrebări + salvare pe server, în browser, pe three.js (deja în aplicație), cu mod
  2D pentru telefoane slabe și pentru cei mici, și **🧪 Laboratorul** în care învățătorii, părinții și copiii își fac
  nivelurile și misiunile cu băncile noastre de întrebări.
- **9 jocuri originale** (§3), toate pe același motor: 3 pentru 3–6 ani, 5 pentru 6–11 ani, 1 de familie.
- **Primele două:** 🏝️ **Ținutul Meșterilor** (6–11, jocul-fanion de construit, crește din Lumea Cuburilor) și
  🏡 **Căsuțele din Poieniță** (3–6, casa de păpuși a personajelor, crește din Poienița, 2D). Motorul MVP + primul joc:
  **4–6 săptămâni**. Înaintea lor (sau odată cu ele): comutatorul părintelui **🎈 Joaca liberă** (§4), care face
  legătura „întâi lecțiile, apoi joaca” și e argumentul de vânzare către părinți.

---

## 1. Ce avem deja (baza pe care construim)

| Ce | Unde | Ce știe deja | Ce îi lipsește ca să fie „complex” |
|---|---|---|---|
| 🏗️ **Lumea Cuburilor** | `public/js/lume.js` (+ `lume-viata.js`, `lume-provocari.js`, `lume-grup.js`, `lume-reguli.mjs`) | insula 3D din cuburi, Construiește/Explorează, texturi pixel-art desenate din cod, zi–noapte, animăluțe, comoara zilei, 60 de provocări pe 6 insule verificate pe server, „Planul meu”, construit în direct cu prietenii aprobați | o singură insulă mică; nicio poveste, niciun personaj care cere ceva; nimic de fabricat; fără biomi; fără circuite/mecanisme |
| 🏙️ **Orașul sKOOLplay** | `oras.js`, `oras-lume.js`, `oras-misiuni.js` | oraș 3D cu cartiere, semafoare, Drumul mare, tren, Strada personajelor, 7 tipuri de misiuni, 20 de piese de puzzle pe cartier, joc în grup | copilul doar conduce; nu schimbă nimic în oraș; misiunile nu au fir |
| 🏃 **Traseul cu obstacole** + **Traseul meu** | `traseu.js`, `familie.js` | parkour 3D din seed, steaguri cu întrebări; **editor din 11 piese**, publicare doar pentru prietenii aprobați, nume din liste | un singur decor (lava), fără poveste, fără teme |
| 🔧 **Piese de construit** | `public/js/piese/` | atelier 3D cu piese cu butoni, planuri pe vârste, fișe de tipărit, fallback fără WebGL | nimic de *făcut* cu construcția după ce e gata |
| 🧱 **Atelierul celor mici** | `public/js/mici/atelier.js` | 2D, fizică blândă deterministă, „Fă ca mine”, galerie | — |
| 🌼 **Poienița** + 📒 **Albumul** | `public/js/mici/poienita.js` | lume care crește după activități, nimic nu se ofilește, emoji + CSS (ușoară) | nimic de explorat, nicio poveste, personajele nu „trăiesc” acolo |
| 💦 **Bătălia Culorilor** | `culori.js`, `culori-joc.js` | 3D, valuri, „șefi”, abilități cu bănuți, joc în grup, fără violență (țintele se spală) | — (nu îl adâncim) |
| 🌱 Grădina, 🥚 Animăluțele, 🏪 Magazinul, 👷 Meseriile (25 × 50 niveluri), 🗺️ Expediția | diverse | jocuri de răsplată legate de lecții, bănuți | separate între ele; nicio lume comună |
| 🏛️ **Muzeul meu** | `muzeu.js` | 1.412 exponate, 211 dinozauri, fapte reale, sunete | se vizitează exponat cu exponat |
| ⚡ **Kooli Fulger** | `benzi-cititor.js`, `public/js/benzi/` | scene descrise ca date (loc, actori, emoție, animație, efect), citite de Kooli | — (baza pentru desene, vezi `docs/desene-animate.md`) |
| 🎭 **Personajele** | `mascote.js`, `emotii.js`, `lectii-animate/comun.mjs` | Kooli (băiat și fată) + 20 de mascote ale materiilor, aproape toate cu voce ElevenLabs și 7 stări animate | nu apar ca personaje *în* jocuri (doar în colț) |
| 👫 **Jocul în grup** | `server/grup.js` (WebSocket `/ws/grup`) | camere doar cu prieteni aprobați de părinți, fără chat (reacții din listă), server care verifică fiecare cub | — (îl refolosim ca atare) |
| 💰 **Economia** | `SARCINI.md` (decizia din 23.12) | o singură monedă (bănuți), cu plafon pe zi pe joc; stelele și cheile = progres, nu se cheltuie; 🎁 Promisiunea părintelui | — (o păstrăm: jocurile noi **nu** aduc monede noi) |
| 📚 **Conținutul** | banca, lecțiile | 212.788 de întrebări pe 3 niveluri, 1.308 lecții animate, formatele noi Ș1 (perechi, ordonare, sortare) | — |

**Mărimea codului 3D azi** (gzip -9): three.js 171 KB (o singură dată, apoi din cache); Lumea Cuburilor ~38 KB, Orașul
~44 KB, Traseul ~9 KB. Fiecare are propriile comenzi, camera, texturi, salvare: ~40% din cod se repetă între ele.

**De ce par „simpliste”** (față de ce joacă acum copiii):
1. **Nu există un scop mare** („ce am de făcut acum? unde merg? de ce?”, exact ce a observat Flavian la Orașul luat după
   Roblox). Lipsește firul: personaje care cer ajutor, o hartă cu locuri încă închise, un „mâine se întâmplă ceva”.
2. **Nu fabrici nimic** din ce găsești: nici rețete, nici unelte, nici mecanisme.
3. **Lumile sunt mici și se termină** într-o seară; nimic nou nu apare singur.
4. **Învățarea e lipită pe deasupra** (o întrebare după cursă), nu e *mecanica* jocului.
5. **Creațiile nu circulă**: doar traseele ajung la prieteni; nicio lume nu poate fi împărțită cu clasa.

---

## 2. Ce se joacă în lume, pe vârste (genuri și mecanici, nu titluri de copiat)

### 2.1 Cifrele găsite

| Cifră | Sursa |
|---|---|
| Construitul și creația: genul cel mai popular la copiii de 3–17 ani, **54%** (Marea Britanie, 2025) | Ofcom, *Growing up Gaming* [S1] |
| Roblox: **41%** din copiii de 6–7 ani, **66%** la 8–9, **69%** la 10–11, **70%** la 12–13 (Australia, apr.–dec. 2025); genul cel mai jucat acolo: aventura | Roy Morgan [S2] |
| Roblox ajunge lunar la **61%** din copiii de 8–14 ani din Marea Britanie | Ofcom [S1] |
| Părinții care se joacă cu copiii: pe Roblox 49%, Minecraft 46%, Fortnite 46% (SUA, 2025) | ESA / WildBrain, prin Kidscreen [S4] |
| **Grija nr. 1 a părinților: copilul vorbește cu străinii**, înaintea bullyingului, a conținutului nepotrivit și a presiunii de a cumpăra; ~**jumătate** din copii joacă online cu oameni pe care nu i-au întâlnit; **sub jumătate** din părinți au reguli despre *cu cine* se joacă copilul (13.10.2026) | Ofcom [S3] |
| ~64% din părinții copiilor de 3–17 ani care joacă online se tem de vorbitul cu străinii prin chat (sursă secundară) | Advanced Television [S3] |
| Aproape jumătate din copiii americani cereau de Crăciun 2025 monedă de joc (Robux, V-Bucks) | Vice / NME [S5] |
| Elveția (MIKE 2021): Minecraft cel mai popular la 6–13 ani, apoi Roblox | Fritz+Fränzi [S6] |

### 2.2 Genurile, pe scurt

| Gen | Vârsta la care prinde | Mecanica de bază | De ce prinde | Ce luăm | Ce evităm |
|---|---|---|---|---|---|
| 🧱 **Construit în lume deschisă** (sandbox) | 6–11 (și 4–6 cu piese mari) | aduni materiale, construiești orice, explorezi; uneori „supraviețuire” | autonomie totală; creația rămâne și se arată | lumea din cuburi, rețetele, mecanismele (circuite simple), biomii | monștrii de noapte, lupta, lumile publice cu străini |
| 🏘️ **Joc de rol în oraș / casă de păpuși** (life-sim) | 4–11 | ai o casă, un personaj, intri în clădiri, joci „de-a…” | identitate, poveste inventată de copil, imitarea adulților | casele personajelor, meseriile, obiecte care fac ceva | magazinele cu obiecte pe bani reali, chatul |
| 🐾 **Animăluțe de îngrijit** | 3–9 | hrănești, speli, culci, joci; animalul crește | grijă, atașament, rutină | grija ca învățare (hrana, igiena, somnul) | animalul care „moare” sau se îmbolnăvește dacă lipsești (vinovăție), ouăle-surpriză pe bani |
| 🔎 **Colecții** (creaturi, abțibilduri) | 5–11 | cauți, găsești, completezi un album | dorința de a completa, surpriza, schimbul | atlasul cu specii *reale*, găsite prin cunoaștere | cutiile cu surprize (loot boxes), „rar 1%”, lupta între creaturi |
| 🏎️ **Curse** | 5–11 | conduci, scurtături, îmbunătățiri | viteză, stăpânire, „încă o tură” | vehiculul construit de copil, fizica, traseele prin țară | clasamentul public; cursa contra străinilor |
| 🤸 **„Obby” / parkour** | 6–11 | sari de pe o platformă pe alta, puncte de control | provocare scurtă, eșec ieftin, editor | avem deja Traseul + editorul | timpul care presează pe cei mici |
| 🍳 **Gătit / restaurant** | 4–10 | comenzi, pași, timp | ordine, rețete, haosul amuzant în doi | rețete reale = ordonare, măsurare, nutriție | cronometrul stresant pentru 4–6 ani |
| 💼 **Magnat / magazin** (tycoon) | 7–11 | câștigi, investești, crești afacerea | numere care cresc, planificare | educația financiară (Banu), bugetul orașului | „apasă de 1.000 de ori”, reclamele care dublează câștigul |
| 🌾 **Fermă / grădină** | 5–11 | plantezi, aștepți, culegi, vinzi | ritm calm, ceva te așteaptă mâine | anotimpurile, plantele reale, ciclul apei | plantele care se usucă dacă lipsești (presiune de serie) |
| 🎵 **Ritm / dans** | 3–11 | apeși în ritm, te miști | muzică, corp, joc în familie | Noti, mișcarea, cântecele noastre | — |
| 🧩 **Aventură cu puzzle-uri** | 6–11 | explorezi, rezolvi, deschizi zone | „aha!”, poveste | lumi închise care se deschid prin ce știi | puzzle-uri care blochează fără ajutor |
| 🎉 **Jocuri de petrecere în cooperare** | 4–11 + părinți | mini-jocuri scurte, 2–4 pe același ecran | râsul împreună, părinții joacă și ei | seara de joc în familie, pe tabletă sau TV | dueluri copil contra copil cu „pierzător” |
| 🧸 **Joacă deschisă pentru cei mici** | 2–6 | cauză–efect, fără reguli, fără puncte | siguranță, curiozitate, nimic de greșit | Poienița, atelierul, casa personajelor | textul, cronometrul, sunetul de greșeală |

### 2.3 De ce rămân copiii (ce trebuie să aibă fiecare joc al nostru)

Motivele de mai jos se potrivesc cu teoria autodeterminării (autonomie, competență, relaționare), folosită des în
cercetarea despre jocuri **(din cunoștințe: Ryan, Rigby & Przybylski, 2006; neverificat aici)**.

| Motor de implicare | Ce înseamnă pentru noi | Cum îl facem *fără* trucuri |
|---|---|---|
| **Autonomie** | aleg ce fac, unde merg, ce construiesc | 3 lucruri de făcut la alegere, niciodată unul impus; lumea deschisă după primele 10 minute |
| **Creație care rămâne** | „e insula mea / casa mea” | salvare pe server, „🖼️ Arată-i lui mama”, sala mea în muzeu |
| **Competență** | simt că devin mai bun | provocări care cresc încet, nivelul potrivit (F1), a doua stea „cu mai puține piese” |
| **Prieteni și familie** | mă joc *cu cineva* | doar prieteni aprobați și familia; joc în doi pe aceeași tabletă |
| **Progres vizibil** | harta se deschide, satul crește | locuri noi deblocate de *ce am învățat* (chei, stele), nu de bani |
| **Identitate** | personajul meu | avatarul din aplicație, uniformele meseriilor, casa lui |
| **Poveste și scop** | știu ce am de făcut și de ce | personajele cer ajutor cu voce; „🧭 Ce fac acum?” mereu la un deget distanță |
| **Noutate** | mâine e ceva nou | anotimpul din calendar, vizitatorul săptămânii, conținut din Laborator |

### 2.4 Ce îi sperie pe părinți și ce răspundem

| Teama | Răspunsul nostru (regulă, nu promisiune) |
|---|---|
| 🗣️ **Străinii și chatul** | nu există lumi publice; doar prieteni aprobați de **ambii** părinți și familia; fără text liber între copii în jocuri, doar reacții din listă (cum e deja în `server/grup.js`) |
| 📺 **Reclamele** | zero reclame, zero mesaje de vânzare către copil; ofertele doar în zona părintelui (regula existentă) |
| 🎁 **Cutiile cu surprize / gacha** | interzise: orice recompensă e cunoscută dinainte („ca să deschizi moara îți trebuie…”) |
| 💸 **Moneda de joc pe bani reali** | bănuții se câștigă doar prin învățat și joc, cu plafon pe zi; nu se cumpără niciodată cu bani |
| ⏳ **Jocul fără sfârșit** | minute stabilite de părinte; opriri naturale („salvăm la apus”); fără „încă un nivel” automat |
| 🔥 **Presiunea de serie** (streak) | nimic nu se strică dacă lipsește o zi; nicio pedeapsă, nicio pierdere |
| 🏆 **Clasamentele** | fără clasamente între copii; doar „recordul tău” și „împreună am ajuns la…” |
| ⚔️ **Violența** | fără arme, fără sânge, fără „inamici” de învins; problemele se rezolvă construind, ajutând, aflând |
| 🎓 **„Pierde vremea”** | jocul *e* exercițiu (§3, „cum se învață”), iar părintele vede în raport ce a exersat |

---

## 3. Nouă jocuri originale pentru sKOOLplay

**Regulile comune ale tuturor celor nouă** (nu le mai repetăm la fiecare):
- Rulează pe motorul sKOOLplay (§5); salvare pe server; merg și offline după prima încărcare.
- Kooli și mascotele apar *în* lume, vorbesc cu vocile lor deja alese și cu cele 7 emoții; orice text se poate asculta.
- La prima intrare: **tutorialul cu scop** cerut de Flavian: Kooli spune în 30–45 s *ce e jocul, ce poți face, ce
  ai de făcut acum, ce înveți și de ce* (un mesaj audio + 3 imagini); butonul „🧭 Ce fac acum?” rămâne mereu în colț.
- Social: singur, cu familia pe același ecran, sau cu prietenii aprobați, până la 4 copii cu gazda (camerele existente, `server/grup.js`; se poate ridica la 20); fără chat.
- Părintele: comutatorul 🎈 Joaca liberă (§4), minutele, ce jocuri sunt permise, cu cine se poate juca, raportul.
- Recompensa: bănuții existenți (plafon pe zi), plus **chei de lume** câștigate prin lecții (progres, nu monedă) care
  deschid locuri, rețete și personaje noi. Nimic nu se cumpără cu bani reali, nimic nu e la întâmplare.
- Interzis: violență, cutii cu surprize, serii cu pedeapsă, clasamente, reclame, vânzare către copil, copierea unui joc anume.

**Efortul:** S = 1–2 săptămâni, M = 3–5 săptămâni, L = 6+ săptămâni (după ce există motorul).

### 3.1 🏡 Căsuțele din Poieniță (3–6 ani)

| | |
|---|---|
| **Pe scurt** | Casa de păpuși vie a personajelor: în Poieniță stau casele lui Kooli, Bufi, Ursi, Frunzi, Trusi, Noti și Labo. Copilul intră în oricare, mută personajele și obiectele, deschide sertare, aprinde lumini, face baie, gătește, culcă. Totul reacționează (cauză–efect). |
| **Bucla de bază** | intru într-o casă → ating obiecte (fiecare face ceva și își spune numele) → un personaj are o mică dorință („Bufi nu-și găsește ochelarii”, „Ursi vrea 3 mere pentru plăcintă”) → o îndeplinesc sau o ignor, oricum e bine. |
| **Progresul pe termen lung** | după activitățile din ▶ Drumul zilei apare o cameră sau o casă nouă (podul cu jucării, iazul, cabinetul lui Trusi), un obiect nou, o haină; anotimpul urmează calendarul; „🎂 ziua unui personaj” o dată pe lună. |
| **Ce învață (fără test)** | vocabular (fiecare obiect își spune numele), numărat până la 5/10 (merele, farfuriile la masă), culori, forme, poziții (sus/jos, în/lângă), rutine și igienă (spălat pe mâini, dinți, somn), emoții (personajul e trist: de ce? ce-l ajută?). Domeniile A, B, D, E din curriculumul pentru educație timpurie. |
| **Social** | joc în doi pe aceeași tabletă cu părintele sau fratele („tu ești Ursi, eu sunt Kooli”); la grădiniță, pe proiector („cine vine la masă?”). |
| **Părintele** | minutele (soarele care coboară, existent), casele deschise, „fără sunet” seara. |
| **Legătura cu lecțiile** | lucrurile noi apar *după* poveste/joc din Drumul zilei (exact ca Poienița azi); nimic nu se cumpără. |
| **Stil** | 2D plat, culori calde, personajele în varianta plată (aceeași din desenele animate, `docs/desene-animate.md`), camere văzute din față, ca o scenă. |
| **De ce revine copilul** | „să văd ce face Bufi azi”; lucruri noi; joaca de rol fără sfârșit, pe care o inventează el. |
| **Efort** | **M** (motorul în mod 2D + 7 case). |
| **Refolosim** | Poienița (lumea care crește, serverul `poienita.js`), atelierul celor mici (fizica blândă), sunetele reale (157), propozițiile deja înregistrate, emoțiile personajelor. |

### 3.2 🐣 Cuibul lui Frunzi (3–7 ani)

| | |
|---|---|
| **Pe scurt** | Un adăpost de pui de animale (ied, iepuraș, rățușcă, arici, mânz, vulpiță) pe care copilul îi îngrijește până cresc și pleacă „acasă” în pădure, la fermă sau în baltă, unde îi poate vizita. |
| **Bucla de bază** | puiul are o nevoie arătată prin imagine (foame, sete, murdar, somn, plictis) → copilul alege ce îi trebuie (ce mănâncă iedul? dar ariciul?) → puiul se bucură, crește puțin → după câteva zile e mare și se mută. |
| **Progresul** | albumul cu animalele crescute; habitatele (pădurea, ferma, balta) se umplu cu animalele lui; vizitatori noi pe anotimp (barza primăvara, ariciul doarme iarna). |
| **Ce învață** | ce mănâncă fiecare animal, unde trăiește, cum se numește puiul (ied, mânz, cățel), anotimpurile, igiena prin analogie („și tu te speli pe mâini după joacă”), empatia. Domeniile B, E (cunoașterea mediului) și CP–I (explorarea mediului). |
| **Fără vinovăție** | dacă nu vii, **Frunzi are grijă** de pui; nu se îmbolnăvesc, nu pleacă, nu plâng. Fără ouă-surpriză: știi ce pui vine. |
| **Social** | prietenii aprobați pot „trimite o gustare” puiului tău (o reacție din listă). |
| **Legătura cu lecțiile** | un pui nou sosește după o lecție terminată; hrana o „culegi” răspunzând la întrebări ușoare *din tema animalelor*. |
| **Stil** | 2D plat, animale rotunde, desenate în stilul personajelor. |
| **Efort** | **S–M**. |
| **Refolosim** | 🥚 Animăluțele (6–10), Muzeul cel mic (sunetele animalelor), Poienița, datele din Muzeu (ce mănâncă, unde trăiește). |

### 3.3 🥧 Cuptorul lui Ursi (4–8 ani)

| | |
|---|---|
| **Pe scurt** | Bucătăria tradițională a lui Ursi (ursulețul cu ie): copilul gătește rețete românești și ale lumii, pas cu pas, pentru personajele care vin în vizită. |
| **Bucla de bază** | un musafir vine cu o dorință (Bipo vrea plăcintă cu mere) → alegi ingredientele din cămară → urmezi pașii (spală, taie, cântărește, amestecă, coace) → servești → musafirul spune ce i-a plăcut. |
| **Progresul** | caietul de rețete se umple; cămara primește ingrediente noi pe anotimpuri; sala de mese crește (mese, ștergare, farfurii pictate cu motive populare). |
| **Ce învață** | ordinea pașilor (formatul *Ordonează*), numărat și măsurat (3 linguri, jumătate de cană, 200 de grame la clasa a II-a), citirea ceasului (cât stă în cuptor), alimentația sănătoasă (educație nutrițională: legume, apă, dulciuri „uneori”), tradiții culinare românești pe regiuni (plăcintă, mămăligă, ciorbă, papanași, zacuscă) fără sărbători religioase, igiena în bucătărie. |
| **Social** | doi pe aceeași tabletă: „tu tai, eu amestec” (cooperare, nu cursă); pentru cei mici fără cronometru, pentru 7–8 ani un „ceas de bucătărie” blând, oprit de părinte. |
| **Legătura cu lecțiile** | rețete noi deblocate de chei din lecțiile de matematică (măsurări) și din cele de nutriție/tradiții. |
| **Extra pentru părinte** | fiecare rețetă are „🍳 fă-o și acasă” (fișă de tipărit, cu ce poate face copilul singur și ce face adultul). |
| **Efort** | **M**. |
| **Refolosim** | Magazinul meu (cumpărăturile cu lei), lecțiile de nutriție și măsurări, Ursi (tradiții), formatele Ș1. |

### 3.4 🏝️ Ținutul Meșterilor (6–11 ani) — jocul-fanion

| | |
|---|---|
| **Pe scurt** | O lume mare din cuburi, cu biomi inspirați din România (Delta, Carpații, câmpia, litoralul, Bucovina cu satele ei), în care copilul e **meșter**: locuitorii (mascotele) au nevoie de un pod, o moară, o școală, un far, o seră. Copilul strânge materiale, află cum funcționează lucrurile, le construiește și le pornește. |
| **Bucla de bază** | un locuitor cere ceva (cu voce) → mergi în lume, aduni materiale (lemn, piatră, lut, lână) → în atelier afli **rețeta** (nu se deblochează cu bani, ci înțelegând: „moara se învârte pentru că apa împinge paletele”: un mini-experiment cu Labo) → construiești după plan sau cum vrei, cu regulile verificate (ca la provocările de azi) → construcția *funcționează* și schimbă lumea (moara face făină, podul deschide insula următoare). |
| **Progresul** | harta Ținutului se deschide insulă cu insulă; satul crește cu fiecare construcție (locuitori noi se mută); **Scânteia lui Kooli**: un fel de „curent” din fulgerul lui Kooli, cu fire, întrerupătoare, porți ȘI/SAU, temporizatoare: copiii de III–IV fac uși automate, lumini, trenulețe (gândire computațională); anotimpurile schimbă lumea (iarna lacul îngheață și se poate traversa). |
| **Ce învață** | matematică (arii, perimetre, simetrie, fracții, scară: „podul are 12 cuburi, jumătate de piatră”), științe (materiale, plutire, apa, energia, plante), geografie (relief, ape, punctele cardinale cu busola, harta), istorie (o cetate dacică, castrul roman, satul medieval, „după fotografii libere, fără mărci”), română (locuitorii vorbesc; cererile se citesc la II–IV, se ascultă la CP–I), logică. |
| **Social** | până la 4 copii (cu gazda), prieteni aprobați, construiesc împreună pe insula gazdei (camera existentă din `lume-grup.js` și `server/grup.js`); proiectele mari (farul) se fac mai ușor împreună; **lumea clasei**: învățătorul deschide o insulă comună în care fiecare elev construiește o casă (doar colegii, fără nume complete). |
| **Părintele** | minute, cu cine se joacă, „lumea mea se vede doar în familie / și la prieteni / și la clasă”. |
| **Legătura cu lecțiile** | cheile de lume (din lecții) deschid insulele și planurile; bănuții (plafon pe zi) cumpără cuburi decorative; rețetele vin din *înțelegere* (mini-experimentul), nu din bani. |
| **Stil** | cuburi cu texturi pixel-art desenate din cod (ca acum), personajele ca figurine 3D simple sau ca imagini (billboard) din mascotele existente; lumină caldă; fără noapte înfricoșătoare (noaptea e cu stele și licurici). |
| **De ce revine copilul** | lumea lui, care crește; prietenii; mecanismele (Scânteia) sunt nelimitate; misiuni noi din Laborator (învățătorul, părintele, alți copii). |
| **Diferența față de jocurile de construit cunoscute** | fără supraviețuire, fără monștri, fără minerit la nesfârșit; scopul e să *ajuți* locuitorii, iar rețetele se câștigă înțelegând; biomii și construcțiile sunt românești. |
| **Efort** | **L** (MVP-ul: o insulă, 5 locuitori, 8 rețete, 3 mecanisme, în 4–6 săptămâni cu motorul; §6). |
| **Refolosim** | toată Lumea Cuburilor (texturi, provocările și `lume-reguli.mjs`, animăluțele, zi–noapte, jocul în grup), Piesele de construit (planurile pas cu pas), Muzeul (fapte pentru rețete), lecțiile animate (mini-experimentele). |

### 3.5 🏛️ Micul Primar din Orașul Isteț (7–11 ani)

| | |
|---|---|
| **Pe scurt** | Copilul primește un cartier gol din Orașul Isteț și îl face să trăiască: case, școală, parc, brutărie, stație de autobuz, piste de biciclete. Locuitorii (mascotele și orășenii) spun ce le trebuie. |
| **Bucla de bază** | cerere de la locuitori („nu avem unde să ne jucăm”) → planifici pe hartă (unde pui parcul? e departe de școală?) → bugetul cu Banu (cât costă, cât rămâne, din ce economisim) → construiești → vezi orașul cum se schimbă (copiii merg în parc, autobuzul oprește) → o nouă cerere. |
| **Progresul** | cartierul crește, apoi al doilea; evenimente de sezon (târgul de toamnă, zilele orașului, 1 Martie); clădiri speciale deblocate de lecții (muzeul, observatorul, biblioteca). |
| **Ce învață** | educație financiară (venituri, cheltuieli, economisire, rest), matematică (adunări mari, înmulțiri, grafice simple la III–IV: „câți locuitori folosesc parcul”), geografie (harta, legenda, punctele cardinale, scara), educație civică (ce face primăria, regulile comunității, vot pe propuneri în familie), educație rutieră cu Semi (trecerile, semafoarele), ecologie cu Frunzi (copaci, reciclare, aer curat). |
| **Fără eșec** | nu există faliment: dacă bugetul nu ajunge, Banu propune soluții (economisim o lună, alegem altă clădire). |
| **Social** | **vecinii**: cartierul unui prieten aprobat se leagă de al tău printr-un drum; se pot vizita; proiecte comune (un pod între cartiere). |
| **Legătura cu lecțiile** | bugetul lunar al cartierului crește cu lecțiile terminate (chei → „fonduri”, ca progres, nu monedă); nicio cumpărare cu bani reali. |
| **Stil** | 3D vedere de sus (izometric), din aceleași clădiri desenate din cod ca Orașul; se poate coborî cu mașina din Orașul existent pe străzile pe care le-ai făcut. |
| **Efort** | **M–L**. |
| **Refolosim** | Orașul (`oras*.js`: clădiri, străzi, semafoare, mașini, tren), Magazinul (banii, restul), Meseriile (clădirile lor), Expediția (harta). |

### 3.6 🧭 Atlasul Exploratorilor (6–11 ani)

| | |
|---|---|
| **Pe scurt** | Cu Globi și Labo, copilul pleacă în expediții prin habitatele României și ale lumii (pădurea de fag, Delta, peștera, munții, savana, oceanul, epoca dinozaurilor) și **observă**: fotografiază animale, plante, roci, fosile reale și le pune în Atlasul lui. |
| **Bucla de bază** | alegi o expediție → explorezi (3D ușor sau 2D cu straturi) → indicii din cunoaștere („bufnița iese noaptea”, „sturionul urcă pe Dunăre primăvara”) → te apropii încet, fără să sperii → fotografia → fișa speciei cu fapte reale, sunet, „cât de mare e lângă tine” → atlasul crește. |
| **Progresul** | atlasul pe habitate și pe clase de animale; expediții noi; „misiunile cercetătorului” (găsește 3 animale care dorm iarna); sala ta în Muzeu, făcută din descoperirile tale. |
| **Ce învață** | științe (habitate, lanțuri trofice blânde: „cine mănâncă ce”, adaptări, ciclul de viață), geografie (unde trăiește, harta, clima), română (fișele se citesc), engleză (numele speciei în engleză, opțional). |
| **Fără noroc** | nicio specie „rară 1%”: fiecare se găsește dacă știi unde, când și cum; colecția e completă prin cunoaștere, nu prin încercări. |
| **Social** | expediție în doi (unul fotografiază, celălalt citește harta); schimb de „fișe” cu prietenii aprobați (o copie, nimeni nu pierde nimic). |
| **Legătura cu lecțiile** | expedițiile noi se deschid cu chei din lecțiile de științe/geografie; fiecare lecție animată despre animale „lasă” un indiciu în atlas. |
| **Efort** | **M** (conținutul există aproape tot). |
| **Refolosim** | Muzeul (1.412 exponate, 211 dinozauri, sunetele, „Cine e mai mare?”), Expediția (hărțile), câmpul „⏳ Când”. |

### 3.7 🏁 Atelierul de bolizi (6–11 ani)

| | |
|---|---|
| **Pe scurt** | Copilul își construiește vehiculul din piese (roți, motor, aripi, pânze, elice) și îl încearcă pe trasee prin România (Transfăgărășanul ca drum de munte, Delta pe apă, câmpia cu vânt), contra propriului timp și cu „fantomele” familiei. |
| **Bucla de bază** | construiești din piese → încerci pe traseu → vezi de ce merge așa (roți mari = urci mai ușor, prea greu = încet, pânza = vântul) → schimbi → mai încerci. |
| **Progresul** | piese noi deblocate de lecții; trasee noi; „insigne de inginer” pentru provocări („urcă dealul cu cel mult 6 piese”). |
| **Ce învață** | științe (forțe, greutate, frecare, aer și apă, energie), măsurări (distanță, timp, viteză simplă la IV), geografie (trasee pe harta României), gândire de inginer (încerc, observ, schimb). |
| **Fără clasament** | „ți-ai bătut recordul”, „ștafeta familiei” (timpii adunați ai familiei contra unei ținte comune), „fantoma” părintelui sau a prietenului ca reper, nu ca listă. |
| **Social** | curse în direct cu prietenii aprobați fără locuri 1–2–3 la final: fiecare vede recordul lui. |
| **Efort** | **M**. |
| **Refolosim** | conducerea și traseele din Oraș, Traseul (fizica), Piesele de construit (atelierul 3D). |

### 3.8 ⏳ Ceasornicăria lui Clepsi: drumul prin timp (7–11 ani)

| | |
|---|---|
| **Pe scurt** | Rotițele ceasului cel mare al orașului s-au împrăștiat prin timp (fir legat de volumul 3 Kooli Fulger). Copilul, cu Clepsi, urcă etajele turnului: fiecare etaj e o epocă (dacii, romanii, Evul Mediu, Unirea, epoca invențiilor), cu parkour, puzzle-uri și personaje care cer ajutor. |
| **Bucla de bază** | intri într-o epocă → parkour și explorare → un puzzle de epocă (ordonează evenimentele, potrivește unealta cu meseria, reconstruiește un obiect din muzeu) → rotița → etajul următor. |
| **Progresul** | turnul se repară etaj cu etaj; linia timpului din camera ta se umple; **editorul** (din Traseul meu, extins) îți dă voie să faci etaje pentru prieteni sau pentru clasă. |
| **Ce învață** | istorie (III–IV: dacii și romanii, formarea poporului român, voievozii, Unirea, figuri și invenții românești), cronologie (înainte/după, secol), română (dialogurile se citesc), cultura vieții de zi cu zi în fiecare epocă. Bătăliile sunt doar povestite blând (regula din Kooli Fulger), nu jucate. |
| **Social** | etajele făcute de prieteni și de învățător (Laborator). |
| **Efort** | **M**. |
| **Refolosim** | Traseul + editorul, Poveștile adevărate (60, istorie), Muzeul (linia timpului), lecțiile de istorie, Kooli Fulger (povestea). |

### 3.9 🎉 Seara jocurilor la Bufi (familia, 4–11 ani + părinții)

| | |
|---|---|
| **Pe scurt** | Joc de petrecere în cooperare, pe tabletă sau pe televizor (prin browser), pentru 2–4 jucători din familie: Bufi e gazda, iar fiecare seară are 5–6 mini-jocuri scurte. |
| **Mini-jocuri (exemple)** | 🎵 *Orchestra lui Noti* (fiecare cântă o parte în ritm), 🍳 *Brutăria în grabă* (unul citește comanda, celălalt o face), 🧩 *Harta ruptă* (fiecare are o bucată), 🗣️ *Ghicește ce mimez* (cuvinte din lecțiile copilului), 🔢 *Turnul numerelor* (construiți împreună un turn cu suma cerută), 🌍 *Țara, țara vrem ostași* în variantă cu întrebări (din Jocurile clasei). |
| **Bucla** | mini-joc → toți câștigă sau încearcă din nou împreună → la final „🌟 steaua familiei” crește pe peretele casei lui Bufi. |
| **Ce învață** | ce a învățat copilul săptămâna asta (întrebările vin din lecțiile lui, iar părintele vede ce e greu), cooperare, ascultare, rândul fiecăruia. |
| **De ce contează pentru vânzare** | părintele *vede* platforma, se joacă și el și înțelege ce învață copilul; jocul în familie e unul dintre puținele motive pentru care un părinte *cere* să se joace. |
| **Efort** | **S–M** (fiecare mini-joc e mic). |
| **Refolosim** | jocurile clasei (`public/games/`, 20), Joacă acasă fără echipe, Magazinul în familie (ture vânzător–client), Duelul părinte–copil. |

### 3.10 Rezumatul celor nouă

| Joc | Vârsta | Gen | Materii principale | Efort | Refolosire |
|---|---|---|---|---|---|
| 🏡 Căsuțele din Poieniță | 3–6 | casă de păpuși, joc de rol | DLC A–E, emoții, rutine | M | mare |
| 🐣 Cuibul lui Frunzi | 3–7 | animăluțe de îngrijit | mediul, animale, empatie | S–M | mare |
| 🥧 Cuptorul lui Ursi | 4–8 | gătit | ordonare, măsurări, nutriție, tradiții | M | medie |
| 🏝️ Ținutul Meșterilor | 6–11 | construit, mecanisme | mate, științe, geografie, istorie, logică | L | foarte mare |
| 🏛️ Micul Primar | 7–11 | oraș, buget | financiară, mate, geografie, civică, rutieră | M–L | mare |
| 🧭 Atlasul Exploratorilor | 6–11 | explorare, colecție reală | științe, geografie | M | foarte mare |
| 🏁 Atelierul de bolizi | 6–11 | construit + curse | științe (forțe), măsurări | M | medie |
| ⏳ Ceasornicăria lui Clepsi | 7–11 | parkour + puzzle prin timp | istorie, cronologie | M | mare |
| 🎉 Seara jocurilor la Bufi | 4–11 + părinți | petrecere în cooperare | ce a învățat copilul | S–M | mare |

### 3.11 Cum se țese învățarea (regula de proiectare)

Învățarea trebuie să fie **mecanica** jocului, nu un examen înainte de joc. Cercetarea despre „integrarea intrinsecă”
arată că un joc în care operația matematică *este* acțiunea motivează mai mult și învață mai bine decât unul cu întrebări
lipite **(din cunoștințe: Habgood & Ainsworth, 2011; neverificat aici)**. Pe scurt, la noi:

| În loc de… | Facem… |
|---|---|
| „Răspunde corect ca să primești cuburi” | podul cere 12 cuburi pe lungime și jumătate din ele de piatră: *calculul e construcția* |
| „Întrebare de geografie după cursă” | traseul *e* pe harta României; busola arată nordul, iar locuitorul spune „mergi spre est” |
| „Test despre animale” | ca să fotografiezi bufnița trebuie să vii noaptea și să știi că doarme ziua |
| „Ordonează propozițiile” | rețeta lui Ursi iese doar dacă pașii sunt în ordine |
| Quiz la final | o întrebare apare **doar** unde are sens în lume (locuitorul te întreabă ceva legat de ce construiești), din banca lecției de azi |

Întrebările clasice din bancă rămân, dar ca „cufere cu ghicitori” opționale și în Laborator (§5.6), unde învățătorul le
leagă de lecția zilei.

---

## 4. 🎈 Joaca liberă: comutatorul părintelui (argumentul de vânzare)

Cererea lui Flavian (rezumat): „și-a făcut temele, lecțiile de azi, jocurile educative; dar să aibă și joaca liberă,
controlată de părinte: cât timp și ce jocuri”.

| Setare (zona părintelui, cu PIN) | Variante | Implicit |
|---|---|---|
| **Joaca liberă** | pornită / oprită | pornită |
| **Când se deschide** | oricând / după planul de azi (lecțiile și Drumul zilei) / după X minute de învățat | după planul de azi |
| **Cât timp** | 10 / 20 / 30 / 45 / 60 minute pe zi; separat de minutele de învățat | 20 min (gratuit: 10) |
| **Ce jocuri** | listă cu bife (fiecare joc mare + jocurile de răsplată existente) | toate potrivite vârstei |
| **Cu cine** | singur / familia / prietenii aprobați | familia + prietenii aprobați |
| **Ore** | nu după ora de culcare (existentă la cei mici) | ca acum |
| **Weekend** | minute în plus sâmbăta și duminica | +10 min |

- **Copilul vede** un singur lucru: „🎈 Joaca liberă se deschide după lecția de azi” (și cât mai are), spus de Kooli cu
  voce. Niciun mesaj de vânzare, nicio comparație cu alți copii.
- **Oprire blândă:** cu 2 minute înainte, Kooli anunță; jocul salvează și se închide la un punct natural („terminăm
  podul și ne odihnim”), niciodată în mijlocul unei construcții.
- **Raportul săptămânii** (existent) primește un rând: „🎈 joacă liberă: 1 h 40 min · ce a construit · ce a exersat în
  joc”.
- **Pe server:** politica (minute, jocuri, ore) e verificată de server la deschiderea fiecărei sesiuni, nu doar pe telefon
  (ca la limita de minute de azi; offline o socotește telefonul, cum face deja `timp-offline.mjs`).
- **Mesajul către părinți (marketing):** „Întâi învață, apoi se joacă, în jocuri făcute de noi, fără reclame și fără
  străini. Dumneavoastră hotărâți cât.”

---

## 5. Motorul sKOOLplay (nume de lucru: „Scânteia”)

### 5.1 Ce trebuie să poată

Un singur motor, în browser, pentru toate cele nouă jocuri: lume din cuburi (3D) sau din plăci (2D), personaje și
animale care se mișcă și vorbesc, misiuni, dialog, inventar și rețete, construcții verificate, întrebări din bancă,
salvare pe server, joc în grup, offline, telefoane slabe, și un **editor** (Laboratorul).

### 5.2 Constrângerile (din cod și din `docs/analiza-performanta.md`)

- JavaScript simplu (module ES), fără build, fără framework, ca restul aplicației.
- three.js e deja în `public/vendor/three/` (691 KB, **171 KB gzip**), încărcat doar de jocurile 3D: îl păstrăm, nu
  adăugăm alt motor 3D. Nu cerem aplicații native.
- Problema principală a aplicației pe internet slab e **cât se descarcă**, nu procesorul: motorul trebuie să fie mic,
  încărcat doar când se deschide un joc, cu texturile desenate din cod (cum face deja Lumea Cuburilor).
- Fără WebGL: jocul trebuie să aibă o variantă (2D sau „fișa”), cum face deja atelierul de piese.
- SQLite pe server (`node:sqlite`), WebSocket existent (`/ws/grup`), coada offline existentă (`outbox.js`).

### 5.3 Modulele

```
public/js/motor/
  nucleu.mjs        bucla (requestAnimationFrame, pas fix 30/60 Hz), timpul, evenimentele, oprirea când nu se mișcă nimic
  intrare.mjs       atingere (joystick stânga, privire dreapta, atingere = acțiune), tastatură, gamepad; butoane mari
  calitate.mjs      nivelul aparatului (măsoară primele 3 s): scăzut / mediu / bun → distanța de vedere, pixeli, umbre
  randare3d.mjs     three.js: camera, lumina, cerul, ceața; atlasul de texturi desenat din cod (din lume.js)
  randare2d.mjs     Canvas 2D pentru aceleași date (plăci, sprite-uri): cei mici și aparatele fără WebGL
  lume.mjs          bucăți (chunk-uri) 16×16×16, ochiuri combinate (greedy meshing), coliziuni AABB, apă, lumină simplă
  entitati.mjs      ECS mic: poziție, model, mișcare, comportament (plimbă-te, urmează, mergi la, stai), interacțiune
  modele.mjs        figurine din cutii (ca animăluțele din lume-viata.js), avatarul copilului, mascotele ca panouri (billboard) cu emoții
  inventar.mjs      obiecte, stive, cufere; rețete (intrări → ieșire + „ce trebuie să știi”)
  constructii.mjs   planuri (formatul din lume-reguli.mjs și piese.mjs), reguli verificabile, „fantoma” pas cu pas
  misiuni.mjs       graf de pași (vorbește, du, adună, construiește, observă, răspunde, ajungi la), condiții, recompense
  dialog.mjs        noduri cu vorbitor, emoție, replică înregistrată (id audio), alegeri din listă; „🧭 Ce fac acum?”
  intrebari.mjs     legătura cu banca (lecția zilei, nivelul potrivit, formatele Ș1) și cu întrebările profesorului
  salvare.mjs       diferențe (delta) → IndexedDB → server; versiuni; reluare după întreruperi
  social.mjs        camera din server/grup.js: starea lumii, reacții din listă, autoritatea serverului pentru construcții
  parinte.mjs       politica de joacă (minute, jocuri, ore, cu cine) primită de la server; oprirea blândă
  sunet.mjs         efecte (sunete.js), muzică, vocea personajelor (fișierele deja generate după text)
  hud.mjs           bara de sus (💰, minutele), „🧭 Ce fac acum?”, inventarul, butoanele mari, citirea cu voce a oricărui text
  laborator/        editorul (§5.6)
```

Jocurile devin **pachete de date + puțin cod propriu**: `public/jocuri-mari/<joc>/joc.json`, `misiuni.json`,
`dialog.json`, `retete.json`, `harta.json`, plus un `joc.mjs` mic pentru ce e special (de exemplu bugetul la Micul Primar).

### 5.4 Formatele de date (exemple)

**Bucata de lume** (server și IndexedDB): 4.096 de cuburi codate pe rânduri (RLE), `Uint8` (256 de tipuri), base64.
O insulă tipică (8×8×4 bucăți, majoritatea goale) are 5–30 KB.

```json
{ "lume": "w_812", "cx": 2, "cy": 0, "cz": -1, "v": 14, "rle": "AQgCAwAA…" }
```

**Misiunea:**
```json
{
  "id": "moara-1", "titlu": "Făina pentru Ursi", "da": "ursi",
  "intro": "d-ursi-moara-01",
  "pasi": [
    { "tip": "vorbeste", "cu": "labo", "dialog": "d-labo-apa-01" },
    { "tip": "observa", "experiment": "roata-cu-palete", "invata": "stiinte-3-energia-apei" },
    { "tip": "aduna", "obiect": "lemn", "cate": 20 },
    { "tip": "construieste", "plan": "moara-mica", "reguli": [{ "tip": "pe-apa" }, { "tip": "inaltime-min", "n": 4 }] },
    { "tip": "porneste", "mecanism": "roata" }
  ],
  "recompensa": { "deschide": ["insula-campia"], "locuitor": "noti", "banuti": 5 },
  "programa": ["3-stiinte-energia", "2-matematica-masurari"]
}
```

**Dialogul** (fiecare replică are un singur vorbitor, ca regula din desenele animate):
```json
{ "id": "d-ursi-moara-01", "noduri": [
  { "cine": "ursi", "emotie": "curios", "text": "Mi s-a terminat făina! Cum facem făină fără moară?", "audio": "auto" },
  { "cine": "kooli", "emotie": "ganditor", "text": "Labo știe cum învârte apa o roată. Hai la el!", "audio": "auto" },
  { "alegeri": [ { "text": "Mergem la Labo!", "spre": "sfarsit" }, { "text": "Mai târziu", "spre": "sfarsit" } ] }
]}
```
`"audio": "auto"` = fișierul se ia din vocile deja generate după text (scriptul existent `scripts/voci-texte.mjs`); o
replică identică nu se plătește de două ori.

**Rețeta:**
```json
{ "id": "faina", "din": { "grau": 3 }, "unealta": "moara", "da": { "faina": 1 }, "afla": "d-labo-moara-explica" }
```

**Pachetul din Laborator** (o misiune sau un nivel făcut de profesor/părinte/copil):
```json
{ "id": "lab_4411", "autor": { "rol": "profesor", "clasa": "c_77" }, "sablon": "traseu-cu-steaguri",
  "joc": "ceasornicaria", "harta": "…rle…", "intrebari": { "lectie": "cl3-istorie-dacii", "n": 6, "nivel": "potrivit" },
  "titlu": ["Cetatea", "dacilor"], "vizibil": "clasa", "stare": "publicat" }
```
(Titlul din liste de cuvinte, nu scris liber, ca la Traseul meu.)

### 5.5 Serverul

| Tabel (SQLite) | Ce ține |
|---|---|
| `lumi` | id, copil, joc, nume (din liste), versiune, vizibilitate (familie / prieteni / clasă), creată, schimbată |
| `lumi_bucati` | lume, cx, cy, cz, versiune, rle (BLOB) — se scriu doar bucățile schimbate |
| `lumi_stare` | inventar, misiuni (pas curent), locuitori, anotimp, chei folosite (JSON mic) |
| `laborator_pachete` | autor (rol), șablon, joc, conținut, vizibilitate, stare (ciornă → verificat → publicat), raportări |
| `joaca_politica` | copil, minute, jocuri permise, când se deschide, cu cine (§4) |
| `joaca_sesiuni` | copil, joc, început, sfârșit (pentru minute și raport) |

- **Recompensele se dau doar pe server**, după regulile comune client–server (modelul `lume-reguli.mjs`): ce se vede pe
  telefon e doar o previzualizare.
- Camerele de grup: `server/grup.js` așa cum e (prieteni aprobați, reacții din listă, server autoritar pentru cuburi).

### 5.6 🧪 Laboratorul (editorul pentru profesori, părinți și copii)

| Rol | Ce poate face | Cine vede |
|---|---|---|
| **Învățătorul** | alege un șablon, desenează harta, leagă întrebările de lecția zilei (din bancă sau ale lui), publică pentru clasă; vede cine l-a terminat (fără clasament) | clasa lui |
| **Părintele** | aceleași șabloane, pentru copiii lui („traseul de ziua lui Matei”) | copiii lui |
| **Copilul** | șabloanele simple, nume din liste, fără text liber; trebuie să-l termine o dată; părintele aprobă publicarea | prietenii aprobați |
| **Noi (echipa)** | pachetele oficiale, cele mai bune pachete ale profesorilor (cu acordul lor) | toți |

**Șabloanele de pornire:** 🏃 Traseu cu steaguri (există), 🏗️ Construiește după plan (există la provocări), 🗝️ Cuferele
cu ghicitori (întrebări din bancă ascunse în lume), 🧭 Vânătoarea de comori cu busola (punctele cardinale), 📜 Misiunea
în 3 pași (vorbește → adună → construiește), 🔀 Povestea cu alegeri (din dialog), ⏳ Etajul din turnul timpului.

Siguranță: fără text liber vizibil altor copii; numele din liste; buton „🚩 raportează” care ajunge la părinte și la noi;
pachetele copiilor se văd doar de prietenii aprobați.

### 5.7 Bugetul de performanță

| Ce | Limita | De ce |
|---|---|---|
| Codul motorului (fără three.js) | ≤ **120 KB gzip** total, încărcat doar la deschiderea unui joc mare | azi Lumea + Orașul + Traseul au ~90 KB împreună, cu cod repetat |
| three.js | 171 KB gzip, o dată, din cache-ul service worker-ului | nu adăugăm altă bibliotecă |
| Un joc (date + sunete de pornire) | ≤ **1,5 MB** la prima deschidere; vocile se descarcă doar la nevoie | 1,6 Mbps ≈ 8 s |
| Primul ecran jucabil | ≤ **5 s** pe 1,6 Mbps / 150 ms cu aplicația deja în cache; ≤ 2 s a doua oară | măsurat ca în analiza de performanță |
| Cadre pe secundă | 30 fps stabil pe nivelul „scăzut” (Android cu 2–3 GB RAM) | |
| Desene pe cadru (draw calls) | ≤ 80 scăzut / ≤ 150 bun | instanțiere, ca în Oraș |
| Triunghiuri vizibile | ≤ 100.000 scăzut / ≤ 300.000 bun | |
| Distanța de vedere | 3 bucăți scăzut / 5 bun | |
| Pixeli | `devicePixelRatio` plafonat la 1 (scăzut) / 1,5 (bun) | ecranele mari ale telefoanelor ieftine |
| Memoria | ≤ 250 MB | browserul închide fila pe telefoanele slabe |
| Salvarea | delta ≤ 50 KB; la 20 s și la ieșire | internet slab |
| Bateria | desenul se oprește când nimic nu se mișcă (ca la atelierul celor mici) | |
| Mișcare redusă | respectăm `prefers-reduced-motion` | |
| Fără WebGL | varianta 2D din `randare2d.mjs` | |

### 5.8 Offline

- Service worker-ul păstrează motorul și pachetul jocului deschis cel puțin o dată.
- Lumea se salvează în IndexedDB și se trimite când revine internetul (coada existentă din `outbox.js`).
- Recompensele (bănuți, chei) se confirmă la server când revine internetul („se trimite…”), ca acum.
- Minutele de joacă: socotite pe telefon offline, cu `timp-offline.mjs`.

---

## 6. Fazele

| Faza | Durata | Ce iese |
|---|---|---|
| **0. Extragerea** | 1 săptămână | `motor/nucleu`, `intrare`, `calitate`, `randare3d` (atlasul de texturi), `salvare`, scoase din `lume.js`, `oras.js`, `traseu.js`; jocurile existente merg la fel (teste de regresie, nimic schimbat pentru copii) |
| **1. MVP motor + Ținutul Meșterilor, insula 1** | 4–6 săptămâni (cu faza 0) | `lume` cu bucăți, `entitati`, `misiuni`, `dialog`, `inventar`, `constructii`, `intrebari`, `parinte`; insula „Câmpia” cu 5 locuitori, 8 rețete, 3 mecanisme ale Scânteii, 10 misiuni, tutorialul cu scop; comutatorul 🎈 Joaca liberă; Laboratorul v0 (învățătorul: Cuferele cu ghicitori pe o insulă) |
| **2. Al doilea joc + modul 2D** | 4–5 săptămâni | `randare2d`; Căsuțele din Poieniță (7 case); Laboratorul pentru părinți; jocul în grup în Ținut |
| **3. Creștere** | câte 3–5 săptămâni pe joc | Micul Primar (din Oraș), Seara jocurilor la Bufi, Atlasul Exploratorilor; insulele 2–4 din Ținut; Laboratorul pentru copii |
| **4. Restul** | după piloți | Cuibul lui Frunzi, Cuptorul lui Ursi, Atelierul de bolizi, Ceasornicăria lui Clepsi; pachetele de sezon; cele mai bune pachete ale profesorilor |

**Ce măsurăm în pilot** (fără date personale în plus): câte zile pe săptămână revine copilul în joacă liberă *și* în
lecții; câți părinți pornesc „după planul de azi”; câte misiuni din Laborator fac învățătorii; câți părinți trec la
Premium după ce văd joaca liberă.

---

## 7. Recomandarea

**Primele două, în ordine:**

1. 🏝️ **Ținutul Meșterilor** (6–11 ani), cu motorul MVP și comutatorul 🎈 Joaca liberă.
   - E genul pe care îl joacă cei mai mulți copii (construit și creație, 54% [S1]) și cel la care părinții se gândesc
     când spun „ceva ca Minecraft”, dar fără străini, fără monștri, fără cumpărături.
   - Crește din ce avem cel mai bine (Lumea Cuburilor: texturi, provocări verificate pe server, joc în grup): riscul
     tehnic e mic, iar motorul se construiește *din* el.
   - Leagă cel mai multe materii (mate, științe, geografie, istorie, logică) și e vitrina pentru școli (lumea clasei) și
     pentru Laborator.
2. 🏡 **Căsuțele din Poieniță** (3–6 ani), în mod 2D.
   - Produsul pentru cei mici (`/mici`) și grădinița pe proiector nu au încă un joc „de revenit”; casa de păpuși a
     personajelor e genul pe care îl caută părinții de preșcolari (joacă deschisă, fără eșec).
   - Aduce personajele la viață în același stil plat ca desenele animate (`docs/desene-animate.md`): se construiesc o
     singură dată și se folosesc în ambele.
   - Ieftin: 2D, emoji și sunetele existente, propozițiile deja înregistrate.

**Apoi:** 🏛️ Micul Primar (refolosește Orașul), 🎉 Seara jocurilor la Bufi (aduce părinții în joc: conversie),
🧭 Atlasul Exploratorilor (conținutul există).

### 7.1 Ce trebuie hotărât de Flavian

1. Numele: „Ținutul Meșterilor”, „Căsuțele din Poieniță”, „Micul Primar”… (le schimbăm ușor; sunt originale, fără mărci).
2. Joaca liberă: implicit „după planul de azi”? câte minute în planul gratuit (propunere 10) și în Premium (propunere 30)?
3. Lumea clasei (învățătorul deschide o insulă comună): da / mai târziu?
4. Laboratorul pentru copii (copilul publică pentru prietenii aprobați): da, cu aprobarea părintelui / doar profesori și părinți?
5. Cheile de lume: le adăugăm ca progres (nu monedă), lângă bănuți, cum sunt deja stelele și cheile din Cufăr?
6. Seria de zile din bara copilului: o lăsăm doar ca informație (fără pierdere) sau o scoatem, ca să respectăm „fără
   presiune de serie” în jocurile mari?

---

**Hotărât de Flavian (30.12.2026):** construim întâi Ținutul Meșterilor, apoi Căsuțele din Poieniță; seria de zile rămâne
în bara de sus; copiii pot publica în Laborator (cu regulile de siguranță de la §5.6).

## 8. Surse

- [S1] Ofcom, *Growing up Gaming* (2025): <https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/research-statistics-and-data/protecting-children/grow-up-gaming-summary/growing-up-gaming-research-summary.pdf>
  și <https://www.ofcom.org.uk/online-safety/protecting-children/growing-up-gaming-research-insights> (cifrele din rezultatele căutării; pagina nu s-a putut deschide de aici)
- [S2] Roy Morgan, *Roblox for young Australians* (dec. 2025): <https://www.roymorgan.com/findings/10136-yas-roblox-for-young-australians-survey-december-2025> (din rezultatele căutării)
- [S3] Ofcom, *Stranger danger tops parents' online gaming worries* (13.10.2026): <https://www.ofcom.org.uk/online-safety/protecting-children/stranger-danger-tops-parents-online-gaming-worries>;
  Advanced Television: <https://www.advanced-television.com/2026/10/13/ofcom-55-of-children-play-online-games-with-strangers/> (din rezultatele căutării)
- [S4] Kidscreen, *Families are bonding over video games* (5.03.2025): <https://kidscreen.com/2025/03/05/report-families-are-bonding-over-video-games>
- [S5] Vice: <https://www.vice.com/en/article/almost-50-of-u-s-kids-are-asking-for-in-game-currency-this-christmas-as-roblox-fortnite-continue-to-dominate/>; NME: <https://www.nme.com/news/gaming-news/game-microtransactions-popular-christmas-fortnite-roblox-3913578> (titluri din rezultatele căutării)
- [S6] Fritz+Fränzi, *The most popular games among children and young people* (MIKE 2021): <https://www.fritzundfraenzi.ch/en/the-most-popular-games-among-children-and-young-people>
- Din cunoștințe, neverificat aici: teoria autodeterminării aplicată la jocuri (Ryan, Rigby & Przybylski, 2006);
  integrarea intrinsecă (Habgood & Ainsworth, 2011); descrierea genurilor și a mecanicilor din §2.2.
- Din cod: `public/js/lume*.js`, `oras*.js`, `traseu.js`, `piese/`, `mici/`, `culori.js`, `muzeu.js`, `benzi-cititor.js`,
  `mascote.js`, `emotii.js`, `server/grup.js`, `server/db.js`, `SARCINI.md`, `docs/analiza-performanta.md`.
