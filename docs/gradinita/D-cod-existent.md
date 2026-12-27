# D. Ce avem deja în cod și cum ținem cele două produse separate

Inventar făcut pe 27.12.2026, pe ramura de lucru (v134). Căile sunt relative la depozit.

## 1. Conținut care se poate refolosi la 3–6 ani

| Ce | Unde | Cât | Voce înregistrată | Potrivire pentru 3–6 ani |
|---|---|---|---|---|
| Vocea lui Kooli (motorul) | `public/js/voce-inregistrata.mjs`, `public/audio/kooli/texte/M/` | 61.303 propoziții, ~1 GB | fișierul e cheia textului exact: o propoziție identică nu se plătește din nou | baza pentru „totul citit” |
| Poveștile de noapte CP | `public/js/noapte/c0-*.js` | 100 de povești, 3–4 min | sub 1% (21 din 4.575 de propoziții) | direct la 5–6 ani; scurtate la 4 ani; rescrise la 3 ani |
| Cărți de ascultat CP | `public/js/carti/c0-ascultare.js` | 12 cărți, 3–4 pagini, întrebări cu emoji | de verificat | foarte potrivite la 4–6 ani |
| „Cum funcționează?” (povești adevărate) | `public/js/adevarate/cum.js` | 4 la nivel CP | de verificat | modelul pentru secțiunea „De ce?” |
| „Știai că?” CP | `public/games/shared/lectii-stiai-0.js` | 7 unități, 28 de lecții (animale, corpul, vremea, mâncarea, anotimpurile…) | 100% (139/139) | bun pentru 5–6 ani; „Știai că… mic” pentru 3–4 ani |
| Muzeul | `public/js/muzeu.js` + `public/js/muzeu/bucati/` | 8 săli, ~1.600 de exponate | 17–22% la animale și dinozauri | ecranele se păstrează; trebuie un strat de date nou, cu 2–3 propoziții foarte scurte pe exponat |
| Atelierul de pictură | `public/js/atelier-familie.js`, `public/games/shared/acuarela.js`, `planse/` | 543 de planșe, 351 cu cel mult 8 zone; „pensula cuminte” | nu e nevoie | foarte potrivit |
| Sunete reale | `public/audio/sunete/` | ~157 (animale, dinozauri, natură, instrumente) | — | Muzeul cel mic, „Ce animal face așa?” |
| Emoțiile animate | `public/img/mascote/emotii/`, `public/js/emotii.js` | 157 de animații, 22 de personaje | — | modulul „Ce simt eu” |
| Jocurile aplicației | `traseu`, `lume` (cuburi), `meserii`, `oras` | — | parțial | traseul și cuburile merg; șahul și cărțile de joc nu |
| Lecțiile animate CP | `public/js/lectii-animate/cp-*.mjs` | 157 de lecții, cu voce | da | parțial (numărat, forme, sunete) pentru grupa mare; lecțiile de grădiniță stau în alt dosar |

Ce **lipsește**: cântecele (nu avem niciunul), un câmp de vârstă la copil, imaginile pentru majoritatea exponatelor (12 pe sală, în afară de plante și dinozauri) și grădinițele din lista școlilor (importul le exclude acum).

## 2. Cum se încarcă azi și unde stă riscul

- `public/familie.js` are 500 KB și 7.910 linii. Cu tot ce importă static ajunge la 641 KB, plus 137 KB de pagină (`familie.html`, cu ~1.400 de linii de CSS). Orice copil care intră în `/familie` le descarcă pe toate.
- `public/sw.js` pune la instalare 44 de fișiere (~1,46 MB) amestecate, școală și familie. O pagină nouă, fără internet, primește portalul școlii (`/index.html`), dacă nu e trecută în listă.
- `/api/offline/fisiere` (`server/index.js`) dă tabletelor școlii tot `public/` (~161 MB), în afară de câteva excepții. Un dosar nou de grădiniță ar ajunge pe tabletele școlilor dacă nu îl excludem.
- Aplicația instalată și notificările pornesc pe `/familie`.
- Serverul nu comprimă răspunsurile, așa că o pagină mică pentru grădiniță contează pe internet slab.

## 3. Cum separăm (recomandarea)

