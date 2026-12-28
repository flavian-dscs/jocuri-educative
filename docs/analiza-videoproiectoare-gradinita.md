# Proiectoare interactive în loc de display-uri înalte, pentru grădiniță

Raport de documentare pentru sKOOLplay. Data: 28.12.2026.

**Notă despre metodă.** În această sesiune, deschiderea directă a paginilor web a fost blocată de rețea (de exemplu hse.gov.uk, emag.ro, news4jax.com). Toate informațiile vin din rezultatele motorului de căutare (titlu, URL, extrase din pagină). Am trecut sursa pentru fiecare afirmație. Unde extrasul nu a fost suficient, am scris „neverificat” sau „incert”. Prețurile trebuie confirmate la furnizor înainte de orice ofertă.

## Rezumat

- Există trei familii de echipamente: (1) proiectoare interactive cu distanță ultrascurtă (UST), cu „perdea” laser infraroșu pentru atingerea cu degetul; (2) sisteme „perete/podea interactivă” cu cameră care urmărește mișcarea corpului; (3) display-uri interactive (panouri) de 65–86". Primele două pun imaginea pe perete sau pe podea și nu au nimic greu la înălțimea capului copilului [1][2][14][17].
- Riscul panourilor nu este ipotetic. În octombrie 2026, un copil de 5 ani a murit într-o școală din Florida după ce un display interactiv Promethean (circa 120 lb, ~54 kg) a căzut peste el [5][6]. În 2025, autoritatea britanică HSE a emis o notificare de siguranță despre suporturile motorizate pentru display-uri din școli [3][4].
- Proiectoarele interactive pentru educație sunt clasificate de obicei Risk Group 2 (IEC 62471-5): nu trebuie să te uiți fix în fascicul. Producătorul cere ca un adult să fie prezent când folosesc copiii proiectorul [8][9]. Nu am găsit niciun ghid oficial despre proiectoare UST în grădinițe.
- Pentru aplicația noastră web, un proiector interactiv Epson conectat prin USB la Windows funcționează cu driverele incluse în sistem, fără instalare suplimentară [21]. Pe Android, funcționarea este plauzibilă, dar nedocumentată de Epson; trebuie testată [22][23].
- Atingerea cu degetul acceptă 6 puncte la Epson (modulul ELPFT01) [11][12] și 10 puncte la BenQ (PT20) și Samsung Premiere 5 [15][17]. Panourile au 20–50 de puncte [33].
- Pe piața românească am găsit Epson, BenQ, ViewSonic și Samsung (Premiere 5, cu pagină pe samsung.com/ro). Pentru podea și perete interactiv am găsit distribuitorul Waterboyz (FunFloor EDU, Knowla Wall). Am găsit puține prețuri în lei: circa 10.700–11.350 lei pentru BenQ MH856UST+, fără verificare directă [27]. Prețurile din UE: Epson EB-760Wi aproximativ 1.850–2.350 €; EB-1485Fi aproximativ 3.650–4.360 € [24][25][26].
- Prin PNRR, grădinițele au putut primi un „laborator de informatică preșcolar” (13.280 € în ghidul din 2022) [36]. Standardul de dotare cere un display interactiv de cel puțin 65" [38]. Nu am găsit nicio achiziție publică românească de proiector interactiv sau podea interactivă pentru o grădiniță.
- Recomandare: un kit-pilot cu proiector UST laser interactiv montat pe perete, mini-PC cu Windows și boxe. În aplicație facem un „mod perete” (elemente mari în partea de jos, fără hover, culori cu contrast mare, 1–2 copii odată). Jocurile cu tot corpul cer o cameră separată și o etapă distinctă de dezvoltare.

## 1. Tipuri de echipamente

### 1.1 Proiector interactiv UST cu perdea laser (atingere pe perete)

