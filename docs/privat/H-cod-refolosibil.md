# H. Ce cod avem deja și cum îl refolosim pentru grădinițele private și after-school-uri

*Analiză a codului existent (27.12.2026), fără cercetare pe web. Prețurile modelelor AI sunt cele din tabelul de prețuri Anthropic de la 10.12.2026. Cursul folosit, aproximativ: 1 USD ≈ 4,6 lei.*

---

## 1. Rezumat

- **Avem deja cam 70% din ce trebuie pentru o grădiniță privată și cam 55% pentru un after-school.**
  - Portalul grădiniței de stat (`server/gradinita.js`, `server/routes/gradinita.js`, `public/js/gradinita/`) are grupe, copii, import din Excel, prezență, anunțuri cu confirmare de citire, cereri de la părinți (absență, învoire, „cine îl ia azi”), meniu cu alergeni, alergii și pagina părintelui fără cont.
  - Raportul zilei cu AI de la învățător (`server/routes/raport-zilnic.js`) e motorul de care avem nevoie. Îl putem scoate într-un modul comun.
- **Ce lipsește la amândouă:**
  - raportul zilei pentru grupă: grădinița nu are încă unul;
  - legătura dintre un copil din centru și contul familiei: azi se leagă doar copiii din clasele școlii;
  - **încasările de la părinți**: taxa lunară, masa după prezență, reducerile. `server/plata.js` știe doar abonamentul Premium al familiei.
- **Ce lipsește doar la after-school:**
  - clasa și școala fiecărui copil;
  - temele pe copil (ce a terminat, ce mai are de făcut acasă);
  - preluarea de la școală;
  - jocurile pornite pe clasa fiecărui copil, deși copiii din aceeași grupă sunt în clase diferite.
- **Jocurile merg deja aproape fără schimbări.** Motorul comun (`public/games/shared/joc.js`) are modul `#acasa`, care primește clasa, materia și numele copilului din adresă. La final trimite rezultatul (corecte, total, răspunsuri) paginii care l-a deschis. After-school-ul poate deschide jocul într-un cadru, pe clasa și materia fiecărui copil, și poate salva rezultatul. Pentru un duel între doi copii din clase diferite, motorul are nevoie de o schimbare mică (o linie de cod, cu un parametru nou).
- **Puntea spre acasă e o tabelă nouă de legătură, fără unirea conturilor.**
  - Copilul din centru primește un cod sau un link, ca la grădiniță. Părintele îl lipește în aplicația pentru familii.
  - Copilul de acasă rămâne cum e: în contul familiei sau în clasa școlii lui, dacă școala folosește sKOOLplay.
  - Rapoartele ajung la părinte pe telefon și pe email prin `anuntaFamilia()`, care există deja.
  - Recomandarea Premium apare doar în zona părintelui, niciodată la copil și niciodată pe tableta centrului.
- **Costul unui raport cu AI, cu setările de azi:** ~0,015–0,025 USD (≈ 7–12 bani) pe Claude Opus 5.6. O grupă de 20 de copii, cu raport în fiecare zi, costă ~6–10 USD pe lună (≈ 30–50 lei). Pe Claude Haiku 5.5 costul ar fi de ~40 de ori mai mic. Alegerea modelului e o decizie de produs (vezi 3.5).
- **Arhitectura propusă:**
  - grădinița privată = același produs `gradinita`, cu o setare `forma = privat` care deschide modulele private;
  - after-school = tip de organizație nou `after_school`, comutator nou `after_school`, pagina `/after-school`;
  - pe server, after-school-ul folosește nucleul grădiniței (tabelele `gr_*`), extins, plus tabele proprii `as_*`;
  - în browser rămân separate: nicio pagină nu încarcă fișierele alteia.
- **Ordinea propusă (cap. 7):** fundația after-school → copii, prezență și preluare → teme → raportul zilei cu AI → puntea spre acasă → jocurile → codurile de reducere → încasările. Aproximativ **25–32 de zile de lucru** pentru tot, din care primele 5 module (~12–15 zile) fac produsul vandabil.

---

## 2. Modulele existente, unul câte unul

Legendă: **GP** = grădinița privată, **AS** = after-school.

### 2.1 Raportul zilei (învățător → părinte)
- **Ce face:**
  - Pentru fiecare elev și zi, învățătorul completează:
    - „Ce a lucrat azi”: propus din aplicație (lecțiile de la tablă, jocurile, întrebările, steluțele) și editabil;
    - bife: starea zilei (4 variante), masa (tot / o parte / deloc) și comportamentul (9 bife, bune și de lucrat), plus o notă scurtă.
  - „✨ Scrie propunerea” compune cu AI „Ce a mers bine”, „Unde mai are nevoie de sprijin” și „Ce puteți face acasă”. „✨ Dezvoltă” duce mai departe o idee scrisă de învățător.
  - Numele copilului nu pleacă la AI. Funcția `faraNume()` le înlocuiește:
    - copilul devine «COPILUL»;
    - colegii devin „un coleg”.
  - Fără cheia `ANTHROPIC_API_KEY`, propunerea se face din șabloane (`sablon()`).
  - Raportul pleacă doar la „Trimite”, pe rând sau tuturor. Familia vede **varianta trimisă** (`trimis_json`). Schimbările salvate după trimitere rămân la învățător până la „Trimite din nou”.
  - Stări: nou / ciornă / trimis / modificat / citit. Rapoartele se scriu pentru azi și pentru cel mult 14 zile în urmă și se păstrează 400 de zile.
- **Unde:** `server/routes/raport-zilnic.js`; tabelele `rz_rapoarte` (UNIQUE pe `student_id, zi`) și `rz_anunt` (anunțul zilei pentru clasă); pagina învățătorului `public/js/views/raport-zilnic.js`. Părintele vede raportul în `public/parinte.html` (secțiunea Școala, prin `GET /api/parinte/:token/scoala` din `legatura.js`) și primește notificare prin `anuntaFamilia()`.
- **Refolosire GP/AS: DA, motorul, nu tabelele.**
  - Sunt independente de școală: `faraNume` (după o mică generalizare), `cereAi`, `cuNume`, `limita`, `continut` / `stareRaport` / `schimbatDupaTrimitere`, fluxul ciornă → trimis → citit și curățarea după 400 de zile.
  - Sunt legate de școală:
    - tabela `rz_rapoarte` (cheie `student_id` și `class_id`);
    - `activitati()`, care citește tabelele școlii: `class_lectii_predate`, `game_results`, `answers`, `class_stele`;
    - `fapte()`, care pune „clasa pregătitoare – a IV-a”;
    - textul `SYSTEM` („asistentul unei învățătoare”).
  - **Modificări:**
    1. Scoatem părțile generice într-un modul `server/raport-zi-motor.js`:
       - `faraNume(text, copil, numeColegi)` primește lista colegilor, în loc să citească `students`;
       - `cereAi(system, user, schema)` primește promptul de sistem;
       - funcțiile de stare a raportului.
    2. Școala își păstrează tabelele și comportamentul: aceleași teste, același rezultat.
    3. Centrele primesc tabela proprie `cz_rapoarte` (cheie `copil_id, zi`, cu `copil_id` → `gr_copii`) și intrări proprii (cap. 3).

