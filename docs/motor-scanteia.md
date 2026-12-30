# ⚡ Motorul „Scânteia” și 🏝️ Ținutul Meșterilor (etapa 1: insula „Câmpia”)

*Decizia lui Flavian (30.12.2026): întâi motorul nostru „Scânteia” și jocul-fanion Ținutul Meșterilor (6–11 ani),
apoi Căsuțele din Poieniță. Specificația: `docs/analiza-piata/jocuri-complexe.md` §1, 2.3, 3.4, 3.11, 5, 6, 7;
regula „un singur vorbitor pe replică” din `docs/desene-animate.md` §8.*

## 1. Ce poate face copilul acum

Pe insula **Câmpia** (64 × 32 × 64 de cuburi), cu Kooli mereu lângă el:

1. **Fișa de început** (o dată): 🎯 ce ai de făcut, 🕹️ cum te miști, 🧠 ce înveți, 📖 povestea, cu „🔊 Ascultă”.
   Apoi Kooli îl salută (dialog) și îi arată unde scrie ținta.
2. **Ținta mereu vizibilă**: bannerul de sus (misiunea, „pasul 3 din 7”, ce faci și de ce), săgeata portocalie spre loc,
   cu distanța în pași (verde „✓ aici” când a ajuns); butonul **🧭 Ce fac acum?** (ce, unde, de ce, ce lipsește din rețetă),
   semnul „❗” deasupra celui cu care trebuie să vorbească; la pasul cu busola, busola în locul săgeții.
3. **Patru misiuni**, una după alta (arcul poveștii, cu programa):
   - 🌉 *Podul lui Ursi*: vorbește cu Ursi → merge la pârâu → numără cuburile de apă (numerele 1–5 apar pe apă) și
     socotește podul (5 + 1 + 1 = 7) → adună 4 trunchiuri → 14 scânduri la Atelier (7 × 2) → podul pe fantomă →
     bifele „14 scânduri”, „7 pe 2”, „plin”, „capetele pe maluri” → Ursi mulțumește. Pe pod trece pârâul.
   - ⚙️ *Moara de apă*: experimentul lui Labo (apa care curge învârte roata cu palete; desen 2D animat + întrebare) →
     abia apoi se deschide rețeta roții → 3 spice de grâu de dincolo de pod → moara pe mal (casa 2 × 3 × 2 + roata în apă) →
     pornește moara (roata se învârte, grâul devine făină) → îi duce lui Ursi 3 pungi de făină.
   - 🌻 *Grădina lui Frunzi*: câte bucăți de gard are marginea unui pătrat de 5 × 5 (16) → 16 bucăți de gard →
     4 flori de pe pajiște → gardul pe fantomă și florile în oglindă (regula de simetrie din Lumea Cuburilor).
   - 💡 *Lampa farului*: Globi îi dă busola → merge spre NORD → Kooli explică Scânteia (curentul merge pe un drum închis) și
     îi dă întrerupătorul → piatră cu cupru → 4 sârme → circuitul pe fantomă → „becul nu arde. De ce?” → închide
     întrerupătorul → becul farului se aprinde.
4. **🔨 Atelierul**: scânduri, gard, roata cu palete, sârma; ce lipsește se scrie; rețetele roții și sârmei se deschid
   doar înțelegând (experimentul, explicația lui Kooli), niciodată cu bani.
5. **Construcția după plan**: fantoma (contur alb) cu următorul cub galben, bifele regulilor în stânga, butonul
   **✨ Pune pe fantomă** (pentru cei mici: pune următorul cub dacă are piesa). Copilul poate construi și liber, oriunde
   (ia înapoi ce a pus, ia trunchiuri, flori, grâu, pietre, cupru).
6. **Cufărul cu ghicitori** din sat: o întrebare pe zi din banca de întrebări a clasei (`server/duel.js`), 1 bănuț.
7. **Premiul**: la sfârșitul misiunii, serverul verifică el însuși (construcția din lumea salvată, pașii de învățare) și
   dă bănuții (cel mult 10 pe zi din joc) și o 🗝️ cheie de lume (progres, nu se cheltuie). O singură dată.
8. **Salvarea**: singură (la 20 s, la ieșire, când se ascunde fila), întâi pe telefon (IndexedDB), apoi pe server doar
   bucățile schimbate; fără internet rămâne pe telefon și pleacă la următoarea deschidere. Reluarea: exact de unde a rămas.

