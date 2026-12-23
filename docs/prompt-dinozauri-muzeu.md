# Prompt pentru pozele din sala dinozaurilor (Muzeul meu)

Pentru ChatGPT (generare de imagini). Se trimite întâi **regula de stil**, apoi speciile **câte 4–5 o dată**
(„Fă imaginile 1–5”). Fiecare poză se salvează cu numele din paranteză (ex. `t-rex.png`), ca să le pun
direct pe fișele speciilor. **Gata (23 dec.):** toate cele 40 sunt în `public/img/muzeu/dinozauri/<id>.webp`
(640 px) și apar singure pe fiecare specie din `public/js/dinozauri/specii.json`.

Descrierile urmează ce se știe azi din fosile (pene la raptori, buze la T. rex, coada-vâslă la Spinosaurus etc.).

---

## 1. Regula de stil (o dată, la început)

```
Vreau o serie de ilustrații științifice (paleoart) pentru sala dinozaurilor dintr-o aplicație educativă pentru copii de 6–11 ani. Trebuie să fie CÂT MAI APROAPE DE CE ȘTIU AZI PALEONTOLOGII, nu ca în filme.

Reguli pentru FIECARE imagine:
- un singur animal, întreg (de la vârful botului la vârful cozii), văzut din profil sau trei-sferturi, în poziția corectă științific (coada ținută în aer, nu târâtă pe jos; corpul orizontal la teropode);
- proporții, pene, solzi, creste și număr de degete corecte după fosilele cunoscute; culorile să fie naturale și plauzibile (ca la animalele de azi), cu excepția speciilor la care culoarea e cunoscută;
- stil realist, pictat, luminos și prietenos: animalul calm (merge, stă, se uită), fără sânge, fără pradă ucisă, fără gura larg deschisă în răget, nimic înfricoșător;
- fundal simplu și deschis la culoare, cu doar un indiciu din mediul în care trăia (plante din epoca lui, apă, nisip), ca animalul să se vadă clar;
- fără oameni, fără text, litere, etichete sau logo-uri;
- format pătrat 1024×1024, animalul ocupă cam 80% din imagine.

Îți dau speciile câte 4–5. Fă câte o imagine separată pentru fiecare.
```

## 2. Speciile (40)

