# 📺 Desene animate educative cu personajele sKOOLplay

*Cerută de Flavian (30.12.2026): „niște desene educative, în direcția celor pentru preșcolari care sunt educative; cu
personajele pe care le avem să le dăm o viață și mai mare; plugin-uri sau ceva dezvoltat de noi”.*

*Ce e aici: biblia unui serial original (lumea, personajele, tonul, formatul), 20 de idei de episoade legate de programă,
2 scenarii complete, apoi cum le producem: video generat de un model vs. **teatrul nostru de păpuși din aplicație**,
recomandarea, planul MVP și regulile de continuitate (cine vorbește, cine are gura închisă).*

*Ce scrie „(din cunoștințe, neverificat)” trebuie verificat înainte de a fi folosit în prezentări. Nu copiem personajele,
stilul sau formatul niciunui serial existent; numele serialelor cunoscute nu apar ca reper de stil în prompturi.*

---

## 0. Pe scurt

- **Serialul:** „**Kooli și prietenii din Orașul Isteț**”, în două trepte: 🌼 **„Kooli și Zum”** pentru 3–6 ani
  (episoade de 5 minute) și ⚡ **„Kooli Fulger”** pentru 6–8 ani (7 minute, din benzile desenate existente).
- **Personajele există:** Kooli (în două variante) + 20 de mascote ale materiilor (imagini, 7 emoții animate, voce ElevenLabs aleasă pentru aproape fiecare), plus
  Zum, Bombănel, Umbrel, Ana și Matei din Kooli Fulger. Le dăm o **variantă 2D plată** (forme simple, aceleași culori și
  siluete), folosită și în jocurile celor mici.
- **Producția recomandată:** **teatrul de păpuși din aplicație** (personaje din straturi SVG, guri pentru sincronizarea
  buzelor, scene descrise ca date, redate în browser), nu video generat. Motive: controlul total (codul mișcă **doar gura
  celui care vorbește**: greșeala din reclamă, „vorbește profesorul în loc de Kooli”, devine imposibilă), un episod de
  5 minute are ~1,5 MB în loc de ~30 MB (internet slab), corectarea unei replici costă minute, nu o regenerare, se poate
  face interactiv (pauze, întrebări) și se poate exporta ca MP4 pentru YouTube și reclame.
- **Modelul de imagine (Nano Banana)** rămâne pentru fișele personajelor, fundaluri și afișe; **modelul video** doar
  pentru teasere și reclame scurte.
- **MVP: 4 săptămâni** până la 2 episoade gata, apoi ~1 episod pe săptămână.

---

## 1. Ce avem deja

| Ce | Unde | Folosim pentru |
|---|---|---|
| 22 de personaje (Kooli, Kooli-fată, 20 de mascote ale materiilor), imagini 192/512 px, stil 3D, albastru + galben, numele scris pe corp | `public/img/mascote/`, `public/js/mascote.js` | referința pentru varianta 2D |
| 7 stări animate pe personaj (salut, gânditor, fericit, curios, bravo, trist, doarme), 157 de WebP | `public/img/mascote/emotii/`, `public/js/emotii.js` | lista emoțiilor de bază pentru păpuși |
| Vocea fiecărui personaj (id ElevenLabs) | `public/js/lectii-animate/comun.mjs` (`VOCI_MASCOTE`) | aceleași voci în serial |
| Kooli Fulger: 5 volume × 10 episoade, scene descrise ca date (loc, actori, emoție, animație, efect, text), citite de Kooli | `public/js/benzi/`, `public/js/benzi-cititor.js`, `docs/kooli-fulger.md` | formatul scenelor și povestea treptei 6–8 |
| Zum, Bombănel, Umbrel desenate în SVG din cod | `benzi-cititor.js` (`SVG_PERS`) | deja plate: punctul de plecare pentru stil |
| 1.308 lecții animate (dialog pas cu pas, sincronizat cu vocea) | `public/js/lectie-animata.js` | sincronizarea audio–imagine, pauzele cu întrebări |
| Scriptul de voci (fișierul audio salvat după textul exact: o replică identică nu se plătește de două ori) | `scripts/voci-texte.mjs` | vocile episoadelor |
| Regulile poveștilor (fără răni, nimeni „rău”, tristețea are motiv, ghilimele „…”, fără emoji în text) | `docs/kooli-fulger.md` | regulile serialului |

---

## 2. Ce fac bine cele mai bune seriale pentru preșcolari (principii, nu copii)

| Principiu | De ce | La noi |
|---|---|---|
| **Episoade scurte** (5–7 min) | atenția unui copil de 3–5 ani; se pot lega câte două | 5 min (3–6), 7 min (6–8) |
| **O singură problemă, de mărimea copilului** | un conflict mic, din viața de zi cu zi (o jucărie, o ploaie, un rând la tobogan) | fiecare episod: o problemă, o idee, un lucru învățat |
| **O lume de prieteni și familie** | siguranță, personaje care revin | Orașul Isteț: casele personajelor, Poienița, piața |
| **Ritm lent, cadre lungi** | ritmul foarte rapid scade atenția și autocontrolul imediat după vizionare la 4 ani **(din cunoștințe: Lillard & Peterson, 2011; neverificat)** | cadru mediu 4–6 s, fără tăieturi rapide |
| **Repetiție și replici-semn** | copiii vor să recunoască și să anticipeze | fiecare personaj are o replică-semn; începutul și finalul sunt mereu la fel |
| **Un cântecel-strategie** | o regulă cântată se ține minte și se folosește în viață **(din cunoștințe: cercetări despre serialele cu strategii socio-emoționale; neverificat)** | 8–12 s, aceeași melodie, alt text pe episod |
| **Pauze de participare** | copilul răspunde la ecran, nu doar privește | 1–2 pauze pe episod: „Tu ce culoare alegi?” (în aplicație chiar așteaptă) |
| **Umor blând și pentru părinți** | părinții se uită împreună (co-vizionarea ajută învățarea) | o glumă de situație pe episod, fără ironie la adresa cuiva |
| **Forme simple, culori plate** | se înțeleg ușor, se animă ușor | stilul 2D plat (§3.5) |
| **Emoția numită** | copilul învață cuvintele pentru ce simte | la rezolvare, un personaj spune emoția cu voce tare |
| **Fără răufăcători înfricoșători** | frica reală nu ajută la 3–6 ani | regula din Kooli Fulger: cine face pozne are un motiv și se împacă |

**Ce ne face diferiți (de păstrat):** personajele sunt *obiecte ale învățării* care trăiesc (o clepsidră, o carte, un
cub, un bec, o trusă), Kooli e o flacără care luminează, iar lumea e românească (tradiții, locuri, mâncăruri).

---

## 3. Biblia serialului

### 3.1 Lumea: Orașul Isteț

Un oraș mic și luminos, în care fiecare personaj are casa lui, în culorile lui. Toate locurile revin:

| Loc | Cine stă acolo | Ce se întâmplă |
|---|---|---|
| 🏮 **Căsuța-felinar a lui Kooli**, la marginea Poieniței | Kooli și Zum | începutul și finalul multor episoade |
| 🌼 **Poienița** | toți vin la joacă | locul de joacă, groapa cu nisip, iazul cu rațe |
| 🌳 **Stejarul lui Bufi** | Bufi | Bufi povestește, răspunde la „de ce?” |
| 📚 **Biblioteca** | Bipo | cărți, litere, povești |
| ⏳ **Ceasornicăria** și **Turnul cu ceas** | Clepsi (și Tic-Tac, șoricelul-robot, la 6–8) | timpul, zilele, anotimpurile |
| 🧪 **Laboratorul** | Labo | experimente mici, „de ce plutește?” |
| 🥧 **Casa cu cuptor a lui Ursi** | Ursi | tradiții, mâncare, cântece populare |
| 🌱 **Grădina** | Frunzi | plante, animale, natură |
| 🩹 **Cabinetul** | Trusi | igienă, sănătate, siguranță |
| 🚦 **Trecerea de lângă parc** | Semi | siguranța pe stradă |
| 🐷 **Taraba-pușculiță din piață** | Banu | numărat, bani, economisit |
| 🎵 **Scena din parc** | Noti | muzică, ritm |
| 🎨 **Atelierul** | Penso | culori, desen |
| ☁️ **Cerul de deasupra orașului** | Bombănel | vremea; Bombănel plouă când e trist |

