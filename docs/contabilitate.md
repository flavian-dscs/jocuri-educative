# 🧾 Modulul Contabilitate

Cerut de Flavian pe 23 decembrie 2026. Îl construim secțiune cu secțiune.

| Sistem | Rol |
|---|---|
| EduSAL | Calculul salariilor, sporurilor, contribuțiilor și întocmirea statelor de plată |
| CAB | Gestionarea angajamentelor bugetare aferente cheltuielilor, inclusiv celor salariale |
| Forexebug | Execuție și raportare financiar-bugetară |
| ALOP | Angajarea, lichidarea, ordonanțarea și plata cheltuielilor |
| OPME | Ordine de plată multiple electronice către Trezorerie |
| PCO | Evidența activităților remunerate în regim de plată cu ora |
| CFP | Control financiar preventiv |

## Principiul

- Sistemele statului (EduSAL, Forexebug cu CAB, Trezoreria pentru OPME) rămân obligatorii și nu le înlocuim.
- Platforma face restul:
  - pregătește datele;
  - ține evidența și fluxul documentelor;
  - verifică înainte de depunere;
  - exportă.
- Depunerea se face tot în sistemele oficiale, cu semnătura școlii.
- **Nu calculăm salarii** în paralel cu EduSAL, ca să nu existe două surse de adevăr. Pregătim datele de intrare și verificăm
  statele primite.
- Fișierele de import pentru CAB, Forexebug și OPME urmează **exact formatul oficial**. Le facem după documentația oficială
  și le verificăm cu un fișier real înainte să le folosească o școală.
- Mostrele (statul PCO, formularele ALOP, registrul CFP) le facem noi, cu **date inventate**:
  - după modelele din lege;
  - pentru registrul CFP, după modelul uzual.

## Decizii

- **Fiecare școală cu personalitate juridică are contabilul ei** (Flavian, 23 dec.). Contul de contabilitate e legat de o
  singură școală, cu structurile arondate incluse. Nu facem varianta „un contabil pentru mai multe școli”.
- Conturile de contabilitate și secretariat:
  - sunt nelimitate și nu ocupă locuri de profesor;
  - nu au acces la clase, elevi, jocuri sau lecții (v127).

## Ordinea

1. **PCO**: făcut în v127, detalii mai jos.
2. **ALOP + CFP**: făcut în v128 (nepublicat), detalii mai jos. Fluxul angajare → viză CFP → lichidare → ordonanțare → viză CFP → plată, documentele legate
   între ele, registrul vizelor CFP, alerte pentru ce stă blocat.
3. **CAB**: făcut în v128 (nepublicat), detalii mai jos. Bugetul pe articole, disponibilul, codurile angajamentelor din CAB pe dosarele ALOP, lista operațiunilor de făcut în CAB.
4. **OPME**: făcut în v128 (nepublicat), detalii mai jos. Loturi de plăți din ordonanțările aprobate, verificate înainte de Forexebug.
5. **Forexebug**: calendarul raportărilor, execuția pe articole și reconcilierea cu ce s-a raportat.
6. **EduSAL**: făcut în v128 (nepublicat), detalii mai jos. Datele de intrare și verificarea statelor primite.

## Platforme din piață (trimise de Flavian, de analizat)

### Platforme școlare (catalog, condică, management)

| Platformă | Funcționalități identificate | Integrare CAB |
|---|---|---|
| EduPlatform | Plata cu ora, importul fluturașilor din EduSAL, concedii, transparență salarială | Neconfirmată |
| INSPECT III | Pontaje automate, fișe individuale pentru plata cu ora, învoiri, concedii | Neconfirmată |
| Catalog Școlar | Generarea automată a pontajelor și fișelor pentru plata cu ora | Neconfirmată |
| Kinderpedia | Condică electronică, evidența prezenței și exporturi pentru salarizare | Neconfirmată |
| Adservio | Condică electronică și rapoarte de prezență | Neconfirmată |
| 24edu | Condică electronică și centralizarea activității profesorilor | Neconfirmată |
| Școala365 | Pontaje și componentă de contabilitate prezentată comercial | Neconfirmată |
| VIVA Catalog / SCIM | Documentație financiar-contabilă, proceduri CAB, gestionarea plăților burselor | Neconfirmată |
| EDUS | Management organizațional, SCIM, CEAC | Neconfirmată |

