# 🎭 Teatrul lui Kooli: playerul de desene animate din aplicație („📺 Desene cu Kooli”)

Planul MVP din `docs/desene-animate.md` §7.6, hotărât de Flavian pe 30.12.2026. Episoadele serialului „Kooli și
prietenii din Orașul Isteț” nu sunt fișiere video: sunt **date** (scene în JSON), iar aplicația desenează păpușile
(personajele în straturi) pe un `<canvas>`, în timp real. Gura personajelor se mișcă singură, după replica de acum,
și **numai la personajul care vorbește**. Așa nu mai poate vorbi un personaj greșit, ca în reclama de data trecută.

Unde se vede: o plăcuță „📺 Desene cu Kooli” în aplicația de acasă (6–10 ani) și o căsuță 📺 în /mici (3–6 ani), doar cu
comutatorul `DESENE` pornit (vezi „Comutatorul”). Nu apare deloc pe partea școlii și nu intră în pachetul offline.

## Pe scurt

| | |
|---|---|
| Episoade gata | „Norul care bombănea” (3–6 ani) și „Mărțișorul pierdut” (6–8 ani, ⚡ Kooli Fulger, Kooli cu pelerina de erou) |
| Durata (gura după text) | 4:20 și 4:28; cu vocile înregistrate se lungesc după fișiere (`min` din scenă rămâne cel mai scurt timp al scenei) |
| Mărimea unui episod | ~160 KB necomprimat (~52 KB cu gzip), fără voci: motorul 132 KB + episodul 26 KB + stilul 3 KB. Limita din test: 1,5 MB |
| Vocile | doar fișiere înregistrate (niciodată vocea telefonului). Până la credite: modul „după text”, cu subtitrare |
| Teste | `test/teatru.test.js` |

## Arhitectura

Totul stă în `public/js/teatru/`, se încarcă doar la apăsarea plăcuței (import dinamic) și nu cere nimic de la școală:

| Fișier | Ce face |
|---|---|
| `catalog.mjs` (pur) | personajele (înălțimea față de Kooli, vocea, ce e provizoriu), listele permise (emoții, gesturi, mișcări, locuri, recuzită, muzici, sunete, cadre de cameră), lista episoadelor, cheia fișierului de voce |
| `vizeme.mjs` (pur) | formele gurii, pista gurii din text / din momentele literelor / din amplitudine, **`guriLa`**: singurul loc care hotărăște gura fiecărei păpuși |
| `scena.mjs` (pur) | `compileaza` (episodul → cronologia: timpul fiecărei scene, al fiecărui pas, al fiecărei replici), `stareLa(cronologie, t)` (tot cadrul, ca funcție de timp), `valideaza` (regulile de continuitate) |
| `papusi.mjs` | păpușile: corp, ochi (clipit, privire), sprâncene, pleoape, brațe (poze și IK cu 2 oase), picioare, 7 forme ale gurii + gura închisă după emoție, respirația, flacăra lui Kooli care pâlpâie lin, pelerina de erou |
| `fundaluri.mjs` | locurile și recuzita, desenate din cod (fără imagini), plus miniaturile pentru listă și pentru jocul cu ordinea |
| `cadru.mjs` | un cadru: fundal → recuzita din spate → personajele (după adâncime) → recuzita din față, prin camera scenei |
| `sunet.js` | muzica și efectele, sintetizate cu WebAudio (melodii originale, fără fișiere), vocile înregistrate, ieșirea pentru înregistrarea video |
| `player.js` | playerul: ceasul (requestAnimationFrame), ▶️/⏸️ mare, subtitrarea (cu cuvântul de acum colorat, la 6–8 ani), bara cu capitole, volumul, pauzele de participare, finalul cu cartonașul pentru părinte, înregistrarea (doar pentru noi) |
| `ecran.js` | lista episoadelor (miniatură desenată din episod, treapta de vârstă) și deschiderea playerului pe tot ecranul |
| `episoade/*.json` | episoadele |
| `public/css/teatru.css` | stilul (se încarcă odată cu ecranul) |
| `public/audio/teatru/voci.json` | manifestul vocilor înregistrate (gol acum); playerul cere doar fișierele trecute aici, deci nu apar erori 404 |
| `scripts/teatru-replici.mjs` | lista replicilor de înregistrat (Markdown sau `--json`) |

