# 🎬 Biblia regizorului: reclamele sKOOLplay (pentru Nano Banana)

Regizor: Claude. Producător: Flavian. Toate cele 5 reclame respectă **fiecare regulă** de aici. Un asistent care nu
găsește un răspuns aici întreabă regizorul; nu inventează.

Hotărârile lui Flavian (30.12.2026):
- **Format:** ambele. Filmăm 16:9 (1920×1080). Fiecare cadru are notată **zona sigură 9:16** (o fereastră verticală
  de 608×1080 în centrul cadrului), ca montajul să taie și varianta pentru TikTok, Reels și Shorts. Tot ce contează
  (fața lui Kooli, mâinile copilului, ecranul tabletei) stă în zona sigură.
- **Cine vorbește:** **doar Kooli vorbește în cadru.** Oamenii nu vorbesc niciodată în cadru: au gura închisă (zâmbet
  cu buzele lipite sau un zâmbet larg cu dinții, dar **nemișcat**, fără silabe). Restul textului îl spune **NARATORUL,
  din afara cadrului**, pe care nu îl vedem niciodată.
- **Stil:** **totul animat 3D**, ca un film de familie modern; oamenii sunt animați 3D, în același stil cu Kooli.
- **Finalul:** doar sigla **sKOOLplay** (fără sigla sKOOLvers: hotărârea lui Flavian, 30.12.2026), promisiunea **„Fără reclame, fără străini”** (doar unde e vorba de
  copii) și, **doar în reclama pentru școli**, **„45 de zile gratuit pentru școli”** (oferta există doar pentru școli;
  la grădiniță și after-school nu o scriem până nu hotărăște Flavian).

---

## 1. Greșeala de data trecută și regula care o oprește

Data trecută, într-o scenă în care Kooli îl ajuta pe profesor, **profesorul a mișcat gura** pe replica lui Kooli.
De aceea, **la fiecare cadru**, scriptul are obligatoriu blocul:

```
VORBEȘTE: KOOLI (în cadru) | KOOLI (din afara cadrului) | NARATOR (din afara cadrului) | nimeni
BUZE CARE SE MIȘCĂ: Kooli | nimeni
GURA FIECĂRUI PERSONAJ DIN CADRU:
  - Kooli: se mișcă pe replică / închisă, zâmbet / deschisă de uimire, nemișcată
  - Mama Ana: ÎNCHISĂ, zâmbet cu buzele lipite (NU vorbește)
  - ...fiecare om vizibil, inclusiv cei din fundal
```

Și în promptul pentru Nano Banana, la fiecare cadru cu oameni, scriem **în engleză** (Nano Banana înțelege mai bine):
`Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.`
Când nu vorbește nimeni în cadru (vorbește naratorul): `Nobody in the frame is talking; all mouths are closed.`

**Când vorbește Kooli și nu se vede fața lui** (de spate, prea mic, ieșit din cadru), replica e marcată
„KOOLI (din afara cadrului)” și **nimeni** nu mișcă buzele în cadrul acela.

**Oamenii nu au gesturi de vorbire:** nu ridică degetul ca și cum ar explica, nu deschid gura, nu cântă, nu strigă.
Pot: zâmbi, râde fără sunet (umerii ușor ridicați, ochii mijiți, gura închisă), da din cap, arăta cu degetul,
bate palma, îmbrățișa, privi uimiți.

---

## 2. Kooli: fișa de continuitate (aceeași în FIECARE cadru)

Referința: `public/img/mascote/kooli-512.webp` (o atașezi la fiecare cerere către Nano Banana).

