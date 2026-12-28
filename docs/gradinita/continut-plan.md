# Conținutul pentru cei mici (3–6 ani) și pentru grădiniță: planul și forma fișierelor

Cerut de Flavian pe 27.12.2026: „acum hai să facem și conținut” (ales: toate patru, în ordinea de mai jos).
Analiza din care pornim: `C-acasa-3-6-ani.md` (§3 formatele, §4 ideea zilei, §6.3 modulele) și `A-curriculum-evaluare.md`.

## Ordinea
1. **☀️ Ideea zilei**: 8 săptămâni × 5 zile = 40 de zile (o idee pe zi, o temă pe săptămână, vineri recapitulare).
2. **🧑‍🏫 Activități pentru educatoare**: banca de activități pe cele 6 teme anuale și cele 5 domenii experiențiale,
   întâlnirea de dimineață, jocuri pe centre. Text pentru adulți: se folosește imediat în portalul grădiniței.
3. **🧼 Rutine, 😊 emoții, 🚦 siguranță**: unități scurte, calme.
4. **📖 Povești noi pentru 3 și 4 ani**.

## Vocea
Contul de voce nu are credite până pe 18.01.2027. **Regula rămâne:** pe ecranul copilului, Kooli spune doar propoziții deja
înregistrate (fără vocea dispozitivului). Deci:
- textele pentru copil se scriu acum, în `public/js/mici/continut/`, și **nu se leagă încă de ecranul copilului**;
  din ele se scoate lista de înregistrat (`voce-faza-2.md`);
- ce e pentru adulți (educatoare, părinte) se folosește imediat: activitățile în portalul grădiniței și „Ideea zilei, de
  citit împreună” în aplicația părintelui (ecranul folosit împreună cu un adult, cum recomandă cercetarea la 2–5 ani).

## Reguli pentru toate textele
- **Original**, scris de noi. Fără personaje, cântece, povești sau numărători cunoscute (nici adaptate), fără oameni reali.
- Română corectă, cu **ș, ț cu virgulă** (nu ş, ţ cu sedilă) și ghilimelele „…”.
- **Copilului i se spune „tu”**; părintelui și educatoarei „dumneavoastră”. Unde se poate, formulări neutre ca gen
  („copilul”, „prietenul tău” e în regulă; evitați „băiatul/fetița” când nu e nevoie).
- Propoziții **scurte**: la copil cel mult 12 cuvinte (la 3 ani cel mult 8). Un singur cuvânt nou pe zi, spus de 3 ori.
- **Ton cald, curios, fără frică**: fără „te îmbolnăvești rău”, fără amenințări, fără rușinare.
- **Fără** sânge, moarte, răniri, accidente descrise, monștri, prădători care își prind prada, arme, vrăjitoare rele.
  Dinozaurii „au trăit demult, demult” (fără asteroidul în flăcări). Vulpea și lupul nu vânează în texte.
- **Fără** bănuți, cumpărături, Premium, reclame sau „roagă-ți părinții”. Fără clasamente sau comparații între copii.
- **Științific corect**, pe înțelesul unui copil de 4 ani, fără simplificări greșite. Unde nu sunteți siguri, alegeți altă
  întrebare. Totul va fi verificat de o educatoare înainte de înregistrare.
- Siguranța pe stradă: copilul **nu trece singur strada**, merge mereu de mână cu un adult.
- Fără religie, politică sau sărbători ale unei singure confesiuni ca temă de zi.

