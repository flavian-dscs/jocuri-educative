# Analiza vitezei sKOOLplay pe dispozitive slabe și internet slab

Data: 22 decembrie 2026 · Versiunea analizată: `jocuri-v121` (service worker) · Nu am modificat niciun fișier din aplicație.

---

## Partea 1. Pe scurt

Am pornit aplicația pe calculator și am simulat un dispozitiv slab: **internet de 1,6 Mbps cu întârziere de 150 ms** (cam ca un 3G bun sau un Wi-Fi de școală aglomerat) și **un procesor de 4 ori mai lent**. Apoi am deschis pe rând paginile principale și am numărat cât se descarcă și cât durează.

**Ce merge bine:**
- Jocurile și paginile se deschid instantaneu a doua oară, fiindcă rămân salvate pe dispozitiv.
- Poveștile de seară, jocurile 3D (orașul, lumea), șahul și lecțiile animate se descarcă **doar când sunt deschise**, nu de la început.
- Procesorul nu e problema principală: calculele din pagini sunt rezonabile. **Problema principală e cât se descarcă.**

**Cele 5 probleme mari, în ordinea importanței:**

1. **Calculatorul de la tablă încearcă să descarce toată platforma: 6 GB, adică 178.352 de fișiere.** Pornește singur la 4 secunde după ce intră învățătorul și include toate vocile înregistrate (174.373 de fișiere audio). În primele 50 de secunde am văzut **14.441 de descărcări (243 MB)**. Pe internetul școlii asta blochează rețeaua pentru toată clasa. În plus, din cauza unei erori, descărcarea o ia de la capăt la fiecare clic în meniu. Și pentru că versiunea aplicației se schimbă des (de 123 de ori în ultimele 7 zile), tot ce s-a descărcat se șterge și se descarcă din nou.
2. **Serverul nu „împachetează” (nu comprimă) fișierele.** Codul paginilor ar putea circula de 3–4 ori mai mic. Am încercat cu compresia pornită: pagina pentru familie se încarcă în **2,3 s în loc de 5,2 s**, iar jocul Quiz Arena apare pe ecran în **2,9 s în loc de 6,5 s**. E cea mai ușoară îmbunătățire: câteva rânduri de cod.
3. **Lista „Lecții animate” descarcă toate cele 935 de lecții ca să le arate titlurile:** 973 de fișiere, 7,8 MB. Pe internet slab, **lista apare abia după 45 de secunde**. Cu o listă scurtă de titluri pregătită dinainte (24 KB), ar apărea în 2–3 secunde.
4. **Înainte de exerciții, copilul așteaptă 13 secunde.** Băncile de întrebări (33 de fișiere, 1,4 MB) se descarcă pe rând, una după alta, toate clasele și toate materiile. Descărcate în paralel și comprimate, durează 2,8 s. Dacă s-ar descărca doar cele pentru clasa copilului, ar fi și mai puțin.
5. **Imaginile animate ale profesorilor-mascote sunt foarte mari:** 300–590 KB fiecare, adică 54 MB în total. La începutul fiecărei lecții se descarcă 6 dintre ele (**2,1 MB**), iar Kooli de pe ecranul de start are 329 KB. Pot fi făcute de 3–5 ori mai mici, fără diferență vizibilă.

**Ce recomand, în ordine:**
- **Săptămâna aceasta, cu efort mic:** pornim compresia pe server (punctul 2) și oprim descărcarea automată a celor 6 GB (punctul 1). La pornire se descarcă doar paginile și jocurile, adică vreo 15 MB comprimat. Vocile se descarcă doar pentru clasa aleasă și doar când învățătorul apasă butonul.
- **Apoi:** o listă scurtă pentru lecțiile animate (punctul 3), băncile de întrebări descărcate în paralel și doar pentru clasa copilului (punctul 4), imaginile mascotelor micșorate (punctul 5).
- **Mai târziu:** salvarea mai „inteligentă” a fișierelor pe dispozitiv, ca la a doua vizită să nu mai întrebe serverul de fiecare fișier. Și împărțirea în bucăți a celor două fișiere mari de cod, al portalului și al aplicației pentru familie.

