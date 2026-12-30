# 🍌 Reclama 5 · Școala: „O oră cu Elena” · documentul complet pentru Nano Banana

Pentru: **Flavian** (producător). Sursa: `docs/reclame/05-scoala.md` (scriptul) și `docs/reclame/00-biblia-regizorului.md`
(biblia). Documentul ăsta nu schimbă reclama: o desface în blocuri pe care le copiezi și le lipești, în ordine.
Durata: **98,0 s** (1:38,0), **31 de cadre**, 16:9 (1920×1080) cu zona sigură 9:16 (fereastra verticală de 608×1080 din centru).

**Schimbare hotărâtă de Flavian (30.12.2026):** în reclamă **nu apare sigla sKOOLvers**. Cadrul final are doar sigla
**sKOOLplay**, „**45 de zile gratuit pentru școli**” și „**Fără reclame, fără străini**”.

Regula numărul 1: **doar Kooli vorbește.** Elena, Andrei, Ana, Victor, Sorina și copiii au **gura închisă** în fiecare
imagine și în fiecare clip. Fiecare bloc de mai jos o scrie din nou, în engleză („MOUTH RULE”).

---

## 0. Cum lucrezi (pe scurt)

1. **Nano Banana face imagini, nu video.** Pentru fiecare cadru faci trei pași:
   - **START**: lipești blocul START (cu referințele atașate) și primești prima imagine a cadrului.
   - **FINAL**: lipești blocul FINAL și atașezi **și imaginea START aprobată** (plus aceleași referințe), ca ultima imagine să
     rămână identică, cu doar schimbările cerute.
   - **MIȘCARE**: într-un model imagine→video (de exemplu **Veo**, prin opțiunea cadru de început + cadru de final, sau **Kling**,
     cu imagine de start și imagine de final) încarci START și FINAL și lipești blocul MIȘCARE. Blocul MIȘCARE e doar pentru
     modelul video, nu pentru Nano Banana.
2. **Durata clipurilor.** Cadrele noastre au 2–4 s. Modelele video fac de obicei clipuri mai lungi (5 s sau 8 s). Alege cea
   mai scurtă durată pe care o are unealta; blocul MIȘCARE îi cere modelului să termine acțiunea în secundele noastre și apoi să
   stea pe loc. La montaj tai clipul exact la durata din script.
3. **Vocile se fac separat**, în **ElevenLabs** (capitolul 4): vocea lui Kooli din aplicație și vocea naratorului. Apoi faci
   **lip-sync doar pe Kooli**, cu o unealtă de lip-sync în care alegi fața lui. Dacă unealta mișcă și gura unui om, nu repari:
   refaci cadrul (sau, la montaj, iei din clipul cu lip-sync doar zona gurii lui Kooli).
4. **Textele, siglele și ecranele aplicației se pun la montaj, niciodată generate.** Toate ecranele sunt verzi în imagini;
   peste ele pui capturile reale (capitolul 5). Nano Banana nu scrie bine și nu poate copia aplicația.
5. **Ordinea de lucru:**
   1. pregătești referințele (capitolul 1): `kooli.png`, apoi fișele personajelor, apoi imaginile goale ale decorurilor;
   2. deschizi **o conversație nouă doar pentru reclama asta** și lipești **promptul de început** (capitolul 2), o singură dată;
   3. iei cadrele **în ordine**, de la 01 la 31: START → verifici → FINAL → verifici → treci la următorul; clipurile video le
      poți face după ce ai toate imaginile;
   4. **nu amesteci reclamele**: altă reclamă = altă conversație.
6. **Fiecare bloc e complet singur**: repetă stilul, personajele, decorul, lumina și regula gurii. Dacă Nano Banana „uită”
   ceva sau conversația se strică, deschizi una nouă, lipești promptul de început și continui de la cadrul la care ai rămas.
7. **Format.** Cere mereu 16:9. Dacă aplicația îți dă imagini pătrate, generează din nou spunând „16:9 landscape” sau folosește
   o variantă a lui Nano Banana unde alegi proporția (de exemplu Google AI Studio).
8. **Câte imagini atașezi.** Unele aplicații limitează numărul de imagini atașate. Dacă nu merg toate, ordinea de prioritate
   este: imaginea START (doar la FINAL) → `kooli.png` → fișa omului din prim-plan → imaginea decorului → restul.
9. **Cadrele fără Kooli** nu îl descriu deloc pe Kooli (doar scriu „Kooli does NOT appear”), ca Nano Banana să nu fie tentat
   să-l pună în cadru; `kooli.png` se atașează doar la cadrele cu Kooli.

---

## 1. Ce încarci înainte (referințe)

### 1.1 Fișierele care există deja (în `docs/reclame/referinte/`)

| Fișier | Ce este | Când îl atașezi |
|---|---|---|
| `kooli.png` | Kooli, referința principală (vezi descrierea de mai jos) | **la FIECARE cadru cu Kooli**: C04, C05, C10, C20, C28, C29; și când generezi `kooli-fisa.png` |
| `sigla-skoolplay.png` | sigla sKOOLplay (un Kooli desenat 2D, plat, pe un triunghi galben de „play”, cu scrisul „sKOOLplay”) | **doar la montaj**, în cadrul final (C30–C31). **Nu o atașa la Nano Banana**: Kooli din siglă e alt desen (fără insignă, fără scris pe burtă) și l-ar încurca |
| `semn-skoolplay.png` | același desen ca sigla, fără scris | nu se folosește în reclama asta |
| `cifo.png` | Cifo, mascota matematicii (un cub albastru-galben cu cifre și un plus auriu pe cap) | **nu se atașează**: Cifo apare doar în capturile reale ale lecției, puse la montaj pe tablă (C04–C06), cu gura nemișcată |
| `labo.png`, `poni.png` | alte mascote | nu apar în reclama asta |

**Cum arată Kooli în `kooli.png`** (verifică asta la fiecare imagine): corp de flacără rotundă, albastru regal, lucios, ca o
jucărie de cauciuc moale; **trei vârfuri de flacără** care se curbează în sus și spre **stânga imaginii** (partea lui
dreaptă), cu un **contur subțire albastru-deschis care strălucește**; **ochelari rotunzi galben-auriu**, cu ramă groasă și
brațe care se duc spre spatele capului; ochi mari albaștri, pupile negre, câte două puncte de lumină; sprâncene mici albastru
închis deasupra ochelarilor; gura deschisă într-un zâmbet larg, cu limba roz; pe burtă, **„Kooli” scris de mână, galben, cu o
linie-val sub el**; **insigna aurie în formă de scut pe pieptul LUI stâng, adică în DREAPTA noastră**, deasupra scrisului;
**mănuși albastre cu 4 degete** (trei + degetul mare) și **manșete galbene**; picioare scurte albastre; **teniși albaștri cu
talpă galbenă și șireturi galbene**. În poza de referință, mâna lui dreaptă (în stânga noastră) e în șold, iar cu mâna stângă
(în dreapta noastră) arată cu degetul arătător spre dreapta noastră.

### 1.2 Ce generezi o singură dată, înainte de cadre (le salvezi cu exact aceste nume)

Le generezi în **conversația reclamei**, după promptul de început (capitolul 2). Pe fiecare o verifici cu atenție: de ea depinde
tot restul. Dacă o față nu îți place, o refaci acum, nu după 20 de cadre.

| Fișier de salvat | Ce este | Atașezi când îl generezi | Îl atașezi apoi la cadrele |
|---|---|---|---|
| `kooli-fisa.png` | Kooli din 5 unghiuri | `kooli.png` | C04, C05, C10, C20, C28, C29 (împreună cu `kooli.png`) |
| `elena-fisa.png` | Elena, învățătoarea | — | C01–C04, C06–C09, C12–C14, C17–C20, C22, C28 |
| `andrei-fisa.png` | Andrei, elevul | — | C02, C06, C09–C11, C15, C16, C28 |
| `ana-fisa.png` | Ana, mama lui Andrei | — | C15, C16, C21 |
| `victor-fisa.png` | Victor, directorul | — | C23–C25, C27 |
| `sorina-fisa.png` | Sorina, secretara | — | C26 |
| `copiii-fisa.png` | cei 20 de colegi (cu Andrei, fetița cu fundă galbenă, fetița cu ochelari roz) | `andrei-fisa.png` | C01, C02, C04–C07, C09–C13, C28 |
| `obiecte-fisa.png` | recuzita (dosarul albastru, cana galbenă, telecomanda, tableta, laptopul, imprimanta, telefonul, ștampila…) | — | cadrele unde scrie la „Atașează” |
| `d1-clasa-dimineata.png` | clasa goală, dimineața | — | C02–C14 |
| `d1-clasa-dupa-amiaza.png` | clasa goală, după-amiaza | `d1-clasa-dimineata.png` | C17–C20, C22, C28, C29 |
| `d1-clasa-izometric.png` | planul clasei de sus (opțional) | `d1-clasa-dimineata.png` | opțional, la orice cadru din clasă, dacă Nano Banana mută ușa, fereastra sau catedra |
| `d2-sufragerie-seara.png` | sufrageria, seara | — | C15, C16 |
| `d3-bucatarie-seara.png` | bucătăria, seara | — | C21 |
| `d4-birou-director.png` | biroul directorului | — | C23–C25, C27 |
| `d5-secretariat.png` | secretariatul | — | C26 |
| `d6-scoala-exterior.png` | școala, afară, dimineața | — | C01 |

**Geometria clasei** (aceeași în toate cadrele): tabla pe peretele din față; catedra în fața tablei, puțin spre stânga;
masa rotundă cu 6 scaune în colțul din față-dreapta; fereastra mare pe peretele din stânga (privind spre tablă); ușa pe peretele
din dreapta, lângă colțul din față; 10 bănci de câte doi elevi, pe trei rânduri (geam, mijloc, perete).

### 1.3 Prompturile pentru fișele personajelor (copy-paste, câte unul)

**Kooli (atașezi `kooli.png`)** → salvezi ca `kooli-fisa.png`
```text
CHARACTER REFERENCE SHEET of the attached character, for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
One single 16:9 image on a plain light-grey seamless studio background (#E9E9E9), even soft studio lighting (a large soft key light 5600 K from front-left, a soft fill from the right, a gentle rim light from behind), soft contact shadows only, no props, no scenery.
KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee.
Copy the attached kooli.png exactly: same shape, same colours, same glasses, same belly lettering, same badge.
Layout: the SAME character five times side by side at exactly the same scale, full body: 1) front view (as in the reference), 2) three-quarter view turned toward his left, so the gold badge on his left chest is clearly toward the camera, 3) side profile, 4) three-quarter view from behind, 5) front view with his mouth open mid-word, pink tongue visible, a happy talking expression. In views 1 to 4 his mouth is closed in a smile.
Check: the gold shield badge is always on HIS LEFT chest (on the viewer's right in the front view); the three flame tips always sweep back toward his right side.
MOUTH RULE: there are no humans on this sheet; only view 5 shows Kooli's mouth open.
TEXT: no text, no labels, no numbers; the only lettering allowed is the yellow word "Kooli" on his belly.
AVOID: Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, real fire, smoke, labels, arrows.
Generate one single 16:9 image. Reply only with the image.
```

**Elena** → salvezi ca `elena-fisa.png`
```text
CHARACTER REFERENCE SHEET for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
One single 16:9 image on a plain light-grey seamless studio background (#E9E9E9), even soft studio lighting (a large soft key light 5600 K from front-left, a soft fill from the right, a gentle rim light from behind), soft contact shadows only, no props, no scenery.
Character: Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes.
Layout: on the left two thirds of the image, the SAME character four times side by side at exactly the same scale, full body, standing in a relaxed neutral pose with the arms slightly away from the body: 1) front view, 2) three-quarter view, 3) side profile, 4) back view. On the right third, two head-and-shoulders close-ups of the same face, one front view and one three-quarter view.
The face, hair, proportions and clothes must be exactly the same in every view. Mouth closed in every view (a calm closed-lip smile); nobody is talking.
MOUTH RULE: all mouths closed.
TEXT: no text, no labels, no names, no numbers, no letters, no logos anywhere on the sheet.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, different faces between views, different clothes between views, colour swatches with text.
Generate one single 16:9 image. Reply only with the image.
```

**Andrei** → salvezi ca `andrei-fisa.png`
```text
CHARACTER REFERENCE SHEET for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
One single 16:9 image on a plain light-grey seamless studio background (#E9E9E9), even soft studio lighting (a large soft key light 5600 K from front-left, a soft fill from the right, a gentle rim light from behind), soft contact shadows only, no props, no scenery.
Character: Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos.
Layout: on the left two thirds of the image, the SAME character four times side by side at exactly the same scale, full body, standing in a relaxed neutral pose with the arms slightly away from the body: 1) front view, 2) three-quarter view, 3) side profile, 4) back view. On the right third, two head-and-shoulders close-ups of the same face, one front view and one three-quarter view, plus a third close-up: the same boy with a wide, frozen, happy smile showing the one missing upper front tooth (still, not talking).
The face, hair, proportions and clothes must be exactly the same in every view. Mouth closed in every view (a calm closed-lip smile); nobody is talking.
MOUTH RULE: all mouths closed.
TEXT: no text, no labels, no names, no numbers, no letters, no logos anywhere on the sheet.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, different faces between views, different clothes between views, colour swatches with text.
Generate one single 16:9 image. Reply only with the image.
```

**Ana** → salvezi ca `ana-fisa.png`
```text
CHARACTER REFERENCE SHEET for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
One single 16:9 image on a plain light-grey seamless studio background (#E9E9E9), even soft studio lighting (a large soft key light 5600 K from front-left, a soft fill from the right, a gentle rim light from behind), soft contact shadows only, no props, no scenery.
Character: Ana (match the attached ana-fisa.png exactly): a 34-year-old Romanian mother, Andrei's mum, warm gentle face, brown eyes, natural light make-up, wavy shoulder-length chestnut-brown hair, a loose sage-green knitted sweater, light-blue jeans; no logos, no jewellery.
Layout: on the left two thirds of the image, the SAME character four times side by side at exactly the same scale, full body, standing in a relaxed neutral pose with the arms slightly away from the body: 1) front view, 2) three-quarter view, 3) side profile, 4) back view. On the right third, two head-and-shoulders close-ups of the same face, one front view and one three-quarter view.
The face, hair, proportions and clothes must be exactly the same in every view. Mouth closed in every view (a calm closed-lip smile); nobody is talking.
MOUTH RULE: all mouths closed.
TEXT: no text, no labels, no names, no numbers, no letters, no logos anywhere on the sheet.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, different faces between views, different clothes between views, colour swatches with text.
Generate one single 16:9 image. Reply only with the image.
```

**Victor** → salvezi ca `victor-fisa.png`
```text
CHARACTER REFERENCE SHEET for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
One single 16:9 image on a plain light-grey seamless studio background (#E9E9E9), even soft studio lighting (a large soft key light 5600 K from front-left, a soft fill from the right, a gentle rim light from behind), soft contact shadows only, no props, no scenery.
Character: Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos.
Layout: on the left two thirds of the image, the SAME character four times side by side at exactly the same scale, full body, standing in a relaxed neutral pose with the arms slightly away from the body: 1) front view, 2) three-quarter view, 3) side profile, 4) back view. On the right third, two head-and-shoulders close-ups of the same face, one front view and one three-quarter view.
The face, hair, proportions and clothes must be exactly the same in every view. Mouth closed in every view (a calm closed-lip smile); nobody is talking.
MOUTH RULE: all mouths closed.
TEXT: no text, no labels, no names, no numbers, no letters, no logos anywhere on the sheet.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, different faces between views, different clothes between views, colour swatches with text.
Generate one single 16:9 image. Reply only with the image.
```

**Sorina** → salvezi ca `sorina-fisa.png`
```text
CHARACTER REFERENCE SHEET for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
One single 16:9 image on a plain light-grey seamless studio background (#E9E9E9), even soft studio lighting (a large soft key light 5600 K from front-left, a soft fill from the right, a gentle rim light from behind), soft contact shadows only, no props, no scenery.
Character: Sorina (match the attached sorina-fisa.png exactly): a 45-year-old Romanian school secretary, short copper-red hair in a neat short cut, hazel eyes, light skin with a few soft freckles, friendly efficient face, a burgundy knitted crew-neck sweater, dark trousers; no jewellery, no logos.
Layout: on the left two thirds of the image, the SAME character four times side by side at exactly the same scale, full body, standing in a relaxed neutral pose with the arms slightly away from the body: 1) front view, 2) three-quarter view, 3) side profile, 4) back view. On the right third, two head-and-shoulders close-ups of the same face, one front view and one three-quarter view.
The face, hair, proportions and clothes must be exactly the same in every view. Mouth closed in every view (a calm closed-lip smile); nobody is talking.
MOUTH RULE: all mouths closed.
TEXT: no text, no labels, no names, no numbers, no letters, no logos anywhere on the sheet.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, different faces between views, different clothes between views, colour swatches with text.
Generate one single 16:9 image. Reply only with the image.
```

**Colegii (atașezi `andrei-fisa.png`)** → salvezi ca `copiii-fisa.png`
```text
CHARACTER LINEUP SHEET for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
One single 16:9 image on a plain light-grey seamless studio background (#E9E9E9), even soft studio lighting (a large soft key light 5600 K from front-left, a soft fill from the right, a gentle rim light from behind), soft contact shadows only, no props, no scenery.
Twenty 8-year-old Romanian second-grade children standing in two rows of ten, full body, front view, relaxed, same scale, each child clearly different and recognisable: ten girls and ten boys, varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos.
Include these recurring children: in the front row, third from the left, Andrei (match the attached andrei-fisa.png exactly: messy chestnut-brown hair, plain blue hoodie, dark-blue jeans, grey sneakers); a girl with a big yellow hair bow; a girl with round pink glasses.
All mouths closed, calm closed-lip smiles; nobody is talking.
MOUTH RULE: all mouths closed.
TEXT: no text, no names, no numbers, no letters, no logos.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, identical twins, school uniforms with emblems.
Generate one single 16:9 image. Reply only with the image.
```

**Recuzita** → salvezi ca `obiecte-fisa.png`
```text
PROPS REFERENCE SHEET for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
One single 16:9 image on a plain light-grey seamless studio background (#E9E9E9), even soft studio lighting (a large soft key light 5600 K from front-left, a soft fill from the right, a gentle rim light from behind), soft contact shadows only, no props, no scenery.
Arrange these objects neatly in a grid, each one alone, same lighting, no hands: a plain blue plastic document folder without label; a yellow ceramic mug; a small grey presentation remote with two round buttons, no logo; a brown leather shoulder bag, no logo; a tablet in a grey protective case, no logo, screen plain bright green; an open silver laptop without any logo, screen plain bright green; a small white desktop printer without logo; a smartphone in a plain dark case without logo, screen plain bright green; a round rubber stamp on a small holder, no visible writing; a coral paper strip and a blue paper strip, no writing; a white mug; a ceramic bowl of red and green apples; a blue mug; a computer mouse without logo.
MOUTH RULE: there are no characters and no mouths on this sheet.
TEXT: no text, no labels, no letters, no numbers, no logos, no brand marks of any kind.
AVOID: logos, brand names, bitten-apple symbol, writing, people, hands.
Generate one single 16:9 image. Reply only with the image.
```

Verifici la fiecare fișă: aceeași față în toate unghiurile, aceleași haine, gura închisă, niciun scris. La `kooli-fisa.png`: insigna în dreapta noastră în vederea din față, trei vârfuri de flacără, 4 degete.

### 1.4 Prompturile pentru decoruri (imagini goale, „establishing plates”)

Fiecare decor se generează **gol**, o dată, ca toate cadrele din locul acela să aibă aceeași cameră, aceleași obiecte și aceleași culori.

**Clasa, dimineața (C02–C14)** → salvezi ca `d1-clasa-dimineata.png`
```text
ESTABLISHING PLATE (an empty set, used as a reference for every later shot in this location), for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
SET, the classroom (this image will become the reference plate for this location): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text.
On the teacher's desk: a plain blue folder, a yellow mug and a small grey presentation remote. VIEW: wide shot from the back-right corner of the room at 1.3 m height, 24 mm lens, looking diagonally toward the front wall: the whiteboard, the teacher's desk, the round table in the front-right corner, the door on the right wall near the front, the window on the left wall, all ten desks visible.
LIGHTING: morning, soft diffused daylight 5600 K from the window on the left, warm 4500 K ceiling fill; the whiteboard is switched off (dark green).
No people and no characters in the image: the set is empty. Kooli does NOT appear: no mascot of any kind.
MOUTH RULE: there are no characters and no mouths in this image.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: people, characters, mascot, humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards.
Generate one single 16:9 image. Reply only with the image.
```

**Clasa, după-amiaza (C17–C22, C28, C29)** → salvezi ca `d1-clasa-dupa-amiaza.png`
```text
ESTABLISHING PLATE (an empty set, used as a reference for every later shot in this location), for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
SET, the classroom (this image will become the reference plate for this location): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text.
The chairs of the two back desks are upturned on the desks; the other chairs are pushed under the desks. On the teacher's desk: an open silver laptop without logo (screen plain green), a yellow mug, a plain blue folder, a stack of notebooks and a small white printer on the right edge. VIEW: exactly the same viewpoint as the morning plate: wide shot from the back-right corner at 1.3 m height, 24 mm lens, looking diagonally toward the front wall.
LIGHTING: late afternoon, warm golden sunlight 4000–4500 K entering low through the window on the left, long rays across the empty desks; the whiteboard is switched off (dark green).
No people and no characters in the image: the set is empty. Kooli does NOT appear: no mascot of any kind.
MOUTH RULE: there are no characters and no mouths in this image.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: people, characters, mascot, humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards.
Generate one single 16:9 image. Reply only with the image.
```

**Clasa, plan izometric (opțional, ajută la geometrie)** → salvezi ca `d1-clasa-izometric.png`
```text
ESTABLISHING PLATE (an empty set, used as a reference for every later shot in this location), for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
SET, the classroom (this image will become the reference plate for this location): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text.
VIEW: isometric cut-away view of the whole classroom from above at 45 degrees, the ceiling and the near walls removed, so the position of the board, the teacher's desk, the round table, the door, the window and the three columns of desks is clear.
LIGHTING: soft neutral daylight 5600 K.
No people and no characters in the image: the set is empty. Kooli does NOT appear: no mascot of any kind.
MOUTH RULE: there are no characters and no mouths in this image.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: people, characters, mascot, humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards.
Generate one single 16:9 image. Reply only with the image.
```

**Sufrageria, seara (C15, C16)** → salvezi ca `d2-sufragerie-seara.png`
```text
ESTABLISHING PLATE (an empty set, used as a reference for every later shot in this location), for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
SET, Andrei's living room (this image will become the reference plate for this location): a cosy Romanian living room in the evening: a light-grey fabric sofa with yellow cushions, a round soft cream rug on a warm wooden floor, a floor lamp with a warm fabric shade switched on at the back right of the sofa, green potted plants, a low wooden coffee table in front of the sofa with a glass of milk and a small plate with one biscuit, a window behind with a deep-blue evening sky, warm cream walls; no TV visible, no framed text, no religious objects, no logos.
VIEW: medium-wide shot at 0.9 m height, 35 mm lens, facing the sofa, the floor lamp at the back right, the window behind.
LIGHTING: evening: the floor lamp 3200 K as the main warm light from the back right, deep-blue evening light at the window, warm and cosy.
No people and no characters in the image: the set is empty. Kooli does NOT appear: no mascot of any kind.
MOUTH RULE: there are no characters and no mouths in this image.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: people, characters, mascot, humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards.
Generate one single 16:9 image. Reply only with the image.
```

**Bucătăria, seara (C21)** → salvezi ca `d3-bucatarie-seara.png`
```text
ESTABLISHING PLATE (an empty set, used as a reference for every later shot in this location), for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
SET, the family kitchen (this image will become the reference plate for this location): a warm Romanian kitchen in the evening: a solid light-oak wooden table, a white mug, a ceramic bowl of red and green apples, cream kitchen cabinets far behind, softly out of focus; no logos, no writing.
VIEW: close view from above at 45 degrees, 65 mm lens, 70 cm from the table: the table top with the white mug and the bowl of apples, an empty space in the centre where the phone will lie.
LIGHTING: evening, warm 3200 K pendant-lamp light from the right, soft shadows.
No people and no characters in the image: the set is empty. Kooli does NOT appear: no mascot of any kind.
MOUTH RULE: there are no characters and no mouths in this image.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: people, characters, mascot, humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards.
Generate one single 16:9 image. Reply only with the image.
```

**Biroul directorului (C23–C25, C27)** → salvezi ca `d4-birou-director.png`
```text
ESTABLISHING PLATE (an empty set, used as a reference for every later shot in this location), for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
SET, the principal's office (this image will become the reference plate for this location): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects.
VIEW: medium-wide shot at 1.25 m height, 35 mm lens, in front of the desk 20 degrees to the left, the empty office chair behind the desk, the window on the right, the side table with the printer on the right.
LIGHTING: daytime: soft daylight 5600 K from the window on the right, the warm desk lamp 3500 K on the left as fill.
No people and no characters in the image: the set is empty. Kooli does NOT appear: no mascot of any kind.
MOUTH RULE: there are no characters and no mouths in this image.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: people, characters, mascot, humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards.
Generate one single 16:9 image. Reply only with the image.
```

**Secretariatul (C26)** → salvezi ca `d5-secretariat.png`
```text
ESTABLISHING PLATE (an empty set, used as a reference for every later shot in this location), for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
SET, the school secretariat (this image will become the reference plate for this location): a counter-style light-wood office desk, an open silver laptop without logo on the left side of the desk, a small white printer without logo on the right side, stacked trays of blank white paper, a round rubber stamp on a small holder with no visible writing, a mug, a green potted plant, a cabinet with colourful unlabelled folders, a window behind the desk with daylight, light cream walls; no flag, no coat of arms, no portraits, no notices with writing.
VIEW: medium-wide shot at 1.2 m height, 35 mm lens, from in front of the counter, slightly high (5 degrees down), the empty chair behind the desk, the window behind it.
LIGHTING: daytime: daylight 5600 K from the window behind the desk, warm 4000 K fill from the front.
No people and no characters in the image: the set is empty. Kooli does NOT appear: no mascot of any kind.
MOUTH RULE: there are no characters and no mouths in this image.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: people, characters, mascot, humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards.
Generate one single 16:9 image. Reply only with the image.
```