### 2.2 Legătura cu părinții (școală)
- **Ce face:**
  - anunțuri pentru o clasă sau pentru toată școala, cu „Am citit”;
  - mesaje familie ↔ învățătorii clasei, care se pot opri pe clasă, cu ore de program;
  - cereri: absență, învoire, discuție, adeverință, alta; ajung la învățător sau la secretariat;
  - limite (20 de mesaje și 10 cereri pe zi) și păstrare 400 de zile;
  - `anuntaFamilia(studentIds, {title, text, tag})` scrie în `notificari`, trimite email (`notificari.js`, după `email_pref`) și push (`push.js`).
- **Unde:** `server/routes/legatura.js`; tabelele `lp_anunturi`, `lp_anunt_citit`, `lp_mesaje`, `lp_cereri`, `lp_setari`.
- **Refolosire:**
  - **Tabelele: NU.** Toate sunt legate de `students` și `classes`. Grădinița le-a copiat deja ca model în `gr_anunturi` și `gr_cereri`.
  - **`anuntaFamilia()`: DA, cu o singură modificare.** Adresa din push e fixă: `/parinte/<parent_token>` sau `/familie`. Funcția trebuie să primească adresa ca parametru (de exemplu `/after-school/p/<cod>`). Tot restul (notificări, email, push) funcționează pentru orice copil legat de un părinte prin `family_children`.
  - **Mesajele libere familie ↔ educatoare: lipsesc la grădiniță.** Grădinița are doar cereri, inclusiv „Alt mesaj pentru educatoare”. Pentru privat, mesajele sunt importante, fiindcă înlocuiesc WhatsApp-ul. Le putem copia după `lp_mesaje` într-o tabelă `gr_mesaje` (cheie `copil_id`). Efort ~1 zi.

### 2.3 Portalul grădiniței (de stat)
- **Ce face:**
  - grădinițele utilizatorului și accesul pe roluri: director, educatoare (`profesor`), secretariat, contabilitate;
  - grupe (nivel, program) și educatoarele grupei;
  - copiii: prenume, nume, vârsta 2–7 ani, fără CNP sau dată a nașterii; importul din Excel transformă data în vârstă și ignoră CNP-ul;
  - prezența pe zi (cel mult 60 de zile în urmă), cu semnalul pentru avizul epidemiologic după 3 zile de absență, și tabelul lunar P/A pentru contabilitate;
  - anunțuri pe grupă sau pentru toată grădinița, cu „cine n-a citit”;
  - cererile familiei (absență, învoire, preluare, alta), cu răspuns; o absență rezolvată se trece singură în prezență;
  - meniul săptămânal cu cei 14 alergeni și alergiile pe copil, văzute doar de director și de educatoarele grupei, cu atenționările zilei (copil × masă × alergen comun);
  - biletele cu link și cod QR pentru părinți și linkul nou, dacă cel vechi a ajuns unde nu trebuie;
  - pagina părintelui `/gradinita/p/<cod>`, fără cont: anunțuri, cereri, meniu, prezența pe 30 de zile.
- **Unde:** `server/gradinita.js` (tabelele `gr_grupe`, `gr_grupa_educatoare`, `gr_copii` cu `token`, `gr_alergii`, `gr_prezenta`, `gr_zi_notata`, `gr_anunturi`, `gr_anunt_citit`, `gr_cereri`, `gr_meniu`), `server/routes/gradinita.js` (`/api/gradinita/...`), `public/gradinita.html`, `public/js/gradinita/app.js` (603 de rânduri), `parinte.js`, `api.js`, demo în `server/demo-gradinita.js`, manualul în `public/js/manual/art-gradinita.js`.
- **Refolosire GP: DA, aproape în întregime.**
  - Ce adăugăm: setarea `forma = privat` (2.6), raportul zilei (cap. 3), mesajele (2.2), persoanele autorizate să ia copilul, încasările (6.3), puntea (cap. 5).
  - Ce ascundem la privat: nimic din ce există. Prezența lunară e baza calculului de masă și la privat.
- **Refolosire AS: DA, pe server, cu o generalizare.** Grupele, copiii, prezența, anunțurile, cererile (preluare, absență, „pleacă mai devreme” = învoire), meniul și alergiile sunt aceleași la un after-school.
  - **Modificări:**
    1. Interogările cu `o.type = 'gradinita'` (`gradiniteleMele`, `accesGradinita`, `copilDupaToken`) trec la o listă de tipuri pe produs: `TIP = { gradinita: ['gradinita'], after_school: ['after_school'] }`. Rutele produsului își trimit tipul, iar un after-school nu se poate deschide prin `/api/gradinita`.
    2. `gr_copii` primește coloanele `clasa INTEGER` (0–4, doar la AS) și `scoala TEXT` (numele școlii, text liber; nu e o legătură cu `organizations`).
    3. `varstaValida` și importul primesc limitele produsului: 2–7 ani la grădiniță, iar la AS clasa CP–IV în loc de vârstă. Importul recunoaște coloana „Clasa”.
    4. `gr_grupe.nivel` are CHECK (`mica`, `mijlocie`, `mare`, `combinata`). La AS folosim `combinata` și afișăm „Grupa after-school”, ca să nu refacem tabela.
    5. `ETICHETA_ROL`, `TIPURI` (textele cererilor) și `MESE` primesc variante pe produs. La AS mesele sunt prânzul și gustarea, fără mic dejun.
  - **Interfața:** `public/js/gradinita/app.js` nu se încarcă în pagina AS (cap. 6). Bucățile comune (lista de prezență, cererile, anunțurile, meniul) se mută în `public/js/centru/`, folosit de ambele pagini, cu test de separare. Alternativa e o copie adaptată, mai rapidă la început, dar cu cod dublat.

