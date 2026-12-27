# sKOOLplay: analiza aplicației și ce dezvoltăm mai departe

*22 decembrie 2026 · versiunea analizată: jocuri-v121 (codul din `platforma`).*

Cum am lucrat: am citit README, SARCINI și curriculum/STADIU și am trecut prin meniurile ambelor părți
(meniul școlii din `app.js`, ecranul copilului din `familie.js`, zona părintelui). Am pornit aplicația cu școala demo
și am intrat ca învățătoare la clasa pregătitoare, ca director și ca părinte nou (cu un copil la CP și unul în clasa a III-a).
Unde scriu „verificat” am văzut lucrul respectiv pe ecran sau în cod. Nu am modificat nimic în aplicație.

---

## 1. Inventarul pe scurt

### Secțiunea pentru școală (învățător, profesor, director)

**La tablă, în oră**
- 🎬 Lecții animate în **Modul Predare**: învățătorul dă ritmul, mascota materiei predă, „Arată răspunsul”, pauze de mișcare,
  exerciții la tablă. La final: notează lecția la clasă, „Jocul la tablă”, „Fișa lecției”. Trunchiul comun e acoperit:
  936 din 936 de lecții din programă, multe și cu varianta Completă.
- 🎮 19 jocuri pe echipe sau cu toată clasa: jocurile copilăriei (Țară, țară; Șotron; Elasticul; Fazan; Nu te supăra; Vapoare…)
  și jocurile noi (Quiz Arena, Escape Classroom, Edu Olympics, Atelierul de Logică, Pictorii isteți…). Toate folosesc lecțiile
  alese, cu explicații și repetarea greșelilor.
- 📋 „Ce facem azi”: planul zilei pe tablă, cu săptămâna și modulul din anul școlar.
- ⭐ Steluțele clasei, 🐣 Mascota clasei, 📚 Cărți de citit, ✍️ Scriem literele, 🎨 Atelierul de pictură, 🧰 Unelte pentru tablă.
- Ecran mare, scris ușor de citit (dislexie), contrast mare, jocuri care merg și fără internet.

**Lecții, teme și evaluare**
- 🔁 Recapitularea de azi (repetare la o zi, o săptămână, o lună) și încălzirea de 5 minute.
- 📝 Teme pentru acasă cu cod sau link, fără cont, cu a doua șansă.
- 📄 Fișe de lucru (variantele A și B, cu numele elevilor, foaia de răspunsuri, „Spune cu cuvintele tale”). De acum se pot
  completa și online, iar rezultatele se pot trece în platformă.
- 🎟️ Bilet de ieșire (pe tablete sau pe bilețele tipărite), cu 🟢🟡🔴 și temă doar pentru cei care au nevoie.
- 📋 Teste de unitate, 🏅 Calificative propuse, 🔥 Provocarea zilei (acasă, 5 minute, cu serii), 🗺️ Harta clasei, 🏆 Diplome (10 modele).
- ❓ Întrebările profesorului (manual, import, „✨ Generează cu AI” cu verificare înainte de salvare).

**Rapoarte și părinți**
- 📊 „Ce le e greu”, 🧭 Harta greșelilor, raportul pe elev.
- 📬 Raportul săptămânal pentru părinți (vinerea, cu mesaj pe WhatsApp), linkul privat al părinților, 🗂️ fișe pentru ședința cu părinții.
- 📤 Exportul pe elev pentru raportările de proiect (de exemplu PRIMII), 🎖️ adeverința de portofoliu pentru profesor, 🤝 Invită un coleg.

**Director și administrare**
- Panoul școlii: licența, numărul de elevi, profesori și clase, sesiunile de joc pe zile, clasele, profesorii și elevii cei mai activi.
- Profesori, clase, elevi, jurnal, setările școlii (obiectivul comun la provocare, vacanța intersemestrială), activarea licenței cu cod.
- Portalul platformei: școli, licențe, utilizatori, întrebări raportate, comunitatea învățătorilor, teme de sezon, pregătirea lansării.

### Secțiunea pentru acasă (copil și părinte, cu abonament)

