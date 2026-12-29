# sKOOLplay v139 față de piață (România și lume): ce mai dezvoltăm și ce îmbunătățim

*Cerută de Flavian (29.12.2026): o analiză nouă a aplicației, comparată cu aplicațiile de același fel din România și din
lume, și lista cu ce module noi putem face și ce module existente putem îmbunătăți. Versiunea analizată: **v139**
(`jocuri-v139`). Nu am modificat nimic în repo.*

**Cum am lucrat.** Am citit întâi ce avem deja ca să nu repet: `docs/analiza-aplicatie.md` (v121), toată
`docs/analiza-piata/` (README, grădinițe, after-school, jocuri 3–6, școala jocurilor, `continut-jocuri-2027.md`, ale cărei
primele 10 propuneri sunt făcute în v139), `SARCINI.md` (cererile și hotărârile lui Flavian), „Ce e nou” v127–v139 din
`docs/manual-aplicatie.md` și cele trei manuale (`public/js/manual/art-*.js`), care urmează meniurile. Am verificat în cod
(`server/`, `public/js/`) ce lipsește cu adevărat. Apoi am căutat pe internet noutățile din 2025–2026.

**Limitele cercetării.** Deschiderea directă a site-urilor (WebFetch) a fost blocată din mediul de lucru (de exemplu
mybrightwheel.com, kinderpedia.co, jackrabbitclass.com). Tot ce scrie mai jos despre alte firme vine din **rezultatele
căutării**: sunt cifre și funcții declarate de firme, neverificate independent, iar multe articole din presa românească
sunt advertoriale (marcate „(P)”). La câteva produse nu am găsit noutăți datate 2025–2026 (Wordwall, Boddle, SplashLearn,
Lillio, Procare, Miniclass); le spun explicit acolo unde apar.

**Legendă.** Mărime: **mic** = câteva zile · **mediu** = 1–2 săptămâni · **mare** = peste 2 săptămâni.
Prioritate: **P1** = acum (ianuarie–martie 2027) · **P2** = în primăvară · **P3** = mai târziu.
🎙️ = are nevoie de vocea înregistrată a lui Kooli (acum creditele sunt epuizate) · ⚖️ = cere hotărârea lui Flavian
(atinge o regulă de produs) · [n] = sursa de la §6.

---

## 0. Rezumatul (o pagină)

**Unde suntem.** Pe hârtie, sKOOLplay e acum cel mai larg produs de pe piața românească: nimeni nu are în aceeași
platformă lecții animate pe toată programa CP–IV, jocuri la tablă, evaluări în formatul oficial (EN II–IV, evaluarea
inițială și finală, raportul de la CP), biroul școlii (registru, adeverințe, ALOP, Forexebug, EduSAL, pontaj), grădinița de
stat și privată cu prezență, hrană, observații, fișa de apreciere și raportul descriptiv, after-school-ul cu tura de la
școli și codul de predare, plus aplicația de acasă cu jocuri mari, șah, Muzeu și povești. Kinderpedia (~2.000 de unități
în 35 de țări [6]), Adservio (~1.200 de școli [8]) și EDUS (~600 de școli [13]) acoperă fiecare doar o parte.

**Ce s-a schimbat în piață în 2025–2026 (cele 6 lucruri care contează pentru noi).**
1. **Asistentul AI gratuit pentru profesor a devenit standard**: ClassDojo Sidekick (pe Claude, gratuit) [34][35],
   Khanmigo gratuit pentru profesorii din SUA [40], asistentul Matific (și pe WhatsApp) [54], creditele AI din Seesaw [38],
   Wayground (fostul Quizizz) [49]; în România, LIVRESQ Companion (aprilie 2026, ~10.000 de profesori din 800 de școli) [14]
   și EDUS Intelligence pentru directori (octombrie 2025) [10]. Regula noastră („școlile nu au butoane AI”) ne pune deoparte:
   o transformăm într-un argument („conținut gata făcut și verificat de oameni, fără date trimise la AI”), nu o schimbăm.
2. **Citirea cu voce tare evaluată de aplicație**: Seesaw (cuvinte corecte pe minut) [39], Amira (efect +0,64 într-un
   studiu) [59], Dojo Sparks pentru 3–8 ani, plătit de părinți (~65 $/an) [36]. Noi avem doar proba de citire cronometrată
   de învățător.
3. **Fără grabă**: Kahoot! a introdus „Accuracy”, punctaj doar pe corectitudine, cu cronometrul oprit și timp prelungit
   pentru elevii care au nevoie [50]. Confirmă regula noastră și ne arată ce lipsește: un profil de sprijin pe elev.
4. **Plata în aplicație și traducerea pentru familii** sunt acum funcții de bază la grădinițe: Famly (plăți prin Stripe,
   traducere în 130+ limbi inclusă în orice pachet) [42], Tapestry Pay [43], Brightwheel (autoplată, plata împărțită între
   părinți sau cu subvenția) [41], Kinderpedia (facturi și plăți în aplicație, albume foto) [7]. Noi trecem plățile de mână.
5. **Siguranța documentată**: Kinderpedia anunță un modul de incidente și accidente [4]; Lillio are medicamentele în
   raportul zilei [44]. Noi nu avem registru de incidente sau de medicamente nici la grădiniță, nici la after-school.
6. **România: banii există, dar trebuie arătat cum se cheltuie pe noi.** Școlile pot plăti abonamente la platforme din
   finanțarea de bază, dacă le justifică (Ministerul, pentru Edupedu) [25]; prima de carieră didactică (1.500 de lei, peste
   180.000 de beneficiari) permite până la 525 de lei pe platforme educaționale (Ordinul 4.325/2026) [23][24]; PRIMII aduce
   1,21 miliarde de lei pe 2026–2029, 7.408 lei pe elev pe an, cu activități „Școala după școală” eligibile, la peste 650 de
   școli [17][19]; finanțarea de stat a programului SDS e amânată până în 2028 [20]; after-school-urile private nu au încă o
   lege a lor (studiul Camerei Deputaților, iulie 2026) [22]; catalogul SIIIR nu e obligatoriu, iar ministerul pregătește
   SIMIE și lasă școlile să-și păstreze platformele private [15][16].

**Răspuns la o întrebare deschisă din `SARCINI.md`:** **EDUS** există: EDUS PLATFORM S.R.L. (București), catalog electronic
și platformă de management pentru ~600 de școli, cu EDUS Intelligence (asistent AI pentru director, riscul de abandon din
datele catalogului) [10], un modul de achiziții publice (de la referatul de necesitate la PAAP) [11] și portofoliul
profesional al cadrelor didactice [12]. E un concurent la birou și la director, nu la conținut.

**Ce propun (pe scurt).** Nu încă o lume de joc. Golurile sunt acum (a) **cum cumpără clienții** (dosarul de achiziție
pentru școli și primării, PRIMII, prima de carieră, plata online la privat), (b) **siguranța și încrederea** la grădiniță și
after-school (incidente, medicamente, album cu acord, tabăra de vară cu înscriere), (c) **incluziunea** (profilul de sprijin,
limba familiei) și (d) **dovada** (studiul de eficacitate). Primele 15, în ordine, sunt la §5.

**Patru lucruri de hotărât de Flavian** (detaliile la §5.1): poveștile din Biblie la școală, față de regula „fără conținut
religios deocamdată”; recunoașterea vocii la citire (e „AI” sau nu, la școală?); plata online prin noi (Stripe Connect) sau
doar evidența; albumul foto (stocare pe server în UE).

---

## 1. Piața în 2025–2026: ce e nou, cu sursele

### 1.1 România