## Cele 8 săptămâni ale „Ideii zilei”
| Săpt. | id | Tema | Tema anuală | Zilele 1–4 (vineri: recapitulare) |
|---|---|---|---|---|
| 1 | `corpul-meu` | 🧒 Eu și corpul meu | Cine sunt/suntem? | ochii și urechile (simțurile), de ce ne bate inima, de ce dormim, de ce ne spălăm pe dinți |
| 2 | `familia` | 🏠 Familia și prietenii mei | Cine sunt/suntem? | cine e în familia mea, ne ajutăm acasă, cum ne facem prieteni, împărțim și așteptăm rândul |
| 3 | `toamna` | 🍂 Toamna | Când, cum și de ce se întâmplă? | de ce cad frunzele, fructele și legumele toamnei, păsările care pleacă spre locuri calde, ne îmbrăcăm mai gros |
| 4 | `apa` | 💧 Apa | Când, cum și de ce se întâmplă? | plantele beau apă, de ce plouă, ne spălăm cu apă și săpun, peștii respiră în apă |
| 5 | `ferma` | 🐄 Animalele de la fermă | Cum este, a fost și va fi aici pe pământ? | puii animalelor, ce ne dau animalele (lapte, ouă, lână), cum își fac auzit glasul, ce mănâncă și cine are grijă de ele |
| 6 | `padurea` | 🌲 Animalele pădurii | Cum este, a fost și va fi aici pe pământ? | de ce doarme ursul iarna, veverița își face provizii, ariciul și țepii lui, casele animalelor (vizuină, scorbură, cuib) |
| 7 | `iarna` | ❄️ Iarna | Când, cum și de ce se întâmplă? | de ce e frig iarna, zăpada e apă înghețată, ne îmbrăcăm în straturi, de ce se topește zăpada |
| 8 | `meserii` | 🩺 Meserii | Ce și cum vreau să fiu? | doctorul (ne ajută să fim sănătoși), pompierul, brutarul (de la grâu la pâine), cine are grijă de noi la grădiniță |

## Forma fișierelor

### 1. `public/js/mici/continut/ideea-zilei-1.mjs` (săpt. 1–4) și `ideea-zilei-2.mjs` (săpt. 5–8)
```js
export const SAPTAMANI = [
  {
    nr: 1, id: 'corpul-meu', titlu: 'Eu și corpul meu', emoji: '🧒', tema_anuala: 'Cine sunt/suntem?',
    pentru_parinte: 'O frază despre ce aflăm săptămâna aceasta (dumneavoastră).',
    weekend: { titlu: 'Jocul de weekend', cum: 'O activitate fără ecran, 10–15 minute, cu ce e prin casă.' },
    zile: [
      {
        zi: 1, id: 'ochii-urechile', emoji: '👀',
        idee: 'Cu ochii vedem, cu urechile auzim.',            // ideea zilei: o propoziție, repetată IDENTIC peste tot
        cuvant_nou: 'simțuri',                                   // un singur cuvânt nou (sau null)
        de_ce: {                                                 // clipul „De ce?” (60–90 s la 4 ani), structura din C §3.2
          intrebare: 'De ce avem ochi și urechi?',
          legatura: 'O propoziție cu ceva cunoscut copilului.',
          explicatie: ['3–6 propoziții scurte, o singură idee cauzală.'],
          pauza: 'Ce crezi…? (întrebarea de predicție; nu se cere nimic de atins)',
          lumea_reala: 'Un pas mic de făcut azi, acasă.',
        },
        mic: ['Versiunea de 3 ani: 2–3 propoziții de cel mult 8 cuvinte, cu ideea.'],
        miscare: 'O mișcare de 30–60 de secunde legată de idee („Fă-te picătură…”).',
        joc: {                                                   // joc cu imagini (emoji), 2–3 variante, o singură corectă
          intrebare: 'Cu ce auzim?',
          variante: [{ emoji: '👂', nume: 'urechea' }, { emoji: '👃', nume: 'nasul' }],
          corect: 0,
          indiciu: 'O propoziție care ajută după 2 încercări.',
        },
        dimineata: { intrebare: 'Reluarea de a doua zi: „Îți amintești…?”', variante: [{ emoji, nume }], corect: 0 },
        seara: {                                                 // pentru părinte (dumneavoastră)
          intreaba: 'Întrebarea de pus copilului seara.',
          sfat: 'Un sfat de un minut, o joacă fără ecran.',
        },
      },
      // zilele 2–4 la fel
      {
        zi: 5, id: 'recapitulare-corpul-meu', emoji: '🌟', recapitulare: true,
        idee: 'Propoziția-rezumat a săptămânii.',
        intrebari: [ /* 4 întrebări cu imagini, câte una din zilele 1–4, forma lui `joc` */ ],
        seara: { intreaba: '…', sfat: '…' },
      },
    ],
  },
];
```
Emoji-urile din variante: doar cele care se văd bine pe telefon (fără steaguri și fără combinații rare).