### 2.4 Comutatoarele de produs
- **Ce face:** `server/produse.js` are `PRODUSE = { acasa_mici, gradinita }`. Variabila de pe Render (`GRADINITA=da/nu`) are întâietate, apoi tabela `setari` (`produs_<cheie>`). Implicit sunt oprite. O organizație demo (`organizations.demo = 1`) e deschisă și cu produsul oprit.
- **Refolosire: DA.**
  - Adăugăm `after_school: { env: 'AFTER_SCHOOL', nume: 'After-school (administrator și animatori)' }`.
  - Opțional, `gradinita_privata` pentru modulele private (încasări, puntea Premium), dacă vrem să le pornim separat de grădinița de stat.
  - Testul `test/produse-gradinita.test.js` se extinde cu noile pagini.

### 2.5 Tipurile de organizații și rolurile
- **Ce face:**
  - `ORG_TYPES = ['scoala', 'liceu', 'gradinita', 'colegiu', 'altele']` în `server/routes/platform.js`. Coloana `organizations.type` nu are CHECK.
  - Mai există tipul intern `familie`, școala „virtuală” a copiilor de acasă (`orgFamilii()` în `server/familie.js`).
  - `public/js/app.js` scoate grădinițele din lista școlilor. Cine are doar grădinițe e trimis direct la `/gradinita`.
  - Rolurile din `org_members` au CHECK: `director`, `profesor`, `secretariat`, `contabilitate`, `proiect`. Grădinița le păstrează și schimbă doar eticheta: `profesor` = „Educatoare”.
- **Refolosire: DA.**
  - Adăugăm `after_school` în `ORG_TYPES`.
  - `app.js` filtrează și tipul `after_school` și trimite utilizatorul la `/after-school`.
  - Statisticile platformei separă tipul nou (vezi D-cod-existent, 3).
  - Etichetele rolurilor la AS: `director` = „Administrator”, `profesor` = „Animator”, `secretariat` = „Recepție”, `contabilitate` = „Contabilitate”. Fără refacerea tabelei.

### 2.6 Licențele
- **Ce face:** `licenses`, `pachete_licenta` și `coduri_licenta` (`server/licente.js`) au limite pe elevi și profesori, coduri de activare și mementouri de expirare. Prețul se trece de mână, fără plată online.
- **Refolosire: parțial.** Pachetele pot avea limite „pe copii” pentru centre. Plata online a centrului lipsește (6.3).

### 2.7 Aplicația pentru familii, Premium și plata
- **Ce face:**
  - contul părintelui (`parents`), copiii (`family_children` → `students`), PIN-ul pentru zona părintelui;
  - limita zilnică: 10 minute gratuit, oprită în perioada de test;
  - 7 zile de Premium la înscriere sau cu buton, o singură dată;
  - `plata.js`: Stripe Checkout cu abonament lunar sau anual, prețuri din env (`PRET_LUNA`, `PRET_AN`), `allow_promotion_codes: 'true'` (codurile Stripe merg deja), webhook cu semnătură, portalul Stripe pentru gestionare;
  - cârligele Premium măsurate în `statistici.js`, `CARLIGE`: `timp_gata`, `card_plan`, `mici_setari`, `mici_noapte`, `plata`. Comentariul spune „doar părintele: copilului nu i se vinde nimic”.
- **Unde:** `server/familie.js`, `server/routes/familie.js`, `server/plata.js`, `server/statistici.js`, `public/js/familie.js`, cu cardul de plan la rândul ~2094 și fereastra „Cheamă un părinte” la ~6888.
- **Cum se leagă azi un copil de acasă de o clasă:** `POST /api/familie/copii/:id/leaga`.
  - Părintele lipește linkul `/parinte/<parent_token>` primit de la învățător.
  - Serverul caută `students.parent_token`. Cu `doar_verifica`, arată întâi numele, clasa și școala, ca părintele să confirme.
  - Apoi există două cazuri:
    - adaugă copilul școlii în cont (`family_children`);
    - **unește** copilul de acasă cu cel al școlii (`unesteCopii()`): mută ~30 de tabele de progres la copilul școlii și dezactivează contul de acasă.
- **Refolosire pentru centre: DA, dar fără unire.** Un copil nu poate fi în două organizații: `students.org_id` și `class_id` sunt unice. Un copil de after-school este deseori și elev la o școală cu sKOOLplay. Copilul din centru rămâne deci în `gr_copii`, iar legătura cu familia se face printr-o tabelă nouă (cap. 5). Contul de acasă și clasa școlii rămân neatinse.

### 2.8 Jocurile, lecțiile și întrebările pe clasă și materie
- **Ce face:**
  - `server/games.js`: catalogul celor ~20 de jocuri (`grades`, `subjects`, `mode`, `url`).
  - `server/catalog.js`: lecțiile din `public/games/shared/*.js`, cu clasă, materie, unitate și titlu, plus băncile mari din `public/intrebari/<lecție>.json`.
  - `server/duel.js`:
    - `domenii(clasa)` dă materiile care au întrebări la acea clasă;
    - `intrebari(clasa, materie, seed, N)` generează N întrebări (la CP, din `cp-exercitii.js`);
    - `deAcasa(s, materie, n)` face jocul de acasă după lecția zilei (`lectie-joc.js`).
  - La școală: `POST /api/classes/:id/sessions` (`server/routes/classes.js`) pornește un joc cu clasa. Cere licență activă și cel puțin 2 elevi. Rezultatele merg în `game_sessions` și `game_results`, ambele pe `students`.
  - Motorul jocurilor (`public/games/shared/joc.js`) are **o singură clasă pe sesiune** (`setari.grade`), aleasă de învățător sau din adresă (`?clasa=&materie=`).
  - În modul `#acasa` (`?mod=singur|kooli|familie&clasa=2&materie=matematica&eu=Ana#acasa`), motorul trimite la final paginii-părinte `{type:'jocuri:acasa', game, mod, castigat, corecte, total, answers}`.
- **Refolosire AS: DA**, fără `game_sessions` și `game_results`, care cer `students` și `class_id` (cap. 4).
- **Refolosire GP: puțin.** La 3–6 ani jocurile pe ecran le pornește educatoarea la tablă: poveștile, „Statuile”, muzeul (analiza grădiniței, 4.2). Atenție: testul de separare interzice paginilor grădiniței să **importe** din `games/`. Deschiderea unui joc ca pagină separată, într-un cadru, nu înseamnă import.