**De ce o funcție de timp.** `stareLa(t)` nu ține minte nimic între cadre: același `t` dă mereu același cadru. De aceea
bara cu capitole sare oriunde fără greșeli, testele din Node verifică tot episodul la fiecare 50 ms, iar exportul video
poate desena cadru cu cadru.

**Playerul.** Ceasul merge din requestAnimationFrame (cel mult 0,1 s pe cadru, ca după o întrerupere să nu sară
scene); se oprește singur când pagina nu se vede (`visibilitychange`). Cu `prefers-reduced-motion`, camera sare direct la
cadrul final, iar tumbele, săriturile și tremuratul nu se mai desenează. Pânza are cel mult de 2 ori rezoluția ecranului
(1,5 pe telefoanele slabe, care desenează și cel mult ~30 de cadre pe secundă). Fără filtre, fără umbre de canvas: doar
forme pline și contururi. Pe verticală, imaginea stă sus, pe toată lățimea, iar subtitrarea și butoanele dedesubt.
Volumul și subtitrarea (pornită/oprită) se țin minte pe aparat.

**Pauza de participare.** Un pas cu `alegeri` (atingi o față) sau `ordine` (atingi pozele în ordine) arată butoanele
peste imagine după replică și așteaptă `asteapta` secunde; dacă nimeni nu atinge, povestea merge mai departe singură
(la ordine, pozele se așază singure, cu un „clic” la fiecare). Dacă copilul a început să ordoneze, playerul îl așteaptă
să termine (până la 25 s fără nicio atingere). La emoții nu există „greșit”.

**Finalul.** Nu pornește singur alt episod. Apare 🌟, o joacă fără ecran („Acum, o joacă fără ecran: …”), 🧲 cartonașul
pentru părinte (3 întrebări la masă, din episod), 🔁 (încă o dată) și 📺 (înapoi la desene).

## Formatul scenelor (JSON)

Un episod:

```json
{
  "id": "norul-care-bombanea", "titlu": "Norul care bombănea", "serie": "Kooli și Zum", "nr": 1, "varsta": [3, 6],
  "personaje": ["kooli", "zum", "bombanel", "ana", "matei", "inimi"],
  "costume": { "kooli": "erou" },
  "cartonas": ["întrebarea 1", "întrebarea 2", "joaca de acasă"],
  "joaca": "joaca fără ecran de la final",
  "scene": [ … ]
}
```

O scenă (un exemplu, după cadrul 15 din „Norul care bombănea”, cu pauza de participare):

```json
{
  "id": "c15", "cadru": 15, "capitol": "Ajutorul", "loc": "cer", "min": 11,
  "camera": { "de": "larg", "la": "mediu", "pe": "kooli", "dur": 3 },
  "actori": [ { "p": "kooli", "x": 22, "y": 82, "emotie": "curios", "ascuns": true } ],
  "recuzita": [ { "r": "cartonas", "fata": "vesel", "x": 42, "y": 42, "s": 1.5 } ],
  "pasi": [
    { "dur": 1.6, "fa": [ { "p": "kooli", "intra": "stanga", "zbor": true, "dur": 1.5 } ] },
    { "cine": "kooli", "text": "Tu ce crezi? Cum se simte Bombănel?", "emotie": "curios", "privire": "camera", "gest": "palma",
      "asteapta": 5, "alegeri": [ { "id": "vesel", "fata": "vesel", "eticheta": "Vesel" }, … ] }
  ]
}
```

- **Scena:** `id`, `cadru` (numărul din scenariu), `capitol` (începe un capitol în bara de jos), `loc`, `min` (cel mai
  scurt timp, în secunde), `camera` (`de` → `la`: `larg` 1×, `mediu` 1,55×, `aproape` 2,3×, `foarte-aproape` 3,6×, pentru
  Zum; `pe`: un personaj sau `[x, y]`; `dur`: cât durează apropierea; fără `de`: tăietură), `actori`, `recuzita`, `pasi`.
