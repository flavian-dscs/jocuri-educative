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
3. **CAB**: registrul angajamentelor legale și bugetare pe articole bugetare (consumat / rămas), legat de ALOP.
4. **OPME**: din ordonanțările aprobate, lista de plăți și fișierul pentru Trezorerie, cu verificări (IBAN, sume, beneficiari).
5. **Forexebug**: calendarul raportărilor, execuția pe articole și reconcilierea cu ce s-a raportat.
6. **EduSAL**: datele de intrare (pontaj, PCO, concedii, modificări de sporuri) și verificarea statelor primite.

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

Ce reiese:
- **Platformele școlare** acoperă PCO, pontajele și condica, dar niciuna nu are integrarea cu CAB confirmată.
- **Software-ul de contabilitate bugetară** acoperă CAB, ALOP și Forexebug, dar e general, nu făcut pentru școli.
- Avantajul nostru e legătura dintre ele, pe datele pe care școala le are deja în platformă:
  - de la ore (PCO, pontaj) la ALOP, CAB și ordinele de plată;
  - plus fluxul cu directorul și CFP.
- Analiza detaliată a paginilor lor publice e următorul pas. Ne inspirăm doar din ce prezintă public, fără să copiem.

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
- În școala demo: 8 dosare inventate, cu furnizori fictivi, în toate stările. Unul are un refuz de viză corectat, iar
  altul stă de 5 zile la director.

De întrebat contabilul (pentru ALOP și CFP), în afară de ce e în planul discuției:
- Numerotarea documentelor e pe an, pe tip de document sau pe articol?
- Viza CFP se dă și pe propunere, și pe angajament, sau doar pe unul dintre ele?
- Ce câmpuri trebuie neapărat pe registrul CFP la ei?