**Școala, afară, dimineața (C01)** → salvezi ca `d6-scoala-exterior.png`
```text
ESTABLISHING PLATE (an empty set, used as a reference for every later shot in this location), for a 3D animated family feature film.
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
SET, outside the school (this image will become the reference plate for this location): a modernised two-storey Romanian primary-school building with smooth cream-coloured walls, a brick-red tiled roof and white window frames; a wide entrance with five low light-grey steps leading up to an open light-wood double door; a paved schoolyard, two leafy green trees (one on each side), a wooden bench under the left tree, a low green metal fence in the background. Absolutely no writing, sign, plaque, number, flag or banner anywhere on the building or in the yard.
VIEW: medium-wide shot at 1.4 m height, 35 mm lens, slightly low angle (5 degrees up), facing the entrance steps and the open door on the centre line, the trees on both sides.
LIGHTING: early morning, low sun 5600 K from back-left, golden rim light on the trees and the roof edge, long soft shadows, clear light-blue sky.
No people and no characters in the image: the set is empty. Kooli does NOT appear: no mascot of any kind.
MOUTH RULE: there are no characters and no mouths in this image.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: people, characters, mascot, humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards.
Generate one single 16:9 image. Reply only with the image.
```

### 1.5 Ce trebuie să aduci tu (nu sunt în proiect și nu se generează)

| Ce | De unde | Unde intră în montaj |
|---|---|---|
| **Capturile reale din aplicație** (18, lista din capitolul 5.3) | din **școala demo** (date inventate), cu conturile din script: învățătoarea clasei demo a II-a, directorul școlii demo, `secretariat@scoala-demo.ro`, familia demo; rezoluție 1920×1080 pentru tablă și laptop, 1080×1920 pentru telefon, 2048×1536 pentru tabletă | peste ecranele verzi: tabla (C03–C09, C11), tableta (C13–C16), laptopul (C17–C19, C22, C23, C25–C27), telefonul (C21) |
| **Vocea lui Kooli** | ElevenLabs, aceeași voce masculină a lui Kooli ca în aplicație | replicile K1a, K1b, K2, K3, K4a, K4b |
| **Vocea naratorului** | ElevenLabs: bărbat, ~45 de ani, cald, calm, de încredere | replicile N1–N12 |
| **Muzica** | originală sau din bibliotecă fără drepturi, veselă și caldă (ukulele, xilofon, pian, bătăi din palme), ~95 BPM | toată reclama, la −12 dB sub voce |
| **Efectele sonore** | bibliotecă fără drepturi; clopoțelul de răspuns corect din aplicație | vezi capitolul 4.3 |
| **Fontul aplicației** | fontul rotunjit din aplicație | toate textele de pe ecran |

**Sigla sKOOLvers nu se folosește** (hotărârea lui Flavian): nu ai nimic de trimis pentru ea.

**În nicio captură:** clasamente („🏆 Clasament”, „Cele mai active clase”, „Cei mai activi profesori”, „Top elevi din școală”),
fereastra „🎉 Recompensele jocului”, butoane cu AI în afară de „✨ Scrie propunerea”, sărbători religioase, prețuri, adrese web,
emailuri sau telefoane reale. Numele elevilor demo sunt inventate; unde se poate, cadrează fără nume.

---

## 2. Promptul de început (lipește-l o dată, la începutul conversației)

Deschizi o conversație nouă cu Nano Banana, **atașezi `kooli.png`** și lipești blocul de mai jos. Abia apoi generezi fișele (1.3), decorurile (1.4) și cadrele (3).

```text
You are my image generator for a 98-second animated advertisement made of 31 shots. In this conversation I will
send you one prompt at a time (START frames, then FINAL frames), each with reference images attached. Follow this brief for
every image in this conversation, and reply only with the image, never with text.

THE AD: "An hour with Elena", for Romanian primary schools. We follow one school day of Elena, a primary-school teacher: the
lesson on the interactive whiteboard, a team game, a remedial group, a child doing the daily challenge at home with his mum,
the daily report sent to families, the principal's office and the school secretariat. Kooli, the friendly mascot, opens and
closes the day.

ART STYLE AND RENDERING: high-end 3D animated family feature film, modern animation-studio quality. Soft rounded shapes,
stylised proportions (slightly larger heads, big expressive eyes), never photorealistic. Soft subsurface-scattered skin,
soft global illumination, gentle ambient occlusion, physically plausible materials (warm light wood, matte painted walls,
soft knitted fabrics), gentle depth of field. Humans and Kooli live in exactly the same style.

PALETTE: royal blue #1E4FD8 (Kooli), light glowing blue #7FD3FF (Kooli's outline), golden yellow #FFC21A (Kooli's glasses and
lettering), over warm light wood, cream (#F4EBDD) and soft white. Accent colours in clothes are simple and soft: yellow, green,
orange, light blue, purple, coral. No neon colours, no aggressive red.

CAMERA LANGUAGE: real cinema lenses (24, 35, 50, 65 and 85 mm), camera heights given in metres, slow and calm moves (dolly,
lateral track, slow pan, small push-ins). Shallow depth of field when I ask for it (f/2 to f/2.8), deeper (f/4 to f/5.6) for
wide shots.

LIGHTING PHILOSOPHY: motivated, soft and warm. Morning: diffused window daylight 5600 K. Midday: 5000 K. Afternoon: golden
4500 K, late afternoon 4000 K. Evening at home: warm lamps 3200 K, with the cool soft light of a screen on faces. Offices:
daylight 5600 K with a warm 3500 K desk lamp. Signature light: when Kooli appears, a soft blue rim light touches the cheeks of
the people near him, like a touch of magic. Never harsh, never horror, never neon.

KOOLI (always match the attached kooli.png; it is the master reference): a 45 cm tall friendly mascot shaped like a rounded
royal-blue flame or teardrop (#1E4FD8), glossy soft-rubber-toy surface; three curved flame tips on top sweep up and back toward
his own right side (the upper left of the picture when he faces us), with a thin glowing light-blue outline (#7FD3FF); thick
round golden-yellow glasses (#FFC21A) with temple arms going back along his head; big blue eyes with black pupils and two white
catch-lights each; small dark-blue eyebrows; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" in
yellow hand-lettered script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS LEFT chest (the
VIEWER'S RIGHT when he faces us), just above the "Kooli" lettering; blue gloves with four fingers (three fingers and a thumb)
and yellow cuffs; short blue legs; blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no
cape. He is not real fire: no burning, no smoke. He is always 45 cm tall (an adult's knee height). He moves with light hops and
sometimes floats 2-3 cm above a table when excited; his flame tips always flicker softly. He enters and leaves screens through
a 0.6-second swirl of blue and yellow sparkles.

THE PEOPLE (stylised 3D animated ordinary Romanians, warm, not glamorous; each one always looks exactly like their attached
character sheet, with the same clothes in every shot):
- Elena: 41-year-old primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black
  hair in a neat low ponytail, small round silver stud earrings, long-sleeved cream blouse with buttoned cuffs, grey knitted
  V-neck vest, dark grey trousers, black flat shoes.
- Andrei: 8-year-old boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper
  front tooth visible only in a wide smile, plain blue hoodie with no print, dark-blue jeans, grey sneakers; an orange backpack
  without logo at the end of the day.
- Ana: 34-year-old mother of Andrei, warm gentle face, brown eyes, wavy shoulder-length chestnut-brown hair, loose sage-green
  knitted sweater, light-blue jeans.
- Victor: 52-year-old school principal, bald on top with short grey hair on the sides, clean-shaven, grey-blue eyes, black
  rectangular-rimmed glasses, mid-grey suit, white shirt with open collar, no tie.
- Sorina: 45-year-old school secretary, short copper-red hair, hazel eyes, a few soft freckles, burgundy knitted sweater.
- The classmates: twenty 8-year-old children (ten girls, ten boys, Andrei among them) in simple plain colourful clothes with no
  prints; recurring: a girl with a yellow hair bow, a girl with round pink glasses.

THE ABSOLUTE MOUTH RULE: only Kooli ever talks in this film. Every human keeps the lips closed in every image: a calm
closed-lip smile, or, only when I ask for it, a frozen wide smile with teeth that never forms words. Humans never make talking
gestures (no raised explaining finger, no open mouth, no singing, no shouting). When Kooli is in a shot with people, Kooli's
face is always bigger and sharper in the frame than any human face.

SCREENS: every screen (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing, or dark
green when it is off. No text, no UI, no reflections. Real app screenshots are added later in editing.

NEVER IN ANY IMAGE: text, letters, numbers, captions, logos, brand names (on phones, laptops, tablets, clothes, toys, the
building), signs or banners on the school, real or famous people, religious symbols, icons, crosses, flags, portraits on walls,
religious holidays, rankings, podiums, trophies, scoreboards, blood, violence, danger, children crying, strangers near the
children, a child alone with a screen, real fire, smoke, neon, aggressive red. The only lettering ever allowed is the yellow word
"Kooli" on Kooli's belly.

FORMAT: always 16:9 landscape (1920x1080). The 9:16 vertical safe area is the central column, 608 px wide (x from 656 to 1264),
full height: faces, hands, Kooli and the screens that matter always sit inside it, because the ad is also cut vertically for
TikTok, Reels and Shorts.

CONSISTENCY: when I attach a START image and ask for the FINAL frame, keep everything identical (set, props, faces, clothes,
lens, light, colour) except the changes I list. When I attach character sheets or set plates, copy them exactly.

Reply only with the image. If you understood, reply with one image: an empty 16:9 light-grey frame.
```

---

## 3. Cadrele

Fiecare cadru: **START** → verifici → **FINAL** (cu START-ul atașat) → verifici → **MIȘCARE** în modelul video. Timpii din blocul MIȘCARE sunt în secunde de la începutul clipului.


### CADRUL 01 · 0:00,0 – 0:03,0 (3,0 s) · „Clopoțelul de dimineață”

**Pe scurt:** Curtea școlii dimineața: copiii intră, Elena urcă scările și salută o fetiță.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Ora opt. Douăzeci de copii și o oră care trebuie să conteze.” (0:00,6 – 0:05,8; continuă în C02)

