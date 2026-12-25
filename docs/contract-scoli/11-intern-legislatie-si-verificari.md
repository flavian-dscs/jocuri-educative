# Notă internă: legislația și verificările

Citările de mai jos au fost verificate pe 24 decembrie 2026 doar din surse secundare: legislatie.just.ro nu răspundea (eroare 520), iar eur-lex.europa.eu nu era accesibil. **Juristul le confirmă pe textul oficial, în forma consolidată la zi.**

| Act | Unde apare în contract | Ce spune, pe scurt |
| --- | --- | --- |
| Regulamentul (UE) 2016/679 (GDPR), art. 28 | Anexele 2–6 | ce trebuie să cuprindă contractul cu persoana împuternicită (lit. a–h) și autorizarea scrisă pentru împuterniciții secundari (alin. (2), (4)) |
| GDPR, art. 32–34 | Anexa 4, Anexa 6 | securitatea; notificarea ANSPDCP în 72 de ore; împuternicitul anunță operatorul fără întârzieri nejustificate |
| GDPR, art. 44–46; Decizia (UE) 2023/1795 (DPF); Decizia (UE) 2021/914 (clauzele standard) | Anexa 5 | transferurile către SUA; DPF e valabil, recursul C-703/25 P e pe rol, deci clauzele standard rămân rezerva |
| GDPR, art. 82 | art. 13.4, Anexa 2 art. 13 | răspunderea față de persoanele vizate și împărțirea ei între părți |
| Legea nr. 190/2018, art. 4 | Anexa 3, Anexa 7 | prelucrarea CNP; art. 13–14: autoritățile publice primesc întâi avertisment, apoi amendă de 10.000–200.000 lei |
| Decizia ANSPDCP nr. 174/2018 | De verificat, mai jos | lista prelucrărilor pentru care e obligatorie evaluarea de impact (DPIA); lit. d) privește datele minorilor înregistrate sistematic, pe scară largă |
| Codul civil, art. 1203 | art. 21.1 | clauzele standard neuzuale (limitarea răspunderii, suspendarea, rezilierea, instanța, legea aplicabilă) produc efecte doar dacă sunt acceptate expres, în scris |
| Codul civil, art. 1351, 1355, 1549–1553 | art. 14, art. 13.4, art. 16.2 | forța majoră; răspunderea nu se limitează pentru intenție sau culpă gravă; rezoluțiunea prin declarație unilaterală |
| Legea nr. 72/2013, art. 6; OG nr. 13/2011 | art. 6.3–6.4 | autoritatea contractantă plătește în cel mult 30 de zile (excepțional 60, dacă e prevăzut expres); dobânda: rata BNR + 8 puncte procentuale |
| Legea nr. 98/2016, art. 7 alin. (5); HG nr. 395/2016, art. 43 | Cum se folosește modelul | achiziția directă de servicii sub 270.120 lei fără TVA; se face de regulă din catalogul electronic SEAP/SICAP |
| Legea nr. 500/2002, Legea nr. 273/2006, OG nr. 119/1999 | art. 6.5 | cheltuiala publică se angajează doar cu credite bugetare și cu viza de control financiar preventiv |
| OUG nr. 120/2021, Legea nr. 139/2022 | art. 6.2 | facturile către instituțiile publice se emit obligatoriu prin RO e-Factura |
| Legea nr. 544/2001 | art. 12.2 | contractele instituțiilor publice pot fi informații de interes public, deci confidențialitatea nu le acoperă |
| Legea nr. 8/1996 (republicată 2018), capitolul despre programele pentru calculator | art. 3.1, art. 10 | licența de utilizare a programului; drepturile rămân la autor |
| Regulamentul (UE) 2024/1689 (AI Act), art. 50 și Anexa III pct. 3 | Anexa 7 | transparența (din 2 august 2026); folosirile cu risc ridicat în educație (evaluarea și admiterea elevilor) nu se aplică ciornelor de documente |
| Regulamentul (UE) nr. 910/2014 (eIDAS) | art. 21.2 | semnătura electronică calificată are aceeași valoare ca semnătura olografă |
| OUG nr. 155/2024 (NIS2) | – | foarte probabil nu se aplică unei firme mici (sub 50 de angajați și sub 10 mil. euro cifră de afaceri); de confirmat |

## De făcut de noi, înainte de prima semnare

- [ ] **Catalogul SEAP/SICAP:** ne înregistrăm ca operator economic și publicăm pachetele în catalogul electronic, ca școlile să ne poată cumpăra prin achiziție directă. Pașii și textele pachetelor sunt în nota 14; înregistrarea o face reprezentantul firmei, cu semnătura electronică calificată.
- [ ] **Copia de siguranță în afara serverului:** platforma o face deja (o copie criptată AES-256 pe zi, trimisă într-o stocare S3 din UE; `docs/copie-externa.md`). Mai rămâne de ales furnizorul, de făcut găleata și cheile, de pus variabilele în Render și de trecut furnizorul în Anexa 5 (formularul 09).
- [x] **Evaluarea de impact (DPIA):** modelul pentru școli e documentul 12. Platforma înregistrează sistematic răspunsurile unor minori, deci multe școli vor trebui să o facă (Decizia ANSPDCP nr. 174/2018, lit. d).
- [x] **Modelul de informare pentru părinți** (art. 8 pct. 3 din contract): documentul 13.
- [ ] **Registrul nostru de prelucrări** ca persoană împuternicită (art. 30 alin. (2) GDPR) și angajamentele de confidențialitate semnate de echipă.

## De verificat de jurist

1. Toate citările din tabel, pe textul oficial consolidat.
2. Dacă pentru achiziția directă e nevoie de un contract scris sau ajunge comanda (HG nr. 395/2016), și cum se leagă acest contract de achiziția din catalogul SEAP.
3. Instanța competentă: sediul nostru (București) sau sediul școlii; școlile de stat cer adesea sediul lor.
4. Dacă plafonul de răspundere de 12 luni (art. 13.2) și compensația de 10% (art. 9.4) sunt acceptate de școli și de finanțatorii PRIMII.
5. Numerotarea articolelor despre programele pentru calculator din Legea nr. 8/1996, după republicare.
6. Forma art. 4 din AI Act după Regulamentul (UE) 2026/1744 (Omnibusul digital).
