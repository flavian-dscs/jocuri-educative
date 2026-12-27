# G. Grădinițele de stat: secretariatul, contabilitatea și banii (facturi, încasări, rapoarte)

Cercetare făcută pe 27.12.2026 pentru întrebarea lui Flavian: *la grădinițele de stat, ce fac secretariatul și contabilitatea
(facturi, încasări, rapoarte către ISJ, primărie și alte instituții) și cum îi putem ajuta?*
Completează [analiza grădiniței](../gradinita/analiza.md) și [raportul B](../gradinita/B-conducere-piata.md), mai ales
secțiunile 1.4 (prezența și banii), 1.10 (rapoartele) și 1.11 (achizițiile).

**Cum s-a făcut cercetarea și cât e de sigură.**
- În această sesiune paginile web nu s-au putut deschide: `edupedu.ro`, site-urile grădinițelor din Sectorul 3 și altele au fost
  blocate de rețea. Toate informațiile de pe web vin din **fragmentele motorului de căutare**, nu din textul complet al actelor.
  Nicio prevedere de mai jos nu a fost citită direct în Monitorul Oficial.
- Marcaje:
  - 📄 act oficial (lege, HG, ordin, HCL), citit doar prin fragmentul din căutare;
  - 🟠 presă sau site de specialitate (edupedu, avocatnet, contabilul.manager.ro);
  - 🧭 practică locală (o primărie, o grădiniță), nu regulă națională;
  - ❓ **de verificat** înainte să construim pe acel punct.
- Formularele oficiale nu sunt reproduse. Unde le pomenim, notăm doar ce câmpuri par să conțină și sursa.

---

## 1. Rezumat

1. Biroul unei grădinițe de stat arată în trei feluri. **Grădinița cu personalitate juridică** (PJ, 1.130 în 2025/26, pragul a urcat la 250 de copii) are director ordonator de credite, contabil sau administrator financiar (adesea cu normă parțială) și secretar. **Structura arondată unei școli** (~9.100 de secții) se sprijină pe secretariatul și contabilitatea școlii. În unele orașe, **primăria** finanțează sau gestionează hrana.
2. Banii proprii ai grădiniței vin mai ales din **contribuția părinților pentru hrană** la programul prelungit. Consiliul de administrație o stabilește, cu un plafon legal. Se plătește **în avans, pe o lună**, după zilele de prezență. Zilele absentate **se reportează pe luna următoare**. La retragerea copilului, banii se dau înapoi pe cerere scrisă (ROFUIP 2024, art. 157, după presă).
3. Tot din prezență se calculează **stimulentul educațional** (265 lei pe lună din 2026, cu condiția frecvenței și regula absențelor de cel mult 50%). Primăria îl acordă prin dispoziție, după situația lunară trimisă de grădiniță. Formatul diferă de la o localitate la alta.
4. Alte fluxuri:
   - „Masă sănătoasă” (16,5 lei pe zi, doar în unitățile din listă);
   - Programul pentru școli (lapte, corn, fructe);
   - cardurile educaționale de 500 lei (cererile se trec în SIIIR);
   - alocația de hrană pentru copiii cu CES (32 lei pe zi, ❓ la preșcolari).
5. Facturile de alimente urmează același drum ca la școală: achiziția (SEAP sau achiziție directă), e-Factura, recepția, apoi ALOP cu CFP și plata prin Trezorerie. Raportările către Trezorerie sunt identice: Forexebug, CAB, OPME, EduSAL. **Tot biroul de la școli se potrivește unei grădinițe PJ.**
6. Specificul grădiniței e **lanțul prezență → bucătărie → bani**:
   - câte porții se gătesc mâine;
   - lista zilnică de alimente scoase din magazie;
   - cât plătește fiecare părinte luna viitoare;
   - cât i se reportează;
   - cine are dreptul la stimulent.
   Azi acest lanț se face pe hârtie și în Excel, de 2–3 ori.
7. În cod avem deja baza:
   - prezența notată o singură dată (`gr_prezenta`), cu motivul absenței;
   - absențele anunțate de părinți (`gr_cereri`);
   - meniul cu alergeni;
   - tabelul lunar pentru contabilitate;
   - pagina părintelui;
   - tot biroul școlii.
   Lipsesc: tarifele și regulile hranei, calculul lunar, registrul încasărilor, situația pentru stimulent și legătura dintre grădinița-structură și școala ei. Grădinițele PJ nu ajung azi la biroul școlii (portalul le ascunde).
8. **Primele propuneri:**
   1. calculul lunar al contribuției, cu reportul zilelor absente;
   2. numărul de porții pentru mâine;
   3. „cât aveți de plată” pe pagina părintelui;
   4. biroul școlii deschis grădinițelor PJ și legătura structură–școală;
   5. ciorna situației lunare pentru stimulentul educațional.

   Toate sunt „tabele de lucru”, fără CNP, fără plăți prin noi și fără SIIIR.

---

## 2. Cine face secretariatul și contabilitatea

| Tip de unitate | Cine conduce banii | Contabilitatea | Secretariatul | Unde ajung banii părinților | Sigur? |
|---|---|---|---|---|---|
| **Grădiniță de stat cu personalitate juridică** (PJ) | directorul, ca **ordonator (terțiar) de credite**. Răspunde de toată activitatea financiar-contabilă și coordonează compartimentul financiar-contabil (fișa postului de director de grădiniță, 2022) | proprie: un **administrator financiar (contabil)**, adesea cu normă parțială sau în cumul. Exemplu Satu Mare: administrator financiar, administrator de patrimoniu, asistentă și, „după caz”, secretar | un secretar (uneori normă parțială) sau sarcinile trec la administrator sau director | contul unității la Trezorerie (venituri proprii) sau casieria proprie | 🧭 🟠 |
| **Structură arondată unei școli** (secție, grupe în școală sau corp separat) | directorul școlii coordonatoare | **contabilitatea școlii**. Bugetul școlii include veniturile proprii ale structurilor. Exemplu: bugetul unui liceu din Fundulea, cu GPP nr. 2 arondată, cuprinde venituri proprii din contribuții pentru cantină | secretariatul școlii. La structură, o educatoare „coordonator” ține condica și trimite prezența | contul școlii coordonatoare ❓ (sau al primăriei, unde ea gestionează hrana) | 🧭 ❓ |
| **Hrana gestionată sau finanțată de primărie** (o variantă, nu un tip de unitate) | primăria sau un serviciu al ei de administrare a unităților de învățământ | primăria virează lunar, **în avans**, la cererea conducerii grădiniței. La sfârșitul lunii se regularizează diferențele dintre avans și **listele de prezență**. Exemplu: Sectorul 6, HCL 170/2025: cel mult 22 lei pe preșcolar și zi, inclusiv TVA. Diferența de cost o plătesc părinții | — | o parte din bugetul local, o parte de la părinți | 📄 🧭 |

**Ce înseamnă pentru noi:**

- Legea 141/2025 a ridicat pragul de personalitate juridică la **250 de copii**. Numărul grădinițelor PJ scade (1.334 → 1.130), iar cel al structurilor crește. **Clientul principal rămâne contabilul și secretarul școlii coordonatoare**, care țin și banii grădiniței.
- Am hotărât deja „**un contabil pe unitatea PJ, cu structurile incluse**” (`docs/contabilitate.md`, 23 dec.). Pentru grădinițe se aplică la fel:
  - contabilul școlii vede prezența și hrana tuturor structurilor de grădiniță;
  - contabilul unei grădinițe PJ vede grădinița lui.
