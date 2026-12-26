# sKOOLplay by sKOOLvers

Platforma de jocuri educative pentru clasele 0–IV (Digitality, sub marca sKOOLvers).

Platformă de jocuri educative în limba română pentru școli, cu portal de administrare, roluri pentru profesori și gamificare pentru elevi.

## Ce conține

**Portalul platformei** (administratorii platformei)
- panou general: școli, licențe active / care expiră / expirate, profesori, elevi, sesiuni de joc pe zile
- școli: adăugare (cu director și licență din același formular), modificare, dezactivare
- licențe: plan, număr maxim de elevi și profesori, perioadă, preț, suspendare / anulare
- utilizatori: resetare parolă, dezactivare, administratori noi ai platformei
- jurnal de activitate

**Portalul școlii**
- **Director**: administrează școala (profesori, clase, elevi, statistici de utilizare, jurnal)
- **Învățător** (clasele pregătitoare–IV) și **Diriginte** (clasele V–XII): administrează clasa lor (adaugă elevi și profesori la clasă)
- **Profesor**: vede elevii claselor la care predă și pornește jocuri cu ei

**Elevii** primesc automat un cont în platformă (de forma `ana.popescu.482`), dar nu au nevoie de parolă: profesorul deschide jocul, iar elevii se joacă.

**Gamificare**
- fiecare răspuns corect: +10 XP și +2 bănuți; câștigătorul duelului: încă +25 XP și +5 bănuți; participare: +5 XP și +1 bănuț
- nivelurile cresc cu XP-ul (nivelul 2 la 100 XP, 3 la 300, 4 la 600, …)
- avatarul (fată / băiat) primește echipament nou pe măsură ce crește: Începător → Ucenic → Explorator → Cavaler → Campion → Erou → Legendă
- clasament pe clasă, profil cu istoric pentru fiecare elev

## Cum pornești platforma