### 2. `server/date/activitati-gradinita-1.js` (temele 1–3) și `-2.js` (temele 4–6), CommonJS
```js
module.exports = [
  {
    id: 'cine-sunt-oglinda',                 // unic, cu litere mici și cratimă
    titlu: 'Copilul din oglindă',
    tema: 'cine-sunt',                       // una din: cine-sunt, cand-cum-de-ce, pe-pamant, cine-planifica, ce-simtim, ce-vreau-sa-fiu
    domeniu: 'DOS',                          // DLC, DS, DEC, DOS sau DPM
    categorie: 'ADE',                        // ADE (pe domenii experiențiale), ALA (liber-alese, pe centre) sau ADP (dezvoltare personală)
    nivel: ['mica', 'mijlocie', 'mare'],     // grupele potrivite
    durata: '15–20 de minute',
    tip: 'joc didactic',                     // joc didactic, convorbire, povestire, observare, experiment, lectură după imagini, joc de mișcare, activitate practică, desen, pictură, modelaj, cântec, construcții, joc de rol
    ce_urmarim: 'Ce face copilul la final (în cuvintele noastre, observabil, 1–2 propoziții).',
    materiale: ['o oglindă mare', '…'],
    pasi: ['Pașii activității, 4–7 propoziții pentru educatoare.'],
    mai_usor: 'Varianta pentru grupa mică.',
    mai_greu: 'Varianta pentru grupa mare.',
    observare: 'Ce poate nota educatoarea în jurnalul de observații (fără note, fără comparații).',
    acasa: 'O idee scurtă pentru părinți, de făcut acasă.',
  },
];
```
Temele: `cine-sunt` „Cine sunt/suntem?”, `cand-cum-de-ce` „Când, cum și de ce se întâmplă?”, `pe-pamant` „Cum este, a fost și
va fi aici pe pământ?”, `cine-planifica` „Cine și cum planifică/organizează o activitate?”, `ce-simtim` „Cum exprimăm ceea
ce simțim?”, `ce-vreau-sa-fiu` „Ce și cum vreau să fiu?”.
Domeniile: DLC Limbă și comunicare, DS Științe (matematică și cunoașterea mediului), DEC Estetic și creativ (muzică, arte
plastice), DOS Om și societate (educație pentru societate, activități practice), DPM Psihomotric (educație fizică).
**Nu inventăm coduri oficiale** (de tipul „A.3.1”) și nu scriem că o activitate e „conform programei”: e o idee, educatoarea
decide. Pe fiecare temă: câte 3 activități ADE pe fiecare domeniu (15), plus 2 ALA (centre) și 1 ADP (rutină sau tranziție).

`server/date/activitati-gradinita-dimineata.js`: `module.exports = { intalnire: [...], tranzitii: [...] }`:
- `intalnire`: 30 de idei pentru „noutatea zilei” / „împărtășirea cu ceilalți” / „activitatea de grup” (fără verificări de
  cunoștințe): `{ id, tip: 'impartasire' | 'activitate-grup' | 'noutatea-zilei', titlu, cum }`;
- `tranzitii`: 20 de numărători, frământări de limbă și jocuri scurte de trecere între activități, **originale**: `{ id, titlu, text }`.