### 3.2 Personajele

**Nucleul (apar în aproape fiecare episod de 3–6 ani):**

| Personaj | Cum arată (din imaginile și codul existent) | Cum e | Replica-semn (propunere) | Vocea existentă |
|---|---|---|---|---|
| **Kooli** | flacără albastră cu vârful ondulat, ochelari rotunzi galbeni, ochi mari, mănuși și ghete albastre cu galben, numele „Kooli” pe burtă; la 6–8, costum de erou: pelerină galbenă cu fulger albastru | curios, bun, puțin stângaci, mereu gata să ajute; când află ceva nou, flacăra lui strălucește mai tare | „Hai să aflăm!” | **doar vocea de băiat** (în serial nu apare varianta de fată „koolif”); hotărât de Flavian (30.12.2026): **vocea Geo** din povești (`flT7eoDJclYSobTEQL4e`, Povestitorul) |
| **Zum** | scânteie mică, galbenă, în formă de fulger, cu ochi mari; cât un sfert din Kooli | prietena lui Kooli; zboară repede, vorbește repede, se sperie ușor, râde mult | „Zbâr-zum!” | Madie cu tonul ridicat (`QGk6UMZazFYyWEsvSHfA`), hotărât 30.12.2026 |
| **Bombănel** | nor gri, rotund, bosumflat; când e trist plouă mărunt, când e supărat bubuie încet | morocănos pentru că se simte singur; de fapt vrea prieteni | „Hmmf!” | Bogdan, melancolic, cu tonul ridicat (`5asM3ZxsegvXfXI5vqKQ`), hotărât 30.12.2026 |
| **Ana** | fetiță desenată simplu (azi e emoji 👧 în benzi): de stabilit părul, haina, culorile | curajoasă, organizată, uneori nerăbdătoare | „Am un plan!” | Amalia (`1D1BR2SGxr72ra3HeuvX`), hotărât 30.12.2026 |
| **Matei** | băiețel desenat simplu (azi emoji 🧒): de stabilit | visător, glumeț, pune multe întrebări | „Dar de ce?” | Mihai Andrei (`tdTvP98xlO1jnpK9k3dS`), hotărât 30.12.2026 |
| **Bufi** | bufniță galbenă, tocă de absolvent albastră, ochelari, diplomă în aripă | bunicul înțelept al orașului, povestitor, calm | „Să ne gândim împreună…” | Vasile Poenaru (bărbat, în vârstă) |
| **Inimi** | inimă galbenă cu contur albastru, obraji roz, brațe și ghete albastre | știe cum se simt toți; ajută cu emoțiile | „Ce simți acum?” | Antonia (femeie) |
| **Trusi** | trusă de prim ajutor albastră, cu cruce galbenă și mâner, ține un sul | grijulie, calmă, ordonată | „Întâi siguranța!” | Maria, calmă (femeie) |
| **Ursi** | urs albastru în ie albă cu broderie albastră | bucătarul și păstrătorul tradițiilor; cântă | „La masă, prieteni!” | Livox Resonance, groasă și caldă (adult; hotărârea lui Flavian, 30.12.2026) |
| **Frunzi** | personaj cu „păr” din frunze albastre și galbene, ghindă în vârf, stropitoare albastră | iubește natura, răbdătoare, vorbește cu plantele | „Încet, să nu speriem florile.” | Ioana (femeie) |

**Personajele care vin în vizită (după tema episodului):**

| Personaj | Cum arată | Materia / rolul | Vocea existentă |
|---|---|---|---|
| **Cifo** | cub albastru cu pătrățele galbene, un „+” galben pe cap | matematica: numără orice | Mike L (bărbat) |
| **Bipo** | carte deschisă, copertă albastră, ochelari, pană galbenă | româna, biblioteca, literele | Corina Ioana (**fată**: hotărârea lui Flavian, 30.12.2026; bibliotecara) |
| **Feni** | vulpiță galbenă cu urechi mari, fular albastru-galben, coadă stufoasă | limbile străine: spune câte un cuvânt în engleză | Mikidutza |
| **Labo** | eprubetă cu lichid galben, capac albastru, ochelari de protecție, halat albastru, lupă | științele, experimente | Robert Mihai (bărbat) |
| **Clepsi** | clepsidră cu nisip auriu, pălărie de explorator cu busolă, sul de pergament în stânga; **băiat** | istoria, timpul | Leon Ciobanu (bărbat) |
| **Globi** | glob pământesc albastru-galben, cască de aviator cu ochelari | geografia, călătoriile | Liviu Mihai (bărbat) |
| **Noti** | notă muzicală albastră cu căști galbene | muzica | Anca (femeie) |
| **Penso** | pensulă cu „păr” galben, beretă albastră, paletă | desenul, culorile | Corina Capuccina (femeie) |
| **Semi** | semafor albastru cu lumini galbene, indicator „STOP” în mână | siguranța pe stradă | Gabriela (femeie) |
| **Banu** | purceluș-pușculiță galben, șapcă albastră, ține o monedă | banii, numărat, economisit | Ciprian Pop (bărbat) |
| **Iepu** | iepuraș galben cu bentiță, trofeu | mișcarea, sportul | Mira, veselă (femeie) |
| **Poni** | căluț-cavaler (calul de la șah) cu coroană, armură albastră, pelerină | șahul, gândirea | Andrei, matur (bărbat) |
| **Scutu** | scut albastru cu lacăt galben, pelerină | siguranța pe internet (la 6–8) | Șerban Popescu (bărbat) |
| **Bali** | balanță albastră cu talere galbene și o steluță | corectitudinea, regulile, „pe rând” | Cristina Amza (femeie) |
| **Sclipi** | bec cu filamentul în formă de semn de întrebare, soclu albastru; se aprinde când are o idee | „Știai că?”: un fapt scurt la final | nu are încă voce în `VOCI_MASCOTE` |
| **Umbrel** (6–8) | umbră jucăușă cu ochi galbeni | trăiește în peșteră, voia și el culori (volumul 2) | de ales |
| **Tic-Tac** (6–8) | șoricel-robot de la ceasornicărie | volumul 3 | de ales |

**Dede și Ailra:** în cod sunt *colegul din lecții* (băiat / fată, doar stări animate), iar în `SARCINI.md` apar ca numele
vocilor de copil („Dede și Ailra sunt vocile lui Kooli, nu personaje separate”). În serial **nu** sunt personaje: copiii
din serial sunt Ana și Matei. Flavian a hotărât (30.12.2026) că ei **nu** primesc vocile Dede și Ailra (sunt vocile lui
Kooli) și nici Mira (vorbește în lecții): Ana are vocea **Amalia**, Matei vocea **Mihai Andrei**. O voce de copil creată
(Voice Design) nu se poate: ElevenLabs refuză vocile de copil.

### 3.3 Tonul

- Cald, blând, cu umor de situație. Nimeni nu e rău; pozna are mereu un motiv și se repară.
- Fără răni, sânge, arme, bătăi, sperieturi mari; fără umilire, fără „prostule”.
- Adulții (părinții Anei și ai lui Matei) apar rar și sunt calmi; personajele-obiect sunt „adulții” orașului.
- Fără produse, mărci, reclame sau îndemnuri de cumpărare; fără sărbători religioase.
- Limba română corectă, propoziții scurte (3–6 ani: 4–8 cuvinte), cuvinte noi spuse de două ori.

### 3.4 Formatul episodului

**🌼 „Kooli și Zum” (3–6 ani, 5:00):**

| Timp | Bucata | Ce se întâmplă |
|---|---|---|
| 0:00–0:12 | **Genericul** | aceeași melodie scurtă; Kooli aprinde felinarele Poieniței, Zum zboară în jurul lui |
| 0:12–0:50 | **Ziua începe** | o situație obișnuită (joacă, masă, plimbare) |
| 0:50–1:30 | **Problema** | ceva nu merge (o emoție, un lucru pierdut, o regulă uitată) |
| 1:30–2:30 | **Prima încercare** | merge strâmb, amuzant |
| 2:30–3:30 | **Ajutorul** | un prieten-mascotă aduce ideea; **pauza de participare** („Tu ce crezi?”) |
| 3:30–4:20 | **Rezolvarea** | emoția e numită; **cântecelul-strategie** (8–12 s) |
| 4:20–4:45 | **Finalul** | toți împreună; o glumă mică |
| 4:45–5:00 | **„Azi am aflat”** | Kooli, spre copil: o propoziție + întrebarea pentru acasă |