Cu primele 4 puncte, deschiderea aplicației pe internet slab scade cam la jumătate. Ecranele cele mai lente (lista de lecții, începutul exercițiilor) devin de 5–15 ori mai rapide. Iar tabla nu mai blochează internetul școlii.

---

## Partea 2. Analiza tehnică

### 2.1 Cum am măsurat

- Server local: `SEED_DEMO=1 PORT=3950 node server/index.js` (bază de date separată în scratchpad). L-am oprit după măsurători, după PID.
- Playwright + Chromium, context nou (cache gol) pentru fiecare pagină. Prin CDP: `Network.emulateNetworkConditions` cu latency 150 ms, 200.000 B/s descărcare (1,6 Mbps) și 94.000 B/s încărcare, plus `Emulation.setCPUThrottlingRate` 4. Am colectat FCP, LCP și long tasks prin `PerformanceObserver`, iar octeții prin `Network.loadingFinished.encodedDataLength`.
- Emularea CDP nu se aplică cererilor făcute de service worker. De aceea, pentru cifrele de rețea am blocat SW-ul (`serviceWorkers: 'block'`) și am măsurat separat ce descarcă SW-ul, cu `PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS`.
- **Experiment de compresie:** un proxy local (scratchpad, port 3961) care comprimă gzip nivel 6 răspunsurile text, pus în fața aceluiași server. **Experiment de latență:** un proxy care adaugă 300 ms la fiecare cerere (port 3962). Acesta afectează și cererile SW-ului, deci arată costul revalidărilor la a doua vizită.
- Limite: CPU 4x pe o mașină rapidă e mai rapid decât o tabletă Android veche reală, care e de 6–10x. Serverul local e HTTP/1.1, pe Render probabil HTTP/2. Cifrele de timp sunt comparative, nu absolute.

### 2.2 Antetele HTTP ale serverului

`server/index.js:142`: `express.static(PUBLIC, { extensions: ['html'], maxAge: '1h' })`.

```
GET /js/familie.js  (Accept-Encoding: gzip, br)
Cache-Control: public, max-age=3600
ETag: W/"6d752-1a29c90af43"
Content-Length: 448338          <- fără Content-Encoding: nu există compresie
```

- **Compresie:** lipsește. Nu există middleware `compression`.
  > Trebuie verificat pe serverul real dacă Render comprimă la marginea rețelei: `curl -sI -H 'Accept-Encoding: gzip, br' https://<domeniu>/js/familie.js | grep -i content-encoding`. Dacă nu apare nimic, compresia lipsește și în producție.
- **Cache:** 1 oră pentru tot, cu ETag slab și Last-Modified. Nu există URL-uri versionate. SW-ul ignoră oricum `max-age`, pentru că cere tot cu `cache: 'no-cache'`.
- `/api/*` are `no-store`. E corect.

### 2.3 Rezultate măsurate (cache gol, 1,6 Mbps / 150 ms / CPU 4x)

| Pagina | Cereri | Transferat | FCP | LCP | `load` | Rețea liniștită | Long tasks (max) |
|---|---|---|---|---|---|---|---|
| `/` portal, ecran de login | 64 | 948 KB (+1.056 KB descărcați de SW la instalare) | 2,1 s | 6,1 s | 4,9 s | 6,6 s | 4 (422 ms) |
| `/` portal, învățător logat | 73 | 808 KB | 1,9 s | 6,4 s | 4,7 s | 5,9 s | 4 (244 ms) |
| ↳ SW în primele ~50 s după login | **14.441** | **243 MB** | – | – | – | – | – |
| `/familie.html` (părinte logat) | 30 | 871 KB | 1,0 s | 5,4 s | 5,2 s | 5,9 s | 4 (244 ms) |
| `/familie?copil=…` (ecranul copilului) | 48 | 896 KB | 1,0 s | 6,2 s | 5,2 s | 7,0 s | 6 (260 ms) |
| ↳ + încărcarea băncilor de întrebări (`incarcaMotor`) | +33 | +1,55 MB | – | – | – | **+13,3 s** | – |
| `/games/quiz-arena/index.html` | 37 | 1.303 KB | **6,5 s** | 6,5 s | 7,0 s | 7,8 s | 3 (227 ms) |
| `/tema` (fără cod: ecranul de cod) | 6 | 100 KB | 0,7 s | 0,75 s | 1,3 s | 1,8 s | 3 (332 ms) |
| `/lectie-animata.html?l=cl1-adunare-100-cu` | 29 | 2.542 KB | 2,6 s | 3,8 s | 1,9 s | 14,6 s | 3 (257 ms) |
| `/lectie-animata.html` (lista lecțiilor) | **973** | **7.815 KB** | **44,8 s** | 44,8 s | 2,9 s | 46,2 s | 5 (**893 ms**), DOM 4.402 noduri |