- **Actorii:** `p`, `x`, `y` (procente din lume, 1600×900; `y` e locul tălpilor), `emotie`, `gest`, `privire`, `spate`,
  `ascuns`, `poarta` (`martisor`), `ploaie` (doar Bombănel: `usoara`, `tare`, `buna`), `rot`.
  **Mărimea nu se scrie:** vine din catalog (Kooli = 250 px; Zum 0,25; Ana, Matei 1,1; Bufi 1,0; Ursi 1,3; Bombănel 0,9 ×
  1,4 lat; Inimi 0,9; Banu 0,9).
- **Recuzita:** `r`, `id` (dacă se schimbă), `x`, `y`, `stare`, `ascuns`, `s` (mărime), `fata` (în fața personajelor; la
  cartonaș, fața desenată: `vesel`, `trist`, `suparat`), `cul`.
- **Pașii** (unul după altul):
  - replica: `cine` + `text` (+ `emotie`, `gest` (ține cât replica), `privire`, `dupa` (pauza de după, implicit 0,4 s));
  - cântecelul: `cine` + `canta` (mai rar, 8 caractere pe secundă, cu muzică); corul de la generic: `cor` (fără vorbitor,
    nicio gură nu se mișcă);
  - întrebarea: o replică + `asteapta` + `alegeri` sau `ordine` (`loc`, `amestec`, `eticheta`);
  - `pauza` (secunde), `muzica` + `dur`, sau doar acțiuni (`dur`);
  - la orice pas: `muzica` (ține până la sfârșitul scenei), `sunet`, `fa: [acțiuni]`.
- **Acțiunile** (`la`: după câte secunde de la începutul pasului, `dur`): pentru un personaj (`p`) `mergi: [x, y]`,
  `intra` / `iese` (`stanga`, `dreapta`, `sus`, `jos`), `zbor`, `trece` (singurul fel în care cineva trece pe partea
  cealaltă), `emotie`, `gest`, `privire`, `spate`, `poarta`, `ploaie`, `apare`, `misca` (`da`, `rade`, `sari`, `tumba`,
  `tremura`, `umfla`, `apleaca`, `respira`, `lacrima`, `sclipeste`, `leagana`), `rot`; pentru recuzită (`r`) `stare`,
  `apare`, `mergi`; pentru cameră `camera: { la, pe }`.
- **Interzise în scenă:** `gura`, `vizema`, `vorbeste`, `buze`, `marime`, `scara`, `inaltime`. Gura o hotărăște codul,
  mărimea e fixă.

Listele permise (emoții, gesturi, locuri, recuzită…) sunt în `catalog.mjs`; orice alt cuvânt e respins de `valideaza`.

## Formatul păpușilor (rig)

Fiecare personaj din `PAPUSI` (`papusi.mjs`) e desenat în unități proprii: înălțimea = 100, tălpile în (0, 0), în sus
`y` negativ. Conturul are aceeași grosime în pixeli la orice mărime (`CONTUR` = 4,2 px).

```js
kooli: {
  culoare: '#2448c9',
  fata: { ochi: { st: [-10, -50], dr: [10, -50], rx, ry, iris, cul }, spr: { y, lung }, gura: { x: 0, y: -31, w: 14 }, obraji },
  brate: { umar: { st, dr }, l1, l2, gros, cul, manusa, manseta, mana },
  picioare: { sold, lung, gros, cul, pantof },
  piept, latPiept, poarta,          // unde se ține mâna la piept, unde se prinde mărțișorul
  corp(ctx, st, tt, k) { … },        // corpul (flacăra lui Kooli pâlpâie lin, nu clipește)
  accesorii(ctx, st, tt, k) { … },   // ochelarii, insigna, toca lui Bufi, ia lui Ursi…
  nume(ctx, k) { … },                // numele de pe corp, mic, mereu în același loc
  pelerina(ctx, st, tt, k) { … },    // doar Kooli: costumul de erou (Kooli Fulger)
}
```

- **Ochii:** clipesc la câteva secunde (diferit la fiecare personaj, la fel la fiecare redare), se uită spre cel care
  vorbește (ascultătorii) sau spre `privire`.