### Software de contabilitate bugetară

| Platformă | Funcționalități relevante |
|---|---|
| FiXbuget | Sincronizare CAB și Forexebug, validarea și transmiterea formularelor, monitorizarea recipiselor |
| Sobis AP | Import date CAB, gestionare ALOP, import cheltuieli de personal și generare automată a ordinelor de plată salariale |
| AMT Soft | Preluarea datelor CAB, generarea ordinelor de plată cu indicatorii angajamentelor și exporturi Forexebug |
| Integrisoft – Avansis | Contabilitate salarială, execuție bugetară și reconciliere Forexebug |
| Softeh Plus | Automatizarea ALOP și preluarea codurilor de angajament din Forexebug |
| SNI Manager | Contabilitate, execuție bugetară, ALOP și exporturi Forexebug |

## Analiza celor șase firme (din paginile lor publice, citite pe 23 decembrie 2026)

Ne inspirăm doar din ce prezintă public. Nu copiem texte, ecrane sau formate.

| Firma | Ce face | Cum se livrează | Preț public | Școli? |
|---|---|---|---|---|
| **FiXbuget** (GAM Soft Conta) | Doar partea din jurul Forexebug: descarcă automat documentele (SNM, CAB, e-Factura, extrase), **prevalidează formularele înainte de trimitere**, generează PDF-ul, semnează și trimite, urmărește recipisele și rectificativele, **calendar cu termene**, cont de execuție zilnic, balanța în mai multe forme | Program Windows, cu certificatul digital al instituției; datele rămân pe calculator | **1.200 lei/an** pentru instituțiile mici (școlile sunt trecute explicit aici), 2.400 sau 4.200 lei/an pentru cele mari; 60 de zile gratuit | Da, ca exemplu de client mic |
| **Sobis AP** (APLxPERT) | ERP pentru primării: buget și execuție, **documente ALOP „conform OMFP 1140/2025”**, angajamente în conturile 8066/8067, **import din CAB**, facturi, casă și bancă, stocuri, mijloace fixe, toate formularele Forexebug, **import salarii cu generarea automată a OP-urilor de salarii** | Platformă integrată, pe module | Nepublicat (cerere de prezentare) | Nu |
| **AMT Soft** (AMT Cont) | Contabilitate bugetară; **evidență CFP** (propuneri, angajamente, ordonanțări); preia date din CAB și **blochează operațiunile care nu se potrivesc cu CAB**; **OP-uri cu codul și indicatorul de angajament din CAB**; fișiere XML pentru PDF-urile Forexebug; lista operațiunilor de făcut în CAB | Program instalat | Nepublicat | Nu |
| **Integrisoft** (Avansis.Financiar-Contabil) | ERP cu peste 280 de implementări: bugete, ALOP „conform OMFP 1792/2002 actualizat”, **viză CFP (aprobat / refuzat / nevizat) și registru CFP pe fiecare controlor** (opțiune premium), OPME, import CAB, stocuri, mijloace fixe, e-Factura, Forexebug, contabilitate salarii, varianta pentru mai multe instituții | ERP, pe module de bază și premium | Nepublicat | Nu (primării, instituții centrale) |
| **Softeh Plus** (PAA ALOP) | Pagina nu a răspuns (problemă la site, nu la rețeaua noastră). Din lista lui Flavian: automatizarea ALOP și preluarea codurilor de angajament din Forexebug | – | – | – |
| **SNI Manager** (SNI) | Contabilitate, execuție bugetară, ALOP cu angajamente, ordonanțări și OP generate automat, **registru CFP generat automat**, export Forexebug, **legătura cu SNI Salarii (note și export ALOP)**, lecții video în manual | Program în rețea, instalat de ei, cu instruire | Nepublicat | Separat au **SNI eSchool**, doar pentru grădinițe: prezență și contribuțiile părinților, fără contabilitate bugetară |