- **Cum detectează atingerea.** Un modul montat deasupra imaginii întinde o perdea de lumină laser infraroșu la câțiva milimetri de perete. Degetul întrerupe perdeaua, iar camera proiectorului vede reflexia [12][31]. La Epson, modulul se numește ELPFT01 și trebuie reglat ca unghi. Între modul și perete nu trebuie să existe obstacole (de exemplu cabluri). Bandajele, unghiile false și lacul de unghii pot împiedica detectarea [12]. Instalarea are trei pași: setarea automată a modulului, reglajul manual dacă e nevoie și calibrarea, în care atingi o serie de cercuri pe ecran [12]. Telecomenzile cu infraroșu și microfoanele cu infraroșu pot produce interferențe [12]. Epson spune că perdeaua laser limitează folosirea la suprafețe plane și cere calibrare exactă [31].
- **Puncte de atingere.** Epson EB-760Wi / EB-770Fi / EB-1485Fi: până la 6 degete (cu modulul de atingere opțional) și 2 creioane [10][11][13]. BenQ PT20: până la 10 puncte, cu timp de răspuns de 0,016 s, conform ghidului producătorului [15]. Samsung Premiere 5: până la 10 atingeri simultane, dar numai cu suportul „Touch Stand” [17][18].
- **Legătura cu PC-ul.** Proiectorul se leagă la calculator printr-un port USB dedicat; USB e varianta recomandată, rețeaua funcționează și ea [20]. Epson spune că Windows și Linux suportă funcțiile interactive cu driverele incluse în sistem, iar Mac-ul cere driverul „Easy Interactive Driver” [21][22]. Pentru unele modele, Epson confirmă funcționarea pe Ubuntu fără driver suplimentar [22]. Pentru Android și Chromebook nu am găsit documentație Epson [22]. Android acceptă în general ecranele tactile externe USB/Bluetooth HID, cu o configurație implicită [23]. Concluzia, încă neverificată pe un aparat: pe Windows, browserul ar trebui să primească evenimente de atingere reale (Pointer Events cu `pointerType = "touch"`), nu doar clicuri. Trebuie testat pe aparatul concret.
- **Distanță și imagine.** EB-760Wi: proiectorul stă la 32,5–59,9 cm de perete în configurația interactivă, cu imagine de 68–100" [10][28]. EB-780Ei: imagine de 60–130" [13]. BenQ MH856UST+: raport de proiecție 0,33, imagine de 89–102" [29]. Samsung Premiere 5: până la 100", de la circa 17–43 cm de perete [18][19].
- **Luminozitate.** EB-760Wi: 4.100 lm în specificațiile de marketing, dar 2.800 lm după standardul ISO 21118 în specificațiile generale [10]. EB-1485Fi: 5.000 lm [1]. EB-780Ei: 4.200 lm [13]. EB-870Ei: 5.000 lm [14]. BenQ MH856UST+: 3.500 ANSI lm [29]. Samsung Premiere 5: doar 560 ISO lm, deci e făcut pentru acasă, nu pentru o sală luminoasă [18].
- **Durata de viață.** Laser: 20.000 ore pentru EB-1485Fi după Epson [1] și 30.000 ore pentru EB-870Ei după Notebookcheck [14]. Lampă: BenQ MW855UST+ „până la 12.000 ore” în modul economic. Pentru MH856UST+ nu am găsit cifra exactă [29]. Lampa se înlocuiește periodic, laserul de obicei nu.
- **Lumina din cameră.** Ghidurile producătorilor recomandă cel puțin 3.000 ANSI lm pentru o sală de clasă. Cu cât e mai multă lumină ambientală, cu atât trebuie mai mulți lumeni. Lumina din cameră scade contrastul și imaginea pare „spălată” [30]. Ecranele care resping lumina ambientală (ALR) ajută, dar sunt făcute pentru proiecție frontală. Nu am găsit dacă se pot combina cu perdeaua laser de atingere (incert).

### 1.2 Perete sau podea „interactivă” cu cameră (mișcare, tot corpul)

- **Cum detectează.** Un proiector montat pe tavan sau pe perete, plus o cameră (de obicei infraroșu sau 3D) care urmărește mișcarea. Programul schimbă imaginea după mișcarea copiilor [32][16]. Lumina puternică a soarelui poate perturba detectarea [32][16].
- **Exemple.** Lü (perete, pentru sport): cameră 3D, proiector laser de 5.200–6.500 lm, imagine de până la 5,8 × 3,3 m, înălțimea tavanului 14–28 ft (aprox. 4,3–8,5 m). Producătorul cere perete alb mat și avertizează că soarele de la ferestre afectează camera [16]. ActiveFloor (podea, are și model pentru creșă): cutie pe tavan cu proiector și calculator, cameră și folie albă de vinil. Cere minimum 3,2 × 2 m și tavan de circa 2,7 m [34][35]. EyeClick BEAM: tavan de cel puțin 2,4 m, 4.000–6.000 lm. Sursele dau cifre diferite pentru fiecare model [36b]. OnEvo Floor: montaj la 2–4,5 m; la 2 m imaginea are 2,35 × 1,45 m [36b].
- **Legătura cu aplicațiile web.** Sistemele acestea vin cu propriul calculator și propriile jocuri (de exemplu FunFloor EDU cu 110 jocuri) [39]. Nu am găsit niciun sistem care să trimită mișcarea către Windows ca atingere standard (HID). Cercetarea folosește protocolul TUIO prin rețea [40]. Așadar, aplicația noastră nu poate rula „ca atare” pe o podea interactivă comercială. Ca să facem jocuri de mișcare, trebuie să recunoaștem singuri mișcarea, în browser (vezi secțiunea 4).
- **Proiector obișnuit plus cameră.** EyeClick afirmă că proiectoarele obișnuite de clasă nu au senzorii necesari pentru podea sau perete interactiv [41].

### 1.3 Display interactiv (panou) – pentru comparație

- Este un ecran LCD tactil. Standardul românesc de dotare (Ordinul 6184/2024) cere minimum 65", rezoluție 4K și cel puțin 350 cd/m² [38]. Detectarea atingerii e precisă, cu multe puncte (de exemplu 50 la ViewSonic IFP7563-1C) [33]. Imaginea se vede bine în lumină.
- Este greu. Un suport mobil Promethean cântărește circa 57 kg fără panou [42]. Panoul din incidentul din Florida avea circa 120 lb [5].

### 1.4 Comparație pe scurt