### 2.9 Temele (școala)
- **Ce face:** învățătorul dă o temă (lecții, materii, nivel, număr de întrebări, termen). Elevul intră cu cod sau link. Rezultatele sunt în `homework_results` și `homework_attempts`, iar „Repară greșelile” e o a doua încercare.
- **Unde:** `server/routes/homework.js`; tabelele `homework` (`class_id NOT NULL`), `homework_results`, `homework_attempts`.
- **Refolosire AS: NU, în prima versiune.** Temele de la after-school sunt temele școlii (de obicei pe caiet). Animatorul notează doar ce s-a întâmplat: materia, terminată / parțial / nu, de terminat acasă, a avut nevoie de ajutor la… (tabela nouă `as_teme`, cap. 3).
  - Nu citim temele din sKOOLplay ale școlii copilului: datele sunt ale școlii (operatorul), iar centrul nu are acord să le vadă.
  - Mai târziu, cu acordul explicit al părintelui, centrul ar putea vedea „tema din aplicație de azi” a copilului legat. Notăm asta ca idee, nu în primele luni.

### 2.10 Contabilitatea existentă
- **Ce face:** contabilitatea **bugetară** a școlilor de stat: ALOP + CFP, bugetul și CAB, OPME, Forexebug, EduSAL, plata cu ora, pontajul și rapoartele pentru contabil (`docs/contabilitate.md`, `server/routes/alop.js`, `cab.js`, `opme.js`, `forexebug.js`, `edusal.js`, `pco.js`, `pontaj.js`).
- **Refolosire GP/AS: NU.** Un centru privat e o firmă (SRL sau ONG), cu contabilitate în partidă dublă la un contabil extern. Nu are buget, ALOP sau Forexebug. Refolosim doar ideea „tabel de lucru pentru contabil” (CSV) și tabelul lunar de prezență.

### 2.11 Manualul aplicației
- **Ce face:** `server/manual.js` are deja trei manuale separate (`PRODUSE = ['scoala', 'familie', 'gradinita']`). Produsul se deduce din numele fișierului: `art-familie.js`, `art-gradinita.js`, restul la școală. Kooli răspunde din manualul produsului.
- **Refolosire: DA.**
  - **GP:** articolele noi intră în `art-gradinita.js`, marcate „doar la grădinițele private”.
  - **AS:** fișier nou `art-after-school.js`, cu `'after_school'` adăugat în `PRODUSE`, `produsul()` și `TITLU`. Pagina AS încarcă doar manualul ei, cum a cerut Flavian (manuale separate, nu unul uriaș).
  - Funcțiile pentru părinte (raportul de la centru, codul de legătură) intră în `art-familie.js`.

---

## 3. Raportul zilei cu AI pentru centre

### 3.1 Ce e comun și ce e diferit

| | Școala (azi) | Grădinița privată | After-school |
|---|---|---|---|
| Cine scrie | învățătorul | educatoarea grupei | animatorul grupei |
| Lista de copii | `students` din clasă | `gr_copii` din grupă | `gr_copii` din grupă (cu `clasa` și `scoala`) |
| Partea comună grupei | anunțul zilei (`rz_anunt`) | **„Ce am făcut azi în grupă”**: activitățile zilei, scrise o dată | **„Activitățile de azi”**: atelier, sport, engleză, ieșire, scrise o dată |
| Ce vine singur din aplicație | lecții, jocuri, întrebări, steluțe | meniul zilei (`gr_meniu`), prezența, cererea „cine îl ia” | ora sosirii și a plecării, cine l-a luat, temele notate, jocurile jucate (`as_jocuri`), meniul |
| Bife pe copil | stare, masă (o singură bifă), comportament (9) | stare, **masa pe fiecare masă din meniu** (tot / o parte / deloc), **somnul** (a dormit / puțin / n-a dormit, plus ore), igienă (opțional, la grupa mică), comportament adaptat (s-a jucat cu colegii, a împărțit, a ascultat povestea, a plâns la despărțire…) | stare, prânzul și gustarea, **temele pe materie** (terminată / parțial / de terminat acasă / n-a avut), „a avut nevoie de ajutor la…”, comportament (s-a concentrat, a lucrat singur, a ajutat un coleg, a avut nevoie de atenționări) |
| Notă liberă | da | da | da |
| Secțiunile pentru părinte | ce a lucrat / bine / sprijin / acasă | **Ziua în grupă** · Cum a mâncat și a dormit · Ce a mers bine · La ce îl mai ajutăm · **Joc de 5 minute acasă** | **Temele de azi** (gata / rămase pentru acasă) · Ce a exersat · Ce a mers bine · La ce mai are nevoie de ajutor · **Seara, 10 minute acasă** |
| Unde ajunge | `/parinte/<token>` și aplicația pentru familii | `/gradinita/p/<cod>`, plus aplicația pentru familii, dacă e legat (cap. 5) | `/after-school/p/<cod>`, plus aplicația pentru familii, dacă e legat |

**Comune tuturor:**
- fluxul ciornă → trimis → citit, cu varianta trimisă păstrată;
- „Trimite tuturor”;
- numele înlocuit înainte de AI, cu prenumele pus la loc de server;
- șabloanele când nu e cheie AI;
- limita pe zi;
- regulile din `SYSTEM`: cald, „dumneavoastră”, doar faptele primite, fără etichete sau diagnostice, 1–3 propoziții pe secțiune, fără emoji.

**Diferite:** intrările, secțiunile, promptul de sistem (educatoare de 3–6 ani sau animator cu copii de CP–IV), sursa copiilor, adresa paginii părintelui.

### 3.2 Tabelele propuse (comune GP și AS)

```
cz_rapoarte  (copil_id → gr_copii, grupa_id, zi, sectiuni JSON, bife JSON, nota, ai, trimis_la, citit_la,
              trimis_json, updated_by, updated_at, UNIQUE(copil_id, zi))
cz_zi_grupa  (grupa_id, zi, activitati TEXT, anunt TEXT, PRIMARY KEY(grupa_id, zi))
as_teme      (copil_id, zi, materie, stare CHECK IN ('gata','partial','acasa','fara'), ajutor TEXT, nota TEXT,
              PRIMARY KEY(copil_id, zi, materie))
as_preluare  (copil_id, zi, sosit_la, adus_de, plecat_la, luat_de)    -- AS: de la școală și spre casă
gr_persoane_autorizate (copil_id, nume, relatie, telefon)             -- GP și AS: cine are voie să ia copilul
```

Secțiunile și bifele stau în JSON, ca la fiecare produs să le schimbăm fără refacerea tabelei. Cheile sunt validate pe server, ca `COMPORTAMENT` și `MASA` de azi.

### 3.3 Exemplu: ce primește AI-ul și ce iese

