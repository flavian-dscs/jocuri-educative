# sKOOLplay pentru grădinițe private și after-school (plus biroul grădinițelor de stat): analiză și plan

Cerut de Flavian pe 27.12.2026: (1) ce putem face pentru **secretariatul și contabilitatea grădinițelor de stat** (facturi,
încasări, ce trimit la ISJ și la primărie); (2) o analiză exhaustivă pentru **grădinițele private** și pentru
**after-school-uri**: ce e comun, ce e diferit, ce avantaje dăm proprietarului, părinților și copiilor, raportul zilei cu AI
„exact ca la învățătoare”, jocuri, și cum îi aducem pe părinți la aplicația pentru acasă.

Documentele de lucru (scrise de patru agenți, citite și verificate de mine în ce privește codul):

| Fișier | Ce conține |
|---|---|
| `E-gradinite-private.md` | piața, legea, ziua proprietarului și a educatoarei, părinții, concurența, hook-uri, prețuri, 21 de întrebări de teren |
| `F-after-school.md` | același lucru pentru after-school (CP–IV), plus „sKOOLplay After”, modelele de preț, 25 de întrebări de teren |
| `G-gradinite-stat-birou.md` | biroul grădinițelor de stat: hrana, stimulentul, rapoartele, ce avem în cod, 13 propuneri, 17 întrebări pentru un contabil |
| `H-cod-refolosibil.md` | ce cod refolosim, raportul cu AI pentru centre, jocurile pe grupe mixte, puntea spre acasă, arhitectura, efortul pe module |

**Limita cercetării:** rețeaua sesiunii nu a lăsat deschise site-urile de presă și instituții (edupedu.ro, insse.ro, edu.ro,
cdep.ro etc.), deci cifrele vin din extrasele căutării. Fiecare are sursa lângă ea; ce e nesigur e marcat ⚠️ / ❓. Pentru
cifre ferme: fie se permit acele site-uri în rețea, fie se verifică pe teren (întrebările sunt în fiecare document).

---

## 1. Pe scurt

1. **După teren, ordinea recomandată este: after-school → grădinițe private → biroul grădinițelor de stat (în paralel, pe
   bucăți mici).** After-school-ul se vinde cel mai repede: programa CP–IV, jocurile și aplicația de acasă există deja, iar
   copilul de after-school e exact clientul aplicației pentru acasă.
2. **Un singur nucleu, trei fețe.** Prezența, preluarea, masa, mesajele, raportul zilei cu AI, încasările și puntea spre
   acasă sunt comune. Peste ele: la grădinița privată, somnul, masa pe mese, progresul și portofoliul; la after-school,
   **temele** și **jocurile din lecția zilei** pentru grupe cu clase amestecate.
3. **Hook-ul principal, la ambele: „Raportul de seară + jocul de acasă”.** Educatoarea sau animatorul bifează, AI scrie 3–5
   rânduri, omul verifică și trimite. Părintele primește un singur mesaj pe zi, cu două întrebări de pus pe drum și un joc de
   5 minute pentru oricine stă cu copilul acasă (bunic, bonă). E retenție pentru proprietar și material de marketing la
   înscrieri („la noi primiți asta în fiecare seară”).
4. **Al doilea hook, „ieși din Excel și din WhatsApp”:** situația lunară de plată din prezență (taxă, masă pe zile,
   returnări, frați, opționale), mementouri, export pentru contabil. Fără e-Factura emisă de noi la început.
5. **Puntea spre acasă:** centrul dă familiei un cod; familia primește zile de Premium sau o reducere, centrul primește
   credit pe abonamentul lui. Oferta o vede **doar părintele**, niciodată copilul, nici pe tableta centrului, nici în textul
   scris de AI.
6. **Biroul grădinițelor de stat:** tot biroul de la școli (registru, adeverințe, ALOP/CFP, CAB, OPME, Forexebug, EduSAL,
   pontaj) se potrivește unei grădinițe cu personalitate juridică. **Azi nu ajung la el:** portalul școlii ascunde
   organizațiile de tip grădiniță. Specificul grădiniței e lanțul **prezență → bucătărie → bani** (porțiile de mâine, hrana
   plătită de părinți, reportul zilelor absente, stimulentul educațional), făcut azi de 2–3 ori pe hârtie și în Excel.