**Cu compresia gzip pornită** (același test, prin proxy):

| Pagina | Transferat | FCP | LCP | `load` |
|---|---|---|---|---|
| `/` login | 948 → **432 KB** | 2,1 → **1,3 s** | 6,1 → **3,7 s** | 4,9 → **2,5 s** |
| `/familie.html` | 871 → ~300 KB (familie.js 438 → 116 KB, HTML 118 → 24 KB) | 1,0 → **0,54 s** | 5,4 → **2,5 s** | 5,2 → **2,3 s** |
| Quiz Arena | 1.303 → **554 KB** | 6,5 → **2,9 s** | 6,5 → **2,9 s** | 7,0 → **3,4 s** |
| Băncile de întrebări, încărcate pe rând (ca acum) | 1,42 MB → 447 KB | | | 13,3 → 8,4 s |
| Băncile, **în paralel** (`async=false`), fără compresie | | | | 13,3 → 7,6 s |
| Băncile, **în paralel + gzip** | | | | 13,3 → **2,8 s** |

**A doua vizită cu SW-ul activ și 300 ms latență pe cerere** (proxy de latență):

| Pagina | Prima vizită | A doua vizită | Observație |
|---|---|---|---|
| `/familie?copil=…` (SW activ) | 1.333 KB, `load` 2,19 s, LCP 3,22 s | 27 KB, dar **36 de cereri de revalidare** prin SW, `load` **1,87 s**, LCP 2,86 s | Doar cu ~15% mai rapid, deși se transferă de 50 de ori mai puțin. Fiecare fișier așteaptă un drum dus-întors la server. |
| Quiz Arena (pagina nu e controlată de SW, `max-age=1h`) | `load` 2,28 s | `load` **0,17 s** | Așa ar trebui să arate a doua vizită peste tot. |

**Costul CPU (CPU 4x, fără limită de rețea):** scriptul și layout-ul durează 0,5–1,2 s pe pagină. Evaluarea tuturor celor 33 de bănci durează 0,48 s (ScriptDuration 0,16 s). Lista lecțiilor animate are cel mai lung task: 893 ms, cu 4.402 noduri DOM. Concluzie: **rețeaua domină, nu procesorul**, cu excepția listei de lecții.

### 2.4 Cele mai mari fișiere (brut / gzip-9)

| Fișier | Brut | gzip | Când se încarcă |
|---|---|---|---|
| `vendor/three/three.module.min.js` | 691 KB | 171 KB | La cerere (oraș, lume, culori, traseu): OK |
| `js/familie.js` | 448 KB | 117 KB | **La pornirea aplicației pentru familie**, plus instalarea SW pe orice pagină |
| `games/shared/banca-cp.js` | 142 KB | 33 KB | La fiecare joc și la exercițiile oricărui copil, inclusiv clasa a IV-a |
| `audio/kooli/texte/M/chei.bin` | 162 KB | ~162 KB (hash-uri, nu se comprimă) | La fiecare joc și când se încarcă băncile |
| `games/shared/planse/*.json` (16 fișiere) | 73–127 KB fiecare | 21–43 KB | La cerere |
| `familie.html` (119 KB din 120 KB sunt CSS inline) | 120 KB | 24 KB | La fiecare navigare (SW network-first) |
| `games/shared/banca-extracurricular.js` | 114 KB | 38 KB | La toate jocurile și băncile |
| `games/shared/joc.js` | 92 KB | 29 KB | La toate jocurile |
| `js/noapte/c*-*.js` (36 de fișiere) | 66–91 KB | 22–31 KB | La cerere: OK |
| `js/lectie-animata.js` | 83 KB | 26 KB | Lecții animate |
| `css/app.css` | 82 KB | 17 KB | Portal |
| `js/lectii-animate/index.mjs` | 48 KB | ~10 KB | **Pe ecranul de login al portalului** (importat static din `views/azi.js`) |
| `img/logo/skoolplay.webp` (720×746, afișat la 230 px) | 131 KB | – | Login portal |
| `img/mascote/emotii/*.webp` (156 de fișiere animate, 320×320, 30 de cadre) | **293–594 KB fiecare, 54 MB total** | – | 6 bucăți la începutul fiecărei lecții (`preincarca`), `kooli-salut` pe ecranul de start la familie |
| Fonturi (6 × woff2) | 12–22 KB | – | OK |