- **Cine face calculul hranei** diferă de la o unitate la alta: administratorul financiar, administratorul de patrimoniu, secretarul sau chiar directorul. Rolul „contabilitate” din portal trebuie să poată fi dat oricui dintre ei. ❓
- Am găsit un singur indiciu despre compartimente centralizate (un comentariu: „școlile din rural au ½ normă de contabil”). Nu am găsit nicio regulă care să mute contabilitatea grădinițelor la ISJ sau la primărie. ❓

---

## 3. Banii specifici grădiniței

### 3.1. Contribuția părinților pentru hrană (programul prelungit)

| Ce | Ce am găsit | Sursă / sigur? |
|---|---|---|
| Baza legală | ROFUIP 2024, **art. 157 alin. (10)–(16)**, la îndatoririle părinților. Numerotarea e preluată din presă | 🟠 ❓ articolul și alineatele, de verificat în OMEC 4183/2022 consolidat |
| Cine stabilește suma | **decizia consiliului de administrație**, după consultarea consiliului reprezentativ al părinților | 🟠 |
| Plafonul | nu poate depăși plafonul din **art. 129 alin. (6) din Legea 272/2004**, adică alocația zilnică de hrană stabilită prin HG. Presa citează 22 lei. **HG 6/2026 a urcat alocația zilnică de hrană de la 22 la 32 lei din 1 februarie 2026.** Dacă e același plafon, limita ar fi acum 32 lei | 🟠 ❓ legătura dintre cele două, de verificat |
| Cum se calculează | „în funcție de numărul efectiv de zile de prezență a copilului la programul zilnic” (alin. 12) | 🟠 |
| Când se plătește | **în avans, pentru o lună calendaristică** (alin. 14) | 🟠 |
| Absențele | contribuția plătită pentru zilele absentate **se reportează pentru luna următoare** (alin. 15). Nu e vorba de o restituire în bani | 🟠 |
| Retragerea copilului | sumele plătite în avans **se returnează pe bază de cerere scrisă** (alin. 16) | 🟠 |
| Cât costă | Iași 19 lei/zi (2026); Galați 20 lei/zi; Sectorul 6: 26 lei/zi „de prezență” în 2023–2024 și cel mult 22 lei în 2025–2026, finanțați din bugetul local, cu diferența plătită de părinți | 🧭 📄 |
| Absențe anunțate | ROFUIP nu pune o oră-limită de anunțare. Regula „se scade doar dacă anunțați până la ora X” ține de regulamentul intern (ROF/RI), dacă există | ❓ de verificat pe ROF-uri reale |
| Încasarea | numerar la casieria unității, cu **chitanță** din chitanțierul unității, sau **ordin de plată** în contul de la Trezorerie. Instituțiile publice sunt scutite de casa de marcat la orice încasare (material ANAF) | 🟠 ❓ |
| Plata online | n-am găsit grădinițe de stat care să încaseze hrana prin Ghișeul.ro (platforma a avut în 2026 întreruperi și primării neînrolate) | ❓ |
| Scutiri și reduceri | nicio regulă națională găsită. Unele primării finanțează hrana din bugetul local (Sector 6). Scutirile pentru familii cu venituri mici sau al treilea copil ar fi hotărâri locale | ❓ pe localitate |
| Clasificația bugetară a încasării | probabil la venituri proprii, „contribuții pentru cantine”; codul exact nu l-am confirmat | ❓ cu contabilul |

**Mecanismul, așa cum reiese din ROFUIP** (de confirmat cu un contabil):

```
De plată pentru luna L (în avans) = tarif × zilele de funcționare din luna L
                                  − tarif × zilele absente din luna L−1 (reportul)
                                  ± sold rămas (plătit în plus / restant)
```

- Unde regulamentul cere absența **anunțată**, reportul ține doar zilele anunțate la timp. Celelalte se pierd sau se tratează altfel ❓.
- Dacă tariful se schimbă în cursul anului (HCL nou), reportul se poate face la tariful vechi sau la cel nou ❓.
- Dacă grădinița e și în „Masă sănătoasă”, nu știm dacă părintele mai plătește ceva ❓ (vezi 3.4).
- Totalul pe copil, pe grupă și pe grădiniță ajunge la contabil. Lista „cine cât are de plată” ajunge la părinți (avizier, WhatsApp, hârtie în dulăpior).

### 3.2. Stimulentul educațional („tichetele de grădiniță”, Legea 248/2015)

| Ce | Ce am găsit | Sursă / sigur? |
|---|---|---|
| Valoarea | **0,4 ISR = 265 lei pe lună** pentru fiecare copil beneficiar (OUG 23/2026), dublat de la 0,2 ISR = 133 lei. Septembrie–iunie | 🟠 (avocatnet, Tribuna Învățământului) ❓ textul publicat |
| Normele | HG 15/2016, modificată (de exemplu în 2021) | 📄 ❓ forma consolidată |
| Condiția | **frecvența regulată**: prezența zilnică în luna monitorizată, cu excepția absențelor motivate | 📄 |
| Absențele | cele motivate **nu pot depăși 50%** din zilele de grădiniță ale lunii. **O dată pe an** stimulentul se acordă și cu absențe medicale peste prag | 📄 |
| Învoirile și scutirile (practică locală) | învoiri de cel mult **3 zile pe lună**, anunțate educatoarei. Scutirile medicale se aduc **până pe 3 ale lunii următoare** (Sector 6, anexă la HCL) | 🧭 |
| Cine ține evidența | **educatoarea** ține prezența, „analizează situația absențelor și face propuneri”. Asistentul social al primăriei, împreună cu directorul, verifică prezența inopinat, cel puțin o dată pe lună | 📄 🧭 |
| Termenele | primăria distribuie lunar, prin **dispoziția primarului, până pe 15 ale lunii**. Un fragment (deformat) din norme pomenește o situație centralizată **până pe 5 ale lunii**, pe baza prezenței din luna anterioară | 📄 ❓ ziua exactă |
| Ce trimite grădinița | situația lunară a prezenței beneficiarilor către primărie sau DAS. **Formatul îl stabilește local** primăria | 🟠 ❓ |
| Câmpuri probabile | numele copilului, grupa, zilele de grădiniță din lună, prezențele, absențele (motivate medical, învoiri, nemotivate), propunerea „se acordă / nu se acordă”, semnăturile educatoarei și directorului. Primăria are deja CNP-ul în dosarul de cerere | dedus, ❓ |
| Un sistem național | presa (2016) scrie că situația fiecărui preșcolar „se centralizează într-un sistem informatic național” al MEC | 🟠 ❓ dacă există azi și ce intră în el |

### 3.3. Cardurile educaționale de 500 lei (OUG 83/2023)

- Se dau **o dată pe an**, pe card. Beneficiarii sunt preșcolarii și elevii din familii defavorizate. Banii vin din fonduri europene (Programul Incluziune și Demnitate Socială). Programul continuă în 2026–2027 🟠.
- Părintele depune **cererea la unitate**, la începutul anului (în 2025: până pe 2 octombrie; în 2026: 1–9 octombrie, după sursă) 🟠 ❓.
- **Unitatea introduce datele în SIIIR.** Directorul răspunde de corectitudinea lor 🟠.
- Pragul de venit pentru 2026–2027: 2.162 lei net pe membru de familie (citat pentru primar și gimnazial; ❓ la preșcolari).
- Nu depinde de prezență. Pentru secretariat e o muncă de sezon: cereri, verificarea actelor, SIIIR.

