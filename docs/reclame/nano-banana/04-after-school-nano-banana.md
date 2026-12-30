# 🍌 Reclama 4 („16:00, ora de vârf”, after-school) · documentul complet pentru Nano Banana

Un singur document, cu tot ce trebuie pentru reclama 4: referințele, promptul de început, apoi toate cele **27 de cadre** (START, FINAL și MIȘCARE pentru fiecare), vocea, montajul și verificarea. Tot ce e în blocurile gri se copiază așa cum e. Prompturile sunt în engleză (Nano Banana le urmează mai bine); explicațiile sunt în română.

Sursa: scriptul `docs/reclame/04-after-school.md` și biblia `docs/reclame/00-biblia-regizorului.md`. Am păstrat toate replicile, timpii și regulile lor; aici doar le-am desfăcut în prompturi complete. Durata: **1:36,0 (96 s)**. **Schimbare față de script (decizia lui Flavian):** fără sigla sKOOLvers; cadrul final are doar sigla sKOOLplay și „Fără reclame, fără străini”.

**Cuprins:** 0. Cum lucrezi · 1. Ce încarci înainte (referințe) · 2. Promptul de început · 3. Cadrele 01–27 · 4. Vocea și sunetul · 5. Montajul și cadrul final · 6. Lista de verificare finală · De verificat de Flavian

---

## 0. Cum lucrezi (pe scurt)

1. **Nano Banana face imagini, nu video.** Pentru fiecare cadru faci trei pași:
   - **START**: lipești promptul START și atașezi referințele scrise la cadru. Primești primul cadru al scenei.
   - **FINAL**: lipești promptul FINAL și atașezi **imaginea START de la pasul anterior** (prima) plus referințele. Așa ultimul cadru rămâne identic cu primul, schimbându-se doar ce scrie în prompt.
   - **MIȘCARE**: deschizi un model imagine→video (de exemplu **Veo** sau **Kling**), încarci START ca prim cadru și FINAL ca ultim cadru și lipești blocul MIȘCARE. Dacă modelul nu primește și ultimul cadru, îi dai doar START + blocul MIȘCARE și verifici că se termină cum trebuie.