| Produs / sursă | Ce e nou sau relevant (2025–2026) | Ce înseamnă pentru noi |
|---|---|---|
| **Kinderpedia** | ~2.000 de grădinițe, școli, after-uri și centre din 35 de țări; 500.000 € de la BCR Seed Starter; module AI și de admitere [6]. Mesaje rapide scrise cu AI (ton, scurtare) [2], rapoarte structurate cu AI [1]. 2025, „anul consolidării”: integrări native cu Salesforce, HubSpot, Kommo, Pipedrive, OpenApply [3]. Date pentru SAGA, WinMentor, SmartBill [5]. Modul de incidente și accidente și evaluarea grupei anunțate [4]. Albume foto, facturi și plăți în aplicație, alertă SMS [7] | e concurentul direct la grădinița privată și la after-school; ne bate la album, plăți, incidente și CRM. Noi îl batem la conținut, la statul român (contabilitate bugetară, stimulent, structuri) și la legătura cu școala |
| **Adservio** | peste 1.200 de școli, peste 1.000.000 de utilizatori; catalog, orar generat, condică, videoconferință [8]; în 2024–2025: modulul Wellbeing (elevul își notează starea zilnic, părintele vede situațiile delicate) și asistent AI pentru directori [9] | nu concurăm pe catalog; la starea emoțională propunem varianta fără urmărire individuală (§4.1) |
| **EDUS** | ~600 de școli [13]; EDUS Intelligence (oct. 2025): asistent AI care răspunde directorului din datele catalogului, riscul de abandon [10]; modulul de achiziții publice: referate de necesitate cu modele, PAAP consolidat automat [11]; portofoliul cadrelor didactice [12] | concurent la birou; ideea de luat (fără AI): **dosarul de achiziție** (§4.6) |
| **LIVRESQ Companion** (Ascendia, cu Google) | lansat pe 9.04.2026: planuri de lecție, fișe, evaluări, adaptare pe niveluri; panou de licențe pentru școală; ~10.000 de profesori din 800 de școli [14] | profesorii români primesc acum AI „la pachet”; noi răspundem cu conținut deja făcut pe programă și cu documentele oficiale gata structurate |
| **Ministerul: catalogul** | SIIIR nu e obligatoriu; 2.873 de unități folosesc catalog electronic (mai 2026); SIMIE va fi baza oficială, platformele private rămân și se sincronizează [15][16] | confirmă decizia din `SARCINI.md` („nu concurăm pe catalog”); urmărim specificațiile SIMIE pentru un export, fără să completăm noi catalogul |
| **PRIMII** (MEC, FSE+) | 1,21 mld. lei, ~50.000 de copii, 2026–2029; 7.408,19 lei pe elev pe an; eligibile: „Școala după școală”, sprijin individualizat, hrană, excursii, tabere, consiliere [17]; mai puțin de jumătate din cele ~1.500 de școli eligibile au aplicat [18]; peste 650 de școli finanțate [19] | avem deja secțiunea PRIMII (echipă, activități, documente); lipsește **after-school-ul nostru folosit ca SDS în școala de stat** și raportul de indicatori (§4.3) |
| **Școala după școală** | finanțarea de la bugetul de stat amânată până în 2028–2029; primăriile pot plăti (ex. Sectorul 6, 15 lei pe zi de prezență) [20][21] | client nou: școala de stat + primăria, cu portalul after-school |
| **After-school-urile private** | fără lege dedicată; Camera Deputaților a comparat reglementarea din UE și Marea Britanie (iulie 2026) [22] | o lege poate veni: registrul de incidente, acordurile și raportul copii/adult ne pregătesc pentru ea |
| **Prima de carieră didactică 2026** | 1.500 de lei; minimum 975 pentru cursuri, restul (≤525 de lei) pentru materiale, software, licențe și **abonamente la platforme educaționale** (Ordinul 4.325/2026) [23][24] | învățătoarea își poate plăti singură un abonament de profesor; ne trebuie factură pe nume și o pagină care explică asta (§4.6) |
| **Cumpărarea platformelor de către școli** | MEC: abonamentele se pot plăti din finanțarea de bază (bunuri și servicii), dacă sunt prevăzute în buget și justificate; standardele de dotare din 2022 prevăd software educațional [25] | argumentul de vânzare cel mai concret pe care îl avem: îl punem într-un dosar gata făcut |
| **Educația timpurie** | înscrierile 2026: 25 mai–18 iunie, iar în situații excepționale și în timpul anului [26]; 439 de posturi pentru 23 de creșe noi (martie 2026) [27]; formare PNRR pentru peste 20.000 de educatori [28] | înscrierile (făcute în v138) trebuie gata de mai; creșele sunt o piață nouă (§4.2) |
| **Twinkl România** | abonament cu resurse traduse și adaptate programei românești, povești Twinkl Originals în română, colecția de incluziune [29] | educatoarele și învățătoarele plătesc deja pentru fișe; fișele noastre din programul pe an trebuie să fie la fel de ușor de găsit |
| **Altele** | Kidibot: lectură prin chestionare, peste 100.000 de utilizatori [30]; Școala din Viitor (Vodafone): lecții de AI, 17.000 de elevi, folosite și la III–IV [31]; Applaydu „Let's Story”: povești construite de familie (în engleză), fără reclame [32]; **Miniclass**: nu am găsit o platformă cu acest nume (de lămurit de Flavian, ca la Edus) | Kidibot rămâne singurul concurent românesc pe lectură pentru copii |

### 1.2 Internațional

| Produs | Ce e nou sau relevant (2025–2026) | Sursa |
|---|---|---|
| **ClassDojo** | Sidekick: asistent AI pe Claude, gratuit pentru toți profesorii (planificare, mesaje, administrativ); pentru districte (2025–26): mesaje urgente prin SMS, totul gratuit; **Dojo Sparks**: antrenor de citit pentru 3–8 ani care ascultă copilul citind, lecții de ~15 minute, ~65 $/an; **Dojo Tutor**: meditații online cu profesori | [33][34][35][36][37] |
| **Seesaw** | 2025: hub AI și asistent de activități; 2026: traducerea activităților întregi în zeci de limbi, 11 limbi noi de interfață; planul gratuit restrâns din 30.06.2026; **Reading Fluency**: elevul se înregistrează citind, aplicația calculează cuvintele corecte pe minut, profesorul poate corecta scorul | [38][39] |
| **Khan Academy Kids** | gratuit pentru familii și profesori; „Khan Kids for Schools”: 5 $/elev/an (rapoarte, evaluări PreK, formare), gratuit pentru grădinițele publice în 2026–27 și 2027–28; Khanmigo gratuit pentru profesori; 2026: diagrame interactive și exersare țintită (cu Google.org) | [40] |
| **Brightwheel** | 2025–2026: evaluări ale dezvoltării pe baze științifice și rapoarte pentru familie („Experience Assessments”); asistent AI pentru educatoare (unele pagini spun „în curând”); autoplată, subvenții ținute separat, plata împărțită între doi plătitori; pagini dedicate pentru guverne și rețele, și pentru after-school | [41] |
| **Famly** | traducere live în 130+ limbi (fluxul de știri, mesaje, observații), inclusă în orice pachet; Sidekick (asistent de scris); plăți în aplicație prin Stripe, plata automată obligatorie la alegerea grădiniței; principiul „arătăm mereu când e AI” | [42] |
| **Tapestry** (EYFS) | plăți în aplicație (Tapestry Pay, cu Unipaas), jurnale tipărite, notificări în masă pentru jurnalul de îngrijire | [43] |
| **Lillio** (fost HiMama) | raportul zilei pentru unul sau mai mulți copii deodată: mese, somn, toaletă, activități, **medicamente**; curriculum cu planuri zilnice și teme lunare pe 0–3 și 3–5 ani. Nu am găsit lansări datate 2025–2026 | [44] |
| **Procare / Playground** | Procare: dezvoltare accelerată cu AI (2026), fără o listă clară de funcții noi; Playground: agent vocal AI pentru înscrieri, prognoza înscrierilor, aplicație cu marca centrului; o singură sursă (neconfirmată) spune că Procare a cumpărat Playground în 2026 | [45][46] |
| **Sawyer / Jackrabbit** (after-school) | Sawyer: 13 milioane de rezervări în 2025, 17% cu plata în rate; familiile se înscriu la taberele de vară în ianuarie–martie; 15–16 este ora cea mai căutată. Jackrabbit: recapitularea 2025 există, dar n-am putut citi lista | [47][48] |
| **Wayground** (fost Quizizz, iunie 2025) | din „quiz” în platformă de învățare suplimentară cu AI: traducere, ajustarea dificultății, font pentru dislexie, citire cu voce, peste 25 de adaptări pe elev, lecții pe standarde | [49] |
| **Kahoot!** | **Accuracy**: punctaj doar pe corectitudine, cronometru oprit, timp prelungit (2025–2026); AI pe standarde (doar SUA); kahoot-uri create din ChatGPT; ales în programul britanic pentru conținut educațional cu AI | [50] |
| **Blooket** | sezoane cu temă (sezonul 7, sept. 2025: 4 moduri noi, „class pass”); peste 15–25 de moduri, unele doar cu abonament | [51] |
| **Prodigy** | Prodigy Math Facts (martie 2026, gratuit pentru profesori); Quick Quiz pentru recapitularea cu toată clasa; Homeschool Companion (aprilie 2026) | [52] |
| **IXL** | raportul de creștere pe an la diagnostic (mai 2026); LitRange: nivelul de lectură al elevului, ca să găsească texte potrivite (ian. 2026) | [53] |
| **Matific** | asistent AI pentru profesor (găsește activități după obiectiv, arată unde are clasa nevoie de sprijin), și pe WhatsApp; rulează pe Claude; raport de stăpânire și „cât de pregătită e clasa” | [54] |
| **Lingokids** | prima versiune localizată (spaniolă, portugheză, oct. 2026); lecții despre meserii (cu NASA, WWF); colecții Disney/Pixar; studio intern de conținut cu AI | [55] |
| **Duolingo** | cursul de șah (aprilie–mai 2025), apoi partide cu prietenii; matematica în aplicația principală | [56] |
| **Epic** | 2026: ediții pentru copiii cu dislexie, cărți citite cu voce, comunitatea părinților (grup privat, ca părinții să modeleze produsul) | [57] |
| **Toddle** (LMS) | AI pentru rapoartele de sfârșit de perioadă, portofoliul care intră direct în raport, etichetarea fiecărei lucrări cu obiectivul | [58] |
| **Boddle, SplashLearn, Wordwall** | nu am găsit noutăți datate 2025–2026 în rezultatele căutării | – |

### 1.3 Ce reiese (cinci tendințe)

1. **AI-ul trece de la „generează un quiz” la „asistentul care știe datele clasei”** (EDUS Intelligence, Matific, ClassDojo).
   Noi avem deja datele (ce le e greu, harta greșelilor, raportul învățării); le putem arăta fără AI, ca răspunsuri gata
   calculate („ce să repet mâine”).
2. **Vocea copilului devine date de evaluare** (Seesaw, Amira, Dojo Sparks). E puternic pentru CP–II, dar cere grijă la
   date: la noi, vocea nu se păstrează și recunoașterea e doar pe dispozitiv.
3. **Viteza iese din joc** (Kahoot! Accuracy). Regula noastră e acum și practica pieței.
4. **Administrarea de la grădiniță se închide în buclă cu banii** (plată, autoplată, subvenție, factură). Fără plată, la
   privat rămânem „al doilea program” lângă Kinderpedia.
5. **Vânzarea către instituții se face cu documentele cumpărătorului** (EDUS: referate și PAAP; Khan: gratuit pentru
   grădinițele publice; Brightwheel: pagini pentru guverne). La noi, directorul și primăria nu au încă hârtia de care au
   nevoie ca să ne cumpere.

---

## 2. Ce avem în v139 (pe scurt, ca bază de comparație)

