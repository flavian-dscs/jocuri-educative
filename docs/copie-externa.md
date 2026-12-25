# Copia de siguranță criptată, în alt loc din UE

**De ce:** copiile zilnice (`server/copii-siguranta.js`) stau acum pe același disc cu baza de date, pe Render. Dacă discul se strică sau se șterge, se pierd și copiile. De aceea trimitem în fiecare zi o copie criptată și într-un spațiu de stocare separat, tot în Uniunea Europeană. Asta cere și art. 32 GDPR (restaurarea datelor după un incident) și apare în Anexa 4 a contractului cu școala.

**Cum lucrează** (`server/copie-externa.js`):

- O dată pe zi, după copia locală, aceeași copie e comprimată, criptată (AES-256-GCM) și trimisă ca `copii/platforma-AAAA-LL-ZZ.db.enc`.
- Cheia de criptare există doar la noi (în Render și într-un loc sigur, offline). Furnizorul de stocare nu poate citi datele.
- Dacă trimiterea nu merge, se reîncearcă singură la fiecare oră.
- În Platformă → Pregătirea pentru lansare, rândul „Copie criptată în alt loc (UE)” arată dacă e pornită, când a plecat ultima copie și eventualele erori.

## Ce trebuie făcut, o singură dată

1. **Alegeți furnizorul** de stocare compatibil S3, cu datele în UE. Recomandat: o firmă din UE, ca datele să nu iasă deloc din UE (de exemplu Hetzner Object Storage, în Germania). Merge și AWS S3 în regiunea Frankfurt (`eu-central-1`) sau Cloudflare R2 cu jurisdicția UE.
2. **Creați o găleată** (bucket) privată, de exemplu `skoolplay-copii`.
   - Puneți o regulă de ciclu de viață: obiectele din `copii/` se șterg după 30 de zile.
   - Dacă furnizorul are „object lock” sau versiuni, porniți-le: o copie nu mai poate fi ștearsă din greșeală.
3. **Creați o cheie de acces doar pentru această găleată**, cu drept de scriere. Nu folosiți cheia principală a contului.
4. **Faceți cheia de criptare:** `openssl rand -base64 32`.
   - Păstrați-o și în afara Render: într-un manager de parole, plus o copie pe hârtie, în seif.
   - Fără ea, copiile nu se mai pot citi.
5. **În Render → Environment**, adăugați variabilele:

| Variabila | Ce puneți |
| --- | --- |
| `BACKUP_S3_ENDPOINT` | adresa de stocare a furnizorului, cu `https://`, fără numele găleții (de ex. `https://s3.eu-central-1.amazonaws.com`) |
| `BACKUP_S3_REGIUNE` | regiunea (de ex. `eu-central-1`; la R2: `auto`) |
| `BACKUP_S3_GALEATA` | numele găleții |
| `BACKUP_S3_CHEIE_ID` | ID-ul cheii de acces |
| `BACKUP_S3_SECRET` | secretul cheii de acces |
| `BACKUP_CHEIE` | cheia de criptare de la pasul 4 |

6. În Platformă → Pregătirea pentru lansare, apăsați „Fă o copie acum”. Rândul „Copie criptată în alt loc (UE)” trebuie să devină verde.
7. **Adăugați furnizorul ales în contract**, în Anexa 5 (împuterniciții secundari): ce face (păstrează copiile criptate), ce date primește (toate, criptate) și unde (UE). Apoi treceți-l și în Politica de confidențialitate, secțiunea 6.

## Restaurarea, la nevoie

1. Descărcați fișierul `.enc` din găleată.
2. Rulați `BACKUP_CHEIE=<cheia> node scripts/copie-decripteaza.mjs platforma-AAAA-LL-ZZ.db.enc platforma.db`.
3. Fișierul `platforma.db` e baza de date. Se pune în locul celei de pe disc, cu serverul oprit.

Încercați restaurarea o dată, de probă, după pornire. O dată pe trimestru e o regulă bună.