**Învățare**
- 🗺️ Drumul copilului: lecție cu lecție, pe hartă, cu „Sari aici”, recapitulare, test de unitate cu diplomă, Marea provocare (testul săptămânii).
- 🎬 Lecții animate cu profesorii materiilor și cu Kooli în colț („mai ascultăm o dată”, indicii).
- 📝 Fișe după lecție, pe tabletă sau tipărite, ✍️ Scriem (litere și cifre cu degetul), 📚 Povești și cărți de citit, 🌙 povești de noapte bună.
- 💡 „Știai că?” (140 de lecții), 🏛️ Muzeul meu (dinozauri și 7 săli), concursul național (Matematică și Română).

**Joacă (cele mai multe se deschid treptat, din cufăr)**
- 🎮 Hai la joacă: singur, cu Kooli (3 niveluri), cu familia pe același telefon, cu un prieten în direct.
  Toate pot folosi întrebările „din lecția de azi”.
- Lumi mari: Lumea Cuburilor (3D), Orașul sKOOLplay (3 cartiere, 36 de meserii, cu prietenii), Traseul cu obstacole și Traseul meu,
  Bătălia Culorilor (etapa 1), Școala de șah cu Poni (centuri, probleme, partide), Cărțile lui Kooli, Grădina mea,
  „Ești arbitru!” (regulile sporturilor), De-a meseriile, Animăluțele, Magazinul meu, Atelierul de pictură.
- Motivație: bănuți, garderoba avatarului, albumul de abțibilduri, cufărul cu chei, liga (oprită implicit), prieteni aprobați
  de părinți, reacții din listă, chat filtrat (de la clasa a II-a scriu și text scurt; din 26.12.2026).

**Părintele**
- Zona cu PIN; timpul pe zi și ora de culcare; „fără cronometru”, scris pentru dislexie, contrast, voce mai lentă.
- Raport, harta copilului, „ce puteți discuta acasă” după fiecare lecție, emailuri, notificări pe telefon, promisiunea
  (recompensa părintelui), legătura cu școala (progresul se mută în contul de la școală), Premium prin Stripe, ștergerea contului.

---

## 2. Puncte tari

1. **Acoperire de programă rară pe piață**: toate cele 936 de lecții din trunchiul comun, CP–IV, au lecție animată, în română,
   scrisă de voi (nu copiată din manuale), cu voce înregistrată.
2. **Școala și acasă folosesc aceleași lecții și aceleași date.** Linkul primit de la învățător mută progresul de acasă la
   școală. Puțini concurenți leagă cele două lumi.
3. **Instrumente care chiar scutesc munca învățătorului**: bilet de ieșire cu varianta pe hârtie, fișe A și B, calificative
   propuse, fișe pentru ședință, raport pe WhatsApp, export pentru proiecte, adeverință de portofoliu.
4. **Siguranța copilului e gândită de la început**: prieteni doar cu acordul părinților, reacții din listă, chat filtrat
   și cu program, PIN, ora de culcare, liga oprită implicit, fără reclame, regulile scrise pentru Kooli Prieten.
5. **Pedagogie solidă**: repetarea la intervale, greșelile care revin, explicație după fiecare răspuns, nivel de recapitulare,
   „fără cronometru” pentru copiii care gândesc mai încet.
6. **Merge pe tabla din clasă și pe hârtie** (biletele, fișele, modul fără internet), deci și în școlile cu puține tablete.
7. **O identitate proprie**: Kooli și mascotele materiilor, cu emoții și voce, plus lumi originale (Orașul sKOOLplay, Muzeul, Poni).

---

## 3. Goluri și puncte slabe

### 3.1 Probleme urgente (am găsit în cod și pe ecran)

- **⚠️ Descărcarea automată „fără internet” ia tot site-ul, cu tot cu sunete.** La fiecare intrare a unui profesor, o dată pe zi,
  aplicația pornește singură „Pregătește pentru fără internet” (`pregatesteAutomat` în `offline.js`). Lista vine de la
  `/api/offline/fisiere` și cuprinde **tot** dosarul `public`: aproximativ **178.000 de fișiere**, dintre care **175.915 de sunete
  (cam 5,9 GB)** și toate lecțiile animate. Pe un laptop de școală sau pe o conexiune slabă asta înseamnă ore de descărcare,
  memoria browserului plină, calculatorul încetinit și date mobile consumate, exact opusul a ce vrem pentru device-urile slabe.
  Trebuie corectat înainte de lansare.
