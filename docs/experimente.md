# 🧪 Experimentele lui Labo

Cerut de Flavian (30.12.2026): experimente pentru copii mici și școlari, cu Labo (cercetătorul), „totul digital” pe ecran,
plus experimente de făcut acasă cu părintele, doar cu lucruri din casă, adaptate vârstei. O secțiune în toate produsele.

## Unde se găsesc

| Produs | Unde | Ce are |
|---|---|---|
| Acasă 6–10 ani (familie) | la jocuri: „🧪 Experimentele lui Labo” (și în roata jocurilor) | laboratorul pe ecran, bănuți (3 la primul experiment terminat, cel mult 4 pe zi), „🏠 Facem împreună acasă” cu „✓ Am făcut experimentul” |
| Acasă 3–6 ani (`/mici`) | căsuța 🧪 (Experimente) | cartonașe mari, laboratorul în varianta „mic” (desene mari, prezicerea cu imagini), fără bănuți; fișa pentru părinte și ✓ (intră în jurnalul zilei) |
| Grădinița (portal) | meniu: „🧪 Experimentele lui Labo” | grupele 3–4, 4–5, 5–6 ani; „📽️ Pe tablă, cu Labo” (proiector, ecran întreg), „🖨️ Tipărește fișa” |
| After-school (portal) | aceeași pagină | clasele CP–IV |
| Școala | meniul clasei, la „Pe tablă”: `/clasa/:id/experimente` | nivelul clasei și cel de dinainte; pe tablă sau fișa de tipărit; nu se salvează nimic despre elevi, fără butoane de asistent |

Pe partea elevului (aplicația clasei) nu există o pagină separată, la fel ca la Piese de construit: elevii le găsesc acasă, la jocuri.

## Cum merge laboratorul digital

`public/js/experimente/laborator.mjs`: un singur motor, fără biblioteci (DOM, CSS, Web Animations), condus de datele fiecărui
experiment (`lab: { efect, vase, obiecte, pasi, start }`). Labo (poza + bula) spune ce pui; copilul atinge sau trage lucrul
care sclipește de pe tavă în vas; se vede pregătirea; **înainte de rezultat** copilul alege ce crede că se va întâmpla; apoi
apasă butonul mare (amestecă, așteaptă, aprinde…) și vede efectul, „🔎 Ce s-a întâmplat”, „🤓 De ce?” și „💡 Știai că”.
Prezicerea greșită nu e pedepsită („Surpriză! Și cercetătorii se înșală.”); bănuții vin oricum.

Efectele refolosite (14): `pluteste` (și bărcuța încărcată, scafandrul din sticlă), `dizolva` (dispare, la fund, deasupra,
nor de culoare, tulbure), `topire`, `culori` (amestec, schimbare de culoare, farfuria cu drajeuri), `spuma` (vulcan, bule,
balonul care se umflă), `timp` (zile/ore cadru cu cadru), `urca` (fâșii între pahare, burete, floarea), `lumina` (umbra
aproape–departe și jos–sus, transparent/translucid/opac, curcubeul, săgeata în pahar), `atrage` (magnet, balon frecat, poli,
magnetul prin materiale, firul de apă), `straturi`, `vibratie` (elastice, pahare, riglă, orez, telefonul din pahare, sunetul
prin masă), `aer`, `electric` (doar pe ecran), `miscare` (panta cu frecare, racheta cu balon).
Butoane mari pentru degete; merge pe telefon (vertical) și pe tabletă (orizontal); pe proiector, varianta „tabla” e mai mare.

## Vocea

Fără voce sintetizată (nici a dispozitivului). Labo vorbește în bulă; dacă există `public/audio/labo/<id>.mp3`, se aude.
Toate replicile (id → text) sunt în `docs/experimente-replici.md`, generat cu `node scripts/experimente-replici.mjs`
(testul verifică că e la zi). La 3–6 ani copiii nu citesc: citește părintele sau educatoarea (scris în manual).

## Regulile de siguranță (verificate în `test/experimente.test.js` și în `verificaSiguranta`)

- Doar lucruri din casă. Niciun experiment acasă cu: foc, lumânări, chibrituri, brichetă, aragaz, cuptor; produse de
  curățenie (înălbitor, clor, amoniac, detergent, săpun); medicamente; uleiuri esențiale; gheață carbonică; unelte tăioase
  (cuțit, foarfecă) în mâna copilului; baterii, fire, prize, curent (lanterna e singura excepție); alcool, acetonă, apă oxigenată.
