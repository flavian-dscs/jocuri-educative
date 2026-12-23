# Gratuitatea pentru școli: structura (aprobată de Flavian)

Cerut de Flavian, 23 decembrie 2026. Starea: **aprobat, în lucru**. Deciziile lui Flavian (23 dec.) sunt în secțiunea „Decizii”.

## Ce primește școala

- **45 de zile**, gratuit, fără card. Cel care face contul își cheamă un coleg cu un link; colegul îl poate chema
  pe următorul și tot așa, **până la 6 învățători pe școală** (actualizat de Flavian, 23 dec.). Fiecare învățător
  aduce 30 de locuri pentru elevi (o clasă): 2 învățători → 60 de elevi, 6 → 180.
- Școala e identificată după **codul SIIIR**. Dacă alt învățător de la aceeași unitate se înscrie separat, primește
  un cont gratuit separat, dar cei 6 învățători se socotesc pe tot codul SIIIR, în toate conturile gratuite ale școlii.
  Al 7-lea învățător nu mai intră: primește mesajul că îl contactăm cu o ofertă, iar echipa primește un email.
- Echipa primește un email la fiecare școală nouă și la fiecare învățător nou („de sunat” de la 3 învățători).
  În „Școli înscrise gratuit” apar întâi școlile de sunat, cu butonul „Am sunat” și o notiță.
- La final, școala trece pe „expirat”: datele rămân, elevii și învățătorii nu se șterg; jocurile și lecțiile
  se opresc până la o licență (cod de activare sau contract). Licențele de acum (`server/licente.js`) rămân neschimbate.

## Pașii învățătorului care creează contul (pagina nouă „Încercați gratuit”)

1. **Județul** (listă: 41 de județe + București).
2. **Localitatea** (orașul sau comuna; doar cele cu școli în județul ales).
3. **Școala**, din lista oficială: unitățile cu personalitate juridică (PJ) și **școlile arondate** (AR), cu
   numele PJ-ului lângă cele arondate. Se poate căuta după nume. Dacă școala lipsește: „Nu găsesc școala”
   (scrie numele, iar contul intră la verificare la noi).
4. **Datele lui**: nume și prenume, email, telefon, rolul (învățător / director / alt cadru didactic),
   parola, acordul cu termenii.
5. Confirmarea emailului (link pe email), ca să știm că putem lua legătura.
6. Gata: școala e creată, cu licența gratuită; învățătorul e administratorul școlii în aplicație.
   Vede imediat: „Invitați al doilea învățător” (link de invitație, ca la invitațiile de acum) și
   „Adăugați clasa” (cei 60 de elevi, în una sau mai multe clase).

## Lista școlilor

- Sursa: rețeaua școlară publică (SIIIR), publicată pe data.gov.ro, cu PJ și arondate, județ, localitate, cod SIIIR.
- Se aduce o dată, se curăță (doar școlile cu ciclul primar: CP–IV) și se pune în aplicație ca fișier
  (`data/scoli.json`, câteva MB) sau în baza de date. Se actualizează o dată pe an (septembrie).
- Căutarea merge pe server (`/api/scoli?judet=…&localitate=…&q=…`), ca telefonul să nu descarce toată lista.

## Datele de contact, pentru noi

- În administrare (superadmin): lista școlilor în perioada gratuită, cu învățătorul, emailul, telefonul,
  data înscrierii, câte zile mai are, câți elevi și învățători folosesc, export Excel.
- Email către noi (contact@…) la fiecare școală nouă.

## Mementourile

- Ca la Premium: **cu 3, 2 și 1 zile înainte** de final (în aplicație și pe email), către administratorul școlii
  și către al doilea învățător. Plus mementourile de acum ale licențelor (30 și 7 zile), unde se aplică.

## Siguranță

- Limită de înscrieri pe rețea și pe email (ca la familii); un email = un singur cont de învățător.
- Al doilea învățător intră doar cu linkul de invitație (expiră în 7 zile, o singură folosire).

## Lista școlilor și „Nu vă găsiți școala?”

- Lista: fișierul lui Flavian (SIIIR, anul școlar 2025–2026), 7.249 de școli primare și gimnaziale (3.694 PJ, 3.555 arondate,
  167 private), cu CIF-ul unității coordonatoare. Importată în `server/date/scoli.json.gz`.
- Cine nu își găsește școala apasă „Adaug școala mea” și scrie numele, localitatea, **CIF-ul** (obligatoriu) și dacă e
  particulară. Contul pornește imediat; echipa primește emailul „⚠️ De adăugat în listă” (cu CIF-ul și, dacă există,
  școlile din listă cu același CIF).
- Echipa: „Școli înscrise gratuit” → „➕ Adaugă în listă” (cu codul SIIIR, dacă îl aflăm). Școala apare apoi la căutare
  pentru colegi; cu un cod SIIIR al unei școli deja din listă, contul se leagă de ea.

## Decizii (Flavian, 23 decembrie 2026)

1. Durata: **45 de zile**.
2. Școală care are deja cont: **primește și ea o a doua gratuitate** (cont separat la aceeași unitate).
3. Pornire: **doar la lansare** (implicit oprit cât suntem în teste). Pentru teste se poate porni și opri din platformă,
   „Școli înscrise gratuit” → „Pornește înscrierea” (`SCOLI_GRATUIT=da/nu` pe Render are întâietate).
5. Licența plătită (din „Licențe”, ca până acum) încheie perioada gratuită: limitele de 6 învățători și invitațiile
   colegilor nu se mai aplică, rămân cele din licență.
4. Administratorul școlii: **cel care face contul**; directorul poate fi invitat ulterior.
5. „Numărul profesorului” = numele și prenumele (plus email și telefon).