**After-school (intrare, fără nume):**
```
Copil: băiat, clasa a II-a.
Activitățile grupei azi: atelier de origami; 20 de minute de fotbal în curte.
Temele: Matematică – gata (a avut nevoie de ajutor la scăderea cu trecere peste ordin); Limba română – de terminat acasă (mai are de copiat 3 rânduri).
A exersat în aplicație: „Șotron” la matematică, clasa a II-a, 8 din 10 corecte.
Masa: prânzul – a mâncat tot.
Comportament (bife): s-a concentrat; a ajutat un coleg.
Starea zilei: bucuros.
```
**Ce iese (după ce serverul pune prenumele):**
- *Temele de azi:* „Andrei a terminat tema la matematică. La română mai are de copiat trei rânduri; vă rugăm să le terminați împreună acasă.”
- *Ce a mers bine:* „A fost bucuros și concentrat, iar la origami și-a ajutat un coleg să plieze.”
- *La ce mai are nevoie de ajutor:* „Scăderea cu trecere peste ordin: a reușit cu puțin sprijin.”
- *Seara, 10 minute acasă:* „Un joc scurt cu scăderi (de exemplu cu bomboane sau nasturi)…” Dacă familia are aplicația, urmează cardul de recomandare (cap. 5), adăugat de aplicație, nu de AI.

**Grădinița privată (intrare):**
```
Copil: fată, 4 ani, grupa mijlocie.
Ce am făcut azi în grupă: povestea „Ursul păcălit de vulpe”; desen cu degetele; jocuri de mișcare afară.
Masa: micul dejun – tot; prânzul – o parte; gustarea – tot.
Somnul: a dormit (1 h 30 min).
Comportament (bife): s-a jucat cu colegii; a ascultat povestea.
Notița educatoarei: a povestit singură finalul poveștii.
```
**Ce iese:**
- *Ziua în grupă* (textul grupei, reformulat o dată);
- *Cum a mâncat și a dormit* (din bife, fără AI);
- *Ce a mers bine:* „A povestit singură finalul poveștii…”;
- *Joc de 5 minute acasă:* „Rugați-o să vă spună povestea ursului cu jucăriile ei…”

**Reguli în plus față de școală:**
- „Cum a mâncat și a dormit” se scrie **din bife, cu șablon**, nu cu AI: sunt fapte, iar așa costă mai puțin.
- La GP, AI-ul nu scrie observații pe domeniile de dezvoltare ca și cum ar fi ale educatoarei (regula din analiza grădiniței, 4.3).
- La AS, „Temele rămase pentru acasă” se scriu tot din bife (`as_teme`), ca să nu se piardă sau să fie înflorite.

### 3.4 Costul estimat al unui raport (din codul existent)
- **Setările de azi** (`raport-zilnic.js`):
  - `MODEL = process.env.RAPORT_ZILNIC_MODEL || 'claude-opus-5-6'`, `thinking: adaptive`, `effort: 'low'`, `max_tokens: 3000` (2000 la „Dezvoltă”);
  - ieșire în JSON cu schemă, cu `fallbacks: 'default'` la refuz;
  - limita: 120 de generări pe utilizator pe zi, ținută **în memorie** (se resetează la repornirea serverului).
- **Lungimea:**
  - promptul de sistem are ~230 de cuvinte în română (~450–600 de tokeni), plus schema;
  - faptele au ~150–400 de tokeni;
  - **intrare: ~0,8–1,1 mii de tokeni**;
  - ieșirea are 3 secțiuni de 1–3 propoziții (~250–400 de tokeni), plus o gândire scurtă la `low`: **~0,4–0,9 mii de tokeni**.
- **Prețul** (USD pe un milion de tokeni, intrare / ieșire): Opus 5.6 4 / 20, Sonnet 5.6 2 / 10, Haiku 5.5 0,10 / 0,50.

| Model | Un raport | Grupă de 20 de copii × 21 de zile (420 de rapoarte) | Centru cu 4 grupe, pe lună |
|---|---|---|---|
| Opus 5.6 (cel de azi) | ~0,012–0,022 USD (≈ 6–10 bani) | ~5–9 USD (≈ 23–42 lei) | ≈ 90–170 lei |
| Sonnet 5.6 | ~jumătate: ≈ 3–5 bani | ≈ 12–21 lei | ≈ 45–85 lei |
| Haiku 5.5 | ~0,0005 USD (≈ 0,25 bani) | ≈ 1 leu | ≈ 4 lei |

- **Ce scade costul fără să schimbăm modelul:**
  1. Partea comună grupei se reformulează **o singură dată** pe grupă și zi, nu pe fiecare copil.
  2. Masa, somnul și temele se scriu din șabloane.
  3. AI-ul se cere doar pentru „Ce a mers bine / La ce îl mai ajutăm” și doar când educatoarea apasă „✨”, ca la școală. Mulți părinți vor primi rapoarte doar din bife.
  4. Cache-ul de prompt nu ajută aici: promptul de sistem e sub pragul minim de tokeni pentru cache.
- **Decizie pentru Flavian:** la școală, AI-ul e vizibil și pe Opus (decis 26.12.2026). Pentru centre, propun să păstrăm variabila `RAPORT_ZILNIC_MODEL` separată pe produs (`CENTRU_RAPORT_MODEL`). Alegerea modelului rămâne a lui. Calitatea textului pe Sonnet sau Haiku trebuie încercată pe 20–30 de rapoarte reale înainte de o decizie.

---

## 4. Jocurile la after-school (copii din clase diferite în aceeași grupă)

**Ce avem și merge fără schimbări:**
1. **Jocul fiecărui copil, pe tabletă sau telefon.** Pagina AS deschide jocul într-un cadru, cu clasa și materia copilului:
   `/games/quiz-arena/index.html?mod=singur&clasa=<clasa copilului>&materie=<materia temei>&eu=<prenume>#acasa`
   Motorul alege întrebările clasei respective (`Q.pentru(grade, subjects)`) și la final trimite `jocuri:acasa` cu `corecte`, `total` și `answers`. Pagina AS ascultă mesajul și salvează rezultatul în `as_jocuri`. Merge și cu `mod=kooli` (copilul joacă împotriva lui Kooli).
2. **Sugestiile pe clasă și materie** vin din `catalog().lectii` (clasa, materia, unitatea, titlul) și `duel.domenii(clasa)`. Animatorul vede, de exemplu: „Andrei (a II-a) – tema la matematică → jocuri: Șotron, X și 0, Vapoare, la matematică clasa a II-a”.
3. **Unitatea de la școală:** dacă animatorul o știe (de la părinte sau din caiet), o alege din `catalog().unitati` (cheie `clasa|materie|unitate`), iar întrebările vin din lecțiile unității.
4. **Lecțiile animate** (`server/lectii-animate.js`), mai ales la CP, se pot proiecta pentru un grup mic de aceeași clasă.

