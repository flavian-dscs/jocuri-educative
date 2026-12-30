# 🌐 Limbile aplicației (traducerea interfeței)

Decizia lui Flavian (30.12.2026): în prima fază platforma trebuie să fie în **română, engleză, franceză și maghiară**
(maghiara e foarte importantă: școlile și grădinițele cu predare în limba maghiară). Mai târziu: spaniolă, italiană, germană.
Deocamdată fără voce în alte limbi (nu cheltuim credite pe limbi până nu deschidem piața).

## Ce se traduce în faza 1 și ce nu

| Se traduce (interfața) | Rămâne în română (conținutul, faza 2) |
|---|---|
| meniurile, butoanele, titlurile paginilor, etichetele, mesajele scurte (toast, confirmări), mesajele de eroare ale serverului, `<title>`, `placeholder`, `title`, `aria-label`, `alt` | lecțiile animate, întrebările jocurilor, poveștile, cărțile, benzile desenate, fișele, programul anului (sezon), ideile de activități, replicile și vocea lui Kooli, manualul aplicației, emailurile, răspunsurile asistentului (AI) |
| datele (lunile) și numerele formatate cu `ui.js` rămân deocamdată ca acum | numele oamenilor, ale claselor și grupelor, tot ce scriu oamenii (anunțuri, mesaje) |

Regula: **textul scris de noi în cod pentru a conduce omul prin aplicație** = interfață. **Ce învață copilul și ce scrie un om** = conținut.
Lista exactă a fișierelor de conținut (sărite de extractor) e `EXCLUSE` din `scripts/limbi-extrage.mjs`; tot ce nu e acolo e interfață.
Jocurile clasice din `public/games/` nu sunt încă în catalog (faza 2).

## Cum funcționează

1. **`public/js/limba/start.js`** (≈1,2 KB, ≈680 B comprimat) e primul script din fiecare pagină HTML (`defer`, nu oprește încărcarea).
   Citește limba din `localStorage["jocuri:limba"]` (implicit `ro`), pune `<html lang>` și `window.Limba = { cod, loc, cont }`.
   **În română se oprește aici: nu aduce nimic altceva** (nicio cerere în plus, nicio întârziere).
2. În altă limbă, ascunde pagina (`html.limba-asteapta`, cel mult 1,5 s), aduce `traducere.js` + `potrivire.mjs` + dicționarul
   `/js/limba/<cod>.json` și traduce tot documentul, apoi urmărește schimbările (`MutationObserver`): textele noi, atributele
   (`placeholder`, `title`, `aria-label`, `alt`, `value` la butoane) și `document.title`. `alert`, `confirm` și `prompt` sunt traduse și ele.
   Traducerea se face chiar în callback-ul observatorului (microtask, înainte de desenare): nu se vede nicio clipă de română.
3. **Potrivirea** (`potrivire.mjs`): mai întâi textul exact; apoi tiparele cu locuri (`{0} elevi`, `Clasa a {0}-a {1}`), căutate
   după cel mai lung cuvânt fix (index); valorile prinse se traduc și ele dacă au intrare exactă. Spațiile de la margini se păstrează;
   emoji-urile și semnele de la margini se încearcă și fără ele. Rezultatele se țin minte (cel mult 20 000).
4. **Nu se traduce**: `script`, `style`, `textarea`, `code`, `pre`, câmpurile editabile (`contenteditable`) și tot ce e sub
   `data-fara-traducere` sau `translate="no"` (numele omului din meniu, anunțurile, mesajele scrise de oameni). Pune unul dintre ele pe orice
   element cu text scris de utilizatori.
5. **Limba în cont**: `users.limba` (școala, grădinița, after-school-ul; `PUT /api/auth/limba`, întoarsă de `/api/auth/me` și
   `/api/gradinita/eu`) și `parents.limba` (familia; `PUT /api/familie/limba`, fără PIN; întoarsă de `/api/familie/eu`).
   După intrarea în cont, limba din cont are întâietate (pe orice dispozitiv; se reîncarcă o dată). Excepții: limba aleasă chiar atunci
   pe pagina de intrare și contul care n-a ales încă nimic primesc limba dispozitivului (și o salvează în cont).
   Copiii de acasă folosesc limba aleasă de părinte pe dispozitivul familiei.
6. **Selectorul** (`limba.js`, adus doar când apare pe ecran): numele limbilor în limba lor (Română, English, Français, Magyar).
   Unde e: școala — pagina de autentificare, meniul din stânga (sub sunete), **Contul meu** → „🌐 Limba aplicației”;
   familia — ecranul de intrare și zona părintelui; grădinița și after-school-ul — pagina de intrare și **Contul meu**
   (în meniul portalului nu, ca să nu crească pornirea portalului peste 150 KB).
7. **Offline**: dicționarele sunt fișiere statice; service worker-ul le ține în cache ca pe orice alt fișier (rețea întâi, apoi cache).

## Catalogul și dicționarele

- `node scripts/limbi-extrage.mjs` citește codul (`public/js`, paginile HTML, mesajele de eroare din `server/`) și scrie
  `public/js/limba/catalog.json`: fiecare text românesc de interfață și fișierele în care apare. Tiparele au locuri `{0}`, `{1}`
  (din `${...}` și din `cate(n, 'unu', 'multe')`). La after-school se adaugă și variantele cu cuvintele after-school-ului (`centru/cuvinte.js`).
  `--check` doar numără.
