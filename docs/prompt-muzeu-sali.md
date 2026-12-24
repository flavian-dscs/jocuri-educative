# Prompt pentru pozele din celelalte 7 săli ale Muzeului meu

> **Pentru exponatele noi (v129, ~1.500 de desene) vezi `docs/prompt-muzeu-poze/`**: acolo ChatGPT le și comprimă.
> Fișierul acesta a fost pentru primele 84 de poze (gata).

Pentru ChatGPT (generare de imagini), la fel ca la dinozauri (`docs/prompt-dinozauri-muzeu.md`).
Se trimite întâi **regula de stil**, apoi exponatele **câte 4–5 o dată** („Fă imaginile 1–5”).
Fiecare poză se salvează cu numele din paranteză (ex. `zimbrul.png`), ca să o pun direct pe fișa exponatului
(câmpul `img` din `public/js/muzeu/<sala>.json`; pozele merg în `public/img/muzeu/<sala>/`).

7 săli × 12 exponate = **84 de poze**. Descrierile urmează datele din fișele exponatelor.

**Oamenii reali** (Traian Vuia, Aurel Vlaicu, Petrache Poenaru, Dumitru Prunariu, Hermann Oberth) nu sunt desenați
la față: un chip inventat de AI nu le-ar semăna. Poza arată invenția sau misiunea lor.

---

## 1. Regula de stil (o dată, la început)

```
Vreau o serie de ilustrații pentru un muzeu dintr-o aplicație educativă pentru copii de 6–11 ani. Sălile sunt: Animalele lumii, Lumea plantelor, Roci și cristale, Spațiul, Invențiile, Arheologia și Satul de demult. Totul trebuie să fie CÂT MAI APROAPE DE ADEVĂR: animale, plante, roci, obiecte și locuri reale, desenate corect (forme, culori, proporții, materiale), nu ca în desenele animate.

Reguli pentru FIECARE imagine:
- un singur subiect principal, întreg și ușor de recunoscut, în centru, ocupând cam 80% din imagine;
- stil ilustrație realistă, pictată, luminoasă și prietenoasă, aceeași în toată seria;
- animalele calme (stau, merg, mănâncă, se uită), fără sânge, fără pradă ucisă, fără gura larg deschisă, nimic înfricoșător;
- fundal simplu și deschis la culoare, cu doar un indiciu din locul în care trăiește sau se găsește subiectul;
- fără text, litere, cifre, etichete sau logo-uri (scrierile vechi de pe obiecte apar doar ca linii gravate, care nu se pot citi);
- fără chipuri de oameni reali, cunoscuți; dacă apar oameni, sunt mici, din spate sau din profil, ca parte a scenei;
- format pătrat 1024×1024.

Îți dau exponatele câte 4–5. Fă câte o imagine separată pentru fiecare.
```

## 2. Exponatele (84)

### 🐾 Animalele lumii (sala `animale`)

```
1. Zimbrul (zimbrul): bizon european, cam 1,8 m la umăr și până la 900 kg; blană maro-închis, cocoașă pe umeri, coarne scurte curbate în sus, barbă scurtă. Stă într-o pădure de foioase din România, toamna.
2. Ursul brun (ursul-brun): urs brun din Carpați, cam 300 kg, blană maro, cocoașă de mușchi pe umeri, gheare lungi. Merge liniștit pe patru picioare printre afine, într-o pădure de munte.
3. Lupul (lupul): lup cenușiu din Carpați, cât un câine ciobănesc mare; blană gri cu nuanțe maronii și crem, coadă stufoasă ținută jos, urechi drepte. Stă pe o pantă cu zăpadă, la marginea unei păduri de brad.
4. Elefantul african (elefantul-african): elefant african de savană, peste 3 m înălțime, urechi FOARTE mari în formă de Africa, doi colți, spate ușor lăsat în mijloc, trompa cu două „degete” la vârf. În savană, lângă un arbore de acacia.
5. Pelicanul comun (pelicanul-comun): pelican comun alb, cu nuanță rozalie, cioc lung cu sac galben-portocaliu sub el, aripi mari cu vârfuri negre (se văd în zbor). Plutește pe apa Deltei Dunării, printre stuf.
6. Barza albă (barza-alba): barză albă cu vârful aripilor negru, cioc lung și picioare lungi roșii. Stă într-un cuib mare de crengi, pe un stâlp dintr-un sat românesc, vara.
7. Pinguinul imperial (pinguinul-imperial): pinguin imperial adult, înalt cam de 1,1 m: spate negru, burtă albă, pete galben-portocalii pe laturile gâtului, cioc lung cu dungă portocalie. Pe gheața Antarcticii, eventual cu un pui gri pufos lângă picioare.
8. Balena albastră (balena-albastra): balenă albastră sub apă, corp foarte lung și subțire, gri-albăstrui cu pete deschise, cap lat și turtit, înotătoare dorsală foarte mică, aproape de coadă. Ape albastre, lumină din suprafață.
9. Morunul (morunul): morun (Huso huso), pește mare din Dunăre și Marea Neagră: corp lung, cenușiu, cu rânduri de plăci osoase pe spate și pe laturi, bot scurt și ascuțit, mustăți sub bot, gură mare în formă de semilună, coadă cu lobul de sus mai lung. Înoată aproape de fundul nisipos al râului.
10. Caracatița (caracatita): caracatiță comună, maro-roșcată, cu opt brațe pline de ventuze, ochi mari. Stă pe fundul mării, printre stânci și scoici.
11. Cameleonul (cameleonul): cameleon pe o creangă: ochi bombați care se mișcă separat, degete lipite câte două-trei ca un clește, coadă răsucită în spirală în jurul crengii, culori verzi cu pete mai deschise. Pădure din Madagascar.
12. Albina meliferă (albina-melifera): o albină lucrătoare (meliferă), văzută de aproape pe o floare: corp cu dungi maronii-aurii, perișori, două perechi de aripi transparente, coșulețe de polen galben pe picioarele din spate.
```