| Ce | Exact așa |
|---|---|
| Corpul | o flacără rotundă, **albastru regal** (#1E4FD8), lucioasă ca un jucător de cauciuc moale; vârfurile flăcării se ridică spre **stânga-sus** în 3 limbi curbate, cu un **contur subțire albastru-deschis luminos** (#7FD3FF) |
| Ochelarii | **rotunzi, galben-auriu** (#FFC21A), ramă groasă, prinși după „urechi” (nu are urechi vizibile) |
| Ochii | mari, **albaștri**, cu pupile negre și două puncte de lumină albă; sprâncene mici albastru închis |
| Gura | zâmbet larg, limbă roz; când nu vorbește, gura e închisă într-un zâmbet |
| Pe burtă | scris **„Kooli”**, litere de mână **galbene** (#FFC21A), cu o linie sub nume |
| Insigna | mică, **aurie**, în formă de scut, pe partea **stângă** a pieptului lui Kooli (în **dreapta noastră** când ne privește), deasupra scrisului „Kooli”, ca în referință |
| Mâinile | **mănuși albastre** (patru degete: trei + degetul mare), cu **manșete galbene** la încheietură |
| Picioarele | scurte, albastre, **teniși albaștri cu talpă și șireturi galbene** |
| Înălțimea | **45 cm** (îi vine unui copil de 5 ani până la mijloc; unui adult, până la genunchi). Nu crește, nu se micșorează |
| Cum se mișcă | sare ușor, „plutește” 2–3 cm deasupra mesei când e entuziasmat; flacăra de pe cap tremură ușor, ca o flacără, mereu |
| Cum intră și iese din tabletă | dintr-un **vârtej de scântei albastre și galbene** care iese din ecran (0,6 s); se întoarce la fel |
| Ce NU are | nu are păr, nu are urechi, nu are nas, nu are haine, nu are dinți ascuțiți, nu e de foc adevărat (nu arde nimic, nu fumegă) |
| Vocea | **masculină**, caldă, jucăușă, a unui băiat mare (aceeași voce ca în aplicație); vorbește rar și clar |

**Kooli Fulger** (doar dacă scriptul o cere): același Kooli cu **pelerină galbenă cu un fulger albastru** pe ea.

**Varianta „Koolif”** (cu fundă și gene) **nu apare** în reclame.

---

## 3. Distribuția (oameni animați 3D; aceeași înfățișare în toate cadrele unei reclame)

Oamenii sunt **români obișnuiți**, calzi, nu de revistă. Proporții de film animat de familie (capete puțin mai mari,
ochi expresivi), **nu realiste**. Nicio emblemă, niciun logo pe haine, niciun simbol religios, nicio marcă de telefon.

| Cod | Cine | Cum arată (fix) | Haine (fixe) |
|---|---|---|---|
| ANA | mama, 34 de ani | păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident | pulover larg verde-salvie, blugi |
| MIHAI | tatăl, 37 de ani | păr scurt negru, barbă scurtă îngrijită | cămașă în carouri albastre, mânecile suflecate |
| MARIA | fetiță, 5 ani (grădiniță) | două codițe castanii, breton, obraji rotunzi | rochiță galbenă cu buline albe, colanți albaștri |
| ANDREI | băiat, 8 ani (clasa a II-a) | păr castaniu ciufulit, un dinte din față lipsă (se vede doar când zâmbește larg) | hanorac albastru, fără scris |
| IOANA | educatoarea, 29 de ani | păr blond prins în coc lejer, ochelari subțiri | cardigan mov deschis, ecuson fără scris |
| DOINA | directoarea grădiniței, 48 de ani | păr scurt grizonat, ochelari pe lănțișor | sacou bleumarin, bluză albă |
| RADU | coordonatorul after-school, 32 de ani | păr șaten, zâmbet larg | tricou polo verde, fără logo |
| ELENA | învățătoarea, 41 de ani | păr negru prins în coadă, cercei mici | bluză crem, vestă gri |
| VICTOR | directorul școlii, 52 de ani | chel pe creștet, ochelari cu ramă neagră | costum gri fără cravată |
| SORINA | secretara școlii, 45 de ani | păr roșcat scurt | pulover bordo |
| COPII ÎN CLASĂ / GRUPĂ | 10–20 de copii | diverși, haine colorate simple, fără scris | — |

Fiecare reclamă folosește doar personajele de care are nevoie. **Copiii nu sunt niciodată singuri online** și nu
apar cu străini.

---

## 4. Lumea, lumina, culoarea

- **Paleta:** albastrul lui Kooli + galbenul ochelarilor peste tonuri calde de lemn și crem. Fără neon, fără roșu
  agresiv.
- **Acasă:** sufragerie caldă, canapea gri deschis, perne galbene, covor rotund, o lampă de podea, plante; seara =
  lumină caldă 3200 K, ziua = lumină de fereastră 5600 K.
- **Grădinița:** sală luminoasă, mobilier mic din lemn deschis, covor cu forme, colțuri de joacă, rafturi cu cuburi;
  un **videoproiector** proiectează pe peretele alb.
- **Școala:** clasă luminoasă, bănci de lemn, **tablă interactivă / ecran mare** pe perete, ghiozdane colorate.
- **After-school:** sală caldă, mese rotunde, cuier cu ghiozdane, raft cu cărți, la intrare o masă cu tabletă pentru
  sosire și plecare.
- **Biroul:** birou curat, laptop fără marcă, dosare colorate, o cană, o plantă.
- **Lumina de semnătură:** când Kooli apare, o lumină albastră moale îi încălzește obrajii copilului (rim light
  albastru pe față), ca o atingere de magie.

## 5. Ecranele aplicației (cum le arătăm)

Nano Banana nu scrie bine texte și nu poate copia exact aplicația. De aceea:
- **În cadru, ecranele (tabletă, telefon, laptop, tabla, proiecția) sunt VERZI (green screen) sau albe luminoase**, fără
  text. În prompt: `the screen is a plain bright green screen for compositing, no text, no UI`.
- **La montaj**, peste ele punem **capturi reale din aplicație** (le face echipa din aplicația demo). Scriptul spune
  exact ce captură: pagina, butonul, numele cu diacritice („🎯 Provocarea zilei”, „📖 Povești de noapte bună”…).
- Ecranul se vede din unghi ușor (15–25°), fără reflexii puternice, mereu în zona sigură 9:16.

## 6. Textul de pe ecran

**Nano Banana nu scrie niciun text.** Toate textele se pun la montaj, cu fontul aplicației (rotunjit, alb cu contur
albastru sau albastru pe alb), cu diacritice corecte (ș, ț cu virgulă). În prompt: `no text, no letters, no logos`
(excepție: scrisul „Kooli” de pe burta lui, care vine din referință).

## 7. Sunetul

- **Vocea lui Kooli:** ElevenLabs, vocea masculină a lui Kooli din aplicație. Replicile se înregistrează separat și se
  sincronizează la montaj. Nicio voce generată de telefon.
- **NARATORUL:** voce adultă caldă, calmă, de încredere (**femeie, 35–40 de ani**, pentru reclamele către părinți;
  **bărbat, 45 de ani**, pentru directori și școli). Nu apare niciodată în imagine.
- **Muzica:** originală sau din bibliotecă fără drepturi, veselă și caldă (ukulele, xilofon, pian, bătăi din palme),
  85–105 BPM; scade sub voce (−12 dB).
- **Efectele:** „sclipit” la apariția lui Kooli, clic moale la atingerea ecranului, clopoțel la răspuns corect, râsete
  de copii foarte discrete (fără cuvinte).

## 8. Ce NU apare niciodată

- vreun personaj care vorbește în afară de Kooli;
- mărci reale (telefoane, tablete, haine, jucării), sigle străine, simboluri religioase, sărbători religioase;
- sânge, violență, pericol, copii plângând de tristețe;
- clasamente ale copiilor, profesorilor sau claselor (excepție: niciuna în reclame);
- reclame, chat cu străini, presiune („în fiecare zi sau pierzi”);
- promisiuni false: arătăm **doar ce există în aplicație** (verifică în `docs/manual-aplicatie.md` și în
  `public/js/manual/art-*.js`); **albumul foto al grupei nu există încă**: nu îl arătăm;
- la școală: **niciun buton cu AI**, în afară de raportul zilnic pentru părinți. La grădiniță: raportul de seară
  (cu ajutorul AI) există.

## 9. Echipa și ce primește fiecare

Fiecare cadru are **indicații pe departamente**:

| Departament | Ce scrie scriptul pentru el |
|---|---|
| 🎥 Imagine (DOP) | obiectivul (mm), unghiul, înălțimea camerei, mișcarea (dolly, pan, travling), viteza, încadrarea 16:9 + zona sigură 9:16 |
| 💡 Lumini | lumina principală (direcție, temperatură în K), contrajur, lumina albastră a lui Kooli, ora din zi |
| 🧸 Animație personaje | pentru fiecare personaj: poziția (stânga/centru/dreapta, prim-plan/fundal), postura, **secundă cu secundă** ce face cu mâinile, capul, ochii, sprâncenele, **gura** |
| 🏠 Scenografie și recuzită | decorul, obiectele, unde stau |
| 👕 Costume | doar dacă se schimbă ceva (nu se schimbă în aceeași reclamă) |
| 🔊 Sunet | replica exactă și cine o spune, muzica, efectele, la ce secundă |
| ✂️ Montaj și grafică | captura din aplicație de pus pe ecranul verde, textul exact de pe ecran, tranziția |
| 🍌 Nano Banana | **promptul cadrului de start**, **promptul cadrului de final** (în engleză) și **promptul de mișcare** pentru imagine→video, plus lista „negative” |

## 10. Șablonul unui cadru (obligatoriu, la fiecare cadru)

```
### CADRUL 07 · 0:21,0 – 0:24,5 (3,5 s) · „Kooli iese din tabletă”
Zona sigură 9:16: Kooli și fața Mariei, în centru.

VORBEȘTE: KOOLI (în cadru)
BUZE CARE SE MIȘCĂ: Kooli
GURA FIECĂRUI PERSONAJ DIN CADRU:
  - Kooli: se mișcă pe replică (0:21,8 – 0:23,9)
  - Maria: ÎNCHISĂ, zâmbet larg cu buzele lipite; la 0:24,0 gura rămâne închisă, doar obrajii se ridică
  - Ana (fundal, neclară): ÎNCHISĂ

REPLICA: KOOLI: „Bună, Maria! Azi învățăm culorile curcubeului!” (0:21,8 – 0:23,9)

SECUNDĂ CU SECUNDĂ:
  0:21,0  ecranul tabletei din mâinile Mariei se aprinde albastru; Maria (centru, prim-plan mediu) ține tableta cu ambele mâini, privește ecranul
  0:21,4  vârtej de scântei albastre și galbene iese din ecran; Maria își ridică sprâncenele, ochii se măresc; gura ÎNCHISĂ
  0:21,8  Kooli e pe masă, în stânga tabletei, cu fața spre Maria; ridică mâna dreaptă și salută; începe replica
  0:23,0  Kooli arată cu degetul arătător stâng spre ecran
  0:23,9  Kooli termină replica, zâmbește cu gura închisă, flacăra tremură
  0:24,0  Maria râde fără sunet: umerii se ridică, ochii mijiți, gura închisă

🎥 Imagine: 35 mm, la înălțimea ochilor Mariei, dolly-in lent 10 cm; 16:9, Maria pe centru
💡 Lumini: lumină de fereastră 5600 K din stânga; rim light albastru de la Kooli pe obrazul drept al Mariei
🧸 Animație: (ca mai sus, plus postura fiecăruia)
🏠 Scenografie: masa joasă albă din sufragerie, cana cu creioane colorate în dreapta
🔊 Sunet: 0:21,4 efect „sclipit”; muzica continuă la −12 dB
✂️ Montaj: pe ecranul verde, captura „Ideea zilei: Culorile”; fără text pe ecran; tăietură simplă
🍌 Nano Banana:
  START: (prompt în engleză)
  FINAL: (prompt în engleză)
  MIȘCARE: (prompt în engleză, pentru imagine→video, cu: Only Kooli's mouth moves...)
  NEGATIVE: humans talking, open mouths on humans, extra fingers, text, letters, logos, brand names, scary, fire, smoke
```

## 11. Promptul de bază (se lipește la începutul fiecărui prompt de cadru)

> 3D animated family-movie style, soft rounded shapes, warm cinematic lighting, gentle depth of field, 16:9, the
> important action kept inside the central vertical 9:16 area. **Kooli** (use the attached reference exactly): a
> 45 cm tall friendly royal-blue flame character with a glossy soft body, three flame tips sweeping up to the left
> with a thin glowing light-blue outline, round thick golden-yellow glasses, big blue eyes, the word "Kooli" written in
> yellow script on his belly, a small gold shield badge on his left chest (on the viewer's right when he faces us), above the "Kooli" lettering, exactly as in the reference, blue gloves with yellow cuffs, blue sneakers with
> yellow soles and laces. No hair, no ears, no nose, no clothes. He is not real fire: no burning, no smoke.
> Humans are stylised 3D animated Romanian people in the same style. Screens are plain bright green for compositing.
> No text, no letters, no logos, no brands.

## 12. Ce predă fiecare script

Un fișier pe reclamă, în `docs/reclame/`:
1. **Ideea în 2 rânduri** și **mesajul principal** pentru cine o vede.
2. **Tabelul scenelor** (scenă, timp, ce vede părintele/educatoarea/directorul, ce aude).
3. **Scriptul audio complet** (toate replicile lui Kooli și ale naratorului, cu timpi), numărat: **80–100 de secunde**,
   niciodată peste 2 minute. Ritmul vocii: ~2,3 cuvinte pe secundă.
4. **Cadrele**, fiecare după șablonul de la §10, numerotate, cu timpi la zecimea de secundă, fără goluri între ele.
5. **Lista capturilor din aplicație** de făcut pentru montaj (pagina, contul demo, ce se vede).
6. **Lista textelor de pe ecran** (exact, cu diacritice, timpi, poziție).
7. **Cadrul final** (siglele, promisiunea, oferta doar la școli; **fără adresă**: Flavian nu a ales-o).
8. **Verificarea regizorului**: tabel cadru → cine vorbește → buzele cui se mișcă → câți oameni sunt în cadru și toți
   au „gura închisă” scris. Niciun cadru fără acest rând.