**⚡ „Kooli Fulger” (6–8 ani, 7:00):** aceeași structură + un mister care se leagă de la un episod la altul (ca în
benzi), o problemă din programa clasei rezolvată cu copiii, regula puterii („Puterea este doar pentru a ajuta”).

**În aplicație, după episod:** 🧲 cartonașul pentru părinte (3 întrebări la masă, o joacă fără ecran) și, opțional, un
joc scurt legat de episod.

### 3.5 Stilul vizual (pentru toate imaginile și păpușile)

- **2D plat**, forme rotunde, contur albastru-închis gros și egal, umbre plate (o singură nuanță mai închisă), fără
  texturi, fără gradiente pe personaje (gradient doar pe cer).
- **Paleta personajelor:** albastrul regal și galbenul-auriu ale mascotelor + culoarea proprie a fiecăruia (gri pentru
  Bombănel, roz pentru obrajii lui Inimi).
- **Proporțiile** (înălțimea, cu Kooli = 1): Zum 0,25 · Ana, Matei 1,1 · Bufi 1,0 · Ursi 1,3 · Bombănel 1,4 lat × 0,9 ·
  Cifo, Trusi, Bipo 0,9 · Inimi, Frunzi 0,9. Se respectă în fiecare cadru.
- **Numele pe corp** (ca la mascote): îl păstrăm mic, pe burtă/soclu, aceeași poziție mereu; **niciun alt text** în cadru.
- **Camera:** în principal din față și trei-sferturi; mișcări lente (panoramare, apropiere); regula celor 180° (cine e în
  stânga rămâne în stânga într-o scenă).
- **Fără lumini care pâlpâie** (cel mult 3 sclipiri pe secundă, pentru fotosensibilitate); fulgerul lui Kooli e o
  strălucire, nu un blitz.

### 3.6 Cântecelele și replicile care revin

- **Genericul (de compus):** „Se-aprinde-o lumină, e Kooli, e Kooli! / Cu Zum, zbâr-zum, prin Orașul Isteț!”
- **Cântecelul-strategie** (aceeași melodie de 8–12 s, text nou pe episod), de exemplu: „Când sunt supărat, mă opresc,
  respir încet și spun ce simt.”
- **Finalul, mereu:** Kooli: „Azi am aflat că…” · Zum: „Zbâr-zum! Pe mâine!”

---

## 4. Douăzeci de episoade

DLC = domeniile curriculumului pentru educație timpurie (A fizic și sănătate, B socio-emoțional, C atitudini în învățare,
D limbaj, E cognitiv și cunoașterea lumii).

| # | Titlu | Vârsta | Ideea (logline) | Ce învață | Legătura cu programa | Personaje |
|---|---|---|---|---|---|---|
| 1 | **Norul care bombănea** | 3–6 | Bombănel strică joaca pentru că nimeni nu l-a chemat; află cum se numește ce simte. | supărarea, respirația, a cere ce vrei | DLC B; Dezvoltare personală CP | Kooli, Zum, Bombănel, Ana, Matei, Inimi |
| 2 | **Zum și întunericul** | 3–6 | Zum se teme de întuneric în noaptea în care Kooli trebuie să doarmă; găsesc împreună luminițele nopții. | frica, ce ne liniștește, rutina de seară | DLC B, A | Kooli, Zum, Bufi |
| 3 | **Bulele lui Trusi** | 3–6 | Matei vrea la masă fără să se spele; Trusi arată ce ascund mâinile murdare și cât durează spălatul (numărăm până la 20). | spălatul pe mâini, numărat | DLC A, E; Igienă (CP) | Kooli, Matei, Trusi, Cifo |
| 4 | **Dinții lui Bufi** | 3–6 | Bufi și-a pierdut ochelarii și nu vede peria; copiii îi arată cum se spală dinții, sus–jos, două minute. | periajul | DLC A | Kooli, Zum, Bufi, Ana |
| 5 | **Semi și mingea** | 3–6 | Mingea fuge spre stradă; Ana se oprește, își amintește regula lui Semi și cheamă un adult. | oprirea la marginea străzii, a cere ajutor | DLC A; Educație rutieră | Ana, Semi, Kooli, Zum |
| 6 | **Supa e fierbinte** | 3–6 | Kooli vrea să guste supa lui Ursi chiar acum; aflăm ce e fierbinte și cum așteptăm. | siguranța în bucătărie, răbdarea | DLC A, B | Kooli, Ursi, Zum |
| 7 | **Cine a luat toamna?** | 3–6 | Frunzele lui Frunzi și-au schimbat culoarea și Zum crede că s-au stricat; plimbare prin anotimpuri. | anotimpurile, culorile | DLC E; Explorarea mediului CP | Frunzi, Zum, Kooli, Clepsi |
| 8 | **Albina care s-a rătăcit** | 3–6 | O albină obosită ajunge în casa lui Kooli; o ajută să ajungă la flori (cu apă cu zahăr, nu cu mâna). | rolul albinelor, grija față de natură | DLC E | Kooli, Zum, Frunzi, Labo |
| 9 | **Cinci mere pentru plăcintă** | 3–6 | Ursi are nevoie de 5 mere; Cifo și copiii le numără, dar Bombănel mai ia unul. | numărat până la 5, unu în minus | DLC E (matematică) | Ursi, Cifo, Ana, Matei, Bombănel |
| 10 | **Mai mare, mai mic** | 3–6 | Ana și Matei se ceartă cine are castelul mai mare; Cifo le arată că depinde ce măsurăm. | comparare, înălțime, lățime | DLC E | Ana, Matei, Cifo, Kooli |
| 11 | **Litera lui Matei** | 3–6 | Matei vrea să-și scrie numele pe desen; Bipo îl ajută să găsească sunetul de început, „M”. | primul sunet, numele propriu | DLC D; Comunicare CP | Matei, Bipo, Kooli, Zum |
| 12 | **Al cui e rândul?** | 3–6 | La leagăn se face coadă; Bali aduce o clepsidră a rândului (Clepsi o împrumută). | așteptarea rândului, corectitudinea | DLC B | Bali, Clepsi, Ana, Matei, Zum |
| 13 | **Prietenul cel nou** | 3–6 | Un pui de arici nou în Poieniță stă singur; Zum îl invită la joacă. | includerea celor noi, curajul de a saluta | DLC B | Zum, Kooli, Frunzi, ariciul |
| 14 | **Iartă-mă, Matei** | 3–6 | Kooli strică turnul lui Matei din neatenție; învață să-și ceară iertare și să repare. | scuza, repararea greșelii | DLC B | Kooli, Matei, Inimi |
| 15 | **Mărțișorul pierdut** | 6–8 | Ana a făcut 5 mărțișoare, dar în piață are doar 4; refac drumul în ordine și află de ce poartă oamenii mărțișor. | ordinea întâmplărilor, scăderea, tradiția de 1 Martie, sinceritatea | Română și Matematică CP–I; Tradiții | Ana, Matei, Kooli, Zum, Banu, Ursi, Bufi |
| 16 | **Hora din piață** | 6–8 | Orașul se pregătește de Ziua Unirii; Ursi și Noti îi învață pe toți pașii horei, iar Bombănel nu știe să danseze. | hora, ritmul, a fi împreună | Muzică și mișcare, Istorie (simplu) | Ursi, Noti, Bombănel, Kooli, copiii |
| 17 | **Ia lui Ursi** | 6–8 | Ursi pregătește ia pentru vară; Penso descoperă că modelele de pe ie sunt forme care se repetă. | modelele (pattern), simetria, meșteșugurile | Arte, Matematică (forme) | Ursi, Penso, Ana, Kooli |
| 18 | **Pușculița lui Banu** | 6–8 | Matei vrea o minge acum; Banu îl ajută să pună deoparte câte o monedă și să numere săptămânile. | economisirea, zilele săptămânii | Educație financiară, Matematică | Banu, Matei, Clepsi, Kooli |
| 19 | **Parola secretă** | 6–8 | Cineva necunoscut îi cere lui Matei, într-un joc, parola tabletei; Scutu și Kooli explică ce nu dăm nimănui și cui spunem. | siguranța pe internet, a spune unui adult | Educație digitală; Siguranță | Scutu, Kooli, Matei, Ana |
| 20 | **Apa care călătorește** | 6–8 | Bombănel nu înțelege de unde are mereu apă de plouat; Labo și Kooli urmăresc o picătură din iaz până în nor și înapoi. | circuitul apei | Științe / Explorarea mediului I–II | Labo, Bombănel, Kooli, Zum |