**Grafurile de module statice (încărcate la pornire):**

| Intrare | Module | Brut | gzip | brotli |
|---|---|---|---|---|
| `js/app.js` (portal, **chiar și pe ecranul de login**) | 53 | 661 KB | 216 KB | 194 KB |
| `js/familie.js` | 19 | 689 KB | 200 KB | 168 KB |
| `js/lectie-animata.js` | 11 | 223 KB | 68 KB | 59 KB |

`app.js` importă static toate cele ~25 de view-uri (platform, licențe, evaluare, atelier, ședințe…), deci ecranul de login descarcă tot portalul.

**Băncile de întrebări** (`SCRIPTURI` din `familie.js:18`, `tema.html:204` și cele ~27 de `<script>` sincron din `<head>` la fiecare joc din `games/*/index.html`): **33 de fișiere, 1.417.783 B brut, 446.905 B gzip, 402.805 B brotli.** Toate clasele (CP–IV), toate materiile și opționalele se încarcă **secvențial** (`reduce(p.then(...))`). În `familie.js` (rândurile 3017, 3088, 3512), `incarcaMotor()` e chemat doar pentru sunete (`// sunetele`), adică se descarcă 1,4 MB pentru `joc.js`.

**Minificare** (esbuild, testat în scratchpad):

| Fișier | gzip | min+gzip | Câștig |
|---|---|---|---|
| `familie.js` | 118 KB | 94 KB | −20% |
| `joc.js` | 28,8 KB | 19,7 KB | −32% |
| `app.js` | 10,9 KB | 8,8 KB | −19% |
| `app.css` | 17,6 KB | 15,8 KB | −10% |

Câștigul e real, dar de câteva ori mai mic decât cel adus de compresie.

**Audio:** 174.373 de fișiere mp3, 5,89 GB, toate **64 kbps mono 44,1 kHz**. Media e 34 KB pe fișier. Pentru voce sunt suficienți 32 kbps la 22–24 kHz, ceea ce înjumătățește dimensiunea. Numele fișierelor sunt hash-uri (`3033984acaec61.mp3`), deci sunt ideale pentru cache „imutabil”. În lecție, fiecare propoziție se descarcă abia când trebuie spusă: `player.src = srcVoce(...)` în `lectie-animata.js:156`, fără preîncărcarea propoziției următoare.

### 2.5 Service worker-ul (`public/sw.js`) și descărcarea pentru „fără internet”

**Strategia actuală:**
1. La instalare se descarcă `ESENTIALE`: 36 de fișiere, ~1 MB necomprimat, inclusiv `familie.js` (448 KB), pe orice pagină, chiar și pe login-ul portalului. Pe primul acces, asta concurează cu pagina însăși.
2. La `fetch`, pentru orice GET non-API: `fetch(req, { cache: 'no-cache' })`, adică **network-first cu revalidare obligatorie**. Cache-ul e folosit doar când rețeaua cade complet. Consecințe:
   - A doua vizită plătește un drum dus-întors pentru fiecare fișier: 36 pentru familie, 62 pentru portal. Măsurat: doar ~15% mai rapid decât prima vizită.
   - **Pe „internet foarte slab dar nu căzut”**, `fetch` nu are timeout, deci pagina așteaptă după rețea chiar dacă are totul în cache. Acesta e scenariul cel mai frecvent în școli.
3. La `activate`, se **șterg toate cache-urile** care nu au numele versiunii curente. Numele s-a schimbat de 123 de ori în 7 zile (`git log -- public/sw.js`). Deci tot conținutul descărcat pentru offline se pierde la fiecare publicare.