### 🌿 Lumea plantelor (sala `plante`)

```
13. Stejarul (stejarul): un stejar bătrân și mare, singur pe o pajiște, coroană largă, frunze cu margini lobate; în colț, aproape, câteva ghinde cu „căciuliță”.
14. Bradul (bradul): brad alb din Carpați: trunchi drept, ramuri în etaje, ace verzi, conuri care stau DREPTE în sus pe ramuri, ca niște lumânări. Pe un versant de munte.
15. Sequoia gigant (sequoia-gigant): un sequoia gigant în munții Sierra Nevada: trunchi uriaș, roșcat, cu scoarță groasă și brăzdată; pentru mărime, la baza trunchiului se vede un om foarte mic, din spate.
16. Ghiocelul (ghiocelul): câțiva ghiocei albi cu clopoței aplecați (trei petale mari exterioare, cele mici cu pată verde), care ies prin zăpada care se topește, la marginea unei păduri.
17. Floarea de colț (floarea-de-colt): floare de colț pe o stâncă de munte (Bucegi): o „stea” de frunzulițe albe-argintii, pufoase, ca de pâslă, cu flori mici galbene în mijloc.
18. Floarea-soarelui (floarea-soarelui): o floare-soarelui înaltă, cu petale galbene și mijlocul mare, maro, plin de semințe; în fundal, un câmp de floarea-soarelui, vara.
19. Grâul (graul): un snop sau câteva spice de grâu auriu, copt, cu boabe și țepi; în fundal, un lan întins de câmpie (Bărăgan), cer de vară.
20. Cartoful (cartoful): o tufă de cartof scoasă din pământ: frunze verzi și flori albe-violet sus, iar jos, la rădăcini, mai mulți cartofi (tuberculi) cu pământ pe ei.
21. Cactusul saguaro (cactusul-saguaro): un cactus saguaro înalt, cu brațe ridicate în sus, plin de spini, în deșertul Sonora, la apus.
22. Capcana lui Venus (capcana-lui-venus): planta carnivoră capcana lui Venus, de aproape: frunze-capcană ca două valve, roșii pe dinăuntru, cu „gene” verzi pe margine; o muscă se apropie. Mlaștină cu mușchi.
23. Bambusul (bambusul): o pădure deasă de bambus verde, tulpini înalte cu noduri, frunze lungi și înguste; un urs panda mic stă jos și mănâncă o tulpină.
24. Ciuperca (ciuperca): câteva ciuperci de pădure, maronii (de exemplu hribi), pe frunze căzute și mușchi, lângă un trunchi putrezit. Nu ciuperci roșii cu buline, ca să nu pară bune de cules.
```

### 💎 Roci și cristale (sala `roci`)