**Ce trebuie construit:**
- **Ecranul „Jocurile de azi”** în `/after-school`:
  - lista copiilor prezenți, cu clasa și materia temei de azi (din `as_teme`);
  - un buton „▶ Joacă” pe fiecare copil (pe tableta lui, adresa de mai sus);
  - „Grupe de aceeași clasă” (copiii grupați automat după `clasa`), pentru jocurile cu toată grupa la tablă.
- **Rutele:**
  - `GET /api/after-school/:orgId/grupe/:gid/jocuri-azi`: copiii, clasa, materia și jocurile potrivite (din `GAMES`, `grades` și `subjects`);
  - `POST /api/after-school/:orgId/copii/:cid/jocuri`: salvează în `as_jocuri (copil_id, zi, joc, clasa, materie, corecte, total, la)`.
  - Raportul zilei citește `as_jocuri` („A exersat: Șotron la matematică, 8 din 10”), cum citește școala `game_results`.
- **Duelul între doi copii din clase diferite** („Țară, țară”, Șotron pe ecran împărțit):
  - Azi, în `joc.js`, rândul ~1217 face `generatoare = { left: Q.pentru(setari.grade, …), right: Q.pentru(setari.grade, …) }`: aceeași clasă pentru ambele părți.
  - Schimbarea propusă: un parametru nou în adresă, `&clasaDreapta=4`. Partea stângă primește clasa copilului din stânga, cea dreaptă clasa celui din dreapta. Fiecare răspunde la întrebările clasei lui, deci duelul e corect fără handicap.
  - Fără parametru, comportamentul rămâne exact ca la școală. Duelul acasă (`joc-online.js`) folosește azi clasa celui mai mic; la centru e mai bine să fie fiecare pe clasa lui.
  - Efort: ~0,5 zile, cu teste pe motor.
- **Ce nu facem:**
  - nu creăm `students` pentru copiii din centru doar ca să meargă `game_results`;
  - nu punem clasament între copiii grupei: au clase diferite, iar comparația n-are sens.

**Cerință comercială:** jocurile merg pe orice tabletă a centrului, fără cont de copil. Copilul își apasă prenumele pe tableta grupei, ca pe tableta clasei la școală. Nu are parolă și nu vede ofertă Premium.

---

## 5. Puntea spre acasă

### 5.1 Legarea copilului de contul familiei
1. Copilul din centru are deja un `token` (`gr_copii.token`), linkul părintelui (`/gradinita/p/<cod>` sau `/after-school/p/<cod>`) și biletul cu cod QR.
2. Pe pagina părintelui (fără cont) apare cardul „📲 Primiți raportul pe telefon: deschideți aplicația gratuită pentru familii”. Butonul duce la `/familie?centru=<cod>`.
3. În aplicația familiei, după autentificare, se cheamă ruta nouă `POST /api/familie/copii/:id/leaga-centru { cod, doar_verifica }`:
   - `doar_verifica` arată prenumele, inițiala numelui, grupa și centrul, ca la `leaga` de azi;
   - `:id = 'nou'`: dacă familia nu are copilul, îl creează cu `copilNou()`, cu `grade = gr_copii.clasa` la AS, sau `nivel = 'gradinita'` și `varsta` la GP (Acasă 3–6 ani, cât e pornit produsul);
   - `:id` = un copil existent: îl leagă de cel existent, care poate fi deja legat de o clasă a școlii. **Nu unește nimic** și nu schimbă `students`.
4. Tabela nouă:
   ```
   centru_familie (centru_copil_id → gr_copii, student_id → students, parent_id → parents, created_at,
                   PRIMARY KEY (centru_copil_id, student_id))
   ```
5. Varianta mai simplă: ruta `leaga` de azi încearcă și `gr_copii.token` când nu găsește un `students.parent_token`. Recomand totuși o rută separată, ca să nu atingem legarea de școală, care are teste.
6. Un link nou pentru părinte (`link-nou`, care există deja) nu rupe legătura făcută. Ștergerea copilului din centru o șterge (CASCADE).

**„Dacă școala are sKOOLplay și dacă nu are”:**
- **Copilul e deja legat de o clasă cu sKOOLplay:** familia are în aplicație și „🏫 Școala”, și „🧩 After-school”, ca două carduri separate în zona părintelui. Recomandarea de acasă ține cont de lecțiile clasei, ca să nu le dubleze.
- **Școala nu folosește sKOOLplay:** contul de acasă primește clasa de la centru (`grade`). Tot ce face copilul acasă rămâne în contul familiei.
- **În ambele cazuri,** centrul nu vede nimic din aplicația de acasă și nici din școală.

### 5.2 Ce vede părintele
- **Pe pagina centrului** (link, fără cont): raportul zilei, anunțurile, cererile (absență, „îl iau eu azi la 16:00”, persoană nouă care îl ia), meniul, prezența, plus cardul cu aplicația.
- **În aplicația pentru familii** (zona părintelui, după PIN):
  - un card per centru „🧩 After-school Ghiocel: raportul de azi”, cu notificări;
  - un card „Continuați acasă” cu 1–2 activități legate de ce a lucrat azi. Exemplu: „La after-school a lucrat la scăderi → lecția «Scăderea cu trecere peste ordin» (clasa a II-a), 10 minute”. Lecția vine din catalog (clasa și materia din `as_teme.ajutor` sau din jocurile zilei).
- **Notificarea:** `anuntaFamilia()`, cu adresa paginii centrului (2.2). În `notificari.js` adăugăm un `kind = 'centru'`, cu textul de email propriu: „Tot ce v-a scris centrul e în aplicație, la 🧩 After-school”. Azi grădinița nu trimite nicio notificare, pentru că părintele n-are cont. Puntea aduce deci notificările, iar asta e un motiv bun pentru părinte să-și facă cont.

### 5.3 Unde apare Premium (doar la părinte)
- **Locuri permise:**
  - cardul „Continuați acasă” din zona părintelui: prima activitate e gratuită, iar „Toate lecțiile și fișele de azi” sunt cu Premium;
  - emailul raportului: un rând jos, „Activitățile pentru acasă sunt în aplicație”, fără preț;
  - pagina centrului (link): doar invitația la aplicația gratuită, **fără preț**. Pagina poate ajunge la oricine din familie.
- **Locuri interzise:**
  - ecranul copilului din aplicație: nu primește nimic nou, iar fereastra „Cheamă un părinte” rămâne cum e;
  - tableta centrului și jocurile pornite acolo;
  - textul scris de AI în raport: recomandarea o pune aplicația, nu modelul, ca să nu pară că educatoarea vinde.
- **Măsurare:** în `statistici.js`, `CARLIGE` primește `centru_continua` („Cardul «Continuați acasă» din raportul centrului”) și `centru_cod` („Cod de la centru folosit”).