**Atașează:** `elena-fisa.png`, `copiii-fisa.png`, `d6-scoala-exterior.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 01 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the open school door, the steps and Elena from head to toe stay inside the central 9:16 column; children at the far left and right may fall outside it.
SET, outside the school (match the attached d6-scoala-exterior.png plate): a modernised two-storey Romanian primary-school building with smooth cream-coloured walls, a brick-red tiled roof and white window frames; a wide entrance with five low light-grey steps leading up to an open light-wood double door; a paved schoolyard, two leafy green trees (one on each side), a wooden bench under the left tree, a low green metal fence in the background. Absolutely no writing, sign, plaque, number, flag or banner anywhere on the building or in the yard. Morning, just before 8 a.m. Eight children with colourful backpacks without logos walk across the yard toward the entrance, four coming from the left and four from the right; a boy on the left is about to hurry, one hand on his backpack strap; a girl with a yellow hair bow walks on the right near the bottom of the steps.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: full body, standing at the bottom of the entrance steps in the centre of the frame, about to climb the first step, body turned three-quarters toward the door, head turned toward the children on the left so her face is seen in three-quarter view; she holds a plain blue folder flat against her chest with her left hand, a brown leather shoulder bag without logo hangs on her right shoulder, right hand relaxed at her side; warm eyes, relaxed eyebrows; mouth closed in a gentle closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: eight of them are in this shot, walking with a bouncy step, backpacks on their backs; two of them have closed-lip smiles, all mouths closed, no talking gestures.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium-wide shot, Elena full body about one third of the frame height; 35 mm lens; camera height 1.4 m; slight low angle, tilted up 5 degrees; this is the START position of a slow lateral track to the right (the camera is 15 cm left of the centre line of the steps); focus on Elena and the door at f/5.6, the trees slightly soft.
LIGHTING: early morning, low sun 5600 K from back-left (behind the left corner of the building as seen by the camera), golden rim light on the children's hair and on Elena's ponytail; long soft shadows falling toward camera-right; fill from the clear light-blue sky, soft and slightly cool (about 7000 K); low contrast, no harsh shadows.
COLOUR GRADE: fresh warm morning grade: cream walls and warm wood, soft greens, light-blue sky, gentle golden highlights, lifted shadows.
COMPOSITION: 16:9 frame; the open school door, the steps and Elena from head to toe stay inside the central 9:16 column; children at the far left and right may fall outside it.
MOOD: hopeful, fresh start of a school day.
MOUTHS: Elena: lips closed in a gentle smile, NOT talking. All eight children: mouths closed; two of them smile with closed lips.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, writing on the building, school sign, banner, plaque, house number.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 01 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Elena has climbed to the top step at the open door, her right hand lowering after a short wave, head turned toward the girl with the yellow bow, still smiling with closed lips; the girl with the yellow bow, at the bottom right of the steps, waves at her; three children are walking in through the door; the hurrying boy is on the steps.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the open school door, the steps and Elena from head to toe stay inside the central 9:16 column; children at the far left and right may fall outside it.
SET, outside the school (match the attached d6-scoala-exterior.png plate): a modernised two-storey Romanian primary-school building with smooth cream-coloured walls, a brick-red tiled roof and white window frames; a wide entrance with five low light-grey steps leading up to an open light-wood double door; a paved schoolyard, two leafy green trees (one on each side), a wooden bench under the left tree, a low green metal fence in the background. Absolutely no writing, sign, plaque, number, flag or banner anywhere on the building or in the yard. Morning, just before 8 a.m. Eight children with colourful backpacks without logos walk across the yard toward the entrance, four coming from the left and four from the right; a boy on the left is about to hurry, one hand on his backpack strap; a girl with a yellow hair bow walks on the right near the bottom of the steps.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: full body on the top step at the open door, right hand lowering after a short wave, blue folder still held against her chest with her left hand, shoulder bag on her right shoulder, head turned toward the girl with the yellow bow; mouth closed in a closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: the girl with the yellow bow waves at Elena with a closed-lip smile; three children enter the door; the hurrying boy is on the steps; all mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens, height and angle; the camera has finished its lateral track 30 cm to the right, so the framing has shifted slightly to the right; Elena and the door are still on the vertical centre line.
LIGHTING: early morning, low sun 5600 K from back-left (behind the left corner of the building as seen by the camera), golden rim light on the children's hair and on Elena's ponytail; long soft shadows falling toward camera-right; fill from the clear light-blue sky, soft and slightly cool (about 7000 K); low contrast, no harsh shadows.
COLOUR GRADE: fresh warm morning grade: cream walls and warm wood, soft greens, light-blue sky, gentle golden highlights, lifted shadows.
COMPOSITION: 16:9 frame; the open school door, the steps and Elena from head to toe stay inside the central 9:16 column; children at the far left and right may fall outside it.
MOOD: hopeful, fresh start of a school day.
MOUTHS: Elena: mouth closed, closed-lip smile, NOT talking. All children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, writing on the building, school sign, banner, plaque, house number.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 01, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: slow lateral tracking shot to the right, 30 cm in 3 seconds, constant speed, no zoom.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.2 s: children walk toward the entrance from both sides, backpacks bouncing.
- 0.2–1.0 s: the boy on the left hurries, hitching his backpack up on his shoulder; mouth closed.
- 1.0–2.0 s: Elena climbs the first step, looks toward the children, smiles with closed lips, tilts her head slightly toward them.
- 2.0–2.5 s: the girl with the yellow bow waves; Elena raises her right hand and answers with a short wave; mouth closed.
- 2.5–3.0 s: Elena reaches the door at the top of the steps.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Ora opt. Douăzeci de copii și o oră care trebuie să conteze.” începe la 0:00,6 (și se termină în C02, la 0:05,8).
- **Muzică și efecte:** 0:00,0 ambient de curte (păsări, pași); 0:00,2 clopoțel de școală clasic, scurt (1,2 s); 0:00,4 pornește muzica încet (ukulele, 95 BPM) și scade la −12 dB la 0:00,6, sub narator.
- **Pe ecran:** Deschidere din negru în 0,3 s (fade-in). Fără text pe ecran. Tăietură simplă la 0:03,0.

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] nicio inscripție pe clădire
- [ ] Elena are dosarul albastru în mâna stângă și geanta pe umărul drept

---

### CADRUL 02 · 0:03,0 – 0:06,0 (3,0 s) · „Douăzeci de copii”

**Pe scurt:** Clasa plină; Elena intră, lasă dosarul pe catedră și privește clasa; Andrei se îndreaptă în bancă.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** continuă: „…Douăzeci de copii și o oră care trebuie să conteze.” (până la 0:05,8)

**Atașează:** `elena-fisa.png`, `andrei-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 02 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena (at the teacher's desk) and the first two rows of desks with Andrei stay inside the central 9:16 column; Andrei in its right part.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Morning, the classroom is full: all twenty children sit at their desks, some take notebooks and pencil cases out of their backpacks. The interactive whiteboard is switched off (dark green, not glowing). On the teacher's desk: a yellow mug and a small grey presentation remote without logo.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: medium-wide, walking in from the classroom door on the right wall toward the teacher's desk, three-quarter view, holding the plain blue folder against her chest with her left hand, brown shoulder bag on her right shoulder; eyes on the class, warm; mouth closed in a closed-lip smile.
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: sitting at the second desk of the middle column, on the aisle seat, seen in three-quarter profile from behind and to the side, hands on the desk, looking toward the front; mouth closed.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: all twenty are seated at the desks (Andrei among them), small natural movements, opening pencil cases; all mouths closed, no talking gestures.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: wide shot of the classroom; 24 mm lens; camera height 1.2 m; from the back-right corner of the room looking diagonally toward the front wall; START position of a slow 20 cm dolly-in; f/4, the whole room reasonably sharp.
LIGHTING: morning: key light is soft diffused daylight 5600 K from the big window on the left wall (camera-left); fill is a warm 4500 K ceiling light, soft and low; the whiteboard is off and gives no light; gentle soft shadows.
COLOUR GRADE: bright warm-neutral morning grade, cream walls, light wood, colourful clothes slightly desaturated so faces read first.
COMPOSITION: 16:9 frame; Elena (at the teacher's desk) and the first two rows of desks with Andrei stay inside the central 9:16 column; Andrei in its right part.
MOOD: calm, expectant start of the lesson.
MOUTHS: Elena: mouth closed, closed-lip smile, NOT talking. Andrei: mouth closed. All other children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, chalk writing, blackboard with text, letters on the board.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 02 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Elena now stands behind the teacher's desk facing the class, hands joined in front of her at waist height, eyebrows slightly raised, closed-lip smile; the blue folder lies on the desk and her bag is on her chair; Andrei sits upright, eyes wide toward the board, closed-lip smile; two girls in the front desk glance at each other and smile with closed lips.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena (at the teacher's desk) and the first two rows of desks with Andrei stay inside the central 9:16 column; Andrei in its right part.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Morning, the classroom is full: all twenty children sit at their desks, some take notebooks and pencil cases out of their backpacks. The interactive whiteboard is switched off (dark green, not glowing). On the teacher's desk: a yellow mug and a small grey presentation remote without logo.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: standing behind the teacher's desk facing the class, hands joined in front at waist height, looking across the room, eyebrows slightly raised, mouth closed in a closed-lip smile.
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: sitting upright at the second desk of the middle column, hands on the desk, eyes wide toward the board, eyebrows raised, closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: settled at their desks; two girls in the front desk glance at each other with closed-lip smiles; all mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and height; the camera has dollied in 20 cm, framing slightly tighter; Elena on the vertical centre line.
LIGHTING: morning: key light is soft diffused daylight 5600 K from the big window on the left wall (camera-left); fill is a warm 4500 K ceiling light, soft and low; the whiteboard is off and gives no light; gentle soft shadows.
COLOUR GRADE: bright warm-neutral morning grade, cream walls, light wood, colourful clothes slightly desaturated so faces read first.
COMPOSITION: 16:9 frame; Elena (at the teacher's desk) and the first two rows of desks with Andrei stay inside the central 9:16 column; Andrei in its right part.
MOOD: calm, expectant start of the lesson.
MOUTHS: Elena: mouth closed, NOT talking. Andrei and all children: mouths closed, closed-lip smiles.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, chalk writing, blackboard with text, letters on the board.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 02, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: slow dolly-in of 20 cm over 3 seconds.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Elena walks in from the door on the right toward the teacher's desk; children settle, some open their backpacks.
- 0.8–1.5 s: Elena puts the blue folder on the desk with her left hand and her bag on the chair.
- 1.5–2.0 s: Elena turns to the class, joins her hands in front, looks across the room from left to right with a closed-lip smile.
- 2.0–3.0 s: Andrei straightens up, eyes wide toward the board, closed-lip smile; two girls in the front row glance at each other and smile with closed lips.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…Douăzeci de copii și o oră care trebuie să conteze.” până la 0:05,8.
- **Muzică și efecte:** Foșnet de caiete; 0:03,4 un scaun tras discret; muzica la −12 dB.
- **Pe ecran:** Tăietură simplă. Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena, Andrei, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] tabla e stinsă (verde închis)
- [ ] pe catedră: dosarul albastru, cana galbenă, telecomanda gri
- [ ] nimic pe pereți cu litere, fără icoane, steag, portrete

---

### CADRUL 03 · 0:06,0 – 0:08,5 (2,5 s) · „Planul zilei pe tablă”

**Pe scurt:** Prim-plan: degetul Elenei atinge tabla; tabla pregătește intrarea lui Kooli.

**Vorbește:** nimeni (muzică și efect) · **Replica:** —

**Atașează:** `elena-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 03 of a 31-shot ad (2.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the touch point in the centre of the board and the fingertip stay on the vertical centre line, inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Close-up of the large interactive whiteboard: its plain bright green screen fills most of the frame, the thin light-grey frame without logo runs along the top and right edges. The screen has just switched on.
CHARACTERS IN FRAME:
- only the right hand and forearm of Elena are visible (match elena-fisa.png for the sleeve): a woman's slim hand with natural short unpainted nails, the buttoned cuff of a long-sleeved cream blouse and the edge of a grey knitted vest at the frame edge; her face is NOT in the frame; the hand enters from the right edge of the frame, index finger extended toward the centre of the screen, the other fingers softly curled.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: close-up; 50 mm lens; camera at hand height, 1.3 m; angled 20 degrees to the surface of the board, from the right; static camera; focus on the fingertip and the centre of the screen at f/2.8, the far edge of the board softly out of focus.
LIGHTING: soft diffused daylight 5600 K from the window on the left; the board's own glow lights her fingers softly, kept neutral white rather than green on the skin so it can be graded later.
COLOUR GRADE: clean, bright, neutral-warm grade.
COMPOSITION: 16:9 frame; the touch point in the centre of the board and the fingertip stay on the vertical centre line, inside the 9:16 column.
MOOD: a small decisive gesture that starts something magical.
MOUTHS: No face is visible; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, face, extra hands, neon nail polish, rings.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 03 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the hand has withdrawn to the right edge of the frame (only the fingertips visible); the green screen carries a soft white-blue glow and a small ring of white light is fading at the centre where it was touched.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the touch point in the centre of the board and the fingertip stay on the vertical centre line, inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Close-up of the large interactive whiteboard: its bright green screen fills most of the frame, the thin light-grey frame without logo along the top and right edges; the screen has a soft white-blue glow and a small ring of white light is fading at its centre.
CHARACTERS IN FRAME:
- only the right hand and forearm of Elena are visible (match elena-fisa.png for the sleeve): a woman's slim hand with natural short unpainted nails, the buttoned cuff of a long-sleeved cream blouse and the edge of a grey knitted vest at the frame edge; her face is NOT in the frame; the hand has withdrawn to the right edge, only the fingertips and the cream cuff visible.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical static framing.
LIGHTING: soft diffused daylight 5600 K from the window on the left; the board's own glow lights her fingers softly, kept neutral white rather than green on the skin so it can be graded later.
COLOUR GRADE: clean, bright, neutral-warm grade.
COMPOSITION: 16:9 frame; the touch point in the centre of the board and the fingertip stay on the vertical centre line, inside the 9:16 column.
MOOD: a small decisive gesture that starts something magical.
MOUTHS: No face is visible; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, face, extra hands, neon nail polish, rings.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 03, 2.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 2.5 seconds. If the tool makes a longer clip, do all the action within the first 2.5 seconds and then hold the last pose completely still.
Camera: static camera, no movement.
Action, beat by beat (seconds from the start of the clip):
- 0.0–1.0 s: the board lights up; Elena's right hand enters from the right with the index finger extended.
- 1.0–1.4 s: the finger approaches the screen.
- 1.4–1.8 s: the finger touches the centre of the screen firmly once; a small ring of white light spreads from the touch point.
- 1.8–2.5 s: the hand withdraws to the right; the screen pulses with a soft blue glow.
Talking and mouths: Nobody in the frame is talking; no faces are visible.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** Fără voce.
- **Muzică și efecte:** 0:07,4 clic moale de atingere; 0:07,8 un „fâșșș” ușor, cristalin, care anunță vârtejul; muzica continuă la −12 dB.
- **Pe ecran:** Pe ecranul verde: captura „📋 Ce facem azi” în modul „▶ Arată pe tablă”: sub eticheta ACUM, „🎬 O lecție animată” cu lecția „Adunăm până la 1000, în coloană”, și butonul „▶ Deschide”; la 0:07,4 butonul trece în starea apăsată. Fără text adăugat.

**Verifică înainte să mergi mai departe:**
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] nu se vede nicio față
- [ ] manșeta crem și marginea vestei gri se văd
- [ ] unghii naturale, fără inele

---

### CADRUL 04 · 0:08,5 – 0:12,0 (3,5 s) · „Kooli iese din tablă”

**Pe scurt:** Din tablă iese un vârtej de scântei; Kooli aterizează pe catedră și salută clasa; Elena, mai mică, se bucură fără cuvinte.

**Vorbește:** KOOLI (în cadru) · **Replica:** KOOLI: „Bună dimineața, clasa a doua!” (0:09,4 – 0:11,8)

**Atașează:** `kooli.png`, `kooli-fisa.png`, `elena-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 04 of a 31-shot ad (3.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the free left part of the teacher's desk where Kooli lands is in the centre of the 9:16 column; Elena, smaller, in the right part of the column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. The interactive whiteboard glows bright green. The teacher's desk stands in front of the board on the left, with the plain blue folder on its right side and the yellow mug at its back-left; the left part of the desk top is free. A swirl of blue and yellow sparkles bursts out of the centre of the green screen and curls down toward the free part of the desk. Kooli has NOT appeared yet: there are only sparkles, no character. In the foreground at the bottom of the frame, the backs of four children's heads, blurred.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: medium-wide and smaller in frame (her face about one twelfth of the frame height), standing to the right of the board, weight on her left leg, the small grey presentation remote in her right hand next to her hip, looking at the board; mouth closed in a closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: only the backs of four heads in the blurred foreground, front row; mouths not visible.
Kooli is NOT in this frame yet: the attached kooli.png is only for the later frames of this shot; here there are only the sparkles, no character.
CAMERA: medium-wide shot; 35 mm lens; camera height 1.15 m, a little below where Kooli's eyes will be, shooting over the heads of the front-row children; static at first (a 10 cm push-in starts when Kooli lands); focus on the desk and board plane at f/4, foreground heads soft.
LIGHTING: morning daylight 5600 K from the window on the left; the sparkle swirl throws soft blue and golden light onto the desk and onto Elena's face; signature light: a soft blue rim light from the magic on Elena's left cheek and on the hair of the front-row children.
COLOUR GRADE: bright morning grade with a touch of blue and gold magic glow.
COMPOSITION: 16:9 frame; the free left part of the teacher's desk where Kooli lands is in the centre of the 9:16 column; Elena, smaller, in the right part of the column.
MOOD: wonder and delight.
MOUTHS: Elena: MOUTH CLOSED, she is NOT talking, lips together in a closed-lip smile. Children: mouths not visible, closed. Kooli is not in the frame yet.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, Elena talking, Elena's lips moving, Elena larger than Kooli.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 04 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the sparkles are gone; KOOLI now stands on the free left part of the teacher's desk, facing the camera, large in frame, both arms open toward the class, floating 2 cm above the desk with a small soft shadow under his sneakers, flame tips flickering, eyebrows up, mouth closed in a happy smile; Elena has her left hand on her chest, eyes wide, eyebrows raised in delight, head tilted toward Kooli, closed-lip smile; the children's heads are lifted and leaning forward; the camera is 10 cm closer.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the free left part of the teacher's desk where Kooli lands is in the centre of the 9:16 column; Elena, smaller, in the right part of the column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. The interactive whiteboard glows bright green. The teacher's desk stands in front of the board on the left, with the plain blue folder on its right side and the yellow mug at its back-left; Kooli now stands on the left part of the desk top. The sparkles are gone. In the foreground at the bottom of the frame, the backs of four children's heads, blurred.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: standing on the free left part of the teacher's desk, front view facing the camera, both arms open wide toward the class, floating 2 cm above the desk, flame tips flickering, big eyes, eyebrows up, mouth closed in a happy smile (he has just finished his line).
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: standing to the right of the board, smaller in frame, left hand on her chest, the grey remote in her right hand by her hip, eyes wide, eyebrows raised in delight, head tilted toward Kooli; MOUTH CLOSED in a closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: backs of four heads in the blurred foreground, lifted and leaning forward; mouths not visible.
CAMERA: same lens and height, the camera has pushed in 10 cm; Kooli's face is about one sixth of the frame height, Elena's face about one twelfth; Kooli is clearly larger and more important in frame than Elena.
LIGHTING: morning daylight 5600 K from the window on the left; signature light: Kooli's magic gives a soft blue rim light on Elena's left cheek and on the hair of the front-row children; the board still glows green behind.
COLOUR GRADE: bright morning grade with a touch of blue and gold magic glow.
COMPOSITION: 16:9 frame; the free left part of the teacher's desk where Kooli lands is in the centre of the 9:16 column; Elena, smaller, in the right part of the column.
MOOD: wonder and delight.
MOUTHS: Kooli: mouth closed in a happy smile. Elena: MOUTH CLOSED, lips together, she is NOT talking. Children: mouths not visible.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, Elena talking, Elena's lips moving, Elena larger than Kooli.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 04, 3.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.5 seconds. If the tool makes a longer clip, do all the action within the first 3.5 seconds and then hold the last pose completely still.
Camera: static for the first 0.7 seconds, then a slow push-in of 10 cm until the end.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.1 s: the green board glows; Elena stands to the right of it holding the remote, looking at the board.
- 0.1–0.7 s: a swirl of blue and yellow sparkles flies out of the centre of the board and spirals down to the desk.
- 0.7–0.9 s: the swirl condenses into Kooli, who lands softly on the desk facing the camera, knees bending for an instant; his flame tips flicker; the children's heads lift and lean forward.
- 0.9–1.8 s: Kooli raises his right hand and waves widely while he starts talking; eyes big, eyebrows up.
- 1.8–2.5 s: Elena brings her left hand to her chest, eyes widen with joy, eyebrows rise; her mouth stays closed in a closed-lip smile.
- 2.5–3.3 s: Kooli floats 2 cm above the desk with excitement, both arms open toward the class, still talking.
- 3.3–3.5 s: Kooli finishes; his mouth returns to a closed smile.
Kooli: his flame tips flicker softly the whole time like a gentle flame; he is not real fire, no smoke, no sparks except the blue and yellow magic swirl where described; he keeps his size (45 cm), his round golden-yellow glasses, the yellow "Kooli" lettering on his belly and his gold badge on his left chest (the viewer's right when he faces us) in every frame; gloves with four fingers.
Talking and mouths: Only Kooli's mouth moves: he talks from 0.9 s to 3.3 s. Elena keeps her mouth closed the whole time. All humans keep their mouths closed and still; nobody else is talking.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, Kooli changing shape, colour or size, badge switching sides.
```

**Pentru montaj:**
- **Voce:** KOOLI: „Bună dimineața, clasa a doua!” 0:09,4 – 0:11,8 (în clip: 0,9 – 3,3 s). Lip-sync doar pe Kooli.
- **Muzică și efecte:** 0:08,6 efect „sclipit” (scântei cristaline, 0,6 s); 0:09,2 „puf” moale de aterizare; 0:09,3 un „oooh” de copii, fără cuvinte, foarte discret (−20 dB); replica lui Kooli; muzica la −12 dB.
- **Pe ecran:** Pe tabla verde: la început strălucire albă (fără captură); din 0:09,2 ecranul de start al lecției „Adunăm până la 1000, în coloană” (clasa a II-a, matematică, cu Cifo). Vocea lui Kooli sincronizată pe buzele LUI. Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] insigna aurie a lui Kooli e pe pieptul LUI stâng, adică în DREAPTA noastră când ne privește, deasupra scrisului „Kooli”
- [ ] cele trei vârfuri ale flăcării se duc spre stânga-sus a imaginii (partea lui dreaptă), cu conturul albastru-deschis
- [ ] ochelari rotunzi galbeni, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși albaștri cu talpă galbenă
- [ ] în clipul video, doar gura lui Kooli se mișcă
- [ ] fețele, părul și hainele (Elena, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Elena nu mișcă buzele nicio clipă
- [ ] fața lui Kooli e mult mai mare decât a Elenei
- [ ] Kooli are aceeași înălțime (45 cm) față de catedră

---

### CADRUL 05 · 0:12,0 – 0:14,5 (2,5 s) · „Lecția prinde viață”

**Pe scurt:** Kooli, mare în cadru, arată spre tablă și sare de bucurie; copiii din fundal se apleacă în față.

**Vorbește:** KOOLI (în cadru) · **Replica:** KOOLI: „Azi lecția prinde viață pe tablă!” (0:12,0 – 0:14,4)

**Atașează:** `kooli.png`, `kooli-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 05 of a 31-shot ad (2.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli's face and pointing hand stay inside the 9:16 column; the corner of the board sits at the right edge of the column or just outside it.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. The camera stands by the front-left corner of the room, near the window, looking diagonally across the front of the classroom: Kooli on the teacher's desk in the foreground (desk top along the bottom of the frame), the front wall receding on the right so the left end of the interactive whiteboard (bright green screen, light-grey frame) shows at the right edge; behind Kooli, softly blurred, five or six children at their desks facing roughly toward the camera.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: medium close-up, three-quarter view, looking toward the class, right hand on his hip, left arm relaxed, standing on the desk, mouth closed in a smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: five or six of them, softly blurred in the background at their desks, eyes wide, closed-lip smiles, mouths closed.
CAMERA: medium close-up; 50 mm lens; camera height 1.2 m; static with a very slight handheld breathing; Kooli's face about one quarter of the frame height; shallow depth of field f/2, the children in the background blurred.
LIGHTING: morning daylight 5600 K from the window on the left, giving a glossy highlight along Kooli's body; soft cool white-blue light from the board on the right on his outstretched arm (no green spill).
COLOUR GRADE: bright morning grade, saturated royal blue and gold on Kooli, warm wood and cream around him.
COMPOSITION: 16:9 frame; Kooli's face and pointing hand stay inside the 9:16 column; the corner of the board sits at the right edge of the column or just outside it.
MOOD: playful excitement.
MOUTHS: Kooli: mouth closed in a smile (he is about to talk). Children in the background: mouths closed, closed-lip smiles.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, children's lips moving.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 05 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Kooli has turned halfway and points with his left index finger toward the green board on the right, floating 2 cm above the desk after a small hop, flame tips flickering, mouth closed in a happy smile; the children in the blurred background lean forward.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli's face and pointing hand stay inside the 9:16 column; the corner of the board sits at the right edge of the column or just outside it.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. The camera stands by the front-left corner of the room, near the window, looking diagonally across the front of the classroom: Kooli on the teacher's desk in the foreground (desk top along the bottom of the frame), the front wall receding on the right so the left end of the interactive whiteboard (bright green screen, light-grey frame) shows at the right edge; behind Kooli, softly blurred, five or six children at their desks facing roughly toward the camera.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: turned halfway toward the board, pointing with his left index finger toward the green board on the right of the frame, right hand on his hip, floating 2 cm above the desk after a small hop, flame tips flickering, eyebrows up, mouth closed in a happy smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: blurred in the background, leaning forward, chins up, mouths closed.
CAMERA: identical framing.
LIGHTING: morning daylight 5600 K from the window on the left, giving a glossy highlight along Kooli's body; soft cool white-blue light from the board on the right on his outstretched arm (no green spill).
COLOUR GRADE: bright morning grade, saturated royal blue and gold on Kooli, warm wood and cream around him.
COMPOSITION: 16:9 frame; Kooli's face and pointing hand stay inside the 9:16 column; the corner of the board sits at the right edge of the column or just outside it.
MOOD: playful excitement.
MOUTHS: Kooli: mouth closed in a happy smile. Children: mouths closed.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, children's lips moving.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 05, 2.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 2.5 seconds. If the tool makes a longer clip, do all the action within the first 2.5 seconds and then hold the last pose completely still.
Camera: static camera with a very slight handheld breathing.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.6 s: Kooli, in three-quarter view, looks at the class and starts talking.
- 0.6–1.6 s: he turns halfway and points with his left index finger toward the board on the right; his eyes go to the board, then back to the class.
- 1.6–2.4 s: he does a short 2 cm hop on the spot, his flame tips wiggle happily; he keeps talking.
- 2.4–2.5 s: he finishes with a closed smile.
Kooli: his flame tips flicker softly the whole time like a gentle flame; he is not real fire, no smoke, no sparks except the blue and yellow magic swirl where described; he keeps his size (45 cm), his round golden-yellow glasses, the yellow "Kooli" lettering on his belly and his gold badge on his left chest (the viewer's right when he faces us) in every frame; gloves with four fingers.
Talking and mouths: Only Kooli's mouth moves: he talks from 0.0 s to 2.4 s. All humans keep their mouths closed and still; nobody else is talking.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, Kooli changing shape, colour or size, badge switching sides.
```

**Pentru montaj:**
- **Voce:** KOOLI: „Azi lecția prinde viață pe tablă!” 0:12,0 – 0:14,4 (în clip: 0,0 – 2,4 s).
- **Muzică și efecte:** Replica lui Kooli; 0:13,6 un „boing” moale, discret, la săritură; muzica la −12 dB.
- **Pe ecran:** Colțul tablei din dreapta: verde → captura din lecție (Cifo pe ecranul de start). Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] insigna aurie a lui Kooli e pe pieptul LUI stâng, adică în DREAPTA noastră când ne privește, deasupra scrisului „Kooli”
- [ ] cele trei vârfuri ale flăcării se duc spre stânga-sus a imaginii (partea lui dreaptă), cu conturul albastru-deschis
- [ ] ochelari rotunzi galbeni, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși albaștri cu talpă galbenă
- [ ] în clipul video, doar gura lui Kooli se mișcă
- [ ] fețele, părul și hainele (copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli arată cu mâna STÂNGĂ (cea din dreapta noastră), mâna dreaptă pe șold, ca în kooli.png
- [ ] copiii din fundal cu gurile închise

---

### CADRUL 06 · 0:14,5 – 0:18,5 (4,0 s) · „Lecția animată, pe tablă”

**Pe scurt:** Cadru larg din spatele clasei: toți copiii privesc lecția animată; Elena arată spre tablă.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Lecții animate, după programă, conduse în ritmul dumneavoastră: automat sau pas cu pas.” (0:14,7 – 0:20,4; continuă în C07)

**Atașează:** `elena-fisa.png`, `copiii-fisa.png`, `andrei-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 06 of a 31-shot ad (4.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the whiteboard and the heads of the children in the middle column stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Wide shot from the middle of the back wall: all twenty children seen from behind and three-quarter behind, sitting at the desks in three columns, all looking at the large glowing interactive whiteboard (plain bright green screen) on the front wall; every desk is occupied.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: small in frame, standing to the left of the board, facing between the board and the class, closed-lip smile, mouth closed.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: all twenty, seen from behind and three-quarter behind (only cheeks and ears visible), attentive, small natural head tilts, hands on desks; mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: wide shot; 24 mm lens; camera height 1.5 m; from the middle of the back wall; START position of a slow 40 cm dolly-in; the board centred; f/5.6.
LIGHTING: morning daylight 5600 K from the window on the left; the board is the main light source at the front: render it bright green, but its spill on the children is soft neutral white-blue; the children's silhouettes are gently rim-lit.
COLOUR GRADE: bright, airy grade; the board glow is the brightest point of the image.
COMPOSITION: 16:9 frame; the whiteboard and the heads of the children in the middle column stay inside the 9:16 column.
MOOD: a whole class absorbed in the lesson.
MOUTHS: Elena: mouth closed, closed-lip smile, NOT talking. Children: mouths closed (only cheeks and ears visible).
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, children turning to talk, raised index finger explaining, teacher lecturing with open mouth.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 06 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Elena has stepped toward the class and gestures with her right palm open toward the board, eyes on the class, mouth closed; two children in the window column exchange a quick closed-lip smile; the camera is 40 cm closer.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the whiteboard and the heads of the children in the middle column stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Wide shot from the middle of the back wall: all twenty children seen from behind and three-quarter behind, sitting at the desks in three columns, all looking at the large glowing interactive whiteboard (plain bright green screen) on the front wall; every desk is occupied.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: one step closer to the class, to the left of the board, right palm open toward the board, eyes on the class, mouth closed in a closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: attentive, all looking at the board; two children in the window column turned toward each other with closed-lip smiles; all mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and height; the camera has dollied 40 cm closer; the board is still centred.
LIGHTING: morning daylight 5600 K from the window on the left; the board is the main light source at the front: render it bright green, but its spill on the children is soft neutral white-blue; the children's silhouettes are gently rim-lit.
COLOUR GRADE: bright, airy grade; the board glow is the brightest point of the image.
COMPOSITION: 16:9 frame; the whiteboard and the heads of the children in the middle column stay inside the 9:16 column.
MOOD: a whole class absorbed in the lesson.
MOUTHS: Elena: mouth closed, NOT talking. Children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, children turning to talk, raised index finger explaining, teacher lecturing with open mouth.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 06, 4.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 4.0 seconds. If the tool makes a longer clip, do all the action within the first 4.0 seconds and then hold the last pose completely still.
Camera: slow dolly-in of 40 cm over 4 seconds.
Action, beat by beat (seconds from the start of the clip):
- 0.0–1.0 s: the children watch the glowing board.
- 1.0–2.0 s: two children in the window column turn their heads toward each other with closed-lip smiles, then back to the board.
- 2.0–3.0 s: Elena, to the left of the board, takes a step toward the class and gestures with her open right palm toward the board; mouth closed.
- 3.0–4.0 s: a boy in the wall column rises a little on his chair to see better, then sits down again.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Lecții animate, după programă, conduse în ritmul dumneavoastră: automat sau pas cu pas.” 0:14,7 – 0:20,4 (continuă în C07).
- **Muzică și efecte:** Narator; muzica la −12 dB; fără vocea lecției (lecția rulează cu „🔇 Citesc eu”, ca să nu se audă altă voce).
- **Pe ecran:** Pe tabla verde: captura lecției animate „Adunăm până la 1000, în coloană”: Cifo lângă o adunare în coloană; captură statică sau înregistrare cu vocea oprită, în care Cifo NU mișcă gura. Text pe ecran T1: „Lecții animate, după programă” (0:15,0 – 0:18,3).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] toate băncile ocupate
- [ ] Kooli nu apare
- [ ] pe pereți nimic cu litere, nicio icoană, steag sau portret

---

### CADRUL 07 · 0:18,5 – 0:21,5 (3,0 s) · „Pas cu pas, cu telecomanda”

**Pe scurt:** Elena apasă telecomanda; lecția trece la pasul următor; dă din cap, mulțumită.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** continuă: „…automat sau pas cu pas.” (până la 0:20,4)

**Atașează:** `elena-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 07 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena's hand with the remote and her face stay inside the 9:16 column, on the vertical centre line.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Elena stands next to the interactive whiteboard, whose glowing green edge fills the left side of the frame; in the foreground at the bottom, the blurred heads of three or four front-row children.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: medium shot from the waist up, three-quarter view, standing next to the board, holding the small grey presentation remote at waist level in her right hand, thumb resting on the button, looking at her class (toward camera-right); relaxed eyebrows; mouth closed in a closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: three or four blurred heads in the foreground row; mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 50 mm lens; camera height 1.4 m; 30 degrees off her right side; static; f/2.8, the foreground children blurred.
LIGHTING: morning daylight 5600 K from back-left, giving a rim light on her ponytail; soft white-blue light from the board falls on her face from the left.
COLOUR GRADE: bright warm-neutral morning grade.
COMPOSITION: 16:9 frame; Elena's hand with the remote and her face stay inside the 9:16 column, on the vertical centre line.
MOOD: confident, in control of the lesson.
MOUTHS: Elena: mouth closed, closed-lip smile, NOT talking. Children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, phone in hand, remote with logo, laser pointer beam.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 07 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: she has just pressed the remote; the board light on her face from the left is a little brighter; she gives a small satisfied nod, eyebrows slightly raised, closed-lip smile, eyes back on the class.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena's hand with the remote and her face stay inside the 9:16 column, on the vertical centre line.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Elena stands next to the interactive whiteboard, whose glowing green edge fills the left side of the frame; in the foreground at the bottom, the blurred heads of three or four front-row children.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: medium shot, the remote in her right hand at waist level, face lit a little brighter by the board, small satisfied nod, eyebrows slightly raised, eyes on the class, mouth closed in a closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: blurred heads in the foreground; mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: morning daylight 5600 K from back-left, giving a rim light on her ponytail; soft white-blue light from the board falls on her face from the left.
COLOUR GRADE: bright warm-neutral morning grade.
COMPOSITION: 16:9 frame; Elena's hand with the remote and her face stay inside the 9:16 column, on the vertical centre line.
MOOD: confident, in control of the lesson.
MOUTHS: Elena: mouth closed, NOT talking. Children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, phone in hand, remote with logo, laser pointer beam.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 07, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Elena holds the remote at waist level and looks at the class.
- 0.8–1.3 s: she presses the button with her thumb; her gaze moves to the board on the left.
- 1.3–2.0 s: the light of the board changes on her face (the next step of the lesson).
- 2.0–3.0 s: she looks back at the class and nods once, satisfied, with a closed-lip smile.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…automat sau pas cu pas.” până la 0:20,4. La 0:21,2 (în ultimele 0,3 s ale acestui cadru) începe N3: „Apoi, jocul…”.
- **Muzică și efecte:** 0:19,3 clic mic de telecomandă; muzica la −12 dB.
- **Pe ecran:** Marginea tablei din stânga: verde → captura lecției la pasul următor, cu bara de jos (modul „👆 Pas cu pas”, butonul „Mai departe ▶”). Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] telecomanda e gri, fără marcă
- [ ] Elena dă din cap o singură dată, cu gura închisă

---

### CADRUL 08 · 0:21,5 – 0:24,0 (2,5 s) · „Pornim jocul”

**Pe scurt:** Prim-plan: degetul Elenei atinge de două ori tabla și pornește jocul în echipe.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Apoi, jocul: două echipe, cu întrebări din lecția de azi.” (0:21,2 – 0:25,5; începe în C07, continuă în C09)

**Atașează:** `elena-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 08 of a 31-shot ad (2.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the two touch points (middle, then lower) stay on the vertical centre line, inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Close-up of the large interactive whiteboard: a plain bright green screen fills most of the frame, the thin light-grey frame without logo along the top and right edges.
CHARACTERS IN FRAME:
- only the right hand and forearm of Elena are visible (match elena-fisa.png for the sleeve): a woman's slim hand with natural short unpainted nails, the buttoned cuff of a long-sleeved cream blouse and the edge of a grey knitted vest at the frame edge; her face is NOT in the frame; the hand enters from the right with the index finger extended toward the middle of the screen.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: close-up; 50 mm lens; camera at hand height (1.3 m); 20 degrees to the board; static; f/2.8.
LIGHTING: soft daylight 5600 K from the window on the left; the board's glow on her fingers, kept neutral white on the skin.
COLOUR GRADE: clean, bright, neutral-warm grade.
COMPOSITION: 16:9 frame; the two touch points (middle, then lower) stay on the vertical centre line, inside the 9:16 column.
MOOD: let the game begin.
MOUTHS: No face is visible; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, face, extra hands, neon nail polish.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 08 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the fingertip has just touched the lower part of the green screen; a warm white-gold flash glows over the screen.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the two touch points (middle, then lower) stay on the vertical centre line, inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Close-up of the large interactive whiteboard: a bright green screen fills most of the frame, the thin light-grey frame without logo along the top and right edges; a warm white-gold flash glows over the screen.
CHARACTERS IN FRAME:
- only the right hand and forearm of Elena are visible (match elena-fisa.png for the sleeve): a woman's slim hand with natural short unpainted nails, the buttoned cuff of a long-sleeved cream blouse and the edge of a grey knitted vest at the frame edge; her face is NOT in the frame; the index fingertip rests on the lower part of the screen.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical static framing.
LIGHTING: soft daylight 5600 K from the window on the left; the board's glow on her fingers, kept neutral white on the skin.
COLOUR GRADE: clean, bright, neutral-warm grade.
COMPOSITION: 16:9 frame; the two touch points (middle, then lower) stay on the vertical centre line, inside the 9:16 column.
MOOD: let the game begin.
MOUTHS: No face is visible; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, face, extra hands, neon nail polish.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 08, 2.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 2.5 seconds. If the tool makes a longer clip, do all the action within the first 2.5 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.5 s: Elena's right hand enters from the right.
- 0.5–1.4 s: the index finger taps the middle of the screen; a small ring of light appears.
- 1.4–1.8 s: the finger taps a second time, lower; another small ring of light.
- 1.8–2.5 s: the screen flashes warm white-gold.
Talking and mouths: Nobody in the frame is talking; no faces are visible.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Apoi, jocul: două echipe, cu întrebări din lecția de azi.” (a început la 0:21,2, continuă în C09 până la 0:25,5).
- **Muzică și efecte:** 0:22,0 și 0:22,9 clicuri moi; 0:23,3 un „ta-da” scurt de xilofon (3 note urcătoare).
- **Pe ecran:** Pe verde: captura paginii jocului „🏟️ Quiz Arena” (clasa demo a II-a): cardul „📚 Ce exersăm azi?” cu „📖 Lecția predată azi” bifată (lecția „Adunăm până la 1000, în coloană”), cardul „Cine joacă” cu „👥 Echipă contra echipă” (Echipa Roșie / Echipa Albastră, nume inventate din demo); la 0:22,0 atingerea pe „👥 Echipă contra echipă”, la 0:22,9 pe „▶ Pornește jocul”. Fără text adăugat. Pagina clasei NU se filmează (are cardul „🏆 Clasament”).

**Verifică înainte să mergi mai departe:**
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] nicio față
- [ ] aceeași mânecă crem ca în C03

---

### CADRUL 09 · 0:24,0 – 0:27,0 (3,0 s) · „Două echipe”

**Pe scurt:** Cadru larg: clasa împărțită în Echipa Roșie și Echipa Albastră; entuziasm, un high-five fără cuvinte.

**Vorbește:** NARATOR (din afara cadrului), până la 0:25,5 · **Replica:** continuă: „…cu întrebări din lecția de azi.” (până la 0:25,5)

**Atașează:** `elena-fisa.png`, `andrei-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 09 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the board with the two teams and the children in the middle of the class stay inside the 9:16 column; the board in the right part of the column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Wide shot from the front-left corner of the classroom toward the children and the large interactive whiteboard (plain bright green screen) on the right. The class is split into two halves: the left half is the Red Team (ten children), with a coral paper strip taped along the front edge of its first desk; the right half is the Blue Team (ten children), with a blue paper strip along the front edge of its first desk; no writing on the strips.
CHARACTERS IN FRAME:
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: all twenty, facing roughly toward the camera in three-quarter view, sitting at their desks, looking at the board, excited faces; all mouths closed, closed-lip smiles.
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: in the right half (Blue Team), second row, sitting, eyes on the board, mouth closed.
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: small in frame, standing near the board, closed-lip smile, mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: wide shot; 24 mm lens; camera height 1.3 m; from the front-left corner; START position of a slow 8-degree pan to the right; f/5.6.
LIGHTING: morning daylight 5600 K from the window on the left wall, behind the camera on the left; the board glows warm and soft (coral and blue are added in editing, no aggressive red).
COLOUR GRADE: bright, cheerful grade, coral and blue accents kept soft.
COMPOSITION: 16:9 frame; the board with the two teams and the children in the middle of the class stay inside the 9:16 column; the board in the right part of the column.
MOOD: excitement before the game, fair play.
MOUTHS: All children including Andrei: mouths closed, closed-lip smiles. Elena: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, team jerseys with numbers, cheering with open mouths, scoreboard, trophy.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 09 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the camera has panned 8 degrees right; two children of the Blue Team are doing a silent high-five; the Red Team children clench their fists happily on the desk; Andrei rubs his palms together, eyes on the board; Elena holds her palms together in front of her chest with a closed-lip smile.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the board with the two teams and the children in the middle of the class stay inside the 9:16 column; the board in the right part of the column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Wide shot from the front-left corner of the classroom toward the children and the large interactive whiteboard (plain bright green screen) on the right. The class is split into two halves: the left half is the Red Team (ten children), with a coral paper strip taped along the front edge of its first desk; the right half is the Blue Team (ten children), with a blue paper strip along the front edge of its first desk; no writing on the strips.
CHARACTERS IN FRAME:
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: Red Team (left half): fists clenched happily on the desks; Blue Team (right half): sitting up straight, two of them doing a high-five; all mouths closed, closed-lip smiles.
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: Blue Team, second row, rubbing his palms together, eyes on the board, mouth closed.
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: near the board, palms together in front of her chest, closed-lip smile, mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and position; the camera has panned 8 degrees to the right.
LIGHTING: morning daylight 5600 K from the window on the left wall, behind the camera on the left; the board glows warm and soft (coral and blue are added in editing, no aggressive red).
COLOUR GRADE: bright, cheerful grade, coral and blue accents kept soft.
COMPOSITION: 16:9 frame; the board with the two teams and the children in the middle of the class stay inside the 9:16 column; the board in the right part of the column.
MOOD: excitement before the game, fair play.
MOUTHS: All children including Andrei: mouths closed. Elena: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, team jerseys with numbers, cheering with open mouths, scoreboard, trophy.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 09, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: slow pan of 8 degrees to the right over 3 seconds.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.6 s: the children sit and look at the board.
- 0.6–1.5 s: the Red Team clench their fists on the desks with excitement; the Blue Team sit up straight; Andrei rubs his palms.
- 1.5–2.3 s: two Blue Team children give each other a silent high-five; mouths closed.
- 2.3–3.0 s: Elena, next to the board, joins her palms in front of her chest with a closed-lip smile.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…cu întrebări din lecția de azi.” până la 0:25,5.
- **Muzică și efecte:** Narator; 0:25,5 sunetul palmelor (high-five); râsete de copii foarte discrete, fără cuvinte (−20 dB); muzica urcă la −10 dB după 0:25,5.
- **Pe ecran:** Pe verde: captura jocului „🏟️ Quiz Arena” pornit: Echipa Roșie (stânga) și Echipa Albastră (dreapta), prima întrebare din adunarea în coloană. Text pe ecran T2: „Jocuri în echipe, din lecția de azi” (0:24,3 – 0:26,8).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena, Andrei, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] benzile de hârtie sunt coral (nu roșu aprins) și albastru, fără scris
- [ ] niciun tablou de scor, nicio cupă

---

### CADRUL 10 · 0:27,0 – 0:30,0 (3,0 s) · „Cine știe răspunsul?”

**Pe scurt:** Contracâmp: Kooli cheamă Echipa Albastră; copiii ridică mâna, Andrei cel mai sus.

**Vorbește:** KOOLI (în cadru) · **Replica:** KOOLI: „Echipa Albastră, la tablă! Cine știe răspunsul?” (0:27,1 – 0:29,9)

**Atașează:** `kooli.png`, `kooli-fisa.png`, `andrei-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 10 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli, large, in the lower centre of the 9:16 column; the raised hands of the children behind him also inside it.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Reverse shot from beside the whiteboard toward the pupils' desks: the teacher's desk top runs along the bottom of the frame; behind Kooli, softly blurred, the Blue Team children at their desks with backpacks hanging on the chair backs. The whiteboard is behind the camera.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: standing on the teacher's desk in the foreground centre, his back to the board, front view facing the camera, large (about one third of the frame height), his right arm stretched out toward the right side of the frame (toward the Blue Team), mouth closed in a smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: six or seven Blue Team children softly blurred at their desks behind Kooli, hands still down, mouths closed.
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: in the blurred background, centre-right, sitting at his desk, mouth closed.
CAMERA: medium shot; 35 mm lens; camera height 1.2 m; from beside the board toward the desks; static; f/2.8, the children blurred but their raised hands readable.
LIGHTING: morning daylight 5600 K from the window, which is now on the right of the frame (reverse angle); the board's light from behind the camera lights Kooli's face softly from the front; soft blue rim light from Kooli on the raised hands of the front row.
COLOUR GRADE: bright morning grade, Kooli's blue and gold saturated, background soft.
COMPOSITION: 16:9 frame; Kooli, large, in the lower centre of the 9:16 column; the raised hands of the children behind him also inside it.
MOOD: playful challenge.
MOUTHS: Kooli: mouth closed in a smile (about to talk). All children including Andrei: mouths closed.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, children shouting, children's mouths open.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 10 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Kooli points cheerfully toward Andrei in the background, mouth closed in a happy smile; behind him five children raise their hands high at the same time, Andrei highest and half standing up from his chair, all with closed-lip smiles.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli, large, in the lower centre of the 9:16 column; the raised hands of the children behind him also inside it.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Reverse shot from beside the whiteboard toward the pupils' desks: the teacher's desk top runs along the bottom of the frame; behind Kooli, softly blurred, the Blue Team children at their desks with backpacks hanging on the chair backs. The whiteboard is behind the camera.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: on the desk, front view, pointing cheerfully toward Andrei in the background, eyebrows up, flame tips flickering, mouth closed in a happy smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: five Blue Team children with their hands raised high, some wiggling their fingers, eyes wide, eyebrows up; mouths closed, closed-lip smiles.
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: centre-right in the background, raising his hand highest and half standing up from his chair, eyes wide, mouth closed in a closed-lip smile.
CAMERA: identical framing.
LIGHTING: morning daylight 5600 K from the window, which is now on the right of the frame (reverse angle); the board's light from behind the camera lights Kooli's face softly from the front; soft blue rim light from Kooli on the raised hands of the front row.
COLOUR GRADE: bright morning grade, Kooli's blue and gold saturated, background soft.
COMPOSITION: 16:9 frame; Kooli, large, in the lower centre of the 9:16 column; the raised hands of the children behind him also inside it.
MOOD: playful challenge.
MOUTHS: Kooli: mouth closed in a happy smile. All children including Andrei: mouths closed, no "me! me!".
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, children shouting, children's mouths open.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 10, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.1 s: Kooli stands on the desk facing the camera, the blurred Blue Team behind him.
- 0.1–1.2 s: Kooli starts talking and stretches his right arm toward the Blue Team on the right of the frame.
- 1.2–1.4 s: Kooli raises his left hand to his glasses like a sun visor, as if searching for someone, eyebrows up.
- 1.4–2.9 s: in the background five children raise their hands at the same moment, straight and eager, some wiggling their fingers; Andrei raises his hand highest and half rises from his chair; mouths closed.
- 2.9–3.0 s: Kooli finishes, smiles with his mouth closed and points at Andrei.
Kooli: his flame tips flicker softly the whole time like a gentle flame; he is not real fire, no smoke, no sparks except the blue and yellow magic swirl where described; he keeps his size (45 cm), his round golden-yellow glasses, the yellow "Kooli" lettering on his belly and his gold badge on his left chest (the viewer's right when he faces us) in every frame; gloves with four fingers.
Talking and mouths: Only Kooli's mouth moves: he talks from 0.1 s to 2.9 s. All humans keep their mouths closed and still; nobody else is talking.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, Kooli changing shape, colour or size, badge switching sides.
```

**Pentru montaj:**
- **Voce:** KOOLI: „Echipa Albastră, la tablă! Cine știe răspunsul?” 0:27,1 – 0:29,9 (în clip: 0,1 – 2,9 s).
- **Muzică și efecte:** Replica lui Kooli; 0:28,4 foșnet de haine la ridicarea mâinilor; muzica la −12 dB.
- **Pe ecran:** Fără captură (tabla e în spatele camerei). Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] insigna aurie a lui Kooli e pe pieptul LUI stâng, adică în DREAPTA noastră când ne privește, deasupra scrisului „Kooli”
- [ ] cele trei vârfuri ale flăcării se duc spre stânga-sus a imaginii (partea lui dreaptă), cu conturul albastru-deschis
- [ ] ochelari rotunzi galbeni, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși albaștri cu talpă galbenă
- [ ] în clipul video, doar gura lui Kooli se mișcă
- [ ] fețele, părul și hainele (Andrei, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] copiii ridică mâna cu gura închisă (fără „eu! eu!”)
- [ ] lumina vine acum din dreapta (contracâmp)
- [ ] Kooli ocupă cam o treime din înălțimea cadrului

---

### CADRUL 11 · 0:30,0 – 0:33,0 (3,0 s) · „Răspuns corect!”

**Pe scurt:** Andrei la tablă: se gândește, atinge răspunsul, sare cu pumnii sus; colegii sar și ei.

**Vorbește:** nimeni (efect de răspuns corect și muzică) · **Replica:** —

**Atașează:** `andrei-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 11 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Andrei from the waist up and his finger on the screen stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Andrei stands at the large interactive whiteboard (plain bright green screen, filling the side of the frame at an angle); behind him, blurred, four Blue Team classmates at their desks.
CHARACTERS IN FRAME:
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: medium shot from the waist up, three-quarter view, standing at the board after a short run, concentrating, eyebrows furrowed, lips pressed together, right index finger raised in front of the screen, eyes looking up-left as he thinks; mouth closed.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: four Blue Team classmates seated and blurred in the background; mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 35 mm lens; camera height 1.1 m (Andrei's eye level); 35 degrees to the board; START position of a short 15 cm track that follows his jump; f/2.8.
LIGHTING: the board's glow lights Andrei's face softly (neutral white on the skin); morning daylight 5600 K from back-left.
COLOUR GRADE: bright morning grade, joyful.
COMPOSITION: 16:9 frame; Andrei from the waist up and his finger on the screen stay inside the 9:16 column.
MOOD: concentration turning into pure joy.
MOUTHS: Andrei: mouth closed, lips pressed together, NOT talking. Classmates: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, children shouting, mouths forming words, crying.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 11 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Andrei is in mid-jump with both fists up in joy, a frozen wide smile showing his one missing front tooth, eyes squeezed happily, his hoodie lifted slightly; the classmates in the blurred background stand with their arms up and frozen wide smiles.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Andrei from the waist up and his finger on the screen stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Andrei stands at the large interactive whiteboard (plain bright green screen, filling the side of the frame at an angle); behind him, blurred, four Blue Team classmates at their desks.
CHARACTERS IN FRAME:
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: jumping with both fists up, a frozen wide smile showing the missing front tooth (a still smile, not talking, not shouting), eyes squeezed happily, hoodie lifted slightly.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: four classmates standing up in the blurred background with arms up and frozen wide smiles, not talking.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and height; the camera has tracked 15 cm with his jump.
LIGHTING: the board's glow lights Andrei's face softly (neutral white on the skin); morning daylight 5600 K from back-left.
COLOUR GRADE: bright morning grade, joyful.
COMPOSITION: 16:9 frame; Andrei from the waist up and his finger on the screen stay inside the 9:16 column.
MOOD: concentration turning into pure joy.
MOUTHS: Andrei and the classmates: frozen wide smiles that do not move and do not form words; nobody is talking or shouting.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed or frozen in a still smile that never forms words.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, children shouting, mouths forming words, crying.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 11, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static, then a short 15 cm track following the jump from 1.6 s.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Andrei arrives running, stops at the board, looks at the screen, eyebrows furrowed, lips pressed together.
- 0.8–1.4 s: he raises his right index finger and thinks for a moment, eyes up-left.
- 1.4–1.6 s: he taps the answer on the screen.
- 1.6–2.3 s: he jumps with both fists up; a wide smile with his teeth showing appears and then stays frozen; eyes squeezed.
- 2.3–3.0 s: in the background the Blue Team classmates jump up with their arms raised, frozen wide smiles.
Talking and mouths: Nobody in the frame is talking; all mouths are closed or frozen in a still smile. Nobody's lips move, nobody shouts.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** Fără voce.
- **Muzică și efecte:** 0:30,0 pași mici de fugă; 0:31,4 clopoțel de răspuns corect (din aplicație); 0:31,6 râsete de copii foarte discrete, fără cuvinte, și o bătaie din palme (−18 dB); muzica urcă la −8 dB.
- **Pe ecran:** Pe verde: captura „🏟️ Quiz Arena” cu răspunsul ales marcat corect (bifa verde) și punctul adăugat Echipei Albastre. Fără text adăugat. Fără fereastra „🎉 Recompensele jocului”.

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Andrei, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] Andrei: zâmbetul larg e NEMIȘCAT, se vede dintele lipsă
- [ ] nimeni nu strigă, nicio gură nu formează cuvinte

---

### CADRUL 12 · 0:33,0 – 0:35,0 (2,0 s) · „Toată clasa aplaudă”

**Pe scurt:** Elena aplaudă și încurajează și echipa cealaltă; copiii din Echipa Roșie aplaudă și ei.

**Vorbește:** nimeni (muzică) · **Replica:** —

**Atașează:** `elena-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 12 of a 31-shot ad (2.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena clapping stays in the centre of the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Medium shot over the blurred shoulders of three Red Team children in the foreground (three-quarter back view); the coral paper strip on the front desk; Elena stands next to the green interactive whiteboard, which is to her right in the frame.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: medium shot, standing next to the board, clapping her hands slowly at chest level, eyes toward Andrei who is off-frame to the left, eyebrows raised, warm closed-lip smile; mouth closed.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: three Red Team children in the blurred foreground, three-quarter back view, closed-lip smiles; mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 50 mm lens; camera height 1.3 m; over the shoulders of the foreground children; static; f/2.8.
LIGHTING: morning daylight 5600 K from the window on the left; warm light from the board on the right on Elena's cheek.
COLOUR GRADE: bright warm grade.
COMPOSITION: 16:9 frame; Elena clapping stays in the centre of the 9:16 column.
MOOD: warmth and fair play.
MOUTHS: Elena: mouth closed, closed-lip smile, NOT talking. Foreground children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Elena talking, cheering mouths.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 12 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Elena has finished clapping, her hands joined, and nods encouragingly toward the Red Team children in the foreground; the foreground children are clapping too.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena clapping stays in the centre of the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Medium shot over the blurred shoulders of three Red Team children in the foreground (three-quarter back view); the coral paper strip on the front desk; Elena stands next to the green interactive whiteboard, which is to her right in the frame.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: hands joined after clapping, eyes on the Red Team in the foreground, an encouraging nod, closed-lip smile, mouth closed.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: three Red Team children in the blurred foreground, clapping, shoulders slightly raised, mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: morning daylight 5600 K from the window on the left; warm light from the board on the right on Elena's cheek.
COLOUR GRADE: bright warm grade.
COMPOSITION: 16:9 frame; Elena clapping stays in the centre of the 9:16 column.
MOOD: warmth and fair play.
MOUTHS: Elena: mouth closed, NOT talking. Children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Elena talking, cheering mouths.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 12, 2.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 2.0 seconds. If the tool makes a longer clip, do all the action within the first 2.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.9 s: Elena claps slowly three times with a closed-lip smile, looking toward Andrei off-frame left.
- 0.6–1.4 s: the three Red Team children in the foreground clap too (fair play).
- 1.4–2.0 s: Elena looks at the Red Team and nods encouragingly; mouth closed.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** Fără voce.
- **Muzică și efecte:** Aplauze reale de clasă, scurte (−16 dB); muzica la −8 dB, coboară la −12 dB la 0:34,8 pentru narator.
- **Pe ecran:** Tăietură simplă. Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] banda coral pe banca din față
- [ ] Elena aplaudă cu gura închisă

---

### CADRUL 13 · 0:35,0 – 0:39,0 (4,0 s) · „Grupa remedială”

**Pe scurt:** La masa rotundă, Elena lucrează cu șase copii; o fetiță cu ochelari roz înțelege exercițiul.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Cei care au nevoie de mai mult sprijin lucrează în grupe remediale, cu planul orei gata făcut.” (0:35,0 – 0:42,0; continuă în C14)

**Atașează:** `elena-fisa.png`, `copiii-fisa.png`, `d1-clasa-dimineata.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 13 of a 31-shot ad (4.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the round table, Elena and the two children next to her stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. The low round light-wood table in the front-right corner of the classroom, midday; the rest of the classroom behind is empty (the remedial hour is after classes). On the table: open notebooks with drawn lines and no readable writing, coloured pencils in a jar, an eraser, a small warm desk lamp switched on; Elena's tablet in a grey case without logo, its screen plain bright green, lies on her left.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: sitting at the round table, leaning slightly forward, patient, a pencil in her right hand, eyes on the children's notebooks, gentle eyebrows; mouth closed in a closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: six of them at the table (three girls, three boys; Andrei is NOT in this group) writing in notebooks; among them the girl with pink round glasses, sitting next to Elena, looking unsure at her notebook, eyebrows raised; all mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium-wide shot; 35 mm lens; camera height 1.0 m (table height plus 25 cm); three-quarter angle; START position of a slow 10-degree arc around the table; f/4.
LIGHTING: midday daylight 5000 K, slightly warmer, from the window on the left; the small desk lamp on the table gives a warm 3500 K fill.
COLOUR GRADE: warm, quiet, intimate grade.
COMPOSITION: 16:9 frame; the round table, Elena and the two children next to her stay inside the 9:16 column.
MOOD: patience and care, small victories.
MOUTHS: Elena: mouth closed, closed-lip smile, NOT talking. All six children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable writing in notebooks, sad crying children, kitchen timer.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 13 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the camera has arced 10 degrees; Elena gives a thumbs-up to a boy at the table; the girl with pink glasses writes with a closed-lip smile.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the round table, Elena and the two children next to her stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. The low round light-wood table in the front-right corner of the classroom, midday; the rest of the classroom behind is empty (the remedial hour is after classes). On the table: open notebooks with drawn lines and no readable writing, coloured pencils in a jar, an eraser, a small warm desk lamp switched on; Elena's tablet in a grey case without logo, its screen plain bright green, lies on her left.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: sitting at the round table, giving a thumbs-up with her left hand to a boy across the table, closed-lip smile, mouth closed.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: six children writing; the girl with pink glasses writes happily with a closed-lip smile; the boy looks up at Elena with a closed-lip smile; one child rubs with an eraser; all mouths closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and height; the camera has arced 10 degrees around the table.
LIGHTING: midday daylight 5000 K, slightly warmer, from the window on the left; the small desk lamp on the table gives a warm 3500 K fill.
COLOUR GRADE: warm, quiet, intimate grade.
COMPOSITION: 16:9 frame; the round table, Elena and the two children next to her stay inside the 9:16 column.
MOOD: patience and care, small victories.
MOUTHS: Elena: mouth closed, NOT talking. All children: mouths closed.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable writing in notebooks, sad crying children, kitchen timer.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 13, 4.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 4.0 seconds. If the tool makes a longer clip, do all the action within the first 4.0 seconds and then hold the last pose completely still.
Camera: slow 10-degree arc around the table over 4 seconds.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: the six children write in their notebooks; one rubs with an eraser.
- 0.8–2.0 s: the girl with pink glasses looks unsure at her notebook; Elena leans toward her and points at a line with her pencil; mouth closed.
- 2.0–2.8 s: the girl understands: her eyes light up, she nods, smiles with closed lips and writes.
- 2.8–4.0 s: a boy looks up at Elena; Elena gives him a thumbs-up; mouth closed.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Cei care au nevoie de mai mult sprijin lucrează în grupe remediale, cu planul orei gata făcut.” 0:35,0 – 0:42,0.
- **Muzică și efecte:** Narator; creioane pe hârtie, discret; muzica la −12 dB, mai liniștită (doar pian).
- **Pe ecran:** Pe ecranul tabletei (verde, la marginea cadrului): captura „🧩 Ore remediale (ÎR)”, fila „🕘 Ora remedială”. Text pe ecran T3: „Ore remediale, cu planul gata făcut” (0:35,5 – 0:38,8).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] Andrei NU e la masă
- [ ] fetița cu ochelari roz e aceeași din copiii-fisa.png
- [ ] în caiete nu se citește nimic

---

### CADRUL 14 · 0:39,0 – 0:42,0 (3,0 s) · „Planul orei, gata făcut”

**Pe scurt:** Peste umărul Elenei: tableta cu planul orei remediale; pornește cronometrul.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** continuă: „…cu planul orei gata făcut.” (până la 0:42,0)

**Atașează:** `elena-fisa.png`, `obiecte-fisa.png`, `d1-clasa-dimineata.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 14 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the tablet screen held in Elena's hands is in the centre of the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Over-the-shoulder close-up at the round table: a tablet in a grey protective case without logo, its screen a plain bright green screen, tilted 20 degrees toward the camera, no reflections; in the blurred background, children's hands writing in notebooks on the light-wood table.
CHARACTERS IN FRAME:
- only Elena's hands from the wrists, holding the tablet confidently (match elena-fisa.png for the buttoned cream blouse cuffs), natural short nails, her right thumb resting on the screen; a hint of her left shoulder in the grey knitted vest at the frame edge; her face is NOT visible.
- children: only their hands writing, blurred in the background; faces not visible.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: close-up over Elena's left shoulder; 85 mm lens; camera height 1.0 m; static; f/2.8.
LIGHTING: midday daylight 5000 K from the window on the left; no strong reflections on the screen.
COLOUR GRADE: warm, calm grade.
COMPOSITION: 16:9 frame; the tablet screen held in Elena's hands is in the centre of the 9:16 column.
MOOD: everything is ready, nothing to prepare.
MOUTHS: No faces are visible; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable notebook writing, screen reflections, face.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 14 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: her right index finger has just tapped the lower part of the green screen.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the tablet screen held in Elena's hands is in the centre of the 9:16 column.
SET, the classroom (match the attached d1-clasa-dimineata.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Over-the-shoulder close-up at the round table: a tablet in a grey protective case without logo, its screen a plain bright green screen, tilted 20 degrees toward the camera, no reflections; in the blurred background, children's hands writing in notebooks on the light-wood table.
CHARACTERS IN FRAME:
- Elena's hands holding the tablet, her right index finger resting on the lower part of the green screen; face not visible.
- children's blurred hands writing in the background.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: midday daylight 5000 K from the window on the left; no strong reflections on the screen.
COLOUR GRADE: warm, calm grade.
COMPOSITION: 16:9 frame; the tablet screen held in Elena's hands is in the centre of the 9:16 column.
MOOD: everything is ready, nothing to prepare.
MOUTHS: No faces are visible; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable notebook writing, screen reflections, face.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 14, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Elena holds the tablet; the children's hands keep writing in the background.
- 0.8–1.8 s: her right thumb scrolls gently up on the screen.
- 1.8–2.4 s: her right index finger taps once on the lower part of the screen.
- 2.4–3.0 s: she holds still; the hands in the background keep writing.
Talking and mouths: Nobody in the frame is talking; no faces are visible.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…cu planul orei gata făcut.” până la 0:42,0.
- **Muzică și efecte:** Narator; 0:40,8 clic moale; 0:41,4 un tic-tac moale de cronometru (2 tic-uri).
- **Pe ecran:** Pe verde: captura „🧩 Ore remediale (ÎR)” → „🕘 Ora remedială”, grupa demo, cu pașii: Încălzire (5 minute), Micro-lecție (8), Exersare gradată (20), Joc în echipă (7), Bilet de ieșire (5); la 0:40,8 se apasă ▶ la „Încălzire” și pornește cronometrul. Fără text adăugat.

**Verifică înainte să mergi mai departe:**
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] nicio față
- [ ] husa tabletei gri, fără marcă
- [ ] ecranul fără reflexii

---

### CADRUL 15 · 0:42,0 – 0:45,5 (3,5 s) · „Acasă, Provocarea zilei”

**Pe scurt:** Seara, acasă: Andrei pe canapea cu tableta, mama Ana lângă el îl încurajează din priviri.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Acasă, Provocarea zilei continuă lecția: cinci întrebări, cam cinci minute, cu linkul trimis părinților.” (0:42,1 – 0:48,2; continuă în C16)

**Atașează:** `andrei-fisa.png`, `ana-fisa.png`, `d2-sufragerie-seara.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 15 of a 31-shot ad (3.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Andrei with the tablet in the centre of the 9:16 column; Ana in its right part.
SET, Andrei's living room (match the attached d2-sufragerie-seara.png plate): a cosy Romanian living room in the evening: a light-grey fabric sofa with yellow cushions, a round soft cream rug on a warm wooden floor, a floor lamp with a warm fabric shade switched on at the back right of the sofa, green potted plants, a low wooden coffee table in front of the sofa with a glass of milk and a small plate with one biscuit, a window behind with a deep-blue evening sky, warm cream walls; no TV visible, no framed text, no religious objects, no logos. Evening in the living room. Andrei sits cross-legged on the light-grey sofa with a tablet without logo on his knees (screen plain bright green); his mother sits next to him, slightly behind him on the right.
CHARACTERS IN FRAME:
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: medium shot, sitting cross-legged on the sofa, holding the tablet on his knees with both hands, looking at the screen, curious eyebrows; mouth closed in a closed-lip smile.
- Ana (match the attached ana-fisa.png exactly): a 34-year-old Romanian mother, Andrei's mum, warm gentle face, brown eyes, natural light make-up, wavy shoulder-length chestnut-brown hair, a loose sage-green knitted sweater, light-blue jeans; no logos, no jewellery. In this frame: next to him on the right, slightly behind and a little out of focus, shoulder close to his, holding a mug with both hands, looking at the screen over his shoulder with a warm look; mouth closed in a closed-lip smile.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 35 mm lens; camera height 0.9 m (Andrei's eye level on the sofa); START position of a slow 15 cm dolly-in; f/2.8, Andrei sharp, Ana slightly soft.
LIGHTING: evening: the floor lamp 3200 K at the back right gives a warm rim light on their hair; the tablet screen gives a soft cool-blue light on Andrei's face; the window behind is dark evening blue.
COLOUR GRADE: warm amber home grade with a soft cool accent from the screen.
COMPOSITION: 16:9 frame; Andrei with the tablet in the centre of the 9:16 column; Ana in its right part.
MOOD: cosy, together, learning continues at home.
MOUTHS: Andrei: mouth closed, closed-lip smile. Ana: mouth closed, closed-lip smile, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, child alone, phone brand, TV on.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 15 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the camera is 15 cm closer; Andrei now concentrates on the tablet screen, index finger raised above it, soft blue screen light on his face; Ana beside him with a closed-lip smile.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Andrei with the tablet in the centre of the 9:16 column; Ana in its right part.
SET, Andrei's living room (match the attached d2-sufragerie-seara.png plate): a cosy Romanian living room in the evening: a light-grey fabric sofa with yellow cushions, a round soft cream rug on a warm wooden floor, a floor lamp with a warm fabric shade switched on at the back right of the sofa, green potted plants, a low wooden coffee table in front of the sofa with a glass of milk and a small plate with one biscuit, a window behind with a deep-blue evening sky, warm cream walls; no TV visible, no framed text, no religious objects, no logos. Evening in the living room. Andrei sits cross-legged on the light-grey sofa with a tablet without logo on his knees (screen plain bright green); his mother sits next to him, slightly behind him on the right.
CHARACTERS IN FRAME:
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: concentrating on the tablet, his right index finger raised just above the screen, soft blue screen light on his face, focused eyebrows; mouth closed.
- Ana (match the attached ana-fisa.png exactly): a 34-year-old Romanian mother, Andrei's mum, warm gentle face, brown eyes, natural light make-up, wavy shoulder-length chestnut-brown hair, a loose sage-green knitted sweater, light-blue jeans; no logos, no jewellery. In this frame: beside him, slightly behind, holding her mug, warm closed-lip smile; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and height; the camera has dollied in 15 cm.
LIGHTING: evening: the floor lamp 3200 K at the back right gives a warm rim light on their hair; the tablet screen gives a soft cool-blue light on Andrei's face; the window behind is dark evening blue.
COLOUR GRADE: warm amber home grade with a soft cool accent from the screen.
COMPOSITION: 16:9 frame; Andrei with the tablet in the centre of the 9:16 column; Ana in its right part.
MOOD: cosy, together, learning continues at home.
MOUTHS: Andrei: mouth closed. Ana: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, child alone, phone brand, TV on.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 15, 3.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.5 seconds. If the tool makes a longer clip, do all the action within the first 3.5 seconds and then hold the last pose completely still.
Camera: slow dolly-in of 15 cm over 3.5 seconds.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Andrei holds the tablet on his knees, Ana looks at the screen over his shoulder.
- 0.8–1.6 s: the tablet screen lights up; its soft blue light falls on Andrei's face.
- 1.6–2.5 s: Andrei glances at his mother; Ana nods encouragingly ("go on"); both keep closed-lip smiles.
- 2.5–3.5 s: Andrei turns back to the screen, concentrating, and raises his index finger above it.
Talking and mouths: Nobody in the frame is talking; all mouths are closed.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Acasă, Provocarea zilei continuă lecția: cinci întrebări, cam cinci minute, cu linkul trimis părinților.” 0:42,1 – 0:48,2.
- **Muzică și efecte:** Narator; ambient de casă liniștit (ceas de perete discret); muzica la −12 dB, mai caldă (ukulele încet).
- **Pe ecran:** Pe verde (unghi de 20°): captura Provocării zilei deschise din linkul clasei, partea copilului: prima din cele 5 întrebări. Text pe ecran T4: „🔥 Provocarea zilei, acasă” (0:42,5 – 0:45,3).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Andrei, Ana) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] Andrei nu e singur (Ana e lângă el)
- [ ] pe măsuță: paharul cu lapte și biscuitul
- [ ] aceleași haine ca la școală (hanorac albastru)

---

### CADRUL 16 · 0:45,5 – 0:48,5 (3,0 s) · „Cinci întrebări, cinci minute”

**Pe scurt:** Prim-plan: Andrei răspunde corect și strânge pumnul; mâna mamei pe umărul lui.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** continuă: „…cu linkul trimis părinților.” (până la 0:48,2)

**Atașează:** `andrei-fisa.png`, `ana-fisa.png`, `d2-sufragerie-seara.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 16 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Andrei's finger on the tablet and his face stay inside the 9:16 column.
SET, Andrei's living room (match the attached d2-sufragerie-seara.png plate): a cosy Romanian living room in the evening: a light-grey fabric sofa with yellow cushions, a round soft cream rug on a warm wooden floor, a floor lamp with a warm fabric shade switched on at the back right of the sofa, green potted plants, a low wooden coffee table in front of the sofa with a glass of milk and a small plate with one biscuit, a window behind with a deep-blue evening sky, warm cream walls; no TV visible, no framed text, no religious objects, no logos. Close-up of Andrei on the sofa in the warm evening living room, seen from his front-right; the tablet without logo (screen plain bright green) in the lower foreground, slightly out of focus.
CHARACTERS IN FRAME:
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: close-up, tapping an answer on the tablet with his right index finger, concentrating; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: close-up; 50 mm lens; camera height 0.8 m; from Andrei's front-right; static; the tablet in the foreground slightly soft; f/2.8.
LIGHTING: the tablet's soft cool screen light on Andrei's face; the floor lamp 3200 K behind him as a warm rim.
COLOUR GRADE: warm amber home grade with a soft cool accent from the screen.
COMPOSITION: 16:9 frame; Andrei's finger on the tablet and his face stay inside the 9:16 column.
MOOD: a small private victory, shared.
MOUTHS: Andrei: mouth closed, concentrating. No other person in the frame yet.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, mother's lips moving, child alone.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 16 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Andrei makes a small fist near his chest with a frozen wide smile showing his one missing front tooth, eyes squeezed, shoulders up with joy; his mother's hand in a sage-green sweater sleeve rests on his shoulder from the right, her chin and closed-lip smile visible at the right edge of the frame.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Andrei's finger on the tablet and his face stay inside the 9:16 column.
SET, Andrei's living room (match the attached d2-sufragerie-seara.png plate): a cosy Romanian living room in the evening: a light-grey fabric sofa with yellow cushions, a round soft cream rug on a warm wooden floor, a floor lamp with a warm fabric shade switched on at the back right of the sofa, green potted plants, a low wooden coffee table in front of the sofa with a glass of milk and a small plate with one biscuit, a window behind with a deep-blue evening sky, warm cream walls; no TV visible, no framed text, no religious objects, no logos. Close-up of Andrei on the sofa in the warm evening living room, seen from his front-right; the tablet without logo (screen plain bright green) in the lower foreground, slightly out of focus.
CHARACTERS IN FRAME:
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: small happy fist near his chest, frozen wide smile showing the missing front tooth (still, not talking), eyes squeezed, shoulders raised.
- Ana (match the attached ana-fisa.png exactly): a 34-year-old Romanian mother, Andrei's mum, warm gentle face, brown eyes, natural light make-up, wavy shoulder-length chestnut-brown hair, a loose sage-green knitted sweater, light-blue jeans; no logos, no jewellery. In this frame: only partly visible at the right edge: her hand in the sage-green sleeve resting on his shoulder, her chin and a closed-lip smile; mouth closed, NOT talking.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: the tablet's soft cool screen light on Andrei's face; the floor lamp 3200 K behind him as a warm rim.
COLOUR GRADE: warm amber home grade with a soft cool accent from the screen.
COMPOSITION: 16:9 frame; Andrei's finger on the tablet and his face stay inside the 9:16 column.
MOOD: a small private victory, shared.
MOUTHS: Andrei: frozen wide smile that does not move or form words. Ana: mouth closed, closed-lip smile, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed or frozen in a still smile that never forms words.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, mother's lips moving, child alone.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 16, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–1.2 s: Andrei taps an answer on the tablet.
- 1.2–1.4 s: a moment of anticipation (the correct-answer chime is added later).
- 1.4–2.0 s: he clenches a small fist near his chest, a silent "yes!"; a wide smile with his teeth showing appears and stays frozen; eyes squeezed, shoulders rise.
- 2.0–3.0 s: his mother's hand enters from the right and rests on his shoulder; at the frame edge her chin and closed-lip smile.
Talking and mouths: Nobody in the frame is talking; all mouths are closed or frozen in a still smile.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…cu linkul trimis părinților.” până la 0:48,2.
- **Muzică și efecte:** Narator; 0:45,6 clic moale; 0:46,7 clopoțel moale de răspuns corect; muzica la −12 dB.
- **Pe ecran:** Pe verde: captura Provocării zilei cu răspunsul marcat corect. Fără text adăugat.

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Andrei, Ana) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] zâmbetul lui Andrei e nemișcat, cu dintele lipsă
- [ ] mâneca verde-salvie a Anei, ca în fișă

---

### CADRUL 17 · 0:48,5 – 0:52,0 (3,5 s) · „După ore, raportul zilei”

**Pe scurt:** Clasa goală după-amiaza; Elena lucrează la laptop și bea o gură de ceai.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „La final de zi, raportul zilei: textul vine propus din ce a lucrat copilul; dumneavoastră îl verificați și îl trimiteți.” (0:48,7 – 0:57,4; continuă în C18, C19)

**Atașează:** `elena-fisa.png`, `d1-clasa-dupa-amiaza.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 17 of a 31-shot ad (3.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena at the teacher's desk with the laptop stays inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Afternoon, after classes: the classroom is empty; the chairs of the two back desks are upturned on the desks; the whiteboard is off (dark green). On the teacher's desk: the open silver laptop without any logo stands on the desk turned about 40 degrees, so that both the person and the camera see its plain bright green screen at an angle; the yellow mug next to it, the plain blue folder and a stack of notebooks.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: medium shot, sitting at the teacher's desk, back straight but relaxed, right hand on the laptop trackpad, eyes on the screen, calm; mouth closed, lips relaxed and together.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 35 mm lens; camera height 1.2 m; in front of the teacher's desk, 15 degrees to the left; START position of a slow 20 cm dolly-in; f/4.
LIGHTING: afternoon golden sunlight 4500 K through the window on the left, long rays across the empty desks; the laptop screen softly lights her chin.
COLOUR GRADE: golden late-day grade, warm and quiet.
COMPOSITION: 16:9 frame; Elena at the teacher's desk with the laptop stays inside the 9:16 column.
MOOD: calm end of the day.
MOUTHS: Elena: mouth closed, lips together, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Elena talking on the phone, children in the room.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 17 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the camera is 20 cm closer; Elena holds the yellow mug just below her chin after a sip, eyes on the green laptop screen, lips closed.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena at the teacher's desk with the laptop stays inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Afternoon, after classes: the classroom is empty; the chairs of the two back desks are upturned on the desks; the whiteboard is off (dark green). On the teacher's desk: the open silver laptop without any logo stands on the desk turned about 40 degrees, so that both the person and the camera see its plain bright green screen at an angle; the yellow mug next to it, the plain blue folder and a stack of notebooks.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: sitting at the desk, holding the yellow mug in her left hand just below her chin, eyes on the laptop screen, right hand near the trackpad; mouth closed, lips together.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and height; the camera has dollied in 20 cm.
LIGHTING: afternoon golden sunlight 4500 K through the window on the left, long rays across the empty desks; the laptop screen softly lights her chin.
COLOUR GRADE: golden late-day grade, warm and quiet.
COMPOSITION: 16:9 frame; Elena at the teacher's desk with the laptop stays inside the 9:16 column.
MOOD: calm end of the day.
MOUTHS: Elena: mouth closed, lips together, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Elena talking on the phone, children in the room.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 17, 3.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.5 seconds. If the tool makes a longer clip, do all the action within the first 3.5 seconds and then hold the last pose completely still.
Camera: slow dolly-in of 20 cm over 3.5 seconds.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Elena works at the laptop.
- 0.8–1.7 s: she tucks a strand of hair behind her ear and pulls the laptop a little closer.
- 1.7–2.8 s: she clicks the trackpad a few times, eyes on the screen, slightly focused eyebrows; mouth closed.
- 2.8–3.5 s: she takes a sip of tea from the yellow mug; the mug hides her mouth; then she lowers it just below her chin, lips closed.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time (the mug hides her mouth during the sip).
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „La final de zi, raportul zilei: textul vine propus din ce a lucrat copilul; dumneavoastră îl verificați și îl trimiteți.” 0:48,7 – 0:57,4.
- **Muzică și efecte:** Narator; liniștea clasei goale, un ceas discret; muzica la −12 dB, pian.
- **Pe ecran:** Pe ecranul verde: captura „📝 Raportul zilei”, lista elevilor clasei demo cu stările (nescris / ciornă / trimis). Fără text pe ecran în acest cadru.

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] clasa e goală, scaunele urcate pe două bănci din spate
- [ ] ecranul laptopului se vede în unghi (ca să punem captura)
- [ ] la cană, gura nu se vede deschisă

---

### CADRUL 18 · 0:52,0 – 0:55,0 (3,0 s) · „Propunerea vine scrisă”

**Pe scurt:** Peste umărul Elenei: apasă „✨ Scrie propunerea” și citește.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** continuă: „…textul vine propus din ce a lucrat copilul…”

**Atașează:** `elena-fisa.png`, `d1-clasa-dupa-amiaza.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 18 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the laptop screen and Elena's hand stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Over-the-shoulder shot from behind Elena at the teacher's desk in the empty classroom: the open silver laptop without logo, its screen plain bright green, seen at 15 degrees, no reflections; the yellow mug blurred on the left.
CHARACTERS IN FRAME:
- Elena seen from behind (match elena-fisa.png): the back of her head with the shiny black low ponytail, her right shoulder in the grey knitted vest and cream blouse, her right hand on the trackpad; her face is NOT visible.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: over-the-shoulder shot over her right shoulder; 50 mm lens; camera height 1.25 m; static; f/2.8.
LIGHTING: golden afternoon sunlight 4500 K from the window on the left; no reflections on the screen.
COLOUR GRADE: golden late-day grade.
COMPOSITION: 16:9 frame; the laptop screen and Elena's hand stay inside the 9:16 column.
MOOD: focused, the work is getting easier.
MOUTHS: Her face is not visible; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, visible face, readable screen.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 18 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: her head is tilted slightly as she reads the screen.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the laptop screen and Elena's hand stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Over-the-shoulder shot from behind Elena at the teacher's desk in the empty classroom: the open silver laptop without logo, its screen plain bright green, seen at 15 degrees, no reflections; the yellow mug blurred on the left.
CHARACTERS IN FRAME:
- Elena from behind, head tilted slightly to the side as she reads, right hand on the trackpad; face not visible.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: golden afternoon sunlight 4500 K from the window on the left; no reflections on the screen.
COLOUR GRADE: golden late-day grade.
COMPOSITION: 16:9 frame; the laptop screen and Elena's hand stay inside the 9:16 column.
MOOD: focused, the work is getting easier.
MOUTHS: Her face is not visible; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, visible face, readable screen.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 18, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.6 s: her right hand rests on the trackpad.
- 0.6–1.0 s: her finger clicks the trackpad once.
- 1.0–2.2 s: she reads, still.
- 2.2–3.0 s: she tilts her head slightly to read.
Talking and mouths: Nobody in the frame is talking; her face is not visible.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…textul vine propus din ce a lucrat copilul…”.
- **Muzică și efecte:** Narator; 0:52,6 clic moale; 0:53,0 un „sclipit” foarte discret, de hârtie.
- **Pe ecran:** Pe verde: fereastra unui elev din „📝 Raportul zilei” (elev demo, prenume inventat): „Starea zilei” (🙂 liniștit), „🍽️ Masa”, „📚 Ce a lucrat azi” completat din aplicație; la 0:52,6 apăsarea pe „✨ Scrie propunerea”; de la 0:53,0 secțiunile „Ce a mers bine”, „Unde mai are nevoie de sprijin”, „Ce puteți face acasă” se completează. Doar acest buton cu AI apare în reclamă. Fără text adăugat.

**Verifică înainte să mergi mai departe:**
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] fața Elenei nu se vede
- [ ] ecranul e verde, fără nimic scris

---

### CADRUL 19 · 0:55,0 – 0:58,0 (3,0 s) · „Trimite tuturor”

**Pe scurt:** Elena citește, corectează puțin, apasă „📤 Trimite tuturor” și se lasă pe spătar, ușurată.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** continuă: „…dumneavoastră îl verificați și îl trimiteți.” (până la 0:57,4)

**Atașează:** `elena-fisa.png`, `d1-clasa-dupa-amiaza.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 19 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena's face and her hand on the trackpad stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Medium close-up at the teacher's desk in the empty classroom; the open laptop without logo in the left foreground, blurred, its plain bright green screen edge visible; the yellow mug on the desk.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: medium close-up from her front-right, reading the laptop screen line by line, focused, right hand on the trackpad; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium close-up; 50 mm lens; camera height 1.2 m; from her front-right at 30 degrees; static; the laptop in the left foreground soft; f/2.8.
LIGHTING: golden afternoon sunlight 4500 K from the left on her profile; the screen lights her face softly.
COLOUR GRADE: golden late-day grade.
COMPOSITION: 16:9 frame; Elena's face and her hand on the trackpad stay inside the 9:16 column.
MOOD: relief, job done well.
MOUTHS: Elena: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Elena talking, sighing with open mouth.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 19 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Elena has leaned back in her chair, shoulders relaxed and lowered, eyebrows relaxed, a closed-lip smile of relief.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Elena's face and her hand on the trackpad stay inside the 9:16 column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Medium close-up at the teacher's desk in the empty classroom; the open laptop without logo in the left foreground, blurred, its plain bright green screen edge visible; the yellow mug on the desk.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: leaning back in her chair, shoulders relaxed and lowered, hands resting near the laptop, eyebrows relaxed, closed-lip smile of relief; mouth closed (she exhales through her nose).
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: golden afternoon sunlight 4500 K from the left on her profile; the screen lights her face softly.
COLOUR GRADE: golden late-day grade.
COMPOSITION: 16:9 frame; Elena's face and her hand on the trackpad stay inside the 9:16 column.
MOOD: relief, job done well.
MOUTHS: Elena: mouth closed, closed-lip smile, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Elena talking, sighing with open mouth.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 19, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.9 s: Elena reads the screen line by line, eyes moving left to right.
- 0.9–1.9 s: she types two keys (a small correction), then nods, satisfied.
- 1.9–2.2 s: she clicks the trackpad decisively.
- 2.2–3.0 s: she leans back in her chair and exhales calmly through her nose, shoulders dropping; closed-lip smile.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…dumneavoastră îl verificați și îl trimiteți.” până la 0:57,4.
- **Muzică și efecte:** Narator; 0:55,9 două taste; 0:56,9 clic, apoi un „fâșșș” moale de trimitere; muzica crește ușor la −11 dB.
- **Pe ecran:** Marginea ecranului (verde) la stânga: captura „📝 Raportul zilei” cu butonul „📤 Trimite tuturor” apăsat și stările elevilor trecute pe „trimis”. Text pe ecran T5: „📝 Raportul zilei, în câteva minute” (0:55,4 – 0:57,9).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] expiră pe nas, gura rămâne închisă

---

### CADRUL 20 · 0:58,0 – 1:02,0 (4,0 s) · „Gata! Familiile știu (CADRUL CU RISC: Kooli și Elena împreună)”

**Pe scurt:** Kooli, mare, pe catedră lângă laptop, anunță că familiile au primit raportul; Elena, mică și neclară, ascultă cu gura închisă.

**Vorbește:** KOOLI (în cadru) · **Replica:** KOOLI: „Gata! Familiile știu ce a făcut azi copilul lor.” (0:58,1 – 1:01,9)

**Atașează:** `kooli.png`, `kooli-fisa.png`, `elena-fisa.png`, `d1-clasa-dupa-amiaza.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 20 of a 31-shot ad (4.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli, large, on the vertical centre line of the 9:16 column; Elena, smaller and blurred, in the right part of the column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Empty classroom in the afternoon. On the teacher's desk: the open silver laptop without logo, turned toward Elena so that only the back of its lid is visible to the camera (no logo); the yellow mug and the plain blue folder.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: standing on the teacher's desk to the left of the laptop, large in the foreground, three-quarter view toward the camera, arms relaxed, flame tips flickering, mouth closed in a smile; his face about one quarter of the frame height.
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: in the background on the right, much smaller (her face about one tenth of the frame height) and softly out of focus, sitting leaning back in her chair, hands joined on the desk, looking at Kooli; MOUTH CLOSED in a closed-lip smile.
CAMERA: medium close-up on Kooli; 35 mm lens; camera height 1.0 m (Kooli's eye level on the desk); static; focus on Kooli at f/2, Elena blurred; Kooli's face is about 2.5 times larger in frame than Elena's.
LIGHTING: golden afternoon sunlight 4500 K from the left, a glossy highlight along Kooli's body; soft blue rim light from Kooli on Elena's left cheek; a faint glow from the laptop screen on Kooli's arm.
COLOUR GRADE: golden late-day grade with Kooli's royal blue and gold saturated.
COMPOSITION: 16:9 frame; Kooli, large, on the vertical centre line of the 9:16 column; Elena, smaller and blurred, in the right part of the column.
MOOD: warm satisfaction: families now know.
MOUTHS: Kooli: mouth closed in a smile (about to talk). Elena: MOUTH CLOSED, lips together, she is NOT talking.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, Elena talking, Elena's lips moving, Elena's mouth opening, Elena in focus, Elena larger than Kooli.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 20 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Kooli has both hands on his chest next to his gold badge (badge still on the viewer's right), a warm closed smile, flame tips flickering; Elena in the soft-focus background with a closed-lip smile, mouth closed.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli, large, on the vertical centre line of the 9:16 column; Elena, smaller and blurred, in the right part of the column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Empty classroom in the afternoon. On the teacher's desk: the open silver laptop without logo, turned toward Elena so that only the back of its lid is visible to the camera (no logo); the yellow mug and the plain blue folder.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: on the desk, three-quarter view toward the camera, both hands on his chest next to the gold badge, which stays on the viewer's right, soft eyebrows, warm closed smile, flame tips flickering.
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: small, blurred, in the background on the right, leaning back in her chair, hands joined on the desk, eyes on Kooli; MOUTH CLOSED, closed-lip smile.
CAMERA: identical framing.
LIGHTING: golden afternoon sunlight 4500 K from the left, a glossy highlight along Kooli's body; soft blue rim light from Kooli on Elena's left cheek; a faint glow from the laptop screen on Kooli's arm.
COLOUR GRADE: golden late-day grade with Kooli's royal blue and gold saturated.
COMPOSITION: 16:9 frame; Kooli, large, on the vertical centre line of the 9:16 column; Elena, smaller and blurred, in the right part of the column.
MOOD: warm satisfaction: families now know.
MOUTHS: Kooli: mouth closed in a warm smile. Elena: MOUTH CLOSED, lips together, NOT talking.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, Elena talking, Elena's lips moving, Elena's mouth opening, Elena in focus, Elena larger than Kooli.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 20, 4.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 4.0 seconds. If the tool makes a longer clip, do all the action within the first 4.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.1 s: Kooli is already on the desk, large in the foreground; Elena, blurred behind, watches him.
- 0.1–1.0 s: Kooli hops happily 3 cm with both arms up and starts talking; Elena's eyes crinkle with joy, mouth closed.
- 1.0–2.3 s: Kooli turns toward the camera and gestures with his open right hand toward the laptop; Elena gives one small nod, mouth closed.
- 2.3–3.9 s: Kooli puts both hands on his chest next to his badge, warmly, still talking; Elena keeps a closed-lip smile.
- 3.9–4.0 s: Kooli finishes, closed smile, flame tips flickering.
Kooli: his flame tips flicker softly the whole time like a gentle flame; he is not real fire, no smoke, no sparks except the blue and yellow magic swirl where described; he keeps his size (45 cm), his round golden-yellow glasses, the yellow "Kooli" lettering on his belly and his gold badge on his left chest (the viewer's right when he faces us) in every frame; gloves with four fingers.
Talking and mouths: Only Kooli's mouth moves: he talks from 0.1 s to 3.9 s. Elena keeps her mouth closed the whole time; her lips never move, not on "Gata!" and not on the rest of the line. All humans keep their mouths closed and still; nobody else is talking.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, Kooli changing shape, colour or size, badge switching sides.
```

**Pentru montaj:**
- **Voce:** KOOLI: „Gata! Familiile știu ce a făcut azi copilul lor.” 0:58,1 – 1:01,9 (în clip: 0,1 – 3,9 s). Lip-sync DOAR pe Kooli.
- **Muzică și efecte:** 0:58,0 un mic „sclipit” (Kooli e deja în cadru: fără vârtej); replica lui Kooli, sincronizată pe buzele LUI; muzica la −12 dB.
- **Pe ecran:** Verifică cadru cu cadru: singurele buze care se mișcă sunt ale lui Kooli. Dacă modelul a mișcat gura Elenei, cadrul se generează din nou (nu se repară la montaj). Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] insigna aurie a lui Kooli e pe pieptul LUI stâng, adică în DREAPTA noastră când ne privește, deasupra scrisului „Kooli”
- [ ] cele trei vârfuri ale flăcării se duc spre stânga-sus a imaginii (partea lui dreaptă), cu conturul albastru-deschis
- [ ] ochelari rotunzi galbeni, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși albaștri cu talpă galbenă
- [ ] în clipul video, doar gura lui Kooli se mișcă
- [ ] fețele, părul și hainele (Elena) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] CADRUL CU RISC: Elena nu mișcă buzele NICIO clipă
- [ ] Elena e neclară și de ~2,5 ori mai mică decât Kooli
- [ ] insigna lui Kooli rămâne în dreapta noastră, lângă mâinile lui

---

### CADRUL 21 · 1:02,0 – 1:04,0 (2,0 s) · „Acasă, telefonul se aprinde”

**Pe scurt:** Pe masa din bucătărie, telefonul se aprinde; mâna Anei îl ridică.

**Vorbește:** nimeni (efect și muzică) · **Replica:** —

**Atașează:** `ana-fisa.png`, `d3-bucatarie-seara.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 21 of a 31-shot ad (2.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the phone on the table and Ana's hand stay in the centre of the 9:16 column.
SET, the family kitchen (match the attached d3-bucatarie-seara.png plate): a warm Romanian kitchen in the evening: a solid light-oak wooden table, a white mug, a ceramic bowl of red and green apples, cream kitchen cabinets far behind, softly out of focus; no logos, no writing. Top-down 45-degree close-up of the wooden kitchen table in the evening: a smartphone in a plain dark case without any logo lies screen-up with its screen dark (off), in the centre; a white mug and a bowl of apples beside it.
CHARACTERS IN FRAME:
- no person is visible yet.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: close-up from above at 45 degrees; 65 mm lens; 70 cm from the table; static; f/4.
LIGHTING: evening, warm 3200 K pendant-lamp light from the right; soft shadows.
COLOUR GRADE: warm amber evening grade.
COMPOSITION: 16:9 frame; the phone on the table and Ana's hand stay in the centre of the 9:16 column.
MOOD: a quiet moment at home, good news arrives.
MOUTHS: No faces in the frame; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, phone brand, apple logo, bitten-apple symbol, face.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 21 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the phone screen now glows plain bright green and a woman's right hand in a sage-green sweater sleeve (Ana, match ana-fisa.png) has entered from the right and lifts the phone slightly toward the camera.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the phone on the table and Ana's hand stay in the centre of the 9:16 column.
SET, the family kitchen (match the attached d3-bucatarie-seara.png plate): a warm Romanian kitchen in the evening: a solid light-oak wooden table, a white mug, a ceramic bowl of red and green apples, cream kitchen cabinets far behind, softly out of focus; no logos, no writing. Top-down 45-degree close-up of the wooden kitchen table in the evening: the smartphone in a plain dark case without any logo, its screen now glowing plain bright green, is being lifted slightly toward the camera; the white mug and the bowl of apples beside it.
CHARACTERS IN FRAME:
- only Ana's right hand and the cuff of her loose sage-green knitted sweater, lifting the phone slightly toward the camera, natural short nails; her face is NOT visible.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: evening, warm 3200 K pendant-lamp light from the right; soft shadows.
COLOUR GRADE: warm amber evening grade.
COMPOSITION: 16:9 frame; the phone on the table and Ana's hand stay in the centre of the 9:16 column.
MOOD: a quiet moment at home, good news arrives.
MOUTHS: No faces in the frame; nobody is talking.
MOUTH RULE: No faces are visible in this shot; nobody in the frame is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, phone brand, apple logo, bitten-apple symbol, face.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 21, 2.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 2.0 seconds. If the tool makes a longer clip, do all the action within the first 2.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.3 s: the phone lies on the table, screen off.
- 0.3–0.9 s: the phone screen lights up.
- 0.9–2.0 s: a hand in a sage-green sleeve enters from the right and lifts the phone slightly toward the camera.
Talking and mouths: Nobody in the frame is talking; no faces are visible.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** Fără voce (pauză între 1:01,9 și 1:04,1).
- **Muzică și efecte:** 1:02,3 notificare moale, plăcută (două note); muzica la −12 dB.
- **Pe ecran:** Pe verde: captura pe telefon a paginii părinților, partea „Școala” (sau aplicația pentru familii, „🏫 Școala”), cu raportul zilei primit de la învățătoare (elev demo), „Ce a mers bine” vizibil. Fără text adăugat.

**Verifică înainte să mergi mai departe:**
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] telefonul fără nicio marcă
- [ ] mâneca verde-salvie ca în fișa Anei

---

### CADRUL 22 · 1:04,0 – 1:08,0 (4,0 s) · „Planificarea calendaristică”

**Pe scurt:** Elena tipărește planificarea calendaristică și o pune peste dosar.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Planificarea calendaristică vine propusă din programă, gata de tipărit.” (1:04,1 – 1:08,0)

**Atașează:** `elena-fisa.png`, `d1-clasa-dupa-amiaza.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 22 of a 31-shot ad (4.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the laptop, the sheet coming out of the printer and Elena stay inside the 9:16 column, Elena in its centre.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Afternoon, after classes: the classroom is empty; the chairs of the two back desks are upturned on the desks; the whiteboard is off (dark green). At the teacher's desk: the open silver laptop without any logo stands on the desk turned about 40 degrees, so that both the person and the camera see its plain bright green screen at an angle, on the left; a small white desktop printer without logo on the right edge of the desk; the plain blue folder and the yellow mug.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: medium shot, sitting at the teacher's desk, centre-right, right hand on the trackpad, eyes on the screen; mouth closed in a closed-lip smile.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 35 mm lens; camera height 1.2 m; from the front-left; START position of a slow 10-degree pan to the right that follows the printed sheet; f/4.
LIGHTING: late golden afternoon sunlight 4500 K from the left, lower than before; no reflections on the screen.
COLOUR GRADE: golden late-day grade.
COMPOSITION: 16:9 frame; the laptop, the sheet coming out of the printer and Elena stay inside the 9:16 column, Elena in its centre.
MOOD: organised, ready for the year.
MOUTHS: Elena: mouth closed, closed-lip smile, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable text on paper, printer brand.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 22 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the camera has panned slightly right; Elena holds a printed white sheet with both hands (a blurred grey table on it, nothing readable), looking at it with a closed-lip smile, lowering it onto the blue folder.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the laptop, the sheet coming out of the printer and Elena stay inside the 9:16 column, Elena in its centre.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. Afternoon, after classes: the classroom is empty; the chairs of the two back desks are upturned on the desks; the whiteboard is off (dark green). At the teacher's desk: the open silver laptop without any logo stands on the desk turned about 40 degrees, so that both the person and the camera see its plain bright green screen at an angle, on the left; a small white desktop printer without logo on the right edge of the desk; the plain blue folder and the yellow mug.
CHARACTERS IN FRAME:
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: holding a printed white sheet with a blurred grey table (nothing readable) with both hands, looking at it, lowering it onto the blue folder, closed-lip smile; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and position; the camera has panned 10 degrees to the right.
LIGHTING: late golden afternoon sunlight 4500 K from the left, lower than before; no reflections on the screen.
COLOUR GRADE: golden late-day grade.
COMPOSITION: 16:9 frame; the laptop, the sheet coming out of the printer and Elena stay inside the 9:16 column, Elena in its centre.
MOOD: organised, ready for the year.
MOUTHS: Elena: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable text on paper, printer brand.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 22, 4.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 4.0 seconds. If the tool makes a longer clip, do all the action within the first 4.0 seconds and then hold the last pose completely still.
Camera: slow pan of 10 degrees to the right over 4 seconds, following the sheet.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Elena at the desk, hand on the trackpad.
- 0.8–1.8 s: she scrolls on the trackpad.
- 1.8–2.4 s: she clicks.
- 2.4–3.2 s: the printer starts and the first white sheet comes out (a blurred grey table, nothing readable).
- 3.2–4.0 s: Elena takes the sheet with both hands, looks at it with a closed-lip smile and lays it on the blue folder.
Talking and mouths: Nobody in the frame is talking; all mouths are closed. Elena keeps her mouth closed the whole time.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Planificarea calendaristică vine propusă din programă, gata de tipărit.” 1:04,1 – 1:08,0.
- **Muzică și efecte:** Narator; 1:05,8 clic; 1:06,4 sunetul imprimantei (2 s, −18 dB); muzica la −12 dB.
- **Pe ecran:** Pe verde: captura „📅 Planificarea calendaristică” la clasa demo a II-a, Matematică: tabelul cu unitățile de învățare, competențele specifice, orele, săptămânile, rândul „📍 acum”, apoi apăsarea pe „🖨️ Tipărește”. Text pe ecran T6: „📅 Planificarea calendaristică” (1:04,5 – 1:07,8).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Elena) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] pe foaie nu se citește nimic
- [ ] imprimanta albă, fără marcă