### 3.4. „Masă sănătoasă” (PNMS)

- Cadrul: HG 1.171/2025. **16,5 lei pe zi pe beneficiar** din 8 ianuarie 2026, buget de 1,53 miliarde lei, ~542.000 de beneficiari în 1.427 de unități 📄 🟠.
- Beneficiarii sunt preșcolarii și elevii **prezenți**, în zilele de curs, fără vacanțe. Se dă masă caldă sau pachet. Contractele cu firmele de catering respectă norme minime obligatorii 📄 🟠.
- Lista unităților și numărul de beneficiari se aprobă prin HG. Numărul pentru anul școlar următor se stabilește **până pe 1 februarie**. Pentru 2027 e un proiect: 16,5 lei și cu ~53.000 de beneficiari în plus 📄.
- **Nu am găsit** procedura de raportare lunară pentru 2026 (evidența zilnică a porțiilor, decontul). Normele vechi (OUG 105/2022, programul-pilot) aveau evidență zilnică și raportări periodice ❓.
- Pentru noi: dacă grădinița e în program, **prezența zilei înseamnă și numărul de porții** decontate. Rămâne de aflat dacă părinții de la programul prelungit mai plătesc o diferență ❓.

### 3.5. Programul pentru școli al României (lapte, corn, fructe)

- E gratuit pentru preșcolarii din grădinițele de stat și private. Consiliul județean organizează licitațiile, iar unitatea primește și distribuie produsele 🟠.
- Evidența distribuirii: un proces-verbal sau un tabel de distribuire. **Modelul nu l-am găsit** ❓ (e în HG-ul anual și în normele consiliilor județene).
- Pentru noi: un tabel de lucru „copii prezenți pe zi”, din care se completează evidența.

### 3.6. Alocațiile de hrană

| Ce | Pentru cine | Ce am găsit | Sigur? |
|---|---|---|---|
| **Alocația zilnică de hrană pentru copiii cu CES** | copii și elevi cu cerințe educaționale speciale (HG 564/2017) | **32 lei pe zi din 1 februarie 2026** (HG 6/2026). Mai mult dacă copilul are și certificat de handicap (sursele dau sume diferite). Unitatea o plătește **în primele 10 zile lucrătoare ale lunii, pentru luna anterioară, după zilele de prezență**. Nu se plătește pentru absențe nemotivate, weekenduri, sărbători și vacanțe | 🟠 ❓ dacă și cum se aplică preșcolarilor |
| **Indemnizația de hrană a personalului** | angajații din învățământ | 347 lei pe lună, din 2026 numai pentru salariile nete de cel mult 6.000 lei (Legea 141/2025, OMEC 3.185/2026). Se calculează în EduSAL | 🟠 (nu ne privește direct: EduSAL) |

### 3.7. Finanțarea de bază (costul standard) și cea complementară

- Costul standard per preșcolar se stabilește anual prin HG (HG 68 și HG 69). În 2025, la coeficientul 1: 9.620 lei pe an pentru salarii și 704 lei pentru formare și bunuri și servicii 📄.
- Pentru 2026 salariile au rămas înghețate. Proiectul HG 68/2026 pomenește 773 lei la coeficientul 1, probabil la bunuri și servicii ❓. Coeficienții pentru grădiniță și pentru programul prelungit nu i-am găsit ❓.
- Costurile standard se aplică și pentru copiii din serviciile complementare de educație timpurie 📄.
- **Hrana copiilor nu intră în costul standard**: o plătesc părinții și, unde a hotărât consiliul local, bugetul local ❓.
- Finanțarea complementară vine de la primărie: utilități, reparații, uneori hrana sau digitalizarea.
- Bugetul se face la începutul anului calendaristic (ianuarie–februarie), cu „necesarul” trimis de unitate primăriei.

### 3.8. Facturile furnizorilor de alimente

- **Achiziția** se face după Legea 98/2016. Pentru alimente se fac de obicei **acorduri-cadru pe loturi**: pâine, carne, lactate, legume și fructe, altele.
  - Exemplu: Grădinița nr. 4 din Iași, procedură simplificată în SEAP, peste 700.000 lei 🟠.
  - Achiziția directă repetată la același furnizor (de exemplu pâinea) a fost semnalată ca riscantă 🟠.
  - Pragurile sunt în raportul B, 1.11.
- **e-Factura**: e obligatorie în relația cu instituțiile publice (B2G) din **1 iulie 2022**. Factura vine în SPV, pe RO e-Factura 🟠.
- **Recepția** se face cantitativ și calitativ, cu proces-verbal de recepție sau notă de intrare-recepție (NIR). Modelul nu l-am verificat ❓. Urmează intrarea în magazie.
- **Plata** trece prin ALOP (angajare, lichidare, ordonanțare), cu viza CFP. Apoi urmează **OPME** prin Trezorerie, iar angajamentul se înregistrează în **CAB**. E fix fluxul pe care îl avem pentru școli (`server/routes/alop.js`, `cab.js`, `opme.js`).
- Unde hrana vine de la **catering**, factura e una singură pe lună. Se verifică porțiile facturate cu prezența, lucru pe care îl putem face noi.

### 3.9. Lista zilnică de alimente, fișa de magazie, inventarul

- **Lista zilnică de alimente** e un formular tipizat financiar-contabil (cod **14-3-4**, după un site de contabilitate; ❓ actul: regulamentul documentelor financiar-contabile, OMFP 2634/2015). Are trei roluri:
  - stabilirea meniului zilnic;
  - calculul alocației de hrană și încadrarea în ea;
  - documentul pe baza căruia se scot alimentele din magazie 🟠.
  Câmpurile exacte nu le-am văzut ❓. Probabil sunt: data, numărul de porții (copii, personal), meniul pe mese, alimentele cu cantitățile, prețurile și valoarea, semnăturile (administrator, bucătar, asistentă, director). **Nu-l reproducem.**
- Normele OMS 1456/2020 (forma consolidată) 📄:
  - consumul mediu pe copil se calculează **„pe baza foilor de alimente scoase din magazie zilnic”**;
  - la programul de zi și cel prelungit, rațiile trebuie să acopere **75–80%** din rațiile recomandate (micul dejun, prânzul și două gustări); la grădinițele săptămânale, 100%;
  - orarul meselor e fix;
  - meniul săptămânal e avizat de medic și afișat cu gramaje și alergeni (raportul B, 1.5).
- **Fișa de magazie** (cod 14-3-8) se ține pe fiecare material, iar stocul se stabilește zilnic 🟠 (ghid general, nu scris pentru grădinițe).
- **Inventarul anual** al patrimoniului și al magaziei îl face comisia de inventariere ❓ (regula generală, nu am căutat-o separat).

---

## 4. Rapoartele și situațiile

> Coloana „Format” spune doar ce știm. Unde formatul e oficial sau local, **nu îl inventăm**: exportul nostru va fi un tabel de lucru,
> din care omul copiază în formularul oficial.