---

## 5. Scenariul 1 (3–6 ani): „Norul care bombănea”

**Durata:** 5:00 · **Ideea:** când ești supărat, te oprești, respiri încet, spui ce simți și ce îți trebuie.
**Personaje:** Kooli, Zum, Bombănel, Ana, Matei, Inimi. **Loc:** Poienița, groapa cu nisip, dimineață însorită.

**Regula de citire a scenariului:** la fiecare replică, **VORBEȘTE** = singurul personaj care are gura în mișcare;
toți ceilalți au **gura închisă** (zâmbet sau expresia scrisă) și se uită la cel care vorbește, dacă nu scrie altfel.

**Cadrul 1 · 0:00–0:12 · Genericul**
- Loc: Poienița, zori; cer degradeu portocaliu → albastru. Plan larg.
- Acțiune: Kooli (centru-stânga) atinge pe rând trei felinare mici; fiecare se aprinde galben. Zum (mică, galbenă)
  zboară în cerc în jurul lui și lasă o dâră de sclipici. Titlul nu apare în imagine (se pune în aplicație).
- VORBEȘTE: nimeni. Melodia genericului (cântată de cor, nu de un personaj vizibil): „Se-aprinde-o lumină…”.
- Gura: Kooli și Zum **închise**, zâmbesc.

**Cadrul 2 · 0:12–0:22 · Groapa cu nisip**
- Plan mediu. Ana (stânga) și Matei (dreapta) construiesc un castel de nisip cu găletușe. Kooli intră din stânga și se
  oprește lângă Ana. Zum plutește deasupra castelului.
- VORBEȘTE: **Ana**: „Mai punem un turn! Unul înalt!”
- Ceilalți: Matei **gura închisă**, dă din cap „da”; Kooli **gura închisă**, zâmbet; Zum **gura închisă**.

**Cadrul 3 · 0:22–0:30**
- Matei pune turnul; castelul are acum trei turnuri.
- VORBEȘTE: **Matei**: „Gata! E cel mai frumos castel!”
- Ceilalți: Ana, Kooli, Zum **gura închisă**; Zum face o tumbă în aer de bucurie.

**Cadrul 4 · 0:30–0:40 · Bombănel sus**
- Plan larg spre cer. Bombănel (nor gri, rotund) plutește deasupra Poieniței, cu brațele încrucișate, sprâncenele jos.
  Se uită la copii.
- VORBEȘTE: **Bombănel** (încet, pentru el): „Hmmf. Castel… Nimeni nu m-a chemat.”
- Ceilalți: nu sunt în cadru.

**Cadrul 5 · 0:40–0:50**
- Apropiere pe Bombănel: obrajii i se umflă, devine puțin mai închis la culoare. Se aude un bubuit mic, ca un stomac
  care chiorăie (nu un tunet adevărat).
- VORBEȘTE: nimeni. SFX: „brrrum” încet.
- Gura Bombănel: **închisă**, buzele strânse.

**Cadrul 6 · 0:50–1:02 · Ploaia**
- Plan mediu jos. Din Bombănel cad picături mari, doar deasupra castelului. Turnurile se înmoaie și se lasă într-o parte.
  Ana și Matei ridică mâinile peste cap.
- VORBEȘTE: **Ana**: „Ooo! Castelul nostru!”
- Ceilalți: Matei **gura închisă**, ochii mari; Kooli **gura închisă**, mirat; Zum se ascunde după Kooli, **gura închisă**.

**Cadrul 7 · 1:02–1:10**
- Matei se uită în sus, trist (umerii căzuți, starea „trist”).
- VORBEȘTE: **Matei**: „De ce plouă doar pe noi?”
- Ceilalți: **gura închisă**; Ana își șterge nasul cu mâneca.

**Cadrul 8 · 1:10–1:20 · Kooli se gândește**
- Apropiere pe Kooli: mâna la bărbie (starea „gânditor”), flacăra se leagănă încet.
- VORBEȘTE: **Kooli**: „Hmm… Ploaia asta pare supărată. Hai să aflăm!”
- Ceilalți: în afara cadrului.

**Cadrul 9 · 1:20–1:32 · Zboară la Bombănel**
- Plan larg. Zum zboară repede în sus, Kooli sare și plutește (la 3–6 ani Kooli poate pluti ușor, ca o flacără care se
  ridică). Ajung lângă Bombănel, la stânga lui.
- VORBEȘTE: **Zum** (rapid): „Zbâr-zum! Bombănel, de ce ne-ai stricat castelul?”
- Ceilalți: Kooli **gura închisă**; Bombănel **gura închisă**, se întoarce cu spatele.

**Cadrul 10 · 1:32–1:42**
- Bombănel cu spatele, se uită peste umăr.
- VORBEȘTE: **Bombănel**: „Nu știu! Sunt… sunt… hmmf!”
- Ceilalți: Kooli și Zum **gura închisă**, se privesc nedumeriți.

**Cadrul 11 · 1:42–1:52 · Prima încercare (gluma)**
- Kooli încearcă să-l înveselească: face o tumbă în aer și se oprește cu capul în jos. Bombănel nu râde.
- VORBEȘTE: **Kooli** (cu capul în jos): „Uite! O flacără invers! Nu e amuzant?”
- Ceilalți: Bombănel **gura închisă**, sprâncenele și mai jos; Zum **gura închisă**, își acoperă ochii cu mâinile.

**Cadrul 12 · 1:52–2:02**
- Bombănel se umflă, plouă mai tare puțin.
- VORBEȘTE: **Bombănel**: „Nu e amuzant deloc!”
- Ceilalți: Kooli se întoarce cu capul în sus, **gura închisă**, jenat; Zum **gura închisă**.

**Cadrul 13 · 2:02–2:14 · Vine Inimi**
- Plan mediu. Inimi (inimă galbenă cu contur albastru) urcă pe o scară de curcubeu mic și se oprește în dreapta lui
  Bombănel. Zâmbește blând.
- VORBEȘTE: **Inimi**: „Bună, Bombănel. Uneori nu știm cum se numește ce simțim. Te ajut?”
- Ceilalți: Bombănel **gura închisă**, se întoarce încet cu fața; Kooli și Zum **gura închisă**.

**Cadrul 14 · 2:14–2:30 · Fețele emoțiilor**
- Inimi ridică trei cartonașe rotunde, pe rând: o față veselă (galbenă), o față tristă (albastră), o față supărată (roșie).
  Fiecare cartonaș stă 4 secunde.
- VORBEȘTE: **Inimi**: „Vesel… trist… supărat. Tu cum te simți?”
- Ceilalți: **gura închisă**; Bombănel se uită de la un cartonaș la altul.

**Cadrul 15 · 2:30–2:40 · Pauza de participare**
- Plan pe cele trei cartonașe, centrate. Kooli intră în cadru din stânga și se uită **spre copil (cameră)**.
- VORBEȘTE: **Kooli**: „Tu ce crezi? Cum se simte Bombănel?”
- Apoi **3 secunde de liniște** (în aplicație: pauza așteaptă o atingere pe un cartonaș sau trece singură după 5 s).
- Ceilalți: **gura închisă**.

**Cadrul 16 · 2:40–2:50**
- Bombănel arată cu degetul cartonașul roșu.
- VORBEȘTE: **Bombănel**: „Supărat. Asta sunt. Supărat!”
- Ceilalți: Inimi **gura închisă**, dă din cap; Kooli și Zum **gura închisă**.

**Cadrul 17 · 2:50–3:02**
- Inimi se apropie, cu palma deschisă (starea „curios”).
- VORBEȘTE: **Inimi**: „Și de ce ești supărat?”
- Ceilalți: **gura închisă**.

**Cadrul 18 · 3:02–3:14 · Motivul**
- Apropiere pe Bombănel; o lacrimă-picătură mică îi cade din ochi; nu mai e încruntat, ci trist.
- VORBEȘTE: **Bombănel**: „Toți se joacă jos. Eu sunt sus, singur. Nimeni nu m-a chemat.”
- Ceilalți: în afara cadrului.