**Descărcarea „Pregătește pentru fără internet”:**
- `GET /api/offline/fisiere` întoarce **178.352 de URL-uri (5,99 GB)**: mp3 174.373 (5,89 GB), webp 205 (55 MB), mjs 1.800 (24 MB), json 1.566 (13,7 MB), js 166 (6,8 MB). **Răspunsul JSON are el însuși 10,5 MB** (1,95 MB gzip), fără compresie.
- SW-ul le descarcă câte 8 deodată, cu `cache: 'no-cache'`, și le pune în Cache Storage.
- `pregatesteAutomat()` e chemat în `render()` din `app.js:243`, adică **la fiecare navigare** a unui utilizator care nu e superadmin. Pornește după 4 s dacă nu s-a terminat azi.
- **Eroare:** `offline.js` renunță la ascultare după 120 s (`setTimeout(... gata(false), 120_000)`) și nu marchează ziua. Cum descărcarea de 6 GB nu se termină niciodată în 120 s, **la fiecare clic în meniu după 2 minute se pornește încă o descărcare completă** în SW, posibil în paralel cu cea veche.
- **Spațiu:** 6 GB depășesc cota Cache Storage pe tablete și telefoane cu spațiu liber puțin. `c.put` eșuează în tăcere pentru fiecare fișier, iar a doua zi totul se reia.
- **Măsurat:** în ~50 s după login-ul învățătorului, SW-ul a făcut 14.441 de cereri (243 MB) pe localhost. Pe 1,6 Mbps, 6 GB înseamnă ~8,5 ore de descărcare continuă **pe zi**, plus revalidările: 178k cereri ÷ 8 × 150 ms ≈ 56 de minute numai din latență, chiar dacă totul ar fi 304.

### 2.6 Lucru greu la pornire

- **Lista lecțiilor animate** (`lectie-animata.js`, `alegeLectia`, ~rândul 1323): `Promise.all(LISTA.map((id) => import(...)))` importă **935 de module** (7,07 MB brut, 2,6 MB gzip) doar pentru `id`, `titlu`, `materie`, `clasa` și `mascota`. Același JSON, extras, are 116 KB brut și 24 KB gzip. Apoi se randează 935 de carduri (4.402 noduri DOM, task de 893 ms la CPU 4x). Ajung aici linkul „Lecții animate” din meniul portalului (`app.js:418`) și dala „Lecții animate” de la familie (`familie.js:3829`).
- **Băncile de întrebări:** încărcare secvențială și completă (vezi 2.4).
- **Jocurile:** ~27 de `<script>` sincron în `<head>`, deci nimic nu apare pe ecran până nu se descarcă toate (FCP 6,5 s).
- **Imaginile mascotelor:** `preincarca(LECTIE.mascota)` descarcă toate stările animate ale profesorului (6 × ~350 KB) imediat la începutul lecției. Pe 1,6 Mbps, asta ocupă linia ~10 s, exact când ar trebui să vină prima voce.
- `emoji-rezerva.js`: pe ecranele vechi pune un `MutationObserver` pe tot `body`, cu `subtree` și `characterData`. E acceptabil, dar e de urmărit pe tablele foarte vechi. Pe ecranele noi iese imediat.
- **Fără probleme:** `three.js`, poveștile de seară, șahul și orașul se încarcă la cerere. Procesarea băncilor e ieftină (0,48 s la CPU 4x).

---

## Partea 3. Planul de optimizare, în ordinea priorității

Prioritate = (impact pe dispozitiv slab / internet slab) ÷ (efort + risc).

### P1. Oprirea descărcării automate de 6 GB și corectarea buclei · impact foarte mare · efort mic · risc mic
- **Ce:**
  - `fisiereOffline()` să **excludă implicit `/audio/`**.
  - Vocile să se descarce doar la cerere și doar pentru clasa sau lecțiile alese, de exemplu `/api/offline/fisiere?clasa=2&voci=1`.
  - `pregatesteAutomat()` să ruleze o singură dată pe sesiune, nu din `render()`. Să nu ruleze când `navigator.connection?.saveData` e activ sau `effectiveType` e `2g`/`3g`.
  - Ziua să se marcheze și când SW-ul termină după cele 120 s, sau să existe un marcaj „în curs” în localStorage.
  - În SW, un lacăt (`if (inCurs) return`) ca să nu ruleze două descărcări deodată.
  - Comprimarea răspunsului `/api/offline/fisiere`.