### 3. `public/js/mici/continut/rutine-emotii-siguranta.mjs`
```js
export const RUTINE = [   // spălatul pe mâini, dinții, îmbrăcatul, masa, pregătirea de somn, ordinea jucăriilor
  {
    id: 'maini', titlu: 'Ne spălăm pe mâini', emoji: '🧼', varsta: [3, 6],
    idee: 'Apa și săpunul spală microbii de pe mâini.',
    cand: 'Când ne spălăm (înainte de masă, după baie, după joacă afară).',
    pasi: [{ emoji: '💧', text: 'Udă mâinile.' }],          // 4–7 pași, fiecare o propoziție scurtă
    cantec: ['Versuri originale, 4–8 rânduri, cât durează rutina reală (la mâini 40–60 de secunde).'],
    joc: { intrebare: 'Ce punem întâi?', variante: [{ emoji, nume }], corect: 0, indiciu: '…' },
    ordine: ['emoji', 'emoji', 'emoji'],                    // 3–4 pași de pus în ordine (5–6 ani)
    seara: { intreaba: '…', sfat: '…' },
  },
];
export const EMOTII = [   // bucuria, tristețea, furia, frica, surpriza, ne împăcăm (iertarea), împărțim și așteptăm rândul
  { id, titlu, emoji, varsta, idee, recunoastem: ['cum arată fața și corpul'], ce_facem: [{ emoji, text }],
    respiratie: null | ['pașii „respirației balon” sau altă liniștire'], joc: { … }, seara: { … } },
];
export const SIGURANTA = [ // strada, aragazul și lucrurile fierbinți, apa, m-am pierdut, medicamentele, prizele, străinii (calm)
  { id, titlu, emoji, varsta, idee, sigur: [{ emoji, text }], nesigur: [{ emoji, text }], ce_spun: 'Ce spune copilul / pe cine cheamă',
    joc: { intrebare: 'Care e sigur?', variante: [...], corect, indiciu }, seara: { … } },
];
```

### 4. `public/js/mici/continut/povesti-3-ani.mjs` și `povesti-4-ani.mjs`
```js
export const POVESTI = [
  {
    id: 'ariciul-frunza-moale', varsta: 3, titlu: 'Ariciul și frunza moale', emoji: '🦔',
    saptamana: 'padurea',                    // id-ul săptămânii cu care merge (sau null)
    idee: 'Ideea poveștii, o propoziție.',
    text: ['Paragrafe scurte. 3 ani: 250–450 de cuvinte; 4 ani: 450–700.'],
    intrebari: [{ intrebare: '…', variante: [{ emoji, nume }], corect: 0 }],  // 1–2 întrebări cu imagini, după poveste
  },
];
```
20 de povești la 3 ani și 20 la 4 ani, câte 2–3 pentru fiecare săptămână a „Ideii zilei”. Personaje originale (animale,
copii, obiecte vii); repetiții și onomatopee la 3 ani; o mică problemă rezolvată cu blândețe la 4 ani. Final liniștit.

## După ce sunt scrise
- se verifică automat (teste: forma, lungimile, diacriticele, emoji-urile, unicitatea id-urilor);
- activitățile apar în portalul grădiniței, la „💡 Idei de activități”;
- „Ideea zilei, de citit împreună” apare părintelui unui copil de 3–6 ani;
- lista de voce (`voce-faza-2.md`) se face din fișierele pentru copil; ecranele copilului se fac după înregistrare.

## Ce a ieșit (27.12.2026) și ce verifică educatoarea întâi
Fișierele de mai sus sunt scrise și trec `test/continut-mici.test.js`. Puncte semnalate la scriere, de verificat întâi:
- **Inima:** nu spunem „sânge” la copil; inima „trimite prin țevi subțiri aer și hrană”. De hotărât dacă spunem „sângele”.
- **Ploaia, zăpada, peștii:** simplificări (abur → picături → nori; fulgii din apă înghețată; branhiile „iau aerul din apă”).
- **Păsările călătoare, ursul, ariciul:** pleacă după hrană (nu pomenim ziua scurtă); ursul iernează și se mai trezește.
- **Fulgul „de obicei cu șase colțuri”**, găina care „cotcodăcește când a făcut un ou”, vizuina „un tunel cu o cămăruță”.
- **🌰** e castană, numită „ghindă” sau „alună” în variante (nu există emoji de ghindă). La jocuri cu nuci: dopuri sau cuburi mari.
- **Siguranța:** „nu pleci cu nimeni fără să știe părintele tău” (merge și cu bunicii); „m-am pierdut”: vânzător, polițist sau
  o mamă cu copii; 112 doar în textele pentru părinte.