**Cadrul 19 · 3:14–3:30 · Respirăm**
- Plan mediu: Inimi, Bombănel, Kooli, Zum în rând. Inimi arată: inspiră (ține o floare imaginară la nas), expiră (suflă
  încet ca într-o lumânare).
- VORBEȘTE: **Inimi**: „Când suntem supărați, respirăm încet. Mirosim floarea… și suflăm în lumânare.”
- Ceilalți: **gura închisă**; Bombănel și Zum imită: ridică umerii la inspir, îi lasă la expir.

**Cadrul 20 · 3:30–3:38 · Gluma**
- Zum suflă spre Kooli; flacăra lui Kooli se apleacă într-o parte, ca o lumânare în vânt.
- VORBEȘTE: **Kooli** (râzând): „Ehei! Nu în mine, Zum! Eu sunt o flacără adevărată!”
- Ceilalți: Zum **gura închisă**, își acoperă gura cu mâinile (chicotește fără sunet de vorbire); Bombănel **gura
  închisă**, primul zâmbet mic; Inimi **gura închisă**, zâmbește.

**Cadrul 21 · 3:38–3:50 · Cântecelul-strategie**
- Toți patru se leagănă în ritm. **Cântă doar Inimi** (un singur vorbitor), ceilalți se leagănă cu **gura închisă**.
- VORBEȘTE (cântă): **Inimi**: „Când sunt supărat, mă opresc, / respir încet și spun ce simt!”

**Cadrul 22 · 3:50–4:02 · Bombănel spune ce îi trebuie**
- Bombănel e mai deschis la culoare, aproape alb. Se uită în jos, la copii.
- VORBEȘTE: **Bombănel**: „Ana! Matei! Iertați-mă pentru castel. Pot să mă joc și eu?”
- Ceilalți: Kooli, Zum, Inimi **gura închisă**, zâmbesc.

**Cadrul 23 · 4:02–4:12 · Răspunsul copiilor**
- Plan jos: Ana și Matei se uită în sus, își fac mâinile pâlnie la gură.
- VORBEȘTE: **Ana**: „Da! Și știi ce? Nisipul ud e mai bun de construit!”
- Ceilalți: Matei **gura închisă**, sare de bucurie.

**Cadrul 24 · 4:12–4:24 · Ploaia bună**
- Bombănel coboară puțin și lasă o ploaie măruntă, liniștită, peste nisip. Copiii modelează un castel nou, mai mare.
  Kooli și Zum ajută. Apare un curcubeu mic deasupra.
- VORBEȘTE: nimeni. Muzică veselă, SFX picături ușoare.
- Gurile: **toate închise**, toți zâmbesc.

**Cadrul 25 · 4:24–4:34**
- Castelul nou are un nor mic de nisip pe vârf (făcut pentru Bombănel).
- VORBEȘTE: **Matei**: „Uite, Bombănel! Turnul ăsta e al tău!”
- Ceilalți: Bombănel **gura închisă**, ochii strălucesc, obrajii roz; ceilalți **gura închisă**.

**Cadrul 26 · 4:34–4:45**
- Apropiere pe Bombănel, foarte fericit.
- VORBEȘTE: **Bombănel**: „Hmmf… adică… mulțumesc!”
- Ceilalți: în afara cadrului (se aud râsete scurte, fără personaj vizibil care vorbește).

**Cadrul 27 · 4:45–5:00 · „Azi am aflat”**
- Plan mediu: Kooli în față, centrat, se uită **spre cameră**; Zum pe umărul lui.
- VORBEȘTE: **Kooli**: „Azi am aflat că, atunci când ești supărat, respiri încet și spui ce simți. Tu ce faci când ești
  supărat?”
- Apoi VORBEȘTE: **Zum**: „Zbâr-zum! Pe mâine!” (Kooli are acum **gura închisă**.)
- Final: felinarele clipesc o dată, imaginea se estompează.

**Cartonașul pentru părinte (în aplicație):** 1) „Cum arată fața ta când ești supărat?” 2) „Ce te ajută să te liniștești?”
3) Jucați acasă „floarea și lumânarea”, de 3 ori.

---

## 6. Scenariul 2 (6–8 ani): „Mărțișorul pierdut”

**Durata:** 5:10 · **Ideea:** refacem întâmplările în ordine ca să găsim ce am pierdut; mărțișorul e un semn al
primăverii pe care îl dăruim oamenilor dragi; spunem adevărul, chiar când ne e greu.
**Personaje:** Ana, Matei, Kooli, Zum, Banu, Ursi, Bufi. **Locuri:** casa Anei, biblioteca, casa lui Ursi, parcul, piața.
**Timp:** 1 Martie, dimineață, zăpadă care se topește, primii ghiocei.

*Notă de conținut: mărțișorul e o tradiție de primăvară, nu o sărbătoare religioasă; practicile legate de 1 Martie sunt în
patrimoniul cultural imaterial UNESCO din 2017 **(din cunoștințe, neverificat)**.*

**Cadrul 1 · 0:00–0:12 · Genericul** (ca la episodul 1). Gurile **închise**.

**Cadrul 2 · 0:12–0:26 · Masa Anei**
- Interior, masa din bucătăria Anei. Ana (centru) leagă un șnur alb-roșu de un ghiocel de hârtie. Pe masă, în rând,
  4 mărțișoare gata; Kooli (dreapta) ține ghemul de șnur.
- VORBEȘTE: **Ana**: „Încă unul și sunt cinci! Pentru mama, bunica, Bufi, Ursi și Zum.”
- Ceilalți: Kooli **gura închisă**, zâmbet.

**Cadrul 3 · 0:26–0:36**
- Ana pune al cincilea mărțișor în rând. Pe ecran, deasupra fiecăruia, apare un punct galben care se aprinde pe rând
  (1, 2, 3, 4, 5), fără cifre scrise. Se aude o notă la fiecare punct.
- VORBEȘTE: **Kooli** (numără): „Unu, doi, trei, patru, cinci!”
- Ceilalți: Ana **gura închisă**, numără pe degete.

**Cadrul 4 · 0:36–0:46**
- Ana pune mărțișoarele într-un buzunar mare al hainei, se ridică.
- VORBEȘTE: **Ana**: „Hai! Întâi mergem la bibliotecă, la Bufi.”
- Ceilalți: Kooli **gura închisă**, sare de pe scaun.

**Cadrul 5 · 0:46–0:58 · Biblioteca (primul loc)**
- Biblioteca: rafturi albastre, ferestre mari. Bufi stă pe o scară cu o carte. Ana îi prinde un mărțișor de aripă.
- VORBEȘTE: **Bufi**: „Mulțumesc, Ana! Un mărțișor înseamnă că vine primăvara.”
- Ceilalți: Ana și Kooli **gura închisă**, zâmbesc.

**Cadrul 6 · 0:58–1:10 · Casa lui Ursi (al doilea loc)**
- Casa cu cuptor, miros de plăcintă (aburi). Ursi, în ie, ține o tavă. Ana îi dă un mărțișor; Ursi și-l prinde de ie.
- VORBEȘTE: **Ursi**: „Frumos! Îl port lângă inimă, ca să-mi aducă o primăvară bună.”
- Ceilalți: Ana, Kooli **gura închisă**; Kooli adulmecă plăcinta.

**Cadrul 7 · 1:10–1:22 · Parcul (al treilea loc)**
- Parcul: zăpadă topită pe margini, o bancă, un ghiocel mic lângă bancă. Matei se dă pe tobogan. Zum zboară în jurul lui.
  Ana se apleacă să-și lege șiretul **lângă bancă**; din buzunar alunecă ceva mic, alb-roșu (copilul vede, personajele
  nu). Ana nu observă.
- VORBEȘTE: **Matei**: „Ana! Vino să ne dăm!”
- Ceilalți: Ana **gura închisă**, face cu mâna; Zum **gura închisă**; Kooli **gura închisă**.

**Cadrul 8 · 1:22–1:34 · Piața (al patrulea loc)**
- Piața: tarabe colorate, taraba-pușculiță a lui Banu cu mărțișoare. Ana scoate mărțișoarele din buzunar și le pune pe
  tejghea, în rând.
- VORBEȘTE: **Banu**: „Bună dimineața! Câte mărțișoare ai făcut?”
- Ceilalți: Ana **gura închisă**, numără din ochi; Kooli, Matei, Zum **gura închisă**.