### Ce reiese
- **Niciuna nu e făcută pentru școli.** Toate sunt fie ERP-uri pentru primării și instituții mari, instalate și cu
  implementare, fie unelte doar pentru Forexebug. Școlile apar doar ca „client mic” la FiXbuget.
- **Niciuna nu pleacă de la ce se întâmplă în școală**: orele plătite cu ora, pontajul, condica, aprobarea directorului.
  Toate încep de la documentul contabil. Asta e diferența noastră: datele vin de la profesori și secretariat, iar
  directorul aprobă de pe telefon.
- **Ce au toate**: legătura ALOP ↔ CAB prin **codul de angajament**, exporturi Forexebug și OP-uri generate din
  ordonanțări.
- **Prețul de referință** pentru o școală: FiXbuget cere 1.200 lei/an doar pentru partea de Forexebug.

### Ce schimbăm sau adăugăm la noi
1. **Baza legală a formularelor ALOP trebuie confirmată.** Sobis scrie „OMFP 1140/2025”, Integrisoft scrie „OMFP
   1792/2002 actualizat”. Ghidul public FiXbuget vorbește despre „document de fundamentare + ordonanțare de plată”.
   Dacă OMFP 1140/2025 e în vigoare, primul pas al dosarului se va numi „document de fundamentare” în loc de
   „propunere de angajare”, iar formularele le facem după el. Nu am putut deschide legislatie.just.ro (pagina cere o
   verificare de browser), așa că întrebăm contabilul și verificăm actul înainte de formulare.
2. **Codul de angajament CAB pe dosar.** Fiecare dosar ALOP primește câmpurile „cod angajament” și „indicator
   angajament”, care trec apoi pe ordinul de plată (cum face AMT). Din februarie 2026 (Ordinul MF 183/2026), mai multe
   angajamente de aceeași natură pot avea un cod unic pe toată durata lor.
3. **Disponibilul pe articol.** Bugetul aprobat pe articole, cu avertisment înainte de a angaja peste disponibil (au
   Sobis și Integrisoft). Intră la CAB.
4. **Viza CFP cu trei stări:** vizat, refuzat și „nevizat” (ce așteaptă încă viza), plus registrul pe fiecare persoană
   cu CFP (Integrisoft).
5. **OPME = formularul F1129 din Forexebug**, nu un fișier pentru bancă. AMT generează XML pentru PDF-urile
   inteligente Forexebug. Formatul îl luăm doar din documentația oficială (anexa 9 la OMFP 517/2016) și îl verificăm cu
   un fișier real.
6. **Calendarul Forexebug** (secțiunea Forexebug). Regulile sunt publice:
   - F1118 (plăți restante) până pe 5/6 ale lunii următoare;
   - F1115 și F1102 până pe 20 (pe 30 la închiderea anului);
   - F1144 trimestrial, după ce sunt validate F1115, F1102, F1122 și F1123.
   Facem un calendar cu ce s-a depus și ce mai e de depus, fără să depunem noi nimic.
7. **Stările angajamentului în CAB** (pentru secțiunea CAB): inițial → în definitivare → în derulare; apoi recepții
   și plăți. Avertisment pentru „plăți eronate mai vechi de 30 de zile”, care blochează angajamentele noi.
8. **Salariile** (pentru EduSAL): toți leagă salariile de ALOP și de OP-uri. La noi, din statul EduSAL importat facem
   automat dosarul ALOP pentru salarii și lista plăților.

## PCO: plata cu ora (v127)

- Cine trece orele:
  - **cadrul didactic**, pentru el;
  - **secretariatul și directorul**, pentru oricine, inclusiv **cadrele didactice asociate** fără cont în platformă.
    Acestea nu ocupă locuri în licență.
- Un rând de ore cuprinde:
  - ziua, numărul de ore (1–10 pe zi), clasa și disciplina;
  - motivul: post vacant, suplinirea unui coleg (cu numele colegului), cadru didactic asociat sau alte activități;
  - observații.