### 4.1. Către ISJ și Ministerul Educației

| Ce | Cine | Când | Ce conține | Format | Sigur? |
|---|---|---|---|---|---|
| **SIIIR**: înscrieri, efective, grupe, mișcarea copiilor | secretariatul (sau directorul) | la începutul anului: înscrierea în SIIIR până pe 4 septembrie 2026 (în OME 4018/2024 era 9 septembrie); apoi permanent | copiii pe grupe și program, transferuri, retrageri | aplicația SIIIR. **Nu o completăm** | 🟠 ❓ termenul |
| **Cardurile educaționale**: cererile introduse în SIIIR | secretariatul, cu răspunderea directorului | octombrie (în 2025: până pe 7 octombrie, plus 5 zile) | beneficiarii | SIIIR | 🟠 |
| **Raportul descriptiv** (grupa mare) | educatoarea, cu consilierul școlar | mai–iunie | — | platforma MEC (vezi raportul A) | 📄 |
| **Raportul anual privind starea învățământului** | directorul, aprobat în CA sau CP | octombrie | — | documentul unității | 🟠 |
| **Situații ad-hoc** (efective, CES, personal, proiecte) | secretariatul sau directorul | la cerere, cu termene scurte | după adresa ISJ | Excel sau e-mail, formatul ISJ | 🟠 |
| **Frecvența preșcolarilor** | — | — | nu am găsit o raportare lunară generală a frecvenței către ISJ. Raportarea lunară a absențelor pentru **venitul minim de incluziune** (ISJ → AJPIS, până pe 10, pentru luna anterioară) privește copiii „de vârstă școlară” | — | ❓ intră grupa mijlocie și grupa mare, acum că sunt obligatorii? |

### 4.2. Către INS (statistica de început de an)

| Ce | Cine | Când | Ce conține | Format | Sigur? |
|---|---|---|---|---|---|
| **Sc.1.1**, caietul statistic al învățământului preșcolar (nivelul 0 ISCED), la începutul anului (și **Sc.0.1** pentru creșe) | unitatea PJ (pentru structuri, școala) | toamna, după instrucțiunile INS pentru 2025–2026 ❓ | unitățile, grupele, copiii (pe vârste, sex, program), personalul (inclusiv „administrator financiar (contabil)” la alt personal) | caietul INS, cu instrucțiunile de pe insse.ro. ❓ dacă o parte se preia acum din SIIIR | 📄 (instrucțiunile există) ❓ câmpurile exacte |

### 4.3. Către primărie și DAS

| Ce | Cine | Când | Ce conține | Format | Sigur? |
|---|---|---|---|---|---|
| **Situația lunară de prezență pentru stimulentul educațional** | educatoarea (prezența), directorul (semnează), secretariatul (centralizează) | lunar, probabil până pe 5, pentru luna anterioară ❓ | beneficiarii, zilele, absențele pe tip, propunerea | **local** (fiecare primărie are tabelul ei) | 📄 🧭 ❓ |
| **Decontul hranei finanțate din bugetul local** (unde există) | administratorul sau contabilul | lunar: cerere de avans, apoi regularizare cu listele de prezență | zilele de prezență pe copil sau pe total, suma | local (HCL) | 📄 🧭 |
| **Necesarul de finanțare** (bugetul anual, rectificări) | contabilul și directorul | ianuarie–februarie, la rectificări | cheltuielile pe articole (utilități, reparații, hrană etc.) | adresa primăriei | 🟠 |
| **„Masă sănătoasă”**: beneficiarii | unitatea sau UAT | numărul pentru anul următor până pe 1 februarie; evidența zilnică ❓ | prezenți pe zi | ❓ | 📄 ❓ |

### 4.4. Către DSP (sănătate)

| Ce | Cine | Ce știm | Sigur? |
|---|---|---|---|
| **Triajul epidemiologic zilnic** | educatoarea sau asistenta | recomandat sau cerut zilnic în creșe și grădinițe (adresă DSP Ilfov). Copiii cu simptome nu se primesc | 🟠 |
| **Avizul epidemiologic la revenire** | părintele, de la medicul de familie | după **cel puțin 3 zile consecutive** de absență (OMS/OME 5298/2011, anexa 3). **Nu se cere după vacanțe** (ordinul comun 438/4.629). Noua metodologie din ianuarie 2026 reglementează și revenirea după boli infecto-contagioase | 🟠 (portalul îl semnalează deja) |
| **Meniul avizat de medic**, alergenii, probele de alimente | conducerea, bucătăria, asistenta | OMS 1456/2020. Păstrarea probelor ❓ | 📄 |
| **Autorizația sanitară de funcționare** | directorul | dosar, termene | 🟠 (pentru tabloul directorului) |

Raportările medicale către DSP (boli transmisibile) le face personalul medical. **Nu ne atingem de ele.**

### 4.5. Către Trezorerie și Ministerul Finanțelor (la fel ca la școli)

| Ce | Ce e la fel ca la școală | Ce e în plus la grădiniță |
|---|---|---|
| **Forexebug**: bugetul individual, execuția, situațiile financiare (lunar, trimestrial, anual), semnate cu certificat calificat | identic (`server/routes/forexebug.js`: calendarul, starea depunerilor, reconcilierea) | veniturile proprii din contribuția pentru hrană apar în execuție ❓ (clasificația) |
| **CAB**: angajamentele | identic (`cab.js`) | contractele de alimente sau catering |
| **ALOP + CFP**: fiecare cheltuială | identic (`alop.js`) | multe facturi mici și dese (pâine, lactate, legume) |
| **OPME**: plățile | identic (`opme.js`, cu verificarea IBAN și CUI) | — |
| **EduSAL**: salariile | identic (`edusal.js`, `pontaj.js`) | ture (dimineață, după-amiază), îngrijitoare, bucătărese |
| **e-Factura** (ANAF, SPV) | facturile primite | — |
| **Termenele de sfârșit de an** (plățile din 30–31 decembrie pot fi respinse) | identic | — |

### 4.6. Alte situații care pornesc tot de la prezență

| Ce | Cui | Din ce |
|---|---|---|
| Totalurile lunare ale contribuției și reportul | contabilității | prezența și tariful |
| Porțiile zilei | bucătăriei sau catering-ului | prezența de azi sau absențele anunțate pentru mâine |
| Alocația CES (dacă se aplică) | contabilității (plata) | prezența copiilor cu CES |
| Evidența Programului pentru școli | consiliului județean ❓ | prezenții pe zi |
| Verificarea facturii de catering | contabilității și CFP | porțiile facturate față de prezenți |

---

## 5. Ce avem deja în cod și ce lipsește

### 5.1. Ce se poate refolosi