- **Clasa pregătitoare nu are lecții în instrumentele învățătorului.** Am intrat ca învățătoare la CP:
  - la **Temă nouă** și la **Fișă de lucru** apare „**Nu avem lecții pentru această clasă**”;
  - la **Teste de unitate** apar doar unitățile „Știai că?”, nu Comunicare sau Matematică.
  Lecțiile animate CP există (154) și întrebările jocurilor de CP există (`banca-cp.js`, făcute din aceleași 154 de lecții), dar nu sunt în catalogul
  din care aleg temele, fișele, biletele și testele. Practic, învățătorul de CP poate preda și juca, dar nu poate da temă,
  fișă, bilet sau test din lecția predată. (Bănuiesc că biletul și provocarea zilei au aceeași problemă, pentru că folosesc
  același catalog.)
- **Și la clasele I–IV, catalogul instrumentelor e mult mai mic decât programa.** Catalogul folosit la teme, fișe și bilete
  (`server/catalog.js`) are, de exemplu în clasa I, 10 lecții de Limba română (programa are 54) și 18 de Matematică
  (programa are 52). Învățătorul predă lecția animată X, apoi poate să nu o găsească la temă sau la fișă. Pentru el,
  „lecția” înseamnă două lucruri diferite în aplicație.
- **Mic defect pe panoul directorului**: în cardul „🔑 Licența școlii” apare cuvântul „null” pe un rând separat
  (`replaceChildren` primește `null` când școala are o singură licență). Se repară în 5 minute.

### 3.2 Conținut lipsă

- **Opționalele: 0 din 372 de lecții** (13 discipline, de la Educație nutrițională la Ora de fotbal).
- **Voci lipsă până la reînnoirea creditelor (18 ianuarie 2027)**: lecțiile fără voce, cele 40 de lecții noi „Știai că?”,
  faptele din sălile noi ale Muzeului, sunetele animalelor, lecțiile de șah. Lecția „Piesele de șah” încă spune „Eu sunt Pioni”.
- **Întrebările pentru jocuri nu acoperă toate lecțiile** (în prezentare scrie 589 de lecții acoperite). Ținta cerută
  (50 de întrebări pe lecție și pe nivel) e un volum foarte mare. Fără un catalog comun de lecții (vezi 3.1), întrebările noi
  vor rămâne și ele „pe lângă” instrumentele învățătorului.
- Bătălia Culorilor e la etapa 1 din 4. Emoțiile lipsesc la 7 personaje.

### 3.3 Diferențe între școală și acasă

- **Două experiențe diferite pentru părinte**: pagina cu link de la învățător (`/parinte/...`, fără cont) și aplicația pentru
  familie (`/familie`, cu cont). Fiecare are rapoartele ei. Părintele trebuie să înțeleagă singur că le leagă lipind linkul.
- **Adaptările pentru copiii cu nevoi speciale sunt pe copil doar acasă.** Acasă, părintele pornește pentru fiecare copil
  „fără cronometru”, scris pentru dislexie, contrast și voce mai lentă. La școală, „Ușor de citit” și „Contrast” țin de
  dispozitiv, nu de elev. Temele, biletele și provocarea zilei nu se pot potrivi pe elev (mai puține variante, fără timp,
  întrebări citite).
- **Comunicarea dintre învățător și părinte merge într-o singură direcție**: învățătorul scrie mesaje în raportul săptămânal,
  dar părintele nu are cum să confirme că l-a citit sau să răspundă.

### 3.4 Ce ar căuta un învățător și nu găsește

- **Planificarea calendaristică** și proiectarea unităților (le predă la început de an și de modul). Aplicația știe deja
  săptămâna, modulul și lecțiile; documentul în sine nu se poate genera.