- **Școala**: lecții animate pe toată programa (936/936 obligatorii, 372 de opționale), Modul Predare, 19 jocuri pe tablă cu
  formatele noi (Adevărat sau nu?, Ordonează, Coșuri…), amestecul săptămânii, pachetele de sezon, teme, fișe A/B, bilet de
  ieșire, teste de unitate, calificative propuse, EN II și IV (antrenament și după probă), evaluarea inițială și finală,
  raportul anual CP și clasa I, ÎR cu PII, citire fluentă, legătura cu părinții (anunțuri, mesaje între adulți, cereri),
  raportul zilei (singurul AI vizibil), raportul săptămânii, planificarea calendaristică, PRIMII, biroul (registru,
  adeverințe, calendarul directorului, raportul învățării, contabilitate ALOP/CFP/Forexebug/EduSAL, pontaj, plata cu ora),
  grădinițele-structură.
- **Grădinița** (stat și privată): prezență, sosire–plecare și „cine îl ia”, hrana și porțiile, contribuția pentru hrană,
  stimulentul educațional și „Masă sănătoasă”, plățile primite (evidență), opționale, anunțuri, cereri, acorduri,
  raportul de seară, notificări, înscrieri online și lista de așteptare, jurnalul de observații A–E, fișa de apreciere,
  ciorna raportului descriptiv, programul pe 36 de săptămâni, poveștile săptămânii, Jocul grupei v2/v3 pe proiector,
  dimineața grupei, harta anului, zilele de sărbătoare, mișcarea, trusa de pornire, grădinița demo.
- **After-school**: prezență, sosire–plecare, codul de predare, tura de la școli, temele (și cele de la învățătoare),
  jocul după teme, idei fără ecran, Expediția, cluburi pe 8 săptămâni, raportul de seară și al lunii, anunțuri, cereri,
  acorduri, masa și alergiile, încasările (abonament, masă, opționale, reducere frați), înscrieri online, codul centrului cu
  credite Premium pentru familii.
- **Acasă 6–10**: drumul lecțiilor, nivelul potrivit singur, Marea provocare, simulările EN, jocurile clasei acasă, șah
  (8 centuri, ~1.200 de probleme, șahul mic), Lumea Cuburilor (60 de provocări), Orașul, Muzeul, cărți, povești de noapte,
  povești adevărate, Kooli Fulger, Școala jocurilor, cărțile lui Kooli, „Repetă după mine” (pe dispozitiv), prieteni
  aprobați, o singură monedă vizibilă, Premium.
- **Acasă 3–6**: Joacă (mai bogat), Construim, Poienița și Albumul, povești 3 și 4 ani, drumul zilei variat, fișa de
  frigider, „Azi la grădiniță”, pachetele de sezon.

**Ce am verificat în cod că lipsește** (nu doar în documente): album foto/portofoliu (nu există), registru de incidente
sau de medicamente (nu există), plată online pentru grădiniță/after-school (Stripe e folosit doar la Premium-ul familiei),
profil de sprijin pe elev la școală (doar „Ușor de citit” și „Contrast” pe dispozitiv), traducere sau interfață în
maghiară (nu există), raport copii/adult și ture de personal (nu există), caietul de vacanță (nu există).

---

## 3. Comparația, modul cu modul

### 3.1 Școala

| Modulul nostru | Ce au alții | Ce ne lipsește | Ce avem în plus |
|---|---|---|---|
| Lecții animate și Modul Predare | Khan Kids (activități scurte, gratuit) [40]; Seesaw (biblioteca de activități, traduse) [38]; LIVRESQ (lecții generate cu AI) [14] | traducerea interfeței pentru elevii care nu vorbesc româna acasă | toată programa românească, voce înregistrată, Kooli care „dă lecția înapoi” |
| Jocurile clasei (19) | Kahoot! (Accuracy, fără viteză) [50]; Blooket (sezoane, 15–25 de moduri) [51]; Wayground [49]; Prodigy Quick Quiz [52] | un comutator clar „fără grabă / timp prelungit” pe joc și pe elev | conținutul pe lecția de azi, jocurile copilăriei românești, fără clasament pe viteză |
| Teme, fișe, bilet de ieșire, teste | Wayground (25+ adaptări pe elev, dislexie, citire cu voce) [49]; Matific (raport de stăpânire) [54] | **profilul de sprijin pe elev** (CES), care să urmeze elevul în toate instrumentele (era B4 în `analiza-aplicatie.md`, încă deschis) | fișele pe hârtie, biletul fără tablete, calificativele propuse |
| Citirea (proba de un minut, înțelegerea pe 3 niveluri) | Seesaw Reading Fluency (cuvinte corecte pe minut) [39]; Amira [59]; IXL LitRange (nivelul de lectură) [53] | citirea înregistrată și numărată de aplicație; nivelul de lectură al fiecărei cărți | 372 de cărți și 500 de povești pe clase, scrise de noi |
| Evaluări (EN, inițială, finală, raport CP/I) | IXL (raportul de creștere pe an) [53]; Khan Kids (evaluări PreK) [40] | un raport scurt „cum a crescut clasa” pentru ședința cu părinții | formatul oficial românesc, baremul, PII, procesul-verbal |
| Legătura cu părinții | ClassDojo (SMS pentru urgențe) [33]; Famly (traducere în 130+ limbi) [42] | mesaje în limba familiei (maghiară, ucraineană, engleză) | mesaje doar între adulți, cereri care ajung la secretariat |
| Raportul zilei (AI vizibil) | ClassDojo Sidekick, Toddle, Kinderpedia (scriere cu AI) [34][58][1] | – | numele copilului nu pleacă la AI; trimis doar de învățător |
| Asistentul profesorului | Sidekick, Khanmigo, Matific, LIVRESQ (AI) | ⚖️ nu facem AI; putem face **„Găsește repede”**: căutarea fără AI după competență, temă sau greșeala clasei, în lecții, jocuri și fișe | Kooli din manual, care duce la pagina potrivită |
| Director: raportul învățării, calendar | EDUS Intelligence (abandonul din catalog) [10]; Adservio (asistent AI) [9] | semnalul timpuriu de risc din datele noastre (absențe la ÎR, teme nefăcute), fără AI, doar ca listă pentru învățător | forma pentru inspectorat fără nume, grupurile sub 5 ascunse |
| Biroul (secretariat, contabilitate) | EDUS (achiziții: referate, PAAP) [11]; Kinderpedia (export SAGA, SmartBill) [5] | modelul de **referat de necesitate** pentru propriul abonament; legătura achiziției cu ALOP | contabilitatea bugetară completă |
| Portofoliul | Toddle (portofoliul intră în raport) [58]; Seesaw; EDUS (portofoliul profesorului) [12] | portofoliul elevului (lucrări, fișe scanate) | adeverința de portofoliu pentru profesor |
| Catalog | Adservio, EDUS, SIIIR/SIMIE [15][16] | nu facem catalog (decizie); doar export compatibil când apar specificațiile SIMIE | – |

### 3.2 Grădinița (stat și privată)

| Modulul nostru | Ce au alții | Ce ne lipsește | Ce avem în plus |
|---|---|---|---|
| Prezență, sosire–plecare | toți (Brightwheel, Famly, Kinderpedia) | – | legătura cu hrana, stimulentul și pontajul |
| Raportul de seară | Lillio (mese, somn, toaletă, medicamente, pentru mai mulți copii deodată) [44]; Tapestry (în masă) [43] | **medicamentele** și (pentru creșe) somnul, scutecele, biberonul | raportul pe domeniile curriculumului |
| Plăți | Famly Pay (Stripe), Tapestry Pay, Brightwheel (autoplată, subvenții, plata împărțită), Kinderpedia (facturi în aplicație) [41][42][43][7] | **plata online, chitanța, autoplata** la privat | contribuția pentru hrană cu zilele absente (stat) |
| Comunicare | Famly (traducere 130+), Kinderpedia (SMS de urgență, mesaje cu AI) [42][7][2] | traducerea; o alertă de urgență pentru toată grădinița | acordurile cu text versionat |
| Fotografii | toți au album și jurnal (Tapestry tipărește jurnale) [43][7] | **albumul grupei și portofoliul copilului** (acordurile pentru foto sunt gata din v138) | – |
| Siguranță | Kinderpedia: incidente și accidente [4] | **registrul de incidente și accidente**, cu confirmarea părintelui | codul de predare (la after-school) |
| Observații, fișa A/D/Ns, raport descriptiv | Famly, Tapestry, Brightwheel (evaluări cu rapoarte pentru familie) [41] | – | fișa oficială românească (Anexa 4), ciorna raportului descriptiv |
| Planificare, joc pe proiector | Lillio (teme lunare) [44]; Twinkl RO (fișe) [29] | **fișe tipăribile pe săptămâna din program** (propunerea 14 din `gradinite.md`, deschisă) | programul pe 36 de săptămâni, Jocul grupei pe proiector, aceeași temă acasă |
| Înscrieri | Kinderpedia (admitere, CRM) [3][6]; Playground (prognoza înscrierilor) [46] | legătura cu calendarul oficial (25 mai–18 iunie) [26] și un tablou pentru primărie | lista de așteptare comună cu after-school-ul |
| Grădinițele de stat, primăria | Brightwheel pentru guverne și rețele [41]; Khan Kids gratuit pentru grădinițele publice [40] | **panoul primăriei** (mai multe grădinițe, fără nume) | contabilitate bugetară, structuri arondate |
| Trecerea la CP | Khan Kids (evaluări PreK) [40] | **„Gata pentru clasa pregătitoare”** (propunerea 15 din `gradinite.md`, deschisă) | aceeași platformă la grădiniță și la școală |

### 3.3 After-school