| Ce avem | Unde | Cum ajută biroul grădiniței |
|---|---|---|
| **Prezența notată o singură dată**: P/A pe copil și zi, motivul absenței (`boala`, `invoire`, `familie`, `altul`), cine a notat ziua și când, corecturi cel mult 60 de zile în urmă | `server/gradinita.js` (`gr_prezenta`, `gr_zi_notata`, `noteazaPrezenta`) | baza pentru hrană, stimulent, PNMS și CES. Motivele se potrivesc aproape cu categoriile stimulentului (medical, învoire, altele) |
| **Tabelul lunar al grupei**: zilele luni–vineri, P/A, totalurile, tipărit și CSV; rolul „contabilitate” vede doar acest tabel | `prezentaLuna`, `/api/gradinita/:org/grupe/:gid/prezenta-luna`, `public/js/gradinita/app.js` | e deja „tabelul de lucru” al contabilului. Lipsesc tariful și suma |
| **Absențele anunțate de părinți** (absență, învoire), cu `de`–`pana`, starea și ora la care au venit (`created_at`); „absența rezolvată se trece singură la prezență” | `gr_cereri`, `prezentaZi` (câmpul `anuntat`) | baza reportului „doar pentru absențele anunțate” și a prognozei de porții |
| **Avizul epidemiologic** (zilele absente la rând) | `zileAbsentInainte`, `ZILE_AVIZ` | gata pentru DSP |
| **Meniul săptămânii** (4 mese, felul, alergenii) | `gr_meniu`, `meniuSaptamana` | punctul de plecare pentru lista de alimente. Lipsesc rețetele și gramajele |
| **Pagina părintelui**, fără cont, cu prezența pe 30 de zile, anunțurile, cererile și meniul | `paginaParinte`, `/gradinita/p/:cod` | locul pentru „cât aveți de plată” |
| **Calendarul anului școlar** (vacanțe, zile libere legale, vacanța mobilă pe județ) | `server/calendar.js` | zilele de funcționare. Atenție: programul prelungit poate funcționa și în vacanțe (ROFUIP 2024, cu cel puțin 10 copii) |
| **Secretariatul**: registrul de intrări-ieșiri (numerotare continuă, fără ștergeri) și adeverințele (modele, cod de verificare, CNP-ul doar la tipărire) | `server/routes/secretariat.js`, `server/adeverinta.js` | adresele către ISJ, primărie, DAS; o **adeverință că frecventează grădinița** |
| **Biroul contabil**: ALOP + CFP, CAB, OPME (cu verificarea IBAN și CUI), Forexebug (calendarul și reconcilierea), EduSAL, pontajul (semnat de director), documentele biroului | `server/routes/alop.js`, `cab.js`, `opme.js`, `forexebug.js`, `edusal.js`, `pontaj.js`, `documente-birou.js`, `server/contab-verificari.js` | **tot ce face o grădiniță PJ la Trezorerie**: facturile de alimente, plățile, salariile, raportările |
| **Fluxul „deschis → trimis → aprobat/blocat”** și semnătura internă cu amprenta datelor | PCO, pontaj, EduSAL | modelul pentru „luna hranei închisă” |
| **Exporturile CSV „tabel de lucru”** | `server/csv.js` și paginile biroului | aceeași regulă la grădiniță |

### 5.2. Ce lipsește

1. **Accesul grădinițelor PJ la birou.** Portalul școlii ascunde organizațiile de tip `gradinita` (`public/js/app.js`, rândurile 208–210 și 371): cine are doar grădiniță e trimis la `/gradinita`, care nu are pagini de birou. O grădiniță PJ nu poate folosi azi ALOP, CAB, OPME, Forexebug, EduSAL, pontajul sau registrul. ❓ Rutele de birou pot verifica și tipul organizației; trebuie citite înainte de o hotărâre.
2. **Legătura structură–școală.** O structură de grădiniță a unei școli client trebuie să fie fie o organizație `gradinita` separată, fie o parte a școlii. Azi nu există nicio legătură între cele două, așa că contabilul școlii nu vede prezența și hrana structurii. (Tabela `primii_structuri` din `server/db.js` ține doar numele structurii unei clase PRIMII.)
3. **Tarifele și regulile hranei**: tariful pe zi (cu data de la care se aplică), cine plătește (părintele, bugetul local, PNMS), regula reportului, ora-limită de anunțare, plafonul.
4. **Zilele de funcționare ale grădiniței**: azi `zileLucru` ia luni–vineri. Lipsesc sărbătorile legale (există în `calendar.js`), zilele în care grupa e închisă și zilele deschise în vacanță.
5. **Calculul lunar pe copil, reportul și soldul**, plus închiderea lunii (după închidere, o corectură de prezență trece la luna următoare, cu jurnal).
6. **Registrul încasărilor**: plățile notate, soldul, restanțele, restituirea la retragere.
7. **Categoriile copilului** pentru bani: beneficiar de stimulent, CES, scutire sau reducere locală, PNMS. Sunt **date sensibile** (situație socială, sănătate) și cer acces restrâns, ca la alergii.
8. **Scutirea medicală adusă**: azi motivul „boală” e doar declarat. Stimulentul cere scutirea până pe 3 ale lunii următoare.
9. **Situația pentru stimulent**: regula de 50%, excepția anuală și învoirile de cel mult 3 zile.
10. **Rețetele, gramajele și magazia**: pentru lista de alimente și stoc.
11. **Calendarul termenelor biroului grădiniței**: SIIIR, Sc.1.1, carduri, stimulentul, PNMS, bugetul. Se poate face pe modelul calendarului Forexebug.

---

## 6. Propuneri, ordonate după valoare și efort

### Reguli pentru toate

- Tot ce iese e **„tabel de lucru”** sau **„ciornă”**, fără antet de minister sau de primărie. Pe fiecare scrie: „Nu este documentul oficial; se verifică și se semnează de unitate.”
- **Fără CNP, data nașterii sau adresă pe server.** Ca la adeverințe, CNP-ul, dacă trebuie, se scrie de mână sau la tipărire. Primăria are deja CNP-ul în dosarul ei.
- **Nu completăm SIIIR**, Forexebug, CAB, EduSAL sau platforma primăriei. **Nu încasăm bani** și nu avem plăți online pentru hrană (raportul B: părinții nu plătesc platforma, iar strângerea de bani nu e treaba noastră).
- **Nu emitem documente cu regim special.** Chitanța oficială rămâne cea din chitanțierul unității; la noi se trece doar numărul ei.
- **Reguli configurabile, nu ghicite**: tariful, reportul, ora-limită, plafonul, regulile stimulentului și ziua termenului le trece contabilul sau directorul. Valorile implicite sunt marcate „de verificat cu regulamentul vostru”.
- **Datele sociale și medicale** (stimulent, CES, scutiri) le văd doar directorul, secretariatul și contabilitatea. ❓ dacă și educatoarea, pentru propunerea la stimulent (după HG 15/2016 ea „face propuneri”).
- **Luna se închide** (contabilul, apoi directorul). Corecturile de după închidere se văd în jurnal și trec în luna următoare.

### Lista