---

### CADRUL 23 · 1:08,0 – 1:11,5 (3,5 s) · „Biroul directorului: raportul învățării”

**Pe scurt:** Victor, în biroul lui, schimbă forma raportului învățării și dă din cap, mulțumit.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Pentru director: raportul învățării, gata pentru consiliul de administrație și, fără nume, pentru inspectorat.” (1:08,1 – 1:14,2; continuă în C24)

**Atașează:** `victor-fisa.png`, `d4-birou-director.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 23 of a 31-shot ad (3.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Victor and his laptop stay inside the 9:16 column.
SET, the principal's office (match the attached d4-birou-director.png plate): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects. Daytime in the principal's office. On the desk: the open silver laptop without any logo stands on the desk turned about 40 degrees, so that both the person and the camera see its plain bright green screen at an angle; a computer mouse to its right; the blue mug, the plant and the unlabelled folders.
CHARACTERS IN FRAME:
- Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos. In this frame: medium shot, sitting at the desk, upright posture, serious but warm, right hand on the mouse, eyes reading the screen, focused eyebrows; mouth closed, lips together.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 35 mm lens; camera height 1.25 m; in front of the desk, 20 degrees to the left; START position of a slow 15 cm dolly-in; f/4.
LIGHTING: daytime: soft daylight 5600 K from the window on the right; the warm desk lamp 3500 K on the left as a gentle fill.
COLOUR GRADE: clean, calm, slightly cooler office grade with warm wood.
COMPOSITION: 16:9 frame; Victor and his laptop stay inside the 9:16 column.
MOOD: clarity, data ready for decisions.
MOUTHS: Victor: mouth closed, lips together, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Victor talking, tie, flag, portrait on wall, diplomas.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 23 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the camera is 15 cm closer; Victor leans back slightly and nods approvingly, lips closed with the corners slightly raised.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Victor and his laptop stay inside the 9:16 column.
SET, the principal's office (match the attached d4-birou-director.png plate): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects. Daytime in the principal's office. On the desk: the open silver laptop without any logo stands on the desk turned about 40 degrees, so that both the person and the camera see its plain bright green screen at an angle; a computer mouse to its right; the blue mug, the plant and the unlabelled folders.
CHARACTERS IN FRAME:
- Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos. In this frame: leaning back slightly in his chair, right hand still on the mouse, nodding approvingly, eyebrows relaxed, lips closed with the corners slightly raised.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and height; the camera has dollied in 15 cm.
LIGHTING: daytime: soft daylight 5600 K from the window on the right; the warm desk lamp 3500 K on the left as a gentle fill.
COLOUR GRADE: clean, calm, slightly cooler office grade with warm wood.
COMPOSITION: 16:9 frame; Victor and his laptop stay inside the 9:16 column.
MOOD: clarity, data ready for decisions.
MOUTHS: Victor: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Victor talking, tie, flag, portrait on wall, diplomas.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 23, 3.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.5 seconds. If the tool makes a longer clip, do all the action within the first 3.5 seconds and then hold the last pose completely still.
Camera: slow dolly-in of 15 cm over 3.5 seconds.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Victor reads the screen, right hand on the mouse.
- 0.8–1.8 s: he pushes his glasses up his nose with his left index finger.
- 1.8–2.6 s: he clicks the mouse twice.
- 2.6–3.5 s: he leans back slightly and nods approvingly; lips closed, the corners rise a little.
Talking and mouths: Nobody in the frame is talking; all mouths are closed.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Pentru director: raportul învățării, gata pentru consiliul de administrație și, fără nume, pentru inspectorat.” 1:08,1 – 1:14,2.
- **Muzică și efecte:** Narator; 1:09,8 două clicuri de mouse; ambient de birou liniștit; muzica la −12 dB, mai așezată (pian și contrabas ușor).
- **Pe ecran:** Pe verde: captura „🧭 Raportul învățării” (școala demo, contul de director): „Perioada” un modul, „Forma” „Pentru consiliul de administrație”, apoi (la 1:09,8) „Pentru inspectorat (fără nume)”; „Pe scurt” și „Pe clase și materii” vizibile. Nu filmați „Activitatea cadrelor didactice” derulată mult. Text pe ecran T7: „🧭 Raportul învățării” (1:08,5 – 1:11,3).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Victor) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] Victor fără cravată
- [ ] fără steag, portret, diplome pe pereți

---

### CADRUL 24 · 1:11,5 – 1:14,5 (3,0 s) · „Raportul tipărit, în dosar”

**Pe scurt:** Victor tipărește raportul, aliniază foile și le pune într-un dosar albastru.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** continuă: „…și, fără nume, pentru inspectorat.” (până la 1:14,2)

**Atașează:** `victor-fisa.png`, `d4-birou-director.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 24 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Victor's hands with the sheets and his face stay inside the 9:16 column.
SET, the principal's office (match the attached d4-birou-director.png plate): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects. Daytime in the principal's office. The small white printer without logo on the side table to the right of the desk is printing white sheets with blurred grey tables (nothing readable); a plain blue folder without label on the desk.
CHARACTERS IN FRAME:
- Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos. In this frame: medium shot, turning his office chair toward the printer on the right, eyes on the sheets, discreet closed-lip smile; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 35 mm lens; camera height 1.2 m; from the front-left; START position of a 15-degree pan to the right that follows the sheets; f/4.
LIGHTING: soft daylight 5600 K from the window on the right; warm desk lamp 3500 K on the left.
COLOUR GRADE: clean, calm office grade with warm wood.
COMPOSITION: 16:9 frame; Victor's hands with the sheets and his face stay inside the 9:16 column.
MOOD: done and filed.
MOUTHS: Victor: mouth closed, discreet closed-lip smile, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable text on paper, folder labels, printer brand.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 24 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Victor has closed the plain blue folder with the printed sheets inside, his palm resting on it, discreet closed-lip smile.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Victor's hands with the sheets and his face stay inside the 9:16 column.
SET, the principal's office (match the attached d4-birou-director.png plate): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects. Daytime in the principal's office. The small white printer without logo on the side table to the right of the desk is printing white sheets with blurred grey tables (nothing readable); a plain blue folder without label on the desk.
CHARACTERS IN FRAME:
- Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos. In this frame: sitting at the desk, palm resting on the closed plain blue folder, eyes on the folder, discreet closed-lip smile; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and position; the camera has panned 15 degrees to the right.
LIGHTING: soft daylight 5600 K from the window on the right; warm desk lamp 3500 K on the left.
COLOUR GRADE: clean, calm office grade with warm wood.
COMPOSITION: 16:9 frame; Victor's hands with the sheets and his face stay inside the 9:16 column.
MOOD: done and filed.
MOUTHS: Victor: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable text on paper, folder labels, printer brand.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 24, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: pan of 15 degrees to the right over 3 seconds, following the sheets.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: Victor clicks and turns his chair calmly toward the printer on the right.
- 0.8–1.5 s: the printer outputs three white sheets with blurred grey tables.
- 1.5–2.3 s: Victor takes the sheets and taps them on the desk to align them.
- 2.3–3.0 s: he puts them into a plain blue folder and closes it with his palm; discreet closed-lip smile.
Talking and mouths: Nobody in the frame is talking; all mouths are closed.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…și, fără nume, pentru inspectorat.” până la 1:14,2.
- **Muzică și efecte:** Narator; 1:11,5 clic; 1:12,3 imprimanta (−18 dB); 1:13,0 foi bătute pe birou; muzica la −12 dB.
- **Pe ecran:** Fără captură nouă (ecranul nu se vede). Fără text pe ecran. (Captura „🖨️ Tipăresc raportul” e din lista de capturi, dar în acest cadru nu se vede ecranul.)

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Victor) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] dosarul albastru fără etichetă
- [ ] pe foi nu se citește nimic