Comenzi: telefon — joystick stânga, tras cu degetul pentru privire, atingere scurtă (pe personaj = vorbește, pe cub = ia,
pe loc gol cu obiect ales = pune), butoane mari dreapta (✋/💬/🎁/📏/⚙️/🔘 după context, ✨, 🧱, ⤒);
calculator — W A S D / săgeți, Space, E (acțiunea), F (pune), C (✨), Q (schimbă obiectul), H (🧭).

## 2. Cum se pornește (comutatorul `tinutul`)

- **Oprit implicit.** Ca ACASA_MICI / AFTER_SCHOOL / GRADINITA: în `server/produse.js` (`tinutul`, variabila `TINUTUL`).
  - pe Render: `TINUTUL=da` (pornit) sau `TINUTUL=nu` (oprit, câștigă față de platformă);
  - fără variabilă: din pagina administratorului platformei, „Produse” → „Ținutul Meșterilor (jocul mare, 6–11 ani)”.
- **Familiile din școala demo** (`@demo.skoolplay.ro`) îl au deschis oricum (pentru prezentări).
- Oprit: toate rutele `/api/familie/copii/:id/tinutul…` răspund 404, iar butonul nu apare în meniul copilului
  (`familie.js` întreabă o dată `…/tinutul/deschis`; la 404 nu pune nimic).
- Fișierele jocului (`/jocuri-mari/tinutul-mesterilor/`, `/js/motor/`) sunt statice și se pot descărca și cu comutatorul
  oprit (nu conțin date); fără server, jocul nu pornește.

## 3. Arhitectura

```
public/js/motor/            motorul (fără build, module ES; three.js din public/vendor/three/)
  blocuri.mjs    cuburile (1–20 ca în Lumea Cuburilor, 21–32 noi), obiectele care nu sunt cuburi       [pur]
  lume.mjs       bucăți 16³, RLE + base64, greedy meshing, AABB, raza DDA, export/import delta            [pur]
  inventar.mjs   inventarul, rețetele (poateFace / fa), rețete deblocate prin înțelegere                [pur]
  constructii.mjs planurile: reguli din lume-reguli.mjs + peste-apa, pe-maluri, langa-apa, circuit; fantoma [pur]
  misiuni.mjs    graful de pași (vorbeste, aduna, masoara, observa, construieste, porneste, ajungi, du)  [pur]
  entitati.mjs   ECS mic: stai / plimba / urmeaza / mergiLa, interacțiune, fizica jucătorului            [pur]
  dialog.mjs     dialogul cu un singur vorbitor, validarea, textul de rostit (fără emoji)
  nucleu.mjs     bucla (pas fix 30 Hz, desen pe cadru), adoarme când nu se mișcă nimic, pauză pe fila ascunsă
  calitate.mjs   nivelurile scăzut / mediu / bun (pixeli 1 / 1,25 / 1,5, vederea, ceața), coborâre sub 24 fps
  randare3d.mjs  three.js: atlasul desenat din cod, un shader mic, 4 plase pe bucată, fantoma, conturul țintei
  modele.mjs     figurine din cutii (copilul, cufărul, roata morii), mascotele ca panouri, lumina becului
  intrare.mjs    joystick, privire, atingere, tastatură
  hud.mjs        banner + săgeată, 🧭, busolă, bifele planului, inventar, butoane, panouri, fișa de început
  sunet.mjs      tonurile din sunete.js, vocile DOAR înregistrate (voce-inregistrata.mjs)
  salvare.mjs    IndexedDB („scanteia”) + PUT delta, reluarea, ce rămâne netrimis
public/jocuri-mari/tinutul-mesterilor/   pachetul jocului (date + legătura cu motorul)
  harta.mjs      generarea insulei (pârâu, câmp, sat, far), ce se ia și unde se pune                  [pur]
  joc.json  misiuni.json  planuri.json  retete.json  dialog.json
  joc.mjs        jocul: porneste(copil, unelte) — folosit din familie.js și din index.html
  index.html     deschiderea directă (?copil=ID), cu modulepreload pentru tot codul
server/tinutul.js         tabelele, pentruCopil / salveaza / misiuneGata / cufar (refolosește modulele [pur])
server/routes/tinutul.js  rutele (sesiunea de familie, copilul familiei, comutatorul)
```