- Nimic de gustat în experimente (nici la școlari).
- Apa fierbinte o pregătește doar adultul (`cuParinte: true` și „adult” în siguranță): apa de varză, cristalele, aburul.
- La 3–6 ani: mereu cu un adult (`cuParinte: true` la toate), pahare de plastic, fără sticlă, borcane sau porțelan;
  lucrurile mici (boabe, agrafe, drajeuri, dopuri) cer avertismentul „nu se pun în gură”; balonul îl umflă adultul și bucățile
  se strâng imediat; magneții mici nu se dau copiilor.
- Electroliza (`c3-electroliza`) și circuitul electric (`c4-circuit`) sunt **doar pe ecran** (`doarDigital: true`, efectul
  `electric` cere asta): apa sărată cu baterii face clor, iar bateriile și firele pot răni. Nu au fișă pentru acasă, iar serverul
  refuză „Am făcut experimentul” pentru ele.
- Fără conținut religios. Fără zile la rând, fără cufere-surpriză, fără mesaje de vânzare în ecranul copilului.

## Datele

`public/js/experimente/date/<nivel>.mjs` (g3, g4, g5, cp, c1, c2, c3, c4), câte 8 pe nivel, 64 în total. Fiecare are: id,
nivel, titlu, icon, programa, materiale (din casă), pași (scurți, cu „tu”), prezicere (2–3 variante; la 3–6 ani fiecare începe
cu un desen), rezultat, de ce, știai că, siguranță, 3 întrebări pentru părinte, cuParinte, doarDigital (unde e cazul) și `lab`.
Legăturile cu programa sunt orientative: Domeniul Științe (cunoașterea mediului) la grădiniță, Matematică și explorarea
mediului (MEM) la CP – clasa a II-a, Științe ale naturii la clasele a III-a – a IV-a.

## Lista experimentelor

### Grădiniță, 3–4 ani (8)

| | Experimentul | Efectul pe ecran | Acasă | Programa |
|---|---|---|---|---|
| 🛁 | Ce plutește în lighean? (`g3-pluteste`) | pluteste | cu un adult | DȘ – Cunoașterea mediului: apa; obiecte grele și ușoare |
| 🎨 | Roșu și galben fac…? (`g3-culori`) | culori | cu un adult | DȘ – Cunoașterea mediului: culorile; DEC – Educație artistico-plastică |
| 🧊 | Unde se topește gheața mai repede? (`g3-gheata`) | topire | cu un adult | DȘ – Cunoașterea mediului: apa (gheață, apă); cald și rece |
| 🔦 | Umbra se face mare și mică (`g3-umbra`) | lumina (umbra) | cu un adult | DȘ – Cunoașterea mediului: lumina și întunericul; mare – mic |
| 🧽 | Buretele care bea apă (`g3-burete`) | urca (burete) | cu un adult | DȘ – Cunoașterea mediului: apa; materiale (burete, hârtie, plastic) |
| 🫧 | Bule din pai (`g3-bule`) | spuma (bule) | cu un adult | DȘ – Cunoașterea mediului: aerul (nu-l vedem, dar e peste tot) |
| 🍬 | Unde a dispărut zahărul? (`g3-zahar`) | dizolva | cu un adult | DȘ – Cunoașterea mediului: apa și ce se întâmplă în ea |
| 🌱 | Fasolea se trezește (`g3-fasole`) | timp | cu un adult | DȘ – Cunoașterea mediului: plantele cresc (apă, lumină, răbdare) |

### Grădiniță, 4–5 ani (8)

| | Experimentul | Efectul pe ecran | Acasă | Programa |
|---|---|---|---|---|
| ⛵ | Plastilina care învață să plutească (`g4-barca`) | pluteste | cu un adult | DȘ – Cunoașterea mediului: apa; forma obiectelor |
| 🌈 | Apa care merge dintr-un pahar în altul (`g4-apa-merge`) | urca (fasii) | cu un adult | DȘ – Cunoașterea mediului: apa; culorile (amestec) |
| 🌋 | Vulcanul din bucătărie (`g4-vulcan`) | spuma (vulcan) | cu un adult | DȘ – Cunoașterea mediului: ce se întâmplă când amestecăm lucruri |
| 🧊 | Gheața colorată se topește (`g4-gheata-colorata`) | topire | cu un adult | DȘ – Cunoașterea mediului: apa (gheață – apă); culorile |
| 🍭 | Curcubeul din farfurie (`g4-drajeuri`) | culori (farfurie) | cu un adult | DȘ – Cunoașterea mediului: culorile; apa |
| 🌼 | Floarea albă se colorează (`g4-floare`) | urca (tulpina) | cu un adult | DȘ – Cunoașterea mediului: plantele (rădăcină, tulpină, floare; plantele au nevoie de apă) |
| 🎸 | Chitara din cutie (`g4-chitara`) | vibratie (corzi) | cu un adult | DȘ – Cunoașterea mediului: sunetele; DEC – Educație muzicală |
| 🫙 | Uleiul și apa nu se împrietenesc (`g4-ulei-apa`) | straturi (agita) | cu un adult | DȘ – Cunoașterea mediului: lichide; se amestecă – nu se amestecă |