| Modulul nostru | Ce au alții | Ce ne lipsește | Ce avem în plus |
|---|---|---|---|
| Tura de la școli, codul de predare | KidCheck, Pikmykid (în `after-school.md`) | microbuzul (P3-1, deschis) | orele pe zile ale fiecărui copil, bifele pe stradă |
| Încasări | Sawyer (17% plata în rate) [47]; Brightwheel after-school [41] | **plata online** și chitanța | reducerea pentru frați, masa din prezență |
| Înscrieri | Sawyer (taberele: înscrieri ianuarie–martie) [47] | **tabăra și programul de vacanță pe săptămâni**, cu înscriere și plată pe săptămână | lista de așteptare |
| Teme | – (niciun concurent nu urmărește temele pe copil) | – | temele de la învățătoare, direct în jurnal |
| Cluburi | Jackrabbit (clase) [48] | – | kiturile de 8 săptămâni cu conținut |
| Siguranță | Kinderpedia (incidente) [4] | **incidente și medicamente**; raportul copii/adult și turele (P2-7, deschis) | acordurile pentru drumul de la școală |
| Școli de stat (SDS, PRIMII) | – | **pachetul SDS/PRIMII**: portalul folosit de școala de stat, cu raportul de indicatori [17][20] | secțiunea PRIMII din școală |

### 3.4 Acasă, 6–10 ani

| Modulul nostru | Ce au alții | Ce ne lipsește | Ce avem în plus |
|---|---|---|---|
| Lecții, drumul copilului, nivelul potrivit | Khan Kids (gratuit), Prodigy (Homeschool Companion) [40][52] | – | programa românească, simulările EN |
| Cărți și povești | Epic (ediții pentru dislexie, cărți citite) [57]; IXL LitRange [53] | **nivelul de lectură** al fiecărei cărți și recomandarea „pe măsura ta” | 1.082 de texte originale |
| Citit cu voce | Dojo Sparks (~65 $/an) [36] | **„Citesc cu voce tare”** (numără cuvintele citite, pe dispozitiv) | „Repetă după mine” la limbi străine (deja pe dispozitiv) |
| Șah | Duolingo (curs, partide cu prietenii) [56] | – | 8 centuri, șahul mic, partide doar cu prieteni aprobați |
| Vacanța | Prodigy Homeschool [52]; caietele de vacanță tipărite | **caietul de vacanță** (era A4 în `analiza-aplicatie.md`, deschis) | provocarea zilei pe vacanță |
| Comunitatea părinților | Epic (grup privat al părinților) [57] | un grup de părinți-pilot, în afara aplicației | – |

### 3.5 Acasă, 3–6 ani

| Modulul nostru | Ce au alții | Ce ne lipsește | Ce avem în plus |
|---|---|---|---|
| Povești | Lingokids, Khan Kids, Applaydu (povești create de familie) [55][40][32] | **povești pentru 5–6 ani** (M3 din `continut-jocuri-2027.md`, deschis) | poveștile săptămânii de la grădiniță, acasă |
| Citit | Dojo Sparks (3–8 ani, ascultă copilul) [36] | primii pași de citit cu părintele (aprilie–august înainte de CP) | – |
| Cântece și mișcare | Lingokids (cântece, episoade) [55] | cântecul săptămânii 🎙️ | Mișcă-te ca…, Statuile |
| Trecerea la școală | – | **„Gata de școală” acasă**, legat de grădiniță | aceeași platformă cu învățătoarea de CP |

### 3.6 Comun (manual, demo, vânzare)

| Ce | Ce au alții | Ce ne lipsește | Ce avem în plus |
|---|---|---|---|
| Vânzarea către școli și primării | EDUS (achiziții, consultanță) [11]; Khan Kids (gratuit pentru publice, 5 $/elev) [40]; Brightwheel (pagini pentru guverne) [41] | **dosarul de achiziție** gata făcut; pagina „cum ne plătiți” (finanțarea de bază, PRIMII, prima de carieră) | gratuitatea pentru școli (`docs/gratuitate-scoli.md`), demo pe roluri |
| Dovada | Amira (studii, efect +0,64) [59] | **studiul de eficacitate** (C1, deschis) | – |
| Limba familiei | Famly, Seesaw, Lingokids [42][38][55] | interfața părinților în maghiară; mesaje tip traduse | – |
| Demo | Famly („tur de 3 minute”) [42] | un tur scurt pe produs, public | școala, grădinița și after-school-ul demo, clipurile din manual |
| Manual | centrele de ajutor ale tuturor | – | manualul în aplicație, cu Kooli care duce la pagină |

---

## 4. Propunerile

Fiecare propunere: **ce e**, **de ce** (dovada din piață), **mărime**, **impact** (pentru cine; vânzări, retenție,
învățare), **prioritate**. Codurile sunt noi (Ș-, G-, A-, F-, M-, C-) ca să nu se încurce cu cele din analizele vechi.
Toate respectă regulile: fără clasamente, fără chat liber pentru copii, fără AI la școli (în afară de raportul zilei), fără
presiune de serie, cutii la noroc sau vânzare către copil, fără CNP/dată de naștere/domiciliu păstrate, fără conținut
religios nou, nimic completat în locul nimănui în SIIIR, catalog sau documente oficiale (doar modele și ciorne), conținut
original, Kooli doar cu vocea înregistrată. Manualul (`art-*.js` + `docs/manual-aplicatie.md`) se actualizează în același
commit cu fiecare.

### 4.1 Școala

**Module noi**

| # | Ce e | De ce (piața) | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **Ș-N1** | **🧩 Profilul de sprijin al elevului** (pe pagina elevului, de învățător): fără cronometru, timp prelungit, mai puține variante, scris pentru dislexie, întrebări citite (unde există voce), temă pe nivelul lui. Îl urmează în jocuri, teme, bilete, provocarea zilei și, dacă părintele leagă contul, acasă. Plus raportul de progres pentru dosarul elevului (PII), fără diagnostic scris în aplicație | Wayground: 25+ adaptări pe elev, font pentru dislexie, citire cu voce [49]; Kahoot! Accuracy, timp prelungit [50]; Epic, ediții pentru dislexie [57]. Era B4 în `analiza-aplicatie.md`; în cod există doar setările pe dispozitiv | mediu | învățător, copil, părinte; învățare și vânzare la ISJ/CJRAE; incluziune reală | **P1** |
| **Ș-N2** | **🔎 „Găsește repede”** (fără AI): o căutare care răspunde la „ce fac mâine cu clasa?” din datele noastre: lecțiile la care clasa greșește, competența din programă, tema săptămânii, și dă lecția animată, jocul, fișa și biletul potrivite, într-un singur ecran | Matific: asistentul găsește activități după obiectiv și arată unde are clasa nevoie [54]; ClassDojo Sidekick, LIVRESQ [34][14]. Noi avem datele și conținutul, fără să generăm nimic | mediu | învățător; retenție zilnică; răspunsul nostru la „asistenții AI” | P2 |
| **Ș-N3** | **📖 Citesc cu voce tare** (școală, după pilotul de acasă F-N1): elevul citește pe tabletă un text din cărțile clasei; recunoașterea vocii **doar pe dispozitiv** numără cuvintele citite corect pe minut; învățătorul ascultă la clasă și corectează scorul; vocea nu se păstrează. Intră în proba de citire fluentă existentă | Seesaw Reading Fluency (cuvinte corecte pe minut, profesorul poate corecta) [39]; Amira [59] | mare | învățător CP–II, părinte; învățare (citirea e golul nr. 1 în România) | P3 ⚖️ (e „AI” la școală?) |
| **Ș-N4** | **🌡️ Termometrul clasei**: dimineața, elevii ating unul din 4 chipuri pe tabla clasei; învățătorul vede doar **totalul** pe clasă (fără nume, fără istoric pe copil), plus o lecție scurtă de emoții de pornit când clasa e agitată | Adservio Wellbeing (starea notată zilnic, văzută de părinte) [9]; ClassDojo Big Ideas (în analiza din 29.12). Varianta noastră nu urmărește copilul, ca să nu creăm date sensibile | mic | învățător, copil; climatul clasei | P3 |

**Îmbunătățiri la modulele existente**

| # | Ce e | De ce | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **Ș-Î1** | **„Fără grabă” la toate cele 19 jocuri**: un comutator pe joc (punctaj doar pe răspunsuri corecte, fără cronometru) și setarea implicită pentru elevii cu profil de sprijin | Kahoot! Accuracy [50]; regula noastră (fără viteză la CP–I) | mic | învățător, copil | P1 (împreună cu Ș-N1) |
| **Ș-Î2** | **„Cum a crescut clasa”**: o pagină A4 pentru ședința cu părinții, din evaluarea inițială → finală, biletele și temele (pe clasă, fără clasament; pe elev doar în fișa părintelui lui) | IXL, raportul de creștere pe an [53] | mic | învățător, părinte, director; retenție la reînnoire | P2 |
| **Ș-Î3** | **Semnalul timpuriu pentru învățător** (fără AI): o listă „acești copii au lipsit des de la ÎR / nu au făcut ultimele 3 teme / au 🔴 la ultimele bilete”, cu ce poate face (temă de recuperare, mesaj la părinte) | EDUS Intelligence, riscul de abandon din catalog [10]; PRIMII cere tocmai prevenirea abandonului [17] | mic | învățător, director; argument PRIMII | P2 |
| **Ș-Î4** | **Poveștile din Biblie la școală**: în „Cărți de citit” pentru clasă apar și cele 20 de povești „Biblia și credințele lumii”. Propun ca școala să le poată ascunde (sau să fie ascunse implicit la școală) | regula „fără conținut religios deocamdată” (pachetele de sezon, 29.12) vs. cererea lui Flavian din 25.12 | mic | director, părinți; evită o reclamație | P1 ⚖️ |

### 4.2 Grădinița (stat și privată)

**Module noi**