**Cadrul 9 · 1:34–1:46 · Problema**
- Apropiere pe tejghea: **2** mărțișoare (2 au fost dăruite deja, la Bufi și la Ursi). Ana se încruntă.
- VORBEȘTE: **Ana**: „Am făcut cinci. Am dat două. Trebuia să mai am trei. Am doar două! Lipsește unul!”
- Ceilalți: **gura închisă**; Banu ridică sprâncenele; Kooli se apleacă spre tejghea.

**Cadrul 10 · 1:46–1:56**
- Kooli, cu mâna la bărbie (gânditor).
- VORBEȘTE: **Kooli**: „Cinci minus două fac trei. Dar avem două. Hai să aflăm unde l-ai pierdut!”
- Ceilalți: **gura închisă**.

**Cadrul 11 · 1:56–2:10 · Banu are o idee**
- Banu ține o monedă și o rostogolește pe tejghea.
- VORBEȘTE: **Banu**: „Când pierd o monedă, refac drumul în ordine. Unde ai fost întâi?”
- Ceilalți: Ana, Kooli, Matei, Zum **gura închisă**.

**Cadrul 12 · 2:10–2:26 · Pauza de participare: ordinea**
- Pe ecran apar trei imagini mici, amestecate: piața, biblioteca, parcul, casa lui Ursi (patru imagini). Kooli se uită
  **spre cameră**.
- VORBEȘTE: **Kooli**: „Ne ajuți? Unde a fost Ana întâi? Apoi? Apoi?”
- Pauză 4 secunde (în aplicație: copilul le așază în ordine; altfel se ordonează singure, cu un „clic” la fiecare).
- Imaginile se așază: biblioteca → casa lui Ursi → parcul → piața.
- Ceilalți: **gura închisă**.

**Cadrul 13 · 2:26–2:36**
- Ana, luminată de idee (starea „fericit”).
- VORBEȘTE: **Ana**: „Biblioteca, Ursi, parcul, piața! În parc mi-am legat șiretul!”
- Ceilalți: **gura închisă**.

**Cadrul 14 · 2:36–2:46 · Alergăm în parc**
- Toți aleargă (Zum zboară) spre parc. Plan larg, din lateral, de la stânga la dreapta.
- VORBEȘTE: nimeni. Muzică de căutare, ușor amuzantă.

**Cadrul 15 · 2:46–3:00 · Căutarea, cu cuvinte de poziție**
- Lângă bancă. Matei se uită **sub** bancă, Kooli **pe** bancă, Ana **lângă** ghiocel.
- VORBEȘTE: **Matei** (cu capul sub bancă): „Sub bancă nu e. E doar o mănușă.”
- Ceilalți: Kooli și Ana **gura închisă**, caută.

**Cadrul 16 · 3:00–3:08**
- VORBEȘTE: **Kooli**: „Pe bancă nici atât. Doar zăpadă!”
- Ceilalți: **gura închisă**.

**Cadrul 17 · 3:08–3:20 · Zum**
- Zum stă puțin mai departe, cu spatele, pe o creangă; în jurul gâtului are ceva alb-roșu, ca un fular. Ana o observă.
- VORBEȘTE: **Ana**: „Zum? Ce ai la gât?”
- Ceilalți: Zum **gura închisă**, se întoarce încet, cu ochii mari (starea „speriat”); Kooli, Matei **gura închisă**.

**Cadrul 18 · 3:20–3:34 · Adevărul**
- Apropiere pe Zum, care își strânge mâinile.
- VORBEȘTE: **Zum**: „L-am găsit lângă bancă… Era atât de frumos… Am crezut că e al nimănui. Dar știam că e al tău.
  Iartă-mă, Ana.”
- Ceilalți: în afara cadrului.

**Cadrul 19 · 3:34–3:46**
- Plan pe Ana și Zum. Ana zâmbește, se apleacă spre Zum.
- VORBEȘTE: **Ana**: „Mulțumesc că mi-ai spus adevărul. Și știi ceva? Al cincilea era pentru tine!”
- Ceilalți: Zum **gura închisă**, ochii strălucesc; Kooli și Matei **gura închisă**, zâmbesc.

**Cadrul 20 · 3:46–3:56**
- Zum face o tumbă, strălucește.
- VORBEȘTE: **Zum**: „Zbâr-zum! Primul meu mărțișor!”
- Ceilalți: **gura închisă**, râd fără să vorbească (umerii se mișcă).

**Cadrul 21 · 3:56–4:12 · Bufi explică (vine pe bancă)**
- Bufi coboară în zbor lin și se așază pe spătarul băncii.
- VORBEȘTE: **Bufi**: „Știți de ce e alb și roșu? Albul e iarna care pleacă, roșul e primăvara care vine. Îl purtăm
  câteva zile, apoi îl agățăm într-un pom înflorit.”
- Ceilalți: copiii, Kooli, Zum **gura închisă**, ascultă, cu capul ușor înclinat.

**Cadrul 22 · 4:12–4:22 · Ghiocelul**
- Apropiere: ghiocelul de lângă bancă se deschide încet. Sclipi apare în colț, aprins (bec cu semn de întrebare).
- VORBEȘTE: **Sclipi**: „Știai că ghiocelul înflorește chiar prin zăpadă?”
- Ceilalți: în afara cadrului. *(Dacă Sclipi nu are încă voce, replica o spune **Bufi**, iar Sclipi nu apare.)*

**Cadrul 23 · 4:22–4:40 · Toți împreună**
- Plan larg: Ana prinde mărțișorul lui Zum ca pe o eșarfă mică; Matei își leagă unul la încheietură; Kooli și Bufi zâmbesc.
  Soarele iese, zăpada sclipește.
- **Cântecelul** (o singură voce, **Ana**; ceilalți **gura închisă**, se leagănă): „Pas cu pas, în ordine, / găsim ce-am
  pierdut!”

**Cadrul 24 · 4:40–4:55 · „Azi am aflat”**
- Kooli spre cameră.
- VORBEȘTE: **Kooli**: „Azi am aflat că, dacă pierdem ceva, refacem drumul în ordine. Și că mărțișorul e semnul primăverii.
  Tu cui ai da un mărțișor?”
- Ceilalți: **gura închisă**.

**Cadrul 25 · 4:55–5:10**
- VORBEȘTE: **Zum**: „Zbâr-zum! Pe mâine!” (Kooli **gura închisă**.)
- Final: un mărțișor mic alb-roșu se leagănă în colț; imaginea se estompează.

**Cartonașul pentru părinte:** 1) „Ce ai făcut azi întâi, apoi, la sfârșit?” 2) „Cui ai da un mărțișor și de ce?”
3) Faceți acasă un mărțișor din ață albă și roșie.

---

## 7. Producția: cum le facem

### 7.1 Pașii, oricare ar fi varianta

| Pas | Ce iese | Cu ce |
|---|---|---|
| 1. **Fișele personajelor** (model sheets) | pentru fiecare: față, trei-sferturi, profil, spate; 7 emoții; **7 forme de gură**; mâinile în 6 poziții; scara față de Kooli | modelul de imagine (Nano Banana) pornind de la mascotele existente, apoi curățate de un ilustrator; aprobate de Flavian |
| 2. **Fundalurile** | cele 14 locuri din §3.1, plate, fără personaje, fără text | modelul de imagine + curățare |
| 3. **Scenariul pe cadre** | ca la §5–6: cine vorbește, gura fiecăruia, acțiunea, camera, sunetul | scris de noi |
| 4. **Vocile** | o replică = un fișier, pe vocea personajului | ElevenLabs, `scripts/voci-texte.mjs`; Kooli doar cu vocea de băiat |
| 5. **Animația** | episodul | **varianta A**: model video · **varianta B**: teatrul de păpuși (recomandat) |
| 6. **Sunetul** | muzica, efectele, mixajul | sunetele existente (`public/audio/sunete/`) + muzică originală |
| 7. **Subtitrările** | din scenariu (nu din transcriere) | automat; la 6–8, cuvântul rostit se colorează (exercițiu de citire) |
| 8. **Verificarea** | lista din §8.3 | un om, cadru cu cadru |

### 7.2 Varianta A: video generat de un model

