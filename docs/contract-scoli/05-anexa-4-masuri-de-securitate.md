# Anexa 4. Măsurile tehnice și organizatorice de securitate

Furnizorul aplică cel puțin măsurile de mai jos (art. 32 GDPR). Detaliile tehnice suplimentare sunt confidențiale și se arată Școlii la cerere, conform art. 10 din Anexa 2.

| Domeniu | Măsura |
| --- | --- |
| Transmiterea datelor | Toată comunicarea cu Platforma e criptată (HTTPS/TLS). Cookie-urile de sesiune sunt marcate Secure, HttpOnly și SameSite. |
| Stocarea | Baza de date și copiile ei stau pe discurile furnizorului de găzduire din UE (Frankfurt), criptate de acesta. |
| Parolele și codurile | Parolele, PIN-urile și linkurile de resetare se păstrează doar ca amprente (scrypt), nu în clar. Un link de resetare merge o singură dată, timp de o oră. |
| Autentificarea | Încercările greșite de autentificare sunt limitate. Sesiunile expiră automat. |
| Separarea datelor | Fiecare școală vede doar datele ei. Un profesor vede doar clasele lui, iar directorul doar școala lui. Elevii nu văd datele altor elevi. |
| Accesul echipei Furnizorului | Doar câțiva administratori, numiți, cu parolă puternică, au acces administrativ. Ei intră în datele unei școli doar ca să rezolve o cerere a ei sau un incident. Lista lor se revizuiește cel puțin o dată pe an. |
| Confidențialitatea personalului | Oricine din echipa Furnizorului are acces la date semnează un angajament de confidențialitate și e instruit despre protecția datelor. |
| Jurnalul acțiunilor | Acțiunile importante (conturi create sau șterse, roluri schimbate, exporturi) se înregistrează cu data și autorul. |
| Copiile de siguranță | O copie a bazei de date în fiecare zi. Se păstrează ultimele 14 copii, apoi se rescriu singure. În fiecare zi, o copie criptată (AES-256) pleacă și într-un spațiu de stocare separat, tot în UE, ca datele să poată fi restaurate și dacă serverul se pierde. Cheia de criptare o are doar Furnizorul. Restaurarea se încearcă cel puțin o dată pe an. |
| Protecția paginilor | Antete de securitate împotriva încărcării în alte site-uri și a interpretării greșite a fișierelor. Fișierele încărcate au limite de tip și de mărime. |
| Minimizarea | Platforma cere doar datele de care are nevoie. Nu are câmpuri pentru CNP, adresă sau sănătate. Datele elevilor nu se folosesc pentru publicitate. |
| Copiii | Nu există chat liber între copii în contul școlii. Platforma nu are reclame și nu are plăți făcute de copii. |
| Actualizările | Codul se testează automat înainte de fiecare publicare. Dependențele se actualizează când apar remedieri de securitate. |
| Incidentele | Procedura din Anexa 6: aflare, oprire, evaluare, anunțarea Școlii în cel mult 24 de ore, înregistrare. |