| # | Propunere | Ce face | Valoare | Efort | De ce acum |
|---|---|---|---|---|---|
| 1 | **Tarifele hranei + calculul lunar al contribuției** (cu reportul) | setările de la punctul 5.2.3, plus zilele de funcționare (calendarul + excepțiile grădiniței). Pe fiecare copil de la programul prelungit: zilele din luna care vine × tarif, minus zilele absente (anunțate) din luna trecută × tarif, plus sau minus soldul. Totaluri pe grupă și grădiniță, tipărit și CSV, luna închisă de contabil. Pornește din `prezentaLuna` și `gr_cereri` | **foarte mare**: e munca lunară cea mai grea, cu greșeli care costă bani | mediu | modulul 1 din analiză („luna 2”). Datele există deja |
| 2 | **Porțiile pentru mâine** | în fiecare după-amiază: înscriși minus absențele anunțate pentru mâine = porțiile de gătit sau comandat, pe grupe și pe mese, cu alergenii din meniu. Dimineața, după prezență: porțiile reale ale zilei. Tipărit pentru bucătărie sau trimis catering-ului (text de copiat) | **mare**, zilnică, se vede imediat în bucătărie | **mic** | totul e deja în `gr_cereri`, `gr_prezenta` și `gr_meniu` |
| 3 | **„Cât aveți de plată” pe pagina părintelui** | după închiderea lunii: suma, din ce se compune (zile, report, sold), termenul, cum se plătește (textul grădiniței: casieria, contul IBAN). Plus „biletele lunii” de tipărit pentru dulăpioare. Fără plată prin noi | **mare**: mai puține telefoane, părinții văd reportul | **mic** (după 1) | refolosește `paginaParinte` |
| 4 | **Biroul școlii pentru grădinițele PJ + legătura structură–școală** | (a) o grădiniță PJ își deschide din portal registrul, adeverințele, ALOP, CAB, OPME, Forexebug, EduSAL, pontajul și documentele, aceleași module ca la școală. (b) O școală își leagă structurile de grădiniță: contabilul și secretarul școlii văd prezența, hrana și încasările lor dintr-un singur cont | **mare**: vindem tot biroul, deja făcut, celor 1.130 de grădinițe PJ, iar contabilul școlii client primește grădinița „gratis” | mic–mediu | potrivit hotărârii „un contabil pe unitatea PJ, cu structurile incluse” |
| 5 | **Ciorna situației lunare pentru stimulentul educațional** | copii marcați „beneficiar” (acces restrâns). Absențe pe tip (medicală cu scutirea adusă, învoire, nemotivată). Calculul regulii de 50% și al învoirilor (cel mult 3 pe lună, configurabil), excepția o dată pe an. Propunerea „se acordă / nu se acordă”, bifată de om. Avertisment înainte de termen (ziua configurabilă, ex. 5). Tabel de lucru fără CNP | **mare** acolo unde există beneficiari (mai ales în rural) | mediu | cere un câmp nou la absență: „scutire adusă” |
| 6 | **Registrul de lucru al încasărilor** (+ restituirea la retragere) | contabilul sau secretarul trece plata: data, suma, chitanța nr. sau OP nr., cine a încasat. Soldul pe copil, restanțele, totalul zilei (de comparat cu registrul de casă). La retragere: suma de returnat și cererea scrisă (un tip nou de cerere a familiei). Anulare cu motiv, fără ștergere (ca la registrul de intrări-ieșiri) | **mare** | mediu | închide cercul de la punctele 1 și 3 |
| 7 | **Totalurile zilnice pentru PNMS, Programul pentru școli și verificarea facturii de catering** | prezenții pe zi și pe lună, pe grupe. Comparația cu porțiile facturate. Tabel de lucru | mediu | **mic** | din `gr_prezenta`, o interogare |
| 8 | **Adeverința de preșcolar** | un model nou în adeverințele secretariatului: „frecventează grădinița, grupa…, programul…, în anul școlar…”, cu numărul din registru și codul de verificare. Părinții o cer pentru angajator (tichetele de creșă, folosibile până la 6 ani), DAS și alte instituții | mediu | **mic** | modulul există |
| 9 | **Calendarul termenelor biroului grădiniței** | lista termenelor (SIIIR în septembrie, Sc.1.1, cardurile în octombrie, stimulentul lunar, PNMS pe 1 februarie, bugetul, Forexebug), trecută sau confirmată de contabil, cu alerte. Ca la Forexebug: lista implicită e marcată „de verificat” | mediu | mic | modelul există (`forexebug.js`) |
| 10 | **Ciorna listei zilnice de alimente, din meniu** | rețetele (ingrediente, gramaj pe porție, pe vârstă) atașate felurilor din meniu, înmulțite cu porțiile zilei (propunerea 2), dau cantitățile de scos din magazie. Costul pe zi față de tarif (încadrarea în alocație). Alergenii luați din rețete. **Ciornă**, nu formularul 14-3-4 | mare la grădinițele cu bucătărie proprie; zero la catering | mediu–mare | după 1, 2 și 7 |
| 11 | **Alocația CES după prezență** | zilele de prezență ale copiilor cu CES, pe lună, pentru plata din primele 10 zile lucrătoare | mic–mediu | mic | **doar dacă** se confirmă că se aplică preșcolarilor ❓ |
| 12 | **Magazia** (intrări din facturi sau NIR, ieșiri din lista de alimente, stoc, termene de expirare, inventar) | gestiune completă | mediu | **mare** | **nu acum**: se suprapune cu programele de contabilitate ale unităților și cu formularele tipizate. Reevaluăm după pilot |
| 13 | **Chitanțier propriu** | — | — | — | **nu facem.** Chitanța e un document cu regim special al unității. Trecem doar numărul ei în registrul de la punctul 6 |

**Ordinea propusă:**
1. propunerile 2 și 1 (porțiile și tarifele cu calculul), apoi 3;
2. propunerea 4, în paralel: e mai ales lipire de module existente;
3. propunerile 6 și 5;
4. 7, 8 și 9, ca adăugiri mici;
5. 10 numai după ce un contabil adevărat validează calculul.

**Schiță de date** (de rafinat la implementare, tot tabele `gr_*`):

| Tabelă | Câmpuri |
|---|---|
| `gr_hrana_tarif` | org_id, de_la, tarif_zi, plătitor (părinte, local, PNMS), regula_report (toate, anunțate, niciuna), ora_limită |
| `gr_zile_inchise` | org_id, grupa_id (opțional), zi, motiv |
| `gr_hrana_luna` | copil_id, luna, zile_planificate, zile_report, sold_anterior, de_plată, stare, închis_de, închis_la |
| `gr_incasari` | id, copil_id, data, sumă, tip (numerar, OP), document_nr, încasat_de, anulat_la, anulat_motiv |
| `gr_copil_bani` | copil_id, stimulent, ces, reducere_procent, notă (acces restrâns) |
| `gr_absenta_scutire` | copil_id, zi, adusă_la |

---

## 7. Întrebări pentru un contabil sau un secretar de grădiniță

**Despre hrană:**
1. La voi, cine calculează contribuția lunară pentru hrană: administratorul financiar, administratorul de patrimoniu, secretarul sau directorul? Pe ce o face azi (Excel, program de contabilitate, hârtie)?
2. Cum arată exact calculul? E „avans pe luna care vine, minus zilele absente din luna trecută”? Contează doar absențele **anunțate**? Până la ce oră? E scris în ROF sau RI?
3. Ce se întâmplă la schimbarea tarifului în cursul anului și cu reportul din iunie (vacanța de vară), dacă grupa nu funcționează în iulie?
4. Care e plafonul pe care îl aplicați: 22 lei, 32 lei (HG 6/2026) sau altul? Ce scrie în decizia CA?
5. Cum încasați: casierie cu chitanțier, OP în contul de la Trezorerie, POS? Pe ce cont sau clasificație intră? Cine ține registrul de casă?
6. Aveți scutiri sau reduceri (HCL, frați, venituri mici)? Cine le decide și cu ce act?
7. Dacă sunteți în „Masă sănătoasă”, mai plătesc părinții ceva la programul prelungit? Cum decontați PNMS (evidență zilnică, borderou)?
8. La catering: cum verificați factura lunară față de porții?
9. Cum completați lista zilnică de alimente (formularul 14-3-4)? Cine o semnează? O faceți în programul de contabilitate sau de mână?