- Fluxul lunii, pe persoană:
  1. **deschisă**: se trec orele;
  2. **trimisă**: cadrul didactic confirmă. De aici doar secretariatul și directorul mai corectează;
  3. **aprobată**: o aprobă directorul și luna se blochează. Tot directorul o poate redeschide.
- **Centralizatorul școlii** îl văd directorul, secretariatul și contabilitatea. Arată orele pe motive, totalul, starea și
  ce așteaptă aprobarea.
- **Fișa individuală**: de tipărit, cu semnăturile cadrului didactic și a directorului.
- **Statul pentru salarizare (CSV, pentru EduSAL)**:
  - doar lunile aprobate, sau toate;
  - o linie pe persoană, cu orele pe motive și totalul;
  - apoi detaliul pe zile.
- **Sumele nu le calculăm**: tariful și plata se fac în EduSAL.
- În școala demo: secretariat@scoala-demo.ro și contabil@scoala-demo.ro (parola demo1234), cu date inventate. Luna
  trecută e aprobată, în luna aceasta sunt luni în lucru și trimise, iar printre persoane e un cadru didactic asociat.
- Nu are acces: personalul de proiect.

De întrebat contabilul (pentru PCO):
- Ce coloane are statul pe care îl încarcă acum în EduSAL?
- Ore de 50 de minute sau de 60?
- Tariful diferă pe funcție sau pe grad didactic?
- Orele de suplinire se plătesc separat de cele pe post vacant?

## ALOP + CFP (v128)

- **Un dosar = o cheltuială**, numerotat pe an (de ex. 2026/0008). Conține:
  obiectul, beneficiarul (cu CUI și IBAN opționale), sursa de finanțare (buget local, buget de stat, venituri proprii,
  fonduri externe), articolul bugetar și suma.
- Fluxul și cine face fiecare pas:
  1. **propunerea de angajare**: contabilitatea, secretariatul sau directorul;
  2. **viza CFP** pe angajament: persoana desemnată de director (implicit, oricine din contabilitate);
  3. **aprobarea angajamentului**: directorul (ordonatorul de credite);
  4. **lichidarea**: contabilitatea, cu documentul justificativ și suma, fără să depășească angajamentul;
  5. **ordonanțarea**: contabilitatea → viza CFP → aprobarea directorului;
  6. **plata**: contabilitatea trece ordinul de plată.
- **Refuzul de viză** se trece în registru, cu motivul. O propunere refuzată se corectează și se trimite din nou, iar o
  ordonanțare refuzată se întoarce la lichidare.
- Directorul poate **anula** un dosar care nu e plătit, cu motivul.
- **Registrul vizelor CFP** e numerotat pe an, cu vizele și refuzurile, și se exportă CSV. Coloanele de acum: nr., data,
  documentul, dosarul, obiectul, beneficiarul, articolul, suma, viză/refuz, motivul, persoana CFP.
- **Alerte**:
  - „De făcut de dumneavoastră”, pe rol; directorul vede doar aprobările, iar pașii contabilității îi vede doar dacă
    școala nu are cont de contabilitate;
  - „Stau de mai mult de 5 zile”.
- **Execuția pe articole**: angajat / ordonanțat / plătit / rămas de plătit. E punctul de plecare pentru CAB.
- **Fișa dosarului** se tipărește cu pașii și cu semnăturile compartimentului de specialitate, CFP și ordonatorului de
  credite. Formularele oficiale (propunerea de angajare, angajamentul bugetar, ordonanțarea de plată, după OMFP
  1792/2002) le facem după ce le confirmăm cu contabilul, după modelele lui.
- În școala demo: 10 dosare inventate, cu furnizori fictivi, în toate stările. Unul are un refuz de viză corectat, iar
  altul stă de 5 zile la director. Trei sunt pe proiectul PRIMII (două plătite, în luni diferite, una printr-un lot OPME).