| Criteriu | Proiector UST interactiv | Perete/podea cu cameră | Panou interactiv |
|---|---|---|---|
| Detectare | Perdea IR + cameră | Cameră IR/3D (mișcare) | Ecran tactil |
| Puncte | 6–10 [11][15][17] | Mai mulți copii odată, după producător [16] | 20–50 [33] |
| Merge cu aplicația web | Da, ca ecran tactil pe Windows [21] (de testat) | Nu direct; jocuri proprii [39] | Da |
| Lumina din cameră | Sensibil [30] | Sensibil la soare [16][32] | Bun |
| Greutate la înălțimea copilului | Nu (proiectorul stă deasupra) | Nu (tavan) | Da [5][42] |
| Calibrare | Da, periodic [12] | Da (instalare) | Nu |

## 2. Siguranța

### 2.1 Panouri și suporturi

- **Incident mortal, octombrie 2026.** La Riviera Elementary (Palm Bay, Florida), un display interactiv Promethean de circa 120 lb a căzut peste un elev. Familia a confirmat vârsta de 5 ani; primele relatări spuneau 6. Copilul a murit la spital. Familia a declarat presei că copilul mișca panoul înainte și înapoi. Cauza oficială era încă în anchetă [5][6].
- **HSE (Marea Britanie), notificarea EPD01-2025 (mai 2025, publicată în iulie 2025).** Privește suporturile motorizate cu înălțime reglabilă pentru display-uri din școli. Coloana e fixată în podea și/sau în perete, iar display-ul e montat pe ea. Riscul apare când copii sau persoane neinstruite folosesc butoanele de reglare și echipamentul lovește obiecte; sunt descrise suporturi care cad în față. Proprietarii unităților fără protecție anti-coliziune trebuie să contacteze producătorul. HSE se așteaptă ca la achiziții să se ceară protecție anti-coliziune [3][4]. O alertă din Jersey adaugă că se pot răsturna și căruciorele mobile motorizate [4].
- **Ecrane plate în general.** Ecranele plate au greutatea spre față, așa că tind să cadă înainte [7]. Ghidurile pentru copii recomandă suporturi certificate și fixarea pe perete [7].
- **Grădinițe.** Nu am găsit un ghid românesc sau european specific pentru panouri interactive în sălile de grupă.

### 2.2 Proiectoare

- **Clasa laser și grupa de risc.** Proiectoarele Epson pentru educație sunt produse laser Clasa 1 (IEC 60825-1) [8]. Ca sursă de lumină, sunt încadrate Risk Group 2 după IEC 62471-5 [8][9]. Epson avertizează: „nu priviți fix în fascicul”, „nu lăsați copiii mici să folosească proiectorul; copiii trebuie însoțiți de un adult” și, la pornirea de la distanță, „asigurați-vă că nimeni nu se uită în obiectiv”. La alt model, Epson scrie că privitul în obiectiv este „deosebit de periculos pentru copii” [9].
- **Ce înseamnă RG2.** Grupa de risc se stabilește la 1 m de proiector [9b]. Autorii unei lucrări despre standard consideră neglijabil riscul de leziune termică a retinei la RG2 [9b]. Numai pentru RG3 se cere control al accesului sau montaj la înălțime. Barco cere montaj „deasupra capului copiilor”; înălțimea de separare e de 2 m după IEC și 2,5 m după FDA [9b].
- **Geometria UST (deducție, nu sursă).** La UST, proiectorul stă deasupra imaginii, aproape de perete, și trimite lumina în sus sau în jos pe perete, la un unghi foarte înclinat. Un copil de circa 1 m care atinge partea de jos a imaginii nu are, în mod normal, ochii în fascicul. Riscul apare dacă se uită în sus, direct în obiectiv, de aproape. Nu am găsit un studiu care să confirme sau să infirme asta pentru copii.
- **Senzori de protecție a ochilor.** Un manual BenQ (X300G, proiector de acasă) are un capitol „Auto Eye Protection”, dar extrasul nu spune cum funcționează [10b]. Nu am găsit un proiector interactiv UST pentru educație care să oprească lumina la apropiere. Acest punct e nedocumentat.
- **Podele cu proiector pe tavan.** Nu am găsit date de siguranță oculară pentru copiii care se uită în sus spre proiector [35].
- **Pe scurt:** proiectorul nu are masă grea la înălțimea copilului, dar cere reguli: fixare sigură pe perete sau tavan, adult prezent, „nu ne uităm în lumina de sus”.

## 3. Piața din România și finanțarea

### 3.1 Mărci și modele găsite