7. **Efort:** primul pachet vandabil pentru centre private ≈ 12–15 zile de lucru; toate cele 11 module ≈ 25–32 de zile
   (`H` §7). Primele 3–5 lucruri pentru biroul grădinițelor de stat ≈ 5–8 zile.

---

## 2. Grădinițele de stat: secretariatul și contabilitatea (detalii în `G`)

### 2.1 Ce face biroul
- **Trei situații:** grădiniță cu personalitate juridică (~1.130; director ordonator de credite, contabil adesea cu normă
  parțială, secretar); structură arondată unei școli (~9.100 de secții; biroul școlii lucrează pentru ea); în unele orașe,
  primăria gestionează hrana (avans și regularizare după listele de prezență).
- **Bani specifici grădiniței** (pe lângă tot ce are o școală):
  - **contribuția părinților pentru hrană** la programul prelungit: o stabilește consiliul de administrație, se plătește în
    avans pe o lună, zilele absentate se reportează pe luna următoare, la retragere se dau banii înapoi pe cerere
    (ROFUIP 2024, după presă ❓ de verificat textul);
  - **stimulentul educațional** (Legea 248/2015; 265 lei/lună din 2026 ❓): situația lunară de prezență merge la primărie, în
    formatul primăriei;
  - „Masă sănătoasă” (doar în unitățile din listă), Programul pentru școli (lapte, corn, fructe), cardurile educaționale;
  - facturile de alimente: același drum ca la școală (achiziție, e-Factura, recepție, ALOP cu CFP, plata prin Trezorerie).
- **Rapoarte:** SIIIR și situațiile cerute de ISJ, statistica INS de început de an, situațiile pentru primărie/DAS, DSP, și
  aceleași raportări către Trezorerie ca școlile. Formatele oficiale nu le reproducem; facem doar „tabel de lucru”/„ciornă”.

### 2.2 Ce propun (primele 5 din 13, după valoare și efort)
1. **Porțiile pentru mâine:** înscriși minus absențele anunțate, pe grupe și mese, cu alergenii. Pentru bucătărie sau
   catering. *Valoare mare, efort mic* (avem deja prezența, cererile de absență și meniul cu alergeni).
2. **Tarifele hranei și calculul lunar al contribuției, cu reportul zilelor absente** (din prezență și din absențele
   anunțate). Contabilul închide luna. *Valoare foarte mare, efort mediu.*
3. **„Cât aveți de plată” pe pagina părintelui** și biletele lunii de tipărit (fără plată prin noi).
4. **Biroul școlii deschis grădinițelor cu personalitate juridică**, plus legătura structură–școală (contabilul școlii vede
   hrana structurilor). *Efort mic-mediu; deblochează tot ce am construit pentru școli.*
5. **Ciorna situației lunare pentru stimulent:** câmp cu acces restrâns „beneficiar”, regula absențelor configurabilă,
   propunerea bifată de om, fără CNP.

Restul (registrul încasărilor, verificarea facturii de catering, adeverința de preșcolar, calendarul termenelor, ciorna
listei de alimente din meniu) e în `G` §6. **Nu facem:** chitanțier fiscal propriu, magazia (deocamdată), completarea SIIIR.
Înainte de calcule: o discuție cu un contabil de grădiniță (17 întrebări în `G` §7; cea mai importantă: cine calculează azi
hrana, cum, și ce tabel cere primăria).

---

## 3. Grădinițele private (detalii în `E`)

- **Piața:** ~500–700 de unități cu grupe preșcolare (după sursă), ~44.600 de preșcolari la privat (8,6%); Bucureștiul are
  ~185 de unități și ~12.500 de copii. Taxe: București 2.000–3.500 lei/lună, Cluj 800–2.900, Iași ~1.350–1.600 + masa,
  Timișoara ~1.200–2.300; masa des separat, 12–33 lei/zi.
- **Presiunea:** INS proiectează cu ~29% mai puțini copii în grădinițe până în 2030, iar la stat sunt locuri libere.
  Fiecare copil reținut contează (un loc gol ≈ 2.000 lei/lună pierduți).
- **Legea rămâne și la privat:** ARACIP (autorizare, acreditare, raport anual), Raportul descriptiv la grupa mare, DSP, ISU,
  e-Factura pentru firmele care facturează părinților, GDPR strict la poze.