- **Proiectul** (de ex. PRIMII): fiecare dosar se poate lega de un proiect, la propunere sau cu „🎯 Proiectul” din fișa
  dosarului (coloana `proiect` pe `alop_dosare`). Schimbarea rămâne în pașii dosarului.

De întrebat contabilul (pentru ALOP și CFP), în afară de ce e în planul discuției:
- Numerotarea documentelor e pe an, pe tip de document sau pe articol?
- Viza CFP se dă și pe propunere, și pe angajament, sau doar pe unul dintre ele?
- Ce câmpuri trebuie neapărat pe registrul CFP la ei?

## Bugetul și CAB (v128)

- **Bugetul pe articole**: creditele aprobate pe an, pe sursa de finanțare și pe articol. Le introduc directorul sau
  contabilitatea; secretariatul doar le vede. Fiecare modificare (bugetul aprobat, rectificare, virare) rămâne în istoric,
  cu suma dinainte, suma nouă, motivul și cine a făcut-o. Creditele nu pot coborî sub ce s-a angajat.
- **Disponibilul** = credite − angajat − în curs de angajare. „Angajat” înseamnă dosarele aprobate de director; după
  lichidare contează suma lichidată (diferența se eliberează). „În curs” înseamnă propunerile și angajamentele vizate,
  încă neaprobate.
- **Verificarea**: o propunere peste disponibil primește avertisment (nu e oprită: bugetul poate fi încă neintrodus).
  Viza CFP pe angajament e oprită dacă suma depășește creditele minus ce e deja angajat. La articolele fără buget
  introdus nu se verifică nimic, doar se spune.
- **Codul din CAB**: pe fiecare dosar, codul și indicatorul angajamentului primite din CAB (Forexebug), data
  înregistrării și data recepției. Se trec din pagina CAB sau din fișa dosarului ALOP și apar în pașii dosarului.
  La plată, aplicația amintește codul și indicatorul de scris pe OP; dacă lipsesc, avertizează (nu oprește plata).
- **De făcut în CAB**: angajamente aprobate fără cod, facturi cu recepția neînregistrată, plăți fără cod.
- **Descărcarea** (CSV) e un tabel de lucru, **nu** un fișier de import în CAB: formatul de import nu îl ghicim.
- În școala demo: buget pe cele 8 articole ale dosarelor, o rectificare, coduri inventate `DEMO-ANG-…`; un angajament
  fără cod și o factură cu recepția neînregistrată, ca să se vadă lista.
- Nu urmărim: stările interne ale angajamentului în CAB și „plățile eronate mai vechi de 30 de zile” (le vede doar CAB).

De întrebat contabilul (pentru CAB):
- Bugetul îl țineți pe an sau și pe trimestre? Ne trebuie și creditele trimestriale?
- Codul angajamentului îl primiți înainte de viza CFP sau după aprobarea directorului?
- Folosiți codul unic pentru angajamentele de aceeași natură (utilități, salarii)?
- Ce scrieți la „indicatorul angajamentului” pe OP?

## Plăți (OPME) (v128)

- OPME rămâne formularul din Forexebug: platforma **nu** face fișierul oficial și nu trimite nimic la Trezorerie.
- **Conturile școlii la Trezorerie**, câte unul pe sursă de finanțare (IBAN verificat; avertisment dacă nu e cont TREZ).
- **De plătit**: ordonanțările aprobate (starea „Ordonanțat, de plătit”), fiecare cu verificarea ei:
  - opresc lotul: IBAN lipsă sau greșit (cifrele de control, ISO 13616), CUI greșit (cifra de control), contul școlii
    netrecut pentru sursa respectivă, suma lipsă;
  - doar avertizează: fără CUI, fără codul angajamentului din CAB.
  IBAN-ul și CUI-ul beneficiarului se pot completa aici (și se verifică și la propunerea de angajare).
