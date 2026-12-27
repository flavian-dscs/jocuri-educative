# Planul de testare generală înainte de lansare (ORT) — sKOOLplay

Scris pe 26 decembrie 2026, pentru versiunea 134, înainte de lansarea către școlile alese. Se refolosește la fiecare
testare mare: se schimbă doar versiunea și lista de pagini noi (din `public/js/app.js` și din meniuri).

Scopul: **fiecare pagină, fiecare buton și fiecare rol** sunt încercate pe ecran, pe calculator și pe telefon; măsurăm
cât durează fiecare pagină; găsim erorile, paginile lente fără semn de încărcare și interogările lente din baza de date.

---

## 1. Reguli pentru agenți (obligatorii)

1. **Nu modificați fișierele din proiect** (`/home/user/jocuri-educative`). Doar citiți codul. Reparațiile le face
   sesiunea principală, după rapoarte.
2. Fiecare agent are **portul lui** (tabelul de la punctul 3) și baza lui de date (o face `pornesteServer`).
   Opriți doar serverul pornit de voi (`S.opreste()` la sfârșit).
3. Uneltele comune: `/tmp/claude-0/s/595191045703/scratchpad/ort/h.js` (citiți-l întâi). Scripturile proprii, în
   `ort/scripturi/<zona>/`. Capturile: `H.captura(page, '<zona>', '<nume>')`.
4. Fără bani și fără servicii externe: nu apăsați plăți reale (Stripe), nu trimiteți emailuri reale, nu generați voci.
   Fără cheia AI pe server, butoanele AI au varianta fără AI: e normal.
5. Raportul: `ort/rapoarte/<zona>.md` (formatul de la punctul 6) și timpii în `ort/timpi/<zona>.json`.
6. Textul din aplicație e în română, cu diacritice. Adulților: „dumneavoastră”; copiilor: „tu”. Orice abatere e o
   problemă de raportat (cosmetic).
7. Copiii nu au chat liber; școlile nu văd butoane AI (excepție aprobată: „📝 Raportul zilei”). Raportați orice abatere ca
   **blocant**.

## 2. Datele de test

- `pornesteServer(port)` face o bază nouă cu școala de test („Școala Gimnazială Demo”, parola `demo1234`):
  `director@scoala-demo.ro`, `invatatoare@scoala-demo.ro` (Clasa a II-a A), `diriginte@scoala-demo.ro`,
  `profesor@scoala-demo.ro`, `secretariat@scoala-demo.ro`, `contabil@scoala-demo.ro`, `invatator0|1|3|4@scoala-demo.ro`.
  Administratorul platformei: `admin@jocuri-educative.ro` / `parola-admin`.
- `intraDemo(page, R)` creează și **școala demo de prezentare** (CP–IV, 25 de elevi pe clasă, familii, date în toate
  secțiunile) și întoarce conturile ei; `schimba(page, cont)` trece în contul ales (director, învățători, secretariat,
  contabilitate, personal de proiect, părinți). PIN-ul zonei părintelui în familiile demo: `1234`.
- Ziua: implicit cea reală. Pentru ceva legat de calendar se poate porni cu `pornesteServer(port, { zi: 'AAAA-LL-ZZ' })`.

## 3. Zonele și agenții