### Grădiniță, 5–6 ani (8)

| | Experimentul | Efectul pe ecran | Acasă | Programa |
|---|---|---|---|---|
| 🥚 | Oul care plutește în apă sărată (`g5-ou`) | pluteste | cu un adult | DȘ – Cunoașterea mediului: apa și sarea; plutește – se scufundă |
| 🧲 | Ce prinde magnetul? (`g5-magnet`) | atrage | cu un adult | DȘ – Cunoașterea mediului: materiale (metal, lemn, plastic, hârtie); magnetul |
| 🎈 | Balonul fermecat (`g5-balon`) | atrage (static) | cu un adult | DȘ – Cunoașterea mediului: fenomene din jur (electricitatea statică, ca joc) |
| 🥬 | Apa de varză își schimbă culoarea (`g5-varza`) | culori | cu un adult | DȘ – Cunoașterea mediului: culorile; ce se întâmplă când amestecăm |
| 🥣 | Ce dispare în apă? (`g5-ce-dispare`) | dizolva | cu un adult | DȘ – Cunoașterea mediului: apa; materiale care se dizolvă și care nu se dizolvă |
| 🌞 | Are nevoie planta de lumină? (`g5-lumina-planta`) | timp | cu un adult | DȘ – Cunoașterea mediului: plantele au nevoie de apă, lumină și căldură |
| 🗼 | Turnul de lichide (`g5-turn-lichide`) | straturi | cu un adult | DȘ – Cunoașterea mediului: lichide grele și ușoare |
| 🧻 | Șervețelul care nu se udă (`g5-servetel`) | aer (servetel) | cu un adult | DȘ – Cunoașterea mediului: aerul ocupă loc |

### Clasa pregătitoare (8)

| | Experimentul | Efectul pe ecran | Acasă | Programa |
|---|---|---|---|---|
| 🍊 | Portocala cu haină și fără haină (`cp-portocala`) | pluteste | da (adult prin preajmă) | MEM – Explorarea mediului: corpuri care plutesc și care se scufundă |
| 🌡️ | Zahărul în apă caldă și în apă rece (`cp-zahar-cald-rece`) | dizolva | da (adult prin preajmă) | MEM – Explorarea mediului: apa; cald – rece; comparăm |
| 🌞 | Umbra lungă și umbra scurtă (`cp-umbra-soare`) | lumina (umbra) | da (adult prin preajmă) | MEM – Științe ale Pământului: Soarele, sursă de lumină; lumina și umbra |
| 📞 | Telefonul din pahare (`cp-telefon`) | vibratie (fir) | cu un adult | MEM – Explorarea mediului: sunetele (se aud prin aer și prin sfoară) |
| 🌱 | Semințele au nevoie de apă? (`cp-seminte-apa`) | timp | da (adult prin preajmă) | MEM – Științe ale vieții: plantele (germinarea; plantele au nevoie de apă) |
| ☀️ | Unde se topește gheața: la soare sau la umbră? (`cp-gheata-soare`) | topire | da (adult prin preajmă) | MEM – Științe ale Pământului: Soarele, sursă de căldură; apa (gheață) |
| 🎨 | Trei culori fac toate culorile (`cp-roata-culorilor`) | culori | da (adult prin preajmă) | AVAP – culori primare și culori secundare; MEM – observăm și comparăm |
| 📎 | Agrafa salvată din apă (`cp-magnet-apa`) | atrage (prin) | da (adult prin preajmă) | MEM – Științe fizice: forțe (tragere); magnetul trage prin apă și prin plastic |

### Clasa I (8)