- **De ce:** am măsurat 14.441 de cereri și 243 MB în primele 50 s după login. Descărcarea nu se termină niciodată și se repornește la fiecare navigare, așa că saturează internetul clasei.
- **Câștig estimat:** de la 6 GB (teoretic, pe zi) la ~100 MB brut (~66 MB, cu 11 MB text gzip și 55 MB imagini) pentru setul fără voci. Cu imaginile din P6 micșorate, ~25 MB. Lățimea de bandă a școlii rămâne liberă pentru pagini.
- **Fișiere:** `server/index.js` (`fisiereOffline`, ruta `/api/offline/fisiere`), `public/js/offline.js`, `public/js/app.js:243`, `public/sw.js` (handler-ul `message`).

### P2. Compresie gzip/brotli pe server · impact mare · efort foarte mic · risc mic
- **Ce:** întâi verificăm producția cu `curl -I` (2.2). Dacă lipsește, adăugăm pachetul `compression` înainte de `express.static`, cu filtru pentru tipurile text (js, mjs, css, html, json, svg) și fără mp3, webp, woff2 și `.bin`. Varianta mai bună: precomprimare la build (`.br`/`.gz` lângă fișiere) servită cu `Content-Encoding`, ca CPU-ul serverului să nu comprime la fiecare cerere.
- **Câștig măsurat:** familie `load` 5,2 → 2,3 s, LCP 5,4 → 2,5 s. Quiz Arena FCP 6,5 → 2,9 s. Login portal 948 → 432 KB. Băncile 1,42 MB → 447 KB. În total, textul aplicației scade de la 33,6 MB la 11,2 MB.
- **Risc:** foarte mic. Atenție la `Vary: Accept-Encoding` (îl pune middleware-ul) și să nu comprimăm `Range`/audio.
- **Fișiere:** `server/index.js`, `package.json`.

### P3. Index ușor pentru lista lecțiilor animate · impact foarte mare pe acel ecran · efort mic · risc mic
- **Ce:** un script (în `scripts/`) generează `lectii-animate/lista.json`, sau extinde `index.mjs` cu `{id, titlu, materie, clasa, mascota}` pentru fiecare lecție. `alegeLectia()` citește doar indexul. Grila se arată pe clase, cu filtrul de clasă deja ales, ca să nu existe 935 de carduri deodată.
- **Câștig măsurat:** 973 de cereri / 7,8 MB / FCP 44,8 s ajung la ~25 de cereri / ~250 KB brut (~24 KB pentru index gzip) / **FCP ~2–3 s**. Dispare și task-ul de 893 ms.
- **Fișiere:** `public/js/lectie-animata.js` (`alegeLectia`), `public/js/lectii-animate/index.mjs`, un script nou de generare.

### P4. Băncile de întrebări: în paralel, doar ce trebuie, nu pentru sunete · impact mare · efort mic → mediu · risc mic → mediu
- **Ce:**
  - **(a)** În `incarcaMotor()` (familie) și în `tema.html:204`: script-uri cu `async = false` adăugate toate deodată, ca să se descarce în paralel și să se execute în ordine. Schimbarea e de 5 rânduri.
  - **(b)** Pe ecranele unde e nevoie doar de sunete (`familie.js` 3017, 3088, 3512), se încarcă doar `joc.js`.
  - **(c)** În jocuri (`games/*/index.html`): `defer` pe script-urile băncilor, ca interfața să apară înainte. Trebuie verificat că script-urile inline ale jocurilor așteaptă `DOMContentLoaded`.
  - **(d)** Pas mai mare: bănci pe clasă, de exemplu `banca-cp.js` (142 KB) doar la CP și `lectii-stiai-4.js` doar la clasa a IV-a. Se încarcă doar banca clasei copilului.
- **Câștig măsurat:**
  - Pe rând, ca acum: **13,3 s**.
  - În paralel: 7,6 s.
  - În paralel + gzip: **2,8 s**.
  - Cu (d), estimat −40–60% din octeți pentru un copil, adică ~1,5–2 s.
- **Fișiere:** `public/js/familie.js` (`SCRIPTURI`, `incarcaMotor`), `public/tema.html`, `public/games/*/index.html`, `public/games/shared/*`.