- **Fața după emoție** (`FETE`): sprâncenele, pleoapele, mărimea ochilor și **forma gurii închise** (zâmbet, buze
  strânse, tristă, „o” mic…). Emoțiile: neutru, fericit, trist, mirat, gânditor, speriat (blând), bosumflat, curios, jenat.
- **Brațele:** poze cu unghiuri (`jos`, `salut`, `sus`, `incrucisat`…) sau cu ținta mâinii (IK cu 2 oase: `barbie`,
  `arata`, `ochi`, `gura`, `floare`, `lumanare`, `palnie`, `tine`, `numara`); ce ține în mână stă mereu în aceeași mână
  (diploma lui Bufi în aripa stângă, moneda lui Banu în dreapta).
- **Gura:** `deseneazaGura(ctx, G, v, emotie, k)` cu `v` din `guriLa`; Bufi vorbește din cioc.

## Sincronizarea buzelor

### Tabelul vizemelor (românește)

| Forma | Litere | Cum arată |
|---|---|---|
| **X** | (pauză, alt personaj vorbește) | închisă; forma ei urmează emoția |
| **A** | a, ă, h | larg deschisă |
| **E** | e, i, î, â, y, s, ș, z, ț, j, „ce/ci”, „ge/gi” | deschisă lat, se văd dinții |
| **O** | o | rotundă |
| **U** | u, w | mică, țuguiată |
| **M** | m, b, p | buzele lipite |
| **F** | f, v | buza de jos sub dinți |
| **L** | l, n, t, d, r, c/k/g tari, q, x | deschisă puțin, limba sus |

„ch/gh”: h nu se aude (rămâne forma lui c/g). O formă stă cel puțin 60 ms (altfel se lipește de vecina ei).

### Cele trei feluri

1. **Vocea înregistrată, cu momentele literelor** (ElevenLabs, „with timestamps”: `<cheie>.json` cu `characters`,
   `character_start_times_seconds`, `character_end_times_seconds`): fiecare literă primește forma ei, exact.
2. **Vocea înregistrată, fără momente:** amplitudinea fișierului (WebAudio, `niveluriAudio`) deschide și închide gura.
3. **După text** (acum, fără credite de voce): ~13 caractere pe secundă (8 la cântat); vocalele țin mai mult (1,25),
   consoanele mai puțin (0,85), spațiul 0,7; pauze cu gura închisă la punctuație: virgulă 0,22 s, punct/!/? 0,45 s,
   „…” 0,6 s, „/” (rândul nou din cântec) 0,4 s. Subtitrarea e mereu disponibilă (CC), cu cuvântul de acum colorat la 6–8 ani.

Când apare o voce în `voci.json`, replica ia durata fișierului și pista lui; până sosesc momentele literelor, pista din
text se întinde pe durata fișierului.

## Regulile de continuitate verificate în cod

`valideaza(ep)` refuză episodul (playerul nu-l deschide), iar `test/teatru.test.js` trece prin toate:

1. **O replică = un singur vorbitor** (`cine`), care e pe scenă, **cu fața spre noi** (nu cu spatele) și **cu fața în
   cadru** (ochii și gura, la 5%, 50% și 95% din replică).
2. **O singură gură deschisă, a vorbitorului.** `guriLa(peScena, replica, t)` dă `X` tuturor, apoi forma replicii doar lui
   `replica.cine`; desenul nu primește gura din altă parte. Testul verifică tot episodul la fiecare 50 ms. Corul de la
   generic nu are vorbitor: nicio gură nu se mișcă.
3. **Gura și mărimea nu se scriu în scene** (cheile interzise de mai sus).
4. **Regula celor 180°:** cine stă pe sol în stânga rămâne în stânga într-o scenă, afară de o trecere declarată (`trece`).
5. **Fără pâlpâit:** aceeași recuzită nu-și schimbă starea mai des de 3 ori pe secundă; flacăra lui Kooli și sclipiciul
   sunt mișcări lente, nu blițuri.