- **Epson.** Are presă și produse pentru România [43]. Modele interactive UST actuale: EB-760Wi, EB-770Fi, EB-780Ei, EB-870Ei; EB-1485Fi e mai vechi. EB-780Ei și EB-870Ei au atingerea cu degetul ca opțiune [13][14].
- **BenQ.** Are site pentru România (benq.eu/ro-ro). Modele: MH856UST+ (lampă) și LH856UST, LW890UST (laser). Atingerea cu degetul cere modulele PW30U/PW40U și PT20 [15][29][44].
- **ViewSonic.** Pe site-ul românesc am găsit proiectoare UST laser (LS831WU), dar nu interactive, și panouri ViewBoard de 75" [33][45].
- **Samsung The Premiere 5 (LPF5).** Are pagină pe samsung.com/ro, iar lansarea în România a fost anunțată pe 20.10.2025 [18][46]. E destinat locuinței: 560 lm, atingere doar cu Touch Stand, compatibilitatea depinde de aplicație [17][18].
- **Podea și perete interactiv.** Waterboyz (România) vinde FunFloor EDU, pentru școli și grădinițe. Pachetul are proiector, suport de tavan și 110 jocuri (50 EDU, 50 FUN, 10 ecologie); la momentul căutării era „backorder” [39]. Tot Waterboyz e distribuitor exclusiv Knowla Wall: perete activat de mingi (ultrasunete) și creion, cu proiector, senzori, boxe și calculator incluse, plus 120 de activități [47].

### 3.2 Prețuri orientative (de confirmat)

| Produs | Preț | Sursă și observații |
|---|---|---|
| Epson EB-760Wi | 1.849 € (LDLC, Franța); 2.043–2.259 € (Letonia); 2.348 € (tradeinn) | [24][25]; data exactă necunoscută |
| Epson EB-1485Fi | 3.657 € (Bechtle DE); 4.361 € (aio.lv) | [26] |
| BenQ MH856UST+ | 1.261 € (aio.lv, date din 30.12.2025); 1.825 € (MediaMarkt AT) | [29b] |
| BenQ MH856UST+ în România | 10.698,90 lei și 11.351,63 lei, la vânzători români (printre ei flax.ro) | [27]; extras de căutare, pagini nedeschise, stoc indisponibil la unul dintre ei |
| BenQ MX822ST (short-throw interactiv, nu UST) | 6.240 lei (avmall.ro) | [27] |
| Modul BenQ de creion/atingere | 199 $ la lansare (2018) | [15] |
| Panou 75" (iiyama TE7515A) | 1.999,95 € (LDLC) | [33] |
| Panou 75" Samsung WAFX-P | 3.189,95 € | [33] |
| EyeClick (podea/perete) | de la 5.796 $; BEAM de la 7.231 $ (SUA) | [41][48] |
| Sistem mobil de podea (SUA) | 6.999–15.999 $ | [49] |
| FunFloor EDU, Knowla Wall (RO) | preț nepublicat | [39][47] |
| Samsung Premiere 5 (RO) | prețul nu s-a afișat în rezultate | [46] |

Nu am găsit prețuri publice în lei pentru Epson EB-7xx sau pentru sistemele de podea vândute în România.

### 3.3 Programe publice

- **PNRR, Componenta C15 – „Dotarea cu mobilier, materiale didactice și echipamente digitale”.** Grădinițele au fost eligibile. Fiecare unitate de nivel preșcolar putea cere un singur laborator de informatică, cu un cost unitar de 13.280 € (Q&A din 2022, document vechi). Pentru mobilier și materiale didactice, suma era de 4.000 pe sală de grupă [36][37]. Raportare din mai 2024: 213 UAT-uri și 418 achiziții [36].
- **Standardul de dotare.** Ordinul 6184/2024 cere display interactiv de minimum 65" [38]. În acest standard nu există proiector interactiv. Nu am verificat dacă „sau echivalent” ar permite un proiector interactiv; e o întrebare juridică.
- **Exemple locale.** Miercurea-Ciuc (2025): echipamente digitale pentru grădinițe și școli, printre care 29 de table interactive și câte un proiector pe instituție. Nu se spune dacă proiectoarele erau interactive [50].
- **Întârzieri.** În județul Tulcea, doar 11% dintre localitățile rurale și-au implementat la timp achizițiile [37].
- **SEAP/SICAP.** Am găsit licitații pentru dotarea grădinițelor (Iași, 250.000 lei fără TVA, loc de joacă; Cugir, 470.500 lei fără TVA, mobilier și IT) [51][52]. Nu am găsit nicio achiziție de proiector interactiv sau podea interactivă pentru grădiniță în România. Căutarea directă în SEAP nu a fost posibilă din această sesiune.

## 4. Ce înseamnă pentru aplicație („mod perete”)