| # | Ce e | De ce (piața) | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **G-N1** | **🩹 Registrul incidentelor, accidentelor și medicamentelor** (comun cu after-school-ul): „s-a lovit la 10:20, am pus gheață”, „i s-a dat siropul la 13:00, după cererea scrisă a mamei”; notificare imediată la familie, „✓ Am luat la cunoștință”, cererea de administrare a medicamentului de la părinte (cu doza și ora), raportul lunar pentru director. Fără diagnostic, fără date medicale în plus față de ce scrie părintele | Kinderpedia: modulul de incidente și accidente [4]; Lillio: medicamentele în raportul zilei [44]; propunerea P2-5 din `after-school.md`, deschisă | mediu | director, educatoare, părinte; siguranță și încredere, cerut la orice vizită de vânzare | **P1** |
| **G-N2** | **💳 Plata online la grădinița privată** (comun cu after-school-ul): „Cât aveți de plată” devine buton de plată cu cardul, chitanța în pagina familiei, autoplata lunară (opțional), plata împărțită între doi părinți; încasarea se trece singură în evidență | Famly Pay (Stripe), Tapestry Pay, Brightwheel (autoplată, plata împărțită), Kinderpedia (facturi și plăți în aplicație) [42][43][41][7] | mare | proprietarul grădiniței, părinte; **vânzări la privat** (fără plată rămânem „al doilea program”) | **P1** ⚖️ (Stripe Connect: banii merg la grădiniță; comisioane; factura și e-Factura de verificat cu contabilul) |
| **G-N3** | **📸 Albumul grupei și portofoliul copilului**: fotografii doar pentru copiii cu acord (acordurile sunt gata din v138), redimensionate, șterse la final de an sau la cerere; portofoliul pe domeniile A–E se leagă de jurnalul de observații și intră în ciorna raportului descriptiv | toți concurenții au album (Kinderpedia, Famly, Tapestry, cu jurnale tipărite) [7][43]; Toddle: portofoliul intră în raport [58]; propunerea 8 din `gradinite.md` | mare | părinte (funcția cea mai cerută), educatoare; vânzări la privat | P2 ⚖️ (stocare în UE, cost) |
| **G-N4** | **🎒 Gata pentru clasa pregătitoare** (grupa mare, aprilie–iunie): 8 săptămâni de activități de trecere (pe proiector și acasă), lista „ce știe deja” din fișa de apreciere, pentru părinte; cu acordul părintelui, învățătoarea de CP din aceeași platformă primește în septembrie un rezumat scurt al copilului | nimeni nu are grădinița și școala în aceeași platformă; Khan Kids are evaluări PreK [40]; propunerea 15 din `gradinite.md` | mediu | educatoare, părinte, învățătoare CP; aduce familiile în aplicația de acasă (Premium) și școlile spre grădinițele lor | P2 |
| **G-N5** | **🏛️ Panoul primăriei** pentru grădinițele de stat (și școlile) dintr-o localitate: prezența medie, porțiile, stimulentul și „Masă sănătoasă” pe luni, cererile de înscriere și locurile libere, fără nume de copii; descărcare pentru consiliul local | Brightwheel are pagini și facturare pentru guverne și rețele [41]; Khan Kids e gratuit pentru grădinițele publice [40]; primăriile plătesc SDS și hrana [20][21] | mediu | primar, director; **vânzare către primării** (un contract pentru toate unitățile) | P2 |
| **G-N6** | **👶 Creșa (0–3 ani)**: raportul zilei cu somn, scutece, biberon, masă, starea; adaptarea primelor 2 săptămâni (ore, notițe pentru părinte); grupele de creșă în prezență și hrană | 23 de creșe noi și 439 de posturi în 2026 [27]; Lillio: somn și toaletă în raportul zilei [44] | mediu | directorul de creșă, părinte; piață nouă | P3 |

**Îmbunătățiri la modulele existente**

| # | Ce e | De ce | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **G-Î1** | **Fișe de tipărit pentru fiecare săptămână din program** (2–3 pe săptămână: grafomotricitate, numărat, labirint, colorat după cod; varianta mică și mare), ușor de găsit din „Azi la grupă” | Twinkl România vinde exact asta, adaptat programei [29]; propunerea 14 din `gradinite.md`, deschisă | mediu (ilustrații originale) | educatoare; retenție zilnică | P2 |
| **G-Î2** | **Raportul de seară în masă**: o bifă pentru toată grupa („toți au mâncat tot”, „toți au dormit”), apoi doar excepțiile pe copil | Lillio, Tapestry (pentru mai mulți copii deodată) [44][43] | mic | educatoare (timp) | P2 (de verificat întâi pe ecran cât durează acum) |
| **G-Î3** | **Înscrierile pe calendarul oficial**: perioadele din calendarul ministerului (25–29 mai cererile, până pe 18 iunie) apar singure, cu mesajele către familii; înscrierea în timpul anului pentru „situații excepționale” | calendarul 2026 [26] | mic | director; sezonul cel mai încărcat | P2 (gata până la 1 mai) |
| **G-Î4** | **Alerta de urgență**: un anunț „❗ Urgent” pentru toată grădinița, care sună pe telefon chiar dacă familia a oprit celelalte notificări | Kinderpedia, alerta SMS [7]; ClassDojo, SMS pentru urgențe [33] | mic | director, părinte; siguranță | P2 |

### 4.3 After-school

**Module noi**

| # | Ce e | De ce (piața) | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **A-N1** | **☀️ Tabăra și programul de vacanță**: săptămâni tematice (iarnă, intersemestrială, vară), înscriere și plată pe săptămână, locuri pe săptămână cu lista de așteptare, programul zilei gata făcut (din „Idei după teme”, kiturile de club și Expediție), ieșirile cu acordul pe ieșire, prezența de toată ziua | Sawyer: familiile se înscriu la taberele de vară în **ianuarie–martie**, 13 milioane de rezervări, prețurile taberelor +20% [47]; propunerile P2-2 și A3 din analizele anterioare, deschise | mediu | managerul centrului; **vânzări** (vara e perioada cea mai bănoasă) | **P1** (gata până în februarie) |
| **A-N2** | **🏫 Pachetul SDS / PRIMII pentru școlile de stat**: portalul after-school folosit de școală pentru activitățile „Școala după școală” din PRIMII sau plătite de primărie: prezența pe zile, masa, activitățile, temele, raportul de indicatori pe copil și pe lună, descărcabil pentru dosarul proiectului (model, nu formular oficial) | PRIMII: 7.408 lei pe elev pe an, SDS și hrana eligibile, 650+ școli finanțate [17][19]; SDS de la stat amânat până în 2028, primăriile plătesc [20][21]; avem deja secțiunea PRIMII la școală | mediu | director, echipa de proiect, primărie; **vânzare la școlile de stat** | **P1** |
| **A-N3** | **👩‍🏫 Turele personalului și raportul copii/adult**: cine e de serviciu acum, câți copii sunt în centru față de câți adulți (din sosiri și plecări), atenționare când raportul trece de pragul ales de centru | propunerea P2-7 din `after-school.md`, deschisă; o lege a after-school-urilor poate cere asta [22] | mediu | managerul centrului; siguranță | P3 |
| **A-N4** | **🚐 Microbuzul**: ruta, ordinea opririlor, „a urcat / a coborât”, ora estimată pentru părinte | propunerea P3-1, deschisă | mediu | centrele cu transport | P3 |

**Îmbunătățiri la modulele existente**

| # | Ce e | De ce | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **A-Î1** | **Plata online** (G-N2) și **incidentele și medicamentele** (G-N1), aceleași ca la grădiniță | vezi G-N1, G-N2 | – | – | P1 |
| **A-Î2** | **„După teme” v2** (A1 din `continut-jocuri-2027.md`, deschis): runda „Mare + mic”, problema săptămânii, 40 de jocuri fără ecran | grupa e amestecată CP–IV; 10 jocuri fără ecran se termină repede | mic–mediu | animator, copil; retenție | P2 |
| **A-Î3** | **Raportul lunii cu ce a lucrat copilul la teme** pe materii (fără note, fără comparații) și, dacă școala folosește sKOOLplay, cu lecțiile predate în clasă | Brightwheel, rapoarte pentru familie [41]; avem deja raportul lunii și temele de la învățătoare | mic | părinte; retenție (părintele vede pentru ce plătește) | P3 |

### 4.4 Acasă, 6–10 ani

| # | Ce e | De ce (piața) | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **F-N1** (nou) | **📖 Citesc cu voce tare acasă** (pilotul pentru Ș-N3): copilul citește o pagină din cartea lui; recunoașterea vocii **doar pe dispozitiv** (ca „Repetă după mine”) arată cuvintele citite, părintele vede „a citit 42 de cuvinte pe minut, cu 3 cuvinte sărite”; fără înregistrare păstrată, cu comutatorul existent „🎤 Repetarea la microfon”. Unde dispozitivul nu are recunoaștere în română, butonul nu apare | Dojo Sparks, plătit de părinți (~65 $/an) [36]; Seesaw, Amira [39][59]. Motiv puternic de Premium pentru CP–II. **De testat întâi** cât de bine recunoaște telefonul vocea unui copil în română | mare | părinte, copil CP–II; învățare, Premium | P3 (pilot) |
| **F-N2** (nou) | **🗓️ Caietul de vacanță**: învățătorul (sau părintele cu Premium) alege lecțiile semestrului și primește un pachet pe zile: fișe (tipărite sau pe tabletă), provocarea zilei pe vacanță, o carte pe săptămână, QR pentru părinți. Fără serie de zile | era A4 în `analiza-aplicatie.md`, deschis; caietele de vacanță tipărite sunt un obicei românesc; Prodigy Homeschool [52] | mic–mediu | învățător, părinte, copil; retenție în vacanță | **P1** (vacanța intersemestrială din februarie 2027) |
| **F-N3** (nou) | **📏 Nivelul de lectură**: fiecare din cele 372 de cărți și 500 de povești de noapte primește un nivel (lungimea frazelor, cuvintele rare); copilul vede „cărți pe măsura ta”, iar părintele, nivelul la care citește copilul (fără comparație cu alții) | IXL LitRange [53]; Epic [57] | mic–mediu | copil, părinte; învățare (lectura potrivită) | P2 |
| **F-Î1** | **Ediții ușor de citit** pentru o parte din cărțile CP–II: fontul pentru dislexie există; adăugăm rânduri scurte, spațiere mare, o propoziție pe rând, cuvintele noi marcate | Epic, ediții pentru dislexie (2026) [57] | mic | copiii cu dislexie; incluziune | P2 |
| **F-Î2** | **Ce a rămas din analiza conținutului** (29.12): F3 Orașul cu misiuni pe programă, F5 povești cu alegeri și „Fă-ți povestea”, F6 Muzeul (expediții, linia timpului, sala Corpul omenesc), F7 Ești arbitru! și Meseriile. Nu le repet aici; rămân în `continut-jocuri-2027.md` §5 | – | mediu fiecare | retenție | P2–P3 |