6. Doar personaje, locuri, emoții, gesturi, mișcări, recuzită, muzici și sunete din catalog; fără emoji în replici.
7. Proporțiile sunt fixe (din catalog), ochelarii lui Kooli nu se scot, ce ține fiecare în mână stă în aceeași mână.

## Cum adaugi un episod

1. Scrie scenariul cadru cu cadru (ca în `docs/desene-animate.md` §5–§6), cu cine vorbește și ce fac ceilalți.
2. Creează `public/js/teatru/episoade/<id>.json` (formatul de mai sus) și trece-l în `EPISOADE` din `catalog.mjs`
   (`id`, `titlu`, `serie`, `varsta`, `minute`, `nr`).
3. Dacă îți trebuie un loc, o bucată de recuzită sau un gest nou: desenează-l în `fundaluri.mjs` / `papusi.mjs` și
   adaugă-l în lista lui din `catalog.mjs`.
4. Verifică: `node --test test/teatru.test.js` (episodul trece prin `valideaza` și prin regula gurilor).
5. Uită-te la el în aplicație (contul demo, în dezvoltare): sari prin capitole, pe telefon și pe calculator.
6. Lista replicilor: `node scripts/teatru-replici.mjs` și lipește-o mai jos, la „Replicile de înregistrat” (testul cere ca
   fiecare replică să fie aici).

## Vocile

Fișierele: `public/audio/teatru/<personaj>/<cheie>.mp3` (+ `<cheie>.json`, momentele literelor), unde `<cheie>` e
`cheieReplica(personaj, text)` (cyrb53, 14 cifre hexa): dacă textul se schimbă, cheia se schimbă și replica cere o
înregistrare nouă. Apoi cheia intră în `public/audio/teatru/voci.json`:
`{ "voci": { "<cheie>": { "d": 2.84, "al": true } } }`. Vocile se generează cu ElevenLabs, modelul multilingv, cu
„with timestamps”, din `scripts/teatru-replici.mjs --json` (scriptul de generare se scrie când avem credite).

| Personaj | Vocea | Stare |
|---|---|---|
| **Kooli** | **Geo** (Povestitorul, vocea de băiat din povești), `flT7eoDJclYSobTEQL4e` | hotărât de Flavian, 30.12.2026 (nu e vocea din lecții) |
| Zum (ea) | Madie, `QGk6UMZazFYyWEsvSHfA`, cu tonul ridicat (personaj mic) | hotărât de Flavian (30.12.2026) |
| Bombănel | Bogdan (melancolic), `5asM3ZxsegvXfXI5vqKQ`, cu tonul ridicat (voce de copil) | hotărât de Flavian (30.12.2026) |
| Ana | Amalia, `1D1BR2SGxr72ra3HeuvX` | hotărât de Flavian (30.12.2026) |
| Matei | Mihai Andrei, `tdTvP98xlO1jnpK9k3dS`, cu tonul ridicat (voce de copil) | hotărât de Flavian (30.12.2026) |
| Inimi | Antonia, `3z9q8Y7plHbvhDZehEII` | vocea existentă |
| Bufi | Vasile Poenaru, `9nKRcmsd1bEJbszIZ2HO` | vocea existentă |
| Ursi (adult, bucătarul orașului) | Livox Resonance, `em7RVQKNquZP4In6lbBA`, groasă și caldă | hotărât de Flavian (30.12.2026) |
| Banu | Ciprian Pop, `h3aQ5g69oxB0wpernpfx` | vocea existentă |
| Bipo (ea, bibliotecara) | vocea ei de acum (Corina Ioana) | nu apare în primele două episoade |
| Sclipi | — | nu are voce: în „Mărțișorul pierdut”, cadrul 22, replica o spune **Bufi** și Sclipi nu apare (cum scrie în scenariu) |

Genericul („Se-aprinde-o lumină, e Kooli, e Kooli! / Cu Zum, zbâr-zum, prin Orașul Isteț!”) e acum doar melodia, cu
versurile în subtitrare; cine îl cântă (corul copiilor sau Kooli) e de hotărât.

## Replicile de înregistrat

