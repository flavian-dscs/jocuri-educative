# 🏛️ Muzeul meu: promptul pentru desenele care lipsesc (1499)

Pentru ChatGPT (cu generare de imagini și cu Python/analiză de date pornite). ChatGPT face desenele **și le comprimă**:
640×640, WebP, câte o arhivă ZIP pe grup, cu numele exacte ale fișierelor. Le pun în aplicație cu
`node scripts/muzeu-importa-poze.mjs <sala> <arhiva.zip>`; până atunci exponatele apar cu emoji.

| Sala | Desene lipsă | Grupuri de câte 5 |
|---|---|---|
| 🦖 [Lumea dinozaurilor](dinozauri.md) | 171 | 35 |
| 🐾 [Animalele lumii](animale.md) | 188 | 38 |
| 🌿 [Lumea plantelor](plante.md) | 192 | 39 |
| 🏺 [Arheologia](arheologie.md) | 188 | 38 |
| 🚀 [Spațiul](spatiu.md) | 192 | 39 |
| 💎 [Roci și cristale](roci.md) | 189 | 38 |
| 🏡 [Satul de demult](satul.md) | 191 | 39 |
| 💡 [Invențiile](inventii.md) | 188 | 38 |
| **Total** | **1499** | |

## Pașii

1. Deschide **un chat nou pentru fiecare sală** (stilul rămâne același în toată sala).
2. Trimite întâi **regula de stil** de mai jos (cea pentru săli sau cea pentru dinozauri).
3. Apoi trimite **câte un grup pe mesaj**, din fișierul sălii (blocurile „Grupul 1”, „Grupul 2”…).
4. La fiecare grup, ChatGPT îți dă o arhivă ZIP (ex. `plante-grupul-3.zip`). Descarc-o.
5. Dacă o poză nu e bună (subiect greșit, text pe ea, chip de om real), scrie: „Refă imaginea 12, [ce să schimbe],
   apoi comprimă-o la fel și dă-mi doar fișierul ei”.
6. Trimite-mi arhivele (aici, în chat, sau toate odată la final) și le pun în aplicație.

**Dacă ChatGPT spune că nu poate comprima pozele pe care le-a desenat** (nu le vede din Python): descarcă PNG-urile
grupului, încarcă-le înapoi în același chat și scrie: „Comprimă aceste poze după regula de comprimare de la început;
numele fișierelor sunt, în ordine: …” (numele din paranteze ale grupului).

## Regula de stil pentru săli (animale, plante, arheologie, spațiu, roci, satul, invenții)

```
Vreau o serie de ilustrații pentru un muzeu dintr-o aplicație educativă pentru copii de 6–11 ani. Sălile sunt: Animalele lumii, Lumea plantelor, Roci și cristale, Spațiul, Invențiile, Arheologia și Satul de demult. Totul trebuie să fie CÂT MAI APROAPE DE ADEVĂR: animale, plante, roci, obiecte și locuri reale, desenate corect (forme, culori, proporții, materiale), nu ca în desenele animate.

Reguli pentru FIECARE imagine:
- un singur subiect principal, întreg și ușor de recunoscut, în centru, ocupând cam 80% din imagine;
- stil ilustrație realistă, pictată, luminoasă și prietenoasă, aceeași în toată seria;
- animalele calme (stau, merg, mănâncă, se uită), fără sânge, fără pradă ucisă, fără gura larg deschisă, nimic înfricoșător;
- plantele și ciupercile otrăvitoare se desenează în locul lor din natură, fără oameni care le culeg sau le mănâncă;
- fundal simplu și deschis la culoare, cu doar un indiciu din locul în care trăiește sau se găsește subiectul;
- fără text, litere, cifre, etichete sau logo-uri (scrierile vechi de pe obiecte apar doar ca linii gravate, care nu se pot citi);
- OAMENII REALI (inventatori, astronauți, savanți, arheologi, regi): NU le desena chipul, un chip inventat nu le-ar semăna. Arată invenția, descoperirea, locul sau misiunea lor; dacă apare un om, e mic, din spate sau din profil, fără față;
- fără steaguri, simboluri religioase în prim-plan sau scene de luptă; obiceiurile se arată ca sărbători, cu oameni mici sau din spate;
- descrierea fiecărui exponat are câteva date și un fapt: desenează SUBIECTUL corect după realitate, nu ilustra faptul;
- format pătrat 1024×1024 la generare (apoi îl comprimi, vezi mai jos).

COMPRIMAREA (foarte important, o faci TU, la fiecare grup):
După ce termini imaginile unui grup, folosește Python (instrumentul de analiză/cod) și pentru FIECARE imagine:
1. o redimensionezi la exact 640×640 pixeli (LANCZOS);
2. o salvezi ca WebP, calitate 80 (dacă iese peste 150 KB, scazi calitatea la 70);
3. îi dai EXACT numele din paranteza exponatului, cu extensia .webp (ex. „arinul.webp”), litere mici, fără spații, fără diacritice;
4. pui toate pozele grupului într-o arhivă ZIP, direct în rădăcina ei (fără dosare), numită „<sala>-grupul-<număr>.zip” (ex. „plante-grupul-3.zip”);
5. îmi dai linkul de descărcare al arhivei și o listă scurtă: numele fiecărui fișier și mărimea lui în KB.
Nu-mi trimite PNG-urile mari; vreau doar arhiva cu WebP-urile comprimate.

Îți dau exponatele câte 5, în grupuri numerotate. Fă câte o imagine separată pentru fiecare, apoi comprimarea.
```