- **Evaluarea inițială** de la început de an și **evaluarea de la final de an**, în formatul cerut.
- **La CP: Raportul anual de evaluare a dezvoltării copilului** (pe domenii de dezvoltare). Aplicația are datele, dar nu oferă o ciornă.
- **Pregătirea pentru Evaluarea Națională de la clasele a II-a și a IV-a** (format de itemi, texte suport, barem, raport pe itemi).
- **Rapoarte pe competențe specifice**: programele din `curriculum/programe` au deja competențele fiecărei lecții, dar
  rapoartele sunt doar pe lecții și materii.
- **Legătura cu catalogul electronic**: există doar exportul pentru proiecte. Calificativele trebuie copiate de mână.
- **Un buton direct de temă sau bilet după lecție**: finalul din Modul Predare are „Fișa lecției” și „Jocul la tablă”,
  dar nu „Bilet de ieșire” sau „Temă”.

### 3.5 Directorul

- Panoul directorului arată **cât se folosește** aplicația (sesiuni, clase active, top elevi), nu **ce se învață**: progresul
  pe clase față de programă, materiile cu probleme, câte teme se dau, câți părinți sunt implicați. Directorul cumpără
  licența, deci tot el are nevoie de dovezi pentru consiliul de administrație și pentru inspectorat.
- „Top elevi din școală” după nivel (XP) e discutabil la nivel de școală: pune copiii în competiție și nu spune nimic despre învățare.

### 3.6 Experiența copilului și a părintelui nou

- **Ecranul copilului e foarte încărcat**: pe telefon are cam 6.900 de pixeli înălțime. Sus sunt ~18 plăci de jocuri, plus
  „Știai că?”, provocarea, recapitularea și abia apoi harta lecțiilor. Pentru un copil de 6 ani care nu citește sunt prea
  multe alegeri, iar lecția de azi nu e primul lucru pe care îl vede.
- **Prea multe „monede”**: bănuți, cuburi, chei, stele, cristale, lei de joc, stele de oraș. Fiecare e logică separat, dar
  împreună sunt greu de înțeles (și pentru părinte). În SARCINI e deja notat „o singură monedă vizibilă”, încă nedecis.
- Înscrierea e simplă (cont → PIN → copil → „știi să citești?”). Lipsește însă un mesaj de început care să-i spună
  părintelui ce face copilul **în prima săptămână** și ce vede el.

### 3.7 Incluziune și acces

- Nimic pentru **școlile cu predare în limba maghiară** (au altă programă la limba română) și nici pentru copiii care
  **învață româna ca a doua limbă** (copii romi din comunități vorbitoare de romani, copii întorși din străinătate, copii ucraineni).
- Pentru școlile rurale, modul fără internet există, dar e gândit pe tot site-ul (vezi 3.1), nu pe ce trebuie clasei.

### 3.8 Lansarea

Sunt încă deschise: limita de 10 minute (oprită), cufărul deschis pentru testare, aplicațiile din magazine (butonul Înapoi
pe Android, build-ul iOS), prețurile Premium, setarea părintelui „fără joc online”, testarea cu clase.

---

## 4. Sugestii de dezvoltare

Legendă: **Pentru**: învățător (Î), copil (C), părinte (P), director (D). **De ce contează**: implicare, învățare, păstrarea
utilizatorilor, vânzări. **Efort**: S = câteva zile, M = 1–3 săptămâni, L = o lună sau mai mult.

### (a) Rapide, cu impact mare