Modulele marcate [pur] nu folosesc nici DOM, nici three.js: le folosește la fel telefonul și serverul (Node 22 le
încarcă prin `require()`), deci regulile construcțiilor și misiunilor sunt aceleași în ambele locuri.

### Regulile de proiectare respectate

- Kooli și personajele vorbesc **doar** cu fișiere înregistrate (`sunet.mjs` → `voce-inregistrata.mjs`); niciodată
  speechSynthesis (testul `motor.test.js` caută în motor). Replica fără fișier rămâne scrisă și intră în listă (§8).
- Fiecare replică are **un singur vorbitor**; pe ecran se vede doar poza celui care vorbește, cu emoția replicii
  (`puneEmotie`). Alegerile copilului nu au vorbitor.
- Fără violență, monștri, foame, cutii cu surprize, monedă nouă (doar bănuți + chei de lume), clasamente, reclame, text
  liber, străini. Nimic nu se pierde dacă trec zile.
- **Deciziile lui Flavian (30.12.2026), de ținut în etapele următoare:**
  1. Contorul zilelor la rând al copilului **rămâne** în bara de sus a aplicației de acasă; în Ținut nu există niciun mesaj
     de presiune și nicio pierdere legată de el (Ținutul nu citește și nu schimbă contorul).
  2. În 🧪 Laborator **pot publica și copiii**, nu doar părinții și învățătorii, cu regulile din §5.6: nume din liste,
     fără text liber, vizibil doar prietenilor aprobați, butonul „🚩 raportează”, părintele vede tot ce publică copilul.
     (Laboratorul e în etapa 3; formatele de mai jos sunt deja date, fără text liber, ca să se poată publica așa.)

## 4. Formatele de date

**Bucata de lume** (16 × 16 × 16, indicele `x + z·16 + y·256`): RLE `[n1, cub1, n2, cub2, …]`, fiecare `n` 1–255,
suma = 4096; pe fir: base64. O bucată goală = 34 de octeți; insula generată întreagă ≈ 8,5 KB RLE (17 bucăți nevide).

**Salvarea** (`PUT /api/familie/copii/:id/tinutul`):
```json
{ "bucati": [{ "cx": 2, "cy": 0, "cz": 2, "rle": "…base64…" }, { "cx": 1, "cy": 0, "cz": 2, "rle": null }],
  "stare": { "misiuni": { "misiune": "podul", "pas": 3, "aflate": ["masurare-lungime"] },
             "inventar": { "trunchi": 2 }, "poz": { "x": 14.5, "y": 10, "z": 34.5, "yaw": -1.57 },
             "intro": true, "salut": true } }
```
`rle: null` = bucata e iar ca lumea generată (se șterge). Doar bucățile schimbate de la ultima salvare.
Răspuns: `{ ok, versiune }`. „gata” (misiunile terminate) nu se trimite: vine doar din premiile date de server.

**Planul** (`planuri.json`): `{ id, titlu, icon, zona: {x,y,z,w,h,d}, exemplu: [[dx,dy,dz,"cheie"]], reguli: [...], la_final?: [...] }`;
regulile: cele din `lume-reguli.mjs` (`numar`, `dim`, `forma`, `inaltime`, `simetrie`, …) + `peste-apa`, `pe-maluri`,
`langa-apa`, `circuit` (`mod`: `legat` / `oprit-de-intrerupator` / `inchis`).

**Misiunea** (`misiuni.json`): `{ id, titlu, icon, da, dupa: [], programa: [coduri din curriculum/programe], invata,
pasi: [{ tip, text, de_ce, unde?, … }], recompensa: { banuti, chei } }`. **Dialogul**: `{ noduri: [{ cine, emotie, text,
audio: "auto" } | { alegeri: [{ text, spre }] } | { id, … }] }`. **Rețeta**: `{ id, icon, titlu, din, da, afla?, stii, nu_stii? }`.

## 5. Serverul

Tabelele (`server/tinutul.js`). Numele `lumi` era deja luat de Lumea Cuburilor, deci au prefixul `motor_`:

| tabela | ce ține |
|---|---|
| `motor_lumi` | o lume pe copil, joc și insulă (`UNIQUE student_id, joc, insula`), `versiune`, `vizibil` (pentru vizite, mai târziu) |
| `motor_lumi_bucati` | bucățile schimbate (RLE ca BLOB), cheie `lume_id, cx, cy, cz` |
| `motor_lumi_stare` | starea mică (JSON), 🗝️ chei, bănuții de azi din joc, ziua cufărului |
| `motor_recompense` | premiile date, cheie `lume_id, misiune` (de aici „o singură dată”, și la două cereri deodată) |

Rutele (sesiunea de familie, copilul familiei, comutatorul; oprit → 404):

| ruta | ce face |
|---|---|
| `GET …/tinutul/deschis` | `{ deschis: true }` sau 404 (pentru butonul din meniu) |
| `GET …/tinutul` | lumea (bucățile), starea curățată, misiunile gata, chei, bănuți, cufărul, timpul rămas |
| `PUT …/tinutul` | salvarea delta: ≤ 32 de bucăți, ≤ 64 KB RLE, stare ≤ 8 KB (413); fiecare cub schimbat verificat (400): se schimbă doar ce a pus copilul sau ce se poate lua (trunchiuri, flori, grâu, cupru, pietre), se pun doar cuburile care se pun din inventar; becul, Piatra Scânteii, priza, iarba și farul nu |
| `POST …/tinutul/misiuni/:mid` | premiul: misiunile de dinainte (409), pașii de învățare din stare (409), regulile construcției pe lumea salvată, inclusiv `la_final` (409); bănuții cu plafonul zilei (10), cheia oricum; a doua oară `{ deja: true }` |
| `GET / POST …/tinutul/cufar` | ghicitoarea zilei (fără răspuns la copil) / răspunsul (1 bănuț, în plafon; 429 a doua oară în aceeași zi) |

Timpul de joacă: jocul folosește ceasul aplicației (`cronometruJoc` din `familie.js`, `/copii/:id/joc/timp`);
la 0 minute, „Gata pe azi”.

## 6. Bugetul de performanță (măsurat 30.12.2026, Chromium fără placă video, randare software SwiftShader)

| ce | buget | măsurat |
|---|---|---|
| motorul (15 module), gzip -9, fără three.js | ≤ 120 KB | **32,7 KB** (cel mai mare: hud 5,6 KB, randare3d 5,6 KB, lume 4,7 KB) |
| pachetul jocului (joc.mjs, harta, 5 json, index.html), gzip | — | 21,8 KB |
| modulele comune refolosite (lume-reguli, emotii, mascote, sunete, voce-inregistrata) | — | 12,3 KB |
| three.js (deja în aplicație) | — | 171 KB gzip / 692 KB necomprimat |
| primul cadru jucabil, telefon, 1,6 Mbps, latență 150 ms, cache gol | ≤ 5 s | **5,2 s** cu serverul de acum (fără compresie: 898 KB transferați); **2,0 s** cu compresie gzip (259 KB) |
| cadre pe secundă, telefon 393 × 851 (nivel „scăzut”) | ≥ 30 | 58–60 (și cu procesorul încetinit de 6×) |
| cadre pe secundă, calculator 1366 × 768 | — | 37–39 (randare software; pe o placă video reală, mult peste) |
| desenul unui cadru | — | 10–32 de apeluri de desen, 0,5–1,6 mii de triunghiuri (17 bucăți) |
| generarea insulei / ochiurile tuturor bucăților | — | 22 ms / 99 ms (1.568 de fețe combinate) |

- Motorul se încarcă doar când copilul deschide jocul (`import()` din `familie.js`): pornirea aplicației nu se schimbă.
- **Bugetul de 5 s se respectă doar cu compresia pornită pe server** (propusă și în `docs/analiza-performanta.md`, punctul 2):
  fără ea, three.js singur are 692 KB. Decizie de luat (§10).
- Bucla adoarme după 1,5 s fără mișcare (plimbatul locuitorilor, roata morii și sclipitul fantomei nu o țin trează);
  fila ascunsă = bucla oprită. `prefers-reduced-motion`: fără legănat, roata și fantoma stau, experimentul încet.
- Nivelul de calitate: estimat la pornire (memorie, procesoare, ecran), coborât singur sub 24 fps, ținut minte pe aparat.

