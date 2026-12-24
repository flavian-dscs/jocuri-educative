# Model: evaluarea impactului asupra protecției datelor (DPIA) pentru folosirea platformei sKOOLplay

*Modelul îl pregătește furnizorul, pentru Școală. Evaluarea o face și o semnează Școala, ca operator (art. 35 GDPR), cu avizul responsabilului ei cu protecția datelor (DPO). Părțile despre platformă sunt completate de furnizor. Școala completează câmpurile „[___]”, verifică restul și îl adaptează la cum folosește platforma.*

**Școala:** [Denumirea unității de învățământ], cod SIIIR [___]
**Responsabilul cu protecția datelor (DPO):** [nume, email]
**Data evaluării:** [___] · **Data următoarei revizuiri:** [___] (cel puțin o dată pe an sau la orice schimbare importantă)

## 1. De ce e nevoie de evaluare

Lista ANSPDCP a operațiunilor care cer evaluarea (Decizia nr. 174/2018, lit. d) include prelucrarea pe scară largă a datelor persoanelor vulnerabile, în special a minorilor, prin înregistrarea sistematică a activității lor. Platforma înregistrează răspunsurile și progresul elevilor de 6–11 ani. Chiar dacă școala are puțini elevi, evaluarea e o măsură de prudență recomandată.

## 2. Descrierea prelucrării

| Ce | Răspuns |
| --- | --- |
| Scopul | învățarea prin joc (lecții animate, jocuri, teme), urmărirea progresului de către profesor, programele de remediere și literație și, dacă Școala le folosește, modulele de proiect (PRIMII) și de contabilitate |
| Temeiul legal | art. 6 alin. (1) lit. e) GDPR (sarcina de interes public a Școlii, din Legea învățământului preuniversitar nr. 198/2023); pentru personal, și lit. b) și c). [de confirmat de DPO] |
| Persoanele vizate | elevii claselor [CP–IV], profesorii, directorul, personalul și, la PRIMII, echipa proiectului |
| Câți elevi | aproximativ [___] elevi și [___] profesori |
| Datele | cele din Anexa 3 a contractului: numele elevului (sau inițiala), clasa, numele de utilizator, răspunsurile la jocuri și teme, punctele și diplomele; la remediere, rezultatele evaluării și planul individual (PII). Nu se introduc CNP-uri și date despre sănătate. |
| Cine are acces | profesorul clasei, directorul, utilizatorii numiți de Școală; furnizorul, doar pentru asistență și mentenanță, cu angajament de confidențialitate |
| Împuterniciții | furnizorul (DIGITALITY SMART CREATIVE SOLUTIONS S.R.L.) și împuterniciții lui secundari din Anexa 5 |
| Unde stau datele | servere din UE (Frankfurt, Germania); copia de siguranță criptată, tot în UE. Transferuri în afara UE doar pentru serviciile opționale din Anexa 5 (de exemplu Anthropic, doar dacă Școala alege serviciile PRIMII cu inteligență artificială), cu clauze contractuale standard. |
| Cât se păstrează | pe durata contractului; la final, ștergere sau păstrare 12 luni, după alegerea Școlii (Anexa 6) |

## 3. Necesitatea și proporționalitatea

- **Date puține:** elevul intră cu un nume de utilizator generat și o parolă simplă, fără email sau telefon. Profesorul poate scrie doar prenumele și inițiala.
- **Fără profilare comercială:** fără publicitate, fără analiză de comportament (Google Analytics sau altele), fără vânzarea datelor.
- **Fără chat liber pentru copii** în contul de la școală.
- **Fără decizii automate cu efecte juridice:** steluțele și calificativele din jocuri sunt orientative. Evaluarea școlară o face profesorul.
- **Modulele nefolosite nu primesc date.**

## 4. Riscurile pentru elevi și măsurile

| Riscul | Probabilitate / gravitate înainte de măsuri | Măsurile | Riscul rămas |
| --- | --- | --- | --- |
| Acces neautorizat la conturi (parole ghicite, cont lăsat deschis pe tablă) | medie / medie | parole stocate cu scrypt; sesiuni în cookie-uri sigure (httpOnly, Secure); fiecare rol vede doar ce îi trebuie; profesorul resetează parola elevului; ieșirea din cont pe tabla clasei | scăzut |
| Scurgere de date de la furnizor (atac, greșeală) | scăzută / mare | HTTPS peste tot; date criptate pe disc la găzduire; acces administrativ restrâns; jurnalul acțiunilor importante; anunț către Școală în 24 de ore (Anexa 6) | scăzut |
| Pierderea datelor (defecțiune, ștergere) | scăzută / medie | copie zilnică pe server și copie criptată zilnică în alt loc din UE; restaurare testată | scăzut |
| Transfer în afara UE | scăzută / medie | serviciile din SUA sunt opționale; doar cu acordul Școlii (Anexa 7); clauze contractuale standard | scăzut |
| Folosirea datelor în alt scop (publicitate, antrenarea modelelor AI) | scăzută / mare | interzisă prin contract (Anexa 2); fără furnizori de publicitate; furnizorul AI nu antrenează pe datele trimise prin API | scăzut |
| Etichetarea elevilor (de exemplu, „slab” în remediere) | medie / medie | rezultatele de remediere le văd doar profesorul și directorul; elevul și părintele nu văd clasamente; datele se șterg la final | scăzut |
| Neînțelegerea prelucrării de către părinți | medie / scăzută | pagina de informare pentru părinți (documentul 13), dată la începutul anului | scăzut |

## 5. Drepturile persoanelor vizate

Părinții pot cere accesul la datele copilului, rectificarea sau ștergerea lor, prin Școală. Furnizorul ajută Școala în cel mult 5 zile lucrătoare (Anexa 6, litera B). Exportul datelor unui elev se face din platformă.

## 6. Concluzie și semnături

Riscul rămas, după măsuri: **[scăzut / mediu / ridicat]**. Dacă rămâne ridicat, Școala consultă ANSPDCP înainte de prelucrare (art. 36 GDPR).

| Avizul DPO | Aprobat de director |
| --- | --- |
| [nume, data, semnătura] | [nume, data, semnătura] |
