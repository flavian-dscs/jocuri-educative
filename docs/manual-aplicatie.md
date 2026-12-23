# 📘 Manualul aplicației (ghidul profesorului)

Cerut de Flavian pe 23 decembrie 2026, **prioritate foarte mare**: „Este foarte important să avem un manual făcut foarte
bine, structurat foarte bine, astfel încât profesorii să-l aibă la îndemână și să caute imediat, că altfel nu vor folosi
aplicația.”

## Regula de aur: manualul se actualizează odată cu aplicația

- **Orice modul nou** intră în manual în aceeași versiune în care apare în aplicație.
- **Orice schimbare** (un buton mutat, un pas nou, un rol nou, o limită schimbată) se trece și în manual, în același commit.
- Fără asta, manualul nu mai are nicio relevanță. Un test automat (`test/manual.test.js`, de făcut odată cu modulul)
  verifică:
  - că fiecare pagină din meniu are cel puțin un articol;
  - că articolele nu trimit spre pagini care nu mai există.
- La fiecare publicare pe live, lista „Ce e nou” din manual primește versiunea și schimbările.

## Unde stă

- **În meniu, în zona de jos**, lângă „Sunete pornite”, „Invită un coleg”, „Adeverință de portofoliu” și „Contul meu”:
  📘 **Manualul aplicației**.
- **Pe fiecare pagină**, un buton mic „❔ Cum fac?” deschide direct articolele acelei pagini (de exemplu, pe Pontaj,
  articolul despre pontaj).
- **În chatul cu Kooli** (asistentul pentru adulți): „cum fac…?” primește răspunsul din manual.

## Cum arată un articol

1. **Titlul ca întrebare**, cum ar căuta profesorul: „Cum adaug elevii în clasă?”, „Cum pornesc un joc pe tablă?”.
2. **Un clip scurt (20–60 s)**, înregistrat ca lecțiile animate: ecranul aplicației, mâna/cursorul care arată unde se
   apasă („apăsați aici”, „apoi aici”), cu vocea lui Kooli. Clipurile se fac automat din aplicație (Playwright pe școala
   demo), deci se pot reface la fiecare schimbare de ecran.
3. **Pașii scriși**, numerotați, cu capturi mici (1, 2, 3…).
4. **„Arată-mi în aplicație”**: deschide pagina și luminează butonul de apăsat (tur ghidat, ca turul lui Kooli la prima intrare).
5. **Întrebări frecvente** și „Dacă nu merge…”.
6. **Pentru cine e**: director, învățător/diriginte, profesor, secretariat, contabilitate, personal de proiect, părinte.
   Fiecare vede întâi articolele pentru rolul lui.

## Căutarea

- Câmp de căutare mare, sus, cu rezultate pe măsură ce se scrie.
- Caută și fără diacritice, și după sinonime („catalog” → „note”, „copii” → „elevi”, „parola” → „resetare”).
- Când nu găsește nimic: „Întrebați-l pe Kooli” (chatul) și „Scrieți-ne”. Căutările fără rezultat se notează (fără date
  personale), ca să știm ce articole lipsesc. Ele apar în „Întrebări din chat”, pentru echipă.

## Kooli în chat: răspunde și te duce acolo

- Kooli folosește articolele manualului ca sursă (aceleași texte, deci răspunsul e mereu la zi).
- La „vreau să fac X”, Kooli dă:
  - pașii;
  - clipul;
  - butonul **„Arată-mi”**, care deschide pagina și luminează pasul următor.
  Asistă pas cu pas: „Am apăsat” → următorul pas.
- Fără cheie de AI, merge căutarea clasică în manual (cum fac deja răspunsurile clasice ale lui Kooli).

## Structura (cuprinsul)

1. **Primii pași**
   - Intrarea în cont și parola temporară
   - Meniul, pe scurt
   - Sunetele, ecranul mare (tabla), telefonul
   - Turul cu Kooli
2. **Școala (directorul)**
   - Panoul școlii
   - Licența și limitele: elevi, locuri de profesor
     - directorul care nu predă e gratuit;
     - personalul nu ocupă locuri.
   - Profesori și personal: adăugare, roluri, resetarea parolei, scoaterea din școală
   - Clasele: crearea, învățătorul/dirigintele, profesorii la clasă
   - Elevii: adăugare, import, coduri de intrare, mutarea între clase
   - Calendarul școlii și vacanțele
   - Rapoarte: folosirea platformei, Raportul ÎR, Jurnalul