### P5. Service worker-ul: cache-first pentru fișiere statice, cache-uri care nu se șterg la fiecare versiune · impact mare (a doua vizită, internet „șchiop”) · efort mediu · risc mediu
- **Ce:**
  - **(a)** Pentru navigare (HTML): network-first **cu timeout de 3–4 s**, apoi cache.
  - **(b)** Pentru JS, CSS, imagini și JSON: stale-while-revalidate. Se servește imediat din cache și se actualizează în fundal. Sau cache-first, dacă URL-urile devin versionate (`?v=<hash>` sau nume cu hash).
  - **(c)** Pentru `/audio/` (nume = hash, conținut imutabil): cache-first, într-un cache separat (`jocuri-audio`) care **nu** se șterge la schimbarea versiunii. Pe server, `Cache-Control: public, max-age=31536000, immutable` pentru `/audio/**`.
  - **(d)** Cache-ul de versiune să nu mai șteargă tot: fișierele neschimbate (același ETag) rămân.
  - **(e)** `ESENTIALE` diferențiat: login-ul portalului nu are nevoie de `familie.js`.
- **De ce:** măsurat cu 300 ms latență: a doua vizită la familie face 36 de revalidări și se încarcă în 1,87 s (față de 2,19 s rece). Pagina de joc, servită din cache-ul HTTP, se încarcă în 0,17 s. În plus, cele 123 de schimbări de versiune pe săptămână golesc tot ce era descărcat.
- **Câștig estimat:** a doua vizită de la ~1,9 s la ~0,3–0,6 s pe 3G. Fără nicio așteptare pe Wi-Fi-ul slab al școlii. Fără re-descărcarea zilnică a conținutului offline.
- **Risc:** un utilizator poate vedea versiunea veche până la următoarea deschidere. Se rezolvă cu SWR plus mesajul existent „versiune nouă”, sau cu URL-uri versionate. Trebuie testat atent.
- **Fișiere:** `public/sw.js`, `server/index.js` (opțiunile `express.static` pe directoare).

### P6. Imaginile mascotelor și logo-ul · impact mare pe lecții · efort mic → mediu · risc mic
- **Ce:**
  - Re-encodarea celor 156 de `emotii/*.webp` animate: calitate 60–70, 12–15 cadre în loc de 30, sau 240 px dacă se afișează mai mic. Ținta e ≤100 KB fiecare.
  - `preincarca()` să descarce doar starea de salut și pe următoarea, nu toate 6.
  - Pe `saveData` sau `effectiveType` lent, imaginea statică `-repaus` (15 KB) în locul animațiilor.
  - Logo de 460 px (2× pentru 230 px), estimat ~35 KB în loc de 131 KB.
  - `loading="lazy"` pe cardurile cu imagini din liste lungi.
- **Câștig estimat:** începutul unei lecții, de la 2,1 MB de imagini la ~0,3–0,5 MB, adică −8 s pe 1,6 Mbps. Ecranul de start la familie −250 KB. Login-ul portalului −95 KB. Setul offline −40 MB.
- **Fișiere:** `public/img/mascote/emotii/*`, `public/img/logo/skoolplay.webp`, `public/js/emotii.js`, `public/js/lectie-animata.js:354`.

### P7. Vocile: bitrate mai mic și preîncărcarea propoziției următoare · impact mediu → mare (date mobile) · efort mediu · risc mic
- **Ce:**
  - Re-encodare mp3 64 → **32 kbps mono, 22,05/24 kHz**, cu ffmpeg în lot, păstrând numele fișierelor. Calitatea trebuie verificată la ascultare pe câteva lecții.
  - În `lectie-animata.js`, la pornirea unei propoziții, preîncărcarea următoarelor 1–2 (`fetch` în cache sau `new Audio()` cu `preload='auto'`).
- **Câștig estimat:** −50% la audio (5,9 GB → ~3 GB pe server; fiecare propoziție ~17 KB în loc de 34 KB). Pauzele dintre propoziții pe 3G (≈ 1 RTT + descărcare, adică ~0,3–0,6 s) dispar.
- **Fișiere:** `public/audio/**`, `scripts/` (generarea vocilor), `public/js/lectie-animata.js`, `public/js/kooli.js`.