## Regula de stil pentru dinozauri

```
Vreau o serie de ilustrații științifice (paleoart) pentru sala dinozaurilor dintr-o aplicație educativă pentru copii de 6–11 ani. Trebuie să fie CÂT MAI APROAPE DE CE ȘTIU AZI PALEONTOLOGII, nu ca în filme.

Reguli pentru FIECARE imagine:
- un singur animal, întreg (de la vârful botului la vârful cozii), văzut din profil sau trei-sferturi, în poziția corectă științific (coada ținută în aer, nu târâtă pe jos; corpul orizontal la teropode);
- proporții, pene, solzi, creste și număr de degete corecte după fosilele cunoscute; culorile naturale și plauzibile (ca la animalele de azi);
- pterozaurii nu sunt dinozauri: aripă de piele întinsă pe al patrulea deget, corp acoperit cu „puf”; reptilele marine (plesiozauri, ihtiozauri, mozazauri) sunt în apă;
- stil realist, pictat, luminos și prietenos: animalul calm (merge, stă, se uită), fără sânge, fără pradă ucisă, fără gura larg deschisă în răget, nimic înfricoșător;
- fundal simplu și deschis la culoare, cu doar un indiciu din mediul în care trăia (plante din epoca lui, apă, nisip);
- fără oameni, fără text, litere, etichete sau logo-uri;
- descrierea are câteva date și un fapt: desenează ANIMALUL corect, nu ilustra faptul;
- format pătrat 1024×1024 la generare (apoi îl comprimi, vezi mai jos), animalul ocupă cam 80% din imagine.

COMPRIMAREA (foarte important, o faci TU, la fiecare grup):
După ce termini imaginile unui grup, folosește Python (instrumentul de analiză/cod) și pentru FIECARE imagine:
1. o redimensionezi la exact 640×640 pixeli (LANCZOS);
2. o salvezi ca WebP, calitate 80 (dacă iese peste 150 KB, scazi calitatea la 70);
3. îi dai EXACT numele din paranteza exponatului, cu extensia .webp (ex. „arinul.webp”), litere mici, fără spații, fără diacritice;
4. pui toate pozele grupului într-o arhivă ZIP, direct în rădăcina ei (fără dosare), numită „<sala>-grupul-<număr>.zip” (ex. „plante-grupul-3.zip”);
5. îmi dai linkul de descărcare al arhivei și o listă scurtă: numele fiecărui fișier și mărimea lui în KB.
Nu-mi trimite PNG-urile mari; vreau doar arhiva cu WebP-urile comprimate.

Îți dau speciile câte 5, în grupuri numerotate. Fă câte o imagine separată pentru fiecare, apoi comprimarea.
```