Înregistrate (30.12.2026): **toate cele 48 de replici** din primele două episoade (toate personajele), în
`public/audio/teatru/<cine>/<cheie>.mp3`, trecute în `public/audio/teatru/voci.json` (durata). Matei se generează cu Mihai
Andrei și apoi i se ridică tonul cu ffmpeg (la fel pentru orice replică nouă, ca să sune identic):
`-af "asetrate=44100*1.26,aresample=44100,atempo=0.8333,silenceremove=start_periods=1:start_threshold=-50dB" -ac 1 -b:a 64k`.
Zum (Madie): `asetrate=44100*1.35,aresample=44100,atempo=0.8,` în fața lui `silenceremove`. Bombănel (Bogdan):
`asetrate=44100*1.2,aresample=44100,atempo=0.8333,` în fața lui `silenceremove`. Ana și Ursi: doar `silenceremove` și
aceleași `-ac 1 -b:a 64k`. Cântecelele (Inimi, Ana) se generează cu eticheta `[singing]` în fața textului, fără „/”; cheia se
calculează din textul din episod, cu „/”. Un cântecel repetat are aceeași cheie și se înregistrează o dată.

Generat cu `node scripts/teatru-replici.mjs`. Cântecelul repetat se înregistrează o dată.

### Norul care bombănea (3–6 ani): 25 replici

| Personaj | Replici | Vocea |
|---|---|---|
| Ana | 3 | Amalia (voce de desene animate; hotărârea lui Flavian, 30.12.2026) (`1D1BR2SGxr72ra3HeuvX`) |
| Matei | 3 | Mihai Andrei cu tonul ridicat, voce de copil (hotărârea lui Flavian, 30.12.2026) (`tdTvP98xlO1jnpK9k3dS`) |
| Bombănel | 7 | Bogdan (melancolic) cu tonul ridicat, voce de copil (hotărârea lui Flavian, 30.12.2026) (`5asM3ZxsegvXfXI5vqKQ`) |
| Kooli | 5 | Geo (Povestitorul, vocea de băiat din povești; hotărârea lui Flavian, 30.12.2026) (`flT7eoDJclYSobTEQL4e`) |
| Zum | 2 | Madie cu tonul ridicat, voce de personaj mic (hotărârea lui Flavian, 30.12.2026) (`QGk6UMZazFYyWEsvSHfA`) |
| Inimi | 5 | Antonia (`3z9q8Y7plHbvhDZehEII`) |

| Cadrul | Cine | Replica | Cheia |
|---|---|---|---|
| 2 | Ana | Mai punem un turn! Unul înalt! | `178d1c6abbddbe` |
| 3 | Matei | Gata! E cel mai frumos castel! | `049b8c42a3f4dc` |
| 4 | Bombănel | Hmmf. Castel… Nimeni nu m-a chemat. | `1782b9aaefff16` |
| 6 | Ana | Ooo! Castelul nostru! | `0b2f0b022bba5d` |
| 7 | Matei | De ce plouă doar pe noi? | `0c0c0869e05fb6` |
| 8 | Kooli | Hmm… Ploaia asta pare supărată. Hai să aflăm! | `11a0870cd32753` |
| 9 | Zum | Zbâr-zum! Bombănel, de ce ne-ai stricat castelul? | `111a414fc9626a` |
| 10 | Bombănel | Nu știu! Sunt… sunt… hmmf! | `095344e2a474a1` |
| 11 | Kooli | Uite! O flacără invers! Nu e amuzant? | `1da88c59041ea7` |
| 12 | Bombănel | Nu e amuzant deloc! | `1b8a32e382a542` |
| 13 | Inimi | Bună, Bombănel. Uneori nu știm cum se numește ce simțim. Te ajut? | `0577e4aebc6fe6` |
| 14 | Inimi | Vesel… trist… supărat. Tu cum te simți? | `0824d40a48d0c1` |
| 15 | Kooli | Tu ce crezi? Cum se simte Bombănel? | `0b4b93f72b415c` |
| 16 | Bombănel | Supărat. Asta sunt. Supărat! | `0a96369fb507ae` |
| 17 | Inimi | Și de ce ești supărat? | `04ed976848e31c` |
| 18 | Bombănel | Toți se joacă jos. Eu sunt sus, singur. Nimeni nu m-a chemat. | `05747b90dbb825` |
| 19 | Inimi | Când suntem supărați, respirăm încet. Mirosim floarea… și suflăm în lumânare. | `1857da08f81d87` |
| 20 | Kooli | Ehei! Nu în mine, Zum! Eu sunt o flacără adevărată! | `0cf24e81c7870a` |
| 21 | Inimi (cântat) | Când sunt supărat, mă opresc, / respir încet și spun ce simt! | `14d8eccc85db79` |
| 22 | Bombănel | Ana! Matei! Iertați-mă pentru castel. Pot să mă joc și eu? | `0269f457fec4cf` |
| 23 | Ana | Da! Și știi ce? Nisipul ud e mai bun de construit! | `0f4697af1d254f` |
| 25 | Matei | Uite, Bombănel! Turnul ăsta e al tău! | `0a6903fb8e9ac7` |
| 26 | Bombănel | Hmmf… adică… mulțumesc! | `0fd67a07098617` |
| 27 | Kooli | Azi am aflat că, atunci când ești supărat, respiri încet și spui ce simți. Tu ce faci când ești supărat? | `0cd42212fbeab2` |
| 27 | Zum | Zbâr-zum! Pe mâine! | `1e6a0a356d4714` |