| # | Ce | Pentru | De ce contează | Efort |
|---|---|---|---|---|
| A1 | **Descărcarea pentru fără internet doar cu ce trebuie.** Fără sunete și fără lecțiile animate în descărcarea automată; doar jocurile și paginile (câțiva MB). Sunetele și lecțiile se descarcă la cerere, pe clasă („Descarcă lecțiile clasei mele”) sau lecție cu lecție. Nu se repornește zilnic dacă nimic nu s-a schimbat. | Î, D | Pe device-uri slabe și pe internet slab ar fi problema numărul 1 la lansare. Scade și costul de trafic pe Render. | S |
| A2 | **CP în teme, fișe, bilete, teste de unitate și provocarea zilei**: lecțiile CP (din `banca-cp.js` și din lecțiile animate) intră în catalogul din care alege învățătorul. | Î (CP) | Clasa pregătitoare e cea mai sensibilă vânzare, pentru că învățătorii de CP lucrează mult cu jocuri. Fără asta, la CP jumătate din meniu e gol. | S–M |
| A3 | **După lecție, un singur clic**: pe finalul Modului Predare, lângă „Fișa lecției”, adăugăm „🎟️ Bilet de ieșire” și „📝 Temă din lecția asta”, cu lecția deja aleasă. | Î | Leagă predarea de evaluare în 10 secunde: obiceiul zilnic care ține învățătorul în aplicație. | S |
| A4 | **Caietul de vacanță**: învățătorul alege lecțiile semestrului și primește un pachet (fișe tipărite sau online + provocarea zilei pe vacanță), cu QR pentru părinți. Merge și acasă, pentru părintele cu Premium. | Î, P, C | Vacanța de iarnă începe mâine, iar cea intersemestrială în februarie. Se face din lucruri care există deja (fișele, provocarea). | S–M |
| A5 | **„Azi” simplu pentru CP și clasa I**: pe ecranul copilului, sus, 3 butoane mari spuse de Kooli (▶ Lecția de azi, 🎮 Un joc, 📚 O poveste). Restul jocurilor trec într-un „Toate jocurile”. | C, P | Mai puține alegeri înseamnă mai multă învățare și mai puține certuri cu părintele. Copilul mic ajunge direct la lecție. | S |
| A6 | **Părintele confirmă mesajul învățătorului**: la mesajul din raportul săptămânal, „✓ Am citit” și 3–4 răspunsuri gata scrise („Mulțumim!”, „Vom exersa acasă”, „Aș vrea să vorbim”). Fără chat liber. | P, Î | Încredere și vizibilitate. Învățătorul vede care părinți urmăresc raportul. | S |
| A7 | **Repararea micilor defecte**: „null” din cardul licenței; vocea lecției de șah („Pioni” → „Poni”) când vin creditele. | D, C | Prima impresie a directorului în demo. | S |
| A8 | **Plan pentru creditele de voce** (din 18 ianuarie): întâi ce aude CP–I (lecțiile fără voce, întrebările citite), apoi „Știai că?”, apoi Muzeul și șahul. Ce se repetă se refolosește din cache; texte scurte și fixe. Kooli doar cu vocea lui înregistrată. | C | Creditele sunt puține. Copiii care nu citesc depind complet de voce. | S (organizare) |

### (b) Medii