### 5.4 Codul de reducere de la centru
- **Ce avem:** `plata.js` trimite deja `allow_promotion_codes: 'true'`, deci un cod de reducere creat în Stripe merge azi, fără cod nou. Nu avem însă evidența „ce familie a venit de la ce centru”.
- **Propunerea:**
  ```
  coduri_partener (cod TEXT PK, org_id → organizations, fel CHECK IN ('zile','procent'), valoare INTEGER,
                   valabil_pana TEXT, max_folosiri INTEGER, folosite INTEGER DEFAULT 0, stripe_promo TEXT)
  parents.venit_din_org INTEGER   -- centrul care a adus familia (prima legare sau primul cod)
  ```
  - **`fel = 'zile'`** (recomandat la început): codul „GHIOCEL30” dă 30 de zile de Premium în loc de 7. Se aplică pe `premium_until`, ca `incepeProba()`, fără Stripe, deci merge și cât plata e oprită. Se folosește o singură dată pe familie.
  - **`fel = 'procent'`**: codul trimite `discounts: [{ promotion_code: stripe_promo }]` la `pornestePlata()`. În Stripe, `discounts` și `allow_promotion_codes` nu merg împreună, deci se trimite unul sau altul.
  - **Codul ajunge la părinte:** pe biletul cu QR al copilului și pe pagina centrului („Codul centrului: GHIOCEL30”), aplicat automat când legarea vine din linkul centrului.
  - **Raportul pentru platformă:** câte familii a adus fiecare centru, câte au Premium acum. E baza unei eventuale reduceri la abonamentul centrului („aduceți 20 de familii Premium, plătiți mai puțin”). Comisionul plătit centrelor e o discuție comercială și contabilă, nu o facem în cod acum.
- **Rute noi:** `POST /api/familie/plan/cod { cod }`; `GET/POST /api/platform/coduri-partener` (administratorul); `GET /api/after-school/:orgId/familii` (doar cifre pentru director: „12 familii conectate”, fără nume și fără cine plătește).

---

## 6. Arhitectura propusă

### 6.1 Produse, tipuri, comutatoare

| | Grădinița privată | After-school |
|---|---|---|
| Tipul organizației | **același `gradinita`** | **nou: `after_school`** |
| Ce le deosebește | setarea `gr_setari.forma = 'privat'` (implicit `stat`) deschide raportul zilei, mesajele, încasările și puntea | tip propriu, pagină proprie |
| Comutator | `gradinita` (există); opțional `gradinita_privata` pentru modulele private | nou: `after_school` (`AFTER_SCHOOL=da/nu`) |
| Pagina | `/gradinita` (există) | nou: `/after-school`, plus `/after-school/p/<cod>` |
| Rutele | `/api/gradinita/...` (există) | nou: `/api/after-school/...` |
| Tabele | `gr_*` (există) + `cz_*` + `gr_persoane_autorizate` + `gr_mesaje` + `inc_*` | aceleași `gr_*` (cu `clasa` și `scoala`) + `cz_*` + `as_*` + `inc_*` |
| Manualul | `art-gradinita.js` (articole „doar la privat”) | nou: `art-after-school.js` |
| Etichetele rolurilor | Director, Educatoare, Secretariat, Contabilitate | Administrator, Animator, Recepție, Contabilitate |

**De ce nu un tip `gradinita_privata`:**
- grădinița privată face tot ce face cea de stat, plus câteva module;
- un tip nou ar cere schimbări în ~8 interogări (`type = 'gradinita'`), în `app.js` și în statistici, fără niciun câștig;
- forma (stat sau privat) se poate schimba de administrator fără migrare.

**De ce tip nou la after-school:**
- e alt client, cu alt cumpărător, alt manual, alte etichete și alte ecrane;
- trebuie să poată fi vândut și oprit separat.

### 6.2 Ce se încarcă și ce nu (separarea)
- **Pe server se refolosește:** autentificarea, `org_members`, `members.js` (invitațiile), `resetare.js`, `licente.js`, `notificari.js` / `push.js` / `email.js`, `anuntaFamilia()`, nucleul `gradinita.js` (generalizat), motorul raportului (`raport-zi-motor.js`), `catalog.js` / `duel.js` / `games.js` (doar citire), `plata.js`, `statistici.js`, `manual.js`.
- **În browser,** pagina `/after-school` încarcă doar:
  - `ui.js` și propriul `public/js/after-school/`;
  - `public/js/centru/` (bucățile comune cu grădinița, dacă le mutăm);
  - manualul `art-after-school.js`.
- **Jocurile** se deschid ca pagini separate (cadru), nu ca import.
- **Testele de separare** (`test/produse-gradinita.test.js`) se extind:
  - școala și familia nu cer nimic din `js/after-school/` sau `js/centru/`;
  - `/after-school` nu cere nimic din școală (`app.js`, `views/`, `familie.js`, `lectii-animate/`…), nici din `js/gradinita/`;
  - pornirea are cel mult 150 KB;
  - lista pentru tabletele școlii (`/api/offline/fisiere`) și `sw.js` exclud `/after-school` și `js/after-school/`.
- **Ce NU se încarcă de la școală** (nici în browser, nici ca date):
  - `classes` / `students` (în afară de legătura de familie din cap. 5);
  - catalogul, calificativele, evaluările (EN, finală, test de unitate), rapoartele pentru ISJ și inspectorat, `raport-cp.js`;
  - secretariatul (adeverințe de elev), `lp_*`, temele școlii (`homework`);
  - contabilitatea bugetară: ALOP, CAB, OPME, Forexebug, EduSAL, plata cu ora, pontajul;
  - PRIMII, ligile, concursurile, comunitatea copiilor, chatul, duelurile cu prietenii;
  - licențele pe elevi și profesori (la centre limita e pe copii);
  - planificarea și curriculumul școlii (la AS nu e programă proprie).

### 6.3 Încasări și facturi la privat
- **Ce există în `plata.js`:**
  - doar B2C: familia plătește Premium către sKOOLplay;
  - Stripe Checkout cu abonament, preț din env, coduri promoționale permise, webhook cu verificarea semnăturii (`semnaturaBuna`), `eveniment()`, portalul clientului;
  - un „transport” care se poate înlocui în teste.