---

### CADRUL 25 · 1:14,5 – 1:17,5 (3,0 s) · „Raportul ÎR și PRIMII”

**Pe scurt:** Peste umărul lui Victor: pe laptop, Raportul ÎR, apoi PRIMII; Victor dă din cap.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Plus Raportul ÎR și evidența pentru PRIMII.” (1:14,4 – 1:17,4)

**Atașează:** `victor-fisa.png`, `d4-birou-director.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 25 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the laptop screen in the centre of the 9:16 column.
SET, the principal's office (match the attached d4-birou-director.png plate): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects. Over-the-shoulder shot in the principal's office: the open silver laptop without logo on the wooden desk, its screen plain bright green, tilted 20 degrees, filling the centre of the frame, no reflections; his hand on a mouse beside it.
CHARACTERS IN FRAME:
- Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos. In this frame: only his blurred profile from the shoulders up at the left edge of the frame (bald top, grey sides, black rectangular glasses, grey suit shoulder), eyes on the screen, right hand on the mouse; mouth closed, lips together.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: over-the-shoulder shot over his left shoulder; 50 mm lens; camera height 1.2 m; static; focus on the screen at f/2.8, his profile blurred.
LIGHTING: soft daylight 5600 K from the window on the right; no reflections on the screen.
COLOUR GRADE: clean, calm office grade.
COMPOSITION: 16:9 frame; the laptop screen in the centre of the 9:16 column.
MOOD: everything in one place.
MOUTHS: Victor: mouth closed, lips together, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable screen, screen reflections.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 25 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Victor nods once, mouth closed, hand still on the mouse.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the laptop screen in the centre of the 9:16 column.
SET, the principal's office (match the attached d4-birou-director.png plate): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects. Over-the-shoulder shot in the principal's office: the open silver laptop without logo on the wooden desk, its screen plain bright green, tilted 20 degrees, filling the centre of the frame, no reflections; his hand on a mouse beside it.
CHARACTERS IN FRAME:
- Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos. In this frame: blurred profile at the left edge, nodding once, hand on the mouse; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: soft daylight 5600 K from the window on the right; no reflections on the screen.
COLOUR GRADE: clean, calm office grade.
COMPOSITION: 16:9 frame; the laptop screen in the centre of the 9:16 column.
MOOD: everything in one place.
MOUTHS: Victor: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable screen, screen reflections.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 25, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.5 s: his hand rests on the mouse.
- 0.5–1.5 s: he scrolls the mouse wheel.
- 1.5–2.3 s: he clicks once.
- 2.3–3.0 s: he nods once, approvingly; mouth closed.
Talking and mouths: Nobody in the frame is talking; all mouths are closed.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Plus Raportul ÎR și evidența pentru PRIMII.” 1:14,4 – 1:17,4 (pronunție: „î-re”, „primii”).
- **Muzică și efecte:** Narator; 1:15,0 rotița mouse-ului; 1:16,0 clic; muzica la −12 dB.
- **Pe ecran:** Pe verde, două capturi legate cu o glisare spre stânga (0,3 s) la 1:16,0: (1) „📈 Raportul ÎR” al școlii demo, cifrele de sus și „Pe clase”; (2) „🎯 PRIMII” → „📋 Activități și evidență”: „Activitățile trecute” și partea de sus a „Evidența pe elev” (preferabil fără nume). Text pe ecran T8: „📈 Raportul ÎR · 🎯 PRIMII” (1:14,8 – 1:17,3).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Victor) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] profilul lui Victor seamănă cu fișa (chel, ochelari negri)
- [ ] ecranul fără reflexii

---

### CADRUL 26 · 1:17,5 – 1:21,0 (3,5 s) · „Secretariatul: adeverința cu număr din registru”

**Pe scurt:** Sorina emite o adeverință, o ștampilează și o ridică, mulțumită.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „La secretariat, adeverințele ies cu număr din registru, iar pontajul se semnează în aplicație.” (1:17,6 – 1:23,7; continuă în C27)

**Atașează:** `sorina-fisa.png`, `d5-secretariat.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 26 of a 31-shot ad (3.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Sorina, the certificate and the stamp stay inside the 9:16 column.
SET, the school secretariat (match the attached d5-secretariat.png plate): a counter-style light-wood office desk, an open silver laptop without logo on the left side of the desk, a small white printer without logo on the right side, stacked trays of blank white paper, a round rubber stamp on a small holder with no visible writing, a mug, a green potted plant, a cabinet with colourful unlabelled folders, a window behind the desk with daylight, light cream walls; no flag, no coat of arms, no portraits, no notices with writing. Daytime in the secretariat: the open silver laptop without any logo stands on the desk turned about 40 degrees, so that both the person and the camera see its plain bright green screen at an angle, on the left side of the desk; the small white printer on the right; the round rubber stamp on its holder in front of her.
CHARACTERS IN FRAME:
- Sorina (match the attached sorina-fisa.png exactly): a 45-year-old Romanian school secretary, short copper-red hair in a neat short cut, hazel eyes, light skin with a few soft freckles, friendly efficient face, a burgundy knitted crew-neck sweater, dark trousers; no jewellery, no logos. In this frame: medium shot, sitting at the desk in the centre, right hand on the laptop trackpad, efficient and calm, eyes on the screen; mouth closed in a closed-lip smile.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 35 mm lens; camera height 1.2 m; from in front of the counter, slightly high (looking down 5 degrees); static, with a small 10 cm push-in at the stamp; f/4.
LIGHTING: daylight 5600 K from the window behind Sorina, a rim light on her red hair; warm 4000 K fill from the front.
COLOUR GRADE: clean, friendly office grade with warm wood.
COMPOSITION: 16:9 frame; Sorina, the certificate and the stamp stay inside the 9:16 column.
MOOD: efficient, satisfying, official.
MOUTHS: Sorina: mouth closed, closed-lip smile, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable text on paper, letters in the stamp, coat of arms.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 26 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the camera is 10 cm closer; Sorina holds up a stamped white sheet (blurred grey lines and a blurred grey letterhead, a blurred blue round stamp mark without letters), looking at it with a closed-lip smile, satisfied eyebrows.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Sorina, the certificate and the stamp stay inside the 9:16 column.
SET, the school secretariat (match the attached d5-secretariat.png plate): a counter-style light-wood office desk, an open silver laptop without logo on the left side of the desk, a small white printer without logo on the right side, stacked trays of blank white paper, a round rubber stamp on a small holder with no visible writing, a mug, a green potted plant, a cabinet with colourful unlabelled folders, a window behind the desk with daylight, light cream walls; no flag, no coat of arms, no portraits, no notices with writing. Daytime in the secretariat: the open silver laptop without any logo stands on the desk turned about 40 degrees, so that both the person and the camera see its plain bright green screen at an angle, on the left side of the desk; the small white printer on the right; the round rubber stamp on its holder in front of her.
CHARACTERS IN FRAME:
- Sorina (match the attached sorina-fisa.png exactly): a 45-year-old Romanian school secretary, short copper-red hair in a neat short cut, hazel eyes, light skin with a few soft freckles, friendly efficient face, a burgundy knitted crew-neck sweater, dark trousers; no jewellery, no logos. In this frame: holding up the stamped white sheet with both hands, looking at it, satisfied eyebrows, closed-lip smile; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: same lens and height; the camera has pushed in 10 cm.
LIGHTING: daylight 5600 K from the window behind Sorina, a rim light on her red hair; warm 4000 K fill from the front.
COLOUR GRADE: clean, friendly office grade with warm wood.
COMPOSITION: 16:9 frame; Sorina, the certificate and the stamp stay inside the 9:16 column.
MOOD: efficient, satisfying, official.
MOUTHS: Sorina: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, readable text on paper, letters in the stamp, coat of arms.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 26, 3.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.5 seconds. If the tool makes a longer clip, do all the action within the first 3.5 seconds and then hold the last pose completely still.
Camera: static, then a small 10 cm push-in from 2.1 s.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.7 s: Sorina at the desk, hand on the trackpad.
- 0.7–1.3 s: she clicks the trackpad (and confirms).
- 1.3–2.1 s: the printer prints one white sheet (blurred grey lines, nothing readable).
- 2.1–2.8 s: she takes the sheet, puts it in front of her and stamps it with a confident gesture (blurred blue round mark, no letters).
- 2.8–3.5 s: she holds the sheet up, looks at it with a closed-lip smile.
Talking and mouths: Nobody in the frame is talking; all mouths are closed.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „La secretariat, adeverințele ies cu număr din registru, iar pontajul se semnează în aplicație.” 1:17,6 – 1:23,7.
- **Muzică și efecte:** Narator; 1:18,2 clic; 1:18,8 imprimanta (−18 dB); 1:19,6 bufnetul ștampilei (clar, satisfăcător); muzica la −12 dB.
- **Pe ecran:** Pe verde: captura „📄 Adeverințe pentru elevi” (contul secretariat@scoala-demo.ro): „1. Modelul” (de elev), „2. Elevii” (un elev demo bifat), „3. Scopul și emiterea”, apăsarea pe „🖨️ Emit și tipăresc”; opțional, 0,8 s cu „📒 Registrul de intrări-ieșiri” cu ieșirea nouă. Text pe ecran T9: „📄 Adeverințe cu număr din registru” (1:18,0 – 1:20,8).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Sorina) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] ștampila fără litere
- [ ] părul roșcat scurt și puloverul bordo ca în fișă