| # | Ce | Pentru | De ce contează | Efort |
|---|---|---|---|---|
| B1 | **Un singur catalog de lecții**: lecția din programă (cele 936) e aceeași peste tot: lecția animată, jocurile, tema, fișa, biletul, testul, drumul de acasă. Întrebările jocurilor (ținta: 50 pe nivel) se scriu direct pe aceste lecții. | Î, C | Învățătorul găsește lecția predată oriunde. Rapoartele devin „pe programă”. Pe acest catalog se sprijină EN, competențele și planificarea. | M–L |
| B2 | **Panoul de învățare al directorului**: pe clase, lecțiile parcurse față de calendar, % corecte pe materii, teme și bilete date, părinți activi, profesori care folosesc aplicația. Plus raportul lunar PDF pentru consiliul de administrație și inspectorat. Fără clasamente de copii. | D | Directorul plătește licența și trebuie să arate rezultate. Ajută la reînnoire și la vânzare către alte școli. | M |
| B3 | **Planificarea calendaristică generată**: din programă, calendarul anului (module și vacanțe, deja în aplicație) și lecțiile animate. Învățătorul o ajustează și o descarcă în Word sau PDF. Apoi „Ce facem azi” se umple singur după planificare. | Î | Scutește ore de muncă la început de an și de modul. E un motiv concret pentru care un învățător recomandă aplicația colegilor. | M |
| B4 | **Elevul cu sprijin (CES)**: pe pagina elevului, setări care îl urmează în toate instrumentele: fără cronometru, mai puține variante, nivel de recapitulare, întrebări citite de Kooli, teme pe 3 niveluri. Plus un raport de progres de pus în dosarul elevului (pentru planul de intervenție personalizat). Același profil se vede și acasă, dacă părintele leagă contul. | Î, C, P | Incluziune reală, nu doar pe dispozitiv. Argument puternic pentru școli, ISJ și CJRAE. | M |
| B5 | **Evaluarea inițială și finală**: teste gata făcute pe clasă (pe tabletă sau tipărite), cu raport pe competențe specifice și descriptori de performanță (FB, B, S, I). | Î | Fiecare învățător o face în septembrie și în iunie. Asta aduce aplicația în calendarul obligatoriu al școlii. | M |
| B6 | **Pregătire pentru EN II și EN IV**: seturi de antrenament în formatul evaluării (text suport, itemi cu răspuns scris, barem), simulare tipărită sau online, raport pe itemi și pe elevi. Acasă: „Antrenamentul pentru evaluare” pentru părinții copiilor din clasele a II-a și a IV-a. | Î, P, C | Părinții plătesc pentru asta. E un motiv clar de Premium în clasele a II-a și a IV-a. | M |
| B7 | **Ciorna Raportului de dezvoltare de la CP**: din activitatea copilului și din observațiile învățătorului, câte o ciornă pe domeniile de dezvoltare. Învățătorul o citește, o corectează și o semnează; aplicația doar propune. | Î (CP) | Muncă grea, făcută o dată pe an pentru 20–25 de copii. Aplicația are deja datele. | M |
| B8 | **Export pentru catalog**: calificativele și notele pe elev, într-un fișier pe care catalogul electronic îl poate importa sau care se copiază ușor, plus fișa de calificative tipărită. Integrarea directă cu furnizorii de catalog vine mai târziu (vezi C5). | Î, D | Elimină dubla introducere. Directorii întreabă des de asta. | M |
| B9 | **Opționalele, întâi cele care refolosesc ce există**: Educație pentru prevenirea riscului rutier (avem educație rutieră și semafoarele din Orașul sKOOLplay), Educație nutrițională și Educație pentru sănătate („Știai că?”, corpul omenesc), Start în aventura cunoașterii Universului (sala Spațiul din Muzeu). Apoi Comunicare relațională și Design Thinking. Sporturile (fotbal, minibaschet, minihandbal) la final, ca reguli și fair-play, nu ca lecții de educație fizică. | Î, C | Cele 372 de lecții se fac mai repede pornind de la conținutul existent. Opționalele sunt o nișă cu puține materiale digitale. | M fiecare |
| B10 | **O singură monedă pentru copil**: bănuții se văd peste tot, iar celelalte (cuburi, cristale, lei de joc) devin „obiecte” câștigate cu bănuți sau în joc. Plafoane zilnice clare, fără „pierzi dacă nu intri azi”. | C, P | Mai ușor de înțeles. Ajută și la motivație fără dependență: recompensa e pentru învățat, nu pentru timpul petrecut. | M |
| B11 | **O singură intrare pentru părinte**: pagina cu link de la învățător devine poarta spre aplicație (cu „Continuă în aplicație” și legarea automată a copilului). Raportul săptămânal de la școală se vede și în zona părintelui din aplicație. | P | Mai puțină confuzie, mai multe conturi activate din clasele cu licență: o cale naturală spre Premium. | M |

### (c) Mari sau strategice