**Produsul „Acasă 3–6 ani”: pagină separată** (`public/mici.html` + `public/js/mici/`).
- Are manifest propriu, CSS propriu, intrare proprie în `scripts/modulepreload.mjs`, cheie proprie în `sw.js` și e exclus din lista pentru tabletele școlii.
- Contul părintelui și `/api/familie/eu` rămân comune. Când părintele alege un copil de 3–6 ani, pagina trece la `/mici?copil=ID`.
- Din codul existent intră doar ce trebuie: `ui.js`, `kooli.js` (cu replicile, emoțiile, mascotele, vocea; sub 50 KB) și, la cerere, muzeul, cititorul de povești, atelierul.
- Pornește cu ~100 KB în loc de ~780 KB.
- Ramificarea în interiorul `familie.js` (import la cerere) **nu** respectă cerința: copilul mic ar descărca tot codul de școală.

**Produsul „Grădinița” (conducere și educatoare): pagină separată** (`public/gradinita.html` + `public/js/gradinita/`).
- Refolosește autentificarea, `api.js`, `ui.js` și asistentul, cu rute proprii `/api/gradinita/...`.
- După autentificare, adultul e trimis pe pagina potrivită tipului de organizație. Trebuie adăugat `type` în `userOrgs` (`server/auth.js`).

**Pe server**
- Tipul de organizație `gradinita` există deja în `ORG_TYPES` (`server/routes/platform.js`), dar nimic nu îl folosește.
- Tabele proprii (grupe, copii în grupă, prezență, observații, meniu, alergii, portofoliu), create cu `CREATE TABLE IF NOT EXISTS`.
- **Nu** punem grupele în `classes.grade` și nu atingem regulile școlii. Ar însemna refacerea tabelelor școlilor pe baza de producție și ar amesteca grădinița în rapoartele, ligile și concursurile școlii.
- Copilul de acasă primește o coloană nouă (de exemplu `nivel = 'gradinita'` și `varsta`). `grade` rămâne neatins.
- Statisticile platformei exclud azi doar `type = 'familie'`; trebuie să excludă sau să separe și grădinițele.
- Rolul rămâne `profesor` în baza de date, iar eticheta devine „Educatoare” pe pagina grădiniței. Altfel ar trebui refăcută tabela membrilor.

## 4. Ce rămâne comun și cum îl folosește grădinița

| Comun | Folosire la grădiniță |
|---|---|
| Autentificarea, sesiunile, drepturile | la fel; redirecționare după tipul organizației |
| Contul de părinte, Premium, plata | același cont; prețul pentru 3–6 ani de stabilit |
| Licențele pe organizație | aceeași tabelă; limite pe grupe sau copii |
| Legătura cu părinții (anunțuri, mesaje, cereri de absență) | aproape neschimbată, legată de grupe în loc de clase |
| Raportul zilei | se potrivește foarte bine (masa, somnul, starea), fără „ce a lucrat în aplicație” |
| Calendarul anului școlar | același; atenție la programul prelungit, care merge și în vacanțe |
| Modelul pe domenii din raportul de la CP (`server/raport-cp.js`) | aceeași arhitectură pentru jurnalul de observații pe domeniile RFIDT |
| Manualul aplicației | articole proprii (`art-gradinita.js`), încărcate doar de pagina grădiniței |
| Kooli asistentul pentru adulți | un public nou, `gradinita`, cu cunoștințe proprii |

## 5. Riscuri tehnice

1. Despărțirea zonei părintelui (PIN, plăți, setări), scrisă azi în `familie.js`. Propunere: la început părintele se întoarce în `/familie` pentru setări. O scoatem într-un modul comun mai târziu.
2. `sw.js` și `/api/offline/fisiere`: fără excluderi explicite, fișierele unui produs ajung la celălalt.
3. Presupunerea „clasele 0–4” e răspândită în ~20 de locuri (`drumCopil`, `stiai`, `setari-copil`, `games.js`, `catalog-asistent`, `remediere`…). De aceea copiii de grădiniță nu primesc valori noi în `grade`.
4. Vocea: poveștile și muzeul au puțină voce înregistrată. Generarea la cerere pe server umple discul de 1 GB (`voce_text`). Pentru cei mici vocea trebuie făcută dinainte, ca fișiere.
5. Lecțiile animate puse în indexul școlii ar fi încărcate de server și văzute de școală. Lecțiile de grădiniță au nevoie de index propriu.
6. Aplicația instalată pornește pe `/familie`; copilul mic trebuie redirecționat.
7. Testele (`manual`, `modulepreload`, `versiune`, `familie-*`) cer actualizări pentru fiecare pagină nouă.