### 4.5 Acasă, 3–6 ani

| # | Ce e | De ce (piața) | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **M-N1** | **📖 Povești pentru 5 și 6 ani** (M3 din `continut-jocuri-2027.md`, încă deschis): 40 de povești mai lungi, cu o problemă de rezolvat și „ce ai fi făcut tu?”, întâi în „📚 Împreună” (le citește părintele), apoi pe proiector la grupa mare; basmele populare repovestite intră aici (hotărât pe 29.12) | nimic scris pentru 5–6 ani; concurenții (Lingokids, Khan Kids, Applaydu) au povești pe vârste [55][40][32] | mediu | părinte, copil, educatoare de grupa mare | **P1** (fără voce nouă: citește adultul; 🎙️ doar pentru ecranul copilului, mai târziu) |
| **M-N2** | **🎒 Gata de școală, acasă** (partea de acasă a G-N4): aprilie–august, 3 activități pe săptămână pentru părinte (ținutul creionului, sunetul de la început, numărat până la 10, „mă descurc singur”), fișa de frigider de vineri și o listă scurtă „ce știe deja” | părinții caută asta în vara dinainte de CP; nimeni nu leagă grădinița, acasă și școala | mic–mediu | părinte; Premium la 3–6 ani, intrarea în produsul 6–10 | P2 |
| **M-Î1** | **Ce a rămas din analiza conținutului**: M2 Construim (40 de modele), M5 Albumul cu scene | `continut-jocuri-2027.md` | mic–mediu | retenție | P3 |
| **M-Î2** | **🎵 Cântecul săptămânii** (cu mișcare) pentru programul pe an | Lingokids, cântece [55]; propunerea 13 din `gradinite.md` | mediu | copil, educatoare | P3 🎙️ |

### 4.6 Comun (manual, demo, vânzare către școli și primării)

| # | Ce e | De ce (piața) | Mărime | Impact | Prioritate |
|---|---|---|---|---|---|
| **C-N1** | **📦 Dosarul de achiziție** (pentru noi, nu pentru alte achiziții): pe pagina de licență a școlii și în prezentarea publică, un pachet descărcabil: model de referat de necesitate, justificarea utilității pentru procesul educațional (legată de programă, EN, PRIMII), specificațiile tehnice, declarația de conformitate GDPR și DPIA, oferta de preț, cum se plătește (finanțarea de bază la „bunuri și servicii”, PRIMII, proiecte). Pentru grădinițele de stat, varianta pentru primărie. Totul **modele de completat de școală**, nu documente oficiale | MEC: abonamentele se pot plăti din finanțarea de bază, dacă sunt în buget și justificate [25]; EDUS vinde un modul de achiziții cu referate model [11]; bugetele se fac la început de an | mic–mediu | director, contabil, primărie; **vânzări** (scoate frâna cea mai des întâlnită: „din ce bani?”) | **P1** |
| **C-N2** | **🎓 Abonamentul plătit din prima de carieră**: pagina „Plătiți cu prima de carieră didactică” (ce intră, până la 525 de lei, factura pe numele profesorului, ce document păstrează), abonamentul de profesor pe 12 luni cu factură | Ordinul 4.325/2026: abonamente la platforme educaționale eligibile [23][24]; 180.000 de beneficiari [24] | mic | învățător; **vânzări** (intrarea prin învățătoare, din planul de marketing) | **P1** (de verificat termenul de folosire a banilor, sursele diferă: 31.08.2026 sau 31.08.2027) |
| **C-N3** | **🧪 Studiul de eficacitate** (C1 din `analiza-aplicatie.md`, deschis): clase cu aplicația și clase fără, test inițial și final la 6–8 săptămâni (avem deja evaluarea inițială și finală), date anonime, cu acordul părinților, ideal cu un ISJ sau o universitate | Amira se vinde cu un efect măsurat (+0,64) [59]; PRIMII și ISJ-urile cer dovezi [17] | mare | director, minister, părinți; **vânzări** și credibilitate | **P1** (pornit în semestrul al II-lea) |
| **C-N4** | **🌍 Limba familiei, fără AI**: (a) interfața paginii părinților în **maghiară** (apoi ucraineană și engleză); (b) **anunțurile tip, răspunsurile gata scrise, cererile și acordurile** traduse dinainte de noi; textul liber scris de educatoare rămâne în română. Traducerea automată a textului liber e o hotărâre separată ⚖️ | Famly: traducere în 130+ limbi, inclusă în orice pachet [42]; Seesaw: traducerea activităților [38]; Lingokids: prima versiune localizată [55]; în România: școlile cu predare în maghiară, copiii ucraineni, familiile din diaspora | mediu | părinte, educatoare, director din Harghita, Covasna, Mureș; vânzări într-o zonă nedeservită | P2 |
| **C-N5** | **🎬 Turul de 3 minute pe produs**: pe prezentarea publică, câte un clip scurt pentru școală, grădiniță, after-school și acasă, din clipurile manualului, cu butonul „Intră în demo” pe rolul potrivit | Famly, „tur de 3 minute” [42] | mic | director, proprietar, părinte; vânzări | P2 |
| **C-N6** | **👪 Părinții-pilot**: 30 de familii și 10 educatoare/învățătoare care primesc versiunile întâi și răspund la 3 întrebări pe lună (în afara aplicației: email sau formular; fără chat pentru copii) | Epic, comunitatea părinților (2026) [57]; Lingokids testează prototipuri cu utilizatorii [55] | mic | echipa; produs mai bun, recenzii | P3 |
| **C-N7** | **🛡️ „Fără AI pe datele copiilor” ca mesaj de vânzare**: o pagină scurtă (ce date avem, unde stau, ce nu trimitem nicăieri, singura excepție: raportul zilei, fără nume) | piața e plină de AI pe datele elevilor (EDUS Intelligence, ClassDojo, LIVRESQ) [10][34][14]; Famly arată mereu când e AI [42] | mic | director, părinte; încredere | P2 |

### 4.7 Ce nu propunem (și de ce)

- **Tutorele AI sau chatul pentru copii** (Dojo Tutor, Khanmigo pentru elevi) [37][40]: contra regulii „fără chat liber”;
  Kooli Prieten rămâne planificat separat, cu protocolul psihologic.
- **„Class pass”, sezoane cu recompense de cumpărat** (Blooket) [51]: aproape de vânzarea către copil.
- **Personaje licențiate** (Lingokids cu Disney, Pixar) [55]: conținutul rămâne original.
- **Asistentul AI pentru învățător** (Sidekick, Khanmigo, LIVRESQ): contra regulii pentru școli; în locul lui, Ș-N2.
- **Catalogul electronic**: nu concurăm (SIIIR/SIMIE și furnizorii existenți) [15][16].
- **Mesajele cu starea emoțională individuală trimise părinților** (ca la Adservio) [9]: date sensibile; Ș-N4 e varianta
  doar pe clasă.

---

## 5. Primele 15, în ordinea recomandată

Ordinea ține de calendar (ce trebuie gata până în februarie–mai 2027), de vânzări (ce scoate frânele la cumpărare) și de
siguranță. Mărimea în paranteză.

1. **C-N1 Dosarul de achiziție** pentru școli și primării (mic–mediu): bugetele se fac acum; răspunde la „din ce bani?”.
2. **C-N2 Abonamentul plătit din prima de carieră** (mic): intrarea prin învățătoare, cu 525 de lei deja în buzunarul lor.
3. **A-N1 Tabăra și programul de vacanță**, cu înscriere și plată pe săptămână (mediu): familiile aleg vara în ianuarie–martie.
4. **G-N1 Registrul incidentelor, accidentelor și medicamentelor** (grădiniță și after-school) (mediu): siguranța, cerută
   la orice vizită.
5. **A-N2 Pachetul SDS / PRIMII** pentru școlile de stat (mediu): 650+ școli au bani pentru „Școala după școală”.
6. **Ș-N1 + Ș-Î1 Profilul de sprijin al elevului și „Fără grabă”** în toate jocurile (mediu): incluziune la școală și acasă.
7. **M-N1 Poveștile pentru 5 și 6 ani** (mediu): golul de conținut cel mai vizibil la 3–6 ani, fără voce nouă.
8. **F-N2 Caietul de vacanță** (mic–mediu): gata pentru vacanța intersemestrială din februarie.
9. **G-N2 Plata online** la grădinița privată și la after-school (mare, ⚖️): fără ea rămânem lângă Kinderpedia, nu în locul lui.
10. **C-N3 Studiul de eficacitate** (mare): pornit în semestrul al II-lea, ca rezultatele să fie gata pentru vânzările din vară.
11. **G-N4 + M-N2 Gata pentru clasa pregătitoare** (grădiniță și acasă) (mediu): aprilie–iunie; leagă cele trei produse.
12. **G-N5 Panoul primăriei** (mediu): un contract pentru toate grădinițele și școlile unei localități.
13. **G-N3 Albumul grupei și portofoliul copilului** (mare, ⚖️): după hotărârea despre stocare; acordurile sunt deja gata.
14. **C-N4 Limba familiei** (maghiară întâi, fără AI) (mediu): o zonă nedeservită de nimeni.
15. **F-N1 Citesc cu voce tare, pilot acasă** (mare, ⚖️ pentru școală): întâi un test de recunoaștere în română pe 5–6
    telefoane; dacă merge, devine motiv de Premium la CP–II și, mai târziu, Ș-N3 la școală.

