# Gratuitatea pentru școli: structura (aprobată de Flavian)

Cerut de Flavian, 23 decembrie 2026. Starea: **aprobat, în lucru**. Deciziile lui Flavian (23 dec.) sunt în secțiunea „Decizii”.

## Ce primește școala

- 2 conturi de învățător, 60 de elevi, **45 de zile**, gratuit, fără card.
- Școala e identificată după **codul SIIIR**. Dacă alt învățător de la aceeași unitate se înscrie, primește și el
  o gratuitate (încă 2 învățători + 60 de elevi, 45 de zile), ca un cont separat al aceleiași unități.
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

## Decizii (Flavian, 23 decembrie 2026)

1. Durata: **45 de zile**.
2. Școală care are deja cont: **primește și ea o a doua gratuitate** (cont separat la aceeași unitate).
3. Pornire: **doar la lansare** (comutator `SCOLI_GRATUIT=da`, implicit oprit cât suntem în teste).
4. Administratorul școlii: **cel care face contul**; directorul poate fi invitat ulterior.
5. „Numărul profesorului” = numele și prenumele (plus email și telefon).