| # | Ce | Pentru | De ce contează | Efort |
|---|---|---|---|---|
| C1 | **Studiul pilot de eficacitate** (e deja decis în SARCINI): clase cu aplicația și clase fără, test inițial și final la 6–8 săptămâni, cu acordul părinților și date anonime. Ideal împreună cu o universitate sau un ISJ. | D, minister, P | Dovada că aplicația ajută. Este cel mai puternic argument de vânzare la școli și la minister și cel mai credibil pentru părinți. | L |
| C2 | **Kitul pentru școala fără internet**: un laptop sau un mini-calculator în clasă, cu aplicația și lecțiile clasei descărcate, la care se conectează tabletele prin Wi-Fi local. Rezultatele se sincronizează când există internet. | Î, D (rural) | Deschide școlile rurale și proiectele finanțate (PNRR, programele pentru școli defavorizate). | L |
| C3 | **Româna ca a doua limbă și școlile cu predare în maghiară**: interfața în maghiară pentru părinți, programa de română pentru școlile cu predare în maghiară, un drum „Învăț româna” pe imagini, pentru copiii care nu vorbesc româna acasă. Vocea doar unde există credite; altfel, imagini și vocea lui Kooli deja înregistrată. | C, Î, P | Incluziune și o piață pe care nu o servește nimeni bine (județele Harghita, Covasna, Mureș; comunitățile de romi; copiii întorși din diaspora). | L |
| C4 | **Integrare cu catalogul electronic și cu SIIIR**: importul claselor și al elevilor, calificativele trimise înapoi. Întâi cu un furnizor folosit des de școlile partenere. | Î, D | Scade foarte mult munca de pornire într-o școală nouă (fără liste copiate de mână). | L |
| C5 | **Oferta pentru școli și inspectorate (B2G)**: pachetul școlii = licență + panoul directorului (B2) + planificarea (B3) + evaluările (B5, B6) + formare pentru profesori (curs scurt, cu adeverința care există deja). | D, ISJ | Transformă funcțiile în ceva ce un director poate cumpăra și justifica la achiziție. | L |
| C6 | **Aplicațiile din magazine și Premium definitiv**: Android și iOS, prețurile și ce intră în Premium (de exemplu: drumul complet, EN, fișele nelimitate; jocurile mari rămân deblocate din învățat, nu din plată). | P | Încasări și încredere. Părinții caută aplicația în magazin, nu în browser. | M–L |
| C7 | **Kooli Prieten** (abonament separat, deja planificat): doar după lansare și după ce protocolul de siguranță e scris împreună cu psihologul. Răspunsurile rostite cu vocea lui Kooli, cu atenție la costul vocii. | C, P | Diferențiere puternică, dar cu risc mare. Rămâne după lucrurile de mai sus. | L |

### De evitat sau de amânat

- Clasamente pe școală sau pe țară pentru copiii mici (păstrăm liga oprită implicit și recordurile personale).
- Încă o lume de joc mare înainte de A1, A2 și B1: aplicația are deja multe jocuri. Golul e acum în instrumentele pentru
  învățători și în dovezile pentru directori.
- Orice voce de dispozitiv pentru Kooli, orice conținut cu sânge sau moarte (inclusiv în opționalele de sport și sănătate)
  și orice joc care seamănă cu un joc cunoscut de pe piață.

---

## 5. Top 10 recomandări, în ordine

1. **Reparăm descărcarea automată „fără internet”**: acum ia tot site-ul (~178.000 de fișiere, ~5,9 GB de sunete) la fiecare
   intrare a profesorului. O facem mică, iar lecțiile și sunetele se descarcă la cerere, pe clasă. (A1, S)
2. **CP în teme, fișe, bilete și teste de unitate**: acum, la CP, aplicația spune „Nu avem lecții pentru această clasă”. (A2, S–M)
3. **Un singur catalog de lecții** (cele 936 din programă) pentru lecții animate, jocuri, teme, fișe, bilete și teste; noile
   întrebări de joc se scriu direct pe el. (B1, M–L)
4. **Bilet de ieșire și temă cu un clic la finalul Modului Predare**, ca să se lege predarea de evaluare. (A3, S)
5. **Panoul de învățare al directorului**, cu raport lunar PDF și fără clasamente de copii. (B2, M)
6. **Planificarea calendaristică generată** din programă și calendarul anului, descărcabilă în Word sau PDF. (B3, M)
7. **Evaluarea inițială și finală + pregătirea pentru EN II și EN IV**, cu raport pe competențe. (B5 + B6, M)
8. **Profilul elevului cu sprijin (CES)**, cu setări care îl urmează la școală și acasă și raport pentru planul de intervenție. (B4, M)
9. **Ecranul „Azi” simplu pentru CP și clasa I + o singură monedă vizibilă**, pentru motivație fără supraîncărcare. (A5 + B10, S–M)
10. **Studiul pilot de eficacitate**, pornit în semestrul al II-lea, ca dovadă pentru școli, minister și părinți. (C1, L)

*De pus în paralel, imediat ce vin creditele (18 ianuarie): planul de voci (A8). Apoi opționalele, începând cu cele care
refolosesc conținutul existent (B9).*