2. **Durata clipurilor.** Modelele video fac de obicei clipuri de lungimi fixe (4, 5, 6 sau 8 s). Alegi lungimea imediat mai mare decât cadrul, iar la montaj tai exact durata cadrului, de la început. Sunetul generat de modelul video (Veo poate face sunet) **se oprește**: nu-l folosim.
3. **Vocile se înregistrează separat**, în ElevenLabs: naratorul și Kooli (vocea lui Kooli din aplicație). Apoi faci **lip-sync DOAR pe Kooli**, în cadrele 05, 06, 11, 12 și 25 (de exemplu cu funcția de lip-sync din Kling sau cu alt instrument de lip-sync), cu fața lui Kooli selectată. Dacă instrumentul caută singur o față, maschează fețele oamenilor: oamenii nu vorbesc niciodată.
4. **Textele, siglele și ecranele aplicației se pun la montaj**, niciodată nu le generează Nano Banana. În cadru, ecranele (tabletă, telefon, laptop, televizor) sunt verzi; peste ele pui capturile reale C01–C14.
5. **Ordinea de lucru:** (a) încarci referințele și faci foile de personaje și decorurile (secțiunea 1), o singură dată; (b) deschizi **o conversație nouă doar pentru reclama 4** și lipești promptul de început (secțiunea 2); (c) faci cadrele în ordine, 01 → 27, START apoi FINAL; (d) faci video pentru fiecare; (e) voce, lip-sync, montaj. **Nu amesteca reclamele** în aceeași conversație: personajele s-ar încurca.
6. Dacă o imagine iese greșit (insigna pe partea greșită, cineva cu gura deschisă, o literă pe ecran), nu merge mai departe: cere din nou cu același prompt sau scrie scurt ce să corecteze („keep everything, only close Radu's mouth”).

---

## 1. Ce încarci înainte (referințe)

### 1.1 Fișierele care există deja

| Fișier | Ce e | Când îl atașezi |
|---|---|---|
| `docs/reclame/referinte/kooli.png` | Kooli, referința oficială (512×512, fundal transparent) | **la FIECARE cerere în care apare Kooli**: cadrele 05, 06, 11, 12, 25, 26, 27 și foaia lui Kooli |
| `docs/reclame/referinte/sigla-skoolplay.png` | sigla sKOOLplay (Kooli desenat 2D în triunghiul galben + scrisul „sKOOLplay”) | **NU la Nano Banana**; doar la montaj, în cadrele 26–27 |
| `docs/reclame/referinte/semn-skoolplay.png` | semnul sKOOLplay fără scris | **NU la Nano Banana** (nu e folosit în această reclamă) |
| `docs/reclame/referinte/cifo.png`, `labo.png`, `poni.png` | alte mascote | **NU** le atașa în reclama 4 (nu apar) |

De ce nu atașăm siglele: Kooli din siglă e desenat 2D, fără insignă și fără scrisul „Kooli”, cu talpa albă la teniși. Dacă Nano Banana îl vede, poate amesteca cele două variante.

**Cum arată Kooli în `kooli.png` (verifică pe fiecare imagine):** corp rotund de flacără albastru regal, lucios ca o jucărie de cauciuc moale; trei vârfuri de flacără curbate care urcă spre **stânga-sus**, cu un contur subțire albastru-deschis care strălucește; ochelari rotunzi, groși, galben-auriu, cu brațele prinse în lateralul capului (nu are urechi); ochi mari albaștri cu pupile negre și puncte de lumină; sprâncene mici albastru închis; gura deschisă într-un zâmbet larg, cu limba roz (și dinții de sus albi, mici, nu ascuțiți); pe burtă „Kooli” scris de mână cu galben, cu o linie sub nume; **insigna aurie în formă de scut pe pieptul lui stâng, adică în dreapta noastră**, deasupra literelor „li”; mănuși albastre cu patru degete și manșete galbene; teniși albaștri cu talpă și șireturi galbene. În referință are mâna dreaptă în șold (în stânga noastră) și arată cu arătătorul stâng spre dreapta noastră.

### 1.2 Foile de personaje (le faci o singură dată, le salvezi, le atașezi apoi la fiecare cadru)

Faci foile într-o conversație separată de „pregătire” sau la începutul conversației reclamei 4, înainte de promptul de început. Salvezi fiecare imagine cu numele din tabel. Dacă o față nu îți place, o refaci până îți place: de foaie depind toate cadrele.

| Salvezi ca | Cine | Unde apare (cadrele) |
|---|---|---|
| `foaie-kooli.png` (opțional, dar recomandat) | Kooli din toate părțile, făcut din `kooli.png` | 05, 06, 11, 12 (când e întors) |
| `foaie-radu.png` | RADU, coordonatorul after-school-ului (32 de ani) | 02, 03, 05, 07, 08, 09, 10, 11, 13, 14, 15, 16, 17, 18, 19, 22, 23, 25 |
| `foaie-ana.png` | ANA, mama lui Andrei (34 de ani) | 04, 14, 15, 17, 20, 21, 24 |
| `foaie-andrei.png` | ANDREI (8 ani, clasa a II-a) | 02, 03, 07, 08, 09, 10, 11, 13, 14, 15, 17, 20, 21, 24, 25 |
| `foaie-sofia.png` | SOFIA (6 ani, clasa pregătitoare, cea mai mică) | 02, 03, 07, 09, 10, 11, 12, 13, 14, 17, 18, 19, 25 |
| `foaie-tudor.png` | TUDOR (10 ani, clasa a IV-a, cel mai înalt) | 02, 07, 09, 10, 11, 12, 13, 25 |
| `foaie-eva.png` | EVA (7 ani, clasa I) | 02, 06, 07, 09, 10, 11, 12, 13, 25 |
| `foaie-luca.png` | LUCA (9 ani, clasa a III-a) | 02, 06, 07, 09, 10, 11, 12, 13, 25 |
| `foaie-daria.png` | DARIA (9 ani, clasa a III-a) | 02, 06, 07, 08, 09, 10, 11, 13, 25 |
| `foaie-matei.png` | MATEI (7 ani, clasa I) | 02, 06, 07, 08, 09, 10, 11, 13, 14, 17, 18, 19, 25 |
| `foaie-ilinca.png` | ILINCA (10 ani, clasa a IV-a) | 07, 09, 10, 11, 13, 25 |
| `foaie-vlad.png` | VLAD (8 ani, clasa a II-a) | 07, 09, 10, 11, 13, 25 |
| `foaie-clara.png` | CLARA (6 ani, clasa pregătitoare) | 02, 07, 09, 10, 11, 13, 14, 17, 18, 19, 25 |
| `foaie-david.png` | DAVID (10 ani, clasa a IV-a) | 07, 09, 10, 11, 13, 25 |
| `foaie-rares.png` | RAREȘ (8 ani, clasa a II-a) | 07, 09, 10, 11, 13, 25 |
| `copii-toti-12.png` | toți cei 12 copii, unul lângă altul | toate cadrele de grup |
| `expresii-radu.png` | expresiile lui/ei, toate cu gura închisă | prim-planurile |
| `expresii-ana.png` | expresiile lui/ei, toate cu gura închisă | prim-planurile |
| `expresii-andrei.png` | expresiile lui/ei, toate cu gura închisă | prim-planurile |
| `expresii-sofia.png` | expresiile lui/ei, toate cu gura închisă | prim-planurile |
| `expresii-tudor.png` | expresiile lui/ei, toate cu gura închisă | prim-planurile |

**Câte imagini atașezi deodată:** numărul maxim diferă după aplicație și versiune. Dacă nu te lasă să atașezi tot ce scrie la un cadru, păstrează ordinea din listă (prima e cea mai importantă: la FINAL, imaginea START; apoi `kooli.png`; apoi decorul; apoi oamenii din prim-plan).

Notă: unele detalii nu erau în script (culoarea ochilor, înălțimea, pantalonii, pantofii, geanta Anei, culorile ghiozdanelor lui Matei și Clara). Le-am fixat ca să fie aceleași în toate cadrele; dacă vrei altele, schimbă-le în foaia personajului înainte să o generezi, și la fel în toate prompturile (sunt identice peste tot).

#### Foaia lui Kooli (atașează `kooli.png`)

```text
Character reference sheet (turnaround) of the attached mascot, for a 3D animated family feature film. Generate ONE image, 16:9 landscape. Use the attached kooli.png as the exact model: copy the design, colours, proportions and details exactly; do not redesign anything.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).

LAYOUT: the same Kooli five times side by side, same scale, full body: 1) front view, 2) three-quarter view turned to his left, 3) side profile, 4) back view (flame tips and the back of the glasses' temples; no lettering on the back), 5) three-quarter view turned to his right. In the front and three-quarter views the gold shield badge is on HIS OWN LEFT chest (viewer's right in the front view) above the yellow "Kooli" lettering. Mouth closed in a smile in every view.

BACKGROUND: plain light-grey (#E6E6E6), soft even studio light, soft contact shadow only. No text other than the "Kooli" lettering on his belly; no labels, no numbers, no logos.

NEGATIVE: Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, red or orange flame, real fire, smoke, clothes, hair, ears, nose, different proportions between views, labels.

Reply only with the image.
```

#### Foaia: RADU, coordonatorul after-school-ului (32 de ani) → salvezi `foaie-radu.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: ANA, mama lui Andrei (34 de ani) → salvezi `foaie-ana.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: the plain caramel-brown shoulder bag on her shoulder.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: ANDREI (8 ani, clasa a II-a) → salvezi `foaie-andrei.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: the plain orange backpack on both shoulders.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: SOFIA (6 ani, clasa pregătitoare, cea mai mică) → salvezi `foaie-sofia.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: the plain light-purple backpack.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: TUDOR (10 ani, clasa a IV-a, cel mai înalt) → salvezi `foaie-tudor.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: the plain green backpack.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: EVA (7 ani, clasa I) → salvezi `foaie-eva.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: LUCA (9 ani, clasa a III-a) → salvezi `foaie-luca.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: DARIA (9 ani, clasa a III-a) → salvezi `foaie-daria.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: MATEI (7 ani, clasa I) → salvezi `foaie-matei.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: ILINCA (10 ani, clasa a IV-a) → salvezi `foaie-ilinca.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: VLAD (8 ani, clasa a II-a) → salvezi `foaie-vlad.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: CLARA (6 ani, clasa pregătitoare) → salvezi `foaie-clara.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: DAVID (10 ani, clasa a IV-a) → salvezi `foaie-david.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Foaia: RAREȘ (8 ani, clasa a II-a) → salvezi `foaie-rares.png`

```text
Character reference sheet (turnaround) for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER: RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers.

LAYOUT: the same character shown five times side by side in one row, evenly spaced, all at exactly the same scale, full body from head to toe in every view, relaxed neutral standing pose with the arms slightly away from the body: 1) front view, 2) three-quarter view turned to the left, 3) side profile facing left, 4) back view, 5) three-quarter view turned to the right. Props: no props.

FACE: the same face in all five views; mouth CLOSED in every view, with a gentle closed-lip smile; eyes open, friendly. Exactly the same hair, clothes, colours and proportions in all views. The clothes are the ones this character wears in the whole ad and never change.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light from the front, only a soft contact shadow under the feet, eye-level camera, 50 mm lens look, everything sharp.

No text, no labels, no names, no numbers, no arrows, no colour swatches, no logos, no prints on clothes.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, different outfits between views, different faces between views, cropped feet.

Reply only with the image.
```

#### Toți cei 12 copii împreună → salvezi `copii-toti-12.png` (atașează cele 12 foi de copii, dacă se poate)

```text
Group character line-up for a 3D animated family feature film. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

Twelve different children standing side by side in one row, full body, front view, all at the correct relative heights (the tallest about 1.42 m, the smallest about 1.15 m), relaxed, arms down, each with a gentle closed-lip smile, mouths CLOSED. From left to right:
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers.

Each child must be clearly different and easy to recognise by hair and clothes. Plain simple clothes, no prints, no logos, no school uniforms. No backpacks in this line-up.

BACKGROUND AND LIGHT: plain seamless light-grey background (#E6E6E6), even soft studio light, eye-level camera, everything sharp.

No text, no names, no numbers, no labels.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, mascot, adults, identical twins, cropped feet.

Reply only with the image.
```

#### Expresiile: RADU, coordonatorul after-school-ului (32 de ani) → salvezi `expresii-radu.png` (atașează `foaie-radu.png`)

```text
Facial expression sheet for a 3D animated family feature film character. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER (attach and match the character sheet): RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge.

LAYOUT: six head-and-shoulders portraits of the same character in a 3 x 2 grid, front three-quarter view, same lighting and scale: 1) neutral, mouth closed, 2) gentle closed-lip smile, 3) surprised: eyebrows up, eyes wide, mouth CLOSED, 4) a wide happy closed-lip smile with raised cheeks, 5) silent laughter: shoulders slightly raised, eyes squeezed into happy crescents, mouth CLOSED, 6) concentrated: eyebrows slightly knitted, lips pressed gently together.

IMPORTANT: in every portrait the lips are closed or the grin is frozen; this character never talks in the ad.

BACKGROUND: plain light-grey (#E6E6E6), soft even studio light. No text, no labels, no numbers, no logos.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, talking expression, open mouth with visible tongue, shouting, crying.

Reply only with the image.
```

#### Expresiile: ANA, mama lui Andrei (34 de ani) → salvezi `expresii-ana.png` (atașează `foaie-ana.png`)

```text
Facial expression sheet for a 3D animated family feature film character. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER (attach and match the character sheet): ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand.

LAYOUT: six head-and-shoulders portraits of the same character in a 3 x 2 grid, front three-quarter view, same lighting and scale: 1) neutral, mouth closed, 2) gentle closed-lip smile, 3) surprised: eyebrows up, eyes wide, mouth CLOSED, 4) a wide happy closed-lip smile with raised cheeks, 5) silent laughter: shoulders slightly raised, eyes squeezed into happy crescents, mouth CLOSED, 6) concentrated: eyebrows slightly knitted, lips pressed gently together.

IMPORTANT: in every portrait the lips are closed or the grin is frozen; this character never talks in the ad.

BACKGROUND: plain light-grey (#E6E6E6), soft even studio light. No text, no labels, no numbers, no logos.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, talking expression, open mouth with visible tongue, shouting, crying.

Reply only with the image.
```

#### Expresiile: ANDREI (8 ani, clasa a II-a) → salvezi `expresii-andrei.png` (atașează `foaie-andrei.png`)

```text
Facial expression sheet for a 3D animated family feature film character. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER (attach and match the character sheet): ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo.

LAYOUT: six head-and-shoulders portraits of the same character in a 3 x 2 grid, front three-quarter view, same lighting and scale: 1) neutral, mouth closed, 2) gentle closed-lip smile, 3) surprised: eyebrows up, eyes wide, mouth CLOSED, 4) a wide STILL grin showing teeth (frozen, not talking), showing the gap of the one missing upper front tooth, 5) silent laughter: shoulders slightly raised, eyes squeezed into happy crescents, mouth CLOSED, 6) concentrated: eyebrows slightly knitted, lips pressed gently together.

IMPORTANT: in every portrait the lips are closed or the grin is frozen; this character never talks in the ad.

BACKGROUND: plain light-grey (#E6E6E6), soft even studio light. No text, no labels, no numbers, no logos.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, talking expression, open mouth with visible tongue, shouting, crying.

Reply only with the image.
```

#### Expresiile: SOFIA (6 ani, clasa pregătitoare, cea mai mică) → salvezi `expresii-sofia.png` (atașează `foaie-sofia.png`)

```text
Facial expression sheet for a 3D animated family feature film character. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER (attach and match the character sheet): SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo.

LAYOUT: six head-and-shoulders portraits of the same character in a 3 x 2 grid, front three-quarter view, same lighting and scale: 1) neutral, mouth closed, 2) gentle closed-lip smile, 3) surprised: eyebrows up, eyes wide, mouth CLOSED, 4) a wide STILL grin showing teeth (frozen, not talking), 5) silent laughter: shoulders slightly raised, eyes squeezed into happy crescents, mouth CLOSED, 6) concentrated: eyebrows slightly knitted, lips pressed gently together.

IMPORTANT: in every portrait the lips are closed or the grin is frozen; this character never talks in the ad.

BACKGROUND: plain light-grey (#E6E6E6), soft even studio light. No text, no labels, no numbers, no logos.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, talking expression, open mouth with visible tongue, shouting, crying.

Reply only with the image.
```

#### Expresiile: TUDOR (10 ani, clasa a IV-a, cel mai înalt) → salvezi `expresii-tudor.png` (atașează `foaie-tudor.png`)

```text
Facial expression sheet for a 3D animated family feature film character. Generate ONE image, 16:9 landscape.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

CHARACTER (attach and match the character sheet): TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo.

LAYOUT: six head-and-shoulders portraits of the same character in a 3 x 2 grid, front three-quarter view, same lighting and scale: 1) neutral, mouth closed, 2) gentle closed-lip smile, 3) surprised: eyebrows up, eyes wide, mouth CLOSED, 4) a wide STILL grin showing teeth (frozen, not talking), 5) silent laughter: shoulders slightly raised, eyes squeezed into happy crescents, mouth CLOSED, 6) concentrated: eyebrows slightly knitted, lips pressed gently together.

IMPORTANT: in every portrait the lips are closed or the grin is frozen; this character never talks in the ad.

BACKGROUND: plain light-grey (#E6E6E6), soft even studio light. No text, no labels, no numbers, no logos.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, talking expression, open mouth with visible tongue, shouting, crying.

Reply only with the image.
```

### 1.3 Decorurile goale (câte o imagine pe decor, ca sala să fie aceeași în toate cadrele)

Le faci după foi, tot o singură dată. Decorul 04 se face din decorul 01 (îl atașezi). La fiecare cadru scrie ce decor atașezi.

| Salvezi ca | Ce e | Folosit la |
|---|---|---|
| `decor-01-sala-usa-1600.png` | Sala after-school-ului, spre ușă, la 16:00 | cadrele 01, 02, 03, 05, 25 |
| `decor-02-sala-mese-1600.png` | Sala, zona cu cele trei mese rotunde, la 16:00 | cadrele 06, 07, 08, 18 |
| `decor-03-sala-covor-tv-1600.png` | Sala, colțul de joacă: covorul, televizorul, dulăpiorul, la 16:00 | cadrele 09, 10, 11, 12, 13 |
| `decor-04-sala-usa-1730.png` | Sala spre ușă, la 17:30 (lumină aurie) | cadrele 14, 15, 16, 17 |
| `decor-05-biroul-anei.png` | Biroul Anei, la serviciu | cadrul 04 |
| `decor-06-biroul-after-school.png` | Biroul after-school-ului, la amurg | cadrele 22, 23 |
| `decor-07-acasa-canapea-seara.png` | Acasă: sufrageria, canapeaua, seara | cadrele 20, 24 |
| `decor-08-acasa-masa-seara.png` | Acasă: masa de lemn din colțul sufrageriei, seara | cadrul 21 |
| `decor-09-fundal-final.png` | Fundalul cadrului final | cadrele 26, 27 |

#### Decor: Sala after-school-ului, spre ușă, la 16:00 → salvezi `decor-01-sala-usa-1600.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Empty establishing plate of a set. Wide view from inside the room toward the entrance door, camera at 1.2 m, 24 mm lens. SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. In this view: the light-wood entrance door centred on the back wall (closed), the round clock with only tick marks above it (hour hand on 4, minute hand on 12), the wooden coat rack with 12 EMPTY hooks to the right of the door, the sage-green doormat, the small light-wood entrance table on the right with the tablet on a plain white stand (screen plain bright green), the pencil jar and the small plant; the edge of a big window on the far left; honey parquet floor.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

#### Decor: Sala, zona cu cele trei mese rotunde, la 16:00 → salvezi `decor-02-sala-mese-1600.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Empty establishing plate of a set. Slightly high side view (camera 1.2 m, 10 degrees down, 28 mm lens) across the three round light-wood tables in a row, each with four small chairs, notebooks with abstract lines only, pencil cases and pencils on them. SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The windows with autumn trees on the left, the low bookshelf with picture books against the back wall, the coat rack (now hung with colourful plain backpacks) in the far background.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

#### Decor: Sala, colțul de joacă: covorul, televizorul, dulăpiorul, la 16:00 → salvezi `decor-03-sala-covor-tv-1600.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Empty establishing plate of a set. View from behind the round mustard-and-teal rug toward the wall with the large flat TV (thin black frame, no brand, screen plain bright green for compositing) above the low white cabinet (60 cm high, nothing on top), camera at 1.4 m, 24 mm lens. SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The windows with autumn trees on the left wall.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

#### Decor: Sala spre ușă, la 17:30 (lumină aurie) → salvezi `decor-04-sala-usa-1730.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Attach decor-01-sala-usa-1600.png and keep the room, camera position and every object identical; change only the time of day and the coat rack. Empty establishing plate, wide view from inside the room toward the entrance door, 28 mm lens, camera at 1.5 m. SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Now it is 17:30: the clock shows the minute hand on 6 and the hour hand between 5 and 6; the coat rack has only four plain backpacks (orange, light purple, blue, coral); a round table on the left with colourful drawing sheets (shapes, no writing).

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

#### Decor: Biroul Anei, la serviciu → salvezi `decor-05-biroul-anei.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Empty establishing plate of a set: Ana's workplace, a bright modern office corner: a clean white desk, a CLOSED unbranded laptop, coloured folders (yellow, blue, green, no labels), a sage-green mug, a small potted plant, a white desk lamp on the right, an office chair, a sheet of paper with abstract pen lines, a plain smartphone face up (screen plain bright green); behind on the left a window with apartment blocks and a soft afternoon sky. Camera at 1.15 m, 50 mm lens, three-quarter view.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: city office in the afternoon. Key: daylight 5000 K through a window on frame left, soft; fill: warm desk lamp 3200 K on the right side, lighting the right side of her face gently; ratio about 1:2.5; background window slightly brighter but not blown out; no harsh shadows.

COLOUR GRADE: neutral-warm, clean whites, soft sage accents, gentle contrast.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

#### Decor: Biroul after-school-ului, la amurg → salvezi `decor-06-biroul-after-school.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Empty establishing plate of a set: the small tidy office of the after-school centre at dusk: a clean white desk, an office chair, an open unbranded laptop with a plain bright green screen, three coloured folders (yellow, blue, green, no labels), a yellow mug, a small plant, a warm desk lamp on the right, a window on the left with blue dusk sky, cream walls. Camera at 1.2 m, 35 mm lens, three-quarter view from the right of the laptop.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: early evening, dusk. Key: warm desk lamp 3200 K from frame right; cool rim: blue dusk daylight 7000 K through the window on frame left, outlining the shoulder; low warm ambient; cosy contrast, shadows soft, never black.

COLOUR GRADE: warm lamp tones against a cool blue dusk window, gentle teal-and-amber contrast, clean.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

#### Decor: Acasă: sufrageria, canapeaua, seara → salvezi `decor-07-acasa-canapea-seara.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Empty establishing plate of a set: a warm Romanian family living room in the evening: a light-grey sofa with yellow cushions, a round soft rug, a floor lamp on the left, a small table lamp on the right, green plants, a window behind with deep blue evening sky, a low coffee table with a picture book of animal drawings (no letters); a plain orange backpack on the floor beside the sofa. Camera at 1.0 m, 35 mm lens, frontal, slightly from the right.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: evening at home, 3200 K. Key: warm floor lamp from frame left; fill: a small warm table lamp on frame right; the window behind shows deep blue evening sky (about 8000 K, dim); soft, cosy, low contrast, gentle shadows.

COLOUR GRADE: cosy amber evening grade, soft contrast, deep blue window as the only cool tone.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

#### Decor: Acasă: masa de lemn din colțul sufrageriei, seara → salvezi `decor-08-acasa-masa-seara.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Empty establishing plate of a set: the corner of the same warm living room in the evening: a wooden dining table with four wooden chairs under a warm pendant lamp; on the table a pile of colourful buttons (yellow, blue, warm red, green), three small white bowls and a mug of tea; a window with deep blue evening sky and a plant behind. Camera at 1.2 m, 40 mm lens, side-on, 15 degrees down.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: evening at home, 3200 K. Key: a warm pendant lamp right above the dining table (top light, soft); fill: dim warm spill from the living room behind; the window in the background is deep evening blue; cosy pool of light on the table.

COLOUR GRADE: cosy amber evening grade, warm pool of light on the table, deep blue window in the background.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

#### Decor: Fundalul cadrului final → salvezi `decor-09-fundal-final.png`

```text
Generate ONE image, 16:9 landscape, 1920x1080. Empty background plate: a plain, seamless warm cream background (#FFF6E5) with a very soft blue (#7FD3FF) and yellow (#FFC21A) glow blooming gently on the left third, where a character will stand; no floor line, no objects, nothing on the right half. 50 mm lens look, frontal.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

LIGHTING: soft studio light, warm cream 4500 K: a large soft key from front-left, gentle fill from front-right, a soft light-blue (#7FD3FF) rim along Kooli's flame edges; no hard shadows, only a soft contact shadow under his feet.

COLOUR GRADE: clean warm cream, soft, high-key, Kooli's blue and yellow saturated.

NO PEOPLE and NO Kooli in this plate: the set is completely empty. MOUTH RULE: not applicable, nobody is in the frame.

No text, letters, numbers or logos anywhere; screens plain bright green; no posters with writing.

NEGATIVE: humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, people, characters, Kooli, mascot.

Reply only with the image.
```

### 1.4 Ce aduci tu (nu sunt în proiect și nu le face Nano Banana)

- **Capturile reale din aplicație, C01–C14**, făcute în contul demo **„Ghiozdanul vesel”** (bara demo: „🎒 Deschide portalul after-school-ului”), **Grupa CP–II**, pe **serverul de test** (after-school-ul e oprit pe live până îl pornești). Tabletă landscape 1920×1200, telefon portrait 1080×2340, ecranul mare 1920×1080. Ele merg **la montaj**, peste ecranele verzi, în perspectivă:

| Captura | Ce se vede | Cadrul / unde o pui |
|---|---|---|
| C01 | fila „🚪 Sosire și plecare”, rândul lui Andrei, „✓ A sosit”, apoi ora 16:05 | 03, pe tabletă |
| C02 | pagina familiei: notificarea „🚪 Andrei a ajuns la after-school” · „A sosit la ora 16:05.” | 04, pe telefonul Anei |
| C03 | fila „📚 Temele” la Andrei: + Temă → „Matematică și explorarea mediului” → „gata” → fără ajutor → 💾 Salvează (4 stări) | 08, pe tabletă |
| C04 | fila „🎲 După teme”: 3 echipe, „▶ Pornește jocul (15 minute)” | 09, pe ecranul mare |
| C05 | jocul pornit: 🦊 Vulpițele, 🦉 Bufnițele, 🐻 Ursuleții cu 0 ⭐, rândul Vulpițelor, butoanele claselor | 09, 10 |
| C06 | întrebarea de clasa pregătitoare, răspunsul atins, ⭐ la 🦊 Vulpițele | 10, 11, 12 |
| C07 | „🚪 Pleacă” la Andrei: lista, „🔐 Codul de predare (dacă îl are)” cifră cu cifră, „✓ Codul e al persoanei Ana Popescu (mama).”, „🚪 Notează plecarea”, apoi 17:31 și „🔐 cu codul de predare” | 15, 16, pe tabletă |
| C08 | pagina familiei → „🔐 Codurile de predare”, codul de 4 cifre al Anei (aceleași cifre ca în C07) | 15, pe telefonul Anei |
| C09 | fila „🌙 Raportul de seară” la Andrei: bifele, „✨ Scrie propunerea” (cu AI pornit), rândurile, cele două întrebări, „Seara, 10 minute acasă”, „📤 Trimite toate rapoartele gata” | 18, 19 |
| C10 | notificarea „🌙 Ziua lui Andrei la after-school”, apoi cardul „🌙 Ziua de azi la after-school” | 20, pe telefon |
| C11 | „💳 Încasările”, luna trecută: „De plată”, „Plătit”, „Rest” (FĂRĂ butonul cu SmartBill/Oblio) | 22, pe laptop |
| C12 | „📚 Opționalele”: Engleză prin joc, Șah, Robotică, Dans, cu prețul pe lună | 22, pe laptop |
| C13 | cardul „📲 Familiile acasă, în aplicația sKOOLplay”, codul GHIOZDANUL30, familii, credite (doar cifre) | 23, pe laptop |
| C14 | aplicația pentru familii, zona părintelui: cardul lui Andrei cu „🎒 After-school” și ultimul raport cu „🏡 Seara, 10 minute acasă” | 24, pe tableta Anei |

  Pregătirea datelor, ca în scriptul sursă (§5): Andrei trecut la clasa a II-a; Ana Popescu („mama”) pusă pe lista lui de predare; sosirea la 16:05.
- **Vocile** (ElevenLabs): naratorul și Kooli (secțiunea 4).
- **Muzica** (originală sau din bibliotecă fără drepturi) și efectele (secțiunea 4).
- **Fontul aplicației** pentru textele T01–T14.
- **Sigla sKOOLvers NU** se folosește în această reclamă (decizia lui Flavian). Doar sigla sKOOLplay, care e deja în `docs/reclame/referinte/`.

---

## 2. Promptul de început (lipește o dată, la începutul conversației)

Deschizi o conversație nouă în Nano Banana doar pentru reclama 4. Atașezi `kooli.png` și foile de personaje (câte te lasă), lipești blocul de mai jos și aștepți „OK”. Apoi treci la cadrul 01.

```text
SESSION BRIEF. You are the image department of a short 3D animated commercial (96 seconds, 27 shots) for sKOOLplay, a Romanian educational app, aimed at owners of after-school centres. In this conversation I will send you, one at a time, prompts for still frames: a START frame and a FINAL frame for each shot, plus character sheets and empty set plates. Each prompt is complete on its own, but everything in this brief applies to every image of the conversation. Keep perfect continuity between images: same characters, same faces, same clothes, same sets, same props in the same places. When I attach a START image and ask for the FINAL frame, edit that image and change only what I describe; do not redraw from scratch.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

RENDERING: soft global illumination, gentle ambient occlusion, soft shadows that are never black, subsurface scattering on skin, slightly glossy eyes, soft fabric detail (knit, cotton), honey light wood, matte cream walls. Feature-film quality, clean and warm.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

CAMERA LANGUAGE: real-world lenses (24 mm for wide, 35-50 mm for medium shots, 65-85 mm for close-ups and inserts); camera heights and angles as written in each prompt; gentle depth of field; calm, steady moves (dolly, tracking, slow push-ins), never shaky; no dutch angles, no fisheye.

LIGHTING PHILOSOPHY: motivated, warm, soft light from real sources (windows, lamps); a clear key from frame left in the after-school room; shadows lifted; afternoon 16:00 = autumn sun 5000 K plus warm fill 4000 K; 17:30 = golden sun 3500 K; evening at home = 3200 K lamps with a deep blue window; the office at dusk = desk lamp 3200 K plus blue dusk 7000 K. Kooli's signature light: whenever Kooli is near people, a soft blue glow (#7FD3FF) from him rims the nearest faces.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).

THE PEOPLE (stylised 3D animated ordinary Romanian people in the same style as Kooli, warm, not glamorous; slightly larger heads and expressive eyes; they never change clothes in this ad):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge.
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers.

SETS: (1) the after-school room: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations; (2) Ana's office at work; (3) the after-school's small office; (4) Ana's living room at home in the evening (light-grey sofa, yellow cushions, round rug, floor lamp, plants, a wooden dining table with four chairs in the corner); (5) a plain warm cream end-card background.

ABSOLUTE MOUTH RULE: only Kooli ever talks. Only Kooli's mouth ever moves. Every human, adult or child, keeps the lips closed in every image: a closed-lip smile, or a wide frozen grin with teeth when a prompt asks for it, never mid-word, never singing, never shouting, never mouthing, never reading aloud. When the narrator speaks (off screen), nobody in the frame talks and all mouths are closed, Kooli's included.

NEVER SHOW: text, letters, numbers, captions or logos of any kind (the only exception is the word "Kooli" on Kooli's belly); real brands on phones, tablets, laptops, TVs, clothes or toys; real or famous people; app interfaces (every screen is plain bright green for compositing); rankings, leaderboards, podiums, trophies, medals, grades or red pens; money, cards or payment terminals; blood, injury, danger, scary things, crying children; strangers with children; religious symbols or religious holidays; flags; neon; aggressive red; real fire or smoke (Kooli is a friendly cartoon flame that does not burn).

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 version will be cut from the centre (the middle 608 px of the 1920 px width, about the middle third), so faces, hands, screens and Kooli always stay inside that central vertical strip.

Reply only with the image, never with text. For now, reply only with: OK.
```

---

## 3. Cadrele

27 de cadre, în ordine, fără goluri, de la 0:00,0 la 1:36,0. La fiecare: pe scurt, cine vorbește, ce atașezi, apoi cele trei blocuri de copiat și notițele pentru montaj. Kooli apare în cadrele 05, 06, 11, 12, 25, 26, 27 și vorbește doar în 05, 06, 11, 12 și 25.

| Cadru | Timp | Durată | Ce e | Vorbește | Kooli |
|---|---|---|---|---|---|
| 01 | 0:00,0 – 0:03,0 | 3,0 s | Ceasul de la ora patru | NARATOR | — |
| 02 | 0:03,0 – 0:06,5 | 3,5 s | Valul de ghiozdane | NARATOR | — |
| 03 | 0:06,5 – 0:10,0 | 3,5 s | O atingere: a sosit | NARATOR | — |
| 04 | 0:10,0 – 0:14,0 | 4,0 s | Mama află pe loc | NARATOR | — |
| 05 | 0:14,0 – 0:17,4 | 3,4 s | Kooli iese din tableta de la intrare | KOOLI | da |
| 06 | 0:17,4 – 0:20,6 | 3,2 s | Vă arăt o după-amiază fără haos! | KOOLI | da |
| 07 | 0:20,6 – 0:24,4 | 3,8 s | Mesele rotunde | NARATOR | — |
| 08 | 0:24,4 – 0:28,6 | 4,2 s | Gata, fără ajutor | NARATOR | — |
| 09 | 0:28,6 – 0:32,4 | 3,8 s | Echipele în fața ecranului mare | NARATOR | — |
| 10 | 0:32,4 – 0:36,4 | 4,0 s | Cel mic și cel mare, în aceeași echipă | NARATOR | — |
| 11 | 0:36,4 – 0:39,4 | 3,0 s | Kooli iese din ecranul mare | KOOLI | da |
| 12 | 0:39,4 – 0:42,0 | 2,6 s | Steluța e a echipei! | KOOLI | da |
| 13 | 0:42,0 – 0:46,6 | 4,6 s | Ghicește ce sunt (fără ecran) | NARATOR | — |
| 14 | 0:46,6 – 0:49,6 | 3,0 s | 17:30, intră Ana | NARATOR | — |
| 15 | 0:49,6 – 0:53,4 | 3,8 s | Codul de predare | NARATOR | — |
| 16 | 0:53,4 – 0:56,4 | 3,0 s | Bifa verde | NARATOR | — |
| 17 | 0:56,4 – 0:59,8 | 3,4 s | Andrei aleargă la mama | NARATOR | — |
| 18 | 0:59,8 – 1:03,0 | 3,2 s | Raportul de seară: propunerea | NARATOR | — |
| 19 | 1:03,0 – 1:06,0 | 3,0 s | O citește și o trimite | NARATOR | — |
| 20 | 1:06,0 – 1:09,6 | 3,6 s | Acasă: ziua lui Andrei | NARATOR | — |
| 21 | 1:09,6 – 1:13,2 | 3,6 s | Zece minute împreună | NARATOR | — |
| 22 | 1:13,2 – 1:17,8 | 4,6 s | La birou: încasările și opționalele | NARATOR | — |
| 23 | 1:17,8 – 1:21,0 | 3,2 s | Codul pentru familiile de acasă | NARATOR | — |
| 24 | 1:21,0 – 1:24,6 | 3,6 s | Și acasă, în aplicația sKOOLplay | NARATOR | — |
| 25 | 1:24,6 – 1:28,6 | 4,0 s | Teme făcute, copii veseli, părinți liniștiți! | KOOLI | da |
| 26 | 1:28,6 – 1:32,0 | 3,4 s | Cadrul final: sigla | NARATOR | da |
| 27 | 1:32,0 – 1:36,0 | 4,0 s | Fără reclame, fără străini | NARATOR | da |

---

### CADRUL 01 · 0:00,0 – 0:03,0 (3,0 s) · „Ceasul de la ora patru”

**Pe scurt:** Prim-plan pe ceasul fără cifre care arată ora 4; camera coboară pe ușa care începe să se deschidă. Încă niciun om.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Niciun om în cadru.

**Replica:** NARATOR: „Ora patru. Ora de vârf la orice after-school.” (R01, 0:00,6 – 0:04,1; continuă în cadrul 02)

**În cadru:** niciun om; Kooli NU apare.

**Atașează la START:** `decor-01-sala-usa-1600.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `decor-01-sala-usa-1600.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 01 of 27, START frame (first frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. In this frame we see only the wall above the entrance door: warm cream wall, the round wall clock centred in the upper part of the frame, the top edge of the light-wood door frame at the bottom of the frame, the top of the empty wooden coat rack (12 empty hooks, no backpacks yet) just to the right of the door, one diagonal stripe of autumn sunlight crossing the wall from the left. THE CLOCK: round, about 35 cm wide, thin light-wood rim, off-white face, only 12 dark tick marks and NO numbers, a dark hour hand pointing exactly at 4, a dark minute hand pointing exactly at 12, a thin yellow (#FFC21A) second hand.

PEOPLE: none. No people anywhere in the frame.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: close-up on the clock, 50 mm lens, camera at 1.9 m height (level with the clock), straight-on, no tilt yet; this is the start position of a 25-degree tilt down; focus on the clock face, the wall falls off slightly soft at the edges, f/2.8 look.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the clock is centred, inside the central vertical 9:16 strip (the middle third of the frame width); empty wall on both sides. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: calm anticipation, a quiet room one second before the rush.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, numbers on the clock, digital clock, people, backpacks on the hooks.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 01 of 27, FINAL frame (last frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: the camera has tilted down 25 degrees from the clock to the door, and the door is now opening inward about 15 degrees with a warm strip of light on the floor; still no people.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The camera has tilted down: now we see the light-wood entrance door centred, opening inward about 15 degrees (a thin gap on its right side), the door handle pushed down, a warm strip of daylight spilling across the honey parquet floor through the gap, the sage-green doormat in front of it, the wooden coat rack with 12 EMPTY hooks to the right of the door casting thin hook shadows on the wall, the edge of the small entrance table with the tablet on its white stand at the right edge of the frame, and the round clock (only tick marks, hour hand on 4, minute hand on 12) cut off at the very top edge of the frame.

PEOPLE: none yet; nobody is visible in the door gap.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same position, 50 mm, 1.9 m high, now tilted down 25 degrees toward the door; focus on the door and the handle; gentle depth of field.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the door is centred inside the central vertical 9:16 strip (middle third of the width); the clock edge at the top of that strip; the coat rack just right of centre. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: calm anticipation, a quiet room one second before the rush.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, numbers on the clock, digital clock, people, backpacks on the hooks.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 01 of 27, 3.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.0 s from its start.
CAMERA: Static for the first second, then a smooth, steady tilt down of 25 degrees from the clock to the door between 1.0 s and 3.0 s; no shake, no zoom.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the yellow second hand ticks one step
- 0.6 s: the second hand ticks one more step (1 tick per second)
- 1.0 s: the camera starts tilting down past the empty coat-rack hooks
- 2.0 s: the closed door comes into view; a stripe of autumn sun lies on the floor from the left
- 2.6 s: the door handle goes down and the door starts opening inward, a warmer strip of light widens on the floor
- 3.0 s: end on the door open about 15 degrees
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: No people appear at any time.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R01 „Ora patru. Ora de vârf la orice after-school.” de la 0:00,6 la 0:04,1 (trece peste tăietura spre cadrul 02).
- 🎵 Muzică și efecte: 0:00,0 „tic-tac” de ceas pe tempo (96 BPM), devine bătaia muzicii; 0:01,0 intră ukulele; 0:02,6 „clic” de clanță și scârțâit moale de ușă.
- ✂️ Pe ecran și capturi: Textul T01 „16:00 · ora de vârf” de la 0:00,5 la 0:03,0, sus pe centru (în zona 9:16). Tăietură simplă pe acțiune (ușa) spre cadrul 02.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] ceasul NU are cifre; limba mică pe 4, limba mare pe 12, secundarul galben
- [ ] cuierul are cârligele goale
- [ ] nu apare niciun om și nici Kooli

---

### CADRUL 02 · 0:03,0 – 0:06,5 (3,5 s) · „Valul de ghiozdane”

**Pe scurt:** Ușa se deschide de tot și intră copiii cu ghiozdanele; Radu le face cu mâna de la masa de la intrare.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Toți oamenii au gura ÎNCHISĂ (Radu: zâmbet larg cu buzele lipite; copiii: zâmbete cu buzele lipite; Matei râde fără sunet).

**Replica:** NARATOR: R01 se termină la 0:04,1; R02 „Copiii vin de la școală. La intrare, o singură atingere: a sosit.” începe la 0:04,6 (continuă în cadrul 03).

**În cadru:** ANDREI (8 ani, clasa a II-a), SOFIA (6 ani, clasa pregătitoare, cea mai mică), TUDOR (10 ani, clasa a IV-a, cel mai înalt), RADU, coordonatorul after-school-ului (32 de ani), EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I), CLARA (6 ani, clasa pregătitoare); Kooli NU apare.

**Atașează la START:** `decor-01-sala-usa-1600.png`, `foaie-radu.png`, `foaie-andrei.png`, `foaie-sofia.png`, `foaie-tudor.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `decor-01-sala-usa-1600.png`, `foaie-radu.png`, `foaie-andrei.png`, `copii-toti-12.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 02 of 27, START frame (first frame of a 3.5-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. View from inside the room toward the entrance door: the door in the centre, wide open inward, bright autumn daylight behind it; the round clock (tick marks only, hour hand on 4) above the door; the wooden coat rack with 12 empty hooks to the right of the door; the small light-wood entrance table (80 cm high) on the right side of the frame with the tablet on its white stand turned toward Radu (its screen is plain bright green, seen at a steep angle), a jar of coloured pencils and a small plant; a window edge on the far left; honey parquet floor.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: first through the door, stepping over the threshold in the centre of the frame, his plain orange backpack on both shoulders, both hands on the straps, eyes looking toward Radu on the right, relaxed eyebrows, a happy closed-lip smile.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: just to the left of Andrei and half a step behind, small steps, her right hand on her light-purple backpack strap, big curious eyes looking around the room, puffy ponytail mid-swing, lips closed.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: behind the two of them in the doorway, taller than everyone, calm step, green backpack on his shoulders, a calm closed-lip smile.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: standing behind the entrance table on the right, body turned three-quarters toward the door, right hand resting beside the tablet, left hand down, eyes on the children, eyebrows slightly raised with joy, a wide closed-lip smile.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: wide shot, 24 mm lens, camera inside the room at 1.1 m height (children's eye level), facing the door from 4 m away, straight-on, start position of a slow 30 cm dolly back; deep focus with a slight softness on the far doorway.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the door and Andrei and Sofia entering first sit inside the central vertical 9:16 strip (middle third of the width); Radu at the right, at the edge of that strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: joyful, lively but orderly arrival.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, coats, school uniforms, prints on backpacks, children running wildly, chaos.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 02 of 27, FINAL frame (last frame of a 3.5-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: the other five children (Eva, Luca, Daria, Matei, Clara) have come in and hang their backpacks on the coat rack, Andrei walks toward the entrance table on the right, Radu waves with his left hand, the camera is 30 cm further back.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: same room and angle: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The coat rack to the right of the door now has several colourful plain backpacks hanging on it; the entrance table on the right with the tablet (plain bright green screen, steep angle), pencil jar and plant.

PEOPLE IN FRAME (9, each must look exactly like his or her attached character sheet):
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: now walking toward the entrance table on the right, backpack on, hands on the straps, eyes on Radu, closed-lip smile.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: a step into the room behind Andrei, looking around with big eyes, lips closed.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: just inside the door, his right index finger touching the bridge of his rectangular glasses, calm closed-lip smile.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: hanging her backpack on a hook of the coat rack, lips closed, smiling.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: lifting his backpack onto a hook, lips closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: lifting her backpack onto a hook next to Luca, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: between the door and the rack, laughing silently: shoulders lifted, eyes squeezed into happy crescents, mouth CLOSED.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: just entering through the door, slipping one strap of her coral backpack off her shoulder, lips closed.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: behind the entrance table, his left hand raised in a friendly open-palm wave, wide closed-lip smile.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 24 mm wide shot, camera now 30 cm further back from the door, same height and angle.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Andrei walking toward the right edge of the central 9:16 strip; the coat rack and Radu at its right edge; children spread across the frame. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: joyful, lively but orderly arrival.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, coats, school uniforms, prints on backpacks, children running wildly, chaos.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 02 of 27, 3.5 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.5 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.5 s from its start.
CAMERA: Slow, smooth dolly back of 30 cm over the whole shot (the children 'come toward us'), 1.1 m high.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the door swings fully open; Andrei steps over the threshold, hands on his straps
- 0.4 s: Sofia enters on his left with her hand on her strap; tall Tudor appears behind them
- 1.0 s: Eva, Luca, Daria, Matei and Clara come in one after another, some slipping a backpack off one shoulder
- 1.2 s: Tudor pushes his glasses up with his right index finger
- 1.6 s: Radu raises his left hand and waves twice with an open palm, wide closed-lip smile
- 2.2 s: Luca and Daria lift their backpacks onto hooks; Matei laughs silently, shoulders up, mouth closed
- 2.6 s: Radu lowers his hand
- 2.8 s: Andrei turns toward the entrance table on the right
- 3.5 s: end on Andrei walking toward Radu
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: No one says hello with words; greetings are only waves and smiles.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: R01 se termină la 0:04,1; NARATOR R02 începe la 0:04,6 și continuă în cadrul 03 (până la 0:09,8).
- 🎵 Muzică și efecte: 0:03,0 pași mici pe parchet, foșnet de ghiozdane, fermoare; 0:05,2 „tanc” moale de cârlige; râsete de copii foarte discrete, fără cuvinte (−20 dB).
- ✂️ Pe ecran și capturi: Fără text. Tableta (unghi mic) rămâne verde, fără captură. Tăietură pe mișcarea lui Andrei spre cadrul 03.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (ANDREI, SOFIA, TUDOR, RADU, EVA, LUCA, DARIA, MATEI, CLARA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Radu: tricou polo verde fără logo, ca în foaia lui
- [ ] 8 copii la final (Andrei, Sofia, Tudor, Eva, Luca, Daria, Matei, Clara); Ilinca, Vlad, David și Rareș nu apar încă
- [ ] ochelarii lui Tudor sunt dreptunghiulari, verde închis
- [ ] nimeni nu deschide gura (nici la salut)

---

### CADRUL 03 · 0:06,5 – 0:10,0 (3,5 s) · „O atingere: a sosit”

**Pe scurt:** Andrei bate palma cu Radu; Radu atinge o dată tableta: Andrei e notat „a sosit”.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu: ÎNCHISĂ, zâmbet larg cu buzele lipite. Andrei: ÎNCHISĂ, apoi de la 0:08,4 zâmbet larg cu dinții, NEMIȘCAT. Sofia (fundal): ÎNCHISĂ.

**Replica:** NARATOR: R02 continuă („…La intrare, o singură atingere: a sosit.”), se termină la 0:09,8.

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani), ANDREI (8 ani, clasa a II-a), SOFIA (6 ani, clasa pregătitoare, cea mai mică); Kooli NU apare.

**Atașează la START:** `decor-01-sala-usa-1600.png`, `foaie-radu.png`, `foaie-andrei.png`, `foaie-sofia.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`, `foaie-andrei.png`, `expresii-andrei.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 03 of 27, START frame (first frame of a 3.5-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Close to the entrance table: the small light-wood entrance table fills the lower right of the frame with the tablet on a plain white stand (no brand), its screen plain bright green for compositing, angled 20 degrees toward the camera, no reflections; a jar of coloured pencils and a small potted plant beside it; in the soft background the coat rack hung with colourful plain backpacks and the cream wall.

PEOPLE IN FRAME (3, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: seen over his right shoulder in three-quarter profile, standing behind the entrance table, leaning slightly toward the tablet, raising his LEFT palm for a high five, eyes on Andrei, relaxed eyebrows, a wide closed-lip smile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: coming in from the left toward the table, his orange backpack on, raising his RIGHT palm toward Radu's for a high five, eyes shining at Radu, eyebrows raised with joy, mouth closed in a smile.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: far in the soft blurred background, walking from left to right toward the round tables, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: medium shot over Radu's right shoulder, 35 mm lens, camera at 1.2 m height, slight angle down to the tablet; focus on the tablet screen and the two palms; background soft, f/2.8 look; start position of a short 5-degree pan to the left.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the tablet screen and Radu's hand in the central vertical 9:16 strip, Andrei's face just above them in the same strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: warm, quick, friendly routine.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, reflections on the screen, Radu talking, Andrei talking.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 03 of 27, FINAL frame (last frame of a 3.5-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: the high five is over: Radu's right index finger has just tapped the green screen and he nods; Andrei walks out of frame to the left with a still wide grin showing his missing front tooth; slight pan left.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Close to the entrance table: the small light-wood entrance table fills the lower right of the frame with the tablet on a plain white stand (no brand), its screen plain bright green for compositing, angled 20 degrees toward the camera, no reflections; a jar of coloured pencils and a small potted plant beside it; in the soft background the coat rack hung with colourful plain backpacks and the cream wall.

PEOPLE IN FRAME (3, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: his right index finger just lifting off the green tablet screen, nodding briefly toward Andrei, a wide closed-lip smile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: walking out of frame on the left toward the round tables, half his body still visible, head turned back toward Radu with a wide still grin showing teeth and the gap of one missing upper front tooth, mouth not moving, his right hand back on his strap.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: out of focus in the background near the round tables, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 35 mm over-the-shoulder framing, panned 5 degrees to the left following Andrei; focus on the tablet and Radu's hand.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: tablet screen and Radu's hand still in the central vertical 9:16 strip; Andrei leaving on the left edge. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: warm, quick, friendly routine.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, reflections on the screen, Radu talking, Andrei talking.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 03 of 27, 3.5 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.5 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.5 s from its start.
CAMERA: Static over-the-shoulder, then a short 5-degree pan left when Andrei leaves (from 2.8 s).
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Andrei walks in from the left toward the table
- 0.7 s: Andrei lifts his right palm; Radu lifts his left palm
- 1.9 s: they high-five with a soft 'pat'; Andrei breaks into a wide grin with teeth, the grin stays still (no talking)
- 2.1 s: Radu lowers his left hand
- 2.4 s: Radu's right index finger taps the green tablet screen once
- 2.6 s: the finger lifts
- 2.8 s: Andrei walks off to the left toward the tables; Radu follows him with his eyes and nods once
- 3.5 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Andrei's grin is frozen, not speech; Radu's lips stay sealed.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R02 continuă până la 0:09,8; „a sosit” cade pe atingerea de la 0:08,9.
- 🎵 Muzică și efecte: 0:08,4 „pac” moale de palme; 0:08,9 clic moale de atingere; muzica −12 dB.
- ✂️ Pe ecran și capturi: Pe ecranul verde: captura C01 (fila „🚪 Sosire și plecare”, rândul lui Andrei; la 0:08,9 se apasă „✓ A sosit” și apare ora 16:05), deformată în perspectivă (ecranul e la 20°). Fără alt text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU, ANDREI, SOFIA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] dintele lipsă al lui Andrei se vede DOAR în zâmbetul larg, de la 0:08,4
- [ ] Radu bate palma cu mâna STÂNGĂ și atinge ecranul cu arătătorul DREPT
- [ ] ecranul e verde uniform, fără reflexii

---

### CADRUL 04 · 0:10,0 – 0:14,0 (4,0 s) · „Mama află pe loc”

**Pe scurt:** Ana, la serviciu, primește pe telefon notificarea că Andrei a ajuns; se liniștește și zâmbește.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Ana: ÎNCHISĂ tot cadrul; expiră pe nas, apoi zâmbet cu buzele lipite (NU citește cu voce tare).

**Replica:** NARATOR: „Și mama află pe loc, cu ora exactă.” (R03, 0:10,4 – 0:13,9)

**În cadru:** ANA, mama lui Andrei (34 de ani); Kooli NU apare.

**Atașează la START:** `decor-05-biroul-anei.png`, `foaie-ana.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-ana.png`, `expresii-ana.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 04 of 27, START frame (first frame of a 4.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: Ana's workplace, a bright modern office corner: a clean white desk, a CLOSED unbranded laptop, a few coloured folders (yellow, blue, green, no labels), a sage-green mug, a small potted plant, a white desk lamp on the right; a sheet of paper in front of her with only abstract pen lines (no letters); a plain smartphone (dark-grey case, no brand) lying face up next to the mug, its screen glowing plain bright green for compositing; behind her on the left a window with apartment blocks and a soft afternoon sky; no posters, no text anywhere.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: sitting upright on an office chair at the desk, three-quarter view from the right, writing with a pen in her right hand, her left hand flat on the desk, head slightly bowed over the sheet, relaxed eyebrows, mouth closed, calm focused face.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: medium shot, 50 mm lens, at Ana's seated eye level (about 1.15 m), three-quarter view from her right, start position of a slow 15 cm dolly in; focus on Ana's face and the phone; background window softly blurred.

LIGHTING: city office in the afternoon. Key: daylight 5000 K through a window on frame left, soft; fill: warm desk lamp 3200 K on the right side, lighting the right side of her face gently; ratio about 1:2.5; background window slightly brighter but not blown out; no harsh shadows.

COLOUR GRADE: neutral-warm, clean whites, soft sage accents, gentle contrast.

COMPOSITION: Ana's face and the phone on the desk inside the central vertical 9:16 strip (middle third of the width). The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: a small everyday relief, warm and reassuring.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, open laptop, phone brand, Ana talking, Ana reading aloud, worried expression, tears.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 04 of 27, FINAL frame (last frame of a 4.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Ana has put the pen down and holds the phone (green screen angled to camera) in her right hand, left hand on her chest, relaxed relieved closed-lip smile, looking toward the window; the camera is 15 cm closer.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: Ana's workplace, a bright modern office corner: a clean white desk, a CLOSED unbranded laptop, a few coloured folders (yellow, blue, green, no labels), a sage-green mug, a small potted plant, a white desk lamp on the right; a sheet of paper in front of her with only abstract pen lines (no letters); a plain smartphone (dark-grey case, no brand) lying face up next to the mug, its screen glowing plain bright green for compositing; behind her on the left a window with apartment blocks and a soft afternoon sky; no posters, no text anywhere.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: holding the phone in her right hand about 30 cm from her face, its plain bright green screen angled about 20 degrees toward the camera, her left hand resting on her chest, shoulders relaxed and lowered with relief, eyes gazing softly toward the window on the left, a warm closed-lip smile, mouth fully closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 50 mm angle, 15 cm closer (medium close-up), focus on her face, the phone sharp in the foreground.

LIGHTING: city office in the afternoon. Key: daylight 5000 K through a window on frame left, soft; fill: warm desk lamp 3200 K on the right side, lighting the right side of her face gently; ratio about 1:2.5; background window slightly brighter but not blown out; no harsh shadows.

COLOUR GRADE: neutral-warm, clean whites, soft sage accents, gentle contrast.

COMPOSITION: Ana's face and the phone in her hand inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: a small everyday relief, warm and reassuring.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, open laptop, phone brand, Ana talking, Ana reading aloud, worried expression, tears.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 04 of 27, 4.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 4.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 4.0 s from its start.
CAMERA: Slow, steady dolly in of 15 cm over the whole shot.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Ana writes with the pen
- 0.3 s: the phone screen lights up on the desk
- 0.8 s: she puts the pen down, picks up the phone with her right hand and brings it to about 30 cm from her face
- 1.5 s: she reads: her eyes move left to right across the screen, eyebrows lift slightly
- 2.4 s: her shoulders drop with relief; she breathes out through her NOSE, mouth closed
- 2.8 s: a warm closed-lip smile; her left hand rests on her chest
- 3.6 s: she gazes for a moment toward the window on the left, content
- 4.0 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Her lips never part, not even when she breathes out.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R03 „Și mama află pe loc, cu ora exactă.” de la 0:10,4 la 0:13,9.
- 🎵 Muzică și efecte: 0:10,3 „ding” moale de notificare (clopoțel scurt); zumzet ușor de birou (−25 dB).
- ✂️ Pe ecran și capturi: Pe ecranul telefonului: captura C02 (pagina familiei: notificarea „🚪 Andrei a ajuns la after-school” · „A sosit la ora 16:05.”), în perspectivă. Fără alt text. Tăietură simplă spre cadrul 05.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (ANA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] laptopul e ÎNCHIS
- [ ] Ana: păr castaniu ondulat, pulover verde-salvie, ca în foaia ei
- [ ] gura Anei rămâne închisă și când expiră

---

### CADRUL 05 · 0:14,0 – 0:17,4 (3,4 s) · „Kooli iese din tableta de la intrare”

**Pe scurt:** Din tableta de la intrare iese un vârtej de scântei; Kooli aterizează pe masă, salută și se prezintă.

**Cine vorbește:** KOOLI (în cadru). Buze care se mișcă: Kooli (0:15,2 – 0:17,0). Radu (fundal, neclar): ÎNCHISĂ, zâmbet larg cu buzele lipite; doar sprâncenele se ridică.

**Replica:** KOOLI: „Bună! Eu sunt Kooli.” (prima parte din R04, 0:15,2 – 0:17,0; continuă în cadrul 06)

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani); **Kooli**.

**Atașează la START:** `kooli.png` (din `docs/reclame/referinte/`), `decor-01-sala-usa-1600.png`, `foaie-radu.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `kooli.png` (din `docs/reclame/referinte/`), `foaie-kooli.png` (dacă ai făcut-o), `foaie-radu.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 05 of 27, START frame (first frame of a 3.4-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Low view along the top of the small light-wood entrance table: the tablet on its plain white stand stands left of centre, its screen glowing soft blue; a swirl of blue and yellow sparkles bursts out of the screen and spirals toward the empty table space to the right of the tablet; a jar of coloured pencils on the left of the tablet, a small potted plant at the back; behind, the softly blurred room (cream walls, coat rack with colourful backpacks, a window on the left).

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: in the blurred background on the right, standing behind the table with both hands resting on its edge, head pulled back slightly in surprise, eyebrows raised, mouth CLOSED.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli is not visible yet: only the swirl of blue and yellow sparkles coming out of the tablet, at the exact spot where he will land.

CAMERA: low shot at table height, 35 mm lens, camera 0.9 m high and 1 m from the landing spot, straight on, start position of a slow 10 cm dolly in; focus on the table top and the sparkles; Radu out of focus (f/2.8 look).

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the landing spot right of the tablet is in the centre of the frame, inside the central vertical 9:16 strip; Radu blurred at the right. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: a little everyday magic, playful surprise.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, Radu talking, Radu with open mouth, sparkles that look like fire.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 05 of 27, FINAL frame (last frame of a 3.4-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Kooli has landed to the right of the tablet, faces the camera, floats 2 cm up with his left glove on his belly and a closed smile; the screen is plain green again; Radu smiles widely with closed lips; 10 cm closer.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: same low view along the entrance table: the tablet on its white stand left of centre with a plain bright green screen, the pencil jar on its left, the plant behind; the blurred room behind.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: in the soft background on the right, standing behind the table, hands on its edge, a wide closed-lip smile, eyebrows still a little raised, a soft blue glow from Kooli on his left cheek.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli stands on the table to the RIGHT of the tablet, facing the camera, floating 2 cm above the table top, his LEFT glove resting proudly on his belly over the word "Kooli", right arm relaxed down, big eyes looking into the lens with two catch-lights, small eyebrows raised, mouth in a closed happy smile, flame tips flickering; his soft blue glow lights the table edge.

CAMERA: same 35 mm at table height, 10 cm closer; focus on Kooli; Radu soft in the background.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Kooli in the exact centre, inside the central vertical 9:16 strip, head and flame tips fully in frame; Radu blurred at the right. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: a little everyday magic, playful surprise.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, Radu talking, Radu with open mouth, sparkles that look like fire.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 05 of 27, 3.4 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.4 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.4 s from its start.
CAMERA: Slow dolly in of 10 cm over the whole shot, at table height.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the entrance table; Radu blurred behind
- 0.2 s: the tablet screen lights up blue
- 0.4 s: a swirl of blue and yellow sparkles bursts out of the screen and spins to the right of the tablet (0.6 s)
- 0.6 s: Radu pulls his head back slightly, eyebrows up, mouth closed
- 1.0 s: Kooli lands on the table to the right of the tablet facing camera, a small soft squash on landing, flame flickering
- 1.2 s: Kooli raises his right hand and waves twice; he starts talking; Radu breaks into a wide closed-lip smile
- 2.0 s: Kooli puts his left glove on his belly over the word Kooli, playful pride
- 2.6 s: Kooli floats up 2 cm, excited
- 3.0 s: Kooli stops talking, closed smile
- 3.4 s: end
TALKING: Only Kooli talks, from 1.2 s to 3.0 s: his mouth opens and closes like natural, clear, friendly speech with the pink tongue visible on vowels; before 1.2 s and after 3.0 s his mouth is a closed smile. Exact lip-sync to the recorded voice is done later.
HUMANS: all humans keep their mouths closed the whole time. Only Kooli's mouth moves. No human lip movement, no mouthing, no speech gestures (no explaining finger, no calling out).
KOOLI: flame tips flicker gently all the time; he stays exactly 45 cm tall; his gold badge stays on his own left chest (viewer's right when he faces us); he is not real fire, no smoke.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing (except Kooli's sparkle entrance or exit), text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: KOOLI „Bună! Eu sunt Kooli.” de la 0:15,2 la 0:17,0 (prima parte din R04). Lip-sync doar pe Kooli.
- 🎵 Muzică și efecte: 0:14,4 efect „sclipit” (scânteile); 0:15,0 „bump” moale de aterizare; muzica −12 dB.
- ✂️ Pe ecran și capturi: Ecranul verde: lumină albastră care pulsează (0:14,2 – 0:14,4), apoi ecranul de start sKOOLplay fără text lizibil (sau albastru simplu). Fără text pe ecran. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli: insigna aurie pe pieptul LUI STÂNG (în dreapta noastră când ne privește), deasupra scrisului „Kooli”
- [ ] Kooli: cele 3 vârfuri ale flăcării merg spre stânga-sus, cu conturul subțire albastru-deschis luminos
- [ ] Kooli: ochelari rotunzi galben-auriu, ochi albaștri, mănuși albastre cu manșete galbene, teniși cu talpă galbenă; fără urechi, nas, păr
- [ ] Kooli are 45 cm (nu a crescut, nu s-a micșorat)
- [ ] în video, DOAR gura lui Kooli se mișcă; niciun om nu mișcă buzele
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Kooli e în DREAPTA tabletei
- [ ] Radu nu mișcă buzele când vorbește Kooli
- [ ] Kooli are 45 cm față de masă (cât o tabletă pe suport, puțin mai mult)

---

### CADRUL 06 · 0:17,4 – 0:20,6 (3,2 s) · „Vă arăt o după-amiază fără haos!”

**Pe scurt:** Kooli arată spre sala din spate, face cu ochiul și sare înapoi în tabletă.

**Cine vorbește:** KOOLI (în cadru). Buze care se mișcă: Kooli (0:17,6 – 0:20,0). Eva, Luca, Daria, Matei (fundal, neclari): ÎNCHISĂ, scriu.

**Replica:** KOOLI: „Vă arăt o după-amiază fără haos!” (partea a doua din R04, 0:17,6 – 0:20,0)

**În cadru:** EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I); **Kooli**.

**Atașează la START:** `kooli.png` (din `docs/reclame/referinte/`), `foaie-kooli.png` (dacă ai făcut-o), `decor-02-sala-mese-1600.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `kooli.png` (din `docs/reclame/referinte/`), `decor-02-sala-mese-1600.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 06 of 27, START frame (first frame of a 3.2-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Foreground: the top of the small light-wood entrance table with the tablet on its plain white stand (plain bright green screen) on the right of Kooli and the pencil jar. Background, out of focus: one round light-wood table with four children doing homework, the low bookshelf with picture books, the windows on the left with autumn trees.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: in the blurred background at the round table, head bowed, writing in a notebook, lips closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: at the same table, writing, head bowed, lips closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: at the same table, writing, long hair falling forward, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: at the same table, writing, lips closed.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli stands on the entrance table, full body, turned three-quarters to the LEFT, his LEFT arm stretched out with the palm up, presenting the room behind him; head turned toward the room; mouth open mid-word with the pink tongue visible (he is talking); small eyebrows raised; flame tips flickering; the gold badge still on his own left chest.

CAMERA: medium shot, 50 mm lens, at Kooli's eye level (1.0 m), Kooli full body with about 20 cm of headroom; start position of a gentle 8-degree pan to the left; shallow depth of field (f/2 look): Kooli sharp, the children soft.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Kooli in the centre of the central vertical 9:16 strip, his outstretched arm reaching toward the left edge of that strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: confident, playful, a wink to the viewer.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, children talking, children looking at the camera.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 06 of 27, FINAL frame (last frame of a 3.2-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Kooli has hopped back into the tablet: only a last swirl of blue and yellow sparkles and the tip of his flame at the screen remain; the children keep writing.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Foreground: the top of the small light-wood entrance table with the tablet on its plain white stand (plain bright green screen) on the right of Kooli and the pencil jar. Background, out of focus: one round light-wood table with four children doing homework, the low bookshelf with picture books, the windows on the left with autumn trees.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: still writing in the blurred background, lips closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: still writing, lips closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: still writing, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: still writing, lips closed.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli is jumping back into the tablet: only a swirl of blue and yellow sparkles at the tablet screen and the tip of his blue flame with its light-blue outline disappearing into it; his body is no longer visible.

CAMERA: same 50 mm medium shot, back at its starting direction after the pan; focus on the tablet and the sparkles.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the sparkles and tablet in the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: confident, playful, a wink to the viewer.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, children talking, children looking at the camera.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 06 of 27, 3.2 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.2 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.2 s from its start.
CAMERA: Gentle 8-degree pan left when Kooli presents the room (0.6–2.0 s), then back to the start direction.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Kooli on the entrance table facing camera
- 0.2 s: he starts talking and turns three-quarters to the left
- 1.0 s: he stretches his left arm out, palm up, toward the room behind
- 1.8 s: he turns his head back to the camera and winks with his RIGHT eye; his flame flickers harder
- 2.2 s: he lowers his arm
- 2.6 s: he stops talking, closed smile, and hops back toward the tablet
- 2.6 s: he vanishes into the screen in a swirl of blue and yellow sparkles (0.6 s)
- 3.2 s: end on the last sparkles
TALKING: Only Kooli talks, from 0.2 s to 2.6 s: his mouth opens and closes like natural, clear, friendly speech with the pink tongue visible on vowels; before 0.2 s and after 2.6 s his mouth is a closed smile. Exact lip-sync to the recorded voice is done later.
HUMANS: all humans keep their mouths closed the whole time. Only Kooli's mouth moves. No human lip movement, no mouthing, no speech gestures (no explaining finger, no calling out).
KOOLI: flame tips flicker gently all the time; he stays exactly 45 cm tall; his gold badge stays on his own left chest (viewer's right when he faces us); he is not real fire, no smoke.
NOTE: The four children in the background keep writing quietly, heads down.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing (except Kooli's sparkle entrance or exit), text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: KOOLI „Vă arăt o după-amiază fără haos!” de la 0:17,6 la 0:20,0 (a doua parte din R04). Lip-sync doar pe Kooli.
- 🎵 Muzică și efecte: 0:19,2 un „ting” mic de xilofon la cu ochiul; 0:20,0 „sclipit” invers (Kooli intră în tabletă).
- ✂️ Pe ecran și capturi: Fără text. Tăietură pe scântei spre cadrul 07.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli: insigna aurie pe pieptul LUI STÂNG (în dreapta noastră când ne privește), deasupra scrisului „Kooli”
- [ ] Kooli: cele 3 vârfuri ale flăcării merg spre stânga-sus, cu conturul subțire albastru-deschis luminos
- [ ] Kooli: ochelari rotunzi galben-auriu, ochi albaștri, mănuși albastre cu manșete galbene, teniși cu talpă galbenă; fără urechi, nas, păr
- [ ] Kooli are 45 cm (nu a crescut, nu s-a micșorat)
- [ ] în video, DOAR gura lui Kooli se mișcă; niciun om nu mișcă buzele
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (EVA, LUCA, DARIA, MATEI)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Kooli face cu ochiul DREPT
- [ ] insigna rămâne pe pieptul lui stâng și când e întors 3/4
- [ ] copiii din fundal nu se uită la cameră și nu vorbesc

---

### CADRUL 07 · 0:20,6 – 0:24,4 (3,8 s) · „Mesele rotunde”

**Pe scurt:** Travling lateral peste cele trei mese rotunde: 12 copii își fac temele; Radu trece printre ei cu tableta.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu și toți cei 12 copii: ÎNCHISĂ, concentrați (Matei ține creionul pe buzele închise).

**Replica:** NARATOR: R05 „Temele, copil cu copil: materia, gata, parțial sau pentru acasă, și cât ajutor i-a trebuit. Fără note.” începe la 0:20,8 (continuă în cadrul 08).

**În cadru:** ANDREI (8 ani, clasa a II-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I), ILINCA (10 ani, clasa a IV-a), SOFIA (6 ani, clasa pregătitoare, cea mai mică), TUDOR (10 ani, clasa a IV-a, cel mai înalt), VLAD (8 ani, clasa a II-a), CLARA (6 ani, clasa pregătitoare), DAVID (10 ani, clasa a IV-a), RAREȘ (8 ani, clasa a II-a), EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a), RADU, coordonatorul after-school-ului (32 de ani); Kooli NU apare.

**Atașează la START:** `decor-02-sala-mese-1600.png`, `foaie-andrei.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `decor-02-sala-mese-1600.png`, `foaie-radu.png`, `foaie-sofia.png`, `foaie-tudor.png`, `copii-toti-12.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 07 of 27, START frame (first frame of a 3.8-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Slightly high side view across the three round light-wood tables arranged in a row from right to left (table 1 on the right, table 2 in the middle, table 3 on the left), four children at each; on the tables: open notebooks with only abstract lines (no readable letters), colourful pencil cases, pencils; backpacks hang on chair backs or on the coat rack in the background; sun rays from the left windows fall across the tables. This START frame is centred on TABLE 1 (right table), with the edge of table 2 entering on the left.

PEOPLE IN FRAME (6, each must look exactly like his or her attached character sheet):
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: at table 1, sitting, writing in his notebook, head bowed, lips closed, concentrated.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: at table 1, counting on her fingers, lips closed, eyebrows slightly knitted in thought.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: at table 1, a pencil resting against his CLOSED lips in thought (lips closed on the pencil, not talking).
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: at table 1, reading her book, one hand about to turn the page, lips closed.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: at table 2 at the left edge of frame, writing carefully and firmly, tongue NOT out, lips closed.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: at table 2 at the left edge, partly visible, writing, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: wide side view, 28 mm lens, camera at 1.2 m, slightly above the tables (10 degrees down), start position of a 1.5 m lateral tracking move from right to left at constant speed; deep focus.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: table 1 in the centre; the central vertical 9:16 strip holds Andrei and Daria's hands on their notebooks. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: calm, focused, orderly; a room that works.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, readable writing in notebooks, children talking, tongue out, school uniforms, grades.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 07 of 27, FINAL frame (last frame of a 3.8-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: the camera has tracked 1.5 m to the left: table 3 (Vlad, Clara chin in palm, David, Rares) is centred, table 2 on the right, and Radu walks behind table 2 with the tablet at his chest, nodding over Luca's shoulder.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: same room: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The camera has tracked left: TABLE 3 (left table) is now centred, with table 2 on the right side of the frame; notebooks with abstract lines only, pencils, pencil cases; sun rays from the windows on the left.

PEOPLE IN FRAME (9, each must look exactly like his or her attached character sheet):
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: at table 3, writing, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: at table 3, resting her chin in her palm while looking at her notebook, lips closed.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: at table 3, writing, lips closed.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: at table 3, writing, lips closed.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: at table 2 on the right side of the frame, writing, lips closed.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: at table 2, pushing his rectangular glasses up his nose, lips closed.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: at table 2, colouring, lips closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: at table 2, writing, lips closed.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: walking behind table 2 holding the tablet against his chest with his left hand (screen turned away), leaning slightly over Luca's shoulder and nodding approvingly, eyes on Luca's notebook, a calm closed-lip smile.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 28 mm, 1.2 m, 10 degrees down, after tracking 1.5 m to the left; deep focus.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Radu behind table 2 and the children of table 3 inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: calm, focused, orderly; a room that works.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, readable writing in notebooks, children talking, tongue out, school uniforms, grades.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 07 of 27, 3.8 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.8 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.8 s from its start.
CAMERA: Smooth lateral tracking shot, right to left, 1.5 m at constant speed over the whole shot; camera 1.2 m high, 10 degrees down.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: over table 1: Andrei writes, Daria counts on her fingers, Matei rests his pencil on closed lips, Ilinca reads
- 0.4 s: Ilinca turns a page
- 1.2 s: the camera reaches table 2: Sofia writes firmly (mouth closed), Eva colours, Luca writes
- 1.4 s: Tudor pushes his glasses up his nose
- 1.8 s: Radu enters from the right and walks behind table 2, tablet at his chest in his left hand
- 2.2 s: Radu leans a little over Luca's shoulder and nods approvingly
- 2.8 s: the camera reaches table 3: Vlad, Clara, David and Rares working; Clara rests her chin in her palm
- 3.8 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Only small natural movements: pencils, a page turn, glasses. Nobody speaks to anyone.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R05 începe la 0:20,8 și continuă în cadrul 08 (până la 0:28,2).
- 🎵 Muzică și efecte: foșnet de pagini, creioane pe hârtie (discret); muzica −12 dB.
- ✂️ Pe ecran și capturi: Textul T02 „📚 Temele, copil cu copil” de la 0:21,0 la 0:24,2, jos pe centru (în zona 9:16). Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (ANDREI, DARIA, MATEI, ILINCA, SOFIA, TUDOR, VLAD, CLARA, DAVID, RAREȘ, EVA, LUCA, RADU)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] 12 copii în total, câte 4 la masă, în ordinea din script
- [ ] caietele nu au litere lizibile
- [ ] Sofia NU scoate limba

---

### CADRUL 08 · 0:24,4 – 0:28,6 (4,2 s) · „Gata, fără ajutor”

**Pe scurt:** Andrei îi arată lui Radu tema gata; Radu o notează pe tabletă în patru atingeri.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu: ÎNCHISĂ, zâmbet cu buzele lipite. Andrei: ÎNCHISĂ, zâmbet mândru cu buzele lipite. Daria și Matei (fundal): ÎNCHISĂ.

**Replica:** NARATOR: R05 continuă, se termină la 0:28,2 („…Fără note.”).

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani), ANDREI (8 ani, clasa a II-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I); Kooli NU apare.

**Atașează la START:** `decor-02-sala-mese-1600.png`, `foaie-radu.png`, `foaie-andrei.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`, `foaie-andrei.png`, `expresii-andrei.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 08 of 27, START frame (first frame of a 4.2-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. At table 1 (a round light-wood table): Andrei's notebook with a plain blue cover and no writing on it, an orange pencil case, his plain orange backpack hanging on the back of his chair; in the foreground the tablet in Radu's left hand with a plain bright green screen angled 20 degrees toward the camera, no reflections; background: the other two children of table 1 and the soft room.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: in the foreground seen over his LEFT shoulder (three-quarter back view of his head and shoulder), standing beside table 1, holding the tablet in his left hand, head turned toward Andrei, a closed-lip smile visible in profile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: sitting at the table, centre-right, holding up his open notebook toward Radu with both hands (pages with abstract lines only), eyebrows raised with pride, eyes on Radu, a proud closed-lip smile.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: blurred in the background at the same table, writing, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: blurred in the background, writing, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: over-the-shoulder shot from behind Radu's left shoulder, 40 mm lens, camera at 1.3 m, static; focus on the tablet screen (Andrei slightly soft); depth of field f/2.8 look.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the tablet in Radu's hand on the left side of the central vertical 9:16 strip, Andrei's raised notebook on its right side. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: quiet pride, a job well done, no pressure.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, grades, marks, red pen, check marks drawn on paper, children talking.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 08 of 27, FINAL frame (last frame of a 4.2-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Radu's right index finger touches the green screen and he nods; Andrei is closing his notebook and sliding it into his orange backpack with a proud closed-lip smile.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. At table 1 (a round light-wood table): Andrei's notebook with a plain blue cover and no writing on it, an orange pencil case, his plain orange backpack hanging on the back of his chair; in the foreground the tablet in Radu's left hand with a plain bright green screen angled 20 degrees toward the camera, no reflections; background: the other two children of table 1 and the soft room.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: his right index finger touching the lower part of the green screen, nodding toward Andrei, a closed-lip smile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: closing his notebook and sliding it into his orange backpack on the chair back, a proud, satisfied closed-lip smile.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: blurred, writing, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: blurred, writing, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same static 40 mm over-the-shoulder framing, focus on the tablet and Radu's finger.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the tablet and Andrei closing his notebook both inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: quiet pride, a job well done, no pressure.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, grades, marks, red pen, check marks drawn on paper, children talking.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 08 of 27, 4.2 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 4.2 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 4.2 s from its start.
CAMERA: Static. Rack focus from the tablet to Andrei at 0.6–1.0 s, back to the tablet at 1.2 s.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Andrei holds up his open notebook with both hands toward Radu
- 0.6 s: he holds it with his right hand and gives a thumbs-up with his LEFT hand; Radu looks at him
- 1.2 s: Radu taps the screen with his right index finger (subject)
- 2.0 s: second tap (status: done)
- 2.8 s: third tap (help: none); Radu nods to Andrei
- 3.4 s: fourth tap (save); Andrei closes the notebook, pleased, and puts it in his backpack
- 4.2 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: No praise is spoken; it is all in nods and smiles.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R05 continuă până la 0:28,2 („…Fără note.”).
- 🎵 Muzică și efecte: 4 clicuri moi la atingeri: 0:25,6 / 0:26,4 / 0:27,2 / 0:27,8; muzica −12 dB.
- ✂️ Pe ecran și capturi: Pe ecranul verde: captura C03 (fila „📚 Temele”, la Andrei: + Temă → „Matematică și explorarea mediului” → „gata” → fără ajutor → 💾 Salvează; fiecare atingere schimbă captura). Textul T03 „Fără note. Fără comparații.” de la 0:26,4 la 0:28,4, jos pe centru. Tăietură simplă spre cadrul 09.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU, ANDREI, DARIA, MATEI)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] caietul are copertă albastră simplă, fără scris
- [ ] nu apare nicio notă, niciun pix roșu
- [ ] Andrei ridică degetul mare de la mâna STÂNGĂ

---

### CADRUL 09 · 0:28,6 – 0:32,4 (3,8 s) · „Echipele în fața ecranului mare”

**Pe scurt:** Cei 12 copii stau pe covor în trei echipe, în fața televizorului; Radu pornește jocul de pe tabletă.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu: ÎNCHISĂ, zâmbet larg cu buzele lipite (NU anunță). Toți copiii: ÎNCHISĂ, zâmbete cu buzele lipite.

**Replica:** NARATOR: R06 „După teme, jocul pe echipe: cel mic și cel mare joacă împreună, fiecare la nivelul lui.” (0:29,0 – 0:36,0; continuă în cadrul 10)

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani), SOFIA (6 ani, clasa pregătitoare, cea mai mică), TUDOR (10 ani, clasa a IV-a, cel mai înalt), EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a), ANDREI (8 ani, clasa a II-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I), ILINCA (10 ani, clasa a IV-a), VLAD (8 ani, clasa a II-a), CLARA (6 ani, clasa pregătitoare), DAVID (10 ani, clasa a IV-a), RAREȘ (8 ani, clasa a II-a); Kooli NU apare.

**Atașează la START:** `decor-03-sala-covor-tv-1600.png`, `foaie-radu.png`, `copii-toti-12.png`, `foaie-sofia.png`, `foaie-tudor.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`, `foaie-sofia.png`, `foaie-tudor.png`, `copii-toti-12.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 09 of 27, START frame (first frame of a 3.8-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The play corner: the round mustard-and-teal rug on the floor; on the wall above it the large flat TV with a thin black frame and no brand, its screen plain bright green for compositing; under it the low white cabinet (60 cm) with NOTHING on top; the windows on the left wall with autumn trees; cream walls.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: standing to the right of the TV, body turned toward the children, holding the tablet up in his left hand to show the group (tablet screen plain bright green), eyebrows raised with enthusiasm, a wide closed-lip smile.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: seen from behind, sitting cross-legged in the centre group on the rug (team 1, with Tudor, Eva and Luca), lips closed.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: seen from behind, sitting cross-legged next to Sofia in the centre group, taller than her.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: centre group, from behind, sitting cross-legged.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: centre group, from behind, sitting cross-legged.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: left group (team 2, with Daria, Matei and Ilinca), seen from behind and three-quarter back, sitting cross-legged.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: left group, sitting cross-legged.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: left group, sitting cross-legged.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: left group, sitting cross-legged.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: right group (team 3, with Clara, David and Rares), sitting cross-legged.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: right group, sitting cross-legged.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: right group, sitting cross-legged.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: right group, sitting cross-legged.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: wide shot from behind the children, 24 mm lens, camera at 1.4 m and 20 degrees to the right of the room's centre line, the TV in the upper third of the frame; start position of a slow 20 cm crane down toward the children's level; deep focus.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the TV screen at the top and Radu with the tablet (right of the TV) inside the central vertical 9:16 strip; the centre team (Sofia, Tudor, Eva, Luca) at the bottom of that strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: playful excitement, a team game about to start, friendly not competitive.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, TV brand, UI on screens, children talking, cheering with open mouths, scoreboard.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 09 of 27, FINAL frame (last frame of a 3.8-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: the children sit up eagerly, Matei rubs his palms, Clara hugs her knees, Tudor has his hand on Sofia's shoulder and she looks up at him smiling with closed lips; Radu has tapped the tablet; camera 20 cm lower.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The play corner: the round mustard-and-teal rug on the floor; on the wall above it the large flat TV with a thin black frame and no brand, its screen plain bright green for compositing; under it the low white cabinet (60 cm) with NOTHING on top; the windows on the left wall with autumn trees; cream walls.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: to the right of the TV, his right index finger having just tapped the tablet, a wide closed-lip smile.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: in the centre group, his hand resting encouragingly on Sofia's shoulder.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: looking up at Tudor with a closed-lip smile.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: left group, rubbing his palms together eagerly, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: right group, hugging her knees, lips closed.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: left group, sitting up straight, eager, lips closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: left group, sitting up straight.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: left group, sitting up straight.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: centre group, sitting up straight.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: centre group, sitting up straight.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: right group, sitting up straight.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: right group, sitting up straight.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: right group, sitting up straight.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 24 mm angle, 20 cm lower (about 1.2 m), closer to the children's head height; deep focus.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: TV at the top, Radu right of it, Tudor's hand on Sofia's shoulder at the bottom, all within the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: playful excitement, a team game about to start, friendly not competitive.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, TV brand, UI on screens, children talking, cheering with open mouths, scoreboard.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 09 of 27, 3.8 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.8 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.8 s from its start.
CAMERA: Slow crane down of 20 cm over the whole shot.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the 12 children settle on the rug in three groups of four, facing the TV
- 0.4 s: Radu lifts the tablet in his left hand and shows it to the group
- 1.2 s: Radu taps the tablet with his right index finger
- 1.8 s: the children straighten their backs eagerly; Matei rubs his palms; Clara hugs her knees
- 2.8 s: Tudor puts his hand on Sofia's shoulder; she looks up at him with a closed-lip smile
- 3.8 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Nobody announces anything; excitement is shown with bodies only.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R06 de la 0:29,0, continuă în cadrul 10 (până la 0:36,0).
- 🎵 Muzică și efecte: 0:28,6 muzica crește puțin (mai multe palme), rămâne −12 dB sub voce; 0:29,8 clic moale; foșnet de haine pe covor.
- ✂️ Pe ecran și capturi: Pe ecranul mare: captura C04 (fila „🎲 După teme”: 3 echipe, „▶ Pornește jocul (15 minute)”) până la 0:29,8, apoi C05 (🦊 Vulpițele, 🦉 Bufnițele, 🐻 Ursuleții cu 0 ⭐, rândul Vulpițelor). Ecranul mare arată ce e pe tabletă prin oglindirea televizorului. Textul T04 „🎲 După teme: jocul pe echipe” de la 0:29,0 la 0:32,2, jos pe centru.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU, SOFIA, TUDOR, EVA, LUCA, ANDREI, DARIA, MATEI, ILINCA, VLAD, CLARA, DAVID, RAREȘ)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] dulăpiorul alb e GOL (acolo aterizează Kooli în cadrul 11)
- [ ] televizorul nu are marcă
- [ ] echipele: centru = Sofia, Tudor, Eva, Luca; stânga = Andrei, Daria, Matei, Ilinca; dreapta = Vlad, Clara, David, Rareș

---

### CADRUL 10 · 0:32,4 – 0:36,4 (4,0 s) · „Cel mic și cel mare, în aceeași echipă”

**Pe scurt:** Radu îi dă tableta Sofiei; ea răspunde corect, Tudor bate din palme și bat palma.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu: ÎNCHISĂ. Sofia: ÎNCHISĂ, de la 0:34,6 zâmbet larg cu dinții, NEMIȘCAT. Tudor: ÎNCHISĂ, bate din palme fără să deschidă gura. Ceilalți: ÎNCHISĂ.

**Replica:** NARATOR: R06 continuă („…cel mic și cel mare joacă împreună, fiecare la nivelul lui.”), se termină la 0:36,0.

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani), SOFIA (6 ani, clasa pregătitoare, cea mai mică), TUDOR (10 ani, clasa a IV-a, cel mai înalt), EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a), ANDREI (8 ani, clasa a II-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I), ILINCA (10 ani, clasa a IV-a), VLAD (8 ani, clasa a II-a), CLARA (6 ani, clasa pregătitoare), DAVID (10 ani, clasa a IV-a), RAREȘ (8 ani, clasa a II-a); Kooli NU apare.

**Atașează la START:** `decor-03-sala-covor-tv-1600.png`, `foaie-radu.png`, `foaie-sofia.png`, `foaie-tudor.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`, `foaie-sofia.png`, `foaie-tudor.png`, `expresii-sofia.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 10 of 27, START frame (first frame of a 4.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. On the round mustard-and-teal rug at children's eye level; the large TV (plain bright green screen, thin black frame, no brand) blurred in the upper-left corner; the windows on the left; other children sitting further back on the rug, out of focus.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: on the left, kneeling on the rug with a straight back, holding the tablet with both hands, its plain bright green screen turned toward Sofia, his right thumb on the screen, eyes on the screen, a closed-lip smile.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: in the centre foreground, sitting cross-legged, leaning in to look at the tablet, big focused eyes, eyebrows slightly knitted in concentration, lips pressed gently together.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: on the right next to Sofia, leaning in with his hands on his knees, looking at the screen, a closed-lip smile.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: behind them, softly blurred, leaning to see, lips closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: behind them, softly blurred, leaning to see, lips closed.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: far back on the rug, very blurred, watching, lips closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: far back, very blurred, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: far back, very blurred, lips closed.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: far back, very blurred, lips closed.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: far back, very blurred, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: far back, very blurred, lips closed.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: far back, very blurred, lips closed.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: far back, very blurred, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: medium shot, 35 mm lens, at the eye level of the seated children (0.8 m), three-quarter angle from Radu's right, static; focus on Sofia's face and finger and the tablet; background soft (f/2.8 look).

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the tablet in Radu's hands, Sofia's finger near it and Tudor's face above, all inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: tender teamwork between the smallest and the tallest, pure joy.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, children talking, cheering with open mouths, UI on the screen.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 10 of 27, FINAL frame (last frame of a 4.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Sofia beams with a wide still smile showing teeth, shoulders up, and high-fives Tudor, who holds his palm low; Radu nods with raised eyebrows; Eva clenches her fists with joy; 10 cm closer.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. On the round mustard-and-teal rug at children's eye level; the large TV (plain bright green screen, thin black frame, no brand) blurred in the upper-left corner; the windows on the left; other children sitting further back on the rug, out of focus.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: beaming with a wide STILL smile showing teeth (not talking), shoulders raised with joy, her right palm raised high-fiving Tudor from below (she is much smaller).
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: holding his palm low for Sofia's high five, proud closed-lip smile, eyes on her.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: kneeling, eyebrows raised, nodding, closed-lip smile, tablet in both hands.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: behind, softly blurred, fists clenched with joy, lips closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: behind, softly blurred, smiling with lips closed.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: far back, very blurred, lips closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: far back, very blurred, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: far back, very blurred, lips closed.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: far back, very blurred, lips closed.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: far back, very blurred, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: far back, very blurred, lips closed.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: far back, very blurred, lips closed.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: far back, very blurred, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 35 mm framing after a small 10 cm dolly in; focus on Sofia and Tudor's high five.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Sofia's beaming face and the high five inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: tender teamwork between the smallest and the tallest, pure joy.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, children talking, cheering with open mouths, UI on the screen.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 10 of 27, 4.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 4.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 4.0 s from its start.
CAMERA: Static; a small 10 cm dolly in starting at 2.0 s (on the correct answer).
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Radu kneels in front of the fox team, tablet in both hands, screen toward the children
- 0.4 s: Radu taps the screen with his right thumb, then turns the tablet toward Sofia (0:33,0)
- 1.0 s: Sofia leans in and looks; Tudor leans in beside her, hands on his knees
- 1.8 s: Sofia touches an answer with her right index finger
- 2.0 s: correct answer: Radu's eyebrows go up, he nods
- 2.2 s: Sofia beams with a wide still smile with teeth, shoulders up; Tudor claps twice; Eva clenches her fists with joy
- 3.0 s: Tudor raises his palm low and Sofia high-fives it from below
- 4.0 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Smiles do not move like speech; claps are silent of voice.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R06 continuă până la 0:36,0.
- 🎵 Muzică și efecte: 0:32,8 clic moale; 0:34,2 clic; 0:34,4 clopoțel de răspuns corect; 0:34,6 două bătăi din palme; 0:35,4 „pac” mic; râsete foarte discrete, fără cuvinte.
- ✂️ Pe ecran și capturi: Pe tabletă și pe ecranul mare: captura C05 (rândul Vulpițelor, butoanele claselor; la 0:32,8 „Clasa pregătitoare”), apoi C06 (întrebarea de clasa pregătitoare, răspunsul atins, ⭐ la 🦊 Vulpițele). Textul T05 „Fiecare, la nivelul clasei lui” de la 0:33,0 la 0:36,2, jos pe centru. Tăietură pe ⭐-ul de pe ecranul mare spre cadrul 11.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU, SOFIA, TUDOR, EVA, LUCA, ANDREI, DARIA, MATEI, ILINCA, VLAD, CLARA, DAVID, RAREȘ)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Sofia e vizibil mai mică decât Tudor
- [ ] zâmbetul cu dinți al Sofiei e NEMIȘCAT (nu silabe)
- [ ] Radu nu citește întrebarea cu voce

---

### CADRUL 11 · 0:36,4 – 0:39,4 (3,0 s) · „Kooli iese din ecranul mare”

**Pe scurt:** Din televizor curge un vârtej de scântei; Kooli aterizează pe dulăpior și arată spre Sofia și spre Tudor.

**Cine vorbește:** KOOLI (în cadru). Buze care se mișcă: Kooli (0:37,0 – 0:39,2). Copiii (de spate și din profil) și Radu: ÎNCHISĂ; uimire cu gura închisă.

**Replica:** KOOLI: „Fiecare primește întrebarea clasei lui.” (prima parte din R07, 0:37,0 – 0:39,2)

**În cadru:** SOFIA (6 ani, clasa pregătitoare, cea mai mică), TUDOR (10 ani, clasa a IV-a, cel mai înalt), EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a), ANDREI (8 ani, clasa a II-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I), ILINCA (10 ani, clasa a IV-a), VLAD (8 ani, clasa a II-a), CLARA (6 ani, clasa pregătitoare), DAVID (10 ani, clasa a IV-a), RAREȘ (8 ani, clasa a II-a), RADU, coordonatorul after-school-ului (32 de ani); **Kooli**.

**Atașează la START:** `kooli.png` (din `docs/reclame/referinte/`), `decor-03-sala-covor-tv-1600.png`, `foaie-radu.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `kooli.png` (din `docs/reclame/referinte/`), `foaie-kooli.png` (dacă ai făcut-o), `foaie-radu.png`, `copii-toti-12.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 11 of 27, START frame (first frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The play corner seen from behind the children on the rug: the large flat TV (thin black frame, no brand) centred on the wall, its screen glowing soft blue, a swirl of blue and yellow sparkles pouring out of it down onto the low white cabinet (60 cm) beneath, which is empty; the round mustard-and-teal rug in the foreground.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: front row, seen from behind, soft out-of-focus foreground at lower left of centre.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: front row, seen from behind, soft foreground at lower right of centre, taller.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: front row, from behind, soft foreground.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: front row, from behind, soft foreground.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: at the left edge of frame, in profile, eyes wide with wonder, mouth CLOSED.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: left edge, in profile, wonder, mouth closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: left edge, from behind, mouth closed.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: left edge, from behind.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: right edge, from behind.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: right edge, in profile, eyes wide, mouth closed.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: right edge, from behind.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: right edge, in profile, mouth closed.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: standing to the right of the TV, tablet lowered beside his hip, eyebrows raised, a wide closed-lip smile.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli is not visible yet: only the swirl of blue and yellow sparkles pouring out of the TV toward the cabinet, where he will land.

CAMERA: 28 mm lens, camera behind the children on the rug at 0.9 m (just above their heads), centred on the cabinet and TV, static; the children's heads soft in the lower foreground; focus on the cabinet.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the cabinet and the sparkles in the centre of the central vertical 9:16 strip; TV above it. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: wonder and delight.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, children with open mouths, Radu talking, TV brand, children saying oooh.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 11 of 27, FINAL frame (last frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Kooli now stands on the cabinet (screen plain green behind him), facing the children, pointing with his right index finger at Sofia; Clara has her palms on her cheeks; blue rim light on the front-row hair.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: same view: the TV centred on the wall with a plain bright green screen (for compositing), the low white cabinet under it, the rug in the foreground.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: front row, from behind, leaning forward, soft foreground, a blue glow on her hair.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: front row, from behind, leaning forward, soft foreground, blue glow on his hair.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: front row, from behind, leaning forward.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: front row, from behind, leaning forward.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: left edge, profile, wonder, mouth closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: left edge, profile, mouth closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: left edge, from behind.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: left edge, from behind.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: right edge, from behind.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: right edge, profile, both palms on her cheeks in wonder, mouth CLOSED.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: right edge, from behind.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: right edge, profile, mouth closed.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: right of the TV, a wide closed-lip smile, eyebrows raised.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli stands on the low white cabinet under the TV, facing the children and the camera, pointing with his RIGHT index finger down toward the little girl in the front row (lower left), his mouth open mid-word with the pink tongue visible (he is talking), small eyebrows raised, flame tips flickering; his blue glow rims the children's hair.

CAMERA: identical static 28 mm framing; focus on Kooli.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Kooli on the cabinet in the exact centre of the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: wonder and delight.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, children with open mouths, Radu talking, TV brand, children saying oooh.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 11 of 27, 3.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.0 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the TV screen lights up blue; sparkles pour out and down to the cabinet (0.6 s)
- 0.6 s: Kooli lands on the cabinet with a small squash, facing the children; he starts talking
- 0.8 s: the front-row children lean back in wonder
- 1.0 s: Radu raises his eyebrows, wide closed-lip smile
- 1.2 s: the children lean forward; Clara puts her palms on her cheeks (mouth closed)
- 1.6 s: Kooli points with his right index finger at Sofia (front, lower left)
- 2.2 s: then at Tudor (front, lower right)
- 2.8 s: Kooli stops talking, closed smile
- 3.0 s: end
TALKING: Only Kooli talks, from 0.6 s to 2.8 s: his mouth opens and closes like natural, clear, friendly speech with the pink tongue visible on vowels; before 0.6 s and after 2.8 s his mouth is a closed smile. Exact lip-sync to the recorded voice is done later.
HUMANS: all humans keep their mouths closed the whole time. Only Kooli's mouth moves. No human lip movement, no mouthing, no speech gestures (no explaining finger, no calling out).
KOOLI: flame tips flicker gently all the time; he stays exactly 45 cm tall; his gold badge stays on his own left chest (viewer's right when he faces us); he is not real fire, no smoke.
NOTE: No child says 'oooh'; wonder is shown with eyes and eyebrows only.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing (except Kooli's sparkle entrance or exit), text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: KOOLI „Fiecare primește întrebarea clasei lui.” de la 0:37,0 la 0:39,2 (prima parte din R07). Lip-sync doar pe Kooli.
- 🎵 Muzică și efecte: 0:36,4 „sclipit”; 0:37,0 „bump” moale; NU se pune un „oooh” al copiilor (ar sugera guri deschise); doar foșnet de haine.
- ✂️ Pe ecran și capturi: Ecranul mare: lumină albastră peste captura C06 (0:36,4 – 0:37,0), apoi C06 cu ⭐ la Vulpițe. Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli: insigna aurie pe pieptul LUI STÂNG (în dreapta noastră când ne privește), deasupra scrisului „Kooli”
- [ ] Kooli: cele 3 vârfuri ale flăcării merg spre stânga-sus, cu conturul subțire albastru-deschis luminos
- [ ] Kooli: ochelari rotunzi galben-auriu, ochi albaștri, mănuși albastre cu manșete galbene, teniși cu talpă galbenă; fără urechi, nas, păr
- [ ] Kooli are 45 cm (nu a crescut, nu s-a micșorat)
- [ ] în video, DOAR gura lui Kooli se mișcă; niciun om nu mișcă buzele
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (SOFIA, TUDOR, EVA, LUCA, ANDREI, DARIA, MATEI, ILINCA, VLAD, CLARA, DAVID, RAREȘ, RADU)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Kooli arată cu degetul arătător DREPT
- [ ] profilurile copiilor au gura închisă
- [ ] Kooli are 45 cm: cam cât jumătate din înălțimea dulăpiorului + încă puțin

---

### CADRUL 12 · 0:39,4 – 0:42,0 (2,6 s) · „Steluța e a echipei!”

**Pe scurt:** Kooli arată steaua de pe ecran, ridică brațele, apoi intră înapoi în televizor; Sofia și Tudor bat palma.

**Cine vorbește:** KOOLI (în cadru). Buze care se mișcă: Kooli (0:39,6 – 0:41,0). Sofia, Tudor, Eva, Luca: ÎNCHISĂ.

**Replica:** KOOLI: „Steluța e a echipei!” (partea a doua din R07, 0:39,6 – 0:41,0)

**În cadru:** SOFIA (6 ani, clasa pregătitoare, cea mai mică), TUDOR (10 ani, clasa a IV-a, cel mai înalt), EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a); **Kooli**.

**Atașează la START:** `kooli.png` (din `docs/reclame/referinte/`), `foaie-kooli.png` (dacă ai făcut-o), `decor-03-sala-covor-tv-1600.png`, `foaie-sofia.png`, `foaie-tudor.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `kooli.png` (din `docs/reclame/referinte/`), `foaie-sofia.png`, `foaie-tudor.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 12 of 27, START frame (first frame of a 2.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Medium view of the low white cabinet (60 cm) and the lower half of the large flat TV above it (thin black frame, no brand, screen plain bright green for compositing); the rug at the bottom edge.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: back of her head and puffy ponytail, blurred, in the lower foreground left of centre, lips closed.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: back of his head (lost profile), blurred, lower foreground right of centre, lips closed.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: blurred at the bottom-left edge, watching, lips closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: blurred at the bottom-right edge, watching, lips closed.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli stands on the cabinet, half-turned toward the TV, pointing with his LEFT hand at the screen behind him, his head toward the camera, mouth open mid-word with pink tongue (talking), eyebrows up; a warm yellow glow from the screen rims his back; flame flickering strongly with excitement.

CAMERA: medium shot, 50 mm lens, camera at 1.0 m, on Kooli and the lower half of the screen, static; Kooli sharp, the children's heads blurred at the bottom (f/2.8 look).

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Kooli in the centre of the central vertical 9:16 strip; the children's heads at its bottom. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: celebration of the team, not of one child.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, children talking, open mouths on children, TV brand, trophy, podium.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 12 of 27, FINAL frame (last frame of a 2.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Kooli has disappeared into the TV in a last swirl of blue and yellow sparkles; in the blurred foreground Sofia and Tudor high-five with closed mouths.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Medium view of the low white cabinet (60 cm) and the lower half of the large flat TV above it (thin black frame, no brand, screen plain bright green for compositing); the rug at the bottom edge.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: blurred lower foreground, high-fiving Tudor, lips closed.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: blurred lower foreground, high-fiving Sofia, lips closed.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: blurred at the bottom-left edge, lips closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: blurred at the bottom-right edge, lips closed.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli has vanished into the TV: only a last swirl of blue and yellow sparkles in front of the green screen remains above the empty cabinet.

CAMERA: identical static 50 mm framing; focus on the sparkles; children blurred.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: sparkles in the centre of the central vertical 9:16 strip; the high five at its bottom. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: celebration of the team, not of one child.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, children talking, open mouths on children, TV brand, trophy, podium.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 12 of 27, 2.6 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 2.6 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 2.6 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Kooli on the cabinet, the screen behind him
- 0.2 s: he half-turns and points at the screen with his left hand; he starts talking
- 0.8 s: he throws both arms up, fingers spread, and hops 3 cm
- 1.6 s: he stops talking, closed smile, spins and goes back into the TV in a swirl of sparkles (0.6 s)
- 2.2 s: in the blurred foreground Sofia and Tudor high-five, mouths closed
- 2.6 s: end
TALKING: Only Kooli talks, from 0.2 s to 1.6 s: his mouth opens and closes like natural, clear, friendly speech with the pink tongue visible on vowels; before 0.2 s and after 1.6 s his mouth is a closed smile. Exact lip-sync to the recorded voice is done later.
HUMANS: all humans keep their mouths closed the whole time. Only Kooli's mouth moves. No human lip movement, no mouthing, no speech gestures (no explaining finger, no calling out).
KOOLI: flame tips flicker gently all the time; he stays exactly 45 cm tall; his gold badge stays on his own left chest (viewer's right when he faces us); he is not real fire, no smoke.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing (except Kooli's sparkle entrance or exit), text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: KOOLI „Steluța e a echipei!” de la 0:39,6 la 0:41,0 (a doua parte din R07). Lip-sync doar pe Kooli.
- 🎵 Muzică și efecte: 0:40,2 „ting” de xilofon; 0:41,0 „sclipit” invers; 0:41,6 „pac” mic de palme.
- ✂️ Pe ecran și capturi: Pe ecranul mare: captura C06 (⭐ la 🦊 Vulpițele, mărită). Fără text. Tăietură simplă spre cadrul 13.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli: insigna aurie pe pieptul LUI STÂNG (în dreapta noastră când ne privește), deasupra scrisului „Kooli”
- [ ] Kooli: cele 3 vârfuri ale flăcării merg spre stânga-sus, cu conturul subțire albastru-deschis luminos
- [ ] Kooli: ochelari rotunzi galben-auriu, ochi albaștri, mănuși albastre cu manșete galbene, teniși cu talpă galbenă; fără urechi, nas, păr
- [ ] Kooli are 45 cm (nu a crescut, nu s-a micșorat)
- [ ] în video, DOAR gura lui Kooli se mișcă; niciun om nu mișcă buzele
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (SOFIA, TUDOR, EVA, LUCA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Kooli arată ecranul cu mâna STÂNGĂ
- [ ] insigna pe pieptul lui stâng și când e pe jumătate întors
- [ ] nu apare niciun podium sau clasament

---

### CADRUL 13 · 0:42,0 – 0:46,6 (4,6 s) · „Ghicește ce sunt (fără ecran)”

**Pe scurt:** Văzut de sus: cerc de copii pe covor, televizorul stins; Tudor mimează un elefant, toți ridică mâna, Andrei ghicește.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Tudor mimează cu buzele lipite (obrajii ușor umflați). Radu și toți copiii râd fără sunet, gura ÎNCHISĂ.

**Replica:** NARATOR: „Apoi, un joc fără ecran, pentru toată grupa. Fără clasamente.” (R08, 0:42,2 – 0:46,5)

**În cadru:** TUDOR (10 ani, clasa a IV-a, cel mai înalt), RADU, coordonatorul after-school-ului (32 de ani), ANDREI (8 ani, clasa a II-a), SOFIA (6 ani, clasa pregătitoare, cea mai mică), EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I), ILINCA (10 ani, clasa a IV-a), VLAD (8 ani, clasa a II-a), CLARA (6 ani, clasa pregătitoare), DAVID (10 ani, clasa a IV-a), RAREȘ (8 ani, clasa a II-a); Kooli NU apare.

**Atașează la START:** `decor-03-sala-covor-tv-1600.png`, `foaie-radu.png`, `foaie-tudor.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`, `foaie-tudor.png`, `foaie-andrei.png`, `copii-toti-12.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 13 of 27, START frame (first frame of a 4.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Seen from high above: the round mustard-and-teal rug fills the centre of the frame; at the top edge the wall with the large TV SWITCHED OFF (matte black screen, no light, no reflection) above the low white cabinet; honey parquet around the rug; long sun rays from the left windows across the rug. No tablets, no screens on.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: standing in the middle of the circle, knees slightly bent, miming an elephant: his right arm hangs from his nose like a trunk, left arm behind him like a little tail, cheeks slightly puffed, lips sealed, cheerful eyes, eyebrows up.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: sitting cross-legged in the circle on the right side, smiling with closed lips.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: sitting in the circle, closed-lip smile.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: sitting in the circle.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: sitting in the circle.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: sitting in the circle.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: sitting in the circle.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: sitting in the circle.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: sitting in the circle.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: sitting in the circle.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: sitting in the circle.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: sitting in the circle.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: sitting in the circle.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: high-angle view, 24 mm lens, camera at 2.4 m, looking down at 50 degrees over the circle, start position of a slow 10-degree clockwise rotation; deep focus.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: the circle centred; Tudor in the middle of the circle and the nearest raised hands inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: silly, warm, everybody included, nobody wins or loses.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, tablet, glowing screens, TV switched on, open mouths, children shouting, scoreboard, points.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 13 of 27, FINAL frame (last frame of a 4.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: every child has a hand raised high; Andrei stands up proudly and high-fives Tudor; Radu laughs silently with shoulders raised and points his open palm at Andrei; camera rotated 10 degrees clockwise.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Seen from high above: the round mustard-and-teal rug fills the centre of the frame; at the top edge the wall with the large TV SWITCHED OFF (matte black screen, no light, no reflection) above the low white cabinet; honey parquet around the rug; long sun rays from the left windows across the rug. No tablets, no screens on.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: now standing up proudly in the circle, high-fiving Tudor, closed-lip smile.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: high-fiving Andrei, about to give him his place in the middle, laughing silently, mouth closed.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: sitting cross-legged, laughing silently with shoulders raised and eyes squeezed, mouth closed, his open palm pointing to Andrei.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: hand raised high, laughing silently, mouth closed.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: hand raised high, mouth closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: hand raised high, mouth closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: hand raised high, mouth closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: hand raised high, bouncing on his knees, mouth closed.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: hand raised high, mouth closed.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: hand raised high, mouth closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: hand raised high, mouth closed.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: hand raised high, mouth closed.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: hand raised high, mouth closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same high angle, 24 mm, 2.4 m, rotated 10 degrees clockwise; deep focus.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Tudor and Andrei's high five in the middle of the circle, inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: silly, warm, everybody included, nobody wins or loses.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, tablet, glowing screens, TV switched on, open mouths, children shouting, scoreboard, points.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 13 of 27, 4.6 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 4.6 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 4.6 s from its start.
CAMERA: Slow 10-degree clockwise rotation of the overhead camera over the whole shot.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: circle of children on the rug, Radu in the circle; TV off; Tudor stands up in the middle
- 0.2 s: Tudor swings his right arm from his nose like a trunk and takes heavy, comic elephant steps
- 1.2 s: he lifts the arm-trunk up; cheeks slightly puffed, lips sealed
- 1.6 s: Andrei raises his hand first, high
- 1.8 s: then Sofia, Clara and David
- 2.4 s: everyone else raises a hand; Matei bounces on his knees
- 3.2 s: Radu laughs silently, shoulders up, and points his open palm at Andrei; Andrei stands up proudly
- 4.0 s: Tudor high-fives Andrei and gives him the middle; everyone laughs silently
- 4.6 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: The mime is silent; laughter is silent with closed mouths.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R08 „Apoi, un joc fără ecran, pentru toată grupa. Fără clasamente.” de la 0:42,2 la 0:46,5.
- 🎵 Muzică și efecte: pași „grei” ușor comici ai lui Tudor (bum-bum moale pe covor); foșnet; râsete foarte discrete fără cuvinte (−20 dB); muzica doar ukulele + palme.
- ✂️ Pe ecran și capturi: Textul T06 „Un joc fără ecran · fără clasamente” de la 0:42,4 la 0:46,4, jos pe centru. Tăietură cu „whip” scurt (0,2 s) spre cadrul 14 (trecerea timpului).

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (TUDOR, RADU, ANDREI, SOFIA, EVA, LUCA, DARIA, MATEI, ILINCA, VLAD, CLARA, DAVID, RAREȘ)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] televizorul e STINS (negru mat)
- [ ] nicio tabletă în cadru
- [ ] Tudor mimează cu buzele lipite

---

### CADRUL 14 · 0:46,6 – 0:49,6 (3,0 s) · „17:30, intră Ana”

**Pe scurt:** Lumină aurie de seară; ceasul arată 17:30; Ana intră pe ușă și scoate telefonul; Radu îi face semn din cap.

**Cine vorbește:** NARATOR (din afara cadrului) din 0:48,0. Buze care se mișcă: nimeni. Ana, Radu, Andrei, Sofia, Matei, Clara: ÎNCHISĂ.

**Replica:** NARATOR: R09 „La plecare, dați copilul doar celor de pe listă. Codul de predare confirmă persoana.” începe la 0:48,0 (continuă în cadrele 15–16).

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani), ANDREI (8 ani, clasa a II-a), SOFIA (6 ani, clasa pregătitoare, cea mai mică), MATEI (7 ani, clasa I), CLARA (6 ani, clasa pregătitoare), ANA, mama lui Andrei (34 de ani); Kooli NU apare.

**Atașează la START:** `decor-04-sala-usa-1730.png`, `foaie-radu.png`, `foaie-andrei.png`, `foaie-sofia.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `decor-04-sala-usa-1730.png`, `foaie-ana.png`, `foaie-radu.png`, `foaie-andrei.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 14 of 27, START frame (first frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks (now with only four plain backpacks left: orange, light purple, blue and coral) beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Wide view from inside the room toward the entrance door, at 17:30: the door centred and CLOSED; above it the round clock with only tick marks, minute hand pointing at 6, hour hand between 5 and 6; the coat rack to the right of the door with only four backpacks (orange, light purple, blue, coral); the entrance table on the right with the tablet on its white stand (plain bright green screen); on the left of the frame, out of focus, a round light-wood table with drawing sheets (colourful shapes, no writing); long golden sunbeams across the floor.

PEOPLE IN FRAME (5, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: standing behind the entrance table on the right, looking down at the tablet, calm, lips closed.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: blurred at the round table on the left, drawing, lips closed.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: blurred at the round table, drawing, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: blurred at the round table, drawing, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: blurred at the round table, drawing, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: wide shot, 28 mm lens, camera at 1.5 m, from inside the room, the door centred, static; focus on the door area; the children's table on the left soft.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: the clock at the top and the door in the middle of the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: the calm end of the day, warm and safe.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, numbers on the clock, people talking, waving with open mouth, night darkness, strangers.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 14 of 27, FINAL frame (last frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: the door has opened and Ana has come in; she stands in front of the entrance table taking her phone out of her jeans pocket with a warm closed-lip smile; Radu looks up and nods; Andrei lifts his head toward the door.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: same view: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks (now with only four plain backpacks left: orange, light purple, blue and coral) beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The door is now open behind Ana, letting in cooler outdoor light; clock above (minute hand on 6, hour hand between 5 and 6); entrance table on the right.

PEOPLE IN FRAME (6, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: has just come in and stands in front of the entrance table, her caramel shoulder bag on her shoulder, taking her plain smartphone out of her jeans pocket with her right hand, relaxed eyebrows, a warm closed-lip smile, cooler doorway light on her back.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: behind the entrance table, looking up at Ana and nodding, a closed-lip smile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: blurred at the round table on the left, lifting his head slowly toward the door, lips closed.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: blurred, drawing, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: blurred, drawing, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: blurred, drawing, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: identical static 28 mm wide shot.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: the clock at the top, Ana in the centre of the central vertical 9:16 strip; Radu at its right edge. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: the calm end of the day, warm and safe.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, numbers on the clock, people talking, waving with open mouth, night darkness, strangers.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 14 of 27, 3.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.0 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: golden evening light; the clock reads 17:30
- 0.6 s: the door opens
- 1.2 s: Ana walks in with her bag on her shoulder, looks around the room for her child, closed-lip smile
- 1.8 s: Radu looks up from the tablet, smiles and nods; Ana nods back
- 2.4 s: Ana stops in front of the entrance table and takes her phone out of her jeans pocket with her right hand
- 2.6 s: Andrei slowly lifts his head toward the door
- 3.0 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: No greeting with words; only nods and smiles.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R09 începe la 0:48,0 și continuă în cadrele 15–16 (până la 0:54,1).
- 🎵 Muzică și efecte: 0:46,6 muzica trece în tonuri de seară (pian + ukulele); 0:47,2 clanța și ușa; pași.
- ✂️ Pe ecran și capturi: Textul T07 „17:30” de la 0:46,8 la 0:49,4, sus pe centru. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU, ANDREI, SOFIA, MATEI, CLARA, ANA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] ceasul: limba mare pe 6, limba mică între 5 și 6, fără cifre
- [ ] pe cuier doar 4 ghiozdane (portocaliu, mov-deschis, albastru, corai)
- [ ] în sală doar Andrei, Sofia, Matei, Clara

---

### CADRUL 15 · 0:49,6 – 0:53,4 (3,8 s) · „Codul de predare”

**Pe scurt:** Ana îi arată lui Radu codul de pe telefon; Radu tastează cele 4 cifre pe tabletă și dă din cap.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Ana: ÎNCHISĂ (NU spune codul). Radu: ÎNCHISĂ (NU repetă cifrele). Andrei (fundal): ÎNCHISĂ.

**Replica:** NARATOR: R09 continuă („…Codul de predare confirmă persoana.”).

**În cadru:** ANA, mama lui Andrei (34 de ani), RADU, coordonatorul after-school-ului (32 de ani), ANDREI (8 ani, clasa a II-a); Kooli NU apare.

**Atașează la START:** `decor-04-sala-usa-1730.png`, `foaie-ana.png`, `foaie-radu.png`, `foaie-andrei.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-ana.png`, `foaie-radu.png`, `foaie-andrei.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 15 of 27, START frame (first frame of a 3.8-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks (now with only four plain backpacks left: orange, light purple, blue and coral) beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Side view across the small light-wood entrance table: the tablet on its plain white stand in the centre of the table (plain bright green screen, no reflections), the jar of coloured pencils and the small plant beside it; behind, the softly blurred room in golden light with the round table where the children draw.

PEOPLE IN FRAME (3, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: on the left side of the table in three-quarter profile, standing, holding her phone in her right hand turned toward Radu about 40 cm from him (plain bright green screen), elbow relaxed, her left hand on her bag strap, eyes on Radu, relaxed eyebrows, a closed-lip smile.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: on the right side of the table in three-quarter profile, leaning slightly forward, looking at Ana's phone, his right index finger hovering above the tablet, concentrated eyebrows, lips sealed.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: blurred in the background between them, putting his notebook into his orange backpack, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: two-shot, 50 mm lens, camera at 1.3 m, perpendicular to the table (both profiles, the tablet centred), static; focus on the hands, phone and tablet; Andrei soft behind.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: Ana's phone on the left of the central vertical 9:16 strip, the tablet on its right, their hands between, all inside that strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: calm, precise, reassuring safety check between friendly adults.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, people talking, ID card, UI on screens, phone brand, money, signature on paper.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 15 of 27, FINAL frame (last frame of a 3.8-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Radu looks up and nods; Ana nods back with a closed-lip smile and slides the phone into her jeans pocket; Andrei, blurred, has his backpack on.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks (now with only four plain backpacks left: orange, light purple, blue and coral) beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Side view across the small light-wood entrance table: the tablet on its plain white stand in the centre of the table (plain bright green screen, no reflections), the jar of coloured pencils and the small plant beside it; behind, the softly blurred room in golden light with the round table where the children draw.

PEOPLE IN FRAME (3, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: nodding back at Radu with a closed-lip smile, sliding her phone into her jeans pocket.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: looking up at Ana and nodding, relaxed eyebrows, lips closed.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: blurred in the background, his orange backpack now on his back, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: identical static 50 mm two-shot.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: the tablet and both nodding faces' inner edges inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: calm, precise, reassuring safety check between friendly adults.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, people talking, ID card, UI on screens, phone brand, money, signature on paper.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 15 of 27, 3.8 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.8 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.8 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Ana on the left, Radu on the right, the tablet between them
- 0.2 s: Ana turns her phone toward Radu and holds it about 40 cm from him
- 0.8 s: Radu looks at the phone and taps the tablet once
- 1.4 s: Radu types the first digit with his right index finger, glancing phone to tablet
- 1.8 s: second digit
- 2.2 s: third digit
- 2.6 s: fourth digit
- 3.2 s: Radu looks up at Ana and nods; Ana nods back and puts the phone in her pocket
- 3.8 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Neither of them says the code; lips stay together. In the background Andrei packs and puts his backpack on.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R09 continuă (se termină la 0:54,1, în cadrul 16).
- 🎵 Muzică și efecte: 0:50,4 clic moale; patru clicuri moi la cifre (0:51,0 / 0:51,4 / 0:51,8 / 0:52,2); muzica de seară −12 dB.
- ✂️ Pe ecran și capturi: Pe telefonul Anei: captura C08 (pagina familiei, „🔐 Codurile de predare”, codul de 4 cifre al Anei), în perspectivă, la limita lizibilității. Pe tabletă: captura C07 (fereastra „🚪 Pleacă” la Andrei, lista celor care pot veni după el și câmpul „🔐 Codul de predare (dacă îl are)” completat cifră cu cifră). Textul T08 „🔐 Codul de predare” de la 0:50,0 la 0:53,2, jos pe centru.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (ANA, RADU, ANDREI)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Ana și Radu au fețele exact ca în foile lor
- [ ] nimeni nu mișcă buzele la tastare
- [ ] aceleași 4 cifre în C08 și în C07

---

### CADRUL 16 · 0:53,4 – 0:56,4 (3,0 s) · „Bifa verde”

**Pe scurt:** Prim-plan pe tabletă: apare confirmarea codului; Radu atinge „Notează plecarea”.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Se văd doar mâinile lui Radu; nicio față.

**Replica:** NARATOR: R09 se termină la 0:54,1; R10 „Dacă ceva nu se potrivește, aplicația vă atenționează.” 0:54,6 – 0:57,6 (continuă în cadrul 17).

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani); Kooli NU apare.

**Atașează la START:** `decor-04-sala-usa-1730.png`, `foaie-radu.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 16 of 27, START frame (first frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: insert close-up on the small light-wood entrance table of the after-school room at golden hour: a tablet on a plain white stand (no brand), its screen plain bright green for compositing, completely uniform, no reflections, no UI; the edge of the wooden table; the jar of coloured pencils blurred in a corner; warm golden light from the left.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: ONLY HIS HANDS are visible (his face is NOT in the frame): his right hand above the screen with the index finger hovering, the short green polo sleeve just visible at the edge; his left hand holding the edge of the white stand.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: insert, 85 mm lens, 40 cm from the screen, angled 30 degrees down from above, start position of a slow 5 cm push-in; focus on the screen surface and fingertip; shallow depth of field.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: the tablet screen fills the central vertical 9:16 strip; the hand enters from the right. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: quiet confirmation, safety done right.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, faces, UI on the screen, reflections, six fingers, watch, rings.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 16 of 27, FINAL frame (last frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: the camera is 5 cm closer and the index finger has just tapped the lower part of the green screen and is lifting away.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: insert close-up on the small light-wood entrance table of the after-school room at golden hour: a tablet on a plain white stand (no brand), its screen plain bright green for compositing, completely uniform, no reflections, no UI; the edge of the wooden table; the jar of coloured pencils blurred in a corner; warm golden light from the left.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: ONLY HIS HANDS: the right index finger has just tapped the lower part of the green screen and is lifting away; left hand on the stand; no face in frame.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 85 mm insert, 5 cm closer; focus on the screen and fingertip.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: the tablet screen in the central vertical 9:16 strip, the fingertip near its lower part. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: quiet confirmation, safety done right.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, faces, UI on the screen, reflections, six fingers, watch, rings.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 16 of 27, 3.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.0 s from its start.
CAMERA: Slow push-in of 5 cm over the whole shot.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the index finger hovers above the green screen
- 1.2 s: the finger moves down toward the bottom of the screen
- 2.0 s: it taps once near the bottom
- 2.2 s: it lifts away
- 3.0 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Only hands are visible the whole time.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R09 se termină la 0:54,1; R10 de la 0:54,6 (continuă în cadrul 17, până la 0:57,6).
- 🎵 Muzică și efecte: 0:53,8 un „ding” scurt de confirmare (clopoțel moale); 0:55,4 clic moale.
- ✂️ Pe ecran și capturi: Pe ecranul verde: captura C07 în trei stări: (1) codul tastat, (2) la 0:53,8 „✓ Codul e al persoanei Ana Popescu (mama).” cu numele completat, (3) după „🚪 Notează plecarea” (0:55,4), rândul lui Andrei cu ora 17:31 și „🔐 cu codul de predare”. Fără alt text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] cinci degete la mână, unghii normale
- [ ] nicio față în cadru
- [ ] ecranul verde uniform, fără reflexii

---

### CADRUL 17 · 0:56,4 – 0:59,8 (3,4 s) · „Andrei aleargă la mama”

**Pe scurt:** Andrei aleargă cu ghiozdanul în spate în brațele Anei, care îngenunchează; Sofia îi face cu mâna.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Andrei: ÎNCHISĂ, apoi de la 0:57,2 zâmbet larg cu dinții, NEMIȘCAT. Ana: ÎNCHISĂ, ochii închiși în îmbrățișare. Radu, Sofia, Matei, Clara: ÎNCHISĂ.

**Replica:** NARATOR: R10 continuă, se termină la 0:57,6.

**În cadru:** ANDREI (8 ani, clasa a II-a), ANA, mama lui Andrei (34 de ani), RADU, coordonatorul after-school-ului (32 de ani), SOFIA (6 ani, clasa pregătitoare, cea mai mică), MATEI (7 ani, clasa I), CLARA (6 ani, clasa pregătitoare); Kooli NU apare.

**Atașează la START:** `decor-04-sala-usa-1730.png`, `foaie-andrei.png`, `foaie-ana.png`, `foaie-radu.png`, `foaie-sofia.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-andrei.png`, `foaie-ana.png`, `expresii-andrei.png`, `expresii-ana.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 17 of 27, START frame (first frame of a 3.4-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks (now with only three plain backpacks left: light purple, blue and coral) beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Child-height view into the room at golden hour: in the background a round light-wood table with drawing sheets (colourful shapes, no writing); the entrance table with the tablet in the background right; the coat rack with three backpacks (light purple, blue, coral); long golden sunbeams.

PEOPLE IN FRAME (6, each must look exactly like his or her attached character sheet):
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: running from the round table in the background toward the camera, his orange backpack bouncing on his back, golden backlight on his hair, mouth closed, eyes shining.
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: in the right foreground, kneeling down on one knee, opening her arms wide, a warm closed-lip smile.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: in the background right, behind the entrance table, smiling with closed lips.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: at the round table in the background left, watching Andrei, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: at the round table, watching, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: at the round table, watching, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: 35 mm lens, camera at 1.0 m (child height), Ana in the right foreground, Andrei coming from the depth of the room, follow focus on Andrei; start position of a small 15 cm dolly in.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: the path where Andrei runs and the space where the hug will happen inside the central vertical 9:16 strip; Ana at its right edge. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: tender reunion, safe and happy.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, tears, open mouths, people talking, strangers.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 17 of 27, FINAL frame (last frame of a 3.4-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Andrei is in his kneeling mother's arms, she hugs him with eyes closed, cheek on his head; he grins (still mouth) and waves with his left hand toward Sofia, who waves back; Radu has his hand on his chest; 15 cm closer.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks (now with only three plain backpacks left: light purple, blue and coral) beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Child-height view into the room at golden hour: in the background a round light-wood table with drawing sheets (colourful shapes, no writing); the entrance table with the tablet in the background right; the coat rack with three backpacks (light purple, blue, coral); long golden sunbeams.

PEOPLE IN FRAME (6, each must look exactly like his or her attached character sheet):
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: wrapped in his mother's hug, grinning widely with a STILL mouth showing his missing front tooth, waving with his LEFT hand toward Sofia.
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: kneeling, hugging Andrei, eyes closed, her cheek resting on the top of his head, a warm closed-lip smile.
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: in the background, his right hand on his chest, smiling with closed lips.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: waving to Andrei from the table, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: watching, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: watching, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 35 mm, 15 cm closer, focus on the hug.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: the hug in the centre of the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: tender reunion, safe and happy.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, tears, open mouths, people talking, strangers.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 17 of 27, 3.4 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.4 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.4 s from its start.
CAMERA: Follow focus on Andrei; small 15 cm dolly in at the hug (from 1.2 s).
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Andrei, backpack on, starts running from the round table toward Ana
- 0.6 s: Ana kneels on one knee and opens her arms
- 0.8 s: Andrei grins widely with teeth, still mouth
- 1.0 s: he opens his arms
- 1.2 s: he runs into her arms; she hugs him, closes her eyes, cheek on his head
- 2.0 s: Sofia waves from the table; Andrei waves back with his left hand from the hug
- 2.6 s: Radu puts his hand on his chest, smiling
- 3.4 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: No 'ooh' or 'mom' sounds; only rustling clothes.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R10 până la 0:57,6; după aceea doar muzică.
- 🎵 Muzică și efecte: pași mici de fugă; 0:57,6 la îmbrățișare doar foșnetul hainelor (niciun sunet vocal); muzica de seară se ridică ușor (−10 dB, fără voce după 0:57,6).
- ✂️ Pe ecran și capturi: Fără text. Tăietură simplă spre cadrul 18.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (ANDREI, ANA, RADU, SOFIA, MATEI, CLARA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] pe cuier rămân 3 ghiozdane
- [ ] Ana are ochii închiși în îmbrățișare, gura închisă
- [ ] nimeni nu plânge

---

### CADRUL 18 · 0:59,8 – 1:03,0 (3,2 s) · „Raportul de seară: propunerea”

**Pe scurt:** Radu se așază la o masă goală, bifează pe tabletă și cere propunerea raportului de seară.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu: ÎNCHISĂ, concentrat (NU dictează). Sofia, Matei, Clara (fundal): ÎNCHISĂ.

**Replica:** NARATOR: R11 „Raportul de seară: propunerea vine dintr-o atingere, o citiți și o trimiteți voi.” (1:00,0 – 1:05,7; continuă în cadrul 19)

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani), SOFIA (6 ani, clasa pregătitoare, cea mai mică), MATEI (7 ani, clasa I), CLARA (6 ani, clasa pregătitoare); Kooli NU apare.

**Atașează la START:** `decor-02-sala-mese-1600.png`, `foaie-radu.png`, `foaie-sofia.png`, `copii-toti-12.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`, `expresii-radu.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 18 of 27, START frame (first frame of a 3.2-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks (now with only three plain backpacks left: light purple, blue and coral) beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The right-hand round light-wood table, now cleared: only a tablet on its plain white stand (plain bright green screen, angled 25 degrees toward the camera, no reflections) and a yellow mug; the small chairs pushed under the table; a warm ceiling lamp already on; the last low golden sunlight almost horizontal; in the soft background on the left another round table where three children draw.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: sitting down at the cleared table, placing the tablet on its stand in front of him with both hands, eyes on the screen, lips closed.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: soft background left, drawing, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: soft background left, drawing, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: soft background left, drawing, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: 35 mm lens, camera at 1.1 m, three-quarter angle from Radu's left (tablet visible at 25 degrees), static; focus on Radu and the tablet; background soft.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: Radu and the tablet on the table inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: quiet professional focus at the end of the day.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, robot, AI hologram, glowing sparkles from the tablet, people talking.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 18 of 27, FINAL frame (last frame of a 3.2-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Radu now leans toward the green tablet screen, reading, eyebrows slightly raised in appreciation.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks (now with only three plain backpacks left: light purple, blue and coral) beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. The right-hand round light-wood table, now cleared: only a tablet on its plain white stand (plain bright green screen, angled 25 degrees toward the camera, no reflections) and a yellow mug; the small chairs pushed under the table; a warm ceiling lamp already on; the last low golden sunlight almost horizontal; in the soft background on the left another round table where three children draw.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: leaning toward the green tablet screen, reading, eyebrows slightly raised in appreciation, lips closed.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: soft background, drawing, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: soft background, drawing, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: soft background, drawing, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: identical static 35 mm framing.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: Radu's face and the tablet inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: quiet professional focus at the end of the day.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, robot, AI hologram, glowing sparkles from the tablet, people talking.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 18 of 27, 3.2 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.2 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.2 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Radu sits down at the cleared table and sets the tablet on its stand
- 0.6 s: he taps the screen once with his right index finger (first tick)
- 1.0 s: second tap (second tick)
- 2.0 s: third tap
- 2.4 s: he raises his eyebrows slightly, appreciative, and leans in to read
- 3.2 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: He does not dictate or mouth words.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R11 de la 1:00,0, continuă în cadrul 19 (până la 1:05,7).
- 🎵 Muzică și efecte: clicuri moi la 1:00,4, 1:00,8, 1:01,8; un „sclipit” foarte mic la 1:02,2 (apare propunerea).
- ✂️ Pe ecran și capturi: Pe ecranul verde: captura C09 (fila „🌙 Raportul de seară”, la Andrei: bifele, apoi după „✨ Scrie propunerea”: rândurile pentru părinți, cele două întrebări pentru drum, „Seara, 10 minute acasă”). Textul T09 „🌙 Raportul de seară” de la 1:00,0 la 1:02,8, jos pe centru.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU, SOFIA, MATEI, CLARA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] din tabletă NU ies scântei (Kooli nu apare aici)
- [ ] lampa de tavan e aprinsă de la început
- [ ] Radu nu mișcă buzele

---

### CADRUL 19 · 1:03,0 – 1:06,0 (3,0 s) · „O citește și o trimite”

**Pe scurt:** Prim-plan pe Radu: citește în gând propunerea, dă din cap și o trimite.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu: ÎNCHISĂ, citește în gând (buzele NU se mișcă); la 1:05,2 zâmbet cu buzele lipite.

**Replica:** NARATOR: R11 continuă („…o citiți și o trimiteți voi.”), se termină la 1:05,7.

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani), SOFIA (6 ani, clasa pregătitoare, cea mai mică), MATEI (7 ani, clasa I), CLARA (6 ani, clasa pregătitoare); Kooli NU apare.

**Atașează la START:** `foaie-radu.png`, `expresii-radu.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`, `expresii-radu.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 19 of 27, START frame (first frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room at the end of the day, behind Radu very blurred (warm cream wall, a round table with three children drawing as soft shapes); a warm ceiling lamp; in the lower foreground the blurred top edge of a tablet (white stand, screen not readable); the yellow mug blurred at the right.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: close-up, three-quarter view, sitting, eyes reading the tablet just below frame, lips sealed and still (not mouthing), concentrated eyebrows, warm ceiling light and last golden sunlight on his left cheek.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: very blurred shape in the far background, drawing, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: very blurred shape, drawing.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: very blurred shape, drawing.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: close-up, 65 mm lens, at Radu's seated eye level (1.15 m), from behind the tablet, three-quarter view, static; the tablet edge blurred in the lower third; focus on his eyes; very shallow depth of field.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: Radu's face in the upper part and the tablet edge at the bottom of the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: satisfaction; the adult is in control, nothing goes out on its own.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, lips moving while reading, talking, UI visible, readable screen.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 19 of 27, FINAL frame (last frame of a 3.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Radu leans back slightly with a satisfied closed-lip smile, his right hand lifting away from the tablet edge.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room at the end of the day, behind Radu very blurred (warm cream wall, a round table with three children drawing as soft shapes); a warm ceiling lamp; in the lower foreground the blurred top edge of a tablet (white stand, screen not readable); the yellow mug blurred at the right.

PEOPLE IN FRAME (4, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: leaning back slightly against his chair with a satisfied closed-lip smile, relaxed eyebrows, his right hand lifting away from the tablet edge at the bottom of the frame.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: very blurred in the background.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: very blurred in the background.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: very blurred in the background.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: identical static 65 mm close-up.

LIGHTING: golden hour, about 17:30. Key: very low golden sun 3500 K from frame left, almost horizontal, long warm sunbeams stretching across the floor; fill: warm ceiling light 3200 K at low intensity; rim: strong golden backlight on hair; the room feels calm and amber, shadows soft and long, never black.

COLOUR GRADE: amber golden-hour grade, warm highlights, soft peach mid-tones, gentle contrast, slightly lifted shadows.

COMPOSITION: Radu's face and his hand leaving the tablet inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: satisfaction; the adult is in control, nothing goes out on its own.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, lips moving while reading, talking, UI visible, readable screen.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 19 of 27, 3.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.0 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: close-up on Radu, the tablet edge blurred at the bottom
- 0.2 s: his eyes read left to right, line by line (three lines); lips do not move
- 1.2 s: he nods slowly in agreement
- 1.6 s: his right hand enters the frame at the bottom
- 2.0 s: his index finger taps the tablet
- 2.2 s: he breathes out briefly through his nose, satisfied; closed-lip smile
- 2.4 s: he leans back against the chair
- 3.0 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Silent reading: absolutely no lip movement.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R11 continuă până la 1:05,7.
- 🎵 Muzică și efecte: 1:05,0 clic moale + un „fâșșș” scurt de trimitere (ca un avion de hârtie); muzica −12 dB.
- ✂️ Pe ecran și capturi: Marginea tabletei din prim-plan rămâne neclară (fără captură lizibilă; dacă se vede ecranul, captura C09 după „📤 Trimite toate rapoartele gata”, estompată). Textul T10 „Nimic nu se trimite singur” de la 1:03,4 la 1:05,8, jos pe centru. Fondu scurt (0,3 s) spre casă (cadrul 20).

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU, SOFIA, MATEI, CLARA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] buzele lui Radu nemișcate la citit
- [ ] fața lui Radu identică cu foaia lui

---

### CADRUL 20 · 1:06,0 – 1:09,6 (3,6 s) · „Acasă: ziua lui Andrei”

**Pe scurt:** Seara, pe canapea: Ana primește raportul pe telefon, i-l arată lui Andrei și îl mângâie pe păr.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Ana: ÎNCHISĂ (NU citește cu voce tare). Andrei: ÎNCHISĂ, zâmbet cu buzele lipite.

**Replica:** NARATOR: R12 „Acasă, părinții primesc ziua copilului: temele, două întrebări pentru drum și zece minute împreună.” (1:06,2 – 1:12,3; continuă în cadrul 21)

**În cadru:** ANA, mama lui Andrei (34 de ani), ANDREI (8 ani, clasa a II-a); Kooli NU apare.

**Atașează la START:** `decor-07-acasa-canapea-seara.png`, `foaie-ana.png`, `foaie-andrei.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-ana.png`, `foaie-andrei.png`, `expresii-ana.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 20 of 27, START frame (first frame of a 3.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: a warm Romanian family living room in the evening: a light-grey sofa with yellow cushions, a round soft rug, a floor lamp on the left, a small table lamp on the right, green plants, a window behind with deep blue evening sky, a low coffee table; Andrei's plain orange backpack on the floor beside the sofa; a plain smartphone (dark-grey case, no brand) lying on the sofa armrest; no TV on, no text anywhere.

PEOPLE IN FRAME (2, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: on the left of the sofa, sitting relaxed with her legs tucked under her, looking toward the armrest where the phone has just lit up with a plain bright green screen, a closed-lip smile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: on the right next to her, leafing through a picture book with drawings of animals (no letters), lips closed, calm.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: 35 mm lens, camera at 1.0 m, frontal to the sofa, slightly from the right (15 degrees), start position of a slow 10 cm dolly in; focus on both faces.

LIGHTING: evening at home, 3200 K. Key: warm floor lamp from frame left; fill: a small warm table lamp on frame right; the window behind shows deep blue evening sky (about 8000 K, dim); soft, cosy, low contrast, gentle shadows.

COLOUR GRADE: cosy amber evening grade, soft contrast, deep blue window as the only cool tone.

COMPOSITION: Ana and Andrei on the sofa with the phone between them inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: cosy, connected, the day shared.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, reading aloud, TV on, phone brand, letters in the book, child alone with the phone.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 20 of 27, FINAL frame (last frame of a 3.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Ana holds the phone (green screen) turned toward Andrei, who leans on her shoulder; she strokes his hair with her left hand; both smile with closed lips; 10 cm closer.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: a warm Romanian family living room in the evening: a light-grey sofa with yellow cushions, a round soft rug, a floor lamp on the left, a small table lamp on the right, green plants, a window behind with deep blue evening sky, a low coffee table; Andrei's plain orange backpack on the floor beside the sofa; a plain smartphone (dark-grey case, no brand) lying on the sofa armrest; no TV on, no text anywhere.

PEOPLE IN FRAME (2, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: holding the phone (plain bright green screen) turned toward Andrei with her right hand, stroking his hair with her left hand, a warm closed-lip smile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: leaning against her shoulder, looking at the phone with big eyes, a warm closed-lip smile, the picture book on his lap.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 35 mm angle, 10 cm closer.

LIGHTING: evening at home, 3200 K. Key: warm floor lamp from frame left; fill: a small warm table lamp on frame right; the window behind shows deep blue evening sky (about 8000 K, dim); soft, cosy, low contrast, gentle shadows.

COLOUR GRADE: cosy amber evening grade, soft contrast, deep blue window as the only cool tone.

COMPOSITION: both faces and the phone inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: cosy, connected, the day shared.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, reading aloud, TV on, phone brand, letters in the book, child alone with the phone.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 20 of 27, 3.6 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.6 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.6 s from its start.
CAMERA: Slow dolly in of 10 cm over the whole shot.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: evening living room; Ana on the sofa, Andrei leafing through a picture book
- 0.2 s: the phone on the armrest lights up
- 0.8 s: Ana picks it up and reads; her eyebrows lift, closed-lip smile
- 1.8 s: she turns the phone toward Andrei; he leans in, eyes wide
- 2.6 s: she strokes his hair with her left hand; he snuggles against her shoulder
- 3.6 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: She does not read aloud.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R12 de la 1:06,2, continuă în cadrul 21 (până la 1:12,3).
- 🎵 Muzică și efecte: 1:06,0 muzica: doar pian + xilofon, foarte cald; 1:06,2 „ding” moale.
- ✂️ Pe ecran și capturi: Pe telefon: captura C10 (notificarea „🌙 Ziua lui Andrei la after-school” și, la 1:07,8, cardul „🌙 Ziua de azi la after-school”: rândurile animatorului, cele două întrebări, „Seara, 10 minute acasă”). Fără alt text.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (ANA, ANDREI)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] același hanorac albastru la Andrei, același pulover verde-salvie la Ana
- [ ] cartea are doar desene, fără litere

---

### CADRUL 21 · 1:09,6 – 1:13,2 (3,6 s) · „Zece minute împreună”

**Pe scurt:** La masa din sufragerie, Andrei numără nasturi cu mama; la zece ridică brațele, mama bate din palme.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Andrei: ÎNCHISĂ (numără pe degete, nu cu buzele); de la 1:12,0 zâmbet larg cu dinții, NEMIȘCAT. Ana: ÎNCHISĂ, râde fără sunet la 1:12,2.

**Replica:** NARATOR: R12 continuă („…și zece minute împreună.”), se termină la 1:12,3.

**În cadru:** ANDREI (8 ani, clasa a II-a), ANA, mama lui Andrei (34 de ani); Kooli NU apare.

**Atașează la START:** `decor-08-acasa-masa-seara.png`, `foaie-ana.png`, `foaie-andrei.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-ana.png`, `foaie-andrei.png`, `expresii-andrei.png`, `expresii-ana.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 21 of 27, START frame (first frame of a 3.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the corner of the same warm living room in the evening: a wooden dining table with four wooden chairs under a warm pendant lamp; on the table a pile of colourful buttons (yellow, blue, warm red, green), three small white bowls and Ana's mug of tea; behind, a window with deep blue evening sky and a plant; no screens, no papers, no written numbers.

PEOPLE IN FRAME (2, each must look exactly like his or her attached character sheet):
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: on the left side of the table, kneeling on his chair to reach well, dropping colourful buttons one by one into a small white bowl with his right hand, counting on the fingers of his left hand, eyes on the buttons, concentrated eyebrows, lips closed (counting silently).
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: on the right side of the table, sitting, watching him proudly, eyebrows raised, a closed-lip smile.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: 40 mm lens, camera at 1.2 m, side-on to the table (Andrei on the left, Ana on the right), angled 15 degrees down so the buttons are visible, static; focus on the hands and faces.

LIGHTING: evening at home, 3200 K. Key: a warm pendant lamp right above the dining table (top light, soft); fill: dim warm spill from the living room behind; the window in the background is deep evening blue; cosy pool of light on the table.

COLOUR GRADE: cosy amber evening grade, warm pool of light on the table, deep blue window in the background.

COMPOSITION: their hands on the table and their two faces inside the central vertical 9:16 strip (they sit close to its edges). The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: simple shared joy, ten minutes that matter.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, lips counting aloud, screens on the table, homework sheets, numbers written, tablet, phone.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 21 of 27, FINAL frame (last frame of a 3.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Andrei throws both arms up in triumph with a wide still grin (missing front tooth); Ana claps softly and laughs silently with her mouth closed.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the corner of the same warm living room in the evening: a wooden dining table with four wooden chairs under a warm pendant lamp; on the table a pile of colourful buttons (yellow, blue, warm red, green), three small white bowls and Ana's mug of tea; behind, a window with deep blue evening sky and a plant; no screens, no papers, no written numbers.

PEOPLE IN FRAME (2, each must look exactly like his or her attached character sheet):
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: throwing both arms up in triumph, a wide STILL grin with teeth showing his missing front tooth, eyes on Ana.
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: clapping softly, laughing silently: shoulders raised, eyes squeezed into happy crescents, mouth CLOSED.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: identical static 40 mm framing.

LIGHTING: evening at home, 3200 K. Key: a warm pendant lamp right above the dining table (top light, soft); fill: dim warm spill from the living room behind; the window in the background is deep evening blue; cosy pool of light on the table.

COLOUR GRADE: cosy amber evening grade, warm pool of light on the table, deep blue window in the background.

COMPOSITION: Andrei's raised arms and Ana's clapping hands inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: simple shared joy, ten minutes that matter.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, lips counting aloud, screens on the table, homework sheets, numbers written, tablet, phone.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 21 of 27, 3.6 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.6 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.6 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the table: buttons, three bowls; Andrei and Ana face each other
- 0.4 s: Andrei drops buttons into a bowl one by one, counting on his left-hand fingers without moving his lips
- 1.2 s: Ana pushes another little pile toward him and holds up ten fingers (two open palms), questioning
- 1.8 s: Andrei drops the last button, looks at her and holds up two open palms too: ten
- 2.4 s: Andrei throws both arms up in triumph, wide still grin with teeth
- 2.6 s: Ana claps softly twice and laughs silently, mouth closed
- 3.6 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: Counting is done with fingers, never with lips.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R12 continuă până la 1:12,3.
- 🎵 Muzică și efecte: clinchet moale de nasturi în bol (ritmic); 1:12,2 două bătăi din palme încete; pian + xilofon.
- ✂️ Pe ecran și capturi: Textul T11 „10 minute împreună, acasă” de la 1:09,8 la 1:13,0, jos pe centru. Tăietură simplă spre birou (cadrul 22).

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (ANDREI, ANA)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] nicio cifră scrisă pe masă
- [ ] Andrei numără cu degetele, nu cu buzele
- [ ] Ana râde cu gura închisă

---

### CADRUL 22 · 1:13,2 – 1:17,8 (4,6 s) · „La birou: încasările și opționalele”

**Pe scurt:** În biroul after-school-ului, la amurg, Radu derulează pe laptop încasările lunii și deschide opționalele.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu: ÎNCHISĂ, calm (NU vorbește, NU bea).

**Replica:** NARATOR: „La birou: încasările lunii, cu opționalele și reducerea pentru frați.” (R13, 1:13,4 – 1:17,7)

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani); Kooli NU apare.

**Atașează la START:** `decor-06-biroul-after-school.png`, `foaie-radu.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`, `expresii-radu.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 22 of 27, START frame (first frame of a 4.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the small tidy office of the after-school centre, a little room next to the main room, at dusk: a clean white desk, an open unbranded laptop whose screen is plain bright green for compositing (no UI, no reflections) facing the camera at 25 degrees, three coloured folders (yellow, blue, green, no labels), a yellow mug, a small plant, a warm desk lamp on the right; a window on the left with blue dusk sky; cream walls; no posters, no text.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: sitting upright behind the laptop in three-quarter view, his right hand on the touchpad, his left hand beside the yellow mug, eyes on the screen, calm concentrated eyebrows, lips closed, a cool blue dusk rim on his left shoulder.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: 35 mm lens, camera at 1.2 m, three-quarter angle from the right of the laptop (screen at 25 degrees to camera, Radu behind it), start position of a slow 10 cm push-in; focus on Radu and the screen.

LIGHTING: early evening, dusk. Key: warm desk lamp 3200 K from frame right; cool rim: blue dusk daylight 7000 K through the window on frame left, outlining the shoulder; low warm ambient; cosy contrast, shadows soft, never black.

COLOUR GRADE: warm lamp tones against a cool blue dusk window, gentle teal-and-amber contrast, clean.

COMPOSITION: the laptop screen in the centre of the central vertical 9:16 strip, Radu's face above and slightly right of it, still inside the strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: calm control, the month is in order.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, cash, banknotes, credit cards, payment terminal, laptop brand, drinking, talking, calculator.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 22 of 27, FINAL frame (last frame of a 4.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Radu leans back a little with his hands clasped on the desk and a calm closed-lip smile; 10 cm closer.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the small tidy office of the after-school centre, a little room next to the main room, at dusk: a clean white desk, an open unbranded laptop whose screen is plain bright green for compositing (no UI, no reflections) facing the camera at 25 degrees, three coloured folders (yellow, blue, green, no labels), a yellow mug, a small plant, a warm desk lamp on the right; a window on the left with blue dusk sky; cream walls; no posters, no text.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: leaning back a little with his hands clasped on the desk, eyes on the green laptop screen, relaxed eyebrows, a calm closed-lip smile.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 35 mm angle, 10 cm closer.

LIGHTING: early evening, dusk. Key: warm desk lamp 3200 K from frame right; cool rim: blue dusk daylight 7000 K through the window on frame left, outlining the shoulder; low warm ambient; cosy contrast, shadows soft, never black.

COLOUR GRADE: warm lamp tones against a cool blue dusk window, gentle teal-and-amber contrast, clean.

COMPOSITION: the laptop screen and Radu's face inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: calm control, the month is in order.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, cash, banknotes, credit cards, payment terminal, laptop brand, drinking, talking, calculator.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 22 of 27, 4.6 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 4.6 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 4.6 s from its start.
CAMERA: Slow push-in of 10 cm over the whole shot.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Radu at the desk, laptop open; blue dusk at the window
- 0.2 s: he scrolls on the touchpad with two fingers
- 1.4 s: he stops, looks carefully at one line and nods
- 1.8 s: he clicks once on the touchpad
- 3.0 s: he leans back a little, hands clasped on the desk, calm closed-lip smile
- 4.6 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: He does not drink from the mug.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R13 „La birou: încasările lunii, cu opționalele și reducerea pentru frați.” de la 1:13,4 la 1:17,7.
- 🎵 Muzică și efecte: 1:15,0 clic de touchpad; 1:13,2 revine ritmul întreg al muzicii (−12 dB).
- ✂️ Pe ecran și capturi: Pe ecranul laptopului: captura C11 („💳 Încasările”, tabelul lunii închise, cu „De plată”, „Plătit”, „Rest”; FĂRĂ butonul „🧾 Pentru facturare (SmartBill, Oblio)”), apoi de la 1:15,0 captura C12 („📚 Opționalele”: Engleză prin joc, Șah, Robotică, Dans, cu prețul pe lună). Textul T12 „💳 Încasările · 📚 Opționalele · reducerea pentru frați” de la 1:13,6 la 1:17,6, jos pe centru (pe două rânduri în 9:16).

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] laptopul nu are marcă
- [ ] nu apar bani, carduri, terminale
- [ ] dosarele nu au etichete scrise

---

### CADRUL 23 · 1:17,8 – 1:21,0 (3,2 s) · „Codul pentru familiile de acasă”

**Pe scurt:** Peste umărul lui Radu: ecranul laptopului cu cardul „Familiile acasă”; Radu arată codul cu degetul.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Radu se vede doar de spate (ceafa, umărul, mâna); gura nu se vede.

**Replica:** NARATOR: R14 „Iar codul vostru aduce familiile în aplicația de acasă și vă aduce credite.” (1:18,0 – 1:23,7; continuă în cadrul 24)

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani); Kooli NU apare.

**Atașează la START:** `decor-06-biroul-after-school.png`, `foaie-radu.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-radu.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 23 of 27, START frame (first frame of a 3.2-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school office at dusk: a clean white desk, an open unbranded laptop whose plain bright green screen (no UI, no reflections) fills about 60 percent of the frame, a warm desk lamp lighting the desk, the yellow mug blurred on the left, a hint of blue dusk in the upper-left corner.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: seen from behind over his RIGHT shoulder: only the back of his short light-brown hair, his right shoulder in the green polo and his right hand on the touchpad are visible; his face is NOT visible; head tilted slightly toward the screen.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: over-the-shoulder, 50 mm lens, camera at 1.3 m behind Radu's right shoulder, start position of a slow 15 cm push-in toward the screen; focus on the screen.

LIGHTING: early evening, dusk. Key: warm desk lamp 3200 K from frame right; cool rim: blue dusk daylight 7000 K through the window on frame left, outlining the shoulder; low warm ambient; cosy contrast, shadows soft, never black.

COLOUR GRADE: warm lamp tones against a cool blue dusk window, gentle teal-and-amber contrast, clean.

COMPOSITION: the laptop screen inside the central vertical 9:16 strip; Radu's shoulder at the right edge. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: proud, a bridge to families at home.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, face visible, UI on the screen, laptop brand, readable text.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 23 of 27, FINAL frame (last frame of a 3.2-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: the camera is 15 cm closer and Radu's right index finger points at the middle of the green screen without touching it.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school office at dusk: a clean white desk, an open unbranded laptop whose plain bright green screen (no UI, no reflections) fills about 60 percent of the frame, a warm desk lamp lighting the desk, the yellow mug blurred on the left, a hint of blue dusk in the upper-left corner.

PEOPLE IN FRAME (1, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: from behind over his right shoulder, face not visible, his right index finger pointing at the middle of the green screen without touching it.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: same 50 mm over-the-shoulder, 15 cm closer to the screen.

LIGHTING: early evening, dusk. Key: warm desk lamp 3200 K from frame right; cool rim: blue dusk daylight 7000 K through the window on frame left, outlining the shoulder; low warm ambient; cosy contrast, shadows soft, never black.

COLOUR GRADE: warm lamp tones against a cool blue dusk window, gentle teal-and-amber contrast, clean.

COMPOSITION: the screen centre and the pointing fingertip inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: proud, a bridge to families at home.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, face visible, UI on the screen, laptop brand, readable text.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 23 of 27, 3.2 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.2 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.2 s from its start.
CAMERA: Slow push-in of 15 cm toward the screen over the whole shot.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: over Radu's right shoulder, the green screen fills most of the frame
- 0.2 s: he scrolls up on the touchpad
- 1.2 s: the scrolling stops
- 1.6 s: he points with his right index finger at the middle of the screen, without touching it
- 2.6 s: he pulls his hand back, his shoulder relaxes
- 3.2 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
NOTE: His face stays hidden the whole time.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R14 de la 1:18,0, continuă în cadrul 24 (până la 1:23,7).
- 🎵 Muzică și efecte: un „ting” de xilofon la 1:19,4 (codul).
- ✂️ Pe ecran și capturi: Pe ecranul laptopului: captura C13 (prima pagină a portalului, cardul „📲 Familiile acasă, în aplicația sKOOLplay”, cu codul GHIOZDANUL30, câte familii s-au conectat, câte au venit prin after-school și câte credite). Fără alt text (T13 vine în cadrul 24). Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] fața lui Radu NU se vede
- [ ] degetul nu atinge ecranul

---

### CADRUL 24 · 1:21,0 – 1:24,6 (3,6 s) · „Și acasă, în aplicația sKOOLplay”

**Pe scurt:** Acasă, seara: Ana și Andrei pe canapea, cu tableta; Andrei arată spre ecran, apoi se privesc zâmbind.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Ana: ÎNCHISĂ, zâmbet cu buzele lipite. Andrei: ÎNCHISĂ; la 1:23,4 zâmbet larg cu dinții, NEMIȘCAT.

**Replica:** NARATOR: R14 continuă („…și vă aduce credite.”), se termină la 1:23,7.

**În cadru:** ANA, mama lui Andrei (34 de ani), ANDREI (8 ani, clasa a II-a); Kooli NU apare.

**Atașează la START:** `decor-07-acasa-canapea-seara.png`, `foaie-ana.png`, `foaie-andrei.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `foaie-ana.png`, `foaie-andrei.png`, `expresii-andrei.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 24 of 27, START frame (first frame of a 3.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the same warm living room in the evening: light-grey sofa with yellow cushions, floor lamp on the left, plants, deep blue window behind, the low coffee table with the animal picture book lying on it; a plain unbranded tablet on Ana's knees, its screen plain bright green (no UI, no reflections) angled about 20 degrees toward the camera.

PEOPLE IN FRAME (2, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: on the left of the sofa, holding the tablet on her knees with her left hand, her right index finger about to touch the screen, a closed-lip smile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: on the right, his head leaning on her shoulder, looking at the screen, lips closed.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: 40 mm lens, camera at 1.0 m, frontal to the sofa, slightly from above (10 degrees), static; focus on the faces and the tablet.

LIGHTING: evening at home, 3200 K. Key: warm floor lamp from frame left; fill: a small warm table lamp on frame right; the window behind shows deep blue evening sky (about 8000 K, dim); soft, cosy, low contrast, gentle shadows.

COLOUR GRADE: cosy amber evening grade, soft contrast, deep blue window as the only cool tone.

COMPOSITION: the tablet in Ana's hands and both faces inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: warm family moment, together with the screen (never a child alone with it).

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, child alone with the tablet, UI on the screen, tablet brand, talking.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 24 of 27, FINAL frame (last frame of a 3.6-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: mother and son now look at each other: Andrei grins with a still mouth (missing front tooth), Ana smiles with closed lips; the tablet still on her knees.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the same warm living room in the evening: light-grey sofa with yellow cushions, floor lamp on the left, plants, deep blue window behind, the low coffee table with the animal picture book lying on it; a plain unbranded tablet on Ana's knees, its screen plain bright green (no UI, no reflections) angled about 20 degrees toward the camera.

PEOPLE IN FRAME (2, each must look exactly like his or her attached character sheet):
- ANA, Andrei's mother: a 34-year-old Romanian woman, about 1.65 m tall, wavy chestnut hair to the shoulders, warm brown eyes, fair warm skin, a natural look with no flashy make-up, wearing a loose sage-green knitted sweater (#A3B18A), blue jeans and plain white sneakers; no jewellery; when she carries it, a plain caramel-brown leather shoulder bag with no logo; her smartphone is plain, with a dark-grey case and no brand. IN THIS FRAME: turned toward Andrei, smiling at him with closed lips, the tablet still on her knees.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: looking up at his mother with a wide STILL grin showing his missing front tooth.

KOOLI: Kooli does NOT appear in this shot: no blue flame character, no mascot, no magic sparkles anywhere.

CAMERA: identical static 40 mm framing.

LIGHTING: evening at home, 3200 K. Key: warm floor lamp from frame left; fill: a small warm table lamp on frame right; the window behind shows deep blue evening sky (about 8000 K, dim); soft, cosy, low contrast, gentle shadows.

COLOUR GRADE: cosy amber evening grade, soft contrast, deep blue window as the only cool tone.

COMPOSITION: both faces looking at each other and the tablet inside the central vertical 9:16 strip. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: warm family moment, together with the screen (never a child alone with it).

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli, blue flame character, mascot, sparkles, magic effects, child alone with the tablet, UI on the screen, tablet brand, talking.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 24 of 27, 3.6 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.6 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.6 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Ana on the sofa with the tablet on her knees, Andrei leaning on her shoulder
- 0.6 s: Ana taps the screen once
- 1.4 s: Andrei points at the screen, eyes wide
- 2.4 s: they look at each other; Andrei grins widely with teeth, still; Ana smiles with closed lips
- 3.6 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. No lip movement, no mouthing, no speech gestures.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing, text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R14 continuă până la 1:23,7.
- 🎵 Muzică și efecte: 1:21,6 clic moale; muzica urcă spre final.
- ✂️ Pe ecran și capturi: Pe tabletă: captura C14 (aplicația pentru familii, zona părintelui: cardul lui Andrei cu butonul „🎒 After-school” și ultimul raport de seară cu „🏡 Seara, 10 minute acasă”). Textul T13 „1 credit = o familie venită prin voi, cu abonament plătit” de la 1:21,2 la 1:24,4, jos pe centru, corp mai mic (70%). Tăietură simplă spre cadrul 25.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli NU apare (nici scântei, nici mascotă)
- [ ] nimeni nu mișcă buzele în video
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (ANA, ANDREI)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] aceeași canapea, aceleași perne galbene ca în cadrul 20
- [ ] copilul nu e singur cu tableta

---

### CADRUL 25 · 1:24,6 – 1:28,6 (4,0 s) · „Teme făcute, copii veseli, părinți liniștiți!”

**Pe scurt:** Tabloul de final în sală: Kooli pe masa de la intrare, Radu și cei 12 copii în spatele lui fac cu mâna.

**Cine vorbește:** KOOLI (în cadru). Buze care se mișcă: Kooli (1:25,0 – 1:28,0). Radu: ÎNCHISĂ, zâmbet larg cu buzele lipite. Andrei, Sofia, Tudor: zâmbete late cu dinții, NEMIȘCATE. Ceilalți nouă copii: ÎNCHISĂ.

**Replica:** KOOLI: „Teme făcute, copii veseli, părinți liniștiți!” (R15, 1:25,0 – 1:28,0)

**În cadru:** RADU, coordonatorul after-school-ului (32 de ani), ANDREI (8 ani, clasa a II-a), SOFIA (6 ani, clasa pregătitoare, cea mai mică), TUDOR (10 ani, clasa a IV-a, cel mai înalt), EVA (7 ani, clasa I), LUCA (9 ani, clasa a III-a), DARIA (9 ani, clasa a III-a), MATEI (7 ani, clasa I), ILINCA (10 ani, clasa a IV-a), VLAD (8 ani, clasa a II-a), CLARA (6 ani, clasa pregătitoare), DAVID (10 ani, clasa a IV-a), RAREȘ (8 ani, clasa a II-a); **Kooli**.

**Atașează la START:** `kooli.png` (din `docs/reclame/referinte/`), `decor-01-sala-usa-1600.png`, `foaie-radu.png`, `copii-toti-12.png`, `foaie-andrei.png`, `foaie-sofia.png`, `foaie-tudor.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `kooli.png` (din `docs/reclame/referinte/`), `foaie-radu.png`, `copii-toti-12.png`.

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 25 of 27, START frame (first frame of a 4.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks, full of colourful plain backpacks, beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Warm afternoon light (this is the closing group picture). The small light-wood entrance table in the foreground centre with the tablet on its white stand to the LEFT of Kooli in the frame (viewer's left), its screen dark and switched off; behind it Radu and the 12 children standing in a semicircle with their backpacks at their feet; the windows with autumn trees on the left; the full coat rack.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: standing in the centre directly behind Kooli, a wide closed-lip smile, arms relaxed.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: front row next to Radu, a wide STILL grin with teeth (missing front tooth), not talking.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: front row next to Radu, a wide STILL smile with teeth, not talking.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: front row next to Radu, a wide STILL smile with teeth, not talking.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: back semicircle, closed-lip smile.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: back semicircle, closed-lip smile.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: back semicircle, closed-lip smile.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: back semicircle, closed-lip smile.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: back semicircle, closed-lip smile.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: back semicircle, closed-lip smile.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: back semicircle, closed-lip smile.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: back semicircle, closed-lip smile.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: back semicircle, closed-lip smile.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli stands on the entrance table facing the camera, his RIGHT thumb up, mouth open mid-word with the pink tongue (talking), small eyebrows up, flame flickering; his soft blue glow rims the faces of the front row.

CAMERA: 28 mm lens, camera at 1.0 m (Kooli's level), 1.5 m from the table, start position of a slow 20 cm dolly back that opens up the group; deep focus, Kooli sharpest.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Kooli and Radu's face on the vertical centre line, inside the central 9:16 strip (Kooli lower centre, Radu above him); the children spread to both sides. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: happy, proud finale, a warm family photo.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, children singing, cheering with open mouths.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 25 of 27, FINAL frame (last frame of a 4.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Kooli floats 3 cm up with both hands on his belly and happy closed eyes; everybody behind waves with closed-mouth or still smiles; Radu's hand on Andrei's shoulder; camera 20 cm further back.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: the after-school room: a warm, tidy, cosy room with warm cream walls (#F6EBD9), a honey-coloured light-wood parquet floor, large white-framed windows on the left-hand wall with autumn trees with yellow leaves outside, three round light-wood tables each with four small light-wood chairs, a low light-wood bookshelf with colourful picture books (plain spines, no letters), a wooden coat rack with 12 hooks, full of colourful plain backpacks, beside the light-wood entrance door, a sage-green doormat in front of the door, a small light-wood entrance table (80 cm high) next to the door holding a tablet on a plain white stand, a jar of coloured pencils and a small potted plant, a round mustard-and-teal rug in front of a large wall-mounted flat TV with a thin black frame and no brand, above a low white cabinet (60 cm high), and a round wall clock with only tick marks and no numbers above the door; no posters with writing, no signs, no flags, no religious items, no holiday decorations. Warm afternoon light (this is the closing group picture). The small light-wood entrance table in the foreground centre with the tablet on its white stand to the LEFT of Kooli in the frame (viewer's left), its screen dark and switched off; behind it Radu and the 12 children standing in a semicircle with their backpacks at their feet; the windows with autumn trees on the left; the full coat rack.

PEOPLE IN FRAME (13, each must look exactly like his or her attached character sheet):
- RADU, the after-school coordinator: a 32-year-old Romanian man, about 1.80 m tall, slim and fit, short neatly cut light-brown (chestnut) hair, warm brown eyes, fair warm skin, clean-shaven, a wide friendly smile, wearing a plain mid-green polo shirt (#3E9B57) with short sleeves and no logo, dark charcoal chino trousers and plain dark-brown shoes; no watch, no jewellery, no lanyard, no name badge. IN THIS FRAME: his hand resting on Andrei's shoulder, a wide closed-lip smile.
- ANDREI: an 8-year-old Romanian boy (2nd grade), about 1.28 m tall, messy tousled chestnut hair, warm brown eyes, round cheeks, fair skin, one upper front tooth missing (visible only when he grins widely), wearing a plain medium-blue hoodie with no print, grey joggers and white sneakers; his backpack is plain orange with no logo. IN THIS FRAME: waving at the camera, wide still grin, mouth not moving.
- SOFIA: a 6-year-old Romanian girl (preparatory class), the smallest child, about 1.15 m tall, curly black hair gathered in one big puffy ponytail with a yellow scrunchie, dark-brown eyes, light olive skin, round cheeks, wearing a soft pink cardigan over a plain white T-shirt, light-blue jeans and pink sneakers; her backpack is plain light purple with no logo. IN THIS FRAME: waving at the camera, wide still smile.
- TUDOR: a 10-year-old Romanian boy (4th grade), the tallest child, about 1.42 m tall, short blond hair, blue-grey eyes, fair skin, thin RECTANGULAR dark-green glasses (not round, not yellow, nothing like Kooli's), wearing a plain orange crew-neck sweater, navy trousers and grey sneakers; his backpack is plain green with no logo. IN THIS FRAME: waving at the camera, wide still smile.
- EVA: a 7-year-old girl, about 1.22 m tall, two braided auburn (red-brown) plaits, green eyes, fair skin with a few freckles, a plain mint-green dress over grey leggings, white shoes. IN THIS FRAME: waving, lips closed.
- LUCA: a 9-year-old boy, about 1.34 m tall, very short black buzz-cut hair, dark-brown eyes, light olive skin, a plain warm-red track jacket (soft warm red, not aggressive) zipped up, dark-grey trousers, black sneakers. IN THIS FRAME: waving, lips closed.
- DARIA: a 9-year-old girl, about 1.33 m tall, long straight black hair down her back, dark eyes, fair skin, a plain bright warm-yellow sweater, dark-blue jeans, white sneakers. IN THIS FRAME: waving, lips closed.
- MATEI: a 7-year-old boy, about 1.22 m tall, curly ginger hair, light-blue eyes, very fair freckled skin, a navy-and-white horizontally striped T-shirt, khaki trousers, navy sneakers; his backpack is plain blue. IN THIS FRAME: waving, mid-hop, lips closed.
- ILINCA: a 10-year-old girl, about 1.40 m tall, chestnut hair cut in a chin-length bob, hazel eyes, fair skin, a plain turquoise cardigan over a white top, grey skirt with dark tights, brown shoes. IN THIS FRAME: waving, lips closed.
- VLAD: an 8-year-old boy, about 1.28 m tall, spiky light-brown hair, blue eyes, fair skin, a plain heather-grey hoodie, dark jeans, white sneakers. IN THIS FRAME: waving, lips closed.
- CLARA: a 6-year-old girl, about 1.16 m tall, two short blonde pigtails, blue eyes, rosy fair skin, a plain coral dress over white tights, red-brown shoes; her backpack is plain coral. IN THIS FRAME: waving, lips closed.
- DAVID: a 10-year-old boy, about 1.40 m tall, short black hair, dark-brown eyes, medium olive skin, a plain olive-green button shirt, beige trousers, brown sneakers. IN THIS FRAME: waving, lips closed.
- RARES: an 8-year-old boy, about 1.27 m tall, wavy chestnut hair, brown eyes, fair skin, a plain mustard sweater, dark-blue jeans, grey sneakers. IN THIS FRAME: waving, lips closed.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli floats 3 cm above the table with both gloves on his belly over the word "Kooli", eyes closed in happy crescents, mouth closed in a smile, flame tips flickering.

CAMERA: same 28 mm, 20 cm further back; deep focus.

LIGHTING: sunny autumn afternoon, about 16:00. Key: low warm sunlight 5000 K through the windows from frame left, about 25 degrees above the horizon, soft-edged, laying long gentle window-frame shadows on the floor and walls; fill: warm bounce 4000 K from the cream walls and the wood floor, fill ratio about 1:3, shadows lifted and never black; rim: a thin warm sun rim on hair edges; no harsh highlights, no blown windows. Kooli's signature light: wherever Kooli (or his sparkles) is visible, a soft blue glow (#7FD3FF) from him adds a gentle blue rim on the nearest faces, hair and surfaces, like a touch of magic.

COLOUR GRADE: warm and clean, creamy highlights, soft contrast, slightly lifted shadows, honey and teal accents; Kooli's blue and yellow (when present) are the most saturated colours.

COMPOSITION: Kooli and Radu on the vertical centre line inside the central 9:16 strip; the whole group visible. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: happy, proud finale, a warm family photo.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking. No human has parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, children singing, cheering with open mouths.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 25 of 27, 4.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 4.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 4.0 s from its start.
CAMERA: Slow dolly back of 20 cm over the whole shot.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Kooli on the entrance table facing camera; Radu and the 12 children behind in a semicircle
- 0.4 s: Kooli starts talking and raises his right thumb
- 1.3 s: he points with his left hand over his shoulder to the children; everyone behind waves at the camera; Radu waves too
- 2.3 s: he puts both hands on his belly and closes his eyes for a moment, content (smiling eyes)
- 2.4 s: the nine children at the back stop waving; Matei hops once on the spot
- 3.4 s: he stops talking; he floats up 3 cm, flame flickering; Radu puts his hand on Andrei's shoulder
- 4.0 s: end
TALKING: Only Kooli talks, from 0.4 s to 3.4 s: his mouth opens and closes like natural, clear, friendly speech with the pink tongue visible on vowels; before 0.4 s and after 3.4 s his mouth is a closed smile. Exact lip-sync to the recorded voice is done later.
HUMANS: all humans keep their mouths closed the whole time. Only Kooli's mouth moves. No human lip movement, no mouthing, no speech gestures (no explaining finger, no calling out).
KOOLI: flame tips flicker gently all the time; he stays exactly 45 cm tall; his gold badge stays on his own left chest (viewer's right when he faces us); he is not real fire, no smoke.
NOTE: The children's smiles stay still: no lip movement on any human.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing (except Kooli's sparkle entrance or exit), text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: KOOLI „Teme făcute, copii veseli, părinți liniștiți!” de la 1:25,0 la 1:28,0 (R15). Lip-sync doar pe Kooli; mascați fețele copiilor dacă instrumentul de lip-sync caută automat o față.
- 🎵 Muzică și efecte: 1:24,6 ridicarea finală a muzicii; râsete foarte discrete fără cuvinte.
- ✂️ Pe ecran și capturi: Fără text. Tableta rămâne neagră/stinsă (fără captură). Tăietură cu „sclipit” alb-albastru (0,2 s) spre cadrul final.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli: insigna aurie pe pieptul LUI STÂNG (în dreapta noastră când ne privește), deasupra scrisului „Kooli”
- [ ] Kooli: cele 3 vârfuri ale flăcării merg spre stânga-sus, cu conturul subțire albastru-deschis luminos
- [ ] Kooli: ochelari rotunzi galben-auriu, ochi albaștri, mănuși albastre cu manșete galbene, teniși cu talpă galbenă; fără urechi, nas, păr
- [ ] Kooli are 45 cm (nu a crescut, nu s-a micșorat)
- [ ] în video, DOAR gura lui Kooli se mișcă; niciun om nu mișcă buzele
- [ ] fețele, părul și hainele oamenilor sunt ca în foile lor (RADU, ANDREI, SOFIA, TUDOR, EVA, LUCA, DARIA, MATEI, ILINCA, VLAD, CLARA, DAVID, RAREȘ)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] 13 oameni: Radu + 12 copii, fiecare ca în foaia lui
- [ ] Kooli are 45 cm (pe masa de 80 cm, capul lui ajunge cam la pieptul lui Radu)
- [ ] doar Kooli mișcă gura

---

### CADRUL 26 · 1:28,6 – 1:32,0 (3,4 s) · „Cadrul final: sigla”

**Pe scurt:** Fundal crem; Kooli singur în stânga face cu mâna, apoi prezintă spațiul din dreapta, unde montajul pune sigla sKOOLplay.

**Cine vorbește:** NARATOR (din afara cadrului). Buze care se mișcă: nimeni. Kooli: ÎNCHISĂ, zâmbet (NU vorbește aici). Niciun om.

**Replica:** NARATOR: „sKOOLplay pentru after-school. Fără reclame, fără străini.” (R16, 1:29,6 – 1:33,0; continuă în cadrul 27)

**În cadru:** niciun om; **Kooli**.

**Atașează la START:** `kooli.png` (din `docs/reclame/referinte/`), `decor-09-fundal-final.png`.

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `kooli.png` (din `docs/reclame/referinte/`).

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 26 of 27, START frame (first frame of a 3.4-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: a plain, seamless warm cream background (#FFF6E5) with a very soft blue (#7FD3FF) and yellow (#FFC21A) glow blooming gently behind Kooli; no floor line, no objects, no props; the whole right half of the frame is EMPTY (the logo will be added in editing).

PEOPLE: none. Kooli is alone; no other characters.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli stands in the left third of the frame, full body, facing the camera, waving with his RIGHT hand, mouth CLOSED in a happy smile (he is not talking), eyes to the lens, flame flickering, a soft contact shadow under his sneakers.

CAMERA: 50 mm lens, frontal, at Kooli's height, static; Kooli fully sharp.

LIGHTING: soft studio light, warm cream 4500 K: a large soft key from front-left, gentle fill from front-right, a soft light-blue (#7FD3FF) rim along Kooli's flame edges; no hard shadows, only a soft contact shadow under his feet.

COLOUR GRADE: clean warm cream, soft, high-key, Kooli's blue and yellow saturated.

COMPOSITION: 16:9 with Kooli in the left third and the right half empty. For the 9:16 version the editor moves Kooli to the top and the logo below him, so keep generous empty space around Kooli (nothing touching the frame edges). The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: friendly sign-off.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, Kooli talking, logos generated, letters generated, extra characters, floor clutter.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 26 of 27, FINAL frame (last frame of a 3.4-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Kooli has lowered his waving hand and presents the empty right side with both gloves open, mouth still closed in a smile.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: a plain, seamless warm cream background (#FFF6E5) with a very soft blue (#7FD3FF) and yellow (#FFC21A) glow blooming gently behind Kooli; no floor line, no objects, no props; the whole right half of the frame is EMPTY (the logo will be added in editing).

PEOPLE: none. Kooli is alone; no other characters.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli in the left third, both gloves open, palms turned toward the empty right side of the frame as if presenting something, mouth CLOSED in a smile, eyes to the lens, flame flickering.

CAMERA: identical static 50 mm framing.

LIGHTING: soft studio light, warm cream 4500 K: a large soft key from front-left, gentle fill from front-right, a soft light-blue (#7FD3FF) rim along Kooli's flame edges; no hard shadows, only a soft contact shadow under his feet.

COLOUR GRADE: clean warm cream, soft, high-key, Kooli's blue and yellow saturated.

COMPOSITION: same; Kooli in the left third, right half empty, generous space around him. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: friendly sign-off.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, Kooli talking, logos generated, letters generated, extra characters, floor clutter.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 26 of 27, 3.4 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 3.4 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 3.4 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Kooli waves with his right hand, closed smile
- 2.2 s: he stops waving
- 2.4 s: he turns both palms toward the empty right side, presenting it; closed smile, flame flickering
- 3.4 s: end
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. Kooli's mouth also stays closed in a smile. No lip movement, no mouthing, no speech gestures.
KOOLI: flame tips flicker gently all the time; he stays exactly 45 cm tall; his gold badge stays on his own left chest (viewer's right when he faces us); he is not real fire, no smoke.
NOTE: Kooli's mouth stays closed: the narrator speaks here, not Kooli.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing (except Kooli's sparkle entrance or exit), text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R16 „sKOOLplay pentru after-school. Fără reclame, fără străini.” de la 1:29,6 la 1:33,0. Kooli NU mișcă gura.
- 🎵 Muzică și efecte: 1:29,0 „pop” moale la apariția siglei; muzica −12 dB. (Al doilea „pop” din script, pentru sigla sKOOLvers, se scoate.)
- ✂️ Pe ecran și capturi: La 1:29,0 apare sigla sKOOLplay (`docs/reclame/referinte/sigla-skoolplay.png`, lățime 640 px) în dreapta lui Kooli, cu un mic „pop”. FĂRĂ sigla sKOOLvers (decizia lui Flavian). Fără adresă web. Fără „45 de zile gratuit”.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli: insigna aurie pe pieptul LUI STÂNG (în dreapta noastră când ne privește), deasupra scrisului „Kooli”
- [ ] Kooli: cele 3 vârfuri ale flăcării merg spre stânga-sus, cu conturul subțire albastru-deschis luminos
- [ ] Kooli: ochelari rotunzi galben-auriu, ochi albaștri, mănuși albastre cu manșete galbene, teniși cu talpă galbenă; fără urechi, nas, păr
- [ ] Kooli are 45 cm (nu a crescut, nu s-a micșorat)
- [ ] nimeni nu mișcă buzele în video (nici Kooli)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Kooli NU vorbește în acest cadru
- [ ] dreapta cadrului e goală (fără sigle sau litere generate)
- [ ] fundalul crem, fără obiecte

---

### CADRUL 27 · 1:32,0 – 1:36,0 (4,0 s) · „Fără reclame, fără străini”

**Pe scurt:** Același cadru: sub siglă apare promisiunea; Kooli ridică degetul mare și face cu ochiul; scântei; negru.

**Cine vorbește:** NARATOR (din afara cadrului) până la 1:33,0, apoi nimeni. Buze care se mișcă: nimeni. Kooli: ÎNCHISĂ, zâmbet; la 1:33,6 face cu ochiul, gura rămâne închisă.

**Replica:** NARATOR: R16 continuă („…Fără reclame, fără străini.”), se termină la 1:33,0.

**În cadru:** niciun om; **Kooli**.

**Atașează la START:** `kooli.png` (din `docs/reclame/referinte/`), `decor-09-fundal-final.png`, START-ul cadrului 26 (același fundal și aceeași poziție).

**Atașează la FINAL:** imaginea START a acestui cadru (prima, cea mai importantă), apoi `kooli.png` (din `docs/reclame/referinte/`).

**START** (primul cadru; copiază tot blocul):

```text
Ad 4 for sKOOLplay (after-school centres), shot 27 of 27, START frame (first frame of a 4.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: identical to the previous end-card shot: a plain, seamless warm cream background (#FFF6E5) with a very soft blue (#7FD3FF) and yellow (#FFC21A) glow behind Kooli; no objects; the right half of the frame EMPTY (logo and promise added in editing).

PEOPLE: none. Kooli is alone; no other characters.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli in the left third, full body, facing camera, arms relaxed at his sides, mouth CLOSED in a smile, eyes to the lens, flame flickering.

CAMERA: identical to the previous shot: 50 mm lens, frontal, at Kooli's height, static.

LIGHTING: soft studio light, warm cream 4500 K: a large soft key from front-left, gentle fill from front-right, a soft light-blue (#7FD3FF) rim along Kooli's flame edges; no hard shadows, only a soft contact shadow under his feet.

COLOUR GRADE: clean warm cream, soft, high-key, Kooli's blue and yellow saturated.

COMPOSITION: Kooli in the left third, right half empty, generous space around him for the 9:16 re-layout (Kooli on top, logo and promise below). The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: confident, warm goodbye.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, Kooli talking, logos generated, letters generated, extra characters.

Reply only with the image.
```

**FINAL** (ultimul cadru; atașează START-ul de mai sus):

```text
Ad 4 for sKOOLplay (after-school centres), shot 27 of 27, FINAL frame (last frame of a 4.0-second shot). Generate ONE image, 16:9 landscape, 1920x1080.

Use the attached START image of this shot as the base. Keep everything identical to the attached START image: same style, same set, same props in the same positions, same characters with the same faces, hair, body proportions, clothes and colours, same lighting and colour grade. Change ONLY this: Kooli gives a thumbs-up with his right hand and winks with his right eye, mouth closed, a small ring of blue and yellow sparkles around him.

FULL DESCRIPTION OF THIS FINAL FRAME:

STYLE: high-end 3D animated family feature film (modern animated-feature quality), stylised characters with slightly larger heads and big expressive eyes, soft rounded shapes, physically based rendering with soft global illumination, gentle ambient occlusion, subsurface scattering on skin, soft shadows, believable materials (matte painted walls, light wood, soft knitted and cotton fabrics), warm cinematic lighting, gentle depth of field. Not photorealistic, not live action, not 2D, not anime, not clay. Landscape 16:9 frame, 1920x1080.

PALETTE: the only strongly saturated colours are Kooli's royal blue (#1E4FD8) and golden yellow (#FFC21A); everything else sits in warm, friendly tones: warm cream walls (#F6EBD9), honey light wood (#D8B98F), mustard (#D9A93A), soft teal (#2E9C95), sage green (#A3B18A), off-white (#FFF9F0). No neon, no aggressive red.

SET: identical to the previous end-card shot: a plain, seamless warm cream background (#FFF6E5) with a very soft blue (#7FD3FF) and yellow (#FFC21A) glow behind Kooli; no objects; the right half of the frame EMPTY (logo and promise added in editing).

PEOPLE: none. Kooli is alone; no other characters.

KOOLI (match the attached kooli.png reference exactly, it overrides any doubt): a 45 cm tall friendly cartoon mascot shaped like a rounded royal-blue flame (#1E4FD8), with a glossy, soft, squeezable rubber-toy body and soft specular highlights; three curved flame tips rise from the top of his head and sweep up and back toward the upper LEFT, edged with a thin glowing light-blue outline (#7FD3FF); thick round golden-yellow glasses (#FFC21A) whose temple arms tuck in at the sides of his head (he has no visible ears); big round blue eyes with black pupils and two white catch-lights each; small dark-blue eyebrows; a wide friendly mouth with a pink tongue (when he is not talking the mouth is a closed, curved smile); the word "Kooli" in yellow (#FFC21A) handwritten script across his belly with a swoosh underline; a small gold shield-shaped badge on HIS OWN LEFT chest, which is on the VIEWER'S RIGHT when he faces the camera, just above the "Kooli" lettering (when he turns, the badge stays on his own left chest); blue cartoon gloves with four digits (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs with blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is NOT real fire: no burning, no smoke, no embers, no heat haze; nothing near him is scorched. His flame tips flicker gently like a soft flame at all times. He is always exactly 45 cm tall (up to the knee of an adult, up to the waist of a 5-year-old).
KOOLI IN THIS FRAME: Kooli in the left third giving a thumbs-up with his RIGHT hand and winking with his RIGHT eye, mouth CLOSED in a smile, a small ring of blue and yellow sparkles twinkling around him, a tiny hop.

CAMERA: identical static 50 mm framing.

LIGHTING: soft studio light, warm cream 4500 K: a large soft key from front-left, gentle fill from front-right, a soft light-blue (#7FD3FF) rim along Kooli's flame edges; no hard shadows, only a soft contact shadow under his feet.

COLOUR GRADE: clean warm cream, soft, high-key, Kooli's blue and yellow saturated.

COMPOSITION: same as start; sparkles stay close to Kooli, not in the empty right half. The full frame is 16:9; the 9:16 vertical crop will be taken from the centre, so everything important stays inside the middle third of the width.

MOOD: confident, warm goodbye.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed. No lip movement, no parted lips.

Screens in the frame (if any) are plain bright green for compositing, uniform, with no text, no UI and no reflections. No text, letters, numbers or logos anywhere in the image (only the word "Kooli" on Kooli's belly, from the reference).

NEGATIVE (must NOT appear): humans talking, open mouths on humans, lip movement on humans, mouthing words, singing, shouting, extra fingers, missing fingers, deformed hands, fused fingers, text, letters, words, numbers, captions, subtitles, logos, brand names, watermark, signature, UI or app interface on any screen, readable writing, scary, real fire, smoke, burning, embers, blood, injury, danger, crying, religious symbols, holiday decorations, flags, rankings, leaderboards, trophies, medals, aggressive red, neon, photorealistic, live action, real people, celebrity likeness, 2D, anime, distorted faces, duplicated characters, wrong number of people, Kooli with ears, Kooli with hair, Kooli with a nose, Kooli wearing clothes, badge on the viewer's left, badge missing, Kooli larger or smaller than 45 cm, red or orange flame, square glasses, sharp teeth, Kooli talking, logos generated, letters generated, extra characters.

Reply only with the image.
```

**MIȘCARE (video)** (pentru modelul imagine→video, de exemplu Veo sau Kling; încarci START ca prim cadru și FINAL ca ultim cadru):

```text
IMAGE-TO-VIDEO, shot 27 of 27, 4.0 seconds.
Use the START image as the first frame and the FINAL image as the last frame. Keep the 3D animated family-feature style and keep every character, face, outfit, prop and the lighting exactly as in the two images. One continuous take: no cuts, no new characters, no morphing.
DURATION: 4.0 seconds. If the model only offers fixed lengths (for example 4, 5, 6 or 8 s), choose the closest LONGER length and play the action at the timing below; the editor trims the clip to 4.0 s from its start.
CAMERA: Static.
ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Kooli stands with relaxed arms, closed smile
- 1.6 s: he raises his right thumb and winks with his right eye; mouth stays closed
- 2.0 s: a small twinkle of blue and yellow sparkles around him; he hops gently
- 3.4 s: he settles, smiling
- 4.0 s: end (the editor fades to black from 1:35,6)
TALKING: nobody talks in this shot. All humans keep their mouths closed the whole time. Kooli's mouth also stays closed in a smile. No lip movement, no mouthing, no speech gestures.
KOOLI: flame tips flicker gently all the time; he stays exactly 45 cm tall; his gold badge stays on his own left chest (viewer's right when he faces us); he is not real fire, no smoke.
NOTE: Mouth closed the whole shot.
SOUND: no dialogue, no music; the clip will be muted. Voice, music and sound effects are added in editing.
AVOID: morphing or drifting faces, changing clothes, flicker, extra fingers, characters appearing or disappearing (except Kooli's sparkle entrance or exit), text, logos, camera shake, sudden speed changes.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R16 până la 1:33,0; apoi doar muzică.
- 🎵 Muzică și efecte: 1:34,0 „sclipit”; 1:35,4 acordul final de xilofon; 1:35,6 liniște.
- ✂️ Pe ecran și capturi: Textul T14 „Fără reclame, fără străini” de la 1:32,2 la 1:36,0, sub sigla sKOOLplay (albastru #1E4FD8 pe crem, fontul aplicației). Fondu la negru de la 1:35,6 la 1:36,0.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli: insigna aurie pe pieptul LUI STÂNG (în dreapta noastră când ne privește), deasupra scrisului „Kooli”
- [ ] Kooli: cele 3 vârfuri ale flăcării merg spre stânga-sus, cu conturul subțire albastru-deschis luminos
- [ ] Kooli: ochelari rotunzi galben-auriu, ochi albaștri, mănuși albastre cu manșete galbene, teniși cu talpă galbenă; fără urechi, nas, păr
- [ ] Kooli are 45 cm (nu a crescut, nu s-a micșorat)
- [ ] nimeni nu mișcă buzele în video (nici Kooli)
- [ ] nicio literă, cifră sau siglă generată; ecranele sunt verzi uniform
- [ ] ce contează e în treimea din mijloc (zona 9:16)
- [ ] Kooli face cu ochiul DREPT și ridică degetul mare DREPT
- [ ] gura închisă tot cadrul
- [ ] scânteile nu intră în jumătatea dreaptă

---

## 4. Vocea și sunetul

### 4.1 Scriptul audio complet (exact ca în scriptul sursă)

| # | Timp | Cine | Replica exactă | Cadrul |
|---|---|---|---|---|
| R01 | 0:00,6 – 0:04,1 | NARATOR | „Ora patru. Ora de vârf la orice after-school.” | 01–02 |
| R02 | 0:04,6 – 0:09,8 | NARATOR | „Copiii vin de la școală. La intrare, o singură atingere: a sosit.” | 02–03 |
| R03 | 0:10,4 – 0:13,9 | NARATOR | „Și mama află pe loc, cu ora exactă.” | 04 |
| R04 | 0:15,2 – 0:17,0 și 0:17,6 – 0:20,0 | KOOLI (în cadru) | „Bună! Eu sunt Kooli.” · pauză · „Vă arăt o după-amiază fără haos!” | 05 · 06 |
| R05 | 0:20,8 – 0:28,2 | NARATOR | „Temele, copil cu copil: materia, gata, parțial sau pentru acasă, și cât ajutor i-a trebuit. Fără note.” | 07–08 |
| R06 | 0:29,0 – 0:36,0 | NARATOR | „După teme, jocul pe echipe: cel mic și cel mare joacă împreună, fiecare la nivelul lui.” | 09–10 |
| R07 | 0:37,0 – 0:39,2 și 0:39,6 – 0:41,0 | KOOLI (în cadru) | „Fiecare primește întrebarea clasei lui.” · „Steluța e a echipei!” | 11 · 12 |
| R08 | 0:42,2 – 0:46,5 | NARATOR | „Apoi, un joc fără ecran, pentru toată grupa. Fără clasamente.” | 13 |
| R09 | 0:48,0 – 0:54,1 | NARATOR | „La plecare, dați copilul doar celor de pe listă. Codul de predare confirmă persoana.” | 14–16 |
| R10 | 0:54,6 – 0:57,6 | NARATOR | „Dacă ceva nu se potrivește, aplicația vă atenționează.” | 16–17 |
| R11 | 1:00,0 – 1:05,7 | NARATOR | „Raportul de seară: propunerea vine dintr-o atingere, o citiți și o trimiteți voi.” | 18–19 |
| R12 | 1:06,2 – 1:12,3 | NARATOR | „Acasă, părinții primesc ziua copilului: temele, două întrebări pentru drum și zece minute împreună.” | 20–21 |
| R13 | 1:13,4 – 1:17,7 | NARATOR | „La birou: încasările lunii, cu opționalele și reducerea pentru frați.” | 22 |
| R14 | 1:18,0 – 1:23,7 | NARATOR | „Iar codul vostru aduce familiile în aplicația de acasă și vă aduce credite.” | 23–24 |
| R15 | 1:25,0 – 1:28,0 | KOOLI (în cadru) | „Teme făcute, copii veseli, părinți liniștiți!” | 25 |
| R16 | 1:29,6 – 1:33,0 | NARATOR | „sKOOLplay pentru after-school. Fără reclame, fără străini.” | 26–27 |

174 de cuvinte; vocea se aude între 0:00,6 și 1:33,0; muzica se termină la 1:35,4; negru la 1:36,0. Toate replicile NARATORULUI sunt din afara cadrului.

### 4.2 Indicații pentru voci

- **NARATORUL:** bărbat, ~45 de ani, cald, calm, de încredere, ca un coleg cu experiență care îi spune unui proprietar de after-school „uite cum se poate”. Ritm ~2,3 cuvinte pe secundă. Nu apare niciodată în imagine.
- **KOOLI:** vocea masculină a lui Kooli din aplicație (ElevenLabs), caldă, jucăușă, de băiat mare; vorbește puțin mai rar decât naratorul, clar. Înregistrezi fiecare replică separat (R04 în două bucăți, R07 în două bucăți, R15) și o așezi exact la timpii de mai sus; apoi lip-sync doar pe Kooli.
- **Pronunția:** „sKOOLplay” = „SCUL-plei”; „after-school” = „AF-tăr scul”; „Kooli” = „CU-li”.
- **Fără a doua voce:** copiii și adulții nu scot niciun cuvânt (doar râsete foarte discrete, fără cuvinte, și sunete de obiecte). Nu pune „oooh” la cadrul 11.

### 4.3 Muzica

Originală, 96 BPM, ukulele + xilofon + bătăi din palme, veselă și caldă; la −12 dB sub orice voce.
- 0:00,0 pornește direct pe un „tic-tac” de ceas pe tempo; ukulele intră la 0:01,0;
- 0:28,6 crește puțin (mai multe palme) pentru joc; 0:42,0 rămân doar ukulele și palme (jocul fără ecran);
- 0:46,6 trece în tonuri de seară (pian moale + ukulele); 0:57,6 – 0:59,8 se ridică ușor (−10 dB, fără voce); 1:06,0 doar pian și xilofon (acasă);
- 1:13,2 revine ritmul întreg; 1:24,6 ridicare finală; 1:34,0 un acord de xilofon cu un „sclipit”; 1:35,4 liniște.

### 4.4 Efectele, în ordine

- **01** (0:00,0 – 0:03,0): 0:00,0 „tic-tac” de ceas pe tempo (96 BPM), devine bătaia muzicii; 0:01,0 intră ukulele; 0:02,6 „clic” de clanță și scârțâit moale de ușă.
- **02** (0:03,0 – 0:06,5): 0:03,0 pași mici pe parchet, foșnet de ghiozdane, fermoare; 0:05,2 „tanc” moale de cârlige; râsete de copii foarte discrete, fără cuvinte (−20 dB).
- **03** (0:06,5 – 0:10,0): 0:08,4 „pac” moale de palme; 0:08,9 clic moale de atingere; muzica −12 dB.
- **04** (0:10,0 – 0:14,0): 0:10,3 „ding” moale de notificare (clopoțel scurt); zumzet ușor de birou (−25 dB).
- **05** (0:14,0 – 0:17,4): 0:14,4 efect „sclipit” (scânteile); 0:15,0 „bump” moale de aterizare; muzica −12 dB.
- **06** (0:17,4 – 0:20,6): 0:19,2 un „ting” mic de xilofon la cu ochiul; 0:20,0 „sclipit” invers (Kooli intră în tabletă).
- **07** (0:20,6 – 0:24,4): foșnet de pagini, creioane pe hârtie (discret); muzica −12 dB.
- **08** (0:24,4 – 0:28,6): 4 clicuri moi la atingeri: 0:25,6 / 0:26,4 / 0:27,2 / 0:27,8; muzica −12 dB.
- **09** (0:28,6 – 0:32,4): 0:28,6 muzica crește puțin (mai multe palme), rămâne −12 dB sub voce; 0:29,8 clic moale; foșnet de haine pe covor.
- **10** (0:32,4 – 0:36,4): 0:32,8 clic moale; 0:34,2 clic; 0:34,4 clopoțel de răspuns corect; 0:34,6 două bătăi din palme; 0:35,4 „pac” mic; râsete foarte discrete, fără cuvinte.
- **11** (0:36,4 – 0:39,4): 0:36,4 „sclipit”; 0:37,0 „bump” moale; NU se pune un „oooh” al copiilor (ar sugera guri deschise); doar foșnet de haine.
- **12** (0:39,4 – 0:42,0): 0:40,2 „ting” de xilofon; 0:41,0 „sclipit” invers; 0:41,6 „pac” mic de palme.
- **13** (0:42,0 – 0:46,6): pași „grei” ușor comici ai lui Tudor (bum-bum moale pe covor); foșnet; râsete foarte discrete fără cuvinte (−20 dB); muzica doar ukulele + palme.
- **14** (0:46,6 – 0:49,6): 0:46,6 muzica trece în tonuri de seară (pian + ukulele); 0:47,2 clanța și ușa; pași.
- **15** (0:49,6 – 0:53,4): 0:50,4 clic moale; patru clicuri moi la cifre (0:51,0 / 0:51,4 / 0:51,8 / 0:52,2); muzica de seară −12 dB.
- **16** (0:53,4 – 0:56,4): 0:53,8 un „ding” scurt de confirmare (clopoțel moale); 0:55,4 clic moale.
- **17** (0:56,4 – 0:59,8): pași mici de fugă; 0:57,6 la îmbrățișare doar foșnetul hainelor (niciun sunet vocal); muzica de seară se ridică ușor (−10 dB, fără voce după 0:57,6).
- **18** (0:59,8 – 1:03,0): clicuri moi la 1:00,4, 1:00,8, 1:01,8; un „sclipit” foarte mic la 1:02,2 (apare propunerea).
- **19** (1:03,0 – 1:06,0): 1:05,0 clic moale + un „fâșșș” scurt de trimitere (ca un avion de hârtie); muzica −12 dB.
- **20** (1:06,0 – 1:09,6): 1:06,0 muzica: doar pian + xilofon, foarte cald; 1:06,2 „ding” moale.
- **21** (1:09,6 – 1:13,2): clinchet moale de nasturi în bol (ritmic); 1:12,2 două bătăi din palme încete; pian + xilofon.
- **22** (1:13,2 – 1:17,8): 1:15,0 clic de touchpad; 1:13,2 revine ritmul întreg al muzicii (−12 dB).
- **23** (1:17,8 – 1:21,0): un „ting” de xilofon la 1:19,4 (codul).
- **24** (1:21,0 – 1:24,6): 1:21,6 clic moale; muzica urcă spre final.
- **25** (1:24,6 – 1:28,6): 1:24,6 ridicarea finală a muzicii; râsete foarte discrete fără cuvinte.
- **26** (1:28,6 – 1:32,0): 1:29,0 „pop” moale la apariția siglei; muzica −12 dB. (Al doilea „pop” din script, pentru sigla sKOOLvers, se scoate.)
- **27** (1:32,0 – 1:36,0): 1:34,0 „sclipit”; 1:35,4 acordul final de xilofon; 1:35,6 liniște.

---

## 5. Montajul și cadrul final

### 5.1 Ordinea de asamblare

1. Pune clipurile 01–27 pe linia de timp, în ordine, fiecare tăiat exact la durata lui (de la începutul clipului). Trebuie să dea 1:36,0 fără goluri.
2. Pune vocile: naratorul și Kooli, la timpii din secțiunea 4.1.
3. Fă lip-sync doar pe Kooli în 05, 06, 11, 12, 25; verifică cadru cu cadru că niciun om nu mișcă buzele.
4. Pune capturile C01–C14 peste ecranele verzi (keying + urmărire de colțuri, în perspectivă, fără reflexii).
5. Pune textele T01–T14 (tabelul de mai jos), fontul aplicației, alb cu contur albastru #1E4FD8, diacritice corecte (ș, ț cu virgulă); apariție 0,2 s cu mărire 95% → 100%, dispariție 0,2 s.
6. Pune muzica și efectele (secțiunea 4).
7. Tranzițiile: tăieturi simple, cu excepția: 06→07 pe scântei; 13→14 „whip” scurt 0,2 s; 19→20 fondu 0,3 s; 25→26 „sclipit” alb-albastru 0,2 s; 1:35,6 – 1:36,0 fondu la negru.
8. Exportă 16:9 (1920×1080), apoi varianta 9:16 (1080×1920) tăiată din centru.

| Cod | Text exact | De la – până la | Poziție | Cadrul |
|---|---|---|---|---|
| T01 | 16:00 · ora de vârf | 0:00,5 – 0:03,0 | sus, pe centru | 01 |
| T02 | 📚 Temele, copil cu copil | 0:21,0 – 0:24,2 | jos, pe centru | 07 |
| T03 | Fără note. Fără comparații. | 0:26,4 – 0:28,4 | jos, pe centru | 08 |
| T04 | 🎲 După teme: jocul pe echipe | 0:29,0 – 0:32,2 | jos, pe centru | 09 |
| T05 | Fiecare, la nivelul clasei lui | 0:33,0 – 0:36,2 | jos, pe centru | 10 |
| T06 | Un joc fără ecran · fără clasamente | 0:42,4 – 0:46,4 | jos, pe centru | 13 |
| T07 | 17:30 | 0:46,8 – 0:49,4 | sus, pe centru | 14 |
| T08 | 🔐 Codul de predare | 0:50,0 – 0:53,2 | jos, pe centru | 15 |
| T09 | 🌙 Raportul de seară | 1:00,0 – 1:02,8 | jos, pe centru | 18 |
| T10 | Nimic nu se trimite singur | 1:03,4 – 1:05,8 | jos, pe centru | 19 |
| T11 | 10 minute împreună, acasă | 1:09,8 – 1:13,0 | jos, pe centru | 21 |
| T12 | 💳 Încasările · 📚 Opționalele · reducerea pentru frați | 1:13,6 – 1:17,6 | jos, pe centru (pe două rânduri în 9:16) | 22 |
| T13 | 1 credit = o familie venită prin voi, cu abonament plătit | 1:21,2 – 1:24,4 | jos, pe centru, corp mai mic (70%) | 24 |
| T14 | Fără reclame, fără străini | 1:32,2 – 1:36,0 | sub sigla sKOOLplay | 27 |

### 5.2 Verificarea zonei sigure 9:16

- Zona sigură e coloana din mijloc, de 608 px lățime din 1920 (aproximativ treimea din mijloc). Toate textele stau în ea, la 120 px de marginea de jos (sau de sus, unde scrie „sus”).
- Înainte de export, pune peste tot filmul un ghidaj de 608 px pe centru și verifică la fiecare cadru: fața lui Kooli, fețele importante, mâinile care ating ecranul, ecranele cu capturi și textele sunt în ghidaj.
- Cadrele 26–27 se rearanjează pentru 9:16: de sus în jos Kooli, sigla sKOOLplay, promisiunea.

### 5.3 Cadrul final (1:28,6 – 1:36,0, cadrele 26–27)

- Fundal crem cald (#FFF6E5) cu o strălucire moale albastră și galbenă (din imaginile Nano Banana, cadrele 26–27).
- **16:9:** Kooli în treimea stângă (animat, gura închisă); în dreapta, pe centru: sigla **sKOOLplay** (`docs/reclame/referinte/sigla-skoolplay.png`, lățime 640 px) de la 1:29,0, cu un „pop” moale; dedesubt promisiunea **„Fără reclame, fără străini”** (albastru #1E4FD8 pe crem, fontul aplicației) de la 1:32,2.
- **9:16:** de sus în jos: Kooli, sigla sKOOLplay, promisiunea; toate în coloana centrală.
- **Fără sigla sKOOLvers** (decizia lui Flavian, schimbare față de script). **Fără „45 de zile gratuit”** (oferta e doar pentru școli). **Fără adresă web**, fără telefon, fără prețuri.
- Vocea: NARATOR R16 „sKOOLplay pentru after-school. Fără reclame, fără străini.” (1:29,6 – 1:33,0).
- 1:35,6 – 1:36,0 fondu la negru.

---

## 6. Lista de verificare finală

- [ ] 27 de clipuri, în ordine, 1:36,0 în total, fără goluri; fiecare tăiat la durata lui.
- [ ] Kooli: insigna aurie pe pieptul LUI STÂNG (în dreapta noastră) deasupra scrisului „Kooli”, în TOATE cadrele 05, 06, 11, 12, 25, 26, 27.
- [ ] Kooli: vârfurile flăcării spre stânga-sus cu contur albastru-deschis; ochelari rotunzi galbeni; 45 cm peste tot; fără urechi, nas, păr, haine; nu arde, nu fumegă.
- [ ] Doar Kooli mișcă gura, și doar în 05, 06, 11, 12, 25. În 26 și 27 Kooli are gura închisă (vorbește naratorul).
- [ ] Niciun om nu mișcă buzele în niciun cadru (verifică și copiii din fundal, cadru cu cadru).
- [ ] Fiecare om arată la fel în toate cadrele (față, păr, haine) ca în foaia lui; ochelarii lui Tudor sunt dreptunghiulari, verde închis.
- [ ] Nicio literă, cifră sau siglă generată de Nano Banana sau de modelul video; ceasul nu are cifre.
- [ ] Toate ecranele au capturile reale potrivite (C01–C14), în perspectivă; butonul cu SmartBill/Oblio nu se vede.
- [ ] Textele T01–T14 exact ca în tabel, cu diacritice corecte (ș, ț cu virgulă), în zona 9:16.
- [ ] Vocile la timpii exacți; nicio altă voce; sunetul generat de modelul video e oprit.
- [ ] Nimic interzis: mărci, clasamente, bani, străini, simboluri religioase, copii triști, foc adevărat.
- [ ] Cadrul final: doar sigla sKOOLplay + „Fără reclame, fără străini”; fără sKOOLvers, fără „45 de zile gratuit”, fără adresă.
- [ ] Varianta 9:16 verificată cu ghidajul de 608 px; nimic important tăiat.

---

## De verificat de Flavian

- **Sigla sKOOLvers scoasă (schimbarea ta).** Scriptul sursă `docs/reclame/04-after-school.md` încă o are în cadrul 26 (apare la 1:30,2, cu al doilea „pop”) și în §7 „Cadrul final”, plus nota că fișierul îl dai tu. Aici am scos-o peste tot: cadrul 26 are un singur „pop” (sigla sKOOLplay, la 1:29,0). Vocea nu spune „sKOOLvers”, deci replica R16 rămâne neschimbată. Scriptul sursă trebuie actualizat la fel.
- **Referința lui Kooli:** scriptul spune să atașezi `public/img/mascote/kooli-512.webp`; aici folosim `docs/reclame/referinte/kooli.png` (același Kooli, exportat ca PNG pentru Nano Banana).
- **Sigla sKOOLplay are în ea un Kooli desenat 2D**, iar în cadrele 26–27 lângă siglă stă Kooli 3D: pe ecran vor fi doi Kooli. Așa cere scriptul; verifică dacă îți place sau dacă vrei sigla doar cu scris (`public/img/logo/skoolplay-text.webp`).
- **Cadrul 01:** promptul din script descrie sala cu „cuier cu ghiozdane colorate”, dar scena spune cuierul cu cârlige goale (copiii încă n-au venit). Am păstrat intenția scenei: cârlige goale.
- **Cadrele 14–15:** în 14 ghiozdanul portocaliu al lui Andrei e în cuier (4 ghiozdane), iar în 15 Andrei își pune caietul în ghiozdan, în fundal, lângă masă. L-am lăsat ca în script; la montaj nu se observă, dar dacă vrei continuitate perfectă, pune ghiozdanul lui Andrei lângă masa lui în 14 și lasă 3 ghiozdane în cuier.
- **Cadrul 25:** scriptul spune „tableta pe suport în stânga lui Kooli”, ceea ce se poate citi în două feluri. Am pus-o în stânga cadrului (ca în cadrul 05, unde Kooli aterizează în dreapta tabletei).
- **Cadrul 25** e un tablou de final cu lumină de după-amiază și cu toți cei 12 copii, după scenele de seară. Am înțeles că e o „poză de final”, nu o continuare în timp; dacă vrei lumină de seară, schimbă blocul LIGHTING cu cel auriu (17:30).
- **Cadrul 18:** scriptul spune că lampa de tavan „se aprinde (e aprinsă de la începutul cadrului)”. Am lăsat-o aprinsă de la început.
- **Detalii adăugate pentru continuitate** (nu erau în script): culoarea ochilor, înălțimea, pantalonii și pantofii fiecărui personaj, geanta Anei (maro-caramel), telefonul Anei (husă gri închis), ghiozdanele lui Matei (albastru) și Clarei (corai), deduse din cuierul de la 17:30. Le poți schimba înainte de foi.
- **Captura C09:** butonul se numește „✨ Scrie propunerea” doar când AI-ul e pornit pe server (altfel „✨ Fă o propunere”). Captura se face cu AI-ul pornit, pe serverul de test (after-school-ul e oprit pe live).
- **Durata clipurilor video:** cadrele au 2,6–4,6 s, iar modelele video fac clipuri fixe; se generează mai lung și se taie la montaj.