1. **Evenimente.** Folosim Pointer Events (`pointerdown/move/up`, verificăm `pointerType`) și `touch-action: none` pe zona de joc. Așa evităm ca browserul să facă scroll sau zoom [53][54]. Nu presupunem că există Touch Events și tratăm mouse-ul și atingerea la fel [55]. Pe proiectoarele interactive, atingerea ajunge prin driverul HID din Windows; trebuie testat cu Chrome și Edge.
2. **Fără hover.** Pe perete nu există „mouse deasupra”. Orice informație se vede fără hover.
3. **Ținte mari.** Nielsen Norman Group recomandă cel puțin 2 × 2 cm pentru copiii mici pe ecrane tactile [56]. Pe perete, perdeaua laser are precizie mai mică și cere calibrare [12][31]. Propunem ținte de 10–15 cm pe imaginea proiectată, cu spații mari între ele. Cifra e propunerea noastră, nu vine dintr-o sursă.
4. **Înălțimea.** Nu am găsit date antropometrice clare despre cât de sus ajung copiii de 3–6 ani [57]. Ghidurile pentru creșe spun doar că tabla trebuie să fie la o înălțime la care ajung toți copiii [58]. Lucrăm cu ipoteza de circa 1–1,2 m, nevalidată. În aplicație: butoanele de joc stau în treimea de jos a imaginii, iar comenzile educatoarei (meniu, ieșire) sus, unde copiii nu ajung.
5. **Contrast.** Lumina din cameră spală imaginea [30]. Folosim fundaluri deschise, contururi groase, culori saturate, text mare, fără nuanțe pastelate fine și fără informații transmise doar prin culoare.
6. **Sunet.** Proiectoarele au difuzoare slabe (Samsung: 2 × 5 W [17]). Recomandăm boxe externe. Fiecare atingere are un sunet de confirmare, iar instrucțiunile sunt și vorbite, pentru copiii care nu citesc.
7. **Latența.** Modulul BenQ declară un răspuns de 16 ms [15]. Aplicația trebuie să dea răspuns vizual imediat (sub circa 100 ms; ținta e propunerea noastră), fără animații lungi înainte de reacție.
8. **Mai mulți copii odată.** Perdeaua laser are 6–10 puncte [11][15][17]. Brațul unui copil poate acoperi perdeaua pentru altul (posibil, conform principiului detectării [31]; neconfirmat pentru grupuri de copii). Practic: (a) activități cu un singur copil, pe rând (implicit); (b) „mod doi copii” cu ecranul împărțit în două zone separate, fiecare cu propriile ținte; (c) ignorăm atingerile care durează foarte puțin, ca să nu reacționăm la palme sau mâneci.
9. **Jocuri cu tot corpul.** Avem nevoie de cameră. În browser se poate folosi MediaPipe Pose Landmarker (JavaScript, cameră web, în timp real). Recunoașterea blochează firul principal, deci trebuie un Web Worker. Implicit detectează o singură persoană (`num_poses`) [59]. Asta înseamnă o cameră lângă perete sau proiector, acordul părinților pentru folosirea camerei pe copii, prelucrare doar locală și fără înregistrare. E o etapă separată de dezvoltare.
10. **Rezoluția.** Multe proiectoare interactive au 1280 × 800 (WXGA) [10][29b]. Interfața trebuie să arate bine la 16:10 și 16:9 și la rezoluție mică.

## 5. Ce propunem

**Kit-pilot „Perete interactiv” pentru o sală de grupă:**
- Proiector UST laser interactiv cu atingere pe deget: de exemplu Epson EB-770Fi sau EB-780Ei cu modulul de atingere, ori BenQ LH856UST cu PW30U și PT20. Preferăm laser, nu lampă, pentru durata de viață [1][14][29].
- Mini-PC cu Windows, legat prin USB: atingerea funcționează cu driverele din sistem [21]. Android numai după test [22][23].
- Boxe externe active.
- Montaj pe perete, făcut de un instalator, cu suportul producătorului. Marginea de jos a imaginii la circa 40–50 cm de podea (propunere, de validat la fața locului). Cablurile ascunse. Perete alb, mat și drept.
- O zi de instalare și calibrare, plus o fișă pentru educatoare: recalibrare, reguli pentru copii, „nu ne uităm în lumina de sus”.