- **Emoji mai noi** (🪥, 🩲, 🧍, 🦺, 🕳️, 🟡, 🟣): de văzut pe un telefon vechi.
- La activități, ALA are un câmp în plus, `centru` (arătat în portal).

---

# Partea a doua: material pentru 3 luni de pilot (cerut pe 27.12.2026)
Flavian: „hai să avem material în sKOOLplay pentru grădiniță pentru 3 luni, ca să o pot da 3 luni la testare”.
3 luni = **13 săptămâni**. Aceeași temă pe săptămână **la grădiniță și acasă** (copilul aude acasă ce aude la grupă).

## Cele 13 săptămâni
Săptămânile 1–8 sunt cele de mai sus. Se adaugă:

| Săpt. | id | Tema | Tema anuală (cheie) | Zilele 1–4 (vineri: recapitulare) |
|---|---|---|---|---|
| 9 | `primavara` | 🌷 Primăvara | Când, cum și de ce se întâmplă? (`cand-cum-de-ce`) | de ce se încălzește primăvara (soarele stă mai sus, ziua e mai lungă), mugurii și primele flori, păsările se întorc, ploaia de primăvară și curcubeul |
| 10 | `plantele` | 🌱 Plantele cresc | Cum este, a fost și va fi aici pe pământ? (`pe-pamant`) | sămânța are nevoie de apă, lumină și căldură; rădăcina, tulpina, frunza, floarea; din floare se face fructul (albina ajută); legumele din grădină |
| 11 | `gazele` | 🐞 Gâzele | Cum este, a fost și va fi aici pe pământ? (`pe-pamant`) | fluturele (ou, omidă, crisalidă, fluture); albina și mierea; furnica lucrează în echipă; buburuza și râma (râma afânează pământul). Fără gâze mâncate de alte animale |
| 12 | `transport` | 🚌 Cum călătorim | Cine și cum planifică/organizează o activitate? (`cine-planifica`) | pe drum (mașina, autobuzul; în mașină stăm în scaunul de copil, cu centura); pe șine (trenul); pe apă (barca plutește); prin aer (avionul) |
| 13 | `cerul` | 🌙 Ziua și noaptea | Când, cum și de ce se întâmplă? (`cand-cum-de-ce`) | de ce e zi și noapte (Pământul se rotește); soarele ne dă lumină și căldură (nu ne uităm direct la soare); luna își schimbă forma; stelele sunt sori foarte departe |

Temele anuale ale săptămânilor 1–8: `corpul-meu` → `cine-sunt`, `familia` → `cine-sunt`, `toamna` → `cand-cum-de-ce`, `apa` →
`cand-cum-de-ce`, `ferma` → `pe-pamant`, `padurea` → `pe-pamant`, `iarna` → `cand-cum-de-ce`, `meserii` → `ce-vreau-sa-fiu`.

## Fișiere noi
- `public/js/mici/continut/ideea-zilei-3.mjs`: săptămânile 9–13, aceeași formă ca `ideea-zilei-1.mjs` (`export const SAPTAMANI`, `nr` 9–13).
- `public/js/mici/continut/povesti-3-ani-2.mjs` și `povesti-4-ani-2.mjs`: câte 12 povești noi (`export const POVESTI`), aceeași formă
  și lungimi ca prima serie, pentru săptămânile 9–13 (câte 2–3 pe săptămână). id-uri noi, diferite de prima serie.
- `server/date/saptamani-gradinita-N.js`: **planul săptămânii pentru educatoare**, CommonJS, câte un fișier pe lot:

```js
module.exports = [
  {
    id: 'iarna',                    // același id ca săptămâna din „Ideea zilei”
    tema: 'cand-cum-de-ce',         // cheia temei anuale (tabelul de mai sus)
    scop: '2–3 propoziții pentru educatoare: ce urmărim săptămâna aceasta, pe înțeles.',
    cuvinte: ['5–8 cuvinte noi ale săptămânii'],
    centre: [                       // 4 centre deschise toată săptămâna (din: Bibliotecă, Joc de rol, Construcții, Știință, Arte, Nisip și apă)
      { centru: 'Știință', ce_pregatim: 'Ce punem la centru și ce pot face copiii singuri (1–3 propoziții).' },
    ],
    zile: [                         // 5 zile, aceleași subiecte ca zilele 1–5 din „Ideea zilei” (ziua 5 = recapitulare)
      {
        zi: 1,
        intalnire: 'Noutatea zilei la întâlnirea de dimineață: 1–3 propoziții, legată de subiectul zilei (fără verificare de cunoștințe).',
        activitati: [ ACTIVITATE, ACTIVITATE ],   // 2 activități ADE pe zi, forma din secțiunea 2 (banca de activități)
        miscare: 'Un joc de mișcare de 5–10 minute (în sală sau afară), legat de temă.',
        final: 'Cum se încheie ziua: o propoziție de spus copiilor, ca să ducă ideea acasă.',
      },
    ],
    parinti: 'Mesajul săptămânii pentru părinți („dumneavoastră”), 3–5 propoziții: tema, ce facem, o întrebare de pus copilului. De copiat la „📣 Anunțuri”.',
    weekend: 'O activitate de weekend pentru familie, fără ecran.',
  },
];
```
Reguli pentru activitățile din plan: aceeași formă ca în banca de activități (secțiunea 2), `categorie: 'ADE'`, `tema` = tema
săptămânii, id-uri cu prefixul `sapt-<id săptămână>-` (de exemplu `sapt-iarna-fulgi-de-hartie`). **Pe săptămână: 10 activități,
exact 2 pe fiecare domeniu (DLC, DS, DEC, DOS, DPM)**, cele două dintr-o zi pe domenii diferite. Vinerea: activități de
recapitulare (joc, expoziție, convorbire). Originale, cu materiale ieftine; la grupa mică, fără obiecte mici care se pot înghiți.
Nu repetăm activitățile din banca deja scrisă (`server/date/activitati-gradinita-1.js`, `-2.js`): le citiți ca să nu le dublați.


---

# Partea a treia: tot anul școlar, 36 de săptămâni (cerut pe 28.12.2026)
Flavian: „fă materialul pentru tot anul”. Anul 2026–2027 are 36 de săptămâni de cursuri (Ordinul 3.194/2026). Cele 13
săptămâni ale pilotului rămân 1–13; se adaugă 14–36, alese ca fiecare temă anuală să aibă **6 săptămâni**.

| Nr | id | Tema | Tema anuală |
|---|---|---|---|
| 14 | `la-gradinita` | 🧸 La grădiniță | cine-planifica |
| 15 | `emotiile` | 😊 Emoțiile mele | ce-simtim |
| 16 | `bunatatea` | 🤗 Bunătatea | ce-simtim |
| 17 | `casa` | 🏡 Casa mea | cine-sunt |
| 18 | `hrana` | 🍎 Mâncăm sănătos | cine-sunt |
| 19 | `hainele` | 👕 Hainele mele | cine-sunt |
| 20 | `cresc` | 📏 Cresc și învăț | cine-sunt |
| 21 | `vremea` | ☀️ Cum e vremea? | cand-cum-de-ce |
| 22 | `petrecerea` | 🎂 Pregătim o petrecere | cine-planifica |
| 23 | `povestile` | 📚 Cărți și povești | ce-simtim |
| 24 | `muzica` | 🎵 Sunete și muzică | ce-simtim |
| 25 | `culorile` | 🎨 Culori și pictură | ce-simtim |
| 26 | `timpul` | ⏰ Ziua, săptămâna, anotimpurile | cine-planifica |
| 27 | `constructii` | 🧱 Construim împreună | cine-planifica |
| 28 | `teatrul` | 🎭 Teatru și dans | ce-simtim |
| 29 | `exploratori` | 🔍 Micii exploratori | ce-vreau-sa-fiu |
| 30 | `strada` | 🚦 Pe stradă | cine-planifica |
| 31 | `oameni-munca` | 🚜 Oameni care muncesc | ce-vreau-sa-fiu |
| 32 | `natura` | ♻️ Ocrotim natura | pe-pamant |
| 33 | `animale-departe` | 🐘 Animale din țări îndepărtate | pe-pamant |
| 34 | `sportul` | ⚽ Sportul și sănătatea | ce-vreau-sa-fiu |
| 35 | `ce-vreau-sa-fiu` | 🚀 Ce vreau să fiu când voi fi mare | ce-vreau-sa-fiu |
| 36 | `scoala` | 🎒 Mergem la școală | ce-vreau-sa-fiu |