*Imediat, separat (mic): Ș-Î4, ce facem cu poveștile din Biblie în „Cărți de citit” la școală.*
*De pus în paralel când vin creditele de voce (🎙️): cântecul săptămânii (M-Î2), poveștile 5–6 ani pe ecranul copilului,
misiunile prin casă; ordinea vocii rămâne de hotărât (propunerea din 29.12: poveștile de 5–6 ani).*

### 5.1 Ce trebuie hotărât de Flavian

1. **Poveștile din Biblie la școală** (Ș-Î4): rămân în „Cărți de citit” la școală, le ascundem implicit acolo sau le poate
   ascunde directorul? (Regula din 29.12: „fără conținut religios deocamdată” la pachetele de sezon; poveștile au fost cerute
   pe 25.12 și sunt la școală din v134.)
2. **Recunoașterea vocii la citire** (F-N1, Ș-N3): acasă merge pe regula de la „Repetă după mine” (doar pe dispozitiv,
   nimic păstrat). La școală, o socotim „buton AI”? Propunerea mea: acasă întâi, ca pilot; la școală doar după rezultatele
   pilotului.
3. **Plata online** (G-N2): o facem prin noi (Stripe Connect: banii merg direct la grădiniță, noi nu îi ținem), sau rămânem
   doar la evidență? De lămurit cu contabilul: comisioanele, chitanța, factura și e-Factura.
4. **Albumul foto** (G-N3): stocare pe un server în UE (cost lunar) și cât păstrăm fotografiile (propunerea: până la
   sfârșitul anului școlar, apoi se descarcă și se șterg).
5. **Traducerea textului liber** (C-N4): doar texte gata traduse de noi (propunerea mea) sau și traducere automată (AI sau
   serviciu extern) pentru mesajele scrise de educatoare?
6. **Miniclass**: ce platformă era (numele exact sau adresa)? Căutarea nu a găsit-o. (Edus s-a lămurit: vezi §0.)
7. **Prețul pentru grădinițele publice**: Khan Kids e gratuit pentru grădinițele publice în 2026–2028 [40]. Facem o ofertă
   asemănătoare pentru grădinițele de stat (de exemplu gratuit în anul pilot, apoi prin primărie)?

---

## 6. Surse

Căutate pe 29.12.2026, citite prin rezultatele căutării (deschiderea directă a paginilor a fost blocată). Cifrele sunt cele
declarate de firme; articolele marcate „(P)” sunt advertoriale.

**România**
1. Kinderpedia AI: https://www.kinderpedia.co/en/features/kinderpedia-ai
2. Kinderpedia, mesaje rapide cu AI: https://www.kinderpedia.co/en/school-and-nurseries-resources/blog/news/instant-ai-messages-in-kinderpedia
3. Kinderpedia, anul 2025: https://www.kinderpedia.co/en/school-and-nurseries-resources/blog/news/kinderpedia-year-in-review-2025
4. GESS, Kinderpedia (modulul de incidente și accidente, evaluarea grupei): https://www.gesseducation.com/gess-talks/articles/classroom-community-kinderpedias-blueprint-active-learning
5. Software Advice, Kinderpedia (export SAGA, WinMentor, SmartBill): https://www.softwareadvice.co.uk/software/263441/kinderpedia
6. Economedia, BCR Seed Starter investește 500.000 € în Kinderpedia: https://economedia.ro/bcr-seed-starter-investeste-500-000-de-euro-in-kinderpedia-aplicatie-de-management-pentru-scoli.html
7. Capital, Kinderpedia (albume, facturi, plăți, SMS): https://www.capital.ro/aplicatia-care-te-ajuta-sa-vezi-pe-telefon-ce-face-copilul-tau-la-gradinita.html
8. Forbes România, Adservio: https://www.forbes.ro/?p=416173
9. Edupedu (P), noutățile Adservio 2024–2025 (Wellbeing, asistent AI, condica): https://www.edupedu.ro/generator-de-orar-asistent-personal-ai-pentru-directori-si-o-noua-condica-de-prezenta-printre-inovatiile-adservio-pentru-noul-an-scolar-2024-2025-p/
10. Edupedu (P), EDUS Intelligence: https://www.edupedu.ro/edus-intelligence-primul-asistent-ai-pentru-directorii-de-scoli-din-romania-p/
11. Edupedu, modulul EDUS de achiziții publice: https://www.edupedu.ro/directorii-si-contabilii-pot-folosi-modulul-care-simplifica-achizitiile-publice-in-scoli-lansat-de-edus-simplifica-birocratia-reduce-timpul-pierdut-cu-sarcini-administrative-si-ofera-un-flux-clar-i/
12. Edupedu (P), portofoliul profesional în EDUS: https://www.edupedu.ro/portofoliul-profesional-al-cadrelor-didactice-disponibil-acum-ca-modul-in-platforma-edus-p/
13. Financiarul (P), ~600 de școli folosesc EDUS: https://financiarul.ro/publicitate/aproximativ-600-de-scoli-din-romania-si-100-000-utilizatori-folosesc-edus-platforma-digitala-de-educatie/
14. LIVRESQ Companion: https://livresq.com/en/news/lansare-livresq-companion/ și https://startupcafe.ro/startup-romanesc-livresq-asistent-inteligenta-artificiala-educatie-sprijin-google-97722
15. Edupedu, catalogul SIIIR nu se impune: https://www.edupedu.ro/aproape-jumatate-din-scolile-din-romania-aveau-catalog-electronic-in-septembrie-2025-ministerul-educatiei-nu-va-folosi-catalogul-electronic-siiir-la-nivel-national-si-precizeaza-ca-e-obligat-de-lege/
16. Edupedu, platformele private rămân după lansarea platformei publice: https://www.edupedu.ro/exclusiv-ministerul-educatiei-scolile-vor-putea-pastra-cataloagele-electronice-si-platformele-de-management-private-dupa-lansarea-platformei-publice-notele-si-absentele-vor-fi-sincronizate-cu-baza/amp/
17. MEC, lansarea PRIMII: https://edu.ro/press_rel_65_26_lansare_PRIMII ; apelul: https://edu.ro/sites/default/files/2026-09/28_09_2026_anunt_apel_selectie_PRIMII.pdf ; întrebări și răspunsuri: https://edu.ro/sites/default/files/2026-10/FAQ_PRIMII_Intrebari_si_raspunsuri_7_oct_v2.pdf
18. Edupedu, mai puțin de jumătate dintre școlile eligibile au aplicat la PRIMII: https://www.edupedu.ro/lista-mai-putin-de-jumatate-dintre-scolile-eligibile-pentru-programul-primii-de-reducere-a-abandonului-scolar-in-invatamantul-primar-au-depus-cereri-de-finantare-pentru-fonduri-totale-de-peste-12-m/amp/
19. Știrile ProTV, peste 650 de școli finanțate: https://stirileprotv.ro/peste-650-de-scoli-vor-primi-finantare-pentru-combaterea-abandonului-scolar-si-a-analfabetismului-functional.html
20. Financiarul, finanțarea de stat pentru SDS amânată până în 2028: https://financiarul.ro/educatie/guvernul-amana-finantarea-de-la-stat-pentru-scoala-dupa-scoala-pana-in-toamna-lui-2028/
21. Primăria Sectorului 6, HCL SDS 2025–2026: https://www.primarie6.ro/primarie_sector6/sites/default/files/2025-10/1.%20Proiect%20HCL%20SDS.pdf
22. Camera Deputaților, reglementarea after-school-urilor private în UE și Marea Britanie (iulie 2026): https://www.cdep.ro/intranet/docs_dip/13897_sd_aspecte%20privind%20reglementarea%20unitatilor%20private%20de%20tip%20after%20school%20in%20state%20membre%20ue%20si%20in%20marea%20britanie_iulie%202026.pdf
23. Edupedu, cheltuielile eligibile din prima de carieră 2026: https://www.edupedu.ro/oficial-lista-cheltuielilor-eligibile-pentru-prima-de-cariera-didactica-2026-profesorii-pot-cumpara-carti-platforme-educationale-materiale-didactice-si-bilete-la-muzee-si-teatru/
24. Edupedu, minimum 975 de lei pentru cursuri: https://www.edupedu.ro/prima-de-cariera-didactica-de-1-500-de-lei-calendarul-termenelor-si-regulile-pentru-profesori-este-ultima-prima-acordata-prin-actuala-schema-iar-minimum-975-de-lei-trebuie-folositi-pentru-cursuri/amp/ ; plata finalizată, peste 180.000 de beneficiari: https://www.edupedu.ro/plata-primei-de-cariera-didactica-2026-a-fost-finalizata-anunta-ministerul-investitiilor-si-proiectelor-europene-peste-180-000-de-beneficiari-au-primit-cate-1-500-de-lei/amp/
25. Edupedu, cum pot cumpăra școlile platforme și licențe (răspunsul MEC): https://www.edupedu.ro/cum-pot-cumpara-scolile-platforme-educationale-si-licente-software-ministerul-educatiei-explica-din-ce-bani-se-platesc-abonamentele-ce-se-cumpara-ca-investitie-si-care-sunt-pasii-pentru-finantare/
26. Edupedu, calendarul înscrierii la grădiniță 2026: https://www.edupedu.ro/calendarul-de-inscriere-la-gradinita-cresa-si-servicii-de-educatie-timpurie-2026-inscrierile-se-fac-intre-25-mai-18-iunie-2026-proiect/amp/ ; înscrieri și în timpul anului: https://www.edupedu.ro/inscrierile-la-cresa-gradinita-si-servicii-de-educatie-timpurie-se-pot-face-in-mod-exceptional-si-in-timpul-anului-scolar-in-cazul-in-care-se-deschid-noi-unitati-de-invatamant-proiect/amp/
27. MEC, posturi pentru creșe: https://www.edu.ro/node/8483 ; Edupedu, țintele PNRR pentru educația timpurie: https://www.edupedu.ro/exclusiv-educatia-timpurie-invatamantul-profesional-si-digitalizarea-sunt-marile-reforme-ratate-de-ministerul-educatiei-prin-pnrr-lista-cu-tintele-si-jaloanele-eliminate-din-cele-7-reforme-si-18-in/amp/
28. Edupedu, formarea a peste 20.000 de educatori (PNRR): https://www.edupedu.ro/apel-pnrr-de-peste-14-milioane-de-euro-pentru-formarea-a-peste-20-000-de-educatori-si-puericultori-pana-in-martie-2026-pot-aplica-universitati-de-stat-si-private-casele-corpului-didactic-academia/amp/
29. Twinkl, abonamentul pentru România: https://www.twinkl.com/resource/ghid-de-abonare-ro-dlc-158
30. Ziarul Financiar, Kidibot: https://www.zf.ro/afaceri-de-la-zero/afaceri-de-la-zero-familia-ferseta-a-dezvoltat-platforma-kidibot-care-promoveaza-educatia-prin-joaca-si-a-ajuns-la-peste-100-000-de-utilizatori-in-romania-18354856
31. Edupedu, Școala din Viitor: https://www.edupedu.ro/peste-17-000-de-elevi-au-parcurs-lectiile-de-inteligenta-artificiala-din-platforma-scoala-din-viitor-si-900-de-profesori-au-fost-formati-anul-acesta-de-catre-cei-100-de-colegi-ambas/
32. Playtech, Applaydu „Let's Story”: https://playtech.ro/2025/o-noua-aplicatie-de-povesti-interactive-ii-apropie-pe-copii-de-lectura-si-pe-parinti-de-joaca-lor/