```
1. Tyrannosaurus rex (t-rex): teropod uriaș de 12 m, America de Nord, acum 68–66 mil. ani. Cap mare și lat, BUZE care acoperă dinții când gura e închisă, ochi orientați înainte, brațe foarte scurte cu 2 degete, picioare puternice, corp orizontal, coada ridicată. Piele cu solzi mici; eventual câteva fire fine pe spate.
2. Triceratops (triceratops): 9 m, America de Nord. Merge pe 4 picioare, cioc ca de papagal, 2 coarne lungi deasupra ochilor și unul scurt pe nas, guler de os solid (fără găuri), cu mici zimți pe margine. Solzi mari, rotunjiți.
3. Stegosaurus (stegosaurus): 8 m, Jurasic, America de Nord. Cap mic și jos, două rânduri de plăci de os ALTERNANTE pe spate, 4 țepi lungi la capătul cozii, picioarele din față mai scurte decât cele din spate.
4. Brachiosaurus (brachiosaurus): 22 m, Jurasic. Picioarele din FAȚĂ mai lungi decât cele din spate, umerii sus, gâtul ținut ridicat ca la girafă, coadă relativ scurtă, cap mic cu o cocoașă deasupra nasului.
5. Diplodocus (diplodocus): 26 m, Jurasic. Gât foarte lung ținut aproape orizontal, coadă foarte lungă și subțire ca un bici, un rând de țepi mici moi de-a lungul spatelui, cap mic și lung, picioare ca niște coloane.
6. Velociraptor (velociraptor): DOAR 2 m lungime cu tot cu coada (cât un curcan mare), 15 kg, Mongolia. ACOPERIT CU PENE, cu pene lungi pe brațe ca niște aripi scurte, coadă cu pene, bot lung și îngust, gheară mare și curbată ridicată pe al doilea deget al fiecărui picior.
7. Spinosaurus (spinosaurus): 14 m, nordul Africii, lângă un râu. Bot lung și îngust ca de crocodil, o „velă” înaltă pe spate, picioare din spate scurte, coadă înaltă și turtită lateral ca o vâslă (pentru înot), gheare mari la mâini. Pe jumătate în apă.
8. Ankylosaurus (ankylosaurus): 7 m, America de Nord. Corp lat și jos, acoperit cu plăci de os și țepi scurți pe laterale, cap lat cu coarne mici la colțuri, cioc, măciucă grea de os la capătul cozii.
9. Parasaurolophus (parasaurolophus): 9 m, America de Nord. Dinozaur cu cioc de rață și o creastă lungă, tubulară, curbată spre spate pe cap. Merge pe 4 sau 2 picioare.
10. Pachycephalosaurus (pachycephalosaurus): 4,5 m. Merge pe 2 picioare, cap cu o cupolă groasă de os, înconjurată de mici țepi și noduri, cioc mic.
11. Iguanodon (iguanodon): 10 m, Europa (Belgia). Poate sta pe 4 picioare sau pe 2, cioc, o ȚEAPĂ conică în loc de degetul mare la fiecare mână, cap lung ca de cal. (NU sprijinit pe coadă ca un trepied.)
12. Allosaurus (allosaurus): 9 m, Jurasic. Teropod mai suplu decât T. rex, cu 2 creste mici de os deasupra ochilor, brațe mai lungi cu 3 degete și gheare mari.
13. Argentinosaurus (argentinosaurus): titanozaur de ~35 m, America de Sud. Corp masiv, gât lung, coadă lungă, picioare ca niște coloane; ca să se vadă cât de uriaș e, câțiva copaci mici la picioarele lui.
14. Patagotitan mayorum (patagotitan): titanozaur de ~35 m, Argentina. Asemănător, cu gâtul ținut în sus, spate larg.
15. Giganotosaurus (giganotosaurus): 12,5 m, Argentina. Teropod uriaș cu cap lung și jos, dinți subțiri ca niște lame (gura închisă), brațe scurte cu 3 degete.
16. Therizinosaurus (therizinosaurus): 10 m, Mongolia. Teropod ierbivor, ACOPERIT CU PENE, burtă mare, gât lung, cap mic cu cioc, brațe lungi cu 3 gheare uriașe (până la 50 cm) ca niște coase, stă pe 2 picioare.
17. Carnotaurus (carnotaurus): 8 m, Argentina. Cap scurt cu 2 coarne groase deasupra ochilor, brațe minuscule, picioare lungi de alergător, piele cu rânduri de solzi mari și umflături pe laterale.
18. Compsognathus (compsognathus): 1 m (cât o găină), Germania. Mic și suplu, cap mic cu dinți mici, coadă lungă, corp cu puf fin.
19. Microraptor (microraptor): 80 cm, China. 4 „aripi”: pene lungi pe brațe ȘI pe picioare, coadă cu evantai de pene la capăt. Culoare CUNOSCUTĂ: negru lucios, cu reflexe albastre, ca la corb. Pe o creangă.
20. Oviraptor (oviraptor): 1,6 m, Mongolia. Acoperit cu pene, cioc puternic fără dinți, o creastă pe cap, brațe cu pene, așezat liniștit pe un cuib cu ouă, cu brațele întinse peste ele (cum a fost găsit fosil).
21. Maiasaura (maiasaura): 9 m, America de Nord. Dinozaur cu cioc de rață, fără creastă mare (doar o mică ridicătură deasupra ochilor), lângă un cuib rotund de pământ cu pui mici.
22. Protoceratops (protoceratops): 2 m (cât o oaie), Mongolia. Merge pe 4 picioare, cioc de papagal, guler mic de os, FĂRĂ coarne adevărate. Deșert.
23. Gallimimus (gallimimus): 6 m, Mongolia. Seamănă cu un struț: gât lung, cap mic cu cioc fără dinți, picioare lungi de alergător, ACOPERIT CU PENE.
24. Dilophosaurus (dilophosaurus): 7 m, Jurasic timpuriu. Teropod suplu cu 2 creste subțiri și paralele pe cap. FĂRĂ guler în jurul gâtului și fără să scuipe (asta e doar în filme).
25. Coelophysis (coelophysis): 3 m, Triasic, America de Nord. Foarte suplu, gât lung și subțire, cap îngust, brațe cu degete, coadă lungă, puf fin pe corp.
26. Plateosaurus (plateosaurus): 7 m, Triasic, Germania. Merge pe 2 picioare, gât lung, cap mic, mâini cu o gheară mare la degetul mare.
27. Deinonychus (deinonychus): 3,4 m, America de Nord. Mai mare decât Velociraptor, ACOPERIT CU PENE, pene lungi pe brațe, gheară mare curbată pe fiecare picior.
28. Baryonyx (baryonyx): 8 m, Anglia. Bot lung ca de crocodil, cu o mică creastă pe nas, o gheară foarte mare la degetul mare de la mână, la marginea unui râu.
29. Edmontosaurus (edmontosaurus): 12 m, America de Nord. Cioc lat de rață, și o CREASTĂ MOALE de piele pe cap, ca la cocoș (cunoscută din fosile cu piele). Merge pe 4 sau 2 picioare.
30. Styracosaurus (styracosaurus): 5,5 m. Pe 4 picioare, un corn lung pe nas, guler cu 4–6 țepi lungi pe margine, cioc.
31. Archaeopteryx (archaeopteryx): 50 cm, Germania (Jurasic), pe o creangă. Pasăre-dinozaur: aripi cu pene și 3 gheare la fiecare aripă, coadă lungă osoasă cu pene, botul cu dinți mici. Penele aripilor, negre mate.
32. Magyarosaurus dacus (magyarosaurus): titanozaur „pitic” de doar 6 m, de pe insula Hațeg (România de azi). Gât lung, corp mic pentru un sauropod, pe o insulă cu ferigi și conifere.
33. Telmatosaurus transsylvanicus (telmatosaurus): 5 m, Hațeg (România). Dinozaur cu cioc de rață, simplu, fără creastă, lângă o mlaștină.
34. Zalmoxes (zalmoxes): 2,5 m, Hațeg (România). Mic ierbivor pe 2 picioare, cap triunghiular cu cioc, corp scund.
35. Balaur bondoc (balaur-bondoc): 2 m, Hațeg (România). Rudă a păsărilor, ACOPERIT CU PENE, corp îndesat, picioare scurte și puternice, câte DOUĂ gheare mari pe fiecare picior, brațe cu pene.
36. Pteranodon (pteranodon): reptilă zburătoare, NU dinozaur. Anvergura 6 m, cioc lung FĂRĂ dinți, creastă lungă spre spate, corp acoperit cu un puf fin, aripi din piele. Zboară deasupra mării.
37. Quetzalcoatlus (quetzalcoatlus): reptilă zburătoare uriașă, NU dinozaur. Anvergura 10 m; PE PĂMÂNT, înaltă cât o girafă, merge în 4 „picioare” (aripile strânse), gât lung și cioc foarte lung fără dinți. Lângă ea, un copac pentru mărime.
38. Hatzegopteryx thambema (hatzegopteryx): reptilă zburătoare uriașă de pe insula Hațeg (România), NU dinozaur. Anvergura ~10 m, cap foarte mare și lat, gât SCURT și gros, stă pe pământ cu aripile strânse.
39. Mosasaurus (mosasaurus): reptilă marină, NU dinozaur. 13 m, în apă. Corp lung de șopârlă marină, 4 înotătoare, coada cu o înotătoare în formă de semilună (lobul îndoit în jos), fălci lungi, gura închisă.
40. Elasmosaurus (elasmosaurus): reptilă marină, NU dinozaur. 10 m, în apă. Gât foarte lung (cât jumătate din corp) ținut aproape drept înainte, NU ridicat ca la lebădă; cap mic, 4 înotătoare mari, coadă scurtă.
```