- **Durerile proprietarului:** încasările și restanțele (taxă, masă, returnări pentru absențe, opționale, frați), facturile
  lunare, locurile goale și înscrierile, fluctuația educatoarelor, părinți foarte exigenți (vor să știe zilnic ce a mâncat,
  cât a dormit, ce a făcut), conformitatea.
- **Concurența românească** (Kinderpedia, Kidy, KinderHub, EduAgenda, educopii etc.) se bate pe facturare, la ~150–525 lei
  pe unitate pe lună. **Niciuna nu duce ziua de la grădiniță acasă cu conținut educațional propriu în română**, și n-am găsit
  public niciuna care lucrează pe reperele oficiale de dezvoltare (RFIDT) sau ajută la Raportul descriptiv.
- **Ce cumpără, în ordinea în care simte proprietarul:** (1) raportul de seară + jocul de acasă; (2) facturile lunare din
  prezență, pe regulile contractului; (3) „pachetul pentru angajator” (factura + dovada plății + autorizația, pentru
  decontarea de către angajator ⚠️ plafonul de verificat); (4) locuri pline (înscriere online, listă de așteptare,
  reînscrieri); (5) progres vizibil și „Gata de clasa pregătitoare” (observații → raport lunar → ciorna Raportului descriptiv).
- **Cum cumpără:** decide proprietarul, în zile, fără SEAP. Momente bune: ianuarie–februarie (înainte de înscrieri), vara,
  septembrie. Cine are deja Kinderpedia nu schimbă ușor: **intrăm pe lângă** (raportul + acasă), iar facturarea o propunem
  celor din Excel.

## 4. After-school-urile (detalii în `F`)

- **Piața nu e numărată de nimeni:** MEC și ARACIP spun că after-school-urile private nu sunt unități de învățământ.
  Estimare: ~2.000–4.000 de centre, ~60.000–130.000 de copii din CP–IV. Prețuri: București 1.350–1.800 lei/lună, Cluj
  1.000–2.000, orașe mici de la ~700. Salvați Copiii: 24% dintre părinții din primar plătesc after-school, în medie
  ~6.800 lei/an.
- **Statul nu acoperă cererea:** finanțarea „Școală după școală” de la buget e amânată (⚠️ OUG 54/2026); programul merge
  doar unde plătesc primăriile.
- **Legea e subțire:** normele de igienă (OMS 1456/2020) numesc after-school-ul; în rest DSP, ISU, DSVSA pentru masă,
  GDPR, facturare. ⚠️ TVA și plafoanele (micro, TVA) pot surprinde un centru mare: de confirmat cu un contabil.
- **Ziua:** preluarea de la mai multe școli, masa, **temele date de învățători diferiți**, apoi activități, plecarea la ore
  diferite. Durerile: preluarea, „ce temă are?”, 30–60 de părinți pe WhatsApp, încasări, personal care se schimbă des,
  copii care se plictisesc după teme, părinți care întreabă „ce a făcut azi?”.
- **Legea 198/2023 interzice meditațiile cu elevii propriei clase:** legătura învățător–after-school trebuie să rămână
  gratuită și fără bani între ei.
- **Concurența** (Kinderpedia, Brightwheel, Jackrabbit, Famly etc.): niciuna nu are jurnal de teme legat de programa CP–IV,
  jocuri din lecția zilei sau raport de seară cu AI în română.

## 5. Comun și diferit

| | Grădinița privată (3–6 ani) | After-school (CP–IV) |
|---|---|---|
| **Comun (nucleul)** | prezența, sosirea și plecarea, persoanele autorizate să ia copilul, masa pe zile, alergiile, mesaje și cereri în locul WhatsApp-ului, raportul zilei cu AI, încasările din prezență, exportul pentru contabil, GDPR, proprietarul decide și plătește lunar | ← la fel |
| **Copilul** | somn, olita, adaptare, masa pe fiecare masă | **temele** pe materie, preluarea de la școli, grupe cu clase amestecate |
| **Conținutul** | activități pe domenii, reperele de dezvoltare, portofoliu, Raportul descriptiv | **programa CP–IV**: lecțiile, jocurile și întrebările pe care le avem deja |
| **Legea** | unitate de învățământ (ARACIP) | nu e unitate de învățământ; spații separate de grădiniță |
| **Acasă** | aplicația 3–6 ani (faza 0 gata, vocea după credite) | aplicația CP–IV existentă: vânzare imediată |
| **Viteza de vânzare** | medie (concurență pe facturare) | **mare** (aproape nimeni nu le servește specific) |