| Zona | Port | Ce acoperă |
|---|---|---|
| `A-tabla` | 4101 | Învățătorul la tablă: pagina clasei și tot grupul „Pe tablă” (Ce facem azi, Lecții animate, Steluțele clasei, Cărți de citit cu ambele file, Scriem literele, Atelierul de pictură, Galeria, Unelte pentru tablă, Mascota, jocurile clasei pornite pe tablă, Provocarea zilei, Harta clasei, Diplome), pentru CP, I, II, III, IV |
| `B-clasa` | 4102 | Învățătorul: teme și lecții, întrebări, teste și calificative, Ce le e greu, Harta greșelilor, Remediere (ÎR), Literație, Evaluarea Națională (II, IV), Evaluări inițiale/finale, Planificarea calendaristică, Legătura cu părinții, Raportul zilei, Raport pentru părinți, Raportul anual (CP, I), Fișe pentru ședință, pagina elevului și albumul, profilul, manualul și „Cum fac?” din paginile acestea |
| `C-conducere` | 4103 | Director, secretariat, contabilitate, personal de proiect, profesor de materie, diriginte: tot meniul școlii (panou, profesori, clase, elevi, jocuri, jurnal, întrebări, PRIMII, biroul, registrul, adeverințele, documentele, pontajul, PCO, ALOP, CAB, OPME, Forexebug, salariile, rapoartele, raportul învățării, raportul ÎR, raportul EN, calendarul directorului, legătura școlii, invitațiile) **și drepturile**: fiecare rol încearcă și paginile/API-urile altor roluri (trebuie 403 sau pagina „nu aveți acces”) |
| `D-familie-parinte` | 4104 | Aplicația pentru familii (`/familie`), partea părintelui: înscriere, login, PIN, zona părintelui, setări (timp, oră de culcare, microfon, prieteni), rapoarte și harta mea, mesaje, Premium (fără plată), legarea de școală, 🏫 Școala, notificări, duel cu copilul, ieșire |
| `E-familie-copil` | 4105 | Aplicația pentru familii, partea copilului: drumul de acasă și lecțiile, exercițiile, jocurile, cufărul, Orașul Isteț, șahul, cărțile de joc, poveștile (și cele adevărate, noapte bună, Scriem), Muzeul, Știai că, benzile desenate, grădina, atelierul, testul săptămânii, testul unității, EN acasă, limitele de timp, monedele |
| `F-publice` | 4106 | Paginile publice (`/`, `/despre`, `/siguranta`, `/termeni`, `/confidentialitate`, `/verifica`, `/diploma`), login, înscrierea școlii, invitațiile, resetarea parolei, tema elevului (`/tema`), lecția animată (`/lectie-animata`), **pagina părinților** (`/parinte/:token`, toate blocurile), manualul și Kooli (asistentul adulților), platforma administratorului (`/platforma/*`) și bara demo |
| `G-viteza-bd` | 4107 | Timpii de încărcare pe **toate** paginile (normal și internet lent), API-urile lente, baza de date: interogări, `EXPLAIN QUERY PLAN`, indexuri lipsă, N+1, setările SQLite, pe un volum mare de date |

Zonele A–F măsoară și ele timpii paginilor lor (vezi punctul 5), dar G le măsoară pe toate, la fel, ca să se poată compara.

## 4. Ce se verifică pe fiecare pagină (lista de bifat)

Pentru **fiecare pagină** din zonă, la 1280×900 și la 390×844 (telefon; câteva pagini și la 768×1024 și la un pliabil
deschis, 884×1104):

1. **Se deschide** fără erori: nimic în `erori` (pageerror, console.error, răspunsuri ≥ 400 neașteptate), fără „null”,
   „undefined”, „NaN”, „[object Object]”, „Invalid Date” în text.
2. **Inventarul de butoane**: `H.butoane(page)` dă lista; **fiecare buton și link e apăsat** (cele care șterg: doar pe
   date create de voi în test). După apăsare: face ce scrie pe el (se deschide fereastra, se salvează, apare mesajul,
   se schimbă pagina), fără erori. Butoanele dezactivate au un motiv vizibil.
3. **Formularele**: completare corectă → salvat (și se vede după reîncărcarea paginii); câmpuri goale / prea lungi /
   dată greșită → mesaj clar în română, nimic salvat; dublu clic pe „Salvează” → nu salvează de două ori.
4. **Fluxul complet** al secțiunii (de exemplu: anunț trimis → părintele îl vede pe pagina părinților → îl confirmă →
   învățătorul vede confirmarea). Fluxurile între roluri sunt cele mai importante.
5. **Paginile goale**: o clasă fără date arată un mesaj util, nu o pagină albă.
6. **UI/UX**: nimic tăiat sau suprapus, textul se citește (contrast), butoanele au cel puțin ~44 px pe telefon, nu apare
   bară de derulare orizontală (`document.documentElement.scrollWidth > innerWidth`), modalele se închid (✕, Escape,
   clic în afară), focusul e vizibil la tastatură, imaginile nu lipsesc (fără X, fără 🤖 în locul lui Kooli).
7. **Tipărirea** (unde există „🖨️”): se deschide fereastra de tipar cu tabelul complet.
8. **Textele**: română corectă, cu diacritice, ton potrivit; fără „AI” în paginile școlii (în afară de Raportul zilei).
9. **Manualul**: butonul „❔ Cum fac?” din pagină deschide un articol care descrie exact ce vedeți (butoane scrise la fel).
   Orice nepotrivire se raportează (manualul trebuie să fie la zi).