**Despre stimulent:**

10. Stimulentul educațional: ce tabel vă cere primăria sau DAS-ul, până în ce zi, pe hârtie sau pe e-mail? Puteți să ne arătați un model gol?
11. Scutirile medicale: cum le evidențiați? Cine verifică regula de 50%? Educatoarea vede cine e beneficiar?

**Despre structuri și raportări:**

12. La o structură arondată: banii de hrană intră în contul școlii? Cine încasează fizic la structură?
13. Ce situații vă cere ISJ-ul lunar sau ad-hoc, în afară de SIIIR? Există o raportare lunară a frecvenței preșcolarilor (de exemplu pentru VMI, acum că grupa mijlocie e obligatorie)?
14. Sc.1.1 (INS): îl mai completați de mână sau se preia din SIIIR?
15. Alocația de hrană pentru CES: o plătiți și preșcolarilor? După prezență?

**Despre aplicație:**

16. Ce v-ar ajuta cel mai mult într-o lună obișnuită și ce n-ați folosi niciodată (de exemplu magazia, dacă aveți deja un program)?
17. Ce program de contabilitate folosiți (pentru un export de lucru compatibil, fără să-i ghicim formatul)?

---

## 8. Surse

Toate sursele au fost consultate prin fragmentele motorului de căutare (paginile nu s-au putut deschide în sesiune).

**Contribuția pentru hrană, ROFUIP, practică locală**
- Edupedu: ROFUIP 2024, plata lunară a hranei la programul prelungit: https://www.edupedu.ro/parintii-care-au-copii-inscrisi-la-program-prelungit-la-cresa-si-gradinita-platesc-lunar-mancarea-copiilor-prevedere-introdusa-in-rofuip-2024-la-capitolul-indatoriri-banii-se-achita-pe-o-luna-in-a/
- Sectorul 6, HCL 170/2025, masa preșcolarilor 2025–2026: https://www.primarie6.ro/primarie_sector6/sites/default/files/2025-09/170-2025%20hotarare%20masa%20prescolari%202025-2026.pdf
- Sectorul 6, HCL 164/2023, masa preșcolarilor 2023–2024: https://primarie6.ro/primarie_sector6/sites/default/files/2023-08/164-2023-HCL-masa-prescolari-2023-2024.pdf
- Sectorul 6, proiectul HCL 2023–2024 (regularizarea cu listele de prezență): https://primarie6.ro/primarie_sector6/sites/default/files/2024-10/1.%20PS6%20HCL%20masa%20prescolari%202023-2024%20-v3%20de%20la%20Violeta%20modif_0.pdf
- BZI, contribuția pentru masă în Iași: https://www.bzi.ro/parintii-micutilor-ieseni-ce-merg-la-gradinita-vor-trebui-sa-plateasca-mai-mult-pentru-masa-acestora-ce-spun-reprezentantii-oficiali-4551979
- Regulamente de grădinițe (Sectorul 3), neconsultate în text: https://gradinita239.invatamantsector3.ro/wp-content/uploads/sites/74/2026/02/2-ROF-2025-2026-1.pdf , https://gradinita69.invatamantsector3.ro/wp-content/uploads/sites/31/2025/11/Regulament-de-organizare-si-functionare-GPP-nr.-69-an-scolar-2025-2026.pdf
- Edupedu, programul prelungit în vacanțe (ROFUIP 2024): https://www.edupedu.ro/cresele-si-gradinitele-pot-avea-program-prelungit-in-vacante-in-asociere-cu-alte-unitati-de-invatamant-daca-sunt-cel-putin-10-copii-care-sa-participe-la-cererea-parintilor-rofuip-2024/amp/

**Alocația de hrană (plafonul), CES**
- Edupedu, alocația zilnică de hrană pentru CES, 32 lei din 1 februarie (HG 6/2026): https://www.edupedu.ro/oficial-alocatia-zilnica-de-hrana-pentru-elevii-cu-cerinte-educationale-va-fi-32-de-lei-pe-zi-din-1-februarie-daca-copilul-are-si-certificat-de-incadrare-in-grad-de-handicap-suma-se-majoreaza-la-6/
- TVR Info, alocația de hrană urcă de la 22 la 32 lei: https://tvrinfo.ro/alocatia-zilnica-de-hrana-pentru-copii-persoane-cu-dizabilitati-si-persoane-varstnice-creste-de-la-22-lei-la-32-lei-zi/
- Edupedu, drepturile CES 2026–2027: https://www.edupedu.ro/drepturi-financiare-pentru-copiii-si-elevii-cu-ces-in-anul-scolar-2026-2027-alocatie-zilnica-de-hrana-de-32-de-lei-pe-zi-si-cazarmament-actele-necesare-pentru-dosarul-care-se-depune-pana-pe-30-sept/

**Stimulentul educațional (Legea 248/2015, HG 15/2016)**
- Legea 248/2015 (legislatie.just.ro): https://legislatie.just.ro/Public/DetaliiDocumentAfis/172538
- HG 15/2016 (copie): https://upromania.ro/f/elements/66/ro/HG_15_2016.pdf
- Avocatnet, OUG 23/2026: https://www.avocatnet.ro/articol_71506
- Tribuna Învățământului, majorarea la 265 lei: https://tribunainvatamantului.ro/?p=56327
- Sectorul 6, anexa privind tichetele (scutirile până pe 3, regula de 50%): https://primarie6.ro/primarie_sector6/sites/default/files/2024-01/5.%20Anexa%20nr.1.pdf
- Comuna Comana, condițiile 2025: https://www.comuna-comana.ro/download/stimulent-educational-tichete-sociale-pentru-gradinita-2025.pdf
- Primăria Bârnova, condiții: https://primariabarnova.ro/files/2221
- Digi24, „Fiecare copil în grădiniță” (evidența ținută de educatori): https://www.digi24.ro/stiri/actualitate/social/peste-100-000-de-copii-pot-fi-inclusi-in-programul-fiecare-copil-in-gradinita-478702

**Cardurile educaționale (OUG 83/2023)**
- Edupedu, carduri 2026–2027, pragul de venit: https://www.edupedu.ro/carduri-educationale-2026-2027-pragul-de-venit-mediu-net-lunar-pe-membru-de-familie-este-de-maximum-2-162-de-lei-pentru-elevii-din-invatamantul-primar-si-gimnazial-cererile-se-depun-pana-pe-1-octom/
- Edupedu, modulul SIIIR pentru tichetele sociale: https://www.edupedu.ro/modul-nou-in-aplicatia-informatica-siiir-tichete-sociale-instructiunile-primite-de-scoli-pentru-introducerea-datelor-elevilor-in-aplicatie-document/