- Pornești de la imaginile-cheie (Nano Banana) și ceri modelului video câte un plan de 4–8 s.
- **Prețuri găsite (din rezultatele căutării, oct. 2026, de verificat):** Veo 3.1 Lite ~0,05 $/s (720p), Fast ~0,10 $/s,
  Standard ~0,40 $/s; previzualizările Veo 3.1 au fost oprite pe 22.10.2026, înlocuite de „Gemini Omni” [D1].
- Un episod de 5 min = 300 s; cu 3–5 încercări pe plan: 900–1.500 s generate → **~45–600 $ pe episod**, plus montaj.
- **Problemele reale:** personajele „alunecă” de la un plan la altul (ochelarii lui Kooli dispar, Zum crește); gura
  greșită se mișcă (cum s-a întâmplat în reclamă cu profesorul); sincronizarea cu vocile noastre e aproximativă; orice
  replică schimbată = plan regenerat; fișierul final ~25–40 MB / 5 min la 720p.

### 7.3 Varianta B: 🎭 Teatrul lui Kooli (păpuși în aplicație)

**Ideea:** fiecare personaj e o **păpușă din straturi** (SVG); scena e un fișier de date (ca benzile Kooli Fulger, cu
timp); browserul o redă sincron cu vocile. Ca lecțiile animate, dar cu personaje care se mișcă.

**Păpușa (un fișier SVG pe personaj, cu grupuri numite):**

| Strat | Variante | Cine îl mișcă |
|---|---|---|
| `corp` | 1 (+ pelerina lui Kooli la 6–8) | respirație lentă (scalare 1–2%), legănat |
| `flacara` (Kooli), `nor` (Bombănel), `scantei` (Zum) | animat din cod (unde sinusoidale) | mereu |
| `ochi` | deschiși, închiși, clipit, privire stânga/dreapta/sus/spre cameră | clipit la 2–5 s, privirea spre cine vorbește |
| `sprancene` | 5 (neutru, sus, jos-supărat, trist, mirat) | emoția replicii |
| `gura` | **7 forme**: X repaus/închisă, A (a, ă), E (e, i, î, â, s, ș, z, ț), O (o, u), M (m, b, p), F (f, v), L (l, n, t, d, r) | **doar la vorbitor**, din sincronizare |
| `brat-st`, `brat-dr` | 6 poziții (jos, salut, bărbie, palmă deschisă, sus, arată) | gestul din scenariu |
| `picioare` | stat, pas (2 cadre), săritură | mers, țopăit |
| `accesorii` | ochelarii lui Kooli, toca lui Bufi, ia lui Ursi, stropitoarea lui Frunzi… | **legate de corp, nu se pot scoate din scenă** |

**Scena (date, extinde formatul din `public/js/benzi/`):**
```json
{
  "id": "kz-01-c13", "loc": "poienita-cer", "durata": "auto",
  "actori": [
    { "p": "bombanel", "x": 50, "y": 40, "m": 1.4, "emotie": "bosumflat", "spate": true },
    { "p": "kooli", "x": 30, "y": 45, "m": 1.0, "emotie": "curios" },
    { "p": "zum", "x": 22, "y": 35, "m": 0.25, "emotie": "mirat" },
    { "p": "inimi", "x": 72, "y": 45, "m": 0.9, "intra": "dreapta" }
  ],
  "replici": [
    { "cine": "inimi", "text": "Bună, Bombănel. Uneori nu știm cum se numește ce simțim. Te ajut?", "emotie": "fericit", "gest": "palma" }
  ],
  "dupa": [ { "p": "bombanel", "fa": "intoarce-te" } ],
  "camera": { "de": "larg", "la": "mediu", "pe": "bombanel" },
  "sunet": { "muzica": "blanda-1" }
}
```
- `cine` e **obligatoriu** la fiecare replică și trebuie să fie unul din `actori`; altfel episodul nu se încarcă (test).
- Durata cadrului vine din durata fișierului audio (+ pauze), deci nu se desincronizează niciodată.

**Sincronizarea buzelor:**
1. ElevenLabs poate întoarce, odată cu sunetul, momentul fiecărei litere (endpoint-ul „with timestamps”) **(din
   cunoștințe, neverificat pentru planul nostru)**; le păstrăm lângă fișierul audio.
2. Româna se scrie aproape cum se pronunță, deci literă → formă de gură e simplu (tabelul de la `gura`); „ch”, „gh”,
   „ce/ci”, „ge/gi” au reguli mici.
3. Dacă lipsesc momentele literelor: analiza sunetului (un instrument open-source de tip „lip sync” care dă forme de
   gură din audio) **(din cunoștințe, neverificat)**, rulată o dată, la generare.
4. Netezire: o formă stă cel puțin 60 ms; între cuvinte, gura revine la X.

**Ce câștigăm în plus:**
- **Pauze adevărate** de participare (copilul atinge răspunsul), ca în lecțiile animate.
- **Varianta în engleză sau pentru altă țară:** schimbăm doar vocile și subtitrările.
- **Export MP4** pentru YouTube, Facebook, TikTok și reclame: redăm episodul în Chromium fără ecran (Playwright, deja
  folosit la teste) și îl înregistrăm cu ffmpeg.
- **Aceleași păpuși** în jocurile celor mici (Căsuțele din Poieniță, `docs/analiza-piata/jocuri-complexe.md`), în
  lecțiile animate și în Kooli Fulger.

### 7.4 Comparația

| Criteriu | A. Video generat | B. Teatrul de păpuși (al nostru) | Hibrid (B + A pentru reclame) |
|---|---|---|---|
| Cost pe episod de 5 min | ~45–600 $ în generări + montaj (§7.2) | ~0 $ în generări (doar vocile, ca la A); 1–2 zile de lucru pe episod după MVP | B + 20–100 $ pe teaser |
| Cost de pornire | mic | **3–4 săptămâni** (player + păpușile primelor 6 personaje) | ca B |
| Controlul („cine vorbește”) | slab: modelul poate mișca gura greșită | **total**: codul mișcă doar gura lui `cine` | total în episoade |
| Personajele la fel în fiecare cadru | variabil (ochelari, mărimi, culori) | identice (aceleași straturi) | — |
| Sincronizarea cu vocile noastre | aproximativă | la literă | — |
| O replică schimbată | plan regenerat (bani + timp, alt rezultat) | text nou → voce nouă → gata, în minute | — |
| Mărimea pe telefon | ~25–40 MB / 5 min (720p) | **~1,5 MB** (date ~30 KB + voci ~1,2 MB la 32 kbps) + păpușile o dată (~200 KB) | — |
| Internet slab, offline | greu | ușor (service worker) | — |
| Interactiv (pauze, întrebări) | nu | **da** | — |
| Altă limbă | regenerare | doar vocile | — |
| Efectul „wow” | mare (lumină, adâncime) | mai mic, stil plat curat (potrivit pentru 3–6 ani) | wow în reclame, control în episoade |
| Riscuri | drepturi/termeni ai modelului, schimbări de preț și de modele (Veo 3 retras în iunie 2026 [D1]) | timpul nostru de dezvoltare | — |

### 7.5 Recomandarea

**Hibridul, cu teatrul de păpuși ca linie principală:**
- **Episoadele** (în aplicație și pe YouTube): **teatrul de păpuși**.
- **Modelul de imagine:** fișele personajelor, fundalurile, afișele, miniaturile.
- **Modelul video:** doar teasere de 10–20 s și reclamele pentru părinți (cu regulile din §8).

### 7.6 Planul MVP (4 săptămâni)

| Săptămâna | Ce facem | Ce iese |
|---|---|---|
| **1** | fișele în stil plat pentru **Kooli, Zum, Bombănel, Ana, Matei, Inimi** (imagini → curățare → aprobarea lui Flavian); împărțirea în straturi SVG (vectorizare + curățare manuală); 3 fundaluri (Poienița, cerul, groapa cu nisip) | 6 păpuși, 3 locuri |
| **2** | `public/js/teatru/`: playerul (scena, actorii, straturile, mers, gesturi, privire, clipit, camera), formatul de date, testul „fiecare replică are `cine` din actori”; refolosim locurile și efectele din `benzi-cititor.js` | episod de probă fără voce |
| **3** | vocile episodului 1 (cu momentele literelor), sincronizarea buzelor, subtitrări, pauza de participare, cartonașul pentru părinte; exportul MP4 | **Episodul 1, „Norul care bombănea”** |
| **4** | păpușile Banu, Ursi, Bufi + 4 locuri; **Episodul 15, „Mărțișorul pierdut”**; încercarea cu 5–10 copii (familii din pilot); ajustări | **2 episoade gata** |