| | Experimentul | Efectul pe ecran | Acasă | Programa |
|---|---|---|---|---|
| 🎈 | Balonul care se umflă singur (`c1-balon-singur`) | spuma (balon) | cu un adult | MEM – Explorarea mediului: amestecuri care fac un gaz; aerul ocupă loc |
| ❄️ | Apa care crește când îngheață (`c1-apa-ingheata`) | timp | da (adult prin preajmă) | MEM – Științe ale Pământului: apa (stări: lichidă, solidă); măsurăm |
| 🌈 | Curcubeul din paharul cu apă (`c1-curcubeu`) | lumina (curcubeu) | da (adult prin preajmă) | MEM – Științe fizice: lumina (lumina albă are multe culori); fenomene ale naturii: curcubeul |
| 🧲 | Magneții care se trag și se împing (`c1-magneti`) | atrage (poli) | da (adult prin preajmă) | MEM – Științe fizice: forțe și mișcări (atracție și respingere); magneții |
| 🪙 | Câte monede duce bărcuța de folie? (`c1-barcuta-folie`) | pluteste (incarca) | da (adult prin preajmă) | MEM – plutirea corpurilor; numărăm până la 20 |
| 🎼 | Paharele muzicale (`c1-pahare-muzicale`) | vibratie (pahare) | cu un adult | MEM – Științe fizice: sunetul (înalt – jos); Muzică și mișcare |
| 🍵 | Ceaiul în apă caldă și în apă rece (`c1-ceai`) | dizolva | da (adult prin preajmă) | MEM – Explorarea mediului: apa; cald – rece; comparăm timpul |
| 🐰 | Animale din umbre (`c1-umbre-mana`) | lumina (umbra) | da (adult prin preajmă) | MEM – Științe fizice: lumina și umbra (corpurile opace fac umbră) |

### Clasa a II-a (8)

| | Experimentul | Efectul pe ecran | Acasă | Programa |
|---|---|---|---|---|
| 🎣 | Pescuim gheață cu o sfoară (`c2-pescuit-gheata`) | timp | da (adult prin preajmă) | MEM – Științe ale Pământului: apa (topire și înghețare); sarea și gheața |
| ♨️ | Unde a plecat apa din farfurie? (`c2-evaporare`) | timp | da (adult prin preajmă) | MEM – Științe ale Pământului: circuitul apei în natură (evaporarea) |
| 🥛 | Hârtia care ține apa în pahar (`c2-hartie-pahar`) | aer (carton) | da (adult prin preajmă) | MEM – Științe ale Pământului: aerul (aerul apasă); experiment de presiune |
| 🍇 | Unde se oprește bobul de strugure? (`c2-strugure-straturi`) | straturi | da (adult prin preajmă) | MEM – plutirea corpurilor; lichide cu densități diferite |
| 🤿 | Scafandrul din sticlă (`c2-scafandru`) | pluteste (apasa) | da (adult prin preajmă) | MEM – plutirea corpurilor; aerul se poate strânge |
| 📔 | Jurnalul fasolei: de la bob la plantă (`c2-jurnal-fasole`) | timp | da (adult prin preajmă) | MEM – Științe ale vieții: plantele (ciclul de viață: germinare, creștere); măsurăm cu rigla |
| 📏 | Rigla care cântă (`c2-rigla`) | vibratie (rigla) | da (adult prin preajmă) | MEM – Științe fizice: sunetul (vibrația; sunete înalte și joase); măsurăm |
| 🧲 | Prin ce trece puterea magnetului? (`c2-magnet-prin`) | atrage (prin) | da (adult prin preajmă) | MEM – Științe fizice: magneții (atracția prin diferite materiale) |

### Clasa a III-a (8)

| | Experimentul | Efectul pe ecran | Acasă | Programa |
|---|---|---|---|---|
| 🧪 | Ce se dizolvă și ce grăbește dizolvarea? (`c3-dizolvare`) | dizolva | da (adult prin preajmă) | Științe ale naturii, III – Corpuri și materiale: dizolvarea; factori (temperatura, amestecarea) |
| 🔬 | Cercetătorul plutirii: șase obiecte, șase preziceri (`c3-plutire`) | pluteste | da (adult prin preajmă) | Științe ale naturii, III – Corpuri: plutirea; facem preziceri și le verificăm |
| 🔦 | Transparent, translucid sau opac? (`c3-transparent`) | lumina (trece) | da (adult prin preajmă) | Științe ale naturii, III – Lumina: corpuri transparente, translucide, opace; umbra |
| 🌡️ | Apa în trei stări: gheață, apă, vapori (`c3-stari-apa`) | timp | cu un adult | Științe ale naturii, III – Stările de agregare: topirea, vaporizarea, condensarea |
| 🥁 | Sunetul se vede: orezul care dansează (`c3-orez-danseaza`) | vibratie (orez) | da (adult prin preajmă) | Științe ale naturii, III – Sunetul: se produce prin vibrație și se propagă |
| 💈 | Balonul care îndoaie apa (`c3-balon-apa`) | atrage (apa) | da (adult prin preajmă) | Științe ale naturii, III – Fenomene fizice: electrizarea corpurilor prin frecare |
| 🍃 | Frunza care face bule la soare (`c3-frunza-bule`) | timp | da (adult prin preajmă) | Științe ale naturii, III – Plantele: hrănirea (frunzele, lumina, oxigenul) |
| 🔋 | Apa cu sare și bateria (doar pe ecran) (`c3-electroliza`) | electric (electroliza) | ⚠️ **doar pe ecran** | Științe ale naturii, III–IV – Fenomene fizice și chimice; electricitatea (doar ca simulare) |