Ai nevoie de [Node.js](https://nodejs.org) versiunea 22.13 sau mai nouă.

```bash
npm install
npm start
```

Deschide http://localhost:3000. La prima pornire, serverul creează contul de administrator al platformei și afișează în consolă emailul și parola temporară. Poți alege tu datele cu variabilele `ADMIN_EMAIL` și `ADMIN_PASSWORD`.

### Date demo

```bash
npm run seed:demo
```

Creează „Școala Gimnazială Demo”, cu clase, elevi și jocuri jucate. Parola pentru toate conturile demo este `demo1234`:

| Cont | Rol |
|---|---|
| `director@scoala-demo.ro` | director |
| `invatatoare@scoala-demo.ro` | învățătoare la Clasa a II-a A |
| `diriginte@scoala-demo.ro` | diriginte la Clasa a VI-a B |
| `profesor@scoala-demo.ro` | profesor la a II-a A și a VI-a B |

### Teste

```bash
npm test
```

## Publicare online (Render)

1. Intră pe https://render.com și fă-ți cont cu GitHub.
2. **New → Blueprint**, alege repository-ul `jocuri-educative` (ramura `platforma`).
3. Completează `ADMIN_EMAIL` și `ADMIN_PASSWORD`, contul tău de administrator al platformei.
4. Apasă **Deploy Blueprint**. După câteva minute primești o adresă de forma `https://jocuri-educative-xxxx.onrender.com`.

Planul gratuit e potrivit pentru teste: serverul „adoarme” după 15 minute fără vizitatori (prima deschidere durează apoi ~1 minut), iar datele se șterg la fiecare repornire. Școala demo se recreează automat. Pentru școli reale e nevoie de un plan plătit cu disc permanent.

## Setări

| Variabilă | Ce face | Implicit |
|---|---|---|
| `PORT` | portul serverului | `3000` |
| `DB_FILE` | fișierul bazei de date SQLite | `data/platforma.db` |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | primul administrator al platformei | `admin@jocuri-educative.ro` / generată |
| `COOKIE_SECURE` | pune `1` când platforma rulează pe HTTPS | — |
| `SEED_DEMO` | `1` = se creează școala demo la pornire (servere de test); `0` = serverul adevărat: școala demo se șterge dacă a rămas | — |
| `ANTHROPIC_API_KEY` | cheia Claude (Anthropic) pentru „✨ Generează cu AI”; fără ea butonul nu apare | — |
| `AI_MODEL` | modelul folosit pentru generare | `claude-opus-5-5` |
| `AI_LIMITA_ZI` / `AI_LIMITA_ZI_SCOALA` | câte generări pe zi are un profesor / o școală | `30` / `200` |

## Structura proiectului

```
server/            serverul (Node.js + Express + SQLite)
  db.js            tabelele bazei de date
  auth.js          parole, sesiuni, drepturi (platformă, director, diriginte/învățător, profesor)
  domain.js        clase, licențe, niveluri, recompense
  routes/          API: platformă, școli, clase, elevi, jocuri
public/            portalul (HTML, CSS, JavaScript fără build)
  js/avatar.js     avatarul elevilor, desenat în SVG
  games/tara-tara/ jocul „Țară, țară, vrem ostași!”
  games/shared/    banca comună de întrebări (materii.js, intrebari.js) și motorul jocurilor copilăriei (joc.js, joc.css)
  games/shared/lectii*.js  lecțiile din programă (clasele I–IV), cu exerciții pe fiecare lecție
  games/sotron/, elasticul/, ratele-si-vanatorii/, fazan/, x-si-0/  jocurile copilăriei
test/              teste automate
```

## Lecțiile din programă

Învățătorul alege, înainte de joc, **lecția (sau lecțiile) predată**, iar jocul folosește doar exercițiile din ea. Scopul este ca elevii să fixeze lecția prin joc.

- Sunt 207 lecții pentru clasele I–IV, la toate materiile din jocuri: matematică, limba română, explorarea mediului și științe, istorie, geografie, educație civică, limba engleză, dezvoltare personală, muzică și mișcare, arte vizuale și abilități practice. Lecțiile sunt grupate pe unități, după programa școlară.
- În cardul **Ce exersăm azi?** se bifează și **materiile în joc**, folosite când nu e aleasă o lecție anume.
- **🌟 Domenii extracurriculare** (aceleași lecții la clasele I–IV, întrebări adaptate pe clasă): 🚦 educație rutieră, 🚨 siguranță și prim ajutor, 💰 educație financiară, 🌍 educație ecologică, 🔐 siguranță online, 💡 cultură generală, ♟️ șah pentru începători, 🎭 tradiții și obiceiuri românești, 🏅 sport și olimpism, 🇫🇷 limba franceză, 🇩🇪 limba germană. Au 220 de lecții (55 pe clasă) și peste 300 de întrebări diferite pe clasă la fiecare domeniu. În card apar pe un rând separat și nu sunt bifate implicit. Se pot folosi și la teme și la întrebările profesorilor. Fișierele sunt `lectii-extracurricular.js` și `banca-extracurricular.js`.
- Exercițiile sunt scrise de noi, după temele din programă. Nu sunt copiate din manuale. La matematică se generează la fiecare joc altele, cu explicație.
- După fiecare răspuns apare o explicație (💡), ca elevul să înțeleagă de ce.
- **Nivelul Recapitulare** are mai puține variante, numere mai mici, mai mult timp și explicații.
- Alegerea se face pe pagina de pornire a jocului, în cardul **📚 Ce exersăm azi?**, și se păstrează pentru clasa respectivă.
- O lecție nouă se adaugă în fișierul materiei din `public/games/shared/lectii-*.js`. Formatul este descris la începutul fișierului `lectii.js`.

## Banca mare de întrebări

Ca elevii să nu întâlnească mereu aceleași întrebări, `public/games/shared/banca*.js` conțin tabele de date
(cuvinte despărțite în silabe, sinonime, animale, plante, județe, domnitori, instrumente, meserii…) din care se
formează automat întrebări noi. Fiecare materie are **cel puțin 300 de întrebări diferite la fiecare clasă**
(matematica și limba română — câteva mii); testul `npm test` verifică asta.

| Fișier | Materii |
| --- | --- |
| `banca-romana.js` | limba română (silabe, litere, sinonime, antonime, plural, părți de vorbire, ortograme, punctuație…) |
| `banca-engleza.js` | limba engleză (vocabular cu imagini, numere, socoteli, culori, zile și luni) |
| `banca-stiinte.js` | științe / explorarea mediului (animale, plante, corpul, materiale, anotimpuri, apa, planete) |
| `banca-societate.js` | istorie, geografie, educație civică |
| `banca-arte.js` | muzică, arte vizuale, dezvoltare personală |

Generatoarele sunt legate de lecțiile din programă (`lectii`): când învățătorul alege o lecție, exercițiile ei
se amestecă cu întrebările din bancă potrivite lecției.

**Memoria anti-repetare:** fiecare calculator ține minte ultimele ~1500 de întrebări puse (în `localStorage`,
cheia `jocuri:vazute`) și le evită și de la un joc la altul, până se epuizează întrebările noi.

### Exerciții „Unește coloana A cu coloana B”

Pe lângă întrebările cu variante, jocurile amestecă și exerciții de potrivire (cam 1 din 6–8 întrebări):
în stânga sunt termenii, în dreapta definițiile amestecate. Elevul apasă definiția potrivită pentru
termenul evidențiat (sau tasta ei: 1–4 pentru stânga, 7–0 pentru dreapta); perechile legate se colorează la fel.
Răspunsul e corect dacă toate perechile au fost legate fără greșeală. Aceste exerciții primesc de două ori
mai mult timp, iar la recapitulare au doar 3 perechi.

- `banca-potrivire.js`: termen – definiție la toate materiile (termenii operațiilor, figuri geometrice, unități
  de măsură, calcule, cifre romane, părți de vorbire, termeni literari, punctuație, părțile plantei, organe,
  stările apei, cuvinte din istorie, geografie, civică, muzică, arte);
- la sfârșitul fișierelor `banca-*.js`: potriviri din tabelele existente (sinonime, antonime, singular–plural,
  engleză–română, animal–pui, an–eveniment, personalitate–faptă, județ–reședință, țară–capitală, meserii…).
- Profesorii pot scrie propriile exerciții (tipul „Unește coloana A cu coloana B”): câte o pereche pe rând,
  `termen = definiție`, sau la import: `Cerința | termen = definiție | termen = definiție | …`.

Jocurile care nu pot afișa două coloane (Țară, țară, vrem ostași!; Statuile; Ghicește cuvântul; Șarpele) primesc aceeași
întrebare în forma simplă, cu variante: „Ce se potrivește cu …?”.

## Întrebările profesorilor

Din meniul **❓ Întrebări**, orice profesor își poate adăuga propriile întrebări și exerciții. Ele apar în toate jocurile.

- Tipuri: variante (A/B/C/D), adevărat/fals, răspuns cu număr, ordonarea cuvintelor într-o propoziție, cuvânt din silabe.
- O întrebare poate fi legată de o lecție. Atunci apare când se joacă acea lecție.
- Fiecare întrebare poate avea o explicație și un nivel, normal sau recapitulare.
- **Importă mai multe deodată**: câte o întrebare pe rând, de forma `întrebare | răspuns corect | greșit | greșit`.
- La pornirea jocului se alege cum intră întrebările profesorilor: amestecate, doar ele sau deloc.
- Fiecare profesor își modifică doar întrebările lui. Directorul le poate modifica pe toate.

### ✨ Întrebări generate cu AI

Butonul **✨ Generează cu AI** (apare doar dacă serverul are `ANTHROPIC_API_KEY`) scrie 5, 10 sau 15 întrebări cu Claude:

- Profesorul alege clasa, materia, lecția (opțional), tipurile de exerciții și scrie despre ce să fie.
- Răspunsul vine ca JSON structurat și trece prin aceeași validare ca întrebările scrise de mână; cele care nu o trec sunt lăsate deoparte.
- **Nimic nu se salvează singur**: profesorul vede ciornele, le debifează sau le corectează (✏️) și apoi apasă „Salvează”.
- Limite zilnice pe profesor și pe școală (vezi Setări). Cost aproximativ: 5–10 cenți (USD) pentru 10 întrebări.
- Codul: `server/ai.js` (cererea către Claude), `POST /api/orgs/:id/questions/ai` și `POST /api/orgs/:id/questions/bulk`.

## Albumul cu abțibilduri

Fiecare elev are un album cu 6 pagini a câte 10 abțibilduri: eroi și domnitori, animalele României, Sistemul Solar, scriitori și artiști, locuri din România, inventatori și sportivi. Pe spatele fiecărui abțibild este o informație din lecții.

- Albumul se deschide din pagina elevului (**📒 Albumul cu abțibilduri**).
- Un plic costă 20 de bănuți și are 4 abțibilduri. Unele sunt rare ★ sau legendare 👑.
- 3 dubluri se pot schimba pe un abțibild care lipsește.
- O pagină completă aduce o singură dată +100 XP.
- Catalogul și regulile sunt în `server/stickers.js`.

## Jocuri

- **Țară, țară, vrem ostași!**: duel pe echipe pe ecranul împărțit, pentru clasele I–IV, la toate materiile: matematică, limba română, științe (explorarea mediului), limba engleză, istorie și geografie (a IV-a), educație civică (III–IV), dezvoltare personală (I–II), muzică și arte vizuale. În setări apar doar materiile clasei alese. Profesorul alege și câte întrebări are un duel, câte runde la rând joacă fiecare elev înainte să fie schimbat și după câte runde se anunță echipa câștigătoare. Jocul se poate deschide și separat, fără platformă, din `public/games/tara-tara/index.html`.

- **Jocurile copilăriei**, adaptate la lecții. Folosesc aceleași materii și aceleași întrebări:
  - **Șotron** 🪨: doi elevi, pe ecranul împărțit, sar din căsuță în căsuță la fiecare răspuns corect. Primul care ajunge în CER câștigă.
  - **Elasticul** 🤸: elasticul urcă de la glezne la gât. Sunt necesare 2 răspunsuri corecte la rând pe fiecare înălțime, iar timpul de gândire scade.
  - **Rațele și vânătorii** 🦆: mingea zboară spre rață cât timp elevul se gândește. Un răspuns corect o face să sară, iar fiecare rață are 3 vieți.
  - **Fazan** 🦚: elevii răspund pe rând. Cine greșește primește o literă din F-A-Z-A-N. Are și runde de fazan adevărat cu cuvinte.
  - **X și 0** ❌: elevul alege o căsuță și o câștigă doar dacă răspunde corect.
  - **Nu te supăra, frate!** 🎲: dai cu zarul doar după un răspuns corect. Fiecare jucător are 2 pioni, iar pionul celuilalt poate fi trimis înapoi la start.
  - **Șarpele** 🐍: ca pe telefoanele de altădată, fiecare elev își conduce șarpele spre fructul cu răspunsul corect.
  - **Vapoare** 🚢: bătălie navală pe coordonate (A–F, 1–6). Elevul trage doar dacă răspunde corect.
  - **Ghicește cuvântul** 🔤 (fost „Spânzurătoarea”; desenul e un om de zăpadă): ghicești cuvântul literă cu literă. Indiciul este o întrebare din lecții.
  - **Țări, orașe, ape, munți** 🗺️: elevii aleg răspunsul care începe cu litera dată, la fiecare categorie. Cine termină primul strigă STOP!
  - **Statuile** 🗿: joc de mișcare pentru toată clasa. Toți elevii prezenți primesc XP și bănuți pentru participare.

- **Jocurile noi** (același motor, aceleași întrebări):
  - **Quiz Arena** 🏟️: aceeași întrebare pentru amândoi, în același timp. Primul răspuns corect ia 100 de puncte plus un bonus de viteză, al doilea 50. Sunt 10 runde.
  - **Matematica Aventurilor** 🗺️: drumul spre comoară, doar cu exerciții de matematică. Pe un 🌀 portal, un răspuns corect te mută doi pași. Pe o 🕳️ capcană, o greșeală te trage un pas înapoi.
  - **Academia Cuvintelor** 🔤: la limba română, fiecare răspuns corect dezvăluie o literă din cuvântul ascuns. Primul care descoperă 3 cuvinte câștigă.
  - **Escape Classroom** 🚪: toată clasa deschide împreună 3 lacăte cu coduri de 3 cifre, contra cronometru. Un răspuns greșit costă 15 secunde.
  - **Edu Olympics** 🏅: trei probe, sprint, săritura în înălțime (timpul scade) și aruncarea suliței (viteza = distanța). Câștigătorul fiecărei probe primește medalia de aur.
  - **Atelierul de Logică** 🤖: probleme de logică proprii (șiruri, modele, intrusul, balanța, numărul ascuns). Fiecare răspuns corect adaugă o piesă la robot.

  Un joc poate fi limitat la anumite materii cu `materii: ['matematica']` în `Joc.porneste`. Alegerea profesorului pentru celelalte jocuri nu se schimbă.

## Raportul clasei și repetarea greșelilor

- Jocurile și temele trimit fiecare răspuns cu materia, lecția și dacă a fost corect sau greșit (`server/answers.js`, tabelul `answers`).
- **📊 Raport** pe pagina clasei (`/clasa/:id/raport`) arată:
  - lecțiile cu cele mai multe greșeli, cu butonul **▶ Exersează asta**, care pornește un joc doar cu lecția aceea
  - întrebările greșite cel mai des
  - situația pe materii și pe fiecare elev (ce îi e greu, ce știe bine)
- Pagina elevului arată aceleași lucruri pentru el.
- **Întrebările greșite revin**: în același duel, după alte 3 întrebări, și în jocurile următoare (cel mult 3 pe duel, din lecțiile sau materiile alese atunci), până când elevul răspunde corect.

## Teme pentru acasă

- Pe pagina clasei, cardul **🔁 Recapitularea de azi** amintește ce lecții trebuie reluate: după o zi, după o săptămână și după o lună.
  - O lecție intră singură în calendar prima dată când e folosită cu clasa (joc, bilet, temă sau fișă). Butonul **📅 Am predat azi** pornește calendarul de azi.
  - **▶ Încălzire de 5 minute**: 5 întrebări din lecțiile de azi, printre care și cele greșite des de clasă. Învățătorul alege de fiecare dată: pe tablă (proiectat, iar la final spune el cum a mers 😀 🙂 😕) sau pe tablete (rezultatele vin de la elevi).
  - Dacă clasa a știut, lecția trece la recapitularea următoare; dacă a știut doar pe jumătate, se repetă la același interval; dacă a uitat mult, revine mâine. După cele 3 recapitulări, lecția e 🎓 învățată.
  - La fiecare lecție: **⏭ Mâine**, **✓ Sări** (clasa o știe) sau **✕** (scoate lecția din calendar).
- Pe pagina clasei, cardul **🎟️ Bilet de ieșire**: în ultimele minute ale orei, elevii răspund la 3 sau 5 întrebări din lecția de azi (aceleași pentru toți).
  - Cu tablete: cod sau QR, pe aceeași pagină ca tema. Fără tablete: întrebările se proiectează, elevii încercuiesc litera pe bilețele tipărite, iar învățătorul trece răspunsurile în platformă.
  - Învățătorul alege dacă elevul vede la final ce a greșit și dacă primește întrebarea „Cum ți s-a părut lecția?” 😀 🙂 😕.
  - Rezultatul apare pe loc: 🟢 au înțeles, 🟡 aproape, 🔴 au nevoie de ajutor (cu nume), cea mai grea întrebare și varianta greșită aleasă cel mai des.
  - De acolo: joc cu lecția, temă doar pentru elevii 🟡🔴 sau „Reia ora viitoare” (apare pe pagina clasei). Învățătorul alege după cât timp se închide biletul (10–60 de minute sau niciodată); istoricul e pe pagina clasei și în raport.
- Pe pagina clasei, cardul **📄 Fișe de lucru**: o fișă tipărită din lecțiile alese, cu 6–20 de exerciții. Se face și din raport (lângă o lecție grea) sau din bilet, doar pentru elevii 🟡🔴.
  - Învățătorul alege: exerciții cu variante, cu răspuns scris sau amestecate; aceeași fișă pentru toți sau variantele A și B (colegii de bancă primesc variante diferite); fișe cu numele elevilor; foaia de răspunsuri; secțiunea „Spune cu cuvintele tale” (o propoziție, un desen, „Cum ți s-a părut?”).
  - Fișa se vede înainte de tipărire; **🔄 Alte exerciții** o schimbă cât timp nu are rezultate.
  - Opțional, **✍️ Trec rezultatele**: ✓/✗ pe fiecare exercițiu (cu „completează cu corect”, apoi doar greșelile). Rezultatele intră în raportul clasei, fără XP.
- Pe pagina clasei, cardul **📝 Teme pentru acasă** creează o temă: lecțiile (sau o materie întreagă), 5–20 de întrebări, nivelul și termenul. Profesorul primește un cod și un link de trimis părinților.
- Elevul deschide `/tema/COD` pe orice telefon sau calculator, fără cont: își alege numele, răspunde, citește explicațiile, apoi poate repara greșelile (a doua șansă nu se notează).
- XP și bănuți se primesc doar la prima trimitere. Profesorul vede cine a făcut tema, rezultatul cel mai bun și ce s-a greșit des. Răspunsurile intră și în raportul clasei.

## Provocarea zilei (acasă)

- Pe pagina clasei, cardul **🔥 Provocarea zilei**: în fiecare zi de școală (luni–vineri), copilul primește acasă 5 întrebări (cam 5 minute).
  - Învățătorul alege cum intră copiii: **linkul comun al clasei** (`/zi/COD`, copilul își alege numele) sau **linkul personal** al fiecărui copil (`/zi/p/...`, nimeni nu poate răspunde în locul altuia). Linkurile personale se pot copia sau tipări ca bilețele cu QR și apar și pe pagina părinților.
  - Întrebările vin din **lecțiile săptămânii** alese de învățător (valabile până duminică). Dacă nu alege, se iau automat lecțiile de recapitulat și cele lucrate în ultima săptămână. Fiecare copil primește și 1–2 dintre greșelile lui nereparate.
  - **Seria 🔥** numără zilele de școală la rând; weekendul nu o strică. Recompensa (XP și bănuți) se primește o dată pe zi; la 5, 10, 20, 30, 50 și 100 de zile la rând, copilul primește un plic cu abțibilduri.
  - Învățătorul vede cine a făcut provocarea azi, seria fiecăruia și ultimele 5 zile de școală. Directorul alege, în **⚙️ Setările școlii**, dacă elevii văd seriile colegilor (implicit, da).

## Raportul săptămânal pentru părinți

- Pe pagina clasei, cardul **📬 Raportul săptămânal pentru părinți**. Raportul apare singur vinerea, de la ora 15:00, pe pagina părinților și rămâne acolo până vinerea următoare.
- Raportul fiecărui copil cuprinde:
  - 🔥 câte zile a făcut provocarea zilei;
  - 📝 temele săptămânii (făcute / de făcut);
  - 📚 lecțiile lucrate în clasă;
  - ⭐ ce îi merge bine și 🎯 ce merită exersat acasă, cu buton „Exersează”;
  - 💬 „Întrebați-l acasă”: o întrebare din lecția săptămânii;
  - mesajele învățătorului.
- Învățătorul scrie un mesaj pentru toată clasa și, dacă vrea, câte unul pentru fiecare copil. Tot el alege dacă părinții văd și media clasei (implicit, nu).
- Pentru fiecare copil, **📋 WhatsApp** copiază un mesaj gata de trimis (cu linkul paginii părinților), iar **💬 Deschide WhatsApp** îl deschide direct. Cu ◀ ▶ se văd și săptămânile trecute.

## Aplicația pentru familii (acasă)

La `/familie`, părinții își fac cont (email și parolă sau „Continuă cu Google”) și își adaugă copiii.
Copilul își alege profilul („Cine învață azi?”), iar zona părintelui e protejată cu un PIN de 4 cifre.

- **Drumul copilului**: Matematică și Limba română, lecție cu lecție, pe harta progresului. Lecția
  următoare se deschide după ce copilul o parcurge pe cea de acum (10 întrebări, cel puțin 8 corecte)
  sau dacă o știe deja (3 stele, de exemplu de la școală).
- **„Sari aici”**: un test de 8 întrebări din lecțiile de dinainte; cu cel puțin 7 corecte, sare direct la unitatea aleasă.
- **Gratuit**: 10 minute pe zi pentru fiecare copil (o lecție începută se poate termina), lecțiile în ordine.
- **Premium**: timp nelimitat; părintele deblochează lecțiile în ce ordine vrea. Până la plata online,
  administratorul platformei dă Premium din panou („Familii”, „+30 zile Premium”).
- **Legătura cu școala**: părintele lipește linkul paginii părinților primit de la învățător. Dacă copilul
  avea deja progres în aplicație, totul se mută în contul lui de la școală (răspunsuri, stele, XP, abțibilduri, diplome).

- **După fiecare lecție parcursă**, fiecare părinte primește un mesaj în aplicație (🔔 în zona părintelui):
  cum a mers și **ce pot discuta acasă**: o întrebare din lecție (cu răspunsul ascuns), plus două idei din alte
  topicuri (copilul vă explică, prin casă, afară, în bucătărie, un joc de 5 minute, poveste, întrebare de gândire)
  și ce i-a fost greu. Ideile le scrie Claude o singură dată pe lecție (tabelul `discutii`); până atunci se
  folosește un șablon din exercițiile lecției. Administratorul le poate scrie pe toate deodată din panou.
- **Emailuri** (prin Brevo): părintele alege după fiecare lecție, un singur email seara (la 19:00, implicit) sau deloc.
  Variabile: `BREVO_API_KEY`, `EMAIL_FROM` (adresa verificată în Brevo), opțional `EMAIL_NUME`.
- **Fișe**: după prima parcurgere a unei lecții, copilul primește o fișă (6 exerciții), pe tabletă sau tipărită
  (cu răspunsurile pentru părinte jos). Premium: toate. Gratuit: o fișă pe săptămână, după 5 zile de învățat la rând.
- **Aplicație pe telefon** (PWA, `/familie`): se instalează din browser (Android: butonul „Instalează aplicația”;
  iPhone: Partajează → „Adaugă pe ecranul principal”). Fără internet, drumul deja văzut rămâne pe telefon, iar
  lecțiile terminate se trimit singure când revine conexiunea.
- **Notificări pe telefon** (Web Push): părintele le pornește din zona lui; primește o notificare când copilul termină
  o lecție sau o fișă (se poate opri) și poate alege, pentru fiecare copil, un memento zilnic (15:00–20:00), trimis
  doar dacă în ziua aceea copilul n-a învățat încă. Pe iPhone merg doar cu aplicația instalată (iOS 16.4+).
  Cheile: `VAPID_PUBLIC_KEY` și `VAPID_PRIVATE_KEY`. Dacă lipsesc, serverul le creează singur și le arată
  administratorului în panou (cardul „Familii”), ca să fie copiate în Render.
- **Premium** (pe familie): 7 zile gratuite o singură dată, fără card; apoi abonament lunar sau anual prin Stripe
  (card, Apple Pay, Google Pay, în lei). Prețul de lansare: 4,99 lei/lună și 49 lei/an (prețul întreg, afișat tăiat:
  29 / 199 lei). Se schimbă din Render, în bani: `PRET_LUNA`, `PRET_AN`, `PRET_LUNA_INTREG`, `PRET_AN_INTREG`.
  Cine se abonează păstrează prețul cât timp abonamentul e activ. Variabile Stripe: `STRIPE_SECRET_KEY`,
  `STRIPE_WEBHOOK_SECRET`; webhook-ul din Stripe: `PUBLIC_URL/api/plata/webhook`, cu evenimentele
  `checkout.session.completed`, `customer.subscription.updated` și `customer.subscription.deleted`.
  Anularea și schimbarea cardului se fac din portalul Stripe (butonul „Gestionează abonamentul”).
- **Comunitate** (butonul 🏆 al copilului): prieteni doar cu acordul ambilor părinți (fiecare copil are un cod
  de prieten, ex. `ANA-4821`; colegii de clasă care folosesc aplicația apar ca sugestii), reacții gata scrise
  (👏 🔥 💪 ⭐, una pe zi către un prieten, fără mesaje libere), liga săptămânală (Bronz → Argint → Aur → Diamant;
  grupe de până la 20 de copii din aceeași clasă; primii 5 urcă, ultimii 3 coboară, luni dimineață) și provocări
  între prieteni (Premium): cine termină mai multe lecții până duminică. Copiii apar doar cu prenumele, inițiala și avatarul.
- **Chat cu prietenii** (Premium pentru cine scrie): doar prieteni aprobați, între 8:00 și 20:00. Clasele I–II: doar
  fraze gata făcute și emoji; clasele III–IV: și text scurt (200 de caractere). Filtrul oprește cuvintele urâte și
  amenințările, linkurile, numerele de telefon, emailurile, conturile și numele altor aplicații și cererile de adresă,
  parolă sau poze; mesajul oprit nu ajunge, iar părintele e anunțat. Părintele citește tot și poate opri chatul.
  „🚩 Raportează” oprește conversația până o verifică administratorul (cardul „Familii” din panou).
- **Garderoba avatarului**: copilul își îmbracă personajul (ten, păr, tricou, cap, ochelari, spate, efecte) cu obiecte
  cumpărate din bănuții câștigați la lecțiile noi (5 bănuți pe lecție). Unele obiecte se deblochează la un anumit
  nivel, altele sunt doar în Premium. Ținuta se vede peste tot: pe drum, la prieteni și în ligă. Garderoba se deschide
  atingând avatarul din bara de sus.
- **Lumea Cuburilor** (3D, în browser, cu three.js din `public/vendor/three`): fiecare copil are o insulă din cuburi
  (24 × 24, 16 înălțime). Două moduri: „🏗️ Construiește” (macheta văzută de sus: rotești cu degetul, atingi ca să pui
  sau să sapi) și „🚶 Explorează” (te plimbi pe insulă cu joystick-ul sau W A S D, sari, sapi și pui cuburi la țintă).
  Cuburile se câștigă la „⛏️ Mină”: întrebări de Mate și Română verificate pe server, 3 cuburi la fiecare răspuns
  corect, aur la 3 corecte la rând, diamant la 5 (15 răspunsuri pe zi gratuit, 80 cu Premium). Serverul verifică la
  fiecare salvare că nu ai pus mai multe cuburi decât aveai. Copilul poate vizita insulele prietenilor și le poate lăsa
  o inimioară pe zi.
- **Traseul cu obstacole** (3D, three.js): copilul, cu avatarul lui, sare din platformă în platformă peste lavă
  (goluri, punți înguste, trambuline, platforme care se mișcă sau dispar, bare care se rotesc). Trei trasee noi în
  fiecare luni (Ușor, Mediu, Greu = Premium), aceleași pentru toți. La fiecare 🚩 răspunde la o întrebare și trece doar
  cu răspunsul corect; dacă pică în lavă, revine la ultimul 🚩. Timpul se măsoară pe server; clasament cu prietenii,
  bănuți la sosire (+10 la prima sosire din săptămână pe fiecare traseu).
- **Animăluțele mele**: fiecare lecție nouă încălzește un ou (3 lecții, 2 cu Premium); din el iese un animăluț
  comun, rar sau legendar (14 specii, album de colecție). Oul se poate și cumpăra cu 30 de bănuți. Animăluțul crește
  când copilul îl „hrănește” răspunzând corect (verificat pe server) și evoluează în 3 etape. Cel ales îl însoțește pe
  insulă și pe traseu. Hrană: 10 întrebări pe zi (40 cu Premium).
- **Magazinul meu**: copilul are o cofetărie; clienții cer produse, el calculează totalul, apoi dă restul punând
  bancnote și monede românești. Prețurile și bancnotele cresc cu clasa. Câștigă lei de joc pentru produse noi, decor
  (bacșiș +5%) și magazine noi (Fructăria; Jucăriile = Premium), plus 1 bănuț la fiecare 5 clienți serviți perfect.
  15 clienți pe zi (60 cu Premium).
- **Timpul în jocuri** (Lumea Cuburilor, Traseul, Animăluțele, Magazinul) intră în limita zilnică a contului gratuit: aplicația trimite câte
  20 de secunde cât timp jocul e deschis, iar la 0 jocul se închide cu „Gata pe azi”.
- **Concursul național** (clasele I–IV, Matematică + Română, două ediții pe an): administratorul creează ediția în
  cardul „🏆 Concursul național” (datele calificării, ora semifinalei și a finalei, parteneri și premii). Părintele
  înscrie copilul din zona de părinte (oraș + acord). Calificarea: 10 întrebări pe zi, contează cele mai bune 5 zile
  (Premium: 2 încercări pe zi și antrenament); primii 10% din fiecare clasă intră în semifinală (20 de întrebări în
  20 de minute, aceleași pentru toți), primii 50 în finală (cu clasament live). În clasament apar doar prenumele,
  inițiala, clasa și orașul. Locurile 1–3 primesc premiile partenerilor (părintele trimite datele de contact),
  finaliștii o diplomă de tipărit, toți participanții o insignă. Rezultatele prea rapide și perfecte sunt marcate
  „de verificat”; administratorul poate descalifica și poate descărca lista câștigătorilor (CSV).

Intrarea cu Google se activează cu variabilele `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` și `PUBLIC_URL`
(de ex. `https://jocuri.dscs.ro`); adresa de întoarcere din Google Cloud este `PUBLIC_URL/api/familie/google/callback`.

## Harta progresului

Drumul lecțiilor din programă, ca o aventură: pe fiecare materie, unitățile în ordinea din manual,
iar în fiecare unitate lecțiile ca niște insule. Fiecare lecție are 0–3 stele (⭐ începută,
⭐⭐ cel puțin 3 răspunsuri și 60% corecte, ⭐⭐⭐ învățată: cel puțin 3 răspunsuri și 80% corecte,
aceeași regulă ca la diplome). Unitatea terminată primește steagul 🏁.

- **Copilul** își vede harta din Provocarea zilei, cu butonul „🗺️ Harta mea”; personajul lui stă
  pe lecția la care lucrează acum („Ești aici!”).
- **Părinții** văd aceeași hartă pe pagina lor.
- **Învățătorul** deschide „Harta clasei”: pe fiecare lecție, câți copii o știu și cine lucrează acum la ea.

## Diplome

Diplomele vin **singure**: când un copil învață o unitate întreagă (fiecare lecție
cu cel puțin 3 răspunsuri și 80% corecte), când face Provocarea zilei 10, 30 sau 100
de zile la rând și când completează o pagină din album. Învățătorul poate da și el
diplome, pentru orice motiv, unui copil sau toată clasa deodată.

- Sunt **10 modele** (Clasic, Curcubeu, Stele, Natură, Spațiu, Ocean, Supereroi,
  Animale, Tradițional, Iarnă); clasa are un model ales, iar fiecare diplomă îl poate schimba.
- **Tipărește pentru toată clasa** scoate câte o pagină A4 orizontală pentru fiecare copil
  (`/diploma?ids=…`). Pentru culori, în fereastra de tipărire se bifează „Grafică de fundal”.
- Părinții văd diplomele copilului pe pagina lor și le pot tipări acasă.

## Pagina părinților

- Pe pagina elevului, butonul **👪 Link pentru părinți** generează un link privat (`/parinte/...`).
- Părinții văd nivelul, temele, ce merită exersat acasă, ce știe bine copilul și ultimele jocuri.
- Butonul **🔄 Link nou** anulează linkul vechi.

## Citire cu voce tare, ecran mare, fără internet

- **🔊** la fiecare întrebare: citește întrebarea și variantele în română (variantele în engleză, cu voce englezească). Folosește vocile browserului.
- **📢** în bara jocului: citește automat fiecare întrebare. E pornit implicit la clasa I și funcționează doar în jocurile cu o singură întrebare pe ecran.
- **🔍 Ecran mare**: litere mai mari, pentru tabla interactivă văzută din fundul clasei.
- **Fără internet**: paginile și jocurile deschise o dată merg și offline (`public/sw.js`). Rezultatele duelurilor jucate fără internet se păstrează și se trimit singure când revine conexiunea (`public/js/outbox.js`).

  Un joc nou de acest fel se face cu `Joc.porneste({...})` din `public/games/shared/joc.js`. Motorul se ocupă de setări, echipe, rânduri, întrebări și trimiterea rezultatelor către platformă.

  Întrebările noi se adaugă în `public/games/shared/materii.js`: fiecare materie e o listă de rânduri `['clase', 'întrebare', 'răspuns corect', ['variante greșite']]`. `npm test` verifică automat că toate întrebările sunt valide.

## Emoji pe ecrane vechi
Pe ecranele care nu au emoji-urile noi, `public/js/emoji-rezerva.js` le înlocuiește cu imaginile din `public/img/emoji/` (Twemoji, © Twitter/X și colaboratorii, licență CC-BY 4.0, https://github.com/jdecked/twemoji).

## Lansare: conturi, emailuri și date personale

- **Pregătire lansare** (meniul administratorului platformei): verifică discul permanent, copiile de siguranță,
  emailurile, `PUBLIC_URL`, `SEED_DEMO`, `COOKIE_SECURE`; descarcă o copie a bazei de date; trimite un email de test.
- **Am uitat parola** (profesori și părinți): link pe email, valabil o oră, folosibil o singură dată
  (în baza de date se păstrează doar amprenta SHA-256). Fără Brevo configurat, profesorii cer resetarea directorului.
- **Invitații**: când adaugi un profesor, un director sau un administrator nou, primește pe email un link
  pentru alegerea parolei (7 zile). Parola temporară rămâne afișată ca rezervă.
- **Termeni și Confidențialitate**: `/termeni` și `/confidentialitate`. Datele firmei se completează o singură dată,
  în `public/legal/operator.js`. Acordul se cere la înscrierea părintelui și la prima intrare a profesorului (`acord_la`).
- **Ștergerea contului** de părinte: Zona părintelui → Contul → Șterge contul (șterge și copiii creați acasă).
- Mesajele din chat mai vechi de 12 luni se șterg automat (cu excepția celor raportate, încă neverificate).