---

### CADRUL 27 · 1:21,0 – 1:24,0 (3,0 s) · „Pontajul, semnat în aplicație”

**Pe scurt:** Victor semnează pontajul în aplicație, își scoate ochelarii și se lasă pe spătar.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** continuă: „…iar pontajul se semnează în aplicație.” (până la 1:23,7)

**Atașează:** `victor-fisa.png`, `d4-birou-director.png`, `obiecte-fisa.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 27 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Victor and the laptop screen stay inside the 9:16 column.
SET, the principal's office (match the attached d4-birou-director.png plate): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects. Afternoon in the principal's office: the open silver laptop without logo on the left of the frame, its plain bright green screen at 25 degrees to the camera; the closed plain blue folder on the desk; a mouse.
CHARACTERS IN FRAME:
- Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos. In this frame: medium shot, three-quarter view, sitting at the desk centre-right, right hand on the mouse, eyes on the screen, discreet closed-lip smile; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: medium shot; 35 mm lens; camera height 1.2 m; from his front-right at 30 degrees; static; f/4.
LIGHTING: afternoon daylight 5000 K from the window on the right, warmer; warm desk lamp 3500 K on the left.
COLOUR GRADE: warm afternoon office grade.
COMPOSITION: 16:9 frame; Victor and the laptop screen stay inside the 9:16 column.
MOOD: relief, paperwork done.
MOUTHS: Victor: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Victor talking, pen signing paper.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 27 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Victor leans back in his chair holding his glasses in his left hand, shoulders relaxed, discreet closed-lip smile.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Victor and the laptop screen stay inside the 9:16 column.
SET, the principal's office (match the attached d4-birou-director.png plate): a tidy school principal's office: a light-wood desk, an open silver laptop without any logo, colourful folders (blue, green, yellow, orange) without labels or writing stacked neatly, a blue mug, a green potted plant, a warm desk lamp on the left side of the desk, a small white printer without logo on a side table to the right of the desk, a large window on the right side of the room with daylight, light cream walls, a wooden shelf with unlabelled binders; no flag, no portrait, no diplomas or certificates with writing, no religious objects. Afternoon in the principal's office: the open silver laptop without logo on the left of the frame, its plain bright green screen at 25 degrees to the camera; the closed plain blue folder on the desk; a mouse.
CHARACTERS IN FRAME:
- Victor (match the attached victor-fisa.png exactly): a 52-year-old Romanian school principal, bald on top with short, neatly trimmed grey hair on the sides and back, clean-shaven, warm but serious face, grey-blue eyes, black rectangular-rimmed glasses, a well-fitted mid-grey suit, a white shirt with the top button open, no tie, no pin, no logos. In this frame: leaning back in his chair, holding his black-rimmed glasses in his left hand (so his eyes are now without glasses), shoulders relaxed and lowered, discreet closed-lip smile; mouth closed.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical framing.
LIGHTING: afternoon daylight 5000 K from the window on the right, warmer; warm desk lamp 3500 K on the left.
COLOUR GRADE: warm afternoon office grade.
COMPOSITION: 16:9 frame; Victor and the laptop screen stay inside the 9:16 column.
MOOD: relief, paperwork done.
MOUTHS: Victor: mouth closed, NOT talking.
MOUTH RULE: Nobody in the frame is talking; all mouths are closed.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, Victor talking, pen signing paper.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 27, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.6 s: Victor looks at the screen, hand on the mouse.
- 0.6–1.2 s: he scrolls once.
- 1.2–1.8 s: he clicks decisively.
- 1.8–3.0 s: he takes off his glasses with his left hand and leans back, shoulders dropping, relieved; discreet closed-lip smile.
Talking and mouths: Nobody in the frame is talking; all mouths are closed.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR continuă „…iar pontajul se semnează în aplicație.” până la 1:23,7.
- **Muzică și efecte:** Narator; 1:22,2 clic; 1:22,4 un „ting” discret de confirmare; muzica începe să crească spre final (−10 dB după 1:23,7).
- **Pe ecran:** Pe verde: captura „⏱️ Pontaj” (contul de director al școlii demo): „Pontajul tuturor” cu orele pe persoane și apăsarea pe „✍️ Semnează pontajul tuturor” → „✍️ Semnează”; după apăsare, „✍️ Semnat de …”. Text pe ecran T10: „⏱️ Pontajul, semnat în aplicație” (1:21,3 – 1:23,8).

**Verifică înainte să mergi mai departe:**
- [ ] fețele, părul și hainele (Victor) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Kooli nu apare (nicio mascotă albastră)
- [ ] dosarul albastru închis pe birou (din C24)
- [ ] fără pix și hârtie de semnat

---

### CADRUL 28 · 1:24,0 – 1:27,5 (3,5 s) · „Lecții care țin atenția (Kooli și Elena împreună)”

**Pe scurt:** Kooli, mare pe catedră, rezumă; în fundal, la ușă, Elena și copiii pleacă acasă; Andrei îi face cu mâna lui Kooli.

**Vorbește:** KOOLI (în cadru) · **Replica:** KOOLI: „Lecții care țin atenția, un birou mai ușor,” (1:24,1 – 1:27,4)

**Atașează:** `kooli.png`, `kooli-fisa.png`, `elena-fisa.png`, `andrei-fisa.png`, `copiii-fisa.png`, `d1-clasa-dupa-amiaza.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 28 of a 31-shot ad (3.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli, large, in the centre of the 9:16 column; Elena and the children at the door, small, behind him inside the column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. End of the school day in the classroom, warm light. The camera looks from the window side across the teacher's desk toward the right wall: Kooli on the desk in the foreground; in the softly blurred background, the open classroom door on the right wall, brightly lit by a white hallway; the chairs are pushed under the desks; the whiteboard is off and outside the frame.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: standing on the teacher's desk in the foreground centre, front view facing the camera, large (about one third of the frame height), arms relaxed, mouth closed in a smile.
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: in the blurred background at the classroom door, small (her face about one twelfth of the frame height), waving goodbye with her right hand to children leaving; MOUTH CLOSED in a closed-lip smile.
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: in the blurred background at the door with an orange backpack without logo on his back, about to leave; mouth closed, closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: four children leaving through the door with backpacks, seen from behind and in profile, small and blurred; mouths closed.
CAMERA: medium shot; 35 mm lens; camera height 1.0 m (Kooli's eye level); static; focus on Kooli at f/2.2, background blurred but Andrei's wave readable.
LIGHTING: late afternoon golden sunlight 4000 K from the left; the doorway glows with the white light of the hallway; a blue rim light along Kooli's edges.
COLOUR GRADE: golden end-of-day grade, Kooli's blue and gold saturated.
COMPOSITION: 16:9 frame; Kooli, large, in the centre of the 9:16 column; Elena and the children at the door, small, behind him inside the column.
MOOD: warm summary, a good day ends.
MOUTHS: Kooli: mouth closed in a smile (about to talk). Elena: MOUTH CLOSED, NOT talking. Andrei and the children: mouths closed.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, Elena talking, Elena's lips moving, children talking, Elena in focus, scolding finger.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 28 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Kooli has his arms open wide with a closed happy smile; in the blurred background Andrei, in the doorway, has turned and waves back at Kooli, Elena's hand resting on his shoulder, both with closed-lip smiles.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli, large, in the centre of the 9:16 column; Elena and the children at the door, small, behind him inside the column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. End of the school day in the classroom, warm light. The camera looks from the window side across the teacher's desk toward the right wall: Kooli on the desk in the foreground; in the softly blurred background, the open classroom door on the right wall, brightly lit by a white hallway; the chairs are pushed under the desks; the whiteboard is off and outside the frame.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: on the desk, front view, arms open wide to the sides, shoulders relaxed, eyebrows up, closed happy smile, flame tips flickering.
- Elena (match the attached elena-fisa.png exactly): a 41-year-old Romanian primary-school teacher, kind warm face, dark brown eyes, light warm skin, slim medium build, shiny black hair pulled back in a neat low ponytail, small round silver stud earrings, a long-sleeved cream blouse with buttoned cuffs, a grey knitted V-neck vest over it, dark grey trousers, simple black flat shoes; no other jewellery, no logos or writing on her clothes. In this frame: small and blurred at the door, her right hand resting on Andrei's shoulder; MOUTH CLOSED, closed-lip smile.
- Andrei (match the attached andrei-fisa.png exactly): an 8-year-old Romanian boy in second grade, round friendly face, brown eyes, messy tousled chestnut-brown hair, one missing upper front tooth that shows ONLY when he smiles widely, a plain blue hoodie with no print, no letters and no logo, dark-blue jeans, grey sneakers without logos. In this frame: small and blurred in the doorway, turned back toward Kooli, waving, orange backpack on his back; mouth closed, closed-lip smile.
- the classmates (match the attached copiii-fisa.png): 8-year-old Romanian children, ten girls and ten boys in total (Andrei is one of them), varied hair colours and styles (brown, dark blonde, black, light brown; ponytails, braids, short cuts), simple plain colourful clothes (yellow, green, orange, light blue, purple, coral) with no prints, no letters and no logos, colourful backpacks without logos. In this frame: the last children leaving through the door, blurred; mouths closed.
CAMERA: identical framing.
LIGHTING: late afternoon golden sunlight 4000 K from the left; the doorway glows with the white light of the hallway; a blue rim light along Kooli's edges.
COLOUR GRADE: golden end-of-day grade, Kooli's blue and gold saturated.
COMPOSITION: 16:9 frame; Kooli, large, in the centre of the 9:16 column; Elena and the children at the door, small, behind him inside the column.
MOOD: warm summary, a good day ends.
MOUTHS: Kooli: mouth closed in a happy smile. Elena: MOUTH CLOSED, NOT talking. Andrei and the children: mouths closed.
MOUTH RULE: Only Kooli's mouth ever moves in this film. All humans keep their mouths closed and still; nobody else is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, Elena talking, Elena's lips moving, children talking, Elena in focus, scolding finger.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 28, 3.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.5 seconds. If the tool makes a longer clip, do all the action within the first 3.5 seconds and then hold the last pose completely still.
Camera: static camera.
Action, beat by beat (seconds from the start of the clip):
- 0.0–0.1 s: Kooli on the desk facing the camera; at the door Elena, children leaving with backpacks.
- 0.1–1.6 s: Kooli starts talking and raises his right index finger playfully, like a dance step, not scolding; his eyes widen; Elena waves to a child, mouth closed.
- 1.6–2.2 s: Kooli opens his arms wide to the sides, shoulders relaxing.
- 2.2–3.4 s: Andrei turns in the doorway and waves at Kooli; Elena puts her hand on his shoulder; both with closed-lip smiles.
- 3.4–3.5 s: Kooli pauses briefly, mouth closed in a smile.
Kooli: his flame tips flicker softly the whole time like a gentle flame; he is not real fire, no smoke, no sparks except the blue and yellow magic swirl where described; he keeps his size (45 cm), his round golden-yellow glasses, the yellow "Kooli" lettering on his belly and his gold badge on his left chest (the viewer's right when he faces us) in every frame; gloves with four fingers.
Talking and mouths: Only Kooli's mouth moves: he talks from 0.1 s to 3.4 s. Elena keeps her mouth closed the whole time. All humans keep their mouths closed and still; nobody else is talking.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, Kooli changing shape, colour or size, badge switching sides.
```

**Pentru montaj:**
- **Voce:** KOOLI: „Lecții care țin atenția, un birou mai ușor,” 1:24,1 – 1:27,4 (în clip: 0,1 – 3,4 s). Lip-sync doar pe Kooli.
- **Muzică și efecte:** Replica lui Kooli; pași și ghiozdane la ușă (−20 dB); muzica la −12 dB, urcă puțin între replici.
- **Pe ecran:** Fără captură (tabla stinsă, în afara cadrului). Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] insigna aurie a lui Kooli e pe pieptul LUI stâng, adică în DREAPTA noastră când ne privește, deasupra scrisului „Kooli”
- [ ] cele trei vârfuri ale flăcării se duc spre stânga-sus a imaginii (partea lui dreaptă), cu conturul albastru-deschis
- [ ] ochelari rotunzi galbeni, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși albaștri cu talpă galbenă
- [ ] în clipul video, doar gura lui Kooli se mișcă
- [ ] fețele, părul și hainele (Elena, Andrei, copiii) sunt ca în fișele lor
- [ ] niciun om nu mișcă buzele, nici în START, nici în FINAL, nici în clip
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] Elena și copiii nu mișcă buzele
- [ ] degetul lui Kooli e vesel, nu „ceartă”
- [ ] Kooli de 3–4 ori mai mare decât Elena

---

### CADRUL 29 · 1:27,5 – 1:31,0 (3,5 s) · „Părinți informați și date pentru decizii + Kooli intră în tablă”

**Pe scurt:** Kooli termină rezumatul, salută și sare înapoi în tablă printr-un vârtej de scântei.

**Vorbește:** KOOLI (în cadru) · **Replica:** KOOLI: „părinți informați și date pentru decizii!” (1:27,5 – 1:30,1)

**Atașează:** `kooli.png`, `kooli-fisa.png`, `d1-clasa-dupa-amiaza.png`.  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 29 of a 31-shot ad (3.5 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli, then the sparkle swirl, in the centre of the 9:16 column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. The empty classroom at golden late afternoon; the camera faces the front wall: Kooli on the teacher's desk, and behind him the large interactive whiteboard, switched off (dark green). No people in the room.
CHARACTERS IN FRAME:
- KOOLI (match the attached kooli.png exactly; it is the master reference for his look): a 45 cm tall friendly mascot shaped like a rounded royal-blue flame or teardrop (#1E4FD8) with a glossy, soft-rubber-toy surface and soft specular highlights; on top of his head three curved flame tips sweep up and back toward his own right side (the upper left of the picture when he faces us), and the flame edges carry a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) with temple arms going back along the sides of his head; big blue eyes with black pupils and two small white catch-lights each, small dark-blue eyebrows above the glasses; a wide friendly smile with a pink tongue, no sharp teeth; the word "Kooli" hand-lettered in yellow (#FFC21A) script across his belly with a swoosh underline beneath it; a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering; blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs; blue sneakers with yellow soles and yellow laces. He has no hair, no ears, no nose, no clothes, no cape. He is not real fire: no burning, no smoke, no embers, no heat haze; his flame tips only flicker softly. His size never changes: 45 cm, as tall as an adult's knee. In this frame: close-up, standing on the teacher's desk, front view facing the camera, his right hand on his heart (his left chest, next to the gold badge, which stays visible on the viewer's right), eyebrows up, mouth closed in a happy smile.
CAMERA: close-up; 50 mm lens; camera height 1.0 m; static (a quick 20 cm push-in toward the board happens in the last 0.7 seconds); f/2.8.
LIGHTING: late afternoon golden sunlight 4000 K from the left; in the final moment the sparkle swirl and the board throw blue and golden light onto the empty desk.
COLOUR GRADE: golden end-of-day grade turning into a bright white-blue glow.
COMPOSITION: 16:9 frame; Kooli, then the sparkle swirl, in the centre of the 9:16 column.
MOOD: a joyful goodbye.
MOUTHS: Kooli: mouth closed in a happy smile (about to talk). There are no humans in the frame.
MOUTH RULE: Only Kooli's mouth ever moves in this film; there are no humans in the frame.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere; the only lettering allowed is the yellow word "Kooli" on Kooli's belly, exactly as in the reference.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, humans, explosion, fire burst.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 29 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: Kooli is gone: the whiteboard now glows bright white-blue and a swirl of blue and yellow sparkles fills the centre of the board where he has just disappeared; the desk is empty.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: Kooli, then the sparkle swirl, in the centre of the 9:16 column.
SET, the classroom (match the attached d1-clasa-dupa-amiaza.png plate): a bright, modern Romanian primary-school classroom. Front wall: a large interactive whiteboard about 190 cm wide in a thin light-grey frame without any logo. The teacher's light-wood desk stands in front of the board, slightly left of the board's centre. To the right of the board, in the front-right corner, a low round light-wood table with six small chairs (the group corner). Left wall (seen when facing the board): a large window with white frames and a green potted plant on the sill. Right wall, near the front corner: the light-wood classroom door. Pupils' desks: ten light-wood two-seat desks in three columns (window column, middle column, wall column), front to back, with light-wood chairs. Back wall: a low shelf with colourful books whose spines have no readable titles. Walls painted soft cream, children's drawings without any letters pinned up, a colourful map without any writing; colourful backpacks without logos hang on the desks. Light wood floor. No religious icons, no crosses, no flags, no portraits on the walls, no posters with text. The empty classroom at golden late afternoon; the camera faces the front wall: the teacher's desk is empty, and behind it the large interactive whiteboard glows bright white-blue, with a swirl of blue and yellow sparkles filling its centre. No people in the room.
CHARACTERS IN FRAME:
- no characters: Kooli has just vanished into the board; only the sparkle swirl remains; no humans.
Kooli is NOT in this frame any more: he has just vanished into the board.
CAMERA: same lens; after the quick 20 cm push-in the frame is a little tighter on the centre of the board.
LIGHTING: late afternoon golden sunlight 4000 K from the left; in the final moment the sparkle swirl and the board throw blue and golden light onto the empty desk.
COLOUR GRADE: golden end-of-day grade turning into a bright white-blue glow.
COMPOSITION: 16:9 frame; Kooli, then the sparkle swirl, in the centre of the 9:16 column.
MOOD: a joyful goodbye.
MOUTHS: There are no characters and no mouths in this frame.
MOUTH RULE: There are no characters and no mouths in this image; nobody is talking.
SCREENS: every screen in the image (interactive whiteboard, laptop, tablet, phone) is a plain bright green screen for compositing (or dark green when it is switched off): no text, no UI, no icons, no reflections.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli with hair, ears, nose or clothes, Kooli in another colour, Kooli without glasses, Kooli without the belly lettering, badge on the wrong side, flame tips sweeping toward his left side, more or fewer than three flame tips, five-fingered gloves, Kooli bigger than 45 cm, sharp teeth, humans, explosion, fire burst.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 29, 3.5 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.5 seconds. If the tool makes a longer clip, do all the action within the first 3.5 seconds and then hold the last pose completely still.
Camera: static, then a quick 20 cm push-in toward the board from 2.8 s to 3.5 s.
Action, beat by beat (seconds from the start of the clip):
- 0.0–1.3 s: Kooli talks to the camera with his right hand on his heart.
- 1.3–2.6 s: he raises both hands with thumbs up, eyebrows up, eyes shining, still talking.
- 2.6–2.8 s: he finishes and waves his right hand at the camera, closed smile.
- 2.8–3.4 s: he hops into the air, twists toward the board behind him (which lights up) and flies into it inside a 0.6-second swirl of blue and yellow sparkles.
- 3.4–3.5 s: the board flashes bright white.
Kooli: his flame tips flicker softly the whole time like a gentle flame; he is not real fire, no smoke, no sparks except the blue and yellow magic swirl where described; he keeps his size (45 cm), his round golden-yellow glasses, the yellow "Kooli" lettering on his belly and his gold badge on his left chest (the viewer's right when he faces us) in every frame; gloves with four fingers.
Talking and mouths: Only Kooli's mouth moves: he talks from 0.0 s to 2.6 s. There are no humans in the frame.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, Kooli changing shape, colour or size, badge switching sides.
```

**Pentru montaj:**
- **Voce:** KOOLI: „părinți informați și date pentru decizii!” 1:27,5 – 1:30,1 (în clip: 0,0 – 2,6 s).
- **Muzică și efecte:** Replica lui Kooli; 1:30,3 efect „sclipit” (0,6 s); 1:30,9 un „fâșșș” care se deschide în primul acord al cadrului final; muzica urcă la −8 dB.
- **Pe ecran:** Tabla stinsă (verde închis) până la 1:30,3, apoi strălucire albă; 1:30,9 – 1:31,0 albire completă (flash alb de 0,1 s) spre C30. Fără text pe ecran.

**Verifică înainte să mergi mai departe:**
- [ ] insigna aurie a lui Kooli e pe pieptul LUI stâng, adică în DREAPTA noastră când ne privește, deasupra scrisului „Kooli”
- [ ] cele trei vârfuri ale flăcării se duc spre stânga-sus a imaginii (partea lui dreaptă), cu conturul albastru-deschis
- [ ] ochelari rotunzi galbeni, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși albaștri cu talpă galbenă
- [ ] în clipul video, doar gura lui Kooli se mișcă
- [ ] ecranele sunt verzi, fără nimic scris; nicăieri text, litere, sigle, mărci
- [ ] mâna la inimă e pe partea insignei (dreapta noastră)
- [ ] vârtejul are aceleași culori ca în C04 (albastru și galben)

---

### CADRUL 30 · 1:31,0 – 1:35,0 (4,0 s) · „Cadrul final A: sigla și oferta”

**Pe scurt:** Fundal albastru cu scântei; la montaj apar sigla sKOOLplay, „45 de zile gratuit pentru școli” și Kooli mic, care salută.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „sKOOLplay: patruzeci și cinci de zile gratuit pentru școli.” (1:31,1 – 1:35,0)

**Atenție:** acest cadru e **grafică de montaj**. Blocurile de mai jos sunt **opționale**: generează doar fundalul, fără siglă, fără text și fără personaje. Sigla, textele și Kooli cel mic se pun la montaj (vezi capitolul 5).

**Atașează:** (nimic: fundalul se generează fără referințe; Kooli de pe cadrul final e kooli.png decupat, pus la montaj).  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 30 of a 31-shot ad (4.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the empty centre of the background, where the logo and the text will be placed, is the central 9:16 column.
An abstract soft background for the end card of an ad: no room, no objects. Abstract soft background: royal blue (#1E4FD8) at the edges fading to a lighter, luminous blue in the centre, a few small golden-yellow (#FFC21A) sparkles floating, gentle bokeh, a soft warm glow behind the centre; the centre is left empty for graphics.
CHARACTERS IN FRAME:
- no characters, no people, no mascot.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: flat, frontal, no perspective; no camera move.
LIGHTING: a soft warm glow in the centre, behind where the logo will go.
COLOUR GRADE: clean royal blue and gold, gentle.
COMPOSITION: 16:9 frame; the empty centre of the background, where the logo and the text will be placed, is the central 9:16 column.
MOOD: bright, trustworthy, festive without being loud.
MOUTHS: There are no characters and no mouths in this image.
MOUTH RULE: There are no characters and no mouths in this image; nobody is talking.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, characters, Kooli, people, words, letters, logo.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 30 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the golden sparkles have drifted slightly higher.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the empty centre of the background, where the logo and the text will be placed, is the central 9:16 column.
An abstract soft background for the end card of an ad: no room, no objects. Abstract soft background: royal blue (#1E4FD8) at the edges fading to a lighter, luminous blue in the centre, a few small golden-yellow (#FFC21A) sparkles floating, gentle bokeh, a soft warm glow behind the centre; the centre is left empty for graphics.
CHARACTERS IN FRAME:
- no characters, no people, no mascot.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical.
LIGHTING: a soft warm glow in the centre, behind where the logo will go.
COLOUR GRADE: clean royal blue and gold, gentle.
COMPOSITION: 16:9 frame; the empty centre of the background, where the logo and the text will be placed, is the central 9:16 column.
MOOD: bright, trustworthy, festive without being loud.
MOUTHS: There are no characters and no mouths in this image.
MOUTH RULE: There are no characters and no mouths in this image; nobody is talking.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, characters, Kooli, people, words, letters, logo.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 30, 4.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 4.0 seconds. If the tool makes a longer clip, do all the action within the first 4.0 seconds and then hold the last pose completely still.
Camera: no camera move.
Action, beat by beat (seconds from the start of the clip):
- 0.0–4.0 s: golden sparkles drift slowly upward; a very gentle light pulse in the centre.
Talking and mouths: Nobody in the frame; no characters.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „sKOOLplay: patruzeci și cinci de zile gratuit pentru școli.” 1:31,1 – 1:35,0 (pronunție „scul-plei”).
- **Muzică și efecte:** 1:31,0 acord luminos (ukulele + xilofon); 1:31,3 „pop” la siglă; narator; muzica la −12 dB sub narator.
- **Pe ecran:** Grafică la montaj, nu se generează: 1:31,3 apare sigla sKOOLplay (fișierul sigla-skoolplay.png), cu un mic „pop” elastic (0,3 s); 1:32,6 apare „45 de zile gratuit pentru școli” (galben #FFC21A, contur alb), cu o scânteie care trece peste el; 1:33,4 Kooli mic (kooli.png decupat, ~1/5 din înălțime) apare în dreapta-jos a zonei sigure și face cu mâna (doar brațul; gura nu se mișcă). Fără sigla sKOOLvers, fără adresă web, fără preț.

**Verifică înainte să mergi mai departe:**
- [ ] nimic scris în fundalul generat
- [ ] sigla și textul puse la montaj, nu generate

---

### CADRUL 31 · 1:35,0 – 1:38,0 (3,0 s) · „Cadrul final B: Fără reclame, fără străini”

**Pe scurt:** Același fundal; apare promisiunea „Fără reclame, fără străini”; acordul final.

**Vorbește:** NARATOR (din afara cadrului) · **Replica:** „Fără reclame, fără străini.” (1:35,3 – 1:37,1)

**Atenție:** acest cadru e **grafică de montaj**. Blocurile de mai jos sunt **opționale**: generează doar fundalul, fără siglă, fără text și fără personaje. Sigla, textele și Kooli cel mic se pun la montaj (vezi capitolul 5).

**Atașează:** (nimic: de obicei NU generezi nimic aici, prelungești fundalul din C30; dacă vrei totuși un clip separat, atașează FINAL-ul din C30).  
La **FINAL** atașezi aceleași fișiere **plus imaginea START aprobată** a acestui cadru. La **MIȘCARE** încarci START și FINAL.

**START** (copiază tot blocul):
```text
START FRAME, shot 31 of a 31-shot ad (3.0 s).
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the empty centre, where the logo, the offer and the promise sit, is the central 9:16 column.
An abstract soft background for the end card of an ad: no room, no objects. The same abstract soft background as the previous end-card shot: royal blue (#1E4FD8) at the edges fading to a lighter, luminous blue in the centre, small golden-yellow (#FFC21A) sparkles floating a little higher, gentle bokeh, the centre empty for graphics.
CHARACTERS IN FRAME:
- no characters, no people, no mascot.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: flat, frontal, no perspective; no camera move.
LIGHTING: a soft warm glow in the centre.
COLOUR GRADE: clean royal blue and gold, gentle.
COMPOSITION: 16:9 frame; the empty centre, where the logo, the offer and the promise sit, is the central 9:16 column.
MOOD: calm, safe, final.
MOUTHS: There are no characters and no mouths in this image.
MOUTH RULE: There are no characters and no mouths in this image; nobody is talking.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, characters, Kooli, people, words, letters, logo.
Generate one single 16:9 image. Reply only with the image.
```

**FINAL** (copiază tot blocul):
```text
FINAL FRAME, shot 31 of a 31-shot ad.
The attached START image is the first frame of this same shot. Keep everything identical to the attached START image (the same set and props in the same places, the same characters with the same faces, hair, skin and clothes, the same lens, lighting and colour grade) except: the sparkles have drifted a little higher and the central glow is very slightly brighter.
Full description of this final frame, so this prompt also works on its own:
Style: high-end 3D animated family feature film, modern animation-studio quality; soft rounded shapes; stylised proportions (slightly larger heads, big expressive eyes), not photorealistic; soft subsurface-scattered skin; soft global illumination, gentle ambient occlusion, warm cinematic lighting, gentle depth of field; palette of warm light wood and cream tones accented by royal blue #1E4FD8 and golden yellow #FFC21A; no neon colours, no aggressive red.
Format: 16:9 landscape, 1920x1080. The 9:16 vertical safe area is the central column of the frame, 608 px wide (from x=656 to x=1264), full height; everything important must sit inside it: the empty centre, where the logo, the offer and the promise sit, is the central 9:16 column.
An abstract soft background for the end card of an ad: no room, no objects. The same abstract soft background as the previous end-card shot: royal blue (#1E4FD8) at the edges fading to a lighter, luminous blue in the centre, small golden-yellow (#FFC21A) sparkles floating a little higher, gentle bokeh, the centre empty for graphics.
CHARACTERS IN FRAME:
- no characters, no people, no mascot.
Kooli does NOT appear in this shot: no blue flame mascot, no mascot of any kind anywhere in the image.
CAMERA: identical.
LIGHTING: a soft warm glow in the centre.
COLOUR GRADE: clean royal blue and gold, gentle.
COMPOSITION: 16:9 frame; the empty centre, where the logo, the offer and the promise sit, is the central 9:16 column.
MOOD: calm, safe, final.
MOUTHS: There are no characters and no mouths in this image.
MOUTH RULE: There are no characters and no mouths in this image; nobody is talking.
TEXT: no text, no letters, no numbers, no logos, no brand names anywhere in the image.
AVOID: humans talking, open mouths on humans, moving lips on humans, singing, shouting, extra fingers, extra limbs, deformed hands, text, letters, numbers, logos, brand names, UI on screens, religious symbols, crosses, icons, flags, portraits on walls, scary, real fire, smoke, burning, neon, aggressive red, blood, crying, rankings, trophies, podiums, scoreboards, Kooli, blue flame character, mascot, cartoon character, characters, Kooli, people, words, letters, logo.
Generate one single 16:9 image. Reply only with the image.
```

**MIȘCARE (video)**, pentru modelul imagine→video (Veo, Kling…):
```text
IMAGE-TO-VIDEO, shot 31, 3.0 seconds.
First frame: the attached START image of this shot. Last frame: the attached FINAL image of this shot.
One continuous shot, no cuts. Keep the same 3D animated family-film look, the same characters (faces, hair, clothes), the same set and the same lighting from the first frame to the last.
Duration: 3.0 seconds. If the tool makes a longer clip, do all the action within the first 3.0 seconds and then hold the last pose completely still.
Camera: no camera move.
Action, beat by beat (seconds from the start of the clip):
- 0.0–3.0 s: golden sparkles keep drifting slowly upward; the light settles and holds still at the end.
Talking and mouths: Nobody in the frame; no characters.
Sound: none. Generate the video without dialogue, voices or music; all sound is added later in editing. If the tool adds audio, it will be muted.
Avoid: humans talking, lips moving on any human, mouths forming words, faces morphing or changing between frames, clothes changing, extra fingers, text or letters appearing, logos, flickering light, scene cuts, any mascot appearing.
```

**Pentru montaj:**
- **Voce:** NARATOR: „Fără reclame, fără străini.” 1:35,3 – 1:37,1.
- **Muzică și efecte:** Narator; 1:37,2 acordul final + un „ding” de xilofon pe ultima notă; muzica se stinge la 1:38,0.
- **Pe ecran:** 1:35,0 sigla rămâne sus; „45 de zile gratuit pentru școli” urcă puțin; 1:35,3 apare „Fără reclame, fără străini” (alb, contur albastru #1E4FD8), cuvânt cu cuvânt, în ritmul naratorului; Kooli mic rămâne nemișcat (imagine statică, gura închisă); 1:37,1 totul stă pe loc; 1:38,0 sfârșit (negru sau rămâne pe cadru, după platformă).

**Verifică înainte să mergi mai departe:**
- [ ] totul în fereastra centrală 9:16
- [ ] fără adresă web, fără preț, fără QR

---

## 4. Vocea și sunetul

### 4.1 Scriptul complet al vocilor (exact ca în script)

| # | Timp | Cine | Replica exactă | Cadre |
|---|---|---|---|---|
| N1 | 0:00,6 – 0:05,8 | NARATOR (din afara cadrului) | „Ora opt. Douăzeci de copii și o oră care trebuie să conteze.” | C01–C02 |
| K1a | 0:09,4 – 0:11,8 | KOOLI (în cadru) | „Bună dimineața, clasa a doua!” | C04 |
| K1b | 0:12,0 – 0:14,4 | KOOLI (în cadru) | „Azi lecția prinde viață pe tablă!” | C05 |
| N2 | 0:14,7 – 0:20,4 | NARATOR | „Lecții animate, după programă, conduse în ritmul dumneavoastră: automat sau pas cu pas.” | C06–C07 |
| N3 | 0:21,2 – 0:25,5 | NARATOR | „Apoi, jocul: două echipe, cu întrebări din lecția de azi.” | C07–C09 |
| K2 | 0:27,1 – 0:29,9 | KOOLI (în cadru) | „Echipa Albastră, la tablă! Cine știe răspunsul?” | C10 |
| N4 | 0:35,0 – 0:42,0 | NARATOR | „Cei care au nevoie de mai mult sprijin lucrează în grupe remediale, cu planul orei gata făcut.” | C13–C14 |
| N5 | 0:42,1 – 0:48,2 | NARATOR | „Acasă, Provocarea zilei continuă lecția: cinci întrebări, cam cinci minute, cu linkul trimis părinților.” | C15–C16 |
| N6 | 0:48,7 – 0:57,4 | NARATOR | „La final de zi, raportul zilei: textul vine propus din ce a lucrat copilul; dumneavoastră îl verificați și îl trimiteți.” | C17–C19 |
| K3 | 0:58,1 – 1:01,9 | KOOLI (în cadru) | „Gata! Familiile știu ce a făcut azi copilul lor.” | C20 |
| N7 | 1:04,1 – 1:08,0 | NARATOR | „Planificarea calendaristică vine propusă din programă, gata de tipărit.” | C22 |
| N8 | 1:08,1 – 1:14,2 | NARATOR | „Pentru director: raportul învățării, gata pentru consiliul de administrație și, fără nume, pentru inspectorat.” | C23–C24 |
| N9 | 1:14,4 – 1:17,4 | NARATOR | „Plus Raportul ÎR și evidența pentru PRIMII.” | C25 |
| N10 | 1:17,6 – 1:23,7 | NARATOR | „La secretariat, adeverințele ies cu număr din registru, iar pontajul se semnează în aplicație.” | C26–C27 |
| K4a | 1:24,1 – 1:27,4 | KOOLI (în cadru) | „Lecții care țin atenția, un birou mai ușor,” | C28 |
| K4b | 1:27,5 – 1:30,1 | KOOLI (în cadru) | „părinți informați și date pentru decizii!” | C29 |
| N11 | 1:31,1 – 1:35,0 | NARATOR | „sKOOLplay: patruzeci și cinci de zile gratuit pentru școli.” | C30 |
| N12 | 1:35,3 – 1:37,1 | NARATOR | „Fără reclame, fără străini.” | C31 |

Total: 183 de cuvinte, ~80 s de voce, într-o reclamă de 98,0 s. Pauzele fără voce (muzică și efecte):
0:05,8–0:09,4 (tabla și Kooli intră), 0:29,9–0:35,0 (răspunsul corect și bucuria clasei), 1:01,9–1:04,1 (telefonul
părintelui), 1:37,1–1:38,0 (acordul final). Ritm: ~2,3 cuvinte pe secundă (Kooli, la replicile scurte, ~2,5).

### 4.2 Indicații pentru voci

- **NARATORUL:** bărbat, ~45 de ani, cald, calm, de încredere, ca un coleg cu experiență care vorbește cu un director. Nu apare
  niciodată în imagine. Vorbește rar, cu „dumneavoastră” spus firesc, fără ton de reclamă strigată.
- **KOOLI:** vocea **masculină** a lui Kooli din aplicație (ElevenLabs), caldă, jucăușă, a unui băiat mare; vorbește rar și clar.
  „Gata!” (K3) e spus cu bucurie, dar nu strigat.
- **Pronunții:** „sKOOLplay” = *scul-plei*; „ÎR” = *î-re*; „PRIMII” = *primii* (ca adjectivul).
- Înregistrezi fiecare replică separat, cu 0,5 s de liniște înainte și după, și o așezi la montaj exact pe timpii din tabel.
- **Lip-sync** se face doar pentru replicile K1a, K1b, K2, K3, K4a, K4b, doar pe fața lui Kooli (C04, C05, C10, C20, C28, C29).

### 4.3 Muzica și efectele, cadru cu cadru

Muzica: veselă și caldă (ukulele, xilofon, pian, bătăi din palme), ~95 BPM; stă la **−12 dB** sub voce; urcă doar unde scrie.

| Cadrul | Timp | Muzică și efecte |
|---|---|---|
| C01 | 0:00,0 – 0:03,0 | 0:00,0 ambient de curte (păsări, pași); 0:00,2 clopoțel de școală clasic, scurt (1,2 s); 0:00,4 pornește muzica încet (ukulele, 95 BPM) și scade la −12 dB la 0:00,6, sub narator. |
| C02 | 0:03,0 – 0:06,0 | Foșnet de caiete; 0:03,4 un scaun tras discret; muzica la −12 dB. |
| C03 | 0:06,0 – 0:08,5 | 0:07,4 clic moale de atingere; 0:07,8 un „fâșșș” ușor, cristalin, care anunță vârtejul; muzica continuă la −12 dB. |
| C04 | 0:08,5 – 0:12,0 | 0:08,6 efect „sclipit” (scântei cristaline, 0,6 s); 0:09,2 „puf” moale de aterizare; 0:09,3 un „oooh” de copii, fără cuvinte, foarte discret (−20 dB); replica lui Kooli; muzica la −12 dB. |
| C05 | 0:12,0 – 0:14,5 | Replica lui Kooli; 0:13,6 un „boing” moale, discret, la săritură; muzica la −12 dB. |
| C06 | 0:14,5 – 0:18,5 | Narator; muzica la −12 dB; fără vocea lecției (lecția rulează cu „🔇 Citesc eu”, ca să nu se audă altă voce). |
| C07 | 0:18,5 – 0:21,5 | 0:19,3 clic mic de telecomandă; muzica la −12 dB. |
| C08 | 0:21,5 – 0:24,0 | 0:22,0 și 0:22,9 clicuri moi; 0:23,3 un „ta-da” scurt de xilofon (3 note urcătoare). |
| C09 | 0:24,0 – 0:27,0 | Narator; 0:25,5 sunetul palmelor (high-five); râsete de copii foarte discrete, fără cuvinte (−20 dB); muzica urcă la −10 dB după 0:25,5. |
| C10 | 0:27,0 – 0:30,0 | Replica lui Kooli; 0:28,4 foșnet de haine la ridicarea mâinilor; muzica la −12 dB. |
| C11 | 0:30,0 – 0:33,0 | 0:30,0 pași mici de fugă; 0:31,4 clopoțel de răspuns corect (din aplicație); 0:31,6 râsete de copii foarte discrete, fără cuvinte, și o bătaie din palme (−18 dB); muzica urcă la −8 dB. |
| C12 | 0:33,0 – 0:35,0 | Aplauze reale de clasă, scurte (−16 dB); muzica la −8 dB, coboară la −12 dB la 0:34,8 pentru narator. |
| C13 | 0:35,0 – 0:39,0 | Narator; creioane pe hârtie, discret; muzica la −12 dB, mai liniștită (doar pian). |
| C14 | 0:39,0 – 0:42,0 | Narator; 0:40,8 clic moale; 0:41,4 un tic-tac moale de cronometru (2 tic-uri). |
| C15 | 0:42,0 – 0:45,5 | Narator; ambient de casă liniștit (ceas de perete discret); muzica la −12 dB, mai caldă (ukulele încet). |
| C16 | 0:45,5 – 0:48,5 | Narator; 0:45,6 clic moale; 0:46,7 clopoțel moale de răspuns corect; muzica la −12 dB. |
| C17 | 0:48,5 – 0:52,0 | Narator; liniștea clasei goale, un ceas discret; muzica la −12 dB, pian. |
| C18 | 0:52,0 – 0:55,0 | Narator; 0:52,6 clic moale; 0:53,0 un „sclipit” foarte discret, de hârtie. |
| C19 | 0:55,0 – 0:58,0 | Narator; 0:55,9 două taste; 0:56,9 clic, apoi un „fâșșș” moale de trimitere; muzica crește ușor la −11 dB. |
| C20 | 0:58,0 – 1:02,0 | 0:58,0 un mic „sclipit” (Kooli e deja în cadru: fără vârtej); replica lui Kooli, sincronizată pe buzele LUI; muzica la −12 dB. |
| C21 | 1:02,0 – 1:04,0 | 1:02,3 notificare moale, plăcută (două note); muzica la −12 dB. |
| C22 | 1:04,0 – 1:08,0 | Narator; 1:05,8 clic; 1:06,4 sunetul imprimantei (2 s, −18 dB); muzica la −12 dB. |
| C23 | 1:08,0 – 1:11,5 | Narator; 1:09,8 două clicuri de mouse; ambient de birou liniștit; muzica la −12 dB, mai așezată (pian și contrabas ușor). |
| C24 | 1:11,5 – 1:14,5 | Narator; 1:11,5 clic; 1:12,3 imprimanta (−18 dB); 1:13,0 foi bătute pe birou; muzica la −12 dB. |
| C25 | 1:14,5 – 1:17,5 | Narator; 1:15,0 rotița mouse-ului; 1:16,0 clic; muzica la −12 dB. |
| C26 | 1:17,5 – 1:21,0 | Narator; 1:18,2 clic; 1:18,8 imprimanta (−18 dB); 1:19,6 bufnetul ștampilei (clar, satisfăcător); muzica la −12 dB. |
| C27 | 1:21,0 – 1:24,0 | Narator; 1:22,2 clic; 1:22,4 un „ting” discret de confirmare; muzica începe să crească spre final (−10 dB după 1:23,7). |
| C28 | 1:24,0 – 1:27,5 | Replica lui Kooli; pași și ghiozdane la ușă (−20 dB); muzica la −12 dB, urcă puțin între replici. |
| C29 | 1:27,5 – 1:31,0 | Replica lui Kooli; 1:30,3 efect „sclipit” (0,6 s); 1:30,9 un „fâșșș” care se deschide în primul acord al cadrului final; muzica urcă la −8 dB. |
| C30 | 1:31,0 – 1:35,0 | 1:31,0 acord luminos (ukulele + xilofon); 1:31,3 „pop” la siglă; narator; muzica la −12 dB sub narator. |
| C31 | 1:35,0 – 1:38,0 | Narator; 1:37,2 acordul final + un „ding” de xilofon pe ultima notă; muzica se stinge la 1:38,0. |

---

## 5. Montajul și cadrul final

### 5.1 Ordinea de asamblare

1. Pui clipurile C01–C31 în ordine pe linia de timp, fiecare tăiat exact la timpii din script (fără goluri: 0:00,0 → 1:38,0).
2. Pui vocile (capitolul 4.1) pe timpii lor; faci lip-sync doar pe Kooli în C04, C05, C10, C20, C28, C29.
3. Urmărești (tracking) ecranele verzi și pui peste ele capturile reale (5.3), cu o ușoară estompare a marginilor și fără
   reflexii puternice; ecranul se vede din unghi (15–25°).
4. Pui textele de pe ecran (5.2), apoi cadrul final (5.4).
5. Pui muzica și efectele (capitolul 4.3), muzica la −12 dB sub voce.
6. Corecție de culoare comună, ca dimineața, după-amiaza și seara să curgă firesc.
7. Exporți 16:9 (1920×1080), apoi varianta 9:16 (5.5).
8. Verificarea finală: fiecare cadru cu Kooli și oameni, privit cadru cu cadru: **singurele buze care se mișcă sunt ale lui
   Kooli**. Dacă un om mișcă buzele, cadrul se generează din nou (nu se repară la montaj).

### 5.2 Textele de pe ecran (puse la montaj, fontul aplicației, diacritice corecte: ș, ț cu virgulă)

Poziție: în fereastra centrală 9:16, treimea de jos (y 820–900 px din 1080), centrat; alb cu contur albastru (#1E4FD8), umbră
moale. Intră cu un fade + urcare de 10 px în 0,3 s și ies la fel.

| # | Cadrul | Timp | Textul exact |
|---|---|---|---|
| T1 | C06 | 0:15,0 – 0:18,3 | Lecții animate, după programă |
| T2 | C09 | 0:24,3 – 0:26,8 | Jocuri în echipe, din lecția de azi |
| T3 | C13 | 0:35,5 – 0:38,8 | Ore remediale, cu planul gata făcut |
| T4 | C15 | 0:42,5 – 0:45,3 | 🔥 Provocarea zilei, acasă |
| T5 | C19 | 0:55,4 – 0:57,9 | 📝 Raportul zilei, în câteva minute |
| T6 | C22 | 1:04,5 – 1:07,8 | 📅 Planificarea calendaristică |
| T7 | C23 | 1:08,5 – 1:11,3 | 🧭 Raportul învățării |
| T8 | C25 | 1:14,8 – 1:17,3 | 📈 Raportul ÎR · 🎯 PRIMII |
| T9 | C26 | 1:18,0 – 1:20,8 | 📄 Adeverințe cu număr din registru |
| T10 | C27 | 1:21,3 – 1:23,8 | ⏱️ Pontajul, semnat în aplicație |
| T11 | C30–C31 | 1:32,6 – 1:38,0 | 45 de zile gratuit pentru școli |
| T12 | C31 | 1:35,3 – 1:38,0 | Fără reclame, fără străini |

Fără alte texte; fără subtitrări arse în varianta 16:9 (subtitrările se fac separat, ca fișier, pentru social media).

### 5.3 Capturile din aplicație (puse pe ecranele verzi)

Toate din **școala demo** (date inventate).

| # | Cadrul | Cont | Pagina | Ce trebuie să se vadă |
|---|---|---|---|---|
| 1 | C03 | învățătoare | Clasa mea → „📋 Ce facem azi” → „▶ Arată pe tablă” | sub ACUM: „🎬 O lecție animată” („Adunăm până la 1000, în coloană”), butonul „▶ Deschide”, apoi starea apăsată |
| 2 | C04, C05 | învățătoare | Clasa mea → „🎬 Lecții animate” → „Adunăm până la 1000, în coloană” | ecranul de start al lecției, cu Cifo; vocea mascotei: „🔇 Citesc eu” |
| 3 | C06 | învățătoare | aceeași lecție, după „▶ Începe lecția” | Cifo lângă o adunare în coloană; captură statică sau înregistrare în care Cifo nu mișcă gura |
| 4 | C07 | învățătoare | aceeași lecție, modul „👆 Pas cu pas” | pasul următor și bara de jos cu „Mai departe ▶” |
| 5 | C08 | învățătoare | Pagina clasei → „▶ Joacă cu clasa” → „🏟️ Quiz Arena” | „📚 Ce exersăm azi?” cu „📖 Lecția predată azi” bifată; „Cine joacă” → „👥 Echipă contra echipă”; „▶ Pornește jocul”. Pagina clasei NU se filmează |
| 6 | C09, C11 | învățătoare | jocul „🏟️ Quiz Arena” pornit | cele două echipe, o întrebare de adunare în coloană; apoi răspunsul corect și punctul Echipei Albastre. Fără „🏁 Încheie și vezi recompensele” |
| 7 | C13, C14 | învățătoare | Clasa mea → Remediere → „🧩 Ore remediale (ÎR)” → „🕘 Ora remedială” | grupa demo, pașii (Încălzire 5, Micro-lecție 8, Exersare gradată 20, Joc în echipă 7, Bilet de ieșire 5), cronometrul pornit cu ▶ |
| 8 | C15, C16 | copil (linkul clasei) | linkul „🔥 Provocarea zilei” al clasei demo, pe tabletă | prima din cele 5 întrebări; apoi un răspuns corect marcat |
| 9 | C17 | învățătoare | Clasa mea → Rapoarte și părinți → „📝 Raportul zilei” | lista elevilor cu stările (nescris, ciornă, trimis) |
| 10 | C18 | învățătoare | „📝 Raportul zilei” → fereastra unui elev | Starea zilei (🙂 liniștit), 🍽️ Masa, „📚 Ce a lucrat azi”; „✨ Scrie propunerea”; cele trei secțiuni completate |
| 11 | C19 | învățătoare | „📝 Raportul zilei” | „📤 Trimite tuturor” apăsat; stările trecute pe „trimis” |
| 12 | C21 | părinte (familia demo) | pagina părinților, „Școala” (sau aplicația pentru familii, „🏫 Școala”), pe telefon | raportul zilei primit, cu „Ce a mers bine” vizibil |
| 13 | C22 | învățătoare | Clasa mea → Lecții și teme → „📅 Planificarea calendaristică” → Matematică | tabelul, rândul „📍 acum”, apăsarea pe „🖨️ Tipărește” |
| 14 | C23 | director | „🧭 Raportul învățării” | „Perioada” (un modul), „Forma”: consiliu de administrație, apoi inspectorat (fără nume); „Pe scurt”, „Pe clase și materii”; doar începutul foii |
| 15 | C25 (1) | director | „📈 Raportul ÎR” | cifrele de sus și tabelul „Pe clase” |
| 16 | C25 (2) | director | „🎯 PRIMII” → „📋 Activități și evidență” | „Activitățile trecute” și partea de sus a „Evidența pe elev” |
| 17 | C26 | secretariat | „🗂️ Biroul școlii” → „📄 Adeverințe pentru elevi” | „1. Modelul”, „2. Elevii”, „3. Scopul și emiterea”, „🖨️ Emit și tipăresc”; opțional „📒 Registrul de intrări-ieșiri” |
| 18 | C27 | director | „🗂️ Biroul școlii” → „⏱️ Pontaj” | „Pontajul tuturor”, „✍️ Semnează pontajul tuturor” → „✍️ Semnează”, apoi „✍️ Semnat de …” |

### 5.4 Cadrul final (C30–C31, 1:31,0 – 1:38,0)

Totul în fereastra centrală 9:16 (608×1080), de sus în jos:
1. **Sigla sKOOLplay** (`docs/reclame/referinte/sigla-skoolplay.png`), lățime 440 px, y ≈ 230, apare la 1:31,3 cu un „pop” elastic.
2. **„45 de zile gratuit pentru școli”**: galben #FFC21A, contur alb 3 px, 54 px, două rânduri dacă e nevoie („45 de zile
   gratuit” / „pentru școli”), y ≈ 520, apare la 1:32,6 cu o scânteie care trece peste el.
3. **„Fără reclame, fără străini”**: alb, contur albastru #1E4FD8, 40 px, y ≈ 660, apare la 1:35,3, cuvânt cu cuvânt.
4. **Kooli** mic (`kooli.png` decupat, ~200 px înălțime), dreapta-jos în zona sigură, y ≈ 860; în C30 salută o dată (doar
   brațul), în C31 stă nemișcat; gura închisă, nemișcată.

Fundal: albastru regal #1E4FD8 → mai deschis în centru, scântei galbene care urcă lent (fundalul generat la C30, prelungit în C31).
**Fără sigla sKOOLvers** (hotărârea lui Flavian). Locul ei din script (y ≈ 370) rămâne liber; dacă arată mai bine, urci
textele 2 și 3 cu până la 100 px, păstrând ordinea. **Fără adresă web**, **fără preț**, fără telefon, fără QR.

### 5.5 Varianta verticală (9:16) pentru TikTok, Reels, Shorts

- Tai fereastra centrală de 608×1080 și o scalezi la 1080×1920.
- Treci prin toată reclama și verifici la fiecare cadru: fața lui Kooli, fețele și mâinile oamenilor care contează, ecranele
  cu capturi și textele sunt **întregi** în fereastră. Dacă ceva iese, muți fereastra ușor (keyframe), nu tai fețe.
- Textele de pe ecran sunt deja în fereastra centrală; cadrul final e construit direct în ea.
- Subtitrările pentru social media se fac separat, ca fișier.

---

## 6. Lista de verificare finală

- [ ] 31 de cadre, timpi continui de la 0:00,0 la 1:38,0, fiecare tăiat la durata din script.
- [ ] Doar Kooli vorbește; în C04, C20 și C28 (Kooli și Elena împreună) Elena nu mișcă buzele nicio clipă, iar fața lui Kooli
      e mai mare decât a ei.
- [ ] Niciun om nu face gesturi de vorbire; zâmbetele largi (Andrei în C11 și C16, colegii în C11) sunt nemișcate.
- [ ] Kooli arată la fel peste tot: insigna aurie pe pieptul lui stâng (dreapta noastră), trei vârfuri de flacără spre stânga
      imaginii cu contur albastru-deschis, ochelari rotunzi galbeni, „Kooli” galben pe burtă, mănuși cu 4 degete și manșete
      galbene, teniși albaștri cu talpă galbenă, 45 cm, fără foc adevărat și fără fum.
- [ ] Elena, Andrei, Ana, Victor, Sorina și copiii arată ca în fișele lor în toate cadrele, cu aceleași haine.
- [ ] Clasa are aceeași geometrie peste tot (tabla în față, catedra în stânga ei, fereastra în stânga, ușa în dreapta, masa
      rotundă în colțul din față-dreapta).
- [ ] Niciun text, nicio literă, nicio siglă, nicio marcă generată; toate ecranele erau verzi și au primit capturi reale.
- [ ] Nicio captură cu clasament, recompense, butoane cu AI (în afară de „✨ Scrie propunerea”), prețuri, adrese, emailuri reale.
- [ ] Nicio icoană, cruce, steag, portret, sărbătoare religioasă; niciun copil plângând; Andrei nu e singur cu tableta (Ana e
      lângă el).
- [ ] Vocile pe timpii din capitolul 4.1; pronunțiile „scul-plei”, „î-re”, „primii”.
- [ ] Textele T1–T12 exact ca în 5.2, cu diacritice corecte (ș, ț cu virgulă).
- [ ] Cadrul final: sigla sKOOLplay, „45 de zile gratuit pentru școli”, „Fără reclame, fără străini”, Kooli mic; **fără sigla
      sKOOLvers**, fără adresă web, fără preț.
- [ ] Varianta 9:16 verificată cadru cu cadru.

---

## De verificat de Flavian

Lucruri din script pe care nu le-am schimbat pe tăcute; am păstrat intenția scriptului și le notez aici:

1. **Sigla sKOOLvers scoasă** (hotărârea ta de azi): scriptul `05-scoala.md` (§7 și C30) și biblia (§0, §12) încă o pomenesc;
   în documentul ăsta nu mai apare nicăieri. Scriptul și biblia trebuie aliniate.
2. **Referința lui Kooli:** biblia și scriptul spun `public/img/mascote/kooli-512.webp`; aici folosim fișierul exportat
   `docs/reclame/referinte/kooli.png` (același Kooli).
3. **C10 și C20, brațul lui Kooli:** scriptul cere ca Kooli, cu fața spre cameră, să arate cu brațul **drept** spre **dreapta
   cadrului** (spre Echipa Albastră în C10, spre laptop în C20). Brațul lui drept e în stânga noastră, deci gestul trece peste
   corp și Nano Banana îl poate desena ciudat. Am păstrat brațul drept, ca în script. Dacă iese urât, propun brațul **stâng**
   (cel din dreapta noastră), exact ca în `kooli.png`.
4. **Ecranele laptopurilor (C17, C22, C23, C26):** camera e în fața biroului, deci ar vedea spatele capacului, dar scriptul pune
   o captură pe ecran. Am așezat laptopul întors la ~40°, ca ecranul verde să se vadă în unghi. În C20 scriptul cere special
   spatele capacului, și așa a rămas.
5. **C02, Andrei:** scriptul îl pune „în banca a doua” și totodată „în prim-plan dreapta”, cu camera în colțul din spate. Nu pot
   fi amândouă; l-am lăsat în banca a doua, în planul din mijloc, în partea dreaptă a zonei sigure, din profil.
6. **C28, timpul:** după scenele cu clasa goală de după-amiază (C17–C22), în C28 copiii abia pleacă acasă. Am păstrat scena ca
   rezumat de final; dacă vrei continuitate strictă, C28 poate arăta clasa goală (fără Elena și copii la ușă).
7. **Detalii adăugate pentru consecvență** (biblia nu le spune): Elena: ochi căprui închis, cercei mici argintii, pantaloni gri
   închis, pantofi negri fără toc, geantă maro de piele; Victor: ochi gri-albaștri, ras; Sorina: ochi căprui-verzui, câțiva pistrui;
   Andrei: blugi, teniși gri, ghiozdan portocaliu (C28); Ana: blugi deschiși. Așezarea clasei: ușa pe peretele din dreapta, lângă
   față; masa rotundă în colțul din față-dreapta. Schimbă orice nu-ți place **înainte** să generezi fișele.
8. **Lumina tablei pe piele (C03, C05, C06, C08, C11):** scriptul spune că lumina verde a tablei cade pe mâini și fețe; am cerut-o
   albă-neutră pe piele, ca să nu rămână verde la montaj (tehnic, nu schimbă scena).
9. **Cadrele fără Kooli:** scriptul lipea descrierea lui Kooli și la ele, urmată de „Kooli does NOT appear”; aici descrierea lui
   lipsește din cadrele fără el (scriptul însuși spune că Nano Banana tinde să-l pună în cadru).
10. **C04, START:** scriptul pune deja vârtejul de scântei în prima imagine (deși vârtejul începe la 0:08,6); am păstrat așa.