## 6. Avantajele, pe fiecare om

| Cine | Ce primește | De ce rămâne/plătește |
|---|---|---|
| **Proprietarul** | raportul de seară care îl face să arate profesionist; situația lunară de plată din prezență; mai puțin WhatsApp; la grădiniță: locuri pline, „Gata de clasa pregătitoare”; la after-school: preluarea și temele sub control; un cod care îi aduce credit (sau venit) din abonamentele familiilor | retenție (un copil reținut un an ≈ 15.000–20.000 lei la privat), argument la înscrieri, ore economisite |
| **Educatoarea / animatorul** | bife în loc de mesaje scrise seara; AI scrie, omul verifică; jocul „după teme” pornește dintr-un buton, fără pregătire; ore liniștite pe mesaje | mai puțină muncă după program (fluctuația personalului e o durere a proprietarului) |
| **Părintele** | un singur mesaj seara: a ajuns, a mâncat, temele, ce a învățat, 2 întrebări pentru drum, un joc de 5 minute; plata într-un loc; la grădiniță: progresul și pregătirea pentru școală; „continuă acasă” cu Kooli | transparență pentru ce plătește; copilul are ce povesti |
| **Cine stă cu copilul acasă** (bunic, bonă) | jocul de acasă e scris pentru oricine, fără materiale și fără ecran; opțional, același joc în aplicație | e ușor de făcut |
| **Copilul** | după teme, jocuri pe echipe din lecția de azi, steluțe și bănuți (aceeași monedă și acasă), o poveste de spus acasă; la grădiniță, jocurile cu Kooli continuă acasă | se distrează, deci nu vrea să plece de la centru și cere aplicația acasă |
| **sKOOLplay** | abonament B2B lunar; canal de vânzare către familii; „Invită învățătorul” când școala copilului nu folosește sKOOLplay | venit B2B + B2C, intrare la școli prin părinți și învățători |

## 7. Raportul zilei cu AI pentru centre (detalii în `H` §3)

- **Același motor ca la învățătoare**, scos într-un modul comun; școala rămâne neschimbată (testele ei trec).
- **Intrările (bife, în câteva secunde pe copil):**
  - grădinița privată: starea, masa pe fiecare masă, somnul, „Ziua în grupă” (o dată pentru toată grupa), observații;
  - after-school: ora sosirii și a plecării, cine l-a luat, temele pe materie (gata / parțial / de terminat acasă / a avut
    nevoie de ajutor la…), jocurile jucate, purtarea, observații.
- **Ieșirea pentru părinte:** 3–5 rânduri, plus „Întrebați-l pe drum: …” (2 întrebări) și „Jocul de acasă (5 minute)”.
  Fără numele copilului trimis la AI (ca acum). Omul verifică și apasă „Trimite”.
- **Cost pe raport** (setările de azi, Opus 5.6 cu efort redus): ~6–10 bani; o grupă de 20 de copii cu raport zilnic ≈
  23–42 lei/lună. Sonnet 5.6 ≈ jumătate, Haiku 5.5 ≈ de ~40 de ori mai ieftin. **La un preț de 8–15 lei/copil/lună, Opus
  ar mânca 10–20% din venit**: propun Haiku sau Sonnet pentru centre, după o probă pe 20–30 de rapoarte reale (decizia ta).

## 8. Puntea spre acasă (detalii în `H` §5 și `F` §8.4)

- **Legarea:** centrul dă familiei un link/cod; contul de familie primește cardul centrului (rapoartele, anunțurile).
  Nu unim conturi: copilul poate fi și elev la o școală cu sKOOLplay.
- **Două situații, cum ai cerut:**
  - *școala copilului folosește sKOOLplay:* cu acordul părintelui, after-school-ul vede temele date prin sKOOLplay și lecția
    zilei; raportul de seară le leagă. Învățătorul poate vedea „terminată la after-school”. Fără bani între ei.
  - *școala nu folosește sKOOLplay:* after-school-ul scrie tema (sau o fotografiază), iar sKOOLplay propune lecția potrivită
    din catalogul CP–IV. Butonul „Invită învățătorul” duce la cele 45 de zile gratuite pentru școli.