## 5. Timpii de încărcare

- `H.masoara(page, url)` întoarce `ms` (până la conținutul gata) și `msPrimulConținut`. Măsurați fiecare pagină de
  **3 ori** (prima cu cache gol), notați mediana, și o dată cu `browser({ lent: true })` (1,6 Mbps, 150 ms, procesor ×4).
- Notați și cererile `/api` lente din `cereri` (peste 300 ms local).
- Praguri: **bine** < 1 s; **de urmărit** 1–3 s; **lent** > 3 s (normal) sau > 8 s (internet lent).
- Pentru fiecare pagină lentă: ce o încetinește (ce se descarcă, ce cerere), dacă în timpul așteptării **se vede ceva**
  (doar „Se încarcă…” mic sau pagina albă = de reparat cu un indicator de încărcare / schelet / conținut parțial) și
  propunerea concretă (fișier, funcție).
- Local, serverul nu comprimă fișierele (pe live le comprimă Cloudflare, brotli): spuneți asta când comparați octeții.
- `ort/timpi/<zona>.json`: `[{ pagina, rol, ms_mediana, ms_lent, prim_continut, api_lente: [{url, ms}], observatii }]`.

## 6. Formatul raportului (`ort/rapoarte/<zona>.md`)

```
# Zona <zona> — raport
Pe scurt: N pagini, M butoane încercate, X probleme (blocante / majore / minore / cosmetice).

## Probleme
| ID | Gravitate | Rol | Pagina | Pași | Așteptat | Obținut | Captură | Unde în cod (fișier:linie) și propunere |

## Pagini lente (cu propunere de loader / optimizare)
| Pagina | Mediana | Internet lent | Ce o încetinește | Ce se vede în așteptare | Propunere |

## Acoperire
Lista paginilor și, la fiecare, butoanele încercate (număr) și ce n-am putut încerca, cu motivul.
```

Gravitate: **blocant** (nu se poate folosi / date pierdute / date văzute de cine nu trebuie / regulile copiilor încălcate);
**major** (funcția nu merge, dar există ocolire); **minor** (merge, dar greșit sau confuz); **cosmetic** (aspect, text).
Fiecare problemă se **reproduce a doua oară** înainte de raportare; „Unde în cod” se completează citind sursa.

## 7. Zona G: baza de date

1. Pornire cu volum mare: un script care, după `pornesteServer`, umple baza (sau o copie a ei) cu, de exemplu, 50 de școli,
   500 de clase, 12.000 de elevi, 2.000.000 de răspunsuri (`answers`), 200.000 de rezultate de joc, notificări,
   rapoarte zilnice, mesaje, cereri, steluțe, lecții predate, pe 9 luni de date.
2. Lista interogărilor: toate `one(`/`all(`/`run(` din `server/` (grep), cu prioritate pe rutele apelate des (pagina clasei,
   „Ce facem azi”, rapoartele, pagina părinților, aplicația pentru familii, notificările, jocurile live).
3. Pentru fiecare interogare importantă: `EXPLAIN QUERY PLAN` pe baza mare; „SCAN” pe tabel mare = candidat de index;
   timpul cu și fără indexul propus (pe o copie a bazei). Atenție la costul indexului la scriere (`answers` se scrie des).
4. N+1: rute care fac o interogare pe fiecare elev / rând; propunerea de a le grupa.
5. Setările SQLite din `server/db.js` (WAL, `synchronous`, `cache_size`, `mmap_size`, `temp_store`, `busy_timeout`,
   `optimize`/`ANALYZE`), curățarea datelor vechi și mărimea bazei.
6. Rezultatul: lista exactă de `CREATE INDEX` propuse (cu numele, tabelul, coloanele, interogarea pe care o ajută,
   timpul înainte/după), modificările de setări și reparațiile N+1, în `ort/rapoarte/G-viteza-bd.md`.

## 8. După rapoarte (sesiunea principală)

1. Se adună toate problemele, fără dubluri, în ordinea gravității.
2. Se repară: blocante, majore, apoi minore și cosmetice; indicatori de încărcare pe paginile lente; indexurile și
   setările bazei de date măsurate.
3. Teste noi pentru ce s-a reparat; `npm test` complet; verificare pe ecran a reparațiilor.
4. Manualul și „Ce e nou” la zi; raportul final pentru Flavian, cu ce s-a găsit, ce s-a reparat și ce rămâne.