- **Lotul**: plăți de pe aceeași sursă (un cont plătitor), cel mult 200, cu data plății; explicația plății e
  „c/v” + documentul justificativ. Stările: pregătit → trimis în Forexebug (cu numărul OPME/recipisei) → plătit.
  La „plătit”, fiecare dosar trece la „Plătit” în ALOP, cu OP-ul „OPME <număr> din <data>, poziția <n>”.
  Cât e într-un lot activ, dosarul nu se plătește și nu se anulează separat. Lotul se poate anula (cu motiv).
- **Borderoul** lotului (de tipărit, cu semnături) și CSV-ul sunt tabele de lucru, nu OPME.
- În școala demo: conturi de Trezorerie și IBAN-uri inventate (cu „DEMO” în cod, cifre de control corecte); la
  materialele de curățenie lipsește IBAN-ul, ca să se vadă verificarea.

De întrebat contabilul (pentru OPME):
- Câte plăți puneți de obicei într-un OPME? Le grupați pe surse sau și pe articole?
- Ce scrieți la explicația plății (lungimea maximă, formula)?
- Ne puteți arăta un OPME cu date de test, ca să verificăm dacă merită un export în formatul lui?

## Forexebug: calendarul raportărilor și reconcilierea (v128)

- Raportările se întocmesc, se semnează și se depun tot în Forexebug. Platforma ține evidența și arată ce urmează.
- **Formularele** le trece contabilul: codul, denumirea, cât de des (lunar, trimestrial, anual) și ziua termenului din
  luna de după perioadă (la anual, luna și ziua din anul următor). Butonul „Adaugă lista obișnuită” pune F1118 (ziua 5),
  F1115 și F1102 (ziua 20), F1144 trimestrial (ziua 25), din notițele noastre, **marcate „de verificat”**: nu le-am
  confirmat pe actul normativ. Corectarea unui formular scoate marcajul.
- Termenul care pică într-o zi nelucrătoare (weekend sau sărbătoare legală din Codul muncii, cu Paștele și Rusaliile
  ortodoxe calculate) trece pe următoarea zi lucrătoare.
- **Stările** pe perioadă: depus, validat, respins (cu motiv), cu numărul / recipisa și data. Alerte: întârziate și
  termenele din următoarele 5 zile; un formular respins rămâne în alertă până e depus din nou.
- **Reconcilierea**: plățile din ALOP (luna = data pasului „Plătit”), pe lună, sursă și articol, lângă sumele raportate
  ca plătite în Forexebug (introduse de contabil din contul de execuție); diferențele sunt evidențiate.
- CSV-ul e tabel de lucru. În demo: lista obișnuită, depuneri validate pe lunile trecute, o întârziere, o respingere
  și o diferență de 20 lei la apă.

De întrebat contabilul (pentru Forexebug):
- Ce formulare depuneți lunar, trimestrial și anual, și cu ce termene exacte?
- Ce raport din Forexebug folosiți pentru plățile pe articole (contul de execuție)? Îl puteți exporta în Excel?
- Ați vrea și importul acelui raport în platformă, în loc să treceți sumele de mână?

## Salarii (EduSAL) (v128)

- Salariile **nu** le calculăm: se calculează în EduSAL. Platforma pregătește datele de intrare și verifică statul primit.
- **Persoanele**: directorul, profesorii, secretariatul, contabilitatea și cadrele didactice asociate (cele din Plata cu
  ora). Personalul de proiect nu intră (e plătit din proiect).
- **Variabilele lunii**: concediu de odihnă, concediu medical (codul indemnizației și certificatul, în detalii), concediu
  fără plată, absențe nemotivate (cu interval și zile lucrătoare), modificare de spor, schimbare de încadrare (funcție,
  grad, tranșă, normă), altă modificare (cu detalii și documentul). Orele plătite cu ora intră automat, doar după
  aprobarea directorului.
- **Fluxul lunii**: în lucru (secretariatul, directorul) → trimisă contabilității (doar contabilitatea și directorul mai
  corectează) → preluată în EduSAL (blocată). Contabilitatea sau directorul o pot redeschide.