```
25. Granitul (granitul): o bucată de granit lustruit pe o parte: boabe de culoare gri, roz și alb, cu pete negre; în fundal, stânci rotunjite de granit din Munții Măcinului.
26. Marmura (marmura): un bloc de marmură albă, cu vinișoare gri, și alături o statuie mică, simplă, sculptată din aceeași marmură.
27. Sarea gemă (sarea-gema): cristale de sare gemă în formă de cubulețe, transparente spre alb; în fundal, pereții dungați ai unei saline (ca Salina Turda).
28. Cuarțul și ametistul (cuartul-si-ametistul): un grup de cristale de cuarț transparente cu șase fețe și, alături, o geodă deschisă plină de cristale mov de ametist.
29. Diamantul (diamantul): un diamant brut, ca un cristal octaedric (două piramide lipite la bază), pe o rocă întunecată, iar lângă el un diamant șlefuit care sclipește.
30. Aurul (aurul): o pepită de aur natural și câteva fire de aur pe o bucată de cuarț alb, lângă un pârâu de munte (Munții Apuseni).
31. Cărbunele (carbunele): bucăți de cărbune negru, lucios, iar într-una se vede amprenta unei frunze de ferigă străveche; în fundal, desen palid al unei păduri de ferigi uriașe dintr-o mlaștină străveche.
32. Piatra ponce (piatra-ponce): o piatră ponce gri-deschis, plină de găurele ca un burete, care plutește pe apă într-un vas de sticlă.
33. Cristalele din Naica (cristalele-din-naica): interiorul Peșterii Cristalelor din Mexic: stâlpi uriași de gips alb-lăptos, lungi de mai mulți metri, încrucișați prin peșteră; un explorator mic, în costum portocaliu, din spate, pentru mărime.
34. Chihlimbarul (chihlimbarul): o bucată de chihlimbar galben-auriu, translucidă, prin care se vede o furnică veche prinsă înăuntru; lumina trece prin ea.
35. Stalactitele și stalagmitele (stalactitele-si-stalagmitele): o peșteră luminată cald (ca Peștera Urșilor): stalactite care atârnă din tavan și stalagmite care cresc din podea, unele unite în coloane, o picătură de apă pe vârful unei stalactite.
36. Vulcanii Noroioși (vulcanii-noroiosi): Vulcanii Noroioși de la Berca: conuri mici de noroi gri, crăpat, cu bule de noroi rece la vârf, peisaj sec, fără plante, ca pe Lună.
```

### 🚀 Spațiul (sala `spatiu`)

```
37. Soarele (soarele): Soarele văzut prin telescop, în spațiul negru: o sferă galben-portocalie, cu suprafața granulată, câteva pete solare închise și o protuberanță în formă de arc pe margine.
38. Calea Lactee (calea-lactee): Calea Lactee pe cerul de noapte, ca o bandă albicioasă de stele, deasupra unor dealuri întunecate cu o căsuță; NU galaxia văzută din afară.
39. Pământul (pamantul): Pământul văzut din spațiu: oceane albastre, continente (se vede Europa și Africa), nori albi spirali, gheață la Polul Nord.
40. Marte (marte): planeta Marte din spațiu: roșie-portocalie, cu calota de gheață albă la un pol și marele canion Valles Marineris ca o cicatrice.
41. Jupiter (jupiter): planeta Jupiter: dungi crem, maro și portocalii, cu Marea Pată Roșie; aproape, una sau două luni mici.
42. Saturn (saturn): planeta Saturn, galben-pal, cu inelele mari și late, ușor înclinate, cu o umbră pe inele.
43. Luna (luna): Luna plină din spațiu: gri, cu „mări” întunecate și cratere luminoase; mic, în colț, Pământul albastru.
44. Cometa Halley (cometa-halley): cometa Halley pe cerul plin de stele: un nucleu mic și strălucitor cu o coadă lungă de gaz și praf, întinsă în direcția opusă Soarelui.
45. Stația Spațială Internațională (statia-spatiala-internationala): Stația Spațială Internațională deasupra Pământului: module albe lungi, panouri solare mari, aurii-arămii, întinse ca niște aripi.
46. Dumitru Prunariu, primul român în spațiu (dumitru-prunariu): nava Soiuz 40 (verde-gri, cu panouri solare ca două aripi) în momentul în care se apropie de stația spațială Saliut 6, deasupra Pământului, anul 1981. Fără oameni la vedere.
47. Apollo 11 (apollo-11): modulul lunar „Eagle” al misiunii Apollo 11 pe suprafața Lunii: corp auriu și argintiu, patru picioare cu talpă rotundă; un astronaut mic, în costum alb, din spate, lângă un steag; urme de bocanci în praful gri; cerul negru.
48. Hermann Oberth (hermann-oberth): un birou de profesor de la anii 1920, cu cărți, un compas și o machetă de rachetă subțire; pe o tablă, schița unei rachete în zbor, fără litere și fără cifre. Fără om la vedere.
```