- **Ce lipsește, pe două niveluri:**
  1. **Centrul plătește sKOOLplay (B2B).** Azi licența se trece de mână. Propunere: aceeași mecanică din `plata.js`, generalizată pentru `metadata.org_id`. Se adaugă `organizations.stripe_customer`, `stripe_sub`, `abonament`, iar `aplicaAbonament` prelungește `licenses.ends_on`. Prețul poate fi pe centru sau pe copil, cu `quantity` = numărul de copii activi. ~2–3 zile.
  2. **Centrul încasează de la părinți.** Aici e câștigul de timp la privat, iar azi lipsește complet. Propunere în trei pași:
     - **a) Situația lunară pe copil (tabel de lucru):**
       ```
       inc_tarife (org_id, nume, fel CHECK IN ('lunar','pe_zi','o_data'), suma_bani, de_la, pana_la)   -- taxa, masa/zi, opționale
       inc_copil  (copil_id, tarif_id, reducere_procent, nota)   -- cine ce plătește (frați, bursă, tichete de creșă)
       inc_luna   (copil_id, luna, linii JSON, total_bani, platit_bani, stare CHECK IN ('ciorna','trimis','platit'), trimis_la)
       ```
       Masa se calculează din `gr_prezenta` (`prezentaLuna()` există). Absențele anunțate prin cereri se scad după regula centrului (de exemplu: masa nu se plătește din a doua zi de absență anunțată).
     - **b) Trimiterea către părinte:** pe pagina copilului și prin notificare: „Situația pentru ianuarie: 2.150 lei (taxă 1.900 + masa 14 zile × 18 lei – 2 zile anunțate)”, cu „Am plătit” (doar o informare; confirmă centrul).
     - **c) Exportul CSV pentru contabil** sau pentru programul lor de facturare (SmartBill, Oblio, FGO au importuri sau API).
  - **Factura fiscală (e-Factura) nu o emitem noi** în primele luni: înseamnă SPV/ANAF, serii de facturi și răspundere fiscală. După primii clienți putem lega API-ul unui program de facturare.
  - **Plata online a părinților către centru** (Stripe Connect) vine mai târziu: cere verificarea fiecărui centru (KYC), contracte și un comision, iar răspunderea e mult mai mare.
  - **Tichetele de creșă** (770 lei/lună, până la 6 ani, analiza B) sunt doar o mențiune în `inc_copil`: „plătește cu tichete”.

### 6.4 Protecția datelor (pe scurt)
- Centrul e operatorul, noi suntem împuterniciți, ca la grădiniță (contract art. 28).
- Despre copil păstrăm doar ce trebuie: prenume, nume, clasa și școala (text, la AS), alergiile (acces restrâns), persoanele autorizate (nume, relație, telefon).
- Fără CNP, dată a nașterii sau adresă.
- La AI pleacă doar fapte fără nume. `faraNume` generalizat primește numele colegilor din grupă (`gr_copii`), nu din clasă.
- Centrul nu vede nimic din aplicația familiei. Familia vede la centru doar copilul ei.

---

## 7. Estimarea efortului, în ordinea valorii

| # | Modul | Ce include | Zile |
|---|---|---|---|
| 1 | **Fundația AS** | tipul `after_school`, comutatorul, `/after-school` și `/after-school/p/<cod>`, `sw.js`, lista pentru tablete, testele de separare; nucleul `gradinita.js` generalizat pe tipuri; coloanele `clasa` și `scoala`; importul cu „Clasa”; etichetele rolurilor; un after-school demo; `art-after-school.js` + `manual.js` | 2,5–3 |
| 2 | **Copii, prezență, preluare** (AS) și **persoane autorizate** (GP + AS) | refolosirea prezenței și a cererilor; `as_preluare` (sosire de la școală, plecare, cine l-a luat); `gr_persoane_autorizate`, văzute de animator la plecare | 2 |
| 3 | **Temele pe copil** (AS) | `as_teme`: bife rapide pe materie, „de terminat acasă”, „a avut nevoie de ajutor la…”; lista „cine mai are teme” | 1–1,5 |
| 4 | **Raportul zilei cu AI pentru centre** (GP + AS) | `raport-zi-motor.js` extras (școala neschimbată, testele trec), `cz_rapoarte` / `cz_zi_grupa`, intrările din cap. 3, șabloanele, promptul pe produs, pagina educatoarei sau animatorului, secțiunea pe pagina părintelui, „Trimite tuturor” | 4–5 |
| 5 | **Puntea spre acasă** | `leaga-centru` + `centru_familie`; `anuntaFamilia` cu adresa ca parametru; `kind 'centru'` în notificări; cardul centrului și „Continuați acasă” în zona părintelui; cârligele din statistici; articolele în `art-familie.js` | 2,5–3 |
| 6 | **Mesaje familie ↔ educatoare/animator** | `gr_mesaje` după modelul `lp_mesaje` (limite, ore, oprire pe grupă) | 1 |
| 7 | **Jocurile la AS** | ecranul „Jocurile de azi”, cadrul cu `#acasa` pe clasa și materia copilului, `as_jocuri`, sugestii din catalog, `clasaDreapta` în `joc.js` (+ teste) | 3–3,5 |
| 8 | **Coduri de la centru** | `coduri_partener` (zile Premium; procent prin Stripe), `parents.venit_din_org`, codul pe bilete, raportul pentru platformă | 1,5–2 |
| 9 | **Grădinița privată: forma** | `gr_setari.forma`; modulele 4–8 pornite doar la privat; somnul și mesele în raport; ajustarea manualului | 1–1,5 |
| 10 | **Încasări (situația lunară)** | `inc_tarife`, `inc_copil`, `inc_luna`; calculul din prezență; trimiterea către părinte; exportul CSV; fără e-Factura | 4–6 |
| 11 | **Plata centrului către sKOOLplay** | `plata.js` generalizat pe organizație, prelungirea licenței din webhook | 2–3 |
| — | **Mai târziu** | galeria foto cu acord pe copil (4–5 zile), facturarea prin API-ul unui program de facturare (3–4 zile), plata online părinte → centru prin Stripe Connect (5+ zile), acordul părintelui pentru ca centrul să vadă tema din sKOOLplay a copilului | — |

**Total:** ~25–32 de zile pentru modulele 1–11.
- **Primul pachet vandabil** (1–5): ~12–15 zile. After-school-ul are prezență și preluare, teme, raport zilnic cu AI și părinți conectați la aplicație. Grădinița privată primește raportul zilei și puntea.
- **Fiecare modul** vine cu articolele de manual în același commit (CLAUDE.md), cu „Ce e nou” la publicare și cu testele lui.
- **Ce trebuie hotărât (Flavian):**
  1. modelul AI pentru rapoartele centrelor (3.4);
  2. codul de la centru: zile gratuite sau procent;
  3. dacă încasările intră în primul pachet sau după pilot;
  4. prețul pentru centre: pe centru sau pe copil.