### Mărțișorul pierdut (6–8 ani): 23 replici

| Personaj | Replici | Vocea |
|---|---|---|
| Ana | 7 | Amalia (voce de desene animate; hotărârea lui Flavian, 30.12.2026) (`1D1BR2SGxr72ra3HeuvX`) |
| Kooli | 5 | Geo (Povestitorul, vocea de băiat din povești; hotărârea lui Flavian, 30.12.2026) (`flT7eoDJclYSobTEQL4e`) |
| Bufi | 3 | Vasile Poenaru (`9nKRcmsd1bEJbszIZ2HO`) |
| Ursi | 1 | Livox Resonance, groasă și caldă (hotărârea lui Flavian, 30.12.2026) (`em7RVQKNquZP4In6lbBA`) |
| Matei | 2 | Mihai Andrei cu tonul ridicat, voce de copil (hotărârea lui Flavian, 30.12.2026) (`tdTvP98xlO1jnpK9k3dS`) |
| Banu | 2 | Ciprian Pop (`h3aQ5g69oxB0wpernpfx`) |
| Zum | 3 | Madie cu tonul ridicat, voce de personaj mic (hotărârea lui Flavian, 30.12.2026) (`QGk6UMZazFYyWEsvSHfA`) |

| Cadrul | Cine | Replica | Cheia |
|---|---|---|---|
| 2 | Ana | Încă unul și sunt cinci! Pentru mama, bunica, Bufi, Ursi și Zum. | `0804796a6b0318` |
| 3 | Kooli | Unu, doi, trei, patru, cinci! | `06ad1ddab2461a` |
| 4 | Ana | Hai! Întâi mergem la bibliotecă, la Bufi. | `0720a6896cbcd1` |
| 5 | Bufi | Mulțumesc, Ana! Un mărțișor înseamnă că vine primăvara. | `09dacc5d778e08` |
| 6 | Ursi | Frumos! Îl port lângă inimă, ca să-mi aducă o primăvară bună. | `0f1eff2bea74fa` |
| 7 | Matei | Ana! Vino să ne dăm! | `0735a5a33f4d10` |
| 8 | Banu | Bună dimineața! Câte mărțișoare ai făcut? | `0f03d0a5eff3c6` |
| 9 | Ana | Am făcut cinci. Am dat două. Trebuia să mai am trei. Am doar două! Lipsește unul! | `15a36f18778f25` |
| 10 | Kooli | Cinci minus două fac trei. Dar avem două. Hai să aflăm unde l-ai pierdut! | `11a1bb5a2aba12` |
| 11 | Banu | Când pierd o monedă, refac drumul în ordine. Unde ai fost întâi? | `1bc3ecf7ecf2a0` |
| 12 | Kooli | Ne ajuți? Unde a fost Ana întâi? Apoi? Apoi? | `01501d22e5df30` |
| 13 | Ana | Biblioteca, Ursi, parcul, piața! În parc mi-am legat șiretul! | `0d1616e708f30e` |
| 15 | Matei | Sub bancă nu e. E doar o mănușă. | `0443374aed4e5e` |
| 16 | Kooli | Pe bancă nici atât. Doar zăpadă! | `1f73c32a2ef08d` |
| 17 | Ana | Zum? Ce ai la gât? | `1cb15044edc203` |
| 18 | Zum | L-am găsit lângă bancă… Era atât de frumos… Am crezut că e al nimănui. Dar știam că e al tău. Iartă-mă, Ana. | `0d74559675874e` |
| 19 | Ana | Mulțumesc că mi-ai spus adevărul. Și știi ceva? Al cincilea era pentru tine! | `0997241a293f01` |
| 20 | Zum | Zbâr-zum! Primul meu mărțișor! | `0ddccddacdaceb` |
| 21 | Bufi | Știți de ce e alb și roșu? Albul e iarna care pleacă, roșul e primăvara care vine. Îl purtăm câteva zile, apoi îl agățăm într-un pom înflorit. | `0b6690f5662554` |
| 22 | Bufi | Știai că ghiocelul înflorește chiar prin zăpadă? | `11d8e5430244b9` |
| 23 | Ana (cântat) | Pas cu pas, în ordine, / găsim ce-am pierdut! | `0ff9a62fd149a6` |
| 24 | Kooli | Azi am aflat că, dacă pierdem ceva, refacem drumul în ordine. Și că mărțișorul e semnul primăverii. Tu cui ai da un mărțișor? | `08e75dcfc5a4db` |
| 25 | Zum | Zbâr-zum! Pe mâine! | `1e6a0a356d4714` |