### 💡 Invențiile (sala `inventii`)

```
49. Roata (roata): o roată veche din lemn plin (din scânduri prinse între ele, cu o gaură pentru osie în mijloc), lângă un car simplu de lemn tras de un bou, peisaj de acum 5.500 de ani.
50. Hârtia (hartia): un meșter chinez de demult (din spate) ridică din apă o sită cu o foaie subțire de hârtie umedă; alături, coli de hârtie puse la uscat.
51. Tiparul lui Gutenberg (tiparul-lui-gutenberg): presa de tipar din lemn a lui Gutenberg (cu șurub mare), o tavă cu litere mici de metal și o pagină proaspăt tipărită (rândurile ca linii negre care nu se pot citi), atelier din jurul anului 1450.
52. Busola (busola): o busolă veche: un ac magnetic care plutește într-un bol cu apă, sau o busolă de alamă cu cadran; lângă ea, o hartă veche (fără scris lizibil).
53. Becul electric (becul-electric): un bec electric de demult, de sticlă, cu filamentul aprins, alături de un bec LED de azi.
54. Telefonul (telefonul): un telefon vechi, de la sfârșitul anilor 1800 (de lemn, cu receptor separat și manivelă) și, alături, un telefon mobil de azi, cu ecranul stins.
55. Bicicleta (bicicleta): „mașina de alergat” a lui Karl Drais din 1817: bicicletă de lemn, FĂRĂ pedale, cu două roți de lemn și ghidon, iar mic, în fundal, o bicicletă modernă cu o cască de protecție atârnată de ghidon.
56. Avionul (avionul): avionul Wright Flyer al fraților Wright, în primul zbor din 1903: biplan de lemn și pânză albă, cu două elice, deasupra dunelor de nisip de la Kitty Hawk.
57. Internetul (internetul): Pământul înconjurat de linii luminoase care leagă calculatoare, telefoane și tablete din toată lumea, ca o plasă de lumini.
58. Traian Vuia (traian-vuia): avionul „Vuia I” din 1906: aparat de zbor cu o singură aripă mare, ca de liliac, cadru de metal, patru roți de bicicletă și o elice în față, decolând de pe un câmp de lângă Paris. Pilotul mic și din spate, fără față.
59. Aurel Vlaicu (aurel-vlaicu): avionul „Vlaicu II”: aripa lungă și îngustă, coada ca o săgeată, fuselaj ca un schelet de țevi, o elice în față și una în spate, zburând deasupra unui câmp cu oameni mici care privesc, anul 1910.
60. Petrache Poenaru (petrache-poenaru): „condeiul portăreț” inventat de Petrache Poenaru în 1827: o pană de gâscă cu un rezervor de cerneală prins de ea (stiloul de demult), pe o masă de lemn, lângă o călimară și o foaie cu rânduri care nu se pot citi.
```

### 🏺 Arheologia (sala `arheologie`)