- `public/js/limba/<cod>.json`: `{ "text românesc": "traducere" }`, o pereche pe rând, în ordinea catalogului. O traducere goală
  înseamnă „netradus încă” (rămâne româna). Cheile care încep cu `_` sunt ignorate.
- `node scripts/limbi-acoperire.mjs` arată cât e tradus, pe limbă și pe loturi.

## Cum traducem (loturi pentru mai mulți traducători)

```
node scripts/limbi-extrage.mjs                                   # catalogul la zi
node scripts/limbi-acoperire.mjs hu --lot D2 > lot-hu-D2.json    # textele netraduse ale lotului, de completat
# ... traducătorul completează valorile goale ...
node scripts/limbi-acoperire.mjs hu --pune lot-hu-D2.json        # verifică ({n}, emoji, chei) și pune în hu.json
node --test test/limbi.test.js
```

Loturile (`LOTURI` din `scripts/limbi-acoperire.mjs`): A serverul · B familia · C portalul centrelor · D1–D4 paginile școlii ·
E jocurile și modulele comune · F cadrul, cei mici, paginile HTML. Fiecare lot atinge doar cheile lui, deci loturile se pot traduce în paralel.

### Indicații pentru traducători

- **Engleză**: neutră, scurtă, britanică sau americană fără amestec (alegem americană: *color, program, grade*). Pentru școală: *1st grade … 4th grade*.
- **Franceză**: adulții cu **„vous”**; copiii cu „tu”.
- **Maghiară**: adulții cu **„Ön”** (formal), copiii cu **„te”**. Termenii școlii din România cu predare în maghiară (vezi glosarul).
- Păstrează **exact** locurile `{0}`, `{1}` (pot schimba ordinea), **emoji-urile**, semnele `→ ✓ ·` și majusculele de la început.
- Nu traduce: sKOOLplay, sKOOLvers, Kooli, PRIMII, numele programelor statului (ALOP, CFP, CAB, OPME, Forexebug, EduSAL, SIIIR).
- Un text de buton rămâne scurt (≈ lungimea celui românesc). Dacă nu încape, scurtează, nu lungi.
- Textele cu sufix de gen lipit (`adăugat{1}`) nu se pot traduce bine: se lasă netraduse și se notează (le reparăm în cod).

### Glosar

| Română | English | Français | Magyar |
|---|---|---|---|
| clasa pregătitoare (CP) | preparatory class | classe préparatoire | előkészítő osztály |
| clasa I / a II-a / a IV-a | 1st / 2nd / 4th grade | 1re / 2e / 4e année | 1. / 2. / 4. osztály |
| învățător, învățătoare | teacher | enseignant(e) | tanító, tanítónő |
| profesor | teacher | professeur | tanár |
| director, directoare | principal | directeur, directrice | igazgató |
| secretariat | secretary's office | secrétariat | titkárság |
| elev, elevi | student(s) | élève(s) | diák(ok) |
| părinte, părinți | parent(s) | parent(s) | szülő(k) |
| grădiniță | kindergarten | maternelle | óvoda |
| educatoare | kindergarten teacher | éducatrice | óvodapedagógus (óvónő) |
| grupa mică / mijlocie / mare | youngest / middle / oldest group | petite / moyenne / grande section | kiscsoport / középső csoport / nagycsoport |
| after-school | after-school | périscolaire | napközi |
| lecție animată | animated lesson | leçon animée | animált lecke |
| temă (pentru acasă) | homework | devoirs | házi feladat |
| calificative (FB, B, S, I) | grades | appréciations | minősítések |
| Evaluarea Națională (EN) | National Assessment (EN) | Évaluation nationale (EN) | Országos felmérő (EN) |
| zona părintelui | parent area | espace parent | szülői felület |
| Contul meu | My account | Mon compte | Fiókom |
| Intră în cont / Ieșire | Sign in / Sign out | Se connecter / Se déconnecter | Belépés / Kilépés |
| steluțe | stars | étoiles | csillagok |

## Cum adaugi o limbă (de exemplu germana)

1. `public/js/limba/de.json` (pornește de la `{}`; se completează pe loturi, ca mai sus).
2. `LIMBI` din `public/js/limba/limba.js` (`{ cod: 'de', nume: 'Deutsch' }`) și din `server/limbi.js`.
3. Glosarul de mai sus primește o coloană.
4. `node --test test/limbi.test.js` (verifică dicționarele: locurile, emoji-urile, cheile din catalog).

## Faza 2 (de făcut)

- Manualul aplicației (articolele `public/js/manual/art-*.js`), emailurile, conținutul (lecții, povești, jocuri), vocea lui Kooli.
- Datele și lunile scrise de mână în cod (liste de luni, „azi/ieri”), formatarea cu `Intl` după limbă.
- Textele cu gen lipit (`adăugat{1}`) rescrise în cod ca propoziții întregi.
- Dicționarul complet va avea ≈ 800 KB necomprimat: atunci îl împărțim pe produse (școală / familie / centre) sau punem compresie pe server.