**„Masă sănătoasă”, Programul pentru școli**
- MEC, proiectul HG PNMS 2026: https://www.edu.ro/sites/default/files/PHG_PNMS_2026.pdf
- MEC, proiectul HG PNMS 2027: https://edu.ro/sites/default/files/materiale/PHG_PNMS_2027.pdf
- MEC, pagina programului: https://www.edu.ro/masa_sanatoasa
- Edupedu, PNMS 2026, 16,5 lei: https://www.edupedu.ro/oficial-programul-national-masa-sanatoasa-pe-2026-suma-creste-la-16-5-lei-per-elev-din-8-ianuarie-regulile-pentru-contractele-de-achizitie-publica-si-normele-minime-obligatorii-care-trebuie-respect/
- Edupedu, Programul pentru școli 2026–2027: https://www.edupedu.ro/peste-800-de-milioane-de-lei-pentru-lapte-si-fructe-pentru-elevi-si-prescolari-in-anul-scolar-2026-2027-guvernul-a-aprobat-bugetul-programului-pentru-scoli/amp/

**Costul standard, bugetul**
- MEC, proiectul HG 68/2026 (costul standard): https://www.edu.ro/sites/default/files/PHG_cost_standard_HG_68_2026.pdf
- MEC, nota de fundamentare HG 68/2026: https://www.edu.ro/sites/default/files/NF_PHG_cost_standard_HG_68_2026.pdf
- Buget, exemplu de structură arondată (Fundulea): https://www.cotidianul.ro/wp-content/uploads/2026/08/2026_Liceul-Tehnologic-nr.-1-Fundulea-1.pdf

**Personalul, rolul directorului, statistica**
- Satu Mare, raport privind personalul unei grădinițe PJ: https://www.primariasm.ro/storage/proiecte-hcl/2023/14-09-2023/5/raport-spec-serv-mru.doc
- Fișa postului de director de grădiniță (ISJ Dâmbovița, 2022): https://old.isj-db.ro/static/files/20212022/ConcursDirectori22/FISA%20POST%20DIRECTOR%20GRADINITA.pdf
- INS, Sc.1.1 2025–2026 (coperta și instrucțiunile): https://insse.ro/cms/files/chestionare/invatamant/2025/preuniversitar/SC1.1_2025_2026_coperta-instructiuni.doc
- INS, precizări metodologice (Sc.0.1, Sc.1.1): https://insse.ro/cms/files/statistici/comunicate/com_anuale/sistem%20educational/precizari%20metodologice.pdf
- Edupedu, Legea 141/2025: https://www.edupedu.ro/oficial-legea-141-2025-legea-bolojan-a-intrat-in-vigoare-prevederile-care-afecteaza-educatia-comasari-de-scoli-cresteri-de-norme-taieri-de-burse-si-clase-plata-cu-ora-si-degrevari-de-norma/amp/
- Edupedu, ISJ → AJPIS, absențele pentru VMI: https://www.edupedu.ro/oficial-inspectoratele-scolare-au-obligatia-sa-transmita-la-agentia-de-plati-si-inspectie-sociala-absentele-elevilor-ale-caror-familii-iau-venit-minim-de-incluziune-situatia-trebuie-trimisa-lunar-in/
- Edupedu, indemnizația de hrană a personalului 2026: https://www.edupedu.ro/oficial-din-februarie-doar-profesorii-si-angajatii-din-invatamant-cu-salarii-de-6-000-lei-net-sau-mai-mici-primesc-indemnizatie-de-hrana/
- Edupedu, termenele plăților prin Trezorerie la sfârșitul anului: https://www.edupedu.ro/termene-limita-stricte-pentru-platile-prin-trezorerie-la-final-de-an-platile-din-30-31-decembrie-pot-fi-respinse-automat-fara-aprobare-de-la-ministerul-finantelor-document/

**Lista de alimente, magazia, normele de hrană**
- Contzilla, lista zilnică de alimente și calculul alocației: https://www.contzilla.ro/tag/calcul-alocatie-hrana/
- Contabilul, fișa de magazie: https://contabilul.manager.ro/a/16145/fisa-de-magazie-cum-se-completeaza-corect-de-catre-gestionaris.html
- Ministerul Sănătății, anexele la normele de alimentație (rațiile, foile de alimente): https://ms.ro/media/documents/ANEXA_NR_2_%C8%98I_3.docx , https://ms.ro/media/documents/ANEXA_NR_1.docx

**Încasări, facturi, achiziții**
- Contabilul, casa de marcat la grădiniță (studiu de caz): https://contabilul.manager.ro/a/5854/studiu-de-caz-utilizarea-casei-de-marcat-in-cazul-unei-gradinite-si-monografia-contabila-aferenta-mesei-servite-prescolarilor.html
- ANAF, material informativ (instituțiile publice și casa de marcat): https://static.anaf.ro/static/10/Anaf/AsistentaContribuabili_r/Facebook/FB_06_03_2019.pdf
- ANAF, ghidul RO e-Factura: https://static.anaf.ro/static/10/Anaf/AsistentaContribuabili_r/Ghid_RO_eFactura.pdf
- Fiscalitatea, e-Factura obligatorie B2G din 1 iulie 2022: https://www.fiscalitatea.ro/e-factura-din-1-iulie-devine-obligatorie-utilizarea-sistemului-in-relatiile-b2b-si-b2g-21908/
- BZI, achiziția de alimente a Grădiniței nr. 4 din Iași: https://www.bzi.ro/gradinita-numarul-4-din-iasi-cauta-firme-pentru-furnizarea-alimentelor-contractul-depaseste-700-000-de-lei-5280829
- e-Juridic, achiziția directă repetată de pâine: https://e-juridic.manager.ro/articole/franzele-de-1193-de-lei-bucata-cumparate-de-o-gradinita-26871.html
- Ghișeul.ro în 2026 (întreruperi, primării neînrolate): https://www.g4media.ro/romanii-nu-si-pot-plati-taxele-si-impozitele-pe-ghiseul-ro-functia-de-plata-online-este-suspendata-temporar-pentru-institutiile-care-nu-au-finalizat-inca-procesele-interne-de-actualizare-a-datelor-f.html

**Sănătate (DSP)**
- Edupedu, avizul epidemiologic după cel puțin 3 zile, nu după vacanțe: https://www.edupedu.ro/avizul-epidemiologic-nu-mai-este-necesar-la-intoarcerea-prescolarilor-din-vacante-dar-ramane-obligatoriu-pentru-revenirea-in-gradinita-dupa-cel-putin-3-zile-consecutive-de-absenta/amp/
- Edupedu, adresa DSP Ilfov (triajul zilnic): https://www.edupedu.ro/parintii-nu-mai-au-voie-sa-intre-in-crese-si-gradinite-pe-fondul-cazurilor-de-gripa-este-obligatoriu-avizul-de-la-medicul-de-familie-dupa-o-absenta-mai-lunga-de-3-zile-a-copilului-adresa-dsp-ilfov/
- Medlife, avizul epidemiologic (OMS/OME 5298/2011): https://www.medlife.ro/articole-medicale/aviz-epidemiologic

**Din depozit**
- `docs/gradinita/B-conducere-piata.md` (1.1, 1.4, 1.10, 1.11), `docs/gradinita/analiza.md` (4.2, 4.3), `docs/contabilitate.md`
- `server/gradinita.js`, `server/routes/gradinita.js`, `public/js/gradinita/app.js`, `public/js/app.js` (rândurile 208–210, 371)
- `server/routes/secretariat.js`, `server/adeverinta.js`, `server/routes/alop.js`, `cab.js`, `opme.js`, `forexebug.js`, `edusal.js`, `pontaj.js`, `documente-birou.js`, `server/contab-verificari.js`, `server/calendar.js`
