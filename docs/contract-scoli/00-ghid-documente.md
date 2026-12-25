# Ghidul documentelor: contractul sKOOLplay cu școala

Arhiva are 15 fișiere Word:

- contractul și cele 7 anexe, care se trimit școlii (fișierele 01–08);
- formularul cu datele firmei (09), pe care îl completăm o singură dată;
- trei note interne, care **nu se trimit școlii** (10, 11 și 14);
- două modele pentru școală, pe care i le dăm odată cu contractul (12 și 13): evaluarea de impact (DPIA) și informarea pentru părinți;
- acest ghid (00), care nu se trimite nici el.

Contractul și anexele 1–7 se semnează împreună. Anexele 2–6 formează acordul de prelucrare a datelor cerut de art. 28 GDPR. Modelul trebuie citit de un jurist înainte de prima semnare.

## Ce face fiecare document

| Fișier | Ce este | Se trimite școlii? |
| --- | --- | --- |
| 00 Ghidul documentelor | ghidul pe care îl citiți acum | nu |
| 01 Contractul | contractul de licență și servicii: părțile, obiectul, prețul și plata, obligațiile, răspunderea, încetarea | da, se semnează |
| 02 Anexa 1. Pachetul ales | pachetul (O clasă, Școală mică, Școală, Școală mare), serviciile PRIMII, prețul, persoanele de contact | da, se semnează |
| 03 Anexa 2. Acordul de prelucrare a datelor | obligațiile noastre ca persoană împuternicită (art. 28 GDPR): instrucțiuni, confidențialitate, furnizori, audit, răspundere | da, se semnează |
| 04 Anexa 3. Descrierea prelucrării | ce date intră în platformă, ale cui, de ce și cât timp se păstrează | da, se semnează |
| 05 Anexa 4. Măsurile de securitate | cum protejăm datele (art. 32 GDPR) | da, se semnează |
| 06 Anexa 5. Împuterniciții secundari | furnizorii noștri (Render, Brevo, Anthropic, ElevenLabs) și garanțiile pentru transferuri | da, se semnează |
| 07 Anexa 6. Incidente, cereri, ștergere | ce facem la un incident, la cererea unui părinte și la finalul contractului | da, se semnează |
| 08 Anexa 7. Documentele PRIMII și AI | cum pregătim documentele de proiect și alegerea școlii privind inteligența artificială | da, doar dacă școala alege serviciile PRIMII |
| 09 Date de completat (firma) | datele firmei care lipsesc din contract: IBAN, reprezentant, emailuri, prețuri | nu: îl completați o dată, îl trimiteți înapoi, iar datele intră singure în contracte |
| 10 Notă internă: cum se folosește modelul | pașii de dinainte de prima semnare | nu |
| 11 Notă internă: legislația și verificările | legile pe care se sprijină contractul, ce avem de făcut și ce verifică juristul | nu (se dă juristului) |
| 12 Model DPIA pentru școală | evaluarea impactului asupra protecției datelor (art. 35 GDPR), cu partea despre platformă completată de noi | da, ca model: școala îl completează, îl avizează DPO-ul ei și îl aprobă directorul |
| 13 Informarea pentru părinți | pagina pe care școala o dă părinților (art. 13 GDPR): ce date, de ce, cine le vede, drepturile | da, ca model: școala completează datele ei și o împarte la începutul anului |
| 14 Notă internă: catalogul SEAP/SICAP | înregistrarea firmei, textele pachetelor de copiat în catalog, codurile CPV | nu |

## Ce completează firma noastră, o singură dată

Formularul 09. După ce îl primim completat, datele trec în `docs/contract-scoli/date-furnizor.json` și apar singure în fiecare contract generat. Până atunci, în documente apare „[de completat: ...]” în locul lor.

## Ce se completează pentru fiecare școală

Câmpurile acestea sunt între paranteze drepte, de exemplu „[___]” sau „[Denumirea școlii]”.

| Unde | Câmpul | Cine îl completează | Când |
| --- | --- | --- | --- |
| 01 Contractul, titlul | numărul și data contractului | școala (numărul din registrul ei) | la semnare |
| 01 Contractul, art. 1 | denumirea școlii, adresa, codul SIIIR, codul fiscal, contul de Trezorerie, numele directorului | noi, din datele trimise de școală | înainte de a trimite contractul |
| 01 Contractul, art. 5.1 | data de sfârșit și durata (de regulă, 12 luni sau până la 31 august) | noi, după discuția cu școala | înainte de a trimite contractul |
| 01 Contractul, art. 6.5 | numărul angajamentului bugetar | contabilul școlii | înainte de semnare (după viza CFP) |
| 01 Contractul, art. 18 | emailul și adresa școlii pentru notificări | noi, din datele școlii | înainte de a trimite contractul |
| 01 Contractul, semnăturile | numele directorului; viza CFP, contabilul, consilierul juridic | școala | la semnare |
| 02 Anexa 1 | pachetul ales (bifa), valoarea totală fără TVA și cu TVA | noi, după oferta acceptată | înainte de a trimite contractul |
| 02 Anexa 1 | persoana de contact a școlii și responsabilul ei cu protecția datelor (DPO) | școala | înainte de semnare |
| 07 Anexa 6, litera C | ce se întâmplă cu datele la final: ștergere după 30 de zile sau păstrare 12 luni | școala bifează | la semnare (fără bifă: 12 luni) |
| 08 Anexa 7, punctul 2 | da sau nu pentru folosirea inteligenței artificiale la documentele PRIMII | școala bifează | la semnare; se poate schimba oricând, prin email |
| 12 Model DPIA | datele școlii, numărul de elevi, temeiul legal (confirmat de DPO), concluzia, semnăturile | școala, cu DPO-ul ei | înainte de a folosi platforma cu elevii |
| 13 Informarea pentru părinți | denumirea și adresa școlii, emailul, DPO-ul, numele directorului, data | școala | la începutul anului sau la prima folosire |

## Pașii, pe scurt

1. Școala acceptă oferta. Achiziția se face, de regulă, ca achiziție directă din catalogul electronic SEAP/SICAP.
2. Completăm datele școlii, pachetul și prețul.
3. Trimitem școlii contractul și anexele în Word sau PDF.
4. Școala trece numărul de înregistrare, angajamentul bugetar și viza CFP, apoi bifează alegerile din Anexele 6 și 7.
5. Contractul se semnează: pe hârtie, în două exemplare, sau cu semnătură electronică calificată.
6. Creăm contul directorului în cel mult 5 zile lucrătoare (art. 7) și emitem factura prin RO e-Factura.
7. Odată cu contractul, școala primește modelele 12 și 13. Face evaluarea de impact înainte de a folosi platforma cu elevii, apoi dă părinților informarea.