- **Codul de la centru:** recomand **zile de Premium gratuite** pentru familie și **credit** pentru centru (de exemplu, 10
  familii Premium = o lună gratuită pentru centru), ca să nu mutăm bani. Alternativ, comision 20–30% din primul an.
- **Pachetul „Premium acasă inclus”:** centrul plătește puțin mai mult pe copil și include aplicația de acasă în taxa lui;
  familia se obișnuiește cu Premium și rămâne după ce pleacă de la centru.
- **Reguli:** oferta o vede doar părintele, în zona părintelui; niciodată copilul, tableta centrului sau textul AI; nicio
  presiune de tip „pierzi dacă nu intri azi” (aceleași reguli ca acum la școală și acasă).

## 9. Arhitectura (detalii în `H` §6)

- **After-school = produs nou:** tip de organizație `after_school`, comutator propriu (oprit pe live), pagina
  `/after-school` și pagina părintelui `/after-school/p/<cod>`, **manualul lui separat** (`art-after-school.js`), ca la
  grădiniță. Pe server folosește nucleul grădiniței, extins cu clasa și școala copilului.
- **Grădinița privată = același portal al grădiniței**, cu setarea „privat”: pornesc modulele de privat (raportul de seară,
  puntea, situația de plată), fără să atingem ce merge la stat. Manualul grădiniței primește articolele de privat.
- **Separarea rămâne:** școala nu încarcă nimic de la centre și invers; testele de separare se extind.
- **Încasări la privat:** întâi situația lunară pe copil din prezență + export pentru contabil; e-Factura, plata online
  părinte → centru și galeria foto (cu acord pe copil) vin mai târziu.

## 10. Planul propus

| Pas | Ce | Zile (estimare) |
|---|---|---|
| **A. Biroul grădinițelor de stat, partea 1** | porțiile pentru mâine; biroul școlii deschis grădinițelor cu personalitate juridică; „cât aveți de plată” (după discuția cu un contabil: calculul hranei cu reportul) | 5–8 |
| **B. After-school, pachetul 1** | fundația (tip, comutator, pagini, demo, manual separat); copii, prezență, preluare, persoane autorizate; temele pe copil; raportul de seară cu AI; puntea spre acasă | 12–15 |
| **C. Grădinița privată** | setarea „privat”, raportul de seară cu somn și mese, puntea, „pachetul pentru angajator” | 3–5 (refolosește B) |
| **D. Jocurile „după teme”** pe grupe mixte, codurile de la centru, mesajele | | 5–7 |
| **E. Situația lunară de plată** (privat), plata centrului către sKOOLplay | | 6–9 |
| **Mai târziu** | locuri pline (înscrieri), progres pe reperele de dezvoltare și ciorna Raportului descriptiv, galerie foto, e-Factura prin programul de facturare, plata online | |

**Înainte de cod nou pentru centre:** 10–20 de interviuri (proprietari, părinți, animatori) și 3 piloți (București, Cluj,
un oraș mic). Întrebările sunt gata: `E` §9, `F` §9, `G` §7. Codul pentru pasul A poate începe imediat (porțiile și biroul
deschis nu depind de interviuri).

## 11. De hotărât (Flavian)

1. **Ordinea:** A + B în paralel (recomandat), sau alta?
2. **Modelul AI pentru rapoartele centrelor:** Haiku 5.5 / Sonnet 5.6 (recomandat, după o probă) sau Opus 5.6?
3. **Codul de la centru:** zile de Premium gratuite pentru familie + credit pentru centru (recomandat), sau comision în bani?
4. **Prețul pentru centre:** pe copil/lună cu un minimum (de testat 8–15 lei/copil, minimum ~150 lei/lună) sau pachete pe
   centru (~149/299 lei)? Plus varianta „Premium acasă inclus”.
5. **Încasările** intră în primul pachet sau după pilot?
6. **Piloții:** ai deja after-school-uri sau grădinițe private care ar încerca gratuit în ianuarie–februarie (înainte de
   înscrieri)?
7. **Contabilul de grădiniță de stat** cu care să validăm calculul hranei și tabelul pentru primărie.