## 7. Codul copiat (de unificat când jocurile vechi trec pe motor)

Jocurile existente nu s-au schimbat. Ce s-a copiat și adaptat:

| în motor | de unde | ce |
|---|---|---|
| `lume.mjs` `raza`, `ciocneste`, `varf` | `public/js/lume.js` | raza DDA, coliziunea AABB |
| `entitati.mjs` `miscaJucator`, `misca` | `public/js/lume.js` | pasul pe axe, săritura singură peste un cub |
| `randare3d.mjs` desenele plăcilor 1–20 | `public/js/lume.js` (`texturi()`, `canvasTex`) | pixel-art 16 × 16 desenat din cod, acum într-un atlas |
| `modele.mjs` `vox`, `textSprite` | `public/js/lume-viata.js`, `public/js/lume.js` | figurine din cutii cu culori pe vârfuri, eticheta cu nume |
| `intrare.mjs` joystick | `public/js/lume.js` | joystick-ul tras cu degetul |
| `constructii.mjs` | `public/js/lume-reguli.mjs` | **refolosit ca atare** (import), nu copiat |
| `index.html` `cronometruJoc` (doar la deschiderea directă) | `public/js/familie.js` | ceasul de joacă (în aplicație se folosește cel original) |

Id-urile cuburilor 1–20 sunt aceleași ca în Lumea Cuburilor, ca regulile din `lume-reguli.mjs` să le spună la fel.

## 8. Vocile de înregistrat

`node scripts/tinutul-voci.mjs [lista.json]` strânge tot ce poate rosti jocul (dialogurile, fișa de început, pașii din
„🧭 Ce fac acum?”, întrebările), taie în propoziții ca jocul (fără emoji) și spune ce are deja fișier; cu `lista.json`
scrie propozițiile lui Kooli în formatul `colecteaza` din `scripts/voci-texte.mjs` (de dat la `aplica`).

Starea la 30.12.2026: **Kooli 100 de propoziții, 99 fără înregistrare; Ursi 10, Labo 7, Frunzi 7, Globi 6** (mascotele nu au
încă dosar de voce: `public/audio/kooli/texte/<mascota>/`; jocul nu le cere fișiere până nu sunt trecute în `CU_VOCE`,
`public/js/motor/sunet.mjs`). Până atunci, replicile apar scrise pe ecran (regula „audio: auto”).

Replicile dialogurilor (vorbitorul fiecăreia):