3. **Clasa mea (învățător/diriginte)**
   - Clasele mele, elevii, codurile
   - Lecțiile animate: alegerea, nivelurile, pe tablă
   - Jocurile la clasă: echipe, pornire, rezultate
   - Întrebările: banca, întrebările mele, împărtășirea
   - Steluțele clasei, planul zilei, provocarea zilnică
   - Tema pentru acasă și legătura cu părinții
   - Testele de unitate, calificativele, diplomele
   - Învățarea remedială (ÎR) și literația
   - Ședința cu părinții, fișa elevului, adeverința de portofoliu
4. **PRIMII (proiectul)**
   - Echipa de proiect și rolurile
   - Activitățile și evidența pe elev
   - Documentele proiectului
   - Raportarea
5. **Biroul școlii (secretariat, contabilitate, personal de proiect)**: vezi articolele de mai jos
6. **Pontajul**: vezi articolele de mai jos
7. **Familia (aplicația de acasă)**
   - Contul de părinte
   - Legarea copilului
   - Timpul de joc
   - Premium
8. **Invită un coleg** și perioada gratuită a școlii
9. **Contul meu**: date, parolă, notificări
10. **Ce e nou** (pe versiuni)

## Articole scrise deja (le punem în aplicație când facem modulul)

### Ce pot face conturile de secretariat, contabilitate și personal de proiect? (v127)
- Contul se face de director din **Profesori și personal → „+ Secretariat, contabilitate, proiect”**. Personalul de proiect
  (de exemplu, expertul angajat în PRIMII) îl poate face și coordonatorul de proiect.
- Nu există limită: se pot face oricâte conturi de acest fel și nu ocupă locuri de profesor din licență.
- Ce văd:
  - **🗂️ Biroul școlii**: licența, numărul de elevi, clase și profesori, cele mai active clase, personalul cu datele de contact;
  - **⏱️ Pontaj**;
  - **📁 Documentele proiectului**.
- Ce nu văd: clasele, elevii (nici numele lor), jocurile, lecțiile, întrebările, temele, invitațiile.
- Secretariatul vede emailul și telefonul colegilor; contabilitatea și personalul de proiect, doar numele.

### Cum îmi trec orele în pontaj? (v127)
1. Meniu → **⏱️ Pontaj**.
2. Alegeți ziua, numărul de ore (din sfert în sfert de oră, de ex. 2,5) și scrieți activitatea.
3. **„+ Adaugă orele”**.
- Se pot completa ultimele două luni, nu zilele viitoare, cel mult 16 ore pe zi.
- Un rând greșit se șterge cu 🗑️ (doar rândurile proprii).
- Cu ‹ › schimbați luna.

### Cine vede pontajul tuturor și cum îl descarc? (v127)
- Îl văd: directorul, secretariatul, contabilitatea și, în PRIMII, coordonatorul și responsabilul financiar.
- Pe pagina Pontaj apare „Pontajul tuturor”, cu totalul de ore și zile pe persoană.
- Apăsați pe nume pentru detalii.
- **„⬇️ Export pentru Excel”** descarcă luna (persoana, rolul, ziua, orele, activitatea).

### Directorul ocupă un loc de profesor în licență? (v127)
- Nu, dacă doar conduce școala.
- Da, dacă predă: e învățătorul/dirigintele unei clase sau e trecut ca profesor la o clasă.
- Pagina „Profesori și personal” arată câte locuri de profesor sunt ocupate din câte permite licența.

### Unde găsesc prezentarea publică a platformei? (v127)
- Pagina **Despre sKOOLplay** (`/despre`), cu linkul jos pe pagina de intrare.
- Se poate trimite colegilor sau directorului: spune ce face platforma pentru învățători, școli, PRIMII și familii.
- Se poate deschide fără cont.
- Motoarele de căutare găsesc paginile publice prin `robots.txt` și `sitemap.xml`. Aplicația din spatele contului nu se
  indexează.

### Cum trec orele plătite cu ora? (v127)
1. Meniu → **🕐 Plata cu ora**.
2. Alegeți ziua, numărul de ore, clasa, disciplina și motivul. La suplinire, scrieți și numele colegului absent.
3. **„+ Adaugă orele”**.
4. La final de lună: **„📤 Trimite luna spre aprobare”**.
- După trimitere nu mai puteți schimba orele; pentru o corectură, scrieți secretariatului.
- **„🖨️ Fișa individuală”** se tipărește și se semnează.