Fișiere: `public/js/mici/continut/ideea-zilei-4…9.mjs` (încărcate toate prin `ideea-zilei-toate.mjs`) și
`server/date/saptamani-gradinita-5…10.js`. Ordinea propusă pe an: `ORDINEA_ANULUI` în `server/idei-gradinita.js`.

## Ce verifică educatoarea întâi (semnalat la scriere)
- **Simplificări științifice:** inima trimite „aer și hrană” (fără „sânge”, ca în săptămâna 1); norii sunt „picături foarte
  mici de apă”; vântul e „aer care se mișcă”; lichidul termometrului urcă la cald; cărămida „din lut copt în cuptor”;
  arcul podului „duce greutatea spre maluri”; plutește/se scufundă „ușor sau greu pentru mărimea lui”; lupa „îndoaie
  lumina”; cămila are în cocoașă **grăsime, nu apă**; „unii pinguini” își țin oul pe labe; culorile primare roșu, galben,
  albastru „în pictură”; „copacii ne dau aer bun” (oxigenul, simplu).
- **Siguranță:** strada (nu trece singur, de mână cu adultul, „ne uităm întâi” și la verde; „în stânga și în dreapta” —
  de ales dacă predăm „stânga–dreapta–stânga”); înotul doar cu un adult; acasă: prize, aragaz, medicamente, detergenți
  („chem un adult”), fără accidente descrise; magneți doar mari, ținuți de adult, niciodată la grupa mică; lupa nu se
  îndreaptă spre soare; adresa și telefonul nu se spun în fața grupei („telefonul secret”, biletul completat de părinți).
- **Grupa mică (înghițire, strangulare):** sticlele cu orez lipite de adult, fără nasturi și ochi mobili la păpuși, fără
  baloane de cauciuc, medalii lipite pe tricou (fără panglică la gât), fără sfori la gât.
- **Alergii:** fără nuci și arahide; strugurii tăiați în patru pe lung; niciun copil nu e obligat să guste; lista de alergii
  a grupei înainte de orice gustare.
- **Subiecte delicate:** pozele de bebeluș opționale (copii adoptați sau în plasament); fără comparații de înălțime între
  copii; fără clasamente la ziua sportului (aceeași medalie pentru toți); hainele copiilor nu se comentează; „părinții, frații,
  bunicii sau alți oameni dragi” pentru copiii care nu locuiesc cu părinții.
- **La emoții:** variantele greșite „🤜 lovesc” și „💥 arunc jucăria” la întrebarea despre furie (răspunsul bun: respir
  adânc). De hotărât dacă le păstrăm.
- **Personaje și cântece originale** de verificat să nu semene cu unele cunoscute: melcul Lin, ursulețul Somnorel, bursucul
  Bubu, veverița Ria, Puf, câinele Tropăilă, Pantoful Șiretel, iedul Zburdel, vrabia Țupi, Ariciul Ghem, buburuza Bulina,
  iepurele Urechiușă, Roșica/Gălbenuș/Albăstrel, Tufi, Bobo, Lulu, ursulețul Tobi, antrenoarea Lia, școlarul Pic; cântecele
  au doar versuri (fără melodie dată).
- **Emoji mai noi** (Unicode 10–12: 🧱 🧲 🧦 🧺 🧸 🧊 🤫 🧒 🦒 🟢 ș.a.): de văzut pe un telefon vechi.