| dialog | cine | emoția | replica |
|---|---|---|---|
| d-kooli-salut | kooli | salut | Bun venit în Ținutul Meșterilor! Eu sunt Kooli și sunt mereu lângă tine. |
| d-kooli-salut | kooli | fericit | Aici ești meșter: ajuți locuitorii, afli cum merg lucrurile și construiești. |
| d-kooli-salut | kooli | curios | Sus scrie mereu ce ai de făcut, iar săgeata îți arată unde să mergi. Dacă te încurci, apasă „Ce fac acum?”. |
| d-ursi-pod | ursi | trist | Ce bine că ai venit! Grâul meu a rămas dincolo de pârâu. |
| d-ursi-pod | ursi | ganditor | Fără pod nu pot ajunge la el. Mă ajuți să facem un pod? |
| d-ursi-pod | kooli | fericit | Sigur! Întâi măsurăm pârâul, ca să știm cât de lung trebuie să fie podul. |
| d-ursi-pod | kooli | ganditor | Mergem la pârâu și numărăm cuburile de apă. Apoi strângem lemn din pădure și facem scânduri. |
| d-ursi-pod-gata | ursi | fericit | Ce pod frumos! Acum pot ajunge la grâu. |
| d-ursi-pod-gata | ursi | ganditor | Dar mi s-a terminat făina, iar fără moară nu am cum să o fac. |
| d-ursi-pod-gata | kooli | curios | Labo știe cum poate apa să învârtă o roată. Hai la el, pe malul pârâului! |
| d-labo-roata | labo | salut | Salut, meștere! Vrei să afli cum lucrează apa? |
| d-labo-roata | labo | curios | Facem un experiment: turnăm apă peste o roată cu palete și vedem ce se întâmplă. |
| d-labo-moara | labo | bravo | Ai văzut? Apa care curge împinge paletele și învârte roata. |
| d-labo-moara | labo | fericit | Acum fă o roată cu palete și o casă pentru moară, aici, pe mal. Roata trebuie să atingă apa. |
| d-ursi-faina | ursi | fericit | Făină! Mulțumesc! Fac un cozonac pentru tot satul. |
| d-ursi-faina | kooli | bravo | Apa a învârtit roata, iar roata a măcinat grâul. Ai folosit energia apei! |
| d-frunzi-gradina | frunzi | salut | Bună! Eu am grijă de plante. Vreau o grădină cu flori lângă sat. |
| d-frunzi-gradina | frunzi | ganditor | Îmi trebuie un gard pătrat, de 5 pe 5, ca să nu calce nimeni florile. |
| d-frunzi-gradina | frunzi | curios | Florile le vreau în oglindă: ce pui într-o parte pui și în cealaltă. |
| d-frunzi-gata | frunzi | fericit | Ce grădină frumoasă! Florile sunt în oglindă, ca aripile unui fluture. |
| d-frunzi-gata | kooli | fericit | Ai socotit gardul și ai găsit oglinda. Bravo, meștere! |
| d-globi-far | globi | salut | Bună, meștere! Eu sunt Globi și știu toate drumurile. |
| d-globi-far | globi | trist | Farul din nordul insulei nu mai luminează, iar bărcile nu găsesc portul noaptea. |
| d-globi-far | globi | curios | Ia busola mea! Acul ei arată mereu spre nord. Mergi încotro arată litera N. |
| d-kooli-scanteia | kooli | curios | Uite: aici e Piatra Scânteii, iar sus, în far, e becul. |
| d-kooli-scanteia | kooli | ganditor | Curentul merge doar pe un drum închis: din piatră, prin sârmă, până la priza farului. |
| d-kooli-scanteia | kooli | fericit | Punem sârmă și un întrerupător. Cu el aprinzi și stingi becul. |
| d-kooli-far-gata | kooli | bravo | Farul luminează din nou! Bărcile vor găsi portul. |
| d-kooli-far-gata | kooli | fericit | Ai ajutat toată Câmpia: podul, moara, grădina și farul. Ești un meșter adevărat! |
| d-kooli-far-gata | kooli | curios | În curând plecăm cu barca spre o insulă nouă. Până atunci, construiește ce vrei pe insula ta. |
| d-cufar | kooli | curios | Un cufăr cu ghicitori! Dacă răspunzi bine, primești un bănuț. Unul pe zi. |

Plus (doar Kooli): fișa de început, cei 28 de pași „text. de ce” din „🧭 Ce fac acum?”, cele 3 întrebări de socotit și
„Ai ajutat pe toată lumea. Acum construiește ce vrei pe insulă.” — toate în lista scriptului.

## 9. Ce e gata și ce urmează

**Gata (etapa 1):** motorul (cele 15 module), insula Câmpia cu 4 misiuni și 4 rețete, construcțiile verificate pe telefon
și pe server, dialogurile cu un vorbitor, ținta + săgeata + 🧭, atelierul, cufărul, premiile pe server, salvarea delta cu
IndexedDB și reluarea, comutatorul, butonul din aplicație, articolul din manualul de acasă, testele
(`test/motor.test.js`, `test/tinutul.test.js`), verificarea în browser (misiunea 1 jucată prin butoane, salvare și reluare).

**Urmează (etapa 2):**
- compresia pe server (bugetul de 5 s pe 1,6 Mbps) și, dacă trebuie, o variantă three.js doar cu ce folosim;
- vocile: cele 99 de propoziții Kooli + dosare de voce pentru Ursi, Labo, Frunzi, Globi;
- insula a doua (barca, harta insulelor, cheile de lume deschid insulele), fracții și arii (clasa a IV-a), noaptea și ziua;
- vizitele la prieteni (`motor_lumi.vizibil`, doar prieteni aprobați, doar privit), poza insulei;
- Lumea Cuburilor și Orașul pe motor (atunci dispare codul copiat din §7);
- 🧪 Laboratorul (etapa 3), cu regulile de publicare pentru copii din §3;
- ce mai trebuie lustruit: animații de mers pentru figurina copilului, sunete pentru apă și moară, umbre pe nivelul „bun”,
  ocolirea obstacolelor de către Kooli, lista de comenzi pe tastatură în fișa de început.