### Cum aprob plata cu ora și cum descarc statul? (v127, director, secretariat, contabilitate)
- Pe pagina **Plata cu ora**, **Centralizatorul școlii** arată fiecare persoană, cu orele pe motive, totalul și starea.
- Directorul apasă **„✔ Aprobă”**, iar luna se blochează. Tot directorul o poate redeschide cu **„Redeschide”**.
- Directorul și secretariatul pot trece ore pentru oricine. Aleg persoana din „Treceți orele pentru”.
- **„+ Cadru didactic asociat”** adaugă o persoană fără cont în platformă (nu ocupă loc în licență).
- **„⬇️ Statul pentru salarizare”** descarcă un fișier pentru Excel/EduSAL, doar cu lunile aprobate. **„⬇️ Toate orele”**
  descarcă tot.
- Sumele nu se calculează aici: tariful și plata se fac în EduSAL.

### Cum urmăresc o cheltuială de la propunere la plată (ALOP + CFP)? (v128; director, contabilitate, secretariat)
1. Meniu → **🧾 ALOP și CFP** → **„+ Propunere de angajare”**: obiectul, beneficiarul, sursa de finanțare, articolul
   bugetar și suma.
2. **Persoana cu CFP** apasă **„✅ Viza CFP”** sau **„⛔ Refuză viza”**, cu motivul. După un refuz, propunerea se
   corectează și se trimite din nou.
3. **Directorul** apasă **„✔ Aprobă”**: angajamentul e aprobat.
4. **Contabilitatea** apasă **„🧾 Lichidează”**: documentul justificativ (de ex. factura) și suma de plată, care nu poate
   depăși angajamentul.
5. **„📤 Ordonanțează”**: ordonanțarea merge la viza CFP, apoi la aprobarea directorului.
6. **„💸 Plata”**: se trece ordinul de plată. Plata propriu-zisă se face tot prin Trezorerie.
- **„De făcut de dumneavoastră”** arată doar ce așteaptă după dumneavoastră.
- **„⚠️ Stau de mai mult de 5 zile”** arată dosarele blocate și la cine.
- **Execuția pe articole bugetare** arată, pe fiecare articol, cât s-a angajat, ordonanțat, plătit și cât a rămas de plătit.
- **📒 Registrul vizelor CFP** numerotează vizele și refuzurile pe an și se descarcă pentru Excel.
- **„🖨️ Fișa dosarului”** se tipărește, cu pașii și locurile pentru semnături.
- Directorul alege persoana cu CFP din **„⚙️ Persoana cu CFP”**. Până o alege, viza o poate da oricine din contabilitate.
- Profesorii și personalul de proiect nu au acces.

## Ordinea de lucru propusă

1. Pagina „📘 Manualul aplicației”:
   - cuprins pe roluri;
   - căutare (fără diacritice, cu sinonime);
   - articolele scrise (text + pași);
   - butonul „❔ Cum fac?” pe pagini.
2. Kooli în chat folosește manualul ca sursă: răspunsuri + „Arată-mi” (tur ghidat pe pagina potrivită).
3. Clipurile:
   - scenarii Playwright pe școala demo, care înregistrează ecranul și mișcarea cursorului;
   - vocea lui Kooli (ElevenLabs, după creditele disponibile).
   Se refac automat când se schimbă pagina.
4. Testul care ține manualul la zi + „Ce e nou” la fiecare publicare.

## Ce e nou

### v127 (publicată pe 23 decembrie 2026)
- **Conturi pentru secretariat, contabilitate și personal de proiect**:
  - nelimitate și fără locuri de profesor în licență;
  - au doar Biroul școlii, Pontajul, Plata cu ora (în afară de personalul de proiect) și Documentele.
- **Directorul e gratuit** în licență dacă nu predă la o clasă.
- **⏱️ Pontaj**: orele lucrate pe zile; conducerea, secretariatul și contabilitatea văd tot și descarcă pentru Excel.
- **🕐 Plata cu ora**: orele trecute de cadrul didactic, aprobarea directorului, fișa individuală, statul pentru EduSAL,
  cadrele didactice asociate.
- **Pagina publică „Despre sKOOLplay”** și paginile pentru motoarele de căutare (robots.txt, sitemap.xml).
- În școala demo: conturile secretariat@scoala-demo.ro și contabil@scoala-demo.ro.

### v126
- Numărul versiunii jos, în dreapta, și lângă „Dezvoltat de Digitality”. Când apare o versiune nouă, eticheta devine
  portocalie: o atingeți și aplicația se actualizează.
- Lista școlilor primare și gimnaziale (cu CIF), plus „Nu vă găsiți școala?”: școlile noi sau particulare se adaugă cu
  numele și CIF-ul.