**Internațional**
33. ClassDojo pentru districte, 2025–26: https://elearningindustry.com/press-releases/classdojo-for-districts-unveils-new-features-for-2025-26-school-year
34. ClassDojo, Sidekick gratuit: https://essential.classdojo.com/every-teacher-deserves-their-own-ai-assistant-now-they-have-one-for-free/
35. Studiul de caz ClassDojo (Claude): https://claude.com/customers/classdojo
36. Dojo Sparks: https://classdojo.com/sparks ; întrebări pentru profesori: https://help.classdojo.com/hc/en-us/articles/36246288453389-Dojo-Sparks-FAQs-for-Teachers-Premium-Feature
37. Dojo Tutor: https://thelearningcounsel.com/articles/app-of-the-week/dojo-tutor-connects-students-with-certified-teachers-for-flexible-personalized-learning-support-beyond-the-classroom/
38. Seesaw, actualizările 2026: https://help.seesaw.me/hc/en-us/articles/42646607468045-Seesaw-Product-Updates-2026 ; 2025: https://help.seesaw.me/hc/en-us/articles/33374920934285-Seesaw-Product-Updates-2025 ; planul gratuit: https://seesaw.com/pricing-packages/free-changes/
39. Seesaw Reading Fluency: https://help.seesaw.me/hc/en-gb/articles/28443499542925-Reading-Fluency-Assessment-Scoring ; AWS: https://aws.amazon.com/blogs/publicsector/seesaw-builds-ai-powered-reading-assessment-tool-to-support-elementary-literacy-with-aws
40. Khan Academy Kids, prețuri: https://www.khanacademy.org/kids/pricing ; Khan Academy, 2025: https://blog.khanacademy.org/need-to-know-bts-2025/ ; Google și Khan Academy (2026): https://blog.google/products-and-platforms/products/education/khan-academy-back-to-school/
41. Brightwheel 2026: https://mybrightwheel.com/back-to-school-2026/ ; noutăți nov.–dec. 2025: https://info.mybrightwheel.com/hubfs/Whats%20New%20Nov%20&%20Dec%202025.pdf ; ian. 2026: https://info.mybrightwheel.com/hubfs/Whats%20New%20Jan%202026.pdf ; AI: https://mybrightwheel.com/blog/bringing-ai-to-brightwheel ; facturarea pentru guverne și rețele: https://mybrightwheel.com/government-and-network-partners/billing ; pentru after-school: https://mybrightwheel.com/before-and-after-school-programs/billing
42. Famly, traducerea live: https://www.famly.co/us/platform/parent-engagement/live-translation ; principiile AI: https://famly.co/blog/famlys-principles-building-ai ; plățile în aplicație: https://help.famly.co/en-us/articles/13531982-in-app-payments-setup-guide ; turul de 3 minute: https://famly.co/join/video-tour
43. Tapestry Pay: https://tapestry.info/nursery-management-software/tapestry-pay/ ; noutăți: https://tapestry.info/news/
44. Lillio, raportul zilei: https://www.lillio.com/blog/10-time-saving-features-with-lillio-daily-reports ; Lillio Learning: https://get.lillio.com/lillio-learning
45. Procare, dezvoltarea cu AI (2026): https://www.procaresoftware.com/about-us/press-room/ai-is-changing-how-procare-builds-software-heres-what-that-looks-like/
46. Playground, AI: https://www.tryplayground.com/solutions/ai ; sondajul 2026: https://www.tryplayground.com/blog/ai-use-child-care-2026
47. Sawyer, raportul 2026: https://www.hisawyer.com/for-business/blog/introducing-the-sawyer-childrens-activity-industry-report-2026-trends ; ghidul 2026: https://hisawyer.com/for-business/ultimate-guides/2026-after-school
48. Jackrabbit, recapitularea 2025: https://www.jackrabbitclass.com/?p=24886
49. THE Journal, Quizizz devine Wayground: https://thejournal.com/articles/2025/06/24/quizizz-rebrands-as-wayground-announces-new-ai-features.aspx ; Tech & Learning: https://techlearning.com/how-to/what-is-wayground-and-how-can-it-be-used-for-teaching
50. Kahoot!, Accuracy: https://kahoot.com/blog/2025/05/06/teacher-takeover-accuracy-mode/ ; https://support.kahoot.com/hc/articles/39818967108627 ; începutul anului școlar 2026: https://kahoot.com/press/2026/09/03/kahoot-launches-new-experiences-to-boost-engagement-and-help-improve-learning-outcomes-this-back-to-school-season/ ; noutăți: https://support.kahoot.com/hc/en-us/articles/32601683697053-Here-s-What-s-New-in-Kahoot
51. Blooket, modurile de joc: https://help.blooket.com/hc/en-us/articles/31616660563479 ; sezonul 7: https://digistatement.com/?p=177523
52. Prodigy Math Facts: https://www.globenewswire.com/de/news-release/2026/03/17/3257023/0/en/Introducing-Prodigy-Math-Facts-A-Fun-New-Way-to-Build-Student-Math-Fluency.html ; funcții noi pentru profesori: https://prodigygame.com/es/prodigy-newsroom/prodigy-launches-a-range-of-new-teacher-features-this-back-to-school-season ; Homeschool Companion: https://prodigygame.com/es/prodigy-newsroom/prodigy-launches-homeschool-companion-an-all-in-one-math-tool-for-homeschool-families
53. IXL, mai 2026 (raportul de creștere): https://blog.ixl.com/2026/06/10/whats-new-on-ixl-may-2026/ ; ianuarie 2026 (LitRange): https://blog.ixl.com/2026/02/13/whats-new-on-ixl-january-2026/
54. Matific, asistentul AI: https://help.matific.com/hc/en-us/articles/39920872169873-Introducing-Matific-AI-Teacher-Assistant ; https://www.matific.com/bg/bg/home/blog/2026/04/16/revolutionize-your-classroom-with-matifics-ai-powered-teacher-assistant/
55. Lingokids în spaniolă și portugheză: https://www.morningstar.com/news/pr-newswire/20261016ph73909/lingokids-just-launched-spanish-and-portuguese-why-families-will-love-it ; lecțiile despre meserii: https://lingokids.com/press/lingokids-new-career-lessons-inspire-kids-to-explore-what-they-can-be-when-they-grow-up ; studioul de conținut: https://lingokids.com/press/lingokids-launches-ai-powered-prototypes
56. Duolingo, cursul de șah: https://blog.duolingo.com/chess-course ; Axios (aprilie 2025): https://www.axios.com/local/pittsburgh/2025/04/22/duolingo-chess-learning-app-launch ; matematica: https://www.the74million.org/article/duolingo-the-language-learning-app-giant-wants-to-teach-kids-math/
57. Epic, dislexia (2026): https://getepic.com/learn/learning-disability-week-2026-how-epic-empowers-every-child-to-be-a-reader ; comunitatea părinților: https://www.getepic.com/learn/help-us-shape-the-future-of-kids-online-reading-join-the-epic-parent-community/
58. Toddle: https://www.toddleapp.com/product/product-overview
59. Amira, Evidence for ESSA: https://evidenceforessa.org/?p=665 ; Departamentul Educației din Dakota de Nord: https://www.nd.gov/dpi/education-programs/literacy/amira-learning

**Din aplicație** (verificate în repo pe 29.12.2026): `SARCINI.md`, `docs/analiza-aplicatie.md`, `docs/analiza-piata/*.md`,
`docs/manual-aplicatie.md` (v127–v139), `public/js/manual/art-*.js`, `server/*.js` (căutări după album, incidente,
medicamente, Stripe, traducere, maghiară, profil de sprijin).