### Clasa a IV-a (8)

| | Experimentul | Efectul pe ecran | Acasă | Programa |
|---|---|---|---|---|
| 💡 | Circuitul electric: conductori și izolatori (doar pe ecran) (`c4-circuit`) | electric (circuit) | ⚠️ **doar pe ecran** | Științe ale naturii, IV – Electricitatea: circuitul electric simplu; materiale conductoare și izolatoare |
| ↔️ | Săgeata care se întoarce în pahar (`c4-sageata`) | lumina (sageata) | da (adult prin preajmă) | Științe ale naturii, IV – Lumina: refracția (lumina se frânge când trece din aer în apă) |
| 🚗 | Cât de departe ajunge mașinuța? (`c4-frecare`) | miscare (rampa) | da (adult prin preajmă) | Științe ale naturii, IV – Mișcarea și forțele: frecarea; măsurăm distanța |
| 🕵️ | Detectivul de acizi: apa de varză roșie (`c4-detectivul-ph`) | culori | cu un adult | Științe ale naturii, IV – Proprietăți ale substanțelor: acizi și baze în bucătărie (indicatori) |
| 🚀 | Racheta cu balon pe sfoară (`c4-racheta`) | miscare (racheta) | da (adult prin preajmă) | Științe ale naturii, IV – Mișcarea și forțele: acțiune și reacțiune; măsurăm distanța |
| 💎 | Cristale de sare pe o sfoară (`c4-cristale`) | timp | cu un adult | Științe ale naturii, IV – Proprietăți ale substanțelor: dizolvarea, evaporarea, cristalizarea |
| 👂 | Sunetul prin aer și prin masă (`c4-sunet-masa`) | vibratie (solide) | da (adult prin preajmă) | Științe ale naturii, IV – Sunetul: propagarea prin gaze, lichide și solide |
| 🌧️ | Circuitul apei într-o pungă (`c4-ciclul-apei`) | timp | da (adult prin preajmă) | Științe ale naturii, IV – Pământul: circuitul apei în natură (evaporare, condensare, precipitații) |

## Acasă: bănuții și „Am făcut experimentul”

`server/experimente.js` (tabelul `experimente_gata`): `GET /api/familie/copii/:id/experimente`, `POST …/experimente/gata`
`{ exp, prezis }` (prezicerea e obligatorie, oricare variantă; 3 bănuți o singură dată pe experiment, cel mult 4 experimente
plătite pe zi), `POST …/experimente/acasa` `{ exp }` (doar semnul „🏠 făcut acasă”, fără bănuți; refuzat pentru cele doar pe
ecran). Nivelurile copilului: al clasei și cele două de dinainte. Nu se încarcă poze. La cei mici (3–6) nu sunt bănuți:
experimentul terminat și ✓ intră în jurnalul zilei (`/mici/facut`, fel „joaca”).

## Mai târziu

- **Vocile lui Labo**: de înregistrat replicile din `docs/experimente-replici.md` (539) în `public/audio/labo/<id>.mp3`.
- **Experimente opționale cu ceva de cumpărat** (Flavian, 30.12): câmpul `deCumparat: [...]` e pregătit (acum lipsește la
  toate, adică totul e din casă). Dacă lista are ceva, fișa pentru acasă arată „⚠️ Pentru acesta s-ar putea să nu găsiți tot
  în casă: aveți nevoie de …, de cumpărat.” (testat cu un exemplu inventat). Aceleași reguli de siguranță se aplică și
  lucrurilor cumpărate (`verificaSiguranta` le scanează).
- Mai multe experimente pe nivel (acum 8) și, eventual, o pagină pentru elevi în aplicația clasei.