**După MVP:** ~1 episod pe săptămână (scenariu 1 zi, scena 1–2 zile, voci și verificare 1 zi); un mic editor vizual al
scenelor (din Laborator) când trecem de 6 episoade; seria Kooli Fulger (6–8) pornind din benzile existente.

**Unde apare în aplicație:** 📺 „Desene” în ecranul copilului 3–6 (`/mici`) și acasă 6–10, cu minutele socotite ca
timp de ecran (nu se derulează automat episodul următor: după fiecare, Kooli propune o joacă fără ecran); pe
proiector la grădiniță; pe YouTube (MP4), fără reclame pe canalul pentru copii (setarea „conținut pentru copii”).

---

## 8. Regulile de continuitate (obligatorii, pentru oameni și pentru modele)

### 8.1 Regulile

1. **Un singur vorbitor pe replică.** Fiecare replică din scenariu are scris `VORBEȘTE: <nume>`. Nicio replică fără
   vorbitor.
2. **Toți ceilalți au gura închisă**, scris explicit în fiecare cadru: „gura închisă, zâmbet” / „gura închisă, mirat”.
   Râsul celorlalți se arată prin umeri și ochi, nu prin gura deschisă, cât timp altcineva vorbește.
3. **Vorbitorul se vede** când vorbește (sau e spus clar „în afara cadrului, se aude doar vocea lui X”, și atunci
   nimeni din cadru nu mișcă gura).
4. **Ascultătorii se uită la vorbitor** (sau spre cameră, doar când scrie „spre cameră”).
5. **Cântecul are un singur cântăreț** pe vers (sau „corul”, fără personaj vizibil care cântă).
6. **Kooli:** mereu flacără albastră, mereu cu ochelarii rotunzi galbeni, mereu varianta de băiat (fără fundiță, fără
   gene lungi), vocea de băiat; pelerina doar în treapta 6–8, când e „erou”.
7. **Mărimile** din §3.5 se respectă; Zum e mereu de un sfert din Kooli.
8. **Accesoriile nu dispar:** ochelarii lui Kooli și ai lui Bufi, toca lui Bufi, ia lui Ursi, sulul lui Clepsi (în mâna
   stângă), stropitoarea lui Frunzi, indicatorul lui Semi, moneda lui Banu.
9. **Stânga/dreapta:** într-o scenă, personajele își păstrează partea ecranului (regula celor 180°).
10. **Niciun text** în imagine în afară de numele de pe corpul mascotelor; nicio siglă, nicio marcă.
11. **Culorile:** albastru regal + galben-auriu la mascote; Bombănel gri (mai închis = supărat, aproape alb = vesel).
12. **Clepsi e băiat** (fără gene lungi); Bipo: de hotărât (§9), apoi la fel peste tot.
13. **Copiii (Ana, Matei)** au mereu aceleași haine într-un episod; nu au trăsături de oameni reali.
14. **Fără sclipiri rapide** (≤ 3 pe secundă).

### 8.2 Șablonul de prompt pentru imagini și video (lipit la fiecare cadru)

```
STYLE: flat 2D children's cartoon, thick even dark-blue outlines, flat colours with one shade, rounded simple shapes,
soft daylight, no text except the character names already printed on their bodies, no logos.
CHARACTERS IN FRAME (use the attached model sheets exactly; same size ratios):
- Kooli (blue flame with round yellow glasses, boy version, no bow): position LEFT, emotion curious.
- Inimi (yellow heart with blue outline, pink cheeks): position RIGHT, emotion happy.
- Bombanel (round grey cloud): position CENTER, back turned, arms crossed.
SPEAKING: Inimi ONLY. Inimi's mouth is open in an "E" shape.
NOT SPEAKING: Kooli and Bombanel. Their MOUTHS ARE CLOSED (Kooli: closed smile; Bombanel: closed, lips pressed).
Kooli looks at Inimi. Nobody else's mouth moves.
CAMERA: medium shot, eye level, slow push-in.
DO NOT: move any mouth except Inimi's; remove Kooli's glasses; change sizes; add text; add extra characters.
```
La video, aceeași structură, plus: „Duration 6 s. Only Inimi's mouth moves, in sync with the attached audio.”

### 8.3 Lista de verificare, cadru cu cadru

- [ ] Cine vorbește în scenariu = singurul a cărui gură se mișcă?
- [ ] Toți ceilalți au gura închisă tot cadrul?
- [ ] Ochelarii lui Kooli, accesoriile celorlalți sunt la locul lor?
- [ ] Mărimile și pozițiile (stânga/dreapta) sunt ca în cadrul anterior?
- [ ] Emoția din imagine = emoția din scenariu?
- [ ] Subtitrarea = vocea, cuvânt cu cuvânt, cu diacritice?
- [ ] Nicio sclipire rapidă, niciun text străin, nicio marcă?

În teatrul de păpuși, primele două puncte le verifică **codul** (gura se mișcă doar la `cine`; ceilalți sunt forțați în
`X`), iar testul automat refuză o scenă cu o replică fără vorbitor valid.

### 8.4 Transparență

În genericul de final: „Voci și imagini realizate cu ajutorul inteligenței artificiale”. Regulile UE privind marcarea
conținutului generat (Regulamentul privind IA, obligațiile de transparență) se aplică etapizat din 2026 **(din
cunoștințe, neverificat; de verificat cu un jurist)**.

---

## 9. Ce trebuie hotărât de Flavian

1. ~~Vocea lui Kooli în serial~~ — hotărât (30.12.2026): **vocea Geo** din povești (`flT7eoDJclYSobTEQL4e`).
2. ~~Vocile copiilor din serial~~ — hotărât (30.12.2026): Ana și Matei, cu vocile **Amalia** (`1D1BR2SGxr72ra3HeuvX`) și **Mihai Andrei** (`tdTvP98xlO1jnpK9k3dS`); Dede și Ailra rămân vocile lui Kooli.
3. **Bipo:** bibliotecară (vocea e de femeie) sau bibliotecar (cum scrie în benzi)?
4. **Vocile care lipsesc:** Sclipi, Umbrel, Tic-Tac. ✅ Hotărât de Flavian (30.12.2026): Ursi = Livox Resonance (groasă, caldă; Ursi e adult), Zum = Madie cu tonul ridicat, Bombănel = Bogdan (melancolic) cu tonul ridicat; replicile lor din primele două episoade sunt înregistrate.
5. **Stilul 2D plat** pentru serial (și pentru jocurile celor mici), cu mascotele 3D păstrate în rest?
6. **Numele de pe corp** rămân în desene (recunoaștere) sau dispar?
7. **Recomandarea:** teatrul de păpuși pentru episoade, modelul video doar pentru teasere și reclame?
8. **Primele două episoade:** „Norul care bombănea” și „Mărțișorul pierdut” (sau altele din §4)?

---

## 10. Surse

- [D1] Prețurile modelelor video, din rezultatele căutării (paginile nu s-au putut deschide de aici; de verificat pe
  pagina oficială înainte de buget): developersdigest <https://www.developersdigest.tech/models/video-generation/google-gemini-api>,
  invideo <https://invideo.io/blog/ai-video-model-pricing>, the-decoder <https://the-decoder.com/?p=25515>,
  magichour <https://magichour.ai/blog/veo-3-pricing>, tech-insider <https://tech-insider.org/?p=42945>.
- Din cunoștințe, neverificat aici: ritmul rapid și atenția la 4 ani (Lillard & Peterson, 2011); efectul serialelor cu
  strategii socio-emoționale cântate; endpoint-ul ElevenLabs cu momentele literelor; instrumentele open-source de
  sincronizare a buzelor; mărțișorul în patrimoniul UNESCO (2017); obligațiile de transparență din Regulamentul UE
  privind IA.
- Din cod și din documente: `public/js/mascote.js`, `public/js/emotii.js`, `public/img/mascote/` (imaginile privite
  direct pentru descrieri), `public/js/lectii-animate/comun.mjs` (vocile), `public/js/benzi/`, `public/js/benzi-cititor.js`,
  `docs/kooli-fulger.md`, `docs/prompturi-nano-banana.md`, `SARCINI.md` (Personaje, Kooli, Vocea poveștilor).