## Exportul video (MP4 pentru YouTube)

Același episod se poate scoate ca film, fără alt program de animație:

- **În browser, acum (doar pentru noi):** pe `localhost`, adaugă `?inregistrare=1` la adresa aplicației de acasă; în
  player apare ⏺. Playerul pornește de la început, cu pauzele de participare trecute singure și subtitrarea desenată în
  imagine, și înregistrează pânza (`canvas.captureStream(30)`) plus sunetul (`MediaStreamDestination` din `sunet.js`) cu
  `MediaRecorder` (MP4/H.264 unde browserul îl are, altfel WebM/VP9). La final se descarcă fișierul. Înregistrarea
  merge în timp real (5 minute pentru un episod).
- **Pe server, mai târziu (calitate fixă, 1080p sau 4K):** `stareLa(t)` e o funcție de timp, deci un script poate desena
  cadru cu cadru (Playwright sau node-canvas, la 30 de cadre pe secundă), poate pune vocile la `t0` al fiecărei replici
  și muzica, apoi le lipește cu `ffmpeg`. Nu e scris încă; nu cere nimic nou de la motor.

## Comutatorul

`desene` în `server/produse.js` (variabila `DESENE` pe Render, `da` sau `nu`, are întâietate; altfel comutatorul din
platformă, cardul „🧸 Produsele noi”). **Oprit implicit.** În dezvoltare (nu pe Render și nu cu `SEED_DEMO=0`), conturile
demo (`@demo.skoolplay.ro`, din școala demo) îl văd și cu el oprit, ca să se poată testa. `DESENE=nu` oprește tot.
Aplicația află din `/api/familie/eu` (`desene: true`).

Pornit local: `DESENE=da node server/index.js` (și `ACASA_MICI=da` pentru /mici).

## Ce urmează

- Vocile (când avem credite), apoi scriptul de export pe server.
- Episoadele de 7 minute pentru 6–8 ani (formatul complet „Kooli Fulger”); acum „Mărțișorul pierdut” are 5 minute, ca
  în scenariu.
- Un joc scurt după episod (§3.4), legat de ce s-a întâmplat.
- Hotărârile lui Flavian din `docs/desene-animate.md` §9 (vocile care lipsesc, Ana și Matei, stilul 2D, numele pe corp).