```
61. Toporul de piatră (toporul-de-piatra): un topor de piatră cioplită din cremene (silex), cu margini ascuțite, legat cu fâșii de piele de un mâner de lemn; pe o piatră, lângă un foc de tabără preistoric.
62. Picturile din peșteri (picturile-din-pesteri): perete de peșteră cu picturi preistorice: cai, bouri și cerbi desenați cu cărbune și ocru roșu-galben, luminați de o torță.
63. Gânditorul de la Hamangia (ganditorul-de-la-hamangia): statueta „Gânditorul” din lut ars, de culoare cărămizie-închisă: un om așezat pe un scăunel, cu coatele pe genunchi și capul sprijinit în mâini; stilizat, cu fața simplă. Pe un soclu de muzeu.
64. Vasele pictate de la Cucuteni (vasele-de-la-cucuteni): trei vase de lut cu forme rotunjite, pictate cu spirale și benzi în roșu, alb și negru, într-o vitrină de muzeu.
65. Masca de aur a lui Tutankamon (masca-lui-tutankamon): masca funerară a lui Tutankamon: aur strălucitor, dungi albastre pe acoperământul capului, cobra și vulturul pe frunte, barbă împletită, guler lat colorat. Pe fond întunecat de muzeu.
66. Piatra din Rosetta (piatra-din-rosetta): Piatra din Rosetta: lespede de piatră gri-închis, cu colțurile rupte, acoperită cu trei părți de scriere gravată (sus semne-imagini, la mijloc și jos rânduri mărunte), toate ca linii care nu se pot citi. În muzeu.
67. Armata de teracotă (armata-de-teracota): rânduri de soldați de lut ars, de mărime naturală, cafenii, cu armuri și coafuri diferite, în gropile săpate din China; câțiva cai de teracotă.
68. Brățările dacice de aur (bratarile-dacice): o brățară dacică de aur, în spirală, cu capetele în formă de cap de animal (protome), pe catifea întunecată.
69. Sarmizegetusa Regia (sarmizegetusa-regia): sanctuarul de la Sarmizegetusa Regia: cercuri de stâlpi și discuri de piatră (sanctuarul rotund mare) și „soarele de andezit”, pe o terasă de munte, înconjurată de păduri de fag.
70. Columna lui Traian (columna-lui-traian): Columna lui Traian din Roma: stâlp înalt de marmură albă, cu o bandă sculptată în spirală plină de personaje mici, pe un soclu; cer albastru.
71. Tezaurul de la Pietroasele (tezaurul-de-la-pietroasele): piese din tezaurul de la Pietroasele („Cloșca cu puii de aur”): fibula mare de aur în formă de vultur, cu pietre colorate, o tavă de aur și o cană, pe catifea.
72. Uneltele arheologului (uneltele-arheologului): pe marginea unei gropi de săpătură cu straturi de pământ: o pensulă, o mistrie, o sită, o riglă și un carnețel deschis, iar în pământ, un ciob de vas pe jumătate descoperit.
```

### 🏡 Satul de demult (sala `satul`)

```
73. Casa țărănească (casa-taraneasca): o casă țărănească veche, de lemn, cu prispă (cerdac) în față, stâlpi sculptați, acoperiș înalt de șindrilă și o curte cu gard de nuiele.
74. Fântâna cu cumpănă (fantana-cu-cumpana): o fântână cu cumpănă la câmpie: o prăjină lungă de lemn sprijinită pe un stâlp, la un capăt o piatră grea, la celălalt găleata atârnată deasupra ghizdurilor de lemn.
75. Poarta maramureșeană (poarta-maramureseana): o poartă maramureșeană mare din lemn de stejar, sculptată cu funie răsucită și rozete, cu acoperiș mic de șindrilă deasupra.
76. Muzeul Satului (muzeul-satului): o alee din Muzeul Satului din București: case vechi din toată țara, o biserică de lemn cu turn înalt și o moară de vânt, lângă un lac.
77. Războiul de țesut (razboiul-de-tesut): un război de țesut din lemn, într-o odaie țărănească, cu un covor (scoarță) cu modele geometrice colorate, pe jumătate țesut.
78. Furca și fusul (furca-si-fusul): o furcă de tors din lemn sculptat, cu un caier de lână albă, și un fus cu fir răsucit; sprijinite lângă o laviță acoperită cu o țesătură.
79. Moara de apă (moara-de-apa): o moară de apă mică, din lemn (ca la Rudăria), pe un pârâu de munte, cu apa care curge pe jgheab.
80. Plugul tras de boi (plugul-tras-de-boi): doi boi albi sub jug, care trag un plug de lemn cu brăzdar de fier și fac brazde într-un câmp, primăvara; plugarul mic, din spate.
81. Ia românească (ia-romaneasca): o ie românească albă, pe un manechin sau așezată frumos: cusături colorate (roșu, negru, cu puțin galben) pe umeri (altiță), pe piept și pe mâneci.
82. Opincile (opincile): o pereche de opinci de piele, cu vârful ridicat, legate cu nojițe lungi, alături de obiele de lână.
83. Ouăle încondeiate (ouale-incondeiate): ouă încondeiate din Bucovina, cu modele fine geometrice în roșu, galben și negru; alături, o chișiță (condei mic) și o lumânare de ceară.
84. Colindul și Plugușorul (colindul-si-plugusorul): seară de iarnă cu zăpadă la sat: un grup de copii în haine tradiționale de iarnă (cojoace, căciuli), văzuți din spate sau de la distanță, merg cu colinda la o casă cu fereastră luminată; unul duce un buhai (o putină cu păr de cal), altul clopoței.
```

## 3. Ce se întâmplă după

- Le pun în `public/img/muzeu/<sala>/<nume>.webp`, micșorate la 640 px.
- Pe fiecare exponat completez câmpul `img`: fișa, vitrina și jocurile sălii arată poza în loc de emoji.
- Cele lipsă rămân cu emoji până vin.