**Avantaje față de panou**
- Nu există masă grea la înălțimea copilului și nu există suport care să se răstoarne [3][5].
- Imagine mare (80–100"), pe perete, la nivelul copilului [10][13].
- Cost probabil mai mic decât un panou de 75–86" (de confirmat; datele de preț sunt incomplete).

**Dezavantaje față de panou**
- Imaginea e mai slabă în lumină; uneori trebuie trase draperiile [30].
- Calibrarea se poate deregla; perdeaua laser e sensibilă la obstacole și interferențe IR [12].
- Mai puține puncte de atingere (6–10) și precizie mai mică [11][15].
- Umbra copilului pe imagine. La UST e mică, dar există (incert).
- Lumina laser RG2 cere supraveghere de către un adult [9].
- Nu e în standardul de dotare PNRR (Ordinul 6184/2024 cere display) [38]. Finanțarea publică poate fi mai greu de obținut.

**Ce schimbăm în aplicație („mod perete/proiector”)**
1. Un comutator „Mod perete” în setările grupei: elemente de joc mai mari, zona de joc în partea de jos, meniu sus, contrast mare, fără hover.
2. Pointer Events peste tot, `touch-action: none`, filtru pentru atingerile scurte și rezistență la mai multe puncte în același timp.
3. Un „mod doi copii” cu zone separate (opțional).
4. Sunete de confirmare și instrucțiuni vocale.
5. Un ecran de test „Atinge steluța”, ca educatoarea să vadă dacă perdeaua laser e calibrată.
6. Mai târziu: jocuri cu tot corpul, cu cameră și MediaPipe, după acordul părinților.
7. Articol nou în manualul grădiniței (`art-gradinita.js`), conform regulii proiectului.

**Pași următori**
- Cerem oferte în lei de la distribuitorii Epson și BenQ din România și de la Waterboyz.
- Testăm un proiector împrumutat (demo) cu aplicația, în Chrome pe Windows, inclusiv cu doi copii care ating odată.
- Cerem o opinie juridică: poate fi achiziționat un proiector interactiv prin PNRR sau prin alte fonduri, în locul unui display?

## Surse

1. Epson BrightLink 1485Fi (5.000 lm, laser 20.000 h): https://epson.com/For-Work/Projectors/Interactive/BrightLink-1485Fi-1080p-3LCD-Interactive-Laser-Display/p/V11H919520
2. Epson EB-1485Fi (UE): https://www.epson.eu/products/projector/ultra-short-distance/eb-1485fi-projector/p/28901
3. HSE – Risk from height adjustable display screen stands in schools: https://hse.gov.uk/safetybulletins/risk-from-height-adjustable-display-screen-education.htm ; https://press.hse.gov.uk/2025/07/24/safety-notice-display-screen-stands-in-schools
4. Jersey – alertă de siguranță (cărucioare mobile): https://www.gov.je/Government/Departments/JusticeHomeAffairs/HealthSafetyInspectorate/Updates/pages/SafetyAlertConenScreen.aspx ; HSE Network: https://www.hse-network.com/safety-notice-height-adjustable-display-screen-stand-risks-in-schools/
5. Fox13 – Riviera Elementary: https://www.fox13news.com/news/student-riviera-elementary-killed-after-display-board-falls-officials-say ; KUTV (Promethean, 120 lb): https://kutv.com/news/nation-world/five-year-old-boy-dies-after-promethean-board-falls-central-florida-elementary-school-police-investigate-cause-district-mourns-loss-cincinnati-education-safety-tragedy-family-grief-classroom-equipment-incident-tragic-fatal
6. Good Morning America: https://www.goodmorningamerica.com/news/story/5-year-boy-dies-after-large-video-display-137106733 ; News4Jax (sfaturi de siguranță): https://www.news4jax.com/money/2026/10/23/after-florida-school-tragedy-safety-experts-share-advice-to-prevent-furniture-tv-tip-overs/
7. NJ Safe Kids – TV/furniture safety: https://www.nj.gov/health/ems/documents/safekids/tv_and_furniture_safety_tips_v2.pdf ; Health Canada: https://www.canada.ca/en/health-canada/services/household-products/furniture-appliance-television-tip-overs.html
8. Epson – Laser safety information (Class 1/2, RG2): https://files.support.epson.com/docid/cpd5/cpd58409/source/notices/reference/laser_safety_info.html ; https://files.support.epson.com/docid/cpd5/cpd57752/source/notices/reference/laser_safety_info.html
9. Epson – Important Safety Instructions (copii, „nu priviți în obiectiv”): https://files.support.epson.com/docid/cpd5/cpd57752/source/notices/reference/important_safety_instructions.html ; https://files.support.epson.com/docid/cpd6/cpd64101/source/notices/reference/ebpq2008b_2010w/laser_safety_info_ebpq2008b_2010w.html
9b. Seibersdorf (IEC 62471-5): https://www.seibersdorf-laboratories.at/fileadmin/user_upload/docs/le/las/publ/ILSC_2015_Biophysical_Data_Support_IEC_62471-5_Schulmeister_Daem.pdf ; Barco (înălțime de separare): https://www.barco.com/en/news/news-insights/2017-03-07-relax-in-the-back-row-new-classification-now-in-place-for ; https://www.barco.com/manuals/R5916676/ca7lhvago7xe.html
10. Epson EB-760Wi specificații generale: https://files.support.epson.com/docid/cpd6/cpd63110/source/specifications/reference/bleb760wi_770fi/spex_general_bleb760wi.html ; https://www.epson.com.au/products/projectors-for-business-education/interactive-education/EB-760Wi
10b. BenQ X300G manual („Auto Eye Protection”): https://www.richersounds.com/content/product_files/X300G_UM_EN_240730143809.pdf
11. Epson – caracteristici EB-760Wi/770Fi (până la 6 utilizatori): https://files.support.epson.com/docid/cpd6/cpd63110/source/product_info/concepts/projector_features_bleb725wi.html
12. Epson – Touch Unit setup și calibrare: https://files.support.epson.com/docid/cpd6/cpd63110/source/interactive/tasks/bleb760wi_770fi/touch_setup_auto_bl760wi_770fi.html ; https://files.support.epson.com/docid/cpd5/cpd58409/source/interactive/tasks/bl1485fi_1480fi/finger_touch_calibration_bl1485fi_1480fi.html ; https://epson.com/faq/SPT_V11HA78020~faq-000041b-bleb760wi_770fi
13. Epson EB-780Ei: https://www.epson.eu/products/projector/ultra-short-throw/eb-780ei-4%2C200-lumens-4ke-ultra-short-throw-projector/p/57137 ; https://epson.com/For-Work/Projectors/Classroom/BrightLink-780Ei-Ultra-Short-Throw-Interactive-Display-with-4K-Enhancement/p/V11HC10020
14. Notebookcheck – Epson EB-870Ei: https://www.notebookcheck.net/Epson-launches-new-interactive-ultra-short-throw-projector.1227570.0.html ; https://www.epson.co.uk/products/projector/eb-870ei-5%2C000-lumens-4ke-ultra-short-throw-projector/p/58644
15. BenQ PointWrite PT20: https://www.benq.eu/en-uk/business/projector/pointwrite-pt20.html ; ghid rapid: https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/1/26/BenQ_PT20_Quick_Start_Guide.pdf ; preț la lansare: https://www.ravepubs.com/benqs-new-interactive-laser-projectors-aimed-education-start-1299
16. Lü Interactive Playground: https://play-lu.com/uno/ ; manual: https://manualmachine.com/luinteractiveplayground/mobile/20935366-user-manual ; https://www.camcor.com/cat/Lu-Interactive-Playground-UNO-System-LU-UNO-2.html
17. Samsung – Everything about The Premiere 5: https://www.samsung.com/us/support/answer/ANS10007279 ; Samsung Australia: https://news.samsung.com/au/a-big-screen-experience-you-can-feel-samsung-australia-releases-the-premiere-5-interactive-projector
18. Samsung UK – Premiere 5: https://www.samsung.com/uk/projectors/the-premiere/lpf5-touch-interaction-projector-sp-lpf5dsaxxxu/ ; Samsung DE newsroom: https://news.samsung.com/de/vom-wohnzimmer-bis-zum-kuchentisch-the-premiere-5-macht-fast-jede-flache-zur-interaktiven-leinwand
19. Samsung România – lansare Premiere 5: https://news.samsung.com/ro/samsung-lanseaza-the-premiere-5-un-videoproiector-inovator-cu-functie-de-interactiune-tactila-pentru-locuinta
20. Epson – PC Interactive Mode: https://files.support.epson.com/docid/cpd6/cpd63110/source/interactive/tasks/bleb725wi_735fi/pc_interactive_mode_using_touch_bleb725wi.html
21. Epson FAQ – driver Windows/Mac: https://epson.com/faq/SPT_V11H741522~faq-0000884-bl685wi_695wi ; https://epson.com/faq/SPT_V11H921520~faq-0000c81-shared ; https://epson.com/faq/SPT_V11HA80020~faq-0000884-bleb760wi_770fi
22. Epson FAQ – Ubuntu/Linux: https://epson.com/faq/SPT_V11H919520~faq-000082f-bl1480fi_1485fi ; https://epson.com/faq/SPT_V11H876520~faq-000082f-blp1470ui
23. Android – Touch devices: https://source.android.com/docs/core/interaction/input/touch-devices
24. LDLC – Epson EB-760Wi: https://ldlc.com/en/product/PB00557038.html
25. aio.lv – EB-760Wi: https://aio.lv/en/product--epson-v11ha80080--10526356.md ; dateks.lv: https://dateks.lv/ru/cenas/projektori/1111677-epson-eb-760wi ; tradeinn: https://www.tradeinn.com/techinn/en/epson-eb-760wi-wxga-3lcd-projector/141540810/p
26. Bechtle – EB-1485Fi: https://bechtle.com/de-en/shop/epson-eb-1485fi-ultra-st-projector--4403052--p ; aio.lv: https://aio.lv/en/product--epson-v11h919040--2134604.md
27. Vânzători români (extrase de căutare): https://www.flax.ro/videoproiector-benq-mh856ust-white-proiector-interactiv-cu-ultra-short-throw ; https://avmall.ro/produs/videoproiector-interactiv-benq-mx822st/
28. Epson EB-760Wi – spec sheet: https://mediaserver.goepson.com/ImConvServlet/imconv/a9b0e2a357cf0a3b81caa651af1548764098cac7/original?assetDescr=EB760WiEPSON
29. BenQ MH856UST+ fișă tehnică: https://benq.eu/content/dam/newb2b/de/products/projektor/m-serie/BenQ_MH856UST+_Datenblatt.pdf ; MW855UST+: https://www.benq.com/content/dam/newb2b/id-id/brosur/MW855USTplus_SpecSheet_Final_1206.pdf ; LH856UST: https://www.benq.com/en-au/business/projector/lh856ust/specifications.html
29b. aio.lv – MH856UST+: https://aio.lv/en/product--benq-mh856ust--11449219.md ; MediaMarkt AT: https://www.mediamarkt.at/de/product/_benq-mh856ust-beamerfull-hd-96868985.html ; ProjectorCentral: https://www.projectorcentral.com/benq-mh856ust+.htm
30. ViewSonic – Projector brightness guide: https://www.viewsonic.com/library/tech/what-are-lumens-and-how-to-use-them-to-choose-a-projector/ ; Coolblue: https://www.coolblue.nl/en/advice/light-output-projector.html ; BenQ ALR: https://www.benq.eu/en-cee/knowledge-center/knowledge/light-resistant-screens.html
31. Epson Markham R&D – Interactive Projector: https://epson.com/markham-research-development-projectors ; brevet perdea de lumină: https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9784407
32. Brevet – sistem interactiv cu cameră IR: https://patents.google.com/patent/US9993733
33. ViewSonic RO – ViewBoard IFP7563-1C: https://www.viewsonic.com/ro/products/viewboard/IFP7563-1C ; LDLC iiyama: https://www.ldlc.com/en/product/PB00727477.html ; Samsung WAFX-P: https://www.samsung.com/uk/business/smart-signage/interactive-display/interactive-display-wafx-p-75-inch-lh75wafplgcxen/
34. ActiveFloor – Daycare: https://activefloor.com/daycare/
35. ActiveFloor – FAQ: https://activefloor.com/faq/
36. MEC – Prezentare beneficiari apel dotări (2024): https://edu.ro/sites/default/files/_fi%C8%99iere/Minister/2022/PNRR/Dotari/2024_06_07_Prezentare_beneficiari_apel_dotari.pdf ; Q&A 2022: https://edu.ro/sites/default/files/_fi%C8%99iere/Minister/2022/PNRR/Dotari/03_02_2022_completare_actualizare_QA_dotari_infrastructura_2.pdf
36b. EyeClick BEAM: https://www.eyeclick.com/projectors/beam-interactive-projector ; OnEvo Floor manual: https://manualshive.com/en/manual/funtronic/onevo-floor/2346641?page=15
37. Pagina apelului PNRR: https://www.edu.ro/apel_pnrr_dotare_mobilier_echipamente_digitale ; Edupedu (întârzieri): https://www.edupedu.ro/doar-20-din-proiectele-pentru-mobilarea-si-digitalizarea-scolilor-din-romania-finantate-cu-1-miliard-de-euro-din-pnrr-sunt-finalizate-la-termen/amp/
38. Ordinul 6184/2024 – standarde de echipare: https://www.edupedu.ro/wp-content/uploads/2024/09/Ordin-6184-2024-standardele-de-echipare-a-unitatilor-de-invatamant-preuniversitar-cu-echipamente-tehnologice.-Monitorul-Oficial-Partea-I-nr.-886.pdf ; OM 3677/2023: https://edu.ro/sites/default/files/_fi%C8%99iere/Legislatie/2023/OM_3677_2023.pdf
39. Waterboyz – Fun Floor EDU: https://www.waterboyz.ro/en/podea-interactiva-fun-floor-edu
40. Cercetare – arxiv „Interactive Surface Sensing Technologies”: https://arxiv.org/html/2512.05071 ; UAL Lab (lidar): https://lab.arts.ac.uk/books/projection-mapping/page/interactive-projections/revisions/3833
41. EyeClick – Best interactive projectors for classrooms: https://eyeclick.com/resources/blog/best-interactive-projectors-for-classrooms
42. Promethean – suport mobil (fișă): https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/1/26/Promethean_AP-FSM_Data_Sheet.pdf
43. Epson presă România: https://press.epson.eu/ro/tag/projector-13/
44. BenQ LW890UST: https://www.benq.eu/fr-fr/business/projector/lw890ust.html ; BenQ MH856UST+ (CZ, module opționale): https://www.benq.eu/cs-cz/business/projector/mh856ustplus.html
45. ViewSonic RO – LS831WU: https://www.viewsonic.com/ro/products/projectors/LS831WU
46. Samsung RO – Premiere 5: https://www.samsung.com/ro/projectors/the-premiere/lpf5-touch-interaction-projector-sp-lpf5dsaxxxh
47. Waterboyz – Knowla Wall: https://www.waterboyz.ro/en/knowla-wall-pentru-perete
48. RehabMart – Beam (EyeClick): https://www.rehabmart.com/product/beam-interactive-projector-pro-prose-61091.html
49. National Autism Resources – mobile interactive floor: https://nationalautismresources.com/mobile-interactive-floor-wall
50. Miercurea-Ciuc – comunicate dotări: https://miercureaciuc.ro/files/download/documents/20250304_Comunicat_Dotari.pdf ; https://miercureaciuc.ro/files/download/documents/20250414_Comunicat_Dotari.pdf
51. BZI – Iași, grădinița Dacia (SEAP): https://www.bzi.ro/primaria-iasi-cauta-firme-pentru-dotarea-gradinitei-din-dacia-licitatia-a-fost-publicata-pe-seap-5110328
52. Alba24 – Cugir, creșă și grădiniță: https://alba24.ro/dotari-pentru-cresa-si-gradinita-prichindel-din-cugir-mobilier-echipamente-it-si-aparate-de-bucatarie-valoarea-investitiei-848193.html
53. MDN – Pointer events: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events
54. MDN – Multi-touch interaction: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events/Multi-touch_interaction
55. web.dev – Touch and mouse: https://web.dev/articles/mobile-touchandmouse ; Chrome – Pointer events: https://developer.chrome.com/blog/pointer-events
56. Nielsen Norman Group – Children's UX, physical development: https://www.nngroup.com/articles/children-ux-physical-development/
57. Antropometrie preșcolari (Taiwan): https://rd.springer.com/content/pdf/10.1007/s40846-018-0436-4.pdf ; Barli et al. 2005: https://hrcak.srce.hr/file/7981
58. Nursery World – Switch on to ICT: https://www.nurseryworld.co.uk/news/article/switch-on-to-itc ; ViewSonic – înălțimea de montaj: https://support.viewsonic.com/en/support/solutions/articles/33000220531-what-is-the-recommended-height-of-installation-for-the-viewboard-interactive-flat-panels-
59. MediaPipe Pose Landmarker (Web): https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js