### P8. Portalul: încărcarea view-urilor la cerere · impact mediu · efort mediu · risc mic → mediu
- **Ce:** în `app.js`, view-urile rare (platform, licențe, utilizare, evaluare, atelier, ședință, invită, teme de sezon) prin `import()` în rută. Ecranul de login încarcă doar `api.js`, `ui.js` și login-ul. `views/azi.js` să nu mai importe static `lectii-animate/index.mjs` (48 KB).
- **Câștig estimat:** login de la 64 de cereri / 661 KB JS brut (216 KB gzip) la ~10–15 cereri / ~60–80 KB gzip. LCP pe login ~1 s mai devreme pe 1,6 Mbps.
- **Fișiere:** `public/js/app.js`, `public/js/views/azi.js`.

### P9. Aplicația pentru familie: `familie.js` și CSS-ul inline · impact mediu · efort mediu → mare · risc mediu
- **Ce:**
  - Mutarea celor 119 KB de CSS din `familie.html` într-un fișier `.css` cacheabil. HTML-ul vine la fiecare navigare, CSS-ul ar rămâne în cache.
  - Împărțirea `familie.js` (448 KB, ~7.000 de rânduri): ecranele părintelui, magazinul și cufărul, jocurile în grup, testele de unitate și muzeul (`muzeu.js`, 56 KB, importat static) devin `import()` la cerere. Multe ecrane folosesc deja acest model.
- **Câștig estimat:** −50–60% din JS-ul de pornire la familie (după gzip, ~200 KB → ~90 KB). Navigarea în aplicație devine mai ieftină.
- **Fișiere:** `public/familie.html`, `public/js/familie.js`, `public/js/muzeu.js`.

### P10. Minificare (build) · impact mic → mediu · efort mediu · risc mediu
- **Ce:** un pas `esbuild --minify` la publicare, într-un dosar `dist/` servit în locul lui `public/`. Codul sursă rămâne lizibil.
- **Câștig măsurat:** încă −20% după gzip la `familie.js`, −32% la `joc.js`, −10% la CSS.
- **De ce mai târziu:** adaugă un pas de build și complică depanarea. Câștigul e de 3–4 ori mai mic decât cel al compresiei. Merită după P2, P4 și P8.

### Ce NU recomand acum
- Rescrierea într-un framework sau bundler complet: e costisitoare și riscantă, iar câștigul se obține cu pașii de mai sus.
- Comprimarea `chei.bin`: sunt hash-uri aleatoare și nu se comprimă. Se poate în schimb încărca doar când e nevoie de voce, nu la deschiderea jocului.
- Înlocuirea WebP: formatul e deja bun. Problema e dimensiunea și numărul de cadre.

### Rezumat câștiguri (1,6 Mbps / 150 ms)

| Ecran | Acum | După P1–P4 (+P6) |
|---|---|---|
| Ecranul copilului la familie (`load`) | 5,2 s | ~2,3 s |
| Începutul exercițiilor (băncile) | +13,3 s | +2,8 s (≈ +1,5 s cu bănci pe clasă) |
| Lista lecțiilor animate (FCP) | 44,8 s | ~2–3 s |
| Joc Quiz Arena (FCP) | 6,5 s | ~2,9 s (≈ 1,5 s cu `defer`) |
| Începutul unei lecții animate (rețea ocupată) | 14,6 s | ~4–5 s |
| Tabla după login (descărcări în fundal) | 178k fișiere / 6 GB, repornite la fiecare navigare | ~2.000 de fișiere / ~25–66 MB, o dată pe zi |

### Cum verificăm după fiecare pas
Scripturile de măsurare sunt în `/tmp/claude-0/s/595191045703/scratchpad/analiza/scripts/`:
- `masoara.js`: pagină cu rețea lentă, CPU 4x, prima și a doua vizită;
- `motor.js` / `motor-paralel.js`: băncile de întrebări;
- `cpu-pagini.js`: costul CPU pe pagină;
- `proxy-gzip.js` / `proxy-lent.js`: experimentele de compresie și de latență.

Rulare: `SWBLOCK=1 BASE=http://localhost:3950 node masoara.js <eticheta> <url> [cookie valoare]`.