- **Statul primit**: contabilitatea lipește din Excel un tabel de lucru cu coloanele noastre: Nume; Brut; Net; Ore PCO;
  Zile CO; Zile CM. Verificări:
  - nepotriviri (opresc dosarul, dacă nu se confirmă): ore PCO diferite de cele aprobate, zile CO/CM diferite de
    variabile, net peste brut, persoană cu ore PCO aprobate care lipsește din stat;
  - de văzut: nume negăsit în personal, persoană lipsă din stat, brut schimbat cu peste 15% față de luna trecută fără
    o variabilă care să explice.
- **Dosarul ALOP pentru salarii**: propunerea de angajare cu suma trecută de contabil (implicit articolul 10.01.01
  Salarii de bază), legat de lună; după el, statul nu se mai schimbă.
- În demo: luna trecută are statul cu o zi de CM în minus și un salt de brut neexplicat; luna aceasta, variabile în lucru.

De întrebat contabilul (pentru EduSAL):
- Ce coloane are statul sau centralizatorul pe care îl exportați din EduSAL? Ce sumă trece în ALOP (brut + CAM?)
- Pe ce articole împărțiți salariile (10.01.01, 10.01.05 sporuri, 10.03.07 CAM)? Un dosar sau mai multe pe lună?
- Ce variabile vă trimite acum secretariatul și în ce formă?

## 📊 Rapoarte pentru contabilitate (v128)

- Pagina **📊 Rapoarte** (meniul Biroului școlii; la director, în meniul școlii). Doar din datele platformei: nu calculăm
  salarii și nu facem sume noi. Pe fiecare raport: „Raport intern de lucru; nu înlocuiește raportările oficiale
  (Forexebug, EduSAL).” Nu ghicim formatele oficiale.
- **Perioada**: o lună sau un interval „de la – până la” (cel mult 24 de luni).
- **Pe luni** (directorul, secretariatul, contabilitatea, ca în ALOP):
  - ALOP pe faze, pe luni: propuneri, angajamente aprobate, lichidări, ordonanțări aprobate, plăți (număr și sumă).
    Dosarul intră în luna pasului; anulatele nu se numără. La propunere și aprobare contează suma angajată, apoi suma
    lichidată;
  - pe surse și articole bugetare: angajat, ordonanțat, plătit, indicatorul din CAB, angajamentele fără cod CAB;
  - loturile OPME cu data plății în perioadă; orele PCO pe persoane și luni, cu starea lunii; pontajul pe persoane;
  - EduSAL pe luni: starea, variabilele (zile CO, CM, CFP, absențe, alte modificări), orele PCO aprobate și totalurile
    statului primit (brut, net), așa cum le-a lipit contabilul.
- **Pe proiect** (PRIMII): cheltuielile legate de proiect (toate, de la început: în curs, angajat, ordonanțat, plătit,
  rămas; pe articole; pe luni în perioadă), pontajul personalului de proiect (echipa PRIMII și conturile de personal de
  proiect, toate orele lor din pontaj), documentele proiectului pe categorii. Fiecare parte o vede cine o vede și pe
  pagina ei: cheltuielile, ca în ALOP; pontajul, ca în ⏱️ Pontaj (și coordonatorul, responsabilul financiar PRIMII);
  documentele, ca în 📁 Documente.
- **Export**: CSV pentru Excel (`;`, BOM UTF-8, sumele cu virgulă, ca celelalte exporturi) și „🖨️ Tipărește” (pagina
  fără meniu și butoane).
- În școala demo: lunile trecute au plăți, un lot OPME plătit, ore PCO aprobate, variabile EduSAL și stat; PRIMII are
  echipa (directorul coordonator, contabilul responsabil financiar, secretara la administrativ), pontaj și 3 documente
  de probă.

De întrebat contabilul (pentru rapoarte):
- Ce rapoarte lunare vă cer acum directorul sau ISJ, în afară de Forexebug și EduSAL? Pe ce coloane?
- La proiect: raportați cheltuielile după data plății sau după data facturii (lichidării)?
- Pontajul personalului de proiect trebuie separat pe activități (ore pe proiect / alte ore)?
